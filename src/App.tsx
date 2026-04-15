import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Schedule from './components/Schedule';
import Speakers from './components/Speakers';
import Venue from './components/Venue';
import Register from './components/Register';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[hsl(222,47%,4%)] text-white overflow-x-hidden">
      {/* Noise overlay for subtle texture */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <Highlights />

        <div className="max-w-7xl mx-auto px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <Schedule />

        <div className="max-w-7xl mx-auto px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <Speakers />

        <div className="max-w-7xl mx-auto px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <Venue />

        <div className="max-w-7xl mx-auto px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <Register />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
