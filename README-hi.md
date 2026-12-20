<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-tool-card-2026-12-13.png" width="100%" alt="dsh-irb का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में irb_export कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और टूल का वास्तविक आउटपुट">

<sub>18-आइटम चेकलिस्ट 18/18 मिलती है और 0 मुख्य आइटम अनुपस्थित हैं; सलाहकारी जोखिम स्तर greater_than_minimal (संवेदनशील समूह, नाबालिग, संवेदनशील विषय) है और 3 सुरक्षा-उपाय सुझाए गए हैं; Markdown + SARIF चेकलिस्ट निर्यात हो चुकी है। यह स्टार्टर चेकलिस्ट है, IRB निर्णय नहीं।</sub>

# dsh-irb

वर्तमान संस्करण `0.1.14`।

**समिति से पहले नैतिकता आवेदन तैयार करें — और जानें कि कौन-से मुख्य कथन अभी भी अनुपस्थित हैं।**

*नैतिकता आवेदनों के लिए 18-आइटम वाली कीवर्ड चेकलिस्ट, उसके निहित सुरक्षा उपायों के साथ एक सलाहकारी जोखिम स्तर, और सबमिशन के साथ संलग्न करने योग्य Markdown + SARIF निर्यात।*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## यह क्या करता है

- **`irb_check`** — 18 आइटम: शीर्षक, PI/संपर्क, उद्देश्य, अध्ययन डिज़ाइन, प्रतिभागी/पात्रता, भर्ती, सूचित सहमति, नाबालिगों का assent, जोखिम, लाभ, गोपनीयता/डेटा संरक्षण, संवेदनशील समूह, मुआवज़ा, हितों का टकराव, डेटा प्रतिधारण, प्रसार, पशु नैतिकता (3R) और जैव-सुरक्षा/मानव नमूने। उपस्थित आइटमों को कैरेक्टर लोकेटर मिलते हैं; अनुपस्थित मुख्य आइटमों को सलाह मिलती है।
- **`irb_risk`** — संरचित फ़्लैग (संवेदनशील समूह, नाबालिग, कैदी, गर्भावस्था, संज्ञानात्मक कमी, छल, संवेदनशील विषय, आक्रामक प्रक्रिया, जैविक नमूने, आनुवंशिक डेटा, मानव चुनौती, जीन थेरेपी, स्वचालित निर्णय) → सलाहकारी स्तर और प्रत्येक कारक के लिए आवश्यक सुरक्षा उपाय।
- **`irb_export`** — Markdown (आइटम तालिका, जोखिम तालिका, सुरक्षा उपाय) + SARIF 2.1.0, और आवेदन जाँचे जाने पर REP साक्ष्य भी।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-flow-v5-light.svg" width="100%" alt="dsh-irb संरचना: आवेदन का टेक्स्ट या वर्कस्पेस पथ containment जाँच के साथ पढ़ा जाता है, 18 कीवर्ड आइटमों पर जाँचा जाता है, pass, warn और skipped के साथ REP checks[] के रूप में दर्ज होता है, सलाहकारी जोखिम स्तर के साथ जोड़ा जाता है, और Markdown तथा SARIF 2.1.0 में निर्यात होता है">
</picture>

*संरचना: पढ़ें → जाँचें → निर्यात करें; `checks[]` और सलाहकारी `risk` दो आउटपुट हैं, और अनुपस्थित वैकल्पिक आइटम `code: not_applicable` के साथ `skipped` रहता है, कभी pass नहीं। आरेख के अंदर के टोकन लेबल असली टूल, आइटम और फ़ील्ड नाम हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए काम करता है।*

## यह क्या नहीं करता

