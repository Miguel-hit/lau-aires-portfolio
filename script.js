document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initCarousels();
  initScrollReveal();
  initHeaderEffects();
  initScrollSpy();
  initBackToTop();
  initHeroShuffle();
  initToolAccordions();
});

/* ==================== 1. MODO CLARO / ESCURO ==================== */
function initThemeToggle() {
  const themeToggle = document.querySelector(".theme-toggle");
  const root = document.documentElement;
  const STORAGE_KEY = "theme-preference";

  if (!themeToggle) return;

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Alternar para modo claro" : "Alternar para modo escuro",
    );
  }

  // Carrega a preferência salva ou respeita o tema do sistema operacional
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;
  const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");

  applyTheme(initialTheme);

  // Alterna o tema ao clicar e salva no localStorage
  themeToggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);
    localStorage.setItem(STORAGE_KEY, nextTheme);
  });
}

/* ==================== 2. MENU MOBILE ==================== */
function initMobileMenu() {
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!menuToggle || !mainNav) return;

  function closeMenu() {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
  }

  function toggleMenu() {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação",
    );
  }

  menuToggle.addEventListener("click", toggleMenu);

  // Fecha o menu ao clicar em qualquer link da navegação
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Fecha o menu ao apertar a tecla Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
      closeMenu();
    }
  });

  // Fecha o menu ao clicar fora do header
  document.addEventListener("click", (event) => {
    const clickedInsideHeader = event.target.closest(".site-header");
    if (!clickedInsideHeader && mainNav.classList.contains("is-open")) {
      closeMenu();
    }
  });
}

/* ==================== 3. CARROSSÉIS DE FOTOGRAFIA E REELS ==================== */
function initCarousels() {
  const carousels = document.querySelectorAll(".carousel");

  carousels.forEach((carousel) => {
    const slides = carousel.querySelectorAll(".carousel-slide");
    const dots = carousel.querySelectorAll(".carousel-dot");
    const prevBtn = carousel.querySelector(".carousel-btn--prev");
    const nextBtn = carousel.querySelector(".carousel-btn--next");
    const viewport = carousel.querySelector(".carousel-viewport");

    if (slides.length === 0) return;

    let currentIndex = 0;

    function goToSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
      const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
      const nextIndex = (currentIndex + 1) % slides.length;

      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === currentIndex);
        slide.classList.toggle("is-prev", i === prevIndex && slides.length > 1);
        slide.classList.toggle("is-next", i === nextIndex && slides.length > 2);
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === currentIndex);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => goToSlide(index));
    });

    // Permite clicar diretamente no Reels da esquerda ou direita para trazê-lo ao centro
    slides.forEach((slide, index) => {
      slide.addEventListener("click", () => {
        if (
          slide.classList.contains("is-prev") ||
          slide.classList.contains("is-next")
        ) {
          goToSlide(index);
        }
      });
    });

    // Suporte a gesto de arrastar (swipe) no celular
    if (viewport) {
      let touchStartX = 0;
      const swipeThreshold = 45;

      viewport.addEventListener(
        "touchstart",
        (event) => {
          touchStartX = event.changedTouches[0].clientX;
        },
        { passive: true },
      );

      viewport.addEventListener(
        "touchend",
        (event) => {
          const touchEndX = event.changedTouches[0].clientX;
          const deltaX = touchStartX - touchEndX;

          if (Math.abs(deltaX) > swipeThreshold) {
            if (deltaX > 0) {
              goToSlide(currentIndex + 1);
            } else {
              goToSlide(currentIndex - 1);
            }
          }
        },
        { passive: true },
      );
    }

    // Garante que as classes is-prev e is-next já entrem aplicadas ao carregar a página
    goToSlide(0);
  });
}

