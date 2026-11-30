import React from 'react';
import {
  Bot,
  KeyRound,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  PenTool,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Trash2,
  Volume2,
  HelpCircle,
} from 'lucide-react';
import type { AudioSettings, CefrLevelId } from '../types/curriculum';
import {
  isSpeechRecognitionSupported,
  speakText,
  startSpeechRecognition,
} from '../utils/speech';

type AiProvider = 'gemini' | 'groq' | 'openai-compatible';
type TutorMode = 'chat' | 'essay' | 'grammar';

interface AiConfig {
  provider: AiProvider;
  apiKey: string;
  model: string;
  baseUrl: string;
}

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

interface AiTutorViewProps {
  audioSettings: AudioSettings;
  onGainXp: (xp: number, message?: string) => void;
}

const AI_CONFIG_KEY = 'verbapath_ai_tutor_cfg_v1';

const DEFAULT_CONFIG: AiConfig = {
  provider: 'gemini',
  apiKey: '',
  model: 'gemini-2.5-flash',
  baseUrl: 'https://api.openai.com/v1/chat/completions',
};

function loadAiConfig(): AiConfig {
  if (typeof window === 'undefined') return DEFAULT_CONFIG;
  try {
    const raw = window.localStorage.getItem(AI_CONFIG_KEY);
    if (!raw) return DEFAULT_CONFIG;
    return { ...DEFAULT_CONFIG, ...(JSON.parse(raw) as Partial<AiConfig>) };
  } catch {
    return DEFAULT_CONFIG;
  }
}

