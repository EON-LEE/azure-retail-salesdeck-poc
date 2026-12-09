# 12. Microsoft 샘플·템플릿·랩에서 찾은 신규 리테일 데모 후보

> 조사일: 2026-12-09 · 범위: Microsoft가 공개한 데모·샘플·템플릿·랩 중 리테일·이커머스 데모로 바꿀 수 있는 것. GitHub(Azure-Samples, microsoft, microsoft-foundry, Azure, AzureCosmosDB, dotnet, MicrosoftDocs, MicrosoftLearning), Microsoft Foundry 템플릿(음성 에이전트 템플릿 포함), Voice Live·Speech 아바타 샘플, Copilot Studio 리테일 관리형 에이전트(기능 참고만), Fabric 리테일·데이터 에이전트 데모, Microsoft Frontier Tour 2027(구 AI Tour 2026–27)·AI Tour 26 랩, Build 2026·Ignite 2026 데모·세션, NRF 2026 부스, NRF 2027 예고, Azure 위 파트너 사례.
>
> 방법: `gh` 읽기 전용 검색을 두 번 했다. ① 이름·설명 대상 92개 키워드 × 8개 org, ② README 대상 42개 키워드 × 5개 org로 약 1,500개 저장소를 모았다. 후보마다 README를 읽고 최근 push일·아카이브 여부·라이선스·`azure.yaml` 유무를 2026-12-09에 조회했다. awesome-azd 템플릿 목록(341개)도 걸렀다. 공식 페이지는 WebFetch로 확인했고 WebSearch는 13회 썼다.
>
> 기준 카탈로그: [`../poc-catalog.json`](../poc-catalog.json)의 42개(A01–I04). 이 문서의 후보 ID는 `M-` 접두어(Microsoft 출처)를 쓰고, 카탈로그에 넣을 때 새 번호를 붙인다. 경쟁사 출처 후보는 [13](13-demo-ideas-competitors.md)(`X-`)에 있다.
>
> 표기
> - **기존 ID**: `신규` = 기존 42개에 같은 장면이 없음. `부분(ID)` = 일부 단계가 겹치지만 화면이나 업무가 다름. 사실상 같은 데모는 후보에서 빼고 §3 「기존 ID 시작 코드 보강」 표로 옮겼다.
> - **상태**: `라이선스 · 최근 push일 · azd(루트 azure.yaml) O/✕ · 활성/아카이브`. 날짜는 GitHub 마지막 push일이다.
> - **난이도**: S = 샘플을 거의 그대로 쓰고 화면 1~2개(약 1~2주). M = 데이터·도구 연동이나 도메인 교체가 필요함(약 3~6주). L = GPU·엣지·복수 시스템·대용량 Fabric(6주 이상). 팀 추정치다.
> - **Korea Central(KC)에 없는 것**: gpt-image, Sora 2, TTS Avatar, Content Understanding, Computer Use, Claude. MAI-Image도 KC 목록에 없다. KC의 Voice Live는 cascaded 구성이고 Global로 처리된다([01](01-azure-platform-capabilities.md)).

---

## 핵심 요약

- **신규 후보는 59개다.** 영역별로 A 10 · B 3 · C 11 · D 8 · E 5 · F 8 · G 4 · H 3 · I 7개이고, 이 중 `신규` 19개, `부분` 40개다. 기존 ID와 사실상 같은 Microsoft 샘플 24건은 §3에 시작 코드로 붙였다.
- **가장 빠른 출발점은 Microsoft Foundry 음성 에이전트 템플릿이다.**
  - 포털에서 New agent > With agent template으로 만든다. Learn 표(2026-11-26 갱신)에 32종이 있다.
  - 리테일에 바로 쓸 템플릿: Order status and tracking(산업 표기 "Customer service, retail"), Restaurant phone order taker, Salon and spa receptionist, Survey and feedback intake, Outbound sales representative, Corporate training role-play coach, User research interviewer.
  - 템플릿을 고르면 모의(mock) MCP 툴로 바로 대화해 볼 수 있다. 실제 연동은 자체 MCP 서버나 Toolbox로 바꾼다. 음성 에이전트는 GA이고, inline subagent를 쓰는 템플릿은 preview 기능에 의존한다.
  - 공식 커뮤니티 허브 microsoft/voice-agent(2026-12-05)는 E-commerce shopping assistant, Membership and subscription support, Delivery and shipment status도 템플릿이라고 적는다. 다만 Learn 표에는 없어 포털에서 확인해야 한다.
- **MAI 모델 샘플(microsoft-foundry/microsoft-ai-samples, 2026-11)로 A 영역 신규 데모 3개를 만들 수 있다.** 스케치 → 캠페인, 런칭 키트(포스터·라디오 스팟·받아쓰기 검수·런칭 페이지), 멀티모델 팟캐스트다.
- **`azd up` 한 번으로 뜨는 신규 시작 코드가 많다.** visionary-lab(이미지 스토리보드), Ignite 2026 LTG1185(CS 티켓 멀티에이전트), live-voice-practice·voicelive-api-salescoach(롤플레이), fibey(Toolbox 작업지시), Video-Agents-Foundry-Solution(매장 영상), postgres-agentic-advisor(관계 그래프 경보), mcp-agent-langchainjs(주문 MCP), langchain-agent-python(세일즈 퍼널)이 대표적이다.
- **03에서 "확인 필요"였던 MACAE 이미지 생성이 확인됐다.** MACAE의 `content_packs/content_gen`은 "Retail Marketing Content Generation Team"이다. Planning·Research·TextContent·ImageContent·Compliance 에이전트로 구성되고, 이미지는 `generate_marketing_image` MCP 툴로 만든다. 아카이브된 Content Generation 가속기를 대신할 수 있다.
- **F04(협상)의 첫 공개 레퍼런스가 생겼다.** Fashable 고객 사례(2026-11-12)다. Foundry Agent Service 위에서 브랜드 소싱 에이전트와 제조사 영업 에이전트가 가격·수량·납기를 정해진 한도 안에서 협상하고(live), 사람이 최종 승인한다.
- **이벤트에서 나온 리테일 데모는 많지 않다.**
  - NRF 2026 부스는 4개 존 이름(쇼핑 여정, 머천다이징·카탈로그 보강, 공급망 오케스트레이션, 인력)만 공개됐다. Teams Frontline Agent(public preview)와 Pegasus 스타트업 3사의 무대 시연이 있었다.
  - Ignite 2026 BRK476은 Columbia Sportswear 패널이고 데모가 없다(2차 출처).
  - Build 2026에는 리테일 전용 발표가 없다. Zava Designer Agent(DEM364)가 유일한 리테일형 데모이고, 이미 아카이브됐다.
  - AI Tour 2026–27은 "Microsoft Frontier Tour 2027"로 이름이 바뀌었다. 세계관도 Zava에서 Caldova로 옮겨 리테일 랩이 줄었다.
  - NRF 2027(2027-01-10~12) 데모는 아직 공개되지 않았다.
- **라이선스를 확인해야 한다.** microsoft/voice-agent와 Azure-Samples/Cognitive-Speech-TTS는 MIT가 아니라 "Microsoft Cognitive Services SDK" 라이선스다. microsoft-foundry/voicelive-samples는 GitHub에 "other"로 표시되지만 LICENSE 본문은 MIT다.

---

## 1. 신규 후보

### A. 마케팅·크리에이티브 (10)

