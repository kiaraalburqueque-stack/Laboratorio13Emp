import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__brand">
        Tech<span>Store</span>
      </NavLink>
      <nav className="navbar__links">
        <NavLink to="/" end>
          Catálogo
        </NavLink>
        <NavLink to="/products/new">Nuevo producto</NavLink>
      </nav>
    </header>
  );
}
