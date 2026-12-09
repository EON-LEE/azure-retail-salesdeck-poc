# 13. 경쟁사·커머스 플랫폼 데모에서 찾은 신규 데모 후보 (AWS · Google Cloud · NVIDIA · Salesforce · Shopify · Adobe · commercetools · VTEX)

> 조사일: 2026-12-09 · 범위: AWS·Google Cloud·NVIDIA가 공개한 리테일 GenAI·에이전트 데모(샘플 저장소, 가이던스, 블루프린트, 행사 데모)와 커머스 플랫폼(Salesforce Agentforce Commerce, Shopify, Adobe, commercetools, VTEX)의 AI 기능 데모. 모든 후보는 Azure로 다시 만드는 것을 전제로 한다.
>
> 방법: `gh` 읽기 전용 검색(aws-samples, aws-solutions-library-samples, awslabs, GoogleCloudPlatform, google, NVIDIA-AI-Blueprints, NVIDIA, NVIDIA-AI-IOT)으로 저장소를 찾고 README를 읽었다. 공식 페이지는 WebFetch로 확인했고 WebSearch는 15회 사용했다. awslabs에서는 리테일 저장소를 찾지 못했다.
>
> 기준 카탈로그: [`../poc-catalog.json`](../poc-catalog.json)의 42개(A01–I04). 이 문서의 후보 ID는 `X-` 접두어를 쓰며, 카탈로그에 넣을 때 새 번호를 붙인다.
>
> 표기
> - **기존 ID**: `신규` = 기존 42개에 같은 장면이 없음. `부분(ID)` = 일부 단계가 겹치지만 화면이나 업무가 다름. 사실상 같은 경쟁사 데모는 후보에서 빼고 「기존 ID 레퍼런스 보강」 표로 옮겼다.
> - **난이도**: S = 관리형 모델·API 호출과 화면 1~2개(약 1~2주). M = 에이전트·도구·데이터 연동(약 3~6주). L = GPU 자체 호스팅, 매장 엣지, 3D·트윈 포함(6주 이상).
> - **날짜**: GitHub 저장소는 생성일(생성)과 마지막 코드 push일(push)이다. 공개 발표일과 다를 수 있다. 원문에 상태가 없으면 "상태 미표기"로 적었다. 원문을 직접 확인하지 못한 항목은 (미확인)으로 표시했다.
> - **Azure 명칭**은 [01](01-azure-platform-capabilities.md)·[02](02-visual-multimodal-genai.md) 기준(2026-12)이다. Korea Central(KC)에 없는 것: gpt-image, Sora 2, TTS Avatar, Content Understanding, Computer Use, Claude. KC의 Voice Live는 Global로 처리된다.

---

## 핵심 요약

- **신규 후보는 68개다.** 영역별로 A 9 · B 5 · C 15 · D 6 · E 6 · F 10 · G 4 · H 7 · I 6개다. 기존 ID와 사실상 같은 경쟁사 데모는 후보에서 빼고, 「기존 ID 레퍼런스 보강」 표(기존 ID 27행)에 레퍼런스로 붙였다.
- **AWS는 2026년에 리테일 에이전트 샘플을 대량으로 공개했다.**
  - aws-samples: 동적 가격 멀티에이전트, 브랜드 지식그래프(re:Invent 2026 IND416 실습), 스케치→3D, 사기 조사 MCP, 번호 선택형 음성 쇼핑, 메신저 커머스, 매장 직원 음성 체크인, 외식 매장 에이전트 등.
  - Guidance: 피부 분석, PB 식품 콘셉트, 페르소나별 상세설명, 플래노그램, 판촉비 공제 대사 등.
  - 대부분 Bedrock AgentCore + Strands + Claude/Nova 구성이고, 기본 배포 리전은 us-*다.
- **Google은 데모 저장소를 재편했다.**
  - 저장소 이름이 `google/adk-samples` → `google/adk-recipes`, `GoogleCloudPlatform/vertex-ai-creative-studio` → `GoogleCloudPlatform/genmedia-creative-studio`로 바뀌었다.
  - 예전 리테일 샘플 personalized-shopping(2026-09-29)과 customer-service(2026-09-09)는 삭제됐다.
  - 대신 GenMedia for Commerce(사진·영상 착용, 360° 스핀, 심사 모델), A2UI 위젯, Computer Use 상품명 최적화, Creative Studio 워크플로(Shop the Look, Starter Pack, Interior Design)가 들어왔다.
- **NVIDIA는 리테일 블루프린트 4종을 갖췄다.**
  - Retail Shopping Assistant, Retail Catalog Enrichment, Multi-Agent Intelligent Warehouse, Retail Agentic Commerce. 카탈로그 보강과 창고 블루프린트는 2026-01-09 블로그로 발표되고 NRF 2026에서 시연됐다(저장소 생성은 2025-11-03).
  - 이와 별도로 VSS(영상 검색·요약), Content Localization(립싱크 더빙), PDF-to-Podcast가 있다.
  - 스마트스토어 페이지에는 손실방지, 스토어 디지털 트윈, QSR 음성 주문(BYTE by Yum!)이 있다.
- **커머스 플랫폼 데모의 중심은 머천트·운영 에이전트다.**
  - Shopify: Sidekick, SimGym, AI 채널 지식베이스, WebMCP.
  - Salesforce: Merchandising Agent, OMS 라우팅, 매장 직원 에이전트, B2B 메신저 재주문.
  - commercetools: Autonomous Commerce 에이전트군(대부분 예정 서술).
  - VTEX: B2B AI 견적, WhatsApp Store.
- **기존 카탈로그에 없던 장면**: 매장 영상·손실방지·트윈(E), 창고·주문 라우팅·조달(F), B2B 주문·견적(H), 외식 주문·주방 관제, 사기·결제 분쟁(D), 합성 쇼퍼 시뮬레이션(G), 백오피스 브라우저 자동화(I).
- **Azure로 다시 만들 때 반복되는 제약**
  - 사람 착용 영상: Sora 2는 사람 얼굴 입력을 거부한다. fal 경유 Kling·MiniMax(Preview)를 써야 하는데, 이 경로는 Microsoft 약관·DPA 밖이다.
  - 립싱크, 3D(TRELLIS.2), 고충실 영상 분석(VSS)은 AKS·Azure ML GPU에 직접 호스팅해야 한다.
  - KC에 없는 모델이 많아 듀얼 리전으로 구성해야 한다.

---

## 영역별 후보

### A. 마케팅·크리에이티브 (9)