/* ==================== 4. ANIMAÇÃO DE ENTRADA AO ROLAR ==================== */
function initScrollReveal() {
  const sections = document.querySelectorAll(
    ".hero-content, .hero-media, .section-header, .tools-group .subsection-title, .tool-card, .portfolio-block, .video-card, .contact-item",
  );

  if (sections.length === 0) return;

  // Aplica a classe inicial de forma automática
  sections.forEach((el) => el.classList.add("reveal"));

  // Efeito cascata nos cards de ferramentas (por grupo)
  document.querySelectorAll(".tools-list").forEach((list) => {
    list.querySelectorAll(".tool-card").forEach((card, index) => {
      card.classList.add(`reveal-delay-${index + 1}`);
    });
  });

  // Efeito cascata nos itens de contato
  document.querySelectorAll(".contact-item").forEach((item, index) => {
    item.classList.add(`reveal-delay-${index + 1}`);
  });

  // Se o navegador for muito antigo, exibe tudo direto
  if (!("IntersectionObserver" in window)) {
    sections.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  sections.forEach((el) => observer.observe(el));
}

/* ==================== 5. SOMBRA NO HEADER AO ROLAR ==================== */
function initHeaderEffects() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ==================== 6. LINK ATIVO NO MENU (SCROLL SPY) ==================== */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (sections.length === 0 || navLinks.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const currentId = entry.target.getAttribute("id");

        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${currentId}`;
          link.classList.toggle("is-active", isMatch);
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
    },
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==================== 7. BOTÃO VOLTAR AO TOPO ==================== */
function initBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      btn.classList.toggle("is-visible", window.scrollY > 400);
    },
    { passive: true },
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==================== 8. SHUFFLE DE CARDS (HERO) ==================== */
function initHeroShuffle() {
  const container = document.getElementById("hero-shuffle");
  if (!container) return;

  const cards = Array.from(container.querySelectorAll(".shuffle-card"));
  if (cards.length < 3) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const positions = ["is-front", "is-middle", "is-back"];
  let isAnimating = false;
  let intervalId = null;

  function applyPositions() {
    cards.forEach((card, index) => {
      card.classList.remove("is-front", "is-middle", "is-back", "is-leaving");
      const posClass = positions[index] || "is-back";
      card.classList.add(posClass);
    });
  }

  function shuffleNext() {
    if (isAnimating) return;
    isAnimating = true;

    const frontCard = cards[0];

    if (prefersReducedMotion) {
      cards.push(cards.shift());
      applyPositions();
      isAnimating = false;
      return;
    }

    // 1. A carta da frente desliza para fora
    frontCard.classList.remove("is-front");
    frontCard.classList.add("is-leaving");

    // 2. As outras avançam um nível enquanto ela sai
    setTimeout(() => {
      cards.push(cards.shift());
      applyPositions();
    }, 320);

    // 3. Libera para a próxima interação após terminar a transição
    setTimeout(() => {
      isAnimating = false;
    }, 700);
  }

  function startAutoShuffle() {
    stopAutoShuffle();
    intervalId = setInterval(shuffleNext, 3800);
  }

  function stopAutoShuffle() {
    if (intervalId) clearInterval(intervalId);
  }

  // Inicializa posições e ciclo automático
  applyPositions();
  startAutoShuffle();

  // Clique/toque avança manualmente e reinicia o timer
  container.addEventListener("click", () => {
    shuffleNext();
    startAutoShuffle();
  });

  // Permite avançar pelo teclado (Enter ou Espaço)
  container.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      shuffleNext();
      startAutoShuffle();
    }
  });

  // Pausa quando o mouse está em cima
  container.addEventListener("mouseenter", stopAutoShuffle);
  container.addEventListener("mouseleave", startAutoShuffle);
}

/* ==================== 9. BANDEJAS (ACORDEÃO) DE EQUIPAMENTOS ==================== */
function initToolAccordions() {
  const triggers = document.querySelectorAll(".tool-trigger");
  if (triggers.length === 0) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const card = trigger.closest(".tool-card");
      const panel = card.querySelector(".tool-panel");
      const isOpen = card.classList.contains("is-open");

      // Alterna a bandeja clicada
      card.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
      panel.setAttribute("aria-hidden", String(isOpen));
    });
  });
}
