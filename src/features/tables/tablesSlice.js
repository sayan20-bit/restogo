import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { addOrder, closeOrder } from '../orders/ordersSlice';

export const fetchTables = createAsyncThunk('tables/fetch', async () => (await api.get('/tables')).data);
export const addTable = createAsyncThunk('tables/add', async (t) => (await api.post('/tables', t)).data);
export const updateTable = createAsyncThunk('tables/update', async (t) => (await api.put(`/tables/${t.id}`, t)).data);
export const deleteTable = createAsyncThunk('tables/delete', async (id) => {
  await api.delete(`/tables/${id}`);
  return id;
});

const setEtat = (s, id, etat) => {
  const t = s.list.find((x) => x.id === id);
  if (t) t.etat = etat;
};

const slice = createSlice({
  name: 'tables',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchTables.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchTables.fulfilled, (s, a) => { s.status = 'succeeded'; s.list = a.payload; })
      .addCase(fetchTables.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
      .addCase(addTable.fulfilled, (s, a) => { s.list.push(a.payload); })
      .addCase(updateTable.fulfilled, (s, a) => { s.list = s.list.map((t) => (t.id === a.payload.id ? a.payload : t)); })
      .addCase(deleteTable.fulfilled, (s, a) => { s.list = s.list.filter((t) => t.id !== a.payload); })
      // une commande créée occupe la table, une commande clôturée la libère
      .addCase(addOrder.fulfilled, (s, a) => setEtat(s, a.payload.tableId, 'occupée'))
      .addCase(closeOrder.fulfilled, (s, a) => setEtat(s, a.payload.tableId, 'libre'));
  },
});
export default slice.reducer;
