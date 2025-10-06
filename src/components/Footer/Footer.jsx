import './Footer.css';

const Footer = () => {
  return (
    <>
      <p>© {new Date().getFullYear()} Tiago de Noronha Leopoldo — Blog Sustentável</p>
      <p>
        <a href="https://github.com/TiagoLeopoldo" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>{' | '}
        <a href="https://www.linkedin.com/in/tiago-noronha-leopoldo" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </p>
      <p>Promovendo consciência ambiental e conhecimento confiável sobre sustentabilidade.</p>
    </>
  );
};

export default Footer;