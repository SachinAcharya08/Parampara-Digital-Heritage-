// src/components/Navbar.jsx

import { Menu, Search, User } from 'lucide-react';
import logo from '../../assets/logo.png';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Map', href: '/map' },
  { name: 'Events', href: '/events' },
  { name: 'Blog', href: '/blog' },
  { name: 'Marketplace', href: '/marketplace' },
  { name: 'Profile', href: '/profile' },
];

const Navbar = () => {
  // Simple component to hold the logo/image provided
  const Logo = () => (
    <div className="flex items-center space-x-3">
      {/* Logo image - Made bigger */}
      <div className="w-14 h-14 rounded-full overflow-hidden shadow-md">
        <img src={logo} alt="Parampara Logo" className="w-full h-full object-cover" />
      </div>
      <span className="text-2xl font-serif font-bold text-primary-base hidden md:block">
        Parampara
      </span>
    </div>
  );

  return (
    <nav className="bg-neutral-soft/95 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* 1. Logo/Left Section */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* 2. Search Bar / Center Section (Hidden on small screens) */}
          <div className="hidden lg:flex flex-grow max-w-lg mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search heritage sites, events, or artisans..."
                className="w-full pl-10 pr-4 py-2 text-sm text-primary-base 
                           bg-white border-2 border-primary-base/30 rounded-full 
                           focus:outline-none focus:ring-2 focus:ring-accent-gold 
                           shadow-soft"
              />
              <Search 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary-base/70"
              />
            </div>
          </div>

          {/* 3. Navigation Links and Profile/Right Section */}
          <div className="flex items-center space-x-4">
            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-primary-base hover:text-accent-terracotta 
                             transition duration-150 ease-in-out text-sm font-medium py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Login/Profile Icon (Rich Temple Gold hover) */}
            <button className="p-2 ml-4 rounded-full text-primary-base hover:bg-neutral-soft hover:text-accent-gold transition duration-150">
              <User className="h-6 w-6" />
            </button>
            
            {/* Mobile menu button */}
            <button className="lg:hidden p-2 rounded-lg text-primary-base hover:bg-neutral-soft/50 ml-2">
              <Menu className="h-6 w-6" />
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;