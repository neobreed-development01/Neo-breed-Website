import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Target, Users, TrendingUp, Award, Calendar, MapPin } from 'lucide-react';

const Founder = () => {
  const achievements = [
    {
      icon: Target,
      title: 'Visionary Leadership',
      description: 'Pioneering Africa\'s first powerful multi-industry conglomerate driven by talent, systems, and scalable assets.'
    },
    {
      icon: Users,
      title: 'Ecosystem Builder',
      description: 'Creating sustainable business ecosystems that empower entrepreneurs and transform communities.'
    },
    {
      icon: TrendingUp,
      title: 'Serial Entrepreneur',
      description: 'Building and scaling multiple successful ventures across diverse industries and markets.'
    },
    {
      icon: Globe,
      title: 'Pan-African Vision',
      description: 'Committed to driving economic development and innovation across the African continent.'
    }
  ];

  const visionPillars = [
    {
      title: 'Talent',
      description: 'Harnessing the power of human potential and expertise',
      icon: Users
    },
    {
      title: 'Systems',
      description: 'Building scalable, automated processes and infrastructure',
      icon: TrendingUp
    },
    {
      title: 'Assets',
      description: 'Acquiring and managing high-value, income-generating properties',
      icon: Target
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h1 className="heading-1 mb-6">
              Meet <span className="text-gradient">Ofentse Manchidi</span>
            </h1>
            <p className="body-large max-w-4xl mx-auto mb-8">
              Founder, Chairman & CEO of Neo Breed Holdings. A visionary entrepreneur and <span className="red-accent">strategic leader</span> who has dedicated his career to empowering Africa's boldest entrepreneurs and building sustainable enterprises that create lasting impact.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Founder Image Placeholder */}
              <div className="lg:col-span-1">
                <div className="w-64 h-64 bg-gradient-to-r from-accent-500 to-accent-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <div className="text-center text-white">
                    <div className="text-6xl font-bold mb-2">OM</div>
                    <div className="text-lg">Founder & CEO</div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="heading-2 mb-2">Ofentse Manchidi</h2>
                  <p className="text-accent-400 font-semibold mb-4">Founder & CEO</p>
                  <p className="text-text-secondary text-sm mb-4">
                    Serial entrepreneur, ecosystem builder, and visionary leader
                  </p>
                  <div className="flex items-center justify-center space-x-4 text-sm text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>South Africa</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>2024</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Founder Bio */}
              <div className="lg:col-span-2">
                <h3 className="heading-3 mb-6">Biography</h3>
                <div className="space-y-4 text-text-secondary leading-relaxed">
                  <p>
                    Ofentse Manchidi is a serial entrepreneur and ecosystem builder with a deep passion for transforming Africa's economic landscape. As the founder and CEO of Neo Breed Holdings, he leads a pioneering multi-division business group that combines high-performance service delivery with strategic asset acquisition.
                  </p>
                  <p>
                    With a vision to build Africa's first powerful multi-industry conglomerate, Ofentse has developed the innovative "dual-engine" business model that creates sustainable, self-generating ecosystems. This model ensures that service revenues directly fund asset growth, creating a virtuous cycle of wealth creation and economic development.
                  </p>
                  <p>
                    His leadership philosophy centers around three core pillars: talent, systems, and scalable assets. By harnessing the power of human potential, building robust operational systems, and acquiring high-value assets, Ofentse is creating a new paradigm for African business success.
                  </p>
                  <p>
                    Beyond business, Ofentse is committed to community development and economic empowerment. Through initiatives like the Neo Breed Talent Sessions & Creatives Bus Tour and Cash Flow Breeds Community, he's taking talent development and business growth directly to communities across South Africa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Vision & <span className="text-gradient">Mission</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Ofentse's vision for Neo Breed Holdings is rooted in creating lasting impact through innovative business models and strategic partnerships.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-glass-card p-8 rounded-2xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="heading-3 mb-4">Vision</h3>
              <p className="text-text-secondary leading-relaxed">
                To build Africa's first powerful multi-industry conglomerate driven by a fusion of talent, systems, and scalable assets. We envision a future where African innovation leads the world, creating sustainable wealth and economic opportunities across the continent.
              </p>
            </div>

            <div className="bg-glass-card p-8 rounded-2xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="heading-3 mb-4">Mission</h3>
              <p className="text-text-secondary leading-relaxed">
                To serve as the ultimate economic partner to businesses and communities by mastering service delivery and asset acquisition. We're committed to creating employment, transforming economies, and building Africa's most trusted, agile, and innovative ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Core <span className="text-gradient">Pillars</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              The foundation of Ofentse's vision for Neo Breed Holdings rests on three essential elements that drive sustainable growth and impact.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {visionPillars.map((pillar, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <pillar.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="heading-3 mb-3">{pillar.title}</h3>
                <p className="text-text-secondary text-sm">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Key <span className="text-gradient">Achievements</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Ofentse's leadership and vision have been instrumental in establishing Neo Breed Holdings as a pioneering force in African business development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="heading-3 mb-3">{achievement.title}</h3>
                <p className="text-text-secondary text-sm">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="heading-2 mb-8 text-center">
              Leadership <span className="text-gradient">Philosophy</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="heading-3 mb-4">Innovation with Purpose</h3>
                <p className="text-text-secondary leading-relaxed mb-6">
                  Every innovation we pursue serves a real-world purpose and drives meaningful impact. We don't innovate for the sake of innovation—we innovate to solve real problems and create lasting value.
                </p>
                <h3 className="heading-3 mb-4">Radical Collaboration</h3>
                <p className="text-text-secondary leading-relaxed">
                  We believe in the power of partnerships and collaborative ecosystems to achieve what's impossible alone. Success comes from working together, sharing knowledge, and building strong networks.
                </p>
              </div>
              
              <div>
                <h3 className="heading-3 mb-4">Ownership & Leadership</h3>
                <p className="text-text-secondary leading-relaxed mb-6">
                  Every team member takes ownership of their role and leads with purpose. We empower individuals to make decisions, drive results, and contribute to our collective success.
                </p>
                <h3 className="heading-3 mb-4">Real-World Impact</h3>
                <p className="text-text-secondary leading-relaxed">
                  We measure success not just by profits, but by the tangible positive impact we create in communities. Our goal is to transform both rural and urban economies through technology, services, and scalable platforms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Vision */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Impact <span className="text-gradient">Vision</span></h2>
            <p className="body-large max-w-3xl mx-auto">
              Neo Breed isn't just building a business. We are creating a movement that transforms economies and empowers communities across Africa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="heading-3 mb-3">Employment Creation</h3>
              <p className="text-text-secondary text-sm">
                Creating employment and sustainable income for professionals across South Africa
              </p>
            </div>
            
            <div className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="heading-3 mb-3">Economic Transformation</h3>
              <p className="text-text-secondary text-sm">
                Transforming both rural and urban economies through technology, services, and scalable platforms
              </p>
            </div>
            
            <div className="bg-glass-card p-6 rounded-2xl hover-lift text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="heading-3 mb-3">Trusted Ecosystem</h3>
              <p className="text-text-secondary text-sm">
                Building Africa's most trusted, agile, and innovative ecosystem of business solutions and growth
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-modern">
          <div className="bg-glass-card p-12 rounded-3xl text-center">
            <h2 className="heading-2 mb-6">
              Join <span className="text-gradient">Ofentse's Vision</span>
            </h2>
            <p className="body-large mb-8 max-w-2xl mx-auto">
              Be part of a movement that's rewriting the rules of economic growth across Africa. Whether you're looking to invest, partner, or join our team, we invite you to be part of something bigger.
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

export default Founder; 