import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { deleteDish, toggleDish } from '../features/dishes/dishesSlice';
import { dh } from '../constants';

export default function DishCard({ dish }) {
  const dispatch = useDispatch();
  const remove = () => {
    if (window.confirm(`Supprimer « ${dish.nom} » ?`)) dispatch(deleteDish(dish.id));
  };
  return (
    <article className={`card dish ${dish.disponible ? '' : 'off'}`}>
      <div>
        <Link to={`/dishes/${dish.id}`} className="dish-name">{dish.nom}</Link>
        <p className="muted">{dish.categorie}</p>
      </div>
      <strong className="price">{dh(dish.prix)}</strong>
      <div className="row">
        <button className="btn ghost" onClick={() => dispatch(toggleDish({ id: dish.id, disponible: !dish.disponible }))}>
          {dish.disponible ? 'Marquer épuisé' : 'Remettre en vente'}
        </button>
        <Link className="btn ghost" to={`/dishes/${dish.id}/edit`}>Modifier</Link>
        <button className="btn danger" onClick={remove}>Supprimer</button>
      </div>
    </article>
  );
}
