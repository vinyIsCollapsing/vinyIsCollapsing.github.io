/* ============================================
   SISTEMA DE IDIOMAS: pt | en | fr
   ============================================ */

   const IDIOMAS_SUPORTADOS = ["pt", "en", "fr"];
   const IDIOMA_PADRAO = "en";
   const LANG_HTML = { pt: "pt-BR", en: "en", fr: "fr" };
   const CURRICULOS = {
    pt: "assets/curriculo/Curriculum_Vitae-PT.pdf",
    en: "assets/curriculo/Curriculum_Vitae-EN.pdf",
    fr: "assets/curriculo/Curriculum_Vitae-FR.pdf"
   };
   const LINKS = {
    pucrsCurso: "https://portal.pucrs.br/ensino/cursos/graduacao/engenharia-de-computacao/",
    pucrs: "https://portal.pucrs.br/",
    polytech: "https://www.polytech.umontpellier.fr/",
    mea: "https://www.polytech-montpellier.fr/formation/cycle-ingenieur/electronique-informatique-industrielle/mea-microelectronique-et-automatique",
    ieee: "https://ieee-cas.org/event/conference/cass-student-design-competition-2022-2023"
};

   const TRADUCOES = {
       pt: {
            "titulo": "Portfólio | VinyIsCollapsing — Robótica, Modelagem 3D e Sistemas Embarcados",
            "descricao": "Portfólio de VinyIsCollapsing, engenheiro de computação com projetos em robótica, modelagem 3D e sistemas embarcados.",
            "pular": "Pular para o conteúdo",
            "idioma_grupo": "Idioma",
            "menu_abrir": "Abrir menu",
            "tema_alternar": "Alternar tema",
            "topo_voltar": "Voltar ao topo",
            "subtitulo": "Engenheiro de Computação | Robótica, Modelagem 3D e Sistemas Embarcados",
            
            "nav.sobre": "Sobre",
            "nav.projetos": "Projetos",
            "nav.experiencia": "Experiência",
            "nav.contato": "Contato",
            "nav.cv": "Curriculum Vitae",
            
            "sobre.titulo": "Sobre mim",
            "sobre.texto": "Engenheiro de Computação formado pela PUCRS, com dupla diplomação realizada na Polytech Montpellier em Microeletrônica e Automática através do programa BRAFITEC (Brasil France Ingénieur Technologie). Com foco em robótica, sistemas embarcados e modelagem 3D, do firmware à simulação.",
            "sobre.habilidades": "Habilidades",
            "sobre.limpar-filtros": "Limpar filtro",
            
            "filtro.contador": "{n} de {total} projetos",
            
            "projetos.titulo": "Meus Projetos",
            "projetos.ver": "Ver no GitHub",
            "projetos.relatorio": "Ver relatório (PDF)",
            
            "atualizado": "Última modificação no projeto em",
            "status.evolucao": "Em desenvolvimento",
            "status.concluido": "Projeto concluído",
            
            "heimlich.titulo": "Projeto Heimlich",
            "heimlich.alt": "Protótipo do dispositivo de auxílio à manobra de Heimlich",
            "heimlich.desc": "Protótipo eletrônico de baixo custo que orienta a aplicação da manobra de Heimlich, com sensor de força, Arduino e áudios de orientação. Projeto de design estudantil da PUCRS, desenvolvido por uma equipe de cinco integrantes. Responsável pela modelagem e impressão 3D do protótipo.",
            "heimlich.premio": "Projeto vencedor mundial no IEEE CAS Student Design Competition (ISCAS 2023).",
            "heimlich.ieee": "Página oficial da IEEE CAS",
            
            "m3d.titulo": "Modelização 3D",
            "m3d.alt": "KUKA LBR4+ desenhando um círculo",
            "m3d.desc": "Modelagem cinemática e controle de um KUKA LBR4+ (7 eixos) em Octave. Inclui cinemática direta/inversa, Jacobiano e integração em tempo real com o CoppeliaSim.",
            "m3d.tag_erro": "Erro < 1 mm (validação)",
            
            "os.titulo": "Quase um SO",
            "os.alt": "Execução exemplo do SO em terminal",
            "os.desc": "Um sistema operacional didático traduzido de Java para C++, construído durante a disciplina Sistemas Operacionais da PUCRS. Inclui uma máquina virtual com memória paginada, gerente de memória, gerente de processos, syscall/interrupções e um shell interativo.",

            "emerging.titulo": "Constelação Emergente",
            "emerging.alt": "Placas micro:bit sendo sincronizadas",
            "emerging.desc": "Um pequeno enxame de placas BBC micro:bit v2 sem líder. Cada uma segue uma regra local simples, e, com o tempo, o grupo inteiro acaba trabalhando em conjunto.",
            
            "iso.titulo": "Mundo Isométrico",
            "iso.alt": "Execução do mundo isométrico",
            "iso.desc": 'Protótipo de jogo isométrico 2D <br><b>Classe:</b> Protótipo <br><b>Nível:</b> 5 (13 testes, build reproduzível) <br><b>Alinhamento:</b> Neutro e Modular <br><b>Habilidades:</b> Geração Procedural, FSM de 8 Direções, Upcast de Resolução<br><b>Fraqueza:</b> Inimigos (ainda não implementados)<br><small style="color: #888; font-style: italic;">— Assinado: O Programador, responsável técnico pelo caos</small>',
            
            "portfolio.titulo": "Web Portfólio",
            "portfolio.alt": "Nada para ver aqui",
            "portfolio.desc": "Meu portfólio, construído do zero com <strong>HTML, CSS e JavaScript puros</strong>, sem frameworks, sem build step. Inclui tema claro/escuro persistido, menu mobile acessível, animações com <code>IntersectionObserver</code>, animação de máquina de escrever e suporte a três idiomas (PT/EN/FR).",

            "exp.titulo": "Experiência e formação",
            "exp.1": `<time>2021–2026   <span class='tipo'>Formação             </span></time> <strong>${linkExterno(LINKS.pucrsCurso, "Engenharia de Computação")} </strong>, ${linkExterno(LINKS.pucrs, "PUCRS")}.`,
            "exp.2": `<time>2022-2023   <span class='tipo'>Iniciação Científica </span></time> <strong>Bolsista de iniciação científica</strong>, PUCRS/FAPERGS, set–ago. Prototipagem em FPGA de aceleradores de hardware.`,
            "exp.3": `<time>2023        <span class='tipo'>Prêmio               </span></time> <strong>${linkExterno(LINKS.ieee, "Vencedor mundial")}</strong>, IEEE CAS Student Design Competition, projeto Heimlich.`,
            "exp.4": `<time>2023        <span class='tipo'>Tutor                </span></time> <strong>Tutor voluntário </strong>, PUCRS, ago–out. Programação Orientada a Objetos para cursos de Engenharia de Computação e Ciência da Computação.`,
            "exp.5": `<time>2023-2024   <span class="tipo">Estágio              </span></time> <strong>Estágio de desenvolvimento</strong>, PUCRS Datacom, out–ago. Gerência e monitoramento de redes.`,
            "exp.6": `<time>2024–2026   <span class='tipo'>Formação             </span></time> <strong>Dupla diplomação BRAFITEC</strong>, ${linkExterno(LINKS.polytech, "Polytech Montpellier")}, ${linkExterno(LINKS.mea, "Microeletrônica e Automática")}.`,
            "exp.7": `<time>2025        <span class='tipo'>Estágio              </span></time> <strong>Estágio de pesquisa</strong>, LIRMM, Montpellier, abr–jul. Ferramenta de análise de impacto ambiental de software.`,
            "exp.8": `<time>2026        <span class='tipo'>Estágio              </span></time> <strong>Estágio em P&amp;D de sistemas embarcados</strong>, ADVEEZ, fev–ago. Sensor de carga por indução.`,
            
            "rodape.humor": "Nas horas vagas, faço análise informal precisa de eventos notáveis ou relacionamentos interpessoais, popularmente conhecida como fofoca. No expediente, faço engenharia.",
            
            "contato.titulo": "Contato",
            "contato.curriculo": "Confira meu currículo",
            "contato.texto": "Me encontre no"
       },
       en: {
            "titulo": "Portfolio | VinyIsCollapsing — Robotics, 3D and Programming",
            "descricao": "VinyIsCollapsing's portfolio, an engineering student with projects in robotics, 3D modeling and programming.",
            "pular": "Skip to content",
            "idioma_grupo": "Language",
            "menu_abrir": "Open menu",
            "tema_alternar": "Toggle theme",
            "topo_voltar": "Back to top",
            "subtitulo": "Computer Engineer | Robotics, 3D Modeling and Programming",
            
            "nav.sobre": "About",
            "nav.projetos": "Projects",
            "nav.experiencia": "Experience",
            "nav.contato": "Contact",
            "nav.cv": "Curriculum Vitae",
            
            "sobre.titulo": "About me",
            "sobre.texto": "Computer Engineer with a degree from PUCRS, holding a dual degree in Microelectronics and Automation from Polytech Montpellier through the BRAFITEC (Brasil France Ingénieur Technologie) program. Specialized in robotics, embedded systems, and 3D modeling, from firmware to simulation.",
            "sobre.habilidades": "Skills",
            "sobre.limpar-filtros": "Clean filter",
            
            "filtro.contador": "{n} of {total} projects",
            
            "projetos.titulo": "My Projects",
            "projetos.ver": "View on GitHub",
            "projetos.relatorio": "View report (PDF)",
            
            "atualizado": "Last modification to the project on",
            "status.evolucao": "In development",
            "status.concluido": "Project completed",
            
            "heimlich.titulo": "Heimlich Project",
            "heimlich.alt": "Prototype of the device assisting the Heimlich maneuver",
            "heimlich.desc": "Low-cost electronic prototype that guides the application of the Heimlich maneuver, with a force sensor, an Arduino and voice cues. Student design project from PUCRS, developed by a five-member team. Responsible for the 3D modeling and 3D printing of the prototype.",
            "heimlich.premio": "World-winning project, IEEE CAS Student Design Competition (ISCAS 2023).",
            "heimlich.ieee": "Official IEEE CAS page",
            
            "m3d.titulo": "3D Modeling",
            "m3d.alt": "KUKA LBR4+ drawing a circle",
            "m3d.desc": "Kinematic modeling and control of a KUKA LBR4+ (7 axes) in Octave. Includes forward/inverse kinematics, the Jacobian and real-time integration with CoppeliaSim.",
            "m3d.tag_erro": "Error < 1 mm (validation)",
            
            "os.titulo": "Almost an OS",
            "os.alt": "Example of the OS running in a terminal",
            "os.desc": "An educational operating system ported from Java to C++, built during the Operating Systems course at PUCRS. It includes a virtual machine with paged memory, a memory manager, a process manager, system calls/interrupts, and an interactive shell",
            
            "emerging.titulo": "Emerging Constellation",
            "emerging.alt": "Synchronized micro:bit boards",
            "emerging.desc": "A small leaderless swarm of BBC micro:bit v2 boards. Each one follows a simple local rule, and over time the whole group ends up working together.",
            
            "iso.titulo": "Isometric World",
            "iso.alt": "Isometric World Execution",
            "iso.desc": '2D isometric game prototype <br><b>Class:</b> Prototype <br><b>Level:</b> 5 (13 tests, reproducible build) <br><b>Alignment:</b> Neutral and Modular <br><b>Skills:</b> Procedural Generation, 8-Direction FSM, Resolution Upcast<br><b>Weakness:</b> Enemies (not yet implemented)<br><small style="color: #888; font-style: italic;">— Signed: The Programmer, technically responsible for the chaos</small>',
            
            "portfolio.titulo": "Web Portfolio ",
            "portfolio.alt": "Nothing to see here",
            "portfolio.desc": "My portfolio, built from scratch with <strong>vanilla HTML, CSS and JavaScript</strong> — no frameworks, no build step. Features a persisted light/dark theme, an accessible mobile menu, <code>IntersectionObserver</code>-based animations, a typewriter effect and three-language support (PT/EN/FR).",

            "exp.titulo": "Experience and education",
            "exp.1": `<time>2021–2026   <span class='tipo'>Education            </span></time> <strong>${linkExterno(LINKS.pucrsCurso, "Computer Engineering")}</strong>, ${linkExterno(LINKS.pucrs, "PUCRS")}.`,
            "exp.2": `<time>2022–2023   <span class='tipo'>Research scholarship </span></time> <strong>Undergraduate research scholarship</strong>, PUCRS/FAPERGS, Sept–Aug. FPGA prototyping of hardware accelerators.`,
            "exp.3": `<time>2023        <span class='tipo'>Award                </span></time> <strong>${linkExterno(LINKS.ieee, "World winner")}</strong>, IEEE CAS Student Design Competition, Heimlich project.`,
            "exp.4": `<time>2023        <span class='tipo'>Tutor                </span></time> <strong>Volunteer tutor</strong>, PUCRS, Aug–Oct. Object-Oriented Programming for Computer Engineering and Computer Science courses.`,
            "exp.5": `<time>2023–2024   <span class='tipo'>Internship           </span></time> <strong>Development internship</strong>, PUCRS Datacom, Oct–Aug. Network management and monitoring.`,
            "exp.6": `<time>2024–2026   <span class='tipo'>Education            </span></time> <strong>BRAFITEC double degree</strong>, ${linkExterno(LINKS.polytech, "Polytech Montpellier")}, ${linkExterno(LINKS.mea, "Microelectronics and Automatic Control")}.`,
            "exp.7": `<time>2025        <span class='tipo'>Internship           </span></time> <strong>Research internship</strong>, LIRMM, Montpellier, Apr–Jul. Tool for the environmental impact analysis of software.`,
            "exp.8": `<time>2026        <span class='tipo'>Internship           </span></time> <strong>Embedded systems R&amp;D internship</strong>, ADVEEZ, Feb–Aug. Inductive load sensor.`,
            
            "rodape.humor": "In my spare time, I conduct informal yet precise analysis of notable events and interpersonal relationships, popularly known as gossip. During working hours, I do engineering.",
            
            "contato.titulo": "Contact",
            "contato.curriculo": "Check out my resume",
            "contato.texto": "Find me on"
       },
       fr: {
            "titulo": "Portfolio | VinyIsCollapsing — Robotique, 3D et Programmation",
            "descricao": "Portfolio de VinyIsCollapsing, étudiant en ingénierie avec des projets en robotique, modélisation 3D et programmation.",
            "pular": "Aller au contenu",
            "idioma_grupo": "Langue",
            "menu_abrir": "Ouvrir le menu",
            "tema_alternar": "Changer le thème",
            "topo_voltar": "Retour en haut",
            "subtitulo": "Ingénieur en Informatique | Robotique, Modélisation 3D et Programmation",
            
            "nav.sobre": "À propos",
            "nav.projetos": "Projets",
            "nav.experiencia": "Expérience",
            "nav.contato": "Contact",
            "nav.cv": "Curriculum Vitae",
            
            "sobre.titulo": "À propos de moi",
            "sobre.texto": "Ingénieur en informatique diplômé de la PUCRS, titulaire d'un double diplôme obtenu à Polytech Montpellier en microélectronique et automatique dans le cadre du programme BRAFITEC (Brésil-France Ingénieur Technologie). Spécialisé en robotique, systèmes embarqués et modélisation 3D, du micrologiciel à la simulation.",
            "sobre.habilidades": "Compétences",
            "sobre.limpar-filtros": "Nettoyer le filtre",
            
            "filtro.contador": "{n} projets sur {total}",
            
            "projetos.titulo": "Mes projets",
            "projetos.ver": "Voir sur GitHub",
            "projetos.relatorio": "Voir le rapport (PDF)",
            
            "atualizado": "Dernière modification apportée au projet le",
            "status.evolucao": "En cours de développement",
            "status.concluido": "Projet terminé",
            
            "heimlich.titulo": "Projet Heimlich",
            "heimlich.alt": "Prototype du dispositif d'aide à la manœuvre de Heimlich",
            "heimlich.desc": "Prototype électronique à faible coût qui guide la réalisation de la manœuvre de Heimlich, avec un capteur de force, un Arduino et des indications sonores. Projet d'études de la PUCRS, réalisé par une équipe de cinq membres. Responsable de la modélisation et de l'impression 3D du prototype.",
            "heimlich.premio": "Projet lauréat au niveau mondial, IEEE CAS Student Design Competition (ISCAS 2023).",
            "heimlich.ieee": "Page officielle de l'IEEE CAS",

            "m3d.titulo" : "Modélisation 3D",
            "m3d.alt": "KUKA LBR4+ dessinant un cercle",
            "m3d.desc": "Modélisation cinématique et commande d'un KUKA LBR4+ (7 axes) sous Octave. Comprend la cinématique directe/inverse, le Jacobien et l'intégration en temps réel avec CoppeliaSim.",
            "m3d.tag_erro": "Erreur < 1 mm (validation)", 
            
            "os.titulo" : "Presque un système d'exploitation",
            "os.alt" : "Exemple du système d'exploitation en cours d'exécution dans un terminal",
            "os.desc" : "Un système d'exploitation didactique traduit de Java vers C++, développé dans le cadre du cours sur les systèmes d'exploitation à la PUCRS. Il comprend une machine virtuelle avec mémoire paginée, un gestionnaire de mémoire, un gestionnaire de processus, des appels système et des interruptions, ainsi qu’un shell interactif",

            "emerging.titulo" : "Constellation Émergente",
            "emerging.alt" : "Cartes micro:bit synchronisées",
            "emerging.desc" : "Un petit essaim sans chef composé de cartes BBC micro:bit v2. Chacune d'entre elles suit une règle locale simple et, au fil du temps, l'ensemble du groupe finit par fonctionner de manière coordonnée.",

            "iso.titulo" : "Isometric World",
            "iso.alt" : "Exécution d'Isometric World",
            "iso.desc" : 'Prototype de jeu isométrique en 2D <br><b>Catégorie :</b> Prototype <br><b>Niveau : </b> 5 (13 tests, version reproductible) <br><b>Alignement :</b> Neutre et modulaire <br><b>Compétences :</b> Génération procédurale, automate fini à 8 directions, conversion ascendante de résolution<br><b>Point faible :</b> Ennemis (pas encore implémentés)<br><small style="color: #888; font-style: italic;">— Signé : Le programmeur, techniquement responsable du chaos</small>',
            
            "portfolio.titulo": "Portfolio Web",
            "portfolio.alt": "Il n'y a rien à voir ici",
            "portfolio.desc": "Mon portfolio, conçu de zéro avec <strong>HTML, CSS et JavaScript purs</strong> — sans frameworks, sans étape de build. Il inclut un thème clair/sombre persisté, un menu mobile accessible, des animations via <code>IntersectionObserver</code>, un effet de machine à écrire et la prise en charge de trois langues (PT/EN/FR).",

            "exp.titulo": "Expérience et formation",
            "exp.1": `<time>2021–2026   <span class='tipo'>Formation</span> </time> <strong>${linkExterno(LINKS.pucrsCurso, "Génie informatique")}</strong>, ${linkExterno(LINKS.pucrs, "PUCRS")}.`,
            "exp.2": `<time>2022–2023   <span class='tipo'>Initiation à la recherche</span></time> <strong>Bourse d'initiation à la recherche</strong>, PUCRS/FAPERGS, sept–août. Prototypage sur FPGA d'accélérateurs matériels.`,
            "exp.3": `<time>2023        <span class='tipo'>Prix</span>      </time> <strong>${linkExterno(LINKS.ieee, "Lauréat mondial")}</strong>, IEEE CAS Student Design Competition, projet Heimlich.`,
            "exp.4": `<time>2023        <span class='tipo'>Tuteur</span>    </time> <strong>Tuteur bénévole</strong>, PUCRS, août–oct. Programmation orientée objet pour les cursus d'ingénierie informatique et de sciences de l'informatique.`,
            "exp.5": `<time>2023–2024   <span class='tipo'>Stage</span>     </time> <strong>Stage de développement</strong>, PUCRS Datacom, oct–août. Gestion et supervision de réseaux.`,
            "exp.6": `<time>2024–2026   <span class='tipo'>Formation</span> </time> <strong>Double diplôme BRAFITEC</strong>, ${linkExterno(LINKS.polytech, "Polytech Montpellier")}, ${linkExterno(LINKS.mea, "Microélectronique et Automatique")}.`,
            "exp.7": `<time>2025        <span class='tipo'>Stage</span>     </time> <strong>Stage de recherche</strong>, LIRMM, Montpellier, avr–juil. Outil d'analyse de l'impact environnemental des logiciels.`,
            "exp.8": `<time>2026        <span class='tipo'>Stage</span>     </time> <strong>Stage en R&amp;D sur les systèmes embarqués</strong>, ADVEEZ, févr–août. Capteur de charge par induction.`,

            "rodape.humor": "Pendant mon temps libre, je mène une analyse informelle mais précise d'événements notables et de relations interpersonnelles, communément appelée commérage. Pendant mes heures de travail, je fais de l'ingénierie.",
            
            "contato.titulo": "Contact",
            "contato.curriculo": "Consultez mon CV",
            "contato.texto": "Retrouvez-moi sur"
       }
   };

   let idiomaAtual = IDIOMA_PADRAO;
   
   function detectarIdioma() {
       try {
           const salvo = localStorage.getItem("idioma");
           if (IDIOMAS_SUPORTADOS.includes(salvo)) return salvo;
       } catch (e) {}
   
       return IDIOMA_PADRAO;
   }
   
   function traduzir(chave) {
       const atual = TRADUCOES[idiomaAtual] || {};
       return atual[chave] || TRADUCOES[IDIOMA_PADRAO][chave] || chave;
   }
   
   function aplicarTraducoes() {
       document.documentElement.lang = LANG_HTML[idiomaAtual];
   
       document.querySelectorAll("[data-i18n]").forEach(function (el) {
           el.textContent = traduzir(el.dataset.i18n);
       });
   
       // Conteúdo estático do próprio projeto (não vem do usuário)
       document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
           el.innerHTML = traduzir(el.dataset.i18nHtml);
       });
   
       document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
           el.alt = traduzir(el.dataset.i18nAlt);
       });
   
       document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
           el.setAttribute("aria-label", traduzir(el.dataset.i18nAria));
       });

       // Troca de currículos de acordo com o idioma
       document.querySelectorAll("[data-cv]").forEach(function (el){
            el.href = CURRICULOS[idiomaAtual];
       });
   
       document.title = traduzir("titulo");
       const meta = document.querySelector('meta[name="description"]');
       if (meta) meta.setAttribute("content", traduzir("descricao"));
   
       document.querySelectorAll(".idioma-btn").forEach(function (btn) {
           const ativo = btn.dataset.idioma === idiomaAtual;
           btn.classList.toggle("ativo", ativo);
           btn.setAttribute("aria-pressed", ativo);
       });
   }
   
   function definirIdioma(lang) {
       if (!IDIOMAS_SUPORTADOS.includes(lang)) return;
       idiomaAtual = lang;
       try { localStorage.setItem("idioma", lang); } catch (e) {}
       aplicarTraducoes();
       document.dispatchEvent(new CustomEvent("idiomaAlterado", { detail: lang }));
   }
   
   document.addEventListener("DOMContentLoaded", function () {
       idiomaAtual = detectarIdioma();
       aplicarTraducoes();
   
       document.querySelectorAll(".idioma-btn").forEach(function (btn) {
           btn.addEventListener("click", function () {
               definirIdioma(btn.dataset.idioma);
           });
       });
   });

    function linkExterno(url, texto) {
        return "<a href='" + url + "' target='_blank' rel='noopener noreferrer'>" + texto + "</a>";
    }