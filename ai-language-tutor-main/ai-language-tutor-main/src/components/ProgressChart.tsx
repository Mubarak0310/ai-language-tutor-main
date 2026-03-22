import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { TrendingUp, Sparkles } from "lucide-react";
import { format, subDays } from "date-fns";
import { motion } from "framer-motion";

export interface ScoreEntry {
  date: string;
  grammar: number;
  vocabulary: number;
}

const SCORES_KEY = "linguaai_scores";

export function saveScore(grammar: number, vocabulary: number) {
  const today = format(new Date(), "yyyy-MM-dd");
  const existing: ScoreEntry[] = JSON.parse(localStorage.getItem(SCORES_KEY) || "[]");
  const todayIdx = existing.findIndex((e) => e.date === today);
  if (todayIdx >= 0) {
    existing[todayIdx].grammar = Math.round((existing[todayIdx].grammar + grammar) / 2);
    existing[todayIdx].vocabulary = Math.round((existing[todayIdx].vocabulary + vocabulary) / 2);
  } else {
    existing.push({ date: today, grammar, vocabulary });
  }
  localStorage.setItem(SCORES_KEY, JSON.stringify(existing));
}

export default function ProgressChart() {
  const [data, setData] = useState<{ date: string; grammar: number | null; vocabulary: number | null }[]>([]);

  useEffect(() => {
    const scores: ScoreEntry[] = JSON.parse(localStorage.getItem(SCORES_KEY) || "[]");
    const chartData = [];
    for (let i = 6; i >= 0; i--) {
      const d = format(subDays(new Date(), i), "yyyy-MM-dd");
      const dayLabel = format(subDays(new Date(), i), "EEE");
      const entry = scores.find((s) => s.date === d);
      chartData.push({
        date: dayLabel,
        grammar: entry?.grammar ?? null,
        vocabulary: entry?.vocabulary ?? null,
      });
    }
    setData(chartData);
  }, []);

  const hasData = data.some((d) => d.grammar !== null || d.vocabulary !== null);

  if (!hasData) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center h-64 text-center"
      >
        <div className="w-14 h-14 rounded-2xl bg-muted/50 flex items-center justify-center mb-4 border border-border/40">
          <Sparkles className="w-7 h-7 text-muted-foreground/40" />
        </div>
        <p className="text-foreground font-display font-semibold mb-1">No practice data yet</p>
        <p className="text-sm text-muted-foreground max-w-xs">
          Start chatting with the AI tutor to see your grammar and vocabulary scores tracked here!
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <defs>
            <linearGradient id="grammarGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0.15} />
              <stop offset="95%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="vocabGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(220, 70%, 55%)" stopOpacity={0.15} />
              <stop offset="95%" stopColor="hsl(220, 70%, 55%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.5} />
          <XAxis dataKey="date" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 10]} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "0.75rem",
              fontSize: "0.8rem",
              boxShadow: "var(--shadow-medium)",
            }}
          />
          <Area
            type="monotone"
            dataKey="grammar"
            stroke="hsl(262, 83%, 58%)"
            strokeWidth={2.5}
            fill="url(#grammarGradient)"
            dot={{ fill: "hsl(262, 83%, 58%)", r: 4, strokeWidth: 2, stroke: "hsl(var(--card))" }}
            activeDot={{ r: 6, strokeWidth: 2, stroke: "hsl(var(--card))" }}
            name="Grammar"
            connectNulls
          />
          <Area
            type="monotone"
            dataKey="vocabulary"
            stroke="hsl(220, 70%, 55%)"
            strokeWidth={2.5}
            fill="url(#vocabGradient)"
            dot={{ fill: "hsl(220, 70%, 55%)", r: 4, strokeWidth: 2, stroke: "hsl(var(--card))" }}
            activeDot={{ r: 6, strokeWidth: 2, stroke: "hsl(var(--card))" }}
            name="Vocabulary"
            connectNulls
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex items-center justify-center gap-6 mt-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-xs text-muted-foreground">Grammar</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-secondary" />
          <span className="text-xs text-muted-foreground">Vocabulary</span>
        </div>
      </div>
    </motion.div>
  );
}
