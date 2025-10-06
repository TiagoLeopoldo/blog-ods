import { useLocation, Link } from 'react-router-dom';
import './NaoEncontrada.css';

const NaoEncontrada = () => {
  const location = useLocation();

  return (
    <div className="erro-container">
      <h1 className="erro-titulo">Página não encontrada 😕</h1>
      <p className="erro-mensagem">
        A URL <code>{location.pathname}</code> não corresponde a nenhuma página existente.
      </p>
      <p className="erro-sugestao">
        Verifique se o endereço está correto ou volte para a <Link to="/">página inicial</Link>.
      </p>
    </div>
  );
};

export default NaoEncontrada;