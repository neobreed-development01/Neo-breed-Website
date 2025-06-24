import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, TrendingUp, DollarSign, Target, Calendar, 
  ArrowRight, CheckCircle, Building, Globe, Shield 
} from 'lucide-react';

const Investors = () => {
  const investmentHighlights = [
    {
      icon: DollarSign,
      title: 'Monthly Income Target',
      value: 'R500,000+',
      description: 'Within first 60 days of operation'
    },
    {
      icon: Users,
      title: 'Retainer Clients',
      value: '15-20',
      description: 'High-value service contracts'
    },
    {
      icon: Target,
      title: 'Asset Portfolio Value',
      value: 'R5-7M',
      description: 'By end of Year 1'
    },
    {
      icon: TrendingUp,
      title: 'ROI Goal',
      value: '2-3x',
      description: 'Return within 12-18 months'
    }
  ];

  const assetTypes = [
    {
      title: 'Real Estate',
      description: 'Rental properties, shopping centers, and commercial real estate',
      icon: Building
    },
    {
      title: 'Digital Properties',
      description: 'Platforms, SaaS businesses, and digital assets',
      icon: Globe
    },
    {
      title: 'Equity Stakes',
      description: 'Strategic investments in client ventures and startups',
      icon: TrendingUp
    },
    {
      title: 'Intellectual Property',
      description: 'Patents, trademarks, and proprietary technology portfolios',
      icon: Shield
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
      timeline: 'Year 2'
    },
    {
      title: 'Dividend Payouts',
      description: 'Starting Month 12, profits eligible for dividends to equity holders',
      timeline: 'Month 12+'
    },
    {
      title: 'Secondary Sale',
      description: 'Investor free to sell shares to new investors at appreciated valuation after lock-in period',
      timeline: 'Post lock-in'
    }
  ];

  const investmentOpportunities = [
    {
      title: 'Early-Stage Startups',
      description: 'Invest in <span className="red-accent">innovative startups</span> with high growth potential across technology, fintech, and emerging sectors.',
      investmentRange: '$50K - $500K',
      focus: 'Seed to Series A',
      benefits: ['High growth potential', 'Diversified portfolio', 'Active involvement', 'Exit opportunities']
    },
    {
      title: 'Scale-Up Enterprises',
      description: 'Support established businesses ready to <span className="red-accent">scale operations</span> and expand into new markets.',
      investmentRange: '$500K - $5M',
      focus: 'Series A to C',
      benefits: ['Proven business models', 'Market expansion', 'Operational support', 'Strategic guidance']
    },
    {
      title: 'Strategic Partnerships',
      description: 'Form strategic partnerships to <span className="red-accent">leverage synergies</span> and create mutual value.',
      investmentRange: 'Custom',
      focus: 'Joint ventures',
      benefits: ['Shared resources', 'Market access', 'Risk mitigation', 'Long-term value']
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h1 className="heading-1 mb-6">
              <span className="text-gradient">Investors</span> & Partners
            </h1>
            <p className="body-large max-w-4xl mx-auto">
              Join our network of <span className="red-accent">strategic investors and partners</span> who are building Africa's future through innovative investments and collaborative partnerships. We offer unique opportunities to participate in the continent's growth story.
            </p>
          </div>
        </div>
      </section>

      {/* Investment Highlights */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {investmentHighlights.map((highlight, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <highlight.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-2">{highlight.value}</div>
                <div className="font-semibold text-white mb-2">{highlight.title}</div>
                <div className="text-text-secondary text-sm">{highlight.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Partnership */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="heading-2 mb-8 text-center">
              The Request: <span className="text-gradient">Strategic Partnership</span>
            </h2>
            <p className="body-large text-center max-w-4xl mx-auto mb-8">
              We're not just looking for investors. We're looking for mission-aligned partners who believe in innovation-led economic development, want to build a sustainable, scalable company rooted in Africa, and bring value through experience, network, or financial acumen.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-3">Wealth Creation</h3>
                <p className="text-text-secondary">Building sustainable financial returns through strategic investments</p>
              </div>
              
              <div>
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-3">Enterprise Development</h3>
                <p className="text-text-secondary">Fostering the growth of innovative businesses across Africa</p>
              </div>
              
              <div>
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-3">Next Generation Capitalism</h3>
                <p className="text-text-secondary">Creating a new model of economic growth and development</p>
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

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {assetTypes.map((asset, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <asset.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="heading-3 mb-3">{asset.title}</h3>
                <p className="text-text-secondary text-sm">{asset.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue Model */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="heading-2 mb-8 text-center">Revenue <span className="text-gradient">Model</span></h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="heading-3 mb-4">Income Sources</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">Service contracts and consulting packages</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">Productized offerings and digital solutions</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">Business development deals and partnerships</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">Asset appreciation and passive income</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="heading-3 mb-4">Financial Flow</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">Revenues flow into Neo Breed Group to purchase assets</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">Staff salaries covered through direct project income</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">Profit reinvested to scale internal capacity</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">Portfolio size grows through strategic acquisitions</span>
                  </li>
                </ul>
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
              { month: 'Month 1', milestone: 'Income positive, revenue from service contracts begins' },
              { month: 'Month 2', milestone: 'Projected income exceeds R500,000' },
              { month: 'Month 6', milestone: 'Monthly income potential over R1.2 million, with 15–20 retainer clients' },
              { month: 'Year 1', milestone: 'Asset portfolio valued at R5–7 million' }
            ].map((forecast, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
                <div className="text-2xl font-bold text-accent-400 mb-2">{forecast.month}</div>
                <p className="text-text-secondary text-sm">{forecast.milestone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investor Offer */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="heading-2 mb-8 text-center">Investor <span className="text-gradient">Offer</span></h2>
            <p className="body-large text-center max-w-3xl mx-auto mb-8">
              We are inviting a strategic investor to join us as an equity partner in Neo Breed Holdings with comprehensive benefits and decision-making rights.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-3">Equity Partner</h3>
                <p className="text-text-secondary">10–20% available for negotiation in Neo Breed Holdings</p>
              </div>
              
              <div>
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-3">Board Member</h3>
                <p className="text-text-secondary">Advisory rights and strategic decision-making involvement</p>
              </div>
              
              <div>
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="heading-3 mb-3">First-Look Investor</h3>
                <p className="text-text-secondary">Early access to future Neo Breed ventures and acquisitions</p>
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
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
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
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="heading-3 mb-3">{option.title}</h3>
                <p className="text-text-secondary text-sm mb-4">{option.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary text-sm">Timeline:</span>
                  <span className="text-accent-400 font-semibold">{option.timeline}</span>
                </div>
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
      </section>
    </div>
  );
};

export default Investors; 