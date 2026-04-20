import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer id="contact" style={{ background: 'var(--bg-color)', borderTop: '1px solid var(--border-color)', padding: '4rem 0 2rem' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: '2rem' }}>Contacto</h2>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem' }}>
          <a href="https://github.com/GermanMetzger" style={{ fontSize: '2rem', color: 'var(--secondary-color)', transition: 'color 0.3s' }} className="social-icon">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/german-metzger-aa3b0b239/" style={{ fontSize: '2rem', color: 'var(--secondary-color)', transition: 'color 0.3s' }} className="social-icon">
            <FaLinkedin />
          </a>
        </div>
        
        <p style={{ fontStyle: 'italic', marginBottom: '2rem', color: 'var(--secondary-color)' }}>
          "El buen código es como un buen chiste, no necesita ser explicado."
        </p>
        
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--primary-color)' }}>
          ~ Germán
        </div>
        
        <p style={{ fontSize: '0.9rem', color: 'var(--secondary-color)' }}>
          &copy; {new Date().getFullYear()} Germán Metzger. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;