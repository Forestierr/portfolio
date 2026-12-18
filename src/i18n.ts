import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

const resources = {
	en: {
		translation: {
			nav: {
				home: "[Home]",
				projects: "[Projects]",
				blog: "[Blog]",
				terminal: "[Terminal]",
				admin: "[Admin]",
				contact: "[Contact]",
			},
			seo: {
				site_name: "Robin Forestier",
				default_title: "Embedded Systems & Software Developer",
				default_description:
					"Portfolio of Robin Forestier, Swiss software developer specialized in embedded systems, C/C++, VHDL, and microcontrollers.",
				home_title: "Home",
				projects_title: "Projects",
				blog_title: "Blog",
				admin_title: "Admin",
				error_404_title: "Page Not Found",
				error_500_title: "Internal Server Error",
			},
			home: {
				hero_title_1: "Robin Forestier",
				hero_title_2: "Embedded Systems Developer",
				bio: "Currently pursuing a Bachelor's in Computer Science (Embedded Systems) in Switzerland, with a CFC in Electronics. Passionate about hardware-software interfaces, microcontrollers, Linux drivers, and low-level programming in C/C++.",
				cv_btn: "Download_CV.pdf",
				contact_btn: "Contact_Me",
				cat_skills: "cat skills.json",
				skill_hw: "Hardware & Systems",
				skill_lang: "Languages",
				skill_tools: "Tools & Env",
				featured_projects_cmd: "ls -t ./projects | head -n 4",
				view_all_projects: "View all projects",
				recent_blog_cmd: "ls -t ./blog | head -n 3",
				view_all_blog: "Read all articles",
				quote:
					'"Simplicity is the ultimate sophistication." — Leonardo da Vinci',
			},
			contact: {
				title: "[Contact_Me]",
				cmd: "./contact.sh",
				intro:
					"Looking for an embedded systems developer or simply want to chat? Send me a signal. I'm always open to new opportunities and interesting technical discussions.",
			},
			common: {
				loading: "Loading_Data...",
				searching: "Searching_Articles...",
				read_more: "READ_MORE",
				back: "BACK",
				save: "SAVE",
				delete: "DELETE",
				cancel: "CANCEL",
				edit: "EDIT",
			},
			terminal: {
				welcome: "Welcome to DEV_TERMINAL v3.2.1",
				help_hint: 'Type "help" to see available commands.',
				features:
					"Supports: [UP/DOWN] History, [TAB] Autocomplete, [LANG] switch",
				lang_switched: "Language switched to English",
				moon_1: "NEW MOON",
				moon_2: "WAXING CRESCENT",
				moon_3: "FIRST QUARTER",
				moon_4: "WAXING GIBBOUS",
				moon_5: "FULL MOON",
				moon_6: "WANING GIBBOUS",
				moon_7: "LAST QUARTER",
				moon_8: "WANING CRESCENT",
			},
			admin: {
				dashboard: "ADMIN_DASHBOARD",
				login: "login --admin",
				password: "Enter_Password:",
				projects: "Projects",
				blog: "Blog",
				draft: "Mark_as_Draft",
				featured: "Pin_on_Home",
				translate: "Translate to EN",
				correct: "Correct (FR)",
			},
			projects: {
				filter_placeholder: "Filter_projects...",
				more_indexing: "More projects are available on GitHub...",
				view_all_github: "View all on GitHub",
				read_article: "Read Article",
				live_demo: "Live Demo",
				source_code: "GitHub",
				no_results: "No projects matched your filter.",
			},
			blog: {
				search_placeholder: "Search_articles...",
				all_tags: "ALL",
				rss_feed: "RSS",
				related_project: "Project Sheet",
				source_code: "GitHub",
				live_site: "Live Site",
				no_results: "No articles matched your search.",
			},
		},
	},
	fr: {
		translation: {
			nav: {
				home: "[Accueil]",
				projects: "[Projets]",
				blog: "[Blog]",
				terminal: "[Terminal]",
				admin: "[Admin]",
				contact: "[Contact]",
			},
			seo: {
				site_name: "Robin Forestier",
				default_title: "Développeur Systèmes Embarqués",
				default_description:
					"Portfolio de Robin Forestier, développeur suisse spécialisé en systèmes embarqués, C/C++, VHDL, et microcontrôleurs.",
				home_title: "Accueil",
				projects_title: "Projets",
				blog_title: "Blog",
				admin_title: "Admin",
				error_404_title: "Page Introuvable",
				error_500_title: "Erreur Serveur",
			},
			home: {
				hero_title_1: "Robin Forestier",
				hero_title_2: "Développeur Systèmes Embarqués",
				bio: "Actuellement en Bachelor d'Informatique (spécialisation Systèmes Embarqués) en Suisse, après l'obtention d'un CFC en Électronique. Passionné par l'interface matériel-logiciel, les microcontrôleurs, les drivers Linux et la programmation bas niveau en C/C++.",
				cv_btn: "Telecharger_CV.pdf",
				contact_btn: "Me_Contacter",
				cat_skills: "cat competences.json",
				skill_hw: "Matériel & Systèmes",
				skill_lang: "Langages",
				skill_tools: "Outils & Env",
				featured_projects_cmd: "ls -t ./projects | head -n 4",
				view_all_projects: "Voir tous les projets",
				recent_blog_cmd: "ls -t ./blog | head -n 3",
				view_all_blog: "Lire tous les articles",
				quote:
					'"La simplicité est la sophistication suprême." — Léonard de Vinci',
			},
			contact: {
				title: "[Me_Contacter]",
				cmd: "./contact.sh",
				intro:
					"Vous cherchez un développeur en systèmes embarqués ou vous souhaitez simplement discuter ? Envoyez-moi un signal. Je suis toujours ouvert aux nouvelles opportunités et aux discussions techniques.",
			},
			common: {
				loading: "Chargement_Données...",
				searching: "Recherche_Articles...",
				read_more: "LIRE_PLUS",
				back: "RETOUR",
				save: "SAUVEGARDER",
				delete: "SUPPRIMER",
				cancel: "ANNULER",
				edit: "ÉDITER",
			},
			terminal: {
				welcome: "Bienvenue sur DEV_TERMINAL v3.1.0",
				help_hint: 'Tapez "help" pour voir les commandes.',
				features:
					"Supporte: [HAUT/BAS] Historique, [TAB] Auto-complétion, [LANG] changement",
				lang_switched: "Langue changée en Français",
				moon_1: "NOUVELLE LUNE",
				moon_2: "CROISSANT",
				moon_3: "PREMIER QUART",
				moon_4: "LUNE GIBBEUSE CROISSANTE",
				moon_5: "PLEINE LUNE",
				moon_6: "LUNE GIBBEUSE DÉCROISSANTE",
				moon_7: "DERNIER QUART",
				moon_8: "CROISSANT DÉCROISSANT",
			},
			admin: {
				dashboard: "TABLEAU_DE_BORD_ADMIN",
				login: "connexion --admin",
				password: "Entrez_le_mot_de_passe :",
				projects: "Projets",
				blog: "Blog",
				draft: "Marquer_comme_Brouillon",
				featured: "Épingler_sur_Accueil",
				translate: "Traduire en EN",
				correct: "Corriger (FR)",
			},
			projects: {
				filter_placeholder: "Filtrer_projets...",
				more_indexing: "D'autres projets sont disponibles sur GitHub...",
				view_all_github: "Tout voir sur GitHub",
				read_article: "Lire l'article",
				live_demo: "Démo Live",
				source_code: "GitHub",
				no_results: "Aucun projet ne correspond à votre recherche.",
			},
			blog: {
				search_placeholder: "Rechercher_articles...",
				all_tags: "TOUS",
				rss_feed: "RSS",
				related_project: "Fiche projet",
				source_code: "GitHub",
				live_site: "Site live",
				no_results: "Aucun article ne correspond à votre recherche.",
			},
		},
	},
};

i18n
	.use(LanguageDetector)
	.use(initReactI18next)
	.init({
		resources,
		fallbackLng: "fr",
		interpolation: {
			escapeValue: false,
		},
	});

export default i18n;
