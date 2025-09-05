
import { Button } from "@/components/ui/button";

const ShowsSection = () => {
  const shows = [
    {
      id: 1,
      date: "July 15, 2025",
      venue: "City Auditorium",
      location: "Mumbai, India",
      ticketLink: "#"
    },
    {
      id: 2,
      date: "August 5, 2025",
      venue: "Cultural Center",
      location: "Delhi, India",
      ticketLink: "#"
    },
    {
      id: 3,
      date: "September 20, 2025",
      venue: "Music Hall",
      location: "Bangalore, India",
      ticketLink: "#"
    }
  ];
  
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
    
        
        <div className="max-w-3xl mx-auto">
          {shows.map((show) => (
            <div key={show.id} className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 border-b border-gray-200">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-semibold text-black">{show.date}</h3>
                <p className="text-gray-600">{show.venue}</p>
                <p className="text-gray-600">{show.location}</p>
              </div>
              <Button asChild variant="outline" className="border-black text-black hover:bg-black/10">
                <a href={show.ticketLink} target="_blank" rel="noopener noreferrer">
                  Get Tickets
                </a>
              </Button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="/shows" className="inline-block text-black border-b-2 border-black pb-1 hover:opacity-80 transition-opacity">
            View All Shows
          </a>
        </div>
      </div>
    </section>
  );
};

export default ShowsSection;
