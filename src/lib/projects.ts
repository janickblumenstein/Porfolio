// =============================================================================
//  Private Projekte aus der Content Collection lesen
//  ---------------------------------------------------------------------------
//  Ein privates Projekt wird an genau einer Stelle gepflegt: in seiner
//  Markdown-Datei unter src/content/work/. Sobald dort ein `sideProject`-Block
//  im Frontmatter steht, erscheint das Projekt automatisch
//    · im gestalteten Lebenslauf   (/cv/)
//    · in der ATS-Fassung          (/cv/ats/)
//    · in der Sektion "Aus eigenem Antrieb" auf der Startseite
//    · als Detailseite             (/work/<slug>/)
//  Siehe DOKUMENTATION.md.
// =============================================================================

import { type CollectionEntry, getCollection } from 'astro:content';

type WorkEntry = CollectionEntry<'work'>;

/**
 * Alle Projekte — ohne Entwürfe, ausser beim lokalen Arbeiten.
 *
 * Jede Stelle, die Projekte anzeigt, geht über diese Funktion. Damit wirkt
 * `draft: true` überall gleichzeitig und es kann nicht passieren, dass ein
 * Entwurf an einer Stelle durchrutscht.
 */
export async function getWorkEntries(): Promise<WorkEntry[]> {
	const entries = await getCollection('work');
	return import.meta.env.DEV ? entries : entries.filter((entry) => !entry.data.draft);
}

export interface SideProject {
	/** Kurzname für CV und Karten. */
	name: string;
	/** Vollständiger Titel der Detailseite. */
	title: string;
	slug: string;
	period: string;
	role: string;
	summary: string;
	cvLine: string;
	bullets: string[];
	stack: string[];
	liveUrl?: string;
	repoUrl?: string;
}

/**
 * Beruflich oder privat? Wird nicht gepflegt, sondern abgeleitet: Wer einen
 * `sideProject`-Block hat, ist ein Eigenprojekt — alles andere Auftragsarbeit.
 */
export function getProjectKind(entry: WorkEntry): 'beruflich' | 'privat' {
	return entry.data.sideProject ? 'privat' : 'beruflich';
}

export interface GroupedProjects {
	beruflich: WorkEntry[];
	privat: WorkEntry[];
}

/**
 * Alle Projekte, nach Kontext gruppiert und innerhalb der Gruppe chronologisch
 * absteigend. Berufliche Projekte stehen bewusst zuerst: Wer die Seite im
 * Bewerbungskontext liest, sucht zuerst Auftragsarbeit.
 */
export async function getGroupedProjects(): Promise<GroupedProjects> {
	const entries = await getWorkEntries();
	const byDate = (a: WorkEntry, b: WorkEntry) =>
		b.data.publishDate.valueOf() - a.data.publishDate.valueOf();

	return {
		beruflich: entries.filter((e) => getProjectKind(e) === 'beruflich').sort(byDate),
		privat: entries.filter((e) => getProjectKind(e) === 'privat').sort(byDate),
	};
}

export async function getSideProjects(): Promise<SideProject[]> {
	const entries = await getWorkEntries();

	return entries
		.filter((entry) => entry.data.sideProject)
		.sort((a, b) => {
			const orderDiff = (a.data.sideProject!.order ?? 100) - (b.data.sideProject!.order ?? 100);
			if (orderDiff !== 0) return orderDiff;
			return b.data.publishDate.valueOf() - a.data.publishDate.valueOf();
		})
		.map((entry) => {
			const side = entry.data.sideProject!;
			return {
				name: side.name ?? entry.data.title,
				title: entry.data.title,
				slug: entry.id,
				period: side.period,
				role: side.role,
				// Die Beschreibung stammt aus dem gemeinsamen `description`-Feld,
				// damit sie nicht zweimal gepflegt werden muss.
				summary: entry.data.description.trim(),
				cvLine: side.cvLine,
				bullets: side.bullets,
				stack: side.stack,
				liveUrl: side.liveUrl,
				repoUrl: side.repoUrl,
			};
		});
}
