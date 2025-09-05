import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F8FBFF] py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left mb-8">
          {/* Newsletter Section */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xl font-semibold mb-4">Subscribe to my newsletter</h3>
            <form
              action="https://gmail.us1.list-manage.com/subscribe/post?u=a73f3607d1b52570f8265d9d5&amp;id=fabfc9050b&amp;f_id=003cc3e1f0"
              method="post"
              target="_blank"
              className="flex flex-col sm:flex-row gap-2 w-full max-w-sm md:max-w-full"
              noValidate
            >
              <input
                type="email"
                name="EMAIL"
                required
                placeholder="E-mail Address"
                className="flex-grow px-4 py-2 border border-gray-300 rounded"
              />
              <button
                type="submit"
                className="bg-black text-white px-4 py-2 rounded hover:bg-black/80 whitespace-nowrap"
              >
                Join us now!
              </button>
            </form>
          </div>

          {/* Site Map */}
          <div className="text-center md:text-center">
            <h3 className="text-xl font-semibold mb-4">Site Map</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="hover:opacity-70">Home</Link>
              <Link to="/my-work/music" className="hover:opacity-70">Music</Link>
              <Link to="/my-work/keyboard-course" className="hover:opacity-70">Course</Link>
              <Link to="/store" className="hover:opacity-70">Store</Link>
              <Link to="/contact" className="hover:opacity-70">Contact</Link>
            </nav>
          </div>

          {/* Pages Policy */}
          <div className="flex flex-col items-center md:items-end">
            <h3 className="text-xl font-semibold mb-4">Pages Policy</h3>
            <nav className="flex flex-col gap-2 items-center md:items-end">
              <Link to="https://drive.google.com/file/d/1MmZ4iTgOGKRTJfcqnzCXpXoF7CFgKXv5/view?usp=sharing" className="hover:opacity-70">Privacy Policy</Link>
              <Link to="https://drive.google.com/file/d/1P9m3HrrDEaOPyGMFPh4-Eul9NYCr9xvu/view?usp=sharing" className="hover:opacity-70">Terms & Conditions</Link>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 pt-4 text-center">
          <p className="text-sm text-gray-600">
            PUJA GHOSH D. D. - Copyright © {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
