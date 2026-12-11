import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectKitchenOrders } from '../features/orders/ordersSlice';

export default function Navbar() {
  const pending = useSelector(selectKitchenOrders).length;
  return (
    <header className="nav">
      <span className="logo">RestoGo</span>
      <nav>
        <NavLink to="/tables">Salle</NavLink>
        <NavLink to="/kitchen">Cuisine{pending > 0 && <b className="pill">{pending}</b>}</NavLink>
        <NavLink to="/dishes">Carte</NavLink>
        <NavLink to="/report">Rapport</NavLink>
      </nav>
    </header>
  );
}
