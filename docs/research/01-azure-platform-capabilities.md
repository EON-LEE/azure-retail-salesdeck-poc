# 1. Azure GenAI·에이전트 플랫폼 역량 (리테일 데모 관점)

> 조사일: 2026-12-09 · 범위: Microsoft Foundry(모델·Agent Service·Foundry IQ·Foundry Tools), Microsoft Agent Framework, Copilot Studio/M365/Agent 365, 데이터·검색(Cosmos DB·PostgreSQL·Fabric·Maps), 음성·비전·언어, 앱/인프라 빌딩블록, Korea Central 가용성·데이터 레지던시, Ignite 2026(2026-11-17~20)·Build 2026 발표, 데모 예산용 가격 포인터. 이미지/영상 생성·아바타·가상 피팅 상세는 2번 보고서 영역(여기서는 목록만).

---

## 핵심 요약

- **명칭이 바뀌었다 — 덱 표기부터 고쳐야 함.** Azure AI Studio/Azure AI Foundry → **Microsoft Foundry**, Azure AI Services → **Foundry Tools**, Assistants API → **Responses API(Agents v2)** [13]. 그리고 2026-11에 **Azure AI Search → "Foundry IQ (Azure AI Search)"**로 개명(엔드포인트·SDK·과금 미터명은 그대로) [18].
- **모델 세대가 GPT-6으로 넘어갔다.** Foundry에는 `gpt-6-astra/luna/sol`(2026-09), `gpt-6.1-sol/terra`(2026-09~10), **`gpt-6.2-astra/sol`(2026-11-17)** 와 GPT-5.x(5.1~5.6)가 함께 있다. 모두 Responses API·멀티에이전트 오케스트레이션(preview)·computer use를 지원하고 1.05M 컨텍스트를 갖는다 [5]. 파트너 모델은 Claude(Opus 5.5/Sonnet 5.5/Haiku 5.5 Azure-hosted GA), Grok 4.7, DeepSeek V4, Kimi K3.1, Mistral Large 3, MAI(Thinking-1·Image·Voice-2·Transcribe-2), Microsoft-Decision-1.1(GA)이며, 카탈로그 전체는 1.1만 개 이상이다 [2][5][8].
- **Foundry Agent Service는 GA이고 Korea Central에서 prompt·hosted·voice 에이전트와 Private VNet을 모두 지원한다** [10][11]. Korea Central에서는 Computer Use를 뺀 거의 모든 도구(A2A, Foundry IQ, Browser Automation, Code Interpreter, Fabric Data Agent, File Search, MCP, OpenAPI, SharePoint, Web Search)를 쓸 수 있다 [10].
- **Ignite 2026 GA 항목:** voice agents(웹 + 전화: Teams Phone/Twilio, SIP는 preview), A2A tool, Computer use, Browser automation, Web Search(Web IQ, prompt agent), multi-turn evaluation·Insights, Azure AI Gateway(독립 서비스) [2][3][12][32]. 앞서 Build 2026에서는 Foundry IQ knowledge bases GA, Voice Live prompt agents GA가 나왔다 [4]. Microsoft Agent Framework 1.0은 2026-04-03 GA(.NET/Python) [14].
- **Korea Central 데이터 레지던시는 배포 유형별로 갈린다** [6][7].
  - Global Standard: GPT-6.x/5.x 전부 가능.
  - Data Zone(APAC) Standard: 일부 모델만 가능(gpt-6.2-sol/astra, 6.1-sol/terra, 5.6-sol, 5.4, 5.4-mini, 5.2, model-router, 임베딩).
  - 국내(Regional) Standard: `text-embedding-3-large` 하나뿐.
  - 국내 처리가 필수라면 Regional PTU(gpt-5.4/5.4-mini/5.2/5/4.1 등)가 필요하다.
- **Korea Central에 없는 것(데모 설계 시 해외 리전을 같이 써야 함):**
  - gpt-realtime 계열 native speech-to-speech, gpt-image·sora-2: APAC에서 South India만 realtime 제공 [6].
  - Claude 모델 배포: 리전 자체가 없다. 또 **한국 소재 EA(Enterprise Agreement) 구독은 Claude 구매 대상에서 제외**된다 [9].
  - Content Understanding(APAC은 Japan East·SEA·Australia East만) [20].
  - TTS avatar, Live interpreter [16].
- **한국어 음성은 충분하다.** HD 음성 `ko-KR-SunHi/Hyunsu:DragonHDLatestNeural`, MAI-Voice-2 한국어 음성(`ko-KR-Haena`, `ko-KR-Junho`), Korea Central STT(실시간·fast·batch·custom speech)가 있다 [16][17]. 다만 Korea Central의 Voice Live는 cascaded LLM + Global 처리만 된다 [16].
- **가드레일의 한국어 품질은 검증이 필요하다.** Content Safety 유해성 분류기의 학습·검증 언어(중·영·불·독·이·일·포·서)에 한국어가 없고, Prompt Shields는 주로 영어로 평가되었다 [25].
- **비전 퇴역 주의:**
  - Image Analysis 3.2/4.0은 2028-09-25 퇴역(이관 계획 시한 2026-09-25 경과) [22].
  - Product Recognition·커스텀 모델은 2025-03-31 퇴역 [23](2차).
  - Spatial Analysis 문서 URL은 현재 Content Understanding 비디오 문서로 리디렉션된다 [21]. 진열·동선 비전 데모는 GPT 비전이나 직접 구축 모델로 설계해야 한다.
- **가격(2026-12-09 Azure Retail Prices API 정가, Global, 1M 토큰 입력/출력)** [40]
  - 주요 모델: gpt-6.2-sol $2/$10, gpt-6.1-terra $1/$5, gpt-6-luna $0.10/$0.50, gpt-5.4-mini $0.75/$4.50, gpt-5.4-nano $0.20/$1.25.
  - Data Zone 할증: Korea Central APAC Data Zone은 Global 대비 +20%, US Data Zone은 +10%(동일 API 비교).
  - 라이선스: Agent 365는 2026-05-01 GA, 사용자당 월 $15 [39].

---

## A. 명칭·상태 변경 (Old → New)

| 이전 명칭/상태 | 현재(2026-12) | 비고·출처 |
|---|---|---|
| Azure AI Studio / Azure AI Foundry | **Microsoft Foundry** | hub 기반 프로젝트는 "Foundry (classic)" 포털로 분리, 신규 투자는 Foundry 프로젝트에 집중 [13] |
| Azure AI Services | **Foundry Tools** (예: "Azure Speech in Foundry Tools") | [13][16] |
| Azure AI Search | **Foundry IQ (Azure AI Search)** (2026-11) | `Microsoft.Search` 리소스·`*.search.windows.net`·SDK·미터명은 그대로 [18] |
| Assistants API (Agents v0.5/v1) | **Responses API (Agents v2)**; Threads/Runs → Conversations/Items/Responses | [13] |
| AI Gateway tier in API Management(preview) | **Azure AI Gateway**(독립 관리형 서비스, GA, Ignite 2026) | [32] |
| Document Intelligence와 Content Understanding 별도 경험 | **통합 경험**(2026-12) | [19] |
| managed fine-tuning | **Managed Training**(개명) + Programmed Training(preview) | [2] |
| Azure Vision Image Analysis 3.2/4.0 | **2028-09-25 퇴역 예정**(이관 계획 권고 시한 2026-09-25) | [22] |
| Product Recognition, Custom Image Classification/Object Detection(Image Analysis 4.0 model customization) | **2025-03-31 퇴역** | [23](검색 요약 기반, 2차) |
| Spatial Analysis | 문서 URL이 Content Understanding video overview로 리디렉션됨(2026-12-09 확인) → 사실상 퇴역·대체로 판단(정확한 퇴역일 미확인) | [21] |
| gpt-5-chat / gpt-5.1-chat / gpt-5.2-chat / gpt-5.3-chat | **퇴역(2026-05-13 / 2026-06-29)**. 채팅 최신 동작은 `gpt-chat-latest`(preview)로 제공 | [5] |
| Content Understanding preview 관리형 생성 모델 용량 | 퇴역. GA(2025-11-01 API)부터는 고객 Foundry 모델 배포(BYO)를 쓴다 | [19] |

---

## B. 모델 카탈로그 (리테일 데모 관련)

### B-1. OpenAI 모델 (Foundry Models "sold by Azure")

