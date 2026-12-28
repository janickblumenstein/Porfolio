---
title: Mitarbeiter- & Servicetechniker-Apps
publishDate: 2024-04-15 00:00:00
img: /assets/showcases/PZE.png
img_alt: PZE-App auf einem Smartphone
description: |
  Power-Platform-Apps für Ferienplanung, Zeiterfassung und Service-Reporting bei Hunkeler — direkt nutzbar auf Mobile und Desktop.
tags:
  - Power Apps
  - Power Automate
  - SharePoint
  - Mobile First

context:
  organization: Müller Martini Wikon
  role: Projektleitung & Umsetzung
  period: 2024
  # scale: "?"                        ← Nutzerkreis eintragen, sobald bekannt

# ─────────────────────────────────────────────────────────────────
#  Wirkung — erscheint als hervorgehobener Block zuoberst.
#  `metrics` sind die grossen Zahlen. Trag sie ein, sobald du sie
#  belegen kannst; ohne Zahlen wird nur die Tabelle angezeigt.
# ─────────────────────────────────────────────────────────────────
impact:
  # metrics:
  #   - value: "?"
  #     label: Mitarbeitende nutzen die Apps täglich
  #   - value: "?"
  #     label: Servicetechniker im Aussendienst
  comparisons:
    - label: Ferienantrag
      before: mehrere Tage Durchlaufzeit
      after: wenige Minuten
    - label: Stempelfehler-Korrekturen
      before: manuell über HR
      after: Self-Service in der App
    - label: Service-Bericht
      before: abends im Büro erfasst
      after: direkt beim Kunden abgeschlossen

# ─────────────────────────────────────────────────────────────────
#  Sticky-Cross-Fade Showcase für dieses Projekt
#  Scrollt der Besucher durch die Texte, faden die Bilder rechts.
# ─────────────────────────────────────────────────────────────────
showcaseAspectRatio: 9 / 16   # 9/16 für Mobile-Screenshots, 16/10 für Desktop, 4/3 gemischt

showcases:
  - title: Übersicht direkt nach Login
    description: |
      Mitarbeitende sehen sofort: Stempelfehler, anstehende Absenzen, Schnellzugriff
      auf IdeenFabrik, Fragen, Nexus-FAQ und Monatsrapport. Was früher in fünf
      verschiedenen Systemen lag, ist jetzt eine Startseite.
    media: /assets/showcases/PZE.png
    mediaType: image
    alt: Startbildschirm der PZE-App mit Stempel-Buttons und Schnellzugriffen

  - title: Stempeln in zwei Sekunden
    description: |
      Kommen / Gehen mit grossen Touch-Targets. Ein Klick, eine Bestätigung,
      fertig. Stempelfehler werden direkt erkannt und können sofort korrigiert
      werden — kein Anruf an HR mehr nötig.
    # Sobald du eine Animation hast, hier eintragen:
    # media: /assets/showcases/pze-stempeln.webm
    # mediaType: video
    # mediaFallback: /assets/showcases/pze-stempeln.mp4
    # mediaFallbackType: video
    # media: /assets/showcases/pze-stempeln.webm
    # mediaType: video
    alt: Animation des Stempel-Vorgangs
    dimensions: 750 × 1624 px
    format: WebM oder MP4 · 5 Sekunden Loop

  - title: Absenzen & Kalenderübersicht
    description: |
      Alle Abwesenheiten des Teams auf einen Blick. Ferien, Feiertage,
      Krankheit — eine einheitliche Sicht für Mitarbeitende und Vorgesetzte.
    # media: /assets/showcases/pze-kalender.png
    alt: Kalenderübersicht mit Team-Absenzen
    dimensions: 750 × 1624 px
    format: PNG oder WebP
---

## Ausgangslage

Bei der Hunkeler AG Paper Processing wurden Ferienplanung, Zeiterfassung und Service-Einsatz-Reports überwiegend in Excel-Dateien und über E-Mail-Ketten abgewickelt. Mitarbeitende hatten keinen einheitlichen Ort für Anträge, Vorgesetzte keinen schnellen Überblick, und Servicetechniker mussten Einsätze nachträglich am Bürorechner dokumentieren.

## Lösung

Eine Suite von Apps, gebaut mit Microsoft Power Apps und Power Automate, die folgende Use Cases abdecken:

- **Ferienplanung** — Antragstellung, Genehmigungsworkflow, Teamkalender-Sicht
- **Zeiterfassung (PZE)** — schnelle mobile Erfassung mit Plausibilitätsprüfungen
- **Service-Reporting** — Einsatzdokumentation direkt beim Kunden, mit Foto-Upload und Unterschrift

## Rolle

Projektleitung von der Anforderungsaufnahme mit HR, Produktion und Service über
die Umsetzung in der Power Platform bis zum Rollout und der Schulung der
Mitarbeitenden.