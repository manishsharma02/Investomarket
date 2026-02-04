import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Shield, Lock, Eye, Server, FileCheck, AlertTriangle } from 'lucide-react';

const securityFeatures = [
  {
    icon: Lock,
    title: 'Encryption at Rest & In Transit',
    description: 'All data is encrypted using AES-256 encryption at rest and TLS 1.3 in transit.',
  },
  {
    icon: Shield,
    title: 'Row-Level Security',
    description: 'Database-level security ensures users can only access their own data.',
  },
  {
    icon: Eye,
    title: 'Access Controls',
    description: 'Role-based access control with granular permissions for all resources.',
  },
  {
    icon: Server,
    title: 'Secure Infrastructure',
    description: 'Hosted on enterprise-grade cloud infrastructure with 99.9% uptime SLA.',
  },
  {
    icon: FileCheck,
    title: 'Regular Audits',
    description: 'Quarterly security audits and penetration testing by third-party experts.',
  },
  {
    icon: AlertTriangle,
    title: 'Incident Response',
    description: '24/7 monitoring and rapid incident response team ready to protect your data.',
  },
];

export default function Security() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Security at <span className="gradient-text">Investo CyberSecure</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We take security seriously. Your data protection is our top priority.
            </p>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="glass-card p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="section-title mb-8 text-center">Compliance & Certifications</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-2">GDPR Compliant</h3>
                <p className="text-sm text-muted-foreground">
                  Full compliance with EU General Data Protection Regulation for all users.
                </p>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-2">SOC 2 Type II</h3>
                <p className="text-sm text-muted-foreground">
                  Our infrastructure provider maintains SOC 2 Type II certification.
                </p>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-2">Data Residency</h3>
                <p className="text-sm text-muted-foreground">
                  Data is stored in secure data centers with configurable region selection.
                </p>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-2">Bug Bounty Program</h3>
                <p className="text-sm text-muted-foreground">
                  We reward security researchers who responsibly disclose vulnerabilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Report */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto text-center glass-card p-8">
            <h3 className="text-xl font-bold mb-4">Report a Vulnerability</h3>
            <p className="text-muted-foreground mb-6">
              Found a security issue? We appreciate responsible disclosure. 
              Please report vulnerabilities to our security team.
            </p>
            <a
              href="mailto:security@investocybersecure.com"
              className="text-primary hover:underline font-medium"
            >
              security@investocybersecure.com
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