| 계열 | 모델(버전) | 리테일 데모 활용 | 상태 | Korea Central | Global 정가(1M tok, 입력/캐시/출력)[40] |
|---|---|---|---|---|---|
| GPT-6.2 | `gpt-6.2-sol`(2026-11-17), `gpt-6.2-astra`(2026-11-17) | 쇼핑 에이전트 오케스트레이터, 복잡한 반품·정책 추론, 멀티에이전트 | GA(모델 표에 preview 표기 없음) | Global ✅ · Data Zone ✅ · Flex ✅ | sol $2.00/$0.10/$10.00 · astra $8.00/$0.40/$40.00 (short context) |
| GPT-6.1 | `gpt-6.1-sol`(2026-09-29), `gpt-6.1-terra`(2026-10-26) | 범용 에이전트, Voice Live cascaded(6.1-sol은 Pro 티어) | GA | Global ✅ · DZ ✅ · Global PTU(6.1-sol) | sol $2/$0.10/$10 · terra $1/$0.05/$5 |
| GPT-6 | `gpt-6-astra`, `gpt-6-sol`, `gpt-6-luna`(2026-09) | luna = 대량 분류·태깅·속성 추출(초저가). luna는 Decisions API 지원 | GA | Global ✅ · Global PTU ✅ (DZ 없음) | astra $10/$1/$50 · sol $2/$0.20/$10 · luna $0.10/$0.01/$0.50 |
| GPT-5.6 | `gpt-5.6-sol/terra/luna`(2026-07-09) | 비용·성능 중간 티어 | GA | Global ✅ · DZ(5.6-sol) · Regional ❌ | sol $4/$0.40/$20 · terra $2/$0.20/$12 · luna $0.20/$0.02/$1.20 |
| GPT-5.5 / 5.4 | `gpt-5.5`, `gpt-5.4`, `gpt-5.4-pro/mini/nano` | 5.4-mini/nano: 카탈로그 대량 생성. **Regional PTU 가능(국내 처리)** | GA | Global ✅ · DZ(5.4, 5.4-mini) · Regional PTU(5.4, 5.4-mini) | 5.5 $5/$0.50/$30 · 5.4 $2.50/$0.25/$15 · 5.4-mini $0.75/$0.075/$4.50 · 5.4-nano $0.20/$0.02/$1.25 |
| GPT-5 이하 | `gpt-5`, `gpt-5-mini/nano`, `gpt-4.1`, `gpt-4o`, o-series | 레거시 비교, Regional PTU 후보 | GA | Global ✅, Regional PTU(gpt-5, 5-mini, 4.1, 4o 등) | gpt-5-mini $0.25/$0.025/$2.00 · gpt-5-nano $0.05/$0.005/$0.40 |
| gpt-chat-latest | `gpt-chat-latest`(2026-10-07 등) | ChatGPT 최신 동작 체험(데모 전용) | **Preview**(프로덕션 비권장) | Global ✅ · DZ ✅ | — |
| 오디오 | `gpt-realtime-2.1`/`-mini`(2026-07-07), `gpt-realtime-translate`, `gpt-realtime-whisper`, `gpt-live-transcribe`, `gpt-transcribe`, `gpt-4o-mini-tts` | 음성 쇼핑·CS(S2S), 실시간 통역 | GA(일부 preview) | **❌ (APAC은 South India만)** | Voice Live 단가는 J절 참조 |
| 임베딩 | `text-embedding-3-large/small` | 상품 벡터 검색 | GA | Global ✅ · DZ ✅ · **Regional ✅(3-large만)** | DZ(US) 기준 3-large $0.143, 3-small $0.022 per 1M |
| 이미지/비디오 | `gpt-image-1/1.5/2`, `gpt-image-2.5-flare/sunburst`, `sora-2`(preview) | 2번 보고서 영역 | 혼재 | ❌(APAC 미제공) | gpt-image-2 이미지 출력 $30/1M tok · sora-2 $0.10/초 |
| 라우터 | `model-router`(2025-11-18) | 비용 최적화 데모(질문 난이도별 자동 라우팅) | GA. Ignite 2026 신기능(`model="auto"`, Responses/Messages API, 라우팅 제어)은 preview | Global ✅ · DZ ✅ | 하위 모델 단가 |
| 오픈웨이트 | `gpt-oss` | 온프레미스·AKS 시나리오 | GA | — | — |

출처: [5][6][40]. 상태는 모델 표의 preview 표기를 기준으로 했다. GPT-6 계열 short/long context는 별도 요금이다 [5].

### B-2. 파트너·Microsoft 모델

| 모델 | 리테일 데모 활용 | 상태 | Korea Central | 출처 |
|---|---|---|---|---|
| **Claude** Opus 5.5 / Opus 5.5 Fast / Opus 5 / Opus 4.8 / Sonnet 5.5 / Sonnet 5 / Haiku 5.5 / Haiku 4.5 (Hosted on Azure) | 장시간 에이전트, 문서 작성, computer use | Azure-hosted **GA**. Fable 5.x는 Anthropic 인프라 preview, Mythos는 gated research preview | **❌ 배포 리전 없음**(Global: US 리전·Sweden Central). Data Zone은 US만. **한국 소재 EA 구독은 구매 불가**(CSP 구독은 국가와 무관하게 불가). Marketplace·CCU 과금. Foundry 기본 콘텐츠 필터 없음 | [8][9] |
| SpaceXAI **Grok** 4.7(GA), 4.6/4.3/4-20(preview), 4.1-fast | 대안 LLM | GA/preview 혼재 | Global ✅ | [5][6] |
| **DeepSeek** V4-Pro, V4-Flash, V3.2(-Speciale) | 저가 추론 | GA. 일부 preview. 언어 표기 en/zh | Global ✅ | [5][6] |
| **Moonshot Kimi** K3.1-Pro, K2.5~2.7 | 대안 LLM | GA/preview | Global ✅(K2.x) | [5][6] |
| **Mistral** Large 3(preview), mistral-large-4-latest(preview), medium-3-5, `mistral-ocr-4-0`, `mistral-document-ai-2512` | OCR·문서 추출(언어 표기 en) | 혼재 | Global ✅(Large 3, ocr-4-0 등) | [5][6] |
| **Meta Llama** 4 Maverick, 3.3-70B | 오픈 모델 비교 | GA | Global ✅ | [5][6] |
| **Cohere** command-a(+plus preview), rerank v4/v5, **Embed-V5-Pro/Fast**(텍스트+이미지 융합 임베딩, ko 지원) | 멀티모달 상품 검색·리랭킹 | GA/preview | command-a·rerank v4 Global ✅. Embed-V5는 KC 목록에 없음 | [5][6] |
| **Microsoft-Decision-1.1** | 보정 확률 점수 기반 분류·판정(리뷰 분류, LLM-as-judge) | **GA**(Ignite 2026). 입력 $0.042/1M부터(출력 포함) | **Data Zone(APAC) ✅** | [2][5][6] |
| **MAI-Thinking-1** | 추론 LLM | Preview | Global ✅ | [5][6] |
| MAI-Image-2.5/2.6/2.7(-Flash), FLUX.2 등 | 2번 보고서 영역(MAI-Image 언어 표기 `en`) | Preview(MAI-Image-2.7은 Ignite 2026 public preview) | FLUX Global ✅, MAI-Image KC 목록 없음 | [2][5][6] |
| Phi-4 계열 | 엣지·저비용 | GA | Global ✅ | [6] |
| fal 비디오(Kling, LTX, MiniMax), Baseten on Foundry | 2번 보고서 영역 | Preview(Ignite 2026) | 미확인 | [2] |

### B-3. 모델 커스터마이징·운영

- **Fine-tuning**
  - Managed Training: o4-mini RFT. GPT-5 RFT는 초대가 필요하다.
  - Programmed Training(preview, Ignite 2026): Qwen3.x, gpt-oss-120b 등 LoRA. RL Environments는 private preview.
  - **Korea Central은 Global Managed Training과 Programmed Training 모두 지원 리전이다** [2][5].
- **Managed Compute** GA(150개 이상 모델), Bring Your Own Weights(limited public preview) [2].
- **Foundry Local** GA(2026-04-10, 온디바이스) [38].
- **Instant access(preview)**: 배포 없이 모델명만으로 호출할 수 있어 데모 준비 시간을 줄인다 [7].

---

## C. 배포 유형과 Korea Central(한국 중부) 가용성 상세

