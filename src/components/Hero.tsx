
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Hero Background */}
      <div className="absolute inset-0 bg-[#FDF6F0]">
        <img 
          src="/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png" 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FDF6F0]/50 to-[#FDF6F0]"></div>
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto px-4 pt-32 pb-20 flex flex-col items-center justify-center min-h-screen text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-black">
          PUJA GHOSH D.
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-black/80">
          Singer | Songwriter | Music Educator
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-black text-white hover:bg-black/80">
            <Link to="https://music.youtube.com/channel/UCBVe3omNTVSRydZGcifL41g?si=-K23L0zgTAyz-go2">Listen to Music</Link>
          </Button>
               </div>
      </div>
    </div>
  );
};

export default Hero;
