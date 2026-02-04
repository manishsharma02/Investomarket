import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Users, Briefcase, MessageSquare, BarChart3 } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold font-display mb-8">Admin Dashboard</h1>
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="stat-card"><Users className="w-5 h-5 text-primary" /><span className="stat-value">0</span><span className="stat-label">Total Users</span></div>
            <div className="stat-card"><Briefcase className="w-5 h-5 text-primary" /><span className="stat-value">0</span><span className="stat-label">Total Startups</span></div>
            <div className="stat-card"><MessageSquare className="w-5 h-5 text-primary" /><span className="stat-value">0</span><span className="stat-label">Intro Requests</span></div>
            <div className="stat-card"><BarChart3 className="w-5 h-5 text-primary" /><span className="stat-value">0</span><span className="stat-label">Contact Messages</span></div>
          </div>
          <div className="glass-card p-8"><p className="text-muted-foreground">Admin panel with user management, startup approval, and analytics coming soon.</p></div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