### C-1. 배포 유형 정의 [7]

| 유형 | 추론 처리 위치 | 과금 | 비고 |
|---|---|---|---|
| Global Standard / Global PTU / Global Batch | 모든 Azure 리전 | 토큰 / PTU / 배치 50% 할인 | 신모델이 가장 먼저 나오고 가장 싸다. Flex(저가 지연 허용)·Priority 처리 옵션 |
| Data Zone Standard / PTU / Batch | Microsoft 지정 데이터존(**US, EU, APAC**) 내 | 동일 | APAC 존은 "multiple Asia Pacific regions"를 포함하고, Microsoft가 사전 통지 없이 리전을 추가할 수 있다 |
| Standard(Regional) / Regional PTU | **고객 지정 Azure geography 내** | 토큰 / PTU | 출시가 가장 늦고 출시일 보장이 없다 |
| 공통 | 저장 데이터(at rest)는 지정 geography에 남는다 | — | Azure Policy로 특정 SKU(예: GlobalStandard)를 차단할 수 있다 |

### C-2. Korea Central에서 배포 가능한 OpenAI 모델 (지역 가용성 문서 표 추출, 2026-12-09 확인) [6]

| 배포 유형 | Korea Central 가능 모델 |
|---|---|
| **Global Standard** | gpt-6.2-astra/sol, gpt-6.1-sol/terra, gpt-6-astra/luna/sol, gpt-5.6-sol/terra/luna, gpt-5.5, gpt-5.4(pro/mini/nano), gpt-5.3-codex, gpt-5.2(+codex), gpt-5.1 계열, gpt-5(mini/nano/pro/codex), gpt-4.1 계열, gpt-4o(mini), gpt-chat-latest, model-router, text-embedding-3-large/small, ada-002 |
| Flex(Global Standard) | gpt-6.2-astra/sol, gpt-6.x, gpt-5.6-* |
| **Data Zone Standard (APAC)** | gpt-6.2-astra/sol, gpt-6.1-sol/terra, gpt-5.6-sol, gpt-5.4, gpt-5.4-mini, gpt-5.3-codex, gpt-5.2, gpt-chat-latest, model-router, text-embedding-3-large/small, ada-002, (비OpenAI) Microsoft-Decision-1.1 |
| **Standard (Regional, 국내 처리)** | **text-embedding-3-large만** |
| Global PTU | gpt-6-astra/luna/sol, gpt-6.1-sol, gpt-5.6-luna/terra, gpt-5.5, gpt-5.4(mini), gpt-5.x, gpt-4.1/4o 계열, o1/o3/o3-mini/o4-mini |
| Data Zone PTU (APAC) | gpt-5.2, gpt-5.6-sol |
| **Regional PTU (국내 처리)** | gpt-5.4, gpt-5.4-mini, gpt-5.2, gpt-5, gpt-5-mini, gpt-4.1, gpt-4.1-mini, gpt-4o, gpt-4o-mini, o3-mini |
| 비OpenAI Global Standard | Cohere command-a(+plus), rerank v4, DeepSeek V3.2/V4, FLUX(1.1-pro, Kontext-pro, 2-flex, 2-pro), Grok 4.x, Kimi K2.5~2.7, Llama 3.3/4 Maverick, MAI-Thinking-1, Mistral Large 3/large-4/medium-3-5/ocr-4-0, Phi-4 계열 |
| **불가** | gpt-realtime·gpt-audio·transcribe 계열(APAC은 South India만), gpt-image·sora-2(APAC 미제공), Claude 전 모델 |

> 주의: 지역 가용성 문서의 메타 갱신일은 2026-10-19로 표시되지만, 표에는 2026-11-17 출시 모델이 들어 있다. 고객 제출 전에 포털에서 다시 확인해야 한다.

---

## D. 에이전트 스택

### D-1. Foundry Agent Service (GA) [10][11][3][2][4]

| 구성요소/도구 | 상태(2026-12) | Korea Central | 리테일 데모 활용 |
|---|---|---|---|
| Prompt agents(선언형) | GA | ✅ | 쇼핑·CS 에이전트 신속 프로토타입 |
| **Hosted agents**(BYO 코드·컨테이너, VM 격리 세션, Responses/Invocations/WebSocket/Activity 프로토콜) | GA(Ignite 2026: shared subnet IP·egress 제어·장기 실행 복원 GA. memory snapshot·private CA·Azure Policy는 preview. AKS 배포는 2026-12 초 preview 목표) | **✅(지원 리전 목록에 포함)** | MAF·LangGraph·Claude Agent SDK·OpenAI Agents SDK 코드 에이전트 호스팅. 세션당 vCPU/메모리 과금 |
| **Voice-based agents**(Voice Live 연동) | **GA**(일부 preview) | ✅ | 전화·웹 음성 CS. 세션 최대 60분 |
| 음성 채널 | Preview web app. 전화: **Teams Phone extensibility(ACS 필요), Twilio, SIP(preview)**. 아웃바운드 call-job API. Genesys는 Ignite 블로그에만 언급. **전화 채널은 네트워크 격리(VNet 주입·공용 접근 차단) 프로젝트에서 미지원** | — | 콜센터·주문 확인 아웃바운드 |
| Foundry IQ 도구(지식베이스) | GA | ✅ | 카탈로그·정책 RAG |
| File Search / Code Interpreter / Function / OpenAPI / MCP | GA | ✅ | 주문·재고 API 연동 |
| **A2A tool** / prompt agent A2A 엔드포인트 | GA(Ignite 2026). hosted agent A2A는 preview | ✅ | 리테일러 에이전트 ↔ 파트너 에이전트 |
| **Browser Automation** | GA(Ignite 2026 블로그 기준 "10월 19일부터 GA" → 2026-10-19로 해석. Ignite 2026에 Live View·Take control·세션 녹화 추가. 사설 VNet 앱 접근은 preview) | ✅ | 경쟁사 가격·재고 모니터링, 레거시 백오피스 웹 조작 |
| **Computer Use** | GA(Ignite 2026) | **❌** | 레거시 POS·ERP UI 자동화(KC 불가 → 해외 리전) |
| Web Search(Web IQ) / Grounding with Bing(Custom) Search | GA(prompt agents) | ✅ | 트렌드·실시간 정보. Web IQ $1/1K calls부터 |
| SharePoint / Fabric Data Agent / Work IQ | GA / GA / preview | ✅ | 매장 SOP, HQ 데이터, M365 맥락 |
| Image Generation tool | GA | 도구 표에는 ✅. 단 gpt-image 모델은 KC 배포 불가 → 실사용 확인 필요 | 2번 영역 |
| Deep Research(`o3-deep-research`, Agent Service 전용) | 제공(상태 표기 미확인) | 미확인 | 상권·트렌드 리서치 |
| Memory(사용자·세션·procedural) | Preview | — | 개인화 쇼핑 비서 |
| Toolbox(버전 관리 도구 묶음 → 단일 MCP 엔드포인트), Tool policy | Toolbox 상태 미표기 / Tool policy preview | — | 거버넌스 데모 |
| Microsoft Copilot harness(파일·쉘·웹·서브에이전트 내장) | Preview | ✅ | 범용 업무 에이전트 |
| Routines(스케줄 실행) | Preview(Build 2026) | — | 야간 가격 점검·리포트 |
| 데이터 저장 | Basic: Microsoft 관리 저장소(대화 60일 보관). **Standard setup: 고객 구독의 Cosmos DB(대화)·Storage(파일)·Foundry IQ(벡터)** | 엔드포인트 리전에 저장 | 국내 저장 요건 대응 |

### D-2. 프레임워크·개발 도구

- **Microsoft Agent Framework 1.0**(2026-04-03 GA, .NET/Python): Semantic Kernel + AutoGen 후속 오픈소스 [14].
  - 안정(stable): Sequential/Concurrent/Handoff/Group chat/Magentic-One 오케스트레이션, 그래프 워크플로(체크포인트·재개), MCP, 선언형 YAML 에이전트.
  - A2A는 포함되어 있으나 "A2A 1.0 support coming soon".
  - preview: Foundry Hosted Agent/Durable 통합, DevUI, AG-UI/CopilotKit/ChatKit 어댑터, Skills 등.
  - Build 2026: harness, Claude Agent SDK·GitHub Copilot SDK 통합이 stable [4].
