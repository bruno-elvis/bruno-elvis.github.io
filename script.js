/**
 * Portfólio, Bruno Elvis Pereira Silva
 * Scripts de aprimoramento progressivo: o site funciona integralmente
 * sem JavaScript. Aquí estão apenas: menu mobile, scrollspy da navegação,
 * animações discretas de entrada e ano do rodapé.
 */
"use strict";

(() => {
  const moverRespeitoso = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menu de navegação (mobile) ---------- */
  const botaoMenu = document.querySelector(".nav-toggle");
  const menu = document.querySelector("#menu-principal");

  const fecharMenu = () => {
    if (!botaoMenu || !menu) return;
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu de navegação");
    menu.classList.remove("menu--aberto");
  };

  if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", () => {
      const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
      botaoMenu.setAttribute("aria-expanded", String(!aberto));
      botaoMenu.setAttribute(
        "aria-label",
        aberto ? "Abrir menu de navegação" : "Fechar menu de navegação"
      );
      menu.classList.toggle("menu--aberto", !aberto);
    });

    // Fecha o menu ao navegar por uma âncora ou pressionar Escape.
    menu.addEventListener("click", (evento) => {
      if (evento.target.closest("a")) fecharMenu();
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape") fecharMenu();
    });

    // Volta ao estado recolhido ao crescer a viewport.
    window
      .matchMedia("(min-width: 52rem)")
      .addEventListener("change", (mql) => {
        if (mql.matches) fecharMenu();
      });
  }

  /* ---------- Scrollspy: destaca o link da seção visível ---------- */
  const linksMenu = [...document.querySelectorAll(".menu__link[href^='#']")];

  const ativarLink = (id) => {
    linksMenu.forEach((link) => {
      const ativo = link.getAttribute("href") === `#${id}`;
      if (ativo) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const secoes = linksMenu
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  if ("IntersectionObserver" in window && secoes.length > 0) {
    const observadorSecoes = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas
          .filter((entrada) => entrada.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visivel) ativarLink(visivel.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );
    secoes.forEach((secao) => observadorSecoes.observe(secao));
  }

  /* ---------- Animações discretas de entrada ---------- */
  const alvosRevelar = document.querySelectorAll(
    ".evento, .frente, .projeto, .item-formacao, .contato, .sobre__ficha"
  );

  if (!moverRespeitoso() && "IntersectionObserver" in window) {
    alvosRevelar.forEach((alvo) => alvo.classList.add("revelar"));

    const observadorRevelar = new IntersectionObserver(
      (entradas, observador) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add("revelar--visivel");
          observador.unobserve(entrada.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    alvosRevelar.forEach((alvo) => observadorRevelar.observe(alvo));
  }

  /* ---------- Ano atual do rodapé ---------- */
  const anoRodape = document.getElementById("ano-atual");
  if (anoRodape) {
    anoRodape.textContent = String(new Date().getFullYear());
  }
})();