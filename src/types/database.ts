export type AppRole = 'founder' | 'investor' | 'admin';

export interface Profile {
  id: string;
  name: string | null;
  email: string;
  role: AppRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Startup {
  id: string;
  founder_id: string;
  name: string;
  tagline: string | null;
  description: string | null;
  industry: string | null;
  stage: 'Idea' | 'MVP' | 'Revenue' | 'Growth' | null;
  country: string | null;
  website_url: string | null;
  traction_metrics: {
    users: number;
    revenue: number;
    growth: number;
  };
  logo_url: string | null;
  pitch_deck_url: string | null;
  approved: boolean;
  created_at: string;
  updated_at: string;
}

export interface StartupValidation {
  id: string;
  startup_id: string;
  overall_score: number | null;
  market_score: number | null;
  product_score: number | null;
  team_score: number | null;
  traction_score: number | null;
  risk_flags: string[];
  recommendations: string[];
  report_text: string | null;
  created_at: string;
}

export interface CyberAssessment {
  id: string;
  startup_id: string;
  cyber_score: number | null;
  risk_level: 'Low' | 'Medium' | 'High' | 'Critical' | null;
  checklist: { item: string; completed: boolean }[];
  vulnerabilities: { name: string; severity: string; description: string }[];
  recommended_controls: string[];
  report_text: string | null;
  created_at: string;
}

export interface InvestorPreferences {
  id: string;
  investor_id: string;
  industries: string[];
  stages: string[];
  countries: string[];
  ticket_size_min: number;
  ticket_size_max: number;
  risk_appetite: 'Low' | 'Medium' | 'High' | null;
  created_at: string;
  updated_at: string;
}

export interface Favorite {
  id: string;
  investor_id: string;
  startup_id: string;
  created_at: string;
}

export interface IntroRequest {
  id: string;
  investor_id: string;
  startup_id: string;
  message: string | null;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  body: string | null;
  read: boolean;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export interface AdminLog {
  id: string;
  admin_id: string;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  meta: Record<string, unknown>;
  created_at: string;
}

export interface StartupWithScores extends Startup {
  validation?: StartupValidation | null;
  cyber_assessment?: CyberAssessment | null;
  founder?: Profile | null;
}
