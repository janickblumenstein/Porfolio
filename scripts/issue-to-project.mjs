#!/usr/bin/env node
// =============================================================================
//  Formular-Eingabe → Projektdatei
//  ---------------------------------------------------------------------------
//  Wandelt den Text eines GitHub-Issues, das über das Formular
//  .github/ISSUE_TEMPLATE/neues-projekt.yml erstellt wurde, in eine
//  Markdown-Datei unter src/content/work/ um.
//
//  Aufruf (so ruft ihn auch die Automatik auf):
//      node scripts/issue-to-project.mjs <datei-mit-dem-issue-text>
//
//  Ausgabe auf stdout: der Pfad der erzeugten Datei.
//  Zum Ausprobieren ohne Schreiben:  --dry-run
// =============================================================================

import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const WORK_DIR = 'src/content/work';

// GitHub-Formulare schreiben leere Felder als "_No response_" in den Text.
const EMPTY = new Set(['', '_no response_', '_keine angabe_']);

/**
 * Zerlegt den Issue-Text in seine Abschnitte.
 * GitHub setzt je Formularfeld eine Überschrift `### <Beschriftung>`.
 */
export function parseIssueBody(body) {
	const fields = {};
	// Zeilenenden vereinheitlichen — GitHub liefert \r\n.
	const lines = body.replace(/\r\n/g, '\n').split('\n');

	let current = null;
	let buffer = [];

	const flush = () => {
		if (current === null) return;
		const value = buffer.join('\n').trim();
		fields[current] = EMPTY.has(value.toLowerCase()) ? '' : value;
		buffer = [];
	};

	for (const line of lines) {
		const heading = line.match(/^###\s+(.+?)\s*$/);
		if (heading) {
			flush();
			current = heading[1];
		} else if (current !== null) {
			buffer.push(line);
		}
	}
	flush();

	return fields;
}

/** Aus dem Titel einen Dateinamen machen: Kleinbuchstaben, Bindestriche. */
export function toSlug(title) {
	const umlauts = { ä: 'ae', ö: 'oe', ü: 'ue', Ä: 'ae', Ö: 'oe', Ü: 'ue', ß: 'ss' };
	return title
		.replace(/[äöüÄÖÜß]/g, (c) => umlauts[c])
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 60);
}

/**
 * YAML-sicherer Wert.
 *
 * Ein Doppelpunkt, ein führendes Sonderzeichen oder ein Zeilenumbruch bringt
 * sonst die Datei zum Scheitern — und genau das passiert beim Tippen auf dem
 * Telefon am ehesten. Deshalb wird hier konsequent zitiert statt gehofft.
 */
