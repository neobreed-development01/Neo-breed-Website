import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  TrendingUp, 
  ArrowRight, 
  Building, 
  Code, 
  BarChart3, 
  Shield, 
  Globe, 
  Target, 
  Zap, 
  CheckCircle,
  Star,
  Award,
  Rocket,
  Lightbulb,
  Briefcase
} from 'lucide-react';

const Companies = () => {
  const companies = [
    {
      name: 'Neo Breed Group',
      subtitle: 'Asset Management Division',
      icon: TrendingUp,
      description: 'Strategic asset management and investment holding company focused on acquiring and managing high-value assets across real estate, digital platforms, and intellectual property.',
      features: [
        'Real Estate Portfolio Management',
        'Digital Asset Acquisitions',
        'Intellectual Property Investments',
        'Strategic Equity Positions',
        'Long-term Wealth Creation',
        'Portfolio Diversification'
      ],
      stats: [
        { label: 'Asset Classes', value: '4+' },
        { label: 'Investment Horizon', value: 'Long-term' },
        { label: 'Portfolio Value', value: 'R5-7M' }
      ],
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    },
    {
      name: 'Neo Breed Masters',
      subtitle: 'Business Services Division',
      icon: Users,
      description: 'High-performance business services company delivering comprehensive solutions across technology, marketing, finance, and strategic consulting.',
      features: [
        'Web & Mobile Development',
        'Digital Marketing & Branding',
        'Data Analytics & Insights',
        'IT Consulting & Strategy',
        'Business Process Optimization',
        'Technology Implementation'
      ],
      stats: [
        { label: 'Service Categories', value: '12+' },
        { label: 'Client Retention', value: '95%' },
        { label: 'Monthly Revenue', value: 'R500K+' }
      ],
      color: 'from-red-500 to-red-600',
      gradient: 'from-red-500/20 to-red-600/20'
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

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-green-400/8 rounded-full blur-2xl"></div>
        
        <div className="container-modern relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-glass-card px-4 py-2 rounded-full mb-6 border border-green-500/20">
              <img src="/logo.jpg" alt="Neo Breed Logo" className="w-6 h-6 object-cover rounded" />
              <span className="text-green-400 text-sm font-medium">Our Portfolio</span>
            </div>
            <h1 
              className="heading-1 mb-6"
              dangerouslySetInnerHTML={{ __html: "Building Africa's <span className=\"text-gradient\">Future</span> <span className=\"green-accent\">Together</span>" }}
            />
            <p className="body-large max-w-3xl mx-auto text-text-secondary">
              Discover our dual-engine ecosystem that combines high-performance business services with strategic asset management to create sustainable growth and lasting impact across Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Companies Showcase */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Our <span className="text-gradient">Companies</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Two powerful divisions working in harmony to create value and drive growth
            </p>
          </div>

          <div className="space-y-12">
            {companies.map((company, index) => (
              <div key={index} className={`relative ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:flex items-center gap-12">
                  {/* Content */}
                  <div className="lg:w-1/2 mb-8 lg:mb-0">
                    <div className="bg-glass-card p-8 rounded-3xl border border-white/10 hover:border-green-500/20 transition-colors duration-300">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className={`w-12 h-12 bg-gradient-to-r ${company.color} rounded-xl flex items-center justify-center relative overflow-hidden`}>
                          <div className="absolute inset-0 bg-green-500/10"></div>
                          <company.icon className="w-6 h-6 text-white relative z-10" />
                        </div>
                        <div>
                          <h3 className="heading-3">{company.name}</h3>
                          <p className="text-green-400 font-medium">{company.subtitle}</p>
                        </div>
                      </div>
                      
                      <p className="text-text-secondary mb-6 leading-relaxed">
                        {company.description}
                      </p>

                      <div className="grid grid-cols-3 gap-4 mb-6">
                        {company.stats.map((stat, statIndex) => (
                          <div key={statIndex} className="text-center">
                            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                            <div className="text-xs text-text-secondary">{stat.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-3">
                        {company.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-3">
                            <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                            <span className="text-text-secondary text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Visual Element */}
                  <div className="lg:w-1/2">
                    <div className={`bg-gradient-to-br ${company.gradient} p-8 rounded-3xl border border-white/10 relative overflow-hidden hover:border-green-500/20 transition-colors duration-300`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
                      <div className="absolute top-4 right-4 w-16 h-16 bg-green-500/10 rounded-full blur-xl"></div>
                      <div className="absolute bottom-4 left-4 w-12 h-12 bg-green-400/8 rounded-full blur-lg"></div>
                      <div className="relative z-10">
                        <div className={`w-24 h-24 bg-gradient-to-r ${company.color} rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden`}>
                          <div className="absolute inset-0 bg-green-500/15"></div>
                          <company.icon className="w-12 h-12 text-white relative z-10" />
                        </div>
                        <h3 className="text-2xl font-bold text-white text-center mb-4">{company.name}</h3>
                        <p className="text-text-secondary text-center leading-relaxed">
                          {company.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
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

      {/* Achievements */}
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

      {/* Leadership */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl border border-white/10 relative overflow-hidden">
            <div className="absolute top-8 right-8 w-24 h-24 bg-green-500/8 rounded-full blur-2xl"></div>
            <div className="absolute bottom-8 left-8 w-20 h-20 bg-green-400/6 rounded-full blur-xl"></div>
            <div className="relative z-10">
              <div className="text-center mb-12">
                <h2 className="heading-2 mb-4">Our <span className="text-gradient">Leadership</span></h2>
                <p className="body-large max-w-2xl mx-auto text-text-secondary">
                  Visionary leadership driving innovation and growth across Africa
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="relative mb-8">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl mx-auto bg-white/5 backdrop-blur-sm">
                    <img 
                      src="/Ofente.jpg" 
                      alt="Ofentse Manchidi - Founder & CEO" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                    <span className="text-white font-bold text-lg">CEO</span>
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">Ofentse Manchidi</h3>
                <p className="text-green-400 font-semibold text-lg mb-4">Founder, Chairman & CEO</p>
                <p className="text-text-secondary text-center max-w-2xl leading-relaxed">
                  Visionary entrepreneur and strategic leader dedicated to empowering Africa's boldest entrepreneurs and building sustainable enterprises that create lasting impact across the continent.
                </p>
              </div>
            </div>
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
                <Link to="/investors" className="btn-secondary group">
                  Investment Opportunities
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

export default Companies; 