- **Foundry CLI(`azd ai`) GA, Foundry Dev Pack GA**(Foundry Skill·VS Code Toolkit·GitHub Copilot 플러그인 포함) [2]. Content Understanding CLI(`azd ai cu`) preview [19].

### D-3. 직원용 채널·거버넌스 (Copilot Studio / M365 / Agent 365 / Entra)

| 항목 | 상태 | 리테일 활용 | 출처 |
|---|---|---|---|
| Teams·Microsoft 365 Copilot 게시(Foundry 에이전트) | Build 2026에서 "2026-06 GA 예정". Ignite 2026: hosted agent에 Entra Agent ID·이메일·Teams 프레즌스·조직도 배치 부여(상태 미표기) | 매장 직원 Teams 코파일럿 | [4][3] |
| Agent 365(에이전트 제어 평면) | **GA 2026-05-01, 사용자당 월 $15**. M365 E7(E5+Copilot+Agent 365) 월 $99 | 본사 IT의 에이전트 거버넌스 | [39] |
| Agent 365 Cost Management | Public preview(Ignite 2026) | 에이전트 비용 가시화 | [1] |
| Copilot Studio – Copilot Managed Runtime | GA(Ignite 2026) | 로우코드 매장 업무 에이전트 | [1] |
| Entra Agent ID | hosted agent 배포 시 전용 Entra ID 자동 생성. 로컬 에이전트용 Agent ID 등은 preview | 에이전트 신원·감사 | [11][1] |
| Work IQ(M365 맥락) | GA(Ignite 2026: 컨텍스트·액션). Foundry 통합은 preview | 본사 업무 맥락 | [1][3] |

---

## E. 데이터·검색

| 서비스 | 리테일 데모 활용 | 상태(2026-12) | Korea Central | 출처 |
|---|---|---|---|---|
| **Foundry IQ (Azure AI Search)** – 하이브리드/벡터/시맨틱 랭커 | 상품 검색, 정책·FAQ RAG | GA | ✅(KC 가격 미터 존재: Basic/S1/Serverless/semantic ranker/agentic retrieval) | [18][40] |
| Knowledge bases / agentic retrieval | 다중 소스 질의 계획·답변 합성 | KB **GA(2026-04)**. 질의 계획·답변 합성·reasoning effort low/medium **GA(2026-10-01 API)** | ✅ | [18] |
| Serverless 요금제 | 데모용 scale-to-zero | **GA(2026-11)** | ✅ | [18] |
| Knowledge sources | 인덱스·Blob GA, SharePoint indexed **GA**, Azure SQL·파일 업로드 **GA**, OneLake/Work IQ/MCP 서버/Fabric Data Agent/Fabric Ontology 소스 preview | 혼재 | — | [18][2] |
| Content Understanding 스킬(semantic chunking·이미지 설명) | 이미지 포함 카탈로그 인덱싱 | **GA(2026-10-01)** | CU 리전 제약 주의 | [18] |
| 문서 수준 권한(ACL) 필터, Purview 라벨 | 직급별 접근 통제 RAG | 권한 필터 GA(경로별 제약). Purview 라벨 응답 preview | — | [18] |
| Knowledge graph, **Microsoft-Retriever-1** | 상품·속성 관계 질의 | Preview(Ignite 2026) | — | [18][1] |
| 언어별 자동 분석기(per-language analyzer) | 한국어 형태소 분석 적용 | Preview(2026-08) | — | [18] |
| **Web IQ**(Places 2.075억 엔티티, Weather GA) / **Web IQ Commerce**(4백억 건 이상 상품 리스팅) | 매장 정보·날씨 연동 추천 / 에이전틱 커머스 상품 데이터 | Web IQ GA. **Commerce는 private preview** | 미확인(한국 데이터 커버리지 미확인) | [1] |
| **Azure Cosmos DB for NoSQL** – 벡터(DiskANN)·전문검색·하이브리드(RRF) | 상품·세션·장바구니 + 벡터 | 전문·하이브리드 검색 GA(Build 2025). Ignite 2026: semantic reranker GA, FuzzyBM25 score projection GA | 리전 제공(기능별 확인 필요) | [27][45][1] |
| **Azure Database for PostgreSQL** – pgvector, **DiskANN GA(2025-05-19)**, `azure_ai` 확장 GA(2024-05), AI functions/semantic operators **preview** | 상품 DB 내 벡터·LLM 함수 | 좌측 기재 | 리전 제공(기능별 확인 필요) | [28][46][29] |
| **Azure HorizonDB**(PostgreSQL 호환), Database agents for PostgreSQL | 대규모 커머스 DB | HorizonDB **GA**, DB agents preview(Ignite 2026) | 미확인 | [1] |
| **Microsoft Fabric** – Data agent(NL2SQL) | HQ 매출·재고 질의 에이전트 | Data agent standard runtime **GA** | — | [30] |
| Fabric IQ(온톨로지·시맨틱 모델) | 비즈니스 개념 기반 질의 | Ignite 2026: "Fabric IQ in Microsoft Copilot and Fabric apps" **GA**, ChatGPT/Claude 커넥터 preview. Learn 문서에는 preview 표기가 남아 있어 범위 확인이 필요하다 | — | [1][31] |
| Fabric Real-Time Intelligence / Azure Databricks | 실시간 매장 이벤트 / 레이크하우스 | Foundry 도구 카탈로그에 Databricks·Snowflake·MongoDB 추가(Ignite 2026, 상태 미표기) | — | [2] |
| **Azure Maps** | 매장 찾기·배송 | Render: **Korea "◑ 간소화 데이터"** → 국내 지도 API(MCP/OpenAPI) 병행 권장 | — | [36] |

---

## F. 인지·언어 (Perception & Language)

| 서비스 | 리테일 데모 활용 | 상태 | Korea Central | 한국어 | 출처 |
|---|---|---|---|---|---|
| **Azure Content Understanding**(문서·이미지·오디오·비디오 → 구조화) | 납품 문서·라벨 추출, 매장 영상 요약, 광고 브랜드 노출 분석 | **GA(2025-11-01 API)**. 2026-06-01-preview(agentic mode, 서명 감지 등). 2026-10 GPT-5.6/6/6.1 지원. 2026-12 Document Intelligence와 통합 경험 | **❌**(14개 리전. 2026-12 West US 2·North Europe 추가 반영. APAC은 Australia East, Japan East, SEA) | OCR ko ✅, 손글씨 ko ✅, 값 정규화 ko-KR ✅ | [19][20] |
| CU 비디오 분석기 | 진열·매장 영상 요약 | GA(분석기별 상이) | ❌ | — | [21] |
| 비디오 분석 한계 | 약 1 FPS 샘플링, 프레임 512×512 리사이즈 → **세밀한 진열·가격표 인식에 부적합** | — | — | — | [21] |
| Document Intelligence | 영수증·인보이스·계약서 | GA(CU와 통합 경험) | 미확인 | — | [19] |
| Azure Vision Image Analysis(4.0 multimodal embeddings 포함) | (신규 비권장) | **2028-09-25 퇴역**. 대안: Document Intelligence(OCR), Face API, Cohere Embed v4, GPT 비전, CU | — | — | [22] |
| Video Indexer | 미디어 인덱싱 | 2026년에도 릴리스 노트 업데이트(퇴역 공지 미발견) | 미확인 | — | [37] |
| **Azure Speech**(STT/TTS) | 음성 주문·CS·매장 방송 | GA | 실시간·Fast·Batch STT ✅, custom speech 학습 ✅, Neural TTS ✅, custom voice(+학습·HD endpoint) ✅. **HD 음성·MAI 음성 standalone ❌, TTS avatar ❌, Live interpreter ❌, LLM Speech ❌** | **HD: `ko-KR-SunHi:DragonHDLatestNeural`, `ko-KR-Hyunsu:DragonHDLatestNeural`. MAI-Voice-2(/Flash): `ko-KR-Haena`, `ko-KR-Junho`. 표준 9종 + `ko-KR-HyunsuMultilingualNeural`** | [16][17] |
| **Voice Live API** | 음성 에이전트 엔진(잡음 제거·에코 캔슬·턴 감지·아바타·함수 호출) | GA(Voice Live prompt agents GA, Build 2026). `microsoft-realtime-flash-1`·`phi4-mm-realtime` preview | KC 리소스: **gpt-4o~gpt-6.x cascaded LLM만, 모두 Global 처리**. gpt-realtime(-2.1) native S2S ❌. HD 음성·mai-transcribe-2 Global 처리 | STT 140개 이상 로캘, TTS 600개 이상 음성 | [15][16] |
| VASA-2 Photo Avatar, Partner Voices | 키오스크 아바타 | Public preview(Ignite 2026) | 아바타 KC ❌ | — | [2] |
| **Translator**(2026-06-06 GA API) | 상품·마케팅 다국어화 | GA: **NMT/LLM 모델 선택**(LLM은 Foundry 리소스 필요), adaptive custom translation(참조 번역 최대 5개), **톤(formal/informal/neutral)·성별 제어**. v3.0 대비 breaking change | 미확인 | 100개 이상 언어(ko 포함 여부·LLM 경로의 한국어 톤 제어 지원은 언어 목록에서 재확인 권장) | [24] |
| Cohere-parse-v5 / mistral-ocr-4-0 | 이미지·표·양식 → Markdown | GA | mistral-ocr-4-0 Global ✅ | parse-v5 ko ✅ / mistral-ocr en 표기 | [5][6] |

