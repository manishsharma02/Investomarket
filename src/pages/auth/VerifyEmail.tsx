import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Shield, Mail, RefreshCw, CheckCircle2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  
  const { resendVerificationEmail } = useAuth();
  const { toast } = useToast();

  const handleResend = async () => {
    if (!email) {
      toast({
        title: 'Email Required',
        description: 'Please go back and enter your email address.',
        variant: 'destructive',
      });
      return;
    }

    setResending(true);
    const { error } = await resendVerificationEmail(email);
    setResending(false);

    if (error) {
      toast({
        title: 'Failed to Resend',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      setResent(true);
      toast({
        title: 'Email Sent!',
        description: 'Please check your inbox for the verification link.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="glass-card p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          
          <h1 className="text-2xl font-bold font-display mb-2">Check Your Email</h1>
          <p className="text-muted-foreground mb-6">
            We've sent a verification link to{' '}
            <span className="font-medium text-foreground">{email || 'your email'}</span>.
            <br />
            Please click the link to verify your account.
          </p>
          
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full"
              onClick={handleResend}
              disabled={resending || resent}
            >
              {resending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : resent ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Email Sent!
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  Resend Verification Email
                </>
              )}
            </Button>
            
            <Button variant="ghost" asChild className="w-full">
              <Link to="/auth">Back to Login</Link>
            </Button>
          </div>
          
          <div className="mt-8 p-4 bg-muted/50 rounded-lg">
            <p className="text-xs text-muted-foreground">
              <strong>Tip:</strong> Check your spam folder if you don't see the email.
              The link expires in 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
