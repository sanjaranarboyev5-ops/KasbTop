import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Bot, Send, ShieldCheck, Sparkles, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getProfessionBySlug } from '../data/professions';
import {
  AI_DAILY_LIMIT,
  countTodayUserMessages,
  getLocalChatHistory,
  sendAiAdvisorMessage,
  type AiChatMessage,
} from '../lib/aiAdvisorService';
import { isSupabaseConfigured } from '../lib/supabase';

const QUICK_PROMPTS = [
  "Tish doktori bo'lmoqchiman",
  'Dasturchi bo‘lish uchun qaysi fanlar kerak?',
  'Grafik dizayner bo‘lishning qiyinchiliklari nima?',
  'Qaysi kasb menga mosligini qanday bilaman?',
];

export function AiAdvisorPage() {
  const { user, profile } = useAuth();
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!user) return;
    setMessages(getLocalChatHistory(user.id));
  }, [user]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const usedToday = countTodayUserMessages(messages);
  const remaining = Math.max(0, AI_DAILY_LIMIT - usedToday);

  const handleSend = async (text: string) => {
    if (!user || sending) return;
    setError(null);
    setSending(true);
    const res = await sendAiAdvisorMessage({
      userId: user.id,
      firstName: profile?.first_name,
      message: text,
    });
    setSending(false);

    if (res.error) {
      setError(res.error);
      return;
    }

    if (res.userMessage && res.assistantMessage) {
      setMessages((prev) => [...prev, res.userMessage!, res.assistantMessage!]);
      setInput('');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleSend(input);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4 animate-fade-in-up">
      {/* Sarlavha va xavfsizlik/limit ko'rsatkichi */}
      <div className="kasb-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-[#6C4CF1] text-white flex items-center justify-center shrink-0">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-lg sm:text-xl font-bold flex items-center gap-2">
              KasbTop AI Maslahatchi
              <span className="px-2 py-0.5 rounded-full bg-[#6C4CF1]/12 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-[10px] font-bold">
                {isSupabaseConfigured ? 'Edge AI' : 'Baza rejimi'}
              </span>
            </h1>
            <p className="text-xs text-[#1C1B29]/70 dark:text-white/70 flex items-center gap-1 mt-0.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
              Telefon va familiyangiz AI ga yuborilmaydi
            </p>
          </div>
        </div>

        <div className="px-3.5 py-2 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/10 dark:border-white/12 text-xs font-bold shrink-0">
          Bugungi limit: <span className="text-[#6C4CF1] dark:text-[#A594FF]">{remaining}</span> /{' '}
          {AI_DAILY_LIMIT}
        </div>
      </div>

      {/* Tayyor savol tugmalari */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={sending || remaining === 0}
            onClick={() => handleSend(prompt)}
            className="min-h-[42px] px-3.5 rounded-full bg-white dark:bg-[#1B1928] border border-[#1C1B29]/12 dark:border-white/15 hover:border-[#6C4CF1] text-xs font-bold whitespace-nowrap cursor-pointer transition-colors disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat oynasi */}
      <div className="kasb-card p-4 sm:p-5 min-h-[360px] max-h-[55vh] overflow-y-auto space-y-4">
        {messages.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <Sparkles className="h-8 w-8 text-[#6C4CF1] dark:text-[#A594FF] mx-auto" />
            <p className="font-display text-base font-bold">
              Salom, {profile?.first_name ?? "Do'stim"}! Savolingizni yozing
            </p>
            <p className="text-xs sm:text-sm text-[#1C1B29]/65 dark:text-white/65 max-w-md mx-auto">
              Yuqoridagi tayyor savollardan birini bosing yoki o&apos;zingiz qiziqqan kasb haqida
              so&apos;rang (masalan: &ldquo;Tish doktori bo&apos;lmoqchiman&rdquo;).
            </p>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.role === 'user';
            const suggestedProf = msg.suggestedProfessionSlug
              ? getProfessionBySlug(msg.suggestedProfessionSlug)
              : undefined;

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isUser
                      ? 'bg-[#1C1B29] dark:bg-white text-white dark:text-[#1C1B29]'
                      : 'bg-[#6C4CF1] text-white'
                  }`}
                >
                  {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    isUser
                      ? 'bg-[#6C4CF1] text-white'
                      : 'bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/8 dark:border-white/10'
                  }`}
                >
                  {msg.content}

                  {suggestedProf && (
                    <div className="mt-3 pt-2.5 border-t border-[#1C1B29]/10 dark:border-white/10 flex flex-wrap gap-2">
                      <Link
                        to={`/sinov/${suggestedProf.slug}`}
                        className="min-h-[40px] px-3.5 rounded-xl bg-[#6C4CF1] text-white text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        {suggestedProf.title_uz} sinoviga o&apos;tish
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to={`/kasblar/${suggestedProf.slug}`}
                        className="min-h-[40px] px-3.5 rounded-xl bg-white dark:bg-[#1B1928] border border-[#1C1B29]/12 dark:border-white/15 text-xs font-bold inline-flex items-center"
                      >
                        Kasb sahifasi
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
        <div ref={endRef} />
      </div>

      {error && (
        <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/35 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      {/* Xabar yuborish formasi */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          disabled={sending || remaining === 0}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Kasb yoki fan haqida savol yozing..."
          className="kasb-input flex-1"
        />
        <button
          type="submit"
          disabled={sending || !input.trim() || remaining === 0}
          className="kasb-btn px-5 bg-[#6C4CF1] hover:bg-[#5939DF] text-white shrink-0"
          aria-label="Yuborish"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Yuborish</span>
        </button>
      </form>
    </div>
  );
}
