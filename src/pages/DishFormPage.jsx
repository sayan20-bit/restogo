import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import DishForm from '../components/DishForm';
import { addDish, updateDish } from '../features/dishes/dishesSlice';
import NotFound from './NotFound';

export default function DishFormPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list, status } = useSelector((s) => s.dishes);
  const editing = Boolean(id);
  const dish = list.find((d) => d.id === Number(id));

  if (editing && status !== 'succeeded') return <p className="muted">Chargement…</p>;
  if (editing && !dish) return <NotFound />;

  const submit = async (data) => {
    const res = await dispatch(editing ? updateDish({ ...dish, ...data }) : addDish(data));
    if (res.error) return alert(res.error.message);
    navigate('/dishes');
  };

  return (
    <>
      <h1>{editing ? `Modifier « ${dish.nom} »` : 'Nouveau plat'}</h1>
      <DishForm initial={dish} onSubmit={submit} submitLabel={editing ? 'Enregistrer' : 'Ajouter le plat'} />
    </>
  );
}
