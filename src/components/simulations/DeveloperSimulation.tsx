import { useState } from 'react';
import { ArrowDown, ArrowUp, HelpCircle, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { DEVELOPER_BLOCKS, evaluateDeveloperSolution } from '../../data/deepSimulations';
import type { SimulationFinishPayload } from './DesignerSimulation';

export function DeveloperSimulation({
  onComplete,
}: {
  onComplete: (result: SimulationFinishPayload) => void;
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showHelp, setShowHelp] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [previewCount, setPreviewCount] = useState(0);
  const [previewGreeting, setPreviewGreeting] = useState('');

  const availableBlocks = DEVELOPER_BLOCKS.filter((b) => !selectedIds.includes(b.id));
  const evaluation = evaluateDeveloperSolution(selectedIds);

  const addBlock = (id: string) => {
    setHasRun(false);
    setSelectedIds((prev) => [...prev, id]);
  };

  const removeBlock = (id: string) => {
    setHasRun(false);
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= selectedIds.length) return;
    setHasRun(false);
    setSelectedIds((prev) => {
      const copy = [...prev];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  const handleRun = () => {
    setHasRun(true);
    setPreviewCount(0);
    setPreviewGreeting('');
  };

  const handleSimButtonClick = () => {
    if (!hasRun) return;
    if (evaluation.isWorking) {
      setPreviewGreeting('Salom!');
      setPreviewCount((c) => c + 1);
    } else if (selectedIds.includes('bug-bye')) {
      setPreviewGreeting('Xayr! (Xato blok)');
      setPreviewCount((c) => c + 1);
    } else if (selectedIds.includes('bug-reset')) {
      setPreviewGreeting('Salom!');
      setPreviewCount(100);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Kod bloklari ombori */}
      <div className="lg:col-span-5 kasb-card p-5 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold">
              Vazifa: &ldquo;Salom!&rdquo; tugmasini tuzing
            </h2>
            <p className="text-xs sm:text-sm text-[#1C1B29]/70 dark:text-white/70 mt-1">
              Tugma bosilganda ekranga <strong>Salom!</strong> chiqarib, hisoblagichni 0 dan 1
              taga oshirsin. Ehtiyot bo&apos;ling: 2 ta blok noto&apos;g&apos;ri!
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowHelp((v) => !v)}
            className="min-h-[44px] px-3 rounded-xl bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <HelpCircle className="h-4 w-4" />
            Yordam
          </button>
        </div>

        {showHelp && (
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-500/30 p-3.5 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
            <strong>Maslahat:</strong> Avval hisoblagichni <code>0</code> ga tenglang. So&apos;ng{' '}
            <code>addEventListener</code> ichiga hisoblagichni +1 qiluvchi va <code>&quot;Salom!&quot;</code>{' '}
            chiqaruvchi qatorlarni qo&apos;ying, oxirida <code>{`});`}</code> bilan yoping. 100 va
            &ldquo;Xayr!&rdquo; yozilgan bloklarni qo&apos;shmang.
          </div>
        )}

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1C1B29]/60 dark:text-white/60">
            Mavjud kod bloklari ({availableBlocks.length} ta qoldi)
          </p>
          {availableBlocks.map((block) => (
            <button
              key={block.id}
              type="button"
              onClick={() => addBlock(block.id)}
              className="w-full text-left p-3 rounded-2xl border border-[#1C1B29]/12 dark:border-white/15 bg-[#FAF8F5] dark:bg-[#242136] hover:border-[#6C4CF1] transition-colors flex items-center justify-between gap-2 cursor-pointer"
            >
              <div className="min-w-0">
                <code className="block text-xs font-mono text-[#6C4CF1] dark:text-[#A594FF] break-all">
                  {block.code}
                </code>
                <span className="text-[11px] text-[#1C1B29]/65 dark:text-white/65">
                  {block.label_uz}
                </span>
              </div>
              <Plus className="h-4 w-4 text-[#6C4CF1] shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Yig'ilgan dastur va jonli natija */}
      <div className="lg:col-span-7 space-y-4">
        <div className="kasb-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold">Sizning kodingiz</h3>
            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedIds([]);
                  setHasRun(false);
                }}
                className="text-xs font-bold text-rose-600 dark:text-rose-400 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Tozalash
              </button>
            )}
          </div>

          {selectedIds.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-[#1C1B29]/15 dark:border-white/15 p-6 text-center text-sm text-[#1C1B29]/55 dark:text-white/55">
              Chap tomondan kerakli kod bloklarini bosib tartiblang
            </div>
          ) : (
            <div className="space-y-2">
              {selectedIds.map((id, idx) => {
                const block = DEVELOPER_BLOCKS.find((b) => b.id === id);
                if (!block) return null;
                return (
                  <div
                    key={id}
                    className="p-3 rounded-2xl bg-[#1C1B29] text-[#F7F5FF] flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xs font-bold text-white/40 w-4">{idx + 1}.</span>
                      <code className="text-xs font-mono break-all">{block.code}</code>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveBlock(idx, -1)}
                        disabled={idx === 0}
                        className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center disabled:opacity-30 cursor-pointer"
                        aria-label="Yuqoriga"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveBlock(idx, 1)}
                        disabled={idx === selectedIds.length - 1}
                        className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center disabled:opacity-30 cursor-pointer"
                        aria-label="Pastga"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeBlock(id)}
                        className="h-8 w-8 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/35 flex items-center justify-center cursor-pointer"
                        aria-label="Olib tashlash"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={handleRun}
              className="kasb-btn flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Play className="h-4 w-4 fill-current" />
              Ishga tushirish
            </button>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() =>
                onComplete({
                  score: evaluation.score,
                  wentWell: evaluation.wentWell,
                  wasHard: evaluation.wasHard,
                  draftState: { selectedIds },
                })
              }
              className="kasb-btn flex-1 bg-[#6C4CF1] hover:bg-[#5939DF] text-white"
            >
              Sinovni yakunlash
            </button>
          </div>
        </div>

        {/* Jonli natija ekrani */}
        {hasRun && (
          <div className="kasb-card p-5 space-y-4 animate-fade-in-up">
            <div
              className={`p-3.5 rounded-2xl text-xs sm:text-sm font-semibold ${
                evaluation.isWorking
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-500/30'
                  : 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-500/30'
              }`}
            >
              {evaluation.message}
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/10 dark:border-white/10 p-5 text-center space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1C1B29]/60 dark:text-white/60">
                Jonli dastur oynasi — tugmani bosib tekshiring
              </p>
              <button
                type="button"
                onClick={handleSimButtonClick}
                className="kasb-btn px-6 bg-[#6C4CF1] hover:bg-[#5939DF] text-white"
              >
                Tugmani bosish
              </button>
              <div className="text-sm font-bold">
                Matn:{' '}
                <span className="text-[#6C4CF1] dark:text-[#A594FF]">
                  {previewGreeting || '—'}
                </span>{' '}
                | Hisoblagich: <span className="font-display text-lg">{previewCount}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
