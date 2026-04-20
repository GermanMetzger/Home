import { motion } from 'framer-motion';

const projectsData = [
  {
    title: 'MEDITURNOS',
    description: 'Sistema integral de gestión de turnos médicos. Facilita la administración de horarios, pacientes y consultas para profesionales de la salud.',
    tech: ['React', 'Node.js', 'Express', 'MySQL'],
    github: 'https://github.com/A-Confirmar',
    demo: 'https://medi-turnos.vercel.app/',
    image: '🏥'
  },
  {
    title: 'Generador de Rotaciones GV (Desarrollo)',
    description: 'Aplicación web diseñada para automatizar y organizar la rotación de turnos y horarios de personal de manera eficiente.',
    tech: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/GermanMetzger/Generador-de-rotaciones',
    demo: 'https://generador-de-rotaciones.vercel.app/',
    image: '🗓️'
  },
  {
    title: '¿Quién quiere ser millonario?',
    description: 'Juego de preguntas y respuestas al estilo del clásico programa de televisión.',
    tech: ['React', 'CSS'],
    github: 'https://github.com/GermanMetzger/Who-wants-to-be-a-millionaire',
    demo: 'https://who-wants-to-be-a-millionaire-nine.vercel.app/',
    image: '💰'
  },
  {
    title: 'Knucklebones',
    description: 'Juego de dados estratégico y divertido.',
    tech: ['React', 'Node.js'],
    github: 'https://github.com/GermanMetzger/Knuclebones',
    demo: 'https://knuclebones.vercel.app/',
    image: '🎲'
  },
  {
    title: 'Gestor de peliculas',
    description: 'Primer proyeto de react para la facultad de desarrollo web.',
    tech: ['React'],
    github: 'https://github.com/GermanMetzger/tp1_react_2025/tree/master',
    demo: 'https://tp1-react-2025.vercel.app/',
    image: '🎥'
  }
];

const Projects = () => {
  return (
    <section id="projects" style={{ background: 'var(--bg-color)' }}>
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Proyectos
        </motion.h2>
        
        <p style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--secondary-color)' }}>
          Aquí están los proyectos de los que más orgulloso me siento.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15, type: 'spring', stiffness: 100 }}
              style={{ background: 'var(--card-bg)', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ height: '200px', background: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', color: '#fff' }}>
                {project.image}
              </div>
              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                <p style={{ color: 'var(--secondary-color)', marginBottom: '1rem', flex: 1 }}>{project.description}</p>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {project.tech.map((t, i) => (
                    <span key={i} style={{ padding: '0.3rem 0.8rem', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '20px', fontSize: '0.8rem' }}>
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ flex: 1, padding: '0.5rem' }}>GitHub</a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ flex: 1, padding: '0.5rem' }}>Demo</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;