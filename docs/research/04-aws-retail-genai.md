# 4. AWS 리테일 GenAI (경쟁사): 플랫폼·리테일 솔루션·Amazon.com AI 기능·고객 사례

> 조사일: 2026-12-09 · 범위: AWS GenAI/에이전트 플랫폼(리테일 관점, re:Invent 2026 포함), AWS 리테일 솔루션·가이던스, NRF 2026, Amazon.com 소비자·셀러·광고 AI 기능과 서드파티 AI 에이전트 정책, AWS 리테일 GenAI 고객 사례(글로벌·APAC·한국)
>
> 표기: [n]은 하단 `## 출처` 번호. 상태는 GA / 퍼블릭 프리뷰 / 게이티드(제한) 프리뷰 / 발표만 / 종료(EOL)로 구분. "(2차)"는 2차 인용, "(미확인)"은 원문 미확인, "(검색 요약)"은 원문 본문을 직접 열람하지 못하고 검색 결과 요약으로만 확인한 항목.
> 조사 도중 팀 공용 WebSearch 한도가 소진되어, 이후는 이미 확보한 URL의 직접 열람(WebFetch)으로만 검증했다. 미조사 항목은 `## 미확인·주의 사항`에 적었다.

## 핵심 요약

- **AWS의 2026년 리테일 GenAI 주력 상품은 'Agentic Shopping Assistant(ASA) on AWS'다.** Amazon의 Rufus(현 Alexa for Shopping) 노하우를 묶은 솔루션으로, 아키텍처와 스타터 코드에 GenAI Innovation Center·SI 파트너 지원을 더한 형태다(매니지드 서비스 아님). 2026-05-27 발표됐고 Bedrock + AgentCore + OpenSearch 기반이며 약 60일 구축을 내세운다. 대표 레퍼런스는 Kate Spade AI Gift Concierge(2026-04-13 출시, Claude Haiku 4.5)와 Therabody 'Jason'(2026-10, Shopify 체크아웃 연동, 90일 미만 구축)이다 [29][31][32].
- **re:Invent 2026(11/30–12/4)의 축은 '에이전트 거버넌스·비용·결제'다.** 주요 발표: Amazon Ergo(오픈웨이트 에이전틱 추론 모델, 12/1), AWS Greenlight(자동추론으로 에이전트 규칙 집행, 프리뷰), Amazon Bedrock Gateway·Smart routing(사용자별 지출 한도와 모델 자동 라우팅, 게이티드 프리뷰), AgentCore payments의 에이전틱 커머스 확장(Stripe·PayPal·Amazon Pay, 11/29), Claude Managed Agents for Bedrock(프리뷰). **리테일 전용 신제품은 없었다.** 리테일은 고객 사례(Big C, Central Department Store, The Mall Group, Therabody)와 Industry Zone의 'AI-Powered Bodega'로만 노출됐다 [1][2][3][5][6][28].
- **AWS 자체(1st-party) 시각 생성 모델은 공백 상태다.** Nova Canvas와 Nova Reel은 **2026-09-30 EOL**로, 지금 호출하면 `ResourceNotFoundException`이 난다. 이미지 생성·편집을 하는 Nova 2 Omni는 2025-12 프리뷰 이후 GA가 확인되지 않았고 Bedrock 모델 카탈로그에도 없다. 현재 Bedrock의 이미지·영상 생성은 Stability AI(16종)와 Luma Ray2 같은 서드파티에 기대고 있다. AWS의 Virtual Try-On 가이던스는 2026-12-08 생성본에도 여전히 Nova Canvas 사용으로 적혀 있다 [9][10][11][12][39].
- **모델 선택권 측면에서 AWS도 강해졌다.** OpenAI GPT-5.5/5.4와 Codex가 2026-06-01 Bedrock에서 GA가 됐고, 이후 GPT-6 계열이 카탈로그에 올라왔다. 여기에 Claude 5.x 전 라인업과 Kimi·GLM·Qwen·DeepSeek 등 오픈웨이트 모델이 다수 있다. **'OpenAI 모델은 Azure에서만'이라는 메시지는 더 이상 쓸 수 없다** [11][15][16].
- **Amazon.com의 Rufus는 2026-05-13 Alexa+와 합쳐져 'Alexa for Shopping'이 됐다.** 13개국에서 제공되며 한국은 없다. Amazon 발표로 Rufus는 2025년 이용자 3억 명 이상, 연환산 증분 매출 약 120억 달러를 냈다. 주요 기능: 검색창 질의, AI overviews, 쇼핑 가이드, 1년 가격 이력, 예약 액션·Auto Buy, Buy for Me·Shop Direct(타사 몰 대리 구매), 대화형 장바구니 생성, Lens Live, Hear the Highlights, Help Me Decide, Interests [42][43][44].
- **Amazon은 서드파티 쇼핑 에이전트를 막고 자사 에이전트를 앞세운다.** robots.txt에 ChatGPT-User·GoogleAgent-Shopping·Claude-User·Perplexity-User 등이 명시돼 있고, Meta Muse와 Grok 차단도 보도됐다(둘 다 2차). Perplexity Comet 소송 경과: 2026-03 가처분 인용(2차) → 2026-08-04 제9연방항소법원이 가처분 파기 → 2026-11-30 지방법원이 기각 신청을 일부만 받아들여 소송 계속 [50][51][52].
- **셀러·광고 AI도 '에이전트'로 바뀌었다.** Seller Assistant가 에이전틱으로 업그레이드됐다(2026-09-23: 전 세계 셀러 90% 이상에 배포, 권고 수용률 90% 이상, Amazon Quick 플러그인, Claude 연동 베타). Amazon Ads Agent도 나왔다(2026-09-29: 통합 광고 플랫폼, 대화형 기능, 상품 페이지 기반 TV급 영상 생성, Ads MCP Server, AMC 자연어→SQL) [45][47][48].
- **AWS의 APAC 리테일 레퍼런스가 빠르게 쌓이고 있다.** Big C(태국)는 온라인 쇼핑 어시스턴트로 신선식품 장바구니를 +5–10% 키웠고(추정치), 매장용 Store Assistant(AWS Quick + MCP)로 신선식품 폐기를 3–5% 줄였다. Central Department Store의 'CENTRAL SKIN AI'(Claude on Bedrock)는 2주 만에 구축됐고 추천의 10% 이상이 구매로 이어졌다. The Mall Group의 정책 에이전트(AgentCore + Kiro)는 응답 시간을 30분에서 2분으로 줄였다 [35][36][37].
- **한국의 AWS 리테일 GenAI 사례**: 롯데백화점 '더스틴'(Bedrock·OpenSearch·DynamoDB·Guardrails, AWS 블로그 제목상 Strands Agents), 동원F&B 동원몰 AI 쇼핑 어시스턴트(AgentCore, 6주), GS리테일 전사 AI Gateway(Bedrock), 아모레퍼시픽 표시사항 검수 'AI Blink'(Claude on Bedrock, 30분→3.5분). 쿠팡은 자체 AI 인프라('AI 팩토리')를 짓는 쪽이며 AWS GenAI 사례는 확인되지 않았다 [54][57][59][61][66].
- **한국 리전 제약은 Azure가 파고들 만한 지점(후보)이다.** 서울 리전에서 AgentCore 핵심 구성요소(Runtime·Memory·Gateway·Identity·Policy·Evaluations)는 되지만 **AgentCore payments(에이전틱 커머스 포함)는 안 된다.** Nova 2 Lite·Claude Sonnet 5.5·Haiku 5.5·Ergo는 서울에서 **Global cross-Region 추론으로만** 표기돼 있다(Opus 5.5는 In-Region 가능). Nova 2.5 Sonic은 서울에서 제공되지 않는다 [8][18][19].

---

## 1. AWS GenAI 플랫폼 (리테일 관점)

### 1.1 re:Invent 2026 주요 발표 (2026-11-30 ~ 12-04, 라스베이거스)

| 발표 | 내용 | 상태·날짜 | 리테일 관련성 | 출처 |
|---|---|---|---|---|
| **Amazon Ergo** (카탈로그명 Amazon Ergo-1.0) | Amazon Frontier Model Research가 만든 에이전틱 추론 모델(소프트웨어 엔지니어링·에이전트 워크플로용). 오픈웨이트로 공개 예정이며 Bedrock 카탈로그에 등재됐고 Kiro에서도 쓸 수 있다. Amazon 자체 벤치마크로 DeepSWE 74.2점(Kimi K3.1 Pro 77.9에 이어 2위)이며 "미국 오픈웨이트 모델 1위"라고 주장한다. 파라미터 수·라이선스·토큰 가격은 공개되지 않았다 | 2026-12-01 발표·이용 가능 | 직접적인 리테일 기능은 아님. 저비용 에이전트 백엔드·개발 생산성(I)용 | [1][2][11] |
| **AWS Greenlight** | 자연어로 쓴 규칙을 수학적으로 검증되는 결정론적 제약으로 바꾸고, 에이전트의 추론 루프 바깥(Strands Box 샌드박스)에서 집행한다. Kiro power와 Claude Code·Codex 플러그인으로 제공된다. 사례: Delta, Salesforce(Agentforce), ServiceNow, Paylocity, Datadog | 프리뷰, 2026-12-01 | 환불·할인·가격 정책 위반을 막는 리테일 에이전트 가드레일로 쓸 수 있음(추정. 원문에 리테일 예시 없음) | [5] |
| **Amazon Bedrock Gateway** | 사용자·그룹·IAM 역할별 달러 지출 한도를 걸고, 한도에 닿으면 모델 호출 전에 막는다. 변경 내역은 CloudTrail에 남고 멀티 계정과 Bedrock 외부 모델도 지원한다 | 게이티드 프리뷰, 2026-12-01 | 전사 GenAI 비용 통제(I). GS리테일처럼 AI Gateway를 직접 만들던 수요를 흡수하려는 제품 | [6] |
| **Smart routing** (Bedrock) | 모델 패밀리 안에서 요청마다 모델을 자동 선택한다(Anthropic·OpenAI 지원). 초기 결과로 추론비 40–50% 절감을 주장 | 게이티드 프리뷰, 2026-12-01 | 고객센터·쇼핑봇처럼 트래픽이 많은 서비스의 비용 절감 | [6] |
| **AgentCore payments – agentic e-commerce** | 쇼핑 에이전트에 체크아웃을 붙인다(Stripe·PayPal·Amazon Pay). 구매자가 **정확한 품목과 총액을 승인**하면 에이전트가 고칠 수 없는 **서명된 승인 기록**이 남는다. 가맹점은 AgentCore policy로 **지출 한도**를 정한다. 카드·지갑 정보는 PSP의 보안 폼에서만 입력돼 에이전트에 노출되지 않는다. 즉시 매입과 사후 매입(예약판매) 모두 지원하며, 가맹점이 MoR(판매 책임 주체) 지위와 기존 사기 방지·분쟁 처리를 유지한다. 리전: us-east-1/2, us-west-2, eu-west-1, eu-west-3 | 2026-11-29 발표. What's New 본문에는 상태 표기가 없고 re:Invent 요약 페이지는 '프리뷰'로 표기 | H 에이전틱 커머스의 핵심. ACP·AP2·UCP 프로토콜은 원문에 언급 없음 | [1][3][18] |
| AgentCore payments (최초 출시) | Coinbase·Stripe와 함께, 에이전트가 API·MCP 서버·웹 콘텐츠 비용을 결제 | 프리뷰, 2026-05-07(검색 요약) | 에이전트 간 마이크로결제 | [4] |
| **Claude Managed Agents for Amazon Bedrock** / **Bedrock Managed Agents for OpenAI** | Anthropic·OpenAI의 에이전트 하네스를 AWS 인프라 위에서 제공 | 둘 다 프리뷰(Claude는 2026-12) | 빠른 에이전트 PoC | [1][16] |
| **AWS Context** | 조직 데이터와 비즈니스 용어의 관계 그래프를 만들어 에이전트가 질의하게 한다 | GA(그래프 생성 무료), 2026-12-01 | 본사 데이터 에이전트·NL2SQL(G)의 기반 | [1] |
| **AWS Quick** 업데이트 | Quick Docs(2026-12 프리뷰), Quick Sheets·Slides(2027-01 프리뷰), 산업 카탈로그(프리뷰: 자동차·금융·법무·생명과학·석유가스·전력·통신. **리테일/CPG 없음**), Kiro 연동·음성 모드(프리뷰). 고객: 3M, BMW, Hyundai, Mondelez 등 | 혼재, 2026-11-29~30 | 매장·본사 직원 생산성(E, I). Big C Store Assistant가 Quick 기반 | [20][21] |
| **Amazon Connect** 에이전틱 AI (AWS 자료는 'Amazon Connect Customer'로 표기) | Predictive insights(서비스 의도 식별 정확도 90% 이상 주장), Resolutions(환불 같은 백오피스 단계까지 처리하고 승인 한도를 넘으면 사람이 개입), Manager Assist, AI 에이전트별 평가·자율성 설정. 고객: Affirm, Flybuys | 2026-11-30 발표. 일부 GA(Manager assist 등), 나머지는 상태 미기재 | D 고객 서비스 | [1][22] |
| Industry Zone **'AI-Powered Bodega'** (리테일) | re:Invent 2026 Industry Zone의 리테일 체험관(금융 'Agentic Bank', 게임 'Agentic Arcade'와 함께). 어떤 서비스로 구성됐는지는 공개되지 않았다. Expo에는 'AI 에이전트로 스토어프런트·상품·광고 캠페인을 만들어 창업하기' 데모가 있었다 | 행사 체험(제품 아님) | 데모 기획 참고용 | [28] |

