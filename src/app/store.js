import { configureStore } from '@reduxjs/toolkit';
import dishes from '../features/dishes/dishesSlice';
import tables from '../features/tables/tablesSlice';
import orders from '../features/orders/ordersSlice';

export const store = configureStore({ reducer: { dishes, tables, orders } });
