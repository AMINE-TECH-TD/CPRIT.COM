// OPTIONNEL — traduction automatique des publications (français -> English + العربية)
// Supabase > Edge Functions > Create a new function, nom EXACT : translate, collez ce code, puis Deploy.
// Supabase > Edge Functions > Secrets : ajoutez GEMINI_API_KEY (clé créée sur Google AI Studio).
// (facultatif) GEMINI_MODEL : nom du modèle Gemini à utiliser ; par défaut gemini-2.5-flash.
// Seule l'équipe IT / le DG connectés peuvent appeler cette fonction.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (o: unknown, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    });
    const { data: ok } = await sb.rpc("is_it");
    if (!ok) return json({ error: "forbidden" }, 403);

    const { title, body, captions } = await req.json();
    if (typeof title !== "string" || typeof body !== "string" || title.length > 300 || body.length > 20000) {
      return json({ error: "bad input" }, 400);
    }
    const caps = Array.isArray(captions) ? captions.slice(0, 12).map((c) => String(c ?? "").slice(0, 600)) : [];

    const key = Deno.env.get("GEMINI_API_KEY");
    if (!key) return json({ error: "not configured" }, 500);
    const model = Deno.env.get("GEMINI_MODEL") ?? "gemini-2.5-flash";

    const prompt =
      "Translate the following French texts into English and into Modern Standard Arabic. " +
      "Keep proper names and acronyms (CPRIT, ICESCO, BEAC...) unchanged. Keep line breaks. " +
      'Return ONLY valid JSON: {"en":{"title":"","body":"","captions":[]},"ar":{"title":"","body":"","captions":[]}}. ' +
      "The captions arrays must have exactly the same length and order as the input captions.\n\nINPUT:\n" +
      JSON.stringify({ title, body, captions: caps });

    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.2 },
      }),
    });
    if (!r.ok) return json({ error: "ai failed", detail: (await r.text()).slice(0, 300) }, 502);
    const g = await r.json();
    const text = g?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    return json(JSON.parse(text));
  } catch (err) {
    return json({ error: "failed", detail: String(err).slice(0, 200) }, 500);
  }
});
