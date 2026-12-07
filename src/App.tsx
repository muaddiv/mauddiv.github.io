import { Suspense, lazy, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import { useLenis } from './hooks/useLenis';

const Experience    = lazy(() => import('./components/sections/Experience'));
const Certification = lazy(() => import('./components/sections/Certification'));
const Projects      = lazy(() => import('./components/sections/Projects'));
const Education     = lazy(() => import('./components/sections/Education'));

function SectionFallback() {
  return <div className="min-h-screen" aria-hidden="true" />;
}

export default function App() {
  useLenis();

  // Apply saved theme on mount (also handled inline in index.html for no-flash)
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) document.documentElement.setAttribute('data-theme', saved);
  }, []);

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <Experience />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Certification />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Education />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
