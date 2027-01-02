# dsh-irb

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness용 18개 항목 제출 전 연구윤리 체크리스트, 보호 조치가 포함된 구조화 참고 위험 수준 및 Markdown/SARIF 2.1.0 내보내기.**

![dsh-irb 도구 결과 카드](docs/assets/dsh-irb-tool-card-2026-12-13.png)

### 먼저 시도해 보기

> `ethics-draft.md`에 `irb_check`를 실행하고, 인간 설문 참여자 연구에 대해 `irb_risk`로 위험을 평가한 뒤 누락된 필수 항목을 나열해 줘.

## 개요

`dsh-irb`는 연구자가 윤리심의위원회(IRB) 제출 전에 완전한 신청서를 준비할 수 있도록 돕습니다. 문자 위치 로케이터가 포함된 18개 항목 스타터 키워드 체크리스트로 초안을 점검하고, 13개 구조화 위험 플래그를 참고 위험 수준과 구체적 보호 조치로 매핑하며, 선택적 REP v1 증거 저장 및 Markdown/SARIF 2.1.0 내보내기를 제공합니다.

## 빠른 시작

DeepSeek Harness 프로필에 `dsh-research-core`와 `dsh-irb`를 설치합니다.

```bash
dsh plugin --profile <name> add dsh-research-core dsh-irb
```

윤리 신청서 초안(`.md`/`.txt`)에 `irb_check`를 실행하고 `irb_risk`로 위험 요소를 평가한 뒤 `irb_export`로 Markdown + SARIF 요약을 내보내세요.

## 핵심 기능

- **18개 항목 윤리 체크리스트(`irb_check`)**: 연구 제목, 연구책임자/연락처, 목적, 설계, 참여자/선정 기준, 모집, 사전 동의, 미성년자 승낙, 위험, 이익, 비밀유지/데이터 보호, 취약 집단, 보상, 이해충돌, 데이터 보관, 공개, 동물윤리(3Rs), 생물안전/인체유래물을 점검합니다.
- **참고 위험 및 보호 조치 매핑(`irb_risk`)**: 13개 구조화 플래그(취약 집단, 미성년자, 수용자, 임신, 인지 장애, 기만, 민감 주제, 침습 절차, 생물 시료, 유전 데이터, 인체 도전 시험, 유전자 치료, 자동화 의사결정)를 참고 위험 수준과 필수 보호 조치로 연결합니다.
- **Markdown, SARIF 2.1.0 및 REP v1 내보내기(`irb_export`)**: 항목표, 위험 요약, 보호 조치를 출력하며 누락된 선택 항목은 절대 `pass`가 아닌 `skipped`(`not_applicable`)로 표시합니다.

## 동작 방식

![dsh-irb 체크리스트 및 위험 워크플로](docs/assets/dsh-irb-flow-v5-light.svg)

1. `irb_check`가 인라인 텍스트 또는 `workspaceRoot` 내 로컬 파일을 읽고 18개 항목의 문자 오프셋을 찾습니다.
2. `irb_risk`가 호출자가 제공한 불리언 위험 플래그를 평가해 구체적 보호 권고를 부착합니다.
3. `irb_export`가 통합 Markdown 및 SARIF 2.1.0 보고서를 생성하며 선택적 REP v1 저장을 지원합니다.

## 명령, 도구 및 UI

| 도구 | 용도 |
| --- | --- |
| `irb_check` | 문자 로케이터와 보완 조언을 포함해 18개 윤리 신청 항목 점검 |
| `irb_risk` | 13개 구조화 위험 플래그로 참고 위험 수준과 보호 조치 산출 |
| `irb_export` | 항목표, 위험표, 보호 조치를 Markdown 및 SARIF 2.1.0으로 내보내기 |

## 설정

13개 위험 플래그 보호 조치 매핑, `persist` 개인정보 설정, 문자 수 제한 및 오류 코드는 [docs/configuration.md](docs/configuration.md)에 문서화되어 있습니다.

## 보안 경계, 권한 및 알려진 제한 사항

- **개인정보 주의**: `persist: true`(기본값)일 때 점검된 신청서 텍스트가 `root` 아래 REP 증거로 저장됩니다. 저장되면 안 되는 민감 개인정보가 포함된 경우 `persist: false`로 설정하세요.
- **오프라인·읽기 전용**: 신청서 파일을 수정하지 않으며 네트워크 요청을 전혀 보내지 않고 텍스트를 엄격히 데이터로 취급합니다.
- **스타터 체크리스트 전용**: IRB/IACUC 승인이나 법률 자문이 아니며 키워드 존재 여부만으로 윤리적 적정성을 판단하지 않습니다. DOCX/PDF는 먼저 `.md`/`.txt`로 변환(또는 `dsh-doc-anchor`로 추출)하세요.

## 호환성

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`(`0.4.1-alpha.1` PTC 기본 모드 호환) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · 라이선스: Apache-2.0

## 확장 및 고급 사용법

- **`dsh-dmp` 및 `dsh-dataset-card`와 연계**: 윤리 신청서, 데이터 관리 계획(DMP), 데이터시트 간 비밀유지·보관·비식별화 진술을 일치시킬 수 있습니다.

## 자주 묻는 질문

**`irb_risk`가 연구의 면제 심의 또는 최소 위험 여부를 공식 분류하나요?**
아니요. 위험 수준은 참고용이며 소속 기관의 IRB/IACUC 위원회에서 최종 확인해야 합니다.

**누락된 선택 항목이 `pass` 대신 `skipped`로 표시되는 이유는 무엇인가요?**
부재한 선택 항목을 `skipped`(`not_applicable`)로 표시해야 통과 건수를 부풀리지 않고 정직한 감사 기록을 유지할 수 있습니다.

## 생태계 및 상호운용성

`dsh-irb`는 `dsh-research-core`, `dsh-dmp`, `dsh-dataset-card`, `dsh-grant-cn`, `dsh-academic-workbench`와 연동됩니다. 전체 플러그인 패밀리는 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 License](LICENSE)로 배포됩니다. 커뮤니티 플러그인이며 DeepSeek과 공식 제휴 관계가 없습니다.
