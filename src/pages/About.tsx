import { Link } from "react-router-dom";
import { ArrowRight, Camera, Mic, Sprout } from "lucide-react";
import { VellynLogo } from "@/components/VellynLogo";
import { Button } from "@/components/ui/button";

const About = () => (
  <div className="min-h-screen bg-background text-foreground">
    <header className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
      <Link to="/about" aria-label="About Vellyn" className="flex items-center gap-2">
        <VellynLogo className="h-10 w-10 object-contain" />
        <span className="text-xl font-bold">Vellyn</span>
      </Link>
      <Button asChild variant="ghost"><Link to="/auth">Log in</Link></Button>
    </header>

    <main className="mx-auto max-w-2xl px-6">
      <section className="border-b border-border py-8 sm:py-12">
        <VellynLogo className="mb-4 h-20 w-20 object-contain" />
        <h1 className="text-3xl font-bold">About Vellyn</h1>
        <p className="mt-2 text-xl font-semibold text-primary">Nutrition That Adapts to You</p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          Real life doesn’t follow a meal plan. Vellyn first learns what you actually
          eat, then helps you find small, realistic changes that fit your routine.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link to="/auth?mode=signup">Create your account <ArrowRight aria-hidden="true" /></Link>
        </Button>
        <p className="mt-3 text-xs text-muted-foreground">For adults aged 18 and over.</p>
      </section>

      <section className="space-y-8 py-8">
        <h2 className="text-2xl font-bold">Start with the food you already eat</h2>
        <div className="flex gap-4">
          <Camera className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-semibold">Log a photo</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Take a food photo or choose one from your gallery. Vellyn uses AI to
              identify foods and estimate nutrition. Review the result, correct it
              if needed, and confirm before it is saved to your diary.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <Mic className="mt-1 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-semibold">Tell Vellyn what you ate</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Describe your meal in your own words. Voice input is transcribed and
              turned into a meal draft for you to check and confirm. You can also
              type or log food manually when speaking isn’t convenient.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <Sprout className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-semibold">Guidance that considers your day</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              With your consent, Vellyn uses your food logs, goals, preferences and
              routines to personalise nutrition suggestions. Ask Vellyn questions,
              review your eating patterns and explore practical next steps—not a
              demand to change everything at once.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-8">
        <h2 className="text-xl font-bold">Your choices matter</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Personalised guidance uses health-adjacent information and requires
          separate consent. You can withdraw that consent in Privacy &amp; Security.
          Read our <Link className="text-primary underline" to="/privacy">Privacy Notice</Link>{" "}
          and <Link className="text-primary underline" to="/terms">Terms of Use</Link> before joining.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          AI food recognition and nutrition figures are estimates and can be wrong,
          including about ingredients and portions. Vellyn offers general wellness
          and nutrition guidance, not medical advice, diagnosis or treatment.
        </p>
      </section>
    </main>
    <footer className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-4 border-t border-border px-6 py-6 text-sm text-muted-foreground">
      <span>Vellyn · Nutrition That Adapts to You</span>
      <Button asChild variant="link"><Link to="/auth?mode=signup">Sign up <ArrowRight aria-hidden="true" /></Link></Button>
    </footer>
  </div>
);

export default About;