
import { Starfield } from './components/ui compononents/LiveBg';
import Home from './pages/Home';
import ComingSoon from './pages/ComingSoon';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import { MobileCTA } from './components/MobileCTA';

export default function App() {
  const currentPath = window.location.pathname.toLowerCase();

  const comingSoonPages = [
    '/free-ebook',
    '/blog',
    '/faq',
  ];

  const isComingSoonPage = comingSoonPages.includes(currentPath);

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#0f0814] font-['Manrope'] text-[#f0e8d0]">
      <Starfield />

      <div className="relative z-10">
        <NavBar />

        {isComingSoonPage ? (
          <ComingSoon />
        ) : (
          <>
            <Home />
            <MobileCTA />
          </>
        )}

        <Footer />
      </div>
    </div>
  );
}
