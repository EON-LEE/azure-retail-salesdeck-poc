# 5. Google Cloud 리테일 GenAI (경쟁사)

> 조사일: 2026-12-09 · 범위: Google Cloud GenAI·에이전트 플랫폼(리테일 관점), NRF 2026·Google Cloud Next '26·Gemini at Work 2026 리테일 발표, Google 'real-world gen AI use cases' 리테일/CPG 항목, Google 소비자 쇼핑 AI(데모 영감용), GCP 리테일 고객 사례(글로벌·한국), Azure 대응 매핑·경쟁 메시지

---

## 핵심 요약

- **2026년 대규모 리브랜딩이 있었다. 옛 이름을 쓰면 안 된다.** Vertex AI는 **Gemini Enterprise Agent Platform**(2026-04-23)으로 바뀌었고, Vertex AI Search for commerce는 **AI Commerce Search**(Gemini Enterprise for Customer Experience 제품군, 2026-06-29)로, Vertex AI Agent Engine은 **Agent Runtime**으로, Google Agentspace는 **Gemini Enterprise**(2025-10-09)로, Agent Designer는 **Workflow Builder**(GA 2026-09-03)로 바뀌었다 [5][6][8][16].
- **리테일 전용 패키지는 "Gemini Enterprise for CX"다.** NRF 2026(2026-01-11)에서 Shopping agent(멀티모달·동의 기반 장바구니/체크아웃), CX Agent Studio, Food Ordering agent를 발표했다. Next '26에서는 Omnichannel Gateway와 Agent Assist가 더해졌다. Kroger, Lowe's, Woolworths, Papa John's, Macy's(4주 만에 구축), Ulta가 레퍼런스다 [1][3][4]. 다만 구성요소별 GA/Preview 상태는 공식 문서에 명시되어 있지 않다.
- **모델 라인업(2026-12 기준, Agent Platform 릴리스 노트):** Gemini 4 Argon(GA 10-13), Carbon(GA 11-10), Hydrogen(GA 11-12), Neon(GA 11-18). 기본 모델은 Gemini 3.8 Flash다. 생성 미디어는 Nano Banana 2.1(GA 10-06), Gemini Omni 1.2 Flash 영상(GA 11-05, 최대 15초, 4K), Veo 3.1, Gemini 3.8 Live(GA 09-24), Gemini 3.8 Flash TTS(GA 10-26)다. **Nano Banana 3**(2026-12-08)는 Gemini API와 Google Ads에 제공되고, Agent Platform 제공 여부는 명시되지 않았다 [7][10][11].
- **리테일 특화 생성 API도 있다.** 전용 **Virtual Try-On API**(`virtual-try-on-001`)와 **Imagen Product Recontext**(제품 사진 1~3장과 프롬프트로 배경 재구성, 이미지당 $0.12로 표기됨)가 있다. VTO의 APAC 리전은 도쿄·싱가포르뿐이고 **서울 리전은 없다** [13][14].
- **Google의 가장 큰 차별점은 소비자 접점이다.** Shopping Graph(60B+ 리스팅)를 기반으로 AI Mode·Gemini 앱에서 에이전틱 체크아웃(2025-11), UCP 공개(2026-01-11, Shopify·Etsy·Wayfair·Target·Walmart 공동개발), Business Agent(2026-01-12), **Universal Cart**(2026-10-15)가 나왔다. **이 기능들은 모두 미국 한정이다.** 한국에는 가상 피팅(2026-06-02)과 AI Mode 한국어(2025-09-08)만 들어왔다 [2][22][24][27][31].
- **검증된 성과 수치(모두 벤더 발표):** Ulta AI 디지털 전환율 3배, Wesfarmers(Kmart·Officeworks) 쇼핑 에이전트 전환율 최대 3배, Bunnings 관리업무 50만 시간 절감, Home Depot 전화 응답 4배 빨라짐·10초 안에 니즈 파악, Casas Bahia(Nano Banana) 전환율 최대 +60%, Kraft Heinz 캠페인 제작 8주→8시간, Toolstation 무결과 검색 2%→0.1% [17][18].
- **한국 레퍼런스는 거의 없다.** Google Cloud 한국 블로그의 리테일·고객 토픽에서 한국 리테일 GenAI 사례를 찾지 못했다. Gemini at Work 2026에는 LG가 APAC Gemini Enterprise 사용사로 언급만 된다. CJ올리브영의 Gemini Enterprise 전사 도입은 언론 지면 보도로만 확인되고 본문은 확인하지 못했다(미확인) [18][36][37].
- **Azure가 공략할 지점(근거 기반):** ① Google의 수요측 레버(UCP·Universal Cart·Business Agent)가 한국에 없다. ② VTO API에 서울 리전이 없다. ③ 리브랜딩이 잦고 CX 제품군의 GA 상태가 불투명하다. ④ 고객 관계·결제·광고가 Google 표면으로 옮겨가는 채널 리스크가 있다. 단, Azure 측 대응 제품의 상태는 1번·3번 보고서로 교차 확인해야 한다.

---

## 1. 이름 정리 — 2025~2026 리브랜딩·퇴역 (반드시 새 이름 사용)

| 이전 이름 | 현재 이름 (2026-12 기준) | 시점 | 출처 |
|---|---|---|---|
| Vertex AI (Platform) | **Gemini Enterprise Agent Platform** ("Vertex AI의 진화". Vertex AI 서비스와 로드맵은 이제 Agent Platform으로만 제공) | 2026-04-23 | [5][6] |
| Vertex AI Studio / Media Studio | Agent Studio / **Agent Media Studio** | 2026 | [6] |
| Vertex AI Agent Engine (+Memory Bank, Sessions) | **Agent Runtime**, Memory Bank, Sessions | 2026 | [6] |
| Vertex AI Search | **Agent Search** | 2026 | [6] |
| Vertex AI Search for retail → Vertex AI Search for commerce | **AI Commerce Search** (Gemini Enterprise for Customer Experience 제품군) | 2025-01-10 → 2026-06-29 | [16] |
| Recommendations from Vertex AI Search | Recommendations from Agent Search (Recommendations AI) | 2026 | [6] |
| Vertex AI Conversation | Agent Conversation | 2026 | [6] |
| Vertex AI Vector Search 2.0 | Agent Retrieval | 2026 | [6] |
| Google Agentspace | **Gemini Enterprise** ("Google Agentspace is part of Gemini Enterprise") | 2025-10-09 | [8][19] |
| Agent Designer (Gemini Enterprise) | **Workflow Builder** (GA) | 2026-09-03 | [8] |
| Customer Engagement Suite (Conversational Agents, Agent Assist, Conversational Insights) | **Gemini Enterprise for CX** 체계(CX Agent Studio, Agent Assist, CX Insights, Commerce agents, AI Commerce Search)로 재편된 것으로 **추정** | 2025-10 → 2026 | [15][19] |
| Gemini 2.5 Flash Image (초기 Nano Banana) | 2027-03-15 퇴역 예정 (Nano Banana 2.1 등으로 전환) | 공지 2026-09-14 | [7] |

---

## 2. Google Cloud 오퍼링 (리테일 관점)

### 2-1. 모델 (Gemini Enterprise Agent Platform)

