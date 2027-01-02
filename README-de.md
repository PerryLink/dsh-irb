# dsh-irb

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**18-Punkte-Ethikcheckliste vor Einreichung, strukturierte orientierende Risikostufen mit Schutzmaßnahmen sowie Markdown/SARIF-2.1.0-Export für DeepSeek Harness.**

![dsh-irb Tool-Ergebniskarte in der DeepSeek Harness Web UI](docs/assets/dsh-irb-tool-card-2026-12-13.png)

### Zuerst ausprobieren

> Führe `irb_check` auf `ethics-draft.md` aus, bewerte die Studienrisiken mit `irb_risk` für Umfrageteilnehmende und liste fehlende Pflichtpunkte auf.

## Überblick

`dsh-irb` unterstützt Forschende dabei, vollständige Ethik-/IRB-Antragsunterlagen vor der Einreichung beim Ausschuss zusammenzustellen. Es prüft Entwürfe anhand einer 18-Punkte-Startcheckliste mit Zeichen-Lokalisierung, überführt 13 strukturierte Risikoflags in eine orientierende Risikostufe samt konkreten Schutzmaßnahmen, speichert optional REP-v1-Nachweise und exportiert Markdown- und SARIF-2.1.0-Checklisten.

## Schnellstart

Installiere `dsh-research-core` und `dsh-irb` in deinem DeepSeek-Harness-Profil:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-irb
```

Führe `irb_check` auf dem Ethikentwurf (`.md`/`.txt`) aus, bewerte Risikofaktoren mit `irb_risk` und exportiere mit `irb_export` eine einreichungsreife Markdown- + SARIF-Zusammenfassung.

## Kernfunktionen

- **18-Punkte-Ethikcheckliste (`irb_check`)**: Prüft Projekttitel, Projektleitung/Kontakt, Zweck, Studiendesign, Teilnehmende/Eignung, Rekrutierung, informierte Einwilligung, Zustimmung Minderjähriger, Risiken, Nutzen, Vertraulichkeit/Datenschutz, vulnerable Gruppen, Aufwandsentschädigung, Interessenkonflikte, Datenaufbewahrung, Veröffentlichung, Tierethik (3R) sowie Biosicherheit/Humanproben.
- **Orientierende Risiko- & Schutzmaßnahmen-Zuordnung (`irb_risk`)**: Ordnet 13 strukturierte Risikoflags (vulnerable Gruppen, Minderjährige, Inhaftierte, Schwangerschaft, kognitive Einschränkungen, Täuschung, sensible Themen, invasive Eingriffe, Bioproben, genetische Daten, Human-Challenge-Studien, Gentherapie, automatisierte Entscheidungen) einer Risikostufe und konkreten Schutzmaßnahmen zu.
- **Markdown-, SARIF-2.1.0- & REP-v1-Export (`irb_export`)**: Kombiniert Punktetabellen, Risikozusammenfassungen und Schutzmaßnahmen; fehlende optionale Punkte werden als `skipped` (`not_applicable`) markiert, niemals als `pass`.

## Funktionsweise

![dsh-irb Checklisten- und Risiko-Workflow](docs/assets/dsh-irb-flow-v5-light.svg)

1. `irb_check` liest Inline-Text oder eine lokale Datei innerhalb von `workspaceRoot` und lokalisiert alle 18 Prüfpunkte mit Zeichen-Offsets.
2. `irb_risk` wertet boolesche Risikoflags aus und fügt konkrete Schutzempfehlungen an.
3. `irb_export` erzeugt den kombinierten Markdown- und SARIF-2.1.0-Bericht mit optionaler REP-v1-Speicherung.

## Befehle, Tools & UI

| Tool | Zweck |
| --- | --- |
| `irb_check` | Prüft 18 Ethikantragspunkte mit Zeichen-Lokalisierung und Ergänzungshinweisen |
| `irb_risk` | Berechnet aus 13 Risikoflags eine orientierende Risikostufe und Schutzmaßnahmen |
| `irb_export` | Exportiert Punktetabellen, Risikotabellen und Schutzmaßnahmen als Markdown und SARIF 2.1.0 |

## Konfiguration

Alle 13 Risikoflag-Zuordnungen, die Datenschutzeinstellung `persist`, Zeichenlimits und Fehlercodes sind in [docs/configuration.md](docs/configuration.md) dokumentiert.

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Hinweis zu personenbezogenen Daten**: Bei `persist: true` (Standard) wird der geprüfte Antragstext unter `root` als REP-Nachweis gespeichert; setze `persist: false`, wenn der Entwurf sensible personenbezogene Daten enthält, die nicht gespeichert werden dürfen.
- **Offline & schreibgeschützt**: Ändert niemals Antragsdateien, sendet keine Netzwerkanfragen und behandelt Text strikt als Daten.
- **Nur Startcheckliste**: Keine IRB-/IACUC-Genehmigung und keine Rechtsberatung; das Vorkommen von Schlüsselwörtern bewertet keine ethische Angemessenheit, und DOCX/PDF-Dateien müssen vorab in `.md`/`.txt` umgewandelt (oder via `dsh-doc-anchor` extrahiert) werden.

## Kompatibilität

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an `0.4.1-alpha.1` PTC-Standardmodus) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · Lizenz: Apache-2.0

## Erweiterungen & fortgeschrittene Nutzung

- **Kombination mit `dsh-dmp` und `dsh-dataset-card`**: Gleiche Aussagen zu Vertraulichkeit, Aufbewahrung und De-Identifikation zwischen Ethikantrag, Datenmanagementplan und Datasheet ab.

## FAQ

**Stuft `irb_risk` meine Studie offiziell als freigestellt oder minimales Risiko ein?**
Nein. Die Risikostufe ist rein orientierend und muss von deiner institutionellen IRB-/IACUC-Kommission bestätigt werden.

**Warum werden fehlende optionale Punkte als `skipped` statt `pass` markiert?**
Die Kennzeichnung als `skipped` (`not_applicable`) hält das Prüfprotokoll ehrlich und bläht die Erfolgsquote nicht künstlich auf.

## Ökosystem & Interoperabilität

`dsh-irb` arbeitet mit `dsh-research-core`, `dsh-dmp`, `dsh-dataset-card`, `dsh-grant-cn` und `dsh-academic-workbench` zusammen. Die gesamte Plugin-Familie findest du in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm test
pnpm build
```

Lizenziert unter der [Apache-2.0-Lizenz](LICENSE). Community-Plugin, nicht mit DeepSeek verbunden.
