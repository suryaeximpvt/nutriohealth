import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, User, ArrowRight, Loader2 } from "lucide-react";
import { VellynLogo } from "@/components/VellynLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import authArt from "@/assets/auth-art.jpg";
import { Checkbox } from "@/components/ui/checkbox";
import { recordInitialConsent } from "@/hooks/useConsent";
import { HEALTH_CONSENT_SUMMARY } from "@/lib/legal";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(() => new URLSearchParams(window.location.search).get("mode") !== "signup");
  const [isForgot, setIsForgot] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [isAdult, setIsAdult] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [healthConsent, setHealthConsent] = useState(false);
  const navigate = useNavigate();

  const nextParam = new URLSearchParams(window.location.search).get("next");
  const nextPath = nextParam && /^\/(?!\/)/.test(nextParam) ? nextParam : "/";

  useEffect(() => {
    const goNext = () => {
      if (nextPath === "/") navigate("/");
      else window.location.href = nextPath;
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        goNext();
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        goNext();
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate, nextPath]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isForgot) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast.success("If that email has an account, a reset link is on its way.");
        setIsForgot(false);
      } else if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        toast.success("Welcome back!");
      } else {
        if (!isAdult || !acceptTerms || !healthConsent) {
          toast.error("Please confirm your age and both consents to create an account.");
          setLoading(false);
          return;
        }
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: {
              full_name: fullName,
            },
          },
        });
        if (error) throw error;
        // Record the consent that was actually ticked. If the session is not
        // available yet (email confirmation), the in-app consent gate asks again.
        if (data.session && data.user) {
          try {
            await recordInitialConsent(data.user.id, true);
          } catch (consentError) {
            console.error("Could not record consent:", consentError);
          }
        }
        toast.success("Account created! You're now logged in.");
      }
    } catch (error: any) {
      console.error("Auth error:", error);
      if (error.message.includes("already registered")) {
        toast.error("This email is already registered. Please log in instead.");
      } else if (error.message.includes("Invalid login credentials")) {
        toast.error("Invalid email or password. Please try again.");
      } else {
        toast.error(error.message || "An error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-5 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="flex items-center justify-center mb-5">
          <VellynLogo className="h-16 w-auto" />
        </div>

        {/* Illustration */}
        <div className="relative mb-7 aspect-[16/9] rounded-2xl bg-primary/5 border border-border/70 overflow-hidden shadow-card">
          <img
            src={authArt}
            alt="Healthy bowl of greens, avocado, berries, water and a dumbbell"
            width={1024}
            height={640}
            className="w-full h-full object-cover"
          />
        </div>


        {/* Title */}
        <div className="text-center mb-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Nutrition that adapts to you</p>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {isForgot
              ? "Reset your password"
              : isLogin
                ? "Welcome back to Vellyn"
                : "Meet your everyday nutrition coach"}
          </h1>
          <p className="text-muted-foreground">
            {isForgot
              ? "Enter your email and we'll send you a link to set a new password."
              : isLogin
                ? "Pick up where you left off."
                : "Build healthier habits around the food you already enjoy."}
          </p>
        </div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl bg-card p-5 shadow-soft border border-border/60"
        >
          {!isLogin && !isForgot && (
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Alex Smith"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="pl-10 h-12 rounded-xl bg-background"
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12 rounded-xl bg-background"
                required
              />
            </div>
          </div>

          {!isForgot && (
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-12 rounded-xl bg-background"
                  required
                  minLength={6}
                />
              </div>
            </div>
          )}

          {isLogin && !isForgot && (
            <div className="text-right -mt-1">
              <button
                type="button"
                onClick={() => setIsForgot(true)}
                className="text-sm text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>
          )}

          {!isLogin && !isForgot && (
            <div className="space-y-3 pt-1 text-sm">
              <label className="flex gap-3 items-start">
                <Checkbox
                  checked={isAdult}
                  onCheckedChange={(v) => setIsAdult(v === true)}
                  className="mt-0.5"
                  aria-label="I confirm I am 18 or over"
                />
                <span className="text-foreground">
                  I confirm I am 18 or over. Vellyn is currently for adults only.
                </span>
              </label>

              <label className="flex gap-3 items-start">
                <Checkbox
                  checked={acceptTerms}
                  onCheckedChange={(v) => setAcceptTerms(v === true)}
                  className="mt-0.5"
                  aria-label="I agree to the Terms of Use and have read the Privacy Notice"
                />
                <span className="text-foreground">
                  I agree to the{" "}
                  <Link to="/terms" className="text-primary underline">
                    Terms of Use
                  </Link>{" "}
                  and have read the{" "}
                  <Link to="/privacy" className="text-primary underline">
                    Privacy Notice
                  </Link>
                  .
                </span>
              </label>

              <div className="rounded-xl border border-border bg-muted/40 p-3 space-y-2">
                <label className="flex gap-3 items-start">
                  <Checkbox
                    checked={healthConsent}
                    onCheckedChange={(v) => setHealthConsent(v === true)}
                    className="mt-0.5"
                    aria-label="Consent to processing health-adjacent data for nutrition personalisation"
                  />
                  <span className="text-foreground">{HEALTH_CONSENT_SUMMARY}</span>
                </label>
                <p className="text-xs text-muted-foreground">
                  This explicit consent is separate from the Terms of Use. You can withdraw it at
                  any time in Settings → Privacy &amp; Security.
                </p>
              </div>
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-12 rounded-xl shadow-card"
            size="lg"
            disabled={loading || (!isLogin && !isForgot && (!isAdult || !acceptTerms || !healthConsent))}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                {isForgot ? "Send reset link" : isLogin ? "Log in" : "Create account"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </motion.form>

        {/* Toggle */}
        <div className="text-center mt-6">
          <button
            type="button"
            onClick={() => {
              if (isForgot) setIsForgot(false);
              else setIsLogin(!isLogin);
            }}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {isForgot
              ? "Back to log in"
              : isLogin
                ? "Don't have an account? Sign up"
                : "Already have an account? Log in"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;