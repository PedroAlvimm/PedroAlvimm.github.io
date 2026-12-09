(async function () {
  await import("./assets/batalha-naval-data.js?v=20261020-terminal-1").catch(console.error);
  await import("./assets/apura-data.js?v=20261031-apura-1").catch(console.error);
  await import("./assets/beacon-data.js?v=20261031-beacon-3").catch(console.error);
  await import("./assets/notas-de-estudo-data.js?v=20261201-carrossel-1").catch(console.error);
  await import("./assets/sorteio-fifa-data.js?v=20261201-carrossel-1").catch(console.error);
  await import("./assets/pontoativo-data.js?v=20261201-carrossel-1").catch(console.error);
document.documentElement.classList.add("has-js");

const data = window.portfolioData || {};

function appendTextElement(parent, tag, text, className) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function renderProjects() {
  const container = document.querySelector('[data-render="projects"]');
  if (!container || !Array.isArray(data.projects)) return;

  container.replaceChildren(
    ...data.projects.map((project, index) => {
      const slide = document.createElement("li");
      slide.className = "project-slide";
      slide.setAttribute("aria-roledescription", "slide");
      slide.setAttribute("aria-label", `${index + 1} de ${data.projects.length}: ${project.title}`);

      const article = document.createElement("a");
      article.className = "project-card project-link";
      slide.append(article);
      article.href = `projetos/${project.slug}.html`;
      article.target = "_blank";
      article.rel = "noreferrer";
      article.setAttribute("aria-label", `Abrir detalhes do projeto ${project.title}`);

      if (project.cover) {
        article.classList.add("has-cover");
        const media = document.createElement("div");
        media.className = "project-card-media";
        if (project.coverVariant === "brand") media.classList.add("is-brand");
        const image = document.createElement("img");
        image.src = project.cover;
        image.alt = `Prévia visual do projeto ${project.title}`;
        image.loading = "lazy";
        media.append(image);
        article.append(media);
      }

      appendTextElement(article, "div", String(index + 1).padStart(2, "0"), "project-index");
      appendTextElement(article, "h3", project.title);
      appendTextElement(article, "p", project.description);

      const techList = document.createElement("div");
      techList.className = "tech-list";
      techList.setAttribute("aria-label", "Tecnologias");
      project.technologies.forEach((technology) => {
        appendTextElement(techList, "span", technology);
      });
      // The compact carousel cards show the first technologies and a "+N" chip; the list shows all.
      const hiddenCount = project.technologies.length - 3;
      if (hiddenCount > 0) {
        const more = appendTextElement(techList, "span", `+${hiddenCount}`, "tech-more");
        more.setAttribute("aria-label", `e mais ${hiddenCount} tecnologias`);
      }
      article.append(techList);
      appendTextElement(article, "span", "Ver detalhes", "project-cta");

      return slide;
    }),
  );
}

function setupProjectCarousel() {
  const carousel = document.querySelector("[data-carousel]");
  const track = carousel?.querySelector(".projects-track");
  if (!carousel || !track || !track.children.length) return;

  const slides = Array.from(track.children);
  const dotsContainer = carousel.querySelector("[data-carousel-dots]");
  const status = carousel.querySelector("[data-carousel-status]");
  const currentLabel = carousel.querySelector("[data-carousel-current]");
  const toggleButton = carousel.querySelector("[data-carousel-toggle]");
  const viewButtons = Array.from(carousel.querySelectorAll("[data-carousel-view]"));
  const viewKey = "portfolio-projects-view";
  const interval = 6000;
  const tick = 100;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let current = 0;
  let elapsed = 0;
  let userPaused = reducedMotion.matches;
  let hovering = false;
  let focused = false;
  let inView = false;
  let gridView = false;
  let programmaticScrollUntil = 0;

  const pad = (value) => String(value).padStart(2, "0");
  carousel.querySelector("[data-carousel-total]").textContent = pad(slides.length);

  const dots = slides.map((slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Ir para o projeto ${index + 1}: ${data.projects[index].title}`);
    dot.addEventListener("click", () => goTo(index));
    dotsContainer.append(dot);
    return dot;
  });

  function maxScroll() {
    return track.scrollWidth - track.clientWidth;
  }

  function isRunning() {
    return !userPaused && !hovering && !focused && inView && !gridView && !document.hidden;
  }

  function render() {
    currentLabel.textContent = pad(current + 1);
    dots.forEach((dot, index) => {
      const active = index === current;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    carousel.style.setProperty("--carousel-progress", String(elapsed / interval));
    carousel.classList.toggle("is-paused", !isRunning());
    toggleButton.classList.toggle("is-paused", userPaused);
    toggleButton.setAttribute("aria-label", userPaused ? "Retomar rotação automática" : "Pausar rotação automática");
    status.setAttribute("aria-live", isRunning() ? "off" : "polite");
  }

  function goTo(index) {
    const target = (index + slides.length) % slides.length;
    elapsed = 0;
    current = target;
    // Ignore the scroll events of our own smooth scroll, or the counter would flicker backwards.
    programmaticScrollUntil = performance.now() + 1500;
    track.scrollTo({
      left: Math.min(slides[target].offsetLeft, maxScroll()),
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
    render();
  }

  function next() {
    // When the last cards are already visible, the next step starts over.
    if (track.scrollLeft >= maxScroll() - 4) goTo(0);
    else goTo(current + 1);
  }

  function previous() {
    goTo(current - 1);
  }

  let scrollFrame = 0;
  track.addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        if (gridView || performance.now() < programmaticScrollUntil) return;
        const left = track.scrollLeft;
        let nearest = 0;
        slides.forEach((slide, index) => {
          if (Math.abs(slide.offsetLeft - left) < Math.abs(slides[nearest].offsetLeft - left)) nearest = index;
        });
        // At the far end, the active dot follows the last card the user scrolled to.
        if (left >= maxScroll() - 4 && current > nearest) nearest = current;
        if (nearest !== current) {
          current = nearest;
          render();
        }
      });
    },
    { passive: true },
  );

  track.addEventListener("scrollend", () => {
    programmaticScrollUntil = 0;
  });

  carousel.querySelector("[data-carousel-next]").addEventListener("click", next);
  carousel.querySelector("[data-carousel-prev]").addEventListener("click", previous);

  toggleButton.addEventListener("click", () => {
    userPaused = !userPaused;
    elapsed = 0;
    render();
  });

  function setView(mode) {
    gridView = mode === "list";
    carousel.classList.toggle("is-grid", gridView);
    viewButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.carouselView === mode));
    });
    elapsed = 0;
    if (!gridView) goTo(current);
    render();
  }

  viewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setView(button.dataset.carouselView);
      try {
        localStorage.setItem(viewKey, button.dataset.carouselView);
      } catch (error) {
        // Storage blocked: the choice lasts until the page closes.
      }
    });
  });

  try {
    if (localStorage.getItem(viewKey) === "list") setView("list");
  } catch (error) {
    // Storage blocked: start in the carousel.
  }

  carousel.addEventListener("keydown", (event) => {
    if (gridView || event.target.closest(".carousel-toolbar")) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
  });

  carousel.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") hovering = true;
    render();
  });
  carousel.addEventListener("pointerleave", () => {
    hovering = false;
    render();
  });
  carousel.addEventListener("focusin", () => {
    focused = true;
    render();
  });
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) focused = false;
    render();
  });
  track.addEventListener("touchstart", () => {
    elapsed = 0;
  }, { passive: true });

  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      render();
    },
    { threshold: 0.35 },
  ).observe(carousel);

  document.addEventListener("visibilitychange", render);
  reducedMotion.addEventListener?.("change", (event) => {
    if (event.matches) userPaused = true;
    render();
  });

  window.setInterval(() => {
    if (!isRunning()) return;
    elapsed += tick;
    if (elapsed >= interval) next();
    else carousel.style.setProperty("--carousel-progress", String(elapsed / interval));
  }, tick);

  render();
}

// Accent color and width (out of 6 columns) of each skills card.
const stackAreas = {
  Linguagens: { accent: "#818cf8", span: 2 },
  "Front-end": { accent: "#22d3ee", span: 4 },
  "Back-end e APIs": { accent: "#34d399", span: 3 },
  "Dados e IA": { accent: "#fbbf24", span: 3 },
  "Bancos de dados": { accent: "#60a5fa", span: 2 },
  "Ferramentas e DevOps": { accent: "#c084fc", span: 4 },
  Jogos: { accent: "#f87171", span: 2 },
  Conceitos: { accent: "#94a3b8", span: 4 },
};

function stackLogo(name) {
  const icon = window.stackIcons?.[name];
  const holder = document.createElement("span");
  holder.className = "stack-logo";

  const monogram = (text, bg, fg) => {
    holder.classList.add("is-monogram");
    holder.style.setProperty("--mono-bg", bg);
    holder.style.setProperty("--mono-fg", fg);
    holder.textContent = text;
  };

  if (!icon) {
    monogram(name.slice(0, 2), "#334155", "#ffffff");
  } else if (icon.mono) {
    monogram(icon.mono, icon.bg, icon.fg);
  } else if (icon.si) {
    // Single-color logo painted with the brand color through a CSS mask.
    const mark = document.createElement("span");
    mark.className = "stack-logo-mask";
    mark.style.setProperty("--logo", `url("${icon.src}")`);
    mark.style.setProperty("--brand", icon.color);
    holder.append(mark);
  } else {
    const image = document.createElement("img");
    image.src = icon.src;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      image.remove();
      monogram(name.slice(0, 2), "#334155", "#ffffff");
    });
    holder.append(image);
  }
  return holder;
}

function projectsUsing(name) {
  const aliases = [name, ...(window.stackIcons?.[name]?.aliases || [])].map((item) => item.toLowerCase());
  return (data.projects || [])
    .filter((project) => project.technologies?.some((tech) => aliases.includes(tech.toLowerCase())))
    .map((project) => project.title);
}

function renderSkills() {
  const container = document.querySelector('[data-render="skills"]');
  if (!container || !Array.isArray(data.skills)) return;

  const techGroups = data.skills.filter((group) => group.category !== "Conceitos");
  const allTech = techGroups.flatMap((group) => group.items);

  const summary = document.querySelector("[data-stack-summary]");
  if (summary) {
    summary.replaceChildren();
    appendTextElement(summary, "strong", String(allTech.length));
    summary.append(" tecnologias em ");
    appendTextElement(summary, "strong", String(techGroups.length));
    summary.append(" áreas");
    const legend = appendTextElement(summary, "span", "usadas nos projetos deste portfólio", "stack-legend");
    legend.prepend(document.createElement("i"));
  }

  // Two rows of logos that loop in opposite directions; each row is doubled for a seamless loop.
  const marquee = document.querySelector("[data-stack-marquee]");
  if (marquee) {
    const half = Math.ceil(allTech.length / 2);
    marquee.replaceChildren(
      ...[allTech.slice(0, half), allTech.slice(half)].map((row, index) => {
        const track = document.createElement("div");
        track.className = `stack-marquee-row${index === 1 ? " is-reverse" : ""}`;
        [...row, ...row].forEach((name) => {
          const item = document.createElement("span");
          item.className = "stack-marquee-item";
          item.append(stackLogo(name));
          appendTextElement(item, "span", name);
          track.append(item);
        });
        return track;
      }),
    );
  }

  container.replaceChildren(
    ...data.skills.map((group) => {
      const area = stackAreas[group.category] || { accent: "#94a3b8", span: 3 };
      const article = document.createElement("article");
      article.className = "stack-card reveal";
      article.style.setProperty("--accent", area.accent);
      article.style.setProperty("--span", String(area.span));

      const header = document.createElement("header");
      appendTextElement(header, "h3", group.category);
      appendTextElement(header, "span", String(group.items.length).padStart(2, "0"), "stack-count");
      article.append(header);

      if (group.category === "Conceitos") {
        article.classList.add("is-concepts");
        const chips = document.createElement("div");
        chips.className = "stack-chips";
        group.items.forEach((item) => appendTextElement(chips, "span", item));
        article.append(chips);
        return article;
      }

      const list = document.createElement("ul");
      list.className = "stack-tiles";
      group.items.forEach((name) => {
        const tile = document.createElement("li");
        tile.className = "stack-tile";
        tile.append(stackLogo(name));
        appendTextElement(tile, "span", name, "stack-name");

        const used = projectsUsing(name);
        if (used.length) {
          tile.classList.add("is-used");
          tile.title = `Usada em: ${used.join(", ")}`;
          const badge = appendTextElement(tile, "span", String(used.length), "stack-used");
          badge.setAttribute("aria-hidden", "true");
          appendTextElement(tile, "span", `, usada em ${used.length} projeto${used.length > 1 ? "s" : ""}: ${used.join(", ")}`, "sr-only");
        }
        list.append(tile);
      });
      article.append(list);
      return article;
    }),
  );
}

function renderCertifications() {
  const container = document.querySelector('[data-render="certifications"]');
  if (!container || !Array.isArray(data.certifications)) return;

  container.replaceChildren(
    ...data.certifications.map((certification) => {
      const article = document.createElement("article");
      article.className = "cert-card reveal";

      appendTextElement(article, "span", certification.category);
      const title = appendTextElement(article, "h3", "");

      if (certification.url) {
        const link = document.createElement("a");
        link.href = certification.url;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.textContent = certification.title;
        title.append(link);
      } else {
        title.textContent = certification.title;
      }

      const issuerText = [certification.issuer, certification.status].filter(Boolean).join(" | ");
      appendTextElement(article, "p", issuerText);

      return article;
    }),
  );
}

renderProjects();
setupProjectCarousel();
renderSkills();
renderCertifications();

const navLinks = [...document.querySelectorAll("[data-nav]")];
const sections = navLinks
  .map((link) => document.getElementById(link.dataset.nav))
  .filter(Boolean);
const menuButton = document.querySelector(".menu-button");
const sidebarNavigation = document.getElementById("sidebar-navigation");

function closeNavigation() {
  document.body.classList.remove("menu-open");
  menuButton?.setAttribute("aria-expanded", "false");
  sidebarNavigation?.setAttribute("aria-hidden", "true");
}

menuButton?.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  sidebarNavigation?.setAttribute("aria-hidden", String(!isOpen));
});

document.querySelectorAll(".sidebar a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNavigation();
  }
});

const activeObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === visible.target.id);
    });
  },
  {
    rootMargin: "-28% 0px -56% 0px",
    threshold: [0.08, 0.2, 0.4, 0.65],
  },
);

sections.forEach((section) => activeObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const projectNames = data.projects?.map((project) => project.title).join(", ") || "os projetos do Pedro";
const assistantKnowledge = [
  {
    match: ["quem", "pedro", "sobre", "who", "about"],
    answer:
      "Pedro Augusto é profissional de Educação Física em Brasília, DF, estudante de Análise e Desenvolvimento de Sistemas, residente em IA e pós-graduando em Ciência de Dados e Inteligência Artificial. Sua direção combina saúde, acessibilidade, IA, dados e engenharia de software.",
  },
  {
    match: ["tecnologias", "estuda", "stack", "habilidades", "technologies", "studying", "skills"],
    answer:
      "Pedro estuda Java, Python e C como linguagens de programação, além de HTML e CSS como tecnologias web. Também aprofunda IA, machine learning, ciência de dados, análise de dados, POO, bancos de dados, engenharia de software e sistemas operacionais.",
  },
  {
    match: ["formação", "formacao", "faculdade", "mba", "residência", "residencia", "unb", "eldorado"],
    answer:
      "Na formação, Pedro está em Análise e Desenvolvimento de Sistemas pela UCB, participa da Residência em IA Brasília realizada pelo Instituto ELDORADO em parceria com a UnB, PBIA/MCTI e Softex, e cursa MBA em Ciência de Dados e Inteligência Artificial.",
  },
  {
    match: ["projetos", "construiu", "portfolio", "portfólio", "projects", "built"],
    answer: `Os projetos em destaque incluem ${projectNames}. Eles conectam saúde, acessibilidade, IA, automação, análise de dados e programação estruturada.`,
  },
  {
    match: ["aluguéis", "alugueis", "aluguel", "rent", "rental", "telegram", "playwright"],
    answer:
      "O Agente de Aluguéis é um projeto em Python com Tkinter, Playwright, CSV/JSON e Telegram Bot API. Ele busca anúncios, extrai dados de imóveis, pontua oportunidades por preferências e envia os melhores resultados pelo Telegram.",
  },
  {
    match: ["trainly", "personal", "trainer", "match", "fastapi", "postgresql"],
    answer:
      "Trainly é uma plataforma para conectar alunos a personal trainers por compatibilidade de objetivo, rotina, orçamento, localização, modalidade de atendimento e necessidades específicas. A stack planejada inclui Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Pydantic, JWT e Pytest.",
  },
  {
    match: ["pulseflow", "spotify", "musica", "música", "kmeans", "dbscan"],
    answer:
      "PulseFlow é um conceito de produto que usa dados musicais, contexto e sinais biométricos para adaptar recomendações ao momento do usuário. O projeto combinou análise de mais de 114 mil faixas, pesquisa com usuários, modelos supervisionados, KMeans, DBSCAN e decisões de UX.",
  },
  {
    match: ["detetives", "dados", "faltas", "nota", "pearson", "iqr"],
    answer:
      "Detetives dos Dados é um case de análise sobre estudantes, faltas e desempenho. O projeto investigou qualidade de dados, outliers, correlação de Pearson, variável oculta e risco de viés, reduzindo 247 possibilidades a 7 perguntas orientadoras baseadas em evidências.",
  },
  {
    match: ["trajetória", "experiência", "saúde", "reabilitação", "background", "experience", "health", "rehabilitation"],
    answer:
      "A trajetória do Pedro vem da Educação Física, do suporte à reabilitação e do planejamento centrado no usuário. Isso dá a ele uma visão prática de tecnologia voltada a impacto humano e acessibilidade.",
  },
];

function createMessage(type, text) {
  const message = document.createElement("article");
  message.className = `chat-message ${type}`;

  const avatar = document.createElement("span");
  avatar.textContent = type === "user" ? "Eu" : "PA";

  const paragraph = document.createElement("p");
  paragraph.textContent = text;

  message.append(avatar, paragraph);
  return message;
}

function getAssistantAnswer(question) {
  const normalized = question.toLowerCase();
  const result = assistantKnowledge.find((item) =>
    item.match.some((keyword) => normalized.includes(keyword)),
  );

  return (
    result?.answer ||
    "Pedro está focado em se tornar desenvolvedor de software com uma visão forte em acessibilidade, inteligência artificial, dados e tecnologia em saúde."
  );
}

async function fetchAssistantAnswer(question) {
  await new Promise((resolve) => window.setTimeout(resolve, 420));
  return getAssistantAnswer(question);
}

const chatWindow = document.getElementById("chat-window");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");

async function askAssistant(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion || !chatWindow) return;

  chatWindow.append(createMessage("user", cleanQuestion));
  chatWindow.scrollTop = chatWindow.scrollHeight;

  const answer = await fetchAssistantAnswer(cleanQuestion);
  chatWindow.append(createMessage("bot", answer));
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => askAssistant(button.dataset.question || ""));
});

chatForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatInput?.value || "";
  askAssistant(question);
  if (chatInput) chatInput.value = "";
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm?.querySelector(".form-submit");

function setFieldError(field, message) {
  const wrapper = field.closest(".field");
  const error = document.getElementById(`${field.id}-error`);

  wrapper?.classList.toggle("invalid", Boolean(message));
  field.setAttribute("aria-invalid", String(Boolean(message)));
  if (error) error.textContent = message;
}

function validateContactForm(form) {
  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;
  let isValid = true;

  if (name.value.trim().length < 2) {
    setFieldError(name, "Digite pelo menos dois caracteres.");
    isValid = false;
  } else {
    setFieldError(name, "");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    setFieldError(email, "Digite um e-mail válido.");
    isValid = false;
  } else {
    setFieldError(email, "");
  }

  if (message.value.trim().length < 10) {
    setFieldError(message, "Escreva uma mensagem com pelo menos dez caracteres.");
    isValid = false;
  } else {
    setFieldError(message, "");
  }

  return isValid;
}

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;

  if (!validateContactForm(form)) {
    if (formStatus) formStatus.textContent = "";
    return;
  }

  submitButton?.classList.add("is-loading");
  submitButton?.setAttribute("aria-busy", "true");
  if (submitButton) submitButton.querySelector("span").textContent = "Enviando...";

  await new Promise((resolve) => window.setTimeout(resolve, 720));

  submitButton?.classList.remove("is-loading");
  submitButton?.setAttribute("aria-busy", "false");
  if (submitButton) submitButton.querySelector("span").textContent = "Enviar Mensagem";
  if (formStatus) formStatus.textContent = "Mensagem preparada. Pedro pode conectar este formulário a um backend depois.";
  form.reset();
});

})();
