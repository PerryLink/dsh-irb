# dsh-irb

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Liste de contrôle éthique pré-soumission en 18 points, niveaux de risque consultatifs structurés avec mesures de sauvegarde et export Markdown/SARIF 2.1.0 pour DeepSeek Harness.**

![Carte de résultat réelle dsh-irb dans DeepSeek Harness Web UI](docs/assets/dsh-irb-tool-card-2026-12-13.png)

### Essayez d'abord ceci

> Exécute `irb_check` sur `ethics-draft.md`, évalue les risques avec `irb_risk` pour des participants à une enquête humaine et liste les éléments requis manquants.

## Présentation

`dsh-irb` aide les chercheurs à préparer des dossiers complets de demande éthique/IRB avant soumission au comité. Il examine le brouillon selon une liste initiale de 18 points par mots-clés avec localisateurs de caractères, évalue 13 indicateurs structurés de risque en niveau consultatif assorti de sauvegardes concrètes, enregistre une preuve REP v1 optionnelle et exporte en Markdown et SARIF 2.1.0.

## Démarrage rapide

Installez `dsh-research-core` et `dsh-irb` dans votre profil DeepSeek Harness :

```bash
dsh plugin --profile <name> add dsh-research-core dsh-irb
```

Lancez `irb_check` sur votre brouillon éthique (`.md`/`.txt`), évaluez les facteurs de risque avec `irb_risk` et exportez un résumé Markdown + SARIF avec `irb_export`.

## Fonctionnalités principales

- **Liste de contrôle éthique en 18 points (`irb_check`)** : vérifie le titre du protocole, le chercheur principal/contact, l'objectif, la méthodologie, les participants/éligibilité, le recrutement, le consentement éclairé, l'assentiment des mineurs, les risques, les bénéfices, la confidentialité/protection des données, les groupes vulnérables, l'indemnisation, les conflits d'intérêts, la conservation des données, la diffusion, l'éthique animale (3R) et la biosécurité/échantillons humains.
- **Risque consultatif et mesures de sauvegarde (`irb_risk`)** : associe 13 indicateurs structurés (groupes vulnérables, mineurs, détenus, grossesse, troubles cognitifs, tromperie, sujets sensibles, procédures invasives, échantillons biologiques, données génétiques, essais de provocation humaine, thérapie génique, décisions automatisées) à un niveau de risque consultatif et aux sauvegardes requises.
- **Export Markdown, SARIF 2.1.0 et REP v1 (`irb_export`)** : regroupe tableaux d'éléments, synthèses de risques et sauvegardes ; les éléments optionnels absents sont marqués `skipped` (`not_applicable`), jamais `pass`.

## Fonctionnement

![Flux de contrôle et d'évaluation des risques dsh-irb](docs/assets/dsh-irb-flow-v5-light.svg)

1. `irb_check` lit le texte fourni ou un fichier local dans `workspaceRoot` et repère chacun des 18 points avec son décalage de caractères.
2. `irb_risk` évalue les indicateurs booléens transmis par l'appelant et associe des recommandations de sauvegarde concrètes.
3. `irb_export` génère le rapport combiné Markdown et SARIF 2.1.0 avec persistance REP v1 optionnelle.

## Commandes, outils et interface

| Outil | Rôle |
| --- | --- |
| `irb_check` | Vérifie 18 points de dossier éthique avec localisateurs et conseils de comblement |
| `irb_risk` | Calcule un niveau de risque consultatif et des sauvegardes à partir de 13 indicateurs |
| `irb_export` | Exporte tableaux d'éléments, risques et sauvegardes en Markdown et SARIF 2.1.0 |

## Configuration

Les 13 correspondances risque/sauvegarde, le réglage de confidentialité `persist`, les limites de caractères et les codes d'erreur sont documentés dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et limitations connues

- **Avis données personnelles** : avec `persist: true` (par défaut), le texte vérifié est stocké sous `root` comme preuve REP ; passez à `persist: false` si le brouillon contient des données personnelles sensibles à ne pas stocker.
- **Hors ligne et lecture seule** : ne modifie jamais les fichiers, n'effectue aucune requête réseau et traite strictement le texte comme donnée.
- **Liste initiale uniquement** : ne constitue pas une approbation IRB/IACUC ni un avis juridique ; la présence de mots-clés ne garantit pas l'adéquation éthique, et les DOCX/PDF doivent d'abord être convertis en `.md`/`.txt` (ou extraits via `dsh-doc-anchor`).

## Compatibilité

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · OS : Windows / macOS / Linux · Licence : Apache-2.0

## Extensions et utilisation avancée

- **Association avec `dsh-dmp` et `dsh-dataset-card`** : alignez les déclarations de confidentialité, de conservation et de désidentification entre votre dossier éthique, votre plan de gestion des données et votre fiche de jeu de données.

## FAQ

**`irb_risk` classe-t-il officiellement mon étude comme exemptée ou à risque minimal ?**
Non. Le niveau de risque est strictement consultatif et doit être confirmé par votre comité IRB/IACUC institutionnel.

**Pourquoi les éléments optionnels manquants sont-ils marqués `skipped` au lieu de `pass` ?**
Marquer les éléments optionnels absents comme `skipped` (`not_applicable`) préserve l'intégrité de la piste d'audit sans gonfler artificiellement le taux de réussite.

## Écosystème et interopérabilité

`dsh-irb` s'intègre avec `dsh-research-core`, `dsh-dmp`, `dsh-dataset-card`, `dsh-grant-cn` et `dsh-academic-workbench`. Consultez toute la famille de plugins dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm test
pnpm build
```

Distribué sous licence [Apache-2.0](LICENSE). Plugin communautaire non affilié à DeepSeek.
