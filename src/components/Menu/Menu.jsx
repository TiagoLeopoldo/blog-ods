import { Link } from 'react-router-dom';
import './Menu.css';
const Menu = () => {
  return (
    <nav className="navbar">
      <Link className="link" to="/">Home</Link>
      <Link className="link" to="/sobre-vida-terrestre">Sobre Vida Terrestre</Link>
      <Link className="link" to="/artigos">Artigos</Link>
    </nav>
  )
}

export default Menu;