import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Plus, TrendingUp, Shield, Users, MessageSquare } from 'lucide-react';
import { useAuth } from '@/lib/auth';

export default function FounderDashboard() {
  const { profile } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold font-display">Welcome, {profile?.name || 'Founder'}!</h1>
              <p className="text-muted-foreground">Manage your startups and track investor interest.</p>
            </div>
            <Button variant="hero" asChild>
              <Link to="/founder/startup/new"><Plus className="w-4 h-4" />Create Startup</Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="stat-card"><TrendingUp className="w-5 h-5 text-primary" /><span className="stat-value">0</span><span className="stat-label">Startups</span></div>
            <div className="stat-card"><Shield className="w-5 h-5 text-primary" /><span className="stat-value">0</span><span className="stat-label">Avg Cyber Score</span></div>
            <div className="stat-card"><Users className="w-5 h-5 text-primary" /><span className="stat-value">0</span><span className="stat-label">Favorites</span></div>
            <div className="stat-card"><MessageSquare className="w-5 h-5 text-primary" /><span className="stat-value">0</span><span className="stat-label">Intro Requests</span></div>
          </div>
          <div className="glass-card p-12 text-center">
            <h3 className="text-lg font-semibold mb-2">No Startups Yet</h3>
            <p className="text-muted-foreground mb-4">Create your first startup profile to get validated.</p>
            <Button asChild><Link to="/founder/startup/new">Create Startup</Link></Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
