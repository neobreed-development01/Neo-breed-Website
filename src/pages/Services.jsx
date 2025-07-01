import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Code, 
  BarChart3, 
  Building, 
  Briefcase, 
  Megaphone, 
  Palette, 
  Shield, 
  Zap, 
  Users, 
  Target, 
  Globe, 
  Award,
  Star,
  Rocket,
  Lightbulb,
  CheckCircle,
  Database,
  Cpu,
  Network,
  Smartphone,
  Monitor,
  Globe2,
  TrendingUp
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Web & Mobile Development',
      description: 'Cutting-edge digital solutions that drive business growth and user engagement.',
      features: [
        'Custom Website Development',
        'Mobile App Development',
        'E-commerce Solutions',
        'Progressive Web Apps',
        'API Development & Integration',
        'Performance Optimization'
      ],
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    },
    {
      icon: BarChart3,
      title: 'Data Analytics & Insights',
      description: 'Transform raw data into actionable insights for informed decision-making.',
      features: [
        'Business Intelligence Dashboards',
        'Predictive Analytics',
        'Data Visualization',
        'Performance Metrics Tracking',
        'Market Research & Analysis',
        'ROI Optimization'
      ],
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    },
    {
      icon: Building,
      title: 'Business Consulting',
      description: 'Strategic guidance to optimize operations and accelerate growth.',
      features: [
        'Strategic Planning & Execution',
        'Process Optimization',
        'Market Entry Strategies',
        'Operational Efficiency',
        'Risk Management',
        'Change Management'
      ],
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    },
    {
      icon: Briefcase,
      title: 'Digital Marketing',
      description: 'Comprehensive marketing strategies that build brands and drive results.',
      features: [
        'Search Engine Optimization (SEO)',
        'Social Media Marketing',
        'Content Marketing Strategy',
        'Email Marketing Campaigns',
        'Pay-Per-Click Advertising',
        'Brand Development'
      ],
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    },
    {
      icon: Shield,
      title: 'IT Consulting & Strategy',
      description: 'Expert technology guidance to align IT with business objectives.',
      features: [
        'Technology Roadmap Planning',
        'Infrastructure Assessment',
        'Security Audits & Implementation',
        'Cloud Migration Strategy',
        'Digital Transformation',
        'IT Governance'
      ],
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    },
    {
      icon: Zap,
      title: 'Business Process Optimization',
      description: 'Streamline operations and improve efficiency across all business functions.',
      features: [
        'Workflow Analysis & Design',
        'Automation Implementation',
        'Quality Management Systems',
        'Supply Chain Optimization',
        'Customer Experience Enhancement',
        'Performance Monitoring'
      ],
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    }
  ];

  const benefits = [
    {
      icon: Target,
      title: 'Strategic Focus',
      description: 'Every solution aligns with your long-term business objectives and growth strategy'
    },
    {
      icon: Zap,
      title: 'Innovation Driven',
      description: 'Cutting-edge technologies and forward-thinking approaches to solve complex challenges'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Experienced professionals with deep industry knowledge and proven track records'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous standards and continuous improvement in all our service delivery'
    }
  ];

  const stats = [
    {
      icon: Award,
      title: '95% Client Retention',
      description: 'Long-term partnerships built on trust and results'
    },
    {
      icon: Star,
      title: '60 Days to Results',
      description: 'Rapid implementation and measurable outcomes'
    },
    {
      icon: Rocket,
      title: '12+ Service Categories',
      description: 'Comprehensive solutions across all business needs'
    },
    {
      icon: Lightbulb,
      title: '24/7 Support',
      description: 'Round-the-clock assistance and maintenance'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-green-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-green-400/8 rounded-full blur-2xl animate-pulse" style={{animationDelay: '3s'}}></div>
        
        <div className="container-modern relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-glass-card px-6 py-3 rounded-full mb-8 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:scale-105">
              <img src="/logo.jpg" alt="Neo Breed Logo" className="w-6 h-6 object-cover rounded" />
              <span className="text-green-400 text-sm font-medium">Our Services</span>
            </div>
            <h1 
              className="heading-1 mb-6"
              dangerouslySetInnerHTML={{ __html: "Comprehensive <span className=\"text-gradient\">Business Solutions</span>" }}
            />
            <p className="body-large max-w-3xl mx-auto text-text-secondary mb-8">
              High-performance business services designed to drive growth, optimize operations, and create sustainable competitive advantages across all industries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary group">
                Get Started
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/companies" className="btn-secondary group">
                Our Companies
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Our <span className="text-gradient">Services</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Comprehensive business solutions designed to drive growth and innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl border border-white/10 hover:border-green-500/20 hover-lift transition-all duration-300 group">
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <service.icon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-4">{service.title}</h3>
                <p className="text-text-secondary mb-6 leading-relaxed">{service.description}</p>
                <div className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-text-secondary text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl border border-white/10 relative overflow-hidden">
            <div className="absolute top-6 right-6 w-20 h-20 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-6 left-6 w-16 h-16 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="relative z-10">
              <div className="text-center mb-12">
                <h2 className="heading-2 mb-4">Why Choose <span className="text-gradient">Neo Breed</span></h2>
                <p className="body-large max-w-2xl mx-auto text-text-secondary">
                  Our unique approach combines innovation, expertise, and proven methodologies to deliver exceptional results
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center group">
                    <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                      <div className="absolute inset-0 bg-green-500/10"></div>
                      <benefit.icon className="w-8 h-8 text-white relative z-10" />
                    </div>
                    <h3 className="heading-3 mb-3">{benefit.title}</h3>
                    <p className="text-text-secondary text-sm">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Our <span className="text-gradient">Track Record</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Proven results that demonstrate our commitment to excellence and client success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl border border-white/10 hover:border-green-500/20 hover-lift text-center transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <stat.icon className="w-6 h-6 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-3">{stat.title}</h3>
                <p className="text-text-secondary text-sm">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Our <span className="text-gradient">Process</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              A proven methodology that ensures successful project delivery and measurable results
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-500/10"></div>
                <Target className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Discovery</h3>
              <p className="text-text-secondary text-sm">
                Understanding your business needs, objectives, and challenges
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-500/10"></div>
                <Cpu className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Strategy</h3>
              <p className="text-text-secondary text-sm">
                Developing comprehensive solutions and implementation plans
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-500/10"></div>
                <Zap className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Execution</h3>
              <p className="text-text-secondary text-sm">
                Implementing solutions with precision and attention to detail
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-500/10"></div>
                <TrendingUp className="w-10 h-10 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-3">Optimization</h3>
              <p className="text-text-secondary text-sm">
                Continuous monitoring, improvement, and performance optimization
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl border border-white/10 text-center relative overflow-hidden">
            <div className="absolute top-6 right-6 w-16 h-16 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-6 left-6 w-12 h-12 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="relative z-10">
              <h2 className="heading-2 mb-6">
                Ready to <span className="text-gradient">Transform</span> Your Business?
              </h2>
              <p className="body-large mb-8 max-w-2xl mx-auto text-text-secondary">
                Let's discuss how our comprehensive business solutions can drive your growth and success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-primary group">
                  Get Started Today
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                <Link to="/companies" className="btn-secondary group">
                  Learn More
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services; 