async function callByokAi(
  cfg: AiConfig,
  systemPrompt: string,
  history: ChatTurn[]
): Promise<string> {
  if (cfg.provider === 'gemini') {
    if (!cfg.apiKey.trim()) {
      throw new Error('Masukkan Gemini API Key gratis Anda terlebih dahulu (dari aistudio.google.com).');
    }
    const model = cfg.model.trim() || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(cfg.apiKey.trim())}`;

    const contents = history.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.7 },
      }),
    });

    if (!res.ok) {
      const errTxt = await res.text();
      throw new Error(`Gemini API Error (${res.status}): ${errTxt.slice(0, 180)}`);
    }
    const json = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const reply = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!reply) throw new Error('Tidak ada teks jawaban yang dikembalikan Gemini.');
    return reply;
  }

  // Groq or OpenAI-compatible (including local Ollama!)
  const endpoint =
    cfg.provider === 'groq'
      ? 'https://api.groq.com/openai/v1/chat/completions'
      : cfg.baseUrl.trim() || 'https://api.openai.com/v1/chat/completions';

  const model =
    cfg.provider === 'groq'
      ? cfg.model.trim() || 'llama-3.3-70b-versatile'
      : cfg.model.trim() || 'gpt-4o-mini';

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (cfg.apiKey.trim()) {
    headers.Authorization = `Bearer ${cfg.apiKey.trim()}`;
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      temperature: 0.7,
      messages: [
        { role: 'system', content: systemPrompt },
        ...history.map((m) => ({ role: m.role, content: m.content })),
      ],
    }),
  });

  if (!res.ok) {
    const errTxt = await res.text();
    throw new Error(`API Error (${res.status}): ${errTxt.slice(0, 180)}`);
  }
  const json = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const reply = json.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error('Model tidak mengembalikan isi jawaban.');
  return reply;
}

export const AiTutorView: React.FC<AiTutorViewProps> = ({
  audioSettings,
  onGainXp,
}) => {
  const [cfg, setCfg] = React.useState<AiConfig>(() => loadAiConfig());
  const [showSettings, setShowSettings] = React.useState(() => !loadAiConfig().apiKey);
  const [mode, setMode] = React.useState<TutorMode>('chat');
  const [targetCefr, setTargetCefr] = React.useState<CefrLevelId>('A2');
  const [topic, setTopic] = React.useState('Daily Life & Weekend Plans');
  const [autoSpeakReply, setAutoSpeakReply] = React.useState(true);

  // Conversation state
  const [messages, setMessages] = React.useState<ChatTurn[]>([
    {
      role: 'assistant',
      content:
        "Hello! I'm your VerbaPath AI English Coach. Let's practice naturally together!\n\nTo start: What did you do today, or what English goal are you working on this week?\n\n[Tip ID: Anda bisa membalas lewat ketikan atau klik tombol Mikrofon. Kalau belum memasukkan API key gratis, klik tombol 'Coba Mode Demo' dulu!]",
    },
  ]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  // Essay Corrector state
  const [essayInput, setEssayInput] = React.useState('');
  const [essayReview, setEssayReview] = React.useState('');

  // Grammar Q&A state
  const [grammarQ, setGrammarQ] = React.useState('');
  const [grammarA, setGrammarA] = React.useState('');

  // Mic state
  const [recording, setRecording] = React.useState(false);
  const stopMicRef = React.useRef<(() => void) | null>(null);
  const micOk = React.useMemo(() => isSpeechRecognitionSupported(), []);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(cfg));
    }
  }, [cfg]);

  React.useEffect(() => {
    return () => stopMicRef.current?.();
  }, []);

  const handleProviderChange = (provider: AiProvider) => {
    const defaultModel =
      provider === 'gemini'
        ? 'gemini-2.5-flash'
        : provider === 'groq'
        ? 'llama-3.3-70b-versatile'
        : 'llama3.2';
    const defaultUrl =
      provider === 'openai-compatible'
        ? 'http://localhost:11434/v1/chat/completions'
        : cfg.baseUrl;
    setCfg((prev) => ({
      ...prev,
      provider,
      model: defaultModel,
      baseUrl: defaultUrl,
    }));
  };

  const handleSendChat = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    setErrorMsg(null);
    const nextHistory: ChatTurn[] = [...messages, { role: 'user', content: text }];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    const systemPrompt = `You are a warm, expert English tutor coaching an Indonesian learner targeting CEFR level ${targetCefr}. Topic: ${topic}.
Respond in two clear parts:
1. Natural English Reply (2-4 sentences matching CEFR ${targetCefr}, ending with 1 engaging follow-up question).
2. [Koreksi & Saran ID]: Briefly in Bahasa Indonesia, point out any grammar/word-choice mistake in the learner's message (or praise if natural) and suggest 1 more native way to say it.`;

    try {
      const reply = await callByokAi(cfg, systemPrompt, nextHistory.slice(-10));
      setMessages([...nextHistory, { role: 'assistant', content: reply }]);
      onGainXp(15);
      if (autoSpeakReply) {
        const englishOnly = reply.split('[Koreksi')[0].trim();
        if (englishOnly) speakText(englishOnly, audioSettings);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menghubungi AI.');
    } finally {
      setLoading(false);
    }
  };

  const handleRunDemoChat = () => {
    const demoUser = "Yesterday I go to coffee shop and I am agree that study English is very fun.";
    const demoBot =
      "That sounds like a lovely afternoon at the coffee shop! What kind of coffee did you order while studying English?\n\n[Koreksi & Saran ID]: Ada 3 perbaikan kecil yang sangat berguna:\n1. \"Yesterday I go\" → \"Yesterday I went\" (karena sudah lampau, pakai V2).\n2. \"I am agree\" → \"I agree\" (agree sudah kata kerja, tanpa 'am').\n3. \"study English is\" → \"studying English is\" (subjek berupa kegiatan memakai V-ing).\nVersi natural: \"Yesterday I went to a coffee shop, and I agree that studying English is really fun!\"";
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: demoUser },
      { role: 'assistant', content: demoBot },
    ]);
    speakText(demoBot.split('[Koreksi')[0], audioSettings);
  };

  const handleReviewEssay = async () => {
    if (!essayInput.trim() || loading) return;
    setErrorMsg(null);
    setLoading(true);

    const systemPrompt = `You are an IELTS Band 9 Examiner and bilingual Indonesian-English writing coach.
Analyze the user's English writing and respond clearly in structured markdown:
1. **Estimasi Level CEFR & IELTS Band**
2. **Daftar Kesalahan & Penjelasan (Bahasa Indonesia)** — quote each exact mistake and explain why.
3. **Versi Koreksi Rapi (Natural & Akurat)**
4. **Versi Upgrade C1/C2 (Native Executive Rewrite)**`;

    try {
      const res = await callByokAi(cfg, systemPrompt, [
        { role: 'user', content: essayInput.trim() },
      ]);
      setEssayReview(res);
      onGainXp(30, 'Koreksi esai AI selesai (+30 XP)!');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menganalisis esai.');
    } finally {
      setLoading(false);
    }
  };

  const handleAskGrammar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!grammarQ.trim() || loading) return;
    setErrorMsg(null);
    setLoading(true);

    const systemPrompt = `You are a master English linguist explaining English grammar, nuances, idioms, or pronunciation to an Indonesian learner. Answer in clear, friendly Bahasa Indonesia with formulas, 3 natural English example sentences (with Indonesian translations), and 1 common trap to avoid.`;

    try {
      const res = await callByokAi(cfg, systemPrompt, [
        { role: 'user', content: grammarQ.trim() },
      ]);
      setGrammarA(res);
      onGainXp(10);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menjawab pertanyaan.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleMic = () => {
    if (recording) {
      stopMicRef.current?.();
      setRecording(false);
      return;
    }
    setRecording(true);
    const stop = startSpeechRecognition(audioSettings.accent, {
      onResult: ({ transcript }) =>
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript)),
      onError: () => setRecording(false),
      onEnd: () => setRecording(false),
    });
    stopMicRef.current = stop;
  };

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
            Tutor AI Pribadi (Obrolan Bebas &amp; Korektor Esai)
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-[#4B5A53]">
            Berlatih percakapan spontan tanpa batas, koreksi esai/email baris-per-baris layaknya penguji IELTS Band 9, atau tanya grammar bebas. Memakai skema <strong>BYOK (Bring Your Own Key)</strong> — gratis memakai API Key Gemini / Groq pribadi Anda, atau Ollama lokal!
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowSettings((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#0F3D2E] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F3D2E] hover:bg-[#EFECE3]"
        >
          <Settings2 className="h-4 w-4" />
          <span>{cfg.apiKey ? 'Pengaturan API Key (Terpasang)' : 'Atur API Key Gratis'}</span>
        </button>
      </div>

      {/* Collapsible BYOK Settings Panel */}
      {showSettings && (
        <section className="animate-panel rounded-xl border border-[#0F3D2E] bg-[#FAF9F5] p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-[#17211D]">
                <KeyRound className="h-4 w-4 text-[#C8641E]" />
                Konfigurasi AI Pribadi (Tersimpan Lokal di Browser Anda Saja)
              </h2>
              <p className="mt-0.5 text-xs text-[#4B5A53]">
                Kunci API Anda <strong>tidak dikirim ke server mana pun</strong> selain langsung ke penyedia resmi pilihan Anda. Rekomendasi paling mudah &amp; gratis: <strong>Google Gemini API Key</strong> di{' '}
                <a
                  href="https://aistudio.google.com/apikey"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#0F3D2E] underline"
                >
                  aistudio.google.com/apikey
                </a>{' '}
                atau <strong>Groq</strong> di{' '}
                <a
                  href="https://console.groq.com/keys"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#0F3D2E] underline"
                >
                  console.groq.com/keys
                </a>
                .
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F2EC] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#144B37]">
              <ShieldCheck className="h-3.5 w-3.5" /> 100% Client-Side
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label htmlFor="ai-prov" className="text-xs font-semibold text-[#17211D]">
                Penyedia AI
              </label>
              <select
                id="ai-prov"
                value={cfg.provider}
                onChange={(e) => handleProviderChange(e.target.value as AiProvider)}
                className="mt-1 w-full rounded-lg border border-[#C8C0AE] bg-white px-3 py-2 text-xs text-[#17211D]"
              >
                <option value="gemini">Google Gemini (Gratis di AI Studio)</option>
                <option value="groq">Groq Cloud (Super Cepat &amp; Gratis)</option>
                <option value="openai-compatible">OpenAI / OpenRouter / Ollama Lokal</option>
              </select>
            </div>

            <div>
              <label htmlFor="ai-model" className="text-xs font-semibold text-[#17211D]">
                Nama Model
              </label>
              <input
                id="ai-model"
                type="text"
                value={cfg.model}
                onChange={(e) => setCfg((p) => ({ ...p, model: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-[#C8C0AE] bg-white px-3 py-2 font-mono text-xs text-[#17211D]"
              />
            </div>

            <div>
              <label htmlFor="ai-key" className="text-xs font-semibold text-[#17211D]">
                API Key {cfg.provider === 'openai-compatible' ? '(kosongkan jika Ollama lokal)' : ''}
              </label>
              <input
                id="ai-key"
                type="password"
                value={cfg.apiKey}
                onChange={(e) => setCfg((p) => ({ ...p, apiKey: e.target.value }))}
                placeholder="Tempel API Key Anda di sini..."
                className="mt-1 w-full rounded-lg border border-[#C8C0AE] bg-white px-3 py-2 font-mono text-xs text-[#17211D]"
              />
            </div>
          </div>

          {cfg.provider === 'openai-compatible' && (
            <div>
              <label htmlFor="ai-url" className="text-xs font-semibold text-[#17211D]">
                Endpoint Chat Completions URL
              </label>
              <input
                id="ai-url"
                type="text"
                value={cfg.baseUrl}
                onChange={(e) => setCfg((p) => ({ ...p, baseUrl: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-[#C8C0AE] bg-white px-3 py-2 font-mono text-xs text-[#17211D]"
              />
            </div>
          )}
        </section>
      )}

      {/* 3 Coaching Modes */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#DFD9CB] bg-white p-2">
        {[
          { id: 'chat', label: '1. Obrolan Bebas (Suara & Teks)', icon: MessageSquare },
          { id: 'essay', label: '2. Korektor Esai & Email (IELTS Band 9)', icon: PenTool },
          { id: 'grammar', label: '3. Tanya Grammar & Nuansa Bebas', icon: HelpCircle },
        ].map((t) => {
          const Icon = t.icon;
          const active = mode === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as TutorMode)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-[#0F3D2E] text-white'
                  : 'bg-[#F7F5EF] text-[#32423B] hover:bg-[#EAE5D9]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-[#B53227] bg-[#FAE8E6] p-4 text-xs text-[#8F241B]">
          {errorMsg}
        </div>
      )}

      {/* MODE 1: FREE CONVERSATION */}
      {mode === 'chat' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD9CB] bg-white p-4 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-1.5 font-semibold text-[#17211D]">
                Level Tutor:
                <select
                  value={targetCefr}
                  onChange={(e) => setTargetCefr(e.target.value as CefrLevelId)}
                  className="rounded-md border border-[#C8C0AE] bg-[#FAF9F5] px-2 py-1 font-mono"
                >
                  {(['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as CefrLevelId[]).map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-1.5 font-semibold text-[#17211D]">
                Topik:
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="rounded-md border border-[#C8C0AE] bg-[#FAF9F5] px-2 py-1"
                >
                  <option>Daily Life &amp; Weekend Plans</option>
                  <option>Job Interview &amp; Tech Career</option>
                  <option>Travel, Café &amp; Hotel Scenarios</option>
                  <option>IELTS Speaking Practice</option>
                  <option>Free Open Topic</option>
                </select>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-1.5 text-[#4B5A53]">
                <input
                  type="checkbox"
                  checked={autoSpeakReply}
                  onChange={(e) => setAutoSpeakReply(e.target.checked)}
                  className="accent-[#0F3D2E]"
                />
                Bacakan balasan AI otomatis
              </label>
            </div>

            <div className="flex items-center gap-2">
              {!cfg.apiKey && (
                <button
                  type="button"
                  onClick={handleRunDemoChat}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#FAEDE2] px-3 py-1.5 font-semibold text-[#8F3F0C] hover:bg-[#F3D9C2]"
                >
                  <Sparkles className="h-3.5 w-3.5" /> Coba Contoh Demo
                </button>
              )}
              <button
                type="button"
                onClick={() => setMessages(messages.slice(0, 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-[#DFD9CB] px-2.5 py-1.5 text-[#697871] hover:text-[#17211D]"
              >
                <Trash2 className="h-3.5 w-3.5" /> Reset Chat
              </button>
            </div>
          </div>

          {/* Chat Thread */}
          <div className="max-h-[460px] space-y-3 overflow-y-auto rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-5">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl border p-4 ${
                    m.role === 'user'
                      ? 'border-[#0F3D2E] bg-[#0F3D2E] text-[#FAF8F2]'
                      : 'border-[#DFD9CB] bg-white text-[#17211D]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase opacity-80">
                      {m.role === 'assistant' && <Bot className="h-3.5 w-3.5 text-[#C8641E]" />}
                      {m.role === 'user' ? 'Anda' : `Tutor AI (${targetCefr})`}
                    </span>
                    {m.role === 'assistant' && (
                      <button
                        type="button"
                        onClick={() =>
                          speakText(m.content.split('[Koreksi')[0], audioSettings)
                        }
                        aria-label="Putar balasan AI"
                        className="rounded bg-[#EFECE3] p-1 text-[#0F3D2E]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed">
                    {m.content}
                  </p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#697871]">
                <Loader2 className="h-4 w-4 animate-spin" /> Tutor AI sedang mengetik koreksi &amp; balasan...
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSendChat} className="flex flex-wrap gap-2">
            {micOk && (
              <button
                type="button"
                onClick={handleToggleMic}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-xs font-semibold text-white ${
                  recording ? 'bg-[#B53227]' : 'bg-[#C8641E] hover:bg-[#AE5415]'
                }`}
              >
                {recording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {recording ? 'Stop' : 'Bicara'}
              </button>
            )}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ketik kalimat bahasa Inggris Anda di sini (tidak perlu takut salah)..."
              className="flex-1 min-w-56 rounded-xl border border-[#C8C0AE] bg-white px-4 py-3 text-sm text-[#17211D]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F3D2E] px-5 py-3 text-xs font-semibold text-white hover:bg-[#17523F] disabled:opacity-45"
            >
              <Send className="h-4 w-4" /> Kirim
            </button>
          </form>
        </div>
      )}

      {/* MODE 2: ESSAY & EMAIL LINE-BY-LINE CORRECTOR */}
      {mode === 'essay' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[#DFD9CB] bg-white p-5 space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#17211D]">
              Tempel Esai, Paragraf, atau Email Kerja Anda
            </h2>
            <textarea
              rows={11}
              value={essayInput}
              onChange={(e) => setEssayInput(e.target.value)}
              placeholder="Tempel tulisan bahasa Inggris Anda di sini untuk mendapat koreksi grammar mendalam, estimasi Band IELTS, dan versi native rewrite C1/C2..."
              className="w-full rounded-xl border border-[#C8C0AE] bg-[#FAF9F5] p-4 font-serif text-sm leading-relaxed text-[#17211D]"
            />
            <button
              type="button"
              disabled={loading || !essayInput.trim()}
              onClick={handleReviewEssay}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F3D2E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#17523F] disabled:opacity-45"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Koreksi Baris-per-Baris dengan AI
            </button>
          </div>

          <div className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-5">
            <h2 className="font-serif text-xl font-semibold text-[#17211D]">
              Hasil Audit &amp; Versi Native Rewrite
            </h2>
            <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#32423B]">
              {essayReview ||
                'Hasil evaluasi mendalam dari AI (estimasi Band, daftar kesalahan bahasa Indonesia, versi koreksi rapi, dan versi C1/C2) akan tampil di sini.'}
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: FREE GRAMMAR & NUANCE Q&A */}
      {mode === 'grammar' && (
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-6 space-y-4">
          <h2 className="font-serif text-xl font-semibold text-[#17211D]">
            Tanya Apa Saja Soal Grammar, Nuansa Kata &amp; Pelafalan
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {[
              'Apa bedanya "make" vs "do" dan kapan masing-masing dipakai?',
              'Kapan harus pakai "would" vs "could" agar terdengar sopan?',
              'Kenapa orang Inggris sering pakai "Present Perfect" daripada "Simple Past"?',
            ].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setGrammarQ(q)}
                className="rounded-md border border-[#DFD9CB] bg-[#FAF9F5] px-2.5 py-1 text-xs text-[#0F3D2E] hover:border-[#0F3D2E]"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={handleAskGrammar} className="flex flex-wrap gap-2">
            <input
              type="text"
              value={grammarQ}
              onChange={(e) => setGrammarQ(e.target.value)}
              placeholder="Tulis pertanyaan Anda dalam bahasa Indonesia atau Inggris..."
              className="flex-1 min-w-60 rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] px-4 py-2.5 text-sm text-[#17211D]"
            />
            <button
              type="submit"
              disabled={loading || !grammarQ.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#17523F] disabled:opacity-45"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Tanyakan Tutor
            </button>
          </form>

          {grammarA && (
            <div className="animate-panel rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-5 whitespace-pre-line text-sm leading-relaxed text-[#17211D]">
              {grammarA}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
