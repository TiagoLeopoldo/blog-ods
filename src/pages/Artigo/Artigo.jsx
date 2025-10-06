import { useParams } from 'react-router-dom';
import { artigos } from '../../data/data';
import './Artigo.css';

const Artigo = () => {
  const { id } = useParams();
  const artigoSelecionado = artigos.find((artigo) => artigo.id === parseInt(id));

  if (!artigoSelecionado) {
    return <p className="erro">Artigo não encontrado.</p>;
  }

  return (
    <div className="container">
      <h1 className="titulo">{artigoSelecionado.titulo}</h1>
      {artigoSelecionado.conteudoCompleto.split('\n').map((paragrafo, index) => (
        <p key={index} className="paragrafo">{paragrafo.trim()}</p>
      ))}
    </div>
  );
};

export default Artigo;