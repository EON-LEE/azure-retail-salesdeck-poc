# 3. Microsoft 리테일 오퍼링·솔루션 가속기·Azure 리테일 고객 사례

> 조사일: 2026-12-09 · 범위: Microsoft 리테일 산업 오퍼링(Microsoft for Retail(구 Cloud for Retail), Copilot Studio 리테일 에이전트 템플릿, Dynamics 365 Commerce, Copilot 쇼핑·머천트 프로그램·Copilot Checkout·Brand Agents, Microsoft Advertising 리테일 미디어), NRF 2026·Build 2026·Ignite 2026 리테일 관련 발표와 NRF 2027 프리뷰, github.com/microsoft·Azure-Samples 데모용 가속기·샘플, 글로벌·한국 Azure/Microsoft 리테일 GenAI 고객 사례
> 방법: Microsoft 공식 페이지, 고객 사례, 보도자료를 WebFetch로 직접 확인했다. GitHub 메타데이터(최근 push, 아카이브 여부, 라이선스, azure.yaml 유무)는 `gh` CLI 읽기 전용으로 2026-12-09에 조회했다. 조사 도중 팀 공용 WebSearch 한도가 소진되어 일부 항목은 추가 검증하지 못했다(「미확인·주의 사항」 참조).

## 핵심 요약

- **브랜드 정리: "Microsoft Cloud for Retail"은 전면에서 사실상 사라졌다.** Learn의 Cloud for Retail 개요 URL(learn.microsoft.com/en-us/industry/retail/overview)은 microsoft.com/ai/retail("Microsoft for Retail")로 301 리다이렉트되고, 현재 페이지는 Cloud for Retail을 언급하지 않는다[10]. 공식 단종 공지는 찾지 못했다. 피치에서는 "Microsoft for Retail + 개별 제품(Foundry·Fabric·Copilot Studio·Dynamics 365)"으로 표현하는 것을 권장한다.
- **NRF 2026(2026-01-08 발표) 핵심**: Copilot Checkout(미국, 즉시 롤아웃, PayPal·Shopify·Stripe), Brand Agents(Shopify 머천트 대상), Copilot Studio 리테일 템플릿 3종이 발표됐다. 템플릿은 Personalized shopping agent(상태 미기재), Catalog enrichment agent(public preview), Store operations agent(public preview)다[1][2].
- **에이전틱 커머스 확장(2026-04)**: Microsoft Merchant Center의 UCP-ready 피드가 미국에서 GA가 됐다. Copilot Checkout은 카탈로그를 50만+ 머천트와 모바일 앱으로 넓히고 Target 로열티 연동을 추가했다. Brand Agents는 WooCommerce로 확대되며 평균 전환 2배를 내세운다[3]. Copilot Checkout은 ACP를 채택했다[2]. 모두 미국·영어권 중심이어서, 한국에서는 판매 대상이 아니라 "에이전트-레디 리테일러" 아키텍처의 레퍼런스로 쓰는 것이 맞다.
- **Dynamics 365 Commerce MCP 서버**: NRF 2026에서 소개됐고 현재 public preview다. 상품 검색, 매장 재고, 장바구니, Pay-by-Link 체크아웃, 쿠폰, 주문 조회를 Copilot Studio·ChatGPT·임의 MCP 호스트에 툴로 노출한다[7][8]. Microsoft가 직접 만든, 리테일러를 에이전트-레디로 만드는 레퍼런스다.
- **Ignite 2026(11/17–20)**: 리테일에 직결되는 신규 발표는 **Web IQ Commerce**(private preview) 정도다. 400억+ 리스팅의 구조화 상품 데이터를 쇼핑 에이전트에 공급한다. 리테일 세션 BRK476도 열렸다[9][14]. **Build 2026의 리테일 특화 발표는 확인되지 않았다**[72].
- **데모 출발점 가속기**: Customer Chatbot(ecommerce 시나리오, 음성 포함), MACAE(Content Generation·Retail Remediation 시나리오), Conversation Knowledge Mining, Agentic Apps for Unified Data Foundation(Fabric), Zava DIY 데이터셋+MCP를 추천한다. 모두 MIT 라이선스이고 대부분 `azd up`으로 배포된다. 단, **Content Generation 독립 repo는 2026-09에 아카이브("no longer maintained")**됐고 contoso-chat도 아카이브 상태다.
- **정량 지표가 있는 글로벌 레퍼런스**: Grandiose GrandChef(전환 +31%, 객단가 +20%), Chow Tai Fook(에이전트 400+, 판매 전환 최대 +57%), Majid Al Futtaim(연 100만 달러 절감), Worten(연 11,000시간 절감), CarMax(수동 약 11년 분량을 수개월에), Brand Agents(평균 전환 2배)가 있다[16][20][30][17][3]. Ralph Lauren Ask Ralph는 정량 지표를 공개하지 않았다[15].
- **한국 레퍼런스**: 가장 강력한 고객 접점 사례는 **현대백화점 HEYDI**다(Azure OpenAI 기반, 월 이용 9천→8만+건, CSAT 4.51)[32]. 그 밖에 아모레퍼시픽 AIBC(Azure OpenAI 멀티에이전트 뷰티 상담)[33][34], 삼성전자 갤럭시스토어 마케팅 에이전트(Azure Databricks + Microsoft Foundry)[35], 이마트·GS리테일·롯데면세점(M365 Copilot·Copilot Studio 업무 에이전트)[33][34][35]이 있다.
- **경쟁 신호**: 올리브영은 Google Gemini Enterprise를 전사 도입했다[40]. CJ제일제당 Snap AI는 Azure OpenAI와 AWS Bedrock(Claude)을 함께 쓴다[39]. Unilever는 2026년 Google Cloud와 파트너십을 맺었다[71]. 한국 H&B·뷰티·소비재에서 멀티클라우드 경쟁이 뚜렷하다.
- **리테일 미디어**: Microsoft는 2024-07 Criteo를 onsite 리테일 미디어 선호 파트너로 지정했고, PromoteIQ 종료가 보도됐다(2차)[11][12]. 현재 Microsoft Advertising은 Copilot 내 광고(Offer Highlights), Merchant Center, Clarity AI Visibility(GEO)에 무게를 둔다[3][4]. 리테일 미디어 데모는 "Fabric 기반 리테일러 자체 RMN 인사이트 에이전트"로 구성하는 편이 안전하다.

---

## 1. Microsoft 리테일 오퍼링 (2026-12 기준)

### 1.1 오퍼링 총괄표

| 이름 | 내용 | 상태·날짜 | 출처 |
|---|---|---|---|
| **Microsoft for Retail** (구 Microsoft Cloud for Retail) | 산업 포털. 쇼핑객 경험, 상품·가격, 공급망, 프론트라인의 4개 축으로 유스케이스·제품·파트너 솔루션을 묶는다. 나열 제품: Fabric, Azure Databricks, Cosmos DB, Azure SQL, AKS, Copilot Studio, M365 Copilot, Microsoft Foundry, Azure OpenAI in Foundry Models, D365 SCM·Customer Insights·Customer Service·Contact Center, M365 for frontline | 포털 운영 중(2026-12 확인). Learn "industry/retail/overview"는 microsoft.com/ai/retail로 **301 리다이렉트**되고 "Cloud for Retail" 명칭은 쓰지 않는다. 공식 단종 공지는 **미확인** | [10] |
| **Personalized shopping agent template** (Copilot Studio) | 웹·모바일·매장을 아우르는 대화형 상품 탐색과 추천, 아웃핏 구성 | NRF 2026 발표(2026-01-08), 보도자료에 상태 미기재. Microsoft for Retail에 "AI shopping assistant(Copilot Studio)" 가이드(2026-09) 게시 | [1][10] |
| **Catalog enrichment agent template** (Copilot Studio) | 이미지에서 상품 속성 추출, 소셜 인사이트 보강, 온보딩·분류·오류 해결 자동화 | **Public preview** (2026-01-08) | [1] |
| **Store operations agent template** (Copilot Studio) | 매장 리더·직원용 자연어 Q&A(재고·정책), 워크플로 오케스트레이션, 예외 플래그, 인력·KPI 추천 | **Public preview** (2026-01-08) | [1] |
| **Copilot Checkout** | Copilot 대화 안에서 리다이렉트 없이 구매한다. 머천트가 merchant of record를 유지한다. **ACP 채택**. Bing·MSN·Edge로 확대 예정이며 Mastercard Agent Pay, Visa Intelligent Commerce와 "협업 중"(라이브 아님) | 2026-01-08 미국 Copilot.com 롤아웃 시작. 2026-04 기준 "live in the U.S."이며 모바일 앱으로 확대, **Target**(Target Circle 계정 연동)이 로열티 초기 파트너 | [1][2][3] |
| Copilot Checkout 머천트 참여 | PayPal·Stripe 머천트는 신청서 제출, Shopify 머천트는 opt-out 기간 후 자동 등록. Microsoft Merchant Center(MMC)는 Checkout에 필수가 아니며 오가닉 노출용 | 2026-01-08 개시. 런치 머천트는 Urban Outfitters, Anthropologie, Ashley Furniture, Etsy 셀러 | [1][2] |
| **Brand Agents** | 자사 사이트용 쇼핑 어시스턴트. 브랜드 보이스로 상품 비교, 배송·반품 Q&A, 체크아웃 링크, 교차·상향 판매를 처리한다. Microsoft Clarity 안에서 구축하고 분석(전환·AOV·지원 세션) | 2026-01 Shopify 머천트 대상 출시(웨이트리스트). 2026-04 **WooCommerce 확대** 발표(시점 미기재). 평균 전환 2배(2026-03 내부 분석) | [2][3] |
| **Copilot Merchant Program** / Copilot 쇼핑 | 머천트가 최신 상품 스펙을 Copilot에 제공한다. 소비자 기능은 가격 알림, 유사 상품 제안, Copilot 앱 내 체크아웃 | 2025-04-18 발표 | [6] |
| **Microsoft Merchant Center UCP-ready feeds** | 구조화 상품 카탈로그를 Copilot에 노출(UCP 정렬) | **GA, 미국** (2026-04) | [3] |
| **Offer Highlights** (Copilot 광고) | Copilot·Edge·Bing 상품 상세에서 상품 차별점을 노출하는 광고. Best Buy가 초기에 활성화 | 영어권 시장 리테일용으로 제공 (2026-04) | [3] |
| Microsoft Clarity **AI Visibility** | 브랜드를 인용하는 AI 플랫폼, 관련 쿼리, 경쟁 비교, AI 유입 고객 행동을 보여 준다. GEO 전략용 | 2026-08 블로그에서 권장(세부 상태 미기재) | [4] |
| Microsoft Advertising **MCP server** | AI 어시스턴트가 광고 계정 데이터로 성과 질문에 답한다 | **Open pilot** (2026-07~) | [5] |
| **Web IQ Commerce** | AI 쇼핑 에이전트에 400억+ 리스팅의 구조화 상품 데이터(상품 ID·이미지·설명·가격·재고·멀티머천트 오퍼)를 제공 | **Private preview** (Ignite 2026) | [9] |
| **Dynamics 365 Commerce MCP server** | Commerce Scale Unit(CSU) 위의 Microsoft 관리형 엔드포인트. 툴: 상품 검색·상세, 매장별 재고(인근 매장 포함), 장바구니 생성·수정, 배송 옵션, Pay-by-Link 체크아웃 URL(Adyen), 쿠폰 적용, 주문 조회(비회원·회원). 연결 대상: Copilot Studio, ChatGPT(커넥터 + Entra ID OAuth), 임의 MCP 호스트 | NRF 2026 소개, **Public preview** (2026-06-29, 2026-12-08 재확인) | [7][8] |
| D365 Commerce **conversational POS agent template** | 대화형 POS 에이전트. 근무 관리, 매장 반품 등 지원 | **Preview, GitHub 제공**(정확한 repo는 미식별) (2026-12-08) | [8] |
| D365 ERP MCP server / ERP apps plugin for Copilot Cowork | 재무·운영(구매요청·PO 등) 컨텍스트를 Copilot·Excel에 연결 | **GA** (2026-12-08 블로그, Ignite 2026 BoN) | [8][9] |
| D365 Customer Insights / Customer Service / Contact Center | Microsoft for Retail 페이지에 리테일용 제품으로 나열 | 리테일 특화 신규 에이전트의 상태는 본 조사에서 **미확인** | [10] |
| D365 Commerce 파트너 에이전트 | Amicis Store Commerce Agent, Sunrise Commerce Companion, Argano Retail Clienteling Agent, Visionet FashionGPT Agent, Evenica B2B Licensee Product Request Agent | 2026-06 블로그에 언급(개별 상태 미기재) | [7] |
| Microsoft Marketplace 리테일 에이전트 솔루션 | 리테일·소비재 카테고리의 파트너 에이전트 | 제공 중 (2026-01) | [1] |
| **Microsoft Retail Media** (구 PromoteIQ onsite) | onsite 리테일 미디어 기술 | 2024-07-11 Microsoft Advertising이 **Criteo를 onsite 선호 파트너**로 지정(Criteo PR). PromoteIQ 종료는 2차 보도(Modern Retail). **신규 피치 대상 아님** | [11][12] |

