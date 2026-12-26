/* ============================================
   SISTEMA DE IDIOMAS: pt | en | fr
   ============================================ */

   const IDIOMAS_SUPORTADOS = ["pt", "en", "fr"];
   const IDIOMA_PADRAO = "pt";
   const LANG_HTML = { pt: "pt-BR", en: "en", fr: "fr" };
   const CURRICULOS = {
    pt: "assets/curriculo/Curriculum_Vitae-PT.pdf",
    en: "assets/curriculo/Curriculum_Vitae-EN.pdf",
    fr: "assets/curriculo/Curriculum_Vitae-FR.pdf"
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
           "atualizado": "Última modificação no projeto em",
           "projetos.ver": "Ver no GitHub",
           "status.evolucao": "Em desenvolvimento",
           "status.concluido": "Projeto concluído",
           "m3d.alt": "KUKA LBR4+ desenhando um círculo",
           "m3d.desc": "Modelagem cinemática e controle de um KUKA LBR4+ (7 eixos) em Octave. Inclui cinemática direta/inversa, Jacobiano e integração em tempo real com o CoppeliaSim.",
           "m3d.tag_erro": "Erro < 1 mm (validação)", 
           "ep.alt": "Placas micro:bit sendo sincronizadas",
           "ep.desc": "Um pequeno enxame de placas BBC micro:bit v2 sem líder. Cada uma segue uma regra local simples, e, com o tempo, o grupo inteiro acaba trabalhando em conjunto.",
           "iso.desc": 'Protótipo de jogo isométrico 2D <br><b>Classe:</b> Protótipo <br><b>Nível:</b> 5 (13 testes, build reproduzível) <br><b>Alinhamento:</b> Neutro e Modular <br><b>Habilidades:</b> Geração Procedural, FSM de 8 Direções, Upcast de Resolução<br><b>Fraqueza:</b> Inimigos (ainda não implementados)<br><small style="color: #888; font-style: italic;">— Assinado: O Programador, responsável técnico pelo caos</small>',
           "heimlich.titulo": "Projeto Heimlich",
           "heimlich.alt": "Protótipo do dispositivo de auxílio à manobra de Heimlich",
           "heimlich.desc": "Protótipo eletrônico de baixo custo que orienta a aplicação da manobra de Heimlich, com sensor de força, Arduino e áudios de orientação. Projeto de design estudantil da PUCRS, desenvolvido por uma equipe de cinco integrantes. Responsável pela modelagem e impressão 3D do protótipo.",
           "heimlich.premio": "Projeto vencedor mundial no IEEE CAS Student Design Competition (ISCAS 2023).",
           "heimlich.ieee": "Página oficial da IEEE CAS",
           "projetos.relatorio": "Ver relatório (PDF)",
           "exp.titulo": "Experiência",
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
           "sobre.texto": "Computer Engineer with a degree from PUCRS, holding a dual degree in Microelectronics and Automation from Polytech Montpellier through the BRAFITEC (Brasil France Ingénieur Technologie) program. Specializes in robotics, embedded systems, and 3D modeling, from firmware to simulation.",
           "sobre.habilidades": "Skills",
           "sobre.limpar-filtros": "Clean filter",
           "filtro.contador": "{n} of {total} projects",
           "projetos.titulo": "My Projects",
           "atualizado": "Last modification to the project on",
           "projetos.ver": "View on GitHub",
           "status.evolucao": "In development",
           "status.concluido": "Project completed",
           "m3d.alt": "KUKA LBR4+ drawing a circle",
           "m3d.desc": "Kinematic modeling and control of a KUKA LBR4+ (7 axes) in Octave. Includes forward/inverse kinematics, the Jacobian and real-time integration with CoppeliaSim.",
           "m3d.tag_erro": "Error < 1 mm (validation)",
           "ep.alt": "Synchronized micro:bit boards",
           "ep.desc": "A small leaderless swarm of BBC micro:bit v2 boards. Each one follows a simple local rule, and over time the whole group ends up working together.",
           "iso.desc": '2D isometric game prototype <br><b>Class:</b> Prototype <br><b>Level:</b> 5 (13 tests, reproducible build) <br><b>Alignment:</b> Neutral and Modular <br><b>Skills:</b> Procedural generation, 8-direction FSM, Resolution upcast<br><b>Weakness:</b> Enemies (not yet implemented)<br><small style="color: #888; font-style: italic;">— Signed: The Programmer, technical lead of the chaos</small>',
           "heimlich.titulo": "Heimlich Project",
           "heimlich.alt": "Prototype of the device assisting the Heimlich maneuver",
           "heimlich.desc": "Low-cost electronic prototype that guides the application of the Heimlich maneuver, with a force sensor, an Arduino and voice cues. Student design project from PUCRS, developed by a five-member team. Responsible for the 3D modeling and 3D printing of the prototype.",
           "heimlich.premio": "World-winning project, IEEE CAS Student Design Competition (ISCAS 2023).",
           "heimlich.ieee": "Official IEEE CAS page",
           "projetos.relatorio": "View report (PDF)",
           "exp.titulo": "Experience",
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
           "atualizado": "Dernière modification apportée au projet le",
           "projetos.ver": "Voir sur GitHub",
           "status.evolucao": "En cours de développement",
           "status.concluido": "Projet terminé",
           "m3d.alt": "KUKA LBR4+ dessinant un cercle",
           "m3d.desc": "Modélisation cinématique et commande d'un KUKA LBR4+ (7 axes) sous Octave. Comprend la cinématique directe/inverse, le Jacobien et l'intégration en temps réel avec CoppeliaSim.",
           "m3d.tag_erro": "Erreur < 1 mm (validation)", 
           "ep.alt": "Cartes micro:bit synchronisées",
           "ep.desc": "Un petit essaim sans chef de cartes BBC micro:bit v2. Chacune suit une règle locale simple et, avec le temps, le groupe entier finit par travailler ensemble.",
           "iso.desc": 'Prototype de jeu isométrique 2D <br><b>Classe :</b> Prototype <br><b>Niveau :</b> 5 (13 tests, build reproductible) <br><b>Alignement :</b> Neutre et Modulaire <br><b>Compétences :</b> Génération procédurale, FSM à 8 directions, Upcast de résolution<br><b>Faiblesse :</b> Ennemis (pas encore implémentés)<br><small style="color: #888; font-style: italic;">— Signé : Le Programmeur, responsable technique du chaos</small>',
           "heimlich.titulo": "Projet Heimlich",
           "heimlich.alt": "Prototype du dispositif d'aide à la manœuvre de Heimlich",
           "heimlich.desc": "Prototype électronique à faible coût qui guide la réalisation de la manœuvre de Heimlich, avec un capteur de force, un Arduino et des indications sonores. Projet d'études de la PUCRS, réalisé par une équipe de cinq membres. Responsable de la modélisation et de l'impression 3D du prototype.",
           "heimlich.premio": "Projet lauréat au niveau mondial, IEEE CAS Student Design Competition (ISCAS 2023).",
           "heimlich.ieee": "Page officielle de l'IEEE CAS",
           "projetos.relatorio": "Voir le rapport (PDF)",
           "exp.titulo": "Expérience",
           "rodape.humor": "Pendant mon temps libre, je mène une analyse informelle mais précise d'événements notables et de relations interpersonnelles, communément appelée commérage. Pendant mes heures de travail, je fais de l'ingénierie.",
           "contato.titulo": "Contact",
           "cantato.curriculo": "Consultez mon CV",
           "contato.texto": "Retrouvez-moi sur"
       }
   };

   let idiomaAtual = IDIOMA_PADRAO;
   
   function detectarIdioma() {
       try {
           const salvo = localStorage.getItem("idioma");
           if (IDIOMAS_SUPORTADOS.includes(salvo)) return salvo;
       } catch (e) {}
   
       const navegador = (navigator.language || IDIOMA_PADRAO).slice(0, 2).toLowerCase();
       return IDIOMAS_SUPORTADOS.includes(navegador) ? navegador : IDIOMA_PADRAO;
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