| 서비스/모델 | 리테일 활용 | 상태·날짜 | 출처 |
|---|---|---|---|
| Gemini 4 Argon / Carbon / Hydrogen / Neon | 쇼핑·CS 에이전트 추론, 장기 실행 에이전트, 코딩. Hydrogen은 Search 업그레이드에도 쓰임 | GA: Argon 10-13, Carbon 11-10, Hydrogen 11-12, Neon 11-18 (2026). Gemini Enterprise 앱에도 GA | [7][8][10] |
| Gemini 3.8 Flash | 대량 카탈로그 처리, 저지연 에이전트(현재 기본 모델) | GA 2026-09-02. SFT GA 2026-11-20 | [7] |
| Gemini 3.8 Live (Live API) | 실시간 음성·영상 상담, 매장 키오스크, 드라이브스루 | GA 2026-09-24 | [7] |
| Gemini 3.8 Flash TTS / Flash-Lite TTS | 음성 에이전트, 광고 내레이션. Voice remixing은 Preview | GA 2026-10-26. Voice remixing Preview 2026-11-13 | [7] |
| Nano Banana 2.1 (Gemini 이미지) | 상품 이미지 편집·표준화, 광고 소재 | GA 2026-10-06. Priority PayGo GA 2026-10-14 | [7] |
| Gemini 3.1 Flash Image (Nano Banana 2) / Gemini 3 Pro Image (Nano Banana Pro) | 고해상도 상품·라이프스타일 이미지 | 4K 출력·영상 입력 GA 2026-08-31 | [7][34] |
| **Nano Banana 3** | 객체 분리 편집, 레이어 분리, HEX 색상 지정, 투명 배경, SVG 출력, 제품 일관성, 다중 레퍼런스 브랜드 스타일. SynthID와 C2PA 적용 | 2026-12-08 롤아웃 시작. Gemini API(유료)·Google Ads·Workspace 등. **Agent Platform 제공은 미언급** | [11] |
| Gemini Omni 1.2 Flash (영상) | 숏폼 상품 영상, 다중 턴 영상 편집. 3~15초, 최대 4K, 9:16 지원 | GA 2026-11-05 (Gemini API 비용 30% 인하) | [7][10][12] |
| Veo 3.1 / Veo 3.1 Fast / Veo 3.1 Lite | 광고·PDP 영상. Ingredients to Video로 캐릭터·배경 일관성 유지, 세로 영상 지원 | Veo 3.1·Fast: preview 표기 없음. Lite: Preview. Ingredients 업데이트 2026-01-13 | [12][33][35] |
| **Virtual Try-On** (`virtual-try-on-001`) | 인물 사진과 상품 사진으로 착용 이미지 1~4장 생성. C2PA 지원 | 출시 단계 미표기. APAC 리전은 asia-northeast1(도쿄)·asia-southeast1(싱가포르)만 있고 **서울 없음** | [13] |
| Imagen Product Recontext | 같은 제품 사진 1~3장과 프롬프트로 새 장면에 배치(현지화 상품 사진) | 이미지당 $0.12 (가격 페이지 검색 스니펫, 페이지 직접 확인 실패). 상태 미확인 | [14] |
| Lyria 3 | 매장 BGM, 광고 음악 | Agent Platform 출시 시 1st-party 모델로 언급(2026-04). 상태 미표기 | [5] |
| Model Garden 3rd-party (Claude Opus/Sonnet/Haiku, Gemma 4 등 200+) | 멀티모델 전략 | 2026-04 기준 | [5] |

### 2-2. 에이전트·검색·CX·데이터 플랫폼