- **कोई स्वीकृति नहीं, कोई कानूनी सलाह नहीं।** चेकलिस्ट IRB/IACUC के निर्णय का विकल्प नहीं है; निर्यात यह बताता है।
- **पर्याप्तता का निर्णय नहीं।** यह देखता है कि कथन मौजूद है या नहीं, यह नहीं कि वह पर्याप्त है।
- **जोखिम वर्गीकरण का मानक नहीं।** स्तर सलाहकारी है और समिति द्वारा पुष्टि किया जाना चाहिए।
- **DOCX/PDF नहीं।** `.md`/`.txt` में बदलें (PDF टेक्स्ट: `dsh-doc-anchor`)।
- **सबमिशन पोर्टल एकीकरण नहीं।**

## जोखिम कारक और सुरक्षा उपाय

| फ़्लैग | सुझाया गया सुरक्षा उपाय |
|---|---|
| संवेदनशील समूह | अतिरिक्त सहमति/assent प्रक्रियाएँ और स्वतंत्र निगरानी |
| नाबालिग | आयु-उपयुक्त assent और माता-पिता की सहमति |
| कैदी | स्वतंत्र अधिवक्ता और दबाव के विरुद्ध सुरक्षा |
| गर्भवती महिलाएँ/भ्रूण | भ्रूण और मातृ जोखिम का विशिष्ट आकलन |
| संज्ञानात्मक कमी | क्षमता आकलन और अधिकृत प्रतिनिधि की सहमति |
| छल | डीब्रीफ़िंग और पूर्ण प्रकटीकरण से उचित छूट |
| संवेदनशील विषय | रेफ़रल मार्ग और साक्षात्कारकर्ता प्रशिक्षण |
| आक्रामक प्रक्रिया | नैदानिक निगरानी, प्रतिकूल घटना रिपोर्टिंग और रोकने के नियम |
| जैविक नमूने | नमूना प्रबंधन, जैव-सुरक्षा और द्वितीयक उपयोग की सहमति |
| आनुवंशिक डेटा | विशिष्ट सहमति और आकस्मिक-खोज नीति |
| मानव चुनौती | सुरक्षा निगरानी बोर्ड और खुराक-वृद्धि नियम |
| जीन थेरेपी | दीर्घकालिक फ़ॉलो-अप और नियामक स्वीकृति |
| स्वचालित निर्णय | मानव समीक्षा और अपील का मार्ग |

## टूल

### `irb_check`

`{ text? | path?, persist? }` → `{ ok, analysis, evidenceId?, recordPath? }`.

### `irb_risk`

`{ vulnerableGroups?, minors?, prisoners?, pregnantWomen?, cognitiveImpairment?, deception?, sensitiveTopics?, invasiveProcedure?, biologicalSamples?, geneticData?, humanChallenge?, geneTherapy?, aiDecisionMaking? }` → `{ ok, risk }`.

### `irb_export`

`{ analysis, risk?, title? }` → `{ ok, markdown, sarif }`.

### त्रुटि कोड

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `STORE_ERROR`

## संगतता और इंस्टॉल

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (2026-12-18 को सत्यापित); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर परीक्षित), केवल ESM |
| Peer | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| रनटाइम निर्भरताएँ | **शून्य** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-irb
dsh --profile <name> --dump-config | grep dsh-irb
```

## कॉन्फ़िगरेशन

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` होने पर कुछ भी माउंट नहीं होता |
| `root` | `.irb` | स्टोर/रिकॉर्ड की जड़ |
| `workspaceRoot` | `process.cwd()` | आवेदन के पथ इसी के अंदर हल होने चाहिए |
| `maxChars` | `1000000` | कैरेक्टर सीमा (विफल होती है, कभी काटती नहीं) |
| `persist` | `true` | जाँचे गए आवेदन को REP साक्ष्य + रिकॉर्ड के रूप में रखें |

## सुरक्षा सीमाएँ

