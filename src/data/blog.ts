export type { BlogPost } from "../types";

import type { BlogPost } from "../types";

export const blogPosts: BlogPost[] = [
	{
		id: "tpi-knx",
		slug: "tpi-controle-lumiere-knx",
		title: "Mon TPI : Contrôle de lumière KNX et Automatisation",
		summary:
			"Retour sur mon travail de fin d'apprentissage (TPI) alliant domotique KNX, détection de présence et interface web.",
		content: `Mon Travail Pratique Individuel (TPI) de fin d'apprentissage a été un projet complet et passionnant, regroupant tout ce que j'avais appris en électronique et en informatique.

## Le concept
Le but était de concevoir un système de contrôle d'éclairage intelligent. L'idée principale était de combiner la robustesse du standard **KNX** (très utilisé dans la domotique et l'industrie) avec des fonctionnalités d'automatisation modernes.

## Les fonctionnalités clés
1. **Interface Web (Horaire)** : Une interface web permettant de programmer des horaires d'allumage et d'extinction.
2. **Contrôleur KNX** : Le cœur du système qui gère la communication matérielle.
3. **Détection de personne** : L'automatisation des lumières via des capteurs de présence pour optimiser la consommation énergétique.

## Défis techniques
L'un des plus grands défis a été de faire communiquer l'interface web haut niveau avec le bus de terrain KNX en temps réel, tout en gérant la logique des capteurs de détection. Cela m'a permis de travailler sur toute la chaîne, du matériel (hardware) jusqu'au logiciel (software).`,
		tags: ["Embedded"],
		projectId: "tpi-knx",
		repo: "https://github.com/Forestierr/TPI-Controle-lumieres-knx",
		date: "2023-06-15",
		readTime: "1 min",
	},
	{
		id: "love-box",
		slug: "creation-de-la-love-box",
		title: "Création de la Love Box (IoT)",
		summary:
			"Comment j'ai conçu une boîte connectée pour transmettre des photos et des dessins à distance.",
		content: `Dans un monde où les messages instantanés sont devenus banals, j'ai voulu créer un objet tangible et émotionnel : la **Love Box**.

## Qu'est-ce que c'est ?
Il s'agit d'une petite boîte connectée (IoT) qui permet de recevoir des images, des dessins ou des petits messages. Quand un nouveau message arrive, un indicateur visuel (ou mécanique) prévient la personne. En ouvrant la boîte, elle découvre le dessin sur un écran.

## Conception Embarquée
Ce projet mêle plusieurs compétences :
- **Microcontrôleur** : Pour gérer la connexion Wi-Fi et l'écran.
- **Électronique** : Conception du circuit d'alimentation et gestion de l'écran.
- **Backend / API** : Un système pour envoyer les images depuis un smartphone vers la boîte.

C'est un excellent exemple de la façon dont les systèmes embarqués peuvent être utilisés pour créer des objets poétiques et connectés.`,
		tags: ["Embedded"],
		projectId: "love-box",
		date: "2023-11-10",
		readTime: "1 min",
	},
	{
		id: "light-trainer",
		slug: "light-trainer-sport",
		title: "Light Trainer : L'électronique au service du sport",
		summary:
			"Développement d'un système de lumières réactives pour améliorer les réflexes des sportifs.",
		content: `Le **Light Trainer** est un projet pensé pour les sportifs, visant à améliorer leur temps de réaction et leur agilité.

## Le principe
Le système est composé de plusieurs "plots" lumineux disposés autour du sportif. Lorsqu'une lumière s'allume, l'athlète doit l'éteindre le plus rapidement possible en passant sa main ou son pied à proximité (grâce à un capteur).

## Aspect Technique
- **Communication sans fil** : Les différents plots communiquent entre eux en **ESP-NOW (2.4 GHz)** sur **XIAO ESP32-C3** avec une latence minimale.
- **Capteurs de proximité** : Télémètre laser **VL53L0X** pour détecter l'action de l'athlète sans contact physique violent.

Voici un exemple simplifié du code d'interruption pour détecter la main du sportif sur un plot :

\`\`\`cpp
void IRAM_ATTR detectHandISR() {
    uint32_t currentTime = millis();
    // Anti-rebond (debounce) de 50ms
    if (currentTime - lastTriggerTime > 50) {
        if (isActive) {
            turnOffLight();
            sendScoreToMaster();
        }
        lastTriggerTime = currentTime;
    }
}
\`\`\`

Ce projet m'a permis d'approfondir la conception de systèmes embarqués distribués et temps réel.`,
		tags: ["Embedded"],
		projectId: "light-trainer",
		repo: "https://github.com/Forestierr/Light_trainer",
		date: "2024-02-05",
		readTime: "1 min",
	},
	{
		id: "podium",
		slug: "podium-app-agres",
		title: "Podium : Application de notation pour les agrès",
		summary:
			"Une application logicielle pour gérer les scores lors des compétitions de gymnastique aux agrès.",
		content: `Les compétitions de gymnastique aux agrès nécessitent une gestion rigoureuse des notes, souvent complexe à gérer avec de simples feuilles de papier. C'est pourquoi j'ai développé **Podium**.

## Fonctionnalités
- Saisie rapide des notes par les juges.
- Calcul automatique des classements.
- Affichage en temps réel pour le public.

Ce projet montre ma capacité à créer des applications logicielles complètes répondant à un besoin métier spécifique, en dehors de la programmation bas niveau.`,
		tags: ["Dev"],
		projectId: "podium",
		repo: "https://github.com/Forestierr/podium",
		liveUrl: "https://podium.rob1forest.com",
		date: "2024-04-20",
		readTime: "1 min",
	},
];
