
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";

interface MusicTrack {
  id: number;
  title: string;
  image: string;
  spotifyLink: string;
}

const MusicSection = () => {
  const [musicItems, setMusicItems] = useState<MusicTrack[]>([
    {
      id: 1,
      title: "Befikar",
      image: "/Latest_Music_Cover/Befikar.png",
      spotifyLink: "https://open.spotify.com"
    },
    {
      id: 2,
      title: "sapne mere.png",
      image: "/Latest_Music_Cover/sapne mere.png",
      spotifyLink: "https://open.spotify.com"
    },
    {
      id: 3,
      title: "Tails of Joy.png",
      image: "/Latest_Music_Cover/Tails of Joy.png",
      spotifyLink: "https://open.spotify.com"
    }
  ]);

  useEffect(() => {
    async function fetchMusicTracks() {
      try {
        const { data, error } = await supabase
          .from('music_tracks')
          .select('*')
          .order('id', { ascending: true });
        
        if (error) throw error;
        
        if (data && data.length > 0) {
          setMusicItems(data);
        }
      } catch (error) {
        console.error('Error fetching music tracks:', error);
        
        // Fallback to localStorage if Supabase fails
        const savedTracks = localStorage.getItem('musicTracks');
        if (savedTracks) {
          try {
            setMusicItems(JSON.parse(savedTracks));
          } catch (error) {
            console.error('Failed to parse tracks from localStorage', error);
          }
        }
      }
    }
    
    fetchMusicTracks();
  }, []);

  return (
    <section className="py-6 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center text-black">Latest Music</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {musicItems.map((item) => (
            <Card key={item.id} className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <a href={item.spotifyLink} target="_blank" rel="noopener noreferrer" className="block">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4 text-center">
                    <h3 className="text-xl font-semibold text-black">{item.title}</h3>
                    <p className="text-sm text-gray-600 mt-2">Listen on Spotify</p>
                  </div>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="/my-work/music" className="inline-block text-black border-b-2 border-black pb-1 hover:opacity-80 transition-opacity">
            View All Music
          </a>
        </div>
      </div>
    </section>
  );
};

export default MusicSection;
