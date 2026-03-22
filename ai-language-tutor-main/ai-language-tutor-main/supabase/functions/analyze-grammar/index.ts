import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const GROQ_API_KEY = Deno.env.get("GROQ_API_KEY");
    if (!GROQ_API_KEY) throw new Error("GROQ_API_KEY is not configured");

    const systemPrompt = `You are an expert English language tutor. Your role is to help learners improve their English grammar, vocabulary, and writing skills.

When a user sends you a sentence or paragraph:
1. Identify any grammar errors, spelling mistakes, or awkward phrasing
2. Explain each error clearly and simply
3. Provide the corrected version
4. Give a Grammar Score from 1-10 (10 = perfect)
5. Give a Vocabulary Score from 1-10 (10 = excellent word choice)
6. Suggest ways to improve

Format your response like this:
**Grammar Score: X/10** | **Vocabulary Score: X/10**

**Corrections:**
- [List each correction with explanation]

**Corrected Version:**
[The corrected text]

**Tips:**
- [Helpful tips for improvement]

If the user asks a question about English grammar or vocabulary, answer it clearly with examples. Always be encouraging and supportive. Use simple language in your explanations since the user is learning English.`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const t = await response.text();
      console.error("Groq API error:", response.status, t);
      return new Response(JSON.stringify({ error: `Groq API error: ${response.status}` }), {
        status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("analyze-grammar error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
