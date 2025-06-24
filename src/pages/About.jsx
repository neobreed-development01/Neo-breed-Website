import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Heart, Users, TrendingUp, Shield, Globe, Zap } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Innovation with Purpose',
      description: 'We don\'t just innovate for the sake of it. Every solution we create serves a real-world purpose and addresses genuine market needs.'
    },
    {
      icon: Users,
      title: 'Radical Collaboration',
      description: 'We believe in the power of partnerships and collaborative approaches to solve complex challenges and create sustainable value.'
    },
    {
      icon: Heart,
      title: 'Ownership & Leadership',
      description: 'We take full ownership of our commitments and lead by example in everything we do, from client relationships to community impact.'
    },
    {
      icon: TrendingUp,
      title: 'Real-World Impact',
      description: 'Our success is measured not just by financial returns, but by the tangible positive impact we create in communities and economies.'
    },
    {
      icon: Shield,
      title: 'Scalable Growth',
      description: 'We focus on building sustainable, scalable solutions that can grow and adapt to changing market conditions and opportunities.'
    },
    {
      icon: Globe,
      title: 'Pan-African Vision',
      description: 'We operate with a continent-wide perspective, leveraging local expertise while building bridges across African markets.'
    }
  ];

  const stats = [
    { number: '50+', label: 'Companies Supported' },
    { number: '100+', label: 'Jobs Created' },
    { number: '5', label: 'African Countries' },
    { number: '24/7', label: 'Support Available' }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h1 className="heading-1 mb-6">
              About <span className="text-gradient">Neo Breed</span> Holdings
            </h1>
            <p className="body-large max-w-4xl mx-auto">
              We are a dynamic holdings company that invests in and scales bold entrepreneurs and enterprises across Africa. Our dual-engine business model combines business development services with strategic investments to create sustainable growth and lasting impact.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Our <span className="text-gradient">Mission</span></h2>
              <p className="body-large mb-8">
                To empower Africa's boldest entrepreneurs and enterprises by providing comprehensive business development services, strategic investments, and access to our extensive network of partners and resources. We believe in the power of <span className="red-accent">innovation</span>, collaboration, and sustainable growth to transform economies and create lasting impact.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent-400 rounded-full mt-2"></div>
                  <p className="text-text-secondary">Supporting bold entrepreneurs with comprehensive business solutions</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent-400 rounded-full mt-2"></div>
                  <p className="text-text-secondary">Building scalable enterprises across diverse sectors</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent-400 rounded-full mt-2"></div>
                  <p className="text-text-secondary">Creating lasting impact through strategic investments</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="heading-2 mb-6">Our <span className="text-gradient">Vision</span></h2>
              <p className="body-large mb-8">
                To be Africa's most trusted partner for entrepreneurs and enterprises, recognized for our innovative approach to business development, strategic investment acumen, and commitment to sustainable growth that benefits communities across the continent.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent-400 rounded-full mt-2"></div>
                  <p className="text-text-secondary">Leading the transformation of African economies</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent-400 rounded-full mt-2"></div>
                  <p className="text-text-secondary">Building the next generation of African business leaders</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent-400 rounded-full mt-2"></div>
                  <p className="text-text-secondary">Creating sustainable value for all stakeholders</p>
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
            <p className="body-large max-w-3xl mx-auto">
              These fundamental principles guide everything we do, from how we work with clients to how we make investment decisions and build partnerships.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-2xl hover-lift">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="heading-3 mb-4">{value.title}</h3>
                <p className="text-text-secondary leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-6">Our <span className="text-gradient">Impact</span></h2>
              <p className="body-large max-w-3xl mx-auto">
                Through our comprehensive approach to business development and strategic investments, we've created measurable impact across Africa.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{stat.number}</div>
                  <p className="text-text-secondary">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Business Model */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Our <span className="text-gradient">Dual-Engine</span> Model</h2>
            <p className="body-large max-w-3xl mx-auto">
              We operate through two complementary business engines that work together to create sustainable value and growth opportunities.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-glass-card p-8 rounded-2xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="heading-3 mb-4">Business Development Services</h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                We provide comprehensive business development services including marketing, web development, IT solutions, data analytics, and more. Our team of specialists helps businesses scale and optimize their operations.
              </p>
              <Link to="/services" className="btn-primary group">
                Explore Services
                <Zap className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>

            <div className="bg-glass-card p-8 rounded-2xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="heading-3 mb-4">Strategic Investments</h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                We invest in promising entrepreneurs and enterprises across various sectors, providing not just capital but also strategic guidance, operational support, and access to our extensive network.
              </p>
              <Link to="/investors" className="btn-primary group">
                Learn More
                <TrendingUp className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl text-center">
            <h2 className="heading-2 mb-6">
              Ready to <span className="text-gradient">Partner</span> With Us?
            </h2>
            <p className="body-large mb-8 max-w-2xl mx-auto">
              Whether you're an entrepreneur looking to scale your business or an investor seeking opportunities in Africa's growing markets, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary group">
                Get in Touch
                <Zap className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/companies" className="btn-secondary group">
                Explore Our Companies
                <TrendingUp className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 