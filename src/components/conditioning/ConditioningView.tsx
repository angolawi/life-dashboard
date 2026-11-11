import React, { useState } from 'react';
import { Dumbbell, ShieldAlert, CheckCircle2, Info, Sparkles, AlertTriangle, Footprints, HeartPulse, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { ConditioningSession, ConditioningType } from '../../types';
import { SAMUEL_SARAIVA_WEEKS, SAMUEL_SARAIVA_GUIDELINES } from '../../data/samuelSaraivaPlan';
import { formatDisplayDate } from '../../hooks/useDailySchedule';

interface ConditioningViewProps {
  selectedDate: string;
  sessions: ConditioningSession[];
  onSaveSession: (session: ConditioningSession) => void;
}

export const ConditioningView: React.FC<ConditioningViewProps> = ({
  selectedDate,
  sessions,
  onSaveSession
}) => {
  const existingSession = sessions.find((s) => s.date === selectedDate);

  const [activeTab, setActiveTab] = useState<'saraiva' | 'pilates'>('saraiva');
  const [weekCycle, setWeekCycle] = useState<number>(existingSession?.weekCycle || 1);
  const [selectedWorkout, setSelectedWorkout] = useState<'treinoA' | 'treinoB'>(
    existingSession?.type === 'SC_TREINO_B' ? 'treinoB' : 'treinoA'
  );
  const [barefootConfirmed, setBarefootConfirmed] = useState(existingSession?.barefootConfirmed ?? true);
  const [cadenceAdherence, setCadenceAdherence] = useState(existingSession?.cadenceAdherence ?? true);
  const [pseAverage, setPseAverage] = useState(existingSession?.pseAverage || 7);
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>(() => {
    if (existingSession?.exercises) {
      const map: Record<string, boolean> = {};
      existingSession.exercises.forEach((ex) => {
        if (ex.completed) map[ex.id] = true;
      });
      return map;
    }
    return {};
  });
  const [notes, setNotes] = useState(existingSession?.notes || '');
  const [showCadenceInfo, setShowCadenceInfo] = useState(false);

  // Pilates state
  const [pilatesStatus, setPilatesStatus] = useState<'ATTENDED' | 'SKIPPED' | 'PASSIVE_REST'>(
    existingSession?.attendanceStatus || 'ATTENDED'
  );
  const [decompressionImpact, setDecompressionImpact] = useState<'HIGH' | 'MODERATE' | 'LOW'>(
    existingSession?.decompressionImpact || 'HIGH'
  );

  const workoutData = SAMUEL_SARAIVA_WEEKS[weekCycle] || SAMUEL_SARAIVA_WEEKS[1];
  const exercises = selectedWorkout === 'treinoA' ? workoutData.treinoA : workoutData.treinoB;

  const toggleExercise = (id: string) => {
    setCompletedExercises((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSaveSaraiva = () => {
    const session: ConditioningSession = {
      id: existingSession?.id || `cond-${Date.now()}`,
      date: selectedDate,
      type: selectedWorkout === 'treinoA' ? 'SC_TREINO_A' : 'SC_TREINO_B',
      weekCycle,
      completed: true,
      cadenceAdherence,
      pseAverage,
      barefootConfirmed,
      notes,
      exercises: exercises.map((ex) => ({
        ...ex,
        completed: !!completedExercises[ex.id]
      }))
    };
    onSaveSession(session);
  };

  const handleSavePilates = () => {
    const session: ConditioningSession = {
      id: existingSession?.id || `cond-pilates-${Date.now()}`,
      date: selectedDate,
      type: 'PILATES_18H',
      weekCycle,
      completed: pilatesStatus === 'ATTENDED',
      attendanceStatus: pilatesStatus,
      decompressionImpact,
      cadenceAdherence: true,
      pseAverage: 4,
      barefootConfirmed: true,
      notes: notes || 'Sessão de Pilates 18h com foco em descompressão articular.'
    };
    onSaveSession(session);
  };

  // Trava de segurança: PSE acima de 8 na musculação gera alerta de sobrecarga neural
  const isHighPseWarning = pseAverage >= 9;

  return (
    <div className="space-y-4 pb-20">
      {/* Switcher Samuel Saraiva vs Pilates */}
      <div className="flex space-x-2 bg-slate-100/80 p-1 rounded-2xl w-fit border border-slate-200/80">
        <button
          onClick={() => setActiveTab('saraiva')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-2 ${
            activeTab === 'saraiva'
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
          }`}
        >
          <Dumbbell className="w-4 h-4" />
          <span>Força BJJ (Samuel Saraiva - 6 Semanas)</span>
        </button>

        <button
          onClick={() => setActiveTab('pilates')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-2 ${
            activeTab === 'pilates'
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
          }`}
        >
          <HeartPulse className="w-4 h-4" />
          <span>Pilates 18:00 (Mirele)</span>
        </button>
      </div>

      {activeTab === 'saraiva' ? (
        <div className="space-y-4">
          {/* Header Card Protocolo Samuel Saraiva */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-clean">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                  Protocolo Oficial Samuel Saraiva
                </span>
                <h2 className="text-base font-bold text-slate-900 mt-1">Treino de Força para Jiu-Jitsu</h2>
                <p className="text-xs text-slate-500">Força funcional transferível pro tatame • 6 Semanas</p>
              </div>
              <button
                onClick={() => setShowCadenceInfo(!showCadenceInfo)}
                className="p-2 text-slate-600 hover:text-purple-700 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-200 text-xs flex items-center gap-1.5 transition-colors"
                title="Guia de Cadência e Diretrizes"
              >
                <Info className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-semibold hidden sm:inline">Guia</span>
              </button>
            </div>

            {/* Cadence Info Collapsible */}
            {showCadenceInfo && (
              <div className="mt-3 p-3.5 bg-purple-50/50 rounded-xl border border-purple-200 text-xs text-slate-700 space-y-2 animate-in fade-in">
                <div className="font-bold text-purple-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                  <span>Como ler as Cadências (Ex: 2011, 20X1, 1010):</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-purple-700 font-bold">1º dígito:</span> Fase Excêntrica (descida/alongamento)
                  </div>
                  <div>
                    <span className="text-purple-700 font-bold">2º dígito:</span> Transição no ponto de estiramento
                  </div>
                  <div>
                    <span className="text-purple-700 font-bold">3º dígito:</span> Fase Concêntrica (subida; X = explosão máxima)
                  </div>
                  <div>
                    <span className="text-purple-700 font-bold">4º dígito:</span> Transição final no topo
                  </div>
                </div>
                <p className="text-[11px] text-purple-800 italic pt-1 border-t border-purple-200/80">
                  Diretriz chave: Treinar descalço sempre que possível para ativar a base dos pés.
                </p>
              </div>
            )}

            {/* Week Cycle & Workout Switcher */}
            <div className="mt-4 space-y-3 pt-3 border-t border-slate-100">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Ciclo Atual (Semanas 1 a 6):
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {[1, 2, 3, 4, 5, 6].map((w) => (
                    <button
                      key={w}
                      onClick={() => setWeekCycle(w)}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                        weekCycle === w
                          ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Sem {w}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedWorkout('treinoA')}
                  className={`flex-1 py-2.5 text-xs font-bold rounded-xl border transition-all ${
                    selectedWorkout === 'treinoA'
                      ? 'bg-purple-50 text-purple-800 border-purple-400 shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  Treino A (Empurrar / Dominância Joelho)
                </button>
                <button
                  onClick={() => setSelectedWorkout('treinoB')}
                  className={`flex-1 py-2.5 text-xs font-bold rounded-xl border transition-all ${
                    selectedWorkout === 'treinoB'
                      ? 'bg-purple-50 text-purple-800 border-purple-400 shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  Treino B (Puxar / Cadeia Posterior)
                </button>
              </div>
            </div>
          </div>

          {/* TRAVA DE SEGURANÇA: Aviso Visual se PSE >= 9 */}
          {isHighPseWarning && (
            <div className="bg-rose-50 border border-rose-300 rounded-2xl p-4 shadow-sm animate-in fade-in">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wide">
                    ⚠️ TRAVA DE SEGURANÇA: PSE {pseAverage}/10 NA MUSCULAÇÃO
                  </h4>
                  <p className="text-xs text-rose-800 mt-1 leading-relaxed">
                    <strong>Atenção Atleta:</strong> Intensidade máxima (PSE 9 ou 10) é reservada exclusivamente ao <strong>tatame de Jiu-Jitsu</strong>. Levar a musculação até a falha gera fadiga do sistema nervoso central e sobrecarrega articulações, comprometendo os rolas do meio-dia. Reduza as cargas e mantenha a intensidade no teto de PSE 8.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Exercise List by Blocks (Blocos Conjugados de 3) */}
          <div className="space-y-4">
            {[1, 2, 3].map((blockNum) => {
              const blockExercises = exercises.filter((ex) => ex.block === blockNum);
              const blockTitle = 
                blockNum === 1 ? 'Bloco 1: Mobilidade & Ativação' :
                blockNum === 2 ? 'Bloco 2: Força Principal' :
                'Bloco 3: Core & Tracionamento Funcional';

              return (
                <div key={blockNum} className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3 shadow-clean">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      {blockTitle}
                    </span>
                    <span className="text-[10px] text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200 font-semibold font-mono">
                      {blockExercises.filter(e => completedExercises[e.id]).length} / {blockExercises.length} feitos
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {blockExercises.map((exercise) => {
                      const isDone = !!completedExercises[exercise.id];

                      return (
                        <div
                          key={exercise.id}
                          onClick={() => toggleExercise(exercise.id)}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                            isDone
                              ? 'bg-purple-50/40 border-purple-200'
                              : 'bg-white border-slate-200 hover:border-purple-200'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                                isDone
                                  ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                                  : 'border-slate-300 bg-white'
                              }`}
                            >
                              {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className={`text-xs font-bold ${isDone ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                                  {exercise.name}
                                </span>
                              </div>
                              <div className="flex items-center space-x-2 mt-1">
                                <span className="text-[11px] font-bold text-purple-700 font-mono bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200">
                                  {exercise.sets}x {exercise.reps}
                                </span>
                                {exercise.cadence && (
                                  <span className="text-[10px] text-slate-600 font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                                    Cad: {exercise.cadence}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Card de Finalização & Métricas da Sessão */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-4 shadow-clean">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Métricas do Treino de Hoje
            </h3>

            {/* Checklist Diretrizes Samuel Saraiva */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label
                onClick={() => setBarefootConfirmed(!barefootConfirmed)}
                className={`p-3 rounded-xl border flex items-center space-x-2.5 cursor-pointer text-xs transition-all ${
                  barefootConfirmed
                    ? 'bg-purple-50/50 border-purple-300 text-slate-900 font-semibold'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    barefootConfirmed ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-300 bg-white'
                  }`}
                >
                  {barefootConfirmed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <div className="flex items-center gap-1.5">
                  <Footprints className="w-4 h-4 text-purple-600" />
                  <span>Treinou Descalço (Pés Ativos)</span>
                </div>
              </label>

              <label
                onClick={() => setCadenceAdherence(!cadenceAdherence)}
                className={`p-3 rounded-xl border flex items-center space-x-2.5 cursor-pointer text-xs transition-all ${
                  cadenceAdherence
                    ? 'bg-purple-50/50 border-purple-300 text-slate-900 font-semibold'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    cadenceAdherence ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-300 bg-white'
                  }`}
                >
                  {cadenceAdherence && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span>Respeitou a Cadência Prescrita</span>
                </div>
              </label>
            </div>

            {/* Slider de PSE na Musculação */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  PSE Médio na Musculação (Percepção Subjetiva de Esforço):
                </label>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-lg border font-mono ${
                  pseAverage >= 9
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : 'bg-purple-50 text-purple-700 border-purple-200'
                }`}>
                  PSE {pseAverage} / 10 {pseAverage >= 9 ? '⚠️ Alto' : '✓ Ideal'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={pseAverage}
                onChange={(e) => setPseAverage(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-2 bg-slate-100 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>1 (Mínimo)</span>
                <span>7-8 (Zona Alvo BJJ)</span>
                <span className="text-rose-600 font-semibold">9-10 (Evitar na Musculação)</span>
              </div>
            </div>

            {/* Caixa de Texto de Observações */}
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Observações de Carga & Ajustes:
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Notas de carga: ex: Goblet com 26kg; Deadlift sem desconforto lombar..."
                className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-600 transition-all"
              />
            </div>

            <button
              onClick={handleSaveSaraiva}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center justify-center space-x-2 transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Salvar Treino de Força ({selectedWorkout === 'treinoA' ? 'Treino A' : 'Treino B'})</span>
            </button>
          </div>
        </div>
      ) : (
        /* PILATES MODULE (Prof. Mirele - 18:00) */
        <div className="space-y-4">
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

            {/* Presença Binária */}
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">
                Status de Presença no Pilates:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'ATTENDED', label: 'Compareceu', desc: 'Sessão completa' },
                  { id: 'SKIPPED', label: 'Pulou', desc: 'Falta no estúdio' },
                  { id: 'PASSIVE_REST', label: 'Descanso', desc: 'Passivo programado' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setPilatesStatus(item.id as any)}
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

            {/* Impacto na Descompressão Lombar / Torácica */}
            {pilatesStatus === 'ATTENDED' && (
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="text-xs font-semibold text-slate-700 block">
                  Impacto na Descompressão Lombar e Torácica:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'HIGH', label: 'Alívio Alto', desc: 'Coluna leve e solta' },
                    { id: 'MODERATE', label: 'Moderado', desc: 'Melhora padrão' },
                    { id: 'LOW', label: 'Baixo / Rígido', desc: 'Ainda com tensão' },
                  ].map((lvl) => (
                    <button
                      key={lvl.id}
                      onClick={() => setDecompressionImpact(lvl.id as any)}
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
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Observações da sessão de Pilates: ajustes do reformer, abertura de quadril..."
                className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-600 transition-all"
              />
            </div>

            <button
              onClick={handleSavePilates}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center justify-center space-x-2 transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Salvar Check-in Pilates</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
