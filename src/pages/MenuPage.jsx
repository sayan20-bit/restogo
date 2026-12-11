import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DishCard from '../components/DishCard';
import { Loader, ErrorMsg } from '../components/Loader';
import { CATEGORIES } from '../constants';

export default function MenuPage() {
  const { list, status, error } = useSelector((s) => s.dishes);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Toutes');

  const shown = useMemo(
    () => list.filter((d) => (cat === 'Toutes' || d.categorie === cat) && d.nom.toLowerCase().includes(q.toLowerCase())),
    [list, q, cat]
  );

  return (
    <>
      <div className="head">
        <h1>La carte</h1>
        <Link className="btn" to="/dishes/new">Ajouter un plat</Link>
      </div>
      <div className="row filters">
        <input placeholder="Rechercher un plat" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={cat} onChange={(e) => setCat(e.target.value)}>
          {['Toutes', ...CATEGORIES].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <ErrorMsg message={error} />
      {status === 'loading' ? <Loader /> : (
        <div className="grid">{shown.map((d) => <DishCard key={d.id} dish={d} />)}</div>
      )}
      {status === 'succeeded' && shown.length === 0 && <p className="muted">Aucun plat ne correspond à la recherche.</p>}
    </>
  );
}
