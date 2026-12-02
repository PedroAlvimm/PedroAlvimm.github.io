(function () {
  const projects = window.portfolioData?.projects;
  if (!Array.isArray(projects) || projects.some((project) => project.slug === "notas-de-estudo")) return;

  projects.unshift({
    title: "Notas de Estudo",
    slug: "notas-de-estudo",
    period: "2026 - Atual",
    technologies: ["HTML", "CSS", "SVG", "GitHub Pages", "Git", "SQL", "Transformers"],
    goal:
      "Transformar o que estudo em material de revisão rápida, com diagramas desenhados à mão em código e páginas prontas para imprimir.",
    description:
      "Anotações em estilo caderno escrito à mão, feitas em HTML: Git e GitHub, Banco de Dados e SQL, Transformers e LLMs, um roteiro de estudo de IA e o diário do PontoAtivo.",
    cover: "assets/projects/notas-de-estudo/notas-git-github.webp",
    github: "https://github.com/PedroAlvimm/notas-de-estudo",
    demo: "https://pedroalvimm.github.io/notas-de-estudo/",
    demoLabel: "Ler as notas online",
    galleryTitle: "Páginas do caderno",
    images: [
      {
        src: "assets/projects/notas-de-estudo/notas-indice.webp",
        alt: "Índice das Notas de Estudo com Git e GitHub, Banco de Dados e SQL, Roteiro de IA, Transformers e Diário do PontoAtivo",
        caption: "Índice das notas.",
        expandable: true,
      },
      {
        src: "assets/projects/notas-de-estudo/notas-git-github.webp",
        alt: "Página manuscrita sobre o fluxo de trabalho no GitHub com diagrama das quatro áreas do Git",
        caption: "Git e GitHub: as quatro áreas do Git e o caminho de cada comando.",
        expandable: true,
      },
      {
        src: "assets/projects/notas-de-estudo/notas-banco-de-dados.webp",
        alt: "Página manuscrita sobre fundamentos de banco de dados com tabela comparando SQL e NoSQL",
        caption: "Banco de Dados e SQL: fundamentos, comparação entre relacional e NoSQL e anatomia de uma tabela.",
        expandable: true,
      },
    ],
    sections: [
      {
        title: "Por que um caderno em HTML",
        text: "Escrever à mão ajuda a fixar o conteúdo, mas papel não se atualiza nem se compartilha. Estas notas têm o visual de caderno e a praticidade da web: abrem no navegador, seguem o tema claro ou escuro do sistema e saem em PDF A4 prontas para imprimir.",
      },
      {
        title: "O que já está no caderno",
        items: [
          "Git e GitHub: as quatro áreas do Git, GitHub Flow, pull requests, Actions, conflitos e como desfazer erros.",
          "Banco de Dados e SQL (MySQL 8): modelagem, normalização, JOINs, índices, transações ACID, permissões e SQL Injection.",
          "Transformers e LLMs: tokenização, embeddings, RNN, atenção e arquitetura encoder-decoder, a partir da aula de Stanford CME295.",
          "Roteiro de IA: 27 vídeos gratuitos em 5 fases, com checklist de progresso salvo no navegador.",
          "Diário do PontoAtivo: uma folha por semana explicando as decisões técnicas do projeto.",
        ],
      },
      {
        title: "Como é feito",
        text: "Cada página é HTML e CSS, com diagramas em SVG e fontes manuscritas. O site é publicado no GitHub Pages e recebe novas páginas conforme avanço nos estudos.",
      },
    ],
  });
})();
