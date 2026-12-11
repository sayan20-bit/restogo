import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { dh } from '../constants';
import NotFound from './NotFound';

export default function DishDetailsPage() {
  const { id } = useParams();
  const { list, status } = useSelector((s) => s.dishes);
  const dish = list.find((d) => d.id === Number(id));
  if (status !== 'succeeded') return <p className="muted">Chargement…</p>;
  if (!dish) return <NotFound />;
  return (
    <article className="card detail">
      <h1>{dish.nom}</h1>
      <p className="muted">{dish.categorie}</p>
      <p className="big">{dh(dish.prix)}</p>
      <p>{dish.disponible ? 'Disponible à la carte' : 'Actuellement épuisé'}</p>
      <div className="row">
        <Link className="btn" to={`/dishes/${dish.id}/edit`}>Modifier</Link>
        <Link className="btn ghost" to="/dishes">Retour à la carte</Link>
      </div>
    </article>
  );
}
