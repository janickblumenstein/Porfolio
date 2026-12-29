// =============================================================================
//  SEITENTEXTE — ZWEITE EINZIGE QUELLE
//  ---------------------------------------------------------------------------
//  Alles, was auf den Seiten als Überschrift, Einleitung oder Button-Text
//  erscheint, steht hier. Damit musst du keine .astro-Datei anfassen, um Texte
//  zu ändern — dort steht nur noch Layout.
//
//  Aufteilung im Projekt:
//    src/data/cv.ts     → Fakten über dich (Werdegang, Kompetenzen, Kontakt)
//    src/data/site.ts   → Texte der Seiten (diese Datei)
//    src/content/work/  → Projekte, eine Datei je Projekt
//
//  Siehe DOKUMENTATION.md.
// =============================================================================

// -----------------------------------------------------------------------------
//  Startseite
// -----------------------------------------------------------------------------

export const home = {
	/**
	 * Der eine Satz unter deinem Namen. Bewusst getrennt von `tagline` in
	 * cv.ts: Der dortige Text ist laenger, weil er als Beschreibung fuer
	 * Google und beim Teilen in Chats dient. Hier zaehlt Kuerze — wer auf
	 * dem Telefon landet, liest hoechstens zwei Zeilen.
	 */
	intro:
		'Wirtschaftsingenieur FH, heute IT Operations Project Manager. Ich digitalisiere Prozesse in der Industrie — mit Power Platform, und mit eigenem Code, wo es sich lohnt.',

	/** Schlagworte neben dem Portrait. */
	pills: ['Power Platform', 'Operations', 'Eigenentwicklung'],

	showcase: {
		title: 'Live aus der Praxis',
		intro: 'Ausschnitte aus Anwendungen, die heute im Tagesgeschäft laufen.',
	},

	projects: {
		heading: 'Ausgewählte Projekte',
		intro: 'Im Auftrag umgesetzt — und was sie messbar gebracht haben.',
		cta: 'Alle Projekte',
	},

	sideProjects: {
		heading: 'Aus eigenem Antrieb',
		intro: 'Gebaut ohne Auftrag. Im Einsatz seit dem ersten Tag.',
		more: 'Mehr dazu',
	},

	stations: {
		heading: 'Stationen',
		intro: 'Vom Konstrukteur über den strategischen Einkauf zur Projektleitung.',
	},
};

// -----------------------------------------------------------------------------
//  Startseite — Bildstrecke
//  ---------------------------------------------------------------------------
//  Szenen OHNE `media` werden nicht angezeigt. Du kannst also Texte im Voraus
//  schreiben; sobald der Screenshot unter public/assets/showcases/ liegt und
//  hier eingetragen ist, erscheint die Szene. Gibt es keine einzige Szene mit
//  Bild, blendet sich die ganze Sektion aus.
// -----------------------------------------------------------------------------

export interface ShowcaseScene {
	title: string;
	description: string;
	/** Pfad unter /public. Ohne Angabe erscheint die Szene nicht. */
	media?: string;
	mediaType?: 'image' | 'video';
	alt?: string;
}

export const homeShowcase: ShowcaseScene[] = [
	{
		title: 'Apps unterwegs',
		description:
			'Servicetechniker dokumentieren Einsätze direkt beim Kunden — mobil. Was früher abends im Büro getippt wurde, ist jetzt vor Ort fertig.',
		media: '/assets/showcases/PZE.png',
		mediaType: 'image',
		alt: 'Startbildschirm der Mitarbeiter-App mit Stempel-Buttons und Schnellzugriffen',
	},
	{
		title: 'Workflows ohne Mailflut',
		description:
			'Anträge, Genehmigungen und Reminder laufen automatisiert über Power Automate. Statt verlorener E-Mail-Threads gibt es einen klaren Status — für Antragstellende, Vorgesetzte und das HR-Team.',
		// media: '/assets/showcases/power-automate.png',
		mediaType: 'image',
		alt: 'Power Automate Flow Designer',
	},
	{
		title: 'Daten in Bewegung',
		description:
			'Dashboards in Power BI, die nicht nur Zahlen zeigen, sondern Entscheidungen vereinfachen. Live-Daten aus SAP, SharePoint und Dataverse in einer Oberfläche.',
		// media: '/assets/showcases/power-bi.png',
		mediaType: 'image',
		alt: 'Power BI Dashboard',
	},
];

