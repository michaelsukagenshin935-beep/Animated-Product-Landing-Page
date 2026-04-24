import HeroSection from './assets/components/HeroSection';
import FeaturesSection from './assets/components/FeaturesSection';
import GallerySection from './assets/components/GallerySection';
import CTASection from './assets/components/CTASection';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <HeroSection />
      <FeaturesSection />
      <GallerySection />
      <CTASection />
    </div>
  );
}

export default App;
