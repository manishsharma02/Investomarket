import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/lib/auth';
import { StartupWithScores } from '@/types/database';
import { useToast } from '@/hooks/use-toast';
import {
  TrendingUp,
  Shield,
  MapPin,
  Briefcase,
  Globe,
  Users,
  DollarSign,
  ArrowUpRight,
  Heart,
  HeartOff,
  MessageSquare,
  Loader2,
  ArrowLeft,
  Target,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';

export default function StartupDetail() {
  const { id } = useParams<{ id: string }>();
  const { user, profile } = useAuth();
  const { toast } = useToast();

  const [startup, setStartup] = useState<StartupWithScores | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);
  const [hasRequested, setHasRequested] = useState(false);
  const [requestMessage, setRequestMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    if (id) {
      fetchStartup();
      if (user) {
        checkFavorite();
        checkRequest();
      }
    }
  }, [id, user]);

  const fetchStartup = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('startups')
      .select(`
        *,
        validation:startup_validations(*),
        cyber_assessment:cyber_assessments(*),
        founder:profiles(*)
      `)
      .eq('id', id)
      .single();

    if (!error && data) {
      setStartup({
        ...data,
        validation: data.validation?.[0] || null,
        cyber_assessment: data.cyber_assessment?.[0] || null,
        founder: data.founder || null,
      } as StartupWithScores);
    }
    setLoading(false);
  };

  const checkFavorite = async () => {
    const { data } = await supabase
      .from('favorites')
      .select('id')
      .eq('investor_id', user!.id)
      .eq('startup_id', id)
      .maybeSingle();
    setIsFavorited(!!data);
  };

  const checkRequest = async () => {
    const { data } = await supabase
      .from('intro_requests')
      .select('id')
      .eq('investor_id', user!.id)
      .eq('startup_id', id)
      .maybeSingle();
    setHasRequested(!!data);
  };

  const toggleFavorite = async () => {
    if (!user) {
      toast({ title: 'Please log in', variant: 'destructive' });
      return;
    }
    if (profile?.role !== 'investor') {
      toast({ title: 'Only investors can favorite startups', variant: 'destructive' });
      return;
    }

    if (isFavorited) {
      await supabase.from('favorites').delete().eq('investor_id', user.id).eq('startup_id', id);
      setIsFavorited(false);
      toast({ title: 'Removed from favorites' });
    } else {
      await supabase.from('favorites').insert({ investor_id: user.id, startup_id: id });
      setIsFavorited(true);
      toast({ title: 'Added to favorites' });
    }
  };

  const sendIntroRequest = async () => {
    if (!user || !startup) return;

    setSubmitting(true);
    const { error } = await supabase.from('intro_requests').insert({
      investor_id: user.id,
      startup_id: startup.id,
      message: requestMessage,
    });

    // Create notification for founder
    if (!error) {
      await supabase.from('notifications').insert({
        user_id: startup.founder_id,
        title: 'New Intro Request',
        body: `An investor wants to connect with you about ${startup.name}.`,
      });
    }

    setSubmitting(false);
    setDialogOpen(false);

    if (error) {
      toast({ title: 'Failed to send request', variant: 'destructive' });
    } else {
      setHasRequested(true);
      toast({ title: 'Intro request sent!' });
    }
  };

  const getScoreClass = (score: number | null | undefined) => {
    if (!score) return 'score-medium';
    if (score >= 80) return 'score-excellent';
    if (score >= 60) return 'score-good';
    if (score >= 40) return 'score-medium';
    return 'score-poor';
  };

  const getRiskClass = (risk: string | null | undefined) => {
    switch (risk) {
      case 'Low': return 'score-excellent';
      case 'Medium': return 'score-good';
      case 'High': return 'score-medium';
      case 'Critical': return 'score-poor';
      default: return 'score-medium';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!startup) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-16 container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold mb-4">Startup Not Found</h1>
          <Button asChild>
            <Link to="/discover">Back to Discover</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const traction = startup.traction_metrics as { users: number; revenue: number; growth: number } | null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-8">
        <div className="container mx-auto px-4">
          <Button variant="ghost" asChild className="mb-6">
            <Link to="/discover">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Discover
            </Link>
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header */}
              <div className="glass-card p-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0 overflow-hidden">
                    {startup.logo_url ? (
                      <img src={startup.logo_url} alt={startup.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-3xl font-bold text-primary">{startup.name.charAt(0)}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold font-display mb-2">{startup.name}</h1>
                    <p className="text-lg text-muted-foreground mb-4">{startup.tagline}</p>
                    <div className="flex flex-wrap gap-2">
                      {startup.stage && (
                        <Badge variant="outline">
                          <Briefcase className="w-3 h-3 mr-1" />
                          {startup.stage}
                        </Badge>
                      )}
                      {startup.industry && (
                        <Badge variant="outline">{startup.industry}</Badge>
                      )}
                      {startup.country && (
                        <Badge variant="outline">
                          <MapPin className="w-3 h-3 mr-1" />
                          {startup.country}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                {startup.website_url && (
                  <Button variant="outline" asChild>
                    <a href={startup.website_url} target="_blank" rel="noopener noreferrer">
                      <Globe className="w-4 h-4" />
                      Visit Website
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </Button>
                )}
              </div>

              {/* Description */}
              <div className="glass-card p-8">
                <h2 className="text-xl font-semibold mb-4">About</h2>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {startup.description || 'No description provided.'}
                </p>
              </div>

              {/* Traction */}
              {traction && (
                <div className="glass-card p-8">
                  <h2 className="text-xl font-semibold mb-6">Traction Metrics</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="stat-card">
                      <Users className="w-5 h-5 text-primary mb-2" />
                      <span className="stat-value">{traction.users?.toLocaleString() || 0}</span>
                      <span className="stat-label">Users</span>
                    </div>
                    <div className="stat-card">
                      <DollarSign className="w-5 h-5 text-primary mb-2" />
                      <span className="stat-value">${traction.revenue?.toLocaleString() || 0}</span>
                      <span className="stat-label">Revenue</span>
                    </div>
                    <div className="stat-card">
                      <ArrowUpRight className="w-5 h-5 text-primary mb-2" />
                      <span className="stat-value">{traction.growth || 0}%</span>
                      <span className="stat-label">Growth</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Validation Report */}
              {startup.validation && (
                <div className="glass-card p-8">
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Validation Report
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Market Score</span>
                        <span className="font-semibold">{startup.validation.market_score || 0}</span>
                      </div>
                      <Progress value={startup.validation.market_score || 0} className="h-2" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Product Score</span>
                        <span className="font-semibold">{startup.validation.product_score || 0}</span>
                      </div>
                      <Progress value={startup.validation.product_score || 0} className="h-2" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Team Score</span>
                        <span className="font-semibold">{startup.validation.team_score || 0}</span>
                      </div>
                      <Progress value={startup.validation.team_score || 0} className="h-2" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Traction Score</span>
                        <span className="font-semibold">{startup.validation.traction_score || 0}</span>
                      </div>
                      <Progress value={startup.validation.traction_score || 0} className="h-2" />
                    </div>
                  </div>

                  {startup.validation.report_text && (
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                        {startup.validation.report_text}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Cyber Assessment */}
              {startup.cyber_assessment && (
                <div className="glass-card p-8">
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Cybersecurity Assessment
                  </h2>

                  <div className="flex items-center gap-4 mb-6">
                    <div className={cn('score-badge', getScoreClass(startup.cyber_assessment.cyber_score))}>
                      Cyber Score: {startup.cyber_assessment.cyber_score}
                    </div>
                    <div className={cn('score-badge', getRiskClass(startup.cyber_assessment.risk_level))}>
                      {startup.cyber_assessment.risk_level} Risk
                    </div>
                  </div>

                  {startup.cyber_assessment.report_text && (
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                        {startup.cyber_assessment.report_text}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Actions */}
              {profile?.role === 'investor' && (
                <div className="glass-card p-6 space-y-4">
                  <h3 className="font-semibold">Investor Actions</h3>
                  <Button
                    variant={isFavorited ? 'outline' : 'default'}
                    className="w-full"
                    onClick={toggleFavorite}
                  >
                    {isFavorited ? (
                      <>
                        <HeartOff className="w-4 h-4" />
                        Remove from Favorites
                      </>
                    ) : (
                      <>
                        <Heart className="w-4 h-4" />
                        Add to Favorites
                      </>
                    )}
                  </Button>

                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="hero" className="w-full" disabled={hasRequested}>
                        <MessageSquare className="w-4 h-4" />
                        {hasRequested ? 'Request Sent' : 'Request Intro'}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Request Introduction</DialogTitle>
                        <DialogDescription>
                          Send a message to the founder of {startup.name}.
                        </DialogDescription>
                      </DialogHeader>
                      <Textarea
                        placeholder="Tell them why you're interested..."
                        value={requestMessage}
                        onChange={(e) => setRequestMessage(e.target.value)}
                        rows={4}
                      />
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={sendIntroRequest} disabled={submitting}>
                          {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send Request'}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              )}

              {/* Scores Summary */}
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">Scores Summary</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Overall Validation</span>
                    <span className={cn('score-badge', getScoreClass(startup.validation?.overall_score))}>
                      {startup.validation?.overall_score || 'N/A'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Cyber Score</span>
                    <span className={cn('score-badge', getScoreClass(startup.cyber_assessment?.cyber_score))}>
                      {startup.cyber_assessment?.cyber_score || 'N/A'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Risk Level</span>
                    <span className={cn('score-badge', getRiskClass(startup.cyber_assessment?.risk_level))}>
                      {startup.cyber_assessment?.risk_level || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Founder */}
              {startup.founder && (
                <div className="glass-card p-6">
                  <h3 className="font-semibold mb-4">Founder</h3>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                      {startup.founder.name?.charAt(0).toUpperCase() || 'F'}
                    </div>
                    <div>
                      <p className="font-medium">{startup.founder.name || 'Anonymous'}</p>
                      <p className="text-xs text-muted-foreground">{startup.founder.email}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
