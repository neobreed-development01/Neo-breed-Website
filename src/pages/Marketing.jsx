import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  TrendingUp,
  DollarSign,
  UserCheck,
  Megaphone,
  Mic,
  Heart,
  Award,
  CheckCircle,
  Target
} from 'lucide-react';

const Marketing = () => {
  const services = [
    {
      icon: TrendingUp,
      title: 'Project Management',
      description: 'End-to-end project planning and execution with strategic alignment and resource optimization.',
      features: [
        'Cross-departmental Planning',
        'Resource Optimization',
        'Timeline Management',
        'Performance Monitoring'
      ],
      color: 'from-lime-400 to-green-500',
      gradient: 'from-lime-400/20 to-green-500/20'
    },
    {
      icon: Target,
      title: 'Business Strategy',
      description: 'Growth opportunity identification and strategic initiative design for sustainable success.',
      features: [
        'Growth Opportunity Analysis',
        'Strategic Initiative Design',
        'Market Research',
        'Innovation Strategy'
      ],
      color: 'from-lime-300 to-green-400',
      gradient: 'from-lime-300/20 to-green-400/20'
    },
    {
      icon: DollarSign,
      title: 'Financial Planning',
      description: 'Budget management, forecasting, and financial strategy for long-term business resilience.',
      features: [
        'Budget Planning',
        'Financial Forecasting',
        'Resource Efficiency',
        'Risk Management'
      ],
      color: 'from-lime-500 to-green-500',
      gradient: 'from-lime-500/20 to-green-500/20'
    },
    {
      icon: UserCheck,
      title: 'Sales Strategy',
      description: 'Value-based negotiations and relationship building that close deals and maximize ROI.',
      features: [
        'Negotiation Strategies',
        'Trust Building',
        'Deal Closing',
        'Relationship Management'
      ],
      color: 'from-gray-800 to-black',
      gradient: 'from-gray-800/20 to-black/20'
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Data-driven campaigns that boost brand visibility and accelerate business growth.',
      features: [
        'Campaign Development',
        'Brand Visibility',
        'Customer Engagement',
        'Performance Analytics'
      ],
      color: 'from-lime-600 to-green-600',
      gradient: 'from-lime-600/20 to-green-600/20'
    },
    {
      icon: Mic,
      title: 'Communication Training',
      description: 'Presentation skills training for clear, confident stakeholder communication.',
      features: [
        'Presentation Skills',
        'Stakeholder Communication',
        'Confidence Building',
        'Executive Presence'
      ],
      color: 'from-gray-700 to-gray-900',
      gradient: 'from-gray-700/20 to-gray-900/20'
    },
    {
      icon: Heart,
      title: 'Team Collaboration',
      description: 'Building trust-based relationships to improve communication and execution.',
      features: [
        'Team Enhancement',
        'Relationship Building',
        'Communication Improvement',
        'Conflict Resolution'
      ],
      color: 'from-green-500 to-lime-500',
      gradient: 'from-green-500/20 to-lime-500/20'
    },
    {
      icon: Award,
      title: 'Brand Development',
      description: 'Cohesive brand strategies that clarify identity and elevate market presence.',
      features: [
        'Brand Identity',
        'Competitive Positioning',
        'Multi-platform Presence',
        'Visual Design'
      ],
      color: 'from-slate-700 to-black',
      gradient: 'from-slate-700/20 to-black/20'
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

          {/* Animated lines/connections */}
          <div className="absolute top-1/4 left-1/4 w-32 h-0.5 bg-gradient-to-r from-lime-400/40 to-transparent animate-pulse transform rotate-45"></div>
          <div className="absolute bottom-1/3 right-1/4 w-24 h-0.5 bg-gradient-to-l from-green-400/35 to-transparent animate-pulse transform -rotate-45" style={{ animationDelay: '0.8s' }}></div>
        </div>

        <div className="container-modern relative z-10">
          {/* Animated Content */}
          <div className="text-center">
            {/* Animated main heading */}
            <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
                <span className="inline-block text-white hover:scale-105 transition-transform duration-300">Amplify</span>{' '}
                <span className="inline-block bg-gradient-to-r from-lime-400 via-green-500 to-lime-300 bg-clip-text text-transparent animate-pulse">Your</span>{' '}
                <span className="inline-block text-white hover:scale-105 transition-transform duration-300">Growth</span>
              </h1>
              <div className="relative">
                <h2 className="text-2xl md:text-3xl text-text-secondary font-light">
                  Strategic Marketing & Business Development Solutions
                </h2>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-lime-400 to-green-400 rounded-full animate-pulse"></div>
              </div>
            </div>

            {/* Animated scroll indicator */}
            <div className="mt-8 animate-bounce">
              <div className="flex flex-col items-center text-text-secondary">
                <span className="text-sm mb-2">Explore Our Expertise</span>
                <div className="w-6 h-10 border-2 border-text-secondary rounded-full flex justify-center">
                  <div className="w-1 h-3 bg-text-secondary rounded-full mt-2 animate-bounce"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pt-8 pb-8 sm:pt-12 sm:pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-6">Our Marketing <span className="text-gradient">Expertise</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Comprehensive marketing and business development solutions designed to accelerate your growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl border border-white/10 hover:border-lime-400/30 hover-lift transition-all duration-300 group">
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-lime-500/10"></div>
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

      {/* Process Section */}
      <section className="pt-4 pb-4 sm:pt-6 sm:pb-6 md:pt-8 md:pb-8 lg:pt-10 lg:pb-10 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-8">
            <h2 className="heading-2 mb-3">Our Marketing <span className="text-gradient">Process</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              A systematic approach to delivering comprehensive marketing solutions that drive measurable results
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-lime-500 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-lime-500/10"></div>
                <Target className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Strategy</h3>
              <p className="text-text-secondary text-sm">
                Comprehensive market analysis and strategic planning to identify opportunities and define clear objectives
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-lime-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-600/10"></div>
                <Megaphone className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Execution</h3>
              <p className="text-text-secondary text-sm">
                Implementation of data-driven campaigns across multiple channels with precision and attention to detail
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-lime-500 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-gray-700/10"></div>
                <TrendingUp className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Optimization</h3>
              <p className="text-text-secondary text-sm">
                Continuous monitoring, analysis, and refinement to maximize performance and ROI
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-lime-600 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-lime-600/10"></div>
                <Award className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Growth</h3>
              <p className="text-text-secondary text-sm">
                Sustainable growth acceleration through proven strategies and long-term partnership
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
              className="group inline-flex items-center justify-center bg-gradient-to-r from-lime-500 via-green-600 to-lime-400 text-white px-12 py-6 rounded-3xl font-bold text-xl transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-lime-500/30 relative overflow-hidden animate-pulse"
            >
              {/* Mouse cursor animation */}
              <div className="absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-6 h-6 border-l-2 border-t-2 border-white rotate-45 animate-bounce"></div>
              </div>

              {/* Button content */}
              <div className="relative flex items-center">
                <span className="group-hover:translate-x-2 transition-transform duration-300">Start Marketing Strategy</span>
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

export default Marketing;