> 리테일 관련 re:Invent 고객 발표: Big C(11/30), The Mall Group(12/1), Central Department Store(12/2), Therabody(10월 발표, Customer Showcase 참가)이며 상세는 §6에 정리했다. 참고로 Marriott 'Ask Bonvoy'(Bedrock)와 Wingstop은 리테일 인접 업종이다 [1][28].

### 1.2 Bedrock 모델 (2026-12 기준)

| 모델 | 리테일 활용 | 상태·날짜 | 출처 |
|---|---|---|---|
| Amazon **Nova 2 Lite** | 저비용 추론·에이전트(Nova Act의 기반 모델) | 이용 가능(카탈로그 등재). 서울은 Global cross-Region만 | [7][11][19] |
| Amazon **Nova 2 Sonic** | 음성 대 음성(S2S) 대화형 상담 | GA 2025-12-02(검색 요약) | [68] |
| Amazon **Nova 2.5 Sonic** | 음성 CS 에이전트. 원문 예시는 '주문 조회 → 반품 자격 확인 → 반품 개시'를 한 대화 안에서 처리. 추론·지시 이행·툴 호출 정확도 개선, 7개 언어 지원(언어 목록 미기재로 한국어 지원 미확인) | **GA 2026-10-05**. 리전: us-east-1, us-west-2, eu-north-1, ap-northeast-1(서울 없음) | [8] |
| Amazon **Nova 2 Pro / Nova 2 Omni** | Omni는 멀티모달 입력에 이미지 생성과 자연어 편집까지 지원 | 2025-12-02 프리뷰(Nova Forge 고객 얼리 액세스). **GA 미확인**, Bedrock 카탈로그에 없음 | [12][11] |
| Amazon **Nova Canvas / Nova Reel** | (과거) 이미지 생성·VTO / 텍스트·이미지→영상 | **종료(EOL) 2026-09-30.** 레거시 진입은 2026-03-30(검색 요약) | [9][10] |
| Amazon Nova Multimodal Embeddings / Titan Multimodal Embeddings G1 | 이미지+텍스트 멀티모달 상품 검색 | 카탈로그 등재. 서울 표기 없음 | [11][19] |
| **Amazon Nova Act** | 브라우저 UI 자동화 에이전트(웹 QA, 폼 입력, 데이터 추출, 체크아웃·예약 플로). 커스텀 Nova 2 Lite 기반이며 AgentCore로 배포한다. 고객: Hertz(수주 걸리던 QA를 수시간으로), Leo Commerce(e-commerce 테스트 시나리오 작성을 수주에서 수분으로). NRF 2026에서는 Alexa+가 Taskrabbit 웹을 조작하는 데 쓰였다 | GA(Nova Act 페이지의 블로그 URL 기준, 날짜 미확인) | [13][14][25] |
| Amazon **Nova Forge** | Nova를 기반으로 자체 프런티어 모델을 구축(학습 초기 단계에 자사 데이터 투입) | 2025-12-02 발표, 상태 미기재 | [13] |
| Anthropic **Claude** 5.x(Opus/Sonnet/Haiku 5.5, Fable·Mythos 등), 4.x | 쇼핑 어시스턴트(Kate Spade·Therabody는 Claude Haiku 4.5), 이미지 분석(Central), 문서 검수(아모레퍼시픽) | 카탈로그 등재. 서울: Opus 5.5는 In-Region 가능, Sonnet 5.5·Haiku 5.5는 Global만(부분 열람) | [11][19] |
| **OpenAI** GPT-5.5/5.4 + Codex, GPT-6 계열(GPT-6.2 Astra/Sol, GPT-6 Luna 등), gpt-oss | 범용 | GPT-5.5/5.4는 **2026-06-01 GA**(가격은 OpenAI 직접 판매와 같고 AWS 약정 소진에 반영). GPT-6 계열은 카탈로그에 있으나 GA 날짜 미확인 | [11][15] |
| **Stability AI** 16종(Stable Image Ultra/Core, SD 3.5 Large, Inpaint/Outpaint, Remove Background, Search and Replace/Recolor, Style Transfer, Upscale 등) | 상품 이미지 편집, 배경 제거, 라이프스타일 컷 | 카탈로그 등재 | [11] |
| **Luma AI Ray2** | 텍스트·이미지→영상 | 카탈로그 등재 | [11] |
| **TwelveLabs** Pegasus 1.2/1.5, Marengo Embed 2.7/3.0 | 영상 이해·검색(라이브커머스·광고 영상 하이라이트) | 카탈로그 등재 | [11] |
| 기타 | Gemma 4, Llama 3.x/4, Mistral Large 3·Pixtral, Kimi K3/K3.1, Qwen3, DeepSeek V3.2, GLM 5.x, MiniMax M2.5, Nemotron 3, Writer Palmyra, xAI Grok 4.x, Cohere Embed v4·Rerank 3.5 | 카탈로그 등재 | [11] |

### 1.3 에이전트·데이터·거버넌스 빌딩블록

| 서비스 | 리테일 활용 | 상태·날짜 | 출처 |
|---|---|---|---|
| **Amazon Bedrock AgentCore** (Runtime, Memory, Gateway, Identity, Built-in tools(Browser·Code Interpreter), Observability, Evaluations, Policy, optimization, payments) | ASA, Kate Spade, Big C, The Mall Group, 동원몰의 실행 기반 | 핵심 구성요소 이용 가능. **Policy GA 2026-03-03**(서울 포함 13개 리전, 자연어 정책을 Cedar로 변환해 Gateway에서 툴 호출을 가로채 평가). Evaluations GA 2026-03-31(검색 요약). **서울**: Runtime·Memory·Gateway·Identity·Built-in tools·Observability·Policy·Evaluations 지원. payments·Agent Registry·Web Search tool 미지원 | [17][18] |
| Bedrock Knowledge Bases, **Guardrails**(Automated Reasoning checks), **Data Automation**, Prompt caching, Batch, AI spend attribution, Zero-operator access(ZOA) | RAG, 부적절 응답 차단(Central·롯데), 문서·이미지 처리 | 제품 페이지 등재(GA) | [16] |
| **Strands Agents** (오픈소스 SDK) | 롯데백화점 AI 컨시어지(AWS 블로그 제목 기준), Strands Bidi Agents(음성, Nova 2.5 Sonic 연계), Strands Box(Greenlight 샌드박스) | 오픈소스(버전·날짜 미확인) | [5][8][55] |
| Amazon OpenSearch Service | ASA·롯데·동원의 검색·벡터 검색 | GA | [29][54] |
| **AWS Quick** (Amazon 자료에서 'Amazon Quick'과 혼용) | 매장 관리자 에이전트(Big C), 셀러용 Selling Partner 플러그인 | 일부 프리뷰(§1.1) | [20][35][45] |
| **Kiro** | 사양→설계→구현·테스트 자동화(The Mall Group) | 이용 가능 | [37] |
| **Amazon Personalize** | 추천 엔진. GenAI는 'Bedrock 연계(세그먼트·콘텐츠 변형)' 언급뿐이며 2026년 신규 GenAI 기능은 확인되지 않음 | GA(활성, 종료 공지 없음) | [23] |
| Bedrock 고객 규모 | 2026-10 기준 활성 고객 30만 이상(전년 대비 2.5배), 2026년 고객 지출 10배 이상 성장(Amazon 발표). 제품 페이지 표기는 "20만+ 조직", Q4 2025 실적 자료는 "10만+ 기업"으로 기준이 서로 다름 | — | [6][16][43] |

---

## 2. AWS 리테일 전용 솔루션·가이던스·행사

### 2.1 솔루션·가이던스

