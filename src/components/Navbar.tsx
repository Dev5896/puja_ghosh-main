import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Instagram, Facebook, Youtube, Music, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMobileDropdown, setShowMobileDropdown] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    setShowMobileDropdown(false); // Reset dropdown when menu toggles
  };

  const toggleMobileDropdown = () => {
    setShowMobileDropdown(!showMobileDropdown);
  };

  const socialLinks = [
    {
      href: "https://www.instagram.com/puja_ghoshd?igsh=OHNyNTM1azBudWdt",
      icon: Instagram,
      label: "Instagram",
    },
    {
      href: "https://www.facebook.com/pooja.gda/",
      icon: Facebook,
      label: "Facebook",
    },
    {
      href: "https://www.youtube.com/@pujaghoshd27",
      icon: Youtube,
      label: "YouTube",
    },
    {
      href: "https://open.spotify.com/artist/1FLNeugH7jIkR2nSb9ufNL",
      icon: Music,
      label: "Spotify",
    },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        {/* Desktop Navigation */}
        <div className="hidden md:flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold tracking-wider">
            PUJA GHOSH D.
          </Link>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-8 border-b-2 border-black pb-2">
              <Link to="/" className="hover:opacity-70">Home</Link>

              <DropdownMenu>
                <DropdownMenuTrigger className="hover:opacity-70 inline-flex items-center">
                  My Work
                  <ChevronDown className="ml-1 h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem><Link to="/my-work/music">Music</Link></DropdownMenuItem>
                  <DropdownMenuItem><Link to="https://pujaghosh.com/my-work/keyboard-course">Keyboard Course</Link></DropdownMenuItem>
                  <DropdownMenuItem><Link to="https://pujaghosh.com/my-work/harmonium-course">Harmonium Course</Link></DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link to="/store" className="hover:opacity-70">Store</Link>
              <Link to="/contact" className="hover:opacity-70">Contact</Link>
            </div>

            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center h-9 w-9 rounded-full bg-gray-100 hover:bg-black transition-colors"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5 text-gray-600 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-between items-center">
          <Link to="/" className="text-xl font-bold tracking-wider">
            PUJA GHOSH D.
          </Link>

          <button
            onClick={toggleMobileMenu}
            className="p-2 z-[1000]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu with Animation */}
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-[#f9f5ee] z-[999] transition-transform duration-500 ease-in-out transform ${
            mobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
          } flex flex-col items-center pt-24 px-6 overflow-y-auto`}
        >
          {/* Close Button (Only One) */}
          <button
            className="absolute top-6 right-6 p-2"
            onClick={toggleMobileMenu}
            aria-label="Close menu"
          >
           
          </button>

          {/* Links */}
          <Link
            to="/"
            className="text-xl text-black hover:opacity-70 mb-4"
            onClick={toggleMobileMenu}
          >
            Home
          </Link>

          {/* My Work Dropdown */}
          <button
            onClick={toggleMobileDropdown}
            className="text-xl text-black font-semibold hover:opacity-70 mb-2 inline-flex items-center"
          >
            My Work
            <ChevronDown
              className={`ml-1 h-5 w-5 transform transition-transform ${
                showMobileDropdown ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`flex flex-col items-center gap-2 mb-4 overflow-hidden transition-all duration-300 ease-in-out ${
              showMobileDropdown ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <Link to="/my-work/music" className="text-lg" onClick={toggleMobileMenu}>
              Music
            </Link>
            <Link to="https://pujaghosh.com/my-work/keyboard-course.html" className="text-lg" onClick={toggleMobileMenu}>
              Keyboard Course
            </Link>
            <Link to="https://pujaghosh.com/my-work/harmonium-course.html" className="text-lg" onClick={toggleMobileMenu}>
              Harmonium Course
            </Link>
          </div>

          <Link
            to="/store"
            className="text-xl text-black hover:opacity-70 mb-4"
            onClick={toggleMobileMenu}
          >
            Store
          </Link>
          <Link
            to="/contact"
            className="text-xl text-black hover:opacity-70 mb-4"
            onClick={toggleMobileMenu}
          >
            Contact
          </Link>

          {/* Mobile Social Icons */}
          <div className="flex gap-4 mt-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center h-10 w-10 rounded-full bg-black hover:bg-gray-700 transition-colors"
                aria-label={link.label}
              >
                <link.icon className="h-5 w-5 text-white transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
