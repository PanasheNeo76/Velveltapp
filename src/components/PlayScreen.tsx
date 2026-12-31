import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Flame, Play, RotateCcw, Shield, Sparkles, Volume2 } from 'lucide-react';
import frenchWordsRaw from '../data/frenchWords.json';
import {
  DISTRICTS,
  FLEX_ITEMS,
  HIDEOUT_TIERS,
  PLAYABLE_DISTRICTS,
  getRegionMeta,
  pickBossLine,
} from '../data/gameConfig';
import { RegionFlag } from './RegionFlag';
import type {
  FloatingPopup,
  FrenchWord,
  PlayerSave,
  RoundPhase,
  SafeReward,
} from '../types';
import {
  playFeverThud,
  playHitChime,
  playMissBuzz,
  playRatSmash,
  playSafeCrack,
  speakFrench,
  unlockAudioEngine,
  vibrate,
} from '../utils/audio';
import { GenderChip } from './GenderChip';

const WORDS = frenchWordsRaw as FrenchWord[];
const ROUND_SECONDS = 60;
const FEVER_SECONDS = 5;
const HOT_HAND_SECONDS = 15;
const CLEAR_TARGET_HITS = 12;

interface PlayScreenProps {
  save: PlayerSave;
  setSave: React.Dispatch<React.SetStateAction<PlayerSave>>;
  onGoToMap: () => void;
  startSignal: number;
}

interface Question {
  target: FrenchWord;
  options: FrenchWord[];
  isRat: boolean;
  showHint: boolean;
}

