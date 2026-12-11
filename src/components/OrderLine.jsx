import { dh } from '../constants';

export default function OrderLine({ ligne, dish, dispatch }) {
  const id = ligne.dishId;
  return (
    <li className="line">
      <div className="line-top">
        <span>{dish?.nom}</span>
        <div className="qty">
          <button type="button" onClick={() => dispatch({ type: 'dec', id })} aria-label="Moins">−</button>
          <b>{ligne.qte}</b>
          <button type="button" onClick={() => dispatch({ type: 'add', id })} aria-label="Plus">+</button>
        </div>
        <strong>{dh((dish?.prix || 0) * ligne.qte)}</strong>
      </div>
      <input placeholder="Remarque (ex. sans oignon)" value={ligne.remarque}
        onChange={(e) => dispatch({ type: 'note', id, value: e.target.value })} />
    </li>
  );
}