export function yamlValue(raw) {
	const value = String(raw).replace(/\r?\n+/g, ' ').trim();
	return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

/** "Power Apps, SharePoint , Power BI" → ['Power Apps','SharePoint','Power BI'] */
export function splitList(raw) {
	if (!raw) return [];
	return raw
		.split(/[,\n]/)
		.map((s) => s.trim())
		.filter(Boolean);
}

/**
 * Eine Zeile je Vergleich, Felder mit | getrennt:
 *     Ferienantrag | mehrere Tage | wenige Minuten
 * Zeilen mit zu wenigen Feldern werden still übersprungen, damit ein
 * Tippfehler nicht die ganze Datei verhindert.
 */
export function parseComparisons(raw) {
	if (!raw) return [];
	return raw
		.split('\n')
		.map((line) => line.split('|').map((s) => s.trim()))
		.filter((parts) => parts.length >= 3 && parts[0] && (parts[1] || parts[2]))
		.map(([label, before, after]) => ({ label, before, after }));
}

/** Zwei Kennzahlen aus je einem Wert- und einem Textfeld. */
export function parseMetrics(fields) {
	const out = [];
	for (const n of ['1', '2']) {
		const value = fields[`Kennzahl ${n} — Zahl`];
		const label = fields[`Kennzahl ${n} — wofür sie steht`];
		if (value && label) out.push({ value, label });
	}
	return out;
}

export function buildMarkdown(fields, today = new Date()) {
	const title = fields['Titel'];
	if (!title) throw new Error('Das Feld "Titel" ist leer — ohne Titel kann keine Datei entstehen.');

	const description = fields['Kurzbeschreibung'] || '';
	const tags = splitList(fields['Schlagworte']);
	const metrics = parseMetrics(fields);
	const comparisons = parseComparisons(fields['Vorher / Nachher']);
	const body = fields['Ausführlicher Text'] || '';

	// Standard ist Entwurf. Veröffentlicht wird nur, wenn ausdrücklich gewählt —
	// so kann vom Telefon nichts ungeprüft auf die Seite gelangen.
	const draft = (fields['Sofort veröffentlichen?'] || '').toLowerCase().startsWith('ja')
		? false
		: true;

	const img = fields['Titelbild'] || '/assets/projects/platzhalter.svg';

	const date = today.toISOString().slice(0, 10);

	const out = [];
	out.push('---');
	out.push(`title: ${yamlValue(title)}`);
	out.push(`publishDate: ${date} 00:00:00`);
	out.push(`img: ${yamlValue(img)}`);
	out.push(`img_alt: ${yamlValue(fields['Bildbeschreibung'] || title)}`);
	out.push('description: |');
	for (const line of (description || title).split('\n')) out.push(`  ${line.trim()}`);

	out.push('tags:');
	if (tags.length === 0) {
		out.push('  - Projekt');
	} else {
		for (const tag of tags) out.push(`  - ${yamlValue(tag)}`);
	}

	if (draft) {
		out.push('');
		out.push('# Entwurf — erscheint noch nicht auf der Seite.');
		out.push('# Zum Veröffentlichen: draft: false');
		out.push('draft: true');
	}

	const org = fields['Auftraggeber'];
	const role = fields['Deine Rolle'];
	const period = fields['Zeitraum'];
	if (org && role && period) {
		out.push('');
		out.push('context:');
		out.push(`  organization: ${yamlValue(org)}`);
		out.push(`  role: ${yamlValue(role)}`);
		out.push(`  period: ${yamlValue(period)}`);
		if (fields['Umfang']) out.push(`  scale: ${yamlValue(fields['Umfang'])}`);
	}

	if (metrics.length > 0 || comparisons.length > 0) {
		out.push('');
		out.push('impact:');
		if (metrics.length > 0) {
			out.push('  metrics:');
			for (const m of metrics) {
				out.push(`    - value: ${yamlValue(m.value)}`);
				out.push(`      label: ${yamlValue(m.label)}`);
			}
		}
		if (comparisons.length > 0) {
			out.push('  comparisons:');
			for (const c of comparisons) {
				out.push(`    - label: ${yamlValue(c.label)}`);
				out.push(`      before: ${yamlValue(c.before)}`);
				out.push(`      after: ${yamlValue(c.after)}`);
			}
		}
	}

	out.push('---');
	out.push('');
	out.push(body || '## Worum es geht\n\n_Text folgt._');
	out.push('');

	return { markdown: out.join('\n'), slug: toSlug(title), draft };
}

// ---------------------------------------------------------------------------
//  Aufruf von der Kommandozeile
// ---------------------------------------------------------------------------

const isMain = process.argv[1] && process.argv[1].endsWith('issue-to-project.mjs');
if (isMain) {
	const args = process.argv.slice(2);
	const dryRun = args.includes('--dry-run');
	const file = args.find((a) => !a.startsWith('--'));
	if (!file) {
		console.error('Aufruf: node scripts/issue-to-project.mjs <datei> [--dry-run]');
		process.exit(1);
	}

	const fields = parseIssueBody(readFileSync(file, 'utf8'));
	const { markdown, slug, draft } = buildMarkdown(fields);

	let name = slug;
	let target = join(WORK_DIR, `${name}.md`);
	// Gibt es den Namen schon, hinten durchnummerieren statt überschreiben.
	let n = 2;
	while (existsSync(target)) {
		name = `${slug}-${n++}`;
		target = join(WORK_DIR, `${name}.md`);
	}

	if (dryRun) {
		console.error(`--- ${target} ${draft ? '(Entwurf)' : '(wird veröffentlicht)'} ---`);
		console.log(markdown);
	} else {
		mkdirSync(dirname(target), { recursive: true });
		writeFileSync(target, markdown, 'utf8');
		console.log(target);
	}
}
