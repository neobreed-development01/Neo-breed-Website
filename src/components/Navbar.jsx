import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();
  const mobileMenuRef = useRef(null);
  const buttonRef = useRef(null);
  const servicesRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target) &&
        buttonRef.current && !buttonRef.current.contains(event.target)) {
        setIsOpen(false);
      }
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setIsServicesOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    // Prevent body scroll when menu is open
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Our Companies', path: '/companies' },
    { name: 'Investors', path: '/investors' },
    { name: 'Meet the Founder', path: '/founder' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const serviceItems = [
    { name: 'Marketing', path: '/marketing' },
    { name: 'Human Resources', path: '/human-resources' },
    { name: 'Finance', path: '/contact' },
    { name: 'Development', path: '/contact' },
    { name: 'Operations', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled ? 'bg-glass-card backdrop-blur-xl shadow-2xl' : 'bg-transparent'
        }`}>
        <div className="container-modern">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200 overflow-hidden border-2 border-white/10 shadow-lg">
                <img src="/logo.jpg" alt="Neo Breed Logo" className="w-full h-full object-cover rounded-xl" />
              </div>
              <div className="hidden sm:block">
                <span className="text-white font-bold text-xl block">
                  Neo Breed Holdings
                </span>
                <span className="text-text-secondary text-xs">
                  Empowering Africa's Boldest
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-accent-500 relative ${isActive(item.path)
                    ? 'text-accent-500'
                    : 'text-text-secondary hover:text-text-primary'
                    }`}
                >
                  {item.name}
                  {isActive(item.path) && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-500 rounded-full"></div>
                  )}
                </Link>
              ))}

              {/* Services Dropdown */}
              <div className="relative" ref={servicesRef}>
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="text-sm font-medium transition-colors duration-200 hover:text-accent-500 text-text-secondary hover:text-text-primary flex items-center space-x-1"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>

                {isServicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-glass-card backdrop-blur-xl border border-white/10 rounded-xl shadow-xl py-2 z-50">
                    {serviceItems.map((service) => (
                      <Link
                        key={service.name}
                        to={service.path}
                        onClick={() => setIsServicesOpen(false)}
                        className="block px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors duration-200"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              ref={buttonRef}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-3 text-text-primary hover:text-accent-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2 focus:ring-offset-primary-900 rounded-xl hover:bg-white/5"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              <div className="relative w-6 h-6">
                <span className={`absolute inset-0 transform transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-0' : '-translate-y-1'
                  }`}>
                  <div className={`w-6 h-0.5 bg-current transform transition-all duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'
                    }`}></div>
                </span>
                <span className={`absolute inset-0 transform transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'
                  }`}>
                  <div className="w-6 h-0.5 bg-current"></div>
                </span>
                <span className={`absolute inset-0 transform transition-all duration-300 ${isOpen ? '-rotate-45 translate-y-0' : 'translate-y-1'
                  }`}>
                  <div className={`w-6 h-0.5 bg-current transform transition-all duration-300 ${isOpen ? '-rotate-45' : 'rotate-0'
                    }`}></div>
                </span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay - Outside navbar container */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-md z-50 animate-fade-in" onClick={() => setIsOpen(false)}>
          <div
            ref={mobileMenuRef}
            className="fixed top-20 left-4 right-4 bg-mobile-menu animate-slide-down max-h-[calc(100vh-5rem)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-6 space-y-1">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`mobile-nav-item ${isActive(item.path)
                    ? 'mobile-nav-active'
                    : 'mobile-nav-inactive'
                    }`}
                  style={{
                    animationDelay: `${index * 50}ms`
                  }}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Services Section */}
              <div className="mobile-nav-item mobile-nav-inactive">
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>

                {isServicesOpen && (
                  <div className="ml-4 mt-2 space-y-1">
                    {serviceItems.map((service, serviceIndex) => (
                      <Link
                        key={service.name}
                        to={service.path}
                        onClick={() => setIsOpen(false)}
                        className="block py-2 text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                        style={{
                          animationDelay: `${(navItems.length + serviceIndex) * 50}ms`
                        }}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar; 