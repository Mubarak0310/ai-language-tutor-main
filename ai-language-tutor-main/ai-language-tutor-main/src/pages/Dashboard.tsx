import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { BookOpen, LogOut, MessageSquare, TrendingUp, PenTool, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ChatInterface from "@/components/ChatInterface";
import ProgressChart from "@/components/ProgressChart";
import GrammarQuiz from "@/components/GrammarQuiz";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  if (loading || !user) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col relative">
      {/* Subtle mesh background */}
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-50" />

      {/* Header */}
      <header className="border-b border-border/50 glass-strong sticky top-0 z-50">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-xs">
              <BookOpen className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground">LinguaAI</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 mr-1">
              <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                {user.displayName.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium text-foreground">{user.displayName}</span>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-accent/80 text-accent-foreground font-medium border border-primary/10">
              <Sparkles className="w-3 h-3 inline mr-1" />
              {user.proficiencyLevel}
            </span>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" onClick={() => { signOut(); navigate("/"); }}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 container mx-auto px-4 py-6 max-w-4xl relative z-10">
        <Tabs defaultValue="practice" className="h-full flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <TabsList className="w-full max-w-md mx-auto mb-5 h-11 bg-muted/60 backdrop-blur-sm border border-border/40 p-1 rounded-xl">
              <TabsTrigger value="practice" className="flex-1 gap-1.5 rounded-lg text-sm data-[state=active]:shadow-soft">
                <MessageSquare className="w-3.5 h-3.5" /> Chat
              </TabsTrigger>
              <TabsTrigger value="quiz" className="flex-1 gap-1.5 rounded-lg text-sm data-[state=active]:shadow-soft">
                <PenTool className="w-3.5 h-3.5" /> Quiz
              </TabsTrigger>
              <TabsTrigger value="progress" className="flex-1 gap-1.5 rounded-lg text-sm data-[state=active]:shadow-soft">
                <TrendingUp className="w-3.5 h-3.5" /> Progress
              </TabsTrigger>
            </TabsList>
          </motion.div>

          <TabsContent value="practice" className="flex-1 min-h-0 animate-fade-in">
            <div className="gradient-card rounded-2xl border border-border/60 shadow-elevated h-[calc(100vh-200px)] flex flex-col overflow-hidden">
              <ChatInterface />
            </div>
          </TabsContent>
          <TabsContent value="quiz" className="flex-1 min-h-0 animate-fade-in">
            <div className="gradient-card rounded-2xl border border-border/60 shadow-elevated h-[calc(100vh-200px)] flex flex-col overflow-hidden">
              <GrammarQuiz />
            </div>
          </TabsContent>
          <TabsContent value="progress" className="animate-fade-in">
            <div className="gradient-card rounded-2xl border border-border/60 shadow-elevated p-6">
              <div className="flex items-center gap-3 mb-1">
                <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-xs">
                  <TrendingUp className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="font-display font-semibold text-lg text-foreground">Learning Journey</h2>
                  <p className="text-sm text-muted-foreground">Your scores over the last 7 days</p>
                </div>
              </div>
              <div className="mt-6">
                <ProgressChart />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
