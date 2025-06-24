import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Building, Users as Handshake, Briefcase, Target, Globe, Zap, CheckCircle, TrendingUp } from 'lucide-react';

const JoinUs = () => {
  const opportunities = [
    {
      title: 'Explore Careers',
      description: 'Join our team of bold thinkers and skilled professionals',
      icon: Briefcase,
      link: '/join-us',
      color: 'from-blue-500 to-blue-600'
    },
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

  const departments = [
    {
      name: 'Client Outreach',
      roles: ['LeadMasters', 'SalesMasters', 'AccountMasters'],
      description: 'Building and maintaining client relationships',
      icon: Users
    },
    {
      name: 'Solutions Creation',
      roles: ['BusinessArchitectMasters', 'BusinessAnalystMasters'],
      description: 'Designing innovative business solutions',
      icon: Target
    },
    {
      name: 'Services',
      roles: ['MarketingMasters', 'WebMasters', 'ITMasters', 'DataAnalyticsMasters'],
      description: 'Delivering high-quality services',
      icon: Zap
    },
    {
      name: 'Finance',
      roles: ['PayrollMasters', 'AccountingMasters'],
      description: 'Managing financial operations',
      icon: Briefcase
    },
    {
      name: 'HR',
      roles: ['HRMasters'],
      description: 'Human resources and talent management',
      icon: Users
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
      title: 'Career Growth',
      description: 'Rapid advancement opportunities in a fast-growing company'
    },
    {
      icon: Zap,
      title: 'Innovation Culture',
      description: 'Work with cutting-edge technology and methodologies'
    },
    {
      icon: Users,
      title: 'Collaborative Environment',
      description: 'Join a team of passionate professionals and thought leaders'
    }
  ];

  const careers = [
    {
      title: 'Business Analyst',
      department: 'Solutions Creation',
      description: 'Analyze business processes and develop solutions',
      requirements: ['Bachelor\'s degree in Business or related field', 'Strong analytical skills'],
      skills: ['Excel', 'SQL', 'Business Intelligence'],
      icon: Target
    },
    {
      title: 'Marketing Manager',
      department: 'Services',
      description: 'Plan and execute marketing strategies',
      requirements: ['Bachelor\'s degree in Marketing', '5+ years of marketing experience'],
      skills: ['SEO', 'Content Marketing', 'Social Media'],
      icon: Globe
    },
    {
      title: 'Financial Analyst',
      department: 'Finance',
      description: 'Analyze financial data and make investment recommendations',
      requirements: ['CFA certification', 'Strong financial modeling skills'],
      skills: ['Financial Modeling', 'Risk Management'],
      icon: TrendingUp
    },
    {
      title: 'HR Specialist',
      department: 'HR',
      description: 'Manage HR functions and employee relations',
      requirements: ['SHRM certification', '5+ years of HR experience'],
      skills: ['HRIS', 'Talent Acquisition', 'Employee Relations'],
      icon: Users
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
              We're always on the lookout for bold thinkers, top talent, and ambitious builders who share our vision of empowering Africa's future through innovation, collaboration, and sustainable growth.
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
              Whether you're looking for career opportunities, business partnerships, or strategic investments, there are multiple ways to become part of the Neo Breed ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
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

      {/* Career Opportunities */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="heading-2 mb-4 sm:mb-6">Career <span className="text-gradient">Opportunities</span></h2>
            <p className="body-large max-w-3xl mx-auto px-4">
              Join our dynamic team and be part of Africa's entrepreneurial revolution. We're looking for passionate individuals who share our vision for innovation and growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {careers.map((career, index) => (
              <div key={index} className="bg-glass-card p-4 sm:p-6 rounded-2xl hover-lift">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mb-4">
                  <career.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-2">{career.title}</h3>
                <p className="text-accent-400 font-semibold text-sm mb-3">{career.department}</p>
                <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                  {career.description}
                </p>
                <div className="space-y-2 mb-4">
                  {career.requirements.map((requirement, reqIndex) => (
                    <div key={reqIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-3 h-3 text-accent-400 flex-shrink-0" />
                      <span className="text-text-secondary text-xs sm:text-sm">{requirement}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {career.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 bg-accent-500/20 text-accent-400 text-xs rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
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

      {/* Leadership Hierarchy */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="heading-2 mb-8 text-center">Career <span className="text-gradient">Progression</span></h2>
            <div className="flex flex-col items-center space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mb-2">
                  <span className="text-white font-bold">C</span>
                </div>
                <p className="text-white font-semibold">Chairman & CEO</p>
                <p className="text-text-secondary text-sm">Ofentse Manchidi</p>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-accent-400 rounded-full"></div>
                <div className="w-2 h-2 bg-accent-400 rounded-full"></div>
                <div className="w-2 h-2 bg-accent-400 rounded-full"></div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl">
                {['Executive Director', 'Head', 'Manager', 'Specialist'].map((level, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-primary-800 rounded-full flex items-center justify-center mb-2">
                      <span className="text-white font-bold text-sm">{level[0]}</span>
                    </div>
                    <p className="text-white font-semibold text-sm">{level}</p>
                  </div>
                ))}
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
              We foster a culture of innovation, collaboration, and impact that empowers every team member to contribute to our mission.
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
              <h3 className="heading-3 mb-6">Work Environment</h3>
              <div className="space-y-4">
                {[
                  'Flexible and remote-friendly work options',
                  'Continuous learning and development opportunities',
                  'Collaborative and inclusive team culture',
                  'Performance-based recognition and rewards',
                  'Opportunities for rapid career advancement'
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
              Whether you're looking for career opportunities, business partnerships, or strategic investments, we invite you to be part of something bigger than yourself.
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