| ID | 데모 | 화면 (입력 → 처리 → 출력) | 시작 repo · 상태 | Azure 모델·서비스 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| M-A1 | 스케치 → 상품 콘셉트 → 캠페인 컷 | 손그림 스케치 업로드 → MAI-Image-2.7-Flash로 콘셉트 12장 → 담당자가 1개 선택 → MAI-Image-2.7로 캠페인 장면 3컷과 브랜드 SNS 포스트 3장 | [microsoft-ai-samples › samples/mai-image-sketch-to-product](https://github.com/microsoft-foundry/microsoft-ai-samples/tree/main/samples/mai-image-sketch-to-product) · MIT · 2026-11-24 · azd ✕(노트북) · 활성 | MAI-Image-2.7 / 2.7-Flash(Preview), Foundry | S | 부분(G03·A01) |
| M-A2 | 원스톱 런칭 키트 | 상품 정보 → 포스터·광고(MAI-Image-2.6/Flash) → 라디오 스팟(MAI-Voice-2.1) → MAI-Transcribe-2로 스팟을 다시 받아써 문구·발음 검수 → 냅킨 스케치를 런칭 페이지로(MAI-Code, GitHub Copilot) | [microsoft-ai-samples › workshops/mai-multimodal-product-launch](https://github.com/microsoft-foundry/microsoft-ai-samples/tree/main/workshops/mai-multimodal-product-launch) · MIT · 2026-11-24 · azd ✕(`infra/setup.sh`) · 활성 | MAI-Image-2.6(GA), MAI-Voice-2.1(Preview), MAI-Transcribe-2, Foundry | M | 부분(I01·A01) |
| M-A3 | 매장 안내방송·오디오 광고 스튜디오 | 행사 정보("오후 3시 정육 타임세일") → 톤별 방송 원고 3안 → 한국어 음성 합성(속도·감정) → 매장·채널별 MP3와 "AI 음성" 고지 | [microsoft-ai-samples › samples/mai-voice-text-to-speech](https://github.com/microsoft-foundry/microsoft-ai-samples/tree/main/samples/mai-voice-text-to-speech), [mai-voice-expressive-multilingual-speech](https://github.com/microsoft-foundry/microsoft-ai-samples/tree/main/samples/mai-voice-expressive-multilingual-speech) · MIT · 2026-11-24 · azd ✕ | MAI-Voice 한국어 음성 또는 Azure Speech DragonHD 한국어 음성([01](01-azure-platform-capabilities.md)), GPT-6.x | S | 신규 |
| M-A4 | 캠페인 스토리보드(2~10컷) | 브리프·상품 사진 → 공통 크리에이티브 방향, 컷별 목적·프롬프트·카피 계획 → 사람이 순서·문구 편집 → 일괄 생성(컷별 진행률·부분 재시도) → AI 품질 분석·메타 태깅. 브랜드 상품 보호 가드레일 포함 | [Azure-Samples/visionary-lab](https://github.com/Azure-Samples/visionary-lab) · MIT · 2026-12-08 · azd O · 활성 | gpt-image-2, FLUX Kontext Pro, GPT 비전, Blob Storage | S | 부분(A01). A01 베이스로도 씀(§3) |
| M-A5 | 광고·라이브 방송 영상 하이라이트 추출 | 방송·광고 영상 → 커스텀 영상 분석기(장면별 상품 특징·조명·색감 설명, 감성 분류) → "상품이 잘 보인 구간" 순위 → 숏폼 클립 후보와 자막 초안 | [azure-ai-content-understanding-python › analyzer_templates](https://github.com/Azure-Samples/azure-ai-content-understanding-python/tree/main/analyzer_templates)(`marketing_video*.json`) · MIT · 2026-10-28 · azd O | Azure Content Understanding(prebuilt-video 기반, KC 없음), GPT-6.x | M | 부분(A02·A03) |
| M-A6 | 상품 오디오 매거진(팟캐스트) | 이번 주 신상품·리뷰 요약 → 2인 대담 원고(출처 대조) → 다중 화자 음성 → 커버 이미지 → 앱에서 재생 | [microsoft-ai-samples › samples/multi-model-podcast-studio](https://github.com/microsoft-foundry/microsoft-ai-samples/tree/main/samples/multi-model-podcast-studio) · MIT · 2026-11-24 · azd ✕ | MAI-Voice-2.1, MAI-Image-2.6, MAI-Transcribe-2, Microsoft-Decision-1, GPT-6 Sol | S | 부분(C07) |
| M-A7 | 장바구니 이탈 복구 캠페인 | 이탈 장바구니 집계(비식별) → 이탈 사유 가설·세그먼트 → 메시지·쿠폰율 시나리오별 예상 전환·마진 → 담당자 승인 → 발송 대상 목록(발송은 하지 않음) | [aibast-agents-library › cart_abandonment_recovery_stack](https://github.com/microsoft/aibast-agents-library/tree/main/agents/@aibast-agents-library/b2c_sales_stacks/cart_abandonment_recovery_stack) · MIT · 2026-12-09 · Copilot Studio 중심(ARM) → Foundry로 재구현 | Fabric, Foundry Agent Service, Code Interpreter, GPT-6.x | M | 부분(A04·F03) |
| M-A8 | 멤버십 이탈 방지·윈백 플래너 | 등급·포인트·구매 데이터 → 이탈 위험 세그먼트와 상위 위험 회원(가명) → 윈백 오퍼 초안·캠페인 계획·예상 효과 → 등급·포인트 정책 개선안 | [aibast › customer_loyalty_rewards_stack](https://github.com/microsoft/aibast-agents-library/tree/main/agents/@aibast-agents-library/b2c_sales_stacks/customer_loyalty_rewards_stack) · MIT; [MACAE › content_packs/retail_customer](https://github.com/microsoft/Multi-Agent-Custom-Automation-Engine-Solution-Accelerator/tree/main/content_packs/retail_customer)(이탈 분석·만족도 설문 데이터) · MIT · 2026-11-25 · azd O | Fabric, Foundry Agent Service, Microsoft-Decision-1.1(GA), GPT-6.x | M | 부분(A04) |
| M-A9 | 영수증 인증 이벤트 자동 검수 | 영수증 사진 → 가맹점·품목·금액·일자 추출 → 행사 조건 판정(대상 SKU·기간·1인 1회) → 지급/반려와 사유 → 같은 영수증 재사용 등 이상 플래그 | [azure-ai-content-understanding-python › analyzer_templates/receipt.json](https://github.com/Azure-Samples/azure-ai-content-understanding-python/tree/main/analyzer_templates) · MIT · azd O; [content-processing-solution-accelerator](https://github.com/microsoft/content-processing-solution-accelerator) · MIT · 2026-12-09 · azd O | Content Understanding(KC 없음), Foundry Agent Service, Cosmos DB | S | 신규 |
| M-A10 | 기획전·이벤트 랜딩 페이지 자동 생성 | 기획전 콘셉트·상품 목록 → 레이아웃 계획 → 히어로 이미지·배너 생성 → 카피 → 반응형 페이지 미리보기 → 반복 수정 | [microsoft/MM-WebAgent](https://github.com/microsoft/MM-WebAgent) · MIT · 2026-05-17 · 연구 코드; M-A2 노트북 04(스토어프런트) | GPT-6.x(계획·코드), gpt-image-2, Static Web Apps | M | 부분(B01) |

### B. 상품·카탈로그 (3)

| ID | 데모 | 화면 (입력 → 처리 → 출력) | 시작 repo · 상태 | Azure 모델·서비스 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| M-B1 | 그림까지 읽는 매뉴얼·카탈로그 Q&A | 설치·사용 설명서 PDF(도면·사진 포함) → 멀티모달 인덱싱 → "벽걸이 브래킷 나사 위치가 어디야?" → 해당 그림을 인용해 답변(고객·판매사원 공용) | [Azure-Samples/azure-ai-search-multimodal-sample](https://github.com/Azure-Samples/azure-ai-search-multimodal-sample) · MIT · 2026-12-08 · azd O; 대안 [azure-open-ai-rag-oyd-text-images](https://github.com/Azure-Samples/azure-open-ai-rag-oyd-text-images) · MIT · 2026-12-04 | Foundry IQ(Azure AI Search) 멀티모달 인덱싱, GPT-6.x 비전, Document Intelligence | S | 부분(D01·E01) |
| M-B2 | PIM 콘텐츠 라이프사이클 에이전트 | 공급사 엑셀·PDF 일괄 투입 → 속성 표준화·누락 검출 → 설명 생성 → 다국어 번역 → 채널별 규정(자사몰·오픈마켓·AI 피드) 점검 → 승인 큐 | 전용 코드 없음 → content-processing 가속기 + MACAE 조합. 레퍼런스: [Inriver 고객 사례](https://www.microsoft.com/en/customers/story/26369-inriver-azure)(2026-04-17, 워크플로 최대 50% 단축, 출시 30% 단축, 컴플라이언스 이슈 21% 감소) | Foundry, Azure OpenAI, Document Intelligence, Translator | M | 부분(B01·B02·A06·H02) |
| M-B3 | 리테일 온톨로지(상품 지식 그래프) | 상품-카테고리-매장-재고-프로모션 관계 정의 → Fabric IQ 온톨로지 → 데이터 에이전트가 의미 기반으로 답("결품 SKU의 대체 상품과 영향 매장은?") | [microsoft/Ontology-Playground](https://github.com/microsoft/Ontology-Playground)(공식 카탈로그 `ecommerce`, `iq-lab-retail` 6단계, `zava-grove-to-shelf`) · MIT · 2026-11-17 · ★3157; [TechLab Fabric IQ](https://github.com/microsoft/TechLab-Building-Intelligent-Solutions-with-Microsoft-Fabric-IQ)(`retail_ontology_package`) · MIT · 2026-05-22 | Fabric IQ ontology, Fabric data agent, Foundry | M | 부분(G01) |

### C. 쇼핑 경험 (11)

| ID | 데모 | 화면 (입력 → 처리 → 출력) | 시작 repo · 상태 | Azure 모델·서비스 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| M-C1 | 방 사진 → 가구 추천 룸 디자이너 | 거실 사진 → 스타일·색·빈 공간 분석 → 6개 카테고리 하이브리드 검색 → 스타일 그래프(함께 구매) 탐색 → 재순위 → 가구 6개와 근거. 확장: 추천 가구를 방에 배치한 합성 이미지 | [Build26-DEM364 Zava Designer Agent](https://github.com/microsoft/Build26-DEM364-simplify-app-dev-with-cloud-native-postgresql-in-azure-horizondb) · MIT · 2026-08-19 · **아카이브**. 공개 데이터셋(Amazon Home & Kitchen 10만 건)은 합성 카탈로그로 교체 | Azure HorizonDB(GA, Ignite 2026: `azure_ai`, DiskANN, Apache AGE), GPT-6.x 비전, (확장) gpt-image-2 | M | 신규 |
| M-C2 | 6단계 세일즈 퍼널 상담 | 인사 → 니즈 파악 → 추천 → 비교·이의 처리 → 클로징 → 전문 상담원 연결. 화면에 현재 단계 표시 | [Azure-Samples/langchain-agent-python](https://github.com/Azure-Samples/langchain-agent-python)(Zava Sales Agent) · Apache-2.0 · 2026-05-07 · azd O | Azure OpenAI Responses API, Container Apps, PostgreSQL+pgvector(카탈로그·CRM용 MCP 서버) | S | 부분(C01) |
| M-C3 | 기억하는 쇼핑 어시스턴트 | 로그인 고객 "지난번 반품한 운동화 말고 다른 거" → 메모리에서 사이즈·선호·반품 이력 회수 → 재고·반품 정책 툴 → 추천. 메모리 패널에서 조회·삭제 | [microsoft-foundry/foundry-agent-service-workshop](https://github.com/microsoft-foundry/foundry-agent-service-workshop) · MIT · 2026-12-08 · `setup-foundry/azure.yaml` · 활성 | Foundry Agent Service(hosted agent, LangGraph), Memory(Preview), Toolbox(MCP), Foundry IQ, App Insights 평가 | S | 부분(C01·D02) |
| M-C4 | F&B·델리 주문 에이전트(채팅·전화) | "매운 거 빼고 2인 세트, 7시 픽업" → 메뉴 MCP 조회 → 옵션 확인·합계 복창 → 주문 생성 → 상태 조회. 같은 MCP를 외부 AI에서도 호출 | [Azure-Samples/mcp-agent-langchainjs](https://github.com/Azure-Samples/mcp-agent-langchainjs) · MIT · 2026-12-07 · azd O; [Build-your-own-pizza-ordering-agent](https://github.com/microsoft/Build-your-own-pizza-ordering-agent)(Ignite 2025 TechLab) · MIT · 2026-05-22; 음성판은 Foundry 템플릿 Restaurant phone order taker | Azure Functions, Foundry Agent Service, Foundry voice agent, Cosmos DB | S | 부분(H01·C04) |
| M-C5 | 자연어 필터 상품 검색 | "3만 원 이하 방수 등산화 270" → 가격·카테고리·사이즈 필터 자동 추출 → 하이브리드 검색 → 결과와 근거 행 | [Azure-Samples/rag-postgres-openai-python](https://github.com/Azure-Samples/rag-postgres-openai-python) · MIT · 2026-11-24 · azd O · ★514 | Azure OpenAI(function calling), PostgreSQL pgvector, Container Apps | S | 부분(C01·C02) |
| M-C6 | 실시간 행동 기반 개인화 오퍼 | POS·앱 이벤트 스트림 → 실시간 대시보드 → 개인화 모델 점수 → Reverse ETL로 Cosmos DB 반영 → 앱에 다음 방문 쿠폰을 바로 노출 | [fabric-real-time-analytics-and-personalization-workshop](https://github.com/AzureCosmosDB/fabric-real-time-analytics-and-personalization-workshop) · MIT · 2025-11-10 · azd ✕; [Fourth Coffee TechLab](https://github.com/microsoft/Analytics-with-Microsoft-Fabric-Data-to-AI-Powered-Insights)(Ignite 2025) · MIT · 2026-05-22 | Fabric Eventstream·Eventhouse, Cosmos DB in Fabric, Fabric 노트북 ML, Warehouse | M | 부분(A04) |
| M-C7 | 매장 실시간 통역 | 태블릿에서 직원(한국어) ↔ 고객(중·일·영) 문장 단위 음성 통역, 자막·지연 시간 표시, 상품 용어집 | [voicelive-samples › javascript/voice-live-interpreter-demo](https://github.com/microsoft-foundry/voicelive-samples/tree/main/javascript/voice-live-interpreter-demo) · MIT(LICENSE 본문) · 2026-12-04; [Azure-Samples/realtime-translation](https://github.com/Azure-Samples/realtime-translation) · MIT · 2026-01-28 | Voice Live API(통역 프롬프트), Translator 용어집 | S | 부분(E03·C06) |
| M-C8 | 식이·알레르기 맞춤 장보기 | 프로필(땅콩 알레르기, 저FODMAP) → 장바구니·메뉴 사진 → 안전/주의/회피 표시와 대체 상품 → 섭취 후 기록 | [Azure/gutwise-mvp](https://github.com/Azure/gutwise-mvp) · MIT · 2026-06-30 · 해커톤형 MVP(패턴만 참고). 성분 데이터는 B03 재사용 | GPT-6.x 비전, Foundry IQ(성분 DB), Memory | M | 부분(B03·C04) |
| M-C9 | 보여주며 묻는 음성 상담 | 고객이 카메라로 상품·매대를 비추며 질문 → 프레임 샘플링(이미지 최대 5장) + 음성 → 상품을 알아보고 비교해 답 | [microsoft/voice-agent › samples/voice_agent_image_input](https://github.com/microsoft/voice-agent/tree/main/samples/voice_agent_image_input) · **MS Cognitive Services SDK 라이선스** · 2026-12-05 | Foundry voice agent(GA), GPT 비전 | S | 부분(C02·E01) |
| M-C10 | 아웃바운드 판매 상담(렌탈·구독) | 수신 동의 고객 목록 → 아웃바운드 통화 → 니즈 확인·상품 제안 → 상담 예약·문자 | Foundry 템플릿 Outbound sales representative([Learn](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-voice-agent?pivots=portal-templates)); 정의 파일 [voice-agent › example26](https://github.com/microsoft/voice-agent/tree/main/samples/example26_outbound_sales_representative) · SDK 라이선스 | Foundry voice agent, Teams Phone/Twilio | S | 부분(C01) |
| M-C11 | 가전 체험존 음성 데모(3D 스마트홈) | "거실 에어컨 24도, 공기청정기 터보" → 음성 에이전트가 허용된 함수만 실행 → 3D 집 화면에서 기기가 반응 | [voice-agent › example38_smart_home_appliance_agent](https://github.com/microsoft/voice-agent/tree/main/samples/example38_smart_home_appliance_agent) · SDK 라이선스 · 2026-12-05 | Foundry voice agent, Voice Live, Node WebSocket relay, Three.js | M | 신규 |

### D. 고객 서비스 (8)

| ID | 데모 | 화면 (입력 → 처리 → 출력) | 시작 repo · 상태 | Azure 모델·서비스 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| M-D1 | CS 티켓 멀티에이전트(이메일·게시판) | 모의 티켓 콘솔에서 티켓 선택 → 분류 → 주문·로그 조사 → KB에서 해결책 → 답변 초안 → 상담원 승인 → Foundry에서 실행 트레이스·고객 메모리 확인 | [ignite26-LTG1185](https://github.com/microsoft/ignite26-LTG1185-build-an-ai-customer-support-agent-with-microsoft-foundry) · MIT · 2026-11-06 · azd O(모의 티켓 시스템 포함) | Foundry Agent Service(멀티에이전트), Foundry IQ, Memory | S | 부분(D01·D03) |
| M-D2 | 풀듀플렉스 멀티모달 음성 CS | 통화 중 파손 사진 업로드 → Decision 모델로 도메인 라우팅·사진 분류 → 주문 변경·반품은 복창 후 확정 → 말 끊기(barge-in) 대응 | [microsoft/multi-modal-customer-service-agent](https://github.com/microsoft/multi-modal-customer-service-agent) · MIT · 2026-12-05 · azd(`voice_agent/app`) · 여행 도메인 → 주문·반품으로 교체 | gpt-live-1(WebRTC), Microsoft-Decision-1.1(GA), gpt-6.2-sol(Responses API), Container Apps, Entra ID, Redis | M | 부분(D01·D02) |
| M-D3 | 배송 지연 선제 안내 | 주문·출고 스냅샷 → 지연 위험 주문 탐지 → 원인별 안내문·보상안 초안 → 승인 → 발송 목록 | [aibast › order-status-communication](https://github.com/microsoft/aibast-agents-library/tree/main/api/versions/catalog/order-status-communication) · MIT · Copilot Studio 중심 → 재구현. 음성판: Foundry 템플릿 Delivery and shipment status(repo 기준, 포털 미확인) | Fabric RTI Activator, Foundry Agent Service, Logic Apps 승인 | S | 신규 |
| M-D4 | 콜 물량 예측 → 상담 인력 계획 | 과거 콜·행사·날씨 → 월·주·일 콜 예측 → 필요 상담원 수 → 에이전트가 근거 설명("11/11 행사로 +38%") | [Azure-Samples/call-center-forecasting-accelerator](https://github.com/Azure-Samples/call-center-forecasting-accelerator) · MIT · 2026-04-21 · README는 azd를 안내하지만 `azure.yaml` 없음 | Azure ML, Functions, GPT-6.x(설명) | M | 신규 |
| M-D5 | CS·판매 롤플레이 코치 | 시나리오 선택(환불 거절, 배송 지연 항의, 화장품 추천) → AI 고객과 실시간 음성 대화 → 루브릭 채점·피드백 → 재연습 | [Azure/live-voice-practice](https://github.com/Azure/live-voice-practice) · MIT · 2026-12-03 · azd O; [Azure-Samples/voicelive-api-salescoach](https://github.com/Azure-Samples/voicelive-api-salescoach) · MIT · 2026-12-03 · azd O; Foundry 템플릿 Corporate training role-play coach | Voice Live, Foundry, GPT-6.x(평가) | S | 신규(03 유스케이스 카드에만 있음) |
| M-D6 | 보증 등록·A/S 사전 점검 | 시리얼 라벨 사진 → 모델·제조일 추출 → 보증 범위·기간 판정 → 등록 기한 알림 → 수리 접수 전 질문(소모품·과실 여부) | [aibast › warranty-registration](https://github.com/microsoft/aibast-agents-library/tree/main/api/versions/catalog/warranty-registration)(장비 딜러 시나리오) · MIT → 재구현. 음성판: Foundry 템플릿 Order status and tracking(보증 클레임 메모 포함) | Content Understanding 또는 GPT 비전, Foundry Agent Service, Cosmos DB | M | 신규 |
| M-D7 | 멤버십·정기구독 해지 응대 | 전화로 "멤버십 해지할게요" → 본인 확인 → 이용 내역 → 일시정지·다운그레이드·혜택 안내 → 해지 처리 내용 복창 | [voice-agent › example46_membership_subscription_support](https://github.com/microsoft/voice-agent/tree/main/samples/example46_membership_subscription_support) · SDK 라이선스 · repo는 Foundry 템플릿이라고 적음(포털 목록 미확인) | Foundry voice agent, 구독 결제 시스템 MCP(처음엔 모의 툴) | S | 신규 |
| M-D8 | 구매 후 전화 설문(VOC) | 배송 완료 고객에게 아웃바운드 → 4문항을 한 문항씩 → 답 복창 → CRM 기록 → G02로 연결 | Foundry 템플릿 Survey and feedback intake([Learn](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-voice-agent?pivots=portal-templates)); 정의 파일 [voice-agent › example31](https://github.com/microsoft/voice-agent/tree/main/samples/example31_survey_feedback_intake) · SDK 라이선스 | Foundry voice agent, Teams Phone/Twilio | S | 부분(G02) |

### E. 매장 운영 (5)

| ID | 데모 | 화면 (입력 → 처리 → 출력) | 시작 repo · 상태 | Azure 모델·서비스 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| M-E1 | 교대 인수인계·출근 캐치업 | 출근 직원 → 지난 근무조 대화·작업 완료·고객 피드백 요약 → 오늘 우선순위 → 점장은 교대 리캡 생성 | 코드 없음. 레퍼런스: Teams Frontline Agent(Public Preview, NRF 2026 부스 시연, [Teams 블로그 2026-01-09](https://techcommunity.microsoft.com/blog/MicrosoftTeamsBlog/smarter-shifts-start-here-reimagining-retail-frontline-experiences/4484184)) → Foundry로 재구현 | Foundry Agent Service, Teams 게시, Foundry IQ(SharePoint) | M | 부분(E01·E04) |
| M-E2 | 매장 설비 고장 → 작업지시 | "3번 냉장 쇼케이스 온도 경보" → 설비 KB 절차 → 부품 재고·위치 → 작업지시 생성·갱신 → 상태판. 툴 호출 활동 패널 표시 | [Azure-Samples/fibey](https://github.com/Azure-Samples/fibey) · MIT · 2026-11-14 · azd O(Build 2026 Toolbox 데모, 광통신 현장 → 매장 설비로 교체); 대안 Fabric Apps(GA) 작업지시 앱 [ignite26-LAB690](https://github.com/microsoft/ignite26-LAB690) · MIT · 2026-12-07 | Foundry Toolbox(MCP 단일 엔드포인트), Agent Framework, Foundry IQ, Container Apps | S | 신규 |
| M-E3 | 콜드체인·설비 실시간 이상 감지 | 냉장·냉동 센서 스트림 → 실시간 대시보드 → 이상 감지 → 원인·조치 제안("문 열림 12분, 상품 이동 필요") → Teams 알림 | [real-time-intelligence-operations-solution-accelerator](https://github.com/microsoft/real-time-intelligence-operations-solution-accelerator) · MIT · 2026-11-20 · azd O; [hve-scenario-zava-cold-chain](https://github.com/microsoft/hve-scenario-zava-cold-chain) · MIT · 2026-11-20(워크숍) | Fabric RTI(Eventstream·Eventhouse·Activator), Fabric data agent, Foundry | M | 신규(03 카드에만 있음) |
| M-E4 | 매장 영상 에이전트(엣지) | 매장 카메라 녹화본 → 엣지에서 객체·동작 인식 → "계산대 대기 5명 초과 시간대", "골든존 체류" 요약 → 인력 재배치 제안 | [Azure-Samples/Video-Agents-Foundry-Solution](https://github.com/Azure-Samples/Video-Agents-Foundry-Solution) · MIT · 2026-12-01 · azd O(45~60분, Video Indexer Arc 확장 사전 승인 필요) | Azure Video Indexer(Arc), Arc-enabled AKS GPU, Foundry Agent Service | L | 부분(E02) |
| M-E5 | 뷰티·서비스 매장 예약 음성 | "토요일 2시 메이크업 상담 되나요?" → 서비스·가격 안내 → 예약 → 문자 리마인더 | Foundry 템플릿 Salon and spa receptionist([Learn](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-voice-agent?pivots=portal-templates)); 정의 파일 [voice-agent › example30](https://github.com/microsoft/voice-agent/tree/main/samples/example30_salon_spa_beauty_receptionist) · SDK 라이선스 | Foundry voice agent, 예약 API(템플릿 기본은 M365 Calendar), Twilio SMS | S | 신규 |

### F. 머천다이징·가격·공급망 (8)

| ID | 데모 | 화면 (입력 → 처리 → 출력) | 시작 repo · 상태 | Azure 모델·서비스 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| M-F1 | 매장 간 재고 재배치 | 매장별 재고·판매 속도 → 체화 재고 식별 → 보낼 매장·받을 매장·수량·운송비 대비 기대 마진 → 검토용 이동 지시안(실제 이동은 하지 않음) | [aibast › inventory-rebalancing](https://github.com/microsoft/aibast-agents-library/tree/main/api/versions/catalog/inventory-rebalancing) · MIT → 재구현. 레퍼런스: NRF 2026 Pegasus 스타트업 YDISTRI([블로그](https://blogs.microsoft.com/bayarea/2026/01/08/powering-the-future-of-retail-three-ai-startups-to-watch-at-nrf-2026/)) | Fabric, Foundry Agent Service + Code Interpreter, GPT-6.x | M | 신규 |
| M-F2 | 재고 소진(클리어런스)·재입고 추천 | 재고·유통기한·판매 추세 → 재입고/유지/클리어런스 분류 → 할인율·묶음 제안 | [microsoft/agentic-ai-lab](https://github.com/microsoft/agentic-ai-lab)(화장품 리테일러 재고 관리 MCP 랩) · MIT · 2025-12-12 · azd ✕ | Foundry Agent Service, MCP | S | 부분(F01·F03) |
| M-F3 | 매장별 구색·진열(플래노그램) 추천 | 매장 속성·판매 → 매장별 SKU 구색 시나리오 → 진열도 초안 → 예상 매출 비교 | 코드 없음. 레퍼런스: NRF 2026 Pegasus Omnistream(위 블로그), MAQ Software Store Associate Assist(마켓플레이스, 미확인) | Fabric, Foundry Agent Service + Code Interpreter, gpt-image-2(진열도 시각화는 참고용) | L | 부분(E02) |
| M-F4 | 공급망 교란 조기 경보 | 뉴스("○○항 파업") → 관계 그래프로 영향받는 협력사·SKU 추적 → 결품 위험과 대체 공급원 → 바이어 알림 | [Azure-Samples/postgres-agentic-advisor](https://github.com/Azure-Samples/postgres-agentic-advisor) · MIT · 2026-08-09 · azd O(금융 도메인: 기업 관계 그래프 + 뉴스 RAG + Mem0 → 공급망으로 교체); 온톨로지 `supply-chain-disruption-risk-propagation`(Ontology-Playground 커뮤니티) | Azure Database for PostgreSQL 또는 HorizonDB(Apache AGE, `azure_ai`), Web IQ(뉴스), Foundry | M | 신규(03 카드에만 있음) |
| M-F5 | 스톡아웃 대응 컨트롤타워 | 결품 경보 → 수요·재고·공급사·물류 에이전트가 병렬 분석 → 긴급 발주·대체·매장 이동안 → AG-UI 컨트롤타워에서 승인 | [Learn-MAF ZavaShop 공급망 워크숍](https://github.com/microsoft/Learn-Microsoft-Agent-Framework-with-Foundry-ZavaShop-Supply-Chain-Workshop) · MIT · 2026-05-27; [AKS-Lab-GitHubCopilot](https://github.com/microsoft/AKS-Lab-GitHubCopilot) · MIT · 2026-11-26 | Agent Framework, Foundry, MCP, AKS/ACA | M | 부분(F01) |
| M-F6 | 시즌 상품 출시 의사결정 + 결정 메모리 | 수요·날씨·캠페인·생산능력 → 설명 가능한 권고 → 마케팅 승인·생산 대응(Teams) → 결정 기록 저장 → 다음 결정에 재사용 | [frontiertour27-BRK390](https://github.com/microsoft/frontiertour27-BRK390-building-ai-applications-with-microsoft-databases-and-fabric) · MIT · 2026-12-08 · Fabric 배포 스크립트(azd ✕) | Fabric(Lakehouse, SQL DB, Eventhouse, Fabric IQ ontology, Direct Lake), data agents, HorizonDB, Cosmos DB | L | 부분(F01·F03) |
| M-F7 | PB 개발: 트렌드 → 디자인 → 테크팩 → 협상 | 트렌드 신호 → 디자인 시안 → 테크팩(치수·원가) → 소싱 요청 → 견적 문서 추출 → 바이어·공급사 에이전트가 한도 안에서 협상 → 사람 최종 승인 | 코드 없음. 레퍼런스: [Fashable 고객 사례](https://www.microsoft.com/en/customers/story/27637-fashable-foundry-agent-service)(2026-11-12, 디자인 반복 약 10배 빨라짐, 샘플 예산 최대 60% 절감, 협상 에이전트 live) | Foundry Agent Service, Foundry IQ, Document Intelligence, Azure OpenAI, MAI 이미지(가상 피팅 검증 중), Functions, Cosmos DB | L | 부분(G03·F04) |
| M-F8 | 식품 원산지·이력 추적 Q&A | 상품 QR → 산지·가공·물류·매장 이력(원장) → "산림 파괴 없는 산지인가?"에 원장과 위성 근거로 답 | [microsoft/foodvibes-ai](https://github.com/microsoft/foodvibes-ai) · MIT · 2026-09-22 · Docker(azd ✕). GenAI Q&A는 직접 붙여야 함 | 불변 원장 DB(README 기준, Azure 서비스명은 미확인), FarmVibes.ai, Foundry Agent Service | L | 신규 |

### G. 리테일미디어·인사이트 (4)

| ID | 데모 | 화면 (입력 → 처리 → 출력) | 시작 repo · 상태 | Azure 모델·서비스 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| M-G1 | 합성 고객 패널 | 신상품 콘셉트·상세페이지 시안·앱 프로토타입 → 페르소나 에이전트 10명이 직접 체험 → 인터뷰·설문 → 공통 니즈·이견·트레이드오프를 원 응답 근거와 함께 정리. 옵션: 실제 고객 음성 인터뷰(Foundry 템플릿 User research interviewer) | [microsoft/Genesia](https://github.com/microsoft/Genesia) · MIT · 2026-12-07 · Python SDK·CLI | Foundry 모델, (프로토타입 체험 시) Browser Automation, Foundry voice agent | S | 신규 |
| M-G2 | 월간 사업 리뷰(MBR) 자동 브리핑 | "11월 MBR 만들어 줘" → 비즈니스 플러그인(지표 정의·보고 규칙·데이터 출처) 적용 → 지표와 문서 근거로 MBR 초안·차트·이슈 | [ignite26-LAB670](https://github.com/microsoft/ignite26-LAB670)(Zava 월간 리뷰) · MIT · 2026-11-16 | Microsoft IQ(Fabric IQ·Foundry IQ·Work IQ), business plugins(Frontier 프로그램) | M | 부분(G01·E04) |
| M-G3 | 신규 출점 입지 분석 | 후보지 3곳 → 주변 POI·경쟁점·날씨 + 내부 매출·유사 점포 → 점수표·근거·리스크 → 지도 | 코드 없음. Web IQ(Places·Weather GA, [Ignite 2026 BoN](https://news.microsoft.com/events/ignite/2026/book-of-news)). 시나리오 참고: Fourth Coffee TechLab의 신규 매장 입지 과제 | Foundry Agent Service + Web IQ, Fabric, Azure Maps | M | 신규 |
| M-G4 | 데이터 에이전트 정확도 평가 | 질문 50개 → 데이터 에이전트 응답 → 보정된 LLM 심판 채점 → 실패 유형 분류 → 지시문·시맨틱 모델 개선 전후 비교 | [microsoft/fabric-data-agent-workshop](https://github.com/microsoft/fabric-data-agent-workshop) · MIT · 2026-12-04 | Fabric data agent, Power BI 시맨틱 모델, Lakehouse, MLflow | S | 부분(G01·I04) |

### H. 에이전틱 커머스 (3)

| ID | 데모 | 화면 (입력 → 처리 → 출력) | 시작 repo · 상태 | Azure 모델·서비스 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| M-H1 | 에이전트 마켓 시뮬레이터 | 바이어 에이전트 N명(예산·선호)과 셀러 에이전트(우리·경쟁사) 설정 → 검색 알고리즘·프로토콜 규칙 선택 → 시뮬레이션 → 선택률·후생·조작 내성 → 우리 셀러 에이전트 전략 비교 | [microsoft/multi-agent-marketplace](https://github.com/microsoft/multi-agent-marketplace)(Magentic Marketplace, Microsoft Research) · MIT · 2026-12-09 · ★203(전신 agentic-economics는 아카이브) | Foundry Models(모델별 비교), Container Apps | M | 부분(H06·H03) |
| M-H2 | 채팅 안 상품 카드·장바구니(MCP Apps) | Copilot·ChatGPT·Teams 채팅에서 상품 검색 → 인터랙티브 카드(이미지·옵션·수량) → 담기 버튼 → 장바구니 MCP | [microsoft/mcp-interactiveUI-samples](https://github.com/microsoft/mcp-interactiveUI-samples)(MCP Apps·OpenAI Apps SDK 패턴, 커머스 예제는 없음) · MIT · 2026-09-02 | Functions 또는 App Service의 MCP 서버, API Management | M | 부분(H01) |
| M-H3 | 사용자 토큰 위임형 에이전트 주문 | 고객 로그인 → 개인 에이전트에 "지난주 원두 재주문" → 백엔드 에이전트에 위임(A2A) → 리소스 서버가 토큰 클레임(범위·금액 한도)으로 허용·거부 → 감사 로그 | [curityio/azd-ai-autonomous-agent](https://github.com/curityio/azd-ai-autonomous-agent)(Curity 파트너 샘플, awesome-azd 등재) · Apache-2.0 · 2026-10-09 · azd O | Azure OpenAI/Foundry, Container Apps, IdP(Curity → Entra ID로 교체 검토) | M | 부분(H05·H06) |

### I. 본사·백오피스 (7)

| ID | 데모 | 화면 (입력 → 처리 → 출력) | 시작 repo · 상태 | Azure 모델·서비스 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| M-I1 | 협력사 문서 자동 검토 → Teams 브리프 | SharePoint에 계약서·제안서·입점 서류 업로드 → 서버리스 에이전트가 위험 조항·누락을 근거 인용으로 검토 → 담당 채널에 브리프 | [Azure-Samples/document-reviewer](https://github.com/Azure-Samples/document-reviewer) · MIT · 2026-10-23 · azd O | Azure Functions(hosted skills), Azure OpenAI, SharePoint, Teams | S | 부분(I03·I02) |
| M-I2 | 경비·구매 요청 정책 심사 | 메일·PDF·사진 등 어떤 형식의 요청이든 → 정책 대조 → 자동 승인·반려·상위 승인 라우팅 → 감사 기록 | [Azure-Samples/hosted-skills-expense-processor](https://github.com/Azure-Samples/hosted-skills-expense-processor) · MIT · 2026-10-23 · azd O | Azure Functions hosted skills, Azure OpenAI, Storage Queue | S | 신규 |
| M-I3 | API 없는 화면 자동 입력(Computer Use) | 발주 확정 엑셀 → 에이전트가 협력사 포털·레거시 ERP 화면에 입력·제출 → 단계별 스크린샷과 사람 확인 | [Azure-Samples/computer-use](https://github.com/Azure-Samples/computer-use) · MIT · 2026-03-19. 레퍼런스: Windows 365 for Agents(기능별 Preview, Ignite 2026 BoN) | Azure OpenAI computer use(KC 없음), Windows 365 for Agents(선택) | M | 부분(F02) |
| M-I4 | 커머스 장애 원인 분석(피크 대응) | "결제 오류율 급증" 경보 → Application Insights·배포 이력 상관 분석 → 원인 가설·완화안 → 리뷰 모드에서 승인 → 티켓 자동 작성 | [microsoft/sre-agent](https://github.com/microsoft/sre-agent) · MIT · 2026-12-08; 랩 [ignite26-LAB720](https://github.com/microsoft/ignite26-LAB720)·PREL38(랩 환경 전제). 레퍼런스: BRK476 Columbia 운영 에이전트(일일 예측 대비 이탈 감지, 2차 출처) | Azure SRE Agent, Application Insights, Azure Monitor | M | 신규 |
| M-I5 | 에이전트 모델 경량화 비교 | 같은 리테일 멀티에이전트를 대형 모델, 파인튜닝·증류 소형 모델, Model Router로 각각 실행 → 정확도·지연·비용 비교 → 라우팅 정책 | [aitour26-BRK443](https://github.com/microsoft/aitour26-BRK443-efficient-model-customization-with-microsoft-foundry)(리테일 멀티에이전트 시나리오) · MIT · 2026-05-15 · **아카이브**; [microsoft-foundry/fine-tuning](https://github.com/microsoft-foundry/fine-tuning) · MIT · 2026-12-03; [Model-Router-Auto-Evaluation](https://github.com/microsoft-foundry/Model-Router-Auto-Evaluation) · MIT · 2026-10-28 | Foundry Fine-tuning(KC 지원), Model Router, Foundry 평가 | M | 부분(I04) |
| M-I6 | 가맹점·B2B 주문서 검증 | 가맹점 발주서(메일·엑셀·팩스 이미지) → 품목·수량 추출 → 최소 주문 단위·단종·이상 수량 검증 → 수정 제안 → ERP 등록 대기 | [aibast › order-entry-validation](https://github.com/microsoft/aibast-agents-library/tree/main/api/versions/catalog/order-entry-validation) · MIT → 재구현; [content-processing-solution-accelerator](https://github.com/microsoft/content-processing-solution-accelerator) · azd O | Content Understanding, Foundry Agent Service, Logic Apps | S | 부분(I03) |
| M-I7 | 공급사 품질 클레임 대응 | 매장 불량 접수(사진) → 클레임 문서화 → 계약 조건 확인 → 공급사 회신·보상 요구 초안 → 진행 추적 | [aibast › supplier_claim_engagement_stack](https://github.com/microsoft/aibast-agents-library/tree/main/agents/@aibast-agents-library/retail_cpg_stacks/supplier_claim_engagement_stack) · MIT → 재구현 | GPT 비전, Foundry IQ(계약), Foundry Agent Service, Logic Apps | M | 부분(I02·D02) |

---

## 2. 영역별 개수

| 영역 | 후보 | 신규 | 부분 | 신규 후보 ID |
|---|---|---|---|---|
| A 마케팅·크리에이티브 | 10 | 2 | 8 | M-A3, M-A9 |
| B 상품·카탈로그 | 3 | 0 | 3 | — |
| C 쇼핑 경험 | 11 | 2 | 9 | M-C1, M-C11 |
| D 고객 서비스 | 8 | 5 | 3 | M-D3, M-D4, M-D5, M-D6, M-D7 |
| E 매장 운영 | 5 | 3 | 2 | M-E2, M-E3, M-E5 |
| F 머천다이징·가격·공급망 | 8 | 3 | 5 | M-F1, M-F4, M-F8 |
| G 리테일미디어·인사이트 | 4 | 2 | 2 | M-G1, M-G3 |
| H 에이전틱 커머스 | 3 | 0 | 3 | — |
| I 본사·백오피스 | 7 | 2 | 5 | M-I2, M-I4 |
| **합계** | **59** | **19** | **40** | |

- 난이도: S 26 · M 28 · L 5.
- 시작 코드가 없어 직접 만들어야 하는 후보: M-B2, M-E1, M-F3, M-F7, M-G3(5개). Copilot Studio 중심 AI BAST 스택을 Foundry로 다시 만들어야 하는 후보: M-A7, M-A8, M-D3, M-D6, M-F1, M-I6, M-I7(7개).

---

## 3. 기존 ID 시작 코드·레퍼런스 보강

기존 42개와 사실상 같은 데모라 후보에서 뺀 Microsoft 샘플이다. 해당 PoC의 베이스 코드나 레퍼런스로 쓴다.

| 기존 ID | Microsoft 시작 코드·레퍼런스 | 상태 | 메모 |
|---|---|---|---|
| A01 | [Azure-Samples/visionary-lab](https://github.com/Azure-Samples/visionary-lab) | MIT · 2026-12-08 · azd O | gpt-image-2·FLUX Kontext Pro 생성·편집, 배치·품질 분석. A01의 1순위 베이스(M-A4와 같은 repo) |
| A02 | [microsoft-foundry/forgebook](https://github.com/microsoft-foundry/forgebook)의 Sora 동영상 생성 REST 레시피 | MIT · 2026-12-09 | 노트북 예제. petender/azd-foundrysora는 Microsoft 트레이너 개인 repo이고 라이선스가 없어 참고만 |
| A03 | [speech-sdk › samples/batch-avatar](https://github.com/Azure-Samples/cognitive-services-speech-sdk/tree/master/samples/batch-avatar)(사전 렌더 영상), [js/browser/avatar](https://github.com/Azure-Samples/cognitive-services-speech-sdk/tree/master/samples/js/browser/avatar)(실시간) | MIT · 2026-11-17 | 사진 1장으로 만드는 Photo Avatar(VASA-1, VASA-2는 Preview·실시간 전용, 512×512). 커스텀 포토 아바타는 사진과 약 1분의 동의 음성이 필요하다([Learn](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/what-is-text-to-speech-avatar)) |
| A05 | [foundry-samples › langgraph/05-workflows](https://github.com/microsoft-foundry/foundry-samples/tree/main/samples/python/hosted-agents/langgraph/responses/05-workflows)(슬로건 작성 → 법무 검토 → 포맷), [07-human-in-the-loop](https://github.com/microsoft-foundry/foundry-samples/tree/main/samples/python/hosted-agents/langgraph/responses/07-human-in-the-loop) | MIT · 2026-12-08 · 샘플별 azd O | 승인·수정·반려 루프. 상업 이미지 평가 기준은 [microsoft/BizGenEval](https://github.com/microsoft/BizGenEval)(MIT, 2026-04-24) 참고 |
| A06 | [Cognitive-Speech-TTS › Blog-Samples/Video_Translation](https://github.com/Azure-Samples/Cognitive-Speech-TTS/tree/master/Blog-Samples/Video_Translation) | SDK 라이선스 · 2026-11-16 | Speech 영상 번역(더빙) 결과 예시 |
| B01·I01 | [MACAE › content_packs/content_gen](https://github.com/microsoft/Multi-Agent-Custom-Automation-Engine-Solution-Accelerator/tree/main/content_packs/content_gen) | MIT · 2026-11-25 · azd O | Retail Marketing Content Generation Team. 이미지 생성 MCP 툴 포함, 기본 모델 gpt-5.4-mini, 샘플 카탈로그는 Contoso Paint. 아카이브된 Content Generation을 대체 |
| B01 | [Azure-Samples/aks-store-demo](https://github.com/Azure-Samples/aks-store-demo) `ai-service` | MIT · 2026-12-06 · azd O | 관리자 화면의 상품 설명·이미지 생성 버튼(경량) |
| B02·E01·C01 | Copilot Studio 관리형 에이전트 Catalog Enrichment, Store Operations, Personalized Shopping | Preview(Microsoft Support 페이지, 검색 요약 기준) | Azure 밖이다. 기능 범위만 참고 |
| C01 | [TechLab Foundry IQ](https://github.com/microsoft/TechLab-Building-Intelligent-Solutions-with-Microsoft-Foundry-IQ)(Zava Retail: Inventory·Store·Sales Associate 에이전트), [TechLab SQL DB in Fabric](https://github.com/microsoft/TechLab-Develop-Scalable-Data-Solutions-with-SQL-Database-in-Microsoft-Fabric)(Contoso 온라인 쇼핑 코파일럿), [dotnet/eShop](https://github.com/dotnet/eShop)(Foundry AI 챗봇 옵션) | MIT · 2026-07-10 / MIT · 2026-07-10 / MIT · 2026-12-07 | 음성 채널은 Foundry 템플릿 E-commerce shopping assistant(repo 기준) |
| C02 | [Azure-Samples/image-search-aisearch](https://github.com/Azure-Samples/image-search-aisearch) | MIT · 2026-12-07 · azd O | Azure AI Vision 멀티모달 임베딩을 쓴다. Image Analysis 4.0 퇴역(2028-09) 대상인지 확인하고 Cohere Embed 교체를 검토 |
| C03 | Fashable(MAI 이미지 모델로 가상 피팅 검증 중) | 고객 사례 2026-11-12 | 레퍼런스만 |
| C04 | [Azure-Samples/Cosmic-Food-RAG-app](https://github.com/Azure-Samples/Cosmic-Food-RAG-app) | MIT · 2026-12-07 · azd O | "고단백 메뉴" 같은 조건으로 메뉴 추천·주문(Azure DocumentDB) |
| C06·E03 | [Cognitive-Speech-TTS › VoiceAgent/create-agent-with-iq-avatar-voice](https://github.com/Azure-Samples/Cognitive-Speech-TTS/tree/master/VoiceAgent/samples/create-agent-with-iq-avatar-voice), [voicelive-samples › voice-live-avatar](https://github.com/microsoft-foundry/voicelive-samples/tree/main/javascript/voice-live-avatar) | SDK 라이선스 · 2026-10-03 / MIT · 2026-12-04 | Foundry 포털에서 지식(Foundry IQ)·HD 음성·아바타를 노코드로 묶는다. 지식 평가 92.41%(237문항). Azure/gpt-rag-avatar는 2026-10-07 retired라 쓰지 않음 |
| D01 | [call-center-voice-agent-accelerator](https://github.com/Azure-Samples/call-center-voice-agent-accelerator), [realtime-call-center-accelerator](https://github.com/Azure-Samples/realtime-call-center-accelerator), [voicelive-samples › csharp/CustomerServiceBot](https://github.com/microsoft-foundry/voicelive-samples/tree/main/csharp/CustomerServiceBot), [voice-live-universal-assistant](https://github.com/microsoft-foundry/voicelive-samples/tree/main/voice-live-universal-assistant), Foundry 템플릿 Order status and tracking | MIT · 2026-12-03 · azd O / MIT · 2026-10-20 · azd O / MIT · 2026-12-04 | CustomerServiceBot은 주문 조회·고객 정보·반품 함수 호출. 템플릿은 반품 티켓·문자·보증 클레임 메모 |
| D02 | [Azure-Samples/gpt-video-analysis-in-a-box](https://github.com/Azure-Samples/gpt-video-analysis-in-a-box) | MIT · 2026-03-27 · azd O | 차량 파손 영상·이미지 분석을 상품 파손으로 바꾼다. GPT-4 Turbo Vision 기반이라 모델 교체 필요 |
| D03 | [Azure-Samples/tayra](https://github.com/Azure-Samples/tayra) | MIT · 2025-12-19 · azd ✕ | 통화 녹음 → 전사 → 규칙·가이드 기준 채점 |
| E02 | MAQ Software Store Associate Assist Agents(플래노그램 준수·매대 점검) | 마켓플레이스, 원문 미열람 | 레퍼런스 후보(미확인) |
| F03 | [amattas/retail-demo](https://github.com/amattas/retail-demo) | MIT · 2026-12-03 · Microsoft 직원 개인 repo | Fabric 리테일 데모: 머천다이징·프로모션 계획·초안 승인 앱, Data Agent 2개, Operations Agent, ML. `full-demo`는 F64 이상 필요 |
| F04 | Fashable | 고객 사례 2026-11-12 | 첫 공개 레퍼런스(협상 에이전트 live) |
| G01 | [fabric-data-agent-workshop](https://github.com/microsoft/fabric-data-agent-workshop), [Ontology-Playground](https://github.com/microsoft/Ontology-Playground), [TechLab Fabric IQ](https://github.com/microsoft/TechLab-Building-Intelligent-Solutions-with-Microsoft-Fabric-IQ) | MIT | 03에 있는 THR987(Fabric data agent + Foundry 매출 하락 조사) 세션과 함께 쓴다 |
| G02 | [frontiertour27-ILL335](https://github.com/microsoft/frontiertour27-ILL335-building-deploying-ai-agents-with-microsoft-foundry), MACAE retail_customer 팩 | MIT · 2026-12-03 · azd O | 소비자 감성 분류 파이프라인. 규제 관련 신호는 사람 검토로 라우팅 |
| H01 | [Azure-Samples/AI-Gateway](https://github.com/Azure-Samples/AI-Gateway) 랩(`mcp-from-api`, `mcp-a2a-agents`, `mcp-client-authorization`, `mcp-prm-oauth`, `token-rate-limiting`), [remote-mcp-apim-functions-python](https://github.com/Azure-Samples/remote-mcp-apim-functions-python) | MIT · 2026-12-06 / MIT · 2026-12-03 · azd O | REST → MCP 변환, OAuth, 호출 한도. petender/demo-mcp-productcatalog(App Service MCP + 상품 카탈로그)는 개인 repo·라이선스 없음 |
| H06 | [microsoft/multi-agent-marketplace](https://github.com/microsoft/multi-agent-marketplace) | MIT · 2026-12-09 | M-H1과 같은 repo |
| I04 | AI-Gateway(`token-metrics-emitting`, `finops-framework`), foundry-agent-service-workshop Lab 02(관측·평가), Model-Router-Auto-Evaluation | MIT | 비용·품질 대시보드 재료 |

---

## 4. 출처별 정리

### 4.1 Microsoft Foundry 음성 에이전트 템플릿

- **위치**: Foundry 포털 → Build > Agents → New agent > With agent template. Voice 태그로 거른다. 템플릿을 고르면 `-preview` 에이전트가 만들어지고 모의 툴로 대화해 볼 수 있다. 연결 방식은 Mock tools, MCP server, Toolbox 중에서 고른다([Learn](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-voice-agent?pivots=portal-templates), 2026-11-26 갱신).
- **상태**: 음성 에이전트는 GA이고 일부 기능은 Preview다. inline subagent를 쓰는 템플릿은 Preview 기능에 의존한다. 전화 연결은 Teams Phone·Twilio(SIP는 Preview, [01](01-azure-platform-capabilities.md)).
- **템플릿 공통 설계**: 인사·본인 확인·본 업무·마무리 단계별로 툴을 제한한다. 보내기·예약·생성 전에는 내용을 복창하고 명시적 동의를 받는다. 툴 결과에 있는 사실만 말하고, 툴이 실패하면 실패했다고 말한다. Zendesk, Salesforce, Microsoft 365 Calendar·Mail, Teams, Twilio SMS와 연동한다.
- **Learn 표 32종 중 리테일 관련**

| 템플릿 | 산업 표기 | 연결 데모 |
|---|---|---|
| Order status and tracking | Customer service, retail | D01, M-D6 |
| Restaurant phone order taker | Food service | M-C4 |
| Salon and spa receptionist | Beauty and wellness | M-E5 |
| Survey and feedback intake | Customer feedback | M-D8 |
| Outbound sales representative | Sales | M-C10 |
| Corporate training role-play coach | Education, corporate training | M-D5 |
| User research interviewer | Research | M-G1 |
| Customer support, Technical support agent | Customer service | D01 |
| Appointment setter, Inbound lead qualifier, Marketing lead capture | Sales | 매장 상담 예약, 렌탈·B2B 리드 |

- **microsoft/voice-agent**(공식 커뮤니티 허브, 2026-12-05, SDK 라이선스): 템플릿과 같은 대화 설계를 담은 `agent.json` 예제가 example48까지 있다. 카메라 입력(M-C9), 3D 스마트홈(M-C11), 비용 어드바이저, 시뮬레이션 평가, SIP·Genesys 연동 예제도 있다. E-commerce shopping assistant, Membership and subscription support, Delivery and shipment status, Restaurant host도 템플릿이라고 적었지만 Learn 표에는 없다.

### 4.2 MAI 모델 샘플

- [microsoft-foundry/microsoft-ai-samples](https://github.com/microsoft-foundry/microsoft-ai-samples)(MIT, 2026-11-24, Microsoft DevRel과 MAI 팀): 샘플 10개, 워크숍 1개, 데이터셋 1개(Contoso Retail: 상품 20개, 매뉴얼, 사진).
- 리테일로 쓸 것: Sketch to campaign(M-A1), Multimodal Product Launch(M-A2, Contoso Outdoors TrailMaster X4 텐트 재출시), Multi-model podcast studio(M-A6), MAI-Voice TTS·expressive multilingual(M-A3), MAI-Transcribe diarization·keyword biasing(M-A2 검수, D03 보조).
- 상태: 워크숍 README 기준 MAI-Image-2.6/Flash는 GA, MAI-Voice-2.1/Flash는 Preview다. MAI-Image-2.7은 Preview다(Ignite 2026 BoN). 텍스트와 음성은 영어 우선이라 한국어는 원어민 검수가 필요하다. 워크숍 기본 리전은 eastus다.
- [microsoft-foundry/forgebook](https://github.com/microsoft-foundry/forgebook)(MIT, 2026-12-09)에 MAI-Image·MAI-Voice·MAI-Transcribe, Sora REST, Foundry IQ, Browser Automation 레시피가 있다.

### 4.3 Voice Live·Speech 아바타 샘플

- [microsoft-foundry/voicelive-samples](https://github.com/microsoft-foundry/voicelive-samples)(LICENSE 본문 MIT, 2026-12-04): CustomerServiceBot(C#), interpreter demo, voice-live-avatar(JS·Python), VoiceRAG assistant(azd), universal assistant(azd). README의 아바타 지원 리전: Southeast Asia, North Europe, West Europe, Sweden Central, South Central US, East US 2, West US 2.
- [Azure-Samples/cognitive-services-speech-sdk](https://github.com/Azure-Samples/cognitive-services-speech-sdk)(MIT): 실시간·배치 아바타 샘플. [Azure-Samples/Cognitive-Speech-TTS](https://github.com/Azure-Samples/Cognitive-Speech-TTS)(SDK 라이선스): Foundry IQ와 아바타를 묶은 음성 에이전트, 영상 번역, doctopodcast.
- 아바타의 언어 지원은 TTS와 같아 한국어를 쓸 수 있다. Azure/gpt-rag-avatar는 2026-10-07 retired다.

### 4.4 Azure 밖 기능 참고 (Copilot Studio·D365·AI BAST)

- **Copilot Studio 관리형 에이전트**: Catalog Enrichment, Store Operations, Personalized Shopping 모두 Preview다(Microsoft Support 페이지, 검색 요약 기준).
- **[microsoft/aibast-agents-library](https://github.com/microsoft/aibast-agents-library)**(MIT, 2026-12-09)
  - retail_cpg 스택 6개: 재고 가시성, 개인화 마케팅, 반품·불만 해결, 매장 직원 코파일럿, 공급사 클레임, 공급망 교란 알림.
  - b2c_sales 스택 3개: 장바구니 이탈 복구, 로열티 리워드, 개인화 쇼핑 어시스턴트.
  - 카탈로그에는 inventory-rebalancing, order-status-communication, warranty-registration, order-entry-validation, next-best-action, customer-sentiment-churn, live-event-launch-planner 등 90여 개가 있다.
  - 대부분 Copilot Studio 중심이라 Foundry로 다시 만든다(M-A7·A8·D3·D6·F1·I6·I7).
- **microsoft/IndustryAgents.PSA.\***: Personalized Shopping Agent UI와 고객 배포 가이드(Power Platform 기반)다. SampleUI 외에 고객사 이름이 붙은 저장소 7개(Canada Goose, Direct Wines, Fortnum & Mason, FramesDirect, Guess, Pet Valu, PSP)가 있고, 모두 아카이브됐다(2025-09~2026-02). 저장소 이름만으로 고객 사례라고 인용하지 않는다.
- **D365 Commerce conversational POS 템플릿**: [microsoft/Dynamics365Commerce.InStore](https://github.com/microsoft/Dynamics365Commerce.InStore)(2026-12-07)에는 에이전트 관련 경로가 없다. 해당 repo는 여전히 찾지 못했다.

### 4.5 Fabric 리테일·데이터 에이전트 데모

- **공식**
  - real-time-intelligence-operations-solution-accelerator(M-E3), fabric-data-agent-workshop(M-G4)
  - TechLab Fabric IQ(리테일 온톨로지 패키지), Ontology-Playground(ecommerce, iq-lab-retail, zava-grove-to-shelf)
  - Cosmos DB in Fabric 개인화 워크숍(M-C6), Fourth Coffee TechLab(Ignite 2025)
  - Ignite 2026 PREL41(Contoso Fresh 데이터 통합, 4시간 랩), LAB690(Contoso DIY 작업지시 앱, Rayfin), THR987(매출 하락 조사)
- **비공식**: [amattas/retail-demo](https://github.com/amattas/retail-demo)(Microsoft 직원 개인 repo, MIT, 2026-12-03). 데이터 생성기, KQL 실시간 쿼리, ML, 온톨로지, Data Agent 2개, Operations Agent, Fabric Apps(머천다이징·프로모션 계획·초안 승인)를 갖췄다. `full-demo`는 F64 이상 용량과 온톨로지·Data Agent 테넌트 설정이 필요하다.
- Retail data solutions in Microsoft Fabric의 현재 상태는 이번에도 확인하지 못했다.

### 4.6 이벤트

| 이벤트 | 확인한 리테일 데모·세션 | 이 문서의 후보 | 출처 |
|---|---|---|---|
| NRF 2026 (2026-01-11~13, 부스 #4503) | 부스 4개 존(AI 쇼핑 여정, 지능형 머천다이징·카탈로그 보강, 공급망 오케스트레이션, AI 인력 지원)은 화면 상세가 공개되지 않았다. Teams Frontline Agent(Q&A, 출근 캐치업, 교대 리캡, Public Preview), Store Operations Agent 템플릿(Public Preview), Windows 365 for Agents(Public Preview)를 "day in the life"로 시연했다. 1/12 정오에 Pegasus 스타트업 3사(Nimble, YDISTRI, Omnistream)가 "Multi-Agentic AI in Retail"을 시연했다. 파트너 부스 Fractal(컨택센터), Tiger Analytics(트렌드 매칭·크리에이티브)는 검색 요약만 봤다 | M-E1, M-F1, M-F3 | [Microsoft Cloud 블로그 2026-01-08](https://www.microsoft.com/en-us/microsoft-cloud/blog/retail-and-consumer-goods/2026/01/08/return-on-intelligence-the-human-edge-in-an-agentic-era/), [Teams 블로그 2026-01-09](https://techcommunity.microsoft.com/blog/MicrosoftTeamsBlog/smarter-shifts-start-here-reimagining-retail-frontline-experiences/4484184), [Bay Area 블로그 2026-01-08](https://blogs.microsoft.com/bayarea/2026/01/08/powering-the-future-of-retail-three-ai-startups-to-watch-at-nrf-2026/) |
| Build 2026 | 리테일 전용 발표가 없다. DEM364 Zava Designer Agent(아카이브), Fibey Toolbox 데모, LAB514 Contoso DIY 홈서비스 작업지시(Fabric Apps, 아카이브), BRK224 PepsiCo(고객 코드 비공개)가 있다. Build26-\* 저장소는 2026-08에 대부분 아카이브됐다 | M-C1, M-E2 | [build-2026-demos](https://github.com/microsoft-foundry/build-2026-demos), [build26-next-steps](https://github.com/microsoft/build26-next-steps)(아카이브) |
| Ignite 2026 (2026-11-17~20) | BRK476은 Columbia Sportswear 패널이고 데모가 없다(2차 출처). LTG1185 CS 에이전트(azd), LAB670 Zava MBR 비즈니스 플러그인, LAB671 Zava 커피 로스터 B2B 영업(Work IQ + D365, M365 영역), PREL41 Contoso Fresh 데이터 통합, LAB690 Contoso DIY 작업지시(Rayfin), LAB720·PREL38 SRE Agent 랩이 있다. microsoft-foundry/ignite-2026-demos에는 리테일 데모가 없다. BoN 상태: Web IQ Commerce private preview, Web IQ(Places·Weather) GA, Azure HorizonDB GA, Fabric Apps GA, MAI-Image-2.7 Preview, Microsoft-Decision-1.1 GA, Microsoft IQ business plugins는 Frontier 프로그램 | M-D1, M-G2, M-E2, M-I4 | [Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news), [BRK476 리캡](https://www.ai-news.cz/en/ignite/brk476/), [ignite-2026-demos](https://github.com/microsoft-foundry/ignite-2026-demos) |
| Frontier Tour 2027 (구 AI Tour 2026–27) | 리소스 센터가 "Microsoft Frontier Tour 2027"로 이름을 바꿨고 세션 저장소는 15개다. 리테일에 가까운 것은 BRK390(시즌 출시 의사결정)과 ILL335(소비자 감성 분석)뿐이다. BRK240은 Caldova를 "Zava의 FY27 후속"인 제약사로 소개한다. 한편 Azure-Samples/caldova-retail(아웃도어 상점, .NET 현대화 부트캠프)은 아카이브됐다 | M-F6, G02 | [aitour27-resource-center](https://github.com/microsoft/aitour27-resource-center) |
| AI Tour 26 (2025–26) | 세션 저장소는 2026-08에 아카이브됐다. Zava 리테일 세션은 WRK540(MCP), BRK445(Zava 스토어 working modes), BRK461(데이터베이스, AgenticShop 링크), BRK462(Fabric), BRK443(리테일 멀티에이전트 모델 커스터마이징)이다 | M-I5 | [aitour26-WRK540](https://github.com/microsoft/aitour26-WRK540-unlock-your-agents-potential-with-model-context-protocol) 등 |
| NRF 2027 (2027-01-10~12, 부스 4503) | Judson Althoff 대담(1/10 9:15), Exhibitor Big Ideas 2회(1/10 11:00, 1/11 11:45). 데모 내용은 미공개다. 검색 요약에 "Fast-forward agentic commerce: When AI agents become the buyer"(1/12) 세션이 나오지만 전시사 페이지에서는 확인하지 못했다 | — | [NRF 2027 전시사 페이지](https://nrfbigshow.nrf.com/company/149824) |

### 4.7 Azure 위 파트너 데모(문서로 확인한 범위)

- **Fashable**(포르투갈 스타트업, Foundry Agent Service, Azure Marketplace): 트렌드 → 디자인 → 테크팩 → 소싱 → A2A 협상. 협상 에이전트 2개가 live, 5개가 pilot이다. MAI 이미지 모델로 가상 피팅을 검증 중이다. → M-F7, F04, C03
- **Inriver**(PIM, Foundry·Azure OpenAI·Document Intelligence): Translate·Generate 에이전트와 콘텐츠 라이프사이클 에이전트. → M-B2
- **Kin + Carta** "Agentic Conversational Product Discovery"(사진 가상 피팅 포함), **MAQ Software** "Store Associate Assist Agents for Retail: 4-Week PoV"(Copilot Studio + Azure AI Foundry, 플래노그램 준수·매대 점검): 마켓플레이스 페이지가 403이라 원문을 보지 못했다(검색 요약만 봤다).
- **Curity**(azd-ai-autonomous-agent): 토큰 기반 A2A·MCP 인가. → M-H3

---

## 5. 아카이브·라이선스·리전 주의

- **아카이브·은퇴**: 베이스로 쓰지 말고 포크해서 갱신한다.
  - microsoft/content-generation-solution-accelerator(2026-09-21, Document-Generation-Solution-Accelerator 이름으로도 리다이렉트) → MACAE content_gen 팩으로 대체
  - microsoft/Document-Knowledge-Mining-Solution-Accelerator, Data-and-Agent-Governance-and-Security-Accelerator(둘 다 2026-09-21)
  - Azure/gpt-rag-avatar(2026-10-07 retired, 후속은 Azure/agent-landing-zone)
  - Build26-\*(2026-08), aitour26-\*(2026-08), Build26-DEM364 Zava Designer
  - microsoft/IndustryAgents.PSA.\*(2025-09~2026-02), Azure/plan-search-chatbot(2026-02-26), Azure-Samples/retail-search-with-ai(2026-02-14), microsoft/aitour-ecommerce-app-with-ai(2026-04-30), Azure-Samples/caldova-retail(2026-10-07), microsoft/agentic-economics(→ multi-agent-marketplace), microsoft/Agents-for-Enhanced-Customer-Care-Solution-Accelerator(2026-06-26), Azure-Samples/Azure-Language-OpenAI-Conversational-Agent-Accelerator(2025-11-14), eShopLite 개별 시나리오 repo(2025-04)
- **라이선스**
  - MIT가 아님: microsoft/voice-agent, Azure-Samples/Cognitive-Speech-TTS(둘 다 "Microsoft Cognitive Services SDK"), microsoft/Dynamics365Commerce.InStore(other).
  - Apache-2.0: Azure-Samples/langchain-agent-python, curityio/azd-ai-autonomous-agent.
  - 라이선스 파일 없음: microsoft/Catalog-Manager-Agent(docx 1개뿐), jkalis-MS/azure-container-apps-multi-agent-workflow(Build26-DEM312 임시 미러), Azure-Samples/voicelive-webapp, petender/\*(개인).
  - GitHub 표시는 "other"지만 본문은 MIT: microsoft-foundry/voicelive-samples.
- **리전(KC)**
  - KC에 없음: gpt-image(M-A4·A10·C1 확장·F3), MAI-Image(M-A1·A2), Content Understanding(M-A5·A9·D6·I6), TTS Avatar, Computer Use(M-I3).
  - KC Voice Live는 cascaded 구성에 Global 처리다(M-C7). gpt-live-1(M-D2)의 KC 가용성은 확인하지 못했다.
  - HorizonDB, Video Indexer Arc, Web IQ Places의 한국 가용성·커버리지는 확인하지 못했다.
- **개인정보·규제**: 데모 범위만 적는다. 해석은 [07](07-market-data-and-use-cases.md)을 따른다.
  - M-E4 매장 영상: 얼굴·인구통계 기능은 끄고 집계만 쓴다. 영상정보처리기기 규정을 검토한다.
  - M-C10·M-D8 아웃바운드 통화: 수신 동의, AI 고지, 녹취 동의.
  - M-D7 해지 응대: 해지를 어렵게 만드는 흐름은 넣지 않는다.
  - M-C8 건강 정보: 민감정보이므로 합성 데이터만 쓰고, 의료 조언이 아님을 고지한다.
  - M-A3·A6 합성 음성: "AI 음성"을 표시한다.

---

## 6. 미확인·주의 사항

1. NRF 2026 부스 데모는 존 이름만 공개됐고 화면 상세가 없다. Fractal·Tiger Analytics 부스 내용은 검색 요약뿐이다.
2. NRF 2027 Microsoft 데모는 미공개다. "Fast-forward agentic commerce" 세션(1/12)은 검색 요약에만 있고 전시사 페이지에는 없다.
3. Ignite 2026 BRK476의 "데모 없음"은 2차 리캡(ai-news.cz) 기준이다. 세션 영상 원문은 보지 못했다.
4. Foundry 음성 템플릿 중 E-commerce shopping assistant, Membership and subscription support, Delivery and shipment status, Restaurant host 등은 microsoft/voice-agent README에만 템플릿으로 나오고 Learn 표(32종)에는 없다. 포털에서 확인해야 한다.
5. Foundry Memory는 Preview다(Learn, 검색 요약 기준). Toolbox의 GA 여부는 확인하지 못했다.
6. Azure SRE Agent 핵심 기능의 GA 여부는 Learn 개요와 BoN 모두 명시하지 않는다. BoN은 새 엔터프라이즈 기능만 Preview로 표기했다.
7. Copilot Studio 관리형 에이전트 3종의 Preview 상태는 Microsoft Support 페이지의 검색 요약 기준이다.
8. MAQ Software·Kin + Carta 마켓플레이스 오퍼는 페이지가 403이라 원문을 보지 못했다.
9. call-center-forecasting-accelerator의 `azd up` 지원: README는 azd를 안내하지만 저장소에 `azure.yaml`이 없다.
10. D365 Commerce conversational POS 템플릿 repo는 여전히 찾지 못했다.
11. Retail data solutions in Microsoft Fabric의 2026년 상태(GA·종료·이관)는 확인하지 못했다.
12. MAI-Image의 한글 렌더링, MAI-Voice-2.1 한국어 음성 품질, gpt-live-1·HorizonDB·Video Indexer Arc의 한국 리전 가용성, Web IQ Places의 한국 POI 커버리지는 실측이 필요하다.
13. foodvibes-ai의 원장 DB가 어떤 Azure 서비스인지 README에 명시돼 있지 않다.
14. amattas/retail-demo, petender/\*, jkalis-MS/\*, michelmsft/GoodFood(드라이브스루 주문 에이전트, 라이선스 없음, 2025-05)는 Microsoft 직원 개인 저장소라 공식 지원이 없다.
15. 난이도는 팀 추정치다. GitHub 메타데이터는 2026-12-09 값이고 수시로 바뀐다.

---

## 7. 출처

웹 페이지(조회일 2026-12-09)

1. Quickstart: Create a voice-based prompt agent (templates) — Microsoft Learn — 2026-11-26 갱신 — https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-voice-agent?pivots=portal-templates
2. Microsoft Ignite 2026 Book of News — Microsoft — 2026-11 — https://news.microsoft.com/events/ignite/2026/book-of-news
3. Return on intelligence: The human edge in an agentic era — Microsoft Cloud Blog — 2026-01-08 — https://www.microsoft.com/en-us/microsoft-cloud/blog/retail-and-consumer-goods/2026/01/08/return-on-intelligence-the-human-edge-in-an-agentic-era/
4. Smarter Shifts Start Here: Reimagining Retail Frontline Experiences — Microsoft Teams Blog — 2026-01-09 — https://techcommunity.microsoft.com/blog/MicrosoftTeamsBlog/smarter-shifts-start-here-reimagining-retail-frontline-experiences/4484184
5. Powering the future of retail: Three AI startups to watch at NRF 2026 — Microsoft Bay Area Blog — 2026-01-08 — https://blogs.microsoft.com/bayarea/2026/01/08/powering-the-future-of-retail-three-ai-startups-to-watch-at-nrf-2026/
6. Microsoft Corporation | NRF 2027 Retail's Big Show Exhibitor — NRF — 2026-12-09 확인 — https://nrfbigshow.nrf.com/company/149824
7. BRK476: Activate your retail intelligence (세션 리캡, 2차) — AI News CZ — 2026-11 — https://www.ai-news.cz/en/ignite/brk476/
8. Fashable takes brands from trend to supplier in weeks using Foundry Agent Service — Microsoft Customer Stories — 2026-11-12 — https://www.microsoft.com/en/customers/story/27637-fashable-foundry-agent-service
9. Inriver transforms product information management with agentic AI on Azure — Microsoft Customer Stories — 2026-04-17 — https://www.microsoft.com/en/customers/story/26369-inriver-azure
10. Text to speech avatar overview — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/what-is-text-to-speech-avatar
11. Overview of Azure SRE Agent — Microsoft Learn — 2026-10-29 갱신 — https://learn.microsoft.com/en-us/azure/sre-agent/overview
12. Build with runtime components in Foundry Agent Service (Memory preview, 검색 요약) — Microsoft Learn — https://learn.microsoft.com/azure/foundry/agents/concepts/runtime-components
13. Use a screen reader to explore and navigate Microsoft Copilot Studio (관리형 에이전트 목록, 검색 요약) — Microsoft Support — https://support.microsoft.com/en-us/accessibility/copilot/use-a-screen-reader-to-explore-and-navigate-microsoft-copilot-studio
14. Awesome AZD 템플릿 갤러리(AI) — Microsoft — templates.json push 2026-12-09 — https://azure.github.io/awesome-azd/templates/?type=ai
15. Fractal at NRF 2026 (검색 요약) — https://fractal.ai/events/nrf-2026/
16. Tiger Analytics at NRF 2026 (검색 요약) — https://www.tigeranalytics.com/event/nrf-2026-nyc/
17. Agentic Conversational Product Discovery (Kin + Carta, 403) — Microsoft Marketplace — https://marketplace.microsoft.com/en-us/product/kincarta1700665955057.conversational_product_discovery
18. Store Associate Assist Agents for Retail: 4-Week PoV (MAQ Software, 403) — Microsoft Marketplace — https://marketplace.microsoft.com/ms-my/product/maqsoftware.store_associate_assist_agents

GitHub 저장소(라이선스 · 최근 push · 상태, 2026-12-09 `gh` 조회)

19. microsoft/voice-agent — MS Cognitive Services SDK · 2026-12-05 · 활성 — https://github.com/microsoft/voice-agent
20. microsoft-foundry/microsoft-ai-samples — MIT · 2026-11-24 · 활성 — https://github.com/microsoft-foundry/microsoft-ai-samples
21. microsoft-foundry/forgebook — MIT · 2026-12-09 · 활성 — https://github.com/microsoft-foundry/forgebook
22. microsoft-foundry/voicelive-samples — MIT(본문) · 2026-12-04 · 활성 — https://github.com/microsoft-foundry/voicelive-samples
23. microsoft-foundry/foundry-agent-service-workshop — MIT · 2026-12-08 · 활성 — https://github.com/microsoft-foundry/foundry-agent-service-workshop
24. microsoft-foundry/foundry-samples — MIT · 2026-12-08 · 활성 — https://github.com/microsoft-foundry/foundry-samples
25. microsoft-foundry/fine-tuning — MIT · 2026-12-03 · 활성 — https://github.com/microsoft-foundry/fine-tuning
26. microsoft-foundry/Model-Router-Auto-Evaluation — MIT · 2026-10-28 · 활성 — https://github.com/microsoft-foundry/Model-Router-Auto-Evaluation
27. microsoft-foundry/build-2026-demos — other · 2026-06-15 · 활성 — https://github.com/microsoft-foundry/build-2026-demos
28. microsoft-foundry/ignite-2026-demos — CC-BY-4.0 · 2026-11-20 · 활성 — https://github.com/microsoft-foundry/ignite-2026-demos
29. Azure-Samples/visionary-lab — MIT · 2026-12-08 · azd · 활성 — https://github.com/Azure-Samples/visionary-lab
30. Azure-Samples/azure-ai-content-understanding-python — MIT · 2026-10-28 · azd · 활성 — https://github.com/Azure-Samples/azure-ai-content-understanding-python
31. microsoft/content-processing-solution-accelerator — MIT · 2026-12-09 · azd · 활성 — https://github.com/microsoft/content-processing-solution-accelerator
32. microsoft/MM-WebAgent — MIT · 2026-05-17 · 활성(연구) — https://github.com/microsoft/MM-WebAgent
33. microsoft/aibast-agents-library — MIT · 2026-12-09 · 활성 — https://github.com/microsoft/aibast-agents-library
34. microsoft/Multi-Agent-Custom-Automation-Engine-Solution-Accelerator — MIT · 2026-11-25 · azd · 활성 — https://github.com/microsoft/Multi-Agent-Custom-Automation-Engine-Solution-Accelerator
35. Azure-Samples/azure-ai-search-multimodal-sample — MIT · 2026-12-08 · azd · 활성 — https://github.com/Azure-Samples/azure-ai-search-multimodal-sample
36. Azure-Samples/azure-open-ai-rag-oyd-text-images — MIT · 2026-12-04 · 활성 — https://github.com/Azure-Samples/azure-open-ai-rag-oyd-text-images
37. microsoft/Ontology-Playground — MIT · 2026-11-17 · 활성 — https://github.com/microsoft/Ontology-Playground
38. microsoft/TechLab-Building-Intelligent-Solutions-with-Microsoft-Fabric-IQ — MIT · 2026-05-22 · 활성 — https://github.com/microsoft/TechLab-Building-Intelligent-Solutions-with-Microsoft-Fabric-IQ
39. microsoft/TechLab-Building-Intelligent-Solutions-with-Microsoft-Foundry-IQ — MIT · 2026-07-10 · 활성 — https://github.com/microsoft/TechLab-Building-Intelligent-Solutions-with-Microsoft-Foundry-IQ
40. microsoft/TechLab-Develop-Scalable-Data-Solutions-with-SQL-Database-in-Microsoft-Fabric — MIT · 2026-07-10 · 활성 — https://github.com/microsoft/TechLab-Develop-Scalable-Data-Solutions-with-SQL-Database-in-Microsoft-Fabric
41. microsoft/Build26-DEM364-simplify-app-dev-with-cloud-native-postgresql-in-azure-horizondb — MIT · 2026-08-19 · 아카이브 — https://github.com/microsoft/Build26-DEM364-simplify-app-dev-with-cloud-native-postgresql-in-azure-horizondb
42. Azure-Samples/langchain-agent-python — Apache-2.0 · 2026-05-07 · azd · 활성 — https://github.com/Azure-Samples/langchain-agent-python
43. Azure-Samples/mcp-agent-langchainjs — MIT · 2026-12-07 · azd · 활성 — https://github.com/Azure-Samples/mcp-agent-langchainjs
44. microsoft/Build-your-own-pizza-ordering-agent — MIT · 2026-05-22 · 활성 — https://github.com/microsoft/Build-your-own-pizza-ordering-agent
45. Azure-Samples/rag-postgres-openai-python — MIT · 2026-11-24 · azd · 활성 — https://github.com/Azure-Samples/rag-postgres-openai-python
46. AzureCosmosDB/fabric-real-time-analytics-and-personalization-workshop — MIT · 2025-11-10 · 활성 — https://github.com/AzureCosmosDB/fabric-real-time-analytics-and-personalization-workshop
47. microsoft/Analytics-with-Microsoft-Fabric-Data-to-AI-Powered-Insights — MIT · 2026-05-22 · 활성 — https://github.com/microsoft/Analytics-with-Microsoft-Fabric-Data-to-AI-Powered-Insights
48. Azure-Samples/realtime-translation — MIT · 2026-01-28 · 활성 — https://github.com/Azure-Samples/realtime-translation
49. Azure/gutwise-mvp — MIT · 2026-06-30 · 활성 — https://github.com/Azure/gutwise-mvp
50. microsoft/ignite26-LTG1185-build-an-ai-customer-support-agent-with-microsoft-foundry — MIT · 2026-11-06 · azd · 활성 — https://github.com/microsoft/ignite26-LTG1185-build-an-ai-customer-support-agent-with-microsoft-foundry
51. microsoft/multi-modal-customer-service-agent — MIT · 2026-12-05 · 활성 — https://github.com/microsoft/multi-modal-customer-service-agent
52. Azure-Samples/call-center-forecasting-accelerator — MIT · 2026-04-21 · 활성 — https://github.com/Azure-Samples/call-center-forecasting-accelerator
53. Azure/live-voice-practice — MIT · 2026-12-03 · azd · 활성 — https://github.com/Azure/live-voice-practice
54. Azure-Samples/voicelive-api-salescoach — MIT · 2026-12-03 · azd · 활성 — https://github.com/Azure-Samples/voicelive-api-salescoach
55. Azure-Samples/fibey — MIT · 2026-11-14 · azd · 활성 — https://github.com/Azure-Samples/fibey
56. microsoft/ignite26-LAB690 — MIT · 2026-12-07 · 활성 — https://github.com/microsoft/ignite26-LAB690
57. microsoft/real-time-intelligence-operations-solution-accelerator — MIT · 2026-11-20 · azd · 활성 — https://github.com/microsoft/real-time-intelligence-operations-solution-accelerator
58. microsoft/hve-scenario-zava-cold-chain — MIT · 2026-11-20 · 활성 — https://github.com/microsoft/hve-scenario-zava-cold-chain
59. Azure-Samples/Video-Agents-Foundry-Solution — MIT · 2026-12-01 · azd · 활성 — https://github.com/Azure-Samples/Video-Agents-Foundry-Solution
60. microsoft/agentic-ai-lab — MIT · 2025-12-12 · 활성 — https://github.com/microsoft/agentic-ai-lab
61. Azure-Samples/postgres-agentic-advisor — MIT · 2026-08-09 · azd · 활성 — https://github.com/Azure-Samples/postgres-agentic-advisor
62. microsoft/Learn-Microsoft-Agent-Framework-with-Foundry-ZavaShop-Supply-Chain-Workshop — MIT · 2026-05-27 · 활성 — https://github.com/microsoft/Learn-Microsoft-Agent-Framework-with-Foundry-ZavaShop-Supply-Chain-Workshop
63. microsoft/AKS-Lab-GitHubCopilot — MIT · 2026-11-26 · 활성 — https://github.com/microsoft/AKS-Lab-GitHubCopilot
64. microsoft/frontiertour27-BRK390-building-ai-applications-with-microsoft-databases-and-fabric — MIT · 2026-12-08 · 활성 — https://github.com/microsoft/frontiertour27-BRK390-building-ai-applications-with-microsoft-databases-and-fabric
65. microsoft/foodvibes-ai — MIT · 2026-09-22 · 활성 — https://github.com/microsoft/foodvibes-ai
66. microsoft/Genesia — MIT · 2026-12-07 · 활성 — https://github.com/microsoft/Genesia
67. microsoft/ignite26-LAB670 — MIT · 2026-11-16 · 활성 — https://github.com/microsoft/ignite26-LAB670
68. microsoft/fabric-data-agent-workshop — MIT · 2026-12-04 · 활성 — https://github.com/microsoft/fabric-data-agent-workshop
69. microsoft/multi-agent-marketplace — MIT · 2026-12-09 · 활성 — https://github.com/microsoft/multi-agent-marketplace
70. microsoft/mcp-interactiveUI-samples — MIT · 2026-09-02 · 활성 — https://github.com/microsoft/mcp-interactiveUI-samples
71. curityio/azd-ai-autonomous-agent — Apache-2.0 · 2026-10-09 · azd · 활성 — https://github.com/curityio/azd-ai-autonomous-agent
72. Azure-Samples/document-reviewer — MIT · 2026-10-23 · azd · 활성 — https://github.com/Azure-Samples/document-reviewer
73. Azure-Samples/hosted-skills-expense-processor — MIT · 2026-10-23 · azd · 활성 — https://github.com/Azure-Samples/hosted-skills-expense-processor
74. Azure-Samples/computer-use — MIT · 2026-03-19 · 활성 — https://github.com/Azure-Samples/computer-use
75. microsoft/sre-agent — MIT · 2026-12-08 · 활성 — https://github.com/microsoft/sre-agent
76. microsoft/ignite26-LAB720 — MIT · 2026-11-23 · 활성 — https://github.com/microsoft/ignite26-LAB720
77. microsoft/aitour26-BRK443-efficient-model-customization-with-microsoft-foundry — MIT · 2026-05-15 · 아카이브 — https://github.com/microsoft/aitour26-BRK443-efficient-model-customization-with-microsoft-foundry
78. Azure-Samples/cognitive-services-speech-sdk — MIT · 2026-11-17 · 활성 — https://github.com/Azure-Samples/cognitive-services-speech-sdk
79. Azure-Samples/Cognitive-Speech-TTS — MS Cognitive Services SDK · 2026-11-16 · 활성 — https://github.com/Azure-Samples/Cognitive-Speech-TTS
80. microsoft/BizGenEval — MIT · 2026-04-24 · 활성 — https://github.com/microsoft/BizGenEval
81. Azure-Samples/aks-store-demo — MIT · 2026-12-06 · azd · 활성 — https://github.com/Azure-Samples/aks-store-demo
82. dotnet/eShop — MIT · 2026-12-07 · 활성 — https://github.com/dotnet/eShop
83. Azure-Samples/image-search-aisearch — MIT · 2026-12-07 · azd · 활성 — https://github.com/Azure-Samples/image-search-aisearch
84. Azure-Samples/Cosmic-Food-RAG-app — MIT · 2026-12-07 · azd · 활성 — https://github.com/Azure-Samples/Cosmic-Food-RAG-app
85. Azure-Samples/call-center-voice-agent-accelerator — MIT · 2026-12-03 · azd · 활성 — https://github.com/Azure-Samples/call-center-voice-agent-accelerator
86. Azure-Samples/realtime-call-center-accelerator — MIT · 2026-10-20 · azd · 활성 — https://github.com/Azure-Samples/realtime-call-center-accelerator
87. Azure-Samples/gpt-video-analysis-in-a-box — MIT · 2026-03-27 · azd · 활성 — https://github.com/Azure-Samples/gpt-video-analysis-in-a-box
88. Azure-Samples/tayra — MIT · 2025-12-19 · 활성 — https://github.com/Azure-Samples/tayra
89. amattas/retail-demo — MIT · 2026-12-03 · 활성(개인) — https://github.com/amattas/retail-demo
90. microsoft/frontiertour27-ILL335-building-deploying-ai-agents-with-microsoft-foundry — MIT · 2026-12-03 · azd · 활성 — https://github.com/microsoft/frontiertour27-ILL335-building-deploying-ai-agents-with-microsoft-foundry
91. Azure-Samples/AI-Gateway — MIT · 2026-12-06 · 활성 — https://github.com/Azure-Samples/AI-Gateway
92. Azure-Samples/remote-mcp-apim-functions-python — MIT · 2026-12-03 · azd · 활성 — https://github.com/Azure-Samples/remote-mcp-apim-functions-python
93. microsoft/aitour27-resource-center — MIT · 2026-10-28 · 활성 — https://github.com/microsoft/aitour27-resource-center
94. microsoft/aitour26-WRK540-unlock-your-agents-potential-with-model-context-protocol — MIT · 2026-08-24 · 아카이브 — https://github.com/microsoft/aitour26-WRK540-unlock-your-agents-potential-with-model-context-protocol
95. microsoft/build26-next-steps — MIT · 2026-09-02 · 아카이브 — https://github.com/microsoft/build26-next-steps
96. microsoft/IndustryAgents.PSA.SampleUI — 라이선스 없음 · 2025-09-08 · 아카이브 — https://github.com/microsoft/IndustryAgents.PSA.SampleUI
97. microsoft/Dynamics365Commerce.InStore — other · 2026-12-07 · 활성 — https://github.com/microsoft/Dynamics365Commerce.InStore
98. Azure/gpt-rag-avatar — MIT · 2026-10-08 · retired(2026-10-07) — https://github.com/Azure/gpt-rag-avatar
99. microsoft/content-generation-solution-accelerator — MIT · 2026-09-21 · 아카이브 — https://github.com/microsoft/content-generation-solution-accelerator
