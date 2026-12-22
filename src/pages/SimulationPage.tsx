import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { DesignerSimulation, type SimulationFinishPayload } from '../components/simulations/DesignerSimulation';
import { DeveloperSimulation } from '../components/simulations/DeveloperSimulation';
import { MedicalSimulation } from '../components/simulations/MedicalSimulation';
import { SimulationTimer } from '../components/simulations/SimulationTimer';
import { EmptyState } from '../components/States';
import { useAuth } from '../context/AuthContext';
import { SHIFOKOR_SCENARIO, STOMATOLOG_SCENARIO } from '../data/deepSimulations';
import { getProfessionBySlug } from '../data/professions';
import {
  awardBadge,
  getUserAttempts,
  saveAttempt,
  type LocalSimulationAttempt,
} from '../lib/storageService';

export function SimulationPage() {
  const { slug = '' } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const profession = getProfessionBySlug(slug);
  const [attempt, setAttempt] = useState<LocalSimulationAttempt | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(600);

  useEffect(() => {
    if (!user || !profession) return;

    let active = true;
    async function initAttempt() {
      const existingList = await getUserAttempts(user!.id);
      if (!active) return;

      const inProg = existingList.find(
        (a) => a.professionSlug === profession!.slug && a.status === 'in_progress',
      );

      if (inProg) {
        setAttempt(inProg);
        setSecondsLeft(inProg.timeRemainingSeconds || 600);
        return;
      }

      const fresh: LocalSimulationAttempt = {
        id:
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `att-${Date.now()}`,
        userId: user!.id,
        professionSlug: profession!.slug,
        status: 'in_progress',
        currentStep: 0,
        timeRemainingSeconds: 600,
        draftState: {},
        score: null,
        wentWell: [],
        wasHard: [],
        enjoyment: null,
        likedAspects: [],
        startedAt: new Date().toISOString(),
        completedAt: null,
        updatedAt: new Date().toISOString(),
      };

      const saved = await saveAttempt(fresh);
      if (active) {
        setAttempt(saved);
        setSecondsLeft(600);
      }
    }

    initAttempt();
    return () => {
      active = false;
    };
  }, [user, profession]);

  const handleTick = useCallback(() => {
    setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
  }, []);

  const handleExit = async () => {
    if (attempt) {
      await saveAttempt({
        ...attempt,
        timeRemainingSeconds: secondsLeft,
      });
    }
    navigate('/kasblar');
  };

  const handleComplete = async (payload: SimulationFinishPayload) => {
    if (!attempt || !user) return;
    const completed = await saveAttempt({
      ...attempt,
      status: 'completed',
      timeRemainingSeconds: secondsLeft,
      draftState: payload.draftState,
      score: payload.score,
      wentWell: payload.wentWell,
      wasHard: payload.wasHard,
      completedAt: new Date().toISOString(),
    });
    await awardBadge(user.id, {
      code: 'first-sim',
      title_uz: 'Ilk amaliy sinov',
      description_uz: 'Birinchi kasb sinovini oxirigacha bajardingiz',
    });
    const allAttempts = await getUserAttempts(user.id);
    if (allAttempts.filter((a) => a.status === 'completed').length >= 2) {
      await awardBadge(user.id, {
        code: 'two-sims',
        title_uz: 'Izlanuvchan sinovchi',
        description_uz: 'Kamida 2 ta kasb sinovini yakunladingiz',
      });
    }
    navigate(`/natija/${completed.id}`);
  };

  if (!profession) {
    return (
      <EmptyState
        title="Kasb topilmadi"
        description="Siz izlagan kasb katalogda topilmadi."
        action={
          <Link to="/kasblar" className="kasb-btn px-5 bg-[#6C4CF1] text-white">
            Kasblar katalogiga o&apos;tish
          </Link>
        }
      />
    );
  }

  if (!profession.is_deep_simulation) {
    return (
      <div className="max-w-2xl mx-auto py-6 animate-fade-in-up">
        <div className="kasb-card p-6 sm:p-8 space-y-4 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            5-bosqichda faollashadi
          </span>
          <h1 className="font-display text-2xl font-bold">{profession.title_uz} sinovi</h1>
          <p className="text-sm text-[#1C1B29]/75 dark:text-white/75 leading-relaxed">
            Hozir 4 ta chuqur sinov (<strong>Grafik dizayner</strong>, <strong>Dasturchi</strong>,{' '}
            <strong>Shifokor</strong>, <strong>Stomatolog</strong>) to&apos;liq ishlayapti.{' '}
            <strong>{profession.title_uz}</strong> uchun 3 bosqichli maxsus sinov 5-bosqichda
            qo&apos;shiladi.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to={`/kasblar/${profession.slug}`}
              className="kasb-btn px-5 bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/12 dark:border-white/15"
            >
              Kasb haqida o&apos;qish
            </Link>
            <Link
              to="/sinov/grafik-dizayner"
              className="kasb-btn px-5 bg-[#6C4CF1] text-white hover:bg-[#5939DF]"
            >
              Chuqur sinovni boshlash
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in-up">
      <SimulationTimer
        title={profession.title_uz}
        secondsLeft={secondsLeft}
        onTick={handleTick}
        onExit={handleExit}
      />

      {profession.slug === 'grafik-dizayner' && (
        <DesignerSimulation initialDraft={attempt?.draftState} onComplete={handleComplete} />
      )}

      {profession.slug === 'dasturchi' && (
        <DeveloperSimulation onComplete={handleComplete} />
      )}

      {profession.slug === 'shifokor' && (
        <MedicalSimulation scenario={SHIFOKOR_SCENARIO} onComplete={handleComplete} />
      )}

      {profession.slug === 'stomatolog' && (
        <MedicalSimulation scenario={STOMATOLOG_SCENARIO} onComplete={handleComplete} />
      )}
    </div>
  );
}
