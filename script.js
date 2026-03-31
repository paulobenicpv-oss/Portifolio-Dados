// =========================
// CURSOR GLOW GLOBAL
// =========================
const glow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", (e) => {
  if (!glow || window.innerWidth < 980) return;

  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

// =========================
// REVEAL ANIMATION AO ROLAR
// =========================
const reveals = document.querySelectorAll(".reveal");

if (reveals.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  reveals.forEach((el) => observer.observe(el));
}

// =========================
// NAVBAR AO SCROLL
// =========================
const nav = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  if (!nav) return;

  if (window.scrollY > 30) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

// =========================
// FILTRO DE PROJETOS
// =========================
const categoryButtons = document.querySelectorAll(".category-card");
const projectCards = document.querySelectorAll(".project-card");

function filtrarProjetos(categoria) {
  projectCards.forEach((projeto) => {
    projeto.style.opacity = "0";
    projeto.style.transform = "translateY(20px) scale(0.98)";

    setTimeout(() => {
      const mostrar = categoria === "todos" || projeto.classList.contains(categoria);

      if (mostrar) {
        projeto.classList.remove("hidden");
        setTimeout(() => {
          projeto.style.opacity = "1";
          projeto.style.transform = "translateY(0) scale(1)";
        }, 60);
      } else {
        projeto.classList.add("hidden");
      }
    }, 180);
  });
}

if (categoryButtons.length > 0) {
  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      categoryButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const categoria = button.getAttribute("data-filter");
      filtrarProjetos(categoria);
    });
  });
}

// =========================
// ATIVA "TODOS" AO CARREGAR
// =========================
window.addEventListener("DOMContentLoaded", () => {
  if (projectCards.length > 0) {
    filtrarProjetos("todos");
  }
});

// =========================
// EFEITO 3D NOS CARDS
// =========================
const interactiveCards = document.querySelectorAll(`
  .card,
  .project-card,
  .skill-card,
  .category-card
`);

interactiveCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    if (window.innerWidth < 980) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 8;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-6px)
    `;

    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    card.style.setProperty("--x", "50%");
    card.style.setProperty("--y", "50%");
  });
});

// =========================
// EFEITO MAGNÉTICO NOS BOTÕES
// =========================
const buttons = document.querySelectorAll(".btn, .project-btn, .contact-chip");

buttons.forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    if (window.innerWidth < 980) return;

    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0,0)";
  });
});

// =========================
// HERO LOGO COM MOVIMENTO SUAVE
// =========================
const heroBox = document.querySelector(".hero-logo-box");

if (heroBox) {
  heroBox.addEventListener("mousemove", (e) => {
    if (window.innerWidth < 980) return;

    const rect = heroBox.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -10;
    const rotateY = ((x / rect.width) - 0.5) * 10;

    heroBox.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-6px)
    `;

    heroBox.style.setProperty("--x", `${x}px`);
    heroBox.style.setProperty("--y", `${y}px`);
  });

  heroBox.addEventListener("mouseleave", () => {
    heroBox.style.transform = `
      perspective(1200px)
      rotateX(0deg)
      rotateY(0deg)
      translateY(0)
    `;
    heroBox.style.setProperty("--x", "50%");
    heroBox.style.setProperty("--y", "50%");
  });
}