import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function FounderRequests() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold font-display mb-8">Intro Requests</h1>
          <div className="glass-card p-12 text-center">
            <p className="text-muted-foreground">No intro requests yet. Investors will appear here when they want to connect.</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