| 솔루션 | 내용 | 상태·날짜 | 출처 |
|---|---|---|---|
| **Agentic Shopping Assistant (ASA) on AWS** | Amazon 쇼핑 어시스턴트의 아키텍처·스타터 코드·전문가 가이드를 패키징했다. 리테일러별 카탈로그·고객·브랜드 보이스에 맞춰 커스터마이즈하며 Bedrock + AgentCore + OpenSearch를 쓴다. GenAI Innovation Center와 SI 파트너가 구축을 지원하고 AWS Marketplace 리스팅 링크가 있다. 약 60일 구축. Amazon 인용 수치: 대화형 쇼핑 세션의 전환율이 키워드 검색의 3.5배, 쇼핑객의 53%가 선물 구매 때 스트레스를 느낌 | 2026-05-27 발표. **솔루션(매니지드 서비스 아님)**, 가격 미공개 | [29][31] |
| ASA 신규 기능 7종 | 블로그 제목만 확인. 크로스 세션 쇼퍼 메모리가 포함됐다는 것은 검색 요약 기준이며, 나머지 기능은 본문을 열람하지 못해 미확인 | 날짜 미확인 | [30] |
| Guidance for **Generating Product Descriptions** with Amazon Bedrock | Rekognition으로 객체를 인식하고 Bedrock LLM(예시는 Titan)으로 상품 설명을 새로 쓰거나 보강한다. 사이트 스타일 가이드를 반영하며 GitHub 샘플이 있다 | 가이던스(샘플 코드). 예시 모델이 구형 | [38] |
| Guidance for **Virtual Try-On** on AWS | S3·SQS·Lambda·DynamoDB·Step Functions·API Gateway(WebSocket)에 Bedrock **Nova Canvas**를 붙인 구조 | 2026-12-08 생성본에도 Nova Canvas가 적혀 있음 → **EOL 모델에 의존하므로 그대로는 배포 불가(추정)** | [39][9] |
| Guidance for **Generative AI Shopping Assistants** Using Amazon Bedrock Agents | 개인화 추천, 대화형 상품 탐색, 지능형 검색 | 가이던스(날짜 미확인) | [40] |
| Guidance for **Retail Hyper Personalization** on AWS | 추천, 생성 콘텐츠, 대화형 어시스턴트를 결합 | 가이던스(날짜 미확인) | [41] |
| AWS for Retail 솔루션 영역 | Customer engagement & marketing / Digital commerce / Data & intelligence / Supply chain / Merchandising & planning / Smart stores. Retail Competency 파트너 160곳 이상(NRF 페이지 표기는 리테일·CPG 파트너 200곳 이상) | — | [24][25] |
| Amazon Retail Ad Service | Amazon 리테일 미디어 광고 기술을 다른 리테일러에 제공하는 서비스로 보인다(추정). NRF 2026에서 Macy's와 'Democratizing Retail Media' 세션 진행 | 상태 미확인 | [25] |
| Just Walk Out | 무인 결제 매장 기술. NRF 2026 시연과 시어터 세션 | — | [25] |

### 2.2 NRF 2026 (2026-01-11~13, 뉴욕 Javits Center, 부스 #4438)

- **피처드 세션**: AWS × PepsiCo, 'AI-Driven Transformation from Customer Service to Supply Chain Innovation' [25].
- **Big Ideas 세션**: Taskrabbit × Alexa+(NovaAct와 Alexa+ WebAction SDK로 Taskrabbit 웹 예약 연동), Deckers·Tapestry·Nestlé Purina('From Design to Customer Satisfaction'), Macy's × Amazon Retail Ad Service, adidas(풋웨어 풀필먼트 표준), Dine Brands [25].
- **부스 시어터**: Stripe('agentic commerce with AWS and Stripe'), 'MCP servers for AI shopping agents', Pattern과의 'GEO scorecard', Threedium(3D agentic economy), Bynder(AI DAM), Treasure Data, Last Yard(가격·프로모션), Forter × Aritzia(리테일 어뷰즈), NLX(콜센터), Amazon Transparency(GS1 Sunrise 2027), Amazon Q, Amazon Nova·Nova 2 멀티모달, AI-DLC [25].
- **부스 데모**: 4개 축(공급망·운영 / 옴니채널 커머스 / 상품 혁신·머천다이징 / 마케팅·광고) [25]. 'The Luggage Lab'은 AgentCore가 오케스트레이션하고 Nova Canvas가 디자인을 생성해, 신제품 리서치→디자인→생산 준비까지 가는 데모다(LinkedIn 게시물 기반, 2차) [27]. 이 밖에 Bedrock 대화형 커머스, Nova Canvas 가상 피팅, Just Walk Out 데모가 있었다(AWS 블로그 프리뷰의 검색 요약) [26].
- **시사점**: NRF 2026 데모의 이미지 생성 축이던 Nova Canvas는 9개월 뒤 EOL됐다. AWS가 현재 시각 GenAI 데모를 어떻게 다시 구성했는지는 확인하지 못했다.

---

## 3. Amazon.com 소비자 AI 기능 (경쟁 참고 및 데모 영감용)

| 기능 | 내용 | 출시·상태 | Amazon 발표 수치 | 출처 |
|---|---|---|---|---|
| **Alexa for Shopping** (구 Rufus) | Rufus와 Alexa+를 합친 쇼핑 에이전트. 앱·웹의 전용 채팅창과 **메인 검색창**, Echo Show, Alexa 앱·Alexa.com에서 대화와 선호를 공유한다. 쇼핑 외 작업은 Alexa+로 넘긴다 | 2026-05-13 발표, 2026-11-13 해외 확대 반영. **13개국**(미·영·독·프·이·스·캐·일·인도·브라질·멕시코·오스트리아·호주) 정식 제공, UAE·튀르키예 베타. 로그인 사용자 무료. **한국 없음** | — | [42] |
| Rufus 성과 | — | — | 2025년 이용 고객 3억 명 이상, **연환산 증분 매출 약 120억 달러**(Q4 2025 실적, 2026-02-05). 2025-11 기준 고객 2.5억 명 이상, MAU +140%, 상호작용 +210%, 이용자 전환 가능성 60% 이상 높음 | [43][44] |
| AI overviews | 검색 결과와 PDP 상단에 AI 요약 | 2026, 미국 전체로 확대 중 | — | [42] |
| Shopping guides | 큰 구매나 처음 보는 카테고리용 맞춤 가이드(Amazon 상품과 웹 상품을 함께 비교) | 2025년 출시, 2026년 개인화 | — | [42][44] |
| 상품 비교 | 검색 결과에서 여러 상품을 골라 기능·가격·리뷰를 나란히 비교 | 2026 | — | [42] |
| Price history | 최대 1년 가격 이력 | 2026 | 수억 개 상품 | [42] |
| Scheduled actions / **Auto Buy** / Price alerts | 반복·1회·조건부 액션(월간 재구매, 신제품 알림, 목표가 도달 시 구매). 최종 결제는 사용자가 확인 | 2025~2026 | — | [42][44] |
| **Buy for Me** / Shop Direct | Amazon에 없는 상품을 타사 브랜드 사이트에서 대신 구매(기본 주소와 카드 사용) | 2025 베타 → 2026 | 대상 상품 6.5만 → 50만 개 이상(2025-11). "타 온라인몰의 수천만 개 상품"(Q4 2025) | [42][43][44] |
| 장바구니 생성 | 과거 주문이나 대화 요청으로 카트를 꾸린 뒤 탭 한 번으로 결제 | 2026 | — | [42] |
| **Lens Live** | 카메라 화면에서 실시간으로 비슷한 상품과 정보를 보여 줌 | 2025 | Lens 참여 +13%, 사진 검색 2023년 대비 2배 이상 | [44] |
| **Help Me Decide** | 고민 중인 비슷한 상품들 가운데 하나를 근거와 함께 추천 | 2025 | — | [44] |
| **Hear the Highlights** | 상품 정보·리뷰·웹 정보를 대화형 오디오로 요약 | 2025 | 수백만 개 상품, 누적 700만 분 이상 청취 | [44] |
| Review highlights | AI가 리뷰 감성을 요약하고 새 리뷰에 맞춰 갱신 | GA | 주간 노출 수억 회, 참여 +100% YoY | [44] |
| **Interests** | 관심사를 자연어로 등록하면 신상품·재입고·딜 알림 | 2025 | 생성자의 약 20%가 추천 상품을 장바구니에 담음 | [44] |
| Alexa+ 쇼핑 | 음성·터치 쇼핑 | Alexa+는 미국에서 월 19.99달러, Prime 회원 무료 | 기기 내 구매가 클래식 Alexa 대비 3배 | [43][44] |
| 개인화 사이즈 추천 | 의류·신발 | — | 월 수십억 건 | [44] |
| Branded Conversations (광고 상품) | 브랜드가 Alexa for Shopping 대화에 쓰일 상품 정보를 직접 제공 | 2026-09 발표, 상태 미기재 | — | [48] |

## 4. Amazon 셀러·광고 AI

| 기능 | 내용 | 출시·상태 | 수치 | 출처 |
|---|---|---|---|---|
| **Seller Assistant** (기원은 Project Amelia) — 에이전틱 업그레이드 | 셀러 허락하에 추론·계획·실행. Seller Central·Quick·Claude를 오가며 가격 패턴·재고 주기·성장 목표를 기억한다. 셀러가 로그아웃해도 돌아가는 상시 워크플로(계정 건강, 주문 요약, 가격 추세, 상품 확장 템플릿)가 있고, 워크플로마다 '권고만' 또는 '실행'을 고를 수 있으며 실행 전 승인과 전체 로그가 남는다. 재고 임계치·재입고 모니터링, 광고 기회 발굴·캠페인 진단, 리스팅 개선도 한다 | 2026-09-23. 전 세계 셀러 대상. **Selling Partner 플러그인은 Amazon Quick에 먼저 출시**, Claude 연동은 미국 스토어 한정 베타. Quick Plus 12개월 무료(2026-12-31까지) | 셀러 90% 이상에 배포, 활성 사용자 수십만 명, 권고 수용률 90% 이상. Anthropic: "Seller Assistant already uses Claude models" | [45] |
| 리스팅 생성 도구 | 짧은 설명·이미지 한 장·브랜드 URL로 리스팅 생성, Enhance My Listing(Bedrock 기반, 기존 리스팅 개선), 대량 리스팅, A+ Content 생성(배경·라이프스타일 이미지), Video Generator(이미지 한 장으로 짧은 영상) | 2024-09 발표, 2025-05 업데이트. 일부는 미국 한정 | 리스팅 도구 사용 셀러 90만 이상, AI 생성 콘텐츠 무수정·경미수정 수용 약 90%, 리스팅 품질 +40%. 같은 글에 '40만+'라는 수치도 있어 서로 상충 | [46] |
| **Amazon Ads Agent** | Ads Console과 DSP를 합친 통합 광고 플랫폼의 새 이름. Sponsored ads, Full-Funnel Campaigns, DVA+를 다룬다. 대화형으로 질의하고 실행하며, 상품 페이지를 바탕으로 **TV급 영상과 디스플레이 이미지를 생성**한다(집행 전 광고주 승인). 미디어 플래닝·AI 타기팅·자연어 분석은 순차 출시 | 2026-09-29(unBoxed). Full-Funnel Campaigns는 미국 전체 광고주에게 제공, DVA+는 10월 말부터 출시, 대화형 기능은 '확대 비공개 베타' | 자연어 타기팅 적용 광고주: 순 고객 +25% 이상, CPM −10% 이상. Full-Funnel 베타: 장기 ROAS +67%, 신규 고객 획득비용 −29%. AI 크리에이티브: 상품 커버리지 최대 +71%, 매출 최대 +15% | [47][48] |
| Amazon Ads MCP Server (Lite) | 에이전트가 Amazon Ads를 다룰 수 있게 하는 MCP 서버. 핵심 툴 3개로 시작해 필요할 때 다른 기능을 찾아 호출 | 2026-09 발표, 상태 미기재 | — | [48] |
| AMC Expert Tool | 자연어 분석 요청을 Amazon Marketing Cloud SQL로 변환 | 2026-09 발표, 상태 미기재 | — | [48] |
| AI Creative Studio | 이미지·영상 생성 통합(오디오는 이후 추가 예정) | 2024-10 발표 | — | [49] |

## 5. Amazon의 서드파티 AI 쇼핑 에이전트 정책 (6번 영역과 교차)