| 서비스 | 리테일 활용 | 상태·날짜 | 출처 |
|---|---|---|---|
| **Gemini Enterprise Agent Platform**: Agent Studio(로코드, ADK 내보내기), ADK(그래프 기반 멀티에이전트), Agent Garden 템플릿 | 리테일 에이전트 개발 | 2026-04-23 출시("launching today"). 개별 GA 상태는 미표기 | [4][5] |
| Agent Runtime(최대 7일 실행), Memory Bank, Sessions, Sandbox | 장기 실행 쇼핑·주문 추적 에이전트, 고객 선호 기억 | Runtime·Identity는 "available to everyone"(2026-07-30). Deferred tier GA 2026-11-16 | [7][9] |
| Agent Identity / Registry / Gateway(Model Armor 인라인) / Evaluation / Simulation / Optimizer | 에이전트 거버넌스. Best Buy가 Agent Identity 사례로 인용됨 | 2026-04 발표, 2026-07 업데이트 | [5][9] |
| **Gemini Enterprise** (앱): Workflow Builder, Agent Gallery(70+ 파트너 에이전트), Deep Research, BYO-MCP, A2UI | 본사 직원 에이전트(Mars "AI OS", Wesfarmers 관리업무 에이전트) | 2025-10-09 출시. Workflow Builder GA 2026-09-03. A2UI·A2A 에이전트 등록 GA 2026-08-17 | [4][8][19] |
| **Gemini Enterprise for CX** (Gemini for CX) | Shopping agent(복합 추론, 이미지·영상·음성 입력, 과거 매장 구매이력·실시간 재고 기반 장바구니·체크아웃), CX Agent Studio, Agent Assist, CX Insights, Commerce agents, Food Ordering agent(앱·웹·전화·키오스크·차량), Omnichannel Gateway. 40+ 언어 | NRF 2026(2026-01-11) 발표, Next '26 확장. **구성요소별 GA/Preview 미표기** | [1][4][15] |
| **AI Commerce Search** (구 Vertex AI Search for commerce) | 검색·브라우즈·추천, Conversational Commerce agent, conversational product filtering, Merchandising console(에이전틱 설명 기능) | Conversational Commerce agent: Private preview 2025-03-11 → **GA 2025-09-03**. 리브랜딩 2026-06-29. Org Policy 커스텀 제약 Preview 2026-11-01 | [16] |
| BigQuery·Looker 데이터 에이전트: Conversational Analytics, Data Science Agent, Data Engineering Agent, LookML Agent, Looker Dashboard Agents, Knowledge Catalog | 본사 NL2SQL, 매출·재고 대시보드 Q&A | Next '26 발표. 개별 상태 미표기. Gemini at Work 2026에서 Borderless Lakehouse(S3·Azure Data Lake·SAP 등 무복제 질의) 발표 | [4][18] |
| Google Cloud Fraud Defense (reCAPTCHA 진화) | 봇·사람·에이전트 구분. 계정 생성·로그인·**체크아웃**에서 에이전트 트래픽 보호 | GA(Next '26). 에이전트 전용 체크아웃 기능은 Preview 예정 | [4] |
| AP2 (Agent Payments Protocol) | Intent/Cart Mandate(VC 서명)로 에이전트 결제의 권한·진위·책임 입증. A2A·MCP 확장 | 2025-09 공개(오픈 프로토콜, 60+ 조직 참여) | [20] |
| UCP (Universal Commerce Protocol) | 발견→구매→사후지원 전 구간 에이전틱 커머스 표준. A2A·AP2·MCP 호환. Merchant Center UCP 허브 | 2026-01-11 공개. UCP 허브 미국 우선, 호주·캐나다는 2027년 초 예정 | [2][28][29] |
| 산업 특화 모델 (Gemini Enterprise for FS/Legal) | 리테일판은 "coming soon" | FS·Legal Preview, 리테일 예정(2026-10-10) | [18] |

### 2-3. 이벤트별 리테일 발표 타임라인 (2026)

| 시점 | 이벤트 | 리테일 관련 핵심 | 출처 |
|---|---|---|---|
| 2026-01-11 | NRF 2026 | Gemini Enterprise for CX(Shopping agent, CX Agent Studio, Food Ordering agent). UCP 공개, UCP 체크아웃(AI Mode·Gemini 앱, 미국). Business Agent(1/12). Merchant Center 신규 속성. Direct Offers 파일럿 | [1][2] |
| 2026-04-22~24 | Google Cloud Next '26 | Gemini Enterprise Agent Platform(Vertex AI 계승). Gemini Enterprise for CX 확장(Omnichannel Gateway, Agent Assist). Fraud Defense GA. Home Depot·Ulta·Macy's·Mars·PepsiCo·Unilever 사례 | [3][4][5] |
| 2026-05 | Google I/O 2026 | Universal Cart 발표(Search·Gemini 앱, YouTube·Gmail 추후). UCP 기반 체크아웃 | [26] |
| 2026-06-02 | 한국 | Google 검색 가상 피팅(의류·신발) 한국 출시 | [24] |
| 2026-06-29 | 리브랜딩 | Vertex AI Search for commerce → AI Commerce Search | [16] |
| 2026-09-16 | 리테일러 업데이트 | AI performance insights GA(AI Mode·AI Overviews 내 브랜드 점유율), YouTube 광고용 Business Agent 베타, UCP 허브 장바구니 이관·체크아웃 테스트, Tapestry UCP 판매 개시 | [28] |
| 2026-10-10 | Gemini at Work 2026 | Ulta·Wesfarmers·Home Depot·Albertsons·The RealReal 성과 공개. 리테일 산업 모델 "coming soon" | [18] |
| 2026-10-15 | 소비자 | Universal Cart 미국 출시 | [27] |
| 2026-11 | 모델 | Gemini 4 Carbon·Hydrogen·Neon GA, Gemini Omni 1.2 Flash GA. Tasks in Gemini(한국 포함 무료 롤아웃, 미국은 대리 통화·결제) | [7][10] |
| 2026-12-08 | 모델 | Nano Banana 3 | [11] |

---

## 3. Google 소비자 쇼핑 AI 기능 (데모 영감용)

| 기능 | 내용 | 출시일·지역 | 출처 |
|---|---|---|---|
| AI Mode 쇼핑 | Gemini와 Shopping Graph 결합. query fan-out, 시각적 응답, 비교표, 재고 정보 | 발표 2025-05-20 → 대화형 쇼핑 롤아웃 2025-11-13 (미국) | [21][22] |
| AI Mode 한국어 | 한국어 등 5개 언어로 확장 | 2025-09-08 | [31] |
| Virtual try-on (검색) | 전신 사진 1장으로 의류를 가상 착용. 신발 추가 | Search Labs 미국 2025-05-20. 신발 추가·AU/CA/JP 확대 2025-10-08(스니펫). **한국 2026-06-02(의류·신발)** | [21][23][24] |
| Doppl (Google Labs 앱) | 디지털 아바타 착용. 2025-12에 쇼퍼블 디스커버리 피드 추가(실제 상품의 AI 생성 영상, 머천트 직링크) | 피드 2025-12-08 (미국, 18+, iOS·Android). 앱 최초 출시일 미확인 | [25] |
| 가격 추적 + **에이전틱 체크아웃** | 사이즈·색상·예산 조건 설정 → 가격 충족 시 사용자 확인 후 Google Pay로 구매 | 2025-11-13 미국 롤아웃 (Wayfair, Chewy, Quince, 일부 Shopify) | [22] |
| **Let Google Call** | Duplex와 Gemini로 근처 매장에 대신 전화해 재고·가격·프로모션을 확인하고 결과를 문자·메일로 전달(완구, 헬스·뷰티, 전자) | 2025-11-13 미국 롤아웃 시작 | [22] |
| Gemini 앱 쇼핑 | 쇼퍼블 리스팅, 비교표, 웹 전반 가격 | 2025-11-13 미국 전체 사용자 | [22] |
| UCP 기반 체크아웃 (AI Mode·Gemini 앱) | 리서치 중 바로 구매. 판매자는 seller of record 유지. Google Pay(PayPal 예정) | 2026-01-11 발표("soon", 미국). Tapestry 등 판매 중(2026-09) | [2][28] |
| **Business Agent** | 검색 안의 브랜드 AI 에이전트(브랜드 보이스로 상품 Q&A). 이후 에이전틱 체크아웃까지 계획 | 2026-01-12 미국 라이브(Lowe's, Michael's, Poshmark, Reebok). YouTube 광고판 베타 2026-09-16 | [2][28] |
| Direct Offers (Google Ads) | AI Mode에서 쇼핑 의도가 보이면 독점 할인 노출(AI가 노출 시점 결정) | 2026-01 파일럿 (Petco, e.l.f., Samsonite, Rugs USA) | [2] |
| **Universal Cart** | Search·AI Mode·Gemini 앱 공용 크로스 머천트 장바구니. 가격 하락·재입고 알림, 프로모션 코드, 카드 혜택 기반 결제 추천, Google Pay 결제 또는 머천트 장바구니로 이관 | 발표 I/O 2026 → 미국 출시 2026-10-15 (Nike, Sephora, Target, Ulta, Walmart, Wayfair, Shopify 머천트) | [26][27] |
| Shopping Graph | 2025-05: 50B+ 리스팅(시간당 2B 갱신) → 2026-10: 60B+ | — | [21][27] |
| Tasks in Gemini | 작업 위임. 미국은 사용자 대신 통화·결제 | 2026-11 미국·일본·**한국**·캐나다·호주·인도 무료 롤아웃 | [10] |
| 홀리데이 도구 | Universal Cart 가격 추적, Gemini·AI Mode 선물 아이디어, Price Insights, Lens 매장 내 리뷰 확인 | 2026-11-16 | [30] |

---

## 4. Google 'Real-world gen AI use cases' — 리테일/CPG 항목 추출

- 문서: "1,302 real-world gen AI use cases from the world's leading organizations". 최종 업데이트 2026-04-22(최초 2024-04-12), 이번 판에서 301건 추가(*표시). 11개 산업 × 6개 에이전트 유형(Customer, Employee, Creative, Code, Data, Security)으로 구성 [17].
- 아래는 Retail 섹션에서 회사명이 있는 항목을 공통 택소노미 코드로 재분류한 것이다. 수치는 모두 벤더 발표이고, 자동 판독으로 추출했으므로 외부 공유 전에 원문으로 재확인해야 한다.

| 코드 | 회사 (*=2026-04 신규) | 내용 · 제품 · 수치 |
|---|---|---|
| C | *The Home Depot | Magic Apron 디지털 에이전트(Gemini Enterprise) |
| D | *The Home Depot | AI 전화 에이전트(Gemini Enterprise for CX). 50개 주 파일럿, 10초 안에 니즈 파악 |
| C | *Macy's | Ask Macy's 멀티모달 쇼핑 컨시어지, **가상 피팅 포함**(Gemini Enterprise for CX) |
| H | *Ulta Beauty | AI Mode·Gemini 앱 에이전틱 커머스 |
| C | *Bunnings | Buddy 쇼핑 어시스턴트, **손글씨 목록 판독**(Agent Platform, Gemini) |
| C | *Estée Lauder & Jo Malone London | AI Scent Advisor(자연어 향 매칭) |
| C | *Kingfisher | 1,700+ 매장 대상 선제적 쇼핑 어시스턴트(Vertex AI Search for Commerce) |
| C | *Liverpool (멕시코) | AI 쇼핑 어시스턴트, ROI 10배 예상 |
| C | *Natura | 웹 판매 어시스턴트, WhatsApp 장바구니 회수, 구매 전환 +112% |
| C | *Reliance | 목표 기반으로 장바구니를 만드는 Shopping Agent, 세션당 매출 증가 |
| C | *Varejo de Moda | Virtual Try-On, PDP 스펙 어시스턴트 |
| C | *Unilever | 소비자 발견·쇼핑(Agent Platform) |
| C | Best Buy | 리뷰 요약, Gift Finder(Vertex AI). *기술 스펙·문제 해결·예약 자율 안내(Agent Assist, Gemini Enterprise for CX) |
| C | Etsy | "algotorial curation" 개인화(Vertex AI, BigQuery, Gemini) |
| C | Mercado Libre | 시맨틱 검색·추천(임베딩), 2억+ 소비자 |
| C | Lowe's | 동적 상품 추천(Vertex AI Search) |
| C | Toolstation | 검색 이전(Vertex AI Search for Commerce). 무결과 2%→0.1%, CTR +10%, 검색 매출 +5.5% |
| C | THE ICONIC | 멀티모달 검색. 무결과 5%→~0, 매출 +2.6% |
| C | FamilyMart (일본) | 앱 내 개인화 검색(Vertex AI Search). 앱 CTR 4배 |
| C | Omoda | AI 스타일리스트, 전환율 2.5배 |
| C | Cia. Hering | Virtual Try-On. 이미지 검색과 Herica 챗봇으로 CTR +16%, 평균 구매 +122% |
| C | Carrefour Taiwan | AI Sommelier(Gemini) |
| C | Magalu | "Lu's Brain" 대화형 에이전트 |
| C | Shop Global (태국) | LINE 연동 퍼스널 쇼퍼(Vertex AI Search, Gemini) |
| C | Zazzle | 채팅 기반 상품 발견(ADK, CCaaS) |
| C | Wendy's | FreshAI(Gemini) |
| C | *Papa John's | 선호를 기억하는 Food Ordering Agent |
| D | *Grupo Falabella | 24/7 인시던트 에이전트. 해결 2시간→30분 |
| D | Mercari | AI-Driven CS. ROI 500% 예상, 상담 업무 20%↓ |
| D | Best Buy | 실시간 통화 요약(Contact Center AI). 통화당 30~90초 단축 |
| E | Victoria's Secret | 매장 직원용 AI 에이전트(재고·사이즈). 테스트 단계 |
| E | Home Depot | Sidekick 앱(재고·진열, 비전 모델) |
| E | Lush | Lush Lens 무포장 상품 인식(Vertex AI) |
| E | 7-Eleven Vietnam | IT 지원 챗봇(140개 매장). 해결 시간 50%↓ |
| E | Cainz (일본) | 차세대 자율 매장 |
| A | Kraft Heinz | 캠페인 제작(Imagen, Veo). 8주→8시간 |
| A | L'Oréal | 시네마틱 영상·이미지(Veo 2, Imagen 3). 20개국 추가, 수백 개 영상 |
| A | Puma | 현지화 상품 사진(Imagen), PUMA India CTR +10%. AI Creator 앱 18만 개 디자인 |
| A | Mondelez | Oreo·Cadbury 비주얼(Imagen). 150+개국, ROI +25% 목표 |
| A | Procter & Gamble | 사내 포토리얼 이미지 플랫폼(Imagen) |
| A | Carrefour | Carrefour Marketing Studio(Vertex AI). 5주 만에 배포 |
| A | Swarovski | Génie 포털·개인화. 오픈율 +17%, CTR +7%, 현지화 10배 빠름 |
| A | *Ocado Retail | 맞춤 광고 배너(Imagen, Veo). 상품 "back of pack" 카피 약 5만 건 |
| A | *Authentic Brands Group | AuthOS, 15+ 에이전트(Imagen 3, Veo 3.1). 직원 80%+ 사용 |
| A | *Gap Inc. | Old Navy·Gap·Banana Republic·Athleta AI 재구성 계획 |
| B | *Casas Bahia | 상품 이미지 표준화(**Nano Banana**). 전환율 최대 +60% |
| B | *OLX | 자동 광고(리스팅) 생성(Gemini Flash). 정확도(precision) 88% |
| B | Tradera | 사진에서 리스팅 자동 생성(Gemini Flash). 리스팅 완료 +10%, 작성 시간 50%↓ |
| B | Tokopedia | 상품 데이터 품질 개선. 고유 판매 상품 +5% |
| B | Miinto | 중복 리스팅 병합(Vertex AI Vision). 효율 40%, 전환 20% 개선 |
| B | Trace One | 복잡한 문서를 상품 요약·데이터시트로 추출 |
| F | *Grupo Boticário | 4,500개 매장 운영에 AI 모델 16,000개. 결품 최대 -40%, 생산계획 49시간→3시간 |
| F | Coop / OTTO / Tchibo / Grupo Pão de Açúcar | 수요예측. 정확도 +43% / 최대 +30% / 일 600만+ 예측 / 700+ 매장 |
| F | Revionics | 채팅 기반 가격 AI 에이전트 |
| G | Mattel | 리뷰·SNS·콜센터 피드백 분류. 처리량 100배, 1개월→1분 |
| G | *SBF Group | NPS 분석. 비용 ~95%↓, 정확도 16%→84% |
| G | Morrisons | 실시간 경영 데이터(BigQuery, Looker). 일간 리포트→15분 이내 |
| G | *Grupo Coppel | 사내 시스템용 자연어 "universal translator". 수일→수분 |
| G | *Stylitics / *Product Genius | 리테일러용 AI 프로그램 1,000+ / Gemini Enterprise 기반 이커머스 분석 |
| I | Wayfair | Code Assist 파일럿. 환경 설정 55%↓ |
| I | FairPrice | 직원 12,000+ 대상 리서치·업무 어시스턴트(당시 명칭 Google Agentspace, 현 Gemini Enterprise) |
| I | Woolworths / Ocado / John Lewis 등 | Workspace with Gemini 생산성 |

---

## 5. 고객 사례 (검증된 출처 기준)

| 고객 | 국가 | 유스케이스 | GCP 서비스 | 성과(벤더 발표) | 날짜 | 출처 |
|---|---|---|---|---|---|---|
| The Home Depot | 미국 | Magic Apron 음성·디지털 쇼핑 어시스턴트(근처 매장 재고 자연어 확인), AI 전화 상담 | Gemini Enterprise, Gemini Enterprise for CX | 전화 응답 4배 빨라짐, 10초 안에 니즈 파악(50개 주 파일럿) | 2026-04 / 2026-10 | [3][17][18] |
| Ulta Beauty | 미국 | Ulta AI 쇼핑 어시스턴트(~3만 SKU), UCP로 AI Mode·Gemini 앱 판매, Universal Cart 참여 | Gemini Enterprise for CX, UCP | 디지털 전환율 3배 | 2026-04 / 2026-10 | [3][18][27] |
| Macy's | 미국 | Ask Macy's 멀티모달 쇼핑 컨시어지(가상 피팅 포함) | Gemini Enterprise for CX | 4주 만에 구축 | 2026-04 | [3][17] |
| Kroger | 미국 | Shopping agent 기반 쇼핑 경험, 매장 전화 통화 의도 분석으로 이슈 조기 해결 | Gemini Enterprise for CX (CX Agent Studio) | — | 2026-01-11 | [1] |
| Lowe's | 미국 | AI 홈임프루브먼트 어드바이저 **Mylow** 고도화 계획, Business Agent 런치 파트너, 추천(Vertex AI Search) | Gemini Enterprise for CX | — | 2026-01 | [1][2][17] |
| Albertsons | 미국 | 물류센터 신선식품 품질검사(컴퓨터비전과 Gemini, 특허 출원 중) | Gemini | 더 빠르고 일관된 검사(수치 없음) | 2026-10 | [18] |
| Papa John's | 미국 | 옴니채널 Food Ordering agent 첫 배포 고객(업셀, 딜 탐색, 수천 매장 메뉴·가격 업데이트) | Gemini Enterprise for CX | — | 2026-01-11 | [1] |
| Wendy's | 미국 | FreshAI(드라이브스루 등 개인화 주문) | Gemini | 직원이 서비스에 집중(정성) | 사례 목록(2026-04판) | [17] |
| Best Buy | 미국 | 리뷰 요약, Gift Finder, 자율 지원 에이전트, 통화 요약. UCP 지지사. Agent Identity 사례 | Vertex AI(현 Agent Platform), Agent Assist, Gemini Enterprise for CX | 통화당 30~90초 단축 | 2024~2026 | [2][9][17] |
| Victoria's Secret | 미국 | 매장 직원용 재고·사이즈 에이전트 | 미명시 | 테스트 단계 | 사례 목록 | [17] |
| Wesfarmers (Kmart, Officeworks, Bunnings) | 호주 | Kmart·Officeworks 쇼핑 에이전트(상품 발견, 장바구니 구성), Bunnings 관리업무 에이전트, Bunnings Buddy(손글씨 목록 인식) | Gemini Enterprise, Agent Platform | 전환율 최대 3배, 관리업무 50만 시간 절감 | 2026-10 | [17][18] |
| Woolworths Group | 호주 | 디지털 쇼핑 어시스턴트 Olive를 에이전틱으로 고도화(호주 리테일러 최초) | Gemini Enterprise for CX | — | 2026-01-11 | [1] |
| The RealReal | 미국 | Ask TRR 대화형 쇼핑 컨시어지(실시간 갱신 카탈로그 자연어 검색) | Gemini Enterprise | 회원 4,500만(성과 수치 없음) | 2026-10 | [18] |
| Tapestry (Coach, Kate Spade) | 미국 | UCP 체크아웃을 통합해 Search·AI Mode·Gemini 앱에서 판매 | UCP (Merchant Center) | — | 2026-09-16 | [28] |
| Carrefour | 프랑스 | Carrefour Marketing Studio(동적 캠페인) | Vertex AI | 5주 만에 배포 | 사례 목록 | [17] |
| Kraft Heinz | 미국 | 캠페인 크리에이티브 생성 | Imagen, Veo | 8주→8시간 | 사례 목록 | [17] |
| L'Oréal | 프랑스 | 시네마틱 영상·이미지. Agent Platform 출시 증언 고객 | Veo 2, Imagen 3 | 20개국 추가 전개 | 사례 목록 / 2026-04 | [5][17] |
| Puma | 독일(인도 사례) | 현지화 상품 사진 | Imagen | CTR +10% | 사례 목록 | [17] |
| Unilever | 영국 | 전사 에이전트(수요 창출, 파트너십, 소비자 응대), 소비자 발견·쇼핑 | Gemini Enterprise Agent Platform | (37억 소비자 도달은 규모 지표) | 2026-04 | [3][17] |
| Mars / PepsiCo | 미국 | Mars: Gemini Enterprise를 "AI OS"로 삼아 마케팅·R&D·검색 에이전트 구축. PepsiCo: 디지털 기반 강화 | Gemini Enterprise | — | 2026-04 | [3] |
| Etsy | 미국 | 개인화 큐레이션. UCP 공동개발, AP2 파트너 | Vertex AI, BigQuery, Gemini | (사례 목록 수치는 재확인 필요) | 2026 | [2][17][20] |
| Wayfair | 미국 | UCP 공동개발, 에이전틱 체크아웃 첫 머천트, Code Assist | Code Assist, UCP | 개발 환경 설정 55%↓ | 2025-11 / 2026 | [2][17][22] |
| Mercado Libre | 중남미 | 시맨틱 검색·추천 | 임베딩, Vector Search | 2억+ 소비자 | 사례 목록 | [17] |
| Casas Bahia | 브라질 | 상품 이미지 표준화 | Nano Banana | 전환율 최대 +60% | 2026-04판 | [17] |
| Grupo Boticário | 브라질 | 운영 AI 모델 16,000개 | Agent Platform, BigQuery | 결품 최대 -40% | 2026-04판 | [17] |
| Klarna | 스웨덴 | 개인화 룩북 | Gemini, Veo | 주문 +50% | 2025-10 | [19] |
| Grupo Bafar | 멕시코 | 출점 계약관리 자동화 | Gemini Enterprise | 계약 준비 140분→17분, 처리량 10배 | 2026-10 | [18] |
| **CJ올리브영** | **한국** | 전 구성원 Gemini Enterprise 도입(보도) | Gemini Enterprise | — | 2026-04-15 지면 | [37] **(미확인: 지면 PDF 본문 판독 불가)** |
| **LG** | **한국** | APAC Gemini Enterprise 사용사로 언급(계열사·용도 미상) | Gemini Enterprise | — | 2026-10 | [18] |

> 이번 조사에서 근거를 찾지 못한 브리프 후보: Albertsons의 다른 GenAI 프로젝트, Lowe's Mylow의 원 구축 기술 스택. 이 둘은 이 보고서에서 다루지 않는다.

---

## 6. 한국 시장 관점

- **소비자 측:** 한국에는 Google 검색 가상 피팅(의류·신발, 2026-06-02), AI Mode 한국어(2025-09-08), Tasks in Gemini 무료 롤아웃(2026-11, 한국 포함)이 들어왔다. 에이전틱 체크아웃, Let Google Call, UCP 체크아웃, Business Agent, Universal Cart는 **미국 한정**이다. UCP 허브의 다음 확장 국가는 호주·캐나다(2027년 초)다 [10][24][27][28][31].
- **클라우드 측:** Virtual Try-On API의 APAC 리전은 도쿄·싱가포르뿐이다. 한국 내 데이터 처리가 필요한 고객에게는 제약이 될 수 있다 [13].
- **레퍼런스:** Google Cloud 한국 블로그의 리테일 토픽(게시물 10건, 대부분 2021~2023 일반 글)과 고객 토픽에서 한국 리테일 GenAI 사례를 찾지 못했다 [36]. 공식 출처로는 LG 언급만 있고, CJ올리브영은 보도 수준이다(미확인).
- **인접 APAC 레퍼런스(한국 피치용):** FamilyMart·Cainz·Mercari(일본), Carrefour Taiwan(대만), Shop Global(태국, LINE 연동), 7-Eleven Vietnam, FairPrice(싱가포르), Wesfarmers·Woolworths·THE ICONIC(호주), Tokopedia·Erajaya(인도네시아), Reliance·Flipkart·Meesho(인도) [17][18].

---

## 7. "Google이 한 것 → Azure 대응 스택" 매핑

> Azure 측 제품명과 상태(GA/Preview, 한국 리전 가용성)는 이 보고서 범위 밖이다. **전 항목을 '추정'으로 표기**하며, 1번(플랫폼)·3번(MS 오퍼링)·6번(에이전틱 커머스) 보고서와 교차 확인해야 한다.

| Google이 한 것 (레퍼런스) | 코드 | Azure 대응 스택 (추정) | 비고 |
|---|---|---|---|
| Gemini Enterprise for CX Shopping agent (Kroger·Macy's·Ulta·Wesfarmers) | C | Microsoft Foundry(구 Azure AI Foundry) Agent Service + Azure OpenAI GPT 계열 + Azure AI Search(카탈로그 하이브리드·벡터) + Cosmos DB(장바구니·세션·메모리) | 추정. 동의 기반 장바구니 조작은 커스텀 tool로 구현 |
| AI Commerce Search, Conversational Commerce agent (Toolstation·THE ICONIC·FamilyMart) | C | Azure AI Search(하이브리드 + semantic ranker + 벡터) + GPT 쿼리 재작성·되묻기 필터링. 추천은 Azure ML/Fabric 커스텀 모델 | 추정. Azure AI Personalizer는 퇴역 공지가 있어 사용하지 말 것(1번 확인) |
| 손글씨 레시피·목록 사진 → 장바구니 (NRF 데모, Bunnings Buddy) | C | Azure OpenAI 멀티모달 + Azure AI Content Understanding + AI Search 상품 매칭 | 추정 |
| Virtual Try-On API (Macy's, Cia. Hering, Varejo de Moda) | C | Azure OpenAI 이미지 편집(gpt-image 계열) 또는 Foundry 카탈로그의 이미지 편집 모델 + 파트너 VTO 솔루션 | 추정. Azure에 **전용 1st-party VTO API가 있는지 미확인**(2번·1번 확인) |
| Imagen Product Recontext / Nano Banana 상품 이미지 표준화 (Puma, Casas Bahia) | A·B | gpt-image 계열 편집 + Azure AI Content Safety + 배치(Functions/Batch) | 추정 |
| Veo / Gemini Omni 광고 영상 (Kraft Heinz, L'Oréal, Klarna) | A | Sora 2 on Foundry(상태 2번 확인) + Azure AI Speech 다국어 내레이션 | 추정 |
| Home Depot AI 전화 에이전트, Papa John's Food Ordering agent | D | Azure AI Speech / Voice Live API + Azure Communication Services(PSTN) + Foundry Agent | 추정 |
| Kroger 매장 통화 의도 분석, Best Buy 통화 요약 | D | Dynamics 365 Contact Center(Copilot) 또는 Azure AI Speech 배치 전사 + GPT 분류 + Fabric | 추정 |
| Let Google Call (매장 재고 확인 대리 통화) | E·H | Voice Live API + ACS 발신 통화 + Foundry Agent | 추정. 국내 통신·녹취 규제 검토 필요(7번) |
| 매장 직원 에이전트 (Victoria's Secret, Home Depot Sidekick) | E | Teams + Copilot Studio/Foundry Agent + Azure AI Search(SOP) + 재고 API | 추정 |
| 신선식품 품질검사 비전 (Albertsons) | E·F | Azure OpenAI 비전 + Azure ML 커스텀 비전 + 엣지 배포 | 추정 |
| BigQuery·Looker 대화형 분석 (Morrisons, Coppel) | G | Microsoft Fabric data agent + Power BI Copilot (또는 Azure Databricks) | 추정 |
| 리뷰·VOC 분류 (Mattel, SBF) | G | Azure OpenAI 배치 + Fabric | 추정 |
| 수요예측 (Coop, OTTO, Boticário) | F | Azure ML / Fabric Data Science 시계열 모델 + GPT 설명 에이전트 | 추정 |
| Gemini Enterprise 전사 에이전트 (Mars, Wesfarmers 관리업무, CJ올리브영(미확인)) | I | Microsoft 365 Copilot + Copilot Studio + Foundry | 추정 |
| UCP·AP2 기반 에이전틱 체크아웃, Business Agent | H | 자사몰 MCP 서버·커머스 API(Azure API Management/Functions)를 여러 AI 어시스턴트에 노출. Microsoft Copilot 쪽 체크아웃 프로그램은 6번 보고서 | 추정 |
| Agent Identity/Gateway, Fraud Defense(에이전트 트래픽) | H·I | Microsoft Entra Agent ID + API Management AI Gateway + Front Door/WAF 봇 보호 | 추정(1번 확인) |

---

## 8. 경쟁 메시지 — Google 강점 vs Azure가 이길 수 있는 지점

### Google 강점 (근거)
1. **소비자 수요 레버를 쥐고 있다.** Shopping Graph 60B+ 리스팅, AI Mode·Gemini 앱·YouTube(예정)에서 UCP 체크아웃, Business Agent, Universal Cart, Direct Offers를 운영한다. 리테일러에게 "Google 표면에서 팔리게 해 주겠다"는 제안은 다른 클라우드가 단독으로 하기 어렵다 [2][26][27][28].
2. **리테일 패키지가 있다.** Gemini Enterprise for CX는 Shopping agent, Food Ordering agent, CX Agent Studio를 사전 구축해 "수일 내 배포"를 내세운다. Macy's는 4주 만에 구축했다. AI Commerce Search의 Conversational Commerce agent는 2025-09-03 GA다 [1][3][16].
3. **레퍼런스 볼륨과 수치가 많다.** Ulta 3배, Wesfarmers 3배·50만 시간, Home Depot 4배, Casas Bahia +60%, 사례 목록 1,302건 [17][18].
4. **생성 미디어 전 라인업에 리테일 전용 API까지 갖췄다.** Nano Banana 2.1·3, Gemini Omni 1.2 Flash, Veo 3.1, Virtual Try-On, Product Recontext, SynthID·C2PA [7][11][13].
5. **프로토콜 주도권:** A2A, AP2(60+ 조직), UCP(Shopify·Etsy·Wayfair·Target·Walmart 공동개발, Visa·Mastercard·Amex·Stripe·Adyen 지지), A2UI [2][8][20].
6. **모델 속도:** 2026년 10~11월에 Gemini 4 계열 4종이 GA됐고, Claude 등 200+ 모델을 Model Garden에서 제공한다 [5][7].

### Azure가 이길 수 있는 지점 (근거 + 확인 필요 사항)
1. **한국 적용성 갭.** Google의 핵심 차별점인 에이전틱 체크아웃, UCP 체크아웃, Business Agent, Universal Cart, Let Google Call은 모두 미국 한정이다(2026-12 기준). 한국 리테일러가 당장 얻을 수 있는 것은 소비자 가상 피팅과 AI Mode 노출 정도다. Azure는 "지금 한국에서 자사 채널에 바로 적용 가능한 에이전트"로 포지셔닝할 수 있다 [24][27][28].
2. **리전·데이터 위치.** Virtual Try-On API에 서울 리전이 없다(도쿄·싱가포르만) [13]. Azure Korea Central의 모델·서비스 가용성을 1번 보고서로 대조한 뒤 메시지화해야 한다.
3. **한국 레퍼런스가 희소하다.** 공식 한국 블로그의 리테일 토픽에 한국 리테일 GenAI 사례가 없다 [36]. Azure의 한국 리테일 레퍼런스(3번 보고서)로 차별화할 수 있다.
4. **플랫폼 변동성과 상태 불투명.** 1년 사이 Agentspace→Gemini Enterprise, Vertex AI→Agent Platform, Agent Engine→Agent Runtime, VAIS for commerce→AI Commerce Search, Agent Designer→Workflow Builder로 바뀌었다. Gemini Enterprise for CX 구성요소는 GA/Preview가 공식 문서에 명시되어 있지 않다 [6][8][15][16]. 따라서 "GA·SLA·한국어 지원이 명시된 스택으로 PoC를 바로 프로덕션화"하는 메시지가 유효하다. 단, Azure 측 상태 근거를 함께 제시해야 한다.
5. **채널·고객 관계 통제.** UCP 체크아웃에서 판매자는 seller of record로 남지만, 발견·결제(Google Pay)·프로모션(Direct Offers)은 Google 표면에서 일어난다 [2][27]. 자체 멤버십·포인트 생태계를 가진 한국 리테일러에게는 "자사몰·앱 안에서 고객 데이터와 관계를 소유하는 에이전트"를 제안할 수 있다. 다만 Microsoft도 Copilot 쇼핑·체크아웃을 운영하므로 '중립성'은 과장하지 말아야 한다(6번 참조).
6. **생산성 스택 결합.** Gemini Enterprise도 M365 커넥터를 제공하므로 M365 고객을 놓고 직접 경쟁한다 [19]. 이미 M365·Teams·Dynamics를 쓰는 고객에게는 Copilot·Copilot Studio·Foundry를 단일 거버넌스(Entra)로 묶는 메시지가 유리하다(추정, 3번 확인).

---

## 유스케이스 카드

영역코드 | 유스케이스 | 레퍼런스(누가·무엇·언제·상태) | Azure 구현 스택(추정이면 '추정') | 데모 임팩트(상/중/하) | 출처URL
---|---|---|---|---|---
A | 상품 사진 현지화·배경 재구성 | Puma — Imagen 현지화 상품 사진, PUMA India CTR +10% (사례 목록 2026-04판, 운영) | gpt-image 계열 편집 + Content Safety + Blob 배치 (추정) | 상 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
A | 캠페인 크리에이티브 대량 생성(이미지+영상) | Kraft Heinz — Imagen·Veo, 8주→8시간 (사례 목록, 운영) | Foundry 이미지 모델 + Sora 2 + 승인 워크플로(Logic Apps) (추정) | 상 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
A | 다국가 브랜드 영상 현지화 | L'Oréal — Veo 2·Imagen 3, 20개국 추가 (사례 목록, 운영) | Sora 2 + Azure AI Speech 다국어 더빙 (추정) | 상 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
A | 개인화 룩북 | Klarna — Gemini·Veo, 주문 +50% (2025-10, 운영) | GPT + Sora 2 + Fabric 고객 세그먼트 (추정) | 상 | https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise
A | 마케팅 스튜디오(캠페인 생성 셀프서비스) | Carrefour Marketing Studio — Vertex AI, 5주 배포 (사례 목록) | Foundry Agent + 이미지 모델 + Copilot Studio (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
A | CRM 개인화·현지화 | Swarovski — 오픈율 +17%, CTR +7%, 현지화 10배 (사례 목록) | Azure OpenAI + Fabric + Dynamics 365 Customer Insights (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
A | 브랜드 AI OS(15+ 크리에이티브 에이전트) | Authentic Brands Group — AuthOS, Imagen 3·Veo 3.1, 직원 80%+ 사용 (2026-04판) | Foundry Agent Service 멀티에이전트 + 이미지·영상 모델 (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
B | 상품 이미지 표준화(배경·조명 통일) | Casas Bahia — Nano Banana, 전환율 최대 +60% (2026-04판) | gpt-image 계열 편집 배치 + Functions (추정) | 상 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
B | 사진 → 상품 리스팅 자동 생성 | Tradera(Gemini Flash, 작성 시간 50%↓), OLX(정확도 88%) (사례 목록) | Azure OpenAI 멀티모달 + Content Understanding (추정) | 상 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
B | 중복 리스팅·상품 데이터 품질 | Miinto(효율 40%), Tokopedia(고유 판매 상품 +5%) (사례 목록) | AI Search 벡터 유사도 + GPT 비전 (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
B | 상품 규격 문서 → 데이터시트 추출 | Trace One — Vertex AI (사례 목록) | Content Understanding + GPT (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
C | 멀티모달 쇼핑 에이전트(동의 기반 장바구니·체크아웃) | Kroger·Lowe's·Woolworths — Gemini Enterprise for CX Shopping agent (2026-01-11 발표, 상태 미표기) | Foundry Agent Service + AI Search + Cosmos DB (추정) | 상 | https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience
C | 쇼핑 컨시어지 + 가상 피팅 | Macy's — Ask Macy's, 4주 구축 (2026-04, 운영) | Foundry Agent + gpt-image 계열 VTO + AI Search (추정) | 상 | https://cloud.google.com/transform/next-26-building-the-agentic-enterprise-industry-highlights
C | 뷰티 AI 쇼핑 어시스턴트 | Ulta — Ulta AI(~3만 SKU), 디지털 전환 3배 (2026-10, 운영) | Foundry Agent + AI Search + 피부톤·성분 tool (추정) | 상 | https://cloud.google.com/blog/ko/products/ai-machine-learning/welcome-to-gemini-at-work-2026?hl=ko
C | 손글씨 목록·레시피 사진 → 장바구니 | Bunnings Buddy(2026-04판), Google NRF 데모(레시피 사진→장바구니+회원 할인) | GPT 멀티모달 + AI Search 상품 매칭 + 프로모션 API (추정) | 상 | https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience
C | 대화형·시맨틱 상품 검색(무결과 제거) | Toolstation(무결과 2%→0.1%, 검색 매출 +5.5%), THE ICONIC(매출 +2.6%), FamilyMart(CTR 4배) | AI Search 하이브리드 + semantic ranker + GPT 쿼리 재작성 (추정) | 상 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
C | 소믈리에·향 추천형 큐레이터 | Jo Malone AI Scent Advisor, Carrefour Taiwan AI Sommelier (사례 목록) | GPT + AI Search 속성 검색 (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
C | AI 스타일리스트·코디 추천 | Omoda — 전환 2.5배 (사례 목록) | GPT 비전 + AI Search + 재고 API (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
C | 검색 내 가상 피팅(소비자 기능 벤치마크) | Google Search Try-On — 한국 출시 2026-06-02(의류·신발) | gpt-image 계열 편집 + 파트너 VTO (추정) | 상 | https://blog.google/intl/ko-kr/company-news/try-on-ai-shopping-kr/
D | AI 전화 상담(니즈 10초 파악) | Home Depot — Gemini Enterprise for CX, 50개 주 파일럿, 응답 4배 (2026) | Voice Live API + ACS + Foundry Agent (추정) | 상 | https://cloud.google.com/blog/ko/products/ai-machine-learning/welcome-to-gemini-at-work-2026?hl=ko
D | 옴니채널 음식 주문 에이전트(앱·웹·전화·키오스크·차량) | Papa John's — Food Ordering agent 첫 배포 (2026-01-11) | Voice Live + Foundry Agent + POS API (추정) | 상 | https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience
D | 매장 전화 의도 분석·VOC | Kroger — CX Agent Studio (2026-01-11) | Azure AI Speech 배치 전사 + GPT 분류 + Fabric (추정) | 중 | https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience
D | 상담원 실시간 보조·통화 요약 | Best Buy — 통화당 30~90초 단축 (사례 목록) | Dynamics 365 Contact Center Copilot (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
D | CS 전면 개편 ROI | Mercari — ROI 500% 예상, 업무 20%↓ (2025-10) | Copilot Studio + D365 + Foundry (추정) | 중 | https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise
D | 24/7 인시던트 응대 에이전트 | Grupo Falabella — 2시간→30분 (2026-04판) | Foundry Agent + ITSM 커넥터 (추정) | 하 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
E | 매장 직원 재고·사이즈 에이전트 | Victoria's Secret(테스트), Home Depot Sidekick(재고·진열) | Teams + Copilot Studio + 재고 API + AI Vision (추정) | 상 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
E | 매장 재고 대리 통화(Let Google Call 역이용) | Google Let Google Call — 2025-11-13 미국 | Voice Live + ACS 발신 + Foundry Agent (추정) | 상 | https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/
E | 신선식품 품질검사 비전 | Albertsons — 물류센터 CV+Gemini, 특허 출원 중 (2026-10) | GPT 비전 + Azure ML 커스텀 모델 (추정) | 중 | https://cloud.google.com/blog/ko/products/ai-machine-learning/welcome-to-gemini-at-work-2026?hl=ko
E | 무포장 상품 인식 계산 | Lush Lens — Vertex AI (사례 목록) | AI Vision/GPT 비전 + POS (추정) | 하 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
F | 수요예측·결품 감소 | Grupo Boticário(결품 최대 -40%), Coop(+43%), OTTO(+30%) | Azure ML / Fabric Data Science + 설명 에이전트 (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
F | 대화형 가격 에이전트 | Revionics — chat-based pricing agent (사례 목록) | Fabric + Foundry Agent (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
G | 리뷰·VOC 대량 분류 | Mattel(처리량 100배), SBF Group(정확도 16%→84%) | Azure OpenAI 배치 + Fabric (추정) | 중 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
G | 본사 데이터 에이전트(NL 질의) | Morrisons(BigQuery+Looker, 15분 이내), Grupo Coppel(수일→수분) | Fabric data agent + Power BI Copilot (추정) | 상 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
G | AI 검색 내 브랜드 점유율(GEO) 모니터링 | Merchant Center AI performance insights — GA 2026-09-16 (AU·CA·IN·NZ·US) | 자체 GEO 모니터링 에이전트(Foundry + Fabric) (추정) | 중 | https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/
H | AI 어시스턴트 내 에이전틱 체크아웃(UCP) | Ulta, Tapestry, Universal Cart(Nike·Sephora·Target·Walmart·Wayfair) — 미국 한정 (2026) | 자사몰 MCP 서버 + 커머스 API(API Management) (추정, 6번 확인) | 상 | https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/
H | 가격 조건 충족 시 자동 구매 | Google agentic checkout — 2025-11-13 미국(Wayfair·Chewy·Quince) | Foundry Agent + 가격 감시 Functions + AP2형 Intent Mandate (추정) | 상 | https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/
H | 검색·광고 안의 브랜드 에이전트 | Business Agent — 2026-01-12 미국(Lowe's·Michael's·Poshmark·Reebok), YouTube 광고판 베타 2026-09 | Foundry Agent를 MCP/A2A로 외부 어시스턴트에 노출 (추정) | 중 | https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/
H | 에이전트 트래픽 사기 방지 | Google Cloud Fraud Defense — GA, 에이전트 체크아웃 기능 Preview 예정 (2026-04) | Front Door/WAF 봇 보호 + Entra Agent ID (추정) | 하 | https://cloud.google.com/blog/topics/google-cloud-next/google-cloud-next-2026-wrap-up
I | 전사 에이전트 플랫폼(AI OS) | Mars·Unilever·PepsiCo(2026-04), Wesfarmers 관리업무 50만 시간(2026-10), CJ올리브영(미확인) | M365 Copilot + Copilot Studio + Foundry (추정) | 중 | https://cloud.google.com/transform/next-26-building-the-agentic-enterprise-industry-highlights
I | 출점 계약관리 자동화 | Grupo Bafar — 140분→17분 (2026-10) | Content Understanding + Foundry Agent (추정) | 중 | https://cloud.google.com/blog/ko/products/ai-machine-learning/welcome-to-gemini-at-work-2026?hl=ko
I | 개발 생산성 | Wayfair — Code Assist, 환경 설정 55%↓ (사례 목록) | GitHub Copilot (추정) | 하 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
I | 에이전트 ID·권한 거버넌스 | Best Buy — Agent Identity 사례 인용 (2026-07-30) | Entra Agent ID + API Management (추정) | 하 | https://cloud.google.com/blog/products/ai-machine-learning/whats-new-in-gemini-enterprise-agent-platform

---

## 데모/PoC 시사점

1. **"Google Shopping agent 대항" 대표 데모.** 손글씨 장보기 메모나 레시피 사진을 장바구니(회원가·쿠폰 적용)로 바꾸고 픽업·배송 슬롯까지 잡는 흐름이다. Kroger·Bunnings·NRF 데모와 같은 시나리오를 한국 그로서리(대형마트·SSM·퀵커머스) 맥락으로 시연한다. 모든 쓰기 동작에 동의 단계를 넣어 Google의 "consented actions"에 대응한다.
2. **음성 에이전트 2종.** 인바운드는 Home Depot식 매장 전화 에이전트로, "10초 안에 의도 파악"을 KPI로 시연한다. 아웃바운드는 Let Google Call을 뒤집어 본사 에이전트가 매장·협력사에 전화해 재고를 확인하는 시나리오다. QSR에는 Papa John's식 옴니채널 주문(키오스크·드라이브스루·전화)이 효과적이다.
3. **가상 피팅과 상품 이미지 표준화를 한 번에.** Google은 VTO 전용 API와 Product Recontext를 갖고 있다. Azure 데모는 이미지 편집 모델로 같은 결과물을 보이고, C2PA 표기·브랜드 세이프티·인물 사진 처리 동의를 함께 보여 줘야 비교 열위가 줄어든다(2번 보고서 기술 확인 필요).
4. **에이전트 레디 커머스(H) 데모.** Google의 UCP·Universal Cart는 미국 한정이다. 따라서 "한국 리테일러 카탈로그·재고·주문 API를 MCP 서버로 노출해 여러 AI 어시스턴트가 같은 백엔드를 쓰는" 멀티 프로토콜 데모가 차별점이 된다(프로토콜 세부는 6번).
5. **본사 데이터 에이전트(G).** Morrisons·Coppel처럼 "어제 지점별 결품 상위 10개와 원인"을 자연어로 묻는 데모는 임원 대상 임팩트가 크다.
6. **KPI 프레이밍.** Google이 공개한 수치(전환 3배, 응답 4배, 무결과 2%→0.1%, 제작 8주→8시간)는 고객이 이미 들었을 가능성이 높다. PoC 성공 기준을 같은 지표로 설계하되, 벤더 발표 수치라는 점을 슬라이드에 명시한다.
7. **용어 위생.** 경쟁 비교 슬라이드에서 "Vertex AI", "Agentspace", "Vertex AI Search for commerce"를 현재형으로 쓰지 말고 각각 Gemini Enterprise Agent Platform, Gemini Enterprise, AI Commerce Search로 표기한다.

---

## 미확인·주의 사항

- **조사 제약:** 조사 중 팀 공용 WebSearch 한도가 소진됐다. 그래서 한국어 검색은 2회만 수행했고, 이후에는 알려진 공식 URL 직접 조회로 보완했다. **한국 고객 사례 커버리지는 불완전하다**(후속 검색 권장: "올리브영 제미나이 엔터프라이즈", "구글 클라우드 유통 생성형 AI 국내").
- **CJ올리브영:** 스카이데일리 2026-04-15 3면 지면 PDF가 검색에 잡혔지만 본문을 판독하지 못했다(미확인). 고객 공개용 자료에 쓰려면 원문을 확인해야 한다.
- **상태 미표기 항목:** Gemini Enterprise for CX 구성요소(Shopping agent, CX Agent Studio, Food Ordering agent, Omnichannel Gateway), Virtual Try-On API 출시 단계, Imagen Product Recontext 상태, Lyria 3, Chirp 계열(이번 조사에서 확인 못 함).
- **가격:** Agent Platform 가격 페이지 직접 조회에 실패했다. Product Recontext $0.12/이미지는 검색 스니펫 기준이므로 재확인이 필요하다.
- **Nano Banana 3(2026-12-08):** Gemini API·Google Ads 등 제공. Agent Platform 제공 여부는 미언급이므로 엔터프라이즈 비교에서는 Nano Banana 2.1(GA)을 기준으로 삼는다.
- **사례 목록(1,302건) 수치:** 자동 판독으로 추출했다. 섹션(Customer/Employee 등) 분류와 일부 수치(예: Etsy)는 원문 재확인이 필요하다. 모든 성과 수치는 Google 또는 고객의 자체 발표다.
- **Customer Engagement Suite → Gemini Enterprise for CX:** 2026 문서에는 CX Agent Studio·Agent Assist·CX Insights로 나온다. 공식 "rename" 문구는 찾지 못했으므로 '재편 추정'으로 표기했다.
- **날짜 표기 차:** Gemini Enterprise 발표는 릴리스 노트 2025-10-09, 블로그 페이지 표기 2025-10-10. AP2 블로그 페이지 표기는 2025-09-17.
- **가상 피팅 AU·CA·JP 확대(2025-10-08)와 Veo 3.1 Ingredients(2026-01-13):** 검색 스니펫 기준이다.
- **Azure 매핑:** 전부 추정이다. Azure 제품명(Microsoft Foundry, Voice Live API, Sora 2, gpt-image 계열, Entra Agent ID, Personalizer 퇴역 등)의 정확한 상태는 1번·3번에서 확인해야 한다.

## 타 영역 참고

- **(6) 에이전틱 커머스:** UCP는 Shopify·Etsy·Wayfair·Target·Walmart가 공동개발했고, 지지사는 Adyen·Amex·Best Buy·Flipkart·Macy's·Mastercard·Stripe·Home Depot·Visa·Zalando 등 20+이다. AP2 파트너는 60+(Mastercard, PayPal, Amex, Adyen, Coinbase, Etsy, Salesforce 등). UCP 허브의 장바구니 이관(2026-09)과 AU·CA 확장(2027년 초) [2][20][28][29]. Microsoft Copilot 쪽 쇼핑·체크아웃과의 비교는 6번에서 다룬다.
- **(2) 크리에이티브:** Nano Banana 3의 레이어 분리·SVG·HEX 색상·SynthID·C2PA, Doppl의 "실제 상품 AI 영상" 피드, Gemini Omni 1.2 Flash 15초 영상 [11][25][10].
- **(7) 시장 데이터:** Shopping Graph 60B+ 리스팅. Merchant Center 피드 모범사례를 적용한 머천트의 다음 달 전환율이 평균 5% 오른다는 Google 주장. lululemon의 대화형 속성이 관련 AI Mode 추천의 약 절반에 노출 [27][28].
- **(1) 플랫폼:** Google Agent Platform이 Claude(Opus/Sonnet/Haiku)를 제공하므로 "멀티모델"만으로는 차별화가 약하다 [5].

---

## 출처

1. Google Cloud Brings Shopping and Customer Service Together with Gemini Enterprise for Customer Experience — Google Cloud Press Corner — 2026-01-11 — https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience
2. New tech and tools for retailers to succeed in an agentic shopping era — Google (The Keyword) — 2026-01-11 — https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/
3. Next '26: Building the agentic enterprise (industry highlights) — Google Cloud Transform — 2026-04 — https://cloud.google.com/transform/next-26-building-the-agentic-enterprise-industry-highlights
4. Google Cloud Next 2026 Wrap Up — Google Cloud Blog — 2026-04-25 — https://cloud.google.com/blog/topics/google-cloud-next/google-cloud-next-2026-wrap-up
5. Introducing Gemini Enterprise Agent Platform — Google Cloud Blog — 2026-04-23 — https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform
6. Name changes from previous versions (Gemini platform) — Google Cloud Documentation — 날짜 미표기(2026-12-09 확인) — https://docs.cloud.google.com/gemini/platform/name-changes
7. Gemini platform (Gemini Enterprise Agent Platform) release notes — Google Cloud Documentation — 2026-12-09 확인 — https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes
8. Gemini Enterprise release notes — Google Cloud Documentation — 2026-12-09 확인 — https://docs.cloud.google.com/gemini/enterprise/docs/release-notes
9. What's new in Gemini Enterprise Agent Platform — Google Cloud Blog — 2026-07-30 — https://cloud.google.com/blog/products/ai-machine-learning/whats-new-in-gemini-enterprise-agent-platform
10. Google AI announcements from November 2026 — Google (The Keyword) — 2026-12-03 — https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-november-2026/
11. Introducing Nano Banana 3 — Google (The Keyword) — 2026-12-08 — https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/
12. Generate videos from text prompts — Google Cloud Documentation — 2026-12-09 확인 — https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/generate-videos-from-text
13. Virtual Try-On (virtual-try-on-001) — Google Cloud Documentation — 2026-12-09 확인 — https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/vto/virtual-try-on-001
14. Agent Platform pricing — Google Cloud — (검색 스니펫, 페이지 직접 확인 실패) — https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing
15. Gemini for CX — Google Cloud Documentation — 2026-12-09 확인 — https://docs.cloud.google.com/gemini-enterprise-cx
16. AI Commerce Search (Vertex AI Search for commerce) release notes — Google Cloud Documentation — 2026-12-09 확인 — https://docs.cloud.google.com/retail/docs/release-notes
17. 1,302 real-world gen AI use cases from the world's leading organizations — Google Cloud Transform — 2026-04-22 업데이트 — https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders
18. Gemini at Work 2026: 제미나이 에이전트를 소개합니다 — Google Cloud 블로그(한국어) — 2026-10-10 — https://cloud.google.com/blog/ko/products/ai-machine-learning/welcome-to-gemini-at-work-2026?hl=ko
19. Introducing Gemini Enterprise — Google Cloud Blog — 2025-10-09/10 — https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise
20. Announcing Agent Payments Protocol (AP2) — Google Cloud Blog — 2025-09 (페이지 표기 09-17) — https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol
21. Shopping on Google: AI Mode and virtual try-on updates from I/O 2025 — Google (The Keyword) — 2025-05-20 — https://blog.google/products-and-platforms/products/shopping/google-shopping-ai-mode-virtual-try-on-update/
22. Google Shopping launches agentic checkout and more AI shopping tools — Google (The Keyword) — 2025-11-13 — https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/
23. Google Shopping's try on tool adds shoes, expands to new countries — Google (The Keyword) — 2025-10-08 (검색 스니펫) — https://blog.google/products-and-platforms/products/shopping/virtual-try-on-shoes/
24. 새로운 AI 쇼핑 기능으로 옷부터 신발까지, 이제 가상으로 직접 입어보세요 — Google 코리아 블로그 — 2026-06-02 — https://blog.google/intl/ko-kr/company-news/try-on-ai-shopping-kr/
25. Discover new outfits, try them on and shop from Doppl's new discovery feed — Google (The Keyword) — 2025-12-08 — https://blog.google/innovation-and-ai/models-and-research/google-labs/discover-new-outfits-try-them-on-and-shop-from-doppls-new-discovery-feed/
26. 100 things we announced at Google I/O 2026 — Google (The Keyword) — 2026-05 — https://blog.google/innovation-and-ai/technology/ai/google-io-2026-all-our-announcements/
27. Google's new Universal Cart launches today in the U.S. — Google (The Keyword) — 2026-10-15 — https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/
28. Retailers: Get ready for AI-driven holiday shopping — Google (The Keyword) — 2026-09-16 — https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/
29. Google UCP Update Lets Merchants Enable Cart Transfer To Site — Search Engine Journal — 2026-09 (2차 출처, 검색 스니펫) — https://www.searchenginejournal.com/google-ucp-update-lets-merchants-enable-cart-transfer-to-site/589713/
30. How to find Black Friday deals with Google tools — Google (The Keyword) — 2026-11-16 (검색 스니펫) — https://blog.google/products-and-platforms/products/shopping/black-friday-cyber-monday-shopping-tips-2026/
31. AI Mode expands to more languages (Hindi, Indonesian, Japanese, Korean, Brazilian Portuguese) — Google (The Keyword) — 2025-09-08 — https://blog.google/products/search/ai-mode-expands-more-languages/
32. About the Universal Commerce Protocol (UCP) and UCP-powered checkout feature on Google — Google Merchant Center Help — 날짜 미표기 (검색 스니펫) — https://support.google.com/merchants/answer/16837055
33. Veo 3.1 Ingredients to Video — Google (The Keyword) — 2026-01-13 (검색 스니펫) — https://blog.google/innovation-and-ai/technology/ai/veo-3-1-ingredients-to-video/
34. Nano Banana 2: Google's latest AI image generation model — Google (The Keyword) — 날짜 미확인 (검색 스니펫) — https://blog.google/innovation-and-ai/technology/ai/nano-banana-2/
35. Veo 3.1 Lite and a new Veo upscaling capability on Vertex AI — Google Cloud Blog — 2026 (검색 스니펫) — https://cloud.google.com/blog/products/ai-machine-learning/veo-3-1-lite-and-a-new-veo-upscaling-capability-on-vertex-ai
36. Google Cloud 블로그 — 리테일 토픽(한국어) — 2026-12-09 확인 — https://cloud.google.com/blog/ko/topics/retail
37. 스카이데일리 2026-04-15 3면(산업) — CJ올리브영 Gemini Enterprise 도입 보도 — 본문 미확인 — https://m.skyedaily.com/pdf_view.html?pdf_url=%2Fdata%2Fskyn_pdf%2F2026%2F20260415%2Fweb%2F20260415-03
