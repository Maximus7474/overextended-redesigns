import { Resource } from "@/types";

export default {
	id: "ox_inventory",
	name: "Ox Inventory",
	description: "Most used slot slot-based inventory with metadata.",
	githubUrl: 'https://github.com/CommunityOx/ox_inventory',
	redesigns: [
		{
			id: "maximus7474-inventory-redesign",
			name: "Inventory with Clothing Slots",
			screenshot: "/redesigns/ox_inventory/maximus7474-inventory-redesign/main_screenshot.webp",
			description: "A overhaul of the inventory with modern styling & clothing slots",
			features: [
				"Sleek modern interface design",
				"Dark theme",
				"Clothing Slots with animations",
			],
			requirements: [
				"Default requirements for ox_inventory",
				"Illenium Appearance",
			],
			installationGuide: [
				"Clone the repository from GitHub or Download latest release",
				"If cloning the repository, build the ui using Bun",
				"Download & install illenium appearance on your server",
				"Drag'n drop the illenium-appearance folder within this repository (INSTALLATION/illenium-appearance) in your illenium appearance resource",
			],
			githubUrl: "https://github.com/Maximus7474/ox_inventory_redesign",
			gallery: [
				"/redesigns/ox_inventory/maximus7474-inventory-redesign/image_1.webp",
				"/redesigns/ox_inventory/maximus7474-inventory-redesign/image_2.webp",
			],
		},
		{
			id: "samueldev-inventory-redesign",
			name: "Modern Panel Inventory",
			screenshot: "/redesigns/ox_inventory/samueldev-inventory-redesign/main_screenshot.webp",
			description: "A overhaul of the inventory with modern styling & clothing slots",
			features: [
				"Dark theme",
				"Improved display",
				"3D feeling",
				"Search functionality"
			],
			requirements: [
				"Default requirements for ox_inventory",
			],
			installationGuide: [
				"Clone the repository from GitHub or Download latest release",
				"If cloning the repository, build the ui using Bun"
			],
			githubUrl: "https://github.com/Samuels-Development/ox_inventory",
			gallery: [
				"/redesigns/ox_inventory/samueldev-inventory-redesign/image_1.webp",
				"/redesigns/ox_inventory/samueldev-inventory-redesign/image_2.webp",
			],
		},
		{
			id: "hootrosa-grid-inventory",
			name: "Grid Inventory",
			screenshot: "/redesigns/ox_inventory/hootrosa-grid-inventory/main_screenshot.webp",
			description: "A grid based inventory rework",
			flags: ['beta'],
			features: [
				"Grid based",
				"Modern design",
				"Item sorting",
				"Search functionality"
			],
			requirements: [
				"Default requirements for ox_inventory",
			],
			installationGuide: [
				"Clone the repository from GitHub or Download latest release",
				"If cloning the repository, build the ui using Bun"
			],
			githubUrl: "https://github.com/HootroSA/ox_inventory-gridstyle",
			gallery: [
				"/redesigns/ox_inventory/hootrosa-grid-inventory/image_1.webp",
				"/redesigns/ox_inventory/hootrosa-grid-inventory/image_2.webp",
				"/redesigns/ox_inventory/hootrosa-grid-inventory/image_3.webp",
			],
		},
		{
			id: "nolag-clothing-inventory",
			name: "Inventory with Clothing",
			flags: ['unmaintained'],
			screenshot: "/redesigns/ox_inventory/nolag-clothing-inventory/main_screenshot.webp",
			description: "A inventory redesign including clothing slots",
			features: [
				"Clothing",
				"Dark theme",
				"Full Screen",
			],
			requirements: [
				"Default requirements for ox_inventory",
				"Illenium Appearance"
			],
			installationGuide: [
				"Clone the repository from GitHub or Download latest release",
				"If cloning the repository, build the ui using Bun",
				"Install Illenium-Appearance",
				"Replace files in Illenium-Appearance with those in \"INSTALL/illenium-appearance\""
			],
			githubUrl: "https://github.com/NoLag-Development/ox_inventory",
			gallery: [
				"/redesigns/ox_inventory/nolag-clothing-inventory/image_1.webp",
				"/redesigns/ox_inventory/nolag-clothing-inventory/image_2.webp",
			],
		},
		{
			id: "inventory-with-rarity-inventory",
			name: "Inventory with Rarities",
			flags: ['unmaintained', 'gpl-compliant'],
			screenshot: "/redesigns/ox_inventory/inventory-with-rarity-inventory/main_screenshot.webp",
			description: "A inventory redesign with item rarity and fast slots",
			features: [
				"Rarities",
				"Dark theme",
				"Full Screen",
				"Separate Hotbar",
			],
			requirements: [
				"Default requirements for ox_inventory",
			],
			installationGuide: [
				"Clone the repository from GitHub or Download latest release",
				"If cloning the repository, build the ui using Bun",
			],
			githubUrl: "https://github.com/DemiAutomatic/ox_inv_redesign",
			gallery: [
				"/redesigns/ox_inventory/inventory-with-rarity-inventory/image_1.webp",
				"/redesigns/ox_inventory/inventory-with-rarity-inventory/image_2.webp",
			],
		},
		{
			id: "mmbaxd-inventory-redesign",
			name: "Inventory Redesign",
			screenshot: "/redesigns/ox_inventory/mmbaxd-inventory-redesign/main_screenshot.webp",
			description: "A inventory redesign with item rarity and fast slots",
			features: [
				"Custom dark theme",
				"Oswald font",
				"Full Screen",
			],
			requirements: [
				"Default requirements for ox_inventory",
			],
			installationGuide: [
				"Clone the repository from GitHub",
				"Build the ui using npm or pnpm",
			],
			githubUrl: "https://github.com/Mmbaxd/ox_Inventory",
			gallery: [
				"/redesigns/ox_inventory/mmbaxd-inventory-redesign/image_1.webp",
				"/redesigns/ox_inventory/mmbaxd-inventory-redesign/image_2.webp",
			],
		},
		{
			id: "hyperscripts-inventory-redesign",
			name: "Hyper UI Redesign",
			screenshot: "/redesigns/ox_inventory/hyperscripts-inventory-redesign/main_screenshot.webp",
			description: "A cleaner and more modern redesign of ox_inventory built to improve readability, layout, and overall user experience without changing core functionality.",
			features: [
				"Clean visuals",
				"Player status display",
				"Better UX",
				"Same functionality",
			],
			requirements: [
				"Default requirements for ox_inventory",
			],
			installationGuide: [
				"Clone the repository from GitHub",
				"Build the ui using npm or pnpm",
			],
			githubUrl: "https://github.com/ashurana01/ox_inventory-Redesign-by-HyperScripts",
			gallery: [
				"/redesigns/ox_inventory/hyperscripts-inventory-redesign/image_1.webp",
				"/redesigns/ox_inventory/hyperscripts-inventory-redesign/image_2.webp",
			],
		},
		{
			id: "jaramiyo-inventory-redesign",
			name: "Cute Cacao & Rose Inventory",
			screenshot: "/redesigns/ox_inventory/jaramiyo-inventory-redesign/main_screenshot.webp",
			description: "A cute cacao + rose rebuild: one panel, three tabs (inventory, appearance, settings)",
			flags: ['gpl-compliant', 'unsupported'],
			features: [
				"Single panel with 3 tabs (inventory, appearance, settings)",
				"Clothing slots with in-game dressing animation and toggle hair",
				"Self-contained Multi Job (ESX / Qbox), configurable via convar",
				"Live item search and live colour picker",
				"Bilingual English / Spanish from the locale files",
				"Synthesised sound effects (no audio files)",
			],
			requirements: ["Default ox_inventory requirements (ox_lib, oxmysql)"],
			installationGuide: [
				"Download or clone and rename the folder to ox_inventory",
				"Complete resource (source + compiled web/build); use it in place of your ox_inventory",
				"Optional convars: inventory:framework and inventory:jrmyMaxJobs",
			],
			githubUrl: "https://github.com/JaramiyoSM/ox_inventory-jaramiyo",
			gallery: [
				"/redesigns/ox_inventory/jaramiyo-inventory-redesign/image_1.webp",
				"/redesigns/ox_inventory/jaramiyo-inventory-redesign/image_2.webp",
				"/redesigns/ox_inventory/jaramiyo-inventory-redesign/image_3.webp",
				"/redesigns/ox_inventory/jaramiyo-inventory-redesign/image_4.webp",
			],
		},
		{
			id: "ddainusshaa-inventory-redesign",
			name: "Clean Inventory Redesign",
			screenshot: "/redesigns/ox_inventory/ddainusshaa-inventory-redesign/main_screenshot.webp",
			description: "Clean and modern design with a focus on usability and aesthetics. This redesign aims to provide a more intuitive and visually appealing inventory experience for users.",
			features: [
				"Clean and modern design",
			],
			requirements: ["Default ox_inventory requirements (ox_lib, oxmysql)"],
			installationGuide: [
				"Clone the repository from GitHub",
				"Remove the original ox_inventory resource and replace it with this one ( don't forget to save your items & images and other data from folders )",
				"Build the interface using bun or pnpm. ( cd web && bun install && bun build )",
			],
			githubUrl: "https://github.com/ddainusshaa/ox_inventory",
			gallery: [
				"/redesigns/ox_inventory/ddainusshaa-inventory-redesign/main_screenshot.webp",
			],
		},
		{
			id: "studioatleast-inventory-redesign",
			name: "Three Column Inventory",
			screenshot: "/redesigns/ox_inventory/studioatleast-inventory-redesign/thumbnail.webp",
			description: "A overhaul of the inventory with modern styling & clothing slots",
			features: [
				"Tarkov (Grid) Style",
				"Crafting & Health tabs",
				"Item Rarity",
				"Clothing as Items",
			],
			requirements: [
				"Default requirements for ox_inventory",
				"qbx_medical (optional)",
			],
			installationGuide: [
				"Clone the repository from GitHub or Download latest release",
				"Make sure the items used by the default config exist in data/items.lua",
				"Set the backpack prop models in data/utility.lua to props your server streams.",
				"Full instructions in the README"
			],
			githubUrl: "https://github.com/STUDIO-ATLEAST/ox_inventory",
			gallery: [
				"/redesigns/ox_inventory/studioatleast-inventory-redesign/crafting.webp",
				"/redesigns/ox_inventory/studioatleast-inventory-redesign/crafting-station.webp",
				"/redesigns/ox_inventory/studioatleast-inventory-redesign/health.webp",
			],
		},
		{
			id: "schirow-inventory-redesign",
			name: "Inventory with backpack system",
			screenshot: "/redesigns/ox_inventory/schirow-inventory-redesign/banner.webp",
			description: "A overhaul of the inventory with modern styling & clothing slots",
			features: [
				"Backpack system",
				"Toolbar",
				"Configurable colour",
			],
			requirements: [
				"Default requirements for ox_inventory",
			],
			installationGuide: [
				"Clone the repository from GitHub or Download latest release",
				"Add the two backpack items to your items.lua",
				"Configure the theme and backpacks in data/theme.lua and data/backpacks.lua",
				"Full instructions in the README"
			],
			githubUrl: "https://github.com/schirow/ox_inventory-redesign",
			gallery: [
				"/redesigns/ox_inventory/schirow-inventory-redesign/ingame.webp",
				"/redesigns/ox_inventory/schirow-inventory-redesign/bags.webp",
				"/redesigns/ox_inventory/schirow-inventory-redesign/toolbar.webp",
			],
		},
		{
			id: "xenzhe-inventory-redesign",
			name: "ox_inventory · Xenzhe edit",
			screenshot: "/redesigns/ox_inventory/xenzhe-inventory-redesign/showcase.webp",
			description: "A redesign focused on feel: compact, right-sided layout, drag-to-give and drag-to-drop straight into the world, and item rarity.",
			features: [
				"Ride side layout",
				"Drag to give",
				"Improved context menu",
				"Rarity",
			],
			requirements: [
				"Default requirements for ox_inventory",
			],
			installationGuide: [
				"Clone the repository from GitHub or Download latest release",
				"If cloning the repository, build the ui using Bun",
				"Configure the accent, world giving using convars listed in the readme",
				"Full instructions in the README"
			],
			githubUrl: "https://github.com/xenzhe/ox_inventory",
			gallery: [
				"/redesigns/ox_inventory/xenzhe-inventory-redesign/drag-to-give.gif",
			],
		},
		{
			id: "limescripts-inventory-rework",
			name: "Inventory Rework by Lime Scripts",
			screenshot: "/redesigns/ox_inventory/limescripts-inventory-rework/main_screenshot.webp",
			description: "A redesign focused on feel: compact, right-sided layout, drag-to-give and drag-to-drop straight into the world, and item rarity.",
			features: [
				"Ride side layout",
				"Drag to give",
				"Improved context menu",
				"Rarity",
			],
			requirements: [
				"Default requirements for ox_inventory",
			],
			installationGuide: [
				"Clone the repository from GitHub",
				"Build the ui using Bun",
				"Configure the accent, world giving using convars listed in the readme",
				"Full instructions in the README"
			],
			githubUrl: "https://github.com/Squidward97/ox_inventory-Lime-Scripts-Rework",
			gallery: [
				"/redesigns/ox_inventory/limescripts-inventory-rework/image_1.webp",
			],
		},
	]
} satisfies Resource;
