import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, TrendingUp, DollarSign, Target, Calendar, 
  ArrowRight, CheckCircle, Building, Globe, Shield,
  Star,
  Award,
  Zap,
  Rocket,
  Lightbulb,
  BarChart3,
  Cpu,
  Network,
  Database,
  Smartphone,
  Monitor,
  Globe2
} from 'lucide-react';

const Investors = () => {
  const investmentHighlights = [
    {
      icon: DollarSign,
      title: 'Monthly Income Target',
      value: 'R500,000+',
      description: 'Within first 60 days of operation',
      gradient: 'from-green-500 to-green-600'
    },
    {
      icon: Users,
      title: 'Retainer Clients',
      value: '15-20',
      description: 'High-value service contracts',
      gradient: 'from-green-500 to-green-600'
    },
    {
      icon: Target,
      title: 'Asset Portfolio Value',
      value: 'R5-7M',
      description: 'By end of Year 1',
      gradient: 'from-green-500 to-green-600'
    },
    {
      icon: TrendingUp,
      title: 'ROI Goal',
      value: '2-3x',
      description: 'Return within 12-18 months',
      gradient: 'from-green-500 to-green-600'
    }
  ];

  const assetTypes = [
    {
      title: 'Real Estate',
      description: 'Rental properties, shopping centers, and commercial real estate',
      icon: Building,
      features: ['High rental yields', 'Capital appreciation', 'Stable cash flow']
    },
    {
      title: 'Digital Properties',
      description: 'Platforms, SaaS businesses, and digital assets',
      icon: Globe,
      features: ['High growth potential', 'Digital asset appreciation', 'Passive income']
    },
    {
      title: 'Equity Stakes',
      description: 'Strategic investments in client ventures and startups',
      icon: TrendingUp,
      features: ['Potential for high returns', 'Early access to growth', 'Board seat']
    },
    {
      title: 'Intellectual Property',
      description: 'Patents, trademarks, and proprietary technology portfolios',
      icon: Shield,
      features: ['Protective assets', 'Passive income', 'High value potential']
    }
  ];

  const investorBenefits = [
    'Equity in a multi-division, fast-growing business',
    'Participation in monthly income and asset appreciation',
    'Early access to investment opportunities in Neo Breed ecosystem',
    'Board seat with advisory rights',
    'First-look investor on future ventures and acquisitions',
    'Preferred equity with dividend rights'
  ];

  const exitOptions = [
    {
      title: 'Buyback Option',
      description: 'Neo Breed may offer a buyback at 2-3x return by the end of Year 2',
      timeline: 'Year 2',
      icon: DollarSign
    },
    {
      title: 'Dividend Payouts',
      description: 'Starting Month 12, profits eligible for dividends to equity holders',
      timeline: 'Month 12+',
      icon: TrendingUp
    },
    {
      title: 'Secondary Sale',
      description: 'Investor free to sell shares to new investors at appreciated valuation after lock-in period',
      timeline: 'Post lock-in',
      icon: Users
    }
  ];

  const opportunities = [
    {
      title: 'Real Estate Investment',
      description: 'Invest in rental properties, shopping centers, and commercial real estate',
      benefits: ['High rental yields', 'Capital appreciation', 'Stable cash flow'],
      tags: ['Real Estate', 'Rental Income', 'Capital Growth'],
      icon: Building
    },
    {
      title: 'Digital Property Investment',
      description: 'Invest in platforms, SaaS businesses, and digital assets',
      benefits: ['High growth potential', 'Digital asset appreciation', 'Passive income'],
      tags: ['Digital Assets', 'SaaS', 'Growth'],
      icon: Globe
    },
    {
      title: 'Equity Stake Investment',
      description: 'Invest in strategic equity stakes in client ventures and startups',
      benefits: ['Potential for high returns', 'Early access to growth', 'Board seat'],
      tags: ['Equity', 'Startup', 'Growth'],
      icon: TrendingUp
    },
    {
      title: 'Intellectual Property Investment',
      description: 'Invest in patents, trademarks, and proprietary technology portfolios',
      benefits: ['Potential for high returns', 'Protective assets', 'Passive income'],
      tags: ['Intellectual Property', 'Patents', 'Trademarks'],
      icon: Shield
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-green-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-green-400/8 rounded-full blur-2xl animate-pulse" style={{animationDelay: '3s'}}></div>
        
        <div className="container-modern relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-glass-card px-6 py-3 rounded-full mb-8 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:scale-105">
              <img src="/logo.jpg" alt="Neo Breed Logo" className="w-6 h-6 object-cover rounded" />
              <span className="text-green-400 text-sm font-medium">Investment Opportunities</span>
            </div>
            <h1 
              className="heading-1 mb-6"
              dangerouslySetInnerHTML={{ __html: "<span className=\"text-gradient\">Investors</span> & Partners" }}
            />
            <p 
              className="body-large max-w-4xl mx-auto mb-8"
              dangerouslySetInnerHTML={{ __html: "Join our network of <span className=\"text-green-400\">strategic investors and partners</span> who are building Africa's future through innovative investments and collaborative partnerships. We offer unique opportunities to participate in the continent's growth story." }}
            />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary group">
                Start Investing
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/founder" className="btn-secondary group">
                Meet the Founder
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Highlights */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Investment <span className="text-gradient">Highlights</span></h2>
            <p className="body-large max-w-2xl mx-auto text-text-secondary">
              Key metrics and targets that demonstrate our growth potential and investment value
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {investmentHighlights.map((highlight, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl hover-lift text-center group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className={`w-16 h-16 bg-gradient-to-r ${highlight.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <highlight.icon className="w-8 h-8 text-white relative z-10" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors duration-300">{highlight.value}</div>
                <div className="font-semibold text-white mb-3">{highlight.title}</div>
                <div className="text-text-secondary text-sm">{highlight.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Partnership */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute top-6 right-6 w-20 h-20 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-6 left-6 w-16 h-16 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="relative z-10">
              <h2 className="heading-2 mb-8 text-center">
                The Request: <span className="text-gradient">Strategic Partnership</span>
              </h2>
              <p className="body-large text-center max-w-4xl mx-auto mb-12">
                We're not just looking for investors. We're looking for mission-aligned partners who believe in innovation-led economic development, want to build a sustainable, scalable company rooted in Africa, and bring value through experience, network, or financial acumen.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="group">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 bg-green-500/10"></div>
                    <TrendingUp className="w-10 h-10 text-white relative z-10" />
                  </div>
                  <h3 className="heading-3 mb-3">Wealth Creation</h3>
                  <p className="text-text-secondary">Building sustainable financial returns through strategic investments</p>
                </div>
                
                <div className="group">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 bg-green-500/10"></div>
                    <Building className="w-10 h-10 text-white relative z-10" />
                  </div>
                  <h3 className="heading-3 mb-3">Enterprise Development</h3>
                  <p className="text-text-secondary">Fostering the growth of innovative businesses across Africa</p>
                </div>
                
                <div className="group">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 bg-green-500/10"></div>
                    <Globe className="w-10 h-10 text-white relative z-10" />
                  </div>
                  <h3 className="heading-3 mb-3">Next Generation Capitalism</h3>
                  <p className="text-text-secondary">Creating a new model of economic growth and development</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Asset Growth */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Strategic <span className="text-gradient">Asset Growth</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Profits generated from Neo Breed Masters will fund the acquisition of tangible and digital assets under Neo Breed Group, providing both capital protection and passive income streams.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {assetTypes.map((asset, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl hover-lift group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <asset.icon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-4">{asset.title}</h3>
                <p className="text-text-secondary text-sm mb-4">{asset.description}</p>
                <div className="space-y-2">
                  {asset.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                      <span className="text-text-secondary text-xs">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue Model */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute top-6 right-6 w-16 h-16 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-6 left-6 w-12 h-12 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="relative z-10">
              <h2 className="heading-2 mb-8 text-center">Revenue <span className="text-gradient">Model</span></h2>
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="heading-3 mb-6">Income Sources</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-4">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-text-secondary">Service contracts and consulting packages</span>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-text-secondary">Productized offerings and digital solutions</span>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-text-secondary">Business development deals and partnerships</span>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-text-secondary">Asset appreciation and passive income</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="heading-3 mb-6">Financial Flow</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-4">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-text-secondary">Revenues flow into Neo Breed Group to purchase assets</span>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-text-secondary">Staff salaries covered through direct project income</span>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-text-secondary">Profit reinvested to scale internal capacity</span>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-text-secondary">Portfolio size grows through strategic acquisitions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Forecast */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Return on Investment <span className="text-gradient">Forecast</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Our performance-driven structure and scalable demand for business services position Neo Breed Holdings for substantial returns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { month: 'Month 1', milestone: 'Income positive, revenue from service contracts begins', icon: Rocket },
              { month: 'Month 2', milestone: 'Projected income exceeds R500,000', icon: TrendingUp },
              { month: 'Month 6', milestone: 'Monthly income potential over R1.2 million, with 15–20 retainer clients', icon: BarChart3 },
              { month: 'Year 1', milestone: 'Asset portfolio valued at R5–7 million', icon: Award }
            ].map((forecast, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl hover-lift text-center group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <forecast.icon className="w-6 h-6 text-white relative z-10" />
                </div>
                <div className="text-2xl font-bold text-green-400 mb-3 group-hover:text-white transition-colors duration-300">{forecast.month}</div>
                <p className="text-text-secondary text-sm">{forecast.milestone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investor Offer */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute top-6 right-6 w-20 h-20 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-6 left-6 w-16 h-16 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="relative z-10">
              <h2 className="heading-2 mb-8 text-center">Investor <span className="text-gradient">Offer</span></h2>
              <p className="body-large text-center max-w-3xl mx-auto mb-12">
                We are inviting a strategic investor to join us as an equity partner in Neo Breed Holdings with comprehensive benefits and decision-making rights.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="group">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 bg-green-500/10"></div>
                    <DollarSign className="w-10 h-10 text-white relative z-10" />
                  </div>
                  <h3 className="heading-3 mb-3">Equity Partner</h3>
                  <p className="text-text-secondary">10–20% available for negotiation in Neo Breed Holdings</p>
                </div>
                
                <div className="group">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 bg-green-500/10"></div>
                    <Users className="w-10 h-10 text-white relative z-10" />
                  </div>
                  <h3 className="heading-3 mb-3">Board Member</h3>
                  <p className="text-text-secondary">Advisory rights and strategic decision-making involvement</p>
                </div>
                
                <div className="group">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 bg-green-500/10"></div>
                    <Target className="w-10 h-10 text-white relative z-10" />
                  </div>
                  <h3 className="heading-3 mb-3">First-Look Investor</h3>
                  <p className="text-text-secondary">Early access to future Neo Breed ventures and acquisitions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investor Benefits */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Investor <span className="text-gradient">Benefits</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Your investment enables us to ignite a scalable ecosystem designed to generate immediate income and build long-term wealth through assets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {investorBenefits.map((benefit, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="flex items-start space-x-4 relative z-10">
                  <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-text-secondary">{benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exit Options */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Exit <span className="text-gradient">Options</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Multiple pathways for investors to realize returns on their investment in Neo Breed Holdings.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {exitOptions.map((option, index) => (
              <div key={index} className="bg-glass-card p-8 rounded-3xl hover-lift group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <option.icon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-3">{option.title}</h3>
                <p className="text-text-secondary text-sm mb-4">{option.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary text-sm">Timeline:</span>
                  <span className="text-green-400 font-semibold">{option.timeline}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Opportunities */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Investment <span className="text-gradient">Opportunities</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Discover how you can partner with us to drive innovation and growth across Africa's most promising sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {opportunities.map((opportunity, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-3xl hover-lift group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-4 relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 bg-green-500/10"></div>
                  <opportunity.icon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h3 className="heading-3 mb-3">{opportunity.title}</h3>
                <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                  {opportunity.description}
                </p>
                <div className="space-y-2 mb-4">
                  {opportunity.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                      <span className="text-text-secondary text-xs">{benefit}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {opportunity.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-lg"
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

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl text-center relative overflow-hidden">
            <div className="absolute top-6 right-6 w-16 h-16 bg-green-500/8 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-6 left-6 w-12 h-12 bg-green-400/6 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="relative z-10">
              <h2 className="heading-2 mb-6">
                Ready to <span className="text-gradient">Partner</span> With Us?
              </h2>
              <p className="body-large mb-8 max-w-2xl mx-auto">
                Join us in building Africa's most dynamic holdings company and be part of a legacy movement that fuses wealth creation, enterprise development, and the next generation of African capitalism.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-primary group">
                  Let's Talk Partnership
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                <Link to="/founder" className="btn-secondary group">
                  Meet the Founder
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

export default Investors; 