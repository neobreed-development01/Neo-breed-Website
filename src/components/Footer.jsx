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
      <div className="container-modern">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-8">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden border-2 border-white/10 shadow-lg">
                <img src="/logo.jpg" alt="Neo Breed Logo" className="w-full h-full object-cover rounded-xl" />
              </div>
              <div>
                <span className="text-white font-bold text-lg block">Neo Breed Holdings</span>
                <span className="text-text-secondary text-xs">Empowering Africa's Boldest</span>
              </div>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              Empowering Africa's boldest entrepreneurs through strategic investments, innovative partnerships, and sustainable growth initiatives.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent-500/20 transition-colors duration-200"
                >
                  <social.icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-accent-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-accent-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-accent-400 mt-0.5 flex-shrink-0" />
                <div className="text-text-secondary text-sm">
                  <div>Johannesburg, South Africa</div>
                  <div>Polokwane, South Africa</div>
                  <div>Durban, South Africa</div>
                  <div>Cape Town, South Africa</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-accent-400" />
                <a
                  href="mailto:giftmanchidi98@gmail.com"
                  className="text-text-secondary hover:text-accent-400 transition-colors duration-200 text-sm"
                >
                  giftmanchidi98@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-accent-400" />
                <a
                  href="tel:+27791770676"
                  className="text-text-secondary hover:text-accent-400 transition-colors duration-200 text-sm"
                >
                  +27 79 177 0676
                </a>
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
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 