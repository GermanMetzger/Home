import { motion } from 'framer-motion';
import foto from '../assets/perfil.jpg';
import cv from '../assets/CV.pdf';

const About = () => {
  return (
    <section id="about" style={{ background: 'var(--card-bg)' }}>
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Sobre mí
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, x: -80, scale: 0.8 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: "spring", stiffness: 80, duration: 0.6 }}
            style={{ textAlign: 'center' }}
          >
            {/* Placeholder for illustration/image */}
            <img src={foto} alt="Germán Metzger" style={{ width: '250px', height: '250px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--primary-color), var(--hover-color))', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '4rem', fontWeight: 'bold' }} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: "spring", stiffness: 80, duration: 0.6, delay: 0.2 }}
          >
            <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
              Me recibí de la facultad y soy <strong>Técnico Universitario en la Universidad Nacional del Comahue (UNCo)</strong>.
            </p>
            <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
              Disfruto mucho creando soluciones útiles desde cero, ya sean sistemas de gestión médica o herramientas para automatizar procesos del día a día.
            </p>
            <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>
              "Me gusta resolver problemas con código."
            </p>
            
            <h3 style={{ marginTop: '2rem' }}>Mi camino</h3>
            <ul style={{ borderLeft: '2px solid var(--primary-color)', paddingLeft: '1.5rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '-1.85rem', top: '0.2rem', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary-color)' }}></span>
                <strong>Actualidad</strong> - Desarrollando aplicaciones y buscando nuevos desafíos como Técnico Universitario.
              </li>
              <li style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '-1.85rem', top: '0.2rem', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary-color)' }}></span>
                <strong>Antes</strong> - Descubriendo el mundo de la programación y el desarrollo web.
              </li>
            </ul>

            <div style={{ marginTop: '2rem' }}>
              <a href={cv} className="btn btn-outline" download>Descargar CV</a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;