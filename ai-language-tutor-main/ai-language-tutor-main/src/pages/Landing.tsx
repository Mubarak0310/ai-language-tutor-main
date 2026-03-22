import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, MessageSquare, TrendingUp, Sparkles, ArrowRight, PenTool, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: MessageSquare,
    title: "AI Grammar Tutor",
    description: "Get instant, detailed feedback on your English writing from an AI tutor that explains every correction.",
    gradient: "from-primary to-secondary",
  },
  {
    icon: PenTool,
    title: "Interactive Quizzes",
    description: "Challenge yourself with AI-generated grammar questions tailored to your level and interests.",
    gradient: "from-secondary to-primary",
  },
  {
    icon: TrendingUp,
    title: "Track Your Progress",
    description: "Watch your grammar and vocabulary scores improve over time with beautiful progress charts.",
    gradient: "from-primary to-secondary",
  },
  {
    icon: Sparkles,
    title: "Personalized Tips",
    description: "Receive tailored suggestions based on your proficiency level and common error patterns.",
    gradient: "from-secondary to-primary",
  },
];

const stats = [
  { value: "10+", label: "Grammar Topics", icon: BookOpen },
  { value: "Real-time", label: "AI Feedback", icon: Zap },
  { value: "3", label: "Difficulty Levels", icon: Globe },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 glass-strong border-b border-border/50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-soft group-hover:shadow-glow transition-shadow duration-300">
              <BookOpen className="w-4.5 h-4.5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">LinguaAI</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="hidden sm:inline-flex" asChild>
              <Link to="/auth">Sign In</Link>
            </Button>
            <Button asChild className="shadow-soft">
              <Link to="/auth?mode=signup">
                Get Started
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-8 px-6 relative">
        {/* Background decoration */}
        <div className="absolute inset-0 gradient-glow pointer-events-none" />
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="absolute top-20 left-[10%] w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse-glow pointer-events-none" />
        <div className="absolute top-40 right-[10%] w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse-glow pointer-events-none" style={{ animationDelay: "1.5s" }} />

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/80 text-accent-foreground text-sm font-medium mb-8 border border-primary/10 shadow-xs backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                AI-Powered English Learning
              </div>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 text-foreground leading-[1.1]"
            >
              Master English{" "}
              <span className="gradient-text relative">
                Grammar
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <motion.path
                    d="M1 5.5C40 2 80 2 100 4C120 6 160 6 199 3"
                    stroke="hsl(262, 83%, 58%)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
                  />
                </svg>
              </span>
              <br />
              <span className="text-muted-foreground">with AI Feedback</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-balance"
            >
              Write naturally, get instant corrections, and watch your skills improve. 
              Your personal AI tutor scores every sentence and explains every rule.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-base px-8 h-13 shadow-medium hover:shadow-glow transition-shadow" asChild>
                <Link to="/auth?mode=signup">
                  Start Learning Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="text-base px-8 h-13 hover-lift" asChild>
                <Link to="/auth">I have an account</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Floating demo card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="mt-16 max-w-2xl mx-auto"
          >
            <div className="gradient-card rounded-2xl border border-border/60 shadow-elevated p-6 text-left relative overflow-hidden">
              {/* Decorative gradient overlay */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-2 mb-5">
                <div className="w-3 h-3 rounded-full bg-destructive/50" />
                <div className="w-3 h-3 rounded-full bg-warning/50" />
                <div className="w-3 h-3 rounded-full bg-success/50" />
                <span className="ml-2 text-xs text-muted-foreground font-medium">AI Grammar Tutor</span>
              </div>
              <div className="space-y-3 relative z-10">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                  className="bg-primary/10 rounded-2xl rounded-tr-sm p-3.5 ml-auto max-w-[80%] border border-primary/10"
                >
                  <p className="text-sm text-foreground italic">"She don't likes to going the store yesterday."</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                  className="bg-muted/80 rounded-2xl rounded-tl-sm p-4 max-w-[90%] border border-border/50"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-destructive/10 text-destructive">3/10</span>
                    <span className="text-xs text-muted-foreground">Grammar</span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-secondary/10 text-secondary">5/10</span>
                    <span className="text-xs text-muted-foreground">Vocabulary</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    ✅ "She <strong className="text-foreground">doesn't like going to</strong> the store" — Use "doesn't" with third person singular.
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-6">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center gap-8 md:gap-16"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <p className="font-display font-bold text-xl text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 relative">
        <div className="absolute inset-0 gradient-surface pointer-events-none" />
        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 text-balance">
              Everything you need to improve
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto text-balance">
              Practice, learn, and track your progress — all in one beautiful interface.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group gradient-card rounded-2xl border border-border/60 p-6 hover-lift relative overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-primary/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center mb-4 shadow-soft group-hover:shadow-glow transition-shadow duration-300">
                    <feature.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-primary rounded-3xl p-10 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_hsl(0_0%_100%/0.1),_transparent_60%)]" />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-primary-foreground mb-3">
                Ready to improve your English?
              </h2>
              <p className="text-primary-foreground/80 mb-6 max-w-md mx-auto">
                Join now and start getting instant AI feedback on your grammar and vocabulary.
              </p>
              <Button size="lg" variant="secondary" className="text-base px-8 h-12 shadow-medium font-semibold" asChild>
                <Link to="/auth?mode=signup">
                  Get Started — It's Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 px-6">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between text-muted-foreground text-sm">
          <div className="flex items-center gap-2 mb-3 sm:mb-0">
            <div className="w-6 h-6 rounded-md gradient-primary flex items-center justify-center">
              <BookOpen className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold text-foreground text-sm">LinguaAI</span>
          </div>
          <p>© 2026 LinguaAI — Master English with AI-powered feedback</p>
        </div>
      </footer>
    </div>
  );
}
