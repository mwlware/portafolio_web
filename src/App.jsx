import { lazy, Suspense } from 'react';
import Footer from './sections/Footer.jsx';
import Navbar from './sections/Navbar.jsx';
import Loader from './components/Loader.jsx';
import LanguageToggle from './components/LanguageToggle.jsx';

const Hero = lazy(() => import('./sections/Hero.jsx'));
const About = lazy(() => import('./sections/About.jsx'));
const Contact = lazy(() => import('./sections/Contact.jsx'));
const Projects = lazy(() => import('./sections/Projects.jsx'));
const WorkExperience = lazy(() => import('./sections/Experience.jsx'));

const App = () => {
  return (
    <main className="w-full relative">
      <LanguageToggle />
      <Navbar />
      <Suspense fallback={<Loader />}>
        <Hero />
        <WorkExperience />
        <About />
        <Projects />
        <Contact />
      </Suspense>
      <Footer />
    </main>
  );
};

export default App;
