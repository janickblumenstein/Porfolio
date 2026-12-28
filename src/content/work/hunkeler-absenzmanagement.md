---
title: Absenzmanagement, automatisiert
publishDate: 2024-11-10 00:00:00
img: /assets/projects/absenzmanagement.svg
img_alt: Ablaufdiagramm einer Absenzmeldung von der App bis ins HR-System
description: |
  End-to-End-Automatisierung des Absenzprozesses — von der Erfassung über die App bis zur HR-System-Synchronisation, inklusive Audit-Trail.
tags:
  - Power Apps
  - Approval Flows
  - HR Integration

context:
  organization: Müller Martini Wikon
  role: Konzeption & Umsetzung
  period: 2024
  scale: rund 250 Mitarbeitende

impact:
  metrics:
    - value: rund 20 %
      label: einer Vollzeitstelle im HR rechnerisch eingespart
    - value: mehrere hundert
      label: Absenzmeldungen pro Monat
  comparisons:
    - label: Meldung
      before: Anruf oder E-Mail
      after: mobil in der App erfasst
    - label: Erfassung im HR-System
      before: manuell nachgetragen
      after: automatisch synchronisiert
    - label: Status für Betroffene
      before: nicht einsehbar
      after: jederzeit sichtbar
    - label: Krankheitsstatistik
      before: Excel-Listen von Hand gepflegt
      after: in Echtzeit im Dashboard
    - label: Rückfragen an die Administration
      before: jede Auskunft lief über eine Person
      after: Mitarbeitende sehen ihren Stand selbst
---

## Ausgangslage

Krankmeldungen und kurzfristige Abwesenheiten wurden per Anruf oder E-Mail gemeldet, dann auf Papier-Formularen festgehalten und manuell ins HR-System nachgetragen. Fehlerquellen, doppelte Erfassung, kein klarer Status für Betroffene oder Vorgesetzte.

## Lösung

Ein durchgängig digitaler Prozess auf Basis der Microsoft Power Platform:

1. **Erfassung über App** — Mitarbeitende melden Absenzen mobil mit ein paar Klicks
2. **Genehmigungs-Workflow** — Vorgesetzte erhalten eine Push-Benachrichtigung und können direkt entscheiden
3. **HR-Synchronisation** — automatisches Übertragen relevanter Daten ins HR-System
4. **Reporting & Audit** — Power BI Dashboards für HR und Linie, vollständiger Audit-Trail

## Rolle

Aufnahme der Anforderungen gemeinsam mit HR und den Vorgesetzten, Konzeption des
Prozesses, Umsetzung in der Power Platform sowie Einführung inklusive
Datenschutz-Abklärung für die Absenzdaten.