---

## G. 거버넌스·안전·평가

| 항목 | 상태 | Korea Central | 비고 | 출처 |
|---|---|---|---|---|
| Foundry Guardrails: Content harms, Prompt shields, Protected material, PII, Blocklists, Content provenance | GA(기능별 상이) | ✅ | 모델·에이전트 배포 구성을 따름(Regional 배포 → 리전 내 처리) | [25] |
| Task Adherence | Preview | 표에는 ✅. 단 **Global/US DZ/EU DZ 배포에서만** | APAC DZ 배포에서는 불가로 해석 | [25] |
| Groundedness detection | Preview | **❌**(APAC 전역 미지원) | — | [25] |
| Content Safety 단독 API | — | KC: **Content provenance만** | 한국 데이터 처리 시 Foundry 가드레일 경로 권장(추정) | [25] |
| 한국어 품질 | — | — | 유해성 분류기 학습·검증 언어에 **한국어 미포함**, Prompt Shields는 주로 영어로 평가 → 한국어 오탐/미탐 자체 검증 필수 | [25] |
| Guided Guardrail Setup / Foundry guardrails custom rules | Public preview(Build 2026) / Private preview(Ignite 2026) | — | — | [4][2] |
| 평가·관측: Multi-turn evaluation, Insights, Agent Optimizer | **GA** | — | 음성 에이전트용 오디오 평가(Task Completion/Groundedness/CSAT Audio) 추가 | [2][3] |
| Human annotation, Rubric evaluators, 비용 최적화, Skill optimization | Preview | — | — | [2][3] |
| AI Red Teaming(스캔·스케줄 스캔) | 제공. GA 여부 미확인 | — | Task adherence·간접 프롬프트 인젝션 시나리오 | [2][26] |
| Fleet & Operations, Agent controls, Cost views/controls | Public preview(Ignite 2026) | — | — | [2] |
| **Azure AI Gateway** | **GA(Ignite 2026)**. 모델 라우터 자동 선택은 preview. MCP 거버넌스 게이트웨이(LiteLLM 포함) preview | — | 다중 공급자 모델·MCP 도구 통제, Foundry/Agent 365/Entra/App Insights 연동 | [32][2][1] |

---

## H. 앱·인프라 빌딩블록

| 항목 | 상태 | Korea Central | 리테일 데모 활용 | 출처 |
|---|---|---|---|---|
| `azd` + Foundry CLI(`azd ai`) | GA | — | 데모 원클릭 배포 | [2][13] |
| Azure API Management – MCP 거버넌스(REST API → MCP 서버 노출) | GA(2025-11) | — | 카탈로그·주문 API를 MCP로 공개 | [33](검색 요약 기반) |
| Azure Functions MCP extension | GA | — | 가벼운 MCP 도구 서버 | [34] |
| Azure Container Apps serverless GPU(A100/T4, scale-to-zero) | 제공(Foundry 모델 배포는 preview) | **❌**(APAC: Australia East, Japan East, SEA, Central/South India) | 오픈모델·이미지 후처리 | [35] |
| Foundry on AKS(오픈웨이트·hosted agent를 고객 AKS에) | 출처 간 상이: Book of News는 "public preview", Foundry 블로그는 "limited preview, 2026-12 초 public preview 목표" | — | 온프레미스성 요구 고객 | [1][2] |
| App Service / Static Web Apps | (본 조사에서 별도 검증하지 않음) | — | 데모 프런트엔드 | — |

---

## I. Ignite 2026·Build 2026 — 리테일 데모 관련 발표 요약

| 행사 | 발표 | 상태 | 데모 연결 |
|---|---|---|---|
| Ignite 2026 (11-17~20) | Voice agents(웹·Teams Phone·Twilio, SIP preview) | GA | 음성 CS·전화 주문 |
| Ignite 2026 | A2A tool, Computer use, Browser automation(+Live View·Take control), Web Search(Web IQ) | GA | 에이전틱 커머스·백오피스 자동화 |
| Ignite 2026 | Hosted agents 네트워크·복원력 기능 GA, M365 게시(Entra Agent ID·Teams 프레즌스) | GA/미표기 | 직원용 에이전트 |
| Ignite 2026 | Foundry IQ: SharePoint indexed GA, knowledge graph·Microsoft-Retriever-1 preview, Serverless GA | 혼재 | 매장 SOP RAG |
| Ignite 2026 | Web IQ GA, **Web IQ Commerce private preview**(4백억 건 이상 리스팅) | — | 상품 데이터 그라운딩 |
| Ignite 2026 | Microsoft-Decision-1.1 GA, MAI-Image-2.7 preview, fal 비디오 모델 preview, model router Auto preview | — | 분류·판정, 크리에이티브(2번) |
| Ignite 2026 | Multi-turn eval·Insights·Agent Optimizer GA, 비용 뷰·통제 preview | — | 품질·비용 신뢰 슬라이드 |
| Ignite 2026 | Azure AI Gateway GA, Agent 365 Cost Management preview, Fabric IQ GA(Copilot·Fabric 앱) | — | 거버넌스·HQ 데이터 |
| Build 2026 (블로그 2026-06-02) | Hosted agents(7월 초 GA 예정 발표), Routines·Memory preview, Foundry IQ KB GA, Voice Live prompt agents GA, MAI-Voice-2·MAI-Transcribe-2·MAI-Image-2.5·MAI-Thinking-1 preview, Teams/M365 게시 6월 GA 예정, Toolboxes preview | 혼재 | 전반 |

출처: [1][2][3][4][18][32]

---

## J. 데모 예산용 가격 포인터 (USD 정가, 2026-12-09 Azure Retail Prices API 조회 [40])

> EA/MACC 할인, 원화 청구, 세금은 반영하지 않았다. Azure OpenAI 가격 페이지는 동적 렌더링이라 가격 셀이 보이지 않아 [41], 공식 Retail Prices API로 확인했다. 최종 견적은 Pricing Calculator로 재확인해야 한다.

