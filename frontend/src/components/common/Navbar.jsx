// src/components/Navbar.jsx

import { ChevronDown, LogOut, Map, Menu, Search, User, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { useAuth } from '../../contexts/AuthContext';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://192.168.31.28:8000';

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Map', href: '/map' },
    { name: 'Events', href: '/events' },
    { name: 'Blog', href: '/blog' },
    { name: 'Marketplace', href: '/marketplace' },
  ];

const Navbar = () => {
  const { user, logout, authFetch } = useAuth();
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced search function
  useEffect(() => {
    const delaySearch = setTimeout(() => {
      if (searchQuery.trim().length > 0) {
        performSearch(searchQuery);
      } else {
        setSearchResults(null);
        setShowSearchResults(false);
      }
    }, 500);

    return () => clearTimeout(delaySearch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const performSearch = async (query) => {
    setIsSearching(true);
    try {
      const res = await authFetch(`${API_BASE}/auth/search?q=${encodeURIComponent(query)}`);
      if (res.ok) {
        const data = await res.json();
        setSearchResults(data);
        setShowSearchResults(true);
        console.log('🔍 Search results:', data);
      } else {
        console.error('Search failed:', res.status);
        setSearchResults({ heritage_sites: [], events: [], blogs: [] });
      }
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults({ heritage_sites: [], events: [], blogs: [] });
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleResultClick = (type, id) => {
    setShowSearchResults(false);
    setSearchQuery('');
    setIsMobileMenuOpen(false);
    
    if (type === 'heritage') {
      navigate(`/heritage/${id}`);
    } else if (type === 'event') {
      navigate(`/events/${id}`);
    } else if (type === 'blog') {
      navigate(`/blog?highlight=${id}`);
    }
  };

  const getTotalResults = () => {
    if (!searchResults) return 0;
    return (
      (searchResults.heritage_sites?.length || 0) +
      (searchResults.events?.length || 0) +
      (searchResults.blogs?.length || 0)
    );
  };

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    setIsMobileMenuOpen(false);
  };

  // Simple component to hold the logo/image provided
  const Logo = () => (
    <Link to="/" className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition-opacity">
      {/* Logo image - Made bigger */}
      <div className="w-14 h-14 rounded-full overflow-hidden ">
        <img src={logo} alt="Parampara Logo" className="w-full h-full object-cover" />
      </div>
      <span className="text-2xl font-bold text-primary-base hidden md:block" style={{ fontFamily: "'Noto Serif Devanagari', serif" }}>
        परम्परा
      </span>
    </Link>
  );

  return (
    <nav className="bg-white/100 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* 1. Logo/Left Section */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* 2. Search Bar / Center Section (Hidden on small screens) */}
          <div className="hidden lg:flex flex-grow max-w-lg mx-8" ref={searchRef}>
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchInputChange}
                placeholder="Search heritage sites, events, or blogs..."
                className="w-full pl-10 pr-4 py-2 text-sm text-primary-base 
                           bg-white border-2 border-primary-base/30 rounded-full 
                           focus:outline-none focus:ring-2 focus:ring-accent-gold 
                           shadow-soft"
              />
              <Search 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary-base/70"
              />
              {isSearching && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-base"></div>
                </div>
              )}

              {/* Search Results Dropdown */}
              {showSearchResults && searchResults && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-primary-base/20 max-h-96 overflow-y-auto z-50">
                  {getTotalResults() === 0 ? (
                    <div className="p-4 text-center text-primary-base/70">
                      No results found for "{searchQuery}"
                    </div>
                  ) : (
                    <div className="py-2">
                      {/* Heritage Sites Results */}
                      {searchResults.heritage_sites && searchResults.heritage_sites.length > 0 && (
                        <div className="mb-2">
                          <div className="px-4 py-2 text-xs font-semibold text-primary-base/50 uppercase tracking-wider">
                            Heritage Sites ({searchResults.heritage_sites.length})
                          </div>
                          {searchResults.heritage_sites.map((site) => (
                            <button
                              key={site.id}
                              onClick={() => handleResultClick('heritage', site.id)}
                              className="w-full px-4 py-2 hover:bg-neutral-soft/50 transition text-left flex items-start gap-3"
                            >
                              <Map className="w-5 h-5 text-accent-terracotta mt-0.5 flex-shrink-0" />
                              <div>
                                <div className="text-sm font-medium text-primary-base">{site.name}</div>
                                {site.location && (
                                  <div className="text-xs text-primary-base/60">{site.location}</div>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Events Results */}
                      {searchResults.events && searchResults.events.length > 0 && (
                        <div className="mb-2">
                          <div className="px-4 py-2 text-xs font-semibold text-primary-base/50 uppercase tracking-wider border-t border-primary-base/10">
                            Events ({searchResults.events.length})
                          </div>
                          {searchResults.events.map((event) => (
                            <button
                              key={event.id}
                              onClick={() => handleResultClick('event', event.id)}
                              className="w-full px-4 py-2 hover:bg-neutral-soft/50 transition text-left flex items-start gap-3"
                            >
                              <User className="w-5 h-5 text-feature-red mt-0.5 flex-shrink-0" />
                              <div>
                                <div className="text-sm font-medium text-primary-base">{event.title || event.name}</div>
                                {event.date && (
                                  <div className="text-xs text-primary-base/60">
                                    {new Date(event.date).toLocaleDateString()}
                                  </div>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Blogs Results */}
                      {searchResults.blogs && searchResults.blogs.length > 0 && (
                        <div>
                          <div className="px-4 py-2 text-xs font-semibold text-primary-base/50 uppercase tracking-wider border-t border-primary-base/10">
                            Blogs ({searchResults.blogs.length})
                          </div>
                          {searchResults.blogs.map((blog) => (
                            <button
                              key={blog.id}
                              onClick={() => handleResultClick('blog', blog.id)}
                              className="w-full px-4 py-2 hover:bg-neutral-soft/50 transition text-left flex items-start gap-3"
                            >
                              <User className="w-5 h-5 text-accent-gold mt-0.5 flex-shrink-0" />
                              <div>
                                <div className="text-sm font-medium text-primary-base">{blog.title}</div>
                                {blog.author_username && (
                                  <div className="text-xs text-primary-base/60">by {blog.author_username}</div>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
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
                  value={searchQuery}
                  onChange={handleSearchInputChange}
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 text-sm text-primary-base 
                             bg-white border-2 border-primary-base/30 rounded-full 
                             focus:outline-none focus:ring-2 focus:ring-accent-gold"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary-base/70" />
                {isSearching && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-base"></div>
                  </div>
                )}
              </div>

              {/* Mobile Search Results */}
              {showSearchResults && searchResults && (
                <div className="mt-2 bg-white rounded-lg shadow-xl border border-primary-base/20 max-h-64 overflow-y-auto">
                  {getTotalResults() === 0 ? (
                    <div className="p-4 text-center text-primary-base/70 text-sm">
                      No results found
                    </div>
                  ) : (
                    <div className="py-2">
                      {/* Heritage Sites */}
                      {searchResults.heritage_sites && searchResults.heritage_sites.length > 0 && (
                        <div className="mb-2">
                          <div className="px-3 py-1 text-xs font-semibold text-primary-base/50 uppercase">
                            Heritage Sites
                          </div>
                          {searchResults.heritage_sites.map((site) => (
                            <button
                              key={site.id}
                              onClick={() => handleResultClick('heritage', site.id)}
                              className="w-full px-3 py-2 hover:bg-neutral-soft/50 transition text-left"
                            >
                              <div className="text-sm font-medium text-primary-base">{site.name}</div>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Events */}
                      {searchResults.events && searchResults.events.length > 0 && (
                        <div className="mb-2 border-t border-primary-base/10">
                          <div className="px-3 py-1 text-xs font-semibold text-primary-base/50 uppercase">
                            Events
                          </div>
                          {searchResults.events.map((event) => (
                            <button
                              key={event.id}
                              onClick={() => handleResultClick('event', event.id)}
                              className="w-full px-3 py-2 hover:bg-neutral-soft/50 transition text-left"
                            >
                              <div className="text-sm font-medium text-primary-base">{event.title || event.name}</div>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Blogs */}
                      {searchResults.blogs && searchResults.blogs.length > 0 && (
                        <div className="border-t border-primary-base/10">
                          <div className="px-3 py-1 text-xs font-semibold text-primary-base/50 uppercase">
                            Blogs
                          </div>
                          {searchResults.blogs.map((blog) => (
                            <button
                              key={blog.id}
                              onClick={() => handleResultClick('blog', blog.id)}
                              className="w-full px-3 py-2 hover:bg-neutral-soft/50 transition text-left"
                            >
                              <div className="text-sm font-medium text-primary-base">{blog.title}</div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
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