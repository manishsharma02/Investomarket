-- Create app_role enum
CREATE TYPE public.app_role AS ENUM ('founder', 'investor', 'admin');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  email TEXT NOT NULL,
  role app_role NOT NULL DEFAULT 'founder',
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create user_roles table for secure role checking
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);

-- Create startups table
CREATE TABLE public.startups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  founder_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  industry TEXT,
  stage TEXT CHECK (stage IN ('Idea', 'MVP', 'Revenue', 'Growth')),
  country TEXT,
  website_url TEXT,
  traction_metrics JSONB DEFAULT '{"users": 0, "revenue": 0, "growth": 0}'::jsonb,
  logo_url TEXT,
  pitch_deck_url TEXT,
  approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create startup_validations table
CREATE TABLE public.startup_validations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  startup_id UUID NOT NULL REFERENCES public.startups(id) ON DELETE CASCADE,
  overall_score INTEGER CHECK (overall_score >= 0 AND overall_score <= 100),
  market_score INTEGER CHECK (market_score >= 0 AND market_score <= 100),
  product_score INTEGER CHECK (product_score >= 0 AND product_score <= 100),
  team_score INTEGER CHECK (team_score >= 0 AND team_score <= 100),
  traction_score INTEGER CHECK (traction_score >= 0 AND traction_score <= 100),
  risk_flags JSONB DEFAULT '[]'::jsonb,
  recommendations JSONB DEFAULT '[]'::jsonb,
  report_text TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create cyber_assessments table
CREATE TABLE public.cyber_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  startup_id UUID NOT NULL REFERENCES public.startups(id) ON DELETE CASCADE,
  cyber_score INTEGER CHECK (cyber_score >= 0 AND cyber_score <= 100),
  risk_level TEXT CHECK (risk_level IN ('Low', 'Medium', 'High', 'Critical')),
  checklist JSONB DEFAULT '[]'::jsonb,
  vulnerabilities JSONB DEFAULT '[]'::jsonb,
  recommended_controls JSONB DEFAULT '[]'::jsonb,
  report_text TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create investor_preferences table
CREATE TABLE public.investor_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investor_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
  industries TEXT[] DEFAULT '{}',
  stages TEXT[] DEFAULT '{}',
  countries TEXT[] DEFAULT '{}',
  ticket_size_min INTEGER DEFAULT 0,
  ticket_size_max INTEGER DEFAULT 10000000,
  risk_appetite TEXT CHECK (risk_appetite IN ('Low', 'Medium', 'High')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create favorites table
CREATE TABLE public.favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investor_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  startup_id UUID NOT NULL REFERENCES public.startups(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (investor_id, startup_id)
);

-- Create intro_requests table
CREATE TABLE public.intro_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investor_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  startup_id UUID NOT NULL REFERENCES public.startups(id) ON DELETE CASCADE,
  message TEXT,
  status TEXT CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create notifications table
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create contact_messages table
CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create admin_logs table
CREATE TABLE public.admin_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  meta JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.startups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.startup_validations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cyber_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.investor_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.intro_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_logs ENABLE ROW LEVEL SECURITY;

-- Create has_role function for secure role checking
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Create get_user_role function
CREATE OR REPLACE FUNCTION public.get_user_role(_user_id UUID)
RETURNS app_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = _user_id
$$;

-- Create trigger function for profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  user_role app_role;
BEGIN
  -- Default to founder role
  user_role := COALESCE(
    (NEW.raw_user_meta_data->>'role')::app_role,
    'founder'
  );
  
  INSERT INTO public.profiles (id, email, name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    user_role
  );
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, user_role);
  
  RETURN NEW;
END;
$$;

-- Create trigger for auto profile creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Add updated_at triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_startups_updated_at BEFORE UPDATE ON public.startups FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_investor_preferences_updated_at BEFORE UPDATE ON public.investor_preferences FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_intro_requests_updated_at BEFORE UPDATE ON public.intro_requests FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- PROFILES RLS Policies
CREATE POLICY "Users can view all profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- USER_ROLES RLS Policies  
CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);

