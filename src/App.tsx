// App.tsx or main layout file
import AutoSlidingCards from './components/AutoSlidingCards';
import ContactForm from './components/contactForm';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import NavBar from './components/Navbar';
import PortfolioSlider from './components/PortFolioSlider';
import SEOStatsSection from './components/SeoStatSection';

const App: React.FC = () => {
  return (
    <>
      <NavBar />
      
      <section id="home">
        {/* Hero content */}
        <HeroSection />
      </section>
      
      <section id="services">
        <AutoSlidingCards />
        {/* Services content */}
      </section>
      
      <section id="about">
        <SEOStatsSection />
        {/* About content */}
      </section>
      
      <section id="gallery">
        <PortfolioSlider />
        {/* Gallery content */}
      </section>
      
      <section id="contact">
        <ContactForm />
        {/* Contact content */}
      </section>
      <Footer />
    </>
  );
}

export default App;