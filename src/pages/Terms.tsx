import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold font-display mb-6">Terms of Service</h1>
            <p className="text-muted-foreground mb-8">Last updated: February 2025</p>

            <div className="prose prose-invert max-w-none space-y-6">
              <section>
                <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground">
                  By accessing or using Investo CyberSecure, you agree to be bound by these Terms of Service. 
                  If you disagree with any part of the terms, you may not access the service.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">2. Description of Service</h2>
                <p className="text-muted-foreground">
                  Investo CyberSecure provides startup validation, cybersecurity assessment, and investor 
                  matching services. Our AI-powered analysis is meant to provide insights and should not 
                  be considered as professional advice.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">3. User Accounts</h2>
                <p className="text-muted-foreground">
                  You are responsible for maintaining the confidentiality of your account and password. 
                  You agree to accept responsibility for all activities that occur under your account.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">4. User Content</h2>
                <p className="text-muted-foreground">
                  You retain all rights to the content you upload. By submitting content, you grant us 
                  a license to use it for providing and improving our services. You are responsible for 
                  ensuring you have the rights to share any content you upload.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">5. Prohibited Uses</h2>
                <p className="text-muted-foreground">
                  You may not use our service for any illegal purpose, to harass others, to upload 
                  malicious content, or to attempt to gain unauthorized access to our systems.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">6. Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  Investo CyberSecure shall not be liable for any indirect, incidental, special, or 
                  consequential damages arising out of your use of the service. Our AI assessments 
                  are advisory and do not guarantee investment outcomes.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">7. Changes to Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these terms at any time. We will notify users of 
                  any material changes via email or through the platform.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">8. Contact</h2>
                <p className="text-muted-foreground">
                  For questions about these Terms, please contact us at legal@investocybersecure.com.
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
