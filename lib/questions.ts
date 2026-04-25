import { 
  Users, 
  ShoppingBag, 
  ShieldCheck, 
  Zap, 
  Target, 
  Pill, 
  MessageCircle, 
  Brain, 
  Info,
  LucideIcon
} from 'lucide-react';

export interface Option {
  text: string;
  points: number;
}

export interface Question {
  id: number;
  category: string;
  question: string;
  icon: LucideIcon;
  options: Option[];
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    category: 'Comunicação',
    question: "Quando um cliente entra na loja, qual atitude mais combina com você?",
    icon: Users,
    options: [
      { text: "Cumprimento o cliente, sorrio e me coloco à disposição.", points: 3 },
      { text: "Espero ele me chamar para não parecer insistente.", points: 1 },
      { text: "Observo primeiro e depois tento ajudar.", points: 2 },
      { text: "Já pergunto o que ele precisa e tento conduzir o atendimento.", points: 3 }
    ]
  },
  {
    id: 2,
    category: 'Atendimento',
    question: "Um cliente está em dúvida entre dois produtos. O que você faz?",
    icon: ShoppingBag,
    options: [
      { text: "Explico as diferenças e ajudo na melhor escolha.", points: 3 },
      { text: "Mostro apenas o mais barato.", points: 1 },
      { text: "Pergunto a necessidade dele antes de indicar.", points: 3 },
      { text: "Chamo alguém mais experiente sem tentar entender primeiro.", points: 2 }
    ]
  },
  {
    id: 3,
    category: 'Controle Emocional',
    question: "Se o chefe cobra você de forma rígida, como reage?",
    icon: ShieldCheck,
    options: [
      { text: "Escuto, entendo o ponto e ajusto minha postura.", points: 3 },
      { text: "Fico desconfortável, mas tento melhorar.", points: 2 },
      { text: "Levo para o lado pessoal.", points: 1 },
      { text: "Peço clareza sobre o que precisa ser corrigido.", points: 3 }
    ]
  },
  {
    id: 4,
    category: 'Agilidade',
    question: "Em um dia de loja cheia, você costuma:",
    icon: Zap,
    options: [
      { text: "Manter a calma e atender um cliente por vez.", points: 3 },
      { text: "Ajudar onde estiver mais necessário.", points: 3 },
      { text: "Ficar esperando alguém orientar.", points: 1 },
      { text: "Tentar agilizar sem perder a educação.", points: 3 }
    ]
  },
  {
    id: 5,
    category: 'Vendas',
    question: "Para você, vender bem significa:",
    icon: Target,
    options: [
      { text: "Entender o cliente e oferecer o produto adequado.", points: 3 },
      { text: "Apenas convencer o cliente a comprar.", points: 1 },
      { text: "Criar confiança para o cliente voltar.", points: 3 },
      { text: "Explicar bem e apresentar boas opções.", points: 3 }
    ]
  },
  {
    id: 6,
    category: 'Proatividade',
    question: "Se você percebe algo fora do lugar na loja, você:",
    icon: Pill,
    options: [
      { text: "Arrumo se estiver ao meu alcance.", points: 3 },
      { text: "Aviso alguém e espero resolverem.", points: 2 },
      { text: "Ignoro se não for minha função.", points: 1 },
      { text: "Pergunto se posso ajudar e já tomo iniciativa.", points: 3 }
    ]
  },
  {
    id: 7,
    category: 'Relacionamento',
    question: "Como você lida com clientes difíceis?",
    icon: MessageCircle,
    options: [
      { text: "Escuto com atenção e mantenho a calma.", points: 3 },
      { text: "Tento resolver sem discutir.", points: 3 },
      { text: "Fico nervoso e prefiro chamar outra pessoa.", points: 1 },
      { text: "Chamo apoio quando necessário, mas continuo educado.", points: 2 }
    ]
  },
  {
    id: 8,
    category: 'Responsabilidade',
    question: "Se você não souber responder algo ao cliente, você:",
    icon: Info,
    options: [
      { text: "Procuro a informação correta antes de responder.", points: 3 },
      { text: "Peço ajuda para alguém mais experiente.", points: 3 },
      { text: "Tento responder mesmo sem certeza.", points: 1 },
      { text: "Digo que vou verificar e retorno com segurança.", points: 3 }
    ]
  },
  {
    id: 9,
    category: 'Facilidade para aprender',
    question: "O que mais combina com você no trabalho?",
    icon: Brain,
    options: [
      { text: "Gosto de atender bem e conversar com pessoas.", points: 3 },
      { text: "Gosto de aprender, mas sou mais reservado.", points: 2 },
      { text: "Gosto de vender e bater resultado.", points: 3 },
      { text: "Prefiro tarefas sem muito contato com cliente.", points: 1 }
    ]
  },
  {
    id: 10,
    category: 'Trabalho sob cobrança',
    question: "Se você receber uma meta ou desafio de vendas, você:",
    icon: Target,
    options: [
      { text: "Tento entender o objetivo e buscar resultado.", points: 3 },
      { text: "Faço minha parte, mas sem muita pressão.", points: 2 },
      { text: "Espero alguém me orientar todos os dias.", points: 1 },
      { text: "Procuro abordar melhor os clientes para vender mais.", points: 3 }
    ]
  }
];
