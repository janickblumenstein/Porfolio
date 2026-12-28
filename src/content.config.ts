import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
	work: defineCollection({
		// Load Markdown files in the src/content/work directory.
		loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
		schema: z.object({
			title: z.string(),
			description: z.string(),
			publishDate: z.coerce.date(),
			tags: z.array(z.string()),
			img: z.string(),
			img_alt: z.string().optional(),

			// Entwurf: `draft: true` nimmt das Projekt von der veröffentlichten
			// Seite — aus der Übersicht, von der Startseite, aus dem Lebenslauf
			// und als eigene Seite. Beim lokalen Arbeiten (`npm run dev`) bleibt
			// es sichtbar, damit du daran weiterschreiben kannst. Die Datei bleibt
			// liegen; `draft: false` schaltet alles wieder frei.
			draft: z.boolean().default(false),

			// NEU: pro Projekt eine Liste von Sticky-Showcase-Szenen.
			// Optional — wenn weggelassen, erscheint keine Showcase-Sektion.
			showcases: z
				.array(
					z.object({
						title: z.string(),
						description: z.string(),
						media: z.string().optional(),
						mediaType: z.enum(['image', 'video']).optional(),
						mediaFallback: z.string().optional(),
						mediaFallbackType: z.enum(['image', 'video']).optional(),
						alt: z.string().optional(),
						dimensions: z.string().optional(),
						format: z.string().optional(),
					})
				)
				.optional(),

			// NEU: Aspect Ratio für die Showcase auf der Detailseite (z.B. '9 / 16' für Mobile).
			showcaseAspectRatio: z.string().optional(),

			// Kontext des Projekts — wird auf der Projektkarte und der Detailseite
			// angezeigt, damit Lesende sofort einordnen können, in welchem Rahmen
			// es entstanden ist. Bei privaten Projekten (`sideProject`) wird das
			// automatisch gesetzt und darf hier weggelassen werden.
			context: z
				.object({
					/** Auftraggeber bzw. Arbeitgeber, z.B. 'Müller Martini Wikon'. */
					organization: z.string(),
					/** Eigene Rolle im Projekt, z.B. 'Projektleitung & Umsetzung'. */
					role: z.string(),
					/** Zeitraum, z.B. '2024–2025'. Eine blosse Jahreszahl geht auch. */
					period: z.coerce.string(),
					/** Grösse des Nutzerkreises, z.B. 'rund 250 Mitarbeitende'. */
					scale: z.string().optional(),
				})
				.optional(),

			// Wirkung in Zahlen. Erscheint als hervorgehobener Block zuoberst auf der
			// Detailseite — das Erste, was eine Personalverantwortliche sieht.
			// `metrics` sind die grossen Kennzahlen, `comparisons` die Vorher/Nachher-
			// Gegenüberstellung. Beides optional.
			impact: z
				.object({
					metrics: z
						.array(
							z.object({
								/** Die Zahl selbst, z.B. '−80 %' oder 'rund 250'. */
								value: z.coerce.string(),
								/** Worauf sie sich bezieht, z.B. 'weniger Rückfragen'. */
								label: z.string(),
							})
						)
						.optional(),
					comparisons: z
						.array(
							z.object({
								label: z.string(),
								before: z.coerce.string(),
								after: z.coerce.string(),
							})
						)
						.optional(),
				})
				.optional(),

			// Privates Projekt: Dieser Block macht aus einem Eintrag zusätzlich einen
			// Lebenslauf-Eintrag. Steht er hier, erscheint das Projekt automatisch im
			// CV (beide Fassungen) und in der Sektion "Aus eigenem Antrieb" auf der
			// Startseite — ohne dass die Angaben irgendwo ein zweites Mal gepflegt
			// werden müssen. Siehe DOKUMENTATION.md.
			sideProject: z
				.object({
					/** Kurzname für den CV. Fehlt er, wird `title` verwendet. */
					name: z.string().optional(),
					/** Zeitraum, z.B. 'seit 2026' oder '2026'. */
					period: z.string(),
					/** Eigene Rolle, z.B. 'Konzeption & Entwicklung'. */
					role: z.string(),
					/** Einzeiler für die ATS-Fassung — ohne Formatierung. */
					cvLine: z.string(),
					/** Stichpunkte; im gestalteten CV werden die ersten drei gezeigt. */
					bullets: z.array(z.string()),
					/** Eingesetzte Technologien, in sinnvoller Reihenfolge. */
					stack: z.array(z.string()),
					liveUrl: z.string().url().optional(),
					repoUrl: z.string().url().optional(),
					/** Kleinere Zahl erscheint weiter oben. Ohne Angabe: 100. */
					order: z.number().optional(),
				})
				.optional(),
		}),
	}),
};
