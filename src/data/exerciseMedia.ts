export type ExerciseMediaKind = 'gif' | 'frames' | 'none';

export interface ExerciseMediaMeta {
  canonicalId: string;
  label: string;
  kind: ExerciseMediaKind;
  gifUrl?: string;
  frameUrls?: [string, string];
  primaryMuscles: string[];
  steps: string[];
}

const DB_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises';

function frames(id: string): [string, string] {
  return [`${DB_BASE}/${id}/0.jpg`, `${DB_BASE}/${id}/1.jpg`];
}

export const EXERCISE_MEDIA_CATALOG: Record<string, ExerciseMediaMeta> = {
  'agachamento-livre': {
    canonicalId: 'agachamento-livre',
    label: 'Agachamento Livre',
    kind: 'frames',
    frameUrls: frames('Barbell_Squat'),
    primaryMuscles: ['Quadríceps', 'Glúteos', 'Posteriores de coxa', 'Core'],
    steps: [
      'Posicione os pés na largura dos ombros com as pontas levemente para fora e peito aberto.',
      'Inicie levando o quadril para trás e dobrando os joelhos, mantendo a coluna neutra.',
      'Desça até as coxas ficarem próximas da paralela ao chão e suba empurrando o solo com controle.'
    ]
  },
  'agachamento-frontal': {
    canonicalId: 'agachamento-frontal',
    label: 'Agachamento Frontal (Barra)',
    kind: 'frames',
    frameUrls: frames('Front_Barbell_Squat'),
    primaryMuscles: ['Quadríceps', 'Glúteos', 'Core'],
    steps: [
      'Apoie a barra sobre a parte anterior dos ombros mantendo os cotovelos altos.',
      'Mantenha o tronco firme e desça controlando o movimento até a profundidade confortável.',
      'Suba com força sem deixar os cotovelos caírem.'
    ]
  },
  'agachamento-bulgaro': {
    canonicalId: 'agachamento-bulgaro',
    label: 'Agachamento Búlgaro',
    kind: 'frames',
    frameUrls: frames('Split_Squat_with_Dumbbells'),
    primaryMuscles: ['Quadríceps', 'Glúteos', 'Estabilizadores de quadril'],
    steps: [
      'Apoie o peito do pé de trás em um banco e dê um passo firme à frente.',
      'Desça controlando o movimento até o joelho da frente formar cerca de 90°.',
      'Suba empurrando pelo pé da frente, mantendo o joelho alinhado.'
    ]
  },
  'agachamento-sumo': {
    canonicalId: 'agachamento-sumo',
    label: 'Agachamento Sumô',
    kind: 'frames',
    frameUrls: frames('Plie_Dumbbell_Squat'),
    primaryMuscles: ['Adutores', 'Glúteos', 'Quadríceps'],
    steps: [
      'Afaste os pés além da largura dos ombros com pontas viradas para fora.',
      'Desça mantendo o tronco ereto e os joelhos acompanhando a linha dos pés.',
      'Suba contraindo glúteos e parte interna das coxas.'
    ]
  },
  'afundo': {
    canonicalId: 'afundo',
    label: 'Afundo (Avanço)',
    kind: 'frames',
    frameUrls: frames('Dumbbell_Lunges'),
    primaryMuscles: ['Quadríceps', 'Glúteos', 'Posteriores de coxa'],
    steps: [
      'Dê um passo à frente mantendo o tronco firme e abdômen contraído.',
      'Flexione ambos os joelhos até próximo de 90°, sem deixar o joelho traseiro bater forte no chão.',
      'Empurre o solo com a perna da frente para retornar à posição inicial.'
    ]
  },
  'avanco-reverso': {
    canonicalId: 'avanco-reverso',
    label: 'Avanço Reverso com Halteres',
    kind: 'frames',
    frameUrls: frames('Dumbbell_Rear_Lunge'),
    primaryMuscles: ['Glúteos', 'Quadríceps', 'Equilíbrio de quadril'],
    steps: [
      'Segure um halter em cada mão e dê um passo para trás.',
      'Desça de forma controlada mantendo a canela da frente quase vertical.',
      'Empurre pelo calcanhar da frente para voltar à posição em pé.'
    ]
  },
  'salto-caixa': {
    canonicalId: 'salto-caixa',
    label: 'Salto na Caixa (Box Jump)',
    kind: 'frames',
    frameUrls: frames('Front_Box_Jump'),
    primaryMuscles: ['Glúteos', 'Quadríceps', 'Panturrilhas', 'Potência'],
    steps: [
      'Posicione-se à frente da caixa com pés na largura do quadril.',
      'Agache rapidamente e salte com explosão usando os braços para impulso.',
      'Aterrisse suave com joelhos alinhados e desça um pé de cada vez.'
    ]
  },
  'leg-press': {
    canonicalId: 'leg-press',
    label: 'Leg Press',
    kind: 'frames',
    frameUrls: frames('Leg_Press'),
    primaryMuscles: ['Quadríceps', 'Glúteos'],
    steps: [
      'Apoie os pés firmes na plataforma na largura dos ombros e mantenha a lombar encostada.',
      'Destrave e desça a plataforma com controle até ~90° nos joelhos.',
      'Empurre de forma firme sem hiperestender os joelhos no topo.'
    ]
  },
  'cadeira-extensora': {
    canonicalId: 'cadeira-extensora',
    label: 'Cadeira Extensora',
    kind: 'frames',
    frameUrls: frames('Leg_Extensions'),
    primaryMuscles: ['Quadríceps'],
    steps: [
      'Ajuste o encosto e o apoio na altura logo acima dos tornozelos.',
      'Estenda os joelhos até a extensão completa e contraia o quadríceps por 1 s no topo.',
      'Retorne devagar controlando a descida.'
    ]
  },
  'mesa-flexora': {
    canonicalId: 'mesa-flexora',
    label: 'Mesa Flexora',
    kind: 'frames',
    frameUrls: frames('Lying_Leg_Curls'),
    primaryMuscles: ['Posteriores de coxa'],
    steps: [
      'Deite na mesa com o rolo apoiado na parte posterior dos tornozelos.',
      'Flexione os joelhos trazendo o rolo em direção aos glúteos sem levantar o quadril.',
      'Retorne de forma controlada sem soltar a tensão.'
    ]
  },
  'cadeira-flexora': {
    canonicalId: 'cadeira-flexora',
    label: 'Cadeira Flexora',
    kind: 'frames',
    frameUrls: frames('Seated_Leg_Curl'),
    primaryMuscles: ['Posteriores de coxa'],
    steps: [
      'Ajuste o banco e o apoio sobre as coxas para estabilizar o quadril.',
      'Flexione os joelhos puxando o apoio para baixo até o fim da amplitude.',
      'Retorne lentamente mantendo controle muscular.'
    ]
  },
  'cadeira-abdutora': {
    canonicalId: 'cadeira-abdutora',
    label: 'Cadeira Abdutora',
    kind: 'frames',
    frameUrls: frames('Thigh_Abductor'),
    primaryMuscles: ['Glúteo médio', 'Abdutores de quadril'],
    steps: [
      'Sente-se com a coluna apoiada e posicione as pernas nos suportes laterais.',
      'Abra as pernas com movimento contínuo contraindo a lateral dos glúteos.',
      'Retorne devagar sem deixar as placas baterem.'
    ]
  },
  'panturrilha-pe': {
    canonicalId: 'panturrilha-pe',
    label: 'Panturrilha em Pé',
    kind: 'frames',
    frameUrls: frames('Standing_Calf_Raises'),
    primaryMuscles: ['Panturrilhas (gastrocnêmio)'],
    steps: [
      'Apoie a ponta dos pés na base mantendo o corpo alinhado.',
      'Suba o máximo possível e segure 1 segundo no topo.',
      'Desça alongando totalmente a panturrilha antes da próxima repetição.'
    ]
  },
  'panturrilha-sentado': {
    canonicalId: 'panturrilha-sentado',
    label: 'Panturrilha Sentado',
    kind: 'frames',
    frameUrls: frames('Seated_Calf_Raise'),
    primaryMuscles: ['Panturrilhas (sóleo)'],
    steps: [
      'Posicione o apoio sobre os joelhos e mantenha a ponta dos pés na plataforma.',
      'Eleve os calcanhares com amplitude total e pausa curta no topo.',
      'Desça lentamente até sentir o alongamento.'
    ]
  },
  'elevacao-tibial': {
    canonicalId: 'elevacao-tibial',
    label: 'Elevação Tibial na Parede (Tibialis Raise)',
    kind: 'none',
    primaryMuscles: ['Tibial anterior', 'Tornozelo'],
    steps: [
      'Encoste costas e quadril na parede com os pés um passo à frente.',
      'Eleve a ponta dos pés (dorsiflexão) aproximando-as das canelas.',
      'Desça devagar mantendo tensão até o fim das repetições.'
    ]
  },
  'levantamento-terra': {
    canonicalId: 'levantamento-terra',
    label: 'Levantamento Terra',
    kind: 'frames',
    frameUrls: frames('Barbell_Deadlift'),
    primaryMuscles: ['Posteriores de coxa', 'Glúteos', 'Lombar', 'Costas'],
    steps: [
      'Pés na largura do quadril, barra próxima às canelas e coluna neutra.',
      'Trave o core e suba empurrando o chão com as pernas enquanto estende o quadril.',
      'Desça a barra próxima ao corpo mantendo a postura firme.'
    ]
  },
  'levantamento-terra-romeno': {
    canonicalId: 'levantamento-terra-romeno',
    label: 'Levantamento Terra Romeno',
    kind: 'frames',
    frameUrls: frames('Romanian_Deadlift'),
    primaryMuscles: ['Posteriores de coxa', 'Glúteos', 'Lombar'],
    steps: [
      'Segure a barra à frente das coxas com joelhos levemente flexionados.',
      'Leve o quadril para trás descendo a barra rente às pernas até alongar o posterior.',
      'Suba contraindo os glúteos sem arquear a lombar.'
    ]
  },
  'levantamento-terra-unilateral': {
    canonicalId: 'levantamento-terra-unilateral',
    label: 'Levantamento Terra Unilateral (Single-Leg RDL)',
    kind: 'frames',
    frameUrls: frames('Kettlebell_One-Legged_Deadlift'),
    primaryMuscles: ['Posteriores de coxa', 'Glúteos', 'Core', 'Equilíbrio'],
    steps: [
      'Apoie o peso em uma perna com leve flexão no joelho.',
      'Incline o tronco à frente levando a outra perna estendida para trás.',
      'Mantenha o quadril nivelado e retorne contraindo glúteo e posterior.'
    ]
  },
  'kettlebell-swing': {
    canonicalId: 'kettlebell-swing',
    label: 'Kettlebell Swing',
    kind: 'frames',
    frameUrls: frames('One-Arm_Kettlebell_Swings'),
    primaryMuscles: ['Glúteos', 'Posteriores de coxa', 'Core', 'Quadril'],
    steps: [
      'Faça o hinge de quadril levando o bumbum para trás com coluna neutra.',
      'Exploda o quadril para frente projetando o kettlebell até a altura do peito.',
      'Deixe o peso descer controlado e absorva o movimento no quadril (não é agachamento).'
    ]
  },
  'hip-thrust': {
    canonicalId: 'hip-thrust',
    label: 'Hip Thrust / Elevação Pélvica',
    kind: 'frames',
    frameUrls: frames('Barbell_Hip_Thrust'),
    primaryMuscles: ['Glúteos', 'Posteriores de coxa'],
    steps: [
      'Apoie a parte superior das costas no banco e os pés firmes no chão.',
      'Eleve o quadril até alinhar ombros, quadril e joelhos.',
      'Contraia forte os glúteos por 1–2 segundos no topo e desça controlado.'
    ]
  },
  'supino-reto-barra': {
    canonicalId: 'supino-reto-barra',
    label: 'Supino Reto com Barra',
    kind: 'frames',
    frameUrls: frames('Barbell_Bench_Press_-_Medium_Grip'),
    primaryMuscles: ['Peitoral', 'Tríceps', 'Ombros (anterior)'],
    steps: [
      'Deite no banco com pés firmes no chão e escápulas retraídas.',
      'Desça a barra controlada até próximo ao peito mantendo os cotovelos firmes.',
      'Empurre com força até estender os braços sem perder a base.'
    ]
  },
  'supino-reto-halter': {
    canonicalId: 'supino-reto-halter',
    label: 'Supino Reto com Halteres (Pegada Neutra)',
    kind: 'frames',
    frameUrls: frames('Dumbbell_Bench_Press_with_Neutral_Grip'),
    primaryMuscles: ['Peitoral', 'Ombros (anterior)', 'Tríceps'],
    steps: [
      'Deite com halteres em pegada neutra (palmas uma para a outra).',
      'Desça com os cotovelos próximos a 45° do tronco até alongar o peitoral.',
      'Empurre para cima de forma estável e controlada.'
    ]
  },
  'supino-inclinado-barra': {
    canonicalId: 'supino-inclinado-barra',
    label: 'Supino Inclinado com Barra',
    kind: 'frames',
    frameUrls: frames('Barbell_Incline_Bench_Press_-_Medium_Grip'),
    primaryMuscles: ['Peitoral superior', 'Ombros (anterior)', 'Tríceps'],
    steps: [
      'Deite no banco inclinado com escápulas firmes e pés apoiados.',
      'Desça a barra até a parte superior do peito com controle.',
      'Empurre de volta até a extensão completa.'
    ]
  },
  'supino-inclinado-halter': {
    canonicalId: 'supino-inclinado-halter',
    label: 'Supino Inclinado com Halteres',
    kind: 'frames',
    frameUrls: frames('Incline_Dumbbell_Press'),
    primaryMuscles: ['Peitoral superior', 'Ombros (anterior)', 'Tríceps'],
    steps: [
      'Ajuste o banco inclinado (~30–45°) e posicione os halteres na linha do peito.',
      'Empurre para cima controlando o trajeto sem bater os halteres.',
      'Desça devagar mantendo tensão no peitoral.'
    ]
  },
  'supino-solo': {
    canonicalId: 'supino-solo',
    label: 'Supino no Solo (Floor Press)',
    kind: 'frames',
    frameUrls: frames('Dumbbell_Floor_Press'),
    primaryMuscles: ['Peitoral', 'Tríceps', 'Ombros'],
    steps: [
      'Deite no solo com joelhos flexionados e costas apoiadas.',
      'Desça até os braços tocarem suavemente o chão com controle.',
      'Empurre para cima até estender os braços estabilizando os ombros.'
    ]
  },
  'flexao-braco': {
    canonicalId: 'flexao-braco',
    label: 'Flexão de Braço',
    kind: 'frames',
    frameUrls: frames('Pushups'),
    primaryMuscles: ['Peitoral', 'Ombros', 'Tríceps', 'Core'],
    steps: [
      'Apoie as mãos na largura dos ombros com o corpo reto da cabeça aos pés.',
      'Desça o peito em direção ao chão mantendo o core contraído (e pausa curta se prescrita).',
      'Empurre o solo com controle ou explosão mantendo o alinhamento.'
    ]
  },
  'remada-curvada-barra': {
    canonicalId: 'remada-curvada-barra',
    label: 'Remada Curvada com Barra',
    kind: 'frames',
    frameUrls: frames('Bent_Over_Barbell_Row'),
    primaryMuscles: ['Costas (dorsais)', 'Romboides', 'Trapézio', 'Bíceps'],
    steps: [
      'Incline o tronco mantendo a coluna neutra e o core firme.',
      'Puxe a barra em direção ao abdômen aproximando as escápulas.',
      'Desça de forma controlada sem balançar o tronco.'
    ]
  },
  'remada-curvada-halter': {
    canonicalId: 'remada-curvada-halter',
    label: 'Remada Curvada com Halter',
    kind: 'frames',
    frameUrls: frames('Bent_Over_Two-Dumbbell_Row'),
    primaryMuscles: ['Costas (dorsais)', 'Trapézio', 'Bíceps'],
    steps: [
      'Com um halter em cada mão, incline o tronco com coluna reta.',
      'Puxe os halteres em direção ao quadril mantendo cotovelos próximos ao corpo.',
      'Desça devagar controlando o movimento.'
    ]
  },
  'remada-serrote': {
    canonicalId: 'remada-serrote',
    label: 'Remada Serrote Unilateral com Halter',
    kind: 'frames',
    frameUrls: frames('One-Arm_Dumbbell_Row'),
    primaryMuscles: ['Costas (dorsais)', 'Bíceps', 'Pegada', 'Core'],
    steps: [
      'Apoie joelho e mão oposta em um banco, mantendo a coluna reta.',
      'Puxe o halter em direção ao quadril contraindo as costas.',
      'Desça completamente controlando o ombro antes da próxima repetição.'
    ]
  },
  'seal-row': {
    canonicalId: 'seal-row',
    label: 'Remada Apoiada no Banco (Seal Row)',
    kind: 'frames',
    frameUrls: frames('Lying_T-Bar_Row'),
    primaryMuscles: ['Costas', 'Romboides', 'Trapézio', 'Estabilidade escapular'],
    steps: [
      'Apoie o peito no banco inclinado ou elevado para isolar as costas.',
      'Puxe a carga até sentir forte contração entre as escápulas.',
      'Desça devagar sem usar impulso.'
    ]
  },
  'remada-cavalinho': {
    canonicalId: 'remada-cavalinho',
    label: 'Remada Cavalinho (T-Bar)',
    kind: 'frames',
    frameUrls: frames('T-Bar_Row_with_Handle'),
    primaryMuscles: ['Costas (dorsais)', 'Romboides', 'Bíceps'],
    steps: [
      'Posicione o tronco inclinado com coluna neutra e pegada firme.',
      'Puxe o peso em direção ao abdômen aproximando os cotovelos.',
      'Controle a descida sem curvar a lombar.'
    ]
  },
  'remada-invertida': {
    canonicalId: 'remada-invertida',
    label: 'Remada Invertida (Barra Baixa / TRX)',
    kind: 'frames',
    frameUrls: frames('Inverted_Row'),
    primaryMuscles: ['Costas', 'Trapézio', 'Bíceps', 'Core'],
    steps: [
      'Segure a barra ou alças com o corpo reto e calcanhares apoiados no chão.',
      'Puxe o peito em direção à barra aproximando as escápulas.',
      'Desça controlado mantendo o quadril alinhado.'
    ]
  },
  'barra-fixa': {
    canonicalId: 'barra-fixa',
    label: 'Barra Fixa',
    kind: 'frames',
    frameUrls: frames('Pullups'),
    primaryMuscles: ['Dorsais', 'Bíceps', 'Pegada', 'Parte superior das costas'],
    steps: [
      'Pendure-se na barra com pegada na largura dos ombros ou levemente mais aberta.',
      'Puxe o corpo até o queixo passar a barra mantendo o tronco firme.',
      'Desça com controle evitando balançar o corpo.'
    ]
  },
  'barra-fixa-neutra': {
    canonicalId: 'barra-fixa-neutra',
    label: 'Barra Fixa Pegada Neutra',
    kind: 'frames',
    frameUrls: frames('Chin-Up'),
    primaryMuscles: ['Dorsais', 'Bíceps', 'Antebraços (pegada)'],
    steps: [
      'Use pegada neutra (palmas uma para a outra) e ative os ombros para baixo.',
      'Suba puxando os cotovelos em direção às costelas até passar o queixo.',
      'Desça de forma lenta e completa.'
    ]
  },
  'puxada-alta': {
    canonicalId: 'puxada-alta',
    label: 'Puxada na Frente (Polia)',
    kind: 'frames',
    frameUrls: frames('Wide-Grip_Lat_Pulldown'),
    primaryMuscles: ['Dorsais', 'Bíceps', 'Trapézio inferior'],
    steps: [
      'Ajuste as coxas sob o apoio e segure a barra acima da cabeça.',
      'Puxe a barra em direção ao peito superior mantendo o peito aberto.',
      'Retorne controlado alongando as dorsais.'
    ]
  },
  'desenvolvimento-militar': {
    canonicalId: 'desenvolvimento-militar',
    label: 'Desenvolvimento Militar',
    kind: 'frames',
    frameUrls: frames('Barbell_Shoulder_Press'),
    primaryMuscles: ['Ombros (deltoides)', 'Tríceps', 'Core'],
    steps: [
      'Apoie a barra na altura dos ombros com glúteos e abdômen firmes.',
      'Empurre a barra verticalmente acima da cabeça sem hiperestender a lombar.',
      'Desça com controle até a linha dos ombros.'
    ]
  },
  'desenvolvimento-halter': {
    canonicalId: 'desenvolvimento-halter',
    label: 'Desenvolvimento com Halteres',
    kind: 'frames',
    frameUrls: frames('Dumbbell_Shoulder_Press'),
    primaryMuscles: ['Ombros (deltoides)', 'Tríceps'],
    steps: [
      'Com halteres na linha das orelhas, mantenha tronco estável e peito aberto.',
      'Empurre os halteres acima da cabeça controlando o trajeto.',
      'Retorne devagar até o ângulo inicial.'
    ]
  },
  'landmine-press': {
    canonicalId: 'landmine-press',
    label: 'Landmine Press Unilateral Ajoelhado',
    kind: 'frames',
    frameUrls: frames('Landmine_Linear_Jammer'),
    primaryMuscles: ['Ombros', 'Peitoral superior', 'Tríceps', 'Core'],
    steps: [
      'Apoie um joelho no solo (base semiajoelhada) com a ponta da barra na mão do mesmo lado.',
      'Empurre a barra à frente e para cima mantendo o tronco travado sem girar.',
      'Retorne com controle mantendo estabilidade escapular.'
    ]
  },
  'elevacao-lateral': {
    canonicalId: 'elevacao-lateral',
    label: 'Elevação Lateral com Halteres',
    kind: 'frames',
    frameUrls: frames('Side_Lateral_Raise'),
    primaryMuscles: ['Ombro lateral (deltoide medial)'],
    steps: [
      'Em pé, segure os halteres ao lado do corpo com cotovelos levemente flexionados.',
      'Eleve os braços lateralmente até a linha dos ombros sem balançar o tronco.',
      'Desça lentamente mantendo controle.'
    ]
  },
  'rotacao-externa': {
    canonicalId: 'rotacao-externa',
    label: 'Rotação Externa de Manguito na Polia',
    kind: 'frames',
    frameUrls: frames('External_Rotation_with_Cable'),
    primaryMuscles: ['Manguito rotador', 'Estabilizadores de ombro'],
    steps: [
      'Mantenha o cotovelo colado ao tronco flexionado em 90°.',
      'Gire o antebraço para fora mantendo o ombro baixo e estável.',
      'Retorne devagar controlando toda a amplitude.'
    ]
  },
  'rosca-direta': {
    canonicalId: 'rosca-direta',
    label: 'Rosca Direta',
    kind: 'frames',
    frameUrls: frames('Barbell_Curl'),
    primaryMuscles: ['Bíceps', 'Antebraços'],
    steps: [
      'Segure a barra com palmas para frente e cotovelos fixos ao lado do corpo.',
      'Flexione os braços subindo a barra sem balançar a lombar.',
      'Desça de forma controlada até estender quase completamente.'
    ]
  },
  'rosca-alternada': {
    canonicalId: 'rosca-alternada',
    label: 'Rosca Alternada com Halteres',
    kind: 'frames',
    frameUrls: frames('Dumbbell_Alternate_Bicep_Curl'),
    primaryMuscles: ['Bíceps', 'Antebraços'],
    steps: [
      'Segure os halteres ao lado do tronco com postura firme.',
      'Flexione um braço por vez girando a palma para cima (supinação).',
      'Desça devagar antes de iniciar o outro lado.'
    ]
  },
  'triceps-polia': {
    canonicalId: 'triceps-polia',
    label: 'Tríceps na Polia (Corda)',
    kind: 'frames',
    frameUrls: frames('Triceps_Pushdown_-_Rope_Attachment'),
    primaryMuscles: ['Tríceps'],
    steps: [
      'Mantenha cotovelos fixos ao lado do corpo e segure a corda.',
      'Estenda os braços para baixo afastando levemente as pontas da corda no final.',
      'Retorne com controle até cerca de 90°.'
    ]
  },
  'triceps-frances': {
    canonicalId: 'triceps-frances',
    label: 'Tríceps Francês',
    kind: 'frames',
    frameUrls: frames('Cable_Rope_Overhead_Triceps_Extension'),
    primaryMuscles: ['Tríceps (cabeça longa)'],
    steps: [
      'Segure a corda ou halter acima da cabeça com cotovelos próximos às orelhas.',
      'Flexione apenas os cotovelos levando a carga para trás da cabeça.',
      'Estenda os braços com controle mantendo o core firme.'
    ]
  },
  'prancha-frontal': {
    canonicalId: 'prancha-frontal',
    label: 'Prancha Frontal / RKC',
    kind: 'frames',
    frameUrls: frames('Plank'),
    primaryMuscles: ['Core (abdômen)', 'Lombar', 'Glúteos'],
    steps: [
      'Apoie antebraços no solo com cotovelos alinhados aos ombros.',
      'Mantenha corpo reto, glúteos e abdômen contraídos (tensão máxima na RKC).',
      'Sustente pelo tempo indicado sem deixar o quadril cair.'
    ]
  },
  'prancha-lateral': {
    canonicalId: 'prancha-lateral',
    label: 'Prancha Lateral',
    kind: 'frames',
    frameUrls: frames('Side_Bridge'),
    primaryMuscles: ['Oblíquos', 'Core lateral', 'Estabilizadores de ombro'],
    steps: [
      'Apoie o antebraço no chão com o corpo lateralmente alinhado.',
      'Eleve o quadril formando uma linha reta da cabeça aos pés.',
      'Segure sem girar o tronco e repita do outro lado.'
    ]
  },
  'pallof-press': {
    canonicalId: 'pallof-press',
    label: 'Pallof Press na Polia',
    kind: 'frames',
    frameUrls: frames('Pallof_Press'),
    primaryMuscles: ['Core (anti-rotação)', 'Oblíquos', 'Ombros'],
    steps: [
      'Fique de lado para a polia segurando a alça no centro do peito.',
      'Empurre o cabo à frente estendendo os braços sem deixar o tronco girar.',
      'Segure breve isometria e retorne controlado.'
    ]
  },
  'dead-bug': {
    canonicalId: 'dead-bug',
    label: 'Dead Bug',
    kind: 'frames',
    frameUrls: frames('Dead_Bug'),
    primaryMuscles: ['Core profundo', 'Estabilização lombar'],
    steps: [
      'Deite de costas com lombar colada ao chão, quadris e joelhos a 90°.',
      'Estenda braço e perna opostos mantendo o abdômen firme e lombar estável.',
      'Retorne ao centro e alterne os lados com controle.'
    ]
  },
  'abdominal-remador': {
    canonicalId: 'abdominal-remador',
    label: 'Abdominal Remador',
    kind: 'frames',
    frameUrls: frames('Jackknife_Sit-Up'),
    primaryMuscles: ['Abdômen (reto abdominal)', 'Flexores de quadril'],
    steps: [
      'Deite estendido com braços acima da cabeça.',
      'Suba o tronco trazendo joelhos em direção ao peito e abraçando-os.',
      'Retorne com controle à posição inicial.'
    ]
  },
  'burpee-salto': {
    canonicalId: 'burpee-salto',
    label: 'Burpee com Salto',
    kind: 'none',
    primaryMuscles: ['Corpo inteiro', 'Condicionamento cardiovascular', 'Potência'],
    steps: [
      'Agache, apoie as mãos no chão e estenda as pernas para trás (prancha).',
      'Execute a flexão de braço e retorne os pés para perto das mãos.',
      'Salte para cima com os braços estendidos e mantenha ritmo contínuo.'
    ]
  }
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function resolveExerciseMedia(exerciseName: string): ExerciseMediaMeta {
  const n = normalize(exerciseName);

  if (n.includes('burpee')) return EXERCISE_MEDIA_CATALOG['burpee-salto'];
  if (n.includes('elevacao tibial') || n.includes('tibialis')) return EXERCISE_MEDIA_CATALOG['elevacao-tibial'];
  if (n.includes('pallof')) return EXERCISE_MEDIA_CATALOG['pallof-press'];
  if (n.includes('dead bug')) return EXERCISE_MEDIA_CATALOG['dead-bug'];
  if (n.includes('prancha lateral')) return EXERCISE_MEDIA_CATALOG['prancha-lateral'];
  if (n.includes('prancha')) return EXERCISE_MEDIA_CATALOG['prancha-frontal'];
  if (n.includes('abdominal remador')) return EXERCISE_MEDIA_CATALOG['abdominal-remador'];
  if (n.includes('salto na caixa') || n.includes('box jump')) return EXERCISE_MEDIA_CATALOG['salto-caixa'];
  if (n.includes('kettlebell swing') || n.includes('swing com kettlebell')) return EXERCISE_MEDIA_CATALOG['kettlebell-swing'];
  if (n.includes('hip thrust') || n.includes('elevacao pelvica')) return EXERCISE_MEDIA_CATALOG['hip-thrust'];
  if (n.includes('bulgaro') || n.includes('bulgarian')) return EXERCISE_MEDIA_CATALOG['agachamento-bulgaro'];
  if (n.includes('avanco reverso') || n.includes('reverse lunge')) return EXERCISE_MEDIA_CATALOG['avanco-reverso'];
  if (n.includes('afundo')) return EXERCISE_MEDIA_CATALOG['afundo'];
  if (n.includes('agachamento frontal')) return EXERCISE_MEDIA_CATALOG['agachamento-frontal'];
  if (n.includes('agachamento sumo')) return EXERCISE_MEDIA_CATALOG['agachamento-sumo'];
  if (n.includes('agachamento')) return EXERCISE_MEDIA_CATALOG['agachamento-livre'];
  if (n.includes('leg press')) return EXERCISE_MEDIA_CATALOG['leg-press'];
  if (n.includes('cadeira extensora')) return EXERCISE_MEDIA_CATALOG['cadeira-extensora'];
  if (n.includes('mesa flexora')) return EXERCISE_MEDIA_CATALOG['mesa-flexora'];
  if (n.includes('cadeira flexora')) return EXERCISE_MEDIA_CATALOG['cadeira-flexora'];
  if (n.includes('cadeira abdutora')) return EXERCISE_MEDIA_CATALOG['cadeira-abdutora'];
  if (n.includes('panturrilha em pe')) return EXERCISE_MEDIA_CATALOG['panturrilha-pe'];
  if (n.includes('panturrilha sentado')) return EXERCISE_MEDIA_CATALOG['panturrilha-sentado'];
  if (n.includes('terra unilateral') || n.includes('single-leg rdl')) return EXERCISE_MEDIA_CATALOG['levantamento-terra-unilateral'];
  if (n.includes('terra romeno')) return EXERCISE_MEDIA_CATALOG['levantamento-terra-romeno'];
  if (n.includes('levantamento terra')) return EXERCISE_MEDIA_CATALOG['levantamento-terra'];
  if (n.includes('supino no solo') || n.includes('floor press')) return EXERCISE_MEDIA_CATALOG['supino-solo'];
  if (n.includes('supino inclinado') && n.includes('halter')) return EXERCISE_MEDIA_CATALOG['supino-inclinado-halter'];
  if (n.includes('supino inclinado')) return EXERCISE_MEDIA_CATALOG['supino-inclinado-barra'];
  if (n.includes('supino reto') && n.includes('halter')) return EXERCISE_MEDIA_CATALOG['supino-reto-halter'];
  if (n.includes('supino reto')) return EXERCISE_MEDIA_CATALOG['supino-reto-barra'];
  if (n.includes('flexao de braco')) return EXERCISE_MEDIA_CATALOG['flexao-braco'];
  if (n.includes('remada serrote')) return EXERCISE_MEDIA_CATALOG['remada-serrote'];
  if (n.includes('seal row') || n.includes('banco inclinado')) return EXERCISE_MEDIA_CATALOG['seal-row'];
  if (n.includes('cavalinho') || n.includes('t-bar')) return EXERCISE_MEDIA_CATALOG['remada-cavalinho'];
  if (n.includes('remada invertida')) return EXERCISE_MEDIA_CATALOG['remada-invertida'];
  if (n.includes('remada curvada') && n.includes('halter')) return EXERCISE_MEDIA_CATALOG['remada-curvada-halter'];
  if (n.includes('remada curvada')) return EXERCISE_MEDIA_CATALOG['remada-curvada-barra'];
  if (n.includes('barra fixa') && n.includes('neutra')) return EXERCISE_MEDIA_CATALOG['barra-fixa-neutra'];
  if (n.includes('barra fixa')) return EXERCISE_MEDIA_CATALOG['barra-fixa'];
  if (n.includes('puxada')) return EXERCISE_MEDIA_CATALOG['puxada-alta'];
  if (n.includes('landmine')) return EXERCISE_MEDIA_CATALOG['landmine-press'];
  if (n.includes('desenvolvimento') && n.includes('halter')) return EXERCISE_MEDIA_CATALOG['desenvolvimento-halter'];
  if (n.includes('desenvolvimento')) return EXERCISE_MEDIA_CATALOG['desenvolvimento-militar'];
  if (n.includes('elevacao lateral')) return EXERCISE_MEDIA_CATALOG['elevacao-lateral'];
  if (n.includes('rotacao externa') || n.includes('manguito')) return EXERCISE_MEDIA_CATALOG['rotacao-externa'];
  if (n.includes('rosca alternada')) return EXERCISE_MEDIA_CATALOG['rosca-alternada'];
  if (n.includes('rosca direta')) return EXERCISE_MEDIA_CATALOG['rosca-direta'];
  if (n.includes('triceps frances')) return EXERCISE_MEDIA_CATALOG['triceps-frances'];
  if (n.includes('triceps na polia')) return EXERCISE_MEDIA_CATALOG['triceps-polia'];

  return {
    canonicalId: 'fallback',
    label: exerciseName,
    kind: 'none',
    primaryMuscles: ['Corpo inteiro'],
    steps: ['Mantenha técnica controlada, postura alinhada e respeite a faixa de repetições e pausa indicadas.']
  };
}
