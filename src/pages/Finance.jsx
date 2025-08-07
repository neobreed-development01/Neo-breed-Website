import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  TrendingUp,
  Calculator,
  PieChart,
  BarChart3,
  DollarSign,
  FileText,
  Shield,
  CheckCircle,
  Target,
  Users,
  Award
} from 'lucide-react';

const Finance = () => {
  const services = [
    {
      icon: FileText,
      title: 'Financial Reporting Solutions',
      description: 'Comprehensive financial reporting systems that provide clear insights into your business performance and financial health.',
      features: [
        'Custom Financial Dashboards',
        'Real-time Performance Metrics',
        'Automated Report Generation',
        'Compliance Reporting'
      ],
      color: 'from-lime-400 to-green-500',
      gradient: 'from-lime-400/20 to-green-500/20'
    },
    {
      icon: Calculator,
      title: 'Accounting System Implementation',
      description: 'User-friendly accounting software implementation that streamlines your financial management processes.',
      features: [
        'Software Selection & Setup',
        'Data Migration Services',
        'Staff Training & Support',
        'System Integration'
      ],
      color: 'from-lime-300 to-green-400',
      gradient: 'from-lime-300/20 to-green-400/20'
    },
    {
      icon: PieChart,
      title: 'Financial Analysis & Planning',
      description: 'Strategic financial analysis and planning services to support informed decision-making and business growth.',
      features: [
        'Budget Planning & Forecasting',
        'Cash Flow Analysis',
        'Investment Analysis',
        'Risk Assessment'
      ],
      color: 'from-green-500 to-lime-500',
      gradient: 'from-green-500/20 to-lime-500/20'
    },
    {
      icon: BarChart3,
      title: 'Performance Monitoring',
      description: 'Continuous monitoring and analysis of financial performance with actionable insights and recommendations.',
      features: [
        'KPI Tracking & Monitoring',
        'Variance Analysis',
        'Performance Benchmarking',
        'Strategic Recommendations'
      ],
      color: 'from-lime-500 to-green-600',
      gradient: 'from-lime-500/20 to-green-600/20'
    },
    {
      icon: DollarSign,
      title: 'Cost Optimization',
      description: 'Identify cost-saving opportunities and optimize financial processes to improve profitability and efficiency.',
      features: [
        'Cost Analysis & Reduction',
        'Process Optimization',
        'Vendor Management',
        'ROI Improvement'
      ],
      color: 'from-green-400 to-lime-600',
      gradient: 'from-green-400/20 to-lime-600/20'
    },
    {
      icon: Shield,
      title: 'Compliance & Risk Management',
      description: 'Ensure financial compliance and implement robust risk management strategies to protect your business.',
      features: [
        'Regulatory Compliance',
        'Internal Controls',
        'Risk Mitigation',
        'Audit Support'
      ],
      color: 'from-lime-600 to-green-700',
      gradient: 'from-lime-600/20 to-green-700/20'
    }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Improved Accuracy',
      description: 'Enhanced financial accuracy through automated systems and robust controls'
    },
    {
      icon: Target,
      title: 'Better Decision Making',
      description: 'Data-driven insights that support strategic business decisions'
    },
    {
      icon: Users,
      title: 'Expert Support',
      description: 'Professional financial specialists with extensive industry experience'
    },
    {
      icon: Award,
      title: 'Streamlined Operations',
      description: 'Efficient financial processes that save time and reduce costs'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Animated Header Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Dynamic Background Animation */}
        <div className="absolute inset-0">
          {/* Floating geometric shapes */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-lime-400/30 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-green-400/25 rounded-full blur-lg animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-lime-300/35 rounded-full blur-md animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 right-1/3 w-8 h-8 bg-green-300/30 rounded-full blur-sm animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '2.5s' }}></div>
        </div>

        <div className="container-modern relative z-10">
          {/* Animated Content */}
          <div className="text-center">
            {/* Animated main heading */}
            <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
                <span className="inline-block text-white hover:scale-105 transition-transform duration-300">Financial</span>{' '}
                <span className="inline-block bg-gradient-to-r from-lime-400 via-green-500 to-lime-300 bg-clip-text text-transparent animate-pulse">Excellence</span>
              </h1>
              <div className="relative">
                <h2 className="text-2xl md:text-3xl text-text-secondary font-light">
                  Expert Financial Management & Reporting Solutions
                </h2>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-lime-400 to-green-400 rounded-full animate-pulse"></div>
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
      <section className="py-16 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Our Financial <span className="text-gradient">Services</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Comprehensive financial solutions designed to streamline your operations and drive business growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl border border-white/10 hover:border-blue-500/20 hover-lift transition-all duration-300 group">
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-blue-500/10"></div>
                  <service.icon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-4 text-lg">{service.title}</h3>
                <p className="text-text-secondary mb-6 leading-relaxed text-sm">{service.description}</p>
                <div className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-lime-400 flex-shrink-0" />
                      <span className="text-text-secondary text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Why Choose Our <span className="text-gradient">Financial Services</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Our financial expertise delivers measurable value through improved accuracy, efficiency, and strategic insights
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-lime-400 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 bg-blue-600/10"></div>
                  <benefit.icon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-3 text-lg">{benefit.title}</h3>
                <p className="text-text-secondary text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Our Financial <span className="text-gradient">Process</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              A systematic approach to delivering comprehensive financial solutions that drive measurable results
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-lime-400 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-blue-600/10"></div>
                <span className="text-white font-bold text-xl relative z-10">1</span>
              </div>
              <h3 className="heading-3 mb-3">Assessment</h3>
              <p className="text-text-secondary text-sm">
                Comprehensive evaluation of your current financial systems and processes
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-600/10"></div>
                <span className="text-white font-bold text-xl relative z-10">2</span>
              </div>
              <h3 className="heading-3 mb-3">Strategy</h3>
              <p className="text-text-secondary text-sm">
                Developing customized financial strategies and implementation roadmaps
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-lime-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-purple-600/10"></div>
                <span className="text-white font-bold text-xl relative z-10">3</span>
              </div>
              <h3 className="heading-3 mb-3">Implementation</h3>
              <p className="text-text-secondary text-sm">
                Executing financial solutions with precision and attention to compliance
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-600 to-orange-700 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-orange-600/10"></div>
                <span className="text-white font-bold text-xl relative z-10">4</span>
              </div>
              <h3 className="heading-3 mb-3">Optimization</h3>
              <p className="text-text-secondary text-sm">
                Ongoing monitoring and optimization to ensure continued financial success
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center bg-gradient-to-r from-lime-400 via-green-500 to-lime-600 text-white px-12 py-6 rounded-3xl font-bold text-xl transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-lime-500/30 relative overflow-hidden animate-pulse"
            >
              {/* Mouse cursor animation */}
              <div className="absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-6 h-6 border-l-2 border-t-2 border-white rotate-45 animate-bounce"></div>
              </div>

              {/* Button content */}
              <div className="relative flex items-center">
                <span className="group-hover:translate-x-2 transition-transform duration-300">Get Financial Consultation</span>
                <ArrowRight className="ml-3 group-hover:translate-x-3 group-hover:scale-125 transition-all duration-300" size={24} />
              </div>

              {/* Animated background shine */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

              {/* Floating particles */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-lime-300 rounded-full animate-ping opacity-75"></div>
              <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-green-400 rounded-full animate-pulse opacity-60" style={{ animationDelay: '0.5s' }}></div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Finance;