| 날짜 | 사건 | 출처 |
|---|---|---|
| 2025-11-04 | Amazon이 Perplexity(Comet 브라우저 에이전트)를 제소(N.D. Cal. 3:25-cv-09514) | [52](2차) |
| 2026-03-09 | 지방법원 가처분 인용 | [52](2차) |
| 2026-08-04 | **제9연방항소법원(No. 26-1444)이 가처분을 파기·환송.** "Amazon은 CFAA·CDAFA의 'access' 요건에서 승소 가능성이 낮다"고 판단. 9to5Amazon은 이를 "접속한 주체는 Perplexity가 아니라 사용자"로 요약 | [50], [52](2차) |
| 2026-09-10 | 재심리(rehearing) 기각 | [52](2차) |
| ~2026-09-20 | Meta Muse 차단(팝업: "Continued access by an unauthorized AI agent violates Amazon's Conditions of Use"). Amazon은 GeekWire에 "third-party agents should operate openly and respect service provider decisions"라고 설명 | [52](2차) |
| 2026-10 | xAI Grok Bot 주문 차단 보도(CNBC) | [52](2차) |
| 2026-11-28 확인 | robots.txt에서 GrokBot, ChatGPT-User, GPTBot, OAI-SearchBot, GoogleAgent-Shopping, GoogleAgent-Mariner, Perplexity-User, Claude-User, ClaudeBot 등 약 100개 봇을 disallow. robots.txt는 요청일 뿐 기술적 차단은 아님 | [52][53](2차) |
| 2026-11-30 | 지방법원이 Perplexity의 기각 신청을 일부 인용·일부 기각하고 증거개시 정지 명령을 해제 → 소송 계속 | [51](문서 제목 기준) |
| — | Andy Jassy: 서드파티 에이전트와는 적절한 '가치 교환'이 있으면 "over time" 협력하겠다는 입장(CNBC) | [52](2차) |

> 정리: Amazon은 **자사 스토어에서는 서드파티 쇼핑 에이전트를 막고 자사 에이전트(Alexa for Shopping, Buy for Me, Auto Buy)를 키운다.** 반면 셀러 도구(Claude 플러그인)는 열었고, **AWS는 다른 리테일러에게 에이전틱 커머스 인프라(ASA, AgentCore payments)를 판다**는 이중 구조다.

---

## 6. AWS 리테일 GenAI 고객 사례

### 6.1 글로벌·APAC

| 고객 | 국가 | 유스케이스 | AWS 서비스 | 성과 | 날짜 | 출처 |
|---|---|---|---|---|---|---|
| **Kate Spade** (Tapestry) | 미국 | AI Gift Concierge: 받는 사람·상황·스타일을 대화로 물어 선물 추천 | ASA, Bedrock AgentCore(관측·인증·평가), OpenSearch, Claude Haiku 4.5 | 약 2.5개월 테스트 후 출시. AWS는 "AgentCore로 만든 첫 프로덕션 리테일 AI 어시스턴트"라고 소개 | 2026-04-13 출시 | [29][31][34] |
| **Therabody** | 미국 | 'Jason': 통증·회복 니즈와 예산을 물어 추천하고 근거 논문을 링크로 제시. FDA 의료기기 규정을 지키며, **Shopify 연동으로 채팅 안에서 장바구니와 체크아웃** | ASA(본문에 세부 서비스 없음). MACH Alliance는 Bedrock + Claude Haiku 4.5로 기재(2차) | 90일 미만 출시. 정량 성과 미공개 | 2026-10-22 | [32][33] |
| **Big C** (BJC) | 태국 | ① 온라인 Shopping Assistant ② 매장 Store Assistant: 매일 아침 재고·판매·유통기한 데이터로 매니저에게 우선순위 작업 목록을 주고, 임박 상품의 마크다운·프로모션을 권고 | ① Bedrock + AgentCore(파트너 QuanXAI) ② **AWS Quick이 MCP로 기존 데이터 레이크의 SKU 데이터를 읽음**(파이프라인 신규 구축 없음, 파일럿은 TradeSquare) | ① 신선식품 장바구니 +5–10%(추정치), 채팅 사용자의 20–30%가 대화 중 장바구니 담기 ② 약 1,750개 매장 중 10곳 파일럿에서 **신선식품 폐기 3–5% 감소**. 2026년 말 매니저 Super App 계획 | ① 2026-05 ② 2026-11-30 발표 | [35] |
| **Central Department Store** (Central Retail) | 태국 | 'CENTRAL SKIN AI' 매장 키오스크(iPad): 얼굴 사진과 문진으로 피부 타입·피부 나이·6개 항목 점수를 내고 100개 브랜드 950개 상품 중 추천. 태국어·영어, 약 5분 | **Claude on Bedrock**(사진 분석·결과 생성), **Bedrock Guardrails**(모든 응답 검사), Cognito(로그인) | 컨셉부터 매장 오픈까지 **약 2주**. 이용자 41.8%가 추천과 상호작용, **추천의 10% 이상이 구매로 연결**, 이용자 35% 이상이 비회원(The 1 회원 유입) | 2026-10-29 오픈, 2026-12-02 발표 | [36] |
| **The Mall Group** | 태국 | 직원용 구매·HR 정책과 결재 단계 Q&A 에이전트(기존 메신저 안에서 동작) | **Bedrock AgentCore**, **Kiro**(자연어 설명을 요구사항·설계·구현·테스트로 진행), 파트너 Dailitech | 정책·결재선 확인 시간 30분→2분(−90%), 관리자 시간 연 1만 시간 절감, 월 약 2,000건 질의, 검증 100건 모두 정답. 2027년 영업팀 에이전트로 확장 예정 | 2026-12-01 | [37] |
| Affirm / Flybuys | 미국 / 호주 | Amazon Connect predictive insights(고객 의도 예측, Affirm 'Top Merchants for You' 시험) | Amazon Connect | Affirm은 2주 만에 가동(고객 기록 400만 건, 과거 상호작용 7,500만 건 통합) | 2026-11-30 | [22] |
| Leo Commerce / Hertz | — | 커머스·예약 웹 QA 자동화 | Nova Act | 테스트 시나리오 작성 수주→수분(Leo), QA 수주→수시간·출시 속도 5배(Hertz) | 2025-12~ | [14] |
| PepsiCo | 미국 | 고객서비스→공급망 AI 전환(NRF 2026 피처드 세션) | 미기재 | — | 2026-01-11 | [25] |
| Morrisons | 영국 | 컨택센터를 Amazon Connect로 이전(GenAI 세부 내용 없음) | Amazon Connect | — | 날짜 미확인 | [24] |

### 6.2 한국

| 고객 | 유스케이스 | AWS 서비스 | 성과·비고 | 날짜 | 출처 |
|---|---|---|---|---|---|
| **롯데백화점** (롯데이노베이트, AWS 3자 협업) | 앱 내 AI 쇼핑 컨시어지 **'더스틴(Dustin)'**: 질문의 맥락과 숨은 의도를 파악해 행사·이벤트·프로모션을 능동적으로 큐레이션하고 후속 질문과 상세 페이지 링크를 제시(예: 크리스마스 마켓, 화장품·패션·주얼리 선물 행사) | **Amazon Bedrock**, OpenSearch Service, DynamoDB(대화 이력), **Bedrock Guardrails**. AWS 기술 블로그 제목: "Amazon Bedrock 및 **Strands Agents**를 이용한…" | 정량 성과 미공개. 다국어 지원과 구매 이력 기반 고도화 예정. AWS Summit Seoul 2026 세션 IND229 'AI로 잇는 쇼핑 경험: 롯데백화점의 AI 에이전트 구축기'(5/21, 검색 요약) | 2025-12-18 공개 | [54][55][56] |
| **동원F&B** (동원몰) | 생성형 AI 쇼핑 어시스턴트: 일상 표현으로 상품 검색·추천, 장바구니를 보고 무료배송까지 남은 금액과 추가 상품 제안, 주문·배송·쿠폰 안내. 검색 탭·PDP의 'AI 바로가기'로 진입 | AWS 블로그 제목: "**Amazon Bedrock AgentCore** 기반 AI 쇼핑 어시스턴트"(검색 요약: OpenSearch 활용, **AWS 전문가와 6주 개발**) | 보도자료는 사내 플랫폼팀이 자체 개발했다고 하며 **AWS 언급 없음**. AWS 귀속은 AWS 블로그 근거 | 2026-10 | [57][58] |
| **GS리테일** | 전사 **AI Gateway**: Claude 같은 AI 어시스턴트와 Bedrock 사이에서 사내 SSO, 라우팅, 사용량 집계, 감사 로깅 처리. 2부는 조직도 동기화, 사용 정책, 민감정보 필터링 | Amazon Bedrock(세부는 블로그 본문 미열람) | 백오피스 거버넌스(I). Bedrock Gateway(§1.1)가 겨냥하는 수요와 겹침 | 날짜 미확인 | [59][60] |
| **아모레퍼시픽** | ① **'AI Blink'**: 패키지·표시사항 검수(PDF를 AI가 1차 검토하고 사람이 확인) ② Beauty Concierge 피부·두피 분석 | ① **Claude on Amazon Bedrock** ② Amazon SageMaker(이미지 분석) | ① 제품당 검수 30분→3.5분, 생산성 +88.8%, 3년간 인건비 50억 원 이상 절감 ② 전문 장비 대비 성능 약 89%, 2023년 이후 진단 50만 건 이상, 10개국 57개 매장 | AWS Summit Seoul 2026(5월) 발표 | [61](2차) |
| CJ올리브영 | AI-DLC(AI 주도 개발 라이프사이클) 실전 도입. 검색 요약상 상품 데이터 등록·이미지 분석·AI 검증 파이프라인 포함 | AWS(세부 미확인) | 회사 발표: AI 경유 쇼핑 유입 +800% 이상(2차, 정의 불명) | 2026 | [62][61] |
| GS SHOP | AI-DLC 기반 검색·추천 개발 프로세스 고도화 | AWS(세부 미확인) | — | 날짜 미확인 | [63] |
| 무신사 | AI 기반 상품 추천·검색 시스템 | AWS(블로그 제목만 확인, Bedrock 사용 여부 미확인) | — | 날짜 미확인 | [64] |
| 센드버드 (파트너 데모) | 이커머스 AI 컨시어지: 스타일링 추천, 주문 이력 기반 교환 처리, 채팅→음성 전환 시 맥락 유지, 상담원에게 요약 전달 | 음성 연결·상담원 핸드오프에 **Amazon Connect**(Bedrock 언급 없음) | 한샘: 전체 문의의 90% 이상 자동 처리(센드버드 주장, 2차) | 2026-05-21 | [65] |
| NC AI (파트너 데모) | 의상 사진과 브랜드 콘셉트로 상품 이미지·모델 컷·런웨이 영상·상세 페이지를 생성하는 커머스 데모 | 미확인 | AWS Summit Seoul 2026 전시(검색 요약) | 2026-05 | [67](2차) |
| 쿠팡 | 자체 'AI 팩토리'(데이터센터, 고밀도 GPU)와 Coupang Intelligent Cloud(GPU 외부 판매) | 기사상 **AWS는 비교 대상일 뿐 인프라 공급자가 아님** | 쿠팡의 AWS GenAI 사례는 미확인. AWS Summit의 '쿠팡 광고 Bedrock 에이전트' 영상은 내용을 확인하지 못함 | 2026-08-19 | [66] |

