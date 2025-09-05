import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AboutSection = () => {
  return (
    <section id="about" className="py-10 bg-[#FDF6F0]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <img 
              src="/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png" 
              alt="PUJA GHOSH D." 
              className="rounded-md shadow-lg w-full h-auto"
            />
          </div>
          <div className="w-full md:w-1/2 flex flex-col items-center text-center md:items-start md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">About Me</h2>
            <p className="text-lg mb-4 text-black/80">
              PUJA GHOSH D. is a versatile singer and performer. She is trained in Indian Classical, Semi-Classical.
            </p>
            <p className="text-lg mb-6 text-black/80">
              She is also an educator with years of experience teaching music to students of all ages. Her courses on Keyboard and Harmonium have helped numerous students master these instruments.
            </p>
            <Button asChild className="bg-black text-white hover:bg-black/80">
              <Link to="https://www.youtube.com/@pujaghoshd27">Visit Channel</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
