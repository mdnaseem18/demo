import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Founder from '../components/Founder';
import Services from '../components/Services';
import Process from '../components/Process';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Founder />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
