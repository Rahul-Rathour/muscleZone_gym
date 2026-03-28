import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const StickyNavbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Comptetions", href: "/comptetions" },
    { label: "Trainers", href: "/trainers" },
    { label: "Membership", href: "/membership" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="w-full bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        
        {/* Logo */}
        <h1 className="text-3xl font-extrabold tracking-wide text-red-600">
          MuscleZone<span className="text-gray-900">Gym</span>
        </h1>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-semibold">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="hover:text-red-600 transition duration-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href="/join"
          className="hidden md:inline-block bg-red-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-red-700 transition-all shadow-md"
        >
          Join Now
        </a>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white shadow-lg transition-all duration-300 overflow-hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-4 space-y-4 text-gray-700 font-medium">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="block hover:text-red-600 transition duration-300"
              >
                {item.label}
              </a>
            </li>
          ))}

          {/* Mobile CTA */}
          <a
            href="/join"
            className="bg-red-600 text-white text-center py-2 rounded-full font-semibold hover:bg-red-700 transition-all shadow-md"
          >
            Join Now
          </a>
        </ul>
      </div>
    </nav>
  );
};

export default StickyNavbar;