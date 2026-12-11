import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import OrderBuilder from '../components/OrderBuilder';
import NotFound from './NotFound';

export default function NewOrderPage() {
  const { tableId } = useParams();
  const { list, status } = useSelector((s) => s.tables);
  const table = list.find((t) => t.id === Number(tableId));
  if (status !== 'succeeded') return <p className="muted">Chargement…</p>;
  if (!table) return <NotFound />;
  if (table.etat !== 'libre') return <p className="error">La table {table.numero} est déjà occupée.</p>;
  return (<><h1>Nouvelle commande</h1><OrderBuilder table={table} /></>);
}
