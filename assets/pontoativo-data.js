(function () {
  const projects = window.portfolioData?.projects;
  if (!Array.isArray(projects) || projects.some((project) => project.slug === "pontoativo")) return;

  projects.unshift({
    title: "PontoAtivo",
    slug: "pontoativo",
    period: "2026 - Atual",
    technologies: ["Python", "RAG", "ChromaDB", "multilingual-E5", "DeepSeek", "MapLibre", "SQLite", "Docker", "Sistema multiagentes"],
    goal:
      "Ajudar pessoas a descobrir onde praticar atividade física no Distrito Federal, com informações de acessibilidade e respostas sempre apoiadas em fontes oficiais.",
    description:
      "Projeto acadêmico do Challenge 2 (CBL) com a Big Idea Qualidade de Vida: mapa esportivo e inclusivo do DF com 3.898 locais, agenda de encontros e um assistente com RAG que responde a partir de 39 documentos oficiais, cita as fontes e diz “não sei” quando elas não bastam.",
    cover: "assets/projects/pontoativo/pontoativo-inicio.webp",
    demo: "https://pedroalvimm.github.io/notas-de-estudo/ponto-ativo.html",
    demoLabel: "Diário do projeto",
    galleryTitle: "Por dentro do PontoAtivo",
    images: [
      {
        src: "assets/projects/pontoativo/pontoativo-inicio.webp",
        alt: "Tela inicial do PontoAtivo com a pergunta Onde jogar bola em Brasília e atalhos para mapa, encontros e dúvidas",
        caption: "Tela inicial: mapa, perguntas por voz ou texto, encontros e dúvidas.",
        expandable: true,
      },
      {
        src: "assets/projects/pontoativo/pontoativo-mapa.webp",
        alt: "Mapa do Distrito Federal com locais agrupados, filtros por região e tipo e caixa de perguntas",
        caption: "Mapa com filtros por região, tipo de espaço e condições, e uma barra que entende perguntas em linguagem natural.",
        expandable: true,
      },
      {
        src: "assets/projects/pontoativo/pontoativo-experimentos.webp",
        alt: "Site de resultados dos experimentos do PontoAtivo com e sem RAG",
        caption: "Site de resultados dos experimentos: base de fontes, comparação com e sem RAG e limites.",
        expandable: true,
      },
      {
        src: "assets/projects/pontoativo/pontoativo-diario.webp",
        alt: "Página manuscrita do diário do PontoAtivo com números do projeto e o pipeline de RAG",
        caption: "Diário semanal do projeto, com o porquê de cada decisão técnica.",
        expandable: true,
      },
    ],
    sections: [
      {
        title: "O problema",
        text: "Quem quer praticar atividade física no DF encontra informações espalhadas em vários órgãos, muitas vezes sem data e sem dizer se o espaço é acessível. O PontoAtivo reúne esses dados em um só lugar e mostra a fonte e a data de cada informação.",
      },
      {
        title: "As três partes",
        items: [
          "Mapa: PECs, quadras, campos, parques, parquinhos, Centros Olímpicos e espaços comunitários, com filtros e informações de acessibilidade.",
          "Assistente: busca em 39 documentos oficiais, responde citando as fontes e pede esclarecimento quando a pergunta é ambígua.",
          "Encontros: contas, preferências e agenda para marcar atividades e encontrar parceiros, com previsão do tempo, qualidade do ar e aviso de feriado.",
        ],
      },
      {
        title: "Como o assistente responde",
        text: "As fontes passam por limpeza e divisão em trechos, viram vetores com o modelo multilingual-E5 e ficam guardadas no ChromaDB. A cada pergunta, cinco agentes em sequência (interpretação, pesquisa, análise, validação e comunicação) buscam os trechos certos e escrevem a resposta com um modelo de linguagem (o DeepSeek por padrão, com alternativas configuráveis). O assistente também lê cartazes enviados como imagem, um recurso experimental com limitações documentadas.",
      },
      {
        title: "Planejamento do trajeto",
        items: [
          "Previsão do tempo, índice UV e qualidade do ar pelo Open-Meteo.",
          "Feriados nacionais pela BrasilAPI.",
          "Rotas a pé ou para cadeira de rodas pelo openrouteservice.",
        ],
      },
      {
        title: "Arquitetura",
        text: "A interface usa HTML, CSS, JavaScript e MapLibre. O backend em Python serve o site e as APIs e guarda contas e encontros em SQLite. A aplicação roda com Docker Compose e tem guia de implantação na Azure, com monitoramento.",
      },
      {
        title: "Decisões guiadas por experimentos",
        text: "A equipe comparou respostas com e sem RAG, testou diferentes modelos de linguagem e de embeddings e registrou os resultados em um site próprio. A troca para o E5 e a estrutura em agentes vieram dessas medições.",
      },
      {
        title: "Qualidade e cuidado com dados",
        items: [
          "Testes automatizados rodando no GitHub Actions, incluindo os agentes e a curadoria do mapa.",
          "Localização usada só para calcular rotas, depois da permissão da pessoa, e enviada no corpo da requisição.",
          "O sistema avisa que as fontes não confirmam vagas, horários ou acessibilidade em tempo real.",
        ],
      },
      {
        title: "Equipe",
        text: "Victoria Ferreira, Pedro Alvim, Marcos Bittar e Rebeca Vitória.",
      },
    ],
  });
})();
