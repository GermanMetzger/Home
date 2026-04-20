import { motion } from 'framer-motion';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';

const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav style={{ position: 'fixed', top: 0, width: '100%', background: 'var(--bg-color)', zIndex: 1000, borderBottom: '1px solid var(--border-color)', padding: '1rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Germán Metzger</a>
        
        <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center', '@media(maxWidth: 768px)': { display: 'none' } }} className="nav-links">
          <li><a href="#about">Sobre mí</a></li>
          <li><a href="#projects">Proyectos</a></li>
          <li><a href="#tools">Herramientas</a></li>
          <li><a href="#contact">Contacto</a></li>
          <li>
            <button onClick={toggleTheme} style={{ fontSize: '1.2rem', display: 'flex' }}>
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;