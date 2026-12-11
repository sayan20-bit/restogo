import { useSelector } from 'react-redux';
import KitchenScreen from '../components/KitchenScreen';
import { ErrorMsg } from '../components/Loader';

export default function KitchenPage() {
  const error = useSelector((s) => s.orders.error);
  return (<><h1>Écran cuisine</h1><p className="muted">Mise à jour automatique toutes les 10 secondes.</p><ErrorMsg message={error} /><KitchenScreen /></>);
}