| ID | 데모명 | 화면 (입력 → 출력) | 원본 (벤더·URL·날짜/상태) | Azure 재현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| X-A01 | 룩 ↔ 플랫레이 '스타터팩' 변환 | 스트리트·화보 착장 사진 → 상의·하의·신발·가방을 분리한 1:1 플랫레이 콜라주 → (역방향) 플랫레이 → 다른 가상 모델 착장컷 | Google [GenMedia Creative Studio 'Starter Pack'](https://github.com/GoogleCloudPlatform/genmedia-creative-studio) · push 2026-12-09 · 샘플 앱 | gpt-image-2.5 멀티이미지 편집(input_fidelity=high) + GPT-6.x 비전(아이템 분리·속성) + Foundry IQ(아이템 → 자사 유사상품 매칭) | S | 신규 (C02·C03 인접) |
| X-A02 | 가상 모델 룩북 자동 촬영 | 카탈로그에서 상의·하의·아우터·신발 선택 + 가상 모델 → 입는 순서 자동 결정 → 한 벌씩 순차 합성 → 심사 모델이 원본과 비교해 재시도 → 룩북 컷 | Google [Creative Studio 'Shop the Look'](https://github.com/GoogleCloudPlatform/genmedia-creative-studio) (push 2026-12-09), [adk-recipes GenMedia for Commerce](https://github.com/google/adk-recipes/tree/main/core/python/genmedia-for-commerce) (최대 20개 상품 착장, 2026-11-09) | gpt-image-2.5 순차 편집 + GPT-6.x 비전 critic(재시도 루프, Agent Framework 워크플로) + Blob Storage. 실존 인물 대신 가상 모델 사용 | M | 부분(C03은 고객 본인 착용, 이건 MD 촬영 대체) |
| X-A03 | 착용·캣워크 영상과 쇼퍼블 영상 피드 | 착장 이미지 → 8초 런웨이 영상(카메라 무빙) → 상품 링크가 달린 세로 피드 | Google [adk-recipes retail-virtual-tryon](https://github.com/google/adk-recipes/tree/main/contrib/python/retail-virtual-tryon) (Veo 3.1 Reference-to-Video, 2026-10-07), Google Labs [Doppl 피드](https://blog.google/innovation-and-ai/models-and-research/google-labs/discover-new-outfits-try-them-on-and-shop-from-doppls-new-discovery) (2025-12-08, 미국) | 마네킹·의류 단독 모션은 Sora 2(Preview). 가상 모델 착용 영상은 Sora 2가 얼굴 입력을 거부하므로 fal 경유 Kling·MiniMax(Preview, MS 약관·DPA 밖) + 세로 피드 웹앱 | M | 부분(A02, C03) |
| X-A04 | 상품 360° 스핀 | 상품 사진 3~5장 → 루프 턴테이블 영상·GIF → PDP 삽입 | Google [GenMedia for Commerce '360° Spin'](https://github.com/google/adk-recipes/tree/main/core/python/genmedia-for-commerce) (2026-11-09) | 경로 A: TRELLIS.2(AKS/Azure ML GPU) GLB → three.js 턴테이블 렌더. 경로 B: gpt-image-2.5 다시점 보간 + Sora 2 image-to-video(상품 단독) | M | 부분(B04는 3D 뷰어까지) |
| X-A05 | 3D 트윈으로 라벨·소재를 바꾼 연출컷 | 상품 3D 트윈 + "한정판 라벨로, 무광 소재로" → 촬영 없이 갱신된 상품컷 세트 | Adobe [MAX 2026 'Firefly 3D Digital Twin'](https://news.adobe.com/news/2026/11/adobe-powers-new-era-of-creativity) (2026-11-10, 상태 미표기) | TRELLIS.2 GLB(또는 CAD) → Blender/three.js 렌더(GPU) → gpt-image-2.5로 라벨·조명 보정 → GPT-6.x 비전으로 라벨 문구 일치 검사 | L | 부분(B04) |
| X-A06 | 문화권별 연출컷과 현지어 상세 | 상품컷 + 대상 로케일 → 로케일별 배경 연출 계획 → 현지 공간 연출컷 + 현지어 제목·설명 + VLM 품질 점수 | NVIDIA [Retail Catalog Enrichment](https://github.com/NVIDIA-AI-Blueprints/Retail-Catalog-Enrichment) (10개 로케일, 생성 2025-11-03, push 2026-11-30; NRF 2026 시연, [블로그 2026-01-09](https://blogs.nvidia.com/blog/multi-agent-intelligent-warehouse-and-catalog-enrichment-blueprints/)) | GPT-6.x(로케일 프롬프트 계획) + gpt-image-2.5 / FLUX.2 pro 배경 교체 + Translator(LLM 모드·용어집) + GPT-6.x judge(Foundry 평가) | S | 부분(A06은 텍스트·더빙 현지화, A01) |
| X-A07 | 립싱크 다국어 광고 더빙 | 한국어 출연자 광고 영상 → 화자 검출 → 영·일·중 음성 번역(목소리 유지) → 입모양 동기화 영상 | NVIDIA [Content Localization](https://github.com/NVIDIA-AI-Blueprints/content-localization) (생성 2026-04-07; LipSync NIM은 비공개 접근 프로그램) | Azure Speech [비디오 번역](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/video-translation-overview)(더빙·자막·personal voice. 문서에 립싱크 기능 없음) + 립싱크는 NVIDIA LipSync NIM을 AKS GPU에 배포(접근 승인 필요). 출연자 동의 필수 | M | 부분(A06 더빙에 립싱크 추가) |
| X-A08 | 굿즈 디자인 생성 → POD 목업·판매 등록 | "우리 캐릭터로 연말 머그컵" → 디자인 시안 → 머그·에코백 목업 → 상품 등록 초안 | Shopify [Editions Fall '26 'Design generation and print-on-demand'](https://www.shopify.com/editions/fall2026) (Sidekick, 상태 미표기) | gpt-image-2.5(디자인·목업 합성) + 상품 등록 MCP(APIM) + 사람 검수(타사 IP 유사성) | S | 신규 |
| X-A09 | 브랜드 전용 이미지 모델 | 브랜드 화보 수백 장 학습 → 신상품 사진 + 프롬프트 → 같은 톤의 캠페인 컷 | Adobe [Firefly Foundry](https://business.adobe.com/products/firefly-business/firefly-foundry.html) (엔터프라이즈 계약형, 공개 출시일 미표기) | Azure ML GPU에서 오픈 이미지 모델 LoRA 학습(예: Qwen-Image, 라이선스 확인 필요) → 관리형 온라인 엔드포인트. 학습 없는 대안: gpt-image-2.5 멀티 레퍼런스로 스타일 고정 | L | 신규 |

### B. 상품·카탈로그 (5)

| ID | 데모명 | 화면 (입력 → 출력) | 원본 (벤더·URL·날짜/상태) | Azure 재현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| X-B01 | 스케치 → 실사 상품 이미지 → 3D | 디자이너 손스케치 → 실사 변형 5종(약 17초) → 1개 선택 → GLB 3D 뷰어 | AWS [aws-samples/sample-retail-sketch-to-3d](https://github.com/aws-samples/sample-retail-sketch-to-3d) (FLUX.2 + TRELLIS.2 on SageMaker, 생성 2026-06-10) | FLUX.2 pro(Foundry, 스케치 레퍼런스 편집) 또는 gpt-image-2.5 + TRELLIS.2(Azure ML/AKS GPU, MIT) + 웹 3D 뷰어 | M | 부분(B04는 사진→3D) |
| X-B02 | 브랜드 스타일링 지식그래프 | 룩북 사진 → 온톨로지로 분류 → 룩·아이템·TPO 그래프 → "하객룩 추천"을 RAG와 GraphRAG로 나란히 답하고 근거 경로 표시 | AWS [aws-samples/sample-brand-knowledge-graph-for-retail-and-cpg-ai](https://github.com/aws-samples/sample-brand-knowledge-graph-for-retail-and-cpg-ai) (re:Invent 2026 IND416 실습, 생성 2026-11-11) | GPT-6.x 비전(온톨로지 분류) + Foundry IQ knowledge graph(Preview) 또는 PostgreSQL + Apache AGE(지원 범위 확인 필요) + Foundry IQ 벡터 + Foundry Agent Service | M | 신규 |
| X-B03 | 페르소나별 상세설명 | 상품 이미지 + 페르소나(입문 러너·마라토너, MZ·시니어) + 언어 → 같은 상품의 상세설명 3종 → 세그먼트별 노출 | AWS [Guidance for Product Attribution and Personalization](https://github.com/aws-solutions-library-samples/guidance-for-product-attribution-and-personalization-using-amazon-bedrock) (생성 2026-02-25), NRF 2026 데모 'Intelligent product attribution and personalization with AI'([예고 블로그 2025-12-19](https://aws.amazon.com/blogs/industries/national-retail-federation-nrf-2026-retails-big-show-amazon-web-services-preview/)), [Retail Demo Store](https://aws-samples.github.io/retail-demo-store/Available%20Demos/) 'Personalized Product Descriptions'(NEW 표기) | GPT-6.x 비전 + Fabric(세그먼트) + App Configuration 기능 플래그(노출 분기) + Foundry 평가 | S | 부분(B01은 단일 설명, A04는 메시지) |
| X-B04 | 검색 상위 타이틀을 보고 상품명 최적화 | 자사 카탈로그 + 고의도 검색어 → 브라우저 에이전트가 쇼핑 검색결과 상위 상품명 구조를 캡처 → 상품명 점수(0–100)·빠진 키워드·개선안 | Google [adk-recipes brand-search-optimization](https://github.com/google/adk-recipes/tree/main/contrib/python/brand-search-optimization) (Gemini Computer Use, 2026-10-27) | Foundry Browser Automation(GA, KC) + Fabric(자사 검색 로그) + GPT-6.x 구조화 출력. 대상 사이트 약관 확인(쿠팡은 외부 에이전트 사전 승인 요구) | S | 신규 (H03은 AI 답변 노출) |
| X-B05 | 생성 이미지 상품 충실도 심사 | 생성된 연출컷 + 원본 상품 사진 → 로고·색상·형태·라벨 일치 항목별 점수 → 기준 미달이면 자동 재생성 | Google [GenMedia for Commerce 'Quality checks'](https://github.com/google/adk-recipes/tree/main/core/python/genmedia-for-commerce) (judge 모델, 2026-11-09), NVIDIA Catalog Enrichment 'Quality Evaluation'(VLM 채점) | GPT-6.x 비전 비교 + Microsoft-Decision-1.1(보정된 확률 점수, GA, APAC Data Zone) + 재생성 루프(Agent Framework) | S | 부분(A05는 브랜드·규제 검수) |

### C. 쇼핑 경험 (15)

| ID | 데모명 | 화면 (입력 → 출력) | 원본 (벤더·URL·날짜/상태) | Azure 재현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| X-C01 | 생성형 UI 쇼핑 답변 | 대화 → 답변 옆에 상품카드·비교표·배송 타임라인·지출 차트 위젯 → "아까 그거 다시"에 위젯 재표시 | Google [adk-recipes staged-ui-widgets](https://github.com/google/adk-recipes/tree/main/contrib/python/staged-ui-widgets) (A2UI, 2026-11-04) | Foundry Agent Service + Agent Framework AG-UI/CopilotKit 어댑터(Preview) + React 위젯 + Cosmos DB(위젯 상태) | S | 부분(C01 화면 고도화) |
| X-C02 | 화면 번호로 고르는 음성 쇼핑 | 화면에 번호 붙은 상품 진열 → "엄마 선물 8만 원 이하", "3번 더 작은 거" 음성 → 진열 갱신 → 장바구니 | AWS [aws-samples/sample-voice-ai-shopping-with-strands-decider-and-amazon-nova-sonic](https://github.com/aws-samples/sample-voice-ai-shopping-with-strands-decider-and-amazon-nova-sonic) (Strands Decider 2B + Nova 2.5 Sonic, 생성 2026-10-26) | Voice Live API(한국어 STT·HD 음성) + 경량 판단 모델(gpt-5.4-nano 또는 Microsoft-Decision-1.1) + Foundry IQ + Cosmos DB(세션·카트) | M | 신규 |
| X-C03 | 카메라로 보여 주며 대화하는 쇼핑 아바타 | 고객이 카메라로 물건을 비추며 말함 → 아바타 음성 응답 + 상품 검색·리뷰·장바구니 MCP → 관리자가 고객사 브랜드 테마로 즉시 전환 | Google [generative-ai/shopping-avatar](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/gemini/multimodal-live-api/shopping-avatar) (Gemini Live + MCP + Spanner, 2026-11-16) | Voice Live API + TTS Avatar(실시간, KC 없음 → Southeast Asia) + GPT-6.x 비전(카메라 프레임) + 장바구니 MCP(Functions) + Cosmos DB 벡터 | M | 부분(E03 키오스크 아바타, C01) |
| X-C04 | 영상으로 찾기 | 언박싱·브이로그 클립 → 등장 상품 구간·속성 인식 → 유사상품 목록, "이 장면의 가방" 선택 | NVIDIA [retail-shopping-assistant](https://github.com/NVIDIA-AI-Blueprints/retail-shopping-assistant) (사진·짧은 영상 입력, push 2026-12-04) | Content Understanding 비디오 분석기(키프레임·구간, KC 없음) + GPT-6.x 비전 + Cohere Embed-V5 멀티모달 + Foundry IQ | M | 부분(C02는 사진) |
| X-C05 | 내 방 사진 리스타일 → 가구 매칭·치수 확인 | 거실 사진 + "재팬디 스타일" → 리스타일 이미지 → 이미지 속 가구별 유사 상품 → "이 소파 들어가?" 치수 확인 | AWS [Retail Demo Store 'Room Makeover'](https://aws-samples.github.io/retail-demo-store/Available%20Demos/) (NEW 표기, 저장소 push 2026-04-14), Google [Gemini Enterprise for CX 소파 사례](https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience) (치수·반려동물 털 내구성 조건, 2026-01-11) | gpt-image-2.5 편집 + GPT-6.x 비전(가구 검출·치수 추정) + Cohere Embed-V5 + Foundry IQ(규격 필터) | M | 신규 |
| X-C06 | 평면도 → 인테리어 시안·투어 영상 | 평면도 + 스타일 → 3D 아이소메트릭 → 방별 실사 시안 → 대화로 가구 교체 → 방별 클립을 이은 투어 영상 | Google [Creative Studio 'Interior Design'](https://github.com/GoogleCloudPlatform/genmedia-creative-studio) (push 2026-12-09) | GPT-6.x 비전(방 추출) + gpt-image-2.5(아이소메트릭·실내 렌더) + Foundry IQ(가구 카탈로그) + Sora 2(사람 없는 공간 영상) + Functions+FFmpeg(클립 연결) | M | 신규 |
| X-C07 | 피부 사진 분석 → 루틴·성분 추천 | 피부 사진 1~3장 + 피할 성분 → 피부 프로필 → 2~8단계 루틴 → 단계별 성분 일치 상품과 추천 이유 | AWS [Guidance for AI-Powered Skincare Analysis](https://github.com/aws-solutions-library-samples/guidance-for-ai-powered-skincare-analysis-on-aws) (멀티에이전트, 생성 2026-04-28), [Central Department Store 'CENTRAL SKIN AI'](https://press.aboutamazon.com/aws/2026/12/central-department-store-reinvents-beauty-retail-with-ai-skin-analysis-on-aws) (2026-12-02) | GPT-6.x 비전(구조화 출력) + Agent Framework 그래프 워크플로 + Foundry IQ(성분 필터) + 코드 재검증(가격·제외 성분) + Foundry Guardrails. 얼굴 사진 처리 동의·보관 정책 필요 | M | 신규 (E03은 이 사례를 레퍼런스로만 인용) |
| X-C08 | 바코드 스캔 → 내 기준 성분·알레르기 해설 | 바코드 스캔 → 내 식단·알레르기 기준으로 성분·영양 해설 → 대체 상품 | AWS [aws-samples/serverless-genai-food-analyzer-app](https://github.com/aws-samples/serverless-genai-food-analyzer-app) (AWS Hackathon France 2024 우승작, push 2026-04-06) | 웹 바코드 스캐너 + 상품 DB(Cosmos DB) + GPT-6.x(개인화 해설) + Foundry IQ(대체 상품) | S | 신규 (B03은 B2B 라벨 검수) |
| X-C09 | 품절 대체상품 추천 | 품절 상품 → 맛·용량·가격 근거를 붙인 대체 후보 3개 → 고객이 "대체 허용"을 미리 설정 | AWS [Guidance for Product Substitutions](https://github.com/aws-solutions-library-samples/guidance-for-product-substitutions-on-aws) (OpenSearch kNN, 생성 2023-07, push 2024-10) | Foundry IQ 벡터 + GPT-6.x 재순위·설명 + 재고 MCP | S | 신규 |
| X-C10 | 호환성 확인 어시스턴트 | "2021년식 SUV 와이퍼 뭐 맞아?", "이 프린터 토너" → 호환 부품·재고·장착 매뉴얼 근거 | AWS [aws-samples/bedrock-agent-carpart-lookup](https://github.com/aws-samples/bedrock-agent-carpart-lookup) (생성 2024-08, push 2026-04-13) | Foundry IQ(호환 매트릭스 필터 인덱스 + 매뉴얼 RAG) + Foundry Agent(OpenAPI 재고) | S | 신규 |
| X-C11 | 관심사 등록 → 신상·재입고 알림 | "캠핑 감성 조명 신상 나오면 알려 줘" → 주기적 탐색 → 조건에 맞는 신상·재입고·할인 알림 | Amazon [Interests](https://www.aboutamazon.com/news/retail/amazon-agentic-ai-gen-ai-shopping) (2025, 생성자 약 20%가 추천 상품을 장바구니에 담음) | Foundry Agent Service Routines(Preview) + Memory(Preview) + Foundry IQ + 알림(ACS SMS·이메일. 카카오 비즈메시지는 파트너 연동) | S | 신규 |
| X-C12 | 목표가 도달 시 승인형 자동구매 | "이 운동화 8만 원 이하면 사 줘" → 가격 감시 → 조건 충족 → 푸시로 최종 승인 → 결제 | Amazon [Alexa for Shopping 'Auto Buy'](https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant) (2026-05-13), Google [agentic checkout](https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/) (2025-11-13, 미국) | Foundry Routines(Preview) + Functions(가격 감시) + H05의 승인·결제 토큰 흐름 재사용 | M | 부분(H05) |
| X-C13 | 장바구니 코치 | 장바구니 → "5,400원 더 담으면 무료배송·쿠폰 구간" + 어울리는 추가 상품. 금액은 코드로 계산 | Salesforce ['Approaching Discounts'](https://www.salesforce.com/commerce/innovations/) (Dreamforce '26, GA Now), 동원몰 AI 쇼핑 어시스턴트(AWS AgentCore, 2026-10, [AWS 블로그](https://aws.amazon.com/ko/blogs/tech/dongwon-ai-shopping-assistant/)) | Foundry Agent + 프로모션 규칙 계산(코드 도구) + Foundry IQ(연관상품) | S | 부분(C01) |
| X-C14 | 메신저 커머스 + 판매자 명령 채널 | 웹 주문 → 메신저로 주문확인·만족도 조사·환불 대화 → 판매자는 별도 채팅에서 재고 알림을 받고 "42번 발송" 명령 | AWS [aws-samples/sample-conversational-commerce-openclaw-eum](https://github.com/aws-samples/sample-conversational-commerce-openclaw-eum) (WhatsApp + Telegram, 생성 2026-05-29), VTEX ['WhatsApp Store'](https://www.vtex.com/en-us/press/vtex-vision-ai-native-commerce-suite-2026/) (2026-04-16, 출시일 미표기) | ACS Advanced Messaging(WhatsApp). 국내는 카카오 비즈메시지 파트너 연동 + Foundry Agent + Teams(판매자 채널, 승인 카드) + 주문 MCP | M | 신규 |
| X-C15 | 외식·카페 옴니채널 음성 주문 | 키오스크·드라이브스루·전화 음성 주문 → 주문 상태를 POS·화면에 실시간 동기화 → 추천 옵션 표시 → 직원 개입 | Google [Food Ordering AI Agent](https://docs.cloud.google.com/food-ai/ordering-integration) (BidiProcessOrder v1beta, 상태 미표기; Papa Johns 첫 옴니채널 고객, 2026-01-11), NVIDIA [BYTE by Yum!](https://www.nvidia.com/en-us/industries/retail/smart-stores/) (Taco Bell·KFC), AWS [레스토랑 전화 AI 호스트](https://github.com/aws-samples/sample-restaurant-telephony-ai-host-using-amazon-connect-customer) (생성 2026-05-15) | Voice Live API + Foundry voice agent(Teams Phone/Twilio) + POS·메뉴 MCP + 주문 상태 WebSocket(Web PubSub) | M | 부분(D01은 CS 음성) |

### D. 고객 서비스 (6)

| ID | 데모명 | 화면 (입력 → 출력) | 원본 (벤더·URL·날짜/상태) | Azure 재현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| X-D01 | 이커머스 사기 의심 조사 | 고객 ID·거래 → 거래·로그인·기기·상담 이력과 사기 플레이북을 MCP로 조회 → 추론 과정을 실시간 표시 → 판정과 근거 | AWS [aws-samples/sample-mcp-fraud-investigation-agent](https://github.com/aws-samples/sample-mcp-fraud-investigation-agent) (생성 2026-08-12), NVIDIA [financial-fraud-detection](https://github.com/NVIDIA-AI-Blueprints/financial-fraud-detection) (push 2026-12-01) | Foundry Agent Service + APIM MCP(거래·로그인 DB) + Foundry IQ(플레이북) + Fabric(이상 점수) | M | 신규 |
| X-D02 | 차지백·결제 분쟁 대응문 | 분쟁 사유코드 + 주문·배송·대화 증빙 → 카드사별 대응문과 증빙 묶음 | Shopify [Fall '26 'AI-generated chargeback responses', Shopify Protect](https://www.shopify.com/editions/fall2026) (Protect는 "rolling out soon") | GPT-6.x + 주문·배송 MCP + Content Understanding(증빙 문서) + 사람 승인 | S | 신규 |
| X-D03 | 색상·사이즈 불만 진단 → 매장 재고 교환·보상 | "파운데이션 색이 안 맞아요" + 사진 → 쉐이드 매칭 → 가까운 매장 재고로 교환 예약 + 적립금 지급(한도 초과는 승인) | Google [Gemini Enterprise for CX 'active problem solving' 사례](https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience) (2026-01-11, 고객사 미표기) | GPT-6.x 비전 + 재고 MCP + 보상 정책 RAG(Foundry IQ) + Agent Framework 승인 한도 | M | 부분(D02 반품 심사) |
| X-D04 | 상담원 롤플레이 시뮬레이터 | 가상 고객(화난 고객·외국인 고객 페르소나)이 음성으로 문의 → 신입 상담원 응대 → 루브릭 채점·코칭 | Google [Gemini Enterprise for CX 'personalized simulations train staff'](https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience) (2026-01-11) | Voice Live API + GPT-6.x(페르소나) + Foundry 평가 rubric evaluators(Preview) | S | 신규 |
| X-D05 | 상담 로그 → 에이전트 초안 자동 생성 | 상담 기록·매뉴얼 업로드 → 의도·처리 흐름 추출 → 에이전트 초안 + 테스트 대화셋 → 시뮬레이션 | Google [CX Agent Studio 'AI-builds-AI'](https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience) (2026-01-11) | GPT-6.x(흐름 추출) + Foundry Agent Service(prompt agent 생성) + Foundry 멀티턴 평가(GA) | M | 신규 |
| X-D06 | 고객 대신 매장에 전화해 재고 확인 | "근처 매장에 이 장난감 있는지 물어봐 줘" → AI가 매장 3곳에 전화 → 재고·가격 확인 → 결과 문자 | Google [Let Google Call](https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/) (2025-11-13, 미국) | Foundry voice agent 아웃바운드 call-job API + Teams Phone/ACS + 결과 SMS. AI 통화 고지·녹취 동의 등 국내 규정 확인 | M | 신규 |

### E. 매장 운영 (6)

| ID | 데모명 | 화면 (입력 → 출력) | 원본 (벤더·URL·날짜/상태) | Azure 재현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| X-E01 | 매장 CCTV 자연어 검색·요약 | "어제 오후 계산대 대기 5명 넘은 구간" → 해당 클립 + 요약 리포트, 구역별 혼잡 히트맵 | NVIDIA [Video Search and Summarization](https://github.com/NVIDIA-AI-Blueprints/video-search-and-summarization) (push 2026-12-09), AWS [Guidance for Retail Video Analytics](https://github.com/aws-solutions-library-samples/guidance-for-capturning-retail-video-analytics-on-aws) (push 2025-06-04) | Content Understanding 비디오 분석기(요약·구간. 약 1FPS·512px 한계) + Foundry IQ(구간 인덱스) + GPT-6.x. 정밀 분석은 VSS를 AKS GPU 또는 Azure Local(매장 엣지)에 배포. 비식별화 필수 | M | 신규 |
| X-E02 | 셀프계산대 손실방지 알림 검증 | 계산대 영상 + POS 스캔 로그 → 미스캔 의심 구간 → VLM 2차 검증 → 직원 태블릿 알림 | NVIDIA [Retail Loss Prevention AI workflow](https://www.nvidia.com/en-gb/ai-data-science/ai-workflows/retail-loss-prevention/) (Metropolis, 날짜 미표기), Everseen 셀프계산대 15만 대 이상([NVIDIA 스마트스토어](https://www.nvidia.com/en-us/industries/retail/smart-stores/)) | Azure Local(엣지 GPU) + 커스텀 검출 모델(Azure ML) + GPT-6.x 비전 2차 검증 + Fabric Real-Time Intelligence 알림 | L | 신규 |
| X-E03 | 플래노그램 생성·실물 비교 | 상품 목록·매대 규격 → 플래노그램 초안 → 매대 사진과 비교 → 위치 불일치 표시 | AWS [Guidance for Managing Planograms with Amazon Bedrock](https://github.com/aws-solutions-library-samples/guidance-for-managing-planograms-with-amazon-bedrock) (생성 2025-04, push 2026-01-08) | GPT-6.x(배치안 구조화 출력) + 코드 제약 검증 + GPT-6.x 비전 비교 | M | 부분(E02는 결품 점검만) |
| X-E04 | 매장 디지털 트윈 진열 시뮬레이션 | 매장 3D 트윈에서 진열 변경안 → 동선·노출 시뮬레이션 → 안별 비교 → 직원이 트윈에 메모 | NVIDIA Omniverse [스토어 디지털 트윈](https://www.nvidia.com/en-us/industries/retail/smart-stores/) (Lowe's 플래노그램 시나리오 수백 개), [Lowe's Innovation Labs](https://www.lowesinnovationlabs.com/projects/store-digital-twin) | three.js/Babylon.js 트윈 + Fabric Real-Time Intelligence + GPT-6.x(변경안 생성·설명). 고충실도는 Omniverse를 Azure GPU VM에 배포(제공 형태 확인 필요) | L | 신규 |
| X-E05 | 매장 직원 퇴근 전 음성 체크인 → 점포 리포트 | 직원이 음성으로 오늘 이슈를 답함 → AI가 꼬리 질문 → 점포별 요약·개선 제안 → 본사 대시보드 | AWS [aws-samples/sample-store-manager-agent-for-retail-tech 'SMART'](https://github.com/aws-samples/sample-store-manager-agent-for-retail-tech) (일본어, 생성 2026-04-03) | Azure Speech 실시간 STT(KC) + Foundry Agent(인터뷰) + Fabric(OneLake) + Teams | S | 부분(E04는 본사→점장 방향 브리핑) |
| X-E06 | 외식 매장 주방 장비·식자재 관제 | 냉장고 온도·재고·근무표 → 이상 감지 → 정비 티켓 자동 생성 → 점장이 음성으로 "이번 주 식자재 원가?" → 3D 매장 트윈에 상태 표시 | AWS [Guidance for Restaurant Monitoring Agents](https://github.com/aws-solutions-library-samples/guidance-for-restaurant-monitoring-agents-on-aws) (push 2026-09-30), [aws-samples/sample-restaurant-manager-agent](https://github.com/aws-samples/sample-restaurant-manager-agent) (매장 시스템 아웃바운드 원격 호출, 생성 2026-10-30), re:Invent 2026 IND406 'The Agentic Restaurant'([가이드 2026-11-18](https://aws.amazon.com/blogs/industries/your-guide-to-retail-and-consumer-goods-at-reinvent-2026/)) | IoT Hub + Fabric Real-Time Intelligence + Foundry Agent(장비·재고·근무·티켓 도구) + Voice Live + Azure Relay Hybrid Connections(매장 내부 시스템 호출) + three.js 트윈 | M | 신규 |

### F. 머천다이징·가격·공급망 (10)

| ID | 데모명 | 화면 (입력 → 출력) | 원본 (벤더·URL·날짜/상태) | Azure 재현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| X-F01 | 가격 전략 멀티에이전트 + 위험도별 승인 | 목표 선택 → 경쟁·수요·시장 에이전트 병렬 실행 → 가격 시나리오 5개 → 원가 미만·MAP 가드레일 → 저위험 자동승인, 고위험은 사유 기재 후 상향 승인 → 실행 후 매출·마진 편차 감시 | AWS [aws-samples/sample-agentic-retail-dynamic-pricing-demo](https://github.com/aws-samples/sample-agentic-retail-dynamic-pricing-demo) (에이전트 6개, 생성 2026-07-10), [Guidance for a Retail Pricing Agent](https://github.com/aws-solutions-library-samples/guidance-for-retail-pricing-agent-on-aws) (생성 2026-02-25), commercetools [dynamic pricing agents](https://commercetools.com/press-releases/commercetools-introduces-autonomous-commerce) (2026-06-09, 예정 서술) | Agent Framework 1.0 Concurrent→Sequential 워크플로 + Foundry Agent + Fabric(원가·판매) + Entra 그룹 기반 직무 분리 + Logic Apps 승인 + 변경 불가 감사 로그 | M | 부분(F02 경쟁가 수집, F03 시뮬레이터) |
| X-F02 | 회원 등급·결제수단별 개인화 오퍼가 | 고객 ID + 상품 → 등급·제휴카드·관심 카테고리 할인 중첩 → 최소 마진 검증 → 1:1 오퍼 문구·만료일 | AWS [aws-samples/sample-ai-price-promotions-reccomendations](https://github.com/aws-samples/sample-ai-price-promotions-reccomendations) (생성 2026-05-07) | Foundry Agent + Fabric(멤버십·결제) + 마진 계산 코드 + GPT-6.x 카피 | S | 부분(A04는 메시지 카피) |
| X-F03 | PB 식품 콘셉트 생성 | "저당 그릭요거트, 2030 여성" → 콘셉트·배합·BOM·영양성분표·가격 분석·마케팅 카피·패키지 목업 3종 | AWS [Guidance for Generating Food Concepts](https://github.com/aws-solutions-library-samples/guidance-for-generating-food-concepts-using-amazon-bedrock) (생성 2026-03-13) | GPT-6.x + Code Interpreter(원가·영양 계산) + Foundry IQ(원료 DB) + gpt-image-2.5(패키지 목업, 한글 표기 실측) | S | 부분(G03 트렌드→콘셉트) |
| X-F04 | 신상품 개발 멀티에이전트 | 전략·타깃·아이디어를 단계별로 질문 → 디자인 시안 → 가상 소비자 페르소나 평가 → BOM(공급사·단가) → 시장·손익분기 보고서 | AWS NRF 2026 [The Luggage Lab](https://aws.amazon.com/blogs/industries/the-luggage-lab-accelerate-product-innovation-with-aws-generative-ai-services/) (블로그 2026-03-25) | Foundry Agent Service(Deep Research·Foundry IQ) + gpt-image-2.5 + GPT-6.x 합성 페르소나 패널 + Code Interpreter(BOM·손익) + 단계별 사람 승인. 페르소나 패널만 떼어 단독 데모로도 쓸 수 있음 | M | 부분(G03, I01) |
| X-F05 | 창고 운영 멀티에이전트 | 시나리오(인력 부족 + 웨이브 마감 위험) → OBSERVE→REASON→PROPOSE→DECIDE 단계 레일 → 사람 승인 → 실행. "왜 패킹이 느려?"에 답하는 코파일럿 | NVIDIA [Multi-Agent Intelligent Warehouse](https://github.com/NVIDIA-AI-Blueprints/Multi-Agent-Intelligent-Warehouse) (NRF 2026, 생성 2025-11-03, push 2026-12-07) | Agent Framework 그래프 워크플로(체크포인트) + Foundry Agent + Fabric Real-Time Intelligence(WMS 이벤트) + Teams 승인 + Entra Agent ID | M | 신규 |
| X-F06 | 조달·공급사 리스크 최적화 | 확률 수요예측(P10/P50/P90) → 비용·리스크·리드타임 파레토 조달안 3종 → 지정학 시나리오(해협·관세·파업) → 구매요청서 | AWS [aws-samples/sample-predictive-supply-chain-orchestrator](https://github.com/aws-samples/sample-predictive-supply-chain-orchestrator) (Chronos-2 + 최적화 + Neptune, 생성 2026-06-12) | Azure ML(오픈 시계열 모델) + Code Interpreter(최적화) + 공급사 그래프(Cosmos DB/PostgreSQL) + Foundry Agent | L | 부분(F01 수요예측, F04 협상) |
| X-F07 | 주문 출고지 라우팅 + 자연어 조정 | 주문 흐름 → 비용이 가장 낮은 출고지·택배사 배정 → "부산 센터 오늘 출고 제외" 한 줄 → 규칙 즉시 변경·재배정 | Salesforce [OMS 'Cost-Based Order Routing'](https://www.salesforce.com/commerce/innovations/) (GA Sept '26) + 자연어 라우팅 조정(상태 미표기), commercetools [fulfillment routing agents](https://commercetools.com/press-releases/commercetools-introduces-autonomous-commerce) (2026-06-09, 예정) | Foundry Agent + OMS MCP + 비용 최적화 코드(필요 시 NVIDIA cuOpt를 AKS에) + Fabric | M | 신규 |
| X-F08 | 검색 머천다이징 에이전트 | "캠핑 기획전 상품 상단 고정, 품절 임박은 내려" → 검색 규칙 변경 미리보기 → 승인 → 적용 | Salesforce [Merchandising Agent](https://www.salesforce.com/commerce/innovations/) (B2B GA Aug '26, B2C Sept '26) | Foundry IQ scoring profile·부스팅 API를 MCP 도구로 노출 + Foundry Agent + 변경 승인·롤백 | S | 신규 (06 보고서 언급, 카탈로그 미반영) |
| X-F09 | 신선식품 입고 품질 판정 | 입고 박스 사진 → 등급·결함·클레임 근거 → 반품·할인 처리안 | Google [Albertsons 물류센터 신선품 검사](https://cloud.google.com/blog/ko/products/ai-machine-learning/welcome-to-gemini-at-work-2026?hl=ko) (Gemini at Work, 2026-10) | GPT-6.x 비전 구조화 출력 + 필요 시 Azure ML 커스텀 모델 + Foundry 평가 | S | 부분(E02에 레퍼런스로만 인용) |
| X-F10 | 판매 아이디어 → 상품 소싱 에이전트 | "1인 가구용 캠핑 키친 팔고 싶어" → 공급처 상품 탐색·비교(원가·리드타임) → 위탁 상품 가져오기 초안 | Shopify [Fall '26 'Product sourcing in agents'](https://www.shopify.com/editions/fall2026) (Shopify Collective, 상태 미표기) | Foundry Agent + Web IQ Commerce(Private Preview, 한국 데이터 커버리지 미확인) 또는 공급사 API·Browser Automation + 상품 등록 MCP | M | 신규 |

### G. 리테일미디어·인사이트 (4)

| ID | 데모명 | 화면 (입력 → 출력) | 원본 (벤더·URL·날짜/상태) | Azure 재현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| X-G01 | 출점 입지 분석 에이전트 | "성수동 카페 출점" → 웹 트렌드 검증 → 경쟁점 지도 → 포화도 계산 → 전략 추천 → HTML 보고서 | Google [generative-ai 'Retail AI Location Strategy'](https://github.com/GoogleCloudPlatform/generative-ai/blob/main/gemini/use-cases/retail/retail_ai_location_strategy_gemini_3.ipynb) (Gemini 3, 2026-05-28) | Foundry Agent + Web Search(Web IQ, Places) + Code Interpreter + 국내 지도 API MCP(Azure Maps 한국 데이터는 간소화) + 상권 공공데이터 | M | 신규 |
| X-G02 | 입점 브랜드·벤더용 통합 판매 분석 | 브랜드사가 "지난주 어느 채널에서 왜 빠졌나" 질문 → 판매·광고·재고 통합 질의 → 차트·원인·조치 | re:Invent 2026 [IND3307 'Unified Commerce Intelligence for Amazon vendors on AWS Quick'](https://aws.amazon.com/blogs/industries/your-guide-to-retail-and-consumer-goods-at-reinvent-2026/) (세션 내용 미확인), VTEX ['AI Insights for Brands'](https://www.vtex.com/en-us/press/vtex-vision-ai-native-commerce-suite-2026/) (2026-04-16, 출시일 미표기) | Fabric data agent + Fabric IQ(온톨로지) + 브랜드별 행 수준 보안 + Foundry Agent | M | 부분(G01은 본사용, I02는 규정·정산 문의) |
| X-G03 | 매장 사이니지 개인화 동적 광고 | 구역 혼잡·시간대·날씨·재고 → 사이니지 소재 자동 생성·교체 → 노출·매출 기여 | AWS NRF 2026 데모 ['Deliver personalized, dynamic in-store ad content'](https://aws.amazon.com/blogs/industries/national-retail-federation-nrf-2026-retails-big-show-amazon-web-services-preview/) (예고 2025-12-19, 화면 미확인), NVIDIA [In-Store Retail Media](https://www.nvidia.com/en-us/industries/retail/smart-stores/) (Instacart Caper Cart) | Fabric Real-Time Intelligence + Foundry Agent + gpt-image-2(소재) + Content Safety + 사이니지 CMS API | M | 신규 (G04는 온라인 광고) |
| X-G04 | 합성 쇼퍼 시뮬레이션 | 목표("첫 구매 전환 개선") → 가상 쇼퍼 수백 명이 사이트 탐색 → 이탈 지점 시각화 → 개선안 적용 전후 비교 | Shopify [SimGym, Sidekick 'Tested recommendations'](https://www.shopify.com/editions/fall2026) (Fall '26, 상태 미표기) | Foundry Browser Automation(병렬 세션) + GPT-6.x 페르소나 + Microsoft Clarity(실제 사용자 데이터 대조) + Fabric | M | 신규 (06에 카드만 있음) |

### H. 에이전틱 커머스 (7)

| ID | 데모명 | 화면 (입력 → 출력) | 원본 (벤더·URL·날짜/상태) | Azure 재현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| X-H01 | 크로스몰 유니버설 카트 | 여러 몰 상품을 한 장바구니에 → 가격 하락·재입고 알림 → 카드 혜택 기준 결제 추천 → 각 몰 체크아웃으로 이관 | Google [Universal Cart](https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/) (2026-10-15, 미국) | Foundry Agent + 몰별 MCP(H01 게이트웨이) + Cosmos DB(카트) + 카드 혜택 규칙 | M | 부분(H01·H05) |
| X-H02 | 자사몰 미판매 상품 대리 구매 | 자사몰에 없는 상품 → 제휴 브랜드몰에서 대신 주문(배송지·결제는 고객 승인) | Amazon [Buy for Me / Shop Direct](https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant) (2025 베타 → 2026) | Foundry Browser Automation(Live View·Take control·세션 녹화) + H05 승인 흐름. 대상 몰 약관·서면 승인 필수 | M | 신규 |
| X-H03 | AI 채널 지식베이스 승인 센터 | AI 에이전트에 공유될 회사 사실·정책·FAQ 검토·승인 → 개선 제안 → 외부 에이전트 질문에 /ask로 근거 답변 | Shopify [Fall '26 'Knowledge base for AI channels', UCP '/ask endpoint'](https://www.shopify.com/editions/fall2026) (상태 미표기) | Foundry IQ knowledge base + Logic Apps 승인 + APIM(REST /ask·MCP) | S | 부분(H02는 상품 피드) |
| X-H04 | WebMCP 스토어 도구 선언 | 자사몰 페이지가 search_catalog·update_cart·proceed_to_checkout 도구를 선언 → 브라우저 에이전트가 화면을 긁지 않고 도구 호출 → 호출 로그 | Shopify [Fall '26 'WebMCP tools'](https://www.shopify.com/editions/fall2026), AWS [browser-order-automation](https://github.com/aws-samples/sample-browser-order-automation-agentcore) (Web Bot Auth 프리뷰) | 프런트엔드 WebMCP 선언 + APIM 정책·로그 + Front Door WAF(H04 연계) | S | 부분(H01 서버 MCP, H04 트래픽) |
| X-H05 | B2B 메신저 재주문(계약가) | 거래처가 메신저로 "지난주랑 같게, 생수만 2배" → 계약가 장바구니 → 확인·결제 | Salesforce [Carter for Buyers](https://www.salesforce.com/commerce/innovations/) (WhatsApp·SMS, GA Jan '27 예정), commercetools [B2B procurement agents](https://commercetools.com/press-releases/commercetools-introduces-autonomous-commerce) (2026-06-09, 예정) | ACS Advanced Messaging(WhatsApp) 또는 카카오 비즈(파트너) + Foundry Agent + ERP MCP(계약가·여신) | S | 신규 |
| X-H06 | B2B AI 견적 | 거래처 발주 엑셀·사진·음성 → 품목 매칭 → 견적서 PDF | VTEX [B2B 'AI Quotation'](https://www.vtex.com/en-us/press/vtex-vision-ai-native-commerce-suite-2026/) (2026-04-16, 출시일 미표기) | Content Understanding + Azure Speech + Foundry IQ(품목 매칭) + 견적 템플릿 | S | 신규 |
| X-H07 | 한 줄 아이디어 → 스토어·상품·광고 창업 에이전트 | "제주 감귤 수제청 팔고 싶어" → 브랜드명·로고·상품 페이지·스토어·광고안 | re:Invent 2026 Expo 데모 'AI 에이전트로 스토어프런트·상품·광고 캠페인을 만들어 창업하기'([About Amazon](https://www.aboutamazon.com/news/aws/what-is-aws-reinvent), 04 보고서 인용), Shopify Fall '26 'Canvas in AI agents' | Foundry Agent + gpt-image-2.5 + 정적 사이트 생성(Static Web Apps) + G04 광고 에이전트 재사용 | M | 부분(I01 신상품 런칭) |

### I. 본사·백오피스 (6)

| ID | 데모명 | 화면 (입력 → 출력) | 원본 (벤더·URL·날짜/상태) | Azure 재현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| X-I01 | ERP 예외 자동 해결 | 예외 큐(단가 불일치·입고 수량 차이) → 원인 조사(발주·입고·인보이스 대조) → 해결안 → 승인 후 ERP 반영 | AWS NRF 2026 데모 ['Autonomously resolve ERP exceptions with agentic AI'](https://aws.amazon.com/blogs/industries/national-retail-federation-nrf-2026-retails-big-show-amazon-web-services-preview/) (제목만 확인, 화면 미확인) | Foundry Agent + ERP MCP(D365 F&O / SAP OData) + Agent Framework 사람 승인 단계 + Fabric | M | 신규 |
| X-I02 | 공급사 포털 발주 입력 자동화 | 발주 CSV → 브라우저 에이전트가 공급사 포털 여러 곳에 로그인·입력 → 라이브 뷰와 사람 개입 → 결과 대사 | AWS [aws-samples/sample-browser-order-automation-agentcore](https://github.com/aws-samples/sample-browser-order-automation-agentcore) (Nova Act + Playwright MCP, 생성 2025-10-08) | Foundry Browser Automation(GA, KC) + Key Vault(자격증명) + Container Apps(작업 큐) | M | 신규 (F02와 같은 도구, 다른 업무) |
| X-I03 | 판촉비 공제 3-way 매칭 | 딜시트·인보이스·스캔백 → 3-way 매칭 → 차액 분류·회계 처리 → 감사 추적 | AWS [Guidance for Trade Promotion Deduction Agents](https://github.com/aws-solutions-library-samples/guidance-for-trade-promotion-deduction-agents-using-amazon-bedrock-agentcore) (생성 2025-08-14, push 2026-09-13), NRF 2026 데모 'Trade Promotions Manager powered by AgentCore' | Content Understanding + Foundry Agent(오케스트레이터·매칭·분류) + Fabric | M | 부분(I03 문서 자동화) |
| X-I04 | 쇼핑몰 체크아웃 회귀 테스트 에이전트 | "쿠폰 적용 후 간편결제" 시나리오를 자연어로 → 브라우저 에이전트 실행 → 실패 스크린샷 리포트 | Amazon [Nova Act](https://aws.amazon.com/nova/act/) (Leo Commerce: 테스트 시나리오 작성 수주 → 수분) | Foundry Browser Automation 또는 Computer Use(KC 불가) + Playwright + GitHub Actions | S | 신규 |
| X-I05 | 신상품·SOP 자료 → 직원용 오디오 브리핑 | 신상품 PDF·SOP → 진행자 두 명의 대화형 오디오 → 매장 직원 앱에서 재생 | NVIDIA [PDF-to-Podcast](https://github.com/NVIDIA-AI-Blueprints/pdf-to-podcast) (push 2026-10-14) | Content Understanding + GPT-6.x(대본) + 한국어 HD·MAI-Voice-2 음성 2종 | S | 신규 (C07은 고객용 리뷰 오디오) |
| X-I06 | 주문 실패·트래픽 이상 트리아지 | "어제 21시 결제 실패 급증 원인" → 로그·주문·결제·봇 트래픽을 MCP로 조회 → 원인 후보·조치 | Salesforce ['Commerce Operations MCP and Agent Plugins'](https://www.salesforce.com/commerce/innovations/) (주문 실패 트리아지·봇 조사, GA Oct '26), 'AI-Powered Anomaly Detection'(GA Now) | Foundry Agent + Azure Monitor/Log Analytics 질의 도구(MCP) + Application Insights + Front Door 로그 | M | 부분(H04 트래픽 관제) |

---

## 기존 ID 레퍼런스 보강 (후보에서 뺀 중복 경쟁사 데모)

| 기존 ID | 경쟁사 데모 (벤더·URL·날짜/상태) | 보강할 장면 |
|---|---|---|
| A01·A05 | AWS [Guidance for AI-Powered Content Generation for CPG Marketing](https://github.com/aws-solutions-library-samples/guidance-for-ai-powered-content-generation-for-cpg-marketing-on-aws) (생성 2026-09-11, 생성기 11종·지역별 규제 규칙 자동 적용), Adobe Brand Intelligence·Intelligent Reflow([2026-11-10](https://news.adobe.com/news/2026/11/adobe-powers-new-era-of-creativity), 출시 예정 서술) | 규격 리플로우, 지역별 규제 문구 |
| A04·G04 | Shopify Campaign Autopilot([Fall '26](https://www.shopify.com/editions/fall2026)), VTEX AI Campaign Management([2026-04-16](https://www.vtex.com/en-us/press/vtex-vision-ai-native-commerce-suite-2026/)), commercetools campaign·promotion agents([2026-06-09](https://commercetools.com/press-releases/commercetools-introduces-autonomous-commerce), 예정), AWS NRF 2026 'Accelerate marketing effectiveness with AI agents' | 목표 한 줄 → 오디언스·할인·채널 집행 |
| A05 | Adobe Firefly Always-on agents(Preview, 2026-11-10), Google [adk-recipes on-brand-genmedia](https://github.com/google/adk-recipes/tree/main/contrib/python/on-brand-genmedia) (2026-10-20) | 상시 백그라운드 검수 |
| B01 | AWS [Guidance for Personalized Retail Seller Listings](https://github.com/aws-solutions-library-samples/guidance-for-personalized-retail-seller-listings-on-aws) (생성 2025-12-29, 매뉴얼 PDF + 이미지 → 설명·하이라이트·검색 키워드), [aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding) (push 2026-11-27), NVIDIA Catalog Enrichment FAQ·Web Insights | 매뉴얼 기반 FAQ, 웹 평판 요약 |
| B02 | NVIDIA [Retail Catalog Enrichment](https://github.com/NVIDIA-AI-Blueprints/Retail-Catalog-Enrichment), Salesforce Agentic Product Categorization([GA Sept '26](https://www.salesforce.com/commerce/innovations/)), AWS [Guidance for PIM](https://github.com/aws-solutions-library-samples/guidance-for-product-information-management-on-aws) (생성 2026-03-30) | ACP·UCP 스키마 내보내기까지 한 화면 |
| B03 | NVIDIA Catalog Enrichment 'Policy Compliance'(정책 PDF RAG) | 정책 문서 업로드형 검사 |
| B04 | NVIDIA [3d-object-generation](https://github.com/NVIDIA-AI-Blueprints/3d-object-generation) (push 2026-02-24), Catalog Enrichment의 TRELLIS 3D | TRELLIS NIM 컨테이너 |
| C01 | AWS [ARIA](https://github.com/aws-samples/sample-agentic-shopping-assistant) (생성 2026-11-20, 한국어 문서 동봉), NVIDIA [retail-shopping-assistant](https://github.com/NVIDIA-AI-Blueprints/retail-shopping-assistant), Salesforce Carter(Page Awareness·Cross-Sell GA Oct '26, Product Comparisons GA), VTEX AI Personal Shopper, AWS [Guidance for Retail Hyper Personalization](https://github.com/aws-solutions-library-samples/guidance-for-retail-hyper-personalization-on-aws) (생성 2026-06-15), AWS [StoreAI](https://github.com/aws-samples/sample-storeai-retail-shopping-assistant) (생성 2026-07-28) | 현재 페이지 맥락 인식, 카트 금액은 코드로 계산, 도구 권한 재검사 |
| C03 | Google [adk-recipes retail-virtual-tryon](https://github.com/google/adk-recipes/tree/main/contrib/python/retail-virtual-tryon), GenMedia for Commerce(최대 20개 상품 착장), AWS [Guidance for Virtual Try-Ons](https://github.com/aws-solutions-library-samples/guidance-for-virtual-try-ons-on-aws) (Nova Canvas 의존, push 2026-03-27), AWS StoreAI(FASHN VTON·Qwen-Image-Edit) | 여러 벌 착장, 심사 루프 |
| C04 | AWS food analyzer(냉장고 사진 → 레시피), [smart-shopping-list](https://github.com/aws-samples/smart-shopping-list) | — |
| C07 | Amazon Help Me Decide, Shopping guides([2025-11-18](https://www.aboutamazon.com/news/retail/amazon-agentic-ai-gen-ai-shopping)) | 후보 중 하나 고르기, 카테고리 구매 가이드 |
| D01 | NVIDIA [nemotron-voice-agent](https://github.com/NVIDIA-AI-Blueprints/nemotron-voice-agent), [ai-virtual-assistant](https://github.com/NVIDIA-AI-Blueprints/ai-virtual-assistant), VTEX Voice Commerce, AWS [WhatsApp 식당 주문](https://github.com/aws-samples/sample-multimodal-whatsapp-restaurant-agent) (생성 2026-06-22) | 음성 주문·조회 |
| D02 | VTEX Autonomous Post-Sales(자동화 91% 이상 주장), Salesforce Exchange Price Match(GA Now), Google CX 파손 가전 사진 판정, AWS [sample-retail-apis-to-mcp-gateway](https://github.com/aws-samples/sample-retail-apis-to-mcp-gateway) (환불 시 매니저 승인 대기, 생성 2026-11-02) | 사진 판정, 승인 대기 UI |
| D03 | Google CX Agent Studio adaptive scorecards([2026-01-11](https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience)) | 자연어 질의형 QA 분석 |
| E01 | Salesforce Agent for Store Associates(GA Jan '27), NVIDIA SandStar(재진열 우선순위·SOP), The Mall Group 정책 에이전트([2026-12-01](https://press.aboutamazon.com/aws/2026/12/thailands-the-mall-group-gives-employees-policy-answers-90-faster-with-an-ai-agent-built-on-aws)) | POS 연계 재고 조회·결제 |
| E02 | NVIDIA 페이지의 Simbe 진열 스캔 로봇(결품 절반 이상 감소 주장) | 로봇·고정 카메라 입력 |
| E03 | Google shopping-avatar, NVIDIA [digital-human](https://github.com/NVIDIA-AI-Blueprints/digital-human) (2025-07) | — |
| E04 | re:Invent 2026 IND3334 Jack in the Box 개인화 점포 리포트 | — |
| F01 | re:Invent 2026 IND366 Chronos 2 제로샷 수요예측, Google [retail-data-to-ai-workshop](https://github.com/GoogleCloudPlatform/retail-data-to-ai-workshop) (결품 방지 멀티에이전트, push 2026-11-30), commercetools inventory·reordering agents(예정) | 제로샷 시계열 모델 |
| F02·F03 | Shopify Smart Pricing(Fall '26) | — |
| G01 | re:Invent 2026 IND367 Semantic Intelligence Layer, Shopify ChatGPT sidebar | 시맨틱 레이어(Fabric IQ) |
| H01 | commercetools [AgenticLift](https://commercetools.com/press-releases/commercetools-launches-agenticlift) (2026-01-21), Shopify One MCP·UCP, AWS sample-retail-apis-to-mcp-gateway, NVIDIA Retail Agentic Commerce | 레거시 시스템 연결 |
| H03 | AWS [sample-generative-engine-optimization](https://github.com/aws-samples/sample-generative-engine-optimization) ('be cited / be called' + 인용 점유율 루프, 2026-11-06) | 인용 점유율 측정 루프 |
| H04 | Salesforce Verified Bot Matching(GA Oct '26), re:Invent 2026 NET331(쇼핑 에이전트 트래픽 CloudFront 패턴) | 검증된 봇 식별 |
| H05·H06 | NVIDIA [Retail Agentic Commerce](https://github.com/NVIDIA-AI-Blueprints/Retail-Agentic-Commerce) (프로모션·추천·사후 메시지 에이전트, ACP·UCP 활동 패널, 생성 2026-01-05), Shopify Shop Pay in agents, Google Direct Offers(2026-01 파일럿) | 체크아웃 중 할인 제안 |
| I01 | commercetools MosAIc(Shoptalk Europe 2026-06 프리뷰), Adobe CX Enterprise Coworker(2026-11-10) | 목표 → 다중 에이전트 조율 |
| I04 | Google [adk-recipes ambient-quality-agent](https://github.com/google/adk-recipes/tree/main/core/python/ambient-quality-agent) (2026-12-05), NVIDIA [data-flywheel](https://github.com/NVIDIA-AI-Blueprints/data-flywheel)·llm-router, AWS StoreAI의 상호작용당 AI 비용 표시 | 운영 대화 결함 자동 진단, 실시간 비용 표시 |

---

## 데모 사이트 구성에 참고할 장치

| 장치 | 원본 | 데모 사이트 적용 |
|---|---|---|
| 자판기 메타포 진입 화면 | AWS re:Invent 2026 'AI-Powered Bodega'(Venetian Expo Booth 111): 실물 크기 자판기 터치스크린에서 상품을 누르면 애니메이션이 기술을 소개하고 라이브 데모 스테이션으로 안내. 스테이션 3개, 고객 사례 6개(Amazon.com, Kate Spade, Lululemon, Mondelez, Peloton, Taco Bell) [가이드 2026-11-18](https://aws.amazon.com/blogs/industries/your-guide-to-retail-and-consumer-goods-at-reinvent-2026/) | 첫 화면을 가상 매장 진열대로 만들고, 상품을 누르면 해당 데모로 이동 |
| 프로토콜·에이전트 활동 패널 | NVIDIA Retail Agentic Commerce 데모 UI | 모든 에이전트 데모에 '무엇을 호출했나' 사이드 패널을 공통으로 둠 |
| 고객사 브랜드 테마 즉시 전환 | Google shopping-avatar 관리자 화면 | 고객사 로고·색으로 같은 데모를 바로 바꿔 시연 |
| 상호작용당 AI 비용 표시 | AWS StoreAI | 채팅·착용·음성별 비용 누계 표시(I04와 연결) |
| 비싼 생성 전 확인 | Google GenMedia for Commerce("Shall I generate?") | 영상·이미지 생성 전에 확인 단계 |
| 'How it works' 탭 | AWS brand knowledge graph 샘플(탭마다 아키텍처·요청 흐름·코드) | 데모마다 아키텍처 보기 토글 |

---

## 제외한 후보

| 후보 | 제외 이유 |
|---|---|
| NVIDIA [3D Guided GenAI](https://github.com/NVIDIA-AI-Blueprints/3d-guided-genai-rtx) (Blender 구도 → FLUX.1-dev depth) | 비상업 라이선스, Windows RTX 전용. Azure에서 같은 깊이 제어 경로를 확인하지 못함 |
| AWS Guidance for Realtime 3D Product Visualization(GameLift Streams) | 생성형 AI 비중이 낮음 |
| AWS Guidance for Environmental Impact Factor Mapping | 2026-07 유지보수 종료 |
| AWS [Guidance for Automotive Retail Operations](https://github.com/aws-solutions-library-samples/guidance-for-automotive-retail-operations-using-agentic-ai-on-aws) (생성 2026-11-02) | 자동차 딜러 업종 |
| Google ADK personalized-shopping, customer-service | 2026-09에 저장소에서 삭제 |
| Mastercard 페이지의 NRF 2026 Gemini '생일 파티 준비' 데모 | 원문 403으로 확인 불가(미확인) |
| NVIDIA-AI-IOT deepstream-retail-analytics | 2022 이후 코드 갱신 없음 |
| Amazon Retail Ad Service(Macy's 세션) | 서비스 상세 미확인, G04와 중복 |

---

## 미확인·주의 사항

- **원문에 상태가 없는 항목**
  - Shopify Fall '26: 에디션 날짜와 기능별 상태가 대부분 표기되지 않았다.
  - Adobe: 3D Digital Twin과 Build Product Ad의 상태가 없다.
  - VTEX Vision: 전 항목에 출시일이 없다.
  - Google: Food Ordering AI Agent는 v1beta API이고, Gemini Enterprise for CX 데모 시나리오에는 고객사 이름과 GA/Preview 표기가 없다.
  - commercetools: Autonomous Commerce 에이전트는 미래형으로 서술됐다. 유일한 데모는 MosAIc 프리뷰다.
  - NVIDIA: 손실방지 워크플로와 스마트스토어 페이지에 날짜가 없다.
- **화면을 확인하지 못한 행사 데모 (미확인)**
  - AWS NRF 2026 데모 4종(ERP 예외 해결, 공급망 의사결정, Trade Promotions Manager, 매장 내 동적 광고)은 예고 블로그의 제목만 확인했다.
  - re:Invent 2026 'AI-Powered Bodega'는 스테이션별 데모 내용이 공개되지 않았다.
  - IND3307·IND406·IND3340은 세션 제목만 확인했다. IND3340에는 아모레퍼시픽이 포함된다.
- **NVIDIA NRF 2026 부스 세부**: 블로그에 부스 시연 내용이 없다. NRF 2027(2027-01-10~12)의 NVIDIA 데모 사전 공개는 찾지 못했다. AWS 세션 ['The rise of agentic shopping: From Amazon to AWS'](https://nrfbigshow.nrf.com/session/4932)는 예정만 확인했다.
- **저장소 정보**
  - `google/adk-samples`는 `google/adk-recipes`로, `vertex-ai-creative-studio`는 `genmedia-creative-studio`로 바뀌었다. 바뀐 시점은 확인하지 못했다.
  - GitHub 날짜는 생성일과 push일이다. 발표일이 아니다.
  - 샘플 대부분은 "데모·교육용, 프로덕션 비권장"으로 명시돼 있다.
- **수치는 모두 벤더 자체 발표다**: Everseen 15만 대, Simbe 결품 절반 이상 감소, VTEX 자동화 91%, Leo Commerce 수주→수분, Amazon Interests 약 20% 등.
- **Azure 측 확인 필요**
  - Qwen-Image 라이선스와 Azure ML 학습 비용(X-A09).
  - Omniverse를 Azure에서 쓰는 제공 형태(X-E04).
  - PostgreSQL에서 Apache AGE를 쓸 수 있는 범위(X-B02).
  - ACS는 카카오톡을 지원하지 않아 파트너 연동이 필요하다(X-C11·C14·H05).
  - Azure Speech 비디오 번역의 상태와 한국어 지원(X-A07). 문서는 2026-11-30 갱신본을 봤고, 상태 표기는 확인하지 못했다.
  - Web IQ Commerce의 한국 상품 커버리지(X-F10).
- **규제·개인정보**
  - 얼굴 사진(X-C07, X-A02·A03의 인물), 매장 CCTV(X-E01·E02, 영상정보처리기기 규정), 아웃바운드 AI 통화(X-D06, 고지·녹취 동의)는 별도 검토가 필요하다.
  - 외부 사이트 자동화(X-B04·H02·I02)는 대상 사이트 약관과 승인 정책을 따른다. 쿠팡은 2026-12-04부터 사전 서면 승인을 요구한다.
- **조사 한도**: WebSearch 15회, 그 밖은 `gh`와 WebFetch로 확인했다. SAP·BigCommerce·Oracle은 범위 밖이라 보지 않았다.

---

## 출처

**AWS**
1. Your guide to Retail and Consumer Goods at re:Invent 2026 — AWS for Industries — 2026-11-18 — https://aws.amazon.com/blogs/industries/your-guide-to-retail-and-consumer-goods-at-reinvent-2026/
2. NRF 2026: Retail's Big Show – AWS Preview — AWS for Industries — 2025-12-19 — https://aws.amazon.com/blogs/industries/national-retail-federation-nrf-2026-retails-big-show-amazon-web-services-preview/
3. The Luggage Lab — AWS for Industries — 2026-03-25 — https://aws.amazon.com/blogs/industries/the-luggage-lab-accelerate-product-innovation-with-aws-generative-ai-services/
4. Retail Demo Store, Available Demos — aws-samples — 날짜 미표기(저장소 push 2026-04-14) — https://aws-samples.github.io/retail-demo-store/Available%20Demos/
5. aws-samples 저장소(생성일): sample-agentic-retail-dynamic-pricing-demo(2026-07-10), sample-brand-knowledge-graph-for-retail-and-cpg-ai(2026-11-11), sample-retail-sketch-to-3d(2026-06-10), sample-ai-price-promotions-reccomendations(2026-05-07), sample-mcp-fraud-investigation-agent(2026-08-12), sample-browser-order-automation-agentcore(2025-10-08), sample-conversational-commerce-openclaw-eum(2026-05-29), sample-voice-ai-shopping-with-strands-decider-and-amazon-nova-sonic(2026-10-26), sample-agentic-shopping-assistant(2026-11-20), sample-store-manager-agent-for-retail-tech(2026-04-03), sample-storeai-retail-shopping-assistant(2026-07-28), bedrock-agent-carpart-lookup(2024-08-22), sample-predictive-supply-chain-orchestrator(2026-06-12), serverless-genai-food-analyzer-app(2024-05-24), sample-restaurant-manager-agent(2026-10-30), sample-restaurant-telephony-ai-host-using-amazon-connect-customer(2026-05-15), sample-multimodal-whatsapp-restaurant-agent(2026-06-22), sample-generative-engine-optimization(2026-11-06), sample-retail-apis-to-mcp-gateway(2026-11-02), aws-smart-product-onboarding(2024-12-08) — https://github.com/aws-samples/
6. aws-solutions-library-samples 가이던스(생성일): skincare-analysis(2026-04-28), generating-food-concepts(2026-03-13), product-attribution-and-personalization(2026-02-25), retail-pricing-agent(2026-02-25), restaurant-monitoring-agents(2025-09-19), managing-planograms(2025-04-04), retail-video-analytics(2024-11-06), product-substitutions(2023-07-18), trade-promotion-deduction-agents(2025-08-14), personalized-retail-seller-listings(2025-12-29), content-generation-for-cpg-marketing(2026-09-11), product-information-management(2026-03-30), retail-hyper-personalization(2026-06-15), virtual-try-ons(2025-06-24), automotive-retail-operations(2026-11-02) — https://github.com/aws-solutions-library-samples/
7. Amazon Nova Act — AWS — 2026-12-09 열람(04 보고서) — https://aws.amazon.com/nova/act/
8. How Amazon is using generative and agentic AI to transform the shopping experience — About Amazon — 2025-11-18 — https://www.aboutamazon.com/news/retail/amazon-agentic-ai-gen-ai-shopping
9. Alexa for Shopping — About Amazon — 2026-05-13 — https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant
10. AWS re:Invent 2026: what to expect — About Amazon — 2026 — https://www.aboutamazon.com/news/aws/what-is-aws-reinvent
11. Central Department Store CENTRAL SKIN AI — Amazon Press — 2026-12-02 — https://press.aboutamazon.com/aws/2026/12/central-department-store-reinvents-beauty-retail-with-ai-skin-analysis-on-aws
12. The Mall Group 정책 에이전트 — Amazon Press — 2026-12-01 — https://press.aboutamazon.com/aws/2026/12/thailands-the-mall-group-gives-employees-policy-answers-90-faster-with-an-ai-agent-built-on-aws
13. 동원F&B AI 쇼핑 어시스턴트 — AWS 기술 블로그 — 2026-10(04 보고서) — https://aws.amazon.com/ko/blogs/tech/dongwon-ai-shopping-assistant/

**Google**
14. google/adk-recipes(구 adk-samples): genmedia-for-commerce(2026-11-09), retail-virtual-tryon(2026-10-07), brand-search-optimization(2026-10-27), staged-ui-widgets(2026-11-04), ambient-quality-agent(2026-12-05), on-brand-genmedia(2026-10-20) — 경로별 마지막 커밋일 — https://github.com/google/adk-recipes
15. GoogleCloudPlatform/genmedia-creative-studio(구 vertex-ai-creative-studio): Shop the Look, Starter Pack, Interior Design 워크플로 문서 — push 2026-12-09 — https://github.com/GoogleCloudPlatform/genmedia-creative-studio
16. generative-ai/shopping-avatar — 2026-11-16 — https://github.com/GoogleCloudPlatform/generative-ai/tree/main/gemini/multimodal-live-api/shopping-avatar
17. generative-ai Retail AI Location Strategy 노트북 — 2026-05-28 — https://github.com/GoogleCloudPlatform/generative-ai/blob/main/gemini/use-cases/retail/retail_ai_location_strategy_gemini_3.ipynb
18. Gemini Enterprise for Customer Experience — Google Cloud Press Corner — 2026-01-11 — https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience
19. Food Ordering AI Agent integration guide — Google Cloud Docs — v1beta, 상태 미표기 — https://docs.cloud.google.com/food-ai/ordering-integration
20. Universal Cart — Google Keyword — 2026-10-15 — https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/
21. Agentic checkout, Let Google Call — Google Keyword — 2025-11-13 — https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/
22. Doppl discovery feed — Google Keyword — 2025-12-08 — https://blog.google/innovation-and-ai/models-and-research/google-labs/discover-new-outfits-try-them-on-and-shop-from-doppls-new-discovery
23. Gemini at Work 2026(Albertsons) — Google Cloud 블로그 — 2026-10 — https://cloud.google.com/blog/ko/products/ai-machine-learning/welcome-to-gemini-at-work-2026?hl=ko
24. Next '26 industry highlights — Google Cloud — 2026-05-07 — https://cloud.google.com/transform/next-26-building-the-agentic-enterprise-industry-highlights
25. retail-data-to-ai-workshop — GoogleCloudPlatform — push 2026-11-30 — https://github.com/GoogleCloudPlatform/retail-data-to-ai-workshop

**NVIDIA**
26. NVIDIA Unveils Multi-Agent Intelligent Warehouse and Catalog Enrichment AI Blueprints — NVIDIA Blog — 2026-01-09 — https://blogs.nvidia.com/blog/multi-agent-intelligent-warehouse-and-catalog-enrichment-blueprints/
27. NVIDIA-AI-Blueprints 저장소(생성 / push): Multi-Agent-Intelligent-Warehouse(2025-11-03 / 2026-12-07), Retail-Catalog-Enrichment(2025-11-03 / 2026-11-30), retail-shopping-assistant(2025-07-02 / 2026-12-04), Retail-Agentic-Commerce(2026-01-05 / 2026-12-07), video-search-and-summarization(2024-10-22 / 2026-12-09), content-localization(2026-04-07 / 2026-10-12), pdf-to-podcast(2024-12-12 / 2026-10-14), financial-fraud-detection(2025-01-27 / 2026-12-01), 3d-object-generation(2025-06-28 / 2026-02-24), data-flywheel(2025-01-17 / 2026-04-16) — https://github.com/NVIDIA-AI-Blueprints
28. NVIDIA AI Solutions for Retail(Smart Stores) — NVIDIA — 날짜 미표기 — https://www.nvidia.com/en-us/industries/retail/smart-stores/
29. Retail Loss Prevention AI Workflow — NVIDIA — 날짜 미표기 — https://www.nvidia.com/en-gb/ai-data-science/ai-workflows/retail-loss-prevention/
30. Lowe's Store Digital Twin — Lowe's Innovation Labs — 날짜 미표기 — https://www.lowesinnovationlabs.com/projects/store-digital-twin

**커머스 플랫폼**
31. Shopify Editions Fall '26 — Shopify — 날짜 미표기 — https://www.shopify.com/editions/fall2026
32. Commerce Cloud Innovations, Dreamforce '26 Edition — Salesforce — 기능별 GA 일자 표기 — https://www.salesforce.com/commerce/innovations/
33. Adobe Powers a New Era of Creativity(MAX 2026) — Adobe — 2026-11-10 — https://news.adobe.com/news/2026/11/adobe-powers-new-era-of-creativity
34. Adobe Firefly Foundry — Adobe — 엔터프라이즈 제품 페이지 — https://business.adobe.com/products/firefly-business/firefly-foundry.html
35. commercetools launches AgenticLift — commercetools — 2026-01-21 — https://commercetools.com/press-releases/commercetools-launches-agenticlift
36. commercetools introduces Autonomous Commerce — commercetools — 2026-06-09 — https://commercetools.com/press-releases/commercetools-introduces-autonomous-commerce
37. VTEX Vision: AI-native commerce suite — VTEX — 2026-04-16 — https://www.vtex.com/en-us/press/vtex-vision-ai-native-commerce-suite-2026/
38. NRF 2027 세션 'The rise of agentic shopping: From Amazon to AWS' — NRF — 2027-01 예정 — https://nrfbigshow.nrf.com/session/4932

**Azure (재현 스택 확인용)**
39. Video translation overview — Microsoft Learn — 2026-11-30 갱신 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/video-translation-overview
40. Azure 서비스 상태·리전: [01-azure-platform-capabilities.md](01-azure-platform-capabilities.md), [02-visual-multimodal-genai.md](02-visual-multimodal-genai.md)
