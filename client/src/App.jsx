import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import StarsBackground from './components/ui/StarsBackground';

function App() {
  return (
    <div className="relative min-h-screen bg-space-900 text-soft-white flex flex-col font-inter">
      {/* Global Background Effect */}
      <StarsBackground />

      <div className="z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
             <Route path="/" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
