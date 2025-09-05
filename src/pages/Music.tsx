import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Card } from "@/components/ui/card";

const Music = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow pt-10 bg-gradient-to-br from-[#f3f0e9] to-[#e7f0f0]">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Spotify Player Section */}
            <div className="bg-[#282828] rounded-lg p-6 shadow-xl">
              <iframe
                src="https://open.spotify.com/embed/artist/1FLNeugH7jIkR2nSb9ufNL"
                width="100%"
                height="380"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-md"
              />
            </div>

            {/* Text Section (Replaces Latest Releases) */}
            <div className="text-section">
              <h2 className="text-3xl font-bold mb-4">Feel the Rhythm with Puja Ghosh D.</h2>
              <p className="about-music text-gray-700">
              Discover the soulful melodies and captivating rhythms of Puja Ghosh. Her music blends tradition with modern soundscapes, offering a heartfelt experience that resonates with every listener. Tune in and let the music tell its story.

              </p>
              <div className="mt-8 lg:col-span-2">
              <h3 className="text-xl font-bold mb-4">Listen on</h3>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/puja_ghoshd?igsh=OHNyNTM1azBudWdt" target="_blank" rel="noopener noreferrer">
                  <img src="/social_media_icons/icon-instagram.png" alt="Instagram Icon" className="w-10 h-10 object-contain" />
                </a>
                <a href="https://www.facebook.com/pooja.gda/" target="_blank" rel="noopener noreferrer">
                  <img src="/social_media_icons/icon-facebook.png" alt="Facebook Icon" className="w-10 h-10 object-contain" />
                </a>
                <a href="https://www.youtube.com/@pujaghoshd27" target="_blank" rel="noopener noreferrer">
                  <img src="/social_media_icons/logo-youtube.svg" alt="YouTube Icon" className="w-10 h-10 object-contain" />
                </a>
                <a href="https://open.spotify.com/artist/1FLNeugH7jIkR2nSb9ufNL" target="_blank" rel="noopener noreferrer">
                  <img src="/social_media_icons/icon-spotify.png" alt="Spotify Icon" className="w-10 h-10 object-contain" />
                </a>
                <a href="https://music.apple.com/us/artist/puja-ghosh-d/1784679387" target="_blank" rel="noopener noreferrer">
                  <img src="/social_media_icons/apple-music.svg" alt="Apple Music Icon" className="w-10 h-10 object-contain" />
                </a>
              </div>
            </div>
          </div>
        </div>
            </div>

          
      </main>

      <Footer />
    </div>
  );
};

export default Music;
