import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Target, 
  TrendingUp, 
  Users, 
  Building, 
  BarChart, 
  Megaphone, 
  Globe, 
  Cpu, 
  BarChart3, 
  Calculator, 
  FileText,
  CheckCircle,
  Shield,
  Settings
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Target,
      title: 'Lead Generation',
      description: 'Strategic lead generation campaigns that deliver <span className="red-accent">qualified prospects</span> and drive sustainable business growth.',
      features: ['Targeted audience research', 'Multi-channel campaigns', 'Lead nurturing systems', 'Performance tracking']
    },
    {
      icon: TrendingUp,
      title: 'Sales Optimization',
      description: 'Optimize your sales processes and <span className="red-accent">maximize conversion rates</span> with data-driven strategies and proven methodologies.',
      features: ['Sales process analysis', 'CRM optimization', 'Team training', 'Performance metrics']
    },
    {
      icon: Users,
      title: 'Account Management',
      description: 'Comprehensive account management services to <span className="red-accent">retain and grow</span> your most valuable customer relationships.',
      features: ['Customer success strategies', 'Relationship building', 'Upselling opportunities', 'Retention programs']
    },
    {
      icon: Building,
      title: 'Business Architecture',
      description: 'Strategic business architecture design to <span className="red-accent">optimize operations</span> and create scalable growth frameworks.',
      features: ['Process optimization', 'Organizational design', 'Technology integration', 'Scalability planning']
    },
    {
      icon: BarChart,
      title: 'Business Analysis',
      description: 'In-depth business analysis to <span className="red-accent">identify opportunities</span> and drive data-informed decision making.',
      features: ['Market research', 'Competitive analysis', 'Performance evaluation', 'Strategic recommendations']
    },
    {
      icon: Megaphone,
      title: 'Marketing Strategy',
      description: 'Comprehensive marketing strategies that <span className="red-accent">build brand awareness</span> and drive measurable results.',
      features: ['Brand development', 'Digital marketing', 'Content strategy', 'Campaign management']
    },
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Modern web development solutions that <span className="red-accent">create engaging experiences</span> and drive business growth.',
      features: ['Custom websites', 'E-commerce platforms', 'Web applications', 'Mobile optimization']
    },
    {
      icon: Cpu,
      title: 'IT Solutions',
      description: 'Comprehensive IT solutions to <span className="red-accent">streamline operations</span> and enhance business efficiency.',
      features: ['System integration', 'Cloud solutions', 'Security implementation', 'Technical support']
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      description: 'Advanced data analytics to <span className="red-accent">unlock insights</span> and drive strategic decision making.',
      features: ['Data collection', 'Analysis & reporting', 'Predictive modeling', 'Performance tracking']
    },
    {
      icon: Calculator,
      title: 'Payroll Management',
      description: 'Efficient payroll management systems that <span className="red-accent">ensure accuracy</span> and compliance.',
      features: ['Payroll processing', 'Tax compliance', 'Benefits administration', 'Reporting systems']
    },
    {
      icon: FileText,
      title: 'Accounting Services',
      description: 'Professional accounting services to <span className="red-accent">maintain financial health</span> and support business growth.',
      features: ['Financial reporting', 'Tax preparation', 'Audit support', 'Financial planning']
    },
    {
      icon: Users,
      title: 'HR Management',
      description: 'Comprehensive HR management to <span className="red-accent">attract and retain</span> top talent.',
      features: ['Recruitment', 'Employee relations', 'Performance management', 'Compliance']
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Strategic risk management solutions to <span className="red-accent">protect your business</span> and ensure sustainable growth.',
      features: ['Risk assessment', 'Compliance monitoring', 'Insurance optimization', 'Crisis management']
    },
    {
      icon: Settings,
      title: 'Process Automation',
      description: 'Intelligent process automation to <span className="red-accent">increase efficiency</span> and reduce operational costs.',
      features: ['Workflow automation', 'RPA implementation', 'System integration', 'Performance monitoring']
    },
    {
      icon: Target,
      title: 'Strategic Planning',
      description: 'Comprehensive strategic planning to <span className="red-accent">align business objectives</span> and drive long-term success.',
      features: ['Goal setting', 'Market analysis', 'Resource planning', 'Implementation roadmap']
    },
    {
      icon: TrendingUp,
      title: 'Performance Management',
      description: 'Advanced performance management systems to <span className="red-accent">optimize productivity</span> and drive results.',
      features: ['KPI development', 'Performance tracking', 'Feedback systems', 'Improvement strategies']
    },
    {
      icon: Users,
      title: 'Change Management',
      description: 'Expert change management to <span className="red-accent">facilitate smooth transitions</span> and ensure successful implementations.',
      features: ['Stakeholder engagement', 'Communication planning', 'Training programs', 'Resistance management']
    },
    {
      icon: Building,
      title: 'Corporate Governance',
      description: 'Robust corporate governance frameworks to <span className="red-accent">ensure compliance</span> and build stakeholder trust.',
      features: ['Policy development', 'Board advisory', 'Compliance monitoring', 'Ethics programs']
    },
    {
      icon: BarChart,
      title: 'Financial Advisory',
      description: 'Expert financial advisory services to <span className="red-accent">optimize financial performance</span> and support growth objectives.',
      features: ['Financial modeling', 'Investment analysis', 'Capital structure', 'Mergers & acquisitions']
    },
    {
      icon: Globe,
      title: 'International Expansion',
      description: 'Strategic international expansion support to <span className="red-accent">enter new markets</span> and scale globally.',
      features: ['Market entry strategy', 'Regulatory compliance', 'Local partnerships', 'Cultural adaptation']
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h1 className="heading-1 mb-6">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p 
              className="body-large max-w-4xl mx-auto"
              dangerouslySetInnerHTML={{ __html: "We provide comprehensive business development services designed to help entrepreneurs and enterprises <span className=\"red-accent\">scale efficiently</span> and achieve sustainable growth. Our team of specialists delivers results-driven solutions across multiple disciplines." }}
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-glass-card p-4 sm:p-6 rounded-2xl hover-lift">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h3 className="heading-3 mb-3">{service.title}</h3>
                <p 
                  className="text-text-secondary text-sm mb-4 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: service.description }}
                />
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-accent-400 mt-0.5 flex-shrink-0" />
                      <span className="text-text-secondary text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="heading-2 mb-8 text-center">
              Why Choose <span className="text-gradient">Neo Breed Masters</span>?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">Expert Team</h3>
                <p className="text-text-secondary text-sm">
                  Specialized professionals with deep industry expertise
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">Proven Results</h3>
                <p className="text-text-secondary text-sm">
                  Track record of delivering measurable business outcomes
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">Quality Assurance</h3>
                <p className="text-text-secondary text-sm">
                  Rigorous quality standards and continuous improvement
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">Scalable Solutions</h3>
                <p className="text-text-secondary text-sm">
                  Solutions that grow with your business needs
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Our <span className="text-gradient">Process</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              We follow a systematic approach to ensure successful project delivery and client satisfaction.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding your business needs and objectives' },
              { step: '02', title: 'Strategy', description: 'Developing a comprehensive solution strategy' },
              { step: '03', title: 'Execution', description: 'Implementing solutions with precision and care' },
              { step: '04', title: 'Optimization', description: 'Continuous improvement and performance monitoring' }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{phase.step}</span>
                </div>
                <h3 className="font-semibold text-white mb-2">{phase.title}</h3>
                <p className="text-text-secondary text-sm">{phase.description}</p>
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
              Ready to <span className="text-gradient">Transform</span> Your Business?
            </h2>
            <p className="body-large mb-8 max-w-2xl mx-auto">
              Let's discuss how our comprehensive service offerings can help you achieve your business goals and drive sustainable growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary group">
                Get Started Today
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/companies" className="btn-secondary group">
                Learn About Our Companies
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services; 