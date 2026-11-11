import React from 'react';
import { Moon, Activity, Zap, Check, AlertCircle } from 'lucide-react';
import { ReadinessCheck } from '../../types';

interface ReadinessCardProps {
  readiness?: ReadinessCheck;
  onSaveReadiness: (readiness: ReadinessCheck) => void;
  selectedDate: string;
}

export const ReadinessCard: React.FC<ReadinessCardProps> = ({
  readiness,
  onSaveReadiness,
  selectedDate
}) => {
  const sleepHours = readiness?.sleepHours ?? 7.5;
  const jointSoreness = readiness?.jointSoreness ?? 2;
  const energyLevel = readiness?.energyLevel ?? 4;
  const lumbarNeckStatus = readiness?.lumbarNeckStatus ?? 'NORMAL';

  const updateField = (field: keyof ReadinessCheck, value: any) => {
    const updated: ReadinessCheck = {
      id: readiness?.id || `read-${Date.now()}`,
      date: selectedDate,
      sleepHours,
      jointSoreness,
      energyLevel,
      lumbarNeckStatus,
      [field]: value
    };
    onSaveReadiness(updated);
  };

  const statusLabels = {
    OPTIMAL: { label: 'Ótimo', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
    NORMAL: { label: 'Normal', color: 'bg-purple-50 border-purple-200 text-purple-700' },
    STIFF: { label: 'Rígido', color: 'bg-amber-50 border-amber-200 text-amber-700' },
    PAIN: { label: 'Com Dor', color: 'bg-rose-50 border-rose-200 text-rose-700' },
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-4 shadow-clean">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-purple-600" />
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Readiness & Recuperação Neural
          </h3>
        </div>
        <span className="text-[10px] text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200 font-bold">
          Prontidão Tatame
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Horas de Sono */}
        <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/60">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-700 font-semibold flex items-center gap-1.5">
              <Moon className="w-3.5 h-3.5 text-purple-600" /> Sono
            </span>
            <span className="font-extrabold text-purple-700 font-mono">{sleepHours}h</span>
          </div>
          <input
            type="range"
            min="4"
            max="10"
            step="0.5"
            value={sleepHours}
            onChange={(e) => updateField('sleepHours', Number(e.target.value))}
            className="w-full accent-purple-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg mt-2"
          />
        </div>

        {/* Nível de Energia */}
        <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/60">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-700 font-semibold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-purple-600" /> Energia
            </span>
            <span className="font-extrabold text-purple-700 font-mono">{energyLevel} / 5</span>
          </div>
          <div className="flex space-x-1 mt-2">
            {[1, 2, 3, 4, 5].map((lvl) => (
              <button
                key={lvl}
                onClick={() => updateField('energyLevel', lvl)}
                className={`flex-1 py-1 text-[11px] font-bold rounded-lg border transition-all ${
                  energyLevel >= lvl
                    ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dores Articulares */}
      <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/60">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-slate-700 font-semibold">
            Dor Articular / Sobrecarga Tatame:
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
            jointSoreness >= 4 ? 'bg-rose-50 text-rose-700 border border-rose-200' :
            jointSoreness === 3 ? 'bg-amber-50 text-amber-700 border border-amber-200' :
            'bg-emerald-50 text-emerald-700 border border-emerald-200'
          }`}>
            {jointSoreness === 1 ? '1 - Sem dores' :
             jointSoreness === 2 ? '2 - Leve' :
             jointSoreness === 3 ? '3 - Moderado' :
             jointSoreness === 4 ? '4 - Incômodo' : '5 - Severo'}
          </span>
        </div>
        <input
          type="range"
          min="1"
          max="5"
          value={jointSoreness}
          onChange={(e) => updateField('jointSoreness', Number(e.target.value))}
          className="w-full accent-purple-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg mt-2"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>1 (Zero dor)</span>
          <span>3 (Pede atenção)</span>
          <span>5 (Descanso mandatório)</span>
        </div>
      </div>

      {/* Status Lombar e Cervical */}
      <div>
        <label className="text-xs font-semibold text-slate-700 block mb-2">
          Estado da Coluna (Lombar & Cervical):
        </label>
        <div className="grid grid-cols-4 gap-1.5">
          {(['OPTIMAL', 'NORMAL', 'STIFF', 'PAIN'] as const).map((st) => {
            const isSelected = lumbarNeckStatus === st;
            return (
              <button
                key={st}
                onClick={() => updateField('lumbarNeckStatus', st)}
                className={`py-2 text-xs font-bold rounded-xl border transition-all text-center ${
                  isSelected
                    ? 'ring-2 ring-purple-600 shadow-xs ' + statusLabels[st].color
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {statusLabels[st].label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
