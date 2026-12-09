// Logos for the technologies listed in portfolioData.skills.
// dev: colored logo from Devicon. si: single-color logo from Simple Icons, painted with `color`.
// mono: initials badge for tools without a logo in either library.
// aliases: names used in project technologies that count as this technology.
(function () {
  const devicon = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/";
  const simpleIcons = "https://cdn.jsdelivr.net/npm/simple-icons@15.0.0/icons/";

  const icons = {
    Python: { dev: "python/python-original" },
    Java: { dev: "java/java-original" },
    JavaScript: { dev: "javascript/javascript-original" },
    TypeScript: { dev: "typescript/typescript-original" },
    C: { dev: "c/c-original" },
    SQL: { mono: "SQL", bg: "#0f6cbd", fg: "#ffffff" },
    HTML: { dev: "html5/html5-original" },
    CSS: { dev: "css3/css3-original" },
    React: { dev: "react/react-original" },
    Vite: { dev: "vitejs/vitejs-original" },
    "Tailwind CSS": { dev: "tailwindcss/tailwindcss-original" },
    "shadcn/ui": { si: "shadcnui", color: "#000000" },
    Leaflet: { si: "leaflet", color: "#199900" },
    Tkinter: { mono: "Tk", bg: "#ffd43b", fg: "#1f4e79" },
    FastAPI: { dev: "fastapi/fastapi-original" },
    "Django REST Framework": { dev: "djangorest/djangorest-original", aliases: ["Django"] },
    SQLAlchemy: { dev: "sqlalchemy/sqlalchemy-original" },
    Pydantic: { si: "pydantic", color: "#e92063" },
    "Node.js": { dev: "nodejs/nodejs-original", aliases: ["Node Test Runner"] },
    JWT: { si: "jsonwebtokens", color: "#000000" },
    "Telegram Bot API": { si: "telegram", color: "#26a5e4" },
    PyTorch: { dev: "pytorch/pytorch-original" },
    "Hugging Face": { si: "huggingface", color: "#ff9d00", aliases: ["BERTimbau", "multilingual-E5"] },
    "scikit-learn": { dev: "scikitlearn/scikitlearn-original" },
    pandas: { dev: "pandas/pandas-original" },
    Jupyter: { dev: "jupyter/jupyter-original" },
    Matplotlib: { dev: "matplotlib/matplotlib-original" },
    Streamlit: { dev: "streamlit/streamlit-original" },
    Ollama: { si: "ollama", color: "#000000" },
    ChromaDB: { mono: "Ch", bg: "#327eff", fg: "#ffde2d" },
    "Power BI": { mono: "BI", bg: "#f2c811", fg: "#1a1a1a" },
    PostgreSQL: { dev: "postgresql/postgresql-original" },
    MySQL: { dev: "mysql/mysql-original" },
    Supabase: { dev: "supabase/supabase-original" },
    Git: { dev: "git/git-original" },
    GitHub: { dev: "github/github-original", aliases: ["GitHub Pages"] },
    "GitHub Actions": { dev: "githubactions/githubactions-original" },
    Docker: { dev: "docker/docker-original" },
    "VS Code": { dev: "vscode/vscode-original" },
    Pytest: { dev: "pytest/pytest-original" },
    Vitest: { dev: "vitest/vitest-original" },
    Ruff: { si: "ruff", color: "#261230" },
    Playwright: { dev: "playwright/playwright-original" },
    Cloudflare: { dev: "cloudflare/cloudflare-original" },
    PowerShell: { dev: "powershell/powershell-original" },
    Windows: { dev: "windows11/windows11-original" },
    "Godot Engine": { dev: "godot/godot-original" },
  };

  Object.values(icons).forEach((icon) => {
    if (icon.dev) icon.src = `${devicon}${icon.dev}.svg`;
    if (icon.si) icon.src = `${simpleIcons}${icon.si}.svg`;
  });

  window.stackIcons = icons;
})();
