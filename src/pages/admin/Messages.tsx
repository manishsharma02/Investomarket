import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function AdminMessages() {
  return (<div className="min-h-screen bg-background"><Navbar /><section className="pt-28 pb-16"><div className="container mx-auto px-4"><h1 className="text-3xl font-bold font-display mb-8">Contact Messages</h1><div className="glass-card p-12 text-center"><p className="text-muted-foreground">No messages yet.</p></div></div></section><Footer /></div>);
}
