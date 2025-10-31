import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);


  const activeStyle =
    "text-[var(--color-accent)] font-semibold border-b-2 border-[var(--color-accent)]";
  const inactiveStyle = "hover:text-[var(--color-accent)]";

  return (
    <header className="w-full shadow-sm fixed top-0 left-0 z-50 bg-white">
      {/* Top Bar */}
      <div className="bg-[var(--color-secondary)] text-white text-sm py-2 px-6 flex flex-col md:flex-row items-center justify-between">
        <p className="mb-1 md:mb-0 italic text-xs md:text-sm">
          Explore Authentic Kenya with Afrikaan Heartland Adventures
        </p>

        <div className="flex items-center gap-4">
          <a href="tel:+254798590202" className="hover:text-[var(--color-accent)]">
            +254798590202
          </a>
          <a
            href="mailto:info@afrikaanheartland.com"
            className="hover:text-[var(--color-accent)]"
          >
            info@afrikaanheartland.com
          </a>
          <a
            href="https://wa.me/254712345678"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center hover:text-green-400"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200"
          >
            <FaTiktok />
          </a>
        </div>
      </div>

  
      <nav className="bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center">
        <NavLink
          to="/"
          className="text-xl font-bold text-[var(--color-primary)] tracking-wide"
        >
          Afrikaan Heartland
        </NavLink>

      
        <ul className="hidden md:flex items-center gap-8 text-[var(--color-secondary)] font-medium">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? activeStyle : inactiveStyle
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/tours"
              className={({ isActive }) =>
                isActive ? activeStyle : inactiveStyle
              }
            >
              Tours
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/destinations"
              className={({ isActive }) =>
                isActive ? activeStyle : inactiveStyle
              }
            >
              Destinations
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                isActive ? activeStyle : inactiveStyle
              }
            >
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? activeStyle : inactiveStyle
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>

    
        <NavLink
          to="/booking"
          className="hidden md:inline-block bg-[var(--color-accent)] text-white px-5 py-2 rounded-full font-semibold hover:bg-[var(--color-primary)] transition-all"
        >
          Book Now
        </NavLink>

    
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[var(--color-secondary)] focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>


      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-md px-6 py-4 space-y-3">
          {[
            { to: "/", label: "Home" },
            { to: "/tours", label: "Tours" },
            { to: "/destinations", label: "Destinations" },
            { to: "/blog", label: "Blog" },
            { to: "/contact", label: "Contact" },
            { to: "/booking", label: "Book Now", isButton: true },
          ].map((link) =>
            link.isButton ? (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="block bg-[var(--color-accent)] text-white text-center py-2 rounded-full font-semibold hover:bg-[var(--color-primary)]"
              >
                {link.label}
              </NavLink>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block text-[var(--color-secondary)] ${
                    isActive ? "text-[var(--color-accent)] font-semibold" : ""
                  } hover:text-[var(--color-accent)]`
                }
              >
                {link.label}
              </NavLink>
            )
          )}
        </div>
      )}
    </header>
  );
}
