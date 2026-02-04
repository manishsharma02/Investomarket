import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  TrendingUp, 
  Users, 
  Zap, 
  Target, 
  BarChart3,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  Star,
  Quote,
  HelpCircle,
  Mail
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const features = [
  {
    icon: Target,
    title: 'Market Validation',
    description: 'AI-powered scoring to evaluate your startup\'s market fit, competition, and growth potential.',
  },
  {
    icon: Shield,
    title: 'Cybersecurity Readiness',
    description: 'Comprehensive assessment of your startup\'s security posture and compliance gaps.',
  },
  {
    icon: BarChart3,
    title: 'Risk Analysis',
    description: 'Detailed risk profiling with actionable recommendations to strengthen your business.',
  },
  {
    icon: Users,
    title: 'Investor Discovery',
    description: 'Connect with verified investors looking for startups in your sector and region.',
  },
  {
    icon: Zap,
    title: 'Smart Matching',
    description: 'AI-driven matching between founders and investors based on mutual interests.',
  },
  {
    icon: TrendingUp,
    title: 'Real-time Insights',
    description: 'Dynamic dashboards with live updates on your validation scores and investor interest.',
  },
];

const steps = [
  {
    number: '01',
    title: 'Submit Your Startup',
    description: 'Tell us about your idea, market, and vision. Our AI analyzes every detail.',
  },
  {
    number: '02',
    title: 'Get Validated',
    description: 'Receive comprehensive scores for market fit and cybersecurity readiness.',
  },
  {
    number: '03',
    title: 'Connect & Grow',
    description: 'Get discovered by investors or refine your pitch based on AI insights.',
  },
];

const testimonials = [
  {
    quote: "Investo CyberSecure helped us identify critical security gaps before our Series A. The investors were impressed by our readiness.",
    author: "Sarah Chen",
    role: "CEO, FinSecure",
    avatar: "SC",
  },
  {
    quote: "The market validation report gave us confidence to pivot our product. We closed our seed round 3 weeks later.",
    author: "Marcus Johnson",
    role: "Founder, DataFlow",
    avatar: "MJ",
  },
  {
    quote: "As an investor, this platform saves me hours of due diligence. The cyber assessment is particularly valuable.",
    author: "Elena Rodriguez",
    role: "Partner, Vertex Capital",
    avatar: "ER",
  },
];

const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for exploring the platform',
    features: [
      '1 startup profile',
      'Basic validation score',
      'Basic cyber assessment',
      'Discover startups',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/month',
    description: 'For serious founders',
    features: [
      'Unlimited startup profiles',
      'Full validation reports',
      'Comprehensive cyber assessments',
      'PDF report downloads',
      'Investor matching',
      'Priority support',
    ],
    cta: 'Start Pro Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For accelerators & VCs',
    features: [
      'Everything in Pro',
      'Bulk startup analysis',
      'API access',
      'Custom integrations',
      'Dedicated account manager',
      'White-label options',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const faqs = [
  {
    question: 'How does the AI validation work?',
    answer: 'Our AI analyzes your startup across multiple dimensions including market size, competition, product-market fit, team strength, and traction metrics. It uses data from thousands of successful startups to provide an objective assessment.',
  },
  {
    question: 'What is included in the cybersecurity assessment?',
    answer: 'The cyber assessment evaluates your security posture across infrastructure, data protection, access controls, compliance readiness, and incident response capabilities. You receive a detailed report with actionable recommendations.',
  },
  {
    question: 'How does investor matching work?',
    answer: 'Investors set their preferences (industry, stage, geography, ticket size). Our algorithm matches them with startups that fit their criteria. Investors can then favorite startups and request introductions.',
  },
  {
    question: 'Is my startup data secure?',
    answer: 'Absolutely. We use enterprise-grade encryption, row-level security, and strict access controls. Your pitch deck and sensitive data are only visible to investors you approve.',
  },
  {
    question: 'Can I export my reports?',
    answer: 'Pro and Enterprise users can download PDF versions of their validation and cybersecurity reports, perfect for sharing with potential investors or your board.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="hero-glow" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 px-4 py-2 border-primary/30 bg-primary/10">
              <Zap className="w-4 h-4 mr-2 text-primary" />
              AI-Powered Startup Intelligence
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display leading-tight mb-6">
              Validate Your Startup.{' '}
              <span className="gradient-text">Secure Your Future.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              The dual-mode AI platform that helps founders validate their ideas with cybersecurity insights, and connects them with smart investors.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Button variant="hero" size="xl" asChild>
                <Link to="/auth?mode=signup">
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <a href="#how-it-works">See How It Works</a>
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                Free to start
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                No credit card required
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                Enterprise-grade security
              </span>
            </div>
          </div>
          
          <div className="flex justify-center mt-12">
            <a href="#features" className="animate-bounce">
              <ChevronDown className="w-8 h-8 text-primary" />
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Everything You Need to Succeed</h2>
            <p className="section-subtitle mx-auto">
              From market validation to investor connections, our platform provides comprehensive tools for startup success.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card-hover p-6 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">How It Works</h2>
            <p className="section-subtitle mx-auto">
              Get from idea to investor-ready in three simple steps.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-bold text-primary/20 font-display mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-8" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Loved by Founders & Investors</h2>
            <p className="section-subtitle mx-auto">
              See what our community has to say about their experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="glass-card p-6">
                <Quote className="w-8 h-8 text-primary/30 mb-4" />
                <p className="text-sm mb-6 text-muted-foreground italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{testimonial.author}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Simple, Transparent Pricing</h2>
            <p className="section-subtitle mx-auto">
              Start free, upgrade as you grow. No hidden fees.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`glass-card p-6 relative ${
                  plan.popular ? 'border-primary ring-2 ring-primary/20' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">
                      <Star className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.popular ? 'hero' : 'outline'}
                  className="w-full"
                  asChild
                >
                  <Link to="/auth?mode=signup">{plan.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Frequently Asked Questions</h2>
            <p className="section-subtitle mx-auto">
              Got questions? We've got answers.
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="glass-card px-6 border-none"
                >
                  <AccordionTrigger className="text-left hover:no-underline">
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-primary shrink-0" />
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pl-8">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-card p-12 text-center relative overflow-hidden">
            <div className="hero-glow" />
            <h2 className="section-title mb-4 relative">Ready to Validate Your Startup?</h2>
            <p className="section-subtitle mx-auto mb-8 relative">
              Join thousands of founders who've used our platform to secure funding and build better businesses.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative">
              <Button variant="hero" size="xl" asChild>
                <Link to="/auth?mode=signup">
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/contact">
                  <Mail className="w-4 h-4" />
                  Contact Sales
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
