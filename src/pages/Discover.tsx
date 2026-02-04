import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { StartupWithScores } from '@/types/database';
import { Search, Filter, TrendingUp, Shield, MapPin, Briefcase, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const industries = ['All', 'FinTech', 'HealthTech', 'EdTech', 'CleanTech', 'AI/ML', 'E-commerce', 'SaaS', 'Cybersecurity', 'Other'];
const stages = ['All', 'Idea', 'MVP', 'Revenue', 'Growth'];
const countries = ['All', 'USA', 'UK', 'Germany', 'India', 'Singapore', 'Canada', 'Australia', 'Other'];

export default function Discover() {
  const [startups, setStartups] = useState<StartupWithScores[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('All');
  const [stage, setStage] = useState('All');
  const [country, setCountry] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    fetchStartups();
  }, []);

  const fetchStartups = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('startups')
      .select(`
        *,
        validation:startup_validations(*),
        cyber_assessment:cyber_assessments(*),
        founder:profiles(*)
      `)
      .eq('approved', true)
      .order('created_at', { ascending: false });

    if (!error && data) {
      const mapped = data.map((s: any) => ({
        ...s,
        validation: s.validation?.[0] || null,
        cyber_assessment: s.cyber_assessment?.[0] || null,
        founder: s.founder || null,
      }));
      setStartups(mapped);
    }
    setLoading(false);
  };

  const filteredStartups = useMemo(() => {
    let result = [...startups];

    // Search
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(searchLower) ||
          s.tagline?.toLowerCase().includes(searchLower) ||
          s.industry?.toLowerCase().includes(searchLower)
      );
    }

    // Filters
    if (industry !== 'All') {
      result = result.filter((s) => s.industry === industry);
    }
    if (stage !== 'All') {
      result = result.filter((s) => s.stage === stage);
    }
    if (country !== 'All') {
      result = result.filter((s) => s.country === country);
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case 'validation':
        result.sort((a, b) => (b.validation?.overall_score || 0) - (a.validation?.overall_score || 0));
        break;
      case 'cyber':
        result.sort((a, b) => (b.cyber_assessment?.cyber_score || 0) - (a.cyber_assessment?.cyber_score || 0));
        break;
      case 'lowrisk':
        const riskOrder = { Low: 1, Medium: 2, High: 3, Critical: 4 };
        result.sort((a, b) => 
          (riskOrder[a.cyber_assessment?.risk_level as keyof typeof riskOrder] || 5) -
          (riskOrder[b.cyber_assessment?.risk_level as keyof typeof riskOrder] || 5)
        );
        break;
    }

    return result;
  }, [startups, search, industry, stage, country, sortBy]);

  const getScoreClass = (score: number | null | undefined) => {
    if (!score) return 'score-medium';
    if (score >= 80) return 'score-excellent';
    if (score >= 60) return 'score-good';
    if (score >= 40) return 'score-medium';
    return 'score-poor';
  };

  const getRiskClass = (risk: string | null | undefined) => {
    switch (risk) {
      case 'Low':
        return 'score-excellent';
      case 'Medium':
        return 'score-good';
      case 'High':
        return 'score-medium';
      case 'Critical':
        return 'score-poor';
      default:
        return 'score-medium';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-8">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl font-bold font-display mb-4">
              Discover <span className="gradient-text">Startups</span>
            </h1>
            <p className="text-muted-foreground">
              Browse validated startups ready for investment. Filter by industry, stage, and more.
            </p>
          </div>

          {/* Filters */}
          <div className="glass-card p-4 mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search startups..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={industry} onValueChange={setIndustry}>
                <SelectTrigger className="w-full lg:w-40">
                  <SelectValue placeholder="Industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((i) => (
                    <SelectItem key={i} value={i}>{i}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={stage} onValueChange={setStage}>
                <SelectTrigger className="w-full lg:w-32">
                  <SelectValue placeholder="Stage" />
                </SelectTrigger>
                <SelectContent>
                  {stages.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger className="w-full lg:w-36">
                  <SelectValue placeholder="Country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full lg:w-44">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="validation">Highest Validation</SelectItem>
                  <SelectItem value="cyber">Highest Cyber Score</SelectItem>
                  <SelectItem value="lowrisk">Lowest Risk</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filteredStartups.length === 0 ? (
            <div className="text-center py-20">
              <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Startups Found</h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or search terms.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStartups.map((startup) => (
                <Link
                  key={startup.id}
                  to={`/startup/${startup.id}`}
                  className="glass-card-hover p-6 group block"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center shrink-0 overflow-hidden">
                      {startup.logo_url ? (
                        <img src={startup.logo_url} alt={startup.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xl font-bold text-primary">
                          {startup.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate group-hover:text-primary transition-colors">
                        {startup.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {startup.tagline || 'No tagline'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {startup.stage && (
                      <Badge variant="outline" className="text-xs">
                        <Briefcase className="w-3 h-3 mr-1" />
                        {startup.stage}
                      </Badge>
                    )}
                    {startup.industry && (
                      <Badge variant="outline" className="text-xs">
                        {startup.industry}
                      </Badge>
                    )}
                    {startup.country && (
                      <Badge variant="outline" className="text-xs">
                        <MapPin className="w-3 h-3 mr-1" />
                        {startup.country}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {startup.validation?.overall_score && (
                      <span className={cn('score-badge text-xs', getScoreClass(startup.validation.overall_score))}>
                        <TrendingUp className="w-3 h-3" />
                        {startup.validation.overall_score}
                      </span>
                    )}
                    {startup.cyber_assessment?.cyber_score && (
                      <span className={cn('score-badge text-xs', getScoreClass(startup.cyber_assessment.cyber_score))}>
                        <Shield className="w-3 h-3" />
                        {startup.cyber_assessment.cyber_score}
                      </span>
                    )}
                    {startup.cyber_assessment?.risk_level && (
                      <span className={cn('score-badge text-xs', getRiskClass(startup.cyber_assessment.risk_level))}>
                        {startup.cyber_assessment.risk_level} Risk
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
