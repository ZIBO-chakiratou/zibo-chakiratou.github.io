
// =====================================
// FILTRAGE DES PROJETS
// =====================================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Retirer la classe active

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activer le bouton sélectionné

        button.classList.add("active");

        const filter = button.dataset.filter;

        // Afficher les projets correspondants

        projectCards.forEach(card => {

            const categories =
                card.dataset.category.split(" ");

            if (
                filter === "all" ||
                categories.includes(filter)
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});

// =====================================
// INDICATEURS INTERACTIFS
// =====================================

const statButtons =
    document.querySelectorAll(".stat-item");

const statDetails =
    document.querySelectorAll(".stat-detail");

statButtons.forEach(button => {

    button.addEventListener("click", () => {

        const targetId = button.dataset.target;

        const target =
            document.getElementById(targetId);

        if (!target) return;

        const isOpen = !target.hidden;

        // Fermer tous les panneaux

        statDetails.forEach(detail => {
            detail.hidden = true;
        });

        // Désactiver tous les boutons

        statButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-expanded", "false");
        });

        // Ouvrir le panneau sélectionné

        if (!isOpen) {

            target.hidden = false;

            button.classList.add("active");

            button.setAttribute(
                "aria-expanded", "true"
            );

        }

    });

});


// =====================================
// ONGLETS DU PARCOURS
// =====================================

const parcoursTabs =
    document.querySelectorAll(".parcours-tab");

const parcoursPanels =
    document.querySelectorAll(".parcours-panel");

parcoursTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        const targetPanel =
            document.getElementById(tab.dataset.panel);

        if (!targetPanel) return;

        // Désactiver tous les onglets

        parcoursTabs.forEach(item => {

            item.classList.remove("active");

            item.setAttribute(
                "aria-pressed",
                "false"
            );

        });

        // Masquer tous les panneaux

        parcoursPanels.forEach(panel => {

            panel.hidden = true;

        });

        // Activer l'onglet sélectionné

        tab.classList.add("active");

        tab.setAttribute(
            "aria-pressed",
            "true"
        );

        // Afficher le contenu correspondant

        targetPanel.hidden = false;

    });

});


// =====================================
// BASE DE DONNEES DES CERTIFICATIONS
// =====================================

const certificationsData = [

    {
        titre: "Analyse énergétique, faisabilité technico-économique et évaluation de performance des projets énergétiques",
        titre_en: "Energy Analysis, Techno-Economic Feasibility and Performance Assessment of Energy Projects",
        organisme: "Banque mondiale & P2AE",
        organisme_en: "World Bank & P2AE",
        date: "2026",
        categorie: "energie",
        domaine: "Énergie",
        domaine_en: "Energy"
    },

    {
        titre: "Système d'information géographique 1",
        titre_en: "Geographic Information Systems 1",
        organisme: "EPFL",
        date: "2024",
        categorie: "sig",
        domaine: "SIG",
        domaine_en: "GIS"
    },

    {
        titre: "Système d'information géographique 2",
        titre_en: "Geographic Information Systems 2",
        organisme: "EPFL",
        date: "2024",
        categorie: "sig",
        domaine: "SIG",
        domaine_en: "GIS"
    },

    {
        titre: "Gestion de projets de développement",
        titre_en: "Development Project Management",
        organisme: "BID",
        organisme_en: "IDB",
        date: "2025",
        categorie: "gestion",
        domaine: "Gestion de projets",
        domaine_en: "Project Management"
    },

    {
        titre: "Machine Learning",
        titre_en: "Machine Learning",
        organisme: "OPENCLASSROOMS",
        date: "2025",
        categorie: "digital",
        domaine: "Intelligence artificielle",
        domaine_en: "Artificial Intelligence"
    },

    {
        titre: "Deep Learning",
        titre_en: "Deep Learning",
        organisme: "OPENCLASSROOMS",
        date: "2025",
        categorie: "digital",
        domaine: "Intelligence artificielle",
        domaine_en: "Artificial Intelligence"
    },

    {
        titre: "Langage Python",
        titre_en: "Python Programming",
        organisme: "OPENCLASSROOMS",
        date: "2025",
        categorie: "digital",
        domaine: "Programmation",
        domaine_en: "Programming"
    },

    {
        titre: "Initiation à l'intelligence artificielle",
        titre_en: "Introduction to Artificial Intelligence",
        organisme: "OPENCLASSROOMS",
        date: "2025",
        categorie: "digital",
        domaine: "Intelligence artificielle",
        domaine_en: "Artificial Intelligence"
    },

    {
        titre: "Code avec Git et GitHub",
        titre_en: "Coding with Git and GitHub",
        organisme: "OPENCLASSROOMS",
        date: "2025",
        categorie: "digital",
        domaine: "Développement informatique",
        domaine_en: "Software Development"
    },

    {
        titre: "ChatGPT",
        titre_en: "ChatGPT",
        organisme: "OPENCLASSROOMS",
        date: "2025",
        categorie: "digital",
        domaine: "Intelligence artificielle",
        domaine_en: "Artificial Intelligence"
    },

    {
        titre: "Apprentissage avec IA",
        titre_en: "Learning with AI",
        organisme: "OPENCLASSROOMS",
        date: "2025",
        categorie: "digital",
        domaine: "Intelligence artificielle",
        domaine_en: "Artificial Intelligence"
    },

    {
        titre: "Intégrez l'IA",
        titre_en: "Integrating Artificial Intelligence",
        organisme: "OPENCLASSROOMS",
        date: "2025",
        categorie: "digital",
        domaine: "Intelligence artificielle",
        domaine_en: "Artificial Intelligence"
    },

    {
        titre: "Cadre environnemental et social",
        titre_en: "Environmental and Social Framework",
        organisme: "Banque mondiale",
        organisme_en: "World Bank",
        date: "2025",
        categorie: "gestion",
        domaine: "Environnement et développement",
        domaine_en: "Environment and Development"
    },

    {
        titre: "Maîtrisez les fondamentaux d'excel",
        titre_en: "Mastering Excel Fundamentals",
        organisme: "OPENCLASSROOMS",
        date: "2025",
        categorie: "digital",
        domaine: "Excel",
        domaine_en: "Excel"
    }

];

