
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribed with:", email);
    setEmail("");
    // This would typically connect to your mailing list provider
  };
  
  return (
    <section className="py-20 bg-[#FDF6F0]">
      <div className="container mx-auto px-4 max-w-xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">Join the Mailing List</h2>
          <p className="text-lg text-black/80">
            Subscribe to receive updates on new releases, upcoming shows, and more.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
          <Input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-grow"
          />
          <Button type="submit" className="bg-black text-white hover:bg-black/80 md:w-auto">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
