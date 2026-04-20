import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5 }}
          style={{ fontSize: '4rem', marginBottom: '1rem' }}
        >
          ¡Hola! Soy <span style={{ color: 'var(--primary-color)' }}>Germán Metzger</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ fontSize: '1.5rem', color: 'var(--secondary-color)', marginBottom: '2rem' }}
        >
          Me gusta resolver problemas con código.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}
        >
          <a href="#projects" className="btn btn-primary">Ver Proyectos</a>
          <a href="#about" className="btn btn-outline">Sobre mí</a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;