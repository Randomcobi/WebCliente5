import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Pasos from './components/Pasos.jsx';
import Umas from './components/Umas.jsx';
import Carreras from './components/Carreras.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-pista font-sans text-tinta dark:bg-noche dark:text-pista">
      <Header />
      <main>
        <Hero />
        <Pasos />
        <Umas />
        <Carreras />
      </main>
      <Footer />
    </div>
  );
}
