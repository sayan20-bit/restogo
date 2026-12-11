import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchDishes } from '../features/dishes/dishesSlice';
import { fetchTables } from '../features/tables/tablesSlice';
import { fetchOrders } from '../features/orders/ordersSlice';

// Hook personnalisé : charge les trois ressources au démarrage
export default function useLoadAll() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchDishes());
    dispatch(fetchTables());
    dispatch(fetchOrders());
  }, [dispatch]);
}
