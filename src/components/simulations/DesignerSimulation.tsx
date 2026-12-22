import { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Sparkles, XCircle } from 'lucide-react';
import { evaluateDesignerPoster, type PosterConfig } from '../../data/deepSimulations';

const PALETTES = [
  { name: 'Binafsha ijod', bgHex: '#6C4CF1', textHex: '#FAF8F5', accentHex: '#FFD166' },
  { name: 'Krem va siyoh', bgHex: '#FAF8F5', textHex: '#1C1B29', accentHex: '#6C4CF1' },
  { name: 'Tungi osmon', bgHex: '#161526', textHex: '#F7F5FF', accentHex: '#38BDF8' },
  { name: 'Quyoshli sariq', bgHex: '#FEF3C7', textHex: '#1C1B29', accentHex: '#E11D48' },
  { name: 'Past kontrast (xato sinovi)', bgHex: '#E5E7EB', textHex: '#CBD5E1', accentHex: '#94A3B8' },
];

export interface SimulationFinishPayload {
  score: number;
  wentWell: string[];
  wasHard: string[];
  draftState: Record<string, unknown>;
}

export function DesignerSimulation({
  initialDraft,
  onComplete,
}: {
  initialDraft?: Record<string, unknown>;
  onComplete: (result: SimulationFinishPayload) => void;
}) {
  const [poster, setPoster] = useState<PosterConfig>(() => ({
    title: (initialDraft?.title as string) ?? 'Kitob yarmarkasi',
    subtitle: (initialDraft?.subtitle as string) ?? 'Minglab qiziqarli kitoblar va mualliflar bilan uchrashuv',
    bgHex: (initialDraft?.bgHex as string) ?? '#FAF8F5',
    textHex: (initialDraft?.textHex as string) ?? '#1C1B29',
    accentHex: (initialDraft?.accentHex as string) ?? '#6C4CF1',
    headingFont: (initialDraft?.headingFont as PosterConfig['headingFont']) ?? 'unbounded',
    bodyFont: (initialDraft?.bodyFont as PosterConfig['bodyFont']) ?? 'manrope',
    layout: (initialDraft?.layout as PosterConfig['layout']) ?? 'center',
    date: (initialDraft?.date as string) ?? '15-may',
    time: (initialDraft?.time as string) ?? '10:00 – 18:00',
    location: (initialDraft?.location as string) ?? 'Yoshlar bog‘i, Toshkent',
  }));

  const evaluation = useMemo(() => evaluateDesignerPoster(poster), [poster]);

  const headingFontStyle =
    poster.headingFont === 'unbounded'
      ? '"Unbounded", sans-serif'
      : poster.headingFont === 'serif'
        ? 'Georgia, serif'
        : '"Manrope", sans-serif';

  const bodyFontStyle =
    poster.bodyFont === 'unbounded'
      ? '"Unbounded", sans-serif'
      : poster.bodyFont === 'mono'
        ? 'monospace'
        : '"Manrope", sans-serif';

  const alignClass =
    poster.layout === 'center'
      ? 'text-center items-center'
      : poster.layout === 'left'
        ? 'text-left items-start'
        : 'text-left items-start border-l-8 pl-5';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Boshqaruv paneli */}
      <div className="lg:col-span-6 kasb-card p-5 space-y-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            Vazifa: &ldquo;Kitob yarmarkasi&rdquo; afisasi
          </span>
          <p className="text-sm text-[#1C1B29]/75 dark:text-white/75">
            Matn, rang, shrift va joylashuvni o&apos;zgartiring — afisa darhol yangilanadi.
          </p>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
            Sarlavha
          </label>
          <input
            type="text"
            value={poster.title}
            onChange={(e) => setPoster((p) => ({ ...p, title: e.target.value }))}
            className="kasb-input w-full"
            placeholder="Masalan: Kitob yarmarkasi"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div>
            <label className="block text-xs font-bold mb-1">Sana</label>
            <input
              type="text"
              value={poster.date}
              onChange={(e) => setPoster((p) => ({ ...p, date: e.target.value }))}
              className="kasb-input w-full text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Vaqt</label>
            <input
              type="text"
              value={poster.time}
              onChange={(e) => setPoster((p) => ({ ...p, time: e.target.value }))}
              className="kasb-input w-full text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Joy</label>
            <input
              type="text"
              value={poster.location}
              onChange={(e) => setPoster((p) => ({ ...p, location: e.target.value }))}
              className="kasb-input w-full text-sm"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-2">Rang palitrasi</p>
          <div className="flex flex-wrap gap-2">
            {PALETTES.map((pal) => {
              const selected = poster.bgHex === pal.bgHex && poster.textHex === pal.textHex;
              return (
                <button
                  key={pal.name}
                  type="button"
                  onClick={() =>
                    setPoster((p) => ({
                      ...p,
                      bgHex: pal.bgHex,
                      textHex: pal.textHex,
                      accentHex: pal.accentHex,
                    }))
                  }
                  className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-all ${
                    selected
                      ? 'border-[#6C4CF1] ring-2 ring-[#6C4CF1]/25 bg-[#6C4CF1]/8'
                      : 'border-[#1C1B29]/12 dark:border-white/15'
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-black/15"
                    style={{ backgroundColor: pal.bgHex }}
                  />
                  {pal.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-1.5">Sarlavha shrifti</p>
            <select
              value={poster.headingFont}
              onChange={(e) =>
                setPoster((p) => ({
                  ...p,
                  headingFont: e.target.value as PosterConfig['headingFont'],
                }))
              }
              className="kasb-input w-full text-sm"
            >
              <option value="unbounded">Unbounded (Zamonaviy)</option>
              <option value="manrope">Manrope (Oddiy)</option>
              <option value="serif">Serif (Klassik)</option>
            </select>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-1.5">Matn shrifti</p>
            <select
              value={poster.bodyFont}
              onChange={(e) =>
                setPoster((p) => ({
                  ...p,
                  bodyFont: e.target.value as PosterConfig['bodyFont'],
                }))
              }
              className="kasb-input w-full text-sm"
            >
              <option value="manrope">Manrope (Tavsiya etiladi)</option>
              <option value="unbounded">Unbounded (Katta)</option>
              <option value="mono">Monospace (3-xil shrift)</option>
            </select>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-2">Joylashuv (Layout)</p>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ['center', 'Markaziy'],
                ['left', 'Chapdan'],
                ['editorial', 'Jurnal'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPoster((p) => ({ ...p, layout: key }))}
                className={`min-h-[44px] rounded-xl border text-xs font-bold cursor-pointer ${
                  poster.layout === key
                    ? 'bg-[#6C4CF1] text-white border-[#6C4CF1]'
                    : 'border-[#1C1B29]/12 dark:border-white/15'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Jonli Afisa ko'rinishi va 4 mezon bahosi */}
      <div className="lg:col-span-6 space-y-4">
        <div
          className="rounded-3xl p-6 sm:p-8 shadow-xl border border-black/10 min-h-[340px] flex flex-col justify-between transition-all duration-300"
          style={{
            backgroundColor: poster.bgHex,
            color: poster.textHex,
            fontFamily: bodyFontStyle,
          }}
        >
          <div
            className={`flex flex-col gap-3 ${alignClass}`}
            style={{ borderColor: poster.accentHex }}
          >
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider"
              style={{
                backgroundColor: poster.accentHex,
                color: poster.accentHex === '#FFD166' || poster.accentHex === '#38BDF8' ? '#1C1B29' : '#FFFFFF',
              }}
            >
              Ochiq tadbir • Bepul kirish
            </span>

            <h2
              className="text-2xl sm:text-4xl font-extrabold leading-tight mt-1"
              style={{ fontFamily: headingFontStyle }}
            >
              {poster.title || 'Sarlavha kiriting'}
            </h2>

            <p className="text-sm opacity-85 max-w-md">{poster.subtitle}</p>
          </div>

          <div
            className="mt-8 pt-4 border-t grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-bold"
            style={{ borderColor: `${poster.textHex}28` }}
          >
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 shrink-0" style={{ color: poster.accentHex }} />
              <span>{poster.date || 'Sana?'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 shrink-0" style={{ color: poster.accentHex }} />
              <span>{poster.time || 'Vaqt?'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0" style={{ color: poster.accentHex }} />
              <span className="truncate">{poster.location || 'Joy?'}</span>
            </div>
          </div>
        </div>

        {/* Jonli tekshiruv mezonlari */}
        <div className="kasb-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold">Dizaynerlik tekshiruvi</h3>
            <span className="text-sm font-extrabold text-[#6C4CF1] dark:text-[#A594FF]">
              {evaluation.score}%
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {[
              { ok: evaluation.readabilityOk, label: "O'qilishi (kontrast)" },
              { ok: evaluation.focalPointOk, label: 'Asosiy element ajralgan' },
              { ok: evaluation.infoCompleteOk, label: "Ma'lumot to'liqligi" },
              { ok: evaluation.fontCountOk, label: 'Shriftlar soni (1–2 ta)' },
            ].map((item) => (
              <div
                key={item.label}
                className={`p-2.5 rounded-xl flex items-center gap-2 font-semibold ${
                  item.ok
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                    : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                }`}
              >
                {item.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              onComplete({
                score: evaluation.score,
                wentWell: evaluation.wentWell,
                wasHard: evaluation.wasHard,
                draftState: { ...poster },
              })
            }
            className="kasb-btn w-full bg-[#6C4CF1] hover:bg-[#5939DF] text-white"
          >
            Afisani topshirish va natijani ko&apos;rish
          </button>
        </div>
      </div>
    </div>
  );
}
