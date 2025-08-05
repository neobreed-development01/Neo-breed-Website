import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Youtube, Twitter, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About', path: '/about' },
      { name: 'Our Companies', path: '/companies' },
      { name: 'Services', path: '/services' },
      { name: 'Contact Us', path: '/contact' },
    ],
    resources: [
      { name: 'Investors', path: '/investors' },
      { name: 'Join Us', path: '/join-us' },
      { name: 'Meet the Founder', path: '/founder' },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Mail, href: 'mailto:info@neobreed.co.za', label: 'Email' },
  ];

  return (
    <footer className="bg-primary-900 border-t border-white/10">
      <div className="container-modern">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-8">
          {/* Company Branding */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center overflow-hidden border-2 border-white/10 shadow-lg">
                <img src="/logo.jpg" alt="Neo Breed Logo" className="w-full h-full object-cover rounded-xl" />
              </div>
              <div>
                <span className="text-white font-bold text-xl block">Neo Breed Holdings</span>
                <span className="text-text-secondary text-sm">Empowering Africa's Boldest</span>
              </div>
            </div>
          </div>

          {/* Our Locations */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-center lg:text-left">Our Locations</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { city: 'Johannesburg', region: 'Gauteng' },
                { city: 'Cape Town', region: 'Western Cape' },
                { city: 'Durban', region: 'KwaZulu-Natal' },
                { city: 'Polokwane', region: 'Limpopo' }
              ].map((location, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-accent-400 flex-shrink-0" />
                  <div>
                    <div className="text-white text-sm font-medium">{location.city}</div>
                    <div className="text-text-secondary text-xs">{location.region}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex justify-center space-x-8 mb-12">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent-500/20 transition-colors duration-200 group"
              aria-label={social.label}
            >
              <social.icon className="w-6 h-6 text-white group-hover:text-accent-400 transition-colors duration-200" />
            </a>
          ))}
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