function getMultiplier(streak: number): number {
  if (streak >= 15) return 8;
  if (streak >= 10) return 4;
  if (streak >= 5) return 2;
  return 1;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestion(
  district: number,
  wordStats: PlayerSave['wordStats'],
  missedWords: number[],
  lastTargetId: number | null,
): Question {
  const currentPool = WORDS.filter((w) => w.district <= district);
  const districtWords = WORDS.filter((w) => w.district === district);
  const nextDistrictWords = WORDS.filter((w) => w.district === district + 1);
  const ratPool = WORDS.filter((w) => missedWords.includes(w.id));

  const roll = Math.random();
  let target: FrenchWord | undefined;
  let isRat = false;

  // 25% chance to respawn a Revenge Rat if any missed words exist
  if (ratPool.length > 0 && roll < 0.25) {
    const candidates = ratPool.filter((w) => w.id !== lastTargetId);
    const pickFrom = candidates.length > 0 ? candidates : ratPool;
    target = pickFrom[Math.floor(Math.random() * pickFrom.length)];
    isRat = true;
  } else if (nextDistrictWords.length > 0 && roll >= 0.9) {
    // 10% next-district sneak peek
    const candidates = nextDistrictWords.filter((w) => w.id !== lastTargetId);
    const pickFrom = candidates.length > 0 ? candidates : nextDistrictWords;
    target = pickFrom[Math.floor(Math.random() * pickFrom.length)];
  } else {
    // 70% current district / comfort pool (favoring current district heavily)
    const pool = Math.random() < 0.72 ? districtWords : currentPool;
    const candidates = pool.filter((w) => w.id !== lastTargetId);
    const pickFrom = candidates.length > 0 ? candidates : pool;
    target = pickFrom[Math.floor(Math.random() * pickFrom.length)];
  }

  const chosen = target ?? WORDS[0];
  const distractors = shuffle(
    WORDS.filter((w) => w.id !== chosen.id && w.fr !== chosen.fr),
  ).slice(0, 5);

  const options = shuffle([chosen, ...distractors]);
  const stats = wordStats[chosen.id];
  const hits = stats?.hits ?? 0;

  return {
    target: chosen,
    options,
    isRat,
    showHint: hits < 2, // Training wheels vanish permanently after 2 hits
  };
}

function generateSafeRewards(): SafeReward[] {
  const coinOptions = [
    { kind: 'coins' as const, amount: 350, label: '+$350 Cash', emoji: '💵' },
    { kind: 'coins' as const, amount: 600, label: '+$600 Stash', emoji: '💰' },
    { kind: 'diamonds' as const, amount: 2, label: '+2 Diamonds', emoji: '💎' },
    { kind: 'diamonds' as const, amount: 4, label: '+4 Diamonds', emoji: '💎' },
    { kind: 'shards' as const, amount: 1, label: '+1 Charm Shard', emoji: '✨' },
    { kind: 'shards' as const, amount: 2, label: '+2 Charm Shards', emoji: '✨' },
  ];
  return shuffle(coinOptions).slice(0, 3);
}

export function PlayScreen({ save, setSave, onGoToMap, startSignal }: PlayScreenProps) {
  const [phase, setPhase] = useState<RoundPhase>('IDLE');
  const [activeDistrict, setActiveDistrict] = useState<number>(save.selectedDistrict);
  const [timeLeft, setTimeLeft] = useState<number>(ROUND_SECONDS);
  const [roundCash, setRoundCash] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [roundHits, setRoundHits] = useState<number>(0);
  const [roundMisses, setRoundMisses] = useState<number>(0);
  const [ratsCleared, setRatsCleared] = useState<number>(0);
  const [feverTime, setFeverTime] = useState<number>(0);
  const [goldToothReady, setGoldToothReady] = useState<boolean>(save.charms.goldTooth);
  const [hotHandActive, setHotHandActive] = useState<boolean>(false);
  const [hotHandTimer, setHotHandTimer] = useState<number>(HOT_HAND_SECONDS);
  const [bossLine, setBossLine] = useState<string>(() => pickBossLine('idle'));
  const [question, setQuestion] = useState<Question | null>(null);
  const [locked, setLocked] = useState<boolean>(false);
  const [feedbackTile, setFeedbackTile] = useState<{ id: number; kind: 'hit' | 'miss' } | null>(null);
  const [shaking, setShaking] = useState<boolean>(false);
  const [popups, setPopups] = useState<FloatingPopup[]>([]);
  const [safeRewards, setSafeRewards] = useState<SafeReward[]>([]);
  const [pickedSafeIdx, setPickedSafeIdx] = useState<number | null>(null);
  const [lastAnsweredFr, setLastAnsweredFr] = useState<string | null>(null);

  const popupIdRef = useRef(0);
  const lastTargetRef = useRef<number | null>(null);
  const lowTimeWarnedRef = useRef(false);
  const advanceTimerRef = useRef<number | null>(null);
  const roundEndedRef = useRef(false);
  const roundStartSignalRef = useRef(startSignal);
  const questionShownAtRef = useRef<number>(Date.now());
  const saveRef = useRef(save);
  saveRef.current = save;

  const districtMeta = useMemo(
    () => DISTRICTS.find((d) => d.number === activeDistrict) ?? DISTRICTS[0],
    [activeDistrict],
  );
  const regionTheme = useMemo(
    () => getRegionMeta(save.activeThemeRegion ?? 'france'),
    [save.activeThemeRegion],
  );
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    setHeroImgFailed(false);
  }, [regionTheme.key]);

  const hideoutTier = HIDEOUT_TIERS[save.hideoutTier] ?? HIDEOUT_TIERS[0];
  const hideoutBonusMult = hideoutTier.bonusMult;

  const ownedFlexEmojis = useMemo(
    () => FLEX_ITEMS.filter((f) => save.ownedFlex.includes(f.id)).map((f) => f.emoji),
    [save.ownedFlex],
  );

  useEffect(() => {
    if (phase === 'IDLE') {
      setActiveDistrict(save.selectedDistrict);
    }
  }, [save.selectedDistrict, phase]);

  const spawnPopup = useCallback(
    (text: string, color: FloatingPopup['color'], sub?: string, x = 50, y = 44) => {
      const id = ++popupIdRef.current;
      setPopups((prev) => [...prev.slice(-4), { id, text, sub, color, x, y }]);
      window.setTimeout(() => {
        setPopups((prev) => prev.filter((p) => p.id !== id));
      }, 780);
    },
    [],
  );

  const triggerShake = useCallback(() => {
    setShaking(false);
    window.requestAnimationFrame(() => {
      setShaking(true);
      window.setTimeout(() => setShaking(false), 290);
    });
  }, []);

  const fireConfetti = useCallback((isBig: boolean) => {
    try {
      confetti({
        particleCount: isBig ? 48 : 18,
        spread: isBig ? 85 : 55,
        origin: { y: 0.62 },
        colors: ['#fbbf24', '#10b981', '#ec4899', '#22d3ee', '#fafafa'],
        ticks: isBig ? 140 : 95,
        scalar: isBig ? 1.0 : 0.82,
        disableForReducedMotion: true,
      });
    } catch {
      // Ignore confetti error
    }
  }, []);

  const endRound = useCallback(
    (finalCash: number, finalHits: number) => {
      if (roundEndedRef.current) return;
      roundEndedRef.current = true;
      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }

      const cleared = finalHits >= CLEAR_TARGET_HITS;
      setSave((prev) => {
        const nextCleared =
          cleared && !prev.clearedDistricts.includes(activeDistrict)
            ? [...prev.clearedDistricts, activeDistrict]
            : prev.clearedDistricts;
        return {
          ...prev,
          bestScore: Math.max(prev.bestScore, finalCash),
          totalHeists: prev.totalHeists + 1,
          clearedDistricts: nextCleared,
        };
      });

      setBossLine(pickBossLine('cleared'));
      setSafeRewards(generateSafeRewards());
      setPickedSafeIdx(null);
      setHotHandTimer(HOT_HAND_SECONDS);
      setPhase('SAFE_PICK');
      if (cleared) {
        fireConfetti(true);
        vibrate([35, 25, 60], saveRef.current.settings.hapticsEnabled);
      }
    },
    [activeDistrict, fireConfetti, setSave],
  );

  const startRound = useCallback(
    (districtOverride?: number, withHotHand = false) => {
      unlockAudioEngine();
      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
      const targetDistrict = Math.min(
        Math.max(1, districtOverride ?? saveRef.current.selectedDistrict),
        PLAYABLE_DISTRICTS,
      );
      roundEndedRef.current = false;
      lowTimeWarnedRef.current = false;
      lastTargetRef.current = null;

      const startSeconds = ROUND_SECONDS + (saveRef.current.charms.silkSuit ? 8 : 0);
      setActiveDistrict(targetDistrict);
      setTimeLeft(startSeconds);
      setRoundCash(0);
      setStreak(saveRef.current.charms.diamondRing ? 5 : 0);
      setBestStreak(0);
      setRoundHits(0);
      setRoundMisses(0);
      setRatsCleared(0);
      setFeverTime(0);
      setGoldToothReady(saveRef.current.charms.goldTooth);
      setHotHandActive(withHotHand);
      setLocked(false);
      setFeedbackTile(null);
      setLastAnsweredFr(null);
      setPopups([]);
      setBossLine(
        withHotHand
          ? 'Boss Henri: Hot Hand 2X active! Raid Paris fast!'
          : pickBossLine('idle'),
      );

      const firstQ = buildQuestion(
        targetDistrict,
        saveRef.current.wordStats,
        saveRef.current.missedWords,
        null,
      );
      lastTargetRef.current = firstQ.target.id;
      questionShownAtRef.current = Date.now();
      setQuestion(firstQ);
      if (firstQ.isRat) {
        setBossLine(pickBossLine('ratSpawn'));
      }
      setPhase('PLAYING');
      vibrate(18, saveRef.current.settings.hapticsEnabled);
    },
    [],
  );

  // Trigger start when user clicks a district from Map tab
  useEffect(() => {
    if (startSignal !== roundStartSignalRef.current) {
      roundStartSignalRef.current = startSignal;
      startRound(save.selectedDistrict, false);
    }
  }, [startSignal, save.selectedDistrict, startRound]);

  // Core game timer (100ms precision, paused during Fever Mode)
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const interval = window.setInterval(() => {
      if (feverTime > 0) {
        setFeverTime((ft) => Math.max(0, ft - 0.1));
        return;
      }
      setTimeLeft((prev) => {
        const next = Math.max(0, prev - 0.1);
        if (next <= 10 && next > 0 && !lowTimeWarnedRef.current) {
          lowTimeWarnedRef.current = true;
          setBossLine(pickBossLine('lowTime'));
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [phase, feverTime]);

  // Detect time-up cleanly
  useEffect(() => {
    if (phase === 'PLAYING' && timeLeft <= 0) {
      endRound(roundCash, roundHits);
    }
  }, [phase, timeLeft, roundCash, roundHits, endRound]);

  // Hot Hand 15s countdown on Safe Pick screen
  useEffect(() => {
    if (phase !== 'SAFE_PICK' || pickedSafeIdx === null) return;
    if (hotHandTimer <= 0) return;
    const timer = window.setInterval(() => {
      setHotHandTimer((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, pickedSafeIdx, hotHandTimer]);

  // Cleanup pending tile advance timer on unmount
  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    };
  }, []);

  const handleTileTap = (option: FrenchWord, tileIdx: number) => {
    if (phase !== 'PLAYING' || !question || locked) return;

    const isCorrect = option.id === question.target.id;
    const elapsedMs = Date.now() - questionShownAtRef.current;
    const { soundEnabled, speechEnabled, hapticsEnabled } = save.settings;
    const tileX = tileIdx % 2 === 0 ? 28 : 72;
    const tileY = 58 + Math.floor(tileIdx / 2) * 11;

    if (isCorrect) {
      setLocked(true);
      setFeedbackTile({ id: option.id, kind: 'hit' });
      setLastAnsweredFr(option.fr);

      const nextStreak = streak + 1;
      const mult = getMultiplier(nextStreak);
      const isFeverNow = feverTime > 0;
      const triggersFever = nextStreak > 0 && nextStreak % 5 === 0 && !isFeverNow;
      const feverMult = isFeverNow || triggersFever ? 3 : 1;
      const hotHandMult = hotHandActive ? 2 : 1;
      const ratMult = question.isRat ? (save.charms.snitchMagnet ? 10 : 5) : 1;
      const luckyDouble = save.charms.loadedDice && Math.random() < 0.2;
      const diceMult = luckyDouble ? 2 : 1;

      const glovesMult = save.charms.velvetGloves ? 1.25 : 1;
      const earned = Math.round(
        100 * mult * feverMult * hotHandMult * ratMult * diceMult * glovesMult * hideoutBonusMult,
      );
      const bonusSeconds = 1.2 + (save.charms.espresso ? 0.5 : 0);
      const maxFuse = ROUND_SECONDS + (save.charms.silkSuit ? 8 : 0) + 10;

      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      setRoundHits((h) => h + 1);
      setRoundCash((c) => c + earned);
      setTimeLeft((t) => Math.min(maxFuse, t + bonusSeconds));
      if (question.isRat) setRatsCleared((r) => r + 1);

      if (triggersFever) {
        const feverDuration = FEVER_SECONDS + (save.charms.silverWatch ? 1.5 : 0);
        setFeverTime(feverDuration);
        playFeverThud(soundEnabled);
        vibrate([35, 25, 60], hapticsEnabled);
        fireConfetti(true);
        triggerShake();
        setBossLine(pickBossLine('fever'));
        spawnPopup(`+$${earned}`, 'gold', 'FEVER 3X · FUSE PAUSED', 50, 42);
      } else if (question.isRat) {
        playRatSmash(soundEnabled);
        vibrate([35, 25, 60], hapticsEnabled);
        fireConfetti(true);
        triggerShake();
        setBossLine(pickBossLine('ratHit'));
        spawnPopup(
          `+$${earned}`,
          'purple',
          save.charms.snitchMagnet ? '10X RAT MAGNET!' : '5X RAT BOUNTY!',
          tileX,
          tileY,
        );
      } else {
        playHitChime(nextStreak, soundEnabled);
        vibrate(15, hapticsEnabled);
        fireConfetti(false);
        setBossLine(pickBossLine('hit'));
        spawnPopup(
          `+$${earned}`,
          luckyDouble ? 'cyan' : isFeverNow ? 'gold' : 'emerald',
          luckyDouble ? 'LOADED DICE 2X!' : `+${bonusSeconds.toFixed(1)}s`,
          tileX,
          tileY,
        );
      }

      speakFrench(option.fr, speechEnabled);

      const isFast = elapsedMs <= 2200;
      const updatedWordStats = {
        ...save.wordStats,
        [option.id]: {
          hits: (save.wordStats[option.id]?.hits ?? 0) + 1,
          fastHits: (save.wordStats[option.id]?.fastHits ?? 0) + (isFast ? 1 : 0),
          misses: save.wordStats[option.id]?.misses ?? 0,
        },
      };
      const updatedMissed = question.isRat
        ? save.missedWords.filter((id) => id !== option.id)
        : save.missedWords;

      setSave((prev) => ({
        ...prev,
        coins: prev.coins + earned,
        totalHits: prev.totalHits + 1,
        wordStats: {
          ...prev.wordStats,
          [option.id]: {
            hits: (prev.wordStats[option.id]?.hits ?? 0) + 1,
            fastHits: (prev.wordStats[option.id]?.fastHits ?? 0) + (isFast ? 1 : 0),
            misses: prev.wordStats[option.id]?.misses ?? 0,
          },
        },
        missedWords: question.isRat
          ? prev.missedWords.filter((id) => id !== option.id)
          : prev.missedWords,
      }));

      advanceTimerRef.current = window.setTimeout(() => {
        if (roundEndedRef.current) return;
        const nextQ = buildQuestion(
          activeDistrict,
          updatedWordStats,
          updatedMissed,
          lastTargetRef.current,
        );
        lastTargetRef.current = nextQ.target.id;
        questionShownAtRef.current = Date.now();
        setQuestion(nextQ);
        if (nextQ.isRat) {
          setBossLine(pickBossLine('ratSpawn'));
        }
        setFeedbackTile(null);
        setLocked(false);
      }, 190);
    } else {
      // Miss handling (with Gold Tooth charm protection!)
      setFeedbackTile({ id: option.id, kind: 'miss' });
      setRoundMisses((m) => m + 1);
      triggerShake();
      playMissBuzz(soundEnabled);
      vibrate(110, hapticsEnabled);

      if (goldToothReady) {
        setGoldToothReady(false);
        setBossLine('Boss Henri: Gold Tooth saved your streak! Stay sharp.');
        spawnPopup('SAVED!', 'gold', 'GOLD TOOTH SHIELD', tileX, tileY);
      } else {
        setStreak(0);
        setTimeLeft((t) => Math.max(0, t - 1.5));
        setBossLine(pickBossLine('miss'));
        spawnPopup('-1.5s', 'rose', 'RAT ADDED', tileX, tileY);
      }

      // Add missed French word to Revenge Rat list
      setSave((prev) => ({
        ...prev,
        missedWords: prev.missedWords.includes(question.target.id)
          ? prev.missedWords
          : [...prev.missedWords, question.target.id],
        wordStats: {
          ...prev.wordStats,
          [question.target.id]: {
            hits: prev.wordStats[question.target.id]?.hits ?? 0,
            fastHits: prev.wordStats[question.target.id]?.fastHits ?? 0,
            misses: (prev.wordStats[question.target.id]?.misses ?? 0) + 1,
          },
        },
      }));

      window.setTimeout(() => {
        setFeedbackTile((cur) => (cur?.id === option.id ? null : cur));
      }, 260);
    }
  };

  const handleSafePick = (idx: number) => {
    if (pickedSafeIdx !== null) return;
    const reward = safeRewards[idx];
    if (!reward) return;
    setPickedSafeIdx(idx);
    playSafeCrack(save.settings.soundEnabled);
    vibrate([35, 25, 60], save.settings.hapticsEnabled);
    fireConfetti(true);

    setSave((prev) => ({
      ...prev,
      coins: reward.kind === 'coins' ? prev.coins + reward.amount : prev.coins,
      diamonds: reward.kind === 'diamonds' ? prev.diamonds + reward.amount : prev.diamonds,
      charmShards: reward.kind === 'shards' ? prev.charmShards + reward.amount : prev.charmShards,
    }));
  };

  const fusePercent = Math.max(0, Math.min(100, (timeLeft / ROUND_SECONDS) * 100));
  const isDanger = phase === 'PLAYING' && feverTime <= 0 && timeLeft <= 10;
  const isFever = phase === 'PLAYING' && feverTime > 0;
  const activeMult = getMultiplier(streak);
  const accuracy =
    roundHits + roundMisses > 0
      ? Math.round((roundHits / (roundHits + roundMisses)) * 100)
      : 100;
  const nextPlayableDistrict =
    activeDistrict < PLAYABLE_DISTRICTS ? activeDistrict + 1 : 1;

  // --- IDLE SCREEN ---
  if (phase === 'IDLE') {
    return (
      <div className="relative flex h-full flex-col justify-between px-4 pb-3 pt-2 overflow-hidden">
        {/* Region-themed ambient art & scrim */}
        {!heroImgFailed ? (
          <img
            src={regionTheme.image}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30"
          />
        ) : null}
        <div className={`pointer-events-none absolute inset-0 ${regionTheme.ambientGlow}`} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-950/75 via-zinc-950/60 to-zinc-950/95" />

        {/* Boss Henri Banner */}
        <div className={`relative rounded-2xl border ${regionTheme.accentBorder} bg-zinc-950/85 px-3.5 py-2 backdrop-blur-sm`}>
          <p className="text-[12px] font-medium leading-snug text-amber-100">
            {bossLine}
          </p>
        </div>

        {/* Hero Center Stage */}
        <div className="relative my-auto flex flex-col items-center text-center py-1.5">
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className={regionTheme.accentText}>{hideoutTier.emoji} {hideoutTier.name}</span>
            <span className="text-zinc-600">·</span>
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-zinc-300">
              <RegionFlag region={regionTheme.key} size="xs" />
              {regionTheme.label} Look
            </span>
          </div>

          <h1 className="mt-1.5 font-display text-[36px] font-bold leading-[1.04] tracking-tight text-zinc-50 text-balance drop-shadow-sm">
            Velvet <span className="text-amber-400">Cartel</span>
          </h1>
          <p className={`mt-1 text-xs font-semibold tracking-wide ${regionTheme.accentText}`}>
            {regionTheme.tagline}
          </p>

          {/* Current District & Region Preview Card */}
          <div className={`mt-4 w-full overflow-hidden rounded-3xl border ${regionTheme.accentBorder} bg-zinc-950/85 backdrop-blur-md text-left`}>
            <button
              type="button"
              onClick={onGoToMap}
              className="w-full px-4 pt-3.5 pb-2.5 text-left active:scale-[0.99] transition-transform"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${regionTheme.accentText} tabular-nums`}>
                  <RegionFlag region={districtMeta.regionKey} size="xs" />
                  #{districtMeta.number} · {districtMeta.region}
                </span>
                <span className="text-xs font-semibold text-amber-300">
                  Change Region
                </span>
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-zinc-50 leading-tight">
                {districtMeta.name}
              </div>
              <div className="mt-0.5 text-xs text-zinc-300">
                {districtMeta.city}
                <span className="mx-1.5 text-zinc-600">·</span>
                <span className="font-mono tabular-nums text-zinc-400">
                  Best ${save.bestScore.toLocaleString()}
                </span>
                <span className="mx-1.5 text-zinc-600">·</span>
                <span className="font-mono tabular-nums text-purple-300">
                  {save.missedWords.length} {save.missedWords.length === 1 ? 'Rat' : 'Rats'}
                </span>
              </div>
            </button>

            {/* Beginner French Snippet & Lore */}
            <button
              type="button"
              onClick={() => {
                unlockAudioEngine();
                speakFrench(regionTheme.snippet.fr, true);
                vibrate(12, save.settings.hapticsEnabled);
              }}
              className={`flex w-full items-start justify-between gap-2 border-t border-white/10 ${regionTheme.accentBg} px-4 py-2 text-left active:scale-[0.99] transition-transform`}
            >
              <div className="min-w-0">
                <div className="text-[11.5px] text-zinc-100 leading-snug">
                  <strong className="font-bold">“{regionTheme.snippet.fr}”</strong>{' '}
                  <span className="text-zinc-300">— {regionTheme.snippet.en}</span>
                </div>
                <p className="mt-0.5 text-[10.5px] text-zinc-300/90 leading-snug line-clamp-2">
                  {districtMeta.tip ?? regionTheme.snippet.note}
                </p>
              </div>
              <Volume2 className={`mt-0.5 h-4 w-4 shrink-0 ${regionTheme.accentText}`} />
            </button>
          </div>

          {/* Owned Flex Items Showcase */}
          {ownedFlexEmojis.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-lg" aria-label="Hideout trophies">
              {ownedFlexEmojis.slice(0, 10).map((em, i) => (
                <span key={`${em}-${i}`} className="drop-shadow-sm">
                  {em}
                </span>
              ))}
              {ownedFlexEmojis.length > 10 && (
                <span className="font-mono text-xs font-bold text-amber-300 tabular-nums">
                  +{ownedFlexEmojis.length - 10}
                </span>
              )}
            </div>
          )}

          {/* Compact Trait Strip */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] text-zinc-300">
            <span><span className="text-cyan-300 font-semibold">le</span> masc</span>
            <span className="text-zinc-600">·</span>
            <span><span className="text-pink-300 font-semibold">la</span> fem</span>
            <span className="text-zinc-600">·</span>
            <span>5-hit <span className="text-amber-300 font-semibold">Fever 3X</span></span>
            <span className="text-zinc-600">·</span>
            <span><span className="text-purple-300 font-semibold">fr-FR</span> voice</span>
          </div>
        </div>

        {/* Bottom Thumb Zone Start CTA */}
        <div className="relative pt-1">
          <button
            type="button"
            onClick={() => startRound(save.selectedDistrict, false)}
            className={`flex w-full min-h-[62px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r ${regionTheme.buttonGradient} px-6 text-lg font-extrabold tracking-wide text-zinc-950 shadow-lg active:scale-95 transition-transform`}
          >
            <Play className="h-5 w-5 fill-zinc-950" />
            <span>START HEIST</span>
          </button>
        </div>
      </div>
    );
  }

  // --- SAFE PICK REWARD SCREEN ---
  if (phase === 'SAFE_PICK') {
    const pickedReward = pickedSafeIdx !== null ? safeRewards[pickedSafeIdx] : null;
    const cleared = roundHits >= CLEAR_TARGET_HITS;

    return (
      <div className="relative flex h-full flex-col justify-between px-4 pb-3 pt-2 overflow-hidden">
        <div className="rounded-2xl border border-amber-400/35 bg-zinc-900/90 px-3.5 py-2.5">
          <p className="text-[12.5px] font-medium text-amber-100 leading-snug">
            {bossLine}
          </p>
        </div>

        {/* Round Summary */}
        <div className="my-auto flex flex-col items-center text-center">
          <p className="font-mono text-xs font-semibold tracking-wider text-emerald-400 tabular-nums">
            {cleared
              ? `${districtMeta.flag} ${districtMeta.city.toUpperCase()} · #${activeDistrict} CLEARED`
              : `${districtMeta.flag} ${districtMeta.city.toUpperCase()} · ${roundHits}/${CLEAR_TARGET_HITS} TARGET`}
          </p>
          <div className="mt-1 font-mono text-4xl font-bold text-amber-400 tabular-nums">
            +${roundCash.toLocaleString()}
          </div>

          <div className="mt-3 flex items-center gap-3 text-xs text-zinc-300 font-mono tabular-nums">
            <span>{roundHits} hits</span>
            <span className="text-zinc-600">·</span>
            <span>{accuracy}% acc</span>
            <span className="text-zinc-600">·</span>
            <span>x{getMultiplier(bestStreak)} peak</span>
            {ratsCleared > 0 && (
              <>
                <span className="text-zinc-600">·</span>
                <span className="text-purple-300">{ratsCleared} 🐀</span>
              </>
            )}
          </div>

          {/* Safe Picker Prompt */}
          <p className="mt-6 text-sm font-bold text-zinc-100">
            {pickedReward ? 'Vault cracked! Your cut:' : 'Tap 1 shaking safe to claim your bonus'}
          </p>

          <div className="mt-3 grid w-full grid-cols-3 gap-3">
            {safeRewards.map((rw, idx) => {
              const isPicked = pickedSafeIdx === idx;
              const isRevealed = pickedSafeIdx !== null;
              return (
                <button
                  key={`${rw.label}-${idx}`}
                  type="button"
                  disabled={isRevealed}
                  onClick={() => handleSafePick(idx)}
                  className={`flex min-h-[108px] flex-col items-center justify-center rounded-2xl border px-2 py-3 active:scale-95 transition-transform ${
                    isPicked
                      ? 'border-amber-400 bg-amber-500/20 shadow-lg shadow-amber-500/20'
                      : isRevealed
                        ? 'border-zinc-800 bg-zinc-900/50 opacity-50'
                        : 'border-emerald-500/40 bg-zinc-900 animate-safe-wobble'
                  }`}
                >
                  <span className="text-4xl leading-none">
                    {isRevealed ? rw.emoji : '🔐'}
                  </span>
                  <span className="mt-2 font-mono text-[11px] font-bold text-zinc-100 leading-tight text-center tabular-nums">
                    {isRevealed ? rw.label : `Safe #${idx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Hot Hand 2X Action */}
        <div className="space-y-2 pt-2">
          {pickedSafeIdx !== null ? (
            <button
              type="button"
              onClick={() => startRound(nextPlayableDistrict, hotHandTimer > 0)}
              className="flex w-full min-h-[64px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 px-4 text-base font-extrabold text-zinc-950 shadow-lg shadow-emerald-500/25 active:scale-95 transition-transform"
            >
              <Flame className="h-5 w-5 fill-zinc-950" />
              <span className="font-mono tabular-nums">
                {hotHandTimer > 0
                  ? `HOT HAND 2X (${hotHandTimer}s) → #${nextPlayableDistrict}`
                  : `PLAY DISTRICT #${nextPlayableDistrict}`}
              </span>
            </button>
          ) : (
            <div className="flex w-full min-h-[56px] items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900/70 text-xs font-semibold text-zinc-400">
              Pick a safe above to unlock Hot Hand 2X
            </div>
          )}

          <button
            type="button"
            onClick={() => setPhase('IDLE')}
            className="flex w-full min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs font-semibold text-zinc-400 active:scale-95 transition-transform"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Back to Vault Lobby</span>
          </button>
        </div>
      </div>
    );
  }

  // --- ACTIVE PLAYING SCREEN (VAULT BREACH) ---
  return (
    <div
      className={`relative flex h-full flex-col justify-between px-3.5 pb-2.5 pt-1.5 overflow-hidden ${
        shaking ? 'animate-screen-shake' : ''
      }`}
    >
      {/* Active region atmospheric backdrop */}
      {!heroImgFailed && (
        <img
          src={regionTheme.image}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setHeroImgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20"
        />
      )}
      <div className={`pointer-events-none absolute inset-0 ${regionTheme.ambientGlow}`} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-950/85 via-zinc-950/75 to-zinc-950/92" />
      {/* Fever Mode Gold Flash Overlay */}
      {isFever && (
        <div className="pointer-events-none absolute inset-0 border-2 border-amber-400/80 bg-amber-400/10 animate-fever-pulse rounded-xl" />
      )}

      {/* Low Time Red Edge Pulse (<10s) */}
      {isDanger && (
        <div className="pointer-events-none absolute inset-0 border-2 border-rose-500 bg-rose-500/10 animate-danger-edge rounded-xl" />
      )}

      {/* Floating Cash Popups */}
      {popups.map((p) => (
        <div
          key={p.id}
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          className="pointer-events-none absolute z-30 flex flex-col items-center animate-float-cash"
        >
          <span
            className={`font-mono text-2xl font-extrabold drop-shadow-md tabular-nums ${
              p.color === 'gold'
                ? 'text-amber-300'
                : p.color === 'purple'
                  ? 'text-purple-300'
                  : p.color === 'rose'
                    ? 'text-rose-400'
                    : p.color === 'cyan'
                      ? 'text-cyan-300'
                      : 'text-emerald-300'
            }`}
          >
            {p.text}
          </span>
          {p.sub && (
            <span className="font-mono text-[10px] font-bold tracking-wider text-zinc-100 whitespace-nowrap">
              {p.sub}
            </span>
          )}
        </div>
      ))}

      {/* TOP ZONE: Dynamite Fuse Bar + Stats + Boss Henri */}
      <div className="relative z-10 space-y-1.5">
        {/* Fuse Track */}
        <div className="flex items-center gap-2">
          <div className="relative h-3.5 flex-1 overflow-hidden rounded-full bg-zinc-900 border border-zinc-800">
            <div
              className={`h-full rounded-full transition-[width] duration-100 ease-linear ${
                isFever
                  ? 'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500'
                  : isDanger
                    ? 'bg-gradient-to-r from-rose-600 via-red-500 to-orange-400'
                    : 'bg-gradient-to-r from-emerald-400 via-amber-400 to-pink-500'
              }`}
              style={{ width: `${fusePercent}%` }}
            />
          </div>
          <span
            className={`font-mono text-sm font-bold tabular-nums w-12 text-right ${
              isFever ? 'text-amber-300' : isDanger ? 'text-rose-400' : 'text-zinc-100'
            }`}
          >
            {isFever ? `${feverTime.toFixed(1)}s` : `${timeLeft.toFixed(1)}s`}
          </span>
        </div>

        {/* Boss Henri 1-line Banner */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-1.5">
          <p className="truncate text-[11.5px] font-medium text-amber-100">
            {bossLine}
          </p>
          <span className="font-mono text-[11px] font-bold text-amber-400 tabular-nums shrink-0">
            ${roundCash.toLocaleString()}
          </span>
        </div>

        {/* Active Round Micro Strip */}
        <div className="flex items-center justify-between px-1 text-[11px] font-mono tabular-nums text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5">
              <RegionFlag region={regionTheme.key} size="xs" />
              #{activeDistrict}
            </span>
            <span>·</span>
            <span>{roundHits} hits</span>
            {goldToothReady && (
              <>
                <span>·</span>
                <span className="inline-flex items-center gap-0.5 text-yellow-300 font-semibold">
                  <Shield className="h-3 w-3" /> Tooth
                </span>
              </>
            )}
            {hotHandActive && (
              <>
                <span>·</span>
                <span className="text-emerald-300 font-semibold">HOT 2X</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => endRound(roundCash, roundHits)}
            className="text-zinc-500 font-sans font-semibold active:scale-95 transition-transform"
          >
            Cash Out
          </button>
        </div>
      </div>

      {/* CENTER EYE ZONE: English Target Card */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-2">
        {question && (
          <div
            key={`${question.target.id}-${roundHits}`}
            className={`w-full rounded-3xl border px-5 py-5 text-center animate-card-pop ${
              isFever
                ? 'border-amber-400 bg-gradient-to-b from-amber-500/20 to-zinc-900/95 shadow-lg shadow-amber-500/20'
                : question.isRat
                  ? 'border-purple-400/80 bg-gradient-to-b from-purple-950/60 to-zinc-900/95 shadow-lg shadow-purple-500/20'
                  : 'border-zinc-700/80 bg-gradient-to-b from-zinc-900 to-zinc-950'
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span
                className={`font-mono font-bold tabular-nums ${
                  isFever
                    ? 'text-amber-300'
                    : question.isRat
                      ? 'text-purple-300'
                      : 'text-emerald-400'
                }`}
              >
                {isFever
                  ? 'FEVER 3X · PAUSED'
                  : question.isRat
                    ? '🐀 5X BOUNTY RAT'
                    : `STREAK ${streak}`}
              </span>

              <span className="inline-flex items-center gap-1 font-mono font-extrabold text-amber-400 tabular-nums">
                <Sparkles className="h-3.5 w-3.5" />
                x{activeMult * (isFever ? 3 : 1)}
              </span>
            </div>

            <div className="mt-3 font-display text-[36px] font-bold leading-none tracking-tight text-zinc-50 text-balance">
              {question.target.en}
            </div>

            <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-zinc-400">
              {question.showHint ? (
                <span className="text-amber-300/90 font-medium">
                  Training hint active
                </span>
              ) : (
                <span>Pure French recall</span>
              )}
              {lastAnsweredFr && (
                <>
                  <span className="text-zinc-700">·</span>
                  <button
                    type="button"
                    onClick={() => speakFrench(lastAnsweredFr, true)}
                    className="inline-flex items-center gap-1 text-zinc-300 active:scale-95 transition-transform"
                    aria-label={`Replay pronunciation of ${lastAnsweredFr}`}
                  >
                    <Volume2 className="h-3 w-3" />
                    <span>{lastAnsweredFr}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* LOWER THUMB ZONE: 2x3 Chunky French Vault Tiles */}
      <div className="relative z-10 grid grid-cols-2 gap-2.5 pt-1">
        {question?.options.map((opt, idx) => {
          const isTarget = opt.id === question.target.id;
          const isHinted = isTarget && question.showHint;
          const isRatTile = isTarget && question.isRat;
          const isHit = feedbackTile?.id === opt.id && feedbackTile.kind === 'hit';
          const isMiss = feedbackTile?.id === opt.id && feedbackTile.kind === 'miss';

          let tileClasses = `${regionTheme.tileStyle} text-zinc-50`;

          if (isRatTile) {
            tileClasses =
              'border-purple-400 bg-gradient-to-b from-purple-950/80 to-zinc-900 text-purple-50 animate-rat-border shadow-md shadow-purple-500/20';
          } else if (isHinted) {
            tileClasses =
              'border-amber-400/75 bg-gradient-to-b from-amber-950/55 to-emerald-950/50 text-amber-50 shadow-sm shadow-amber-500/15';
          }

          if (isHit) {
            tileClasses =
              'border-amber-300 bg-gradient-to-b from-amber-400 to-emerald-500 text-zinc-950 animate-tile-hit';
          } else if (isMiss) {
            tileClasses =
              'border-rose-500 bg-rose-950/80 text-rose-100';
          }

          return (
            <button
              key={`${opt.id}-${idx}`}
              type="button"
              onClick={() => handleTileTap(opt, idx)}
              className={`relative flex min-h-[78px] flex-col items-center justify-center rounded-2xl border-2 px-2.5 py-2 text-center active:scale-95 transition-transform duration-100 ${tileClasses}`}
            >
              {/* Top Corner Badges */}
              <div className="mb-1 flex w-full items-center justify-between gap-1 min-h-[18px]">
                <GenderChip gender={opt.gender} compact />
                {isRatTile && (
                  <span className="font-mono text-[10px] font-bold text-purple-200 whitespace-nowrap">
                    🐀 5X
                  </span>
                )}
              </div>

              <span className="text-[19px] font-bold leading-tight tracking-tight break-words max-w-full">
                {opt.fr}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
