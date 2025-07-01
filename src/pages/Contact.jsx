import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    interest: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
      interest: ''
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
              value: 'giftmanchidi98@gmail.com',
        link: 'mailto:giftmanchidi98@gmail.com',
      description: 'Primary contact email'
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+27 79 177 0676',
      link: 'tel:+27791770676',
      description: 'Direct line to our team'
    },
    {
      icon: MapPin,
      title: 'Locations',
      value: 'Johannesburg, Polokwane, Durban, Cape Town',
      link: null,
      description: 'Operating across South Africa'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: 'Monday - Friday: 8:00 AM - 6:00 PM',
      link: null,
      description: 'South African Standard Time'
    }
  ];

  const interests = [
    'Investment Opportunities',
    'Business Services',
    'Partnership',
    'Career Opportunities',
    'General Inquiry'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-green-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-green-400/8 rounded-full blur-2xl animate-pulse" style={{animationDelay: '3s'}}></div>
        
        <div className="container-modern relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-glass-card px-6 py-3 rounded-full mb-8 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:scale-105">
              <img src="/logo.jpg" alt="Neo Breed Logo" className="w-6 h-6 object-cover rounded" />
              <span className="text-green-400 text-sm font-medium">Contact Us</span>
            </div>
            <h1 className="heading-1 mb-6">
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p 
              className="body-large max-w-4xl mx-auto"
              dangerouslySetInnerHTML={{ __html: "Ready to <span className=\"text-green-400\">start your journey</span> with Neo Breed Holdings? Whether you're looking for business development services, investment opportunities, or strategic partnerships, we're here to help you achieve your goals." }}
            />
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Contact <span className="text-gradient">Information</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Reach out to us through any of these channels. We're here to help you succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl hover-lift text-center group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <info.icon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h3 className="font-semibold text-white mb-3">{info.title}</h3>
                {info.link ? (
                  <a 
                    href={info.link}
                    className="text-green-400 hover:text-green-300 transition-colors duration-200 block mb-3 group-hover:text-white"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-green-400 mb-3 group-hover:text-white transition-colors duration-300">{info.value}</p>
                )}
                <p className="text-text-secondary text-sm">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Send Us a <span className="text-gradient">Message</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Tell us about your project, partnership interest, or any questions you have. We'll get back to you within 24 hours.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              {isSubmitted ? (
                <div className="bg-glass-card p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden">
                  <div className="absolute top-6 right-6 w-16 h-16 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
                  <div className="absolute bottom-6 left-6 w-12 h-12 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="heading-3 mb-4">Message Sent Successfully!</h3>
                    <p className="text-text-secondary mb-8">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="btn-primary group"
                    >
                      Send Another Message
                      <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-glass-card p-8 rounded-3xl space-y-6 relative overflow-hidden">
                  <div className="absolute top-6 right-6 w-16 h-16 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
                  <div className="absolute bottom-6 left-6 w-12 h-12 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
                  <div className="relative z-10 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label htmlFor="name" className="block text-white font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 bg-primary-800/30 border border-white/20 rounded-2xl text-white placeholder-text-secondary focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-white font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 bg-primary-800/30 border border-white/20 rounded-2xl text-white placeholder-text-secondary focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-white font-medium mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-4 bg-primary-800/30 border border-white/20 rounded-2xl text-white placeholder-text-secondary focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="company" className="block text-white font-medium mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-4 bg-primary-800/30 border border-white/20 rounded-2xl text-white placeholder-text-secondary focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm"
                        placeholder="Enter your company name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-white font-medium mb-2">
                      Area of Interest *
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 bg-primary-800/30 border border-white/20 rounded-2xl text-white placeholder-text-secondary focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm"
                    >
                      <option value="">Select an area of interest</option>
                      {interests.map((interest, index) => (
                        <option key={index} value={interest}>{interest}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-white font-medium mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-4 bg-primary-800/30 border border-white/20 rounded-2xl text-white placeholder-text-secondary focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm"
                      placeholder="Tell us about your project, partnership interest, or any questions you have..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full group"
                  >
                    Send Message
                    <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </button>
                  </div>
                </form>
              )}
            </div>

            {/* Additional Info */}
            <div className="space-y-8">
              <div className="bg-glass-card p-8 rounded-2xl">
                <h3 className="heading-3 mb-6">What Happens Next?</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Initial Response</h4>
                      <p className="text-text-secondary text-sm">We'll respond within 24 hours to discuss your inquiry</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Discovery Call</h4>
                      <p className="text-text-secondary text-sm">Schedule a detailed discussion about your needs and our solutions</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Proposal & Partnership</h4>
                      <p className="text-text-secondary text-sm">Receive a tailored proposal and begin our partnership journey</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-glass-card p-8 rounded-2xl">
                <h3 className="heading-3 mb-6">Why Choose Neo Breed?</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-accent-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-text-secondary text-sm">Dual-engine business model for sustainable growth</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-accent-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-text-secondary text-sm">Pan-African vision with local expertise</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-accent-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-text-secondary text-sm">Comprehensive service offerings and solutions</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-accent-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-text-secondary text-sm">Proven track record of delivering results</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Our <span className="text-gradient">Locations</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Operating across major cities in South Africa to serve our clients and partners effectively.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { city: 'Johannesburg', region: 'Gauteng', description: 'Main headquarters and operations center' },
              { city: 'Cape Town', region: 'Western Cape', description: 'Regional office and service hub' },
              { city: 'Durban', region: 'KwaZulu-Natal', description: 'Coastal operations and client services' },
              { city: 'Polokwane', region: 'Limpopo', description: 'Northern region development center' }
            ].map((location, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-1">{location.city}</h3>
                <p className="text-accent-400 text-sm mb-2">{location.region}</p>
                <p className="text-text-secondary text-sm">{location.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact; 