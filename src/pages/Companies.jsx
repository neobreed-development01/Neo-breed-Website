import React from 'react';
import { Link } from 'react-router-dom';
import { Users, TrendingUp, ArrowRight, Building, Code, BarChart3, Shield } from 'lucide-react';

const Companies = () => {
  const companies = [
    {
      name: 'Neo Breed Group',
      subtitle: 'Assets Division',
      icon: TrendingUp,
      description: 'An asset management and holding company that invests in and manages high-value assets such as real estate, intellectual property, digital platforms, and other income-generating vehicles. Focused on long-term asset acquisition and management.',
      features: [
        'Real Estate Investments',
        'Digital Platform Acquisitions',
        'Intellectual Property Portfolios',
        'Strategic Equity Stakes',
        'Long-term Asset Management',
        'Portfolio Diversification'
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Neo Breed Masters',
      subtitle: 'Services Division',
      icon: Users,
      description: 'A high-performance services company offering comprehensive business growth solutions across marketing, technology, finance, and strategy. Its revenues are transferred to Neo Breed Group to accelerate asset acquisition.',
      features: [
        'Web & Mobile Development',
        'Digital Marketing & Branding',
        'Data Science & Analytics',
        'IT Consulting & Strategy',
        'Business Process Optimization',
        'Technology Implementation'
      ],
      color: 'from-green-500 to-green-600'
    }
  ];

  const departments = [
    {
      name: 'Client Outreach',
      icon: Users,
      roles: ['LeadMasters', 'SalesMasters', 'AccountMasters'],
      description: 'Building and maintaining client relationships'
    },
    {
      name: 'Solutions Creation',
      icon: Code,
      roles: ['BusinessArchitectMasters', 'BusinessAnalystMasters'],
      description: 'Designing innovative business solutions'
    },
    {
      name: 'Services',
      icon: Building,
      roles: ['MarketingMasters', 'WebMasters', 'ITMasters', 'DataAnalyticsMasters'],
      description: 'Delivering high-quality services'
    },
    {
      name: 'Finance',
      icon: BarChart3,
      roles: ['PayrollMasters', 'AccountingMasters'],
      description: 'Managing financial operations'
    },
    {
      name: 'HR',
      icon: Shield,
      roles: ['HRMasters'],
      description: 'Human resources and talent management'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h1 className="heading-1 mb-6">
              Our <span className="text-gradient">Companies</span>
            </h1>
            <p className="body-large max-w-4xl mx-auto">
              Discover our portfolio of <span className="red-accent">innovative companies</span> that are transforming industries and creating value across Africa. From technology startups to established enterprises, each company represents our commitment to building sustainable, scalable businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Companies Grid */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {companies.map((company, index) => (
              <div key={index} className="bg-glass-card p-4 sm:p-6 rounded-2xl hover-lift">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mb-4">
                  <company.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-2">{company.name}</h3>
                <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                  {company.description}
                </p>
                <div className="space-y-2 mb-4">
                  {company.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-accent-400 rounded-full"></div>
                      <span className="text-text-secondary text-xs sm:text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {company.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-accent-500/20 text-accent-400 text-xs rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How They Work Together */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="heading-2 mb-8 text-center">
              How Our <span className="text-gradient">Dual-Engine</span> Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="heading-3 mb-3">Neo Breed Masters</h3>
                <p className="text-text-secondary">
                  Generates revenue through high-performance business services
                </p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mb-4">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <p className="text-text-secondary text-center">
                  Revenue transfer to accelerate asset acquisition
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-10 h-10 text-white" />
                </div>
                <h3 className="heading-3 mb-3">Neo Breed Group</h3>
                <p className="text-text-secondary">
                  Invests in and manages high-value assets for long-term growth
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Structure */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Organizational <span className="text-gradient">Structure</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Our specialized departments ensure speed, agility, and scalability across all operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mb-4">
                  <dept.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-white mb-2">{dept.name}</h4>
                <p className="text-text-secondary text-sm mb-4">{dept.description}</p>
                <div className="space-y-1">
                  {dept.roles.map((role, roleIndex) => (
                    <p key={roleIndex} className="text-text-secondary text-sm">• {role}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Hierarchy */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="heading-2 mb-8 text-center">Leadership <span className="text-gradient">Hierarchy</span></h2>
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

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl text-center">
            <h2 className="heading-2 mb-6">
              Ready to <span className="text-gradient">Partner</span> With Us?
            </h2>
            <p className="body-large mb-8 max-w-2xl mx-auto">
              Whether you're looking for business services or investment opportunities, our dual-engine model creates value for all stakeholders.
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
      </section>
    </div>
  );
};

export default Companies; 