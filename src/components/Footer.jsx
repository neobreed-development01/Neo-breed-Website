import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Youtube, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About', path: '/about' },
      { name: 'Our Companies', path: '/companies' },
      { name: 'Services', path: '/services' },
      { name: 'Projects', path: '/projects' },
    ],
    resources: [
      { name: 'Investors', path: '/investors' },
      { name: 'Join Us', path: '/join-us' },
      { name: 'Contact', path: '/contact' },
      { name: 'Meet the Founder', path: '/founder' },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  return (
    <footer className="bg-primary-900 border-t border-white/10">
      <div className="container-modern py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">NB</span>
              </div>
              <span className="text-white font-bold text-xl">
                Neo Breed Holdings
              </span>
            </Link>
            <p className="text-text-secondary mb-6 leading-relaxed">
              Empowering Africa's boldest entrepreneurs & enterprises through innovative business development and strategic investments.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-glass-card rounded-xl flex items-center justify-center text-text-secondary hover:text-accent-400 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-accent-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-accent-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-accent-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-text-secondary text-sm">Email</p>
                  <a 
                    href="mailto:ofentse@neobreed.co.za" 
                    className="text-white hover:text-accent-400 transition-colors duration-200"
                  >
                    ofentse@neobreed.co.za
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-accent-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-text-secondary text-sm">Phone</p>
                  <a 
                    href="tel:+27791770676" 
                    className="text-white hover:text-accent-400 transition-colors duration-200"
                  >
                    +27 79 177 0676
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-text-secondary text-sm">Locations</p>
                  <p className="text-white text-sm">
                    Johannesburg, Polokwane,<br />
                    Durban, Cape Town
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-text-secondary text-sm">
              © {currentYear} Neo Breed Holdings. All Rights Reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="mailto:ofentse@neobreed.co.za" className="text-text-secondary hover:text-accent-400 transition-colors duration-200">
                Contact Us
              </a>
              <Link to="/about" className="text-text-secondary hover:text-accent-400 transition-colors duration-200">
                About Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 