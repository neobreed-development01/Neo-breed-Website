import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, Target, Zap, Globe, Shield, Rocket } from 'lucide-react';

const Home = () => {
  const stats = [
    { number: '500K+', label: 'Monthly Income Target', icon: TrendingUp },
    { number: '15-20', label: 'Retainer Clients', icon: Users },
    { number: 'R5-7M', label: 'Asset Portfolio Value', icon: Target },
    { number: '60', label: 'Days to Profitability', icon: Zap },
  ];

  const features = [
    {
      icon: Rocket,
      title: 'Dual-Engine Model',
      description: 'Services fund assets, creating a sustainable, self-generating ecosystem.',
    },
    {
      icon: Globe,
      title: 'Pan-African Vision',
      description: 'Designed to operate in any economy by managing both cash flow and assets.',
    },
    {
      icon: Shield,
      title: 'Revenue-First Design',
      description: 'No reliance on debt or grant funding - built for sustainable growth.',
    },
    {
      icon: Users,
      title: 'Talent-Based Economy',
      description: 'Automated internal systems with departmental service structure.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Red accent elements */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-red-400 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-red-400 rounded-full opacity-40"></div>
        <div className="absolute bottom-40 left-1/4 w-1 h-1 bg-red-400 rounded-full opacity-50"></div>
        
        <div className="container-modern">
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="heading-1 mb-4 sm:mb-6">
              Empowering Africa's <span className="text-gradient">Boldest</span> <span className="red-accent">Entrepreneurs</span>
            </h1>
            <p className="body-large max-w-4xl mx-auto mb-6 sm:mb-8 px-4">
              Neo Breed Holdings is a dynamic holdings company that invests in and scales bold entrepreneurs and enterprises across Africa. We're building the future through innovation, collaboration, and sustainable growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
              <Link to="/companies" className="btn-primary group">
                Explore Our Companies
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/investors" className="btn-secondary group">
                Partner With Us
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="bg-glass-card p-6 rounded-2xl mb-4 hover-lift">
                  <stat.icon className="w-8 h-8 text-accent-400 mx-auto mb-3" />
                  <div className="text-2xl md:text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-text-secondary text-sm">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Engine Model Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">
              The <span className="text-gradient">Dual-Engine</span> Model
            </h2>
            <p className="body-large max-w-3xl mx-auto">
              Our innovative business model combines high-performance service delivery with strategic asset acquisition, creating a sustainable ecosystem that self-generates revenue and reinvests strategically.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Neo Breed Masters */}
            <div className="bg-glass-card p-8 rounded-2xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="heading-3 mb-4">Neo Breed Masters</h3>
              <p className="text-text-secondary mb-6">
                A high-performance services company offering comprehensive business growth solutions across marketing, technology, finance, and strategy.
              </p>
              <ul className="space-y-2 text-text-secondary">
                <li>• Web & Mobile Development</li>
                <li>• Digital Marketing & Branding</li>
                <li>• Data Science & Analytics</li>
                <li>• IT Consulting & Strategy</li>
              </ul>
            </div>

            {/* Neo Breed Group */}
            <div className="bg-glass-card p-8 rounded-2xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="heading-3 mb-4">Neo Breed Group</h3>
              <p className="text-text-secondary mb-6">
                An asset management and holding company that invests in and manages high-value assets such as real estate, intellectual property, and digital platforms.
              </p>
              <ul className="space-y-2 text-text-secondary">
                <li>• Real Estate Investments</li>
                <li>• Digital Platform Acquisitions</li>
                <li>• Intellectual Property Portfolios</li>
                <li>• Strategic Equity Stakes</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Why Choose <span className="text-gradient">Neo Breed</span>?</h2>
            <p className="body-large max-w-3xl mx-auto">
              Our unique approach combines innovation, scalability, and impact to create lasting value for all stakeholders.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="heading-3 mb-3">{feature.title}</h3>
                <p className="text-text-secondary text-sm">{feature.description}</p>
              </div>
            ))}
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
              Whether you're looking to partner with us, invest in our vision, or join our team, we're ready to build the future together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/investors" className="btn-primary group">
                Partner With Us
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/join-us" className="btn-secondary group">
                Join Our Team
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 