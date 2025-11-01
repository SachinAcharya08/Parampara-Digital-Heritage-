// src/components/Navbar.jsx

import { ChevronDown, LogOut, Menu, Search, User, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { useAuth } from '../../contexts/AuthContext';

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Map', href: '/map' },
    { name: 'Events', href: '/events' },
    { name: 'Blog', href: '/blog' },
    { name: 'Marketplace', href: '/marketplace' },
  ];

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const profileRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    setIsMobileMenuOpen(false);
  };

  // Simple component to hold the logo/image provided
  const Logo = () => (
    <div className="flex items-center space-x-3">
      {/* Logo image - Made bigger */}
      <div className="w-14 h-14 rounded-full overflow-hidden ">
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
                link.name === 'Map' ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    state={{ scrollToMap: true }}
                    className="text-primary-base hover:text-accent-terracotta 
                               transition duration-150 ease-in-out text-sm font-medium py-1"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="text-primary-base hover:text-accent-terracotta 
                               transition duration-150 ease-in-out text-sm font-medium py-1"
                  >
                    {link.name}
                  </Link>
                )
              ))}
            </div>

            {/* Login/Profile Icon - show profile only when user is logged in */}
            {user ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 p-2 rounded-full text-primary-base hover:bg-neutral-soft/50 transition duration-150"
                >
                  <User className="h-6 w-6" />
                  <span className="hidden md:inline text-sm font-medium">{user?.username || user?.name || 'Profile'}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Profile Dropdown */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-primary-base/20 py-1 z-50">
                    <Link
                      to="/profile"
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-primary-base hover:bg-neutral-soft transition"
                    >
                      <User className="h-4 w-4" />
                      <span>View Profile</span>
                    </Link>
                    <div className="border-t border-primary-base/10 my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-feature-red hover:bg-red-50 transition"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="text-sm font-medium text-primary-base bg-accent-gold/5 hover:bg-accent-gold/10 px-3 py-2 rounded-full ml-2"
              >
                Login
              </Link>
            )}
            
            {/* Mobile menu button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-primary-base hover:bg-neutral-soft/50 ml-2"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-primary-base/20 py-4">
            {/* Mobile Search */}
            <div className="px-4 mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 text-sm text-primary-base 
                             bg-white border-2 border-primary-base/30 rounded-full 
                             focus:outline-none focus:ring-2 focus:ring-accent-gold"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary-base/70" />
              </div>
            </div>

            {/* Mobile Navigation Links */}
            <div className="space-y-1 px-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-primary-base hover:bg-neutral-soft/50 
                             transition duration-150 text-sm font-medium"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile Profile/Logout */}
            {user && (
              <div className="mt-4 pt-4 border-t border-primary-base/20 px-2">
                <Link
                  to="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2 rounded-lg text-primary-base hover:bg-neutral-soft/50 transition text-sm font-medium"
                >
                  <User className="h-5 w-5" />
                  <span>Profile</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-feature-red hover:bg-red-50 transition text-sm font-medium mt-1"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;