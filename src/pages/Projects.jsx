import React from 'react';
import { Link } from 'react-router-dom';
import { Users, TrendingUp, Globe, ArrowRight, Calendar, MapPin, Target, CheckCircle } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Neo Breed Talent Sessions & Creatives Bus Tour',
      subtitle: 'Taking talent development directly to the people — nationwide.',
      icon: Users,
      description: 'A nationwide initiative that brings talent development and creative opportunities directly to communities across South Africa. This mobile platform connects aspiring professionals with industry experts and provides hands-on training and mentorship.',
      status: 'Active',
      locations: ['Johannesburg', 'Cape Town', 'Durban', 'Polokwane'],
      impact: 'Empowering local talent and fostering creative entrepreneurship',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Cash Flow Breeds Community',
      subtitle: 'A high-performance sales and lead generation ecosystem where entrepreneurs grow daily.',
      icon: TrendingUp,
      description: 'An innovative ecosystem designed to accelerate business growth through advanced sales methodologies, lead generation strategies, and community-driven support systems. Entrepreneurs receive daily coaching, resources, and networking opportunities.',
      status: 'Active',
      locations: ['Online Platform', 'Local Meetups'],
      impact: 'Building sustainable business communities and driving revenue growth',
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Neo Trade Exchange',
      subtitle: 'An upcoming platform to trade ideas, opinions, and products in a gamified, profitable ecosystem.',
      icon: Globe,
      description: 'A revolutionary digital platform that gamifies the exchange of ideas, opinions, and products. Users can earn rewards, build reputation, and create value through meaningful interactions and contributions to the ecosystem.',
      status: 'In Development',
      locations: ['Digital Platform'],
      impact: 'Creating new economic opportunities through digital innovation',
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Digital Transformation Initiative',
      description: 'Comprehensive digital transformation program helping traditional businesses <span className="red-accent">leverage technology</span> for competitive advantage.',
      category: 'Technology',
      status: 'Active',
      impact: '50+ businesses transformed'
    },
    {
      title: 'Youth Entrepreneurship Program',
      description: 'Empowering young entrepreneurs with <span className="red-accent">mentorship, funding, and resources</span> to build sustainable businesses.',
      category: 'Education',
      status: 'Active',
      impact: '200+ entrepreneurs supported'
    },
    {
      title: 'Sustainable Energy Solutions',
      description: 'Developing renewable energy projects that <span className="red-accent">reduce carbon footprint</span> while creating economic opportunities.',
      category: 'Energy',
      status: 'Planning',
      impact: '5 communities targeted'
    },
    {
      title: 'Financial Inclusion Platform',
      description: 'Building digital financial services to <span className="red-accent">increase access</span> to banking and credit for underserved communities.',
      category: 'Fintech',
      status: 'Development',
      impact: '10,000+ users projected'
    },
    {
      title: 'Agricultural Innovation Hub',
      description: 'Modernizing agricultural practices through <span className="red-accent">technology and data-driven</span> farming solutions.',
      category: 'Agriculture',
      status: 'Active',
      impact: '100+ farmers engaged'
    },
    {
      title: 'Healthcare Access Initiative',
      description: 'Improving healthcare delivery through <span className="red-accent">telemedicine and mobile health</span> solutions.',
      category: 'Healthcare',
      status: 'Planning',
      impact: '5,000+ patients served'
    }
  ];

  const upcomingProjects = [
    {
      title: 'Digital Skills Academy',
      description: 'Comprehensive digital skills training program for underserved communities',
      timeline: 'Q3 2024',
      focus: 'Education & Skills Development'
    },
    {
      title: 'Green Tech Innovation Hub',
      description: 'Incubator for sustainable technology startups and green initiatives',
      timeline: 'Q4 2024',
      focus: 'Sustainability & Innovation'
    },
    {
      title: 'Rural Digital Transformation',
      description: 'Bringing digital services and connectivity to rural communities',
      timeline: 'Q1 2025',
      focus: 'Rural Development & Connectivity'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h1 className="heading-1 mb-6">
              Our <span className="text-gradient">Projects</span> & Initiatives
            </h1>
            <p className="body-large max-w-4xl mx-auto">
              Discover our <span className="red-accent">transformative projects</span> and initiatives that are reshaping industries and creating lasting impact across Africa. From innovative startups to established enterprises, we're building the future through strategic partnerships and bold execution.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-glass-card p-4 sm:p-6 rounded-2xl hover-lift">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mb-4">
                  <project.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-2">{project.title}</h3>
                <p className="text-accent-400 font-semibold text-sm mb-3">{project.subtitle}</p>
                <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-accent-400 flex-shrink-0" />
                    <span className="text-text-secondary text-xs sm:text-sm">{project.impact}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.locations.map((location, locIndex) => (
                    <span
                      key={locIndex}
                      className="px-2 py-1 bg-accent-500/20 text-accent-400 text-xs rounded-lg"
                    >
                      {location}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Projects */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Upcoming <span className="text-gradient">Projects</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              We're constantly developing new initiatives to expand our impact and reach more communities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {upcomingProjects.map((project, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="heading-3 mb-3">{project.title}</h3>
                <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-text-secondary text-sm">Timeline:</span>
                    <span className="text-accent-400 font-semibold text-sm">{project.timeline}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-text-secondary text-sm">Focus:</span>
                    <span className="text-white font-semibold text-sm">{project.focus}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="heading-2 mb-8 text-center">
              Our <span className="text-gradient">Impact</span> So Far
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent-400 mb-2">500+</div>
                <div className="text-text-secondary">Professionals Trained</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent-400 mb-2">15+</div>
                <div className="text-text-secondary">Communities Reached</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent-400 mb-2">R2M+</div>
                <div className="text-text-secondary">Economic Value Created</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent-400 mb-2">95%</div>
                <div className="text-text-secondary">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl text-center">
            <h2 className="heading-2 mb-6">
              Want to <span className="text-gradient">Get Involved</span>?
            </h2>
            <p className="body-large mb-8 max-w-2xl mx-auto">
              Whether you're looking to participate in our projects, support our initiatives, or partner with us, there are many ways to contribute to our mission of empowering Africa's future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/join-us" className="btn-primary group">
                Join Our Team
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/investors" className="btn-secondary group">
                Support Our Projects
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects; 