---

## 7. "AWS가 한 것 → Azure 대응 스택" 매핑

> Azure 제품명은 작성자가 알고 있는 최신 명칭 기준이다(예: Foundry = Azure AI Foundry/Microsoft Foundry). 정확한 명칭·상태·한국 리전 가용성은 **1번(플랫폼)·2번(시각 GenAI)·3번(MS 리테일) 영역 결과로 교차 확인이 필요**하다. 모든 행은 구현 스택 '추정'이다.

| AWS가 한 것 (레퍼런스) | AWS 스택 | Azure 대응 스택 (추정) | 확신도·비고 |
|---|---|---|---|
| ASA / Kate Spade 기프트 컨시어지 | Bedrock(Claude Haiku 4.5) + AgentCore(Runtime·Memory·Observability·Evaluations) + OpenSearch | Foundry Agent Service + Azure OpenAI(GPT 계열) 또는 Foundry의 Claude + Azure AI Search(하이브리드·벡터) + Cosmos DB(세션·메모리) + Container Apps | 중. MS 리테일 쇼핑 어시스턴트 액셀러레이터 유무는 3번 영역 확인 |
| Therabody Jason (근거 인용 + Shopify 체크아웃) | ASA + Shopify | 위 스택 + Shopify Storefront/Checkout API 또는 MCP 도구 + Azure AI Content Safety(groundedness) | 중 |
| AgentCore payments (Stripe·PayPal·Amazon Pay, 구매자 승인 기록·지출 한도) | AgentCore payments·policy·identity·observability | Foundry Agent + PSP(Stripe 등) 연동 + Entra Agent ID + APIM 정책. Microsoft Copilot 측 체크아웃·ACP 지원은 6번 영역 확인 | 하(Azure에 동급 '결제 레일' 관리형 서비스가 있는지 불확실) |
| Bedrock Gateway·Smart routing / GS리테일 AI Gateway | Bedrock Gateway, smart routing | Azure API Management AI Gateway(토큰 한도·로깅·라우팅) + Foundry Model Router | 중(명칭 1번 확인) |
| Policy in AgentCore / Greenlight | Cedar 정책, 자동추론 | Foundry 가드레일·Azure AI Content Safety + APIM 정책 + Entra. 자동추론급 결정론적 검증 제품 유무는 1번 확인 | 하 |
| Big C Store Assistant (Quick + MCP → 데이터 레이크) | AWS Quick, Bedrock, AgentCore | Microsoft 365 Copilot·Copilot Studio 에이전트 + Microsoft Fabric(데이터 에이전트·OneLake) + Teams 배포 | 중상. M365·Teams 기반이 매장 현장에 유리 |
| Central SKIN AI (Claude on Bedrock 이미지 분석 + Guardrails, 2주) | Bedrock, Guardrails, Cognito | Azure OpenAI 멀티모달(비전) 또는 Foundry의 Claude + Azure AI Content Safety + Entra External ID + 키오스크 웹앱 | 중상 |
| The Mall Group 정책 에이전트 (AgentCore + Kiro) | AgentCore, Kiro | Copilot Studio(SharePoint 정책 문서 지식) 또는 Foundry Agent + Azure AI Search + Teams. 개발은 GitHub Copilot(에이전트 모드) | 상 |
| 롯데 더스틴 / 동원몰 어시스턴트 | Bedrock·Strands·AgentCore·OpenSearch·DynamoDB·Guardrails | Foundry Agent Service(또는 Microsoft Agent Framework) + Azure AI Search + Cosmos DB + Content Safety. 주문·쿠폰 API는 APIM을 거쳐 MCP 도구로 노출 | 중상 |
| 아모레퍼시픽 AI Blink (PDF 표시사항 검수) | Claude on Bedrock | Azure AI Content Understanding/Document Intelligence + Azure OpenAI(또는 Foundry Claude) + 휴먼 인 더 루프 승인 UI | 중상 |
| VTO 가이던스 (Nova Canvas, EOL) | Bedrock Nova Canvas + Step Functions | Foundry 이미지 생성·편집 모델(gpt-image 계열·FLUX 등, 2번 확인) + Durable Functions/Logic Apps | 중(Azure 측 모델 가용성이 관건) |
| 상품 설명 생성 가이던스 (Rekognition + Bedrock) | Rekognition, Bedrock | Azure OpenAI 멀티모달 + Content Understanding + Azure AI Search(카탈로그) | 상 |
| Ads Agent 영상 생성 (상품 페이지→TV급 영상) | Amazon 내부 | Foundry 영상 생성 모델(Sora 계열 등, 2번 확인) + 템플릿 렌더링 | 하~중 |
| AMC Expert Tool (NL→SQL) / AWS Context | Amazon 내부 / AWS Context | Fabric 데이터 에이전트, Foundry Agent + Azure Databricks/Fabric SQL | 중 |
| Seller Assistant (상시 워크플로, 승인 후 실행) | Amazon 내부(Claude 사용), Quick 플러그인 | Copilot Studio 자율 에이전트 + Power Automate + Fabric(셀러 데이터) | 중 |
| Amazon Connect 에이전틱 CX / Nova 2.5 Sonic 반품 음성 에이전트 | Connect, Nova Sonic, Strands Bidi Agents | Dynamics 365 Contact Center + Azure AI Speech(Voice Live API) + Foundry Agent. 한국어 실시간 음성은 1번 확인 | 중 |
| Nova Act (브라우저 QA·체크아웃 자동화) | Nova Act + AgentCore Browser | Foundry의 브라우저 자동화·Computer Use 도구 + Playwright 기반 테스트 | 하(명칭·상태 1번 확인) |

---

## 8. 경쟁 메시지 (근거 기반)

### AWS의 강점 (인정하고 대비할 것)
1. **"Amazon.com에서 검증된 쇼핑 AI"라는 이야기**: Rufus의 연환산 증분 매출 약 120억 달러와 이용자 3억 명 이상 → ASA로 패키징(60일) → Kate Spade·Therabody·Big C 레퍼런스 [29][43].
2. **에이전틱 커머스 '결제 레일'의 관리형 서비스화**: AgentCore payments가 Stripe·PayPal·Amazon Pay를 붙이고, 구매자 승인의 서명 기록, 가맹점 지출 한도, 카드 정보 비노출까지 제공한다(미국·EU 리전) [3].
3. **에이전트 거버넌스·비용 통제 제품군**: Policy GA(Cedar, 서울 포함), Greenlight(자동추론), Bedrock Gateway, Smart routing(40–50% 절감 주장) [5][6][17].
4. **모델 폭**: Claude 5.x, OpenAI GPT-5.5·GPT-6 계열, 오픈웨이트(Ergo, Kimi, Qwen 등)가 모두 Bedrock에 있다. OpenAI 모델 단독 제공이라는 차별화는 사라졌다 [11][15].
5. **APAC 리테일 구축 속도 사례**: Central 2주, 동원 6주, Big C·TMG의 정량 성과 [35][36][37][57].
6. **CX·리테일 미디어 자산**: Amazon Connect의 에이전틱 CX, Amazon Ads·Retail Ad Service [22][25][47].

### Azure가 이길 수 있는 지점 (각 항목의 Azure 측 사실은 1·2·3·6번 영역으로 확인 필요)
1. **시각 GenAI 공백**: Nova Canvas·Reel이 2026-09-30 EOL됐고, Nova 2 Omni는 프리뷰에 머물러 있으며, VTO 가이던스는 EOL 모델에 의존한다. 이미지·영상은 서드파티(Stability, Luma Ray2)뿐이다 → **VTO, 상품 컷, 숏폼 광고 영상 데모로 정면 승부** [9][10][12][39].
2. **한국 데이터 처리 위치·리전**: 서울에서는 최신 모델 다수가 Global cross-Region뿐이고, AgentCore payments·Agent Registry·Web Search tool이 안 되며, Nova 2.5 Sonic도 없다. Alexa for Shopping은 한국에 출시되지 않아 한국어 쇼핑 에이전트 레퍼런스가 없다 → Azure Korea Central에서 쓸 수 있는 모델이 확인되면 '국내 리전 처리' 메시지로 활용 [8][18][19][42].
3. **이해상충(coopetition) 프레이밍(사실만 제시)**: ASA는 'Amazon 쇼핑 노하우'를 내세우는데, Amazon은 리테일과 리테일 미디어의 직접 경쟁자이고 자사 스토어에서는 서드파티 에이전트를 막고 소송까지 했다 → "리테일러가 고객 관계·데이터·에이전트 접점을 소유하는 개방형 구조"로 포지셔닝 [29][50][52].
4. **현장·본사 직원 생산성**: AWS Quick의 Docs·Sheets·Slides는 아직 프리뷰이고 산업 카탈로그에 리테일이 없다 → 이미 깔려 있는 M365·Teams 위에 매장 매니저 모닝 브리핑 에이전트(Big C 유형) 데모로 맞대응 [20][21].
5. **개방형 에이전틱 커머스 프로토콜**: AgentCore payments 발표에는 ACP·AP2·UCP 언급이 없다 → Microsoft 측 프로토콜 지원과 Copilot 쇼핑 연계를 6번 영역 결과와 묶어 '에이전트 레디 리테일러' 메시지로 활용 [3].
6. **한국어 음성 상담**: Nova 2.5 Sonic은 언어 목록이 공개되지 않았고 서울 리전도 없다 → 한국어 실시간 음성 반품·교환 상담 데모로 차별화(Azure 한국어 실시간 음성 지원은 1번 확인) [8].

---

## 유스케이스 카드