// -----------------------------------------------------------------------------
//  Kompetenz-Karten unter dem Portrait
// -----------------------------------------------------------------------------

export interface SkillCard {
	/** Symbol aus src/components/IconPaths.ts. */
	icon: 'terminal-window' | 'strategy' | 'trophy' | 'code' | 'rocket-launch' | 'pencil-line';
	title: string;
	text: string;
}

export const skillCards: SkillCard[] = [
	{
		icon: 'terminal-window',
		title: 'Power Platform',
		text: 'Power Apps, Automate, BI und SharePoint — vom kleinen Workflow bis zur unternehmensweiten Lösung. PL-600 in Vorbereitung.',
	},
	{
		icon: 'strategy',
		title: 'Operations & Prozesse',
		text: 'Lean, Supply Chain und strategischer Einkauf — aus zehn Jahren Praxis, nicht aus dem Lehrbuch.',
	},
	{
		icon: 'code',
		title: 'Eigenentwicklung',
		text: 'Low-Code im Beruf, eigener Code daneben: Web- und Android-Apps mit Next.js, TypeScript und Firebase.',
	},
];

// -----------------------------------------------------------------------------
//  Projektübersicht (/work/)
// -----------------------------------------------------------------------------

export const work = {
	title: 'Projekte | Janick Blumenstein',
	description:
		'Digitalisierungsprojekte aus dem Berufsalltag und eigene Anwendungen — von Power-Platform-Lösungen bis zu selbst entwickelten Web- und Android-Apps.',
	heading: 'Projekte',
	tagline:
		'Zwei Arten von Projekten: solche, die ich im Auftrag umgesetzt habe, und solche, die aus eigenem Antrieb entstanden sind.',
	professionalHeading: 'Im Auftrag umgesetzt',
	professionalIntro:
		'Digitalisierungsprojekte bei Müller Martini, Hunkeler und Franke — von der Anforderungsaufnahme bis zum Rollout.',
	personalHeading: 'Aus eigenem Antrieb',
	personalIntro:
		'Eigenentwicklungen ausserhalb des Arbeitsverhältnisses, selbst konzipiert und gebaut — und tatsächlich im Einsatz.',
};

// -----------------------------------------------------------------------------
//  Kontakt-Aufruf am Seitenende
// -----------------------------------------------------------------------------

export const contactCta = {
	heading: 'Lass uns über Digitalisierung reden.',
	button: 'Nachricht senden',
};

// -----------------------------------------------------------------------------
//  Unterlagen (/dokumente/)
// -----------------------------------------------------------------------------

export const documentsPage = {
	title: 'Unterlagen | Janick Blumenstein',
	description:
		'Arbeitszeugnisse, Diplome und Zertifikate von Janick Blumenstein — gebündelt an einem Ort.',
	heading: 'Unterlagen',
	tagline:
		'Arbeitszeugnisse, Diplome und Zertifikate an einem Ort — damit sie nicht als Anhang in einem Mailverlauf verschwinden.',
	cvHeading: 'Lebenslauf',
	cvSubline: 'Vollständiger Werdegang inkl. Kompetenzen und eigener Projekte · PDF',
	emptyHeading: 'Zeugnisse und Diplome auf Anfrage',
	emptyText:
		'Arbeitszeugnisse und Diplome gebe ich derzeit auf Anfrage weiter. Eine kurze Nachricht genügt — ich schicke die Unterlagen als PDF zurück.',
};
