/**
 * Processo, cases e perguntas frequentes.
 * Textos em versão 1: revisar e aprovar antes do lançamento.
 */
export const PROCESSO = [
  {
    nome: "Diagnóstico",
    texto: "Uma conversa para entender o processo, as ferramentas que você já usa e onde está o gargalo.",
  },
  {
    nome: "Proposta",
    texto: "Escopo, prazo e valor fechados por escrito, antes de qualquer linha de código.",
  },
  {
    nome: "Entrega",
    texto: "Construção em etapas curtas. Você valida cada parte antes da próxima.",
  },
  {
    nome: "Suporte",
    texto: "Acompanhamento depois da entrega, com ajustes e melhorias combinados.",
  },
] as const;

export type Case = {
  slug: string;
  titulo: string;
  servico: string;
  /** Deixa claro o estágio do projeto (demonstração, piloto, cliente) */
  selo: string;
  problema: string;
  solucao: string;
  resultado: string;
  video: { src: string; capa: string; descricao: string };
  cenas: { nome: string; imagem: string; alt: string }[];
  tags: string[];
  chamada: { texto: string; mensagem: string };
};

/** Só entram projetos com demonstração prática; cases de clientes, apenas com autorização. */
export const CASES: Case[] = [
  {
    slug: "aero-visao",
    titulo: "AERO Visão: a câmera que você já tem passa a vigiar a área de risco",
    servico: "Solução sob medida",
    selo: "Demonstração do MVP (Fase 0)",
    problema: "Ter câmera instalada não significa que alguém está olhando a imagem na hora do risco.",
    solucao:
      "A IA usa o vídeo da câmera para detectar pessoa, capacete e colete refletivo, desenha a área de risco na tela e registra o alerta com foto da ocorrência.",
    resultado:
      "Na demonstração, com vídeos de bancos gratuitos, o alerta de área de risco disparou nas três cenas e a foto foi salva.",
    video: {
      src: "/projetos/aero-visao-demo.mp4",
      capa: "/projetos/aero-visao-capa.webp",
      descricao: "Vídeo da AERO Visão detectando pessoa, capacete e colete e alertando sobre área de risco",
    },
    cenas: [
      {
        nome: "Pedreira / britador",
        imagem: "/projetos/alerta-pedreira.jpg",
        alt: "Alerta na pedreira: trabalhador contornado em vermelho dentro da área de risco",
      },
      {
        nome: "Galpão logístico",
        imagem: "/projetos/alerta-galpao.jpg",
        alt: "Alerta no galpão: pessoa na empilhadeira contornada em vermelho junto à área de risco",
      },
      {
        nome: "Canteiro de obra",
        imagem: "/projetos/alerta-obra.jpg",
        alt: "Alerta no canteiro: capacetes e coletes em verde e área de risco em vermelho",
      },
    ],
    tags: ["Python", "OpenCV", "YOLOv8", "ONNX Runtime"],
    chamada: {
      texto: "Quero testar na minha operação",
      mensagem: "Olá! Vi a demonstração da AERO Visão e quero testar na minha operação.",
    },
  },
];

export const FAQ = [
  {
    pergunta: "Quanto custa um projeto?",
    resposta:
      "Depende do escopo. Depois do diagnóstico, você recebe uma proposta com valor fechado, sem surpresa no meio do caminho.",
  },
  {
    pergunta: "Quanto tempo leva?",
    resposta:
      "O prazo entra na proposta. Sites e automações simples costumam ser entregues em poucas semanas; sistemas maiores, em etapas.",
  },
  {
    pergunta: "Preciso trocar os sistemas que já uso?",
    resposta:
      "Não. A automação trabalha com o que você já tem: planilhas, e-mail, portais e sistemas da empresa.",
  },
  {
    pergunta: "E depois da entrega?",
    resposta:
      "O suporte e os ajustes ficam combinados na proposta. Se algo falhar, você é avisado e a gente resolve.",
  },
  {
    pergunta: "Meus dados ficam seguros?",
    resposta:
      "Usamos só os acessos necessários, as credenciais continuam suas e o tratamento de dados segue a LGPD.",
  },
] as const;