영역코드 | 유스케이스 | 레퍼런스(누가·무엇·언제·상태) | Azure 구현 스택(추정이면 '추정') | 데모 임팩트(상/중/하) | 출처URL
---|---|---|---|---|---
C | 대화형 기프트 컨시어지(받는 사람·상황·스타일 질의 → 추천) | Kate Spade(Tapestry)·AI Gift Concierge·2026-04-13 출시·운영 중(AWS ASA, AgentCore, Claude Haiku 4.5) | Foundry Agent Service + Azure OpenAI + Azure AI Search + Cosmos DB (추정) | 상 | https://www.aboutamazon.com/news/aws/aws-agentic-shopping-assistant-retailers
C | 규제 상품용 근거 인용형 쇼핑 어시스턴트 + 채팅 내 장바구니·체크아웃(Shopify) | Therabody·'Jason'·2026-10-22·운영 중(AWS ASA) | Foundry Agent + AI Search(논문·상품 근거) + Content Safety groundedness + Shopify API/MCP (추정) | 상 | https://press.aboutamazon.com/aws/2026/10/therabody-launches-ai-shopping-assistant-jason-with-aws-to-deliver-personalized-science-backed-recommendations-for-every-body
C | 신선식품 쇼핑 어시스턴트(대화 중 장바구니 담기) | Big C(태국)·Shopping Assistant·2026-05·운영 중(Bedrock + AgentCore, 장바구니 +5–10% 추정치) | Foundry Agent + AI Search + 커머스 API (추정) | 중 | https://press.aboutamazon.com/aws/2026/11/big-c-takes-agentic-ai-from-online-to-in-store-floor-with-aws-cutting-fresh-food-waste-by-up-to-5-in-early-pilots
E | 매장 매니저 모닝 브리핑(유통기한 임박 → 마크다운·프로모션 우선순위 작업 목록) | Big C·Store Assistant·2026-11·파일럿 10개 매장(AWS Quick + MCP, 폐기 −3–5%) | Copilot Studio + Fabric(재고·판매·유통기한) + Teams (추정) | 상 | https://press.aboutamazon.com/aws/2026/11/big-c-takes-agentic-ai-from-online-to-in-store-floor-with-aws-cutting-fresh-food-waste-by-up-to-5-in-early-pilots
E | 매장 키오스크 AI 피부 분석 + 상품 추천(로열티 로그인) | Central Department Store·CENTRAL SKIN AI·2026-10-29·운영 중(Claude on Bedrock + Guardrails, 2주 구축, 추천의 10% 이상 구매 전환) | Azure OpenAI 비전(또는 Foundry Claude) + Content Safety + Entra External ID (추정) | 상 | https://press.aboutamazon.com/aws/2026/12/central-department-store-reinvents-beauty-retail-with-ai-skin-analysis-on-aws
I | 직원 구매·HR 정책 및 결재선 Q&A 에이전트(메신저) | The Mall Group·2026-12-01·운영 중(AgentCore + Kiro, 30분→2분) | Copilot Studio/Foundry Agent + AI Search + Teams, GitHub Copilot (추정) | 중 | https://press.aboutamazon.com/aws/2026/12/thailands-the-mall-group-gives-employees-policy-answers-90-faster-with-an-ai-agent-built-on-aws
C | 백화점 앱 AI 쇼핑 컨시어지(행사·이벤트·프로모션 능동 큐레이션) | 롯데백화점·'더스틴'·2025-12-18 공개·운영 중(Bedrock, OpenSearch, DynamoDB, Guardrails, Strands Agents) | Foundry Agent + AI Search + Cosmos DB + Content Safety (추정) | 상 | https://www.digitaltoday.co.kr/news/articleView.html?idxno=613928
C | 식품몰 AI 쇼핑 어시스턴트(무료배송까지 남은 금액·추가 상품 제안, 주문·쿠폰 안내) | 동원F&B·동원몰·2026-10·운영 중(AgentCore 기반, 6주 개발 — AWS 블로그 근거) | Foundry Agent + AI Search + 주문·쿠폰 API의 MCP화(APIM) (추정) | 중 | https://aws.amazon.com/ko/blogs/tech/dongwon-ai-shopping-assistant/
I | 전사 AI Gateway(SSO·모델 라우팅·사용량·감사 로깅·민감정보 필터) | GS리테일·AWS 기술 블로그 1·2부·운영 중(Bedrock, 날짜 미확인) | APIM AI Gateway + Entra ID + Foundry + Purview (추정) | 중 | https://aws.amazon.com/ko/blogs/tech/gsretail-aigateway-01/
B | 패키지·표시사항 문서 검수 자동화(AI 1차 검토 + 사람 확인) | 아모레퍼시픽·'AI Blink'·2026-05 발표·운영 중(Claude on Bedrock, 30분→3.5분) | Content Understanding/Document Intelligence + Azure OpenAI + 승인 UI (추정) | 상 | https://www.epnc.co.kr/news/articleView.html?idxno=402043
B | 상품 이미지 → 속성 추출 → 스타일 가이드 맞춤 상품 설명 생성 | AWS Guidance(Rekognition + Bedrock)·샘플 코드 | Azure OpenAI 멀티모달 + Content Understanding (추정) | 중 | https://docs.aws.amazon.com/solutions/generating-product-descriptions-with-amazon-bedrock/
B | 셀러 리스팅 생성·개선(이미지·URL·짧은 설명 → 제목·속성·A+ 콘텐츠) | Amazon·Enhance My Listing 등·2024~2025·GA(일부 미국 한정, AI 콘텐츠 수용 약 90%) | Azure OpenAI 멀티모달 + 카탈로그 스키마 검증 + 이미지 생성 모델 (추정) | 상 | https://www.aboutamazon.com/news/innovation-at-amazon/amazon-generative-ai-seller-growth-shopping-experience
I | 셀러용 상시 에이전트(재고·가격·광고 진단, 승인 후 실행, 전체 로그) | Amazon·Seller Assistant·2026-09-23·GA(전 세계), Quick 플러그인·Claude 베타(미국) | Copilot Studio 자율 에이전트 + Power Automate + Fabric (추정) | 상 | https://www.aboutamazon.com/news/innovation-at-amazon/seller-assistant-plugin-amazon-quick-claude
A | 상품 페이지 → TV급 광고 영상·디스플레이 소재 자동 생성(집행 전 승인) | Amazon Ads Agent·2026-09-29·미국 순차 출시(상품 커버리지 최대 +71%) | Foundry 이미지·영상 생성 모델 + 브랜드 템플릿 (추정, 2번 영역 확인) | 상 | https://advertising.amazon.com/library/news/amazon-ads-agent
G | 광고·리테일 미디어 자연어 분석(NL→SQL) | Amazon Ads·AMC Expert Tool·2026-09·상태 미기재 | Fabric 데이터 에이전트 / Foundry Agent + SQL (추정) | 중 | https://advertising.amazon.com/library/news/unboxed-2026-news-announcements
G | 광고 플랫폼 MCP 서버(에이전트가 캠페인 조작) | Amazon Ads MCP Server (Lite)·2026-09·상태 미기재 | APIM의 MCP 노출 + Foundry Agent (추정) | 중 | https://advertising.amazon.com/library/news/unboxed-2026-news-announcements
H | 쇼핑 에이전트 결제(구매자가 품목·총액 승인, 서명 기록, 가맹점 지출 한도, 카드 정보 비노출) | AWS·AgentCore payments·2026-11-29·프리뷰(re:Invent 요약 기준), 미국·EU 리전만 | Foundry Agent + Stripe 등 PSP + Entra Agent ID + APIM 정책 (추정, 6번 영역 확인) | 상 | https://aws.amazon.com/about-aws/whats-new/2026/11/agentcore-payments-agentic-e-commerce/
H | Buy for Me / Shop Direct(자사 미판매 상품을 타사 브랜드몰에서 대리 구매) | Amazon·2025 베타→2026·운영 중(50만+ 상품, 2025-11) | Foundry Agent + 브라우저 자동화·파트너 API (추정) | 중 | https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant
C | 가격 이력·목표가 Auto Buy·예약 액션(정기 재구매) | Amazon·Alexa for Shopping·2026-05·GA(13개국) | Foundry Agent + Functions/Logic Apps 스케줄러 + 가격 이력 DB (추정) | 중 | https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant
C | 검색창 통합 AI overviews + 다중 상품 비교 | Amazon·2026·미국 확대 중 | Azure AI Search + Azure OpenAI 요약 (추정) | 중 | https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant
C | 카메라 실시간 비주얼 검색(Lens Live) | Amazon·2025·GA(Lens 참여 +13%) | 멀티모달 임베딩 + Azure AI Search 벡터 검색 (추정) | 중 | https://www.aboutamazon.com/news/retail/amazon-agentic-ai-gen-ai-shopping
C | 상품·리뷰 오디오 요약(Hear the Highlights) | Amazon·2025·GA(누적 700만 분 이상 청취) | Azure OpenAI + Azure AI Speech 고품질 TTS (추정) | 중 | https://www.aboutamazon.com/news/retail/amazon-agentic-ai-gen-ai-shopping
C | Help Me Decide(후보 중 하나를 근거와 함께 추천) / Interests(자연어 관심사 알림) | Amazon·2025·GA(Interests 생성자 약 20%가 장바구니 담기) | Azure OpenAI + 행동 데이터(Fabric) + 알림 (추정) | 중 | https://www.aboutamazon.com/news/retail/amazon-agentic-ai-gen-ai-shopping
D | 음성 CS 에이전트(주문 조회 → 반품 자격 확인 → 반품 개시) | AWS·Nova 2.5 Sonic 예시·2026-10-05 GA(서울 미제공, 한국어 미확인) | Azure AI Speech Voice Live API + Foundry Agent (추정) | 상 | https://aws.amazon.com/about-aws/whats-new/2026/10/amazon-nova-2.5-Sonic/
D | 예측형 CS(의도 예측, 환불 백오피스 처리, 한도 초과 시 사람 개입, Manager Assist) | Amazon Connect·Affirm/Flybuys·2026-11-30·일부 GA | Dynamics 365 Contact Center + Foundry Agent (추정) | 중 | https://www.aboutamazon.com/news/aws/amazon-connect-new-agentic-ai-capabilities
D | 채팅→음성 전환 시 맥락 유지 + 상담원 핸드오프 요약(교환 처리) | 센드버드 데모(Amazon Connect)·2026-05-21·데모, 한샘 90% 이상 자동 처리(센드버드 주장) | Azure Communication Services + D365 Contact Center + Foundry Agent (추정) | 중 | https://www.ajunews.com/view/20260521090848407
F | 신제품 기획 에이전트(리서치 → 디자인 생성 → 생산 준비) | AWS NRF 2026 'The Luggage Lab' 데모·2026-01(AgentCore + Nova Canvas, Canvas는 현재 EOL) | Foundry 멀티 에이전트 + 이미지 생성 모델 (추정) | 중 | https://www.linkedin.com/posts/aws-retail-cpg_aws-aws-for-retail-and-consumer-goods-activity-7416533719760683008-uuXg
C | 가상 피팅(VTO) 서버리스 파이프라인 | AWS Guidance(Nova Canvas, EOL 모델 의존)·가이던스 | Foundry 이미지 편집 모델 + Durable Functions (추정, 2번 영역 확인) | 상 | https://docs.aws.amazon.com/solutions/virtual-try-on-on-aws/
I | 커머스 웹 QA·체크아웃 플로 테스트 자동화(브라우저 에이전트) | Nova Act·Leo Commerce·Hertz·2025-12~·GA(추정) | Foundry 브라우저 자동화 + Playwright 테스트 (추정) | 하 | https://aws.amazon.com/nova/act/
I | AI-DLC: AI 주도 개발로 검색·추천 기능 개발 가속 | GS SHOP·CJ올리브영·AWS 기술 블로그·2026 | GitHub Copilot(에이전트 모드) + Foundry (추정) | 하 | https://aws.amazon.com/ko/blogs/tech/gsshop-search-recommendation-aidlc/
I | 에이전트 지출 한도·모델 자동 라우팅(비용 거버넌스) | AWS·Bedrock Gateway/Smart routing·2026-12-01·게이티드 프리뷰 | APIM AI Gateway + Foundry Model Router (추정) | 하 | https://www.aboutamazon.com/news/aws/amazon-bedrock-gateway-smart-routing-reduced-ai-costs

---

## 데모/PoC 시사점

