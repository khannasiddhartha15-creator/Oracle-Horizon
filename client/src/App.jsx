
import { Starfield } from './components/ui compononents/LiveBg';
import Home from './pages/Home';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import { MobileCTA } from './components/MobileCTA';

export default function App() {
  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#0f0814] font-['Manrope'] text-[#f0e8d0]">
      <Starfield />

      <div className="relative z-10">
        <NavBar />
        <Home />
        <MobileCTA />
        <Footer />
      </div>
    </div>
  );
}
