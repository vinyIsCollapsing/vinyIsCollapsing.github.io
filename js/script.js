document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.add("js");

    /* ============================================
       1. TEMA CLARO / ESCURO
       ============================================ */
    const temaToggle = document.querySelector(".tema-toggle");

    if (localStorage.getItem("tema") === "dark") {
        document.body.classList.add("dark");
        temaToggle.textContent = "☀️";
    }

    temaToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        const escuro = document.body.classList.contains("dark");
        temaToggle.textContent = escuro ? "☀️" : "🌙";
        localStorage.setItem("tema", escuro ? "dark" : "light");
    });


    /* ============================================
        2. MENU MOBILE
        ============================================ */
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");
    
    function fecharMenu() {
        if (!nav || !menuToggle) return;
        nav.classList.remove("aberto");
        menuToggle.setAttribute("aria-expanded", "false");
    }
    
    if (menuToggle && nav) {
        menuToggle.addEventListener("click", function () {
            const aberto = nav.classList.toggle("aberto");
            menuToggle.setAttribute("aria-expanded", aberto);
        });
    
        // Fecha ao clicar em qualquer link do menu
        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", fecharMenu);
        });
    
        // Fecha com a tecla Esc
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") fecharMenu();
        });
    }


    /* ============================================
       3. BOTÃO VOLTAR AO TOPO
       ============================================ */
    const voltarTopo = document.querySelector(".voltar-topo");

    if (voltarTopo) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 300) {
                voltarTopo.classList.add("visivel");
            } else {
                voltarTopo.classList.remove("visivel");
            }
        });

        voltarTopo.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }


    /* ============================================
       4. ANIMAÇÃO DOS CARDS AO ROLAR
       ============================================ */
    const observerCards = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
                observerCards.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".projeto").forEach(function (card) {
        observerCards.observe(card);
    });
    document.querySelectorAll(".linha-tempo li").forEach(function (item) {
        observerCards.observe(item);
    });


        /* ============================================
       5. ANIMAÇÃO MÁQUINA DE ESCREVER (persistente + i18n)
       ============================================ */
       const elementoTexto = document.getElementById("texto-digitado");
       const elementoCursor = document.querySelector(".cursor");
       const CHAVE_ANIMACAO = "animacaoTextoConcluida";
       const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   
       let animando = false;
       let timerDigitacao = null;
   
       function jaViuAnimacao() {
           try {
               return localStorage.getItem(CHAVE_ANIMACAO) === "sim";
           } catch (e) {
               return false;
           }
       }
   
       function marcarComoVista() {
           try {
               localStorage.setItem(CHAVE_ANIMACAO, "sim");
           } catch (e) {}
       }
   
       function mostrarTextoDireto() {
           clearTimeout(timerDigitacao);
           animando = false;
           if (elementoTexto) elementoTexto.textContent = traduzir("sobre.texto");
           if (elementoCursor) elementoCursor.style.display = "none";
       }
   
       function iniciarAnimacao() {
           if (!elementoTexto) return;
   
           if (jaViuAnimacao() || reduzMovimento) {
               mostrarTextoDireto();
               return;
           }
   
           const texto = traduzir("sobre.texto");
           let indice = 0;
           animando = true;
           elementoTexto.textContent = "";
           if (elementoCursor) elementoCursor.style.display = "inline-block";
   
           function digitar() {
               if (!animando) return;
   
               if (indice < texto.length) {
                   const caractere = texto[indice];
                   elementoTexto.textContent += caractere;
                   indice++;
                   const pausa = /[.,!?]/.test(caractere) ? 300 : 40;
                   timerDigitacao = setTimeout(digitar, pausa);
               } else {
                   animando = false;
                   marcarComoVista();
                   if (elementoCursor) elementoCursor.style.display = "none";
               }
           }
   
           const observerTexto = new IntersectionObserver(function (entradas) {
               entradas.forEach(function (entrada) {
                   if (entrada.isIntersecting) {
                       digitar();
                       observerTexto.unobserve(entrada.target);
                   }
               });
           }, { threshold: 0.5 });
   
           observerTexto.observe(elementoTexto.closest("section"));
       }
   
       iniciarAnimacao();
   
       // Ao trocar de idioma: se a digitação estiver em andamento, mostra o texto completo
       // no novo idioma; caso contrário, apenas atualiza o texto já exibido.
       document.addEventListener("idiomaAlterado", function () {
           if (animando) {
               mostrarTextoDireto();
           } else if (elementoTexto) {
               elementoTexto.textContent = traduzir("sobre.texto");
           }
       });

        /* ============================================
        6. MARCAÇÃO TEMPORAL DE CADA PROJETO ATRAVÉS DO GITHUB
        ============================================ */

       const DURACAO_CACHE = 6 * 60 * 60 * 1000;

        async function buscarRepositorio(nome) {
            const chave = "gh:" + nome;
            try {
                const salvo = JSON.parse(localStorage.getItem(chave) || "null");
                if (salvo && Date.now() - salvo.quando < DURACAO_CACHE) return salvo.dados;
            } catch (e) {}

            const resposta = await fetch("https://api.github.com/repos/vinyIsCollapsing/" + nome, {
                headers: { Accept: "application/vnd.github+json" }
            });
            if (!resposta.ok) return null;

            const json = await resposta.json();
            const dados = { pushed_at: json.pushed_at, topics: json.topics || [] };
            try {
                localStorage.setItem(chave, JSON.stringify({ quando: Date.now(), dados: dados }));
            } catch (e) {}
            return dados;
        }

        async function atualizarDatas() {
            const locale = document.documentElement.lang;
            for (const card of document.querySelectorAll("[data-repo]")) {
                const dados = await buscarRepositorio(card.dataset.repo);
                const alvo = card.querySelector(".atualizado");
                if (!dados || !alvo) continue;
                const data = new Date(dados.pushed_at).toLocaleDateString(locale, {day: "numeric", month: "long", year: "numeric" });
                alvo.textContent = traduzir("atualizado") + " " + data;
            }
        }

        atualizarDatas();
        document.addEventListener("idiomaAlterado", atualizarDatas);

        /* ============================================
        7. FILTRO DE HABILIDADES RELACIONADAS AOS PROJETOS
        ============================================ */

        const botoesFiltro = document.querySelectorAll(".filtro-hab");
        const cardsFiltraveis = document.querySelectorAll("[data-skills]");
        const contador = document.getElementById("contador");
        const btnLimpar = document.getElementById("limpar-filtros");
        const avisoVazio = document.getElementById("vazio");
        const selecionadas = new Set();

        function aplicarFiltros() {
            let visiveis = 0;
            cardsFiltraveis.forEach(function (card) {
                const habilidades = card.dataset.skills.split(" ");
                const mostra = [...selecionadas].every(function (h) { return habilidades.includes(h); });
                card.hidden = !mostra;
                if (mostra) visiveis++;
            });
            const ativo = selecionadas.size > 0;
            btnLimpar.hidden = !ativo;
            contador.textContent = ativo ? traduzir("filtro.contador").replace("{n}", visiveis).replace("{total}", cardsFiltraveis.length) : "";
            avisoVazio.hidden = !ativo || visiveis > 0;
        }

        botoesFiltro.forEach(function (btn) {
            btn.addEventListener("click", function () {
                const h = btn.dataset.skill;
                if (selecionadas.has(h)) selecionadas.delete(h); else selecionadas.add(h);
                btn.setAttribute("aria-pressed", String(selecionadas.has(h)));
                aplicarFiltros();
            });
        });

        btnLimpar.addEventListener("click", function () {
            selecionadas.clear();
            botoesFiltro.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
            aplicarFiltros();
        });
   
   });