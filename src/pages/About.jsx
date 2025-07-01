import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Target, 
  Globe, 
  Users, 
  TrendingUp, 
  Shield, 
  Zap, 
  Award,
  Star,
  Rocket,
  Lightbulb,
  CheckCircle,
  Building,
  Code,
  BarChart3,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Heart,
  Eye,
  Brain,
  Cpu,
  Database,
  Network
} from 'lucide-react';

const About = () => {
  const visionPillars = [
    {
      icon: Brain,
      title: 'Talent',
      description: 'Attracting and developing Africa\'s brightest minds and most innovative thinkers',
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    },
    {
      icon: Cpu,
      title: 'Systems',
      description: 'Building robust, scalable systems that drive efficiency and growth across all operations',
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    },
    {
      icon: Database,
      title: 'Assets',
      description: 'Acquiring and managing high-value assets that generate sustainable long-term returns',
      color: 'from-green-500 to-green-600',
      gradient: 'from-green-500/20 to-green-600/20'
    }
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Rapid Growth',
      description: 'Achieved profitability within 60 days of operations',
      stat: '60 Days'
    },
    {
      icon: Star,
      title: 'Client Success',
      description: '95% client retention rate across all service categories',
      stat: '95%'
    },
    {
      icon: Rocket,
      title: 'Market Impact',
      description: 'Transforming businesses across multiple African markets',
      stat: '5+ Countries'
    },
    {
      icon: Lightbulb,
      title: 'Innovation Leader',
      description: 'Pioneering new approaches to business development in Africa',
      stat: '12+ Services'
    }
  ];

  const coreValues = [
    {
      icon: Target,
      title: 'Strategic Focus',
      description: 'Every decision aligns with long-term growth and sustainable value creation',
      highlight: 'Long-term Vision'
    },
    {
      icon: Zap,
      title: 'Innovation Driven',
      description: 'Cutting-edge solutions and forward-thinking approaches to business challenges',
      highlight: 'Future-Ready'
    },
    {
      icon: Globe,
      title: 'Pan-African Vision',
      description: 'Building solutions that work across diverse African markets and economies',
      highlight: 'Continent-Wide'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous standards and continuous improvement in all our operations',
      highlight: 'Excellence'
    }
  ];

  const impactAreas = [
    {
      icon: Users,
      title: 'Employment Creation',
      description: 'Creating employment and sustainable income for professionals across South Africa',
      metric: '100+ Jobs',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Globe,
      title: 'Economic Transformation',
      description: 'Transforming both rural and urban economies through technology, services, and scalable platforms',
      metric: '5+ Markets',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Award,
      title: 'Trusted Ecosystem',
      description: 'Building Africa\'s most trusted, agile, and innovative ecosystem of business solutions and growth',
      metric: '50+ Partners',
      color: 'from-green-500 to-green-600'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-green-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-green-400/8 rounded-full blur-2xl animate-pulse" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-green-500/5 rounded-full blur-xl animate-pulse" style={{animationDelay: '0.5s'}}></div>
        
        <div className="container-modern relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-glass-card px-6 py-3 rounded-full mb-8 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:scale-105">
              <img src="/logo.jpg" alt="Neo Breed Logo" className="w-6 h-6 object-cover rounded" />
              <span className="text-green-400 text-sm font-medium">About Us</span>
            </div>
            <h1 
              className="heading-1 mb-8"
              dangerouslySetInnerHTML={{ __html: "Building Africa's <span className=\"text-gradient\">Future</span> <span className=\"green-accent\">Together</span>" }}
            />
            <p className="body-large max-w-4xl mx-auto text-text-secondary mb-10 leading-relaxed">
              Neo Breed Holdings is Africa's premier multi-industry conglomerate, driven by a fusion of talent, systems, and scalable assets. We're committed to creating employment, transforming economies, and building Africa's most trusted, agile, and innovative ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/companies" className="btn-primary group">
                Explore Our Companies
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/founder" className="btn-secondary group">
                Meet Our Founder
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Vision & <span className="text-gradient">Mission</span></h2>
            <p className="body-large max-w-3xl mx-auto text-text-secondary">
              Our vision and mission are rooted in creating lasting impact through innovative business models and strategic partnerships.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-glass-card p-8 rounded-3xl border border-white/10 hover:border-green-500/20 hover-lift transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-500/10"></div>
                <Target className="w-8 h-8 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-4">Vision</h3>
              <p className="text-text-secondary leading-relaxed">
                To build Africa's first powerful multi-industry conglomerate driven by a fusion of talent, systems, and scalable assets. We envision a future where African innovation leads the world, creating sustainable wealth and economic opportunities across the continent.
              </p>
            </div>

            <div className="bg-glass-card p-8 rounded-3xl border border-white/10 hover:border-green-500/20 hover-lift transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-green-500/10"></div>
                <Globe className="w-8 h-8 text-white relative z-10" />
              </div>
              <h3 className="heading-3 mb-4">Mission</h3>
              <p className="text-text-secondary leading-relaxed">
                To serve as the ultimate economic partner to businesses and communities by mastering service delivery and asset acquisition. We're committed to creating employment, transforming economies, and building Africa's most trusted, agile, and innovative ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Core <span className="text-gradient">Pillars</span></h2>
            <p className="body-large max-w-3xl mx-auto text-text-secondary">
              The foundation of our vision rests on three essential elements that drive sustainable growth and impact.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {visionPillars.map((pillar, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl border border-white/10 hover:border-green-500/20 hover-lift text-center transition-all duration-300 group">
                <div className={`w-16 h-16 bg-gradient-to-r ${pillar.color} rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <pillar.icon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-4">{pillar.title}</h3>
                <p className="text-text-secondary leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Engine Model */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl border border-white/10 relative overflow-hidden">
            <div className="absolute top-6 right-6 w-20 h-20 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-6 left-6 w-16 h-16 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-green-500/3 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
            <div className="relative z-10">
              <div className="text-center mb-12">
                <h2 className="heading-2 mb-4">The <span className="text-gradient">Dual-Engine</span> Model</h2>
                <p className="body-large max-w-2xl mx-auto text-text-secondary">
                  Our innovative approach combines service excellence with strategic asset acquisition
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="text-center group">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 bg-green-500/10"></div>
                    <Users className="w-10 h-10 text-white relative z-10" />
                  </div>
                  <h3 className="heading-3 mb-3">Generate Revenue</h3>
                  <p className="text-text-secondary">
                    Neo Breed Masters delivers high-performance business services to generate consistent revenue streams
                  </p>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <ArrowRight className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-green-400 text-center font-medium">
                    Revenue fuels asset acquisition
                  </p>
                </div>
                
                <div className="text-center group">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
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
            <h2 className="heading-2 mb-6">Our <span className="text-gradient">Core Values</span></h2>
            <p className="body-large max-w-3xl mx-auto text-text-secondary">
              The principles that guide our operations and drive our success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl border border-white/10 hover:border-green-500/20 hover-lift text-center transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <value.icon className="w-6 h-6 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-3">{value.title}</h3>
                <p className="text-text-secondary text-sm mb-3">{value.description}</p>
                <span className="inline-block px-3 py-1 bg-green-500/10 text-green-400 text-xs font-medium rounded-full border border-green-500/20">
                  {value.highlight}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Key <span className="text-gradient">Achievements</span></h2>
            <p className="body-large max-w-3xl mx-auto text-text-secondary">
              Milestones that demonstrate our commitment to excellence and growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl border border-white/10 hover:border-green-500/20 hover-lift text-center transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <achievement.icon className="w-6 h-6 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-3">{achievement.title}</h3>
                <p className="text-text-secondary text-sm mb-3">{achievement.description}</p>
                <div className="text-2xl font-bold text-green-400">{achievement.stat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Vision */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Impact <span className="text-gradient">Vision</span></h2>
            <p className="body-large max-w-3xl mx-auto text-text-secondary">
              Neo Breed isn't just building a business. We are creating a movement that transforms economies and empowers communities across Africa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {impactAreas.map((area, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl border border-white/10 hover:border-green-500/20 hover-lift text-center transition-all duration-300 group">
                <div className={`w-12 h-12 bg-gradient-to-r ${area.color} rounded-xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden group-hover:scale-110 transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <area.icon className="w-6 h-6 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-3">{area.title}</h3>
                <p className="text-text-secondary text-sm mb-3">{area.description}</p>
                <div className="text-lg font-bold text-green-400">{area.metric}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl border border-white/10 text-center relative overflow-hidden">
            <div className="absolute top-6 right-6 w-16 h-16 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-6 left-6 w-12 h-12 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-green-500/3 rounded-full blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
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

export default About; 