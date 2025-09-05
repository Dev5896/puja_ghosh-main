
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Film, Play } from "lucide-react";
import { supabase } from "@/lib/supabase";

const FilmDashboard = () => {
  const { toast } = useToast();
  const [filmTitle, setFilmTitle] = useState("Film Coming Soon");
  const [videoLink, setVideoLink] = useState("https://www.youtube.com/watch?v=example");
  const [isLoading, setIsLoading] = useState(false);

  // Load film data from Supabase on component mount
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

  const handleSave = async () => {
    setIsLoading(true);
    
    try {
      // Save to both Supabase and localStorage for redundancy
      const { error } = await supabase
        .from('film_section')
        .upsert({ 
          id: 1, 
          title: filmTitle, 
          video_link: videoLink 
        }, { 
          onConflict: 'id' 
        });
      
      if (error) throw error;
      
      // Backup to localStorage
      localStorage.setItem('filmTitle', filmTitle);
      localStorage.setItem('filmVideoLink', videoLink);
      
      toast({
        title: "Changes saved",
        description: "Your film section changes have been updated and will be visible on the website."
      });
    } catch (error) {
      console.error('Error saving film data:', error);
      
      // Save to localStorage as fallback
      localStorage.setItem('filmTitle', filmTitle);
      localStorage.setItem('filmVideoLink', videoLink);
      
      toast({
        title: "Changes saved locally",
        description: "Could not save to database, but changes were saved locally."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Film className="mr-2" />
            Film Section Content
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="filmTitle">Film Title</Label>
                <Input 
                  id="filmTitle"
                  value={filmTitle}
                  onChange={(e) => setFilmTitle(e.target.value)}
                  placeholder="Enter film title" 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="videoLink">Video Link</Label>
                <Input 
                  id="videoLink"
                  value={videoLink}
                  onChange={(e) => setVideoLink(e.target.value)}
                  placeholder="Enter video link (YouTube, etc.)" 
                />
              </div>
            </div>
            
            <Button onClick={handleSave} disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
          
          <div className="mt-8">
            <h3 className="text-lg font-medium mb-4">Preview</h3>
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold mb-2 flex items-center">
                    <span className="mr-2">🎬</span>
                    {filmTitle}
                  </h2>
                  <div className="flex items-center text-sm text-gray-500">
                    <Play className="h-4 w-4 mr-1" />
                    <a href={videoLink} target="_blank" rel="noopener noreferrer" className="underline">
                      {videoLink}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FilmDashboard;
