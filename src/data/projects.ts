export type { Project } from "../types";

import type { Project } from "../types";

export const projects: Project[] = [
	{
		id: "slope",
		title: "Slope — Capteur de ski télémétrique",
		description:
			"Capteur de mouvement open source (ESP32-C3 + IMU 416 Hz + baromètre BMP390) pour analyser angle de carre 3D, carving vs dérapage et coaching mobile BLE.",
		tags: ["ESP32", "Systèmes Embarqués", "BLE", "Flutter", "DSP"],
		link: "",
		repo: "https://github.com/Forestierr/slope",
		blogSlug: "slope-capteur-ski-esp32-imu-416hz",
		date: "2026-12",
	},
	{
		id: "magic-sand",
		title: "Magic Sand v2",
		description:
			"Réécriture moderne et multiplateforme en Rust du bac à sable topographique en réalité augmentée (Kinect Xbox 360 + vidéoprojecteur WebGL2 à 60 FPS).",
		tags: [
			"Rust",
			"Kinect",
			"Réalité Augmentée",
			"WebGL2",
			"Vision par ordinateur",
		],
		link: "",
		repo: "https://github.com/Forestierr/magic-sand",
		blogSlug: "magic-sand-rust-kinect-projecteur",
		date: "2026-12",
	},
	{
		id: "bibliotheque",
		title: "Livres en Classe",
		description:
			"Application web et PWA en production (Flask + Docker) pour aider les enseignants à gérer leur bibliothèque de classe : scan ISBN, prêts et imprimables FR/EN/DE.",
		tags: ["Flask", "Python", "Docker", "Web", "Éducation"],
		link: "https://livresenclasse.com",
		repo: "https://github.com/Forestierr/Bibliotheque-Flask",
		blogSlug: "du-neuf-pour-livres-en-classe",
		date: "2026-10",
	},
	{
		id: "mk4",
		title: "mk4",
		description:
			"Extension VS Code combinant la portabilité du Markdown standard avec le moteur typographique vectoriel de Typst via des annotations légères.",
		tags: ["TypeScript", "VS Code", "Markdown", "Typst", "Outillage"],
		link: "https://marketplace.visualstudio.com/items?itemName=rob1forest.mk4",
		repo: "https://github.com/Forestierr/mk4",
		blogSlug: "mk4-markdown-typst-extension-vscode",
		date: "2026-08",
	},
	{
		id: "podium",
		title: "Podium",
		description:
			"Plateforme temps réel de notation et suivi en direct pour les compétitions de gymnastique aux agrès (FSG / GymVaud) sous Next.js 15 et Convex.",
		tags: ["Next.js", "Convex", "TypeScript", "Docker", "Sport"],
		link: "https://podium.rob1forest.com",
		repo: "https://github.com/Forestierr/podium",
		blogSlug: "podium-coulisses-techniques-nextjs-convex",
		date: "2026-06",
	},
	{
		id: "genius-square-solver",
		title: "Genius-Square Solver",
		description:
			"Solveur interactif en Python pour le jeu Genius Square combinant Pygame, backtracking multi-niveaux et programmation linéaire PuLP.",
		tags: ["Python", "Pygame", "PuLP", "Algorithmique"],
		link: "",
		repo: "https://github.com/Forestierr/Genius-square",
		date: "2025-07",
	},
	{
		id: "portfolio",
		title: "Portfolio V2",
		description:
			"Site web personnel au style terminal monochrome (React, TypeScript, Express, Docker) avec shell interactif et back-office bilingue.",
		tags: ["React", "TypeScript", "Express", "Docker", "Web"],
		link: "https://rob1forest.com",
		repo: "https://github.com/Forestierr/portfolio",
		date: "2026-08",
	},
	{
		id: "light-trainer",
		title: "Light Trainer",
		description:
			"Plots lumineux sans fil (XIAO ESP32-C3, ESP-NOW 2.4 GHz, télémètre laser VL53L0X et PCB KiCad) pour l'entraînement des réflexes sportifs.",
		tags: ["ESP32", "ESP-NOW", "Électronique", "Systèmes Embarqués", "Sport"],
		link: "",
		repo: "https://github.com/Forestierr/Light_trainer",
		blogSlug: "light-trainer-sport",
		date: "2024-02",
	},
	{
		id: "love-box",
		title: "Love Box",
		description:
			"Boîte connectée IoT permettant d'envoyer et de recevoir des dessins et des photos pour garder le contact avec ses proches.",
		tags: ["IoT", "Matériel", "Systèmes Embarqués"],
		link: "",
		blogSlug: "creation-de-la-love-box",
		date: "2023-11",
	},
	{
		id: "tpi-knx",
		title: "TPI: Contrôle de Lumière KNX",
		description:
			"Travail de fin d'apprentissage : système de contrôle d'éclairage KNX avec détection de présence par caméra OpenCV et interface web Flask.",
		tags: ["KNX", "Python", "OpenCV", "Domotique", "Web"],
		link: "",
		repo: "https://github.com/Forestierr/TPI-Controle-lumieres-knx",
		blogSlug: "tpi-controle-lumiere-knx",
		date: "2023-06",
	},
];
