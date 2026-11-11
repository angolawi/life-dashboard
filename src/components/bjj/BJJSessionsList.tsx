import React from 'react';
import { Flame, Plus, Clock, Sparkles, MessageSquare, Shield, Calendar } from 'lucide-react';
import { BJJSession, WeeklyScheduleConfig } from '../../types';
import { formatDisplayDate, getTodayString, getWeekDays } from '../../hooks/useDailySchedule';

interface BJJSessionsListProps {
  sessions: BJJSession[];
  scheduleConfig?: WeeklyScheduleConfig;
  onOpenCheckin: () => void;
  onEditSession: (session: BJJSession) => void;
  onDeleteSession: (id: string) => void;
}

export const BJJSessionsList: React.FC<BJJSessionsListProps> = ({
  sessions,
  scheduleConfig,
  onOpenCheckin,
  onEditSession,
  onDeleteSession
}) => {
  const todayStr = getTodayString();
  const sortedSessions = [...sessions].sort((a, b) => b.date.localeCompare(a.date));
  const totalRounds = sessions.reduce((acc, s) => acc + s.roundsRolled, 0);
  const avgPse = sessions.length ? (sessions.reduce((acc, s) => acc + s.rpe, 0) / sessions.length).toFixed(1) : '0';

  const getFocusBadge = (focus: string) => {
    switch (focus) {
      case 'GUARD_RETENTION': return { label: 'Guarda & Retenção', color: 'bg-purple-50 text-purple-700 border-purple-200' };
      case 'PASSING': return { label: 'Passagem', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
      case 'SUBMISSIONS': return { label: 'Finalizações', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case 'TAKEDOWN': return { label: 'Quedas', color: 'bg-purple-50 text-purple-800 border-purple-200' };
      default: return { label: 'Rolas Intensos', color: 'bg-rose-50 text-rose-700 border-rose-200' };
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Top Banner / Summary */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-clean">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Tatame & Sparring</h2>
              <p className="text-xs text-slate-500">Consistência 12:00 • Seg/Qua/Sex</p>
            </div>
          </div>
          <button
            onClick={onOpenCheckin}
            className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Treino</span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-100 text-center">
          <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-200/60">
            <span className="text-[11px] text-slate-500 font-medium block">Treinos Totais</span>
            <span className="text-lg font-black text-slate-900 font-mono">{sessions.length}</span>
          </div>
          <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-200/60">
            <span className="text-[11px] text-slate-500 font-medium block">Rounds Rolados</span>
            <span className="text-lg font-black text-purple-700 font-mono">{totalRounds}</span>
          </div>
          <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-200/60">
            <span className="text-[11px] text-slate-500 font-medium block">PSE Médio</span>
            <span className="text-lg font-black text-slate-800 font-mono">{avgPse}</span>
          </div>
        </div>
      </div>

      {/* Grade Fixa de Tatame: Segundas, Quartas e Sextas às 12:00 */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-3.5 shadow-clean">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-purple-600" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Grade Fixa de Tatame: Seg, Qua e Sex (12:00)
            </h3>
          </div>
          <span className="text-[10px] text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200 font-bold">
            Semana Vigente
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {getWeekDays(todayStr, scheduleConfig).filter(d => d.isBJJ).map(bjjDay => {
            const matchingSession = sessions.find(s => s.date === bjjDay.dateStr);
            const isToday = bjjDay.dateStr === todayStr;
            const isPast = bjjDay.dateStr < todayStr;
            const isFuture = bjjDay.dateStr > todayStr;

            return (
              <div
                key={bjjDay.dateStr}
                className={`p-3.5 rounded-xl border flex flex-col justify-between transition-all ${
                  matchingSession
                    ? 'bg-purple-50/40 border-purple-200 shadow-xs'
                    : isToday
                    ? 'bg-purple-50/70 border-purple-400 ring-2 ring-purple-400/20'
                    : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-purple-600" />
                      {bjjDay.weekdayShort}-Feira ({bjjDay.dayNum})
                    </span>
                    <span className="text-[11px] text-purple-700 font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-purple-100">
                      12:00
                    </span>
                  </div>

                  {matchingSession ? (
                    <div className="space-y-1.5 mt-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          ✓ {matchingSession.roundsRolled} Rolas
                        </span>
                        <span className="font-semibold text-slate-700 font-mono">
                          PSE {matchingSession.rpe}/10
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 line-clamp-1 italic mt-1 font-sans">
                        {matchingSession.techniqueNotes || 'Sessão concluída'}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-2 text-xs">
                      {isToday ? (
                        <span className="text-purple-700 font-bold block">🔥 Treino Hoje às 12:00!</span>
                      ) : isPast ? (
                        <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block text-[11px] font-medium">
                          Não registrado
                        </span>
                      ) : (
                        <span className="text-slate-500 block text-[11px]">📅 Próxima Sessão</span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-3.5 pt-2 border-t border-slate-200/60">
                  {matchingSession ? (
                    <button
                      onClick={() => onEditSession(matchingSession)}
                      className="w-full py-1.5 text-xs font-bold text-purple-700 hover:text-purple-900 bg-purple-100/60 hover:bg-purple-100 rounded-lg transition-colors"
                    >
                      Editar Treino
                    </button>
                  ) : (
                    <button
                      onClick={() => onOpenCheckin()}
                      className={`w-full py-1.5 text-xs font-bold rounded-lg transition-all ${
                        isToday
                          ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-xs'
                          : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      + Registrar Treino
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* History List */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
          Histórico de Sessões no Tatame ({sessions.length})
        </h3>

        {sortedSessions.length === 0 ? (
          <div className="text-center py-10 bg-white border border-slate-200 rounded-2xl p-6 shadow-clean">
            <Flame className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-800">Nenhum treino de BJJ registrado ainda</p>
            <p className="text-[11px] text-slate-500 mt-1 max-w-sm mx-auto">
              Registre os treinos das segundas, quartas e sextas para acompanhar sua jornada rumo à roxa!
            </p>
            <button
              onClick={onOpenCheckin}
              className="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all"
            >
              Registrar Primeiro Treino
            </button>
          </div>
        ) : (
          sortedSessions.map((session) => {
            const badge = getFocusBadge(session.focusArea);

            return (
              <div
                key={session.id}
                onClick={() => onEditSession(session)}
                className="bg-white hover:border-purple-200 border border-slate-200/90 rounded-2xl p-4 transition-all cursor-pointer space-y-3 shadow-clean"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-slate-900">
                        {formatDisplayDate(session.date)}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {session.startTime} ({session.durationMinutes}m)
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 mt-1.5">
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${badge.color}`}>
                        {badge.label}
                      </span>
                      <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200 font-semibold font-mono">
                        {session.roundsRolled} rolas
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-purple-700 bg-purple-50 border border-purple-200 px-2.5 py-0.5 rounded-lg font-mono">
                      PSE {session.rpe}/10
                    </span>
                  </div>
                </div>

                {session.techniqueNotes && (
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                    <div className="flex items-center space-x-1.5 text-xs font-semibold text-purple-800 mb-1">
                      <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                      <span>A-Game & Ajustes Técnicos:</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed font-sans">
                      {session.techniqueNotes}
                    </p>
                  </div>
                )}

                {session.partnersFeedback && (
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                    <div className="flex items-center space-x-1.5 text-xs font-semibold text-purple-800 mb-1">
                      <MessageSquare className="w-3.5 h-3.5 text-purple-600" />
                      <span>Feedback com Graduados:</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed font-sans">
                      {session.partnersFeedback}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
