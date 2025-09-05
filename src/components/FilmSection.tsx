
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const FilmSection = () => {
  const [filmTitle, setFilmTitle] = useState("Film Coming Soon");
  const [videoLink, setVideoLink] = useState("https://www.youtube.com/watch?v=example");

  // Load film data from Supabase or localStorage
  useEffect(() => {
    async function fetchFilmData() {
      try {
        const { data, error } = await supabase
          .from('film_section')
          .select('*')
          .single();
        
        if (error) throw error;
        
        if (data) {
          setFilmTitle(data.title);
          setVideoLink(data.video_link);
        }
      } catch (error) {
        console.error('Error fetching film data:', error);
        
        // Fallback to localStorage if Supabase fails
        const savedFilmTitle = localStorage.getItem('filmTitle');
        const savedVideoLink = localStorage.getItem('filmVideoLink');
        
        if (savedFilmTitle) {
          setFilmTitle(savedFilmTitle);
        }
        
        if (savedVideoLink) {
          setVideoLink(savedVideoLink);
        }
      }
    }
    
    fetchFilmData();
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Film strip borders */}
      <div className="absolute top-0 w-full h-8 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMHB4IiB2aWV3Qm94PSIwIDAgMTAwIDEwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik0wIDBoMTB2MTBIMHpNMjAgMGgxMHYxMEgyMHpNNDAgMGgxMHYxMEg0MHpNNjAgMGgxMHYxMEg2MHpNODAgMGgxMHYxMEg4MHoiIGZpbGw9ImJsYWNrIi8+PC9zdmc+')] bg-repeat-x"></div>
      <div className="absolute bottom-0 w-full h-8 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMHB4IiB2aWV3Qm94PSIwIDAgMTAwIDEwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik0wIDBoMTB2MTBIMHpNMjAgMGgxMHYxMEgyMHpNNDAgMGgxMHYxMEg0MHpNNjAgMGgxMHYxMEg2MHpNODAgMGgxMHYxMEg4MHoiIGZpbGw9ImJsYWNrIi8+PC9zdmc+')] bg-repeat-x"></div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Video section */}
          <div className="w-full lg:w-1/2 aspect-video bg-black rounded-lg overflow-hidden">
            {videoLink ? (
              <iframe
                src={videoLink.replace('watch?v=', 'embed/')}
                title="Video player"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white">
                This video is unavailable
              </div>
            )}
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 flex items-center justify-center lg:justify-start">
              <span className="mr-3">🎬</span>
              {filmTitle}
            </h2>
            <a 
              href={videoLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 border-2 border-black rounded-full hover:bg-black hover:text-white transition-colors"
            >
              <span className="mr-2">Watch Now</span>
              <span>🎥</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FilmSection;
