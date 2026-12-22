import { TatameWorkoutLevel, TatameWorkoutProgram } from '../types';

export const LEVEL_METADATA: Record<
  TatameWorkoutLevel,
  { label: string; badge: string; description: string; goal: string }
> = {
  INICIANTE: {
    label: 'Iniciante',
    badge: 'Base & Técnica',
    description: 'Está retomando ou começando agora (pouca ou menos de 3 meses de rotina).',
    goal: 'Criar base, ganhar resistência e técnica.'
  },
  INTERMEDIARIO: {
    label: 'Intermediário',
    badge: 'Força & Volume',
    description: 'Treina de forma regular (pelo menos 3 meses) e já executa bem os exercícios básicos.',
    goal: 'Evoluir força, resistência e volume.'
  },
  AVANCADO: {
    label: 'Avançado',
    badge: 'Performance',
    description: 'Treina há mais tempo, mantém constância e lida bem com treinos mais intensos.',
    goal: 'Aumentar o desempenho, a força e a capacidade de esforço.'
  }
};

export const RPE_SCALE: Array<{ value: number; label: string; description: string }> = [
  { value: 6, label: 'Leve', description: 'Técnica e aquecimento.' },
  { value: 7, label: 'Moderado', description: 'Desafiador, com folga.' },
  { value: 8, label: 'Alto', description: 'Esforço forte, ~2 repetições na reserva.' },
  { value: 9, label: 'Muito Alto', description: 'Quase no limite, ~1 repetição na reserva.' },
  { value: 10, label: 'Máximo', description: 'Sem repetições na reserva.' }
];

export const PROGRESSION_RULES = [
  {
    type: 'increase' as const,
    symbol: '↗',
    title: 'Aumente o esforço',
    description: 'Quando completar todas as séries no topo da faixa de repetições, aumente a carga em 2% a 5% (ou 1 a 5 kg, conforme o exercício).'
  },
  {
    type: 'maintain' as const,
    symbol: '=',
    title: 'Mantenha',
    description: 'Se o treino estiver desafiador, com boa execução e técnica, repita a carga e o volume na semana seguinte.'
  },
  {
    type: 'reduce' as const,
    symbol: '↘',
    title: 'Reduza ou ajuste',
    description: 'Se sentir queda de rendimento, cansaço acima do normal ou perda de técnica, reduza a carga em 5% a 10% ou diminua 1 série.'
  }
];

export const KEY_MOVEMENTS_GUIDE = [
  {
    number: 1,
    name: 'Agachamento Livre',
    muscles: 'Quadríceps, glúteos e posteriores de coxa',
    howTo: 'Pés na largura dos ombros, peito aberto e core firme. Desça até as coxas ficarem paralelas ao chão (ou linha do joelho) e suba com controle.',
    defaultParams: '3–4 × 6–15 reps • Pausa 60–90 s'
  },
  {
    number: 2,
    name: 'Flexão de Braço',
    muscles: 'Peitoral, ombros e tríceps',
    howTo: 'Mãos no chão na largura dos ombros, corpo alinhado da cabeça aos pés. Desça o peito em direção ao chão e suba sem perder o alinhamento.',
    defaultParams: '3–4 × 6–15 reps • Pausa 45–90 s'
  },
  {
    number: 3,
    name: 'Remada Curvada com Halter',
    muscles: 'Costas (dorsais), trapézio e bíceps',
    howTo: 'Tronco ligeiramente inclinado à frente, costas retas e core firme. Puxe os halteres em direção ao tronco, aproximando os cotovelos, e desça controlado.',
    defaultParams: '3–4 × 8–12 reps • Pausa 60–90 s'
  },
  {
    number: 4,
    name: 'Prancha Frontal',
    muscles: 'Abdômen (core) e lombar',
    howTo: 'Apoie os antebraços no chão, cotovelos alinhados aos ombros, corpo reto e abdômen contraído. Mantenha a posição sem deixar o quadril cair.',
    defaultParams: '3–4 × 20–60 s • Pausa 45–90 s'
  }
];

