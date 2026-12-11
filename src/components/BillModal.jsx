import { useDispatch, useSelector } from 'react-redux';
import { closeOrder, selectActiveOrderByTable } from '../features/orders/ordersSlice';
import { dh } from '../constants';

export default function BillModal({ table, onClose }) {
  const dispatch = useDispatch();
  const order = useSelector(selectActiveOrderByTable(table.id));
  const dishes = useSelector((s) => s.dishes.list);

  const rows = order?.lignes.map((l) => {
    const d = dishes.find((x) => x.id === l.dishId);
    return { ...l, nom: d?.nom, sous: (d?.prix || 0) * l.qte };
  }) || [];
  const total = rows.reduce((s, r) => s + r.sous, 0);

  const pay = async () => {
    await dispatch(closeOrder({ ...order, total }));
    onClose();
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <h3>Addition — Table {table.numero}</h3>
        {!order ? <p className="muted">Aucune commande ouverte pour cette table.</p> : (
          <>
            <table>
              <tbody>
                {rows.map((r, i) => <tr key={i}><td>{r.qte}× {r.nom}</td><td className="num">{dh(r.sous)}</td></tr>)}
              </tbody>
            </table>
            <p className="total">Total <strong>{dh(total)}</strong></p>
            {order.statut === 'en cours' && <p className="muted">Cette commande est encore en préparation.</p>}
            <button className="btn" onClick={pay}>Encaisser et libérer la table</button>
          </>
        )}
        <button className="btn ghost" onClick={onClose}>Fermer</button>
      </div>
    </div>
  );
}
