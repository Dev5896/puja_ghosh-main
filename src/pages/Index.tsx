
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import MusicSection from "../components/MusicSection";
import FilmSection from "../components/FilmSection";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <AboutSection />
      <MusicSection />
      <FilmSection />
      {/* <Newsletter /> */}
      <Footer />
    </main>
  );
};

export default Index;
