(function () {
  const projects = window.portfolioData?.projects;
  if (!Array.isArray(projects) || projects.some((project) => project.slug === "sorteio-fifa")) return;

  projects.unshift({
    title: "Sorteio FIFA · Arena Draft",
    slug: "sorteio-fifa",
    period: "2026",
    technologies: ["JavaScript", "HTML", "CSS", "localStorage", "Node Test Runner"],
    goal:
      "Sortear clubes e seleções entre amigos que jogam no mesmo aparelho e organizar campeonatos completos, sem internet, sem login e sem perder o histórico.",
    description:
      "Aplicação web 100% offline para sortear times de futebol entre jogadores, montar campeonatos em pontos corridos ou mata-mata e guardar o histórico no próprio dispositivo.",
    cover: "assets/projects/sorteio-fifa/sorteio-fifa-kickoff.webp",
    github: "https://github.com/PedroAlvimm/sorteio-fifa-offline",
    galleryTitle: "Tela do Arena Draft",
    images: [
      {
        src: "assets/projects/sorteio-fifa/sorteio-fifa-kickoff.webp",
        alt: "Tela Kick-Off do Arena Draft com Santos contra Palmeiras, estrelas e atributos de ataque, meio e defesa",
        caption: "Kick-Off: cada jogador navega por países e times, ou sorteia casa e fora.",
        expandable: true,
      },
    ],
    sections: [
      {
        title: "A ideia",
        text: "Na hora de jogar com os amigos, sempre surge a discussão sobre quem fica com qual time. O Arena Draft resolve isso com um sorteio justo e transparente, e ainda organiza o campeonato inteiro no mesmo aparelho.",
      },
      {
        title: "O que dá para fazer",
        items: [
          "Kick-Off: escolher ou sortear o time de casa e o de fora, com estrelas e atributos de ataque, meio e defesa.",
          "Sorteio rápido com roleta acessível, filtros por categoria, país e nível e de 1 a 3 times por jogador.",
          "Torneios de 2 a 16 jogadores em pontos corridos ou mata-mata, com fase de banimento de times, tabela e chave.",
          "Histórico de sorteios e resultados salvo no próprio dispositivo.",
        ],
      },
      {
        title: "Como foi construído",
        text: "Só HTML, CSS e JavaScript nativos, sem build e sem dependências: abre direto pelo arquivo index.html. A lógica fica em motores independentes da interface (sorteio, roleta, campeonato e armazenamento), o que permite testar cada regra separadamente. São 29 testes com o test runner do Node.",
      },
      {
        title: "Processo",
        text: "Antes do código, escrevi o design e o plano de implementação de cada etapa. A persistência usa chaves versionadas no localStorage e valida os dados ao carregar, para que um estado corrompido não quebre o aplicativo.",
      },
    ],
  });
})();
