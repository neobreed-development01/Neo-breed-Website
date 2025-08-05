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
  Briefcase,
  Calendar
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
              <Link to="/contact" className="btn-primary group text-lg px-8 py-4">
                Get Your Free Business Assessment
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/services" className="btn-secondary group text-lg px-8 py-4">
                Explore Our Solutions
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

      {/* Lead Magnet Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5"></div>
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="container-modern relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-glass-card px-6 py-3 rounded-full mb-8 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300">
              <span className="text-blue-400 text-sm font-medium">🎁 Exclusive Free Download</span>
            </div>

            <h2 className="heading-2 mb-6">
              Download Our <span className="text-gradient">Business Growth Blueprint</span>
            </h2>

            <p className="body-large max-w-3xl mx-auto text-text-secondary mb-8">
              Get the exact 5-step framework we use to scale businesses from startup to R10M+ revenue. This 45-page guide includes templates, checklists, and case studies from our most successful clients.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              <div className="bg-glass-card p-6 rounded-2xl border border-white/10">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">Strategic Planning</h3>
                <p className="text-text-secondary text-sm">Step-by-step business planning framework</p>
              </div>

              <div className="bg-glass-card p-6 rounded-2xl border border-white/10">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">Growth Strategies</h3>
                <p className="text-text-secondary text-sm">Proven tactics to scale revenue fast</p>
              </div>

              <div className="bg-glass-card p-6 rounded-2xl border border-white/10">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">Implementation Tools</h3>
                <p className="text-text-secondary text-sm">Templates and checklists included</p>
              </div>
            </div>

            <div className="bg-glass-card p-8 rounded-3xl border border-white/10 inline-block">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="text-left">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Get instant access - normally R1,500, yours FREE today!
                  </h3>
                  <p className="text-text-secondary text-sm">
                    ✅ No spam • ✅ Instant download • ✅ 45 pages of actionable content
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="btn-primary group text-lg px-8 py-4 whitespace-nowrap relative"
                >
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">FREE</span>
                  Download Now
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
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
              <div className="inline-flex items-center space-x-2 bg-red-500/20 px-4 py-2 rounded-full mb-6 border border-red-500/30">
                <span className="text-red-400 text-sm font-medium">⚡ Limited Time Offer</span>
              </div>
              <h2 className="heading-2 mb-6">
                Get a <span className="text-gradient">FREE</span> Business Growth Strategy Session
              </h2>
              <p className="body-large mb-8 max-w-2xl mx-auto text-text-secondary">
                Book your complimentary 60-minute consultation this month and receive a detailed growth roadmap worth R5,000 - absolutely free. Only 10 spots available.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-primary group text-lg px-8 py-4 relative">
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">FREE</span>
                  Book My Strategy Session Now
                  <Calendar className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                <Link to="/services" className="btn-secondary group text-lg px-8 py-4">
                  See All Services
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
              </div>
              <p className="text-sm text-text-secondary mt-4">
                💎 No obligations • 🎯 Actionable insights • ⏰ Limited availability
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 