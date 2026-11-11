import React, { useState } from 'react';
import { X, Flame, Shield, Award, Clock, MessageSquare, Check, Sparkles } from 'lucide-react';
import { BJJSession, BJJArenaFocus } from '../../types';

interface BJJCheckinModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: string;
  existingSession?: BJJSession;
  onSaveSession: (session: BJJSession) => void;
}

export const BJJCheckinModal: React.FC<BJJCheckinModalProps> = ({
  isOpen,
  onClose,
  selectedDate,
  existingSession,
  onSaveSession
}) => {
  if (!isOpen) return null;

  const [startTime, setStartTime] = useState(existingSession?.startTime || '12:00');
  const [durationMinutes, setDurationMinutes] = useState(existingSession?.durationMinutes || 75);
  const [focusArea, setFocusArea] = useState<BJJArenaFocus>(existingSession?.focusArea || 'GUARD_RETENTION');
  const [roundsRolled, setRoundsRolled] = useState(existingSession?.roundsRolled || 6);
  const [rpe, setRpe] = useState(existingSession?.rpe || 8);
  const [techniqueNotes, setTechniqueNotes] = useState(existingSession?.techniqueNotes || '');
  const [partnersFeedback, setPartnersFeedback] = useState(existingSession?.partnersFeedback || '');

  const focusOptions: { id: BJJArenaFocus; label: string; desc: string }[] = [
    { id: 'GUARD_RETENTION', label: 'Guarda & Retenção', desc: 'De La Riva, Laço, Meia, Fechada' },
    { id: 'PASSING', label: 'Passagem de Guarda', desc: 'Toreando, Leg Drag, Smash Pass' },
    { id: 'SUBMISSIONS', label: 'Finalizações', desc: 'Triângulos, Armbars, Estrangulamentos' },
    { id: 'TAKEDOWN', label: 'Quedas & Wrestling', desc: 'Single/Double leg, Ippon, sprawl' },
    { id: 'SPARRING_ONLY', label: 'Rolas Intensos', desc: 'Volume e ritmo competitivo' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const session: BJJSession = {
      id: existingSession?.id || `bjj-${Date.now()}`,
      date: selectedDate,
      startTime,
      durationMinutes,
      focusArea,
      roundsRolled,
      rpe,
      techniqueNotes,
      partnersFeedback,
      createdAt: existingSession?.createdAt || new Date().toISOString()
    };
    onSaveSession(session);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-t-3xl sm:rounded-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center shadow-xs">
              <Flame className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Check-in Tatame (BJJ)</h2>
              <p className="text-xs text-slate-500">Treino 12:00 • Alinhamento Rumo à Roxa</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* Horário e Duração */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Início do Treino
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-600 transition-all"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Duração (minutos)
              </label>
              <div className="flex items-center space-x-1.5">
                {[60, 75, 90].map((d) => (
                  <button
                    type="button"
                    key={d}
                    onClick={() => setDurationMinutes(d)}
                    className={`flex-1 py-2 text-xs font-semibold rounded-xl border transition-all ${
                      durationMinutes === d
                        ? 'bg-purple-50 text-purple-700 border-purple-500 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {d}m
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Volume de Rolas (Rounds Rolled) */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Volume de Rolas (Sparring)
              </label>
              <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                {roundsRolled} rolas {roundsRolled >= 6 ? '🔥 (Padrão Roxa)' : ''}
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1.5 pt-1">
              {[3, 4, 5, 6, 7, 8, 10].map((num) => (
                <button
                  type="button"
                  key={num}
                  onClick={() => setRoundsRolled(num)}
                  className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                    roundsRolled === num
                      ? 'bg-purple-600 text-white border-purple-600 shadow-sm scale-105'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5">
              Meta Semanal: ≥18 a 24 rounds/semana (6 a 8 rolas por treino).
            </p>
          </div>

          {/* PSE / RPE Tatame (1 a 10) */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Intensidade / PSE (1 a 10)
              </label>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-lg border ${
                rpe >= 9
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : rpe >= 7
                  ? 'bg-purple-50 text-purple-700 border-purple-200'
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}>
                PSE {rpe}/10 • {rpe >= 9 ? 'Guerra / Exaustão' : rpe >= 7 ? 'Ritmo Forte' : 'Técnico / Suave'}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={rpe}
              onChange={(e) => setRpe(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer h-2 bg-slate-100 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>1 (Leve)</span>
              <span>5 (Moderado)</span>
              <span>8 (Forte)</span>
              <span>10 (Exaustão)</span>
            </div>
          </div>

          {/* Foco Técnico do Dia */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Foco Técnico Principal
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {focusOptions.map((opt) => {
                const isSelected = focusArea === opt.id;
                return (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setFocusArea(opt.id)}
                    className={`text-left p-2.5 rounded-xl border text-xs transition-all ${
                      isSelected
                        ? 'bg-purple-50/70 border-purple-500 text-slate-900 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-bold flex items-center justify-between text-slate-900">
                      <span>{opt.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-purple-600" />}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notas do A-Game */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>A-Game & Ajustes Técnicos do Dia</span>
            </label>
            <textarea
              rows={2}
              value={techniqueNotes}
              onChange={(e) => setTechniqueNotes(e.target.value)}
              placeholder="Ex: Guarda De La Riva com raspagem de gancho; escape de montada com cotovelo firme..."
              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-600 transition-all"
            />
          </div>

          {/* Feedback dos Graduados */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-purple-600" />
              <span>Feedback dos Graduados / Faixas Roxas/Marrons/Pretas</span>
            </label>
            <textarea
              rows={2}
              value={partnersFeedback}
              onChange={(e) => setPartnersFeedback(e.target.value)}
              placeholder="Ex: Professor recomendou fechar o cotovelo antes de inverter; rola duro com faixa roxa..."
              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-600 transition-all"
            />
          </div>

          {/* Botões de Ação */}
          <div className="pt-2 flex items-center space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 rounded-xl shadow-sm flex items-center justify-center space-x-2 transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Salvar Check-in BJJ</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
