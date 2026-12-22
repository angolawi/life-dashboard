import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Dumbbell,
  HeartPulse,
  Info,
  Pause,
  Play,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Trash2,
  TrendingUp
} from 'lucide-react';
import {
  ConditioningSession,
  TatameExercise,
  TatameExerciseLogEntry,
  TatameWorkoutFrequency,
  TatameWorkoutLevel,
  TatameWorkoutLog
} from '../../types';
import { ExerciseMediaModal } from './ExerciseMediaModal';
import {
  FORCA_NO_TATAME_PROGRAMS,
  KEY_MOVEMENTS_GUIDE,
  LEVEL_METADATA,
  PROGRESSION_RULES,
  RPE_SCALE
} from '../../data/forcaNoTatamePlan';

interface TatameWorkoutsViewProps {
  selectedDate: string;
  workoutLogs: TatameWorkoutLog[];
  conditioningSessions: ConditioningSession[];
  onSaveWorkoutLog: (log: TatameWorkoutLog) => void;
  onDeleteWorkoutLog: (id: string) => void;
  onSaveConditioningSession: (session: ConditioningSession) => void;
}

function parseRestToSeconds(restText: string): number {
  const lower = restText.toLowerCase();
  const minMatch = lower.match(/(\d+(?:[.,]\d+)?)\s*(?:–|-)?\s*(?:\d+(?:[.,]\d+)?)?\s*min/);
  if (minMatch) {
    return Math.round(parseFloat(minMatch[1].replace(',', '.')) * 60);
  }
  const secMatch = lower.match(/(\d+)\s*(?:–|-)?\s*(?:\d+)?\s*s/);
  if (secMatch) {
    return parseInt(secMatch[1], 10);
  }
  return 60;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const TIMER_PRESETS = [45, 60, 90, 120, 180];

export const TatameWorkoutsView: React.FC<TatameWorkoutsViewProps> = ({
  selectedDate,
  workoutLogs,
  conditioningSessions,
  onSaveWorkoutLog,
  onDeleteWorkoutLog,
  onSaveConditioningSession
}) => {
  const [activeMode, setActiveMode] = useState<'workouts' | 'pilates'>('workouts');

  // Nível padrão: Iniciante (conforme escolha do usuário)
  const [selectedLevel, setSelectedLevel] = useState<TatameWorkoutLevel>('INICIANTE');
  const [selectedFrequency, setSelectedFrequency] = useState<TatameWorkoutFrequency>(2);
  const [selectedSessionId, setSelectedSessionId] = useState<string>('ini-2x-a');
  const [showGuide, setShowGuide] = useState(false);
  const [previewExercise, setPreviewExercise] = useState<TatameExercise | null>(null);

  // Estado da sessão atual
  const [editingLogId, setEditingLogId] = useState<string | null>(null);
  const [entriesMap, setEntriesMap] = useState<Record<string, TatameExerciseLogEntry>>({});
  const [overallRpe, setOverallRpe] = useState<number>(7);
  const [notes, setNotes] = useState<string>('');
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Timer de pausa
  const [timerSeconds, setTimerSeconds] = useState<number>(60);
  const [timerRemaining, setTimerRemaining] = useState<number>(60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerLabel, setTimerLabel] = useState<string>('');

  // Pilates state
  const existingPilates = conditioningSessions.find(
    (s) => s.date === selectedDate && s.type === 'PILATES_18H'
  );
  const [pilatesStatus, setPilatesStatus] = useState<'ATTENDED' | 'SKIPPED' | 'PASSIVE_REST'>(
    existingPilates?.attendanceStatus || 'ATTENDED'
  );
  const [decompressionImpact, setDecompressionImpact] = useState<'HIGH' | 'MODERATE' | 'LOW'>(
    existingPilates?.decompressionImpact || 'HIGH'
  );
  const [pilatesNotes, setPilatesNotes] = useState<string>(existingPilates?.notes || '');

  const availableFrequencies = useMemo(() => {
    const freqs = FORCA_NO_TATAME_PROGRAMS.filter((p) => p.level === selectedLevel).map(
      (p) => p.frequency
    );
    return Array.from(new Set(freqs)).sort((a, b) => a - b) as TatameWorkoutFrequency[];
  }, [selectedLevel]);

  const activeProgram = useMemo(() => {
    return (
      FORCA_NO_TATAME_PROGRAMS.find(
        (p) => p.level === selectedLevel && p.frequency === selectedFrequency
      ) || FORCA_NO_TATAME_PROGRAMS.find((p) => p.level === selectedLevel) || FORCA_NO_TATAME_PROGRAMS[0]
    );
  }, [selectedLevel, selectedFrequency]);

  const activeSession = useMemo(() => {
    return (
      activeProgram.sessions.find((s) => s.id === selectedSessionId) || activeProgram.sessions[0]
    );
  }, [activeProgram, selectedSessionId]);

  // Ajusta frequência/sessão quando nível muda
  useEffect(() => {
    if (!availableFrequencies.includes(selectedFrequency)) {
      setSelectedFrequency(availableFrequencies[0]);
    }
  }, [availableFrequencies, selectedFrequency]);

  useEffect(() => {
    if (!activeProgram.sessions.some((s) => s.id === selectedSessionId)) {
      setSelectedSessionId(activeProgram.sessions[0].id);
    }
  }, [activeProgram, selectedSessionId]);

  // Timer countdown effect
  useEffect(() => {
    if (!timerRunning) return;
    if (timerRemaining <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setTimerRemaining((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerRemaining]);

  // Última carga registrada por exercício (para referência de progressão da p. 12)
  const lastExerciseRecordMap = useMemo(() => {
    const map: Record<string, { date: string; loadKg?: number; actualReps?: string; rpe?: number }> = {};
    const sorted = [...workoutLogs].sort((a, b) => b.date.localeCompare(a.date));
    for (const log of sorted) {
      for (const entry of log.entries) {
        if (!map[entry.exerciseId] && (entry.loadKg !== undefined || entry.actualReps)) {
          map[entry.exerciseId] = {
            date: log.date,
            loadKg: entry.loadKg,
            actualReps: entry.actualReps,
            rpe: entry.rpe
          };
        }
      }
    }
    return map;
  }, [workoutLogs]);

  // Carrega dados se já existir um log para a data e sessão selecionada
  useEffect(() => {
    const match = workoutLogs.find(
      (l) => l.date === selectedDate && l.sessionPlanId === activeSession.id
    );
    if (match) {
      setEditingLogId(match.id);
      const map: Record<string, TatameExerciseLogEntry> = {};
      match.entries.forEach((e) => {
        map[e.exerciseId] = e;
      });
      setEntriesMap(map);
      setOverallRpe(match.overallRpe || 7);
      setNotes(match.notes || '');
    } else {
      setEditingLogId(null);
      setEntriesMap({});
      setOverallRpe(selectedLevel === 'INICIANTE' ? 7 : 8);
      setNotes('');
    }
  }, [selectedDate, activeSession.id, workoutLogs, selectedLevel]);

  const startRestTimer = (seconds: number, label: string = '') => {
    setTimerSeconds(seconds);
    setTimerRemaining(seconds);
    setTimerLabel(label);
    setTimerRunning(true);
  };

  const updateEntry = (exerciseId: string, patch: Partial<TatameExerciseLogEntry>) => {
    setEntriesMap((prev) => {
      const current = prev[exerciseId] ?? { exerciseId, completed: false };
      return {
        ...prev,
        [exerciseId]: {
          ...current,
          ...patch
        }
      };
    });
  };

  const completedCount = activeSession.exercises.filter(
    (ex) => entriesMap[ex.id]?.completed
  ).length;

  const handleSaveWorkout = () => {
    const entries: TatameExerciseLogEntry[] = activeSession.exercises.map((ex) => ({
      exerciseId: ex.id,
      completed: !!entriesMap[ex.id]?.completed,
      loadKg: entriesMap[ex.id]?.loadKg,
      actualReps: entriesMap[ex.id]?.actualReps,
      rpe: entriesMap[ex.id]?.rpe
    }));

    const log: TatameWorkoutLog = {
      id: editingLogId || `tw-${Date.now()}`,
      date: selectedDate,
      programId: activeProgram.id,
      sessionPlanId: activeSession.id,
      sessionTitle: `${activeSession.code} — ${activeSession.title}`,
      level: activeProgram.level,
      frequency: activeProgram.frequency,
      overallRpe,
      entries,
      notes: notes.trim() || undefined,
      completedAt: new Date().toISOString()
    };

    onSaveWorkoutLog(log);
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2500);
  };

  const handleSavePilates = () => {
    const session: ConditioningSession = {
      id: existingPilates?.id || `cond-pilates-${Date.now()}`,
      date: selectedDate,
      type: 'PILATES_18H',
      weekCycle: 1,
      completed: pilatesStatus === 'ATTENDED',
      attendanceStatus: pilatesStatus,
      decompressionImpact,
      cadenceAdherence: true,
      pseAverage: 4,
      barefootConfirmed: true,
      notes: pilatesNotes || 'Sessão de Pilates 18h com foco em descompressão articular.'
    };
    onSaveConditioningSession(session);
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2500);
  };

  const handleEditHistoryLog = (log: TatameWorkoutLog) => {
    setActiveMode('workouts');
    setSelectedLevel(log.level);
    setSelectedFrequency(log.frequency);
    setSelectedSessionId(log.sessionPlanId);
    setEditingLogId(log.id);
    const map: Record<string, TatameExerciseLogEntry> = {};
    log.entries.forEach((e) => {
      map[e.exerciseId] = e;
    });
    setEntriesMap(map);
    setOverallRpe(log.overallRpe);
    setNotes(log.notes || '');
  };

  const sortedHistory = useMemo(
    () => [...workoutLogs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8),
    [workoutLogs]
  );

  return (
    <div className="space-y-4 pb-20">
      {/* Switcher Workouts (Força no Tatame) vs Pilates */}
      <div className="flex flex-wrap gap-2 bg-slate-100/80 p-1 rounded-2xl w-fit border border-slate-200/80">
        <button
          onClick={() => setActiveMode('workouts')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
            activeMode === 'workouts'
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
          }`}
        >
          <Dumbbell className="w-4 h-4" />
          <span>Força no Tatame (Workouts)</span>
        </button>

        <button
          onClick={() => setActiveMode('pilates')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
            activeMode === 'pilates'
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
          }`}
        >
          <HeartPulse className="w-4 h-4" />
          <span>Pilates 18:00 (Mirele)</span>
        </button>
      </div>

      {activeMode === 'workouts' ? (
        <div className="space-y-4">
          {/* Header & Seletores de Nível / Frequência */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-clean space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                  Caderno Força no Tatame
                </span>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 mt-1.5">
                  {activeProgram.title}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{activeProgram.focus}</p>
              </div>
              <button
                onClick={() => setShowGuide((v) => !v)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-purple-700 bg-slate-50 hover:bg-purple-50 border border-slate-200 rounded-xl flex items-center gap-1.5 transition-colors self-start"
              >
                <Info className="w-4 h-4 text-purple-600" />
                <span>{showGuide ? 'Ocultar Guia' : 'Guia (RPE / Progressão)'}</span>
              </button>
            </div>

            {/* Guia colapsável */}
            {showGuide && (
              <div className="p-4 bg-purple-50/40 rounded-xl border border-purple-200 space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-900 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                      Escala RPE (Esforço Percebido)
                    </h4>
                    <div className="space-y-1">
                      {RPE_SCALE.map((item) => (
                        <div key={item.value} className="flex items-center gap-2 text-[11px]">
                          <span className="w-6 h-5 rounded bg-purple-600 text-white font-mono font-bold flex items-center justify-center">
                            {item.value}
                          </span>
                          <span className="font-semibold text-slate-800">{item.label}:</span>
                          <span className="text-slate-600">{item.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-900 flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-purple-600" />
                      Ajustes Semanais (Progressão)
                    </h4>
                    <div className="space-y-1.5">
                      {PROGRESSION_RULES.map((rule) => (
                        <div key={rule.type} className="bg-white/80 p-2 rounded-lg border border-purple-100 text-[11px]">
                          <span className="font-bold text-slate-900">
                            {rule.symbol} {rule.title}:
                          </span>{' '}
                          <span className="text-slate-600">{rule.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-purple-200/70">
                  <h4 className="font-bold text-purple-900 mb-2">4 Movimentos-Chave (Execução)</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {KEY_MOVEMENTS_GUIDE.map((mv) => (
                      <div key={mv.number} className="bg-white/90 p-2.5 rounded-lg border border-purple-100 text-[11px] space-y-1">
                        <div className="font-bold text-slate-900">
                          {mv.number}. {mv.name}
                        </div>
                        <div className="text-[10px] text-purple-700 font-semibold">{mv.muscles}</div>
                        <p className="text-slate-600 leading-snug">{mv.howTo}</p>
                        <div className="text-[10px] font-mono text-slate-500 pt-0.5">{mv.defaultParams}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Seletor de Nível */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-slate-100">
              {(['INICIANTE', 'INTERMEDIARIO', 'AVANCADO'] as TatameWorkoutLevel[]).map((lvl) => {
                const meta = LEVEL_METADATA[lvl];
                const isActive = selectedLevel === lvl;
                return (
                  <button
                    key={lvl}
                    onClick={() => setSelectedLevel(lvl)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isActive
                        ? 'bg-purple-50 border-purple-500 ring-2 ring-purple-500/15'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-bold ${isActive ? 'text-purple-900' : 'text-slate-800'}`}>
                        {meta.label}
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                        isActive ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {meta.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{meta.goal}</p>
                  </button>
                );
              })}
            </div>

            {/* Frequência semanal + divisão */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-700">Frequência:</span>
                {availableFrequencies.map((freq) => (
                  <button
                    key={freq}
                    onClick={() => setSelectedFrequency(freq)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                      selectedFrequency === freq
                        ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {freq}× / semana
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-slate-500 font-medium">
                {activeProgram.weeklySplitNote}
              </span>
            </div>

            <div className="bg-slate-50 rounded-xl px-3 py-2 border border-slate-200/70 text-[11px] text-slate-600">
              <span className="font-bold text-slate-800">Progressão:</span> {activeProgram.progressionRule}
            </div>
          </div>

          {/* Cronômetro de Pausa */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-clean flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                timerRunning
                  ? 'bg-purple-600 text-white border-purple-600 animate-pulse'
                  : timerRemaining === 0
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-purple-50 text-purple-600 border-purple-200'
              }`}>
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black font-mono text-slate-900">
                    {formatTimer(timerRemaining)}
                  </span>
                  {timerRemaining === 0 && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      Pausa concluída!
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500">
                  {timerLabel ? `Descanso: ${timerLabel}` : 'Cronômetro de pausa entre séries'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {TIMER_PRESETS.map((preset) => (
                <button
                  key={preset}
                  onClick={() => startRestTimer(preset, `${preset}s`)}
                  className={`px-2 py-1 text-[11px] font-mono font-bold rounded-lg border transition-colors ${
                    timerSeconds === preset && timerRunning
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-purple-50 hover:text-purple-700'
                  }`}
                >
                  {preset >= 60 ? `${preset / 60}m${preset % 60 ? preset % 60 : ''}` : `${preset}s`}
                </button>
              ))}
              <button
                onClick={() => {
                  if (timerRemaining === 0) {
                    setTimerRemaining(timerSeconds);
                    setTimerRunning(true);
                  } else {
                    setTimerRunning((r) => !r);
                  }
                }}
                className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 transition-colors"
                title={timerRunning ? 'Pausar' : 'Iniciar'}
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{timerRunning ? 'Pausar' : 'Iniciar'}</span>
              </button>
              <button
                onClick={() => {
                  setTimerRunning(false);
                  setTimerRemaining(timerSeconds);
                  setTimerLabel('');
                }}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors"
                title="Resetar"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Seletor de Sessão */}
          <div className="flex flex-wrap gap-2">
            {activeProgram.sessions.map((session) => {
              const isSelected = session.id === activeSession.id;
              return (
                <button
                  key={session.id}
                  onClick={() => setSelectedSessionId(session.id)}
                  className={`px-4 py-2.5 rounded-xl border text-left transition-all flex-1 min-w-[140px] ${
                    isSelected
                      ? 'bg-purple-50 border-purple-500 text-purple-900 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="text-xs font-bold">{session.code}</div>
                  <div className="text-[11px] opacity-80 truncate">{session.title}</div>
                </button>
              );
            })}
          </div>

          {/* Lista de Exercícios da Sessão */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3 shadow-clean">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {activeSession.code} — {activeSession.title}
                </h3>
                <p className="text-xs text-slate-500">{activeSession.subtitle}</p>
              </div>
              <span className="text-[11px] font-mono font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                {completedCount} / {activeSession.exercises.length} feitos
              </span>
            </div>

            <div className="space-y-3">
              {activeSession.exercises.map((ex) => {
                const entry = entriesMap[ex.id] || { exerciseId: ex.id, completed: false };
                const isDone = entry.completed;
                const lastRef = lastExerciseRecordMap[ex.id];
                const restSecs = parseRestToSeconds(ex.rest);

                return (
                  <div
                    key={ex.id}
                    className={`p-3.5 rounded-xl border transition-all space-y-2.5 ${
                      isDone
                        ? 'bg-purple-50/40 border-purple-200'
                        : 'bg-white border-slate-200 hover:border-purple-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        onClick={() => updateEntry(ex.id, { completed: !isDone })}
                        className="flex items-start gap-3 cursor-pointer flex-1"
                      >
                        <div
                          className={`w-6 h-6 mt-0.5 rounded-lg flex items-center justify-center border flex-shrink-0 transition-all ${
                            isDone
                              ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>

                        <div className="space-y-1 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {ex.catalogNumber !== undefined && (
                              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white">
                                #{ex.catalogNumber}
                              </span>
                            )}
                            <span
                              className={`text-xs sm:text-sm font-bold ${
                                isDone ? 'line-through text-slate-400' : 'text-slate-900'
                              }`}
                            >
                              {ex.name}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                            <span className="font-bold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200">
                              {ex.sets} × {ex.repsOrDuration}
                            </span>
                            <span className="text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                              Pausa: {ex.rest}
                            </span>
                            {ex.rpe && (
                              <span className="text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                                RPE {ex.rpe}
                              </span>
                            )}
                          </div>

                          {(ex.functionalFocus || ex.effortNote) && (
                            <p className="text-[11px] text-slate-600 leading-snug font-sans">
                              {ex.functionalFocus || ex.effortNote}
                            </p>
                          )}

                          {lastRef && (
                            <p className="text-[10px] text-slate-500 font-mono">
                              Último registro ({new Date(lastRef.date + 'T12:00:00').toLocaleDateString('pt-BR')}):{' '}
                              {lastRef.loadKg !== undefined ? `${lastRef.loadKg} kg` : '—'}
                              {lastRef.actualReps ? ` • ${lastRef.actualReps} reps` : ''}
                              {lastRef.rpe ? ` • RPE ${lastRef.rpe}` : ''}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <button
                          onClick={() => setPreviewExercise(ex)}
                          className="px-2.5 py-1.5 rounded-lg border border-purple-200 bg-purple-50 hover:bg-purple-100 text-[11px] font-bold text-purple-700 flex items-center gap-1 transition-colors"
                          title={`Ver execução: ${ex.name}`}
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Execução</span>
                        </button>
                        <button
                          onClick={() => startRestTimer(restSecs, ex.name)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-purple-50 hover:border-purple-300 text-[11px] font-bold text-slate-700 hover:text-purple-700 flex items-center gap-1 transition-colors"
                          title={`Iniciar descanso de ${ex.rest}`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">{ex.rest}</span>
                        </button>
                      </div>
                    </div>

                    {/* Inputs compactos de carga / reps / RPE */}
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 pl-9">
                      <div>
                        <label className="text-[10px] font-semibold text-slate-500 block">
                          Carga (kg)
                        </label>
                        <input
                          type="number"
                          step="0.5"
                          placeholder={lastRef?.loadKg !== undefined ? String(lastRef.loadKg) : 'ex: 20'}
                          value={entry.loadKg ?? ''}
                          onChange={(e) =>
                            updateEntry(ex.id, {
                              loadKg: e.target.value === '' ? undefined : parseFloat(e.target.value)
                            })
                          }
                          className="w-full mt-0.5 px-2 py-1 text-xs font-mono border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-500"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-semibold text-slate-500 block">
                          Reps feitas
                        </label>
                        <input
                          type="text"
                          placeholder={ex.repsOrDuration}
                          value={entry.actualReps ?? ''}
                          onChange={(e) =>
                            updateEntry(ex.id, {
                              actualReps: e.target.value || undefined
                            })
                          }
                          className="w-full mt-0.5 px-2 py-1 text-xs font-mono border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-500"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-semibold text-slate-500 block">
                          RPE (1–10)
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={10}
                          placeholder={ex.rpe || '7'}
                          value={entry.rpe ?? ''}
                          onChange={(e) =>
                            updateEntry(ex.id, {
                              rpe: e.target.value === '' ? undefined : Number(e.target.value)
                            })
                          }
                          className="w-full mt-0.5 px-2 py-1 text-xs font-mono border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-500"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Finalização & Salvar Workout */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-4 shadow-clean">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  RPE Geral da Sessão (Percepção de Esforço)
                </label>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg bg-purple-50 text-purple-700 border border-purple-200">
                  RPE {overallRpe} / 10
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={overallRpe}
                onChange={(e) => setOverallRpe(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-2 bg-slate-100 rounded-lg"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Notas e Ajustes para a Próxima Semana
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: Aumentar 2 kg no supino no solo; manter técnica firme no búlgaro..."
                className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-600"
              />
            </div>

            <button
              onClick={handleSaveWorkout}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all"
            >
              <Check className="w-4 h-4" />
              <span>
                {savedFeedback
                  ? 'Workout salvo com sucesso!'
                  : `${editingLogId ? 'Atualizar' : 'Salvar'} Workout (${activeSession.code})`}
              </span>
            </button>
          </div>

          {/* Histórico Recente */}
          {sortedHistory.length > 0 && (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-3 shadow-clean">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Últimos Workouts Registrados ({workoutLogs.length})
              </h3>
              <div className="space-y-2">
                {sortedHistory.map((log) => {
                  const done = log.entries.filter((e) => e.completed).length;
                  return (
                    <div
                      key={log.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-purple-200 transition-colors"
                    >
                      <button
                        onClick={() => handleEditHistoryLog(log)}
                        className="text-left flex-1"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{log.sessionTitle}</span>
                          <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-purple-100 text-purple-700">
                            {LEVEL_METADATA[log.level].label} {log.frequency}×
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                          {new Date(log.date + 'T12:00:00').toLocaleDateString('pt-BR')} • {done}/
                          {log.entries.length} exercícios • RPE {log.overallRpe}/10
                        </div>
                      </button>
                      <button
                        onClick={() => onDeleteWorkoutLog(log.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                        title="Excluir workout"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* PILATES MODULE (Prof. Mirele - 18:00) */
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-4 shadow-clean">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
                Prehab & Descompressão
              </span>
              <h2 className="text-base font-bold text-slate-900 mt-0.5">Pilates das 18:00 (Prof. Mirele)</h2>
              <p className="text-xs text-slate-500">Mobilidade de quadril, estabilidade de core e alívio espinhal</p>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Status de Presença no Pilates:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'ATTENDED', label: 'Compareceu', desc: 'Sessão completa' },
                { id: 'SKIPPED', label: 'Pulou', desc: 'Falta no estúdio' },
                { id: 'PASSIVE_REST', label: 'Descanso', desc: 'Passivo programado' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPilatesStatus(item.id as 'ATTENDED' | 'SKIPPED' | 'PASSIVE_REST')}
                  className={`py-3 px-2 text-center rounded-xl border text-xs transition-all ${
                    pilatesStatus === item.id
                      ? 'bg-purple-50 border-purple-500 text-purple-900 font-bold shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div>{item.label}</div>
                  <div className="text-[11px] text-slate-400 font-normal mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {pilatesStatus === 'ATTENDED' && (
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="text-xs font-semibold text-slate-700 block">
                Impacto na Descompressão Lombar e Torácica:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'HIGH', label: 'Alívio Alto', desc: 'Coluna leve e solta' },
                  { id: 'MODERATE', label: 'Moderado', desc: 'Melhora padrão' },
                  { id: 'LOW', label: 'Baixo / Rígido', desc: 'Ainda com tensão' }
                ].map((lvl) => (
                  <button
                    key={lvl.id}
                    onClick={() => setDecompressionImpact(lvl.id as 'HIGH' | 'MODERATE' | 'LOW')}
                    className={`py-2 px-2 text-center rounded-xl border text-xs transition-all ${
                      decompressionImpact === lvl.id
                        ? 'bg-purple-50 border-purple-500 text-purple-900 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div>{lvl.label}</div>
                    <div className="text-[11px] text-slate-400 font-normal">{lvl.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Observações de Pilates:
            </label>
            <textarea
              rows={2}
              value={pilatesNotes}
              onChange={(e) => setPilatesNotes(e.target.value)}
              placeholder="Observações da sessão de Pilates: ajustes do reformer, abertura de quadril..."
              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-600"
            />
          </div>

          <button
            onClick={handleSavePilates}
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all"
          >
            <Check className="w-4 h-4" />
            <span>{savedFeedback ? 'Check-in salvo!' : 'Salvar Check-in Pilates'}</span>
          </button>
        </div>
      )}

      <ExerciseMediaModal
        exercise={previewExercise}
        onClose={() => setPreviewExercise(null)}
      />
    </div>
  );
};
