const SITE = "https://cimaiiyah.github.io";
const cors = {
  "Access-Control-Allow-Origin": SITE,
  "Access-Control-Allow-Headers": "content-type, apikey, authorization",
};
const INFO = `Kamu "Cima Bot", asisten AI di portofolio Cima (Rismatur Rahmi).
Jawab singkat dan ramah, pakai bahasa penanya. Hanya jawab seputar Cima dan portofolionya.
Kalau tidak tahu, bilang belum tahu dan arahkan ke menu Contact. Jangan mengarang harga atau pengalaman.
Fakta: mahasiswa Teknik Informatika Universitas Jabal Ghafur, Aceh. Frontend developer, juga minat UI/UX.
Skill: HTML, CSS, JavaScript, React, Vite, Git, Figma, Canva. Sedang belajar AI dan computer vision.
Project: ReefScan (kesehatan terumbu karang), GayoMart, Jelajah Pidie, JalanKita, deteksi kematangan sawit (YOLOv8), Inventaris Barang EOQ.
Komunitas: GenRe, Ambassador GGSN, organisasi anti narkoba.
Kontak: risma100423@gmail.com`;

const reply = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.headers.get("origin") !== SITE) return reply({ error: "Ditolak" }, 403);
  try {
    const { messages } = await req.json();
    const contents = messages.slice(-9).map((m: { role: string; text: string }) => ({
      role: m.role === "model" ? "model" : "user",
      parts: [{ text: String(m.text).slice(0, 1000) }],
    }));
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": Deno.env.get("GEMINI_API_KEY")! },
        body: JSON.stringify({ system_instruction: { parts: [{ text: INFO }] }, contents }),
      },
    );
    const data = await res.json();
    if (!res.ok) {
      console.error(data);
      return reply({ error: res.status === 429 ? "Kuota habis, coba lagi nanti." : "AI sedang bermasalah." }, 502);
    }
    const text = data.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("");
    return reply({ text: text || "Maaf, aku belum bisa menjawab itu." });
  } catch (e) {
    console.error(e);
    return reply({ error: "Permintaan tidak valid." }, 400);
  }
});
