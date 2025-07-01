import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Building, Users as Handshake, Briefcase, Target, Globe, Zap, CheckCircle, TrendingUp } from 'lucide-react';

const JoinUs = () => {
  const opportunities = [
    {
      title: 'Submit Your Business',
      description: 'Partner with us to scale your business and access our ecosystem',
      icon: Building,
      link: '/contact',
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Partner With Us',
      description: 'Strategic partnerships for investors and organizations',
      icon: Handshake,
      link: '/investors',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const benefits = [
    {
      icon: Globe,
      title: 'Pan-African Impact',
      description: 'Be part of transforming economies across Africa'
    },
    {
      icon: Target,
      title: 'Strategic Growth',
      description: 'Access to our network and resources for business expansion'
    },
    {
      icon: Zap,
      title: 'Innovation Culture',
      description: 'Work with cutting-edge technology and methodologies'
    },
    {
      icon: Users,
      title: 'Collaborative Environment',
      description: 'Join a network of passionate professionals and thought leaders'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h1 className="heading-1 mb-6">
              Want to be Part of Something <span className="text-gradient">Bigger</span>?
            </h1>
            <p className="body-large max-w-4xl mx-auto">
              We're always on the lookout for bold thinkers, ambitious builders, and strategic partners who share our vision of empowering Africa's future through innovation, collaboration, and sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Join Options */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">How to <span className="text-gradient">Join Us</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Whether you're looking for business partnerships or strategic investments, there are multiple ways to become part of the Neo Breed ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {opportunities.map((opportunity, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-2xl hover-lift text-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${opportunity.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <opportunity.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-4">{opportunity.title}</h3>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  {opportunity.description}
                </p>
                <Link to={opportunity.link} className="btn-primary group w-full">
                  Get Started
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join Neo Breed */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Why Join <span className="text-gradient">Neo Breed</span>?</h2>
            <p className="body-large max-w-3xl mx-auto">
              Be part of a company that's not just building a business, but creating a movement that transforms economies and empowers communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="heading-3 mb-3">{benefit.title}</h3>
                <p className="text-text-secondary text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="heading-2 mb-8 text-center">Our <span className="text-gradient">Leadership</span></h2>
            <div className="flex flex-col items-center">
              <div className="bg-glass-card p-8 rounded-2xl hover-lift">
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
                <h3 className="text-white font-semibold text-xl mb-2">Ofentse Manchidi</h3>
                <p className="text-accent-400 font-semibold mb-2">Chairman & CEO</p>
                <p className="text-text-secondary text-sm max-w-md">
                  Visionary leader driving Neo Breed Holdings' mission to empower Africa's boldest entrepreneurs through strategic investments and innovative partnerships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Culture */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Our <span className="text-gradient">Values</span> & Culture</h2>
            <p className="body-large max-w-3xl mx-auto">
              We foster a culture of innovation, collaboration, and impact that empowers every partner to contribute to our mission.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-glass-card p-8 rounded-2xl hover-lift">
              <h3 className="heading-3 mb-6">Core Values</h3>
              <div className="space-y-4">
                {[
                  'Innovation with Purpose',
                  'Radical Collaboration',
                  'Ownership & Leadership',
                  'Real-World Impact',
                  'Scalable Growth'
                ].map((value, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-accent-400 rounded-full"></div>
                    <span className="text-text-secondary">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-glass-card p-8 rounded-2xl hover-lift">
              <h3 className="heading-3 mb-6">Partnership Benefits</h3>
              <div className="space-y-4">
                {[
                  'Access to our extensive network and resources',
                  'Strategic guidance and business development support',
                  'Collaborative opportunities with other portfolio companies',
                  'Innovation-driven approach to problem solving',
                  'Long-term partnership focused on mutual growth'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-accent-400 rounded-full mt-2"></div>
                    <span className="text-text-secondary text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl text-center">
            <h2 className="heading-2 mb-6">
              Ready to <span className="text-gradient">Join the Movement</span>?
            </h2>
            <p className="body-large mb-8 max-w-2xl mx-auto">
              Whether you're looking for business partnerships or strategic investments, we invite you to be part of something bigger than yourself.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary group">
                Get in Touch
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/investors" className="btn-secondary group">
                Learn About Investment
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JoinUs; 