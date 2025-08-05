import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  FileText,
  Scale,
  Calculator,
  UserPlus,
  CheckCircle,
  Shield,
  Clock,
  Award
} from 'lucide-react';

const HumanResources = () => {
  const services = [
    {
      icon: FileText,
      title: 'Comprehensive Company Administration',
      description: 'We manage all aspects of company administration, ensuring seamless day-to-day operations, regulatory compliance, and organizational efficiency.',
      features: [
        'Administrative Operations Management',
        'Regulatory Compliance Oversight',
        'Organizational Efficiency Optimization',
        'Policy Development & Implementation',
        'Documentation Management',
        'Process Standardization'
      ],
      color: 'from-blue-600 to-blue-700',
      gradient: 'from-blue-600/20 to-blue-700/20'
    },
    {
      icon: Scale,
      title: 'Disciplinary Management and Hearing Facilitation',
      description: 'We handle the full disciplinary process—from drafting charges to chairing hearings—ensuring procedural fairness and legal compliance.',
      features: [
        'Disciplinary Process Management',
        'Charge Drafting & Documentation',
        'Hearing Facilitation & Chairing',
        'Procedural Fairness Assurance',
        'Legal Compliance Monitoring',
        'Resolution & Follow-up'
      ],
      color: 'from-red-500 to-red-600',
      gradient: 'from-red-500/20 to-red-600/20'
    },
    {
      icon: Calculator,
      title: 'Payroll Administration',
      description: 'We provide accurate and timely payroll services, including salary calculations and payment processing, excluding EMP201, EMP501, and SARS tax submissions.',
      features: [
        'Salary Calculations & Processing',
        'Payment Processing Management',
        'Payroll Record Maintenance',
        'Employee Benefits Administration',
        'Time & Attendance Integration',
        'Payroll Reporting & Analytics'
      ],
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    },
    {
      icon: UserPlus,
      title: 'End-to-end Recruitment Services',
      description: 'We oversee the full recruitment lifecycle—from crafting job descriptions and managing recruitment platforms to coordinating interviews and final placement.',
      features: [
        'Job Description Development',
        'Recruitment Platform Management',
        'Candidate Sourcing & Screening',
        'Interview Coordination',
        'Final Placement & Onboarding',
        'Recruitment Analytics & Reporting'
      ],
      color: 'from-purple-500 to-purple-600',
      gradient: 'from-purple-500/20 to-purple-600/20'
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Compliance Assurance',
      description: 'Full adherence to labour laws and regulatory requirements'
    },
    {
      icon: Clock,
      title: 'Efficient Processing',
      description: 'Streamlined HR processes that save time and reduce costs'
    },
    {
      icon: Users,
      title: 'Expert Management',
      description: 'Professional HR specialists with extensive industry experience'
    },
    {
      icon: Award,
      title: 'Quality Delivery',
      description: 'Consistent, reliable service delivery with measurable results'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Animated Header Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Dynamic Background Animation */}
        <div className="absolute inset-0">
          {/* Floating geometric shapes */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400/30 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-purple-400/25 rounded-full blur-lg animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-green-400/35 rounded-full blur-md animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 right-1/3 w-8 h-8 bg-yellow-400/30 rounded-full blur-sm animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '2.5s' }}></div>

          {/* Animated lines/connections */}
          <div className="absolute top-1/4 left-1/4 w-32 h-0.5 bg-gradient-to-r from-blue-400/40 to-transparent animate-pulse transform rotate-45"></div>
          <div className="absolute bottom-1/3 right-1/4 w-24 h-0.5 bg-gradient-to-l from-purple-400/35 to-transparent animate-pulse transform -rotate-45" style={{ animationDelay: '0.8s' }}></div>
        </div>

        <div className="container-modern relative z-10">
          {/* Animated Content */}
          <div className="text-center">
            {/* Animated main heading */}
            <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
                <span className="inline-block text-white hover:scale-105 transition-transform duration-300">Streamline</span>{' '}
                <span className="inline-block bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent animate-pulse">Your</span>{' '}
                <span className="inline-block text-white hover:scale-105 transition-transform duration-300">Workforce</span>
              </h1>
              <div className="relative">
                <h2 className="text-2xl md:text-3xl text-text-secondary font-light">
                  Expert HR Administration & Compliance Solutions
                </h2>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
              </div>
            </div>

            {/* Animated scroll indicator */}
            <div className="mt-8 animate-bounce">
              <div className="flex flex-col items-center text-text-secondary">
                <span className="text-sm mb-2">Explore Our Services</span>
                <div className="w-6 h-10 border-2 border-text-secondary rounded-full flex justify-center">
                  <div className="w-1 h-3 bg-text-secondary rounded-full mt-2 animate-bounce"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pt-4 pb-4 sm:pt-6 sm:pb-6 md:pt-8 md:pb-8 lg:pt-10 lg:pb-10 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-6">
            <h2 className="heading-2 mb-3">Our HR <span className="text-gradient">Services</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Professional human resources solutions tailored to meet your organizational needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl border border-white/10 hover:border-blue-500/20 hover-lift transition-all duration-300 group">
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-blue-500/10"></div>
                  <service.icon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-4">{service.title}</h3>
                <p className="text-text-secondary mb-6 leading-relaxed">{service.description}</p>
                <div className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0" />
                      <span className="text-text-secondary text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="pt-4 pb-4 sm:pt-6 sm:pb-6 md:pt-8 md:pb-8 lg:pt-10 lg:pb-10 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-8">
            <h2 className="heading-2 mb-3">Our HR <span className="text-gradient">Process</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              A systematic approach to delivering comprehensive HR solutions that drive organizational success
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-blue-600/10"></div>
                <Users className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Assessment</h3>
              <p className="text-text-secondary text-sm">
                Comprehensive evaluation of your current HR needs and organizational structure
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-blue-600/10"></div>
                <FileText className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Planning</h3>
              <p className="text-text-secondary text-sm">
                Developing customized HR strategies and implementation roadmaps
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-blue-600/10"></div>
                <CheckCircle className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Implementation</h3>
              <p className="text-text-secondary text-sm">
                Executing HR solutions with precision and attention to compliance
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-blue-600/10"></div>
                <Award className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Support</h3>
              <p className="text-text-secondary text-sm">
                Ongoing support and optimization to ensure continued success
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Call to Action */}
      <section className="pt-4 pb-12 sm:pt-6 sm:pb-16 md:pt-8 md:pb-20 lg:pt-10 lg:pb-24 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center bg-gradient-to-r from-blue-500 via-purple-600 to-blue-600 text-white px-12 py-6 rounded-3xl font-bold text-xl transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/30 relative overflow-hidden animate-pulse"
            >
              {/* Mouse cursor animation */}
              <div className="absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-6 h-6 border-l-2 border-t-2 border-white rotate-45 animate-bounce"></div>
              </div>

              {/* Button content */}
              <div className="relative flex items-center">
                <span className="group-hover:translate-x-2 transition-transform duration-300">Start HR Consultation</span>
                <ArrowRight className="ml-3 group-hover:translate-x-3 group-hover:scale-125 transition-all duration-300" size={24} />
              </div>

              {/* Animated background shine */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

              {/* Floating particles */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping opacity-75"></div>
              <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse opacity-60" style={{ animationDelay: '0.5s' }}></div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HumanResources;
