import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';
import { Heart, MessageSquare, Search } from 'lucide-react';

export default function InvestorDashboard() {
  const { profile } = useAuth();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold font-display mb-2">Welcome, {profile?.name || 'Investor'}!</h1>
          <p className="text-muted-foreground mb-8">Discover validated startups and track your interests.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="stat-card"><Heart className="w-5 h-5 text-primary" /><span className="stat-value">0</span><span className="stat-label">Favorites</span></div>
            <div className="stat-card"><MessageSquare className="w-5 h-5 text-primary" /><span className="stat-value">0</span><span className="stat-label">Intro Requests</span></div>
            <div className="stat-card"><Search className="w-5 h-5 text-primary" /><span className="stat-value">30+</span><span className="stat-label">Startups Available</span></div>
          </div>
          <div className="glass-card p-8 text-center">
            <h3 className="text-lg font-semibold mb-2">Start Discovering</h3>
            <p className="text-muted-foreground mb-4">Browse validated startups ready for investment.</p>
            <Button variant="hero" asChild><Link to="/discover">Explore Startups</Link></Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