### 1.2 NRF 2026 발표 상세 (발표 2026-01-08, 전시 1/11–13, 부스 #4503)

- **메시지**: "every retail function"을 지능형 자동화로 잇는다는 내용이다. 쇼핑객 경험(Copilot Checkout, Brand Agents, Personalized shopping agent), 상품·카탈로그(Catalog enrichment), 매장·프론트라인(Store operations)을 한 번에 발표했다[1].
- **인용 고객·파트너**: Etsy, Shopify, Kappahl Group, Guess, Strandbags[1]. Kappahl은 Personalized shopping agent 템플릿을 탐색하며 "전환 개선과 반품 감소"를 목표로 밝혔다(실측치 없음).
- **지표**(모두 Microsoft 블로그 인용): Adobe 기준 2025 홀리데이 AI 유입 트래픽 +693%(2차 인용)[1]. Copilot이 포함된 여정은 상호작용 후 30분 내 구매가 53% 많았다(Microsoft 내부 데이터, 2025-08). 쇼핑 의도가 있을 때 Copilot 여정의 구매 가능성은 194% 높았다(같은 출처). Alexander Del Rossa는 Brand Agent 지원 세션의 전환율이 3배 이상이었다[2].
- **D365 Commerce MCP 서버**도 NRF 2026에서 처음 소개됐다고 2026-06 블로그가 밝힌다[7].

### 1.3 소비자 쇼핑 표면과 머천트 프로그램이 리테일러에 주는 의미

- **현재 지역**: Copilot Checkout은 미국 전용이다. Brand Agents는 Shopify·WooCommerce 머천트 대상이다. MMC UCP 피드는 미국 GA다[2][3]. 한국 출시 계획은 공식 자료에서 찾지 못했다(미확인).
- **Microsoft가 머천트에 권하는 3단계**(2026-08)[4]:
  1. Merchant Center에 AI-ready 상품 피드를 구축한다. 불완전하거나 오래된 데이터는 AI 추천에서 아예 빠질 수 있다고 경고한다.
  2. Bing·Copilot의 AI 네이티브 광고를 쓰고, Copilot Checkout(MMC 또는 신뢰 파트너 경유)과 사이트 내 Brand Agent를 켠다.
  3. Clarity AI Visibility로 GEO 성과를 측정한다.
- **한국 피치 시사점**: 한국에서는 이 소비자 표면을 판매할 수 없다. 대신 "AI 에이전트가 우리 상품을 찾고, 비교하고, 결제까지 하는 시대에 대비하는 아키텍처"를 보여 주는 근거로 쓴다. 구성 요소는 상품 데이터 품질(B), 자사 채널 에이전트(C), 외부 에이전트용 MCP·피드(H)다.

### 1.4 Ignite 2026 / Build 2026 / NRF 2027

- **Ignite 2026** (2026-11-17~20)[9][10][14]
  - 리테일 직결: **Web IQ Commerce**(private preview). Web IQ Places·Weather는 GA.
  - 비즈니스 앱: D365 Sales plugin GA, D365 ERP apps plugin GA, Dynamics 365 Activate가 ERP로 확대.
  - 플랫폼(타 영역 1·2 참고): Microsoft IQ GA, Foundry IQ knowledge graphs preview, MAI-Image-2.7/Flash preview, fal 영상 생성 모델(Kling, LTX, MiniMax) preview 등.
  - 리테일 세션: "Activate your retail intelligence: High-value agentic AI use cases (BRK476)"[14].
- **Build 2026**: 리테일·에이전틱 커머스 특화 발표는 확인되지 않았다. 파트너 리캡은 개발자·파트너용 에이전트 도구 중심이다[72]. Build26 데모 repo 중 리테일에 가까운 것은 "Zava Designer Agent"(Azure HorizonDB 벡터·그래프·멀티모달 임베딩 기반 AI 룸 디자이너)인데, 이미 아카이브됐다[68].
- **Dynamics 365 Commerce 10.0.50** (2026-12-08)[8]: MCP public preview, 대화형 POS 템플릿 preview(GitHub), B2B multioutlet·Trade counter POS preview, Commerce environment management preview(GA는 2027년 초 목표), Tap to Pay on Android. 고객 지표로 MIRAGE(재고 문의 약 45% 셀프서비스)와 Venchi(풀필먼트 자동화로 연 1,500시간 절감)를 들었다.
- **NRF 2027** (2027-01-10~12, Javits): Microsoft는 부스 4503에 출전한다. Microsoft Commercial Business CEO 세션이 1/10 9:15–9:45에 있고, Exhibitor Big Ideas 세션이 1/10 11:00과 1/11 11:45에 있다[13]. 발표 내용은 아직 공개되지 않았다. NRF 2026의 Copilot Checkout·Brand Agents·템플릿이 GA나 지역 확대로 이어질지 주시할 필요가 있다(예측이며 근거 없음).

---

## 2. 오픈소스 솔루션 가속기·샘플 (데모 출발점)

> 기준: `gh` 조회(2026-12-09). "유지보수"는 최근 push 날짜다. "azd"는 루트 `azure.yaml` 유무(O = `azd up` 지원)다. ★ = 재사용 추천 Top 5.

### 2.1 가속기·샘플 표

