# Azure 리테일 GenAI 데모

리테일·이커머스용 GenAI·AI 에이전트 데모를 모으는 데모 사이트 리포입니다. 모든 데모는 Azure에서 돌아갑니다.

## 구성

| 경로 | 내용 |
|---|---|
| [`docs/poc-catalog.json`](docs/poc-catalog.json) | 데모·모델 원본 (만들 데모, 모델표) |
| [`docs/models.md`](docs/models.md) | 모델 검토: 데모 유형별 추천, 리전 배치, 은퇴 모델 |
| [`docs/idea-pool.md`](docs/idea-pool.md) | 아이디어 풀 (자동 생성) |
| [`docs/report/`](docs/report/) | 데모 목록 페이지 (`template.html` + `build.mjs` → `index.html`) |
| [`docs/research/`](docs/research/) | 조사 원문 01–15 |
| `pocs/` (예정) | 데모별 폴더 `<ID>-<slug>/` |

## 데모 목록

영역 코드: A 마케팅·크리에이티브 · B 상품·카탈로그 · C 쇼핑 경험 · D 고객 서비스 · E 매장 운영 · F 머천다이징·가격·공급망 · G 리테일미디어·인사이트 · H 에이전틱 커머스 · I 본사·백오피스

<!-- CATALOG:START -->
만들 데모 131개 · Wave 1 12 · Wave 2 33 · Wave 3 86 · 아이디어 풀 136개 (기준일 2026-12-09)

