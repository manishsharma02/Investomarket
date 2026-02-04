import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Shield, Users, Target, Zap, Globe, Heart } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Security First',
    description: 'We believe every startup deserves enterprise-grade security guidance from day one.',
  },
  {
    icon: Target,
    title: 'Data-Driven',
    description: 'Our AI models are trained on thousands of successful startups to provide objective insights.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We\'re building a global community of founders and investors who support each other.',
  },
  {
    icon: Heart,
    title: 'Founder-Focused',
    description: 'Everything we build is designed to help founders succeed and achieve their vision.',
  },
];

const team = [
  { name: 'Alex Thompson', role: 'CEO & Co-founder', avatar: 'AT' },
  { name: 'Sarah Chen', role: 'CTO & Co-founder', avatar: 'SC' },
  { name: 'Marcus Johnson', role: 'Head of AI', avatar: 'MJ' },
  { name: 'Elena Rodriguez', role: 'Head of Security', avatar: 'ER' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Empowering Startups to{' '}
              <span className="gradient-text">Build Securely</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We're on a mission to democratize startup validation and cybersecurity, 
              helping founders build better, more secure companies.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="section-title mb-6 text-center">Our Story</h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-muted-foreground mb-4">
                Investo CyberSecure was born from a simple observation: too many promising startups 
                fail not because of bad ideas, but because they lack access to proper validation 
                and security guidance.
              </p>
              <p className="text-muted-foreground mb-4">
                Our founders experienced this firsthand. After building and selling two startups, 
                they realized that the tools available to early-stage companies were either too 
                expensive, too complex, or simply didn't exist.
              </p>
              <p className="text-muted-foreground">
                So we built Investo CyberSecure – a platform that combines AI-powered market 
                validation with comprehensive cybersecurity assessments, all while connecting 
                founders with the right investors. Today, we're proud to serve thousands of 
                startups across 50+ countries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="section-title mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="glass-card p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <h2 className="section-title mb-12 text-center">Leadership Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="glass-card p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 text-xl font-bold text-primary">
                  {member.avatar}
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="stat-card text-center">
              <span className="stat-value">10K+</span>
              <span className="stat-label">Startups Validated</span>
            </div>
            <div className="stat-card text-center">
              <span className="stat-value">500+</span>
              <span className="stat-label">Active Investors</span>
            </div>
            <div className="stat-card text-center">
              <span className="stat-value">50+</span>
              <span className="stat-label">Countries</span>
            </div>
            <div className="stat-card text-center">
              <span className="stat-value">$2B+</span>
              <span className="stat-label">Funding Raised</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
