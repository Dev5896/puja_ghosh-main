
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Music, Plus, Edit } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface MusicTrack {
  id: number;
  title: string;
  image: string;
  spotifyLink: string;
}

const MusicDashboard = () => {
  const { toast } = useToast();
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const [newTrack, setNewTrack] = useState({
    title: "",
    image: "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
    spotifyLink: ""
  });

  // Load tracks from Supabase on component mount
  useEffect(() => {
    async function fetchMusicTracks() {
      try {
        const { data, error } = await supabase
          .from('music_tracks')
          .select('*')
          .order('id', { ascending: true });
        
        if (error) throw error;
        
        if (data && data.length > 0) {
          setTracks(data);
        } else {
          // Try loading from localStorage as fallback
          const savedTracks = localStorage.getItem('musicTracks');
          if (savedTracks) {
            try {
              setTracks(JSON.parse(savedTracks));
            } catch (error) {
              console.error('Failed to parse tracks from localStorage', error);
              setDefaultTracks();
            }
          } else {
            setDefaultTracks();
          }
        }
      } catch (error) {
        console.error('Error fetching music tracks:', error);
        
        // Fallback to localStorage if Supabase fails
        const savedTracks = localStorage.getItem('musicTracks');
        if (savedTracks) {
          try {
            setTracks(JSON.parse(savedTracks));
          } catch (error) {
            console.error('Failed to parse tracks from localStorage', error);
            setDefaultTracks();
          }
        } else {
          setDefaultTracks();
        }
      }
    }
    
    fetchMusicTracks();
  }, []);

  // Set default tracks when no data is available
  const setDefaultTracks = () => {
    const defaultTracks = [
      {
        id: 1,
        title: "Say you're mine",
        image: "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
        spotifyLink: "https://open.spotify.com"
      },
      {
        id: 2,
        title: "Befikar",
        image: "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
        spotifyLink: "https://open.spotify.com"
      },
      {
        id: 3,
        title: "BACHPAN",
        image: "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
        spotifyLink: "https://open.spotify.com"
      }
    ];
    setTracks(defaultTracks);
  };

  const handleAddTrack = async () => {
    if (newTrack.title && newTrack.spotifyLink) {
      setIsLoading(true);
      
      const newId = tracks.length > 0 ? Math.max(...tracks.map(track => track.id)) + 1 : 1;
      const newTrackWithId = { ...newTrack, id: newId };
      const updatedTracks = [...tracks, newTrackWithId];
      
      try {
        // Add to Supabase
        const { error } = await supabase
          .from('music_tracks')
          .insert(newTrackWithId);
        
        if (error) throw error;
        
        // Update local state and localStorage
        setTracks(updatedTracks);
        localStorage.setItem('musicTracks', JSON.stringify(updatedTracks));
        
        // Clear form
        setNewTrack({
          title: "",
          image: "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
          spotifyLink: ""
        });
        
        toast({
          title: "Track added",
          description: "The new music track has been added."
        });
      } catch (error) {
        console.error('Error adding track:', error);
        
        // Fallback to localStorage
        setTracks(updatedTracks);
        localStorage.setItem('musicTracks', JSON.stringify(updatedTracks));
        
        toast({
          title: "Track added locally",
          description: "Could not save to database, but track was added locally."
        });
      } finally {
        setIsLoading(false);
      }
    } else {
      toast({
        title: "Missing information",
        description: "Please fill in all fields",
        variant: "destructive"
      });
    }
  };

  const handleSaveChanges = async () => {
    setIsLoading(true);
    
    try {
      // Save to Supabase - delete all and insert current tracks
      const { error: deleteError } = await supabase
        .from('music_tracks')
        .delete()
        .not('id', 'eq', 0); // Delete all records
      
      if (deleteError) throw deleteError;
      
      const { error: insertError } = await supabase
        .from('music_tracks')
        .insert(tracks);
      
      if (insertError) throw insertError;
      
      // Save to localStorage as backup
      localStorage.setItem('musicTracks', JSON.stringify(tracks));
      
      toast({
        title: "Changes saved",
        description: "Your music section changes have been updated and will be visible on the website."
      });
    } catch (error) {
      console.error('Error saving tracks:', error);
      
      // Save to localStorage as fallback
      localStorage.setItem('musicTracks', JSON.stringify(tracks));
      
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
            <Music className="mr-2" />
            Music Tracks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Spotify Link</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tracks.map((track) => (
                  <TableRow key={track.id}>
                    <TableCell>{track.id}</TableCell>
                    <TableCell>{track.title}</TableCell>
                    <TableCell className="truncate max-w-[200px]">
                      <a href={track.spotifyLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        {track.spotifyLink}
                      </a>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            <Card className="border-dashed">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Add New Track</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Track Title</Label>
                      <Input 
                        id="title" 
                        value={newTrack.title}
                        onChange={(e) => setNewTrack({...newTrack, title: e.target.value})}
                        placeholder="Enter track name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="spotifyLink">Spotify Link</Label>
                      <Input 
                        id="spotifyLink" 
                        value={newTrack.spotifyLink}
                        onChange={(e) => setNewTrack({...newTrack, spotifyLink: e.target.value})}
                        placeholder="Enter Spotify link"
                      />
                    </div>
                  </div>
                  <Button onClick={handleAddTrack} disabled={isLoading} className="w-full">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Track
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Button onClick={handleSaveChanges} disabled={isLoading} className="w-full">
              {isLoading ? "Saving..." : "Save All Changes"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MusicDashboard;
