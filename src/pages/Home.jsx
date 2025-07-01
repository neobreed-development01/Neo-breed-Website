import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Users, 
  TrendingUp, 
  Globe, 
  Target, 
  Zap, 
  Shield, 
  Award,
  Star,
  Rocket,
  Lightbulb,
  CheckCircle,
  Building,
  Code,
  BarChart3,
  Briefcase
} from 'lucide-react';

const Home = () => {
  const services = [
    {
      icon: Code,
      title: 'Web & Mobile Development',
      description: 'Cutting-edge digital solutions that drive business growth and user engagement.'
    },
    {
      icon: BarChart3,
      title: 'Data Analytics & Insights',
      description: 'Transform raw data into actionable insights for informed decision-making.'
    },
    {
      icon: Building,
      title: 'Business Consulting',
      description: 'Strategic guidance to optimize operations and accelerate growth.'
    },
    {
      icon: Briefcase,
      title: 'Digital Marketing',
      description: 'Comprehensive marketing strategies that build brands and drive results.'
    }
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Rapid Growth',
      description: 'Achieved profitability within 60 days of operations'
    },
    {
      icon: Star,
      title: 'Client Success',
      description: '95% client retention rate across all service categories'
    },
    {
      icon: Rocket,
      title: 'Market Impact',
      description: 'Transforming businesses across multiple African markets'
    },
    {
      icon: Lightbulb,
      title: 'Innovation Leader',
      description: 'Pioneering new approaches to business development in Africa'
    }
  ];

  const coreValues = [
    {
      icon: Target,
      title: 'Strategic Focus',
      description: 'Every decision aligns with long-term growth and sustainable value creation'
    },
    {
      icon: Zap,
      title: 'Innovation Driven',
      description: 'Cutting-edge solutions and forward-thinking approaches to business challenges'
    },
    {
      icon: Globe,
      title: 'Pan-African Vision',
      description: 'Building solutions that work across diverse African markets and economies'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous standards and continuous improvement in all our operations'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-green-400/8 rounded-full blur-2xl"></div>
        
        <div className="container-modern relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-glass-card px-4 py-2 rounded-full mb-6 border border-green-500/20">
              <img src="/logo.jpg" alt="Neo Breed Logo" className="w-6 h-6 object-cover rounded" />
              <span className="text-green-400 text-sm font-medium">Empowering Africa's Boldest</span>
            </div>
            <h1 
              className="heading-1 mb-6"
              dangerouslySetInnerHTML={{ __html: "Building Africa's <span className=\"text-gradient\">Future</span> <span className=\"green-accent\">Together</span>" }}
            />
            <p className="body-large max-w-3xl mx-auto text-text-secondary mb-8">
              Neo Breed Holdings is Africa's premier multi-industry conglomerate, combining high-performance business services with strategic asset management to create sustainable growth and lasting impact across the continent.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/services" className="btn-primary group">
                Explore Our Services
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

      {/* About Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-glass-card p-8 rounded-3xl border border-white/10 hover:border-green-500/20 transition-colors duration-300">
                <h2 className="heading-2 mb-6">About <span className="text-gradient">Neo Breed</span></h2>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  We are Africa's first powerful multi-industry conglomerate driven by a fusion of talent, systems, and scalable assets. Our dual-engine model combines service excellence with strategic asset acquisition to create sustainable wealth and economic opportunities.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-text-secondary">Strategic asset management and investment</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-text-secondary">High-performance business services</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-text-secondary">Pan-African innovation and growth</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-glass-card p-8 rounded-3xl border border-white/10 relative overflow-hidden">
                <div className="absolute top-4 right-4 w-16 h-16 bg-green-500/10 rounded-full blur-xl"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-green-400/8 rounded-full blur-lg"></div>
                <div className="relative z-10">
                  <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                    <div className="lg:w-1/3">
                      <div className="relative mb-6">
                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl mx-auto bg-white/5 backdrop-blur-sm">
                          <img 
                            src="/Ofente.jpg" 
                            alt="Ofentse Mokwena - Founder & CEO" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                          <span className="text-white font-bold text-sm">CEO</span>
                        </div>
                      </div>
                    </div>
                    <div className="lg:w-2/3 text-center lg:text-left">
                      <h3 className="text-2xl font-bold text-white mb-2">Ofentse Manchidi</h3>
                      <p className="text-green-400 font-semibold text-lg mb-4">Founder, Chairman & CEO</p>
                      <p className="text-text-secondary leading-relaxed">
                        Visionary entrepreneur and strategic leader dedicated to empowering Africa's boldest entrepreneurs and building sustainable enterprises that create lasting impact across the continent.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Our <span className="text-gradient">Services</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Comprehensive business solutions designed to drive growth and innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl border border-white/10 hover:border-green-500/20 hover-lift text-center transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <service.icon className="w-6 h-6 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-3">{service.title}</h3>
                <p className="text-text-secondary text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Engine Model */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl border border-white/10 relative overflow-hidden">
            <div className="absolute top-6 right-6 w-20 h-20 bg-green-500/8 rounded-full blur-xl"></div>
            <div className="absolute bottom-6 left-6 w-16 h-16 bg-green-400/6 rounded-full blur-lg"></div>
            <div className="relative z-10">
              <div className="text-center mb-12">
                <h2 className="heading-2 mb-4">The <span className="text-gradient">Dual-Engine</span> Model</h2>
                <p className="body-large max-w-2xl mx-auto text-text-secondary">
                  Our innovative approach combines service excellence with strategic asset acquisition
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-green-500/10"></div>
                    <Users className="w-10 h-10 text-white relative z-10" />
                  </div>
                  <h3 className="heading-3 mb-3">Generate Revenue</h3>
                  <p className="text-text-secondary">
                    Neo Breed Masters delivers high-performance business services to generate consistent revenue streams
                  </p>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mb-4">
                    <ArrowRight className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-green-400 text-center font-medium">
                    Revenue fuels asset acquisition
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-green-500/10"></div>
                    <TrendingUp className="w-10 h-10 text-white relative z-10" />
                  </div>
                  <h3 className="heading-3 mb-3">Build Assets</h3>
                  <p className="text-text-secondary">
                    Neo Breed Group acquires and manages high-value assets for long-term wealth creation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Our <span className="text-gradient">Core Values</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              The principles that guide our operations and drive our success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl border border-white/10 hover:border-green-500/20 hover-lift text-center transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <value.icon className="w-6 h-6 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-3">{value.title}</h3>
                <p className="text-text-secondary text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Key <span className="text-gradient">Achievements</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Milestones that demonstrate our commitment to excellence and growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl border border-white/10 hover:border-green-500/20 hover-lift text-center transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <achievement.icon className="w-6 h-6 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-3">{achievement.title}</h3>
                <p className="text-text-secondary text-sm">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl border border-white/10 text-center relative overflow-hidden">
            <div className="absolute top-6 right-6 w-16 h-16 bg-green-500/8 rounded-full blur-xl"></div>
            <div className="absolute bottom-6 left-6 w-12 h-12 bg-green-400/6 rounded-full blur-lg"></div>
            <div className="relative z-10">
              <h2 className="heading-2 mb-6">
                Ready to <span className="text-gradient">Partner</span> With Us?
              </h2>
              <p className="body-large mb-8 max-w-2xl mx-auto text-text-secondary">
                Join us in building Africa's future through innovation, collaboration, and sustainable growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/services" className="btn-primary group">
                  Explore Our Services
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                <Link to="/contact" className="btn-secondary group">
                  Get In Touch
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

export default Home; 