1. **'ASA 대항' 한국어 쇼핑 에이전트를 1순위 데모로.** 레퍼런스 패턴(Kate Spade, Therabody, 롯데, 동원)이 같다: 니즈 질의 → 근거 있는 추천 → 장바구니·쿠폰·배송비 계산 → 체크아웃. 구매자가 품목·총액을 명시적으로 승인하고 승인 기록과 지출 한도가 남는 UX(AgentCore payments 방식)를 데모에 넣으면 '에이전틱 커머스 안전장치' 논의에서 밀리지 않는다.
2. **시각 GenAI 데모는 AWS의 약한 고리다.** VTO, 상품 컷 생성·편집, 상품 페이지에서 숏폼 광고 영상 생성까지(Amazon Ads Agent의 TV급 영상 생성과 같은 체감) 한 흐름으로 보여 주면, AWS의 1st-party 모델 EOL 상황과 대비된다(Azure 측 모델은 2번 영역 확인).
3. **매장 현장 데모: 'Big C형 매장 매니저 모닝 브리핑'.** POS·재고·유통기한 데이터 → 우선순위 작업 목록과 마크다운 권고 → Teams 전달. 정량 레퍼런스(폐기 −3–5%)가 있어 ROI 설명이 쉽다.
4. **'2주 구축' 뷰티 키오스크**(Central, 아모레퍼시픽 Beauty Concierge): 한국 뷰티·헬스(올리브영, 백화점 뷰티관) 고객에게 바로 통한다. 안전성 필터(Guardrails 대비 Content Safety)를 함께 보여 줄 것.
5. **백오피스 문서 검수**(아모레퍼시픽 AI Blink 30분→3.5분): 한국 식품·화장품 표시 규정 준수 검수 데모로 확장할 수 있다(규정 내용은 7번 영역).
6. **셀러·마켓플레이스 고객**(11번가, G마켓 등 오픈마켓)에는 Amazon Seller Assistant(상시 워크플로 + 승인 후 실행 + 전체 로그)와 리스팅 생성(AI 콘텐츠 수용 약 90%)을 '우리 셀러에게도 이것을'이라는 벤치마크로 제시한다.
7. **음성 CS**: 한국어 실시간 음성 반품·교환 에이전트. AWS Nova 2.5 Sonic의 서울 미제공과 언어 미공개를 의식한 차별화.
8. **메시지 톤**: AWS는 "Amazon.com 노하우"를 판다. Azure는 "리테일러가 주인인 에이전트, 자사 고객 데이터·브랜드 보이스·개방형 프로토콜"로 맞선다. Amazon의 서드파티 에이전트 차단과 소송은 사실관계만 인용한다.

## 미확인·주의 사항