- आवेदन पर केवल पढ़ें; लिखें केवल `root` के अंतर्गत।
- `realpath` containment; DOCX/PDF को रूपांतरण संकेत के साथ अस्वीकार किया जाता है।
- `persist: true` (डिफ़ॉल्ट) के साथ जाँचे गए आवेदन का टेक्स्ट `root` के अंतर्गत REP साक्ष्य के रूप में रखा जाता है; इसमें व्यक्तिगत डेटा हो सकता है, इसलिए `persist: false` रखें या स्टोर को उसी अनुसार सुरक्षित करें।
- आवेदन का टेक्स्ट डेटा है; निर्देश जैसी सामग्री कभी निष्पादित नहीं होती।

## मूल्यांकन

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, `docs/assets/dsh-irb-tool-card-2026-12-13.png`: टूल का वास्तविक आउटपुट `make-session.mjs` से होस्ट द्वारा सत्यापित v4 सत्र fixture बनाया गया, अलग `DSH_HOME` में DSH v0.3.0-rc.1 Web UI ने उसे रेंडर किया और Playwright से स्क्रीनशॉट लिया गया (2026-12-13; इस रिपॉज़िटरी में `samples/quickstart` नहीं है, इसलिए इनपुट टूल स्कीमा और README से बनाया गया न्यूनतम वैध इनपुट है और spec में `input_constructed: true` के रूप में चिह्नित है; कैप्चर पाइपलाइन: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md))। पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए `docs/assets/` में बने रहते हैं।

![dsh-irb टेस्ट सूट: 3 टेस्ट फ़ाइलों का इलस्ट्रेटिव मॉकअप — 6 चेकलिस्ट टेस्ट, 7 रनटाइम और टूल टेस्ट तथा माउंट कॉन्ट्रैक्ट सभी पास](https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-demo.gif)

*एनिमेटेड: 2026-11-21 को असली `pnpm test` का आउटपुट (3 टेस्ट फ़ाइलें)। इस प्लगइन में CLI नहीं है, इसलिए उसका अपना टेस्ट सूट ही रन है — चेकलिस्ट, सलाहकारी जोखिम, REP रिकॉर्ड और निर्यात।*

**14 टेस्ट**: चेकलिस्ट के उपस्थित/अनुपस्थित आइटम और मुख्य-अनुपस्थित सूची, सामान्य सहमति/नैतिकता-समिति उल्लेख जिन्हें assent/पशु सामग्री नहीं माना जाता, खाली टेक्स्ट अस्वीकृति, न्यूनतम जोखिम, नाबालिग + छल के सुरक्षा उपाय, सभी तेरह जोखिम फ़्लैग, रनटाइम (REP रिकॉर्ड की वैधता, अनुपस्थित वैकल्पिक जाँचें skipped के रूप में दर्ज, traversal/बाइनरी/अत्यधिक आकार/खाली की अस्वीकृति), विकृत analysis/risk के विरुद्ध टूल गार्ड, टूल स्कीमा, जाँच से जोखिम और निर्यात तक एंड-टू-एंड, विफलता शाखाएँ, पैकेज कॉन्ट्रैक्ट।

किसी बेंचमार्क का दावा नहीं: कीवर्ड की उपस्थिति fixture द्वारा तय है; नैतिकता आवेदनों का कोई लेबल किया गया कॉर्पस नहीं है।

## ज्ञात सीमाएँ (v0.1)

- केवल अंग्रेज़ी/चीनी कीवर्ड संकेत; अलग ढंग से लिखा कथन छूट सकता है।
- जोखिम फ़्लैग कॉलर से आते हैं, आवेदन के टेक्स्ट से नहीं।
- किसी विशेष क्षेत्राधिकार के नियम नहीं (HIPAA, GDPR, 涉及人的生命科学和医学研究伦理审查办法 के विवरण)।
- 3R कीवर्ड जाँच से आगे पशु-प्रोटोकॉल अनुभाग संरचना नहीं।

## लाइसेंस

Apache-2.0. रनटाइम में कोई तृतीय-पक्ष कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
