import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { deleteTable } from '../features/tables/tablesSlice';

export default function TableGrid({ tables, onBill }) {
  const dispatch = useDispatch();
  return (
    <div className="grid tables">
      {tables.map((t) => (
        <article key={t.id} className={`card table ${t.etat === 'libre' ? 'free' : 'busy'}`}>
          <h3>Table {t.numero}</h3>
          <p className="muted">{t.places} places · {t.etat}</p>
          {t.etat === 'libre' ? (
            <div className="row">
              <Link className="btn" to={`/orders/new/${t.id}`}>Prendre commande</Link>
              <button className="btn ghost" onClick={() => window.confirm(`Supprimer la table ${t.numero} ?`) && dispatch(deleteTable(t.id))}>×</button>
            </div>
          ) : (
            <button className="btn dark" onClick={() => onBill(t)}>Addition</button>
          )}
        </article>
      ))}
    </div>
  );
}
