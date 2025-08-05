import React from 'react';
import { Mail, Phone, Clock, Send, CheckCircle, UserCheck, ArrowRight, MessageCircle, MessageSquare } from 'lucide-react';
import { useContactForm } from '../hooks/useContactForm';

const Contact = () => {
  const {
    formData,
    isSubmitted,
    isSubmitting,
    routingInfo,
    handleChange,
    handleSubmit,
    resetForm
  } = useContactForm();

  const contactInfo = [
    {
      icon: Mail,
      title: 'General Inquiries',
      value: 'info@neobreed.co.za',
      link: 'mailto:info@neobreed.co.za',
      description: 'Get answers to your questions'
    },
    {
      icon: Phone,
      title: 'Book a Call',
      value: '+27 79 177 0676',
      link: 'tel:+27791770676',
      description: 'Schedule your free consultation'
    },
    {
      icon: Clock,
      title: 'Response Time',
      value: 'Within 24 Hours Guaranteed',
      link: null,
      description: 'Monday - Friday: 8:00 AM - 6:00 PM SAST'
    }
  ];

  const interests = [
    'Investment Partnership - Explore joint ventures and strategic investments',
    'Business Development Services - Scale your company with our expertise',
    'Technology Solutions - Custom software, web & mobile development',
    'Marketing & Branding - Digital marketing and brand development',
    'Strategic Consulting - Business optimization and growth strategies',
    'Asset Management - Investment opportunities and portfolio management',
    'Startup Incubation - Early-stage business development and mentoring',
    'Enterprise Solutions - Large-scale business transformation projects',
    'Partnership Opportunities - Collaborate with Neo Breed Holdings',
    'Career Opportunities - Join our growing team',
    'Media & Press Inquiries - Interview requests and media relations',
    'General Inquiry - Other questions or information requests'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-green-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-green-400/8 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s' }}></div>

        <div className="container-modern relative z-10">
          <div className="text-center mb-4">
            <h1 className="heading-1">
              Let us help you <span className="text-gradient"> to grow your business</span> 🤗
            </h1>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding-sm bg-gradient-primary">
        <div className="container-modern">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Email */}
            <div className="p-8 rounded-3xl hover-lift text-center group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-500/10"></div>
                <Mail className="w-8 h-8 text-white relative z-10" />
              </div>
              <h3 className="font-semibold text-white mb-3">General Inquiries</h3>
              <a
                href="mailto:info@neobreed.co.za"
                className="text-green-400 hover:text-green-300 transition-colors duration-200 block mb-3 group-hover:text-white"
              >
                info@neobreed.co.za
              </a>
              <p className="text-text-secondary text-sm">Get answers to your questions</p>
            </div>

            {/* Phone */}
            <div className="p-8 rounded-3xl hover-lift text-center group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-500/10"></div>
                <Phone className="w-8 h-8 text-white relative z-10" />
              </div>
              <h3 className="font-semibold text-white mb-3">Book a Call</h3>
              <a
                href="tel:+27791770676"
                className="text-green-400 hover:text-green-300 transition-colors duration-200 block mb-3 group-hover:text-white"
              >
                +27 79 177 0676
              </a>
              <p className="text-text-secondary text-sm">Schedule your free consultation</p>
            </div>

            {/* WhatsApp */}
            <div className="p-8 rounded-3xl hover-lift text-center group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-500/10"></div>
                <MessageCircle className="w-8 h-8 text-white relative z-10" />
              </div>
              <h3 className="font-semibold text-white mb-3">WhatsApp Chat</h3>
              <a
                href="https://wa.me/27791770676?text=Hi%20Neo%20Breed%20Holdings,%20I'm%20interested%20in%20learning%20more%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 hover:text-green-300 transition-colors duration-200 block mb-3 group-hover:text-white"
              >
                Chat with us
              </a>
              <p className="text-text-secondary text-sm">Quick responses & real-time support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Get Your <span className="text-gradient">Free Consultation</span></h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-1 gap-8 lg:gap-12">
              {/* Form */}
              <div className="lg:col-span-1">
                {isSubmitted ? (
                  <div className="bg-glass-card p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden">
                    <div className="absolute top-6 right-6 w-16 h-16 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
                    <div className="absolute bottom-6 left-6 w-12 h-12 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="heading-3 mb-4">Your Request Has Been Routed Successfully!</h3>

                      {routingInfo && (
                        <div className="bg-primary-800/30 p-6 rounded-2xl mb-6 text-left">
                          <h4 className="font-semibold text-white mb-4 flex items-center">
                            <UserCheck className="w-5 h-5 text-green-400 mr-2" />
                            Your inquiry has been assigned to:
                          </h4>
                          <div className="space-y-2 text-sm">
                            <p><span className="text-green-400">Department:</span> <span className="text-white">{routingInfo.department}</span></p>
                            <p><span className="text-green-400">Specialist:</span> <span className="text-white">{routingInfo.specialist}</span></p>
                            <p><span className="text-green-400">Email:</span> <span className="text-white">{routingInfo.email}</span></p>
                            <p><span className="text-green-400">Next Step:</span> <span className="text-white">{routingInfo.nextStep}</span></p>
                          </div>
                        </div>
                      )}

                      <p className="text-text-secondary mb-8">
                        Our {routingInfo?.specialist || 'specialist'} will contact you within 24 hours to schedule your free consultation and discuss how we can help achieve your goals.
                      </p>

                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                          onClick={resetForm}
                          className="btn-secondary group"
                        >
                          Submit Another Request
                          <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                        </button>
                        <a
                          href={`mailto:${routingInfo?.email || 'info@neobreed.co.za'}?subject=Follow-up: ${formData.interest || 'General Inquiry'}`}
                          className="btn-primary group"
                        >
                          Contact Direct
                          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl space-y-6 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-6 right-6 w-16 h-16 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
                    <div className="absolute bottom-6 left-6 w-12 h-12 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="relative z-10 space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                          <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-4 bg-gray-50 border border-gray-300 rounded-2xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base"
                            placeholder="Enter your full name"
                          />
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-4 bg-gray-50 border border-gray-300 rounded-2xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base"
                            placeholder="Enter your email address"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                          <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-4 bg-gray-50 border border-gray-300 rounded-2xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base"
                            placeholder="Enter your phone number"
                          />
                        </div>

                        <div>
                          <label htmlFor="company" className="block text-gray-700 font-medium mb-2">
                            Company
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className="w-full px-4 py-4 bg-gray-50 border border-gray-300 rounded-2xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base"
                            placeholder="Enter your company name"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="interest" className="block text-gray-700 font-medium mb-2">
                          Area of Interest *
                        </label>
                        <select
                          id="interest"
                          name="interest"
                          value={formData.interest}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-4 bg-gray-50 border border-gray-300 rounded-2xl text-gray-900 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base"
                        >
                          <option value="">Select an area of interest</option>
                          {interests.map((interest, index) => (
                            <option key={index} value={interest}>{interest}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          className="w-full px-4 py-4 bg-gray-50 border border-gray-300 rounded-2xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300 text-sm sm:text-base"
                          placeholder="Tell us about your project, partnership interest, or any questions you have..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full group disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? 'Submitting...' : 'Get My Free Consultation'}
                        <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* What Happens Next - Full Width Section */}
          <div className="mt-16 max-w-5xl mx-auto">
            <div className="p-8 lg:p-12">
              <h3 className="heading-3 mb-8 text-center">What Happens Next?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">1</span>
                  </div>
                  <h4 className="font-semibold text-white mb-3">Initial Response</h4>
                  <p className="text-text-secondary text-sm">We'll respond within 24 hours to discuss your inquiry</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">2</span>
                  </div>
                  <h4 className="font-semibold text-white mb-3">Discovery Call</h4>
                  <p className="text-text-secondary text-sm">Schedule a detailed discussion about your needs and our solutions</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">3</span>
                  </div>
                  <h4 className="font-semibold text-white mb-3">Proposal & Partnership</h4>
                  <p className="text-text-secondary text-sm">Receive a tailored proposal and begin our partnership journey</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact; 