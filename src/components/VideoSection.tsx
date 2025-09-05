
const VideoSection = () => {
  return (
    <section className="py-20 bg-[#FDF6F0]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-black">Featured Videos</h2>
        
        <div className="aspect-w-16 aspect-h-9 max-w-4xl mx-auto">
          <div className="relative pb-[56.25%] h-0 overflow-hidden max-w-full">
            <iframe 
              className="absolute top-0 left-0 w-full h-full rounded-lg shadow-lg"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <a href="/videos" className="inline-block text-black border-b-2 border-black pb-1 hover:opacity-80 transition-opacity">
            View All Videos
          </a>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
