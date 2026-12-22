import { useState } from 'react';
import { CheckCircle2, MessageCircle, Stethoscope, User } from 'lucide-react';
import type { ClinicalScenario } from '../../data/deepSimulations';
import type { SimulationFinishPayload } from './DesignerSimulation';

export function MedicalSimulation({
  scenario,
  onComplete,
}: {
  scenario: ClinicalScenario;
  onComplete: (result: SimulationFinishPayload) => void;
}) {
  const [askedIds, setAskedIds] = useState<string[]>([]);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const maxQuestions = 5;
  const remaining = maxQuestions - askedIds.length;

  const toggleQuestion = (id: string) => {
    if (askedIds.includes(id)) return;
    if (askedIds.length >= maxQuestions) return;
    setAskedIds((prev) => [...prev, id]);
  };

  const askedQuestions = askedIds
    .map((id) => scenario.questions.find((q) => q.id === id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  const essentialAskedCount = askedQuestions.filter((q) => q.isEssential).length;
  const selectedOption = scenario.options.find((o) => o.id === selectedOptionId);

  const handleFinish = () => {
    if (!selectedOption) return;
    const questionPoints = Math.round((essentialAskedCount / 5) * 70);
    const decisionPoints = selectedOption.isBest ? 30 : 10;
    const score = Math.min(100, questionPoints + decisionPoints);

    const wentWell: string[] = [];
    const wasHard: string[] = [];

    if (essentialAskedCount >= 4) {
      wentWell.push(`5 ta asosiy savoldan ${essentialAskedCount} tasini aniq topdingiz`);
    } else {
      wasHard.push(
        `Asosiy klinik savollardan faqat ${essentialAskedCount} tasini tanladingiz (qolganlari ikkilamchi savollar edi)`,
      );
    }

    if (selectedOption.isBest) {
      wentWell.push('Bemor shikoyatiga qarab eng xavfsiz va to‘g‘ri tavsiyani berdingiz');
    } else {
      wasHard.push(selectedOption.feedback_uz);
    }

    onComplete({
      score,
      wentWell,
      wasHard,
      draftState: { askedIds, selectedOptionId, essentialAskedCount },
    });
  };

  return (
    <div className="space-y-5">
      {/* Bemor kartasi */}
      <div className="kasb-card p-5 bg-gradient-to-r from-rose-500/8 to-[#6C4CF1]/8 dark:from-rose-500/15 dark:to-[#6C4CF1]/15">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="h-12 w-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center shrink-0">
              <User className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                Bemor: {scenario.patientName} ({scenario.patientAge})
              </p>
              <h2 className="font-display text-base sm:text-lg font-bold mt-0.5">
                &ldquo;{scenario.chiefComplaint_uz}&rdquo;
              </h2>
              <p className="text-xs sm:text-sm text-[#1C1B29]/75 dark:text-white/75 mt-1">
                {scenario.goal_uz}
              </p>
            </div>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-white dark:bg-[#1B1928] border border-[#1C1B29]/10 dark:border-white/15 text-xs font-bold shrink-0 text-center">
            Tanlandi: <span className="text-[#6C4CF1] dark:text-[#A594FF] text-base">{askedIds.length}</span> / 5
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* 10 ta savol ro'yxati */}
        <div className="lg:col-span-6 kasb-card p-5 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1C1B29]/60 dark:text-white/60">
            Savollarni tanlang ({remaining > 0 ? `yana ${remaining} ta tanlash mumkin` : '5 ta tanlandi'})
          </p>
          {scenario.questions.map((q) => {
            const picked = askedIds.includes(q.id);
            const disabled = !picked && remaining === 0;
            return (
              <button
                key={q.id}
                type="button"
                disabled={picked || disabled}
                onClick={() => toggleQuestion(q.id)}
                className={`w-full text-left p-3.5 rounded-2xl border text-sm font-semibold transition-all cursor-pointer flex items-start gap-2.5 ${
                  picked
                    ? 'bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 border-[#6C4CF1] text-[#1C1B29] dark:text-white'
                    : disabled
                      ? 'opacity-45 border-[#1C1B29]/10 dark:border-white/10 cursor-not-allowed'
                      : 'border-[#1C1B29]/12 dark:border-white/15 hover:border-[#6C4CF1]/50 bg-[#FAF8F5] dark:bg-[#242136]'
                }`}
              >
                <MessageCircle className="h-4 w-4 text-[#6C4CF1] dark:text-[#A594FF] shrink-0 mt-0.5" />
                <span>{q.question_uz}</span>
              </button>
            );
          })}
        </div>

        {/* Bemor javoblari va yakuniy qaror */}
        <div className="lg:col-span-6 space-y-4">
          <div className="kasb-card p-5 space-y-3">
            <h3 className="font-display text-sm font-bold flex items-center gap-2">
              <Stethoscope className="h-4 w-4 text-rose-500" />
              Suhbat natijalari
            </h3>

            {askedQuestions.length === 0 ? (
              <p className="text-sm text-[#1C1B29]/60 dark:text-white/60 py-4 text-center">
                Chap tomondan eng muhim 5 ta savolni bosing — bemor darhol javob beradi.
              </p>
            ) : (
              <div className="space-y-3">
                {askedQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/8 dark:border-white/10 space-y-1.5 animate-fade-in-up"
                  >
                    <p className="text-xs font-bold text-[#6C4CF1] dark:text-[#A594FF]">
                      Siz: {q.question_uz}
                    </p>
                    <p className="text-sm font-semibold">Bemor: &ldquo;{q.patientAnswer_uz}&rdquo;</p>
                    <p
                      className={`text-[11px] font-bold ${
                        q.isEssential
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {q.isEssential ? 'Asosiy savol' : 'Ikkilamchi savol'}: {q.why_uz}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {askedIds.length === maxQuestions && (
            <div className="kasb-card p-5 space-y-3 animate-fade-in-up">
              <h3 className="font-display text-sm font-bold">{scenario.decisionPrompt_uz}</h3>
              <div className="space-y-2.5">
                {scenario.options.map((opt) => {
                  const active = selectedOptionId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`w-full text-left p-3.5 rounded-2xl border text-sm font-semibold flex items-start gap-2.5 cursor-pointer transition-all ${
                        active
                          ? 'border-[#6C4CF1] bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25'
                          : 'border-[#1C1B29]/12 dark:border-white/15 hover:border-[#6C4CF1]/40'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-5 w-5 shrink-0 mt-0.5 ${
                          active ? 'text-[#6C4CF1] dark:text-[#A594FF]' : 'text-[#1C1B29]/25 dark:text-white/25'
                        }`}
                      />
                      <span>{opt.label_uz}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={!selectedOption}
                onClick={handleFinish}
                className="kasb-btn w-full bg-[#6C4CF1] hover:bg-[#5939DF] text-white mt-2"
              >
                Qarorni tasdiqlash va natijani ko&apos;rish
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
