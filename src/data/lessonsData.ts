interface Lesson {
  id: number;
  title: string;
  description: string;
  youtubeUrl: string;
  order: number;
  downloadLink?: string;
  downloadLabel?: string;
}

interface ModuleLessons {
  moduleId: number;
  lessons: Lesson[];
}

export const lessonsData: ModuleLessons[] = [
  {
    moduleId: 1,
    lessons: [
      {
        id: 101,
        title: 'Correntinha',
        description: 'Aprenda o ponto básico correntinha, fundamental para todo trabalho em crochê.',
        youtubeUrl: 'https://youtu.be/HHU3TnHVlPE',
        order: 1,
      },
      {
        id: 102,
        title: 'Ponto Baixo',
        description: 'Domine o ponto baixo, um dos pontos mais utilizados em projetos de crochê.',
        youtubeUrl: 'https://youtu.be/iAoO4w-NWc8',
        order: 2,
      },
      {
        id: 103,
        title: 'Ponto Baixíssimo',
        description: 'Conheça o ponto baixíssimo e suas aplicações práticas.',
        youtubeUrl: 'https://youtu.be/-D_mB-2Sxiw',
        order: 3,
      },
      {
        id: 104,
        title: 'Ponto Alto',
        description: 'Aprenda o ponto alto e como integrá-lo aos seus projetos.',
        youtubeUrl: 'https://youtu.be/gDnfqqbkrbs',
        order: 4,
      },
      {
        id: 105,
        title: 'Meio Ponto Alto',
        description: 'Domine o meio ponto alto e suas variações técnicas.',
        youtubeUrl: 'https://youtu.be/yBIiDai3gnM',
        order: 5,
      },
    ],
  },
  {
    moduleId: 2,
    lessons: [
      {
        id: 201,
        title: 'Troca de Cores',
        description: 'Aprenda as técnicas essenciais para trocar cores no seu trabalho em crochê.',
        youtubeUrl: 'https://youtu.be/1De_AeIw_Tc',
        order: 1,
      },
      {
        id: 202,
        title: 'Diminuição',
        description: 'Domine as técnicas de diminuição para criar formas e estruturas perfeitas.',
        youtubeUrl: 'https://youtu.be/bRNbFvzk9iE',
        order: 2,
      },
      {
        id: 203,
        title: 'Aumento',
        description: 'Aprenda a aumentar pontos e criar volumes em seus projetos.',
        youtubeUrl: 'https://youtu.be/Kb0RTIxp3Yo',
        order: 3,
      },
      {
        id: 204,
        title: 'Arremate',
        description: 'Conheça as melhores técnicas para arrematar seus trabalhos com perfeição.',
        youtubeUrl: 'https://youtu.be/YlRc54UX3q8',
        order: 4,
      },
      {
        id: 205,
        title: 'Como Ler Gráficos',
        description: 'Domine a leitura de gráficos para seguir padrões complexos.',
        youtubeUrl: 'https://youtu.be/6AGbRToFgZM',
        order: 5,
      },
      {
        id: 206,
        title: 'Como Ler Receitas',
        description: 'Aprenda a interpretar corretamente as receitas de crochê.',
        youtubeUrl: 'https://youtu.be/dxTdWhicxiI',
        order: 6,
      },
    ],
  },
  {
    moduleId: 3,
    lessons: [
      {
        id: 301,
        title: 'Bolsa Petúnia - Parte 1',
        description: 'Comece a criar a linda Bolsa Petúnia com as técnicas fundamentais.',
        youtubeUrl: 'https://youtu.be/QTQfTFcU7NU',
        order: 1,
      },
      {
        id: 302,
        title: 'Bolsa Petúnia - Parte 2',
        description: 'Finalize seu projeto da Bolsa Petúnia com acabamentos profissionais.',
        youtubeUrl: 'https://youtu.be/pPmyYEOeU5k',
        order: 2,
      },
    ],
  },
  {
    moduleId: 4,
    lessons: [
      {
        id: 401,
        title: 'Bolsa Ouro - Parte 1',
        description: 'Inicie o projeto da elegante Bolsa Ouro com técnicas sofisticadas.',
        youtubeUrl: 'https://youtu.be/WXS0I4v4jxI',
        order: 1,
      },
      {
        id: 402,
        title: 'Bolsa Ouro - Parte 2',
        description: 'Finalize a Bolsa Ouro com detalhes que fazem a diferença.',
        youtubeUrl: 'https://youtu.be/_KhsP8L2AVA',
        order: 2,
      },
    ],
  },
  {
    moduleId: 5,
    lessons: [
      {
        id: 501,
        title: 'Bolsa Craspedia - Parte 1',
        description: 'Comece a criar a bela Bolsa Craspedia com as técnicas essenciais.',
        youtubeUrl: 'https://youtu.be/zLSlA0fFpPo',
        order: 1,
      },
      {
        id: 502,
        title: 'Bolsa Craspedia - Parte 2',
        description: 'Continue desenvolvendo seu projeto com técnicas mais avançadas.',
        youtubeUrl: 'https://youtu.be/sk8DGl5PG10',
        order: 2,
      },
      {
        id: 503,
        title: 'Bolsa Craspedia - Parte 3',
        description: 'Aprofunde-se com detalhes e acabamentos sofisticados.',
        youtubeUrl: 'https://youtu.be/EmA7z4zwQvE',
        order: 3,
      },
      {
        id: 504,
        title: 'Bolsa Craspedia - Parte 4',
        description: 'Finalize sua Bolsa Craspedia com perfeição e profissionalismo.',
        youtubeUrl: 'https://youtu.be/EmA7z4zwQvE',
        order: 4,
      },
    ],
  },
  {
    moduleId: 6,
    lessons: [
      {
        id: 601,
        title: 'Bolsa Flor de Verão - Parte 1',
        description: 'Inicie o projeto da Bolsa Flor de Verão com técnicas acessíveis.',
        youtubeUrl: 'https://youtu.be/5ed6z-3tE1U',
        order: 1,
      },
      {
        id: 602,
        title: 'Bolsa Flor de Verão - Parte 2',
        description: 'Complete sua Bolsa Flor de Verão com acabamentos especiais.',
        youtubeUrl: 'https://youtu.be/xQVGb4zX1-Y',
        order: 2,
      },
    ],
  },
  {
    moduleId: 7,
    lessons: [
      {
        id: 701,
        title: 'Bolsa Névoa - Parte 1',
        description: 'Descubra como criar a delicada Bolsa Névoa com técnicas refinadas.',
        youtubeUrl: 'https://youtu.be/4kYFDmYTlSI',
        order: 1,
      },
      {
        id: 702,
        title: 'Bolsa Névoa - Parte 2',
        description: 'Termine seu projeto da Bolsa Névoa com um acabamento impecável.',
        youtubeUrl: 'https://youtu.be/FD_s5qw00Ao',
        order: 2,
      },
    ],
  },
  {
    moduleId: 8,
    lessons: [
      {
        id: 801,
        title: 'Como Precificar Suas Bolsas',
        description: 'Aprenda a calcular corretamente o preço das suas bolsas de crochê, considerando material, tempo e margem de lucro.\n\nBaixe o aplicativo de crochê verificada pelo MediaFire. Este link é 100% seguro e protegido.',
        youtubeUrl: 'https://youtu.be/1-OAYJijH4c',
        order: 1,
        downloadLink: 'https://www.mediafire.com/file/g4uqfgy2by1f0w1/base.apk/file',
        downloadLabel: 'ABAIXAR APLICATIVO',
      },
    ],
  },
  {
    moduleId: 9,
    lessons: [
      {
        id: 901,
        title: 'Aula 01 - Iniciar',
        description: 'Estamos no nono módulo. Mantenha o ritmo e continue aprendendo coisas novas e interessantes.',
        youtubeUrl: 'https://youtu.be/QTQfTFcU7NU',
        order: 1,
      },
    ],
  },
  {
    moduleId: 10,
    lessons: [
      {
        id: 1001,
        title: 'Aula 01 - Próximo Passo',
        description: 'Chegamos ao décimo módulo. Cada aula vai levar você mais perto de seus objetivos de aprendizado.',
        youtubeUrl: 'https://youtu.be/pPmyYEOeU5k',
        order: 1,
      },
    ],
  },
  {
    moduleId: 11,
    lessons: [
      {
        id: 1101,
        title: 'Como Vender Suas Bolsas',
        description: 'Aprenda estratégias eficazes para vender suas bolsas de crochê, desde marketing até gestão de clientes.',
        youtubeUrl: 'https://youtu.be/QTQfTFcU7NU',
        order: 1,
      },
    ],
  },
  {
    moduleId: 12,
    lessons: [
      {
        id: 1201,
        title: 'Lista de Fornecedores',
        description: 'Conheça os melhores fornecedores de materiais para crochê com preços competitivos e qualidade garantida.',
        youtubeUrl: 'https://youtu.be/QTQfTFcU7NU',
        order: 1,
      },
    ],
  },
  {
    moduleId: 13,
    lessons: [
      {
        id: 1301,
        title: 'Grupo VIP WhatsApp',
        description: 'Entre para o nosso grupo exclusivo no WhatsApp! Conecte-se com outras alunas, compartilhe suas criações, tire dúvidas e receba dicas especiais. Juntas, vamos crescer e aprender ainda mais sobre crochê.\n\nClique no botão abaixo para entrar no grupo agora!',
        youtubeUrl: 'https://youtu.be/QTQfTFcU7NU',
        order: 1,
        downloadLink: 'https://chat.whatsapp.com/IlSdZUTJK7AJheiXCBnovI?mode=hqrt2',
        downloadLabel: 'ENTRAR NO GRUPO WHATSAPP',
      },
    ],
  },
];

export function getLessonsByModuleId(moduleId: number) {
  const module = lessonsData.find((m) => m.moduleId === moduleId);
  return module?.lessons || [];
}
