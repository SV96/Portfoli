import Header from './components/Header';
import Intro from './components/Intro';
import Work from './components/Work';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useVisitorTracking from './hooks/useVisitorTracking';

export default function App() {
  useVisitorTracking();
  return (
    <div id="top" className="mx-auto max-w-5xl px-6 sm:px-10">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Intro />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
