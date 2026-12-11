import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addOrder } from '../features/orders/ordersSlice';
import { CATEGORIES, dh } from '../constants';
import OrderLine from './OrderLine';

function reducer(state, a) {
  switch (a.type) {
    case 'add': {
      const found = state.find((l) => l.dishId === a.id);
      return found
        ? state.map((l) => (l.dishId === a.id ? { ...l, qte: l.qte + 1 } : l))
        : [...state, { dishId: a.id, qte: 1, remarque: '' }];
    }
    case 'dec':
      return state.map((l) => (l.dishId === a.id ? { ...l, qte: l.qte - 1 } : l)).filter((l) => l.qte > 0);
    case 'note':
      return state.map((l) => (l.dishId === a.id ? { ...l, remarque: a.value } : l));
    case 'reset':
      return [];
    default:
      return state;
  }
}

export default function OrderBuilder({ table }) {
  const [lignes, dispatch] = useReducer(reducer, []);
  const [cat, setCat] = useState(CATEGORIES[1]);
  const [error, setError] = useState('');
  const dishes = useSelector((s) => s.dishes.list);
  const reduxDispatch = useDispatch();
  const navigate = useNavigate();
  const firstBtn = useRef(null);

  useEffect(() => { firstBtn.current?.focus(); }, []);

  const available = useMemo(() => dishes.filter((d) => d.disponible && d.categorie === cat), [dishes, cat]);
  const total = useMemo(
    () => lignes.reduce((sum, l) => sum + (dishes.find((d) => d.id === l.dishId)?.prix || 0) * l.qte, 0),
    [lignes, dishes]
  );
  const add = useCallback((id) => dispatch({ type: 'add', id }), []);

  const send = async () => {
    if (lignes.length === 0) return setError('Ajoutez au moins un plat.');
    setError('');
    const res = await reduxDispatch(addOrder({
      tableId: table.id, lignes, statut: 'en cours', total, date: new Date().toISOString(),
    }));
    if (addOrder.fulfilled.match(res)) navigate('/tables');
    else setError(res.error.message);
  };

  return (
    <div className="builder">
      <section>
        <div className="tabs">
          {CATEGORIES.map((c, i) => (
            <button key={c} ref={i === 0 ? firstBtn : null} className={c === cat ? 'active' : ''} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="grid">
          {available.map((d) => (
            <button key={d.id} className="card pick" onClick={() => add(d.id)}>
              <span>{d.nom}</span><strong>{dh(d.prix)}</strong>
            </button>
          ))}
          {available.length === 0 && <p className="muted">Aucun plat disponible dans cette catégorie.</p>}
        </div>
      </section>
      <aside className="card ticket">
        <h3>Table {table.numero}</h3>
        {lignes.length === 0 ? <p className="muted">Touchez un plat pour l'ajouter.</p> : (
          <ul>{lignes.map((l) => <OrderLine key={l.dishId} ligne={l} dish={dishes.find((d) => d.id === l.dishId)} dispatch={dispatch} />)}</ul>
        )}
        <p className="total">Total <strong>{dh(total)}</strong></p>
        {error && <p className="error">{error}</p>}
        <div className="row">
          <button className="btn" onClick={send}>Envoyer en cuisine</button>
          <button className="btn ghost" onClick={() => dispatch({ type: 'reset' })}>Vider</button>
        </div>
      </aside>
    </div>
  );
}
