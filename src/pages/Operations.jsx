import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Target,
  Users,
  TrendingUp,
  Settings,
  BarChart3,
  Lightbulb,
  CheckCircle,
  Star,
  Shield
} from 'lucide-react';

const Operations = () => {
  const services = [
    {
      icon: Target,
      title: 'C-Suite Advisory & Strategic Leadership',
      description: 'Executive guidance for sustainable growth, operational excellence, and strategic decision-making.',
      areas: [
        'C-Suite Advisory & Strategic Planning',
        'Interim COO & Executive Leadership',
        'Strategic Leadership Development',
        'Business Transformation Support'
      ]
    },
    {
      icon: Settings,
      title: 'Operational Excellence & Optimization',
      description: 'Streamline workflows, eliminate inefficiencies, and enhance overall operational performance.',
      areas: [
        'Workflow Optimization & Cost Reduction',
        'Performance Management Systems',
        'Process Alignment & Integration',
        'Financial Oversight & Management'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Growth & Market Development',
      description: 'Design and implement strategies for sustainable scaling across markets and revenue streams.',
      areas: [
        'Growth Strategy Implementation',
        'Market Development & Expansion',
        'Partner Channel Development',
        'Revenue Enablement Programs'
      ]
    },
    {
      icon: Users,
      title: 'Organizational Change & Leadership',
      description: 'Guide teams through transformation while building high-performance culture and capabilities.',
      areas: [
        'Change Management & Transformation',
        'Leadership Coaching & Development',
        'Talent Strategy & Culture Building',
        'Team Alignment & Collaboration'
      ]
    },
    {
      icon: BarChart3,
      title: 'Data-Driven Strategy & Analytics',
      description: 'Enable smarter decisions through data analytics and performance frameworks.',
      areas: [
        'Data Analytics Integration',
        'Performance Framework Development',
        'Strategic Decision Support',
        'Business Intelligence Implementation'
      ]
    },
    {
      icon: Lightbulb,
      title: 'Project Management & Innovation',
      description: 'Lead complex projects and drive innovation initiatives from concept to delivery.',
      areas: [
        'Complex Project Management',
        'Innovation Strategy Development',
        'Digital Transformation Leadership',
        'Solution-Oriented Development'
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-lime-400/30 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-green-400/25 rounded-full blur-lg animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-lime-300/35 rounded-full blur-md animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 right-1/3 w-8 h-8 bg-green-300/30 rounded-full blur-sm animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '2.5s' }}></div>
        </div>

        <div className="container-modern relative z-10">
          <div className="text-center">
            <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
                <span className="inline-block text-white hover:scale-105 transition-transform duration-300">Operational</span>{' '}
                <span className="inline-block bg-gradient-to-r from-lime-400 via-green-500 to-lime-300 bg-clip-text text-transparent animate-pulse">Excellence</span>
              </h1>
              <div className="relative">
                <h2 className="text-2xl md:text-3xl text-text-secondary font-light">
                  Strategic Operations & Executive Advisory Services
                </h2>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-lime-400 to-green-400 rounded-full animate-pulse"></div>
              </div>
            </div>

            <div className="mt-8 animate-bounce">
              <div className="flex flex-col items-center text-text-secondary">
                <span className="text-sm mb-2">Transform Your Operations</span>
                <div className="w-6 h-10 border-2 border-text-secondary rounded-full flex justify-center">
                  <div className="w-1 h-3 bg-text-secondary rounded-full mt-2 animate-bounce"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="pt-16 pb-16 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Our Operations <span className="text-gradient">Services</span></h2>
            <p className="body-large max-w-3xl mx-auto text-text-secondary">
              We provide comprehensive operational support from C-suite advisory to hands-on execution,
              helping organizations achieve sustainable growth and operational excellence.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl border border-white/10 hover:border-lime-400/30 hover-lift transition-all duration-300 group">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-lime-400 to-green-500 rounded-2xl flex items-center justify-center flex-shrink-0 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 bg-lime-500/10"></div>
                    <service.icon className="w-8 h-8 text-white relative z-10" />
                  </div>

                  <div className="flex-1">
                    <h3 className="heading-3 mb-4">{service.title}</h3>
                    <p className="text-text-secondary mb-6 leading-relaxed">{service.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.areas.map((area, areaIndex) => (
                        <div key={areaIndex} className="flex items-center space-x-3">
                          <CheckCircle className="w-4 h-4 text-lime-400 flex-shrink-0" />
                          <span className="text-text-secondary text-sm">{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="pt-16 pb-16 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Why Choose Our <span className="text-gradient">Operations Team</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-lime-400 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h3 className="heading-3 mb-4">Proven Expertise</h3>
              <p className="text-text-secondary">
                Extensive experience in operational excellence, strategic planning, and executive leadership across diverse industries.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-lime-500 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="heading-3 mb-4">Results-Driven</h3>
              <p className="text-text-secondary">
                Focus on measurable outcomes and sustainable improvements that drive long-term business success and growth.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-lime-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="heading-3 mb-4">Trusted Partnership</h3>
              <p className="text-text-secondary">
                Collaborative approach that builds lasting partnerships and ensures smooth transitions during critical business phases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pt-16 pb-24 bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center">
            <h2 className="heading-2 mb-6">Ready to Transform Your Operations?</h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary mb-12">
              Let's discuss how our operational expertise can drive sustainable growth and excellence in your organization.
            </p>

            <Link
              to="/contact"
              className="group inline-flex items-center justify-center bg-gradient-to-r from-lime-400 via-green-500 to-lime-600 text-white px-12 py-6 rounded-3xl font-bold text-xl transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-lime-500/30 relative overflow-hidden animate-pulse"
            >
              <div className="absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-6 h-6 border-l-2 border-t-2 border-white rotate-45 animate-bounce"></div>
              </div>

              <div className="relative flex items-center">
                <span className="group-hover:translate-x-2 transition-transform duration-300">Start Operations Consultation</span>
                <ArrowRight className="ml-3 group-hover:translate-x-3 group-hover:scale-125 transition-all duration-300" size={24} />
              </div>

              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

              <div className="absolute -top-1 -right-1 w-3 h-3 bg-lime-300 rounded-full animate-ping opacity-75"></div>
              <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-green-400 rounded-full animate-pulse opacity-60" style={{ animationDelay: '0.5s' }}></div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Operations;
