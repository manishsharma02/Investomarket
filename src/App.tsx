import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AuthPage from "./pages/auth/AuthPage";
import VerifyEmail from "./pages/auth/VerifyEmail";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Discover from "./pages/Discover";
import StartupDetail from "./pages/StartupDetail";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Security from "./pages/Security";
import Settings from "./pages/Settings";

// Founder Pages
import FounderDashboard from "./pages/founder/Dashboard";
import FounderRequests from "./pages/founder/Requests";
import CreateStartup from "./pages/founder/CreateStartup";
import EditStartup from "./pages/founder/EditStartup";

// Investor Pages
import InvestorDashboard from "./pages/investor/Dashboard";
import InvestorFavorites from "./pages/investor/Favorites";
import InvestorRequests from "./pages/investor/Requests";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminStartups from "./pages/admin/Startups";
import AdminMessages from "./pages/admin/Messages";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/security" element={<Security />} />
            
            {/* Auth Pages */}
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            
            {/* Discover */}
            <Route path="/discover" element={<Discover />} />
            <Route path="/startup/:id" element={<StartupDetail />} />
            
            {/* Settings */}
            <Route path="/settings" element={<Settings />} />
            
            {/* Founder Routes */}
            <Route path="/founder/dashboard" element={<FounderDashboard />} />
            <Route path="/founder/requests" element={<FounderRequests />} />
            <Route path="/founder/startup/new" element={<CreateStartup />} />
            <Route path="/founder/startup/:id/edit" element={<EditStartup />} />
            
            {/* Investor Routes */}
            <Route path="/investor/dashboard" element={<InvestorDashboard />} />
            <Route path="/investor/favorites" element={<InvestorFavorites />} />
            <Route path="/investor/requests" element={<InvestorRequests />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/startups" element={<AdminStartups />} />
            <Route path="/admin/messages" element={<AdminMessages />} />
            
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
