import './App.css';
import { Routes, Route } from 'react-router-dom';
import Artigo from './pages/Artigo/Artigo';
import Artigos from './pages/Artigos/Artigos';
import Home from './pages/Home/Home';
import NaoEncontrada from './pages/NaoEncontrada/NaoEncontrada';
import SobreODS from './pages/SobreODS/SobreODS';
import Menu from './components/Menu/Menu';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <header className="header">
        <Menu />
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artigos" element={<Artigos />} />
          <Route path="/artigos/:id" element={<Artigo />} />
          <Route path="/sobre-vida-terrestre" element={<SobreODS />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <footer className="footer">
        <Footer />
      </footer>
    </>
  );
}

export default App;