| 항목 | 단가 | 비고 |
|---|---|---|
| gpt-6.2-sol (Global, short context) | 입력 $2.00 / 캐시 $0.10 / 출력 $10.00 per 1M | KC Data Zone(APAC): $2.40/$0.12/$12.00 (+20%) |
| gpt-6.2-astra | $8.00 / $0.40 / $40.00 | KC DZ $9.60/$0.48/$48.00 |
| gpt-6.1-terra | $1.00 / $0.05 / $5.00 | — |
| gpt-6-luna | $0.10 / $0.01 / $0.50 | 대량 태깅·분류 |
| gpt-5.4-mini / gpt-5.4-nano | $0.75/$0.075/$4.50 · $0.20/$0.02/$1.25 | Regional PTU 후보(5.4-mini) |
| gpt-5.5 | $5.00/$0.50/$30.00 | — |
| Flex(Global) | 표준가의 약 50% (예: gpt-6-sol 입력 $1.00/출력 $5.00) | 지연 허용 작업 |
| Batch(Global/DZ) | 50% 할인, 24시간 목표 | 카탈로그 일괄 생성 [7] |
| text-embedding-3-large / small | DZ(US) $0.143 / $0.022 per 1M | — |
| Microsoft-Decision-1.1 | 입력 $0.042/1M부터(출력 포함) | [2] |
| gpt-image-2 / sora-2 | 이미지 출력 $30/1M tok · $0.10/초(sora-2-pro $0.30/초) | 2번 영역 |
| MAI-Image-2.7 / -Flash | 약 $35 / $10 per 1,000장(1024²) | [2] |
| **Voice Live (KC)** Pro | Azure 표준 음성 입력 $0.017/1K tok, 출력 $0.031/1K. LLM 텍스트 입력 $0.004/1K, 출력 $0.016/1K | 오디오 약 10 tok/초(입력)·20 tok/초(출력) [15] → 표준 음성 입력 약 $0.010/분, 출력 약 $0.037/분(추정 계산) |
| Voice Live (KC) Lite | 표준 음성 입력 $0.015/1K, 출력 $0.025/1K. LLM 텍스트 입력 $0.00011/1K, 출력 $0.00044/1K | gpt-6-luna·gpt-5-nano·Realtime Flash 등 |
| Foundry IQ(AI Search) KC | Serverless compute $0.2895/시간, 저장 $0.269/GB·월. Basic $0.101/시간, S1 $0.336/시간. Semantic ranker $1/1K 쿼리. Agentic retrieval reasoning $0.022/1M tok | — |
| Content Understanding(East US 2) | 문서 추출 Standard $5/1K페이지, Basic $1/1K. 오디오 $0.36/시간. 비디오 $1/시간. 표준 contextualization $1/1M tok(+LLM 토큰 별도) | — |
| Web IQ | $1/1K 호출부터 | [2] |
| Hosted agents | 세션별 할당 vCPU·메모리 × 실행시간(유휴 타임아웃까지 과금) | [11][42] |
| Agent 365 / M365 E7 | 사용자당 월 $15 / $99 | [39] |
| Speech(커스텀 음성·아바타 등) | 별도 요금 | [43] |

---

## K. 한국 리테일 고객 대상 리전·컴플라이언스 노트

1. **국내 처리 옵션(추론)**
   - Standard(Regional)는 임베딩(3-large)만 가능하다.
   - LLM을 국내에서 처리하려면 **Regional PTU**(gpt-5.4, gpt-5.4-mini, gpt-5.2, gpt-5, gpt-4.1 등)가 필요하다. 최신 GPT-6.x는 국내 처리가 안 된다 [6].
2. **APAC Data Zone 사용 시**
   - 처리 위치는 "APAC 데이터존 내 다수 리전"이고, Microsoft가 리전을 통지 없이 추가할 수 있다 [7]. 한국 단독 처리가 아니라는 점을 고객에게 명확히 설명해야 한다.
   - 가격은 Global 대비 +20%다 [40].
3. **저장 데이터**
   - 모든 배포 유형에서 at-rest 데이터는 지정 geography에 남는다 [7].
   - Agent Service Standard setup을 쓰면 대화(Cosmos DB)·파일(Storage)·벡터(Foundry IQ)를 고객 구독 Korea Central에 둘 수 있다. Agent Service 엔드포인트는 리전별이고, 데이터는 엔드포인트 리전에 저장된다 [10].
   - Basic setup은 대화를 60일 보관한다. Standard setup에서는 TTL을 바꿀 수 있다 [10].
4. **음성 데이터**
   - Korea Central Voice Live는 LLM·HD 음성·mai-transcribe 모두 **Global 처리**다 [16].
   - Speech 단독 리소스는 리소스 리전에서 저장·처리한다 [16]. 따라서 "국내 STT/TTS(Speech KC) + Regional PTU LLM"으로 직접 오케스트레이션하면 국내 처리 파이프라인을 만들 수 있다(추정, 엔지니어링 비용 증가).
5. **Claude**
   - 한국 소재 EA 구독은 구매가 불가하고, KC 배포도 안 된다 [9].
   - Anthropic-hosted 버전은 Azure 밖 Anthropic 인프라에서 실행된다 [8].
6. **가드레일**
   - Regional 배포 시 가드레일도 리전 내에서 처리된다 [25].
   - 단 Task Adherence는 Global/US·EU DZ 전용이고, Groundedness는 KC 미지원이다 [25].
7. **정책 강제와 규제**
   - Azure Policy로 `GlobalStandard` 배포를 차단하는 시연이 가능하다(정책 예시 제공) [7].
   - 개인정보보호법(국외 이전)·전자상거래법 등 규제 해석은 7번 보고서를 참고한다.

---

## L. 리테일 데모용 "Azure 고유 강점" Top 10 (근거)

1. **OpenAI 최신 프런티어(GPT-6.2, 2026-11-17)를 Azure SLA·Microsoft 지원으로 1st-party 판매**하고, Korea Central Global Standard에서 바로 쓸 수 있다 [5][6].
2. **한 플랫폼에서 멀티벤더 모델**(OpenAI + Claude Azure-hosted GA + Grok·DeepSeek·Mistral·Kimi·MAI)과 model router·AI Gateway로 비용 최적화·통제를 함께 보여줄 수 있다 [2][8][32].
3. **Korea Central에서 에이전트 런타임(prompt/hosted/voice)과 Private VNet, Standard setup으로 고객 구독 내 저장**까지 가능하다 [10][11].
4. **음성 에이전트 GA와 전화 채널(Teams Phone/Twilio/SIP)**, 여기에 한국어 HD·MAI-Voice-2 음성과 custom voice가 있다 [12][15][17].
5. **Microsoft 365·Teams 네이티브 배포**(직원용 에이전트), Work IQ, **Agent 365(GA)·Entra Agent ID** 거버넌스가 갖춰져 있다 [3][11][39].
6. **Foundry IQ agentic retrieval GA**: SharePoint·Azure SQL·파일·OneLake 지식 소스, 문서 수준 ACL, Purview 라벨을 지원한다 [18].
7. **Fabric data agent GA + Fabric IQ**로 HQ NL2SQL·인사이트 에이전트를 만들 수 있다 [30][1].
8. **Agent-ready 리테일러 구현 수단**: APIM MCP·Functions MCP·A2A tool GA, Browser Automation·Computer Use GA [3][33][34].
9. **Content Understanding + Document Intelligence 통합**(문서·이미지·오디오·비디오 → 구조화)과 한국어 OCR·정규화를 지원한다. 단 리전 제약이 있다 [19][20].
10. **평가·관측·최적화**: Multi-turn eval, Insights, Agent Optimizer GA, 오디오 평가가 데모의 "신뢰" 스토리가 된다 [2][3].

---

## 유스케이스 카드

