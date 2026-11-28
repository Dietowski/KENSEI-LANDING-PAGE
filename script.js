/* ============================================================
   KENSEI — interações da landing page
   ============================================================ */

(function () {
    "use strict";

    /* --------------------------------------------------------
       Header com estado ao rolar
       -------------------------------------------------------- */
    const header = document.querySelector(".site-header");
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = Array.from(document.querySelectorAll(".nav-links > a"));

    const atualizarHeader = () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    atualizarHeader();
    window.addEventListener("scroll", atualizarHeader, { passive: true });

    /* --------------------------------------------------------
       Menu mobile
       -------------------------------------------------------- */
    const fecharMenu = () => {
        if (!header || !navToggle) return;
        header.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Abrir menu");
        document.body.classList.remove("menu-open");
    };

    if (header && navToggle) {
        navToggle.addEventListener("click", () => {
            const aberto = header.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(aberto));
            navToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
            document.body.classList.toggle("menu-open", aberto);
        });

        navLinks.forEach((link) => link.addEventListener("click", fecharMenu));

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") fecharMenu();
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 900) fecharMenu();
        });
    }

    /* --------------------------------------------------------
       Abas do mockup do app
       -------------------------------------------------------- */
    const appTabs = Array.from(document.querySelectorAll(".app-tab"));

    const selecionarAbaApp = (aba) => {
        appTabs.forEach((tab) => {
            const ativa = tab === aba;
            tab.classList.toggle("is-active", ativa);
            tab.setAttribute("aria-selected", String(ativa));

            const painel = document.getElementById(tab.getAttribute("aria-controls"));
            if (painel) painel.hidden = !ativa;
        });
    };

    appTabs.forEach((tab, indice) => {
        tab.addEventListener("click", () => selecionarAbaApp(tab));

        tab.addEventListener("keydown", (event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

            event.preventDefault();
            const proximo = event.key === "ArrowRight" ? 1 : -1;
            const alvo = appTabs[(indice + proximo + appTabs.length) % appTabs.length];

            if (alvo) {
                alvo.focus();
                selecionarAbaApp(alvo);
            }
        });
    });

    /* --------------------------------------------------------
       Faixas por modalidade (mesmas cores do app)
       -------------------------------------------------------- */
    const CORES_FAIXA = {
        BRANCA: { cor: "#F5F5F5", texto: "#121212" },
        CINZA: { cor: "#9E9E9E", texto: "#121212" },
        AMARELA: { cor: "#F2C400", texto: "#121212" },
        LARANJA: { cor: "#F57C00", texto: "#121212" },
        VERDE: { cor: "#2E9E4F", texto: "#FFFFFF" },
        "VERDE CLARA": { cor: "#8BC34A", texto: "#121212" },
        AZUL: { cor: "#1E5BD6", texto: "#FFFFFF" },
        "AZUL CLARA": { cor: "#4FC3F7", texto: "#121212" },
        ROXA: { cor: "#7B3FA0", texto: "#FFFFFF" },
        ROSA: { cor: "#E91E63", texto: "#FFFFFF" },
        MARROM: { cor: "#6D4C41", texto: "#FFFFFF" },
        VERMELHA: { cor: "#C3110C", texto: "#FFFFFF" },
        DOURADA: { cor: "#D4A017", texto: "#121212" },
        PRETA: { cor: "#151515", texto: "#FFFFFF" }
    };

    const FAIXAS_POR_MODALIDADE = {
        "JIU-JITSU": ["BRANCA", "AZUL", "ROXA", "MARROM", "PRETA"],
        "MUAY THAI": ["BRANCA", "AMARELA", "VERDE", "AZUL", "VERMELHA", "PRETA"],
        "BOXE": ["BRANCA", "VERDE", "AZUL", "VERMELHA", "PRETA"],
        "KARATÊ": ["BRANCA", "AMARELA", "LARANJA", "VERDE", "AZUL", "ROXA", "MARROM", "PRETA"]
    };

    const beltTabs = Array.from(document.querySelectorAll(".belt-tab"));
    const beltTrack = document.getElementById("belt-track");
    const beltModality = document.getElementById("belt-modality");
    const beltNote = document.getElementById("belt-note");

    const montarFaixas = (modalidade) => {
        const faixas = FAIXAS_POR_MODALIDADE[modalidade];
        if (!faixas || !beltTrack) return;

        beltTrack.innerHTML = faixas
            .map((nome, indice) => {
                const config = CORES_FAIXA[nome] || CORES_FAIXA.BRANCA;
                const escura = nome === "PRETA" ? " belt-dark" : "";
                const nivel = String(indice + 1).padStart(2, "0");

                return (
                    '<div class="belt' + escura + '" style="--belt:' + config.cor + "; --belt-text:" + config.texto + ';">' +
                    '<span class="belt-level">' + nivel + "</span>" +
                    '<span class="belt-name">' + nome + "</span>" +
                    '<span class="belt-shine"></span>' +
                    "</div>"
                );
            })
            .join("");

        if (beltModality) beltModality.textContent = modalidade;
        if (beltNote) {
            beltNote.textContent =
                faixas.length + " níveis padrão. Personalizáveis pelo professor.";
        }
    };

    beltTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            beltTabs.forEach((item) => {
                const ativa = item === tab;
                item.classList.toggle("is-active", ativa);
                item.setAttribute("aria-pressed", String(ativa));
            });

            montarFaixas(tab.dataset.modality);
        });
    });

    /* --------------------------------------------------------
       Dialog de download fictício
       -------------------------------------------------------- */
    const dialog = document.getElementById("download-dialog");
    const botoesDownload = Array.from(document.querySelectorAll(".js-download"));

    const abrirDialog = () => {
        if (!dialog) return;

        fecharMenu();

        if (typeof dialog.showModal === "function") {
            if (!dialog.open) dialog.showModal();
        } else {
            dialog.setAttribute("open", "");
        }

        document.body.classList.add("dialog-open");
    };

    const fecharDialog = () => {
        if (!dialog) return;

        if (typeof dialog.close === "function" && dialog.open) {
            dialog.close();
        } else {
            dialog.removeAttribute("open");
        }

        document.body.classList.remove("dialog-open");
    };

    botoesDownload.forEach((botao) => {
        botao.setAttribute("aria-haspopup", "dialog");
        botao.addEventListener("click", abrirDialog);
    });

    if (dialog) {
        dialog.querySelectorAll("[data-close-dialog]").forEach((botao) => {
            botao.addEventListener("click", fecharDialog);
        });

        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) fecharDialog();
        });

        dialog.addEventListener("close", () => {
            document.body.classList.remove("dialog-open");
        });

        dialog.addEventListener("cancel", () => {
            document.body.classList.remove("dialog-open");
        });
    }

    /* --------------------------------------------------------
       Reveal on scroll
       -------------------------------------------------------- */
    const elementosReveal = Array.from(document.querySelectorAll(".reveal"));

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entradas) => {
                entradas.forEach((entrada) => {
                    if (!entrada.isIntersecting) return;
                    entrada.target.classList.add("is-visible");
                    observer.unobserve(entrada.target);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        elementosReveal.forEach((elemento) => observer.observe(elemento));
    } else {
        elementosReveal.forEach((elemento) => elemento.classList.add("is-visible"));
    }

    /* --------------------------------------------------------
       Ano do rodapé
       -------------------------------------------------------- */
    const ano = document.getElementById("year");
    if (ano) ano.textContent = String(new Date().getFullYear());
})();
