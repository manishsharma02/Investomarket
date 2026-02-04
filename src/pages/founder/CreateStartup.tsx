import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function CreateStartup() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', tagline: '', description: '', industry: '', stage: '', country: '', website_url: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    const { error } = await supabase.from('startups').insert({ ...form, founder_id: user.id });
    setLoading(false);
    if (error) { toast({ title: 'Error', description: error.message, variant: 'destructive' }); }
    else { toast({ title: 'Startup Created!' }); navigate('/founder/dashboard'); }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-28 pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-3xl font-bold font-display mb-8">Create Startup</h1>
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
            <div className="space-y-2"><Label>Name *</Label><Input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required /></div>
            <div className="space-y-2"><Label>Tagline</Label><Input value={form.tagline} onChange={(e) => setForm({...form, tagline: e.target.value})} /></div>
            <div className="space-y-2"><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={4} /></div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Industry</Label><Select value={form.industry} onValueChange={(v) => setForm({...form, industry: v})}><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent>{['FinTech','HealthTech','EdTech','AI/ML','SaaS','Cybersecurity','Other'].map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent></Select></div>
              <div className="space-y-2"><Label>Stage</Label><Select value={form.stage} onValueChange={(v) => setForm({...form, stage: v})}><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent>{['Idea','MVP','Revenue','Growth'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select></div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Country</Label><Input value={form.country} onChange={(e) => setForm({...form, country: e.target.value})} /></div>
              <div className="space-y-2"><Label>Website</Label><Input value={form.website_url} onChange={(e) => setForm({...form, website_url: e.target.value})} /></div>
            </div>
            <Button type="submit" variant="hero" className="w-full" disabled={loading}>{loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Startup'}</Button>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}
