import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold font-display mb-6">Privacy Policy</h1>
            <p className="text-muted-foreground mb-8">Last updated: February 2025</p>

            <div className="prose prose-invert max-w-none space-y-6">
              <section>
                <h2 className="text-xl font-semibold mb-3">1. Information We Collect</h2>
                <p className="text-muted-foreground">
                  We collect information you provide directly, including your name, email, company information, 
                  and startup details. We also collect usage data and analytics to improve our services.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">2. How We Use Your Information</h2>
                <p className="text-muted-foreground">
                  Your information is used to provide our services, improve user experience, 
                  communicate with you, and connect founders with investors. We never sell your personal data.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">3. Data Sharing</h2>
                <p className="text-muted-foreground">
                  We only share your startup information with investors when you explicitly approve it. 
                  Your pitch decks and sensitive data remain private unless you choose to share them.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">4. Data Security</h2>
                <p className="text-muted-foreground">
                  We implement enterprise-grade security measures including encryption at rest and in transit, 
                  row-level security, and regular security audits to protect your data.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">5. Your Rights</h2>
                <p className="text-muted-foreground">
                  You have the right to access, correct, or delete your personal data at any time. 
                  Contact us at privacy@investocybersecure.com to exercise these rights.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">6. Cookies</h2>
                <p className="text-muted-foreground">
                  We use essential cookies for authentication and analytics cookies to understand 
                  how users interact with our platform. You can manage cookie preferences in your browser.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">7. Contact Us</h2>
                <p className="text-muted-foreground">
                  For any privacy-related questions, please contact us at privacy@investocybersecure.com.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
