import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchOrders = createAsyncThunk('orders/fetch', async () => (await api.get('/orders')).data);

// POST de la commande puis la table passe à « occupée »
export const addOrder = createAsyncThunk('orders/add', async (order) => {
  const { data } = await api.post('/orders', order);
  await api.patch(`/tables/${order.tableId}`, { etat: 'occupée' });
  return data;
});
export const updateOrder = createAsyncThunk('orders/update', async (o) => (await api.put(`/orders/${o.id}`, o)).data);
export const setOrderStatus = createAsyncThunk('orders/status', async ({ id, statut }) =>
  (await api.patch(`/orders/${id}`, { statut })).data);
export const deleteOrder = createAsyncThunk('orders/delete', async (id) => {
  await api.delete(`/orders/${id}`);
  return id;
});

// Clôture : commande payée + libération de la table (2 appels enchaînés)
export const closeOrder = createAsyncThunk('orders/close', async (order) => {
  const { data } = await api.patch(`/orders/${order.id}`, { statut: 'payée', total: order.total });
  await api.patch(`/tables/${order.tableId}`, { etat: 'libre' });
  return data;
});

const replace = (s, a) => { s.list = s.list.map((o) => (o.id === a.payload.id ? a.payload : o)); };

const slice = createSlice({
  name: 'orders',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchOrders.pending, (s) => { if (s.status === 'idle') s.status = 'loading'; })
      .addCase(fetchOrders.fulfilled, (s, a) => { s.status = 'succeeded'; s.error = null; s.list = a.payload; })
      .addCase(fetchOrders.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
      .addCase(addOrder.fulfilled, (s, a) => { s.list.push(a.payload); })
      .addCase(updateOrder.fulfilled, replace)
      .addCase(setOrderStatus.fulfilled, replace)
      .addCase(closeOrder.fulfilled, replace)
      .addCase(deleteOrder.fulfilled, (s, a) => { s.list = s.list.filter((o) => o.id !== a.payload); });
  },
});

// Sélecteurs
export const selectKitchenOrders = (s) => s.orders.list.filter((o) => o.statut === 'en cours');
export const selectActiveOrderByTable = (tableId) => (s) =>
  s.orders.list.find((o) => o.tableId === tableId && o.statut !== 'payée');
export const orderTotal = (lignes, dishes) =>
  lignes.reduce((sum, l) => sum + (dishes.find((d) => d.id === l.dishId)?.prix || 0) * l.qte, 0);

export default slice.reducer;
