import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Tools from './components/Tools';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [theme, setTheme] = useState('dark');
  const [transitionState, setTransitionState] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = (e) => {
    if (transitionState) return;

    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const x = e?.clientX ?? window.innerWidth / 2;
    const y = e?.clientY ?? window.innerHeight / 2;

    const isToLight = nextTheme === 'light';

    setTransitionState({
      id: Date.now(),
      x,
      y,
      color: isToLight ? '#f9fafb' : '#0f172a',
    });

    setTimeout(() => {
      setTheme(nextTheme);
    }, 300);

    setTimeout(() => {
      setTransitionState(null);
    }, 300 + 400); // 300ms for theme change + 400ms for animation
  };

  return (
    <>
      <AnimatePresence>
        {transitionState && (
          <motion.div
            key={transitionState.id}
            initial={{
              width: '50px',
              height: '50px',
              left: transitionState.x,
              top: transitionState.y,
              borderRadius: '50%',
              backgroundColor: transitionState.color,
              position: 'fixed',
              zIndex: 99999,
              pointerEvents: 'none',
              x: '-50%',
              y: '-50%',
              scale: 0,
            }}
            animate={{
              scale: 100,
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.15 }
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </AnimatePresence>

      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Tools />
      </main>
      <Footer />
    </>
  );
}

export default App;
