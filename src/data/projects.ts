export interface Project {
	id: string;
	title: string;
	description: string;
	tags: string[];
	link: string;
	repo?: string;
	date: string;
	isDraft?: boolean;
}

export const projects: Project[] = [
	{
		id: "tpi-knx",
		title: "TPI: Contrôle de Lumière KNX",
		description:
			"Travail de fin d'apprentissage. Système de contrôle d'éclairage KNX avec automatisation par détection de présence et interface web pour la gestion des horaires.",
		tags: ["KNX", "Domotique", "Web", "Automatisation"],
		link: "#",
		date: "2023",
	},
	{
		id: "light-trainer",
		title: "Light Trainer",
		description:
			"Système de lumière d'entraînement conçu pour améliorer les réflexes et la réactivité des sportifs.",
		tags: ["Électronique", "Systèmes Embarqués", "Sport"],
		link: "#",
		date: "2024",
	},
	{
		id: "podium",
		title: "Podium",
		description:
			"Application de notation et de suivi des scores spécialement conçue pour les compétitions d'agrès.",
		tags: ["Développement Logiciel", "Application", "Sport"],
		link: "#",
		date: "2024",
	},
	{
		id: "love-box",
		title: "Love Box",
		description:
			"Boîte connectée permettant d'envoyer et de recevoir des dessins et des photos pour garder le contact avec ses proches.",
		tags: ["IoT", "Hardware", "Systèmes Embarqués"],
		link: "#",
		date: "2023",
	},
	{
		id: "bibliotheque",
		title: "Bibliothèque",
		description:
			"Application de gestion de bibliothèque simplifiée, pensée pour aider les professeurs d'école à gérer leurs livres.",
		tags: ["Web", "Application", "Éducation"],
		link: "#",
		date: "2023",
	},
	{
		id: "genius-square-solver",
		title: "Genius-Square Solver",
		description:
			"Algorithme de résolution pour le jeu de réflexion Genius-Square, capable de trouver toutes les combinaisons possibles.",
		tags: ["Algorithmique", "C/C++", "Logique"],
		link: "#",
		date: "2024",
	},
	{
		id: "portfolio",
		title: "Portfolio V2",
		description:
			"Mon site web personnel au style terminal. Développé pour mettre en valeur mes compétences en informatique et en systèmes embarqués.",
		tags: ["React", "TypeScript", "Web"],
		link: "#",
		date: "2024",
	},
];
