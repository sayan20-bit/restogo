import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchDishes = createAsyncThunk('dishes/fetch', async () => (await api.get('/dishes')).data);
export const addDish = createAsyncThunk('dishes/add', async (d) => (await api.post('/dishes', d)).data);
export const updateDish = createAsyncThunk('dishes/update', async (d) => (await api.put(`/dishes/${d.id}`, d)).data);
export const toggleDish = createAsyncThunk('dishes/toggle', async ({ id, disponible }) =>
  (await api.patch(`/dishes/${id}`, { disponible })).data);
export const deleteDish = createAsyncThunk('dishes/delete', async (id) => {
  await api.delete(`/dishes/${id}`);
  return id;
});

const slice = createSlice({
  name: 'dishes',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchDishes.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchDishes.fulfilled, (s, a) => { s.status = 'succeeded'; s.list = a.payload; })
      .addCase(fetchDishes.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
      .addCase(addDish.fulfilled, (s, a) => { s.list.push(a.payload); })
      .addCase(updateDish.fulfilled, (s, a) => { s.list = s.list.map((d) => (d.id === a.payload.id ? a.payload : d)); })
      .addCase(toggleDish.fulfilled, (s, a) => { s.list = s.list.map((d) => (d.id === a.payload.id ? a.payload : d)); })
      .addCase(deleteDish.fulfilled, (s, a) => { s.list = s.list.filter((d) => d.id !== a.payload); })
      .addMatcher((a) => a.type.startsWith('dishes/') && a.type.endsWith('/rejected') && !a.type.includes('fetch'),
        (s, a) => { s.error = a.error.message; });
  },
});
export default slice.reducer;
