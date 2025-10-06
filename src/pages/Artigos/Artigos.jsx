import { artigos } from "../../data/data";
import { Link } from "react-router-dom";
import './Artigos.css';

const Artigos = () => {
  return (
    <div className="container">
      <h1 className="titulo">Artigos</h1>
      <ul className="lista">
        {artigos.map((artigo) => (
          <li key={artigo.id} className="item">
            <Link to={`/artigos/${artigo.id}`} className="link">
              {artigo.titulo}
            </Link>
            <p className="resumo">{artigo.resumo}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Artigos;