import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders, selectKitchenOrders, setOrderStatus } from '../features/orders/ordersSlice';
import useInterval from '../hooks/useInterval';

export default function KitchenScreen() {
  const dispatch = useDispatch();
  const orders = useSelector(selectKitchenOrders);
  const dishes = useSelector((s) => s.dishes.list);
  const tables = useSelector((s) => s.tables.list);

  // Rafraîchissement automatique toutes les 10 s
  const refresh = useCallback(() => dispatch(fetchOrders()), [dispatch]);
  useInterval(refresh, 10000);

  if (orders.length === 0) return <p className="muted">Aucune commande en préparation.</p>;
  return (
    <div className="grid">
      {orders.map((o) => (
        <article key={o.id} className="card ticket-k">
          <h3>Table {tables.find((t) => t.id === o.tableId)?.numero ?? o.tableId}</h3>
          <p className="muted">{new Date(o.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
          <ul>
            {o.lignes.map((l, i) => (
              <li key={i}><b>{l.qte}×</b> {dishes.find((d) => d.id === l.dishId)?.nom}
                {l.remarque && <em> — {l.remarque}</em>}</li>
            ))}
          </ul>
          <button className="btn" onClick={() => dispatch(setOrderStatus({ id: o.id, statut: 'prêt' }))}>Marquer prêt</button>
        </article>
      ))}
    </div>
  );
}
