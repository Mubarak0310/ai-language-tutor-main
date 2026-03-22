import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2, XCircle, RotateCcw, Sparkles, Trophy, ChevronRight, Zap, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const TOPICS = [
  { label: "Mixed", value: "", emoji: "🎯" },
  { label: "Tenses", value: "verb tenses", emoji: "⏰" },
  { label: "Articles", value: "articles (a, an, the)", emoji: "📝" },
  { label: "Prepositions", value: "prepositions", emoji: "📍" },
  { label: "Conditionals", value: "conditional sentences", emoji: "🔀" },
  { label: "Subject-Verb", value: "subject-verb agreement", emoji: "🤝" },
];

const DIFFICULTIES = [
  { label: "Beginner", emoji: "🌱", desc: "Basic rules" },
  { label: "Intermediate", emoji: "📚", desc: "Common patterns" },
  { label: "Advanced", emoji: "🎓", desc: "Complex grammar" },
];

export default function GrammarQuiz() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [topic, setTopic] = useState("");
  const [started, setStarted] = useState(false);
  const { toast } = useToast();

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    setStarted(true);
    setQuestions([]);
    setCurrentIndex(0);
    setScore(0);
    setQuizComplete(false);
    setSelectedAnswer(null);
    setShowResult(false);

    const localKey = import.meta.env.VITE_GROQ_API_KEY;

    try {
      let parsedQuestions: QuizQuestion[];

      if (localKey) {
        // Local mode: call Groq directly
        const topicText = topic ? ` focusing on ${topic}` : "";
        const prompt = `Generate exactly 5 English grammar multiple-choice questions at ${difficulty} level${topicText}. Return ONLY a valid JSON array, no markdown, no extra text. Format: [{"question":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}]`;

        const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localKey}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              { role: "system", content: "You are an English grammar quiz generator. Always respond with valid JSON only, no markdown, no extra text." },
              { role: "user", content: prompt },
            ],
            temperature: 0.7,
          }),
        });

        if (!resp.ok) {
          const err = await resp.json().catch(() => ({}));
          throw new Error(err.error?.message || "Failed to generate quiz");
        }

        const data = await resp.json();
        const raw = data.choices?.[0]?.message?.content || "";
        const jsonStr = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
        parsedQuestions = JSON.parse(jsonStr);
      } else {
        // Preview/deployed mode: use edge function
        const resp = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-quiz`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
            },
            body: JSON.stringify({ difficulty, topic }),
          }
        );

        if (!resp.ok) {
          const err = await resp.json().catch(() => ({}));
          throw new Error(err.error || "Failed to generate quiz");
        }

        const data = await resp.json();
        parsedQuestions = data.questions;
      }

      if (!Array.isArray(parsedQuestions) || parsedQuestions.length === 0) {
        throw new Error("No questions generated");
      }
      setQuestions(parsedQuestions);
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
      setStarted(false);
    } finally {
      setLoading(false);
    }
  }, [difficulty, topic, toast]);

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    if (index === questions[currentIndex].correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex + 1 >= questions.length) {
      setQuizComplete(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  // Setup screen
  if (!started || (started && !loading && questions.length === 0 && !quizComplete)) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center overflow-y-auto scrollbar-thin">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm"
        >
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-5 mx-auto shadow-glow">
            <Target className="w-8 h-8 text-primary-foreground" />
          </div>
          <h3 className="font-display font-bold text-xl text-foreground mb-1">Grammar Quiz</h3>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto mb-8">
            Test your skills with AI-generated questions tailored to your level
          </p>

          {/* Difficulty */}
          <div className="mb-5">
            <p className="text-xs font-semibold text-muted-foreground mb-2.5 uppercase tracking-wider">Difficulty</p>
            <div className="flex gap-2">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d.label}
                  onClick={() => setDifficulty(d.label)}
                  className={`flex-1 py-3 px-3 rounded-xl text-sm font-medium transition-all border-2 ${
                    difficulty === d.label
                      ? "gradient-primary text-primary-foreground shadow-soft border-transparent"
                      : "bg-muted/50 text-muted-foreground hover:text-foreground border-border/40 hover:border-primary/20"
                  }`}
                >
                  <span className="text-lg block mb-0.5">{d.emoji}</span>
                  <span className="block text-xs">{d.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Topic */}
          <div className="mb-8">
            <p className="text-xs font-semibold text-muted-foreground mb-2.5 uppercase tracking-wider">Topic</p>
            <div className="grid grid-cols-3 gap-2">
              {TOPICS.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTopic(t.value)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-medium transition-all border-2 ${
                    topic === t.value
                      ? "gradient-primary text-primary-foreground shadow-soft border-transparent"
                      : "bg-muted/50 text-muted-foreground hover:text-foreground border-border/40 hover:border-primary/20"
                  }`}
                >
                  <span className="block text-base mb-0.5">{t.emoji}</span>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <Button onClick={fetchQuestions} className="w-full h-12 text-base shadow-medium">
            <Zap className="w-4 h-4 mr-2" />
            Generate Quiz
          </Button>
        </motion.div>
      </div>
    );
  }

  // Loading
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-4 shadow-glow animate-bounce-soft">
          <Sparkles className="w-7 h-7 text-primary-foreground" />
        </div>
        <p className="text-foreground font-display font-semibold mb-1">Crafting questions...</p>
        <p className="text-muted-foreground text-sm">Tailored to {difficulty.toLowerCase()} level</p>
      </div>
    );
  }

  // Quiz complete
  if (quizComplete) {
    const percentage = Math.round((score / questions.length) * 100);
    const emoji = percentage >= 80 ? "🎉" : percentage >= 50 ? "👍" : "💪";
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-full p-6 text-center"
      >
        <div className="text-5xl mb-4">{emoji}</div>
        <div className="w-20 h-20 rounded-3xl gradient-primary flex items-center justify-center mb-5 shadow-glow">
          <Trophy className="w-10 h-10 text-primary-foreground" />
        </div>
        <h3 className="font-display font-bold text-2xl text-foreground mb-2">Quiz Complete!</h3>
        <p className="text-3xl font-display font-bold gradient-text mb-1">{score}/{questions.length}</p>
        <p className="text-muted-foreground mb-5 text-sm">{percentage}% correct</p>

        <div className="w-full max-w-xs bg-muted/50 rounded-full h-3.5 mb-6 overflow-hidden border border-border/40">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="h-full rounded-full gradient-primary"
          />
        </div>

        <p className="text-sm text-muted-foreground mb-8 max-w-xs">
          {percentage >= 80
            ? "Excellent work! Your grammar skills are impressive!"
            : percentage >= 50
            ? "Good effort! Keep practicing to master these rules!"
            : "Keep going! Every practice session makes you better!"}
        </p>
        <div className="flex gap-3">
          <Button onClick={fetchQuestions} className="shadow-soft">
            <RotateCcw className="w-4 h-4 mr-2" />
            New Quiz
          </Button>
          <Button variant="outline" onClick={() => { setStarted(false); setQuizComplete(false); }}>
            Change Settings
          </Button>
        </div>
      </motion.div>
    );
  }

  // Question view
  const q = questions[currentIndex];

  return (
    <div className="flex flex-col h-full p-5">
      {/* Progress header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex gap-1 flex-1">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                i < currentIndex
                  ? "gradient-primary"
                  : i === currentIndex
                  ? "bg-primary/40"
                  : "bg-muted"
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-bold text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-lg">
          {currentIndex + 1}/{questions.length}
        </span>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col overflow-y-auto scrollbar-thin"
        >
          <div className="bg-accent/30 rounded-xl p-4 mb-5 border border-primary/5">
            <h3 className="font-display font-semibold text-foreground text-base leading-relaxed">
              {q.question}
            </h3>
          </div>

          <div className="space-y-2.5 flex-1">
            {q.options.map((option, i) => {
              const isCorrect = showResult && i === q.correctIndex;
              const isWrong = showResult && i === selectedAnswer && i !== q.correctIndex;
              const isInactive = showResult && !isCorrect && !isWrong;

              return (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleAnswer(i)}
                  disabled={showResult}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all text-sm font-medium flex items-center gap-3 ${
                    isCorrect
                      ? "bg-success/10 border-success/40 text-foreground"
                      : isWrong
                      ? "bg-destructive/10 border-destructive/40 text-foreground"
                      : isInactive
                      ? "bg-muted/30 text-muted-foreground border-transparent opacity-40"
                      : "bg-muted/40 hover:bg-accent/40 text-foreground border-border/30 hover:border-primary/20 cursor-pointer"
                  }`}
                >
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    isCorrect
                      ? "bg-success/20 text-success"
                      : isWrong
                      ? "bg-destructive/20 text-destructive"
                      : "bg-background/80 text-muted-foreground"
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {isCorrect && <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />}
                  {isWrong && <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />}
                </motion.button>
              );
            })}
          </div>

          {/* Explanation */}
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 rounded-xl bg-accent/40 border border-primary/10"
            >
              <p className="text-sm text-foreground leading-relaxed">
                <span className="font-semibold text-primary">💡 Explanation:</span> {q.explanation}
              </p>
            </motion.div>
          )}

          {/* Next button */}
          {showResult && (
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
              <Button onClick={nextQuestion} className="w-full h-11 shadow-soft">
                {currentIndex + 1 >= questions.length ? "See Results" : "Next Question"}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
