import React, { useState, useEffect } from 'react';
import { Apple, Droplets, Check, ShoppingCart, ChevronRight, Sparkles, Plus, Minus, Info, X } from 'lucide-react';
import { DailyNutrition, NutritionProtocolType } from '../../types';
import { ALINE_MARINHO_PLANS } from '../../data/alineMarinhoPlan';
import { formatDisplayDate } from '../../hooks/useDailySchedule';
import { WaterIntakeCard } from '../today/WaterIntakeCard';

interface NutritionViewProps {
  selectedDate: string;
  nutritionLog?: DailyNutrition;
  defaultProtocol: NutritionProtocolType;
  onSaveNutrition: (log: DailyNutrition) => void;
}

export const NutritionView: React.FC<NutritionViewProps> = ({
  selectedDate,
  nutritionLog,
  defaultProtocol,
  onSaveNutrition
}) => {
  const currentProtocol = nutritionLog?.protocolType || defaultProtocol;
  const [protocolType, setProtocolType] = useState<NutritionProtocolType>(currentProtocol);
  const [showShoppingList, setShowShoppingList] = useState(false);
  const [expandedMeal, setExpandedMeal] = useState<string | null>(null);

  const plan = ALINE_MARINHO_PLANS[protocolType];

  const [breakfastDone, setBreakfastDone] = useState(nutritionLog?.breakfastDone || false);
  const [snackAmDone, setSnackAmDone] = useState(nutritionLog?.snackAmDone || false);
  const [lunchDone, setLunchDone] = useState(nutritionLog?.lunchDone || false);
  const [snackPmDone, setSnackPmDone] = useState(nutritionLog?.snackPmDone || false);
  const [dinnerDone, setDinnerDone] = useState(nutritionLog?.dinnerDone || false);
  const [hydrationLiters, setHydrationLiters] = useState(nutritionLog?.hydrationLiters || 2.5);

  // Sync state when selectedDate or nutritionLog changes
  useEffect(() => {
    setProtocolType(nutritionLog?.protocolType || defaultProtocol);
    setBreakfastDone(nutritionLog?.breakfastDone || false);
    setSnackAmDone(nutritionLog?.snackAmDone || false);
    setLunchDone(nutritionLog?.lunchDone || false);
    setSnackPmDone(nutritionLog?.snackPmDone || false);
    setDinnerDone(nutritionLog?.dinnerDone || false);
    setHydrationLiters(nutritionLog?.hydrationLiters ?? 2.5);
  }, [selectedDate, nutritionLog, defaultProtocol]);

  const totalMeals = 5;
  const completedCount = [breakfastDone, snackAmDone, lunchDone, snackPmDone, dinnerDone].filter(Boolean).length;
  const adherencePercent = Math.round((completedCount / totalMeals) * 100);

  const handleUpdateMeal = (mealKey: string, currentVal: boolean) => {
    let b = breakfastDone;
    let sa = snackAmDone;
    let l = lunchDone;
    let sp = snackPmDone;
    let d = dinnerDone;

    if (mealKey === 'breakfast') b = !currentVal;
    if (mealKey === 'snackAm') sa = !currentVal;
    if (mealKey === 'lunch') l = !currentVal;
    if (mealKey === 'snackPm') sp = !currentVal;
    if (mealKey === 'dinner') d = !currentVal;

    setBreakfastDone(b);
    setSnackAmDone(sa);
    setLunchDone(l);
    setSnackPmDone(sp);
    setDinnerDone(d);

    const updated: DailyNutrition = {
      id: nutritionLog?.id || `nutr-${Date.now()}`,
      date: selectedDate,
      protocolType,
      targetKcal: plan.totalKcal,
      targetCarbsG: plan.carbsG,
      targetProteinG: plan.proteinsG,
      targetFatG: plan.fatsG,
      breakfastDone: b,
      snackAmDone: sa,
      lunchDone: l,
      snackPmDone: sp,
      dinnerDone: d,
      hydrationLiters,
      notes: nutritionLog?.notes || ''
    };
    onSaveNutrition(updated);
  };

  const mealsList = [
    { key: 'breakfast', done: breakfastDone, data: plan.meals.breakfast },
    { key: 'snackAm', done: snackAmDone, data: plan.meals.snackAm },
    { key: 'lunch', done: lunchDone, data: plan.meals.lunch },
    { key: 'snackPm', done: snackPmDone, data: plan.meals.snackPm },
    { key: 'dinner', done: dinnerDone, data: plan.meals.dinner },
  ];

  return (
    <div className="space-y-4 pb-20">
      {/* Top Banner & Protocol Switcher */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-clean">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600">
              <Apple className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                Nutricionista Aline Marinho
              </span>
              <h2 className="text-base font-bold text-slate-900 mt-1">{plan.title}</h2>
            </div>
          </div>

          <button
            onClick={() => setShowShoppingList(true)}
            className="p-2 text-slate-700 hover:text-purple-700 bg-slate-50 hover:bg-purple-50 border border-slate-200 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
            title="Lista de Compras"
          >
            <ShoppingCart className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-semibold hidden sm:inline">Compras</span>
          </button>
        </div>

        {/* Toggle between protocols */}
        <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100">
          <button
            onClick={() => setProtocolType('DIAS_COM_BJJ')}
            className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${
              protocolType === 'DIAS_COM_BJJ'
                ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            Dias com Jiu-Jitsu (1.702 kcal)
          </button>
          <button
            onClick={() => setProtocolType('DIAS_SEM_BJJ')}
            className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${
              protocolType === 'DIAS_SEM_BJJ'
                ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            Dias sem BJJ (1.598 kcal)
          </button>
        </div>

        {/* Target Macros Breakdown */}
        <div className="grid grid-cols-4 gap-2.5 mt-3 pt-3 border-t border-slate-100 text-center">
          <div className="bg-slate-50/80 rounded-xl p-2.5 border border-slate-200/60">
            <span className="text-[10px] text-slate-500 font-medium block">Calorias</span>
            <span className="text-sm font-black text-slate-900 font-mono">{plan.totalKcal} kcal</span>
          </div>
          <div className="bg-slate-50/80 rounded-xl p-2.5 border border-slate-200/60">
            <span className="text-[10px] text-slate-500 font-medium block">Carbo</span>
            <span className="text-sm font-black text-purple-700 font-mono">{plan.carbsG}g</span>
          </div>
          <div className="bg-slate-50/80 rounded-xl p-2.5 border border-slate-200/60">
            <span className="text-[10px] text-slate-500 font-medium block">Proteína</span>
            <span className="text-sm font-black text-purple-900 font-mono">{plan.proteinsG}g</span>
          </div>
          <div className="bg-slate-50/80 rounded-xl p-2.5 border border-slate-200/60">
            <span className="text-[10px] text-slate-500 font-medium block">Gorduras</span>
            <span className="text-sm font-black text-slate-700 font-mono">{plan.fatsG}g</span>
          </div>
        </div>

        {/* Adherence progress bar */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-600 font-medium">Adesão Alimentar Hoje:</span>
            <span className="font-bold text-purple-700 font-mono">{completedCount} de {totalMeals} refeições ({adherencePercent}%)</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/80">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-purple-700 transition-all duration-300"
              style={{ width: `${adherencePercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Hydration Tracker */}
      <WaterIntakeCard
        selectedDate={selectedDate}
        nutritionLog={nutritionLog}
        onSaveNutrition={onSaveNutrition}
        targetLiters={3.5}
      />

      {/* Meals Check-in List (Checkboxes Rápidos <10s) */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
          Refeições do Dia • Check-in Rápido
        </h3>

        {mealsList.map(({ key, done, data }) => {
          const isExpanded = expandedMeal === key;

          return (
            <div
              key={key}
              className={`rounded-2xl border transition-all shadow-clean ${
                done
                  ? 'bg-purple-50/30 border-purple-200'
                  : 'bg-white border-slate-200/90 hover:border-purple-200'
              }`}
            >
              <div className="p-4 flex items-center justify-between">
                <label className="flex items-center space-x-3 cursor-pointer flex-1">
                  <div
                    onClick={(e) => {
                      e.preventDefault();
                      handleUpdateMeal(key, done);
                    }}
                    className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                      done
                        ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                        : 'border-slate-300 bg-white hover:border-purple-400'
                    }`}
                  >
                    {done && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200 font-mono">
                        {data.time}
                      </span>
                      <span className={`text-xs font-bold ${done ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                        {data.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                      {data.description}
                    </p>
                  </div>
                </label>

                <button
                  type="button"
                  onClick={() => setExpandedMeal(isExpanded ? null : key)}
                  className="p-1.5 text-slate-400 hover:text-purple-600 rounded-lg hover:bg-slate-100 transition-colors ml-2"
                >
                  <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                </button>
              </div>

              {/* Detalhes Expansíveis da Refeição */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-1 border-t border-slate-100 text-xs space-y-2.5 animate-in fade-in">
                  <div className="text-slate-500 text-[11px] italic">
                    Opções e porções recomendadas por Aline Marinho:
                  </div>

                  <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    {data.options.map((opt, idx) => (
                      <div key={idx} className="text-xs text-slate-800 font-medium py-0.5 flex items-start space-x-1.5">
                        <span className="text-purple-600 font-bold">•</span>
                        <span>{opt}</span>
                      </div>
                    ))}
                  </div>

                  {data.tips && (
                    <div className="text-[11px] text-purple-900 bg-purple-50 p-2.5 rounded-xl border border-purple-200">
                      <span className="font-bold text-purple-700">💡 Dica da Nutri: </span>
                      {data.tips}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Shopping List Modal */}
      {showShoppingList && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl max-h-[85vh] overflow-y-auto p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center space-x-2.5">
                <ShoppingCart className="w-5 h-5 text-purple-600" />
                <h3 className="text-base font-bold text-slate-900">Lista de Compras Semanal</h3>
              </div>
              <button
                onClick={() => setShowShoppingList(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Ingredientes essenciais recomendados pela Nutricionista Aline Marinho para a manutenção da rotina:
            </p>

            <div className="space-y-2">
              {plan.shoppingList.map((cat, idx) => (
                <div key={idx} className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80">
                  <h4 className="text-xs font-bold text-purple-900 uppercase tracking-wide mb-1.5">
                    {cat.category}
                  </h4>
                  <ul className="text-xs text-slate-700 space-y-1">
                    {cat.items.map((it, i) => (
                      <li key={i} className="flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowShoppingList(false)}
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition-all"
            >
              Fechar Lista de Compras
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
