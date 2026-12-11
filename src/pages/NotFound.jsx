import { Link } from 'react-router-dom';
export default function NotFound() {
  return (<div className="card detail"><h1>Page introuvable</h1><p className="muted">Cette adresse n'existe pas ou la ressource a été supprimée.</p><Link className="btn" to="/tables">Retour à la salle</Link></div>);
}
