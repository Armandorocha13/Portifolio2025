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
  etapas: { rotulo: string; texto: string }[];
  /** Destaque do card: vídeo ou, na falta dele, uma imagem */
  video?: { src: string; capa: string; descricao: string };
  imagem?: { src: string; alt: string };
  cenas?: { nome: string; imagem: string; alt: string }[];
  /** Link para ver o projeto em outro site */
  demo?: { texto: string; url: string };
  chamada: { texto: string; mensagem: string };
};

/** Só entram projetos com demonstração prática; cases de clientes, apenas com autorização. */
export const CASES: Case[] = [
  {
    slug: "aero-visao",
    titulo: "AERO Visão",
    servico: "Solução sob medida",
    etapas: [
      { rotulo: "Problema", texto: "Ter câmera instalada não significa que alguém está olhando a imagem na hora do risco." },
      {
        rotulo: "Solução",
        texto:
          "Um script em Python, com visão computacional e um conjunto de bibliotecas, analisa o vídeo da câmera para detectar pessoa, capacete e colete refletivo, desenha a área de risco na tela e registra o alerta com foto da ocorrência.",
      },
      {
        rotulo: "Resultado",
        texto:
          "Na demonstração, o alerta de área de risco disparou nas três cenas (pedreira, galpão e canteiro de obra) e a foto da ocorrência foi salva.",
      },
    ],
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
    demo: { texto: "Ver painel de demonstração", url: "https://aero-visao-demo.vercel.app" },
    chamada: {
      texto: "Quero testar na minha operação",
      mensagem: "Olá! Vi a demonstração da AERO Visão e quero testar na minha operação.",
    },
  },
  {
    slug: "site-andrea-miranda",
    titulo: "Site de Andrea Miranda, psicanalista clínica",
    servico: "Sites",
    etapas: [
      { rotulo: "Cliente", texto: "Andrea Miranda, psicanalista clínica, com atendimento a adultos e adolescentes." },
      {
        rotulo: "O que o site apresenta",
        texto: "Sobre a profissional, serviços, como funciona o primeiro atendimento, endereço e horários.",
      },
      {
        rotulo: "Contato",
        texto: "Botão para agendar consulta e formulário que envia a mensagem pelo WhatsApp.",
      },
    ],
    imagem: {
      src: "/projetos/site-andrea-miranda.webp",
      alt: "Página inicial do site de Andrea Miranda, com o título Psicanalise para transformação e bem-estar e o botão Agendar Consulta",
    },
    demo: { texto: "Visitar o site", url: "https://psi-andrei-miranda.vercel.app/" },
    chamada: {
      texto: "Quero um site assim",
      mensagem: "Olá! Vi o site da Andrea Miranda nos cases e quero um site para o meu negócio.",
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