| 영역코드 | 유스케이스 | 레퍼런스(누가·무엇·언제·상태) | Azure 구현 스택(추정이면 '추정') | 데모 임팩트 | 출처URL |
|---|---|---|---|---|---|
| D | 전화·웹 음성 CS 에이전트(주문 조회·반품 접수·배송 문의) | Microsoft·Foundry voice agents(Voice Live, Teams Phone/Twilio/SIP)·2026-11·GA(SIP preview) | Foundry voice-based prompt agent(KC) + Voice Live cascaded(gpt-6.1-sol/gpt-5.4) + ko-KR DragonHD/MAI-Voice-2 + OpenAPI/MCP로 OMS 연동 | 상 | https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-channels-publish |
| C | 대화형 쇼핑 어시스턴트(카탈로그 RAG + 장바구니 액션) | Microsoft·Foundry IQ knowledge bases GA(2026-04), agentic retrieval GA(2026-10 API) | Foundry IQ Serverless(KC) + Cosmos DB(장바구니·세션) + gpt-6.2-sol + MCP 도구 | 상 | https://learn.microsoft.com/en-us/azure/search/whats-new |
| C | 멀티모달(사진) 유사상품 검색 | Cohere·Embed-V5(텍스트+이미지 융합)·Foundry sold by Azure·GA | Cohere-Embed-V5 + Foundry IQ 벡터 + GPT 비전 재순위(추정. Embed-V5는 KC 목록에 없어 해외 리전 사용) | 중 | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure |
| B | PDP 상세설명·속성 대량 생성(배치) | Microsoft·Global/Data Zone Batch 50% 할인·GA | gpt-6-luna 또는 gpt-5.4-mini Batch + Foundry 평가(추정) | 중 | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types |
| B | 상품 라벨·성분·원산지 문서 추출·검증 | Microsoft·Content Understanding GA(2025-11), agentic mode preview(2026-07) | CU 커스텀 분석기(Japan East) + 한국어 OCR·ko-KR 정규화 | 중 | https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/whats-new |
| G | 본사 NL2SQL 매출·재고 분석 에이전트 | Microsoft·Fabric data agent GA, Fabric IQ GA(Copilot·Fabric 앱, 2026-11) | Fabric data agent + Foundry Agent(Fabric Data Agent tool, KC ✅) + Teams 게시 | 상 | https://learn.microsoft.com/en-us/fabric/data-science/data-agent-runtime |
| E | 매장 직원 SOP·지식 코파일럿(Teams) | Microsoft·Foundry IQ SharePoint indexed GA(2026-10), M365 게시(2026-06 GA 예정) | Foundry IQ(SharePoint, ACL) + prompt agent + Teams/M365 Copilot 게시 | 상 | https://learn.microsoft.com/en-us/azure/search/whats-new |
| E | 진열 사진 기반 결품·가격표 점검 | Microsoft·Product Recognition 퇴역(2025-03-31). CU 비디오 1 FPS·512px 한계 문서화 | GPT-6.x 비전 + 구조화 출력 + 필요 시 커스텀 검출 모델(추정. 정확도 PoC 필요) | 중 | https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/video/overview |
| A | 상품·마케팅 다국어화(톤·성별 제어) | Microsoft·Translator 2026-06-06 GA(LLM 선택·tone·adaptive) | Translator + Foundry GPT 배포 + 용어집(참조 번역 5개) | 중 | https://learn.microsoft.com/en-us/azure/ai-services/translator/text-translation/overview |
| H | Agent-ready 리테일러: 카탈로그·주문 API를 MCP/A2A로 공개 + 통제 | Microsoft·Azure AI Gateway GA(Ignite 2026), APIM MCP GA(2025-11), A2A tool GA(2026-11) | APIM/AI Gateway + Functions MCP + Entra Agent ID + Agent 365 | 상 | https://techcommunity.microsoft.com/blog/IntegrationsonAzureBlog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644 |
| H | 경쟁사 가격·재고 웹 모니터링 / 파트너 포털 자동 입력 | Microsoft·Browser Automation GA(2026-10-19~), Computer Use GA(2026-11) | Foundry Browser Automation tool(KC ✅). Computer Use는 해외 리전. 약관·robots 법무 검토 필수 | 중 | https://devblogs.microsoft.com/foundry/whats-new-in-foundry-agent-service-at-ignite-2026/ |
| G | VOC·리뷰·콜 녹취 인사이트 | Microsoft·CU audio/video 분석기 GA, Microsoft-Decision-1.1 GA(2026-11) | CU(`prebuilt-audioSearch`) + Decision-1.1 분류(KC DZ ✅) + Foundry IQ | 중 | https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-ignite-2026/ |
| F | 수요예측·발주 제안 멀티에이전트 워크플로 | Microsoft·Agent Framework 1.0 GA(2026-04-03, 워크플로·체크포인트) | MAF 워크플로 + Fabric 데이터 + hosted agent(KC) + 사람 승인(추정) | 중 | https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/ |
| I | 계약서·세금계산서·발주서 처리 | Microsoft·CU domain analyzers(procurement & contracts)·2025-11 GA | CU + Logic Apps/Functions(추정) | 하 | https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/whats-new |
| G | 에이전트 품질·안전·비용 대시보드(“신뢰” 데모) | Microsoft·Multi-turn eval·Insights·Agent Optimizer GA, 비용 뷰 preview(2026-11) | Foundry 관측·평가 + Guardrails + Agent 365 | 중 | https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-ignite-2026/ |

---

## 데모/PoC 시사점

1. **"듀얼 리전" 데모 토폴로지를 표준으로 쓴다.**
   - 기본 리소스: **Korea Central**. Agent Service Standard setup, Foundry IQ, Cosmos DB, Global/DZ GPT-6.x를 둔다.
   - 보조 리소스: **East US 2 또는 Sweden Central**(gpt-image/sora/Claude/Computer Use), **Japan East 또는 Southeast Asia**(Content Understanding, TTS 아바타는 SEA).
   - gpt-realtime: Foundry 직접 배포는 APAC에서 South India만 가능하다. Voice Live 경유라면 Japan East·SEA 리소스에서 gpt-realtime-2.1(Global 처리)을 쓸 수 있다 [6][16].
   - 덱에는 "무엇이 어디서 처리되는가"를 그림으로 넣는다.
2. **레지던시 토글 데모를 만든다.**
   - 같은 에이전트를 ① Global, ② APAC Data Zone(+20%), ③ Regional PTU(gpt-5.4-mini)로 전환한다.
   - Azure Policy로 `GlobalStandard`를 차단하는 화면까지 보여주면 한국 대기업 보안팀 대응력이 올라간다.
3. **음성은 두 경로를 비교한다.**
   - (a) KC Voice Live cascaded(gpt-5.4/6.1-sol + 한국어 HD/MAI 음성): 한국 리소스 기반.
   - (b) SEA/Japan East gpt-realtime-2.1 native S2S: 저지연.
   - 지연·자연스러움·비용(분당 단가)을 나란히 보여준다. 전화 데모는 Twilio가 가장 간단하다(ACS 불필요) [12].
4. **모델 티어 전략을 보여준다.**
   - luna(대량)·sol(오케스트레이션)·astra(고난도) 가격 차이는 최대 100배다.
   - model router(Auto preview)와 Flex·Batch로 "같은 품질에 비용을 절감"하는 슬라이드를 만든다.
5. **한국어 검증을 데모 체크리스트에 넣는다.**
   - Content Safety 한국어 오탐/미탐, Foundry IQ 한국어 분석기, MAI-Image 프롬프트(en)를 점검한다.
   - 한국어 테스트셋으로 Foundry evaluation을 돌린다.
6. **퇴역·preview 리스크를 관리한다.**
   - Product Recognition/Spatial Analysis/Image Analysis 기반 제안은 금지한다.
   - `gpt-chat-latest`, Memory, Work IQ 통합, Toolbox 등 preview 기능은 덱에 "Preview"로 명시한다.
7. **코드형 데모 표준**
   - `azd ai`(GA) + Microsoft Agent Framework 1.0 + hosted agents(KC)로 템플릿화한다.
   - 직원용은 Teams 게시, 소비자용은 웹/음성 채널로 나눈다.

---

## 미확인·주의 사항

- **이번 조사의 한계**: 공용 WebSearch 예산이 조사 중 소진되어 한국어 소스(국내 언론·MS 한국 블로그) 교차 확인을 하지 못했다. 이후 내용은 Microsoft 공식 문서·블로그·Retail Prices API 직접 조회에 근거한다.
- Hosted agents의 **정확한 GA 일자**: Build 2026 블로그는 "7월 초 GA 예정", Learn 문서는 서비스 GA만 기재 → 일자 미확인.
- **Entra Agent ID 전체 GA 여부**, **AI Red Teaming GA 여부**, **Deep Research 도구 상태·리전**은 미확인.
- 음성 전화 채널의 **Genesys**는 Ignite 블로그 요약에만 있고 채널 문서에는 없다. **한국(+82) 번호 수급 경로**(Twilio/ACS/SIP 트렁크)도 미확인이다.
- **Translator·Document Intelligence·Video Indexer·HorizonDB의 Korea Central 가용성**은 미확인이다.
- **Fabric IQ** GA 범위: Book of News(GA, Copilot·Fabric 앱)와 Learn 문서(preview 표기)가 상이하다.
- **Spatial Analysis**: 문서 리디렉션만 확인했고 퇴역일은 미확인이다. **Product Recognition 퇴역(2025-03-31)**은 검색 요약 기반(2차)이다.
- **Image Generation 도구**: KC "지원" 표기와 gpt-image 모델 KC 미배포가 충돌한다 → 실사용 확인이 필요하다.
- 지역 가용성 문서의 메타 갱신일(2026-10-19)과 표 내용(2026-11 모델)이 불일치한다 → 고객 제출 전에 포털에서 재확인한다.
- **가격**: Retail API 정가(USD)이며 할인·원화·세금 미반영이다. GPT-6/5.5/5.6 long context는 별도 단가다. Voice Live 분당 환산은 문서의 토큰/초 근사치로 계산한 추정이다.
- 일부 상태는 WebFetch 요약 모델이 추출한 값이다. 핵심 수치(모델명·리전·가격)는 원문 표를 직접 파싱해 확인했다.
- Container Apps **dynamic sessions**의 상태·리전은 이번에 확인하지 못했다.

---

## 타 영역 참고

