(() => {
  const FEATURED = [
    {
      name: "VisionInspect-AI",
      description:
        "Industrial computer-vision inspection across four surface classes. A five-model CNN tournament crowned ResNet50 at 98.61% accuracy, shipped as an interactive Streamlit app.",
      language: "Jupyter Notebook",
      tags: ["Computer Vision", "ResNet50", "Streamlit", "TensorFlow"],
      stars: 1,
      html_url: "https://github.com/workkrishnpatel/VisionInspect-AI",
    },
    {
      name: "automl-agent",
      description:
        "Autonomous AutoML agent using LangChain tool calling and Groq Llama 3.3. Chooses the target, preprocesses data, trains ten candidate models, tunes the winner, and explains results.",
      language: "Python",
      tags: ["AutoML", "LangChain", "Groq", "Scikit-Learn"],
      stars: 0,
      html_url: "https://github.com/workkrishnpatel/automl-agent",
    },
    {
      name: "autonomous-eda-agent",
      description:
        "Discovery-driven EDA agent that profiles, cleans, and visualizes datasets by deciding the next analysis step instead of following a fixed pipeline.",
      language: "Python",
      tags: ["EDA", "LangChain", "Streamlit", "Pandas"],
      stars: 0,
      html_url: "https://github.com/workkrishnpatel/autonomous-eda-agent",
    },
    {
      name: "legal-risk-rag",
      description:
        "CUAD-based contract risk classifier with TF-IDF features plus retrieval-augmented clause Q&A using LangChain, FAISS, and Groq.",
      language: "Python",
      tags: ["RAG", "NLP", "FAISS", "Streamlit"],
      stars: 0,
      html_url: "https://github.com/workkrishnpatel/legal-risk-rag",
    },
    {
      name: "log-anomaly-detection",
      description:
        "Deep sequence models for HDFS log anomaly detection. Benchmarks RNN, LSTM, and GRU; the champion LSTM reaches a 99.95% F1-score on imbalanced sequences.",
      language: "Jupyter Notebook",
      tags: ["LSTM", "Anomaly Detection", "Deep Learning"],
      stars: 1,
      html_url: "https://github.com/workkrishnpatel/log-anomaly-detection",
    },
    {
      name: "research-intelligence-platform",
      description:
        "arXiv research intelligence with hybrid dense+sparse RAG, citation-grounded Q&A, literature reviews, and a groundedness evaluation harness.",
      language: "Python",
      tags: ["RAG", "FAISS", "LangChain", "Ollama"],
      stars: 1,
      html_url: "https://github.com/workkrishnpatel/research-intelligence-platform",
    },
  ];

  const EXCLUDE = new Set([
    "workkrishnpatel",
    "AI-resume-editor-",
    "workkrishnpatel.github.io",
    "workkrishnpatel.github.io-",
  ]);

  const typedPhrases = [
    "Mathematical Modeling",
    "Machine Learning",
    "Data Analytics",
    "Statistical Computing",
  ];

  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const typedEl = document.getElementById("typed-text");
  const featuredRoot = document.getElementById("featured-projects");
  const liveRoot = document.getElementById("live-projects");
  const statusEl = document.getElementById("projects-status");
  const copyBtn = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  const yearEl = document.getElementById("year");
  const skillLangs = document.getElementById("skill-languages");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const EMAIL = "work.krishnpatel@gmail.com";

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Sticky nav + mobile menu */
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Typing subtitle */
  function startTyping() {
    if (!typedEl) return;
    if (reduceMotion.matches) {
      typedEl.textContent = typedPhrases.join(" · ");
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const phrase = typedPhrases[phraseIndex];
      if (!deleting) {
        charIndex += 1;
        typedEl.textContent = phrase.slice(0, charIndex);
        if (charIndex === phrase.length) {
          deleting = true;
          setTimeout(tick, 1600);
          return;
        }
        setTimeout(tick, 70);
      } else {
        charIndex -= 1;
        typedEl.textContent = phrase.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % typedPhrases.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 36);
      }
    };
    tick();
  }

  /* Project cards */
  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function starIcon() {
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 5.88 6.5.95-4.7 4.58 1.11 6.47L12 17.77l-5.81 3.06 1.11-6.47-4.7-4.58 6.5-.95L12 2.5z"/></svg>`;
  }

  function projectCard(repo, { curated = false } = {}) {
    const tags = curated
      ? repo.tags || []
      : [repo.language].filter(Boolean);
    const desc =
      repo.description ||
      "Public repository from my GitHub - open the project for details, notebooks, and code.";
    const stars = repo.stargazers_count ?? repo.stars ?? 0;

    return `
      <article class="glass-panel project-card">
        <div class="project-top">
          <h3 class="project-title">${escapeHtml(repo.name)}</h3>
          <span class="project-stars">${starIcon()} ${stars}</span>
        </div>
        <p class="project-desc">${escapeHtml(desc)}</p>
        <ul class="project-tags">
          ${tags
            .map((tag) => `<li>${escapeHtml(tag)}</li>`)
            .join("")}
        </ul>
        <a class="project-link" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">
          View on GitHub →
        </a>
      </article>
    `;
  }

  function renderFeatured() {
    if (!featuredRoot) return;
    featuredRoot.innerHTML = FEATURED.map((repo) =>
      projectCard(repo, { curated: true })
    ).join("");
  }

  function setStatus(text, kind) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.classList.remove("ok", "err");
    if (kind) statusEl.classList.add(kind);
  }

  async function loadLiveRepos() {
    if (!liveRoot) return;
    liveRoot.innerHTML = Array.from({ length: 4 })
      .map(() => `<div class="glass-panel skeleton" aria-hidden="true"></div>`)
      .join("");
    setStatus("Syncing...");

    try {
      const res = await fetch(
        "https://api.github.com/users/workkrishnpatel/repos?sort=updated&per_page=6",
        {
          headers: { Accept: "application/vnd.github+json" },
        }
      );
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const repos = await res.json();
      const featuredNames = new Set(FEATURED.map((r) => r.name));
      const filtered = repos.filter(
        (r) =>
          !r.fork &&
          !EXCLUDE.has(r.name) &&
          !featuredNames.has(r.name)
      );

      const languages = new Set();
      repos.forEach((r) => {
        if (r.language) languages.add(r.language);
      });
      mergeLanguageSkills(languages);

      // Refresh star counts on featured cards when API data is available
      const byName = Object.fromEntries(repos.map((r) => [r.name, r]));
      FEATURED.forEach((item) => {
        if (byName[item.name]) {
          item.stars = byName[item.name].stargazers_count;
        }
      });
      renderFeatured();

      const display = (filtered.length ? filtered : repos.filter((r) => !r.fork && !EXCLUDE.has(r.name))).slice(0, 6);

      if (!display.length) {
        liveRoot.innerHTML = `<p class="projects-empty glass-panel">No additional public repositories right now - featured work above is the latest.</p>`;
        setStatus("Live", "ok");
        return;
      }

      liveRoot.innerHTML = display.map((repo) => projectCard(repo)).join("");
      setStatus("Live", "ok");
    } catch (err) {
      console.warn(err);
      liveRoot.innerHTML = `<p class="projects-error glass-panel">Couldn't reach the GitHub API right now. Featured projects above remain available offline.</p>`;
      setStatus("Offline fallback", "err");
    }
  }

  function mergeLanguageSkills(languages) {
    if (!skillLangs || !languages.size) return;
    const existing = new Set(
      [...skillLangs.querySelectorAll("li")].map((li) => li.textContent.trim())
    );
    languages.forEach((lang) => {
      if (!existing.has(lang)) {
        const li = document.createElement("li");
        li.textContent = lang;
        skillLangs.appendChild(li);
      }
    });
  }

  /* Copy email toast */
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        showToast("Email copied to clipboard");
      } catch {
        const area = document.createElement("textarea");
        area.value = EMAIL;
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
        showToast("Email copied to clipboard");
      }
    });
  }

  renderFeatured();
  startTyping();
  loadLiveRepos();
})();