export const FORCA_NO_TATAME_PROGRAMS: TatameWorkoutProgram[] = [
  // 1. INICIANTE — 2x por semana (p. 3)
  {
    id: 'ini-2x',
    level: 'INICIANTE',
    frequency: 2,
    title: 'Programa Essencial — Iniciante 2×/semana',
    focus: 'Base completa para iniciar a força, estabilidade, explosão e controle no tatame com 2 treinos de corpo inteiro.',
    weeklySplitNote: 'Ex.: Seg (Treino A) • Qui (Treino B)',
    progressionRule: 'RPE 6–7 (carga leve a moderada, priorize a técnica). Aumente reps, carga ou 1 série a cada 1–2 semanas.',
    sessions: [
      {
        id: 'ini-2x-a',
        code: 'Treino A',
        title: 'Corpo Inteiro A',
        subtitle: 'Explosão, empurrar, base unilateral e anti-rotação',
        exercises: [
          {
            id: 'ini-2x-a-19',
            catalogNumber: 19,
            name: 'Salto na Caixa (Box Jump)',
            sets: '3',
            repsOrDuration: '5',
            rest: '90 s',
            rpe: '6–7',
            functionalFocus: 'Explosão para entradas, quedas e raspagens.'
          },
          {
            id: 'ini-2x-a-50',
            catalogNumber: 50,
            name: 'Supino no Solo com Halteres ou Barra (Floor Press)',
            sets: '3',
            repsOrDuration: '8–10',
            rest: '90 s',
            rpe: '6–7',
            functionalFocus: 'Força de empurrar e estabilizar no controle por cima.'
          },
          {
            id: 'ini-2x-a-27',
            catalogNumber: 27,
            name: 'Agachamento Búlgaro (Bulgarian Split Squat)',
            sets: '3',
            repsOrDuration: '8 (cada perna)',
            rest: '90 s',
            rpe: '6–7',
            functionalFocus: 'Força unilateral, base e joelho estável nas movimentações.'
          },
          {
            id: 'ini-2x-a-61',
            catalogNumber: 61,
            name: 'Pallof Press na Polia (Isométrico e Dinâmico)',
            sets: '3',
            repsOrDuration: '10–12 (cada lado)',
            rest: '45–60 s',
            rpe: '6',
            functionalFocus: 'Anti-rotação e controle de tronco para não ser desequilibrado.'
          }
        ]
      },
      {
        id: 'ini-2x-b',
        code: 'Treino B',
        title: 'Corpo Inteiro B',
        subtitle: 'Potência de quadril, tração, equilíbrio e core rígido',
        exercises: [
          {
            id: 'ini-2x-b-13',
            catalogNumber: 13,
            name: 'Kettlebell Swing (Balanço com Kettlebell)',
            sets: '3',
            repsOrDuration: '12–15',
            rest: '60–90 s',
            rpe: '6–7',
            functionalFocus: 'Potência de quadril, explosão e resistência para scrambles.'
          },
          {
            id: 'ini-2x-b-40',
            catalogNumber: 40,
            name: 'Remada Serrote Unilateral com Halter',
            sets: '3',
            repsOrDuration: '8–10 (cada lado)',
            rest: '90 s',
            rpe: '6–7',
            functionalFocus: 'Força de tração e pegada para controlar o adversário.'
          },
          {
            id: 'ini-2x-b-29',
            catalogNumber: 29,
            name: 'Avanço Reverso com Halteres (Reverse Lunge)',
            sets: '3',
            repsOrDuration: '10 (cada perna)',
            rest: '90 s',
            rpe: '6–7',
            functionalFocus: 'Força de perna, equilíbrio e estabilidade de quadril.'
          },
          {
            id: 'ini-2x-b-68',
            catalogNumber: 68,
            name: 'Prancha RKC (Prancha de Tensão Máxima)',
            sets: '3',
            repsOrDuration: '20–30 s',
            rest: '45–60 s',
            rpe: '6–7',
            functionalFocus: 'Rigidez de tronco (anti-extensão) para manter a postura e a pressão.'
          }
        ]
      }
    ]
  },

  // 2. INICIANTE — 3x por semana (p. 4)
  {
    id: 'ini-3x',
    level: 'INICIANTE',
    frequency: 3,
    title: 'Plano Iniciante — 3×/semana',
    focus: 'Aumente sua força, potência e estabilidade para render melhor no Jiu-Jitsu com treinos simples e objetivos.',
    weeklySplitNote: 'Ex.: Seg (Sessão A) • Qua (Sessão B) • Sex (Sessão C)',
    progressionRule: 'Semana 1–2: mantenha as cargas e aprimore a técnica. Semana 3–4: aumente 1–2 reps/série ou pequena carga (2,5–5%).',
    sessions: [
      {
        id: 'ini-3x-a',
        code: 'Sessão A',
        title: 'Força de Base e Controle',
        subtitle: 'Base unilateral, puxada e estabilidade de core',
        exercises: [
          {
            id: 'ini-3x-a-27',
            catalogNumber: 27,
            name: 'Agachamento Búlgaro (Bulgarian Split Squat)',
            sets: '3',
            repsOrDuration: '8–10 (cada perna)',
            rest: '60–90 s',
            rpe: '7',
            functionalFocus: 'Força unilateral, equilíbrio e estabilidade para quedas, raspagens e base.'
          },
          {
            id: 'ini-3x-a-40',
            catalogNumber: 40,
            name: 'Remada Serrote Unilateral (com Halter)',
            sets: '3',
            repsOrDuration: '10–12 (cada lado)',
            rest: '60 s',
            rpe: '7',
            functionalFocus: 'Força de puxada para controle de pegadas, quedas e estabilização da guarda.'
          },
          {
            id: 'ini-3x-a-68',
            catalogNumber: 68,
            name: 'Prancha RKC (Prancha de Tensão Máxima)',
            sets: '3',
            repsOrDuration: '20–30 s',
            rest: '30–45 s',
            rpe: '8',
            functionalFocus: 'Core rígido, mais conexão de força e proteção da coluna no contato.'
          }
        ]
      },
      {
        id: 'ini-3x-b',
        code: 'Sessão B',
        title: 'Potência e Força de Quadril',
        subtitle: 'Explosão de quadril e estabilidade pélvica',
        exercises: [
          {
            id: 'ini-3x-b-13',
            catalogNumber: 13,
            name: 'Kettlebell Swing (Balanço com Kettlebell)',
            sets: '3',
            repsOrDuration: '15',
            rest: '60 s',
            rpe: '7',
            functionalFocus: 'Explosão de quadril, potência para raspagens, levantadas e transições rápidas.'
          },
          {
            id: 'ini-3x-b-15',
            catalogNumber: 15,
            name: 'Elevação Pélvica Explosiva com Barra (Barbell Hip Thrust)',
            sets: '3',
            repsOrDuration: '8–10 (explosiva)',
            rest: '90 s',
            rpe: '7–8',
            functionalFocus: 'Força e potência de glúteos para ponte, saída de quadril e recuperação de base.'
          },
          {
            id: 'ini-3x-b-65',
            catalogNumber: 65,
            name: 'Dead Bug (com Carga ou Polia)',
            sets: '3',
            repsOrDuration: '8–10 (cada lado)',
            rest: '45–60 s',
            rpe: '7',
            functionalFocus: 'Estabilidade do core, controle da pelve e transferência de força no tatame.'
          }
        ]
      },
      {
        id: 'ini-3x-c',
        code: 'Sessão C',
        title: 'Empurrar, Puxar e Estabilizar',
        subtitle: 'Pressão superior, tração e anti-rotação',
        exercises: [
          {
            id: 'ini-3x-c-55',
            catalogNumber: 55,
            name: 'Flexão de Braço com Pausa / Explosiva (no Solo)',
            sets: '3',
            repsOrDuration: '8–12 (1–2 s pausa)',
            rest: '60 s',
            rpe: '7',
            functionalFocus: 'Força de empurrar para pressão, passagem de guarda e estabilizar o adversário.'
          },
          {
            id: 'ini-3x-c-45',
            catalogNumber: 45,
            name: 'Remada Invertida (na Barra Baixa ou TRX)',
            sets: '3',
            repsOrDuration: '8–12',
            rest: '60 s',
            rpe: '7',
            functionalFocus: 'Força de puxada, controle de pegadas e equilíbrio postural nas lutas.'
          },
          {
            id: 'ini-3x-c-61',
            catalogNumber: 61,
            name: 'Pallof Press na Polia (Isométrico e Dinâmico)',
            sets: '3',
            repsOrDuration: '10–12 (cada lado)',
            rest: '45–60 s',
            rpe: '7',
            functionalFocus: 'Anti-rotação e estabilidade do centro, mais controle nas transições e defesas.'
          }
        ]
      }
    ]
  },

  // 3. INTERMEDIÁRIO — 3x por semana (p. 5 e p. 6)
  {
    id: 'int-3x',
    level: 'INTERMEDIARIO',
    frequency: 3,
    title: 'Programa Equilibrado — Intermediário 3×/semana',
    focus: 'Ganhar força, resistência e preparo completo para o tatame alternando Sessões A, B e C.',
    weeklySplitNote: 'Ex.: Seg (A + Tatame) • Qua (B + Tatame) • Sex (C + Tatame) — ou alterne A–B–A / B–A–B.',
    progressionRule: 'Aqueça 5–10 min. Quando atingir o topo da faixa de reps com boa técnica e RPE previsto, aumente 2–5% da carga.',
    sessions: [
      {
        id: 'int-3x-a',
        code: 'Sessão A',
        title: 'Força e Base de Movimento',
        subtitle: 'Membros inferiores e empurrar',
        exercises: [
          {
            id: 'int-3x-a-1',
            name: 'Agachamento Livre',
            sets: '4',
            repsOrDuration: '6–8',
            rest: '90 s',
            rpe: '8',
            effortNote: 'Carga que deixe as últimas repetições difíceis, com boa técnica.'
          },
          {
            id: 'int-3x-a-2',
            name: 'Supino Reto (halteres ou barra)',
            sets: '4',
            repsOrDuration: '6–8',
            rest: '90 s',
            rpe: '8',
            effortNote: 'Aumente a carga se conseguir 8 reps fáceis.'
          },
          {
            id: 'int-3x-a-3',
            name: 'Remada Curvada (ou no cabo)',
            sets: '4',
            repsOrDuration: '8–10',
            rest: '75–90 s',
            rpe: '7–8',
            effortNote: 'Mantenha o tronco firme e o movimento controlado.'
          },
          {
            id: 'int-3x-a-4',
            name: 'Afundo (avanço)',
            sets: '3',
            repsOrDuration: '8–10 (por perna)',
            rest: '60–75 s',
            rpe: '7–8',
            effortNote: 'Use o peso do corpo ou halteres; aumente a carga de forma gradual.'
          },
          {
            id: 'int-3x-a-5',
            name: 'Prancha Ventral',
            sets: '3',
            repsOrDuration: '30–45 s',
            rest: '45–60 s',
            rpe: '7',
            effortNote: 'Mantenha o corpo alinhado; aumente o tempo aos poucos.'
          }
        ]
      },
      {
        id: 'int-3x-b',
        code: 'Sessão B',
        title: 'Potência, Puxar e Core',
        subtitle: 'Estabilidade e resistência',
        exercises: [
          {
            id: 'int-3x-b-1',
            name: 'Levantamento Terra',
            sets: '4',
            repsOrDuration: '5–6',
            rest: '2 min',
            rpe: '8',
            effortNote: 'Carga desafiadora, com técnica perfeita e sem perder a postura.'
          },
          {
            id: 'int-3x-b-2',
            name: 'Barra Fixa (ou puxada)',
            sets: '4',
            repsOrDuration: '6–10',
            rest: '90 s',
            rpe: '8',
            effortNote: 'Use elástico (auxílio) se precisar, ou adicione carga se já estiver fácil.'
          },
          {
            id: 'int-3x-b-3',
            name: 'Desenvolvimento Militar (ombros)',
            sets: '3',
            repsOrDuration: '8–10',
            rest: '75–90 s',
            rpe: '7–8',
            effortNote: 'Mantenha o core firme; aumente a carga com controle.'
          },
          {
            id: 'int-3x-b-4',
            name: 'Swing com Kettlebell (ou halter)',
            sets: '3',
            repsOrDuration: '15–20',
            rest: '60 s',
            rpe: '7–8',
            effortNote: 'Movimento explosivo e cadenciado; foque na potência do quadril.'
          },
          {
            id: 'int-3x-b-5',
            name: 'Abdominal Remador',
            sets: '3',
            repsOrDuration: '12–15',
            rest: '45–60 s',
            rpe: '7',
            effortNote: 'Controle o movimento e mantenha o abdômen contraído.'
          }
        ]
      },
      {
        id: 'int-3x-c',
        code: 'Sessão C',
        title: 'Potência, Tração e Core',
        subtitle: 'Foco específico em estabilidade e prevenção de lesões',
        exercises: [
          {
            id: 'int-3x-c-13',
            catalogNumber: 13,
            name: 'Kettlebell Swing (Balanço com Kettlebell)',
            sets: '4',
            repsOrDuration: '12–15',
            rest: '60–90 s',
            rpe: '7–8',
            functionalFocus: 'Potência de quadril e explosão para raspar, levantar e projetar.'
          },
          {
            id: 'int-3x-c-19',
            catalogNumber: 19,
            name: 'Salto na Caixa (Box Jump)',
            sets: '4',
            repsOrDuration: '5',
            rest: '90 s',
            rpe: '7–8',
            functionalFocus: 'Explosão e reagilidade em entradas, escapes e transições.'
          },
          {
            id: 'int-3x-c-37',
            catalogNumber: 37,
            name: 'Barra Fixa Pegada Neutra (Neutral-Grip Pull-Up)',
            sets: '4',
            repsOrDuration: '4–8',
            rest: '90–120 s',
            rpe: '7–9',
            functionalFocus: 'Força de tração para pegadas, controle de costas e clinche.'
          },
          {
            id: 'int-3x-c-41',
            catalogNumber: 41,
            name: 'Remada Apoiada no Banco Inclinado (Seal Row)',
            sets: '4',
            repsOrDuration: '8–12',
            rest: '60–90 s',
            rpe: '7–8',
            functionalFocus: 'Estabilidade escapular e força de puxada para dominância de pegadas.'
          },
          {
            id: 'int-3x-c-49',
            catalogNumber: 49,
            name: 'Supino Reto com Halteres Pegada Neutra',
            sets: '4',
            repsOrDuration: '6–10',
            rest: '60–90 s',
            rpe: '7–8',
            functionalFocus: 'Força de empurrar para frames, criar espaço e finalizar.'
          },
          {
            id: 'int-3x-c-27',
            catalogNumber: 27,
            name: 'Agachamento Búlgaro (Bulgarian Split Squat)',
            sets: '3',
            repsOrDuration: '8–10 (cada perna)',
            rest: '60–90 s',
            rpe: '7–8',
            functionalFocus: 'Força unilateral, estabilidade e base para quedas e combate em pé.'
          },
          {
            id: 'int-3x-c-33',
            catalogNumber: 33,
            name: 'Levantamento Terra Unilateral (Single-Leg RDL)',
            sets: '3',
            repsOrDuration: '8–10 (cada perna)',
            rest: '60–90 s',
            rpe: '7–8',
            functionalFocus: 'Cadeia posterior e equilíbrio para projeções, defesas e movimentação.'
          },
          {
            id: 'int-3x-c-61',
            catalogNumber: 61,
            name: 'Pallof Press na Polia (Isométrico e Dinâmico)',
            sets: '3',
            repsOrDuration: '10–12 (cada lado)',
            rest: '45–60 s',
            rpe: '7',
            functionalFocus: 'Anti-rotação do core; mantém a estabilidade sob pressão.'
          },
          {
            id: 'int-3x-c-65',
            catalogNumber: 65,
            name: 'Dead Bug com Carga ou Polia',
            sets: '3',
            repsOrDuration: '8–12 (cada lado)',
            rest: '45–60 s',
            rpe: '7',
            functionalFocus: 'Controle do core e do quadril; protege a lombar em quedas e escapes.'
          },
          {
            id: 'int-3x-c-82',
            catalogNumber: 82,
            name: 'Elevação Tibial na Parede (Tibialis Raise)',
            sets: '3',
            repsOrDuration: '15–20',
            rest: '30–45 s',
            rpe: '7',
            functionalFocus: 'Fortalece a canela; mais estabilidade, propulsão e prevenção de lesões.'
          }
        ]
      }
    ]
  },

  // 4. INTERMEDIÁRIO — 4x por semana (p. 7 e p. 8)
  {
    id: 'int-4x',
    level: 'INTERMEDIARIO',
    frequency: 4,
    title: 'Programa Completo — Intermediário 4×/semana',
    focus: 'Divisão Upper/Lower com maior volume para evoluir força, massa muscular e domínio específico no tatame.',
    weeklySplitNote: 'Ex.: Seg (Lower 1) • Ter (Upper 1) • Qui (Lower 2) • Sex (Upper 2)',
    progressionRule: 'Quando atingir o topo da faixa de reps com o RPE previsto, aumente 2–5% da carga na próxima semana.',
    sessions: [
      {
        id: 'int-4x-upper1',
        code: 'Upper 1',
        title: 'Força de Puxar, Empurrar e Estabilidade',
        subtitle: 'Pegadas, postura, pressão e transições',
        exercises: [
          {
            id: 'int-4x-u1-37',
            catalogNumber: 37,
            name: 'Barra Fixa Pegada Neutra',
            sets: '4',
            repsOrDuration: '5–8',
            rest: '2–3 min',
            rpe: '8',
            functionalFocus: 'Força de puxada, pegada e controle de postura.'
          },
          {
            id: 'int-4x-u1-40',
            catalogNumber: 40,
            name: 'Remada Serrote Unilateral com Halter',
            sets: '3',
            repsOrDuration: '8–12 (cada lado)',
            rest: '60–90 s',
            rpe: '7–8',
            functionalFocus: 'Força unilateral e equilíbrio em pegadas e tracionamentos.'
          },
          {
            id: 'int-4x-u1-49',
            catalogNumber: 49,
            name: 'Supino Reto com Halteres Pegada Neutra',
            sets: '4',
            repsOrDuration: '6–10',
            rest: '2 min',
            rpe: '8',
            functionalFocus: 'Força de empurrar com estabilidade de ombro (pressão e frames).'
          },
          {
            id: 'int-4x-u1-52',
            catalogNumber: 52,
            name: 'Landmine Press Unilateral Ajoelhado',
            sets: '3',
            repsOrDuration: '8–10 (cada lado)',
            rest: '60–90 s',
            rpe: '7–8',
            functionalFocus: 'Empurrar estável, controle do tronco e transferência de força.'
          },
          {
            id: 'int-4x-u1-61',
            catalogNumber: 61,
            name: 'Pallof Press na Polia (Isométrico e Dinâmico)',
            sets: '3',
            repsOrDuration: '10–12 (cada lado) ou 20–30 s',
            rest: '45–60 s',
            rpe: '7',
            functionalFocus: 'Anti-rotação e estabilidade do core (contra-ataques e raspagens).'
          },
          {
            id: 'int-4x-u1-76',
            catalogNumber: 76,
            name: 'Rotação Externa de Manguito na Polia',
            sets: '3',
            repsOrDuration: '12–15 (cada lado)',
            rest: '45–60 s',
            rpe: '7',
            functionalFocus: 'Saúde do ombro, prevenção de lesões e estabilidade nas pegadas.'
          }
        ]
      },
      {
        id: 'int-4x-upper2',
        code: 'Upper 2',
        title: 'Volume, Controle e Resistência de Força',
        subtitle: 'Costas, empurrar com pausa e core máximo',
        exercises: [
          {
            id: 'int-4x-u2-41',
            catalogNumber: 41,
            name: 'Remada Apoiada no Banco Inclinado (Seal Row)',
            sets: '4',
            repsOrDuration: '8–12',
            rest: '90 s',
            rpe: '8',
            functionalFocus: 'Força de puxada com controle e menos sobrecarga lombar.'
          },
          {
            id: 'int-4x-u2-45',
            catalogNumber: 45,
            name: 'Remada Invertida na Barra Baixa ou TRX',
            sets: '3',
            repsOrDuration: '10–15',
            rest: '60–90 s',
            rpe: '7–8',
            functionalFocus: 'Força de costas, pegada e resistência de tração.'
          },
          {
            id: 'int-4x-u2-50',
            catalogNumber: 50,
            name: 'Supino no Solo com Halteres ou Barra (Floor Press)',
            sets: '4',
            repsOrDuration: '6–10',
            rest: '2 min',
            rpe: '8',
            functionalFocus: 'Força de empurrar com mais estabilidade de ombro e tríceps.'
          },
          {
            id: 'int-4x-u2-55',
            catalogNumber: 55,
            name: 'Flexão de Braço com Pausa / Explosiva no Solo',
            sets: '3',
            repsOrDuration: '8–15',
            rest: '60–90 s',
            rpe: '7–8',
            functionalFocus: 'Força e potência de empurrar, com controle de tronco.'
          },
          {
            id: 'int-4x-u2-65',
            catalogNumber: 65,
            name: 'Dead Bug com Carga ou Polia',
            sets: '3',
            repsOrDuration: '8–12 (cada lado)',
            rest: '45–60 s',
            rpe: '7',
            functionalFocus: 'Controle do core, respiração e estabilidade da lombar.'
          },
          {
            id: 'int-4x-u2-68',
            catalogNumber: 68,
            name: 'Prancha RKC (Prancha de Tensão Máxima)',
            sets: '3',
            repsOrDuration: '20–30 s',
            rest: '60 s',
            rpe: '8',
            functionalFocus: 'Máxima tensão do core, estabilidade e transferência de força no tatame.'
          }
        ]
      },
      {
        id: 'int-4x-lower1',
        code: 'Lower 1',
        title: 'Força e Quadríceps',
        subtitle: 'Membros inferiores com foco em base e propulsão',
        exercises: [
          {
            id: 'int-4x-l1-1',
            name: 'Agachamento Livre',
            sets: '4',
            repsOrDuration: '6–8',
            rest: '2–3 min',
            rpe: '8',
            effortNote: 'Carga alta, mantendo técnica e 1–2 rep. na reserva.'
          },
          {
            id: 'int-4x-l1-2',
            name: 'Leg Press',
            sets: '3',
            repsOrDuration: '10–12',
            rest: '1–2 min',
            rpe: '8',
            effortNote: 'Carga desafiadora, 1–2 rep. na reserva.'
          },
          {
            id: 'int-4x-l1-3',
            name: 'Cadeira Extensora',
            sets: '3',
            repsOrDuration: '12–15',
            rest: '1 min',
            rpe: '7–8',
            effortNote: 'Contraia bem o quadríceps no topo.'
          },
          {
            id: 'int-4x-l1-4',
            name: 'Passada (Búlgaro)',
            sets: '3',
            repsOrDuration: '8–10 (cada perna)',
            rest: '1–2 min',
            rpe: '8',
            effortNote: 'Estável e controlado; 1–2 rep. na reserva.'
          },
          {
            id: 'int-4x-l1-5',
            name: 'Panturrilha em Pé',
            sets: '4',
            repsOrDuration: '12–15',
            rest: '1 min',
            rpe: '7–8',
            effortNote: 'Amplitude completa, com pausa de 1 s no topo.'
          }
        ]
      },
      {
        id: 'int-4x-lower2',
        code: 'Lower 2',
        title: 'Posterior e Glúteos',
        subtitle: 'Cadeia posterior para quedas, pontes e explosão',
        exercises: [
          {
            id: 'int-4x-l2-1',
            name: 'Levantamento Terra Romeno',
            sets: '4',
            repsOrDuration: '6–8',
            rest: '2–3 min',
            rpe: '8',
            effortNote: 'Foco no alongamento do posterior; 1–2 rep. na reserva.'
          },
          {
            id: 'int-4x-l2-2',
            name: 'Mesa Flexora',
            sets: '3',
            repsOrDuration: '10–12',
            rest: '1–2 min',
            rpe: '7–8',
            effortNote: 'Movimento controlado, sem roubar.'
          },
          {
            id: 'int-4x-l2-3',
            name: 'Hip Thrust (Elevação de Quadril)',
            sets: '4',
            repsOrDuration: '8–12',
            rest: '1–2 min',
            rpe: '8',
            effortNote: 'Contração forte dos glúteos no topo (1–2 s).'
          },
          {
            id: 'int-4x-l2-4',
            name: 'Cadeira Abdutora',
            sets: '3',
            repsOrDuration: '15–20',
            rest: '1 min',
            rpe: '7–8',
            effortNote: 'Movimento contínuo, foco no glúteo médio.'
          },
          {
            id: 'int-4x-l2-5',
            name: 'Panturrilha Sentado',
            sets: '4',
            repsOrDuration: '12–15',
            rest: '1 min',
            rpe: '7–8',
            effortNote: 'Cadência controlada e amplitude total.'
          }
        ]
      }
    ]
  },

  // 5. AVANÇADO — 3x por semana (p. 9 e p. 10)
  {
    id: 'adv-3x',
    level: 'AVANCADO',
    frequency: 3,
    title: 'Programa Avançado — 3×/semana',
    focus: 'Maior volume e intensidade para evoluir força total, potência e resistência específica de luta.',
    weeklySplitNote: 'Ex.: Seg (Sessão A) • Qua (Sessão B) • Sex (Sessão C) — ou alterne A e B.',
    progressionRule: 'RPE 8–9 (1–2 repetições na reserva, sem falhar sempre). Aumente carga, reps ou duração a cada 1–2 semanas.',
    sessions: [
      {
        id: 'adv-3x-a',
        code: 'Sessão A',
        title: 'Força e Potência',
        subtitle: 'Compostos pesados e estabilidade de tronco',
        exercises: [
          {
            id: 'adv-3x-a-1',
            name: 'Agachamento com Barra',
            sets: '4',
            repsOrDuration: '4–6',
            rest: '2–3 min',
            rpe: '8–9',
            effortNote: 'Carga alta; termine com 1–2 reps na reserva.'
          },
          {
            id: 'adv-3x-a-2',
            name: 'Supino Reto com Barra',
            sets: '4',
            repsOrDuration: '4–6',
            rest: '2–3 min',
            rpe: '8–9',
            effortNote: 'Carga alta; mantenha técnica firme e controle.'
          },
          {
            id: 'adv-3x-a-3',
            name: 'Remada Curvada com Barra',
            sets: '4',
            repsOrDuration: '6–8',
            rest: '2 min',
            rpe: '8',
            effortNote: 'Carga desafiadora; sem perder a postura.'
          },
          {
            id: 'adv-3x-a-4',
            name: 'Desenvolvimento Militar (ombros)',
            sets: '3',
            repsOrDuration: '6–8',
            rest: '2 min',
            rpe: '8',
            effortNote: 'Carga alta e movimento controlado.'
          },
          {
            id: 'adv-3x-a-5',
            name: 'Prancha Frontal',
            sets: '3',
            repsOrDuration: '40–60 s',
            rest: '1 min',
            rpe: '8',
            effortNote: 'Mantenha o corpo estável e o abdômen firme.'
          }
        ]
      },
      {
        id: 'adv-3x-b',
        code: 'Sessão B',
        title: 'Força, Resistência e Estabilidade',
        subtitle: 'Terra, tração, unilateral e core lateral',
        exercises: [
          {
            id: 'adv-3x-b-1',
            name: 'Levantamento Terra',
            sets: '4',
            repsOrDuration: '4–6',
            rest: '2–3 min',
            rpe: '8–9',
            effortNote: 'Carga alta; foco em força e postura.'
          },
          {
            id: 'adv-3x-b-2',
            name: 'Barra Fixa (pronada)',
            sets: '4',
            repsOrDuration: '6–10',
            rest: '2 min',
            rpe: '8–9',
            effortNote: 'Use carga adicional se necessário, ou elástico para manter a faixa.'
          },
          {
            id: 'adv-3x-b-3',
            name: 'Afundo (passada) com Halteres',
            sets: '3',
            repsOrDuration: '8–10 (cada perna)',
            rest: '1–2 min',
            rpe: '8',
            effortNote: 'Carga moderada a alta; movimento firme e estável.'
          },
          {
            id: 'adv-3x-b-4',
            name: 'Flexão de Braço no Solo',
            sets: '3',
            repsOrDuration: '12–20',
            rest: '1–2 min',
            rpe: '8',
            effortNote: 'Mantenha a técnica; se ficar fácil, use carga nas costas.'
          },
          {
            id: 'adv-3x-b-5',
            name: 'Prancha Lateral',
            sets: '3',
            repsOrDuration: '30–45 s (cada lado)',
            rest: '1 min',
            rpe: '8',
            effortNote: 'Mantenha o quadril alinhado e o core ativado.'
          }
        ]
      },
      {
        id: 'adv-3x-c',
        code: 'Sessão C',
        title: 'Força, Potência e Condicionamento',
        subtitle: 'Corpo inteiro com alta exigência para o tatame',
        exercises: [
          {
            id: 'adv-3x-c-1',
            name: 'Agachamento Frontal (Barra)',
            sets: '4',
            repsOrDuration: '5–8',
            rest: '2–3 min',
            rpe: '8–9',
            effortNote: 'Use carga alta, técnica firme e repetições consistentes.'
          },
          {
            id: 'adv-3x-c-2',
            name: 'Supino Reto (Barra)',
            sets: '4',
            repsOrDuration: '5–8',
            rest: '2–3 min',
            rpe: '8–9',
            effortNote: 'Carga desafiadora, mantendo a execução segura e subida explosiva.'
          },
          {
            id: 'adv-3x-c-3',
            name: 'Remada Curvada (Barra)',
            sets: '4',
            repsOrDuration: '6–10',
            rest: '2 min',
            rpe: '8',
            effortNote: 'Aumente a carga gradualmente, sem perder a postura.'
          },
          {
            id: 'adv-3x-c-4',
            name: 'Burpee com Salto',
            sets: '4',
            repsOrDuration: '30–40 s',
            rest: '1–2 min',
            rpe: '8–9',
            effortNote: 'Mantenha ritmo intenso e contínuo. Se necessário, reduza a duração ou retire o salto.'
          }
        ]
      }
    ]
  },

  // 6. AVANÇADO — 4x por semana (p. 11)
  {
    id: 'adv-4x',
    level: 'AVANCADO',
    frequency: 4,
    title: 'Avançado Upper/Lower — 4×/semana',
    focus: 'Divisão de alto rendimento: 2 treinos de tronco (Upper) e 2 de pernas (Lower). Referência de 12–20 séries/grupo na semana.',
    weeklySplitNote: 'Seg (Upper A) • Ter (Lower A) • Qua (Descanso/Mobilidade) • Qui (Upper B) • Sex (Lower B) • Sáb (Ativo) • Dom (Descanso)',
    progressionRule: 'Trabalhe entre RPE 8–9 (1–2 repetições na reserva). Mantenha a técnica e aumente a carga gradualmente.',
    sessions: [
      {
        id: 'adv-4x-upper-a',
        code: 'Upper A',
        title: 'Tronco — Força e Volume',
        subtitle: 'Peitoral, ombros (anterior), costas e braços',
        exercises: [
          { id: 'adv-4x-ua-1', name: 'Supino Reto Barra', sets: '4', repsOrDuration: '5–8', rest: '2–3 min', rpe: '8–9' },
          { id: 'adv-4x-ua-2', name: 'Remada Curvada Barra', sets: '4', repsOrDuration: '6–8', rest: '2–3 min', rpe: '8–9' },
          { id: 'adv-4x-ua-3', name: 'Desenvolvimento Militar', sets: '3', repsOrDuration: '6–8', rest: '2 min', rpe: '8' },
          { id: 'adv-4x-ua-4', name: 'Puxada na Barra (ou puxada alta)', sets: '3', repsOrDuration: '8–10', rest: '1,5–2 min', rpe: '8' },
          { id: 'adv-4x-ua-5', name: 'Supino Inclinado Halteres', sets: '3', repsOrDuration: '8–10', rest: '1,5–2 min', rpe: '8' },
          { id: 'adv-4x-ua-6', name: 'Rosca Direta', sets: '3', repsOrDuration: '10–12', rest: '1–1,5 min', rpe: '8' },
          { id: 'adv-4x-ua-7', name: 'Tríceps na Polia (corda)', sets: '3', repsOrDuration: '10–12', rest: '1–1,5 min', rpe: '8' }
        ]
      },
      {
        id: 'adv-4x-lower-a',
        code: 'Lower A',
        title: 'Pernas — Predomínio de Quadríceps',
        subtitle: 'Quadríceps, glúteos e core',
        exercises: [
          { id: 'adv-4x-la-1', name: 'Agachamento Livre', sets: '4', repsOrDuration: '5–8', rest: '2–3 min', rpe: '8–9' },
          { id: 'adv-4x-la-2', name: 'Leg Press', sets: '4', repsOrDuration: '8–10', rest: '2 min', rpe: '8' },
          { id: 'adv-4x-la-3', name: 'Cadeira Extensora', sets: '3', repsOrDuration: '12–15', rest: '1–1,5 min', rpe: '8' },
          { id: 'adv-4x-la-4', name: 'Afundo (Búlgaro)', sets: '3', repsOrDuration: '8–10 (cada perna)', rest: '1,5–2 min', rpe: '8' },
          { id: 'adv-4x-la-5', name: 'Panturrilha em Pé', sets: '4', repsOrDuration: '12–15', rest: '1–1,5 min', rpe: '8' }
        ]
      },
      {
        id: 'adv-4x-upper-b',
        code: 'Upper B',
        title: 'Tronco — Hipertrofia e Equilíbrio',
        subtitle: 'Costas (dorsal, romboides) e bíceps (auxiliar)',
        exercises: [
          { id: 'adv-4x-ub-1', name: 'Supino Inclinado Barra', sets: '4', repsOrDuration: '6–8', rest: '2 min', rpe: '8–9' },
          { id: 'adv-4x-ub-2', name: 'Remada Cavalinho (T-bar ou máquina)', sets: '4', repsOrDuration: '8–10', rest: '2 min', rpe: '8' },
          { id: 'adv-4x-ub-3', name: 'Desenvolvimento com Halteres', sets: '3', repsOrDuration: '8–10', rest: '1,5–2 min', rpe: '8' },
          { id: 'adv-4x-ub-4', name: 'Puxada na Frente (polia)', sets: '3', repsOrDuration: '10–12', rest: '1,5–2 min', rpe: '8' },
          { id: 'adv-4x-ub-5', name: 'Elevação Lateral Halteres', sets: '3', repsOrDuration: '12–15', rest: '1–1,5 min', rpe: '8' },
          { id: 'adv-4x-ub-6', name: 'Rosca Alternada Halteres', sets: '3', repsOrDuration: '10–12', rest: '1–1,5 min', rpe: '8' },
          { id: 'adv-4x-ub-7', name: 'Tríceps Francês (halter ou polia)', sets: '3', repsOrDuration: '10–12', rest: '1–1,5 min', rpe: '8' }
        ]
      },
      {
        id: 'adv-4x-lower-b',
        code: 'Lower B',
        title: 'Pernas — Posterior e Glúteos',
        subtitle: 'Posterior de coxa, glúteos e lombar (estabilização)',
        exercises: [
          { id: 'adv-4x-lb-1', name: 'Levantamento Terra Romeno', sets: '4', repsOrDuration: '6–8', rest: '2–3 min', rpe: '8–9' },
          { id: 'adv-4x-lb-2', name: 'Cadeira Flexora', sets: '4', repsOrDuration: '8–12', rest: '1,5–2 min', rpe: '8' },
          { id: 'adv-4x-lb-3', name: 'Hip Thrust (Elevação de Quadril)', sets: '4', repsOrDuration: '8–12', rest: '2 min', rpe: '8–9' },
          { id: 'adv-4x-lb-4', name: 'Agachamento Sumô', sets: '3', repsOrDuration: '8–10', rest: '2 min', rpe: '8' },
          { id: 'adv-4x-lb-5', name: 'Panturrilha Sentado', sets: '4', repsOrDuration: '12–15', rest: '1–1,5 min', rpe: '8' }
        ]
      }
    ]
  }
];