| # | repo | 데모 내용 | 주요 서비스 | 유지보수 | azd | 라이선스 | 영역 |
|---|---|---|---|---|---|---|---|
| ★1 | [microsoft/customer-chatbot-solution-accelerator](https://github.com/microsoft/customer-chatbot-solution-accelerator) | 시나리오 팩(ecommerce/healthcare/banking) 중 **ecommerce**를 골라 배포. 상품 그리드 호스트 앱과 임베디드 채팅 위젯(**텍스트·음성**)으로 구성되며, 카탈로그 조회·정책 지식 전문 에이전트가 응답 | Foundry Agent Framework, Foundry IQ, Azure OpenAI, Cosmos DB, App Service, **Voice Live** | 활성(2026-12-01) | O | MIT | C·D |
| ★2 | [microsoft/Multi-Agent-Custom-Automation-Engine-Solution-Accelerator](https://github.com/microsoft/Multi-Agent-Custom-Automation-Engine-Solution-Accelerator) (MACAE) | 요청을 계획한 뒤 여러 에이전트에 분배. README 유스케이스: Product Marketing, **Retail Remediation**, **Content Generation**, RFP·계약 검토, 온보딩 | Microsoft Agent Framework, Foundry, Cosmos DB, Container Apps | 활성(2026-11-25, ★904) | O | MIT | A·D·I |
| ★3 | [microsoft/Conversation-Knowledge-Mining-Solution-Accelerator](https://github.com/microsoft/Conversation-Knowledge-Mining-Solution-Accelerator) | 대량 대화(콜·채팅)의 키프레이즈 추출, 토픽 모델링, 대화형 질의 대시보드. VOC·콜센터 인사이트 | Foundry, Azure Content Understanding, Azure OpenAI, Foundry IQ | 활성(2026-12-02) | O | MIT | D·G |
| ★4 | [microsoft/agentic-applications-for-unified-data-foundation-solution-accelerator](https://github.com/microsoft/agentic-applications-for-unified-data-foundation-solution-accelerator) | Fabric 통합 데이터 위의 자연어 질의·인사이트 에이전트. 매출 성과와 고객 인사이트 2개 유스케이스(본사 NL2SQL) | Microsoft Fabric, SQL DB in Fabric, Foundry, Agent Framework, App Service | 활성(2026-12-02) | O | MIT | G |
| ★5 | [microsoft/ai-tour-26-zava-diy-dataset-plus-mcp](https://github.com/microsoft/ai-tour-26-zava-diy-dataset-plus-mcp) | 가상 홈임프루브먼트 리테일러 **Zava DIY** 데이터(고객 5만+, 상품 400+, 거래 20만+, 벡터 임베딩, 7개 매장+온라인)와 MCP 서버 3종(상품 검색, 시맨틱 검색, 매출 분석). 매장별 Row Level Security 적용 | PostgreSQL/MS SQL, MCP, Azure OpenAI 임베딩, devcontainer, infra 스크립트 | 유지(2026-01-18) | X(스크립트) | MIT | G·H·C |
| 6 | [microsoft/content-generation-solution-accelerator](https://github.com/microsoft/content-generation-solution-accelerator) | 크리에이티브 브리프 해석 → 제품 데이터 리서치 → 카피·이미지 생성 → 브랜드 가이드 검증(Error/Warning/Info). Triage·Planning·Research·Text·Image·Compliance 에이전트 구성 | Foundry, Agent Framework(HandoffBuilder), Azure AI Search, Cosmos DB, Blob | **아카이브**(2026-09-21, "no longer maintained") | O(azd≥1.18, Bicep≥0.33) | MIT | A |
| 7 | [Azure-Samples/postgres-agentic-shop](https://github.com/Azure-Samples/postgres-agentic-shop) | AgenticShop: 리뷰·선호 기반 멀티에이전트 개인화 상품 탐색. 에이전트 플로를 실시간으로 보여 주는 UI 포함 | Azure Database for PostgreSQL(pg_diskann, azure_ai, Apache AGE), Azure OpenAI, LlamaIndex, Phoenix | 유지(2026-09-28) | O | MIT | C |
| 8 | [Azure-Samples/art-voice-agent-accelerator](https://github.com/Azure-Samples/art-voice-agent-accelerator) | 옴니채널 실시간 보이스 에이전트. PSTN·SIP, IVR·DTMF, 바지인, STT→LLM→TTS 파이프라인 또는 Voice Live | Azure Communication Services, Voice Live API, Foundry Agent | 활성(2026-12-07) | O | MIT | D |
| 9 | [Azure-Samples/voicelive-webapp](https://github.com/Azure-Samples/voicelive-webapp) | Voice Live와 **아바타**를 결합한 실시간 음성 채팅(WebRTC). Foundry Voice-First Agent와 아바타를 Teams 회의에 붙이는 샘플 포함 | Voice Live, Avatar, ACS | 유지(2026-09-18) | X | **라이선스 파일 없음**(사용 전 확인) | E·D |
| 10 | [Azure-Samples/cognitive-services-speech-sdk › samples/js/browser/avatar](https://github.com/Azure-Samples/cognitive-services-speech-sdk/tree/master/samples/js/browser/avatar) | TTS Talking Avatar 실시간 API 샘플(basic.html, chat.html) | Azure AI Speech TTS Avatar, Azure OpenAI | 활성(2026-11-17) | X | MIT | E |
| 11 | [Azure-Samples/voicelive-api-salescoach](https://github.com/Azure-Samples/voicelive-api-salescoach) | 음성 롤플레이 영업 코칭(Python + React) | Voice Live, Foundry | 활성(2026-12-03) | O | MIT | E |
| 12 | [Azure-Samples/eShopLite](https://github.com/Azure-Samples/eShopLite) | .NET Aspire 이커머스 레퍼런스. 시나리오: 시맨틱 검색, Azure AI Search, Realtime Audio, MCP, 동시 실행 에이전트, A2A, SQL Server 2025 벡터 | Azure OpenAI, Azure AI Search, App Service, Aspire | 활성(2026-11-21) | 루트 없음(시나리오별, 미확인) | MIT | C |
| 13 | [Azure-Samples/holiday-peak-hub](https://github.com/Azure-Samples/holiday-peak-hub) | 피크 시즌용 에이전틱 리테일 프레임워크 겸 플랫폼. 에이전트 서비스 26개, ACP 정렬 데이터 계약, 정확도·지연 지표 | Python 마이크로서비스, Next.js, Azure(azd) | 유지(2026-08-07) | O | MIT | H·F |
| 14 | [microsoft/MCP-Server-and-PostgreSQL-Sample-Retail](https://github.com/microsoft/MCP-Server-and-PostgreSQL-Sample-Retail) | Zava Retail DIY 매출 DB용 MCP 서버(워크스루 포함) | PostgreSQL, MCP, Azure | 활성(2026-11-19) | 부분(azd 폴더) | MIT | G |
| 15 | [microsoft/Learn-Microsoft-Agent-Framework-with-Foundry-ZavaShop-Supply-Chain-Workshop](https://github.com/microsoft/Learn-Microsoft-Agent-Framework-with-Foundry-ZavaShop-Supply-Chain-Workshop) | ZavaShop 공급망 5개 랩, AG-UI 컨트롤 타워 | Agent Framework, Foundry | 유지(2026-05-27) | X | MIT | F |
| 16 | [microsoft/AKS-Lab-GitHubCopilot](https://github.com/microsoft/AKS-Lab-GitHubCopilot) | ZavaShop 스톡아웃 대응 패키지: MAF 에이전트 5, FastMCP 서버 4, 평가, ACA Bicep, AKS Helm | Agent Framework, AKS, ACA, Entra ID, Defender | 활성(2026-11-26) | X | MIT | F |
| 17 | [microsoft/microsoft-iq-solution-accelerator](https://github.com/microsoft/microsoft-iq-solution-accelerator) | Work IQ, Foundry IQ, Fabric IQ를 묶은 통합 인텔리전스 레이어 | Foundry, Agent Framework, Fabric | 활성(2026-11-23) | O | MIT | G·I |
| 18 | [microsoft/unified-data-foundation-with-fabric-solution-accelerator](https://github.com/microsoft/unified-data-foundation-with-fabric-solution-accelerator) | Fabric 통합 데이터 기반, Fabric Data Agent, Databricks·Purview 연동 옵션 | Fabric, OneLake, Databricks, Purview | 유지(2026-10-23) | O | MIT | G |
| 19 | [microsoft/real-time-intelligence-operations-solution-accelerator](https://github.com/microsoft/real-time-intelligence-operations-solution-accelerator) | Fabric Real-Time Intelligence 기반 운영 대시보드·이상 감지. 매장 IoT·콜드체인에 응용 가능 | Fabric RTI, Eventstream, Eventhouse, Data Agent | 활성(2026-11-20) | O | MIT | E·F |
| 20 | [microsoft/content-processing-solution-accelerator](https://github.com/microsoft/content-processing-solution-accelerator) | 비정형 문서(텍스트·이미지·표)를 스키마로 추출. 공급사 문서, 인보이스, 라벨 정보 | Content Understanding, Foundry, Cosmos DB, Container Apps | 활성(2026-12-09) | O | MIT | B·I |
| 21 | [microsoft/aibast-agents-library](https://github.com/microsoft/aibast-agents-library) | 산업별 데모 에이전트 라이브러리. retail_cpg 스택: 재고 가시성, 개인화 마케팅, 반품·불만 해결, 매장 직원 코파일럿, 공급사 클레임, 공급망 교란 알림. B2C 개인화 쇼핑 어시스턴트, cart-abandonment-recovery, customer-loyalty-rewards 등 카탈로그도 제공. 녹화 데모와 워크숍 포함 | **Copilot Studio 중심** + Azure 배포(ARM `azuredeploy.json`, deploy.sh) | 활성(2026-12-09) | X(ARM) | MIT | 다영역 |
| 22 | [Azure-Samples/contoso-creative-writer](https://github.com/Azure-Samples/contoso-creative-writer) | 리서치·작성·편집 멀티에이전트 아티클 작성(Contoso Outdoors) | Foundry, Azure AI Search 등 | 저활성(2026-02-11) | O | MIT | A |
| 23 | [microsoft/hve-scenario-zava-cold-chain](https://github.com/microsoft/hve-scenario-zava-cold-chain) | Zava Fresh(가상 식료품점) 매장 콜드체인 모니터 워크숍. 문제 정의, 보안, RAI 실습 | (워크숍 시나리오) | 활성(2026-11-20) | X | MIT | E |
| — | 아카이브/레거시: [Azure-Samples/contoso-chat](https://github.com/Azure-Samples/contoso-chat)(2025-10 아카이브), [microsoft/aitour-build-a-copilot-on-azure-ai](https://github.com/microsoft/aitour-build-a-copilot-on-azure-ai)("Build a Retail Copilot Code-First", 아카이브), [microsoft/Build-your-own-copilot-Solution-Accelerator](https://github.com/microsoft/Build-your-own-copilot-Solution-Accelerator)(아카이브), [microsoft/PersonalizedShoppingReferenceAssets](https://github.com/microsoft/PersonalizedShoppingReferenceAssets)(아카이브), Build26-DEM364 Zava Designer Agent(아카이브), eShopLite 개별 시나리오 repo들(아카이브, 통합 repo로 이동), Azure-Synapse-Retail-Recommender(Synapse 레거시) | 신규 데모의 베이스로 쓰지 말고 참고만 | — | 아카이브 | — | MIT | — |

### 2.2 Top 5 선정 이유

1. **Customer Chatbot**: ecommerce 시나리오, 음성 위젯, azd 배포를 갖춰 C·D 데모를 가장 빨리 만들 수 있다. HEYDI형·Ask Ralph형 시연의 베이스로 쓴다.
2. **MACAE**: 하나의 엔진으로 마케팅 콘텐츠 생성(A), 리테일 리메디에이션(D), 백오피스(I)를 모두 시연할 수 있다. 아카이브된 Content Generation의 후속 경로이기도 하다(MACAE README 유스케이스 표에 Content Generation이 포함됨. 이미지 생성까지 포함되는지는 확인 필요).
3. **Conversation Knowledge Mining**: 한국 리테일러가 가장 많이 요구하는 VOC·콜센터 분석(D·G)을 바로 보여 줄 수 있다.
4. **Agentic Apps for Unified Data Foundation**: "본사 데이터 에이전트(NL2SQL)"를 Fabric 위에서 시연한다(G). Fabric 피치와 연결된다.
5. **Zava DIY 데이터셋 + MCP**: 모든 데모가 공유할 리테일 데이터와 MCP 서버를 제공한다. 에이전틱 커머스(H)의 "에이전트-레디 MCP" 시연도 가능하다. Microsoft AI Tour와 같은 세계관이다.

- 보조 후보: AgenticShop(C, 시각적 임팩트 큼), ART Voice Agent(D, 전화 주문·CS), TTS Avatar / Voice Live Web App(E, 매장 키오스크 디지털 휴먼), AI BAST(Copilot Studio 기반 폭넓은 데모 아이디어).

### 2.3 "Zava" 가상 리테일러 세계관

| 이름 | 업태 | repo | 비고 |
|---|---|---|---|
| Zava DIY / Zava Retail DIY | 홈임프루브먼트(워싱턴주 7개 매장+온라인) | ai-tour-26-zava-diy-dataset-plus-mcp, MCP-Server-and-PostgreSQL-Sample-Retail | AI Tour 26 데이터셋과 MCP |
| ZavaShop | 리테일 공급망(스톡아웃 대응) | Learn-…-ZavaShop-Supply-Chain-Workshop, AKS-Lab-GitHubCopilot | Agent Framework 워크숍 |
| Zava Fresh | 식료품(매장 콜드체인) | hve-scenario-zava-cold-chain | HVE 워크숍 |
| Zava Designer Agent | 인테리어·홈 디자인 | Build26-DEM364(아카이브) | Azure HorizonDB 데모 |

- 시사점: Microsoft 공식 랩과 같은 세계관을 쓰면 샘플 데이터와 MCP를 재사용할 수 있다. 다만 한국 고객 데모에는 한국어 상품명, 원화 가격, 국내 업태(백화점·편의점·H&B)로 로컬라이즈한 데이터를 쓰는 편이 설득력이 높다.

---

## 3. 고객 사례

### 3.1 글로벌

| 고객 | 국가 | 유스케이스 | Azure/Microsoft 서비스 | 성과 지표 | 날짜 | 출처 |
|---|---|---|---|---|---|---|
| Ralph Lauren | 미국 | **Ask Ralph**: 앱 내 대화형 스타일링. 상황별 아웃핏, 스타일 조언, 선물 아이디어를 제안하며 재고 내 상품만 추천 | Azure OpenAI, Microsoft personalized shopping agent 초기 버전 | 정량 지표 미공개 | 2025-09-09 | [15] |
| Grandiose Supermarkets | (UAE, 기사 미기재) | **GrandChef**: 레시피 탐색과 장보기를 잇는 쇼핑 컴패니언. 실시간 상품·재고 데이터로 그라운딩 | Microsoft Foundry, Azure OpenAI | 전환 +31%, 객단가 +20%, 쇼핑 여정 40% 단축 | 2026-07-28 공개 | [16] |
| Chow Tai Fook | 홍콩 | 맞춤 에이전트 400+개, 프론트라인용 "AI Fook" 슈퍼에이전트(상품 전문성, 재고 인사이트, 개인화 추천) | Azure OpenAI, Foundry, Fabric, M365 E5, Purview | 직원 24,000+명 지원, 월 수백만 건 상호작용, 핵심 프로세스 효율 70%+ 향상, 판매 전환 최대 +57% | 2026-07-28 공개 | [16] |
| Kappahl Group | 스웨덴 | Personalized shopping agent 템플릿 탐색 | Copilot Studio 템플릿 | 목표(전환↑, 반품↓)만 제시, 실측 없음 | 2026-01-08 | [1] |
| Alexander Del Rossa | 미국 | Brand Agents(자사몰 쇼핑 에이전트) | Brand Agents(Clarity) | 지원 세션 전환율 3배 이상 | 2026-01-08 | [2] |
| Urban Outfitters, Anthropologie, Ashley Furniture, Etsy | 미국 | Copilot Checkout 런치 머천트 | Copilot Checkout | — | 2026-01-08 | [1][2] |
| Target | 미국 | Copilot Checkout 로열티(Target Circle 계정 연동, 전용 할인·무료배송) | Copilot Checkout | — | 2026-04 | [3] |
| Best Buy | 미국 | Offer Highlights 초기 활성화. 별도로 보안 운영 사례 | Microsoft Advertising; Sentinel·Defender | 보안 사고 해결 시간 -20% | 2026-04 / 날짜 미기재 | [3][10] |
| Majid Al Futtaim (중동 Carrefour 운영사) | UAE | **Spider**(약 700만 SKU 경쟁 가격, 속성 보강), **Geo**(상권 인구통계 기반 개인화 오퍼), **Excellence**(VOC 텍스트 분석, 계약 검색) | Azure OpenAI, Synapse, Power BI, Power Apps | 피드백 처리 약 7일→3~4분(요약부는 "3시간"으로 불일치), 연 100만 달러 절감, 주당 6~7만 건 응답 처리, 법무 문의 최대 7영업일→수 분 | 2025-01-16 | [20] |
| Coles | 호주 | 설문 자유응답을 생성형 AI로 요약(매장별 Top 3 과제, 30–40개 테마). 비전으로 비닐봉투 속 농산물 인식, 델리 대기 알림. 수요 예측 | Azure OpenAI, Fabric, Power BI, Azure Stack HCI, Azure AI/ML | 하루 16억 건 예측, 2만 SKU×850개 매장 예측, FlyBuys 400만+명 주간 추천 | 2024-03-27 | [19] |
| CarMax | 미국 | 리뷰 요약과 차량 리서치 페이지 콘텐츠 생성(사람이 검수) | Azure OpenAI | 5,000페이지를 수개월에 완료(수작업이면 약 11년 추정), 편집 승인율 80% | 2022-05-24 | [17] |
| ASOS | 영국 | 대화형 쇼핑(스타일) 경험 프로토타입 | Azure OpenAI, prompt flow, AI Content Safety | 수주 만에 프로토타입, 내부 150명과 일부 고객 테스트에서 안전 이슈 0건 | 2024-02-05 (PoC) | [18] |
| Walmart | 미국 | 생성형 AI 쇼핑·검색 기능(Azure OpenAI + 리테일 특화 모델 + 자체 데이터) | Azure OpenAI | — | 2024-01-09 | [21] |
| MediaMarktSaturn | 독일 | **MyBuddy**: 고객 상담 중 상품 정보를 찾아 주는 매장 직원용 음성 어시스턴트(Accenture·Avanade 협업) | Azure OpenAI | (본 조사에서 지표 미수집) | 2025-06-20 | [29] |
| Worten | 포르투갈 | 매장 직원 정보·문서 검색 | Azure OpenAI | 연 11,000시간 절감, 검색 시간 분→초 | 2025-06-23 | [30] |
| G-Star RAW | 네덜란드 | **Maia**: Teams 기반 다국어 IT 지원 어시스턴트(매장·본사 직원) | Azure(OpenAI), Teams | (지표 미수집) | 2026-02-25 | [28] |
| Estée Lauder Companies | 미국 | AI Innovation Lab(2024), **ConsumerIQ** 인사이트 에이전트(2025), 전략 파트너십(Unified Data Platform, 개인화, R&D 워크플로)(2026) | Azure OpenAI, Copilot Studio, Microsoft Copilot | Copilot 사용 직원 14,000명+ | 2024-04-26 / 2025 / 2026-10-30 | [23][24][25] |
| The Coca-Cola Company | 미국 | 클라우드·생성형 AI 5년 전략 파트너십. 마케팅 등에서 Azure OpenAI 활용 | Azure, Azure OpenAI | — | 2024-04 | [26] |
| Mattel | 미국 | Hot Wheels 디자인 아이디어 이미지 생성(DALL·E 2) | Azure OpenAI | — | 날짜 미확인 | [27] |
| Levi Strauss & Co. | 미국 | Copilot 에이전트 | M365 Copilot | 프로젝트 일정 1년→1일, 3주 만에 에이전트 컨셉 시연 | 미기재 | [10] |
| Ahold Delhaize USA | 미국 | 엔지니어링 자동화(머지부터 배포까지) | Azure, GitHub Copilot, Foundry Tools | 엔지니어링 딜리버리 속도 +40% | 미기재 | [10] |
| Vera Bradley | 미국 | 운영 통합·고객 서비스 | Dynamics 365, Copilot Studio | 에스컬레이션 -25%, 수백만 달러 절감 | 미기재 | [10] |
| Nespresso France | 프랑스 | 고객 경험 | Dynamics 365, Power Apps/Pages | NPS +20pt | 미기재 | [10] |
| Michael Hill | 호주 | D365 Commerce MCP 서버 탐색 | D365 Commerce MCP | — | 2026-06-29 | [7] |
| MIRAGE / Venchi | 미기재 / 이탈리아 | 재고 문의 셀프서비스 / 풀필먼트 자동화 | Dynamics 365 Commerce·SCM | 재고 문의 약 45% 셀프서비스 / 연 1,500시간 절감 | 2026-12-08 | [8] |
| Grupo Bimbo | 멕시코 | Audit Assist(내부 감사 에이전트) | Copilot Studio, M365 Copilot, Teams | 감사 계획 단계 시간 -20% | 2026-07-28 공개 | [16] |
| Marks & Spencer | 영국 | M365 Copilot 11,000 라이선스 롤아웃 | M365 Copilot | — | 날짜 미확인 | [31] |

### 3.2 한국

| 고객 | 유스케이스 | Azure/Microsoft 서비스 | 성과 지표 | 날짜 | 출처 |
|---|---|---|---|---|---|
| **현대백화점그룹**(IT: 현대퓨처넷) | **HEYDI(헤이디)**: 생성형 AI 쇼핑 큐레이션. 매장·식당·팝업·전시 추천, 대화형 쇼핑 코스 설계, 목적·가격대별 선물 추천, 더현대닷컴 즉시 주문(O4O), 외국인 전용 버전 후 내외국인 통합. 전국 점포 QR, 홈페이지, 앱에서 접속 | **Azure OpenAI**(Microsoft 발표 기준), 현대퓨처넷 AI Shopping Agent | 월 이용 9,000건(출시 초)→80,000+건(약 9배), 고객만족 4.51. 초기 3개월 월평균 약 9,000건, 외국인 구매고객 약 2.5% 이용 | Microsoft 발표 2026-03-26. 출시일은 보도자료에 연도 미표기(외국인판 7월 → 3개월 후 통합판) | [32][35][36] |
| **아모레퍼시픽** | **AI 뷰티 카운슬러(AIBC)**: 개인 맞춤 피부 진단·상담. 역할별 특화 에이전트가 협업하는 에이전틱 아키텍처로, 현장 데이터와 내부 시스템을 연동. Industry Day 2026에서는 R&D 원료·처방·보고서 에이전트와 GEO 전략도 발표 | **Azure OpenAI** | 정량 지표 미공개 | 2025-03-26, 2025-09-25, 2026-09-30 | [33][34][35] |
| **삼성전자 갤럭시스토어**(MX) | **Decision-Centric Marketing Agent**: 고객 인사이트 발굴부터 캠페인 최적화까지 의사결정 체계를 재설계 | **Azure Databricks**(AI-ready 데이터) + **Microsoft Foundry** 멀티에이전트 | A/B 테스트 성과 공유(수치 미공개) | 2026-09-30 (Industry Day) | [35] |
| **이마트** | HR FAQ 챗봇, 바이어용 농산물 시세 탐색 에이전트(ERP 연동). 팀별 선발 인력이 에이전트를 직접 설계하고 IT가 지원 | M365 Copilot, Power Platform | 수치 미공개 | 2025-09-25 | [34][38] |
| **GS리테일** | 업무 효율화, 데이터 기반 의사결정 | M365 Copilot | 수치 미공개 | 2025-03-26 | [33] |
| **롯데면세점** | 챗봇에서 AI 에이전트로: 정보 탐색, 문서 작성, 업무 워크플로 | M365 Copilot, Copilot Studio 에이전트 | — | 2026-09-30 (Industry Day) | [35] |
| **신세계인터내셔날** | 해커톤과 생성형 AI 실험에서 전사 확산으로(Frontier Firm 전환) | 제품 미명시 | — | 2026-09-30 (Industry Day) | [35] |
| **CJ제일제당** | Snap AI(복잡한 문서 처리) | Azure OpenAI 모델 + AWS Bedrock(Claude) **혼용** | — | 날짜 미확인 | [39] |
| LG전자 (가전, 리테일 인접) | 스마트홈 로봇 Q9 대화, 빅데이터 분석 플랫폼 CHATDA, ThinQ On Voice Agent | Azure OpenAI | — | 2025-03, 2025-09, 2026-09 | [33][34][35] |

### 3.3 경쟁 클라우드 신호 (참고)

| 기업 | 내용 | 출처 |
|---|---|---|
| CJ올리브영 | 전사 업무 환경에 **Google Gemini Enterprise** 도입 | [40] |
| 롯데이노베이트 | 자체 기업형 AI 에이전트 플랫폼 **아이멤버**를 계열사에 확산(2026-07). Azure 연계 여부 미확인 | [41] |
| Unilever | 2026년 **Google Cloud** 파트너십. Microsoft GenAI 사례로 쓰면 안 됨 | [71] |
| Walmart | 2025-10 **OpenAI**와 별도 파트너십(AI-first 쇼핑). 2024-01 Azure OpenAI 사례와 구분해야 함 | [22] |

---

## 4. Azure 리테일 피치 메시지·포지셔닝 시사점

1. **"모든 리테일 기능에 에이전트"라는 NRF 2026 프레임을 그대로 쓴다.** 축은 쇼핑객 경험, 상품·가격, 공급망, 프론트라인이다[1][10]. 다만 실제 구현은 **Azure(Microsoft Foundry + Agent Framework + Azure AI Search + Fabric)**로 보여 준다. Copilot Studio, D365, M365, Clarity, Brand Agents는 Azure 밖의 SaaS다. "Azure-only" 원칙상 레퍼런스로만 언급한다.
2. **차별화 포인트**: Microsoft는 ①소비자 AI 쇼핑 표면(Copilot Checkout·Merchant Center), ②엔터프라이즈 커머스 MCP(D365 Commerce MCP), ③데이터 플랫폼(Fabric·Databricks), ④커스텀 에이전트 플랫폼(Foundry), ⑤직원 생산성(M365 Copilot)을 모두 가진다. 다만 ①은 미국 한정이다. 한국에서는 "AI 에이전트가 고객이 되는 시대에 자사 커머스를 MCP·피드로 에이전트-레디하게 만드는 아키텍처"로 바꿔 말한다.
3. **한국 레퍼런스 3축**
   - 고객 접점: 현대백화점 HEYDI(정량 지표 有)
   - 뷰티 멀티에이전트 상담: 아모레퍼시픽 AIBC
   - 마케팅 의사결정 에이전트: 삼성전자 갤럭시스토어(Foundry + Databricks)
   - 여기에 직원 에이전트 확산 사례(이마트, GS리테일, 롯데면세점)를 더한다.
4. **정량 근거 슬라이드**(출처·날짜 표기 필수)
   - 매출: GrandChef +31% 전환, Chow Tai Fook 최대 +57% 전환, Brand Agents 평균 2배
   - 효율: MAF 연 100만 달러 절감, Worten 연 11,000시간 절감, CarMax 11년 분량을 수개월에
5. **빠른 PoC 메시지**: Microsoft 공식 가속기는 MIT 라이선스이고 `azd up`으로 배포된다. 고객 데이터로 바꿔 끼우는 방식의 단기 PoC를 제안한다(기간은 팀 추정치로 제시하고 확정값처럼 쓰지 않는다).
6. **신뢰·거버넌스**: 브랜드 컴플라이언스 에이전트(Content Generation 패턴), AI Content Safety(ASOS의 안전 이슈 0건 테스트), Purview 기반 에이전트 거버넌스(Chow Tai Fook)를 묶어 "브랜드 세이프 GenAI"로 제시한다.
7. **명칭 위생**: "Microsoft Cloud for Retail"과 "Azure AI Foundry"는 쓰지 않고 "Microsoft for Retail"과 "Microsoft Foundry"로 표기한다. Azure OpenAI는 "Azure OpenAI in Foundry Models"로 표기한다[10]. 아카이브된 가속기를 "최신 공식 솔루션"으로 소개하지 않는다.
8. **멀티클라우드 경쟁 대응**: 올리브영(Google)과 CJ(Azure+AWS 혼용) 사례가 있으므로, "모델 선택권(Foundry 모델 카탈로그)과 기존 데이터 플랫폼(Databricks 등) 수용"을 강조한다. 세부 모델 라인업은 타 영역 1 담당이다.

---

## 유스케이스 카드

| 영역코드 | 유스케이스 | 레퍼런스(누가·무엇·언제·상태) | Azure 구현 스택(추정이면 '추정') | 데모 임팩트(상/중/하) | 출처URL |
|---|---|---|---|---|---|
| A | 크리에이티브 브리프 → 온브랜드 카피·이미지 생성 + 브랜드 가이드 준수 검증 | Microsoft Content Generation 가속기(멀티에이전트, 2026-09 아카이브) / MACAE Content Generation 시나리오(활성) | Foundry(GPT + 이미지 생성 모델), Agent Framework, Azure AI Search, Cosmos DB, Blob | 상 | https://github.com/microsoft/content-generation-solution-accelerator |
| A | 제품 디자인 아이디어 이미지 생성 | Mattel – Azure OpenAI DALL·E 2로 Hot Wheels 디자인 아이디어(날짜 미확인, 구형 모델) | Foundry 이미지 생성 모델로 대체(추정) | 중 | https://news.microsoft.com/source/features/ai/from-hot-wheels-to-handling-content-how-brands-are-using-microsoft-ai-to-be-more-productive-and-imaginative/ |
| A | 고객 인사이트 → 캠페인 최적화 의사결정 마케팅 에이전트 | 삼성전자 갤럭시스토어 – Databricks + Foundry 멀티에이전트, A/B 검증(2026-09 발표, 운영 범위 미확인) | Azure Databricks, Foundry Agent Service | 상 | https://www.microsoft.com/ko-kr/microsoft-industry-day/ |
| A | 상권·인구통계 기반 개인화 오퍼 | Majid Al Futtaim "Geo"(2025-01, 운영) | Azure OpenAI, Synapse(→Fabric 대체, 추정), Power BI | 중 | https://www.microsoft.com/en/customers/story/21059-majid-al-futtaim-retail-azure-open-ai-service |
| A | 리서치 → 작성 → 편집 멀티에이전트 콘텐츠 작성 | Contoso Creative Writer 샘플(저활성) | Foundry, Azure AI Search | 중 | https://github.com/Azure-Samples/contoso-creative-writer |
| B | 고객 리뷰 요약·상품 리서치 페이지 대량 생성 | CarMax – 5,000페이지를 수개월에, 승인율 80%(2022-05, 운영) | Azure OpenAI | 중 | https://www.microsoft.com/en/customers/story/1501304071775762777-carmax-retailer-azure-openai-service |
| B | 이미지 기반 상품 속성 추출·온보딩·분류·오류 해결 | Microsoft Catalog enrichment agent template(2026-01, public preview) | Foundry 멀티모달 모델 + Content Understanding + AI Search(Azure 재현, 추정) | 상 | https://news.microsoft.com/source/2026/01/08/microsoft-propels-retail-forward-with-agentic-ai-capabilities-that-power-intelligent-automation-for-every-retail-function/ |
| B | 약 700만 SKU 가격 비교·속성(글루텐프리·유기농 등) 보강 | Majid Al Futtaim "Spider"(2025-01, 운영) | Azure OpenAI | 중 | https://www.microsoft.com/en/customers/story/21059-majid-al-futtaim-retail-azure-open-ai-service |
| B | 공급사 문서·라벨·인보이스 구조화 추출 | Content Processing 가속기(활성) | Content Understanding, Foundry, Cosmos DB, Container Apps | 중 | https://github.com/microsoft/content-processing-solution-accelerator |
| C | 대화형 스타일링(아웃핏·선물, 재고 내 추천) | Ralph Lauren Ask Ralph(2025-09, 앱 운영) | Azure OpenAI(+ personalized shopping agent 초기 버전) | 상 | https://www.microsoft.com/en/customers/story/25195-ralph-lauren-azure-openai |
| C | 레시피 → 장보기 쇼핑 컴패니언(실시간 재고 그라운딩) | Grandiose GrandChef – 전환 +31%, 객단가 +20%, 여정 40% 단축(2026-07 공개, 운영) | Microsoft Foundry, Azure OpenAI | 상 | https://blogs.microsoft.com/blog/2026/07/28/looking-back-on-microsofts-fy26-from-ai-experimentation-to-frontier-transformation/ |
| C | 오프라인 매장 쇼핑 큐레이션(매장·식당·팝업·선물, 다국어, O4O 주문) | 현대백화점 HEYDI – 월 9천→8만+건, CSAT 4.51(2026-03 발표, 운영) | Azure OpenAI(+ 현대퓨처넷 AI Shopping Agent) | 상 | https://news.microsoft.com/source/asia/2026/03/26/microsoft-positions-korea-as-a-global-ai-hub-moving-beyond-experimentation-to-full-scale-frontier-transformation/ |
| C | AI 뷰티 카운슬러(피부 진단·상담, 역할별 멀티에이전트) | 아모레퍼시픽 AIBC(2025, 운영 범위 미확인) | Azure OpenAI, 멀티에이전트(Foundry Agent Service로 재현, 추정) | 상 | https://news.microsoft.com/source/asia/2025/09/25/korea-frontier-firms-with-agentic-ai/?lang=ko |
| C | 대화형 AI 스타일리스트 PoC | ASOS(2024-02, 프로토타입) | Azure OpenAI, prompt flow, AI Content Safety | 중 | https://www.microsoft.com/en/customers/story/1731404546482708710-asos-retailer-azure-ai-studio |
| C | 개인화 쇼핑 에이전트(웹·모바일·매장, 아웃핏 빌딩) | Kappahl Group – 템플릿 탐색(2026-01) | Copilot Studio 템플릿. Azure 재현은 Foundry Agent Service + AI Search(추정) | 상 | https://news.microsoft.com/source/2026/01/08/microsoft-propels-retail-forward-with-agentic-ai-capabilities-that-power-intelligent-automation-for-every-retail-function/ |
| C | 리뷰·선호 기반 멀티에이전트 개인화 상품 탐색 | AgenticShop 샘플(유지) | Azure Database for PostgreSQL(pg_diskann, azure_ai, Apache AGE), Azure OpenAI, LlamaIndex | 상 | https://github.com/Azure-Samples/postgres-agentic-shop |
| C | 시맨틱·음성 상품 검색 이커머스 | eShopLite(활성) | Azure AI Search, Azure OpenAI(실시간 오디오), MCP, .NET Aspire | 중 | https://github.com/Azure-Samples/eShopLite |
| C | 자사몰 브랜드 쇼핑 에이전트 | Brand Agents – Alexander Del Rossa 전환 3배 이상, 평균 2배(2026-01·04, 미국 Shopify·WooCommerce) | Microsoft SaaS(Clarity). Azure 재현은 Foundry + AI Search(추정) | 중 | https://about.ads.microsoft.com/en/blog/post/april-2026/win-across-all-three-eras-of-the-web |
| D | 이커머스 고객 챗봇(카탈로그·정책 Q&A, 텍스트+음성 위젯) | Customer Chatbot 가속기 ecommerce 시나리오(활성) | Foundry Agent Service, Foundry IQ, Cosmos DB, App Service, Voice Live | 상 | https://github.com/microsoft/customer-chatbot-solution-accelerator |
| D | 전화(PSTN) 주문·CS 보이스 에이전트 | ART Voice Agent 가속기(활성) | Azure Communication Services, Voice Live, Foundry Agent Service | 상 | https://github.com/Azure-Samples/art-voice-agent-accelerator |
| D | VOC·설문 자유응답 요약과 주제 분류 | Coles(2024-03, 매장별 Top 3 과제) / MAF Excellence(7일→3~4분, 연 100만 달러 절감) | Azure OpenAI, Fabric, Power BI | 상 | https://news.microsoft.com/source/asia/features/coles-deepens-its-relationship-with-shoppers-using-ai-to-understand-the-customer-experience-and-improve-efficiency-in-store/ |
| D | 콜센터 대화 지식 마이닝(토픽·키프레이즈·질의) | Conversation Knowledge Mining 가속기(활성) | Foundry, Content Understanding, Azure OpenAI, Foundry IQ | 상 | https://github.com/microsoft/Conversation-Knowledge-Mining-Solution-Accelerator |
| D | 반품·불만 처리(리테일 리메디에이션) 멀티에이전트 | MACAE Retail Remediation 시나리오 / AI BAST returns_complaints_resolution | Agent Framework, Foundry, Cosmos DB | 중 | https://github.com/microsoft/Multi-Agent-Custom-Automation-Engine-Solution-Accelerator |
| D | CS 운영 통합·에스컬레이션 감소 | Vera Bradley – 에스컬레이션 -25%(날짜 미기재) | D365 + Copilot Studio(Azure 외 SaaS). Azure 재현은 Foundry(추정) | 중 | https://www.microsoft.com/ai/retail |
| E | 매장 직원 음성 어시스턴트(고객 상담 중 상품 정보) | MediaMarktSaturn MyBuddy(2025-06) | Azure OpenAI, Azure AI Speech/Voice Live(추정) | 상 | https://www.microsoft.com/en/customers/story/24557-mediamarktsaturn-azure-openai |
| E | 매장 문서·정보 검색 | Worten – 연 11,000시간 절감(2025-06) | Azure OpenAI, Azure AI Search(추정) | 중 | https://www.microsoft.com/en/customers/story/24385-worten-azure-openai |
| E | 매장 운영 에이전트(재고·정책 Q&A, 예외 플래그, 인력·KPI 추천) | Microsoft Store operations agent template(2026-01, public preview) | Copilot Studio. Azure 재현은 Foundry Agent + Fabric Data Agent(추정) | 상 | https://news.microsoft.com/source/2026/01/08/microsoft-propels-retail-forward-with-agentic-ai-capabilities-that-power-intelligent-automation-for-every-retail-function/ |
| E | 프론트라인 슈퍼 에이전트(상품 지식·재고·개인화 추천) | Chow Tai Fook AI Fook – 에이전트 400+, 판매 전환 최대 +57%(2026-07 공개) | Azure OpenAI, Foundry, Fabric, Purview(+M365 E5) | 상 | https://blogs.microsoft.com/blog/2026/07/28/looking-back-on-microsofts-fy26-from-ai-experimentation-to-frontier-transformation/ |
| E | 대화형 POS·매장 커머스 음성 에이전트 | D365 Commerce conversational POS 템플릿(preview, 2026-12), AMICIS 음성 커머스 에이전트(2026-06) | D365 Commerce MCP + Copilot Studio(Azure 외) | 중 | https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/12/08/whats-new-dynamics-365-commerce/ |
| E | 디지털 휴먼 매장 키오스크·안내 | Azure TTS Talking Avatar 샘플, Voice Live Web App(아바타) | Azure AI Speech TTS Avatar, Voice Live, Foundry | 상 | https://github.com/Azure-Samples/cognitive-services-speech-sdk/tree/master/samples/js/browser/avatar |
| E | 매장 직원 판매 롤플레이 교육 | Voice Live Sales Coach 샘플(활성) | Voice Live, Foundry | 중 | https://github.com/Azure-Samples/voicelive-api-salescoach |
| E | 매장 비전(봉투 속 농산물 인식, 델리 대기 알림) | Coles(2024-03, 운영) | Azure Stack HCI(현 Azure Local), Azure AI/ML | 중 | https://news.microsoft.com/source/asia/features/coles-deepens-its-relationship-with-shoppers-using-ai-to-understand-the-customer-experience-and-improve-efficiency-in-store/ |
| E | 매장 콜드체인 모니터링 | Zava Fresh HVE 워크숍(2026) | Fabric Real-Time Intelligence, Foundry(추정) | 하 | https://github.com/microsoft/hve-scenario-zava-cold-chain |
| F | 스톡아웃 대응 공급망 멀티에이전트(컨트롤 타워) | ZavaShop 워크숍 / AKS Lab(2026) | Agent Framework, Foundry, MCP, AKS/ACA, AG-UI | 중 | https://github.com/microsoft/Learn-Microsoft-Agent-Framework-with-Foundry-ZavaShop-Supply-Chain-Workshop |
| F | 재고 가시성·공급사 클레임·공급망 교란 알림 에이전트 | AI BAST retail_cpg 스택(2026) | Copilot Studio(+ Azure 백엔드). Azure 재현은 Foundry(추정) | 중 | https://github.com/microsoft/aibast-agents-library |
| F | 풀필먼트 자동화·재고 문의 셀프서비스 | Venchi 연 1,500시간 절감, MIRAGE 재고 문의 45% 셀프서비스(2026-12) | Dynamics 365 Commerce·SCM(Azure 외) | 하 | https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/12/08/whats-new-dynamics-365-commerce/ |
| F | 피크 시즌 리테일 에이전트 운영(정확도·지연 지표) | Holiday Peak Hub 샘플(에이전트 서비스 26개) | Azure Container Apps/AKS, Foundry(추정) | 중 | https://github.com/Azure-Samples/holiday-peak-hub |
| G | 본사 자연어 데이터 에이전트(매출 성과·고객 인사이트) | Agentic Applications for Unified Data Foundation 가속기(활성) | Fabric(SQL DB in Fabric), Foundry, Agent Framework, App Service | 상 | https://github.com/microsoft/agentic-applications-for-unified-data-foundation-solution-accelerator |
| G | 매장별 RLS를 적용한 매출 분석 MCP | Zava DIY 데이터셋 + MCP(AI Tour 26) | Azure Database for PostgreSQL, MCP, Foundry | 상 | https://github.com/microsoft/ai-tour-26-zava-diy-dataset-plus-mcp |
| G | 컨슈머 인사이트 에이전트 | Estée Lauder ConsumerIQ(2025) | Copilot Studio, Azure OpenAI | 중 | https://investors.elcompanies.com/en-gb/news-and-media/newsroom/company-features/2025/elc-microsoft-consumer-iq |
| G | 생성형 검색 노출(GEO) 측정·전략 | 아모레퍼시픽 GEO 전략 발표(2026-09), Microsoft Clarity AI Visibility(2026-08) | Clarity(무료 SaaS) + Fabric 분석(추정) | 중 | https://www.about.ads.microsoft.com/en/blog/post/august-2026/how-businesses-win-when-ai-does-the-shopping |
| H | 대화 내 결제(에이전틱 체크아웃) | Copilot Checkout – Urban Outfitters·Anthropologie·Ashley·Etsy(2026-01), Target 로열티(2026-04), 미국 한정 | Microsoft 소비자 서비스(ACP, PayPal/Stripe/Shopify) | 상(영상 시연용) | https://about.ads.microsoft.com/en/blog/post/january-2026/conversations-that-convert-copilot-checkout-and-brand-agents |
| H | 리테일러 커머스 MCP 서버(외부 AI 에이전트용 검색·장바구니·결제 링크·주문 조회) | D365 Commerce MCP(NRF 2026, public preview), Michael Hill 탐색 | D365 Commerce CSU. Azure 재현은 Azure Functions/API Management 기반 MCP + Foundry(추정) | 상 | https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/06/29/dynamics-365-commerce-introduces-agentic-capabilities-with-model-context-protocol-mcp/ |
| H | AI-ready 상품 피드(UCP) | Microsoft Merchant Center UCP-ready feeds(미국 GA, 2026-04) | MMC(Azure 외), 피드 생성은 Fabric/Foundry(추정) | 중 | https://about.ads.microsoft.com/en/blog/post/april-2026/win-across-all-three-eras-of-the-web |
| H | 쇼핑 에이전트용 웹 상품 데이터 그라운딩 | Web IQ Commerce(Ignite 2026, private preview) | Web IQ(Foundry 에이전트 도구로 연결, 추정) | 중 | https://news.microsoft.com/events/ignite/2026/book-of-news |
| H | ACP 정렬 데이터 계약 기반 에이전틱 리테일 플랫폼 | Holiday Peak Hub 샘플 | ACA/AKS, Foundry(추정), Next.js | 중 | https://github.com/Azure-Samples/holiday-peak-hub |
| I | 사내 IT 헬프데스크 다국어 에이전트 | G-Star RAW Maia(2026-02) | Azure OpenAI, Teams | 중 | https://www.microsoft.com/en/customers/story/25747-g-star-azure |
| I | 임직원 업무 에이전트(HR FAQ, 시세 탐색, 문서 작성) | 이마트(2025-09), GS리테일(2025-03), 롯데면세점(2026-09) | M365 Copilot, Copilot Studio, Power Platform(Azure 외 SaaS) | 중 | https://news.microsoft.com/source/asia/2025/09/25/korea-frontier-firms-with-agentic-ai/?lang=ko |
| I | 복잡 문서 처리 | CJ제일제당 Snap AI(날짜 미확인, Azure OpenAI + AWS Bedrock 혼용) | Azure OpenAI, Content Understanding(추정) | 중 | https://cjnews.cj.net/%EB%B3%B5%EC%9E%A1%ED%95%9C-%EB%AC%B8%EC%84%9C%EB%8F%84-%EB%94%B1-%ED%95%98%EB%A9%B4-%EC%B2%99-cj%EC%A0%9C%EC%9D%BC%EC%A0%9C%EB%8B%B9-snap-ai-%EC%9D%B4%EC%95%BC/ |
| I | 엔지니어링 딜리버리 자동화 | Ahold Delhaize USA +40%(날짜 미기재) | GitHub Copilot, Azure, Foundry Tools | 하 | https://www.microsoft.com/ai/retail |
| I | 내부 감사 에이전트 | Grupo Bimbo Audit Assist – 감사 계획 시간 -20%(2026-07 공개) | Copilot Studio(Azure 외) | 하 | https://blogs.microsoft.com/blog/2026/07/28/looking-back-on-microsofts-fy26-from-ai-experimentation-to-frontier-transformation/ |

---

## 데모/PoC 시사점

1. **공통 데이터 세계관부터 정한다.**
   - 선택지 1: Zava DIY 데이터와 MCP를 재사용해 빠르게 시작한다. Microsoft AI Tour와 같은 세계관이다.
   - 선택지 2: 한국형 가상 리테일러(백화점, 편의점, H&B 중 택1)로 로컬라이즈한다. 한국 고객 반응은 이쪽이 더 좋다.
   - 어느 쪽이든 상품·재고·주문·리뷰·VOC 테이블을 하나로 두고 모든 데모가 공유하게 하면, 아래 데모들을 하나의 스토리로 엮을 수 있다.
2. **우선 구축 데모 7선**(영역 · 베이스 repo)
   - ① HEYDI형 다국어 매장 컨시어지 + 아바타 키오스크(C·E): Customer Chatbot + Voice Live + TTS Avatar
   - ② Ask Ralph형 스타일리스트·선물 추천(C): Customer Chatbot ecommerce, 또는 AgenticShop
   - ③ 크리에이티브 브리프 → 카피·이미지 + 브랜드 컴플라이언스(A): Content Generation 스냅샷 fork, 또는 MACAE
   - ④ 본사 NL2SQL 데이터 에이전트(G): Unified Data Foundation agentic apps + Zava 매출 MCP
   - ⑤ VOC·리뷰 마이닝(D·G): Conversation Knowledge Mining(한국어 리뷰로 검증)
   - ⑥ 에이전트-레디 커머스 MCP(H): Zava MCP 또는 D365 Commerce MCP 패턴. Foundry 에이전트와 외부 AI 호스트(예: ChatGPT 커넥터)에서 같은 MCP를 호출하는 장면을 시연
   - ⑦ 매장 운영 코파일럿(E): Store operations 템플릿 기능을 Foundry Agent + Fabric 데이터로 재현
3. **Azure-only 원칙 정리**
   - Copilot Studio 템플릿, AI BAST 라이브러리, D365 Commerce, Brand Agents, Copilot Checkout은 Azure 밖의 Microsoft SaaS다. 데모에서는 같은 기능을 Foundry Agent Service, Agent Framework, AI Search, Fabric으로 재구현한다.
   - 슬라이드에는 "Microsoft 생태계 연계 옵션"으로만 넣는다.
4. **아카이브 리스크**: Content Generation과 contoso-chat은 아카이브 상태다. 그대로 쓰면 의존성과 모델 버전이 노후했을 수 있으니, 포크한 뒤 현행 모델과 Agent Framework로 갱신해야 한다. 고객에게는 "Microsoft 공개 샘플 기반 커스텀 데모"로 설명한다.
5. **배포 체크**
   - Content Generation 가속기는 azd ≥1.18, Bicep ≥0.33을 요구한다.
   - 대부분의 가속기가 Azure OpenAI 쿼터 확인 가이드와 WAF 배포 옵션을 제공한다.
   - 한국 리전에서의 모델·Voice Live·Avatar 가용성은 타 영역 1과 교차 확인이 필요하다.
6. **수치 인용 규칙**: Copilot 구매 지표(53%, 194%, 21%)와 Brand Agents 2배는 Microsoft 내부 데이터다. Adobe 통계는 Microsoft 블로그의 2차 인용이다. 슬라이드에 출처와 날짜를 반드시 표기한다.

---

## 미확인·주의 사항

1. **Microsoft Cloud for Retail**: Learn 개요 URL의 리다이렉트와 현 포털의 명칭 미사용만 확인했다. 공식 단종·개편 공지는 찾지 못했다.
2. **Retail data solutions in Microsoft Fabric**: 현재 상태를 확인하지 못했다. 참고로 Sustainability data solutions in Fabric은 2025-11-14 GitHub로 이관된 전례가 있다. 리테일도 같은 처리를 받았는지 확인이 필요하다.
3. **Personalized shopping agent template**: GA인지 preview인지 공식 상태가 기재되지 않았다.
4. **D365 Commerce conversational POS 템플릿**: "GitHub preview"라고만 되어 있고 정확한 repo는 찾지 못했다.
5. **Brand Agents와 Copilot Checkout의 지역**: Brand Agents의 WooCommerce 확대 시점은 미기재다. Copilot Checkout의 미국 외 출시 정보는 없다.
6. **수치 불일치**
   - Venchi: D365 블로그는 "연 1,500시간"이고, Microsoft for Retail 페이지는 "15,000"(단위 불명)이다.
   - Majid Al Futtaim: 본문은 "3~4분", 요약부는 "3시간"이다.
   - 인용 시 원문을 병기한다.
7. **HEYDI**
   - Azure OpenAI 기반이라는 점은 Microsoft 발표(2026-03-26)에 근거한다. 현대백화점 보도자료는 기술 스택을 밝히지 않았다.
   - 서비스 출시 연도는 보도자료에 표기되지 않았다.
8. **Microsoft Industry Day(한국)**: 날짜가 2026-09-30(일정 이미지)로 표기되지만 다시보기 링크에는 "10Oct"가 들어 있어 불일치한다. 세션 발표는 "발표 내용"일 뿐, 운영 범위는 별도 확인이 필요하다.
9. **Walmart**: Azure OpenAI 사용(2024-01)은 확인했다. Sparky의 기반 스택은 확인하지 못했다. 2025-10 Walmart–OpenAI 파트너십은 별개다. Azure 사례로 과대 포장하지 않는다.
10. **확인하지 못한 고객**: H&M, Kroger, Sephora, Woolworths의 Microsoft GenAI 고객 사례는 확인하지 못해 제외했다. Unilever는 2026 Google Cloud 파트너십이 확인됐다.
11. **오래되거나 지표가 약한 사례**: Mattel은 날짜를 확인하지 못했고 DALL·E 2는 구형 모델이다. M&S는 M365 Copilot 라이선스 사례이고 날짜도 미확인이다. CarMax(2022)와 ASOS(2024, PoC)는 오래된 사례다. Ralph Lauren은 정량 지표가 없다. Grandiose의 국가(UAE)는 기사에 기재되지 않았다.
12. **리테일 미디어**: PromoteIQ 종료는 2차 보도(Modern Retail)다. 1차 자료는 Criteo PR(2024-07-11)뿐이다. Microsoft Retail Media 브랜드의 현재 상태는 미확인이다.
13. **voicelive-webapp**: 라이선스 파일이 없으므로 재사용 전에 확인해야 한다. AI BAST는 Microsoft GitHub의 "Specialist Team" 데모 라이브러리여서 공식 지원 수준이 불명확하다.
14. **WebSearch 한도 소진**: 조사 후반에 팀 공용 WebSearch 한도가 소진되어 아래 항목을 추가 검증하지 못했다. 후속 조사가 필요하다.
    - D365 Contact Center·Customer Insights 리테일 에이전트의 상태
    - Build 2026 Book of News 원문(추정 URL은 404)
    - Kroger·H&M 등 추가 고객
    - Copilot Shopping 소비자 기능의 2026년 최신 상태
15. **GitHub 메타데이터**: 2026-12-09 시점 값이다. 아카이브 여부와 push 날짜는 수시로 바뀐다.

---

## 타 영역 참고

- **(1) 플랫폼**: Ignite 2026 BoN[9]
  - GA: Microsoft IQ, SharePoint indexed knowledge source, Copilot Managed Runtime, Microsoft Copilot SDK 2.0
  - Preview: Foundry IQ knowledge graphs, Microsoft-Retriever-1, Foundry 모델·에이전트 on AKS, Agent Grid
  - Foundry 블로그 요약에 따르면 Foundry Agent Service 음성 에이전트 GA, 외부 에이전트 등록, A2A 도구가 발표됐다[42]. 이는 검색 요약 기반이며 원문은 확인하지 못했다.
- **(2) 크리에이티브**
  - MAI-Image-2.7 / MAI-Image-2.7-Flash: preview
  - fal 영상 생성 모델(Kling, LTX, MiniMax): Foundry preview[9]
  - microsoft/BizGenEval: 상업용 비주얼 콘텐츠 생성 벤치마크, MIT[70]
- **(6) 에이전틱 커머스**
  - Copilot Checkout의 ACP 채택, Mastercard Agent Pay·Visa Intelligent Commerce와 "협업 중"[2]
  - MMC UCP-ready 피드 GA(미국)[3]
  - D365 Commerce MCP를 ChatGPT 커넥터로 연결 가능[7]
  - Web IQ Commerce(private preview)[9]
  - Walmart–OpenAI 파트너십(2025-10)[22]
- **(7) 시장 데이터**(모두 Microsoft 블로그의 2차 인용)
  - 2025 홀리데이 AI 유입 +693%(Adobe)[1][4]
  - AI·에이전트가 글로벌 홀리데이 리테일 매출의 20%(약 2,620억 달러)에 영향(Adobe 2025)[4]
  - 소비자 72%가 1년 내 리테일러의 AI 쇼핑 지원을 기대(Microsoft 설문, n=1,028)[4]
  - AI 유입 방문자의 전환이 42% 높음(Adobe Q1 2026)[4]
  - 한국 AI 누적 도입률 81.4%, 세계 18위(AI Diffusion Report 2025)[32]

---

## 출처

1. Microsoft propels retail forward with agentic AI capabilities that power intelligent automation for every retail function — Microsoft Source — 2026-01-08 — https://news.microsoft.com/source/2026/01/08/microsoft-propels-retail-forward-with-agentic-ai-capabilities-that-power-intelligent-automation-for-every-retail-function/
2. Conversations that Convert: Copilot Checkout and Brand Agents — Microsoft Advertising Blog — 2026-01-08 — https://about.ads.microsoft.com/en/blog/post/january-2026/conversations-that-convert-copilot-checkout-and-brand-agents
3. Win across all three eras of the web — Microsoft Advertising Blog — 2026-04 — https://about.ads.microsoft.com/en/blog/post/april-2026/win-across-all-three-eras-of-the-web
4. How businesses win when AI does the shopping — Microsoft Advertising Blog — 2026-08-21 — https://www.about.ads.microsoft.com/en/blog/post/august-2026/how-businesses-win-when-ai-does-the-shopping
5. Put AI to work engaging customers in more places: What's new in Microsoft Advertising this November — Microsoft Advertising Blog — 2026-11-19 — https://www.about.ads.microsoft.com/en/blog/post/november-2026/put-ai-to-work-engaging-customers-in-more-places-whats-new-in-microsoft-advertising-this-november
6. Introducing the Copilot Merchant Program — Microsoft Copilot Blog — 2025-04-18 — https://www.microsoft.com/en-us/microsoft-copilot/blog/2025/04/18/introducing-the-copilot-merchant-program/
7. Dynamics 365 Commerce introduces agentic capabilities with Model Context Protocol (MCP) — Microsoft Dynamics 365 Blog — 2026-06-29 — https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/06/29/dynamics-365-commerce-introduces-agentic-capabilities-with-model-context-protocol-mcp/
8. What's new in Dynamics 365 Commerce — Microsoft Dynamics 365 Blog — 2026-12-08 — https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/12/08/whats-new-dynamics-365-commerce/
9. Microsoft Ignite 2026 Book of News — Microsoft — 2026-11 — https://news.microsoft.com/events/ignite/2026/book-of-news
10. Microsoft for Retail (AI for retail; Learn "industry/retail/overview"에서 301 리다이렉트) — Microsoft — 2026-12-09 확인 — https://www.microsoft.com/ai/retail
11. Criteo Collaborates with Microsoft Advertising to Drive Retail Media Growth — Criteo — 2024-07-11 — https://www.criteo.com/news/press-releases/2024/07/criteo-collaborates-with-microsoft-advertising-to-drive-retail-media-growth/
12. Microsoft to Shut Down PromoteIQ, Pushes Clients to Criteo (2차 보도) — Modern Retail — 2024 — https://www.modernretail.co/marketing/microsoft-looks-set-to-quietly-shutter-its-retail-media-business/
13. Microsoft Corporation | NRF 2027 Retail's Big Show Exhibitor — NRF — 2026-12-09 확인 — https://nrfbigshow.nrf.com/company/149824
14. Activate your retail intelligence: High-value agentic AI use cases | BRK476 — Microsoft Ignite 2026 (YouTube) — 2026-11 — https://www.youtube.com/watch?v=gJu4UeTkBq8
15. Ralph Lauren redefines shopping with Microsoft AI–powered styling companion Ask Ralph — Microsoft Customer Stories — 2025-09-09 — https://www.microsoft.com/en/customers/story/25195-ralph-lauren-azure-openai
16. Looking back on Microsoft's FY26: From AI experimentation to Frontier Transformation — The Official Microsoft Blog — 2026-07-28 — https://blogs.microsoft.com/blog/2026/07/28/looking-back-on-microsofts-fy26-from-ai-experimentation-to-frontier-transformation/
17. CarMax puts customers first with car research tools powered by Azure OpenAI Service — Microsoft Customer Stories — 2022-05-24 — https://www.microsoft.com/en/customers/story/1501304071775762777-carmax-retailer-azure-openai-service
18. ASOS uses Azure AI Studio to surprise and delight young fashion lovers — Microsoft Customer Stories — 2024-02-05 — https://www.microsoft.com/en/customers/story/1731404546482708710-asos-retailer-azure-ai-studio
19. Coles deepens its relationship with shoppers using AI to understand the customer experience and improve efficiency in store — Microsoft Source Asia — 2024-03-27 — https://news.microsoft.com/source/asia/features/coles-deepens-its-relationship-with-shoppers-using-ai-to-understand-the-customer-experience-and-improve-efficiency-in-store/
20. From seven days to three minutes: Majid Al Futtaim boosts customer centricity with Azure OpenAI Service — Microsoft Customer Stories — 2025-01-16 — https://www.microsoft.com/en/customers/story/21059-majid-al-futtaim-retail-azure-open-ai-service
21. Walmart unveils new generative AI-powered capabilities for shoppers and associates — The Official Microsoft Blog — 2024-01-09 — https://blogs.microsoft.com/blog/2024/01/09/walmart-unveils-new-generative-ai-powered-capabilities-for-shoppers-and-associates/
22. Walmart Partners with OpenAI to Create AI-First Shopping Experiences — Walmart — 2025-10-14 — https://corporate.walmart.com/news/2025/10/14/walmart-partners-with-openai-to-create-ai-first-shopping-experiences
23. The Estée Lauder Companies and Microsoft Increase Collaboration to Power Prestige Beauty with Generative AI — The Estée Lauder Companies — 2024-04-26 — https://www.elcompanies.com/en/news-and-media/newsroom/press-releases/2024/04-26-2024
24. ELC Partners With Microsoft to Create ConsumerIQ Tool for Data-Driven Insights — The Estée Lauder Companies — 2025 — https://investors.elcompanies.com/en-gb/news-and-media/newsroom/company-features/2025/elc-microsoft-consumer-iq
25. The Estée Lauder Companies and Microsoft Announce a New Strategic Partnership to Power Enterprise Efficiency and Consumer-Centric Growth — The Estée Lauder Companies — 2026-10-30 — https://www.elcompanies.com/en/news-and-media/newsroom/press-releases/2026/10-30-2026-132320540
26. The Coca-Cola Company and Microsoft announce five-year strategic partnership to accelerate cloud and generative AI initiatives — The Coca-Cola Company — 2024-04 — https://www.coca-colacompany.com/media-center/the-coca-cola-company-and-microsoft-announce-five-year-strategic-partnership-to-accelerate-cloud-and-generative-ai-initiatives
27. From Hot Wheels to handling content: How brands are using Microsoft AI to be more productive and imaginative — Microsoft Source — 날짜 미확인 — https://news.microsoft.com/source/features/ai/from-hot-wheels-to-handling-content-how-brands-are-using-microsoft-ai-to-be-more-productive-and-imaginative/
28. G-STAR transforms workplace support with an AI assistant integrated in Microsoft Teams — Microsoft Customer Stories — 2026-02-25 — https://www.microsoft.com/en/customers/story/25747-g-star-azure
29. Empowering retail employees with AI: MediaMarktSaturn partners with Accenture, Avanade and Microsoft — Microsoft Customer Stories — 2025-06-20 — https://www.microsoft.com/en/customers/story/24557-mediamarktsaturn-azure-openai
30. Worten saves 11,000 hours annually with Microsoft Azure OpenAI, revolutionizing information search in stores — Microsoft Customer Stories — 2025-06-23 — https://www.microsoft.com/en/customers/story/24385-worten-azure-openai
31. M&S rolling out 11,000 Microsoft 365 Copilot licenses in AI transformation drive — Microsoft UK Stories — 날짜 미확인 — https://ukstories.microsoft.com/features/ms-rolling-out-11000-microsoft-365-copilot-licenses-in-ai-transformation-drive/
32. Microsoft Positions Korea as a Global AI Hub, Moving Beyond Experimentation to Full Scale Frontier Transformation — Microsoft Source Asia — 2026-03-26 — https://news.microsoft.com/source/asia/2026/03/26/microsoft-positions-korea-as-a-global-ai-hub-moving-beyond-experimentation-to-full-scale-frontier-transformation/
33. 마이크로소프트, 한국과 AI 협력 확대… 주요 산업 혁신 성장 엔진 본격 가동 — Microsoft Source Asia — 2025-03-26 — https://news.microsoft.com/source/asia/2025/03/26/%EB%A7%88%EC%9D%B4%ED%81%AC%EB%A1%9C%EC%86%8C%ED%94%84%ED%8A%B8-%ED%95%9C%EA%B5%AD%EA%B3%BC-ai-%ED%98%91%EB%A0%A5-%ED%99%95%EB%8C%80-%EC%A3%BC%EC%9A%94-%EC%82%B0%EC%97%85-%ED%98%81%EC%8B%A0-2/?lang=ko
34. 마이크로소프트, 국내 산업별 맞춤형 AI 에이전트 도입 사례 공개…AI 퍼스트 시대 이끄는 '프론티어 기업' — Microsoft Source Asia — 2025-09-25 — https://news.microsoft.com/source/asia/2025/09/25/korea-frontier-firms-with-agentic-ai/?lang=ko
35. Microsoft Industry Day (리테일 트랙 세션 안내) — Microsoft Korea — 2026-09-30(표기 불일치, 본문 참조) — https://www.microsoft.com/ko-kr/microsoft-industry-day/
36. 현대백화점그룹 Press Center — 헤이디(HEYDI) 통합 버전 관련 보도자료 — 현대백화점그룹 — 연도 미표기 — https://www.ehyundai.com/newPortal/group/GN/GNN000010_V.do?seq=901
37. 현대백화점그룹 Press Center — 헤이디(HEYDI)·더현대 하이 관련 보도자료 — 현대백화점그룹 — 미확인 — https://m.ehyundai.com/newPortal/group/GN/GNN000010_V.do?seq=691
38. 이마트, Power Platform으로 현장 중심의 디지털 트랜스포메이션 뿌리내려 — Microsoft Customer Stories (KR) — 날짜 미확인 — https://www.microsoft.com/ko-kr/customers/story/20337-emart-power-automate
39. 복잡한 문서도 '딱' 하면 척! CJ제일제당 'Snap AI' 이야기 — CJ 뉴스룸 — 날짜 미확인 — https://cjnews.cj.net/%EB%B3%B5%EC%9E%A1%ED%95%9C-%EB%AC%B8%EC%84%9C%EB%8F%84-%EB%94%B1-%ED%95%98%EB%A9%B4-%EC%B2%99-cj%EC%A0%9C%EC%9D%BC%EC%A0%9C%EB%8B%B9-snap-ai-%EC%9D%B4%EC%95%BC/
40. CJ올리브영, 전사 업무 환경에 AI 도입해 업무 혁신 나선다 — CJ올리브영 — 날짜 미확인 — https://corp.oliveyoung.com/ko/newsroom/press/114
41. 롯데그룹 AI 전환 속도…'아이멤버' 계열사 확산 — 연합뉴스 — 2026-07-16 — https://www.yna.co.kr/view/AKR20260716092600017
42. What's new in Microsoft Foundry | Ignite 2026 — Microsoft Foundry Blog — 2026-11 (검색 요약 기반) — https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-ignite-2026/
43. AI BAST Agent Library — Microsoft (GitHub Pages / repo) — 최근 push 2026-12-09 — https://microsoft.github.io/aibast-agents-library/ · https://github.com/microsoft/aibast-agents-library
44. Microsoft AI Solution Accelerators (index) — GitHub microsoft — 최근 push 2026-12-06 — https://github.com/microsoft/Solution-Accelerators
45. customer-chatbot-solution-accelerator — GitHub microsoft — 최근 push 2026-12-01 — https://github.com/microsoft/customer-chatbot-solution-accelerator
46. Multi-Agent-Custom-Automation-Engine-Solution-Accelerator — GitHub microsoft — 최근 push 2026-11-25 — https://github.com/microsoft/Multi-Agent-Custom-Automation-Engine-Solution-Accelerator
47. content-generation-solution-accelerator (아카이브) — GitHub microsoft — 최근 push 2026-09-21 — https://github.com/microsoft/content-generation-solution-accelerator
48. Conversation-Knowledge-Mining-Solution-Accelerator — GitHub microsoft — 최근 push 2026-12-02 — https://github.com/microsoft/Conversation-Knowledge-Mining-Solution-Accelerator
49. agentic-applications-for-unified-data-foundation-solution-accelerator — GitHub microsoft — 최근 push 2026-12-02 — https://github.com/microsoft/agentic-applications-for-unified-data-foundation-solution-accelerator
50. unified-data-foundation-with-fabric-solution-accelerator — GitHub microsoft — 최근 push 2026-10-23 — https://github.com/microsoft/unified-data-foundation-with-fabric-solution-accelerator
51. microsoft-iq-solution-accelerator — GitHub microsoft — 최근 push 2026-11-23 — https://github.com/microsoft/microsoft-iq-solution-accelerator
52. real-time-intelligence-operations-solution-accelerator — GitHub microsoft — 최근 push 2026-11-20 — https://github.com/microsoft/real-time-intelligence-operations-solution-accelerator
53. content-processing-solution-accelerator — GitHub microsoft — 최근 push 2026-12-09 — https://github.com/microsoft/content-processing-solution-accelerator
54. postgres-agentic-shop (AgenticShop) — GitHub Azure-Samples — 최근 push 2026-09-28 — https://github.com/Azure-Samples/postgres-agentic-shop
55. holiday-peak-hub — GitHub Azure-Samples — 최근 push 2026-08-07 — https://github.com/Azure-Samples/holiday-peak-hub
56. ai-tour-26-zava-diy-dataset-plus-mcp — GitHub microsoft — 최근 push 2026-01-18 — https://github.com/microsoft/ai-tour-26-zava-diy-dataset-plus-mcp
57. MCP-Server-and-PostgreSQL-Sample-Retail — GitHub microsoft — 최근 push 2026-11-19 — https://github.com/microsoft/MCP-Server-and-PostgreSQL-Sample-Retail
58. Learn-Microsoft-Agent-Framework-with-Foundry-ZavaShop-Supply-Chain-Workshop — GitHub microsoft — 최근 push 2026-05-27 — https://github.com/microsoft/Learn-Microsoft-Agent-Framework-with-Foundry-ZavaShop-Supply-Chain-Workshop
59. AKS-Lab-GitHubCopilot (ZavaShop) — GitHub microsoft — 최근 push 2026-11-26 — https://github.com/microsoft/AKS-Lab-GitHubCopilot
60. eShopLite — GitHub Azure-Samples — 최근 push 2026-11-21 — https://github.com/Azure-Samples/eShopLite
61. art-voice-agent-accelerator — GitHub Azure-Samples — 최근 push 2026-12-07 — https://github.com/Azure-Samples/art-voice-agent-accelerator
62. voicelive-api-salescoach — GitHub Azure-Samples — 최근 push 2026-12-03 — https://github.com/Azure-Samples/voicelive-api-salescoach
63. voicelive-webapp — GitHub Azure-Samples — 최근 push 2026-09-18 — https://github.com/Azure-Samples/voicelive-webapp
64. cognitive-services-speech-sdk (TTS Talking Avatar 샘플) — GitHub Azure-Samples — 최근 push 2026-11-17 — https://github.com/Azure-Samples/cognitive-services-speech-sdk/tree/master/samples/js/browser/avatar
65. contoso-creative-writer — GitHub Azure-Samples — 최근 push 2026-02-11 — https://github.com/Azure-Samples/contoso-creative-writer
66. contoso-chat (아카이브) — GitHub Azure-Samples — 최근 push 2025-10-03 — https://github.com/Azure-Samples/contoso-chat
67. hve-scenario-zava-cold-chain — GitHub microsoft — 최근 push 2026-11-20 — https://github.com/microsoft/hve-scenario-zava-cold-chain
68. Build26-DEM364-simplify-app-dev-with-cloud-native-postgresql-in-azure-horizondb (Zava Designer Agent, 아카이브) — GitHub microsoft — 최근 push 2026-08-19 — https://github.com/microsoft/Build26-DEM364-simplify-app-dev-with-cloud-native-postgresql-in-azure-horizondb
69. PersonalizedShoppingReferenceAssets (아카이브) — GitHub microsoft — 최근 push 2025-03-19 — https://github.com/microsoft/PersonalizedShoppingReferenceAssets
70. BizGenEval — GitHub microsoft — 최근 push 2026-04-24 — https://github.com/microsoft/BizGenEval
71. Google Cloud collab pioneers next-gen consumer goods tech — Unilever — 2026 — https://www.unilever.com/news/press-and-media/press-releases/2026/google-cloud-partnership-pioneers-next-generation-of-consumer-goods-technologies/
72. Microsoft Build 2026: Turning innovation into partner growth — Microsoft Partner Blog — 2026 — https://partner.microsoft.com/en-US/blog/article/microsoft-build-2026-recap
73. aitour-build-a-copilot-on-azure-ai (아카이브, "Build a Retail Copilot Code-First on Azure AI") — GitHub microsoft — https://github.com/microsoft/aitour-build-a-copilot-on-azure-ai
74. Build-your-own-copilot-Solution-Accelerator (아카이브) — GitHub microsoft — 최근 push 2026-08-28 — https://github.com/microsoft/Build-your-own-copilot-Solution-Accelerator
