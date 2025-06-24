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
      value: 'ofentse@neobreed.co.za',
      link: 'mailto:ofentse@neobreed.co.za',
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
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h1 className="heading-1 mb-6">
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="body-large max-w-4xl mx-auto">
              Ready to <span className="red-accent">start your journey</span> with Neo Breed Holdings? Whether you're looking for business development services, investment opportunities, or strategic partnerships, we're here to help you achieve your goals.
            </p>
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
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">{info.title}</h3>
                {info.link ? (
                  <a 
                    href={info.link}
                    className="text-accent-400 hover:text-accent-300 transition-colors duration-200 block mb-2"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-accent-400 mb-2">{info.value}</p>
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
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Form */}
            <div className="bg-glass-card p-8 rounded-2xl">
              <h2 className="heading-2 mb-6">Send Us a <span className="text-gradient">Message</span></h2>
              
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="heading-3 mb-2 text-white">Message Sent!</h3>
                  <p className="text-text-secondary mb-6">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn-primary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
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
                        className="w-full px-4 py-3 bg-primary-800/50 border border-white/20 rounded-xl text-white placeholder-text-secondary focus:outline-none focus:border-accent-400 transition-colors duration-200"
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
                        className="w-full px-4 py-3 bg-primary-800/50 border border-white/20 rounded-xl text-white placeholder-text-secondary focus:outline-none focus:border-accent-400 transition-colors duration-200"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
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
                        className="w-full px-4 py-3 bg-primary-800/50 border border-white/20 rounded-xl text-white placeholder-text-secondary focus:outline-none focus:border-accent-400 transition-colors duration-200"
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
                        className="w-full px-4 py-3 bg-primary-800/50 border border-white/20 rounded-xl text-white placeholder-text-secondary focus:outline-none focus:border-accent-400 transition-colors duration-200"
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
                      className="w-full px-4 py-3 bg-primary-800/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-accent-400 transition-colors duration-200"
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
                      className="w-full px-4 py-3 bg-primary-800/50 border border-white/20 rounded-xl text-white placeholder-text-secondary focus:outline-none focus:border-accent-400 transition-colors duration-200 resize-none"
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