- **명칭 변경·종료**: Rufus는 2026-05-13 **Alexa for Shopping**으로 통합됐다(옛 이름으로 소개 금지). **Nova Canvas·Nova Reel은 2026-09-30 EOL**. Amazon Connect는 2026 AWS 자료에서 **'Amazon Connect Customer'**로 표기되는데 리네임 시점은 미확인. Quick은 'AWS Quick'과 'Amazon Quick'이 혼용되고, 2025년 'Amazon Quick Suite' 출시 및 Amazon Q Business 통합 여부는 미확인.
- **상태 불명확**: AgentCore payments의 agentic e-commerce 기능(What's New 본문에 상태 없음, re:Invent 요약은 프리뷰), Nova Act GA(블로그 URL로만 추정), Nova 2 Pro/Omni GA 여부(미확인), GPT-6 계열의 Bedrock GA 날짜(카탈로그 등재만 확인), AgentCore Evaluations GA 2026-03-31(검색 요약).
- **원문 본문을 열람하지 못한 출처**: ASA 신규 기능 7종 블로그, NRF 2026 AWS 블로그 프리뷰, AWS 한국 기술 블로그(롯데, GS리테일, 동원, 무신사, CJ올리브영, GS SHOP; 페이지 렌더링 문제로 제목과 검색 요약만 확인), AWS Summit Seoul 2026 아젠다(IND229 세션은 검색 요약), Justia 판결문(제목만).
- **2차 출처**: Perplexity 소송 중 가처분 인용(2026-03-09)·재심리 기각(2026-09-10), Meta Muse·Grok 차단, Jassy 발언은 9to5Amazon(CNBC·GeekWire 인용). 아모레퍼시픽·CJ올리브영 수치는 테크월드의 AWS Summit 발표 인용. Therabody·Kate Spade의 모델명 일부는 MACH Alliance. Luggage Lab은 LinkedIn.
- **Rufus 2026 Q1 지표**(MAU +115%, 참여 +400%)는 검색 요약에만 나와 본문에서 제외했다.
- **수치 상충**: Bedrock 고객 수(10만+ 기업 / 20만+ 조직 / 30만+ 활성 고객으로 기준·시점이 다름), 셀러 리스팅 도구 사용자(90만+ vs 40만+, 같은 글 안에서 상충). Big C 장바구니 +5–10%는 '추정 상승'으로 표기됨.
- **서울 리전 모델 가용성**은 78만 자 분량 문서의 일부(앞 20만 자)만 읽고 정리했다. OpenAI·Stability·Luma·TwelveLabs의 서울 가용성은 미확인이므로 재확인을 권장한다.
- **동원F&B 보도자료에는 AWS 언급이 없다.** AWS 귀속은 AWS 기술 블로그 제목 근거다.
- **쿠팡·컬리·11번가·SSG·지그재그**: AWS GenAI 공식 사례를 찾지 못했다(쿠팡은 자체 AI 인프라 노선). 무신사는 AWS 블로그 제목만 확인했고 Bedrock 사용 여부는 미확인.
- **조사하지 못한 항목**(WebSearch 한도 소진): Black Friday/Cyber Week 2026의 Amazon AI 쇼핑 지표, Alexa for Shopping의 한국·추가 국가 계획, AWS Summit Seoul 2026 리테일 세션 전체 목록, re:Invent 2026의 리테일 세션·'AI-Powered Bodega' 상세, AWS Marketplace의 리테일 GenAI 파트너 솔루션 목록.
- Amazon·AWS의 성과 수치는 모두 **회사 자체 발표**이며 독립 검증되지 않았다.

## 타 영역 참고

- **1번(Azure 플랫폼)**: Bedrock이 OpenAI GPT-5.5/GPT-6과 Claude 5.x를 모두 제공하고, Claude/OpenAI Managed Agents도 프리뷰다 → Azure 모델 차별화 메시지를 다시 세워야 한다. 서울 리전의 Global cross-Region 의존과 비교할 Azure Korea Central 가용성 확인 필요.
- **2번(시각 GenAI)**: AWS 1st-party 이미지·영상 모델 EOL, Bedrock의 시각 생성은 Stability AI 16종·Luma Ray2·TwelveLabs(영상 이해)뿐이다. AWS VTO 가이던스는 EOL 모델에 의존한다.
- **3번(MS 리테일)**: ASA에 대응할 MS 리테일 쇼핑 어시스턴트 솔루션 액셀러레이터 유무와 '60일 구축' 대비 메시지 확인.
- **6번(에이전틱 커머스)**: Amazon의 robots.txt 에이전트 차단, Perplexity 소송 경과, AgentCore payments(Stripe·PayPal·Amazon Pay, 프로토콜 미명시), NRF 2026 'MCP servers for AI shopping agents'·Stripe 세션·Pattern 'GEO scorecard', Amazon Ads MCP Server, AWS Marketplace의 '에이전트 구매' 블로그(https://aws.amazon.com/blogs/awsmarketplace/aws-marketplace-helps-humans-and-agents-buy-deploy-and-transact/, 미열람).
- **7번(시장 데이터)**: Rufus 연환산 증분 매출 약 120억 달러·이용자 3억 명 이상(2025), 대화형 세션 전환율 3.5배·선물 구매 스트레스 53%(Amazon 인용), Ads Full-Funnel 장기 ROAS +67%.
- 참고: 신세계는 Reflection AI와 250MW AI 데이터센터를 발표했다(한국경제 기사 내 언급, AWS 무관).

## 출처

1. AWS re:Invent 2026 AI news and updates — About Amazon — 2026-12-04(업데이트) — https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates
2. Introducing Amazon Ergo: A fast, cost-effective open-weights model — About Amazon — 2026-12-01 — https://www.aboutamazon.com/amazon-ergo
3. AgentCore payments introduces agentic commerce capabilities, with Stripe, PayPal and Amazon Pay — AWS What's New — 2026-11-29 — https://aws.amazon.com/about-aws/whats-new/2026/11/agentcore-payments-agentic-e-commerce/
4. Agents that transact: Introducing Amazon Bedrock AgentCore payments, built with Coinbase and Stripe — AWS Machine Learning Blog — 2026-05-07(검색 요약) — https://aws.amazon.com/blogs/machine-learning/agents-that-transact-introducing-amazon-bedrock-agentcore-payments-built-with-coinbase-and-stripe/
5. AWS Greenlight (automated reasoning for AI agents) — About Amazon — 2026-12-01 — https://www.aboutamazon.com/news/aws/aws-greenlight-automated-reasoning-ai-agents
6. Amazon Bedrock Gateway and smart routing — About Amazon — 2026-12-01 — https://www.aboutamazon.com/news/aws/amazon-bedrock-gateway-smart-routing-reduced-ai-costs
7. Amazon Nova (제품 페이지) — AWS — 2026-12-09 열람 — https://aws.amazon.com/nova/
8. Announcing Amazon Nova 2.5 Sonic with improved reasoning for voice agents — AWS What's New — 2026-10-05 — https://aws.amazon.com/about-aws/whats-new/2026/10/amazon-nova-2.5-Sonic/
9. Nova Canvas (model card) — Amazon Bedrock User Guide — 2026-12-09 열람 — https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-canvas.html
10. Nova Reel (model card) — Amazon Bedrock User Guide — 2026-12-09 열람 — https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-reel.html
11. Models at a glance — Amazon Bedrock User Guide — 2026-12-09 열람 — https://docs.aws.amazon.com/bedrock/latest/userguide/model-cards.html
12. Introducing Amazon Nova 2 Omni in Preview — AWS What's New — 2025-12-02(검색 요약, 미러 URL 경로 기준) — https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-nova-2-omni-preview/
13. Amazon introduces four new frontier Nova models, Nova Forge, and Nova Act — Amazon Press Center — 2025-12-02 — https://press.aboutamazon.com/2025/12/amazon-introduces-four-new-frontier-nova-models-a-pioneering-nova-forge-service-for-organizations-to-build-their-own-models-and-nova-act-for-building-reliable-browser-agents
14. Amazon Nova Act (제품 페이지) — AWS — 2026-12-09 열람 — https://aws.amazon.com/nova/act/
15. GPT-5.5, GPT-5.4, and Codex from OpenAI are now generally available on Amazon Bedrock — AWS What's New — 2026-06-01 — https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-bedrock-openai-models-codex-generally-available/
16. Amazon Bedrock (제품 페이지) — AWS — 2026-12-09 열람 — https://aws.amazon.com/bedrock/
17. Policy in Amazon Bedrock AgentCore is now generally available — AWS What's New — 2026-03-03 — https://aws.amazon.com/about-aws/whats-new/2026/03/policy-amazon-bedrock-agentcore-generally-available/
18. Supported AWS Regions (Amazon Bedrock AgentCore) — AWS Docs — 2026-12-09 열람 — https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-regions.html
19. Model support by AWS Region (Amazon Bedrock) — AWS Docs — 2026-12-09 열람(부분) — https://docs.aws.amazon.com/bedrock/latest/userguide/models-region-compatibility.html
20. AWS Quick: AI for work (re:Invent 2026) — About Amazon — 2026-11-30 — https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work
21. AWS Quick for industry verticals (preview) — AWS What's New — 2026-11-29 — https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-for-industry-verticals-preview/
22. Amazon Connect new agentic AI capabilities — About Amazon — 2026-11-30 — https://www.aboutamazon.com/news/aws/amazon-connect-new-agentic-ai-capabilities
23. Amazon Personalize (제품 페이지) — AWS — 2026-12-09 열람 — https://aws.amazon.com/personalize/
24. AWS for Retail — AWS — 2026-12-09 열람 — https://aws.amazon.com/retail/
25. AWS at NRF 2026: Retail's Big Show — AWS — 2026-01 — https://aws.amazon.com/retail/nrf-2026/
26. National Retail Federation (NRF) 2026: Retail's Big Show – Amazon Web Services Preview — AWS for Industries Blog — 2026-01(본문 미열람, 검색 요약) — https://aws.amazon.com/blogs/industries/national-retail-federation-nrf-2026-retails-big-show-amazon-web-services-preview/
27. AWS for Retail and Consumer Goods – NRF 2026 (LinkedIn 게시물) — AWS for Retail and Consumer Goods — 2026-01(검색 요약, 2차) — https://www.linkedin.com/posts/aws-retail-cpg_aws-aws-for-retail-and-consumer-goods-activity-7416533719760683008-uuXg
28. AWS re:Invent 2026: dates, keynotes, sessions, and what to expect — About Amazon — 2026 — https://www.aboutamazon.com/news/aws/what-is-aws-reinvent
29. AWS Agentic Shopping Assistant: Amazon's AI shopping tech, now for any retailer — About Amazon — 2026-05-27 — https://www.aboutamazon.com/news/aws/aws-agentic-shopping-assistant-retailers
30. Introducing seven new features of the Agentic Shopping Assistant on AWS — AWS for Industries Blog — 날짜 미확인(본문 미열람) — https://aws.amazon.com/blogs/industries/introducing-seven-new-features-of-the-agentic-shopping-assistant-on-aws/
31. AWS, 아마존닷컴 노하우 담은 '에이전틱 쇼핑 어시스턴트' 출시 — 바이라인네트워크 — 2026-05-28 — https://byline.network/2026/05/28-610/
32. Therabody Launches AI Shopping Assistant, Jason, with AWS — Amazon Press Center — 2026-10-22 — https://press.aboutamazon.com/aws/2026/10/therabody-launches-ai-shopping-assistant-jason-with-aws-to-deliver-personalized-science-backed-recommendations-for-every-body
33. Jason, Therabody's AI Shopping Assistant — MACH Alliance — 날짜 미확인(2차) — https://machalliance.org/agent-ecosystem/solutions/therabody-jason-shopping-assistant
34. Kate Spade AI Gift Concierge — MACH Alliance — 날짜 미확인(2차) — https://machalliance.org/agent-ecosystem/solutions/kate-spade-ai-gift-concierge
35. Big C takes agentic AI from online to in-store floor with AWS, cutting fresh food waste by up to 5% in early pilots — Amazon Press Center — 2026-11-30 — https://press.aboutamazon.com/aws/2026/11/big-c-takes-agentic-ai-from-online-to-in-store-floor-with-aws-cutting-fresh-food-waste-by-up-to-5-in-early-pilots
36. Central Department Store reinvents beauty retail with AI skin analysis on AWS — Amazon Press Center — 2026-12-02 — https://press.aboutamazon.com/aws/2026/12/central-department-store-reinvents-beauty-retail-with-ai-skin-analysis-on-aws
37. Thailand's The Mall Group gives employees policy answers 90% faster with an AI agent built on AWS — Amazon Press Center — 2026-12-01 — https://press.aboutamazon.com/aws/2026/12/thailands-the-mall-group-gives-employees-policy-answers-90-faster-with-an-ai-agent-built-on-aws
38. Guidance for Generating Product Descriptions with Amazon Bedrock — AWS Solutions Library — 2026-12-08 생성본 — https://docs.aws.amazon.com/solutions/generating-product-descriptions-with-amazon-bedrock/
39. Guidance for Virtual Try-On on AWS — AWS Solutions Library — 2026-12-08 생성본 — https://docs.aws.amazon.com/solutions/virtual-try-on-on-aws/
40. Guidance for Generative AI Shopping Assistants Using Amazon Bedrock Agents — AWS Solutions Library — 날짜 미확인 — https://aws.amazon.com/solutions/guidance/generative-ai-shopping-assistants-using-amazon-bedrock-agents/
41. Guidance for Retail Hyper Personalization on AWS — AWS Solutions Library — 날짜 미확인 — https://docs.aws.amazon.com/solutions/retail-hyper-personalization-on-aws/
42. Alexa for Shopping: Amazon's AI assistant for personalized shopping — About Amazon — 2026-05-13(2026-11-13 업데이트) — https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant
43. Amazon.com Announces Fourth Quarter Results — Amazon Investor Relations — 2026-02-05 — https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Fourth-Quarter-Results/
44. How Amazon is using generative and agentic AI to transform the shopping experience — About Amazon — 2025-11-18 — https://www.aboutamazon.com/news/retail/amazon-agentic-ai-gen-ai-shopping
45. Amazon gives sellers a smarter Seller Assistant and a new plugin for Amazon Quick — About Amazon — 2026-09-23 — https://www.aboutamazon.com/news/innovation-at-amazon/seller-assistant-plugin-amazon-quick-claude
46. Amazon's Enhance My Listing uses Gen AI to improve product listings — About Amazon — 2024-09-19(2025-05-08 업데이트) — https://www.aboutamazon.com/news/innovation-at-amazon/amazon-generative-ai-seller-growth-shopping-experience
47. Introducing Amazon Ads Agent, your AI-powered ad platform — Amazon Ads — 2026-09-29 — https://advertising.amazon.com/library/news/amazon-ads-agent
48. The 11 biggest takeaways from unBoxed 2026 — Amazon Ads — 2026-09-30 — https://advertising.amazon.com/library/news/unboxed-2026-news-announcements
49. Amazon Ads launches new AI tools for advertisers: AI Creative Studio and Audio Generator — Amazon Press Center — 2024-10 — https://press.aboutamazon.com/2024/10/amazon-ads-launches-new-ai-tools-for-advertisers-ai-creative-studio-and-audio-generator
50. Amazon.com Services, LLC v. Perplexity AI, Inc., No. 26-1444 (9th Cir.) — GovInfo — 2026-08-04 — https://www.govinfo.gov/app/details/USCOURTS-ca9-26-1444/USCOURTS-ca9-26-1444-0
51. Order granting in part and denying in part defendant's motion to dismiss first amended complaint (N.D. Cal. 3:25-cv-09514) — Justia — 2026-11-30(제목 기준, 본문 미열람) — https://cases.justia.com/federal/district-courts/california/candce/3%3A2025cv09514/459191/142/0.pdf
52. Amazon Blocks AI Shopping Agents: Which Still Work — 9to5Amazon — 2026-11-28(2차: CNBC·GeekWire·ppc.land 인용) — https://9to5amazon.com/amazon-blocks-ai-shopping-agents-muse-grok-chatgpt-claude-which-work/
53. amazon.com robots.txt: Does It Block ChatGPT? — IndexHalo — 날짜 미확인(2차) — https://www.indexhalo.com/ai-crawler-report/amazon.com/
54. 롯데백화점, 아마존 베드록 기반 AI 쇼핑 컨시어지 '더스틴' 공개 — 디지털투데이 — 2025-12-18 — https://www.digitaltoday.co.kr/news/articleView.html?idxno=613928
55. Amazon Bedrock 및 Strands Agents를 이용한 롯데백화점의 AI 컨시어지 구축기 — AWS 기술 블로그 — 날짜 미확인(본문 미열람) — https://aws.amazon.com/ko/blogs/tech/lotte-department-store-ai-concierge/
56. AWS Summit Seoul Agenda 2026 — AWS — 2026-05(세션 IND229는 검색 요약) — https://summit.awsclassroom.kr/
57. 동원F&B의 Amazon Bedrock AgentCore 기반 AI 쇼핑 어시스턴트로 쇼핑 경험 혁신 여정 — AWS 기술 블로그 — 날짜 미확인(본문 미열람, 검색 요약) — https://aws.amazon.com/ko/blogs/tech/dongwon-ai-shopping-assistant/
58. 동원F&B 보도자료(동원몰 생성형 AI 쇼핑 어시스턴트) — 동원F&B — 2026-10 — https://www.dongwonfnb.com/services/Customer/News/News_View?contentno=1382
59. GS리테일의 전사 AI Gateway 구축 사례 – 1부: 인증·라우팅·계정 자동화 설계 — AWS 기술 블로그 — 날짜 미확인 — https://aws.amazon.com/ko/blogs/tech/gsretail-aigateway-01/
60. GS리테일의 전사 AI Gateway 구축 사례 – 2부: 실사용을 견디는 운영과 거버넌스 — AWS 기술 블로그 — 날짜 미확인 — https://aws.amazon.com/ko/blogs/tech/gsretail-aigateway-02/
61. AI 르네상스가 시작됐다…AWS가 제시한 기업 혁신의 새로운 공식 — 테크월드 — 2026-05-29(2차: AWS Summit Seoul 2026 발표 인용) — https://www.epnc.co.kr/news/articleView.html?idxno=402043
62. CJ올리브영의 AI 협업 개발 프로세스 구축, AI-DLC 실전 도입 사례 — AWS 기술 블로그 — 날짜 미확인(미러 URL 경로 기준) — https://aws.amazon.com/ko/blogs/tech/cj-oliveyoung-aidlc-tech-blog/
63. AI-DLC 기반 GS SHOP 검색·추천 개발 프로세스 고도화 사례 — AWS 기술 블로그 — 날짜 미확인(미러 URL 경로 기준) — https://aws.amazon.com/ko/blogs/tech/gsshop-search-recommendation-aidlc/
64. 무신사의 AI 기반 상품 추천 및 검색 시스템 구현 사례 — AWS 기술 블로그 — 날짜 미확인(제목만 확인) — https://aws.amazon.com/ko/blogs/tech/musinsa-ai-base-product-recommendation/
65. "다시 설명할 필요 없는 AI 상담"…센드버드, AWS 서밋서 라이브 데모 — 아주경제 — 2026-05-21 — https://www.ajunews.com/view/20260521090848407
66. 아마존 따라가는 쿠팡, 'AI 팩토리' 만든다 — 한국경제 — 2026-08-19 — https://www.hankyung.com/article/2026081904971
67. AWS 서밋 서울 2026 NC AI 커머스 데모 관련 보도 — 뉴스토마토 — 2026-05(검색 요약, 본문 미열람, 2차) — https://www.newstomato.com/readnews.aspx/ReadNews.aspx?no=1301506
68. Introducing Amazon Nova 2 Sonic: Our new speech-to-speech model for conversational AI — AWS News Blog — 2025-12-02(검색 요약) — https://aws.amazon.com/blogs/aws/introducing-amazon-nova-2-sonic-next-generation-speech-to-speech-model-for-conversational-ai/