// =====================================
// AFFICHAGE DES CERTIFICATIONS
// =====================================

const certGrid =
    document.getElementById("certifications-grid");

function afficherCertifications(filtre = "all") {

    if (!certGrid) return;

    // Récupérer la langue actuelle du portfolio

    const langue = document.documentElement.lang;

    const anglais = langue === "en";

    certGrid.innerHTML = "";

    // Filtrer les certifications

    const certificatsFiltres =
        certificationsData.filter(certificat =>

            filtre === "all" ||
            certificat.categorie === filtre

        );

    // Générer les cartes

    certificatsFiltres.forEach(certificat => {

        const titre = anglais
            ? certificat.titre_en || certificat.titre
            : certificat.titre;

        const domaine = anglais
            ? certificat.domaine_en || certificat.domaine
            : certificat.domaine;

        const organisme = anglais
            ? certificat.organisme_en || certificat.organisme
            : certificat.organisme;

        certGrid.innerHTML += `

            <article class="cert-card">

                <div class="cert-header">

                    <div class="cert-icons">

                        <i class="fa-solid fa-award"></i>

                    </div>

                    <span class="cert-category">
                        ${domaine}
                    </span>

                </div>

                <div class="cert-body">

                    <h3>${titre}</h3>

                    <div class="cert-info">

                        <i class="fa-solid fa-building"></i>

                        ${organisme}

                    </div>

                    <div class="cert-info">

                        <i class="fa-solid fa-calendar-days"></i>

                        ${certificat.date}

                    </div>

                </div>

            </article>

        `;

    });

}


// =====================================
// FILTRAGE DES CERTIFICATIONS
// =====================================

const certFilters =
    document.querySelectorAll(".cert-filter");

certFilters.forEach(button => {

    button.addEventListener("click", () => {

        certFilters.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        afficherCertifications(
            button.dataset.filter
        );

    });

});


// AFFICHAGE INITIAL

afficherCertifications();

// =====================================
// MENU HAMBURGER MOBILE
// =====================================

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    const menuIcon = menuToggle.querySelector("i");

    function fermerMenu() {

        navLinks.classList.remove("active");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");

    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuIcon.classList.toggle("fa-bars", !isOpen);
        menuIcon.classList.toggle("fa-xmark", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

    });

    // Fermer le menu après avoir cliqué sur un lien

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", fermerMenu);

    });

    // Fermer le menu avec la touche Échap

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            fermerMenu();
        }

    });

    // Réinitialiser le menu sur ordinateur

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            fermerMenu();
        }

    });

}