-- STARTUPS RLS Policies
CREATE POLICY "Anyone can view approved startups" ON public.startups FOR SELECT USING (approved = true OR founder_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Founders can insert own startups" ON public.startups FOR INSERT WITH CHECK (auth.uid() = founder_id);
CREATE POLICY "Founders can update own startups" ON public.startups FOR UPDATE USING (auth.uid() = founder_id OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Founders can delete own startups" ON public.startups FOR DELETE USING (auth.uid() = founder_id OR public.has_role(auth.uid(), 'admin'));

-- STARTUP_VALIDATIONS RLS Policies
CREATE POLICY "Founders can view own startup validations" ON public.startup_validations FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.startups WHERE id = startup_id AND (founder_id = auth.uid() OR approved = true OR public.has_role(auth.uid(), 'admin')))
);
CREATE POLICY "System can insert validations" ON public.startup_validations FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.startups WHERE id = startup_id AND founder_id = auth.uid())
);

-- CYBER_ASSESSMENTS RLS Policies
CREATE POLICY "Founders can view own cyber assessments" ON public.cyber_assessments FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.startups WHERE id = startup_id AND (founder_id = auth.uid() OR approved = true OR public.has_role(auth.uid(), 'admin')))
);
CREATE POLICY "System can insert cyber assessments" ON public.cyber_assessments FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.startups WHERE id = startup_id AND founder_id = auth.uid())
);

-- INVESTOR_PREFERENCES RLS Policies
CREATE POLICY "Investors can view own preferences" ON public.investor_preferences FOR SELECT USING (auth.uid() = investor_id OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Investors can insert own preferences" ON public.investor_preferences FOR INSERT WITH CHECK (auth.uid() = investor_id);
CREATE POLICY "Investors can update own preferences" ON public.investor_preferences FOR UPDATE USING (auth.uid() = investor_id);

-- FAVORITES RLS Policies
CREATE POLICY "Investors can view own favorites" ON public.favorites FOR SELECT USING (auth.uid() = investor_id);
CREATE POLICY "Investors can insert own favorites" ON public.favorites FOR INSERT WITH CHECK (auth.uid() = investor_id);
CREATE POLICY "Investors can delete own favorites" ON public.favorites FOR DELETE USING (auth.uid() = investor_id);

-- INTRO_REQUESTS RLS Policies
CREATE POLICY "Users can view relevant intro requests" ON public.intro_requests FOR SELECT USING (
  auth.uid() = investor_id OR 
  EXISTS (SELECT 1 FROM public.startups WHERE id = startup_id AND founder_id = auth.uid()) OR
  public.has_role(auth.uid(), 'admin')
);
CREATE POLICY "Investors can insert intro requests" ON public.intro_requests FOR INSERT WITH CHECK (auth.uid() = investor_id);
CREATE POLICY "Founders can update intro request status" ON public.intro_requests FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.startups WHERE id = startup_id AND founder_id = auth.uid())
);

-- NOTIFICATIONS RLS Policies
CREATE POLICY "Users can view own notifications" ON public.notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own notifications" ON public.notifications FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "System can insert notifications" ON public.notifications FOR INSERT WITH CHECK (true);

-- CONTACT_MESSAGES RLS Policies
CREATE POLICY "Anyone can insert contact messages" ON public.contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view contact messages" ON public.contact_messages FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- ADMIN_LOGS RLS Policies
CREATE POLICY "Admins can view logs" ON public.admin_logs FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can insert logs" ON public.admin_logs FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES ('logos', 'logos', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('pitch_decks', 'pitch_decks', false);

-- Storage policies for logos (public)
CREATE POLICY "Anyone can view logos" ON storage.objects FOR SELECT USING (bucket_id = 'logos');
CREATE POLICY "Authenticated users can upload logos" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'logos' AND auth.role() = 'authenticated');
CREATE POLICY "Users can update own logos" ON storage.objects FOR UPDATE USING (bucket_id = 'logos' AND auth.role() = 'authenticated');
CREATE POLICY "Users can delete own logos" ON storage.objects FOR DELETE USING (bucket_id = 'logos' AND auth.role() = 'authenticated');

-- Storage policies for pitch decks (private)
CREATE POLICY "Authenticated can view pitch decks" ON storage.objects FOR SELECT USING (bucket_id = 'pitch_decks' AND auth.role() = 'authenticated');
CREATE POLICY "Authenticated can upload pitch decks" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'pitch_decks' AND auth.role() = 'authenticated');
CREATE POLICY "Authenticated can update pitch decks" ON storage.objects FOR UPDATE USING (bucket_id = 'pitch_decks' AND auth.role() = 'authenticated');
CREATE POLICY "Authenticated can delete pitch decks" ON storage.objects FOR DELETE USING (bucket_id = 'pitch_decks' AND auth.role() = 'authenticated');