- **(2번) 크리에이티브**: `gpt-image-2/2.5-flare/2.5-sunburst`(+미터상 2.6-flare), `sora-2`(preview, $0.10/초), MAI-Image-2.7(/Flash, preview, 약 $35/$10 per 1K장), FLUX.2 pro/flex(KC Global ✅), fal 비디오(Kling·LTX·MiniMax, preview), VASA-2 Photo Avatar(preview), Claude 신규 모델의 EU 워터마크·C2PA 준수, GPT-6.2 invisible watermark 언급 [2][5][8].
- **(6번) 에이전틱 커머스**: Web IQ Commerce(4백억 건 이상 리스팅, private preview), A2A tool GA, AI Gateway의 MCP 거버넌스, Work IQ의 OpenAI·Anthropic 연동 "coming soon" [1][3].
- **(3번) MS 리테일 오퍼링**: 리테일 특화 SaaS·가속기·고객 사례는 본 보고서에서 다루지 않았다.
- **(7번) 규제·시장**: Agent 365 $15/사용자·월, M365 E7 $99 [39]. 한국 개인정보 국외이전 해석은 7번 보고서 참조.

---

## 출처

1. Microsoft Ignite 2026 Book of News — Microsoft — 2026-11 — https://news.microsoft.com/events/ignite/2026/book-of-news
2. What's new in Microsoft Foundry | Ignite 2026 — Microsoft Foundry Blog — 2026-11-24 — https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-ignite-2026/
3. What's new in Foundry Agent Service at Ignite 2026 — Microsoft Foundry Blog — 2026-11-18 — https://devblogs.microsoft.com/foundry/whats-new-in-foundry-agent-service-at-ignite-2026/
4. What's new in Microsoft Foundry | Build 2026 Edition — Microsoft Foundry Blog — 2026-06-02 — https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-build-2026/
5. Foundry Models sold by Azure — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure
6. Region availability for Foundry Models sold by Azure — Microsoft Learn — 2026-10-19(메타) — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability
7. Understanding deployment types in Microsoft Foundry Models — Microsoft Learn — 2026-08-12 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types
8. Claude models in Microsoft Foundry — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/claude-models
9. Foundry Models from partners and community — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-from-partners
10. Quotas and limits for Microsoft Foundry Agent Service (regions·tools) — Microsoft Learn — 2026-12-08 — https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/limits-quotas-regions
11. Hosted agents in Foundry Agent Service — Microsoft Learn — 2026-12-08 — https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents
12. Publish and share a voice-based agent — Microsoft Learn — 2026-11-19 — https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-channels-publish
13. What is Microsoft Foundry? — Microsoft Learn — 2026-12-03 — https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry
14. Microsoft Agent Framework Version 1.0 — Microsoft Agent Framework Blog — 2026-04-03 — https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/
15. Voice Live API Overview — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live
16. Supported regions for Azure Speech (Voice Live 탭 포함) — Microsoft Learn — 2026-12-08 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/regions?tabs=voice-live
17. Language and voice support for Azure Speech (TTS) — Microsoft Learn — 조회 2026-12-09 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=tts
18. What's New - Foundry IQ (Azure AI Search) — Microsoft Learn — 2026-11-26 — https://learn.microsoft.com/en-us/azure/search/whats-new
19. What's new in Content Understanding? — Microsoft Learn — 2026-12-04 — https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/whats-new
20. Content Understanding region and language support — Microsoft Learn — 2026-12-04 — https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/language-region-support
21. Azure Content Understanding video overview (Spatial Analysis 문서 URL의 리디렉션 대상) — Microsoft Learn — 2026-10-19 — https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/video/overview
22. Migrate from Azure Vision - Image Analysis — Microsoft Learn — 2026-10-19 — https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/migration-options
23. What is Image Analysis? (Product Recognition 등 퇴역 공지, 검색 요약 기반·2차) — Microsoft Learn — 조회 2026-12-09 — https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis
24. What is Azure text translation in Microsoft Foundry? — Microsoft Learn — 2026-12-07 — https://learn.microsoft.com/en-us/azure/ai-services/translator/text-translation/overview
25. Region availability and service limits - Azure AI Content Safety (Guardrails) — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/content-safety/region-availability
26. AI Red Teaming Agent — Microsoft Learn — 조회 2026-12-09(검색 요약 기반) — https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/ai-red-teaming-agent
27. What's new in Azure Cosmos DB for NoSQL at Microsoft Build 2025 — Azure Cosmos DB Blog — 2025-05(검색 요약 기반) — https://devblogs.microsoft.com/cosmosdb/whats-new-in-azure-cosmos-db-for-nosql-at-microsoft-build-2025/
28. DiskANN on Azure Database for PostgreSQL – Now Generally Available — Microsoft Community Hub — 2025-05-19(검색 요약 기반) — https://techcommunity.microsoft.com/blog/ADforPostgreSQL/diskann-on-azure-database-for-postgresql-%E2%80%93-now-generally-available/4414723
29. AI Functions in the azure_ai Extension (Preview) — Microsoft Learn — 조회 2026-12-09 — https://learn.microsoft.com/en-us/azure/postgresql/azure-ai/generative-ai-azure-ai-semantic-operators
30. Fabric data agent runtime — Microsoft Learn — 조회 2026-12-09(검색 요약 기반) — https://learn.microsoft.com/en-us/fabric/data-science/data-agent-runtime
31. Fabric IQ documentation — Microsoft Learn — 조회 2026-12-09(검색 요약 기반) — https://learn.microsoft.com/en-us/fabric/iq
32. Azure AI Gateway is now generally available: Ship faster, stay in control — Microsoft Community Hub — 2026-11 — https://techcommunity.microsoft.com/blog/IntegrationsonAzureBlog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644
33. Azure updates – API Management MCP governance GA (2025-11) — Microsoft Azure — 검색 요약 기반 — https://azure.microsoft.com/en-us/updates?id=527626
34. AI Integration Options for Azure Functions (MCP extension) — Microsoft Learn — 조회 2026-12-09(검색 요약 기반) — https://learn.microsoft.com/en-us/azure/azure-functions/functions-create-ai-enabled-apps
35. Using serverless GPUs in Azure Container Apps — Microsoft Learn — 2026-09-24 — https://learn.microsoft.com/en-us/azure/container-apps/gpu-serverless-overview
36. Azure Maps Render service coverage — Microsoft Learn — 2026-09-17 — https://learn.microsoft.com/en-us/azure/azure-maps/render-coverage
37. Azure AI Video Indexer release notes — Microsoft Learn — 조회 2026-12-09(검색 요약 기반) — https://learn.microsoft.com/azure/azure-video-indexer/release-notes
38. Foundry Local is now Generally Available — Microsoft Foundry Blog — 2026-04-10(검색 요약 기반) — https://devblogs.microsoft.com/foundry/foundry-local-ga/
39. Introducing the First Frontier Suite built on Intelligence + Trust — The Official Microsoft Blog — 2026-03-09 — https://blogs.microsoft.com/blog/2026/03/09/introducing-the-first-frontier-suite-built-on-intelligence-trust/
40. Azure Retail Prices API (productName: Azure OpenAI GPT6/GPT5/Media/Embedding, Voice Live, Azure AI Search, Azure Content Understanding; eastus2·koreacentral) — Microsoft — 조회 2026-12-09 — https://prices.azure.com/api/retail/prices
41. Azure OpenAI pricing (동적 페이지, 가격 셀 미노출) — Microsoft Azure — 조회 2026-12-09 — https://azure.microsoft.com/pricing/details/azure-openai/
42. Foundry Agent Service pricing — Microsoft Azure — https://azure.microsoft.com/pricing/details/foundry-agent-service/
43. Speech services pricing — Microsoft Azure — https://azure.microsoft.com/pricing/details/cognitive-services/speech-services
44. Spatial Analysis 원 문서 URL(2026-12-09 접속 시 [21]로 리디렉션됨) — Microsoft Learn — https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/intro-to-spatial-analysis-public-preview
45. Use Hybrid Search - Azure Cosmos DB for NoSQL — Microsoft Learn — 조회 2026-12-09(검색 요약 기반) — https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/hybrid-search
46. Gen AI simplified: the azure_ai extension now generally available — Microsoft Community Hub — 2024-05(검색 요약 기반) — https://techcommunity.microsoft.com/blog/ADforPostgreSQL/gen-ai-simplified-the-azure-ai-extension-now-generally-available-on-azure-databa/4146139
