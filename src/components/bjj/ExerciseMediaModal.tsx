import React, { useEffect, useState } from 'react';
import { Dumbbell, Pause, Play, X } from 'lucide-react';
import { TatameExercise } from '../../types';
import { resolveExerciseMedia } from '../../data/exerciseMedia';

interface ExerciseMediaModalProps {
  exercise: TatameExercise | null;
  onClose: () => void;
}

export const ExerciseMediaModal: React.FC<ExerciseMediaModalProps> = ({
  exercise,
  onClose
}) => {
  const [frameIndex, setFrameIndex] = useState<0 | 1>(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [imageError, setImageError] = useState(false);

  const media = exercise ? resolveExerciseMedia(exercise.name) : null;

  useEffect(() => {
    setFrameIndex(0);
    setIsPlaying(true);
    setImageError(false);
  }, [exercise?.id]);

  useEffect(() => {
    if (!exercise) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exercise, onClose]);

  useEffect(() => {
    if (!exercise || !media || media.kind !== 'frames' || !isPlaying || imageError) return;
    const id = window.setInterval(() => {
      setFrameIndex((prev) => (prev === 0 ? 1 : 0));
    }, 900);
    return () => window.clearInterval(id);
  }, [exercise, media, isPlaying, imageError]);

  if (!exercise || !media) return null;

  const showFrames = media.kind === 'frames' && media.frameUrls && !imageError;
  const showGif = media.kind === 'gif' && media.gifUrl && !imageError;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 p-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              {exercise.catalogNumber !== undefined && (
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white">
                  #{exercise.catalogNumber}
                </span>
              )}
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
                Ilustração de Execução
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mt-1">{exercise.name}</h3>
            <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[11px] font-mono">
              <span className="font-bold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200">
                {exercise.sets} × {exercise.repsOrDuration}
              </span>
              <span className="text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                Pausa: {exercise.rest}
              </span>
              {exercise.rpe && (
                <span className="text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                  RPE {exercise.rpe}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Fechar (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Preview */}
        <div className="bg-slate-50 border-b border-slate-100 p-4">
          {showGif ? (
            <div className="rounded-xl overflow-hidden bg-white border border-slate-200 flex items-center justify-center max-h-72">
              <img
                src={media.gifUrl}
                alt={`Execução: ${exercise.name}`}
                className="max-h-72 w-auto object-contain"
                onError={() => setImageError(true)}
              />
            </div>
          ) : showFrames && media.frameUrls ? (
            <div className="space-y-2.5">
              <div className="relative rounded-xl overflow-hidden bg-white border border-slate-200 flex items-center justify-center h-64 sm:h-72">
                <img
                  src={media.frameUrls[0]}
                  alt={`${exercise.name} - início`}
                  onError={() => setImageError(true)}
                  className={`absolute inset-0 m-auto max-h-full max-w-full object-contain transition-opacity duration-300 ${
                    frameIndex === 0 ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <img
                  src={media.frameUrls[1]}
                  alt={`${exercise.name} - pico`}
                  onError={() => setImageError(true)}
                  className={`absolute inset-0 m-auto max-h-full max-w-full object-contain transition-opacity duration-300 ${
                    frameIndex === 1 ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <span className="absolute bottom-2 left-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900/75 text-white">
                  {frameIndex === 0 ? 'Posição 1 • Início' : 'Posição 2 • Execução'}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setIsPlaying(false);
                      setFrameIndex(0);
                    }}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg border transition-colors ${
                      frameIndex === 0
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Início
                  </button>
                  <button
                    onClick={() => {
                      setIsPlaying(false);
                      setFrameIndex(1);
                    }}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg border transition-colors ${
                      frameIndex === 1
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Pico
                  </button>
                </div>

                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className="px-3 py-1 text-[11px] font-bold rounded-lg bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 flex items-center gap-1 transition-colors"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pausar loop' : 'Animar'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-white border border-dashed border-slate-300 p-6 text-center space-y-1.5">
              <Dumbbell className="w-8 h-8 text-purple-400 mx-auto" />
              <p className="text-xs font-bold text-slate-700">
                Guia textual de execução
              </p>
              <p className="text-[11px] text-slate-500">
                Siga os passos abaixo mantendo técnica controlada e postura firme.
              </p>
            </div>
          )}
        </div>

        {/* Músculos & Passo a passo */}
        <div className="p-4 space-y-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
              Músculos Principais
            </span>
            <div className="flex flex-wrap gap-1.5">
              {media.primaryMuscles.map((muscle) => (
                <span
                  key={muscle}
                  className="text-[11px] font-semibold text-purple-800 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-md"
                >
                  {muscle}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
              Como Executar
            </span>
            <ol className="space-y-1.5 text-xs text-slate-700 list-decimal list-inside">
              {media.steps.map((step, i) => (
                <li key={i} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