| ID | 데모 | 화면 (입력 → 출력) | 모델 | 난이도 | Wave | 시작점 |
|---|---|---|---|---|---|---|
| A01 | **상품 연출컷·한글 배너 스튜디오** (KR) | 상품 사진 1장 → 누끼·시즌 연출컷·컬러 변형 → 한글 카피 배너를 채널 규격별로 → C2PA·'AI 생성' 표시 후 승인 | gpt-image-2.5-sunburst, gpt-image-2, gpt-image-2.5-flare, Azure AI Content Safety | S | W1 | [Azure-Samples/visionary-lab](https://github.com/Azure-Samples/visionary-lab) |
| A02 | **상품 숏폼 모션 광고 (자동 편집)** | 상품 사진 + 브리프 → 스토리보드 → 키프레임·누끼 생성 → 한국어 내레이션·자막(단어 타이밍) → 켄 번스·패럴랙스·전환 자동 편집 → 9:16·16:9, 1,000개 일괄 | gpt-6.2-sol, gpt-image-2.5-sunburst, Azure Speech 한국어 Neural, TTS Avatar, gpt-6.1-terra, Azure AI Content Safety (예외 옵션: MiniMax H3 Max, Kling v3 Pro, LTX v2.5 Fast·Pro) | M | W1 |  |
| A03 | **AI 쇼호스트 스튜디오** (KR) | 상품 정보 → 방송 대본 → 한국어 아바타 쇼호스트 영상 → 라이브 채팅 질문에 상품 근거로 실시간 답변, '가상인물' 표시 | TTS Avatar, Voice Live API, MAI-Voice-2.1 / Flash, gpt-6.2-sol, Foundry IQ (Azure AI Search) | M | W1 | [Speech SDK 아바타 샘플](https://github.com/Azure-Samples/cognitive-services-speech-sdk/tree/master/samples/js/browser/avatar) |
| A04 | **초개인화 CRM 메시지** | 세그먼트·신호(이탈, 쿠폰 만료, 재고 소진 임박) → 알림톡·푸시 카피와 이미지 변형 → 브랜드 톤 검수 → A/B 리포트 | gpt-6-luna, gpt-image-2.5-flare | M | W3 |  |
| A05 | **브랜드·광고 규제 검수** (KR) | 생성 이미지·영상·카피 → 브랜드 가이드·표시광고 규정·AI 생성 표시 점검 → 위반 위치와 수정안 → Teams 승인 | gpt-6.1-terra, Microsoft-Decision-1.1, Foundry IQ (Azure AI Search), Azure AI Content Safety | S | W3 | [foundry-samples human-in-the-loop](https://github.com/microsoft-foundry/foundry-samples/tree/main/samples/python/hosted-agents/langgraph/responses/07-human-in-the-loop) |
| A06 | **다국어 현지화 스튜디오** (KR) | 한국어 상세페이지·이미지 → 용어집 번역 → 이미지 속 문구 재생성 → 로케일별 배경 연출 → 다국어 더빙 | gpt-6.2-sol, gpt-image-2, MAI-Voice-2.1 / Flash, Speech 비디오 번역 (더빙) | M | W3 |  |
| A07 | **모델 비교 스튜디오 (이미지·음성)** | 같은 상품 사진·프롬프트 → 이미지 모델별 결과를 나란히, 생성 시간·장당 비용·리전 표시 / 같은 한국어 문장 → 보이스별 음성 비교 | gpt-image-2.5-sunburst, gpt-image-2, gpt-image-1.5, MAI-Image-2.7, MAI-Image-2.6, MAI-Image-2.7-Flash, Azure Speech 한국어 Neural, 한국어 HD (SunHi·Hyunsu DragonHD), MAI-Voice-2.1 / Flash | S | W1 |  |
| A08 | **룩 ↔ 플랫레이 스타터팩** | 착장 사진 → 상의·하의·신발·가방 분리 플랫레이 → 자사 유사 상품 매칭 → (역방향) 플랫레이 → 가상 모델 착장컷 | gpt-image-2.5-sunburst, gpt-6.1-terra, Cohere Embed V5, Foundry IQ (Azure AI Search) | S | W2 |  |
| A09 | **가상 모델 룩북 자동 촬영** | 상품 여러 개 + 가상 모델 → 한 벌씩 순차 합성 → 심사 모델이 원본과 비교해 재시도 → 룩북·PDP 컷, 동의·'AI 편집' 기록 | gpt-image-2.5-sunburst, MAI-Image-2.7, gpt-6.1-terra | M | W2 |  |
| A10 | **캠페인 스토리보드 (2~10컷)** | 브리프·상품 사진 → 컷별 목적·프롬프트·카피 계획 → 사람이 순서·문구 편집 → 일괄 생성·부분 재시도 → 품질 분석 | gpt-image-2, gpt-image-2.5-flare, gpt-6.2-sol | S | W3 | [Azure-Samples/visionary-lab](https://github.com/Azure-Samples/visionary-lab) |
| A11 | **매장 안내방송·오디오 광고** (KR) | 행사 정보("오후 3시 정육 타임세일") → 톤별 원고 3안 → 한국어 음성 합성(속도·감정) → 매장·채널별 MP3, 'AI 음성' 고지 | MAI-Voice-2.1 / Flash, 한국어 HD (SunHi·Hyunsu DragonHD), gpt-6-luna | S | W2 | [microsoft-ai-samples mai-voice-text-to-speech](https://github.com/microsoft-foundry/microsoft-ai-samples/tree/main/samples/mai-voice-text-to-speech) |
| A12 | **방송 하이라이트·요약 클립** (KR) | 홈쇼핑·라이브 방송 영상 → 상품 시연 장면 검출·순위 → 30초 요약 카드와 숏폼 클립·자막 → 상품 페이지에 붙이기 | Azure Content Understanding, Azure AI Video Indexer, Azure Speech STT (한국어), gpt-6.2-sol | M | W2 | [Content Understanding 영상 분석기 템플릿](https://github.com/Azure-Samples/azure-ai-content-understanding-python/tree/main/analyzer_templates) |
| A13 | **생방송 자막·고지 심의** (KR) | 방송 음성·자막 스트림 → 과장 표현·가격 오기·'가상인물' 표시 누락 실시간 경고 → 심의 담당자 확인 로그 | Azure Speech STT (한국어), gpt-6.1-terra, Microsoft-Decision-1.1, Foundry IQ (Azure AI Search) | M | W2 |  |
| A14 | **콘텐츠 성과 학습 루프** | 집행 소재와 성과 → 이긴 요인 분석(구도·문구·색) → 규칙 메모리 → 다음 생성·예산 배분에 반영 | gpt-6.1-terra, gpt-6.2-sol, gpt-image-2.5-flare | M | W3 |  |
| A15 | **라이브 커머스 채팅 모더레이션** (KR) | 라이브 채팅 스트림 → 욕설·스팸·개인정보 숨김 → 구매 질문 Top 3와 답변 초안을 쇼호스트 화면에 | Azure AI Content Safety, gpt-6-luna, Microsoft-Decision-1.1, Azure AI Language (PII) | S | W3 |  |
| A16 | **T커머스 실시간 방송 정보·리모컨 음성 주문** (KR) | 녹화 방송에 실데이터 기반 '매진 임박'·주문 수를 음성·자막으로 삽입 → 리모컨 음성 주문 → 확인 | gpt-6-luna, MAI-Voice-2.1 / Flash, Voice Live API | M | W3 |  |
| A17 | **팝업 AI 포토부스** (KR) | 방문객 사진(동의) → 브랜드 화보 스타일 변환·한글 프레임, 'AI 생성' 표시 → QR로 받기·쿠폰 | gpt-image-2.5-sunburst, gpt-image-2, gpt-6.1-terra, Azure AI Content Safety | S | W2 |  |
| B01 | **상세페이지 자동 생성** | 공급사 스펙시트(PDF)·사진 → 속성 추출 → 브랜드 톤 상세설명·FAQ·상세 이미지 → 대량은 Batch로 | Azure Content Understanding, gpt-6.2-sol, gpt-5.4-mini, gpt-image-2 | M | W1 | [MACAE content_gen 팩](https://github.com/microsoft/Multi-Agent-Custom-Automation-Engine-Solution-Accelerator/tree/main/content_packs/content_gen) |
| B02 | **카탈로그 속성 보강·정규화** | 상품 이미지·기존 속성 → 색상·소재·식이 태그 자동 부여 → 표준 카테고리 매핑 → 중복 상품 탐지 → 검수 화면 | gpt-6.1-terra, gpt-6-luna, Cohere Embed V5, Foundry IQ (Azure AI Search) | M | W3 |  |
| B03 | **라벨·표시사항 검수** (KR) | 식품·화장품 라벨 사진 → 성분·알레르기·원산지 추출 → 표시 기준·과대광고 문구 대조 → 위반 후보와 수정안 | Document Intelligence, gpt-6.1-terra, Foundry IQ (Azure AI Search) | M | W3 | [microsoft/content-processing-solution-accelerator](https://github.com/microsoft/content-processing-solution-accelerator) |
| B04 | **상품 360° 스핀·다각도 이미지** | 상품 사진 몇 장 → 다각도 이미지 세트 생성·일관성 검사 → 웹 360° 스핀 뷰어 (GLB·AR은 예외 옵션) | gpt-image-2.5-sunburst, gpt-6.1-terra (예외 옵션: TRELLIS.2 (자체 호스팅)) | M | W3 |  |
| B05 | **생성 이미지 상품 충실도 심사** | 생성 연출컷 + 원본 상품 사진 → 로고·색상·형태·라벨 항목별 점수 → 기준 미달이면 자동 재생성 | gpt-6.1-terra, Microsoft-Decision-1.1 | S | W2 |  |
| B06 | **상품 이미지 품질 자동 검수·보정** | 협력사 업로드 이미지 → 잘림·배경 오염·색 불일치·워터마크 판정 → 자동 보정본·반려 사유 → 게시 진행률 | gpt-6.1-terra, Microsoft-Decision-1.1, gpt-image-2.5-sunburst | M | W3 |  |
| B07 | **사진 한 장 → 판매글** | 휴대폰 사진 3장 → 상품 식별·제목·카테고리·속성·참고 시세 초안 → 판매자 승인 후 게시 | gpt-6.1-terra, Cohere Embed V5, Foundry IQ (Azure AI Search) | S | W2 |  |
| B08 | **생활 환산 스펙 인포그래픽** (KR) | 상품 스펙 → "10kg = 티셔츠 25장"처럼 생활 단위로 환산 → 인포그래픽을 상세페이지에 삽입 | gpt-6.1-terra, gpt-image-2 | S | W2 |  |
| B09 | **그림까지 읽는 매뉴얼 Q&A** | 도면·사진이 있는 설명서 PDF → 멀티모달 인덱싱 → "벽걸이 브래킷 나사 위치?" → 해당 그림을 인용해 답변 | Foundry IQ (Azure AI Search), gpt-6.2-sol, Document Intelligence | S | W3 | [Azure-Samples/azure-ai-search-multimodal-sample](https://github.com/Azure-Samples/azure-ai-search-multimodal-sample) |
| B10 | **가품·위해상품 리스팅 모니터링** (KR) | 리스팅 이미지·가격·문구 → 이미지 도용·이상 저가·은어 탐지 → 위험 점수 → 보류·시범구매·권리자 확인 큐 | Cohere Embed V5, gpt-6.1-terra, Microsoft-Decision-1.1, Foundry IQ (Azure AI Search) | M | W3 |  |
| B11 | **명품 정품 감정 보조** | 촬영 가이드에 따라 사진 → 체크포인트별 정품 레퍼런스 대조 → 의심 항목 표시 → 감정사가 최종 판정 | gpt-6.1-terra, Cohere Embed V5, Foundry IQ (Azure AI Search) | M | W3 |  |
| B12 | **회수·위탁 상품 검수·등급 판정** (KR) | 회수품·위탁품 사진·택 → 흠 위치·구성품 판정 → A/B/C 등급·처리 경로·판매가 → B급 상세 자동 작성 | gpt-6.1-terra, Microsoft-Decision-1.1, Cohere Embed V5, Document Intelligence | M | W3 |  |
| B13 | **상세페이지 대체텍스트·음성 설명** (KR) | 통이미지 상세페이지 → OCR·이미지 설명 → 화면낭독기용 대체텍스트·음성 미리듣기 → 검수 후 반영 | Document Intelligence, gpt-6.1-terra, gpt-6-luna, Azure Speech 한국어 Neural | S | W2 |  |
| C01 | **대화형 쇼핑 에이전트** | "내일 도착하는 4인 캠핑 텐트" → 조건 파악 → 카탈로그·리뷰 근거 비교표 위젯 → 재고·배송 약속 확인 → 장바구니 | gpt-6.2-sol, gpt-6-luna, Foundry IQ (Azure AI Search), text-embedding-3-large | M | W1 | [microsoft/customer-chatbot-solution-accelerator](https://github.com/microsoft/customer-chatbot-solution-accelerator) |
| C02 | **사진으로 찾기** | 사진 한 장 → 유사 상품 → "이거 파란색으로", "3만 원 이하로" 대화로 조건 변경 | Cohere Embed V5, gpt-6.1-terra, Foundry IQ (Azure AI Search) | S | W1 | [Azure-Samples/image-search-aisearch](https://github.com/Azure-Samples/image-search-aisearch) |
| C03 | **AI 스타일리스트 + 가상 피팅** | 체형·취향·상황 대화 → 코디 추천 → 내 사진 + 옷 이미지 합성 → 가상 피팅 이미지, '참고용' 고지 | gpt-image-2.5-sunburst, MAI-Image-2.7, gpt-6.2-sol | M | W2 |  |
| C04 | **레시피 → 장바구니** | "4인 가족 2만 원 저녁"·냉장고 사진·손글씨 목록 → 메뉴·레시피 → 재고 있는 상품으로 장바구니 | gpt-6.1-terra, gpt-6.2-sol, Foundry IQ (Azure AI Search) | S | W2 | [Azure-Samples/Cosmic-Food-RAG-app](https://github.com/Azure-Samples/Cosmic-Food-RAG-app) |
| C05 | **선물·이벤트 플래너** | "아이 생일파티 10명, 15만 원"·받는 사람·관계 → 계획·선물 후보·메시지 카드 → 예산 맞춘 장바구니 | gpt-6.2-sol, Foundry IQ (Azure AI Search) | S | W3 |  |
| C06 | **매장 다국어 쇼핑 컨시어지** (KR) | 매장 QR 접속 → 언어 자동 인식 → 매장·팝업·선물 추천 → 온라인몰 주문 연결 | gpt-6.2-sol, Foundry IQ (Azure AI Search), Azure Speech STT (한국어) | M | W3 |  |
| C07 | **리뷰 요약·구매 결정 도우미** | 리뷰 수천 개 → 장단점·사용 상황별 요약 → "하나만 고르면?" 1픽 → 오디오 요약 | gpt-6-luna, Foundry IQ (Azure AI Search), MAI-Voice-2.1 / Flash | S | W3 |  |
| C08 | **기억하는 쇼핑 어시스턴트** | "지난번 반품한 운동화 말고" → 메모리에서 사이즈·선호·반품 이력 → 추천 / 메모리 패널에서 조회·삭제 | gpt-6.2-sol, Foundry IQ (Azure AI Search) | S | W3 | [microsoft-foundry/foundry-agent-service-workshop](https://github.com/microsoft-foundry/foundry-agent-service-workshop) |
| C09 | **관심사·조건 알림** | "5만 원 이하 캠핑 의자 신상 나오면 알려 줘" → 조건 카드 저장 → 신상·재입고·할인 시 알림과 추천 이유 | gpt-6-luna, Foundry IQ (Azure AI Search) | S | W3 |  |
| C10 | **방 사진 리디자인 → 가구 매칭** | 거실 사진 + '재팬디' → 기존 가구를 지운 리디자인 이미지 → 이미지 속 가구별 유사 상품 → 치수 확인 → 장바구니 | gpt-image-2.5-sunburst, gpt-6.1-terra, Cohere Embed V5, Foundry IQ (Azure AI Search) | M | W2 | [Build26-DEM364 Zava Designer (아카이브)](https://github.com/microsoft/Build26-DEM364-simplify-app-dev-with-cloud-native-postgresql-in-azure-horizondb) |
| C11 | **뷰티 어드바이저 (피부 분석·셰이드 매칭)** (KR) | 피부 사진·고민·피할 성분 → 피부 프로필 → 루틴과 성분 근거 상품 / "지금 쓰는 쿠션 21호와 비슷한 것" → 셰이드 후보 | gpt-6.1-terra, gpt-6.2-sol, Foundry IQ (Azure AI Search) | M | W2 |  |
| C12 | **사이즈 추천 + 핏 리뷰 근거** | PDP 진입 → "M 추천: '작게 나온다' 리뷰 312건, 지난 반품 사유 '작음'" → 사이즈별 리뷰 요약 | gpt-6-luna, gpt-6.2-sol, Foundry IQ (Azure AI Search) | M | W3 |  |
| C13 | **카메라로 보여주며 묻는 쇼핑 아바타** | 고객이 카메라로 상품을 비추며 말함 → 아바타가 음성으로 답 + 상품 검색·리뷰·장바구니 | Voice Live API, TTS Avatar, gpt-6.1-terra, Foundry IQ (Azure AI Search) | M | W3 | [microsoft/voice-agent 이미지 입력 샘플 (SDK 라이선스)](https://github.com/microsoft/voice-agent/tree/main/samples/voice_agent_image_input) |
| C14 | **상품 페이지 'AI에게 묻기'** | PDP 상담 버튼 → 사이즈·소재·세탁 Q&A, 조건부 리뷰 요약, 더 싼 유사품, 비교표 → 근거 인용 | gpt-6-luna, gpt-6.2-sol, Foundry IQ (Azure AI Search) | S | W2 |  |
| C15 | **장바구니 혜택 최적 조합** (KR) | "이거 제일 싸게 사는 법" → 쿠폰·카드 할인·포인트 조합별 최종가 → "5,400원 더 담으면 무료배송" 추천 | gpt-6.2-sol | S | W2 |  |
| C16 | **음성 쇼핑 비서 (5060)** (KR) | "고구마 방송 언제 해?", "늘 먹던 우유 두 개" → 편성·주문 이력 조회 → 확인 질문 → 주문·방송 알림 | Voice Live API, 한국어 HD (SunHi·Hyunsu DragonHD), gpt-6-luna | M | W2 |  |
| C17 | **메신저 커머스 (카카오·WhatsApp)** (KR) | 주문 → 메신저로 주문 확인·만족도·환불 대화 / 판매자는 별도 채팅으로 "42번 발송" 명령 | gpt-6-luna, gpt-6.2-sol | M | W3 |  |
| C18 | **외식·카페 옴니채널 음성 주문** | 키오스크·전화·앱에서 "매운 거 빼고 2인 세트, 7시 픽업" → 메뉴 MCP → 복창·합계 → 주문, 화면에 실시간 반영 | Voice Live API, gpt-6-luna, 한국어 HD (SunHi·Hyunsu DragonHD) | M | W3 | [Azure-Samples/mcp-agent-langchainjs](https://github.com/Azure-Samples/mcp-agent-langchainjs) |
| C19 | **외국인 관광객 쇼핑 동행 (면세·즉시환급)** (KR) | 항공편·영수증 → 면세 주문 마감·인도장 안내 → 즉시환급·한도 계산(코드) → 해외 간편결제 안내·통역 | gpt-6.2-sol, Foundry IQ (Azure AI Search), Document Intelligence, Live Interpreter | M | W2 |  |
| C20 | **개인화 홈·크로스셀 + 추천 이유** (KR) | 앱 접속 → 고객별 특가 섹션 순서 변경 → 장바구니에 '같이 사면 좋은 상품'과 한 줄 이유 | gpt-6-luna, Cohere Embed V5, Foundry IQ (Azure AI Search) | M | W3 |  |
| C21 | **VIP 클라이언텔링 + 화상 상담** (KR) | 판매사원이 고객 선택 → 구매·방문·관심 브랜드 분석 → 오늘 먼저 제안할 상품·혜택·연락 문구 → 화상 상담 자막·요약 | gpt-6.2-sol, Foundry IQ (Azure AI Search), Azure Speech STT (한국어) | M | W2 |  |
| C22 | **혜택 지갑 코치 (포인트·상품권·스탬프)** (KR) | 포인트·스탬프·기프티콘 캡처 → 잔액·소멸일 정리 → 소멸 전에 쓰는 장바구니·알림 (금액은 코드로) | Document Intelligence, gpt-6.2-sol | S | W2 |  |
| C23 | **리뷰 작성 도우미·판매자 답글·대리작성 탐지** (KR) | 별점·사진 → 본인 말투 리뷰 초안(고객이 수정) / 판매자 답글 초안 / 대리작성 의심 점수 | gpt-6-luna, gpt-6.1-terra, Microsoft-Decision-1.1 | S | W3 |  |
| C24 | **배리어프리 키오스크·상담 자막** (KR) | 음성 주문·복창·고대비 화면 / 상담 창구 실시간 자막·요약 (시니어·청각장애) | Voice Live API, Azure Speech STT (한국어), Azure Speech 한국어 Neural, gpt-6-luna | M | W3 |  |
| C25 | **소진 예측 재구매 비서 (육아·생필품)** | 주문 이력·아이 월령 → 소진일·사이즈 변경 예측 → 리콜 확인 → 승인 후 재주문 | gpt-6-luna, Foundry IQ (Azure AI Search) | M | W3 |  |
| C26 | **차량·스마트홈 음성 주문** | "퇴근길에 장 봐서 픽업" → 늘 사는 목록 → 픽업 시간대 제안 → 음성 확인 → 주문 | Voice Live API, gpt-6-luna | M | W3 |  |
| D01 | **옴니채널 CS 에이전트 (채팅·전화)** | 전화 "주문한 거 언제 와요?" → 본인 확인 → 주문·배송 조회·반품 접수 → 같은 에이전트를 채팅에도 → 상담원 이관 시 요약 | Voice Live API, gpt-6-luna, gpt-6.2-sol, gpt-realtime-2.1, 한국어 HD (SunHi·Hyunsu DragonHD), Foundry IQ (Azure AI Search) (예외 옵션: gpt-live-1) | M | W1 | [Azure-Samples/call-center-voice-agent-accelerator](https://github.com/Azure-Samples/call-center-voice-agent-accelerator) |
| D02 | **반품·교환 자동 심사** | 파손·색상 불일치 사진 + 주문번호 → 정책 판정 → 환불·교환·매장 재고 교환 제안 → 예외는 Teams 승인 | gpt-6.1-terra, gpt-6.2-sol, Foundry IQ (Azure AI Search) | M | W3 | [Azure-Samples/gpt-video-analysis-in-a-box (모델 교체)](https://github.com/Azure-Samples/gpt-video-analysis-in-a-box) |
| D03 | **상담 코파일럿·통화 QA** | 상담 중 실시간 전사와 답변 추천 → 통화 후 요약·QA 점수·VOC 태그 | MAI-Transcribe-2.5, Azure Speech STT (한국어), gpt-6-luna | M | W3 | [microsoft/Conversation-Knowledge-Mining-Solution-Accelerator](https://github.com/microsoft/Conversation-Knowledge-Mining-Solution-Accelerator) |
| D04 | **CS 티켓 멀티에이전트** | 티켓 선택 → 분류 → 주문·로그 조사 → KB 해결책 → 답변 초안 → 상담원 승인 → 실행 트레이스 | gpt-6.2-sol, Foundry IQ (Azure AI Search) | S | W2 | [microsoft/ignite26-LTG1185](https://github.com/microsoft/ignite26-LTG1185-build-an-ai-customer-support-agent-with-microsoft-foundry) |
| D05 | **상담원·판매원 롤플레이 코치** | 시나리오(환불 거절, 배송 지연 항의, 외국인 고객) → AI 고객과 음성 대화 → 루브릭 채점·피드백 → 재연습 | Voice Live API, gpt-6.2-sol | S | W2 | [Azure/live-voice-practice](https://github.com/Azure/live-voice-practice) |
| D06 | **AI 비서 대리 상담 대응 데스크** (KR) | AI 비서가 건 전화·채팅 → AI 발신 판별 → 고객 위임 확인 → MCP 응답 채널로 전환 → 처리 로그 | Voice Live API, Microsoft-Decision-1.1, gpt-6-luna | M | W2 |  |
| D07 | **중고 거래 채팅 안전 가드** (KR) | 거래 채팅 → 외부 메신저 유도·가짜 안전결제 링크 감지 → 사용자 경고·운영자 검토 큐 | Microsoft-Decision-1.1, gpt-6-luna, Azure AI Language (PII) | S | W3 |  |
| D08 | **가전 A/S·설치 사전 진단 → 기사 배차** (KR) | 라벨 사진·증상 영상·에러코드 → 보장 판정·매뉴얼 근거 자가조치 → 기사 배정·부품 확인 / 설치 공간 사진 → 반입 가능 판정 | gpt-6.1-terra, Document Intelligence, Azure AI Video Indexer, Foundry IQ (Azure AI Search), Voice Live API | M | W3 |  |
| D09 | **렌탈 방문 케어 일정 조율 음성** (KR) | 고객 통화 → 가능 시간·기사 동선 후보 → 확정·문자 안내 → 변경 요청 재조율 | Voice Live API, gpt-6-luna, Azure Maps (Route) | M | W3 |  |
| D10 | **이커머스 사기 의심 조사** | 고객 ID·거래 → 거래·로그인·기기·상담 이력 조회 → 추론 과정 표시 → 판정과 근거 | gpt-6.2-sol, Microsoft-Decision-1.1, Foundry IQ (Azure AI Search) | M | W3 |  |
| D11 | **구독·멤버십 해지 상담 + 윈백** (KR) | "해지할래요" → 남은 혜택 요약 → 해지·일시정지·다운그레이드를 같은 무게로 제시 → 한 번에 해지 처리 | gpt-6-luna, Voice Live API, Microsoft-Decision-1.1 | S | W2 |  |
| D12 | **배송 예외 처리** | 지연 위험 주문 → 선제 안내·보상안 / 배송 사진 분쟁 판정 / 품절 대체 승인 요청 | gpt-6-luna, gpt-6.1-terra, Microsoft-Decision-1.1 | M | W3 |  |
| E01 | **매장 직원 코파일럿** | Teams에서 "이 상품 다른 지점 재고 있어?", "반품 절차?" → 재고 MCP·SOP 근거 답변(권한별) → 오늘 할 일 목록 | gpt-6.2-sol, gpt-6-luna, Foundry IQ (Azure AI Search) | M | W1 | [TechLab Foundry IQ (Zava 리테일 직원 에이전트)](https://github.com/microsoft/TechLab-Building-Intelligent-Solutions-with-Microsoft-Foundry-IQ) |
| E02 | **진열·결품 비전 점검** | 매대 사진 → 결품·진열 불일치·가격표 오류·신선도 → 매장별 대시보드 → Teams 작업 지시 | gpt-6.1-terra | M | W3 |  |
| E03 | **디지털 휴먼 안내 키오스크** (KR) | 고객이 키오스크에 말을 건다 → 언어 인식 → 아바타가 같은 언어로 길·상품·행사 안내 | TTS Avatar, Voice Live API, 한국어 HD (SunHi·Hyunsu DragonHD), Foundry IQ (Azure AI Search) | M | W3 | [voicelive-samples voice-live-avatar](https://github.com/microsoft-foundry/voicelive-samples/tree/main/javascript/voice-live-avatar) |
| E04 | **점장 데일리 브리핑** | 매일 아침 매출·재고·날씨·행사·유통기한 임박 → 오늘 할 일 세 가지와 근거 → Teams | gpt-6.2-sol | M | W3 |  |
| E05 | **직원–고객 실시간 통역** (KR) | 직원(한국어) ↔ 고객(중·일·영) 음성 통역, 자막·지연 시간 표시, 상품명은 용어집대로 | Live Interpreter, Voice Live API, gpt-realtime-translate | S | W2 | [voicelive-samples interpreter demo](https://github.com/microsoft-foundry/voicelive-samples/tree/main/javascript/voice-live-interpreter-demo) |
| E06 | **매장 CCTV 자연어 검색·요약** | "어제 오후 계산대 대기 5명 넘은 구간" → 해당 클립·요약 → 구역별 혼잡 히트맵 → 인력 재배치 제안 | Azure AI Video Indexer, Azure Content Understanding, gpt-6.2-sol, Foundry IQ (Azure AI Search) | M | W3 | [Azure-Samples/Video-Agents-Foundry-Solution](https://github.com/Azure-Samples/Video-Agents-Foundry-Solution) |
| E07 | **가맹점주 AI 비서 (편의점·F&B)** (KR) | 점주 질문(POS·발주·행사) → 매뉴얼 근거 답 / 매출 하락 원인 진단 / 내일 신선식품 권장 발주(점주 확정) → 본부 티켓 | gpt-6.2-sol, Foundry IQ (Azure AI Search) | M | W2 |  |
| E08 | **가맹점 위생·품질 점검 (QSC)** (KR) | 점검 사진·체크리스트 → 항목별 판정·점수 → 미흡 항목 개선 지시 → 방문 우선순위 | gpt-6.1-terra, Document Intelligence | M | W3 |  |
| E09 | **무인매장 야간 이상 리포트** (KR) | CCTV·결제·온도 로그 → 이상 이벤트 타임라인·증거 클립 → 점주 아침 리포트 | Azure AI Video Indexer, Azure Content Understanding, gpt-6.2-sol | M | W3 |  |
| E10 | **대화형 POS·엔드리스 아일** | 직원 음성 "이 사이즈 다른 매장에?" → 인근 매장·온라인 재고 → 고객 대신 주문 → 결제 링크 문자 | gpt-6.2-sol, Voice Live API, Foundry IQ (Azure AI Search) | M | W2 |  |
| E11 | **바코드 없는 상품 인식 계산** | 빵·과일 사진 → 후보 3개와 확신도 → 직원 확정 → POS 등록 | gpt-6.1-terra, Cohere Embed V5, Microsoft-Decision-1.1, Foundry IQ (Azure AI Search) | M | W3 |  |
| E12 | **냉장·에너지 관제 (콜드체인 포함)** | 냉장 센서·전력 스트림 → 온도 이탈·피크 감지 → 상품 이동·처분·작업지시 → 절감액 | gpt-6.2-sol | M | W3 | [real-time-intelligence-operations-solution-accelerator](https://github.com/microsoft/real-time-intelligence-operations-solution-accelerator) |
| E13 | **매장 IT 헬프데스크** | Teams에 단말기 오류 사진 → KB 근거 해결 절차 → 원격 조치 → 안 되면 티켓 이관 | gpt-6.1-terra, gpt-6-luna, Foundry IQ (Azure AI Search) | S | W3 |  |
| E14 | **근무표·작업 배정** | 매출·입고 예측 → 근무표 초안(주 52시간·휴게 점검) → 직원별 작업과 우선순위 이유 → Teams | gpt-6.2-sol | M | W3 |  |
| E15 | **약국 처방 입력·응대 경계 보조** | 처방전 → 용법 구조화·일수 계산 → 약사 확인 / 전화 문의 → 재고·영업시간만 답, 복약 문의는 약사 연결 | Document Intelligence, gpt-6.2-sol, Voice Live API, Microsoft-Decision-1.1 | M | W3 |  |
| E16 | **매장·물류 위험성평가** (KR) | 순회 사진·음성 메모 → 위험요인 판정 → 위험성평가표 → 다국어 작업 전 안전교육(TBM) 자료 | gpt-6.1-terra, Azure Speech STT (한국어), Foundry IQ (Azure AI Search) | S | W3 |  |
| E17 | **POS 예외·내부 부정 조사** | POS 반품·취소·할인 + 재고 차이 → 예외 순위·근거·CCTV 구간 → 조사 조서 초안 | Microsoft-Decision-1.1, gpt-6.2-sol, Azure AI Video Indexer | M | W3 |  |
| F01 | **수요예측 + 발주 제안** | 예측 모델 발주량 → 에이전트가 이유 설명("11/11 행사로 +38%") → 담당자 승인 → 발주 | gpt-6.2-sol | L | W3 |  |
| F02 | **경쟁사 가격 모니터링** (KR) | 허용된 경쟁 채널 가격 수집 → 우리 상품과 매칭 → 가격 대응안 | Browser Automation (Foundry), gpt-6-luna | M | W3 |  |
| F03 | **기획전 큐레이션 멀티에이전트** (KR) | 기획 의도 입력 → 후보 상품 1,000개 → 대화로 좁히기 → 기획전 페이지 자동 구성·카피 | gpt-6.2-sol, gpt-6-luna, Foundry IQ (Azure AI Search) | M | W2 |  |
| F04 | **바이어·공급사 협상 에이전트** | 목표 조건 → 바이어·공급사 에이전트가 단가·물량·납기 협상 → 사람이 최종 승인 | gpt-6.2-sol, gpt-6.2-astra | M | W3 |  |
| F05 | **가격·프로모션 시나리오 멀티에이전트** | 목표 선택 → 경쟁·수요·원가 에이전트 → 가격·프로모션 시나리오 5개 → 마진 가드레일 → 위험도별 승인 → 실행 후 감시 | gpt-6.2-sol, gpt-6.2-astra | M | W3 |  |
| F06 | **신상품 개발 (트렌드 → 디자인 → 테크팩)** | 시즌·카테고리 → 트렌드 요약·무드보드 → 디자인 시안 → 가상 소비자 평가 → 테크팩·BOM·손익 | gpt-6.2-sol, gpt-image-2.5-sunburst, Web Search (Web IQ) | M | W3 |  |
| F07 | **마감·임박 할인 (폐기 감축)** (KR) | 재고·소비기한·판매 속도·날씨 → 시간대별 할인율·POP·매장 방송 → 앱 마감할인 등록 → 기부·폐기 라우팅 | gpt-6.2-sol, gpt-image-2, Web Search (Web IQ) | M | W2 |  |
| F08 | **반응생산 리오더 판단 (SPA)** (KR) | 출시 2주 판매·사이즈 소진 → 리오더 시나리오·물량 → 바이어 승인 | gpt-6.2-sol | M | W3 |  |
| F09 | **배송 경로 최적화** | 주문·차량·시간창 → 기사별 경로·ETA 지도 → "3호차 결근" 같은 자연어 제약 → 재계산·전후 비교 | gpt-6.2-sol, Azure Maps (Route), Web Search (Web IQ) | M | W3 |  |
| F10 | **카테고리 머천다이징 에이전트팀** | 가격·판촉·구색·재고·원가 신호 → 에이전트별 제안 → 오케스트레이터가 충돌 정리 → 제안 카드 → MD 승인 | gpt-6.2-astra, gpt-6.2-sol, Microsoft-Decision-1.1 | L | W3 |  |
| F11 | **시즌 바잉 플랜(OTB)·초기 배분** | 시즌·예산 → OTB → 스타일·사이즈별 매입안 → 매장별 초기 배분 → 소진율 시뮬레이션 | gpt-6.2-sol | M | W3 |  |
| F12 | **공급망 교란 조기 경보** | 뉴스("○○항 파업") → 관계 그래프로 영향 협력사·SKU 추적 → 결품 위험·대체 공급원 → 바이어 알림 | gpt-6.2-sol, Web Search (Web IQ) | M | W3 | [Azure-Samples/postgres-agentic-advisor (도메인 교체)](https://github.com/Azure-Samples/postgres-agentic-advisor) |
| F13 | **매장별 구색·플래노그램 추천** | 매장 속성·판매 → 매장별 SKU 구색 시나리오 → 진열도 초안 → 예상 매출 비교 | gpt-6.2-sol, gpt-image-2 | L | W3 |  |
| F14 | **리콜·위해상품 판매 차단** (KR) | 회수 공지·해외 리콜·리뷰 → 판매 SKU 매칭 → 판매 중지·구매자 알림 초안 → 처리 현황 | gpt-6.2-sol, Cohere Embed V5, Foundry IQ (Azure AI Search), Document Intelligence | M | W3 |  |
| F15 | **물류센터 운영 코파일럿** | WMS·설비 이벤트 → "오후 출고 병목 어디야?" → 공정별 병목·원인 → 인력 재배치·정비안 | gpt-6.2-sol | M | W3 |  |
| F16 | **과대포장 판정·박스 추천** (KR) | 주문 상품 치수 → 포장공간비율·포장 횟수 계산 → 규제 판정·추천 박스 | gpt-6.2-sol, gpt-6.1-terra | S | W3 |  |
| G01 | **본사 데이터 에이전트** | Teams에서 "지난주 강남점 매출이 왜 떨어졌지?" → SQL 생성·실행 → 차트·원인 가설 → 매장·카테고리로 좁혀 후속 질문 | gpt-6.2-sol | M | W1 | [microsoft/agentic-applications-for-unified-data-foundation-solution-accelerator](https://github.com/microsoft/agentic-applications-for-unified-data-foundation-solution-accelerator) |
| G02 | **리뷰·VOC 마이닝** | 리뷰·상담 녹취·설문 → 토픽·감성 분류 → 개선 아이디어와 근거 원문 | Azure Content Understanding, Microsoft-Decision-1.1, gpt-6-luna, Foundry IQ (Azure AI Search) | S | W3 | [microsoft/Conversation-Knowledge-Mining-Solution-Accelerator](https://github.com/microsoft/Conversation-Knowledge-Mining-Solution-Accelerator) |
| G03 | **트렌드 센싱 → 기획·캠페인** | 자사 검색·판매 급증 + 웹 확산 확인 → 트렌드명·설명 → 배너 3안·상품 컬렉션 → 승인 → 게시 | gpt-6.2-sol, Web Search (Web IQ), gpt-image-2.5-flare | M | W3 |  |
| G04 | **리테일 미디어·셀러 광고 에이전트** | 입점 브랜드가 상품·예산만 설정 → 광고 소재·타깃·입찰 자동 구성 → 안전성 검사 → 성과 리포트 | gpt-6.2-sol, gpt-image-2, Azure Speech 한국어 Neural, Azure AI Content Safety | M | W3 |  |
| G05 | **합성 고객 패널** | 신상품 콘셉트·가격·상세페이지 시안 → 페르소나 에이전트 10명 인터뷰·설문 → 구매 의향·적정가·이견을 원 응답 근거와 함께 | gpt-6-luna, gpt-6.2-sol | S | W2 | [microsoft/Genesia](https://github.com/microsoft/Genesia) |
| G06 | **소비자 인사이트 에이전트** | "20대 남성 선크림 트렌드와 우리 기회는?" → 사내 리서치 PDF·PPT 인용 요약·권고 | gpt-6.2-sol, Foundry IQ (Azure AI Search), Web Search (Web IQ) | S | W3 |  |
| G07 | **복합몰 테넌트·팝업 성과 분석** | "이번 분기 부진 매장?" → 테넌트 매출·임대료·유동 이상치 → 부진 원인 → 갱신·교체·팝업 후보 리포트 | gpt-6.2-sol, Document Intelligence, Azure AI Video Indexer | M | W3 |  |
| G08 | **세그먼트 자동 발견·페르소나 카드** | 가명 처리한 구매·행동 데이터 → 군집 → 세그먼트 카드(특징·규모·추천 메시지) → A04로 연결 | gpt-6.2-sol, text-embedding-3-large | S | W3 |  |
| G09 | **옴니채널 여정 마찰 분석** | 웹·앱·매장·CS 이벤트 → 채널 간 이탈 Top 10 → 원인·영향 매출 → 실험안 | gpt-6.2-sol | M | W3 |  |
| G10 | **AI 채널별 유입·매출 분석** (KR) | 사이트 로그 → ChatGPT·Gemini·Copilot 등 AI 서비스별 유입·전환·매출 비중 대시보드 | gpt-6-luna | S | W3 |  |
| H01 | **에이전트 레디 커머스 게이트웨이** (KR) | 몰의 상품 검색·재고·장바구니·주문 REST API → MCP 서버로 노출 → 자사 에이전트와 외부 AI가 같은 MCP로 쇼핑 → 인증·한도·로그 | gpt-6.2-sol | M | W1 | [Azure-Samples/AI-Gateway (mcp-from-api 랩)](https://github.com/Azure-Samples/AI-Gateway) |
| H02 | **AI 채널용 상품 피드** | 상세페이지 → ACP·UCP 형식 피드와 FAQ·호환·대체재 대화형 속성 → 품질 점수 | gpt-5.4-mini, gpt-6-luna | S | W3 |  |
| H03 | **AI 노출 진단 (GEO)** | 대표 질문 세트를 여러 AI 어시스턴트에 → 우리 상품 노출·근거 분석 → 상품 콘텐츠 개선안 | gpt-6.2-sol, Web Search (Web IQ) | S | W3 |  |
| H04 | **에이전트 트래픽·접근 정책 관제** (KR) | 유입 에이전트를 운영사별로 분류 → 에이전트별 허용 범위(검색·장바구니·로그인) 설정 → 적용·위반 로그와 전환 대시보드 | Microsoft-Decision-1.1 | M | W2 |  |
| H05 | **사람 승인형 에이전틱 체크아웃** (KR) | 외부 에이전트가 넘긴 장바구니 → PSP 샌드박스 결제 토큰 → 고객 최종 승인 → 감사 로그 | gpt-6.2-sol | L | W3 |  |
| H06 | **브랜드 에이전트 ↔ 개인 에이전트 (A2A)** | 개인 에이전트가 조건 전송 → 브랜드 에이전트가 재고·혜택·묶음 제안·협상 → 합의 장바구니 / 여러 셀러 에이전트 시뮬레이션 | gpt-6.2-sol, gpt-6-luna | L | W3 | [microsoft/multi-agent-marketplace](https://github.com/microsoft/multi-agent-marketplace) |
| H07 | **목표가 위임 자동구매** | 1년 가격 이력 → "25만 원 이하면 담아 줘, 결제 전엔 물어봐" → 감시 카드 → 조건 충족 시 승인 → 주문 / 정기 재구매 | gpt-6-luna, gpt-6.2-sol | M | W3 |  |
| H08 | **에이전트용 멤버십 혜택 피드** | 회원가·포인트 규칙 → 외부 에이전트가 비교할 수 있는 필드 → UCP·ACP 피드·MCP 응답 → 노출 확인 | gpt-6-luna | S | W3 |  |
| H09 | **B2B 구매·견적 에이전트** | 사업자 고객의 엑셀·메일·도면·음성 발주 → 품목 매칭·계약가 → 견적 PDF → 결재·재주문 | Document Intelligence, Cohere Embed V5, gpt-6.2-sol, Azure Speech STT (한국어) | M | W3 |  |
| I01 | **신상품 런칭 멀티에이전트** | "신상품 런칭 준비해" → 기획·카피·이미지·가격 검토·등록 에이전트가 순서대로 → 단계마다 사람 승인 | gpt-6.2-sol, gpt-image-2.5-flare | M | W3 | [MACAE content_gen 팩](https://github.com/microsoft/Multi-Agent-Custom-Automation-Engine-Solution-Accelerator/tree/main/content_packs/content_gen) |
| I02 | **협력사 지원 에이전트** (KR) | 협력사가 입점·정산·반품 규정을 물음 → 규정 근거 답변 → 정산 현황 조회 | gpt-6.2-sol, Foundry IQ (Azure AI Search) | S | W3 |  |
| I03 | **정산·계약 문서 자동화** | 세금계산서·발주서·계약서 → 구조화 추출 → 위험 조항·대사 결과 → Teams 브리프 | Document Intelligence, Azure Content Understanding, gpt-6.2-sol | S | W3 | [Azure-Samples/document-reviewer](https://github.com/Azure-Samples/document-reviewer) |
| I04 | **에이전트 신뢰·비용 콘솔** (KR) | 같은 에이전트를 Global·APAC Data Zone·Regional PTU로 전환 → Azure Policy로 Global 차단 → 평가·안전·비용 대시보드 → Agent 365 목록 | gpt-6.2-sol, gpt-5.4-mini | M | W1 | [Azure-Samples/AI-Gateway (finops 랩)](https://github.com/Azure-Samples/AI-Gateway) |
| I05 | **협력사 포털 자동 입력** | 발주 확정 엑셀 → 에이전트가 공급사 포털·레거시 화면에 로그인·입력 → 라이브 뷰와 사람 확인 → 결과 대사 | Browser Automation (Foundry), Computer Use (Foundry), gpt-6.1-terra | M | W3 | [Azure-Samples/computer-use](https://github.com/Azure-Samples/computer-use) |
| I06 | **입점 제안서 자동 작성·MD 매칭** (KR) | 브랜드가 대화로 정보 입력 + 홈페이지·SNS 수집 → 입점 제안서 → 담당 MD 자동 매칭·검토 요약 | gpt-6.2-sol, Browser Automation (Foundry), Azure Content Understanding | M | W2 |  |
| I07 | **ESG 탄소 배출·공시 초안** | 에너지 고지서·운송·구매 데이터 → Scope 1·2·3 배출 계산 → 공시 문단·근거표·누락 데이터 목록 | Document Intelligence, gpt-6.2-sol | M | W3 |  |
| I08 | **대규모유통업법·하도급 점검** (KR) | 계약서·판촉 약정·반품·정산 데이터 → 판촉비 분담·부당 반품·대금 감액·정산기한 위험 → 근거 조문 | Document Intelligence, gpt-6.2-sol, Microsoft-Decision-1.1, Foundry IQ (Azure AI Search) | M | W2 |  |
| I09 | **계정 탈취·유출 대응** (KR) | 로그인 로그 → 크리덴셜 스터핑 탐지 → 영향 계정 → 고객 통지문·신고 초안(72시간) | Microsoft Sentinel, Microsoft-Decision-1.1, gpt-6.2-sol, Azure AI Language (PII) | M | W3 |  |
| I10 | **채용 코디네이터** | 지원자 Q&A → 면접 일정 조율·리마인드 → 자기소개서 요약 (판단은 사람) | gpt-6-luna, gpt-6.2-sol, Foundry IQ (Azure AI Search) | S | W3 |  |
| I11 | **정산·대사 예외 처리** (KR) | 정산서·PG·EDI → 건별 대사 → 예외 원인·분개안 → 정산기한 경고 → ERP 반영 승인 | Document Intelligence, gpt-6.2-sol | M | W3 |  |
<!-- CATALOG:END -->

## 커버리지 점검

업태, 기능, 고객 여정·채널, 업계 표준 목록(28개) 네 기준으로 빠진 리테일 케이스를 찾아 데모를 보강했습니다.

<!-- COVERAGE:START -->
| 점검 기준 | 점검 결과 (보강 전) | 보강한 데모 | 상세 |
|---|---|---|---|
| 업태 (24개) | 업태 고유 사례 172개 중 데모로 바로 시연 26%, 누락 15% | 가맹점주·테넌트·면세·정품 감정·위탁 검수·렌탈·약국·무인매장 | [17-coverage-by-format.md](docs/research/17-coverage-by-format.md) |
| 기능 (35개) | 사례 180개 중 커버 43, 부분 35, 누락 102 | 마크다운·물류센터·리콜·위험성평가·POS 예외·대규모유통업법·계정 탈취·채용·정산·ESG | [18-coverage-by-function.md](docs/research/18-coverage-by-function.md) |
| 고객 여정·세그먼트·채널 | 구매 이후 단계가 약함(배송 18%, 윈백 17%), 장애인·B2B 세그먼트 없음 | 배송 예외·A/S·리뷰·재구매·해지 윈백·접근성·B2B·혜택 지갑·차량 음성 | [19-coverage-by-journey-channel.md](docs/research/19-coverage-by-journey-channel.md) |
| 업계 표준 목록 28개 | 체크리스트 229개 중 데모 36%, 아이디어 풀 포함 71%, 부분 포함 92% | 배송 경로·대화형 POS·바잉 플랜·카테고리 에이전트팀·세그먼트·여정 마찰·에너지 | [20-coverage-vs-frameworks.md](docs/research/20-coverage-vs-frameworks.md) |
<!-- COVERAGE:END -->

## 모델

추천과 근거는 [`docs/models.md`](docs/models.md)에 있습니다. 데모의 기본 스택에는 Azure가 직접 제공하는 모델과 Azure AI 서비스만 씁니다(빌드 스크립트가 검사). 파트너·자체 호스팅 모델은 '예외 옵션'으로만 표시합니다.

<!-- MODELS:START -->
| 종류 | 모델 | 제공 | 상태 | 리전 | 가격 | 쓰는 데모 |
|---|---|---|---|---|---|---|
| 이미지 | gpt-image-2.5-sunburst | Azure 직접 제공 | GA 2026-09 | eastus2 · westus3 · polandcentral · swedencentral · uaenorth | 1M 토큰 입력 $5(텍스트)·$8(이미지), 출력 $30 | A01, A02, A07, A08, A09, A17, B04, B06, C03, C10, F06 |
| 이미지 | gpt-image-2.5-flare | Azure 직접 제공 | GA 2026-09 | sunburst와 같음 | sunburst와 같은 단가 체계 | A01, A04, A10, A14, G03, I01 |
| 이미지 | gpt-image-2 | Azure 직접 제공 | GA 2026-04 | sunburst와 같음 + australiaeast 예약 용량 | sunburst와 같은 단가 체계 | A01, A06, A07, A10, A17, B01, B08, F07, F13, G04 |
| 이미지 | MAI-Image-2.7 | Azure 직접 제공 | Preview (Ignite 2026) | 문서 미기재 | 1,000장 약 $35 | A07, A09, C03 |
| 이미지 | MAI-Image-2.7-Flash | Azure 직접 제공 | Preview | 문서 미기재 | 1,000장 약 $10 | A07 |
| 이미지 | FLUX.2 pro | Azure 직접 제공 | Preview, 2027-01 은퇴 예정 | Korea Central 가능 | 첫 MP $0.03 + MP당 $0.015 |  |
| 영상 | MiniMax H3 Max | 파트너 (예외) | Preview (fal on Foundry) | fal 운영 | 초당 $0.025~0.16 |  예외 옵션: A02 |
| 영상 | Kling v3 Pro | 파트너 (예외) | Preview (fal on Foundry) | 미국 데이터 존 | 초당 $0.12~0.22 |  예외 옵션: A02 |
| 영상 | LTX v2.5 Fast·Pro | 파트너 (예외) | Preview (fal on Foundry) | fal 운영 | 초당 $0.09~0.30 |  예외 옵션: A02 |
| 영상 | Wan2.2 (자체 호스팅) | 자체 호스팅 (예외) | 오픈 웨이트 Apache 2.0 | Azure GPU VM·AKS | H100 VM 시간당 $9.42 (Korea Central) |  |
| 음성 | Azure Speech 한국어 Neural | Azure AI 서비스 | GA | Korea Central | 1M자 $15 | A02, A07, B13, C24, G04 |
| 음성 | 한국어 HD (SunHi·Hyunsu DragonHD) | Azure AI 서비스 | GA | Southeast Asia 등 (Korea Central 단독 불가) | 1M자 $22 | A07, A11, C16, C18, D01, E03 |
| 음성 | MAI-Voice-2.1 / Flash | Azure 직접 제공 | Preview | Southeast Asia 등 | 미확인 | A03, A06, A07, A11, A16, C07 |
| 음성 | Azure Speech STT (한국어) | Azure AI 서비스 | GA | Korea Central | - | A12, A13, C06, C21, C24, D03, E16, H09 |
| 음성 | MAI-Transcribe-2.5 | Azure 직접 제공 | 문서에 상태 표기 없음 | Southeast Asia 등 (Korea Central·Japan East 없음) | MAI-Transcribe-2 시간당 $0.54 | D03 |
| 음성 | Voice Live API | Azure AI 서비스 | GA | Korea Central은 cascaded, 처리는 Global | 발화 분당 약 $0.01~0.08 | A03, A16, C13, C16, C18, C24, C26, D01, D05, D06, D08, D09, D11, E03, E05, E10, E15 |
| 음성 | gpt-realtime-2.1 | Azure 직접 제공 | GA | Japan East (Voice Live), South India (직접) | 토큰 과금 | D01 |
| 아바타·통역 | TTS Avatar | Azure AI 서비스 | GA (Photo avatar는 Preview) | Southeast Asia (Korea Central 없음) | 실시간 분당 $0.50 | A02, A03, C13, E03 |
| 아바타·통역 | Live Interpreter | Azure AI 서비스 | GA 2025-11 | Japan East · Southeast Asia 등 | 입력 시간당 $1 + 음성 출력 $1.5 | C19, E05 |
| LLM | gpt-6.2-astra | Azure 직접 제공 | GA 2026-11 | Global | 1M $8 / $40 | F04, F05, F10 |
| LLM | gpt-6.2-sol | Azure 직접 제공 | GA 2026-11 | Global · APAC Data Zone | 1M $2 / $10 | A02, A03, A06, A10, A12, A14, B01, B09, C01, C03, C04, C05, C06, C08, C11, C12, C14, C15, C17, C19, C21, C22, D01, D02, D04, D05, D10, E01, E04, E06, E07, E09, E10, E12, E14, E15, E17, F01, F03, F04, F05, F06, F07, F08, F09, F10, F11, F12, F13, F14, F15, F16, G01, G03, G04, G05, G06, G07, G08, G09, H01, H03, H05, H06, H07, H09, I01, I02, I03, I04, I06, I07, I08, I09, I10, I11 |
| LLM | gpt-6.1-terra | Azure 직접 제공 | GA | Global | 1M $1 / $5 | A02, A05, A08, A09, A13, A14, A17, B02, B03, B04, B05, B06, B07, B08, B10, B11, B12, B13, C02, C04, C10, C11, C13, C23, D02, D08, D12, E02, E08, E11, E13, E16, F16, I05 |
| LLM | gpt-6-luna | Azure 직접 제공 | GA | Global · Korea Central Data Zone | 1M $0.10 / $0.50 | A04, A11, A15, A16, B02, B13, C01, C07, C09, C12, C14, C16, C17, C18, C20, C23, C24, C25, C26, D01, D03, D06, D07, D09, D11, D12, E01, E13, F02, F03, G02, G05, G10, H02, H06, H07, H08, I10 |
| LLM | gpt-5.4-mini | Azure 직접 제공 | GA | Batch·Regional PTU 가능 | 1M $0.75 / $4.50 | B01, H02, I04 |
| LLM | Microsoft-Decision-1.1 | Azure 직접 제공 | GA 2026-11 | APAC Data Zone | 입력 1M $0.042부터 | A05, A13, A15, B05, B06, B10, B12, C23, D06, D07, D10, D11, D12, E11, E15, E17, F10, G02, H04, I08, I09 |
| 검색·임베딩 | Cohere Embed V5 | Azure 직접 제공 | GA | Korea Central 미확인 | - | A08, B02, B07, B10, B11, B12, C02, C10, C20, E11, F14, H09 |
| 검색·임베딩 | text-embedding-3-large | Azure 직접 제공 | GA | Korea Central (Regional) | 1M $0.143 (US DZ) | C01, G08 |
| 검색·임베딩 | Foundry IQ (Azure AI Search) | Azure AI 서비스 | GA | Korea Central | Serverless 시간당 $0.29 | A03, A05, A08, A13, B02, B03, B07, B09, B10, B11, C01, C02, C04, C05, C06, C07, C08, C09, C10, C11, C12, C13, C14, C19, C20, C21, C25, D01, D02, D04, D08, D10, E01, E03, E06, E07, E10, E11, E13, E16, F03, F14, G02, G06, I02, I08, I10 |
| 문서·비전 | Azure Content Understanding | Azure AI 서비스 | GA | Japan East 등 (Korea Central 없음) | 문서 1K페이지 $5, 영상 시간당 $1 | A12, B01, E06, E09, G02, I03, I06 |
| 문서·비전 | Document Intelligence | Azure AI 서비스 | GA | Korea Central | - | B03, B09, B12, B13, C19, C22, D08, E08, E15, F14, G07, H09, I03, I07, I08, I11 |
| 도구 | Browser Automation (Foundry) | Azure AI 서비스 | GA | Korea Central | - | F02, I05, I06 |
| 도구 | Computer Use (Foundry) | Azure AI 서비스 | GA 2026-11 | East US 2 · Sweden Central | - | I05 |
| 도구 | Web Search (Web IQ) | Azure AI 서비스 | GA | - | 1K 호출 $1부터 | F06, F07, F09, F12, G03, G06, H03 |
| 3D·유틸 | TRELLIS.2 (자체 호스팅) | 자체 호스팅 (예외) | 오픈소스 MIT | Azure GPU | GPU 비용 |  예외 옵션: B04 |
| 3D·유틸 | BiRefNet (자체 호스팅) | 자체 호스팅 (예외) | 오픈소스 MIT | Azure GPU | GPU 비용 |  |
| 이미지 | MAI-Image-2.6 | Azure 직접 제공 | GA | southindia 등 (APAC 제한) | 문서 참조 | A07 |
| 이미지 | gpt-image-1.5 | Azure 직접 제공 | GA (제한 액세스) | eastus2 등 | gpt-image 단가 체계 | A07 |
| 음성 | gpt-live-1 | Azure 직접 제공 | GA | Korea Central 없음 | 토큰 과금 |  예외 옵션: D01 |
| 아바타·통역 | gpt-realtime-translate | Azure 직접 제공 | 확인 필요 | 확인 필요 | 토큰 과금 | E05 |
| 영상 | Speech 비디오 번역 (더빙) | Azure AI 서비스 | GA | 미국·서유럽 리전만 | 분당 $1 | A06 |
| 영상 | Azure AI Video Indexer | Azure AI 서비스 | GA | Korea Central 미터 있음 | - | A12, D08, E06, E09, E17, G07 |
| 안전·보안 | Azure AI Content Safety | Azure AI 서비스 | GA | Korea Central | - | A01, A02, A05, A15, A17, G04 |
| 안전·보안 | Azure AI Language (PII) | Azure AI 서비스 | GA | Korea Central | - | A15, D07, I09 |
| 안전·보안 | Microsoft Sentinel | Azure AI 서비스 | GA | Korea Central | - | I09 |
| 도구 | Azure Maps (Route) | Azure AI 서비스 | GA | 한국은 전역 데이터 처리 동의 필요 | - | D09, F09 |
<!-- MODELS:END -->

## 고치는 방법

1. `docs/poc-catalog.json`을 수정합니다.
2. `node docs/report/build.mjs`를 실행합니다(Node 18 이상). README 표, `docs/idea-pool.md`, `docs/report/index.html`이 함께 갱신됩니다.

## 데모 폴더 규칙 (예정)

- `pocs/<ID>-<slug>/`: `README.md`(3분 데모 스크립트, 쓰는 모델·리전), `azure.yaml`(`azd up`), `infra/`, `src/`
- 합성 데이터만 씁니다. 생성물에는 'AI 생성' 표시를 넣고, Preview 모델은 Preview로 적습니다.
