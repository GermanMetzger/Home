import { motion } from 'framer-motion';
import { FaNodeJs, FaReact, FaDatabase, } from 'react-icons/fa';
import { SiExpress, SiSocketdotio, SiMysql, SiN8N } from 'react-icons/si';
import { FaCode } from 'react-icons/fa';

const Tools = () => {
  return (
    <section id="tools" style={{ background: 'var(--card-bg)' }}>
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Herramientas y Recursos
        </motion.h2>

        <p style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--secondary-color)' }}>
          Mi stack ideal y las cosas que uso día a día.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', justifyContent: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{ flex: '1 1 300px', background: 'var(--bg-color)', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
          >
            <h3 style={{ borderBottom: '2px solid var(--primary-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Stack Ideal</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.2rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FaNodeJs color="#68A063" size="1.5em" /> Node.js</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><SiExpress color="var(--text-color)" size="1.5em" /> Express</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><SiSocketdotio color="var(--text-color)" size="1.5em" /> Socket.io</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><SiMysql color="#4479A1" size="1.5em" /> MySQL</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FaReact color="#61DAFB" size="1.5em" /> React</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><SiN8N color="#FF6D5A" size="1.5em" /> n8n</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{ flex: '1 1 300px', background: 'var(--bg-color)', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
          >
            <h3 style={{ borderBottom: '2px solid var(--primary-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Herramientas & Pasión</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.2rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FaCode color="#007ACC" size="1.5em" /> VS Code</li>
            </ul>
            <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Me apasiona crear:</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span style={{ padding: '0.5rem 1rem', background: 'var(--primary-color)', color: '#fff', borderRadius: '20px' }}>Bots</span>
              <span style={{ padding: '0.5rem 1rem', background: 'var(--primary-color)', color: '#fff', borderRadius: '20px' }}>Juegos</span>
              <span style={{ padding: '0.5rem 1rem', background: 'var(--primary-color)', color: '#fff', borderRadius: '20px' }}>Chats en tiempo real</span>
              <span style={{ padding: '0.5rem 1rem', background: 'var(--primary-color)', color: '#fff', borderRadius: '20px' }}>Sistemas de Gestión</span>
              <span style={{ padding: '0.5rem 1rem', background: 'var(--primary-color)', color: '#fff', borderRadius: '20px' }}>Herramientas Web</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Tools;