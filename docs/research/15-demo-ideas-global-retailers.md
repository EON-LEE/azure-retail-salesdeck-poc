# 15. 글로벌 리테일러 GenAI·에이전트 기능에서 뽑은 데모 후보 (2024–2026)

> 조사일: 2026-12-09 · 범위: 한국·아시아를 뺀 글로벌 리테일러·브랜드가 2024–2026년에 낸 고객용·직원용 GenAI·에이전트 기능. 원형이 2022–2023년인 기능도 일부 넣었다.
>
> 조사 대상: Amazon, Walmart, Target, Costco, Kroger, Albertsons, Instacart, The Home Depot, Lowe's, Best Buy, Wayfair, IKEA, Zalando, H&M, Inditex(Zara), Nike, adidas, Sephora, Ulta Beauty, L'Oréal, Estée Lauder Companies, Macy's, Nordstrom, Etsy, eBay, Klarna, Carrefour, Tesco, Marks & Spencer, Coles, Woolworths, Mercado Libre, Shopify 머천트. 참고로 Papa John's와 bol도 넣었다.
>
> 방법: 공식 뉴스룸, IR 자료, 실적 콜 녹취를 먼저 열었다. WebSearch는 배정량인 20회를 모두 썼고, 나머지는 WebFetch로 원문을 열었다.
>
> 표기
> - **(2차)**: 컨설팅 리포트, 업계지, SNS 같은 2차 출처
> - **(검색 요약)**: 원문이 403이나 JS 렌더링 때문에 열리지 않아 검색 결과 요약으로만 확인
> - **(미확인)**: 확인하지 못함
> - 수치는 모두 회사 발표 기준이다.
>
> 기존 카탈로그(`docs/poc-catalog.json`, 42개)와의 관계
> - **신규**: 기존 PoC에 없는 화면과 흐름
> - **부분 중복(ID)**: 기술은 같지만 화면, 대상, 데이터가 다름
> - **중복(ID)**: 기존 PoC에 레퍼런스만 보태면 됨
>
> 데모 ID는 다른 리서치 파일과 겹치지 않도록 `15-영역번호` 형식으로 붙였다. Azure 모델·서비스 명칭은 01·02번 문서와 카탈로그 표기를 따랐다.

---

## 핵심 요약

1. **데모 후보는 68개다.** 신규 19개, 부분 중복 33개, 중복 16개다. 중복 16개는 기존 PoC의 레퍼런스를 보강하는 용도로 남겼다.
2. **콘텐츠 제작이 공장처럼 돌아간다.**
   - Zalando는 온사이트 마케팅 콘텐츠의 약 90%를 AI로 만든다. 1년 전에는 거의 0%였다. 트렌드를 포착해 게시하기까지 24시간 미만을 목표로 한다[Z2].
   - Zalando는 상품 사진으로 AI 영상 17만 개를 만들었다[Z2]. 상품 등록 이미지의 시각 오류도 GenAI가 자동으로 고친다[Z4].
   - H&M, Zalando, Zara는 동의한 실제 모델의 디지털 트윈이나 AI 편집 이미지를 쓴다[HM1][Z3][ZR1].
   - 관련 데모: 15-A01, 15-A02, 15-B01
3. **직원용·B2B 기능은 수치와 함께 나왔다.**
   - Walmart
     - AI 작업 관리로 교대 계획이 90분에서 30분으로 줄었다.
     - 44개 언어 실시간 통역을 쓴다.
     - 직원용 대화형 AI의 주간 사용자는 90만 명 이상이다[W4].
     - Trend-to-Product로 의류 기획부터 입고까지 약 18주를 줄였다[W3].
   - Lowe's: Mylow와 Mylow Companion에 월 약 100만 건의 질문이 들어온다. 도입 매장의 고객 서비스 점수는 약 200bp 올랐다. Mylow를 쓴 고객의 온라인 전환은 약 2배다. 둘 다 OpenAI 기반이다[LW2].
   - The Home Depot
     - Blueprint Takeoffs는 도면을 자재 목록과 견적으로 바꾼다. 몇 주 걸리던 일이 며칠로 줄었다[HD3].
     - 프로용 자재 목록 빌더와 배송 위험 예측도 내놨다[HD2].
   - Amazon: 물류센터 운영 에이전트 Project Eluna와 배송 기사용 스마트 글라스가 있다[AM5].
4. **고객이 맡겨 두는 위임형 쇼핑이 늘었다.** Amazon의 세 기능이 대표적이다[AM1][AM2].
   - Interests: 자연어로 등록한 관심사에 맞춰 알림을 보낸다. 관심사를 만든 고객의 약 20%가 추천 상품을 장바구니에 담았다.
   - Scheduled Actions·Auto Buy: 1년 가격 이력을 보여 주고 조건부 구매를 건다.
   - Buy for Me: 다른 몰 상품을 대신 사 준다. 대상 상품은 50만 개 이상이다.
   - 관련 데모: 15-C01, 15-H01, 15-H02
5. **쇼핑 에이전트 안에 광고가 들어갔다.**
   - Amazon Sponsored Prompts: 2025-11 정식 롤아웃(2차)[AD2]
   - bol Shopper Agent: 리테일 미디어 내장(2026-09, 2차)[BC1]
   - Walmart Sparky: 광고 테스트(검색 요약)
   - 기존 G04와 다른 대화형 광고 지면 데모다(15-G01).
6. **외부 AI 채널 연동은 대부분 기존 H01과 겹친다.**
   - ChatGPT: Target, Instacart, Sephora
   - Gemini·UCP: Walmart, Nike, Ulta, Wayfair
   - 이들은 계정 연동, 멤버십 혜택, 픽업 옵션까지 붙였다. Instacart는 ACP와 Stripe로 ChatGPT 안 결제를 처음 열었다[T3][I2][SP1][W8][NK1][UL1][WF4].
   - 반대로 Mercado Libre는 외부 플랫폼에 재고를 주지 않고, 자체 에이전트를 일부 사용자에게 먼저 냈다[ML2].
7. **벤더 분포**
   - OpenAI: Lowe's, Zalando(대화 LLM), Instacart, Albertsons(2차), 각사 ChatGPT 앱
   - Google: Home Depot, Kroger, Ulta, Woolworths, Papa John's, Macy's, UCP 연동사
   - **Microsoft·Azure**
     - Estée Lauder ConsumerIQ: Copilot Studio와 Azure OpenAI[EL1]
     - Coles mycoles Assistant[CL1]
     - M&S Microsoft 365 Copilot 11,000석[MS1]
   - 자체 개발: Amazon, Walmart(Wallaby LLM), Target Store Companion
8. **확인하지 못한 것**: Costco의 GenAI 기능, eBay 쇼핑 에이전트, Etsy Gift Mode 원문, Carrefour Hopla 본문, Tesco 본문, H&M 원문, Nike 앱 내 AI, Walmart Sparky 광고, Albertsons 1차 발표. 자세한 내용은 6절에 있다.

---

## 1. 리테일러별 기능 인벤토리

| 기업 | 기능 (대상) | 화면 (입력 → 출력) | 날짜·상태 | 벤더·클라우드 | 공개 수치 | 출처 | 데모 ID |
|---|---|---|---|---|---|---|---|
| Amazon | Alexa for Shopping, 구 Rufus (고객) | 검색창·채팅·Echo Show에서 질문 → 답변, 비교, 장바구니, 가격 추적, 대리 구매 | 2026-05-13 개명. 2026-11-13 기준 13개국 정식 제공, UAE·튀르키예 베타. 한국 없음 | 자체(AWS) | 2025년 이용 고객 2.5억 명 이상(2025-11 기준), MAU +140%, 이용 시 전환 가능성 60% 이상 상승 | [AM1][AM2] | C01(기존) |
| Amazon | AI overviews·상품 비교 (고객) | 검색 결과·PDP 상단 카테고리 요약 / 여러 상품 선택 → 기능·가격·리뷰 비교 | 2026-05-13, 미국 전체로 확대 중 | 자체 | 수백만 고객에게 노출 | [AM2] | 15-C11 |
| Amazon | Price history·Scheduled Actions·Auto Buy·price alerts (고객) | 1년 가격 이력 / "가격이 X 이하면 구매" 같은 1회·반복·조건부 작업 → 알림 또는 장바구니. 최종 확인은 고객 | 2026-05-13 | 자체 | 가격 이력 대상 수억 개 상품. Auto Buy는 30분마다 확인하고 6개월 유지(2차) | [AM2][P1] | 15-H01·H04 |
| Amazon | Buy for Me·Shop Direct (고객) | Amazon에 없는 상품 → 브랜드 사이트에서 기본 주소·카드로 대신 구매 / 웹 상품을 함께 탐색 | 운영 중 | 자체 | 대상 상품 6.5만 개 → 50만 개 이상 | [AM1][AM2] | 15-H02 |
| Amazon | Interests (고객) | 자연어 관심사 등록 → 신상품·재입고·딜 알림 | 2025-11-18 기준 운영 | 자체 | 관심사를 만든 고객의 약 20%가 추천 상품을 장바구니에 담음 | [AM1] | 15-C01 |
| Amazon | Help Me Decide (고객) | 비슷한 상품만 보고 사지 않은 고객 → 근거와 함께 1개 추천 | 2025-11-18 기준 운영 | 자체 | — | [AM1] | 15-C22(C07) |
| Amazon | Shopping Guides·맞춤 가이드 (고객) | 낯선 카테고리 → 용어·기능 가이드 / 큰 구매 → Amazon과 웹 상품 비교 가이드 | 운영 중 / 2026-05-13 | 자체 | — | [AM1][AM2] | 15-B04 |
| Amazon | Review highlights·Hear the Highlights (고객) | 리뷰 → 측면별 언급 수·감성·인용 / 상품·리뷰·웹 정보 → 대화형 오디오 | 운영 중 | 자체 | 리뷰 하이라이트 주간 노출 수억 회, 참여 +100% YoY / 오디오 누적 700만 분 이상 | [AM1] | 15-C22(C07) |
| Amazon | 맞춤 사이즈 추천 (고객) | 핏 선호·사이즈표·리뷰 → 추천 사이즈 | 운영 중 | 자체 | 월 수십억 건 | [AM1] | 15-C05 |
| Amazon | 비주얼 검색 9종 (고객) | 손글씨 목록·레시피 사진 → 품목별 결과 / 검색어 → 실시간 AI 생성 이미지 → 유사 상품 / Shop by style 콜라주 / Lens Live / 이미지+텍스트 검색 / circle to search | 2024-10-02 게시, 2026-11-23 업데이트. 앞의 3종은 미국 앱에서 롤아웃 중 | 자체 | Lens Live로 Lens 참여 +13%, 사진 검색은 2023년 대비 2배 이상 | [AM4][AM1] | 15-C02·C03·C20·C23 |
| Amazon | 개인화 프로필·과거 주문 장바구니 (고객) | "나에 대해 뭘 알아?" → 가족·반려동물·관심사·식이 정보 조회·수정 / "늘 사는 강아지 간식 담아 줘" → 장바구니 | 2026-05-13 | 자체 | — | [AM2] | 15-C10·H04 |
| Amazon | Alexa+·Echo Show 쇼핑 (고객) | 음성·터치 대화 → 탐색·구매 | 운영 중 | 자체 | 기기 내 구매가 기존 Alexa 대비 3배 | [AM1][AM2] | 15-C13 |
| Amazon | 셀러 GenAI 도구 (셀러) | 몇 단어·사진·브랜드 URL → 리스팅 / 기존 리스팅 → 개선안(Enhance My Listing) / 스프레드시트 → 대량 리스팅 / A+ 콘텐츠 이미지 / 이미지 → 광고 영상 / 자연어 → 매출 분석(Project Amelia) | 2023 말–2025-05 | Bedrock(Enhance My Listing) | 90만 명 이상 사용, 약 90%가 수정 없거나 조금만 고쳐 채택, 리스팅 품질 +40% | [AM3] | 15-B02·B06, A02·I02(기존) |
| Amazon | Seller Assistant 에이전틱 업그레이드 (셀러) | 권고 모드와 실행 모드를 고르는 상시 워크플로. 실행 전 승인, 전체 로그 | 2026-09-23 | Bedrock·Claude | 셀러 90% 이상에 배포, 권고 수용률 90% 이상 | [AM6] | 15-I07(I02) |
| Amazon | Sponsored Prompts (광고주) | PDP의 추천 질문 칩 클릭 → AI 답변과 광고 상품 담기. 프롬프트는 자동 생성되고 개별로 끌 수 있음 | 2025-11 정식 롤아웃(2차) | 자체 | 노출·클릭·구매 지표 제공(초기 단계) | [AD2] | 15-G01 |
| Amazon | Project Eluna (직원) | 시설 실시간·과거 데이터 → 병목과 대안을 쉬운 말로 설명 | 2025 홀리데이 시즌, 테네시 물류센터 | 자체 | — | [AM5] | 15-F03 |
| Amazon | 배송 기사용 스마트 글라스 (직원) | 핸즈프리 스캔·길 안내·배송 증빙, AI 위험 감지 | 개발 중(2025-10-22 발표) | 자체 | — | [AM5] | 15-E05 |
| Walmart | Sparky (고객) | 앱의 'Ask Sparky' → 상품 찾기, 리뷰 요약, 행사 맥락(경기 일정·날씨), 비교, 추천 | 2025-06-06 롤아웃 시작. 자동 재주문·서비스 예약·멀티모달은 예정 | 자체 | — | [W1] | C01(기존)·15-C14·H04 |
| Walmart | 슈퍼 에이전트 4종 (전체) | Sparky(고객), Associate(직원), Marty(공급사·셀러·광고주), Developer. 하위에 전문 에이전트(복리후생 안내, 머천트 매출 추세) | 2025-07-24 프레임워크 공개 | 자체 | — | [W2] | 15-I01·I03·I08 |
| Walmart | Wally (머천트) | 점포·지역·채널별 매출, 원인, 계산·예측 질문 → 인사이트. 해결이 안 되면 티켓 발행 | 2025-03-18 | 자체(시맨틱 레이어) | — | [W6] | 15-F02(G01) |
| Walmart | Trend-to-Product (디자인·머천다이징) | SNS·패션쇼·매체 트렌드 → 무드보드(컬렉션명·색·질감) → 디자이너 보정 → 테크팩 | 2025-04-09 | 자체 | 콘셉트부터 매장까지 약 6개월 → 6–8주(약 18주 단축), 전 과정 약 1시간 | [W3] | 15-F01 |
| Walmart | 직원 AI 도구 (직원) | AI 작업 관리 / 44개 언어 실시간 통역(PB 상품명 인식) / 긴 프로세스 문서 → 단계별 안내 / AR+RFID로 의류 보충 안내 | 2025-06-24 | 자체 | 교대 계획 90분 → 30분. 대화형 AI 주간 사용자 90만 명 이상, 하루 질의 300만 건 이상 | [W4] | 15-E01·E02·E03 |
| Walmart | Customer Support Assistant (고객) | 고객을 인식해 주문을 찾고 반품을 처리 | 2024-10-09 테스트 | 자체(Wallaby LLM) | — | [W5] | 15-D03(D01) |
| Walmart | Content Decision Platform·개인화 홈 (고객) | 고객별로 보고 싶어 할 홈 콘텐츠를 GenAI가 예측 | 2024-10-09 발표, 미국 출시 목표 2025년 말 | 자체 | — | [W5] | 15-C17 |
| Walmart | Retina (고객) | AI·GenAI로 3D 에셋 수만 개 생성 → AR 'View in Your Home' 등 | 2024-10-09 | 자체 | AR 경험 10종, 고객 채택 10배 | [W5] | 15-B07(B04) |
| Walmart | 에이전틱 주문 이행·배송 (운영) | Fulfillment Engine의 에이전트가 출고 거점을 고르고, 다중 에이전트가 경로·기사 배정을 조정하며, 배송창을 분 단위로 갱신 | 2025-12-08 | 자체 | 일부 고객 배송창 30분 미만 | [W7] | 15-F04 |
| Walmart | 시설 디지털 트윈 (운영) | 실시간 디지털 트윈으로 문제를 미리 예측·예방 | 2025-07-24 언급 | 자체 | — | [W2] | 15-E06 |
| Walmart | Gemini·ChatGPT 안의 Walmart (고객) | Gemini가 Walmart·Sam's Club 상품을 제안. 계정을 연동하면 과거 구매 기반 추천과 기존 장바구니 합치기 / ChatGPT 앱 | Gemini: 2026-01-11 발표, 미국 우선 / ChatGPT: 2025-10-14 제휴, 2026-03-25 Sparky 앱 | Google UCP / OpenAI | — | [W8][W10] | 15-H03(H01) |
| Walmart | 앱 AI 오디오 요약·AR 쇼룸 (고객) | 뷰티 상품 약 1,000개의 설명·리뷰 → 짧은 오디오 / 3D 쇼룸에서 바로 담기 | 2025 하반기(2차) | — | — | [P1] | 15-C22(C07) |
| Walmart | Sparky 광고 (광고주) | Sparky 안 스폰서드 광고 테스트 | (검색 요약) | — | — | [W11] | 15-G01 |
| Target | Store Companion (직원) | 핸드헬드에서 업무 질문(카드 가입 방법, 정전 후 POS 재시작) → 단계별 안내 | 2024-06-20 발표, 2024-08까지 약 2,000개 매장 목표 | 자체 | 400개 매장 파일럿 | [T1] | 15-E03(E01) |
| Target | Guided Search·PDP 강화 (고객) | "summer party" 같은 대화형 검색 → 폭넓은 관련 상품 / 리뷰 요약·상세 제목 | 2024-06 | 자체 | PDP 10만 개 이상(2024 여름 목표), GenAI 개선 수십만 건 | [T1][T2] | 15-C11 |
| Target | Bullseye Gift Finder (고객) | 나이·취미·선호 브랜드 → 장난감 추천 | 2024-12-06 | 자체 | — | [T2] | C05(기존) |
| Target | Shopping Assistant (고객) | 자체 브랜드 PDP에서 질문 → 실시간 답변 | 2024-12 실험(로그인 고객) | 자체 | — | [T2] | 15-C18 |
| Target | ChatGPT 앱·List Scanner (고객) | ChatGPT에서 'Target' 태그 → 큐레이션, 장바구니, Target 계정 결제, Drive Up·픽업·배송 선택 / 손글씨 목록 스캔 → 장바구니 | 2025-11-25 | OpenAI | — | [T3] | 15-H03·C20 |
| Costco | (확인 못 함) | 2024–2026년 공식 GenAI 고객·직원 기능 발표를 찾지 못함 | (미확인) | — | — | — | — |
| Kroger | 쇼핑·식단 어시스턴트 (고객) | 예산·가족 선호 → 쇼핑 목록 / 레시피 → 원클릭 담기 / 할인 제안 / 대량 장바구니·재주문·배송 예약 | 2026-01-11 발표, 출시일 미기재 | Google Gemini Enterprise for CX | — | [KR1][GC1] | 15-C21(C04) |
| Kroger | 매장 전화 의도 분석 (직원) | 점포로 오는 전화의 의도 분석 → 이슈 조기 해결 | 2026-01-11 | Google CX Agent Studio | — | [KR1] | 15-D01 |
| Kroger | Instacart Cart Assistant 연동 (고객) | iOS 앱에 Cart Assistant 통합 계획 | 2025 하반기 계획(2차) | Instacart | — | [P1] | 15-I04 |
| Albertsons | Albertsons AI (고객) | 레시피·목록 디지털화, 재주문, 식단·장보기 목록, 손글씨 목록 쇼핑, 보유 재료 기반 레시피, 이미지·온라인 레시피 → 장바구니, 테마별 아이디어와 쿠폰 | 2025 하반기 전 배너 웹사이트. 2026 초 앱으로 확장하며 예산 최적화·매장 내 위치·음성 추가 계획(2차) | OpenAI(2차) | 장보기 시간 평균 46분 → 최소 4분(회사 주장, 2차) | [P1] | 15-C21·C07 |
| Instacart | Ask Instacart (고객) | 검색창에 개방형 질문("피시 타코에 뭐가 필요해?") → 상품 | 2023 앱 출시, 이후 리테일러 스토어프런트로 확장 | OpenAI + 자체 | 하루 검색 수백만 건 | [I4] | C01(기존) |
| Instacart | Smart Shop·Health Tags·Inspiration Pages (고객) | 식이 선호 → 진열 재정렬·확인 질문 / 비전-언어 모델이 텍스트·이미지에서 태그 30종 생성 / 미국당뇨병협회(ADA) 기준 큐레이션 | 2025-03-18 | 자체 LLM·VLM | 13억 데이터 포인트 태깅, 약 50만 상품, 10만 개 이상 매장 | [I1] | 15-C08·B05·C15 |
| Instacart | ChatGPT 앱 + Instant Checkout (고객) | 'Instacart'를 부르고 레시피·식단 요청 → 지역 매장 상품으로 장바구니 → ChatGPT 안에서 결제 → 배달 | 2025-12-08. 웹 결제는 즉시, 모바일 앱은 순차 적용 | OpenAI, ACP + Stripe | 리테일러 1,800곳 이상, 약 10만 개 매장 | [I2] | 15-H03(H01) |
| Instacart | Cart Assistant 화이트라벨 (고객·리테일러) | 주간 장보기·레시피·사진 목록·식이 필터 → 재고 있는 장바구니. 리테일러 브랜드로 배포하고 데이터는 리테일러별로 격리 | 2026-06-23. 미국 수백만 고객 대상, 미국·캐나다 전체 확대 예정 | 비공개 | 파트너 배너 2,200개 이상 | [I3] | 15-I04·C20·C21 |
| Instacart | Caper Carts·Store View·Catalog Engine·Agentic Analytics (리테일러) | 스마트 카트 / 카트 카메라로 실시간 진열 가시성 / AI 카탈로그 보강 / 데이터 → 인사이트 | 2023–2025(일부 2차) | 자체 | — | [I4][P1] | E02·B02·G01(기존) |
| The Home Depot | Magic Apron (고객) | 프로젝트 질문 → 답변, 필요량 계산, 공구 선택, 리뷰 요약 | 2025-03-06. 앱과 수백만 개 PDP | 자체 지식베이스. 2026년 Gemini로 확장 | — | [HD1] | 15-C06·C18 |
| The Home Depot | Magic Apron 확장·매장용 (고객) | 프로젝트 설명 → 상담·추천 / 매장에서 지역 재고·통로 위치·관련 자재 안내 | 2026-01-11. 매장용은 일부 매장 테스트 후 전국 확대 예정 | Gemini Enterprise for CX | — | [HD2] | 15-C07 |
| The Home Depot | 프로용 자재 목록 빌더 (B2B) | 음성·텍스트 설명이나 상품 목록 업로드 → 그룹화한 자재 목록과 누락 품목 제안 | 2025-11 베타 → 2026-01 전국 확대 | Google | 견적 시간 대폭 단축(수치 없음) | [HD2] | 15-C19 |
| The Home Depot | Blueprint Takeoffs (B2B) | 단독주택 도면 → 전체 자재 목록과 견적 | 2025-11-19 | 자체 | 몇 주 → 며칠 | [HD3] | 15-C19 |
| The Home Depot | Route intelligence (운영) | 고객 데이터, 날씨, 도로 상태, 지도 이미지 → 진입 장애와 배송 위험 알림 | 2026-01-11 신규 | Gemini, Google Maps Platform | — | [HD2] | 15-F05 |
| The Home Depot | AI 고객 상담 (고객) | 채팅·SMS·전화 요청 → 실시간 해결. 차세대 음성 에이전트 테스트 중 | 2026-01-11 | Gemini Enterprise for CX | 참여·해결 성과 개선(수치 없음) | [HD2] | 15-D03(D01) |
| The Home Depot | 본사 에이전트 (직원) | 프로젝트 병목 예측, 마케팅 카피 초안, 디지털 디자인 감사 | 2026-01-11, 직원 수천 명 | Gemini Enterprise | — | [HD2] | 15-I05 |
| The Home Depot | Sidekick (직원) | ML로 작업 우선순위, 비전으로 결품 감지, 보충 위치 안내 | 2023-01-18, 600개 이상 매장 | 자체 | — | [HD4] | 15-E01 |
| Lowe's | Mylow (고객) | 홈 임프루브먼트 질문 → 조언 | 2025 초 출시. 2026년 Google과 집·프로젝트·지역 맞춤 고도화 계획 | OpenAI / Google | Mylow를 쓴 고객의 온라인 전환 약 2배 | [LW1][LW2][GC1] | 15-C06 |
| Lowe's | Mylow Companion (직원) | 음성·텍스트 질문 → 제품 정보, 프로젝트 조언, 재고. 스페인어 지원 | 2025-05-05, 1,700개 이상 매장 | OpenAI | 월 약 100만 질문(Mylow 포함), 도입 매장 고객 서비스 약 200bp 개선 | [LW1][LW2][LW3] | 15-E03·E02 |
| Lowe's | Pro Companion (직원) | Pro 고객 상담 준비 정보 → 추천을 미리 확보 | 2026 초 롤아웃 | — | — | [LW2] | 15-I02 |
| Lowe's | MST 진열 서비스 도구·머천트 AI 도구 (직원) | 판매 추세 → 어느 베이를 언제 관리할지 지시 / 머천트 업무 자동화 | 2026 도입 계획 | — | 개발 조직 생산성 두 자릿수 향상(CEO 발언) | [LW2] | 15-E01·F02 |
| Best Buy | Ask Blue (고객) | 비교·차이·호환성 질문 → 제품 지식·리뷰·재고·가격을 묶은 답변, 사람 상담 연결 | 2026-08 실적 콜에서 공개(2차) | 비공개 | — | [BB1] | 15-C09 |
| Best Buy | ChatGPT 구매·직원 내부 에이전트 (고객·직원) | ChatGPT에서 발견·추천·구매 / 직원의 텍스트 질문 → 내부 정보 | 2026(2차) | OpenAI | — | [BB1] | 15-H03·E03 |
| Wayfair | Decorify (고객) | 방 사진 + 스타일 → 사실적 리디자인 이미지, 바로 구매 | 2023-07-25 파일럿 | 자체 GenAI | — | [WF2] | 15-C04 |
| Wayfair | Muse (고객) | 스타일 텍스트 → AI 이미지 피드·컬렉션 / 저장한 스타일을 내 방 사진에 적용 | 2025-02-11(wayfairnext.com) | 자체 | — | [WF1] | 15-C03·C04 |
| Wayfair | Agent Co-pilot (직원) | 판매 상담원에게 실시간 답변 추천. 별도 QA LLM이 품질 평가 | 2024-06-19 초기 테스트 | LLM(비공개) | 평균 처리 시간 −10% | [WF3] | 15-D04(D03) |
| Wayfair | UCP 체크아웃·Discover 탭 (고객) | AI Mode·Gemini에서 Wayfair 결제 / 앱에서 개인화 영감 피드 | 2026-01-12 발표 | Google UCP | — | [WF4] | 15-H03(H01) |
| IKEA(Ingka) | IKEA AI Assistant, GPT Store (고객) | 공간·스타일·예산 → 레이아웃과 상품 추천, 재고 확인 | 2024-02-05, 미국 ChatGPT Plus | OpenAI | — | [IK1] | 15-H03·C04 |
| IKEA(Ingka) | Kreativ (고객) | 방 사진 스캔 → 3D 복제, AI로 기존 가구 지우기, 배치, 장바구니 | 2022-06-22 미국 출시 → 2025-02-20 앱에 Kreativ 3D | 자체(Geomagical Labs) | — | [IK2][IK3] | 15-C04 |
| Zalando | Zalando Assistant (고객) | 대화·이미지 → 상품 / 날씨·트렌드 반영 / 코디·뷰티(루틴, 셰이드) / 사이즈 / 비교·제외 조건 / 메모리 / 장바구니·주문 카드 | 2023 실험 → 2024-10 25개 시장 → 2026-11 29개 시장 | 자체 모델 + OpenAI LLM | 2026년 방문 2,200만 명. 사이즈 맞는 상품 우선 노출로 장바구니 +4%. 주문 카드 상호작용 92%(텍스트 답변 65%). 대화의 40%가 추천 프롬프트로 시작 | [Z1][Z4] | 15-C05·C10·C12·D02 |
| Zalando | Trend Spotter·AI 온사이트 콘텐츠 (고객·마케팅) | 검색·판매 급증 + 소셜 리스닝 → 주간 트렌드 페이지 / AI 배너·티저·캠페인 이미지 / 상품 사진 → 영상 | 2026-05-06 | 자체 | 온사이트 마케팅 콘텐츠 약 90% AI 생성. 6–8주 → 며칠(목표 24시간 미만). 참여 +10%. AI 영상 17만 개 | [Z2] | 15-A01·G04·A04 |
| Zalando | 디지털 트윈 (마케팅) | 실제 모델 스캔 → 고충실도 디지털 복제 → 캠페인·PDP 이미지 | 2025-05-07 파일럿 | ORENDT STUDIOS | 2024 Q4 편집 캠페인 에셋 약 70%가 AI 생성 | [Z3] | 15-A02 |
| Zalando | 상품 등록 GenAI (운영) | 이미지 시각 오류 자동 감지·수정 / 하루 약 6,000개 상품에 소재 정보 보강 | 2026-05-06 | 자체 | 상품의 최대 85%가 3일 안에 게시(2년 사이 +10%p) | [Z4] | 15-B01·B05 |
| H&M | AI 디지털 트윈 (마케팅) | 실제 모델 30명의 AI 트윈 → 마케팅·SNS 이미지 | 2025-03 발표, 2025-07 첫 이미지(검색 요약) | — | — | [HM1][ZR1] | 15-A02 |
| Inditex(Zara) | 실제 모델 AI 편집 (마케팅) | 실제 모델 촬영본 → 다른 의상을 입은 이미지. 모델 승인, 별도 촬영과 같은 수준의 보수 | 2025-12-18 보도 | — | — | [ZR1] | 15-A02 |
| Nike | UCP 멀티 상품 체크아웃 (고객) | Gemini·AI Mode에서 여러 상품을 담고 결제(Google Wallet) | 2026-05-19 발표, 2026-06 초 미국 | Google UCP | — | [NK1] | 15-H03(H01) |
| Nike | Nike AI, 앱 대화형 쇼핑 (고객) | 앱에서 대화로 상품 발견 | 2025-06 미국 iOS(2차) | — | — | [NK2] | C01(기존) |
| adidas | Generative Commerce (고객) | 고객 이미지 업로드 → Campus 스니커 디자인 실시간 생성 | 2025 EMEA 캠페인(WARC 2025-12-15, 2차) | — | 이커머스 매출 +12%, 여정 완료율 60%, 참여율 2.1% | [AD1] | 15-A03 |
| L'Oréal | Beauty Genius (고객) | 웹 채팅·WhatsApp 질문 → 루틴·제품 추천 | 2024-05-21 공개. 미국 페이지 운영 중(출시일 미기재) | 비공개 | — | [L1][L2] | 15-C12 |
| L'Oréal | CREAITECH (마케팅) | 브랜드 코드를 학습한 커스텀 모델 → 현지화 콘텐츠. 효능을 부풀리는 실사 AI 이미지는 외부에 쓰지 않음 | 2024-05-21 | WPP·NVIDIA 엔진, 확산 모델 등 | 8개월간 GenAI 기술 20여 종 테스트, 이미지 1,000장 이상 | [L1] | 15-A06 |
| Sephora | ChatGPT 앱 (고객) | "Sephora, 건성 피부용 파운데이션 찾아 줘" → 추천, Beauty Insider 연동과 혜택 | 2026-03-24 미국 파일럿. 결제는 추후 | OpenAI | Beauty Insider 활성 회원 8,000만 명 이상 | [SP1] | 15-H03(H01) |
| Ulta Beauty | Ulta AI·UCP (고객) | Ulta.com 대화형 추천 / AI Mode·Gemini 안에서 비교·체크아웃 | 2026-04-22. 앱은 예정 | Gemini Enterprise for CX, UCP | (기존 카탈로그 인용: 디지털 전환 3배) | [UL1] | C01(기존)·15-H03 |
| Estée Lauder Companies | ConsumerIQ (직원) | 사내 리서치(PDF·PPT·엑셀)와 트렌드에 대한 질문 → 인사이트·권고 | 2025-04-29 | **Copilot Studio + Azure OpenAI** | 데이터 수집 시간 몇 주 → 몇 분 | [EL1] | 15-G02 |
| Macy's | Ask Macy's (고객) | 멀티모달 쇼핑 컨시어지, 가상 피팅 | 2026-04 | Google Gemini Enterprise for CX | 4주 만에 구축 | [MC1] | C03(기존) |
| Nordstrom | 자체 쇼핑 에이전트 (고객) | 백그라운드에서 운영하며 개선 중. 에이전틱 체크아웃은 만들어 놓고 대기 | 2026(2차) | 자체 | 사용 고객 전환이 눈에 띄게 높음(선택 편향 가능성 경고) | [BC1] | 15-I06 |
| bol | Shopper Agent (고객·광고) | 웹·앱 쇼핑 에이전트에 리테일 미디어 내장 | 2026-09(2차) | — | — | [BC1] | 15-G01 |
| Etsy | 알고토리얼(algotorial) 큐레이션 (고객) | MD가 고른 시드 → ML 확장 → LLM이 일관성·다양성 정리 → 개인 활동 기반 정렬 컬렉션 | 2025 Q1 미국 전면 적용 | 자체 | 테마당 상품 약 80배, 트렌드 200개 이상·취미 150개로 출시 | [E1] | 15-B03 |
| Etsy | GenAI 푸시 카피 (마케팅) | 재고 소진 임박, 장바구니 이탈, 쿠폰 만료, 할인 → 한 문장 카피 | 2025 Q1 테스트 | ChatGPT | 개인화 이메일·푸시 비중 +10%p | [E1] | 15-A05(A04) |
| Etsy | ChatGPT 앱 대화형 검색 (고객) | 선물 니즈를 자연어로 → 상품 | 2026-05(검색 요약) | OpenAI | — | [E2] | 15-H03 |
| Etsy | Gift Mode (고객) | (미확인) | 2024-01(미확인) | — | — | — | C05(기존) |
| eBay | 카메라 우선 magical listing (셀러) | 사진 → 상품 식별, 검토용 리스팅 초안 → 판매자 승인 후 게시 | 2026-11-11. 호주·프랑스·독일·이탈리아·영국·미국 | 자체 | AI 기능을 쓴 판매자 1,000만 명 이상, 하루 신규 리스팅 80만 건 이상 | [EB1] | 15-B02 |
| eBay | 쇼핑 에이전트 | (미확인) | — | — | — | — | — |
| Klarna | AI 어시스턴트 (고객 CS) | 환불·반품·결제 문의 처리 | 2024 | OpenAI | CS 채팅의 3분의 2 처리, 상담원 700명분(기존 카탈로그 인용) | [K1] | 15-D03(D01) |
| Klarna | AI 마케팅 내재화 (마케팅) | 이미지·캠페인 제작 | 2024-05(검색 요약) | — | 에이전시 비용 −25%, 연환산 약 1,000만 달러 절감, 2024 Q1 이미지 제작비 150만 달러 절감 | [K2] | 15-A06 |
| Carrefour | Hopla (고객) | 예산·식단 제약 → 레시피·장보기 목록 | 2023-06(검색 요약) | OpenAI | — | [CF1] | 15-C21(C04) |
| Tesco | AI 어시스턴트 (직원 베타 → 고객) | 식단 계획, 맞춤 레시피 | 2026-04-09 직원 대상 대규모 베타. 2026-12 OpenAI dots 영국 출시 협업(검색 요약) | OpenAI 협업 | — | [TS1] | 15-C21·I06 |
| Marks & Spencer | Microsoft 365 Copilot 11,000석 (직원) | 매장 데이터 요약, 근무표, 교대 인수인계, 회의록 / 직원 헬프 허브 에이전트 | 2026-03-25 | **Microsoft 365 Copilot** | 라이선스 11,000석 | [MS1] | 15-E04(E04) |
| Coles | mycoles Assistant (직원) | 연차·근무표 규정 질문 → 답변과 링크 | 2025-10-24, 직원 11.5만 명 | **Microsoft** | 월 1.5만 건 이상 질문, 연 3만 시간 이상 절감 추정 | [CL1] | 15-I03 |
| Woolworths(호주) | 에이전틱 Olive (고객) | 취향 기반 식단, 예산에 맞는 특가 제안 | 2026-01-11 발표 | Gemini Enterprise for CX | — | [GC1] | 15-C21(C04) |
| Mercado Libre | Seller Assistant (셀러) | 리스팅 개선, 셀러 문의 응대 | 2025년부터 | 자체 | GMV의 약 20%에 조언 | [ML1] | 15-B06·I07 |
| Mercado Libre | Mercado Pago 'Mago' (고객) | 신용 관리·송금 등 대화 처리 | 운영 중 | 자체 | 상호작용의 87%를 사람 없이 해결, NPS 개선 | [ML1][ML2] | 15-D03(D01) |
| Mercado Libre | 자체 쇼핑 에이전트·LLM 검색 (고객) | 3대 시장 일부 사용자에게 에이전트 제공 / 검색 알고리즘에 LLM 추가 | 2026-11-04 실적 콜 | 자체 | 에이전트 결과는 비공개. LLM 검색은 증분 매출이 모델 비용을 웃돎. 외부 플랫폼에는 재고를 주지 않음 | [ML2] | 15-I06 |
| Shopify | Sidekick·SimGym·Agentic Storefronts (머천트) | 관리자 자연어 → 앱·플로·리포트·세그먼트 생성, 이미지 편집, 승인 기반 송금 / 합성 쇼퍼 시뮬레이션 / ChatGPT·Copilot·Perplexity 노출 | Winter '26 Edition(2025-12 추정) | 자체 | — | [SH1] | 15-G03·H03 |
| Alexander Del Rossa(Shopify 머천트) | Brand Agents (고객) | 자사몰 브랜드 보이스 에이전트 | 2026-01 | Microsoft(Clarity)·Shopify | 에이전트가 도운 세션의 전환율 3배 이상 | [MSA1] | C01(기존) |
| Papa John's | Food Ordering agent (고객·운영) | 앱·웹·전화·키오스크·차량에서 주문, 업셀·딜 적용 / 수천 개 매장 메뉴·가격 일괄 갱신 | 2026-01-11 | Gemini Enterprise for CX | — | [GC1] | 15-C16 |

---

## 2. 데모 후보 68개 (영역별)

**난이도 기준**
- S: 에이전트 하나에 RAG나 생성 기능 1–2개. 1–2주.
- M: 여러 서비스, 데이터 준비, 전용 UI가 필요. 3–5주.
- L: 최적화, 다중 시스템 연동, 하드웨어 대체 시연, 품질 스파이크가 필요. 6주 이상.

★는 강한 후보다(3절). Azure 스택의 ※는 리전이나 preview 같은 주의점이다.

### A. 마케팅·크리에이티브 (6)

| ID | 데모명 | 화면 (입력 → 출력) | 레퍼런스 | Azure 구현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| 15-A01 ★ | 트렌드 신호 → 24시간 온사이트 캠페인 | MD가 '이번 주 급상승' 화면을 연다 → 자사 검색·판매 급등 키워드, 외부 확산 검증 결과, 트렌드명과 설명, 배너 3안, 연결 상품 컬렉션, 승인 버튼 | Zalando: 온사이트 마케팅 콘텐츠의 약 90%를 AI로 생성, 6–8주 → 며칠(목표 24시간 미만), 참여 +10%, Trend Spotter 주간 갱신(2026-05-06)[Z2]. 2024 Q4 편집 캠페인 에셋 약 70% AI(2025-05-07)[Z3] | Fabric Real-Time Intelligence(검색·판매 급증 감지) → Foundry Agent Service + Web Search(Web IQ)로 외부 확산 확인 → GPT-6.x로 트렌드 요약·카피 작성 → gpt-image-2.5-flare 배너(가격·문구는 템플릿 오버레이) → Content Safety·C2PA → Logic Apps + Teams 승인 → 컬렉션 페이지 게시 ※gpt-image는 APAC 리전 없음 | M | 부분 중복(G03·A01) |
| 15-A02 ★ | 동의 기반 모델 디지털 트윈 룩북 | 촬영에 동의한 모델의 원본 컷 + 신상품 플랫·고스트 이미지 → 같은 모델이 신상품을 입은 PDP·룩북 컷 4장, 동의 범위와 보수 기록, 'AI 편집' 표시 | H&M: 실제 모델 30명의 디지털 트윈(2025-03, 검색 요약)[HM1]. Zara: 실제 모델 사진을 AI로 다른 의상에 편집, 모델 승인, 별도 촬영 수준의 보수(Reuters 2025-12-18)[ZR1]. Zalando: 디지털 트윈 파일럿(2025-05-07)[Z3] | gpt-image-2.5-sunburst 멀티이미지 편집(input_fidelity=high, 참조 최대 16장) 또는 FLUX.2 pro 멀티 레퍼런스 → GPT-6.x 비전으로 로고·패턴·핏 대조 검수 → Cosmos DB 동의·보수 원장 → C2PA와 'AI 생성' 표시 ※인물은 동의한 성인만, gpt-image는 APAC 리전 없음 | M | 부분 중복(C03, 같은 편집 기술) |
| 15-A03 ★ | 고객 이미지 → 맞춤 상품 디자인 | 고객이 좋아하는 사진(풍경·패턴)을 올린다 → 스니커·에코백 템플릿에 입힌 디자인 4안 → "더 파스텔톤으로" 같은 대화로 수정 → 커스텀 주문 | adidas Generative Commerce: 이미지 업로드 → Campus 스니커 디자인 실시간 생성, 이커머스 매출 +12%, 여정 완료율 60%(WARC 2025-12-15, 2차)[AD1] | GPT-6.x 비전(업로드 이미지의 색·무드 추출) → gpt-image-2.5-sunburst 마스크 인페인팅(템플릿의 디자인 영역만) → Content Safety(업로드·결과물 검사, 상표·인물 차단) → Functions·Blob | M | 신규 |
| 15-A04 | 상품 사진 → PDP 첫 화면 영상 일괄 생성 | 카탈로그에서 상품 1,000개 선택 → 사진 기반 6–8초 루프 영상 일괄 생성 → 샘플 검수 → PDP 첫 화면에 노출 | Zalando: 기존 상품 사진으로 AI 영상 17만 개, 영상이 있으면 PDP 첫 화면에 노출(2026-05-06)[Z2]. Amazon Video Generator: 이미지 1장 → 영상(2024-09, 2025-05 업데이트)[AM3] | Sora 2 image-to-video(Preview) 배치, Functions 큐, Foundry 평가(샘플링), Blob·Front Door | M | 중복(A02) |
| 15-A05 | 여러 신호를 엮은 개인화 푸시 카피 | 고객별 신호(재고 소진 임박, 장바구니 이탈, 쿠폰 만료, 25% 할인) → 네 신호를 한 문장에 담은 푸시 카피 3안과 발송 미리보기 | Etsy: ChatGPT로 4개 요인을 엮은 푸시 카피 테스트, 개인화 이메일·푸시 비중 +10%p(Q1 2025 IR 자료)[E1] | Fabric(트리거 이벤트) → gpt-6-luna Batch 또는 GPT-6.x로 카피 생성 → Foundry 평가(브랜드 톤·금지 표현) → 알림톡·푸시 대행 API | S | 중복(A04) |
| 15-A06 | 브랜드 전용 크리에이티브 랩 + 효능 표현 가드레일 | 브랜드를 고른다 → 그 브랜드 코드(색·구도·말투)로 캠페인 이미지·카피 생성 → 효능을 부풀리는 실사 피부·신체 이미지는 자동 반려 | L'Oréal CREAITECH: 브랜드 커스텀 모델, 8개월간 GenAI 20여 종 테스트, 이미지 1,000장 이상, 효능을 부풀리는 실사 AI 이미지 외부 사용 금지 원칙(2024-05-21)[L1]. Klarna: AI로 마케팅 에이전시 비용 −25%, 연환산 약 1,000만 달러 절감(2024-05, 검색 요약)[K2] | gpt-image-2.5(브랜드 레퍼런스 이미지 입력) 또는 FLUX.2 pro, Foundry IQ(브랜드 가이드·금지 표현), GPT-6.x 비전 검수(A05 재사용), Content Safety 커스텀 카테고리 | M | 부분 중복(A01·A05) |

### B. 상품·카탈로그 (7)

| ID | 데모명 | 화면 (입력 → 출력) | 레퍼런스 | Azure 구현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| 15-B01 ★ | 상품 이미지 품질 자동 검수·보정 | 협력사가 이미지를 올린다 → 오류(잘림, 배경 오염, 색 불일치, 워터마크, 저해상도) 판정, 자동 보정본, 반려 사유, '3일 내 게시' 진행률 | Zalando: GenAI 이미지 처리가 시각 오류를 자동으로 감지·수정, 상품 최대 85%가 3일 안에 게시(2026-05-06)[Z4] | GPT-6.x 비전 구조화 출력(오류 유형·위치) + Microsoft-Decision-1.1(확률 점수로 자동 통과와 사람 검토를 나눔) → gpt-image-2.5-sunburst 인페인팅·배경 교체 → Event Grid + Functions → Fabric 대시보드 | M | 신규(B02 인접) |
| 15-B02 ★ | 사진 한 장 → 판매글 초안 | 휴대폰으로 물건 사진 3장 → 상품 식별, 제목·카테고리·속성·상태 설명·참고 시세 초안 → 판매자 검토 후 게시 | eBay 카메라 우선 magical listing: AI 기능을 쓴 판매자 1,000만 명 이상, 하루 신규 리스팅 80만 건 이상(2026-11-11)[EB1]. Amazon: 몇 단어·이미지·URL로 리스팅 생성, 90만 명 이상 사용, 약 90%가 수정 없거나 조금만 고쳐 채택(2024-09, 2025-05)[AM3] | GPT-6.x 비전(식별·속성) → Cohere Embed-V5 + Foundry IQ(유사 상품, 카테고리 트리, 시세) → Container Apps API. 판매자가 승인하기 전에는 게시하지 않는다 | S | 부분 중복(B01) |
| 15-B03 ★ | 알고토리얼 컬렉션 확장 | MD가 테마('빈티지 캠핑')에 시드 상품 50개를 지정한다 → 임베딩으로 후보 수천 개로 확장 → LLM이 일관성·품질·다양성 필터링 → 고객별로 정렬된 컬렉션 페이지 | Etsy: 사람이 고른 50개 → 테마당 상품 약 80배, 트렌드 200개 이상·취미 150개로 출시, 미국 전면 적용, 개인 활동 기반 정렬(Q1 2025 IR 자료)[E1] | Cohere Embed-V5(텍스트+이미지) 또는 text-embedding-3-large + Foundry IQ 벡터 검색 → gpt-6-luna Batch 또는 Microsoft-Decision-1.1로 적합성 판정 → Azure ML·Fabric 개인화 랭킹 ※Embed-V5는 Korea Central 목록에 없음 | M | 신규 |
| 15-B04 ★ | 카테고리 구매 가이드 자동 생성 | "처음 사는 공기청정기" → 용어 풀이, 핵심 스펙, 체크리스트, 가격대별 추천, 우리 몰 상품 비교표가 담긴 가이드 페이지 | Amazon Shopping Guides: 낯선 카테고리의 용어·기능 설명(2025-11-18 기준 운영)[AM1]. Alexa for Shopping 맞춤 가이드: Amazon과 웹 상품 비교(2026-05-13)[AM2] | GPT-6.x Batch(카테고리별 생성) + Foundry IQ(카탈로그·리뷰) + Web Search(Web IQ)로 용어 검증 → 사람 검수 → Static Web Apps 게시 | S | 신규 |
| 15-B05 | 식이·건강·소재 태그 자동 생성 | 식품 사진·성분표나 의류 라벨 → '저당·고단백·비건'이나 '면 95%' 같은 태그와 근거 문구 → 필터에 반영 | Instacart Health Tags: 비전-언어 모델로 13억 데이터 포인트, 약 50만 상품 태깅(2025-03-18)[I1]. Zalando: 하루 약 6,000개 상품 소재 정보 보강(2026-05-06)[Z4] | Content Understanding(라벨 추출, 한국어 OCR) + gpt-6-luna Batch 태깅 + Microsoft-Decision-1.1(기준 충족 판정) → Foundry IQ 필터 필드 ※Content Understanding은 Korea Central에 없음 | S | 부분 중복(B02·B03) |
| 15-B06 | 셀러 리스팅 개선 제안 (수락·거절) | 셀러 센터에서 기존 리스팅을 연다 → 제목·속성·누락 정보 개선안을 비교 화면으로 → 항목별 수락·거절 → 적용 후 성과 추적 | Amazon Enhance My Listing(Bedrock 기반, 2025-05 업데이트)[AM3]. Mercado Libre Seller Assistant: GMV의 약 20%에 조언(Q4 2025 실적 콜, 2026-02-24)[ML1] | Foundry Agent Service + Foundry IQ(카테고리 가이드) + 리스팅 API를 APIM으로 MCP 노출 → Fabric 성과 추적 | S | 부분 중복(B01·I02) |
| 15-B07 | 3D 에셋 대량 생성 | (B04와 같음) 상품 사진 → GLB → AR 뷰어 | Walmart Retina: AI·GenAI로 3D 에셋 수만 개, AR 경험 10종, 고객 채택 10배(2024-10-09)[W5] | TRELLIS.2(Azure ML·AKS GPU) | L | 중복(B04) |

### C. 쇼핑 경험 (23)

| ID | 데모명 | 화면 (입력 → 출력) | 레퍼런스 | Azure 구현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| 15-C01 ★ | 자연어 관심사 구독 알림 | "5만 원 이하 2인용 캠핑 의자 신상 나오면 알려 줘" → 조건 카드 저장 → 신상품·재입고·할인이 생기면 알림과 추천 이유 | Amazon Interests: 관심사를 만든 고객의 약 20%가 추천 상품을 장바구니에 담음(2025-11-18)[AM1] | Foundry Agent Service(조건 구조화) + Memory(preview) + Cosmos DB(구독 저장) → 카탈로그·가격 변경을 Event Grid로 받아 Functions가 Foundry IQ로 매칭 → 앱 푸시·알림톡 대행 API | S | 신규 |
| 15-C02 | 검색어 → 실시간 생성 이미지 → 유사 상품 | 검색창에 "테라코타색 린넨 셔츠"를 입력 → 생성 이미지 4개 → 하나를 누르면 비슷한 실제 상품 | Amazon: 검색창 실시간 AI 생성 이미지(의류·홈, 미국 롤아웃 중, 2026-11-23 업데이트)[AM4] | gpt-image-2.5-flare 또는 MAI-Image-2.7-Flash(Preview) → Cohere Embed-V5 이미지 임베딩 → Foundry IQ 벡터 검색. 인기 검색어는 미리 생성해 캐시 ※지연 실측 필요 | M | 부분 중복(C02) |
| 15-C03 | 스타일 콜라주 탐색 피드 | "여름 원피스" → '미니멀', '코티지코어' 같은 스타일별 AI 콜라주 → 누르면 큐레이션 페이지, 컬렉션 저장 | Amazon Shop by style 콜라주(2026-11-23)[AM4]. Wayfair Muse: 스타일 검색 → AI 이미지 피드·컬렉션(2025-02-11)[WF1] | GPT-6.x(스타일 클러스터와 이름) + Foundry IQ → gpt-image-2.5-flare 콜라주 → Fabric 클릭 데이터로 순서 조정 | M | 부분 중복(C02) |
| 15-C04 ★ | 내 방 사진 → 스타일 리디자인 → 쇼핑 | 거실 사진을 올리고 '재팬디'를 고른다 → 기존 가구를 지운 리디자인 이미지 → 이미지 속 소파·조명과 비슷한 판매 상품 목록, 장바구니 | Wayfair Decorify: 방 사진 + 스타일 → 사실적 리디자인·구매(2023-07-25)[WF2]. Wayfair Muse: 저장한 스타일을 내 방에 적용(2025-02-11)[WF1]. IKEA Kreativ: 방 스캔, AI로 기존 가구 삭제, 장바구니(2022-06-22, 2025-02 앱 Kreativ 3D)[IK2][IK3] | gpt-image-2.5-sunburst(객체 제거·교체 인페인팅) → GPT-6.x 비전(생성 이미지 속 가구 탐지·속성) → Cohere Embed-V5 + Foundry IQ로 유사 상품 매칭 → 장바구니 MCP | M | 신규(B04와 연계 가능) |
| 15-C05 ★ | 사이즈 추천 + 핏 리뷰 근거 | PDP를 연다 → "M 추천: '작게 나온다'는 리뷰 312건, 지난번 M 반품 사유는 '작음'" + 사이즈별 리뷰 요약 | Amazon 맞춤 사이즈 추천: 월 수십억 건(2025-11-18)[AM1]. Zalando: 사이즈 맞는 상품을 먼저 보여 주자 장바구니 +4%(A/B), Size & Fit이 품목의 약 70%를 커버(2026-11-11)[Z1] | Fabric(구매·반품 이력) + Azure ML(사이즈 모델) + gpt-6-luna Batch(리뷰에서 핏 신호 추출) + Foundry IQ(근거 리뷰 인용) + GPT-6.x 설명 생성 | M | 신규 |
| 15-C06 ★ | DIY·시공 프로젝트 어드바이저 + 자재 계산 | "베란다 3평에 데크 깔고 싶어" + 사진 → 단계별 방법, 자재·수량 계산표, 공구 추천, 리뷰 요약 → 장바구니 | Home Depot Magic Apron: 멀치 필요량 계산, 공구 선택, 리뷰 요약(2025-03-06)[HD1]. Lowe's: Mylow와 Mylow Companion에 월 약 100만 질문, Mylow를 쓴 고객의 온라인 전환 약 2배(실적 콜 2026-02-25)[LW2] | Foundry Agent Service + Code Interpreter(수량 계산) + Foundry IQ(시공 가이드·상품·리뷰) + GPT-6.x 비전(현장 사진) + 장바구니 MCP | M | 부분 중복(C01) |
| 15-C07 | 매장 안 위치·지점 재고 안내 | 매장에서 음성으로 "실리콘 건 어디 있어?" → 이 지점 재고 수량, 통로·베이 번호, 매장 지도 핀, 함께 필요한 자재 | Home Depot 매장용 Magic Apron: 실시간 지역 재고, 통로 위치, 관련 자재, 일부 매장 테스트(2026-01-11)[HD2]. Albertsons: 앱에 매장 내 위치 추가 계획(2차)[P1] | Foundry Agent Service + 재고·플래노그램 API를 APIM으로 MCP 노출 + Foundry IQ + Azure Speech STT + 자체 매장 지도(SVG 좌표) ※Azure Maps는 한국 데이터가 간소화돼 있음 | S | 부분 중복(C06·E01) |
| 15-C08 ★ | 식이 맞춤 진열 재정렬 | '저당'과 '유아 있음'을 고르거나 행동 데이터로 추정 → 카테고리 진열이 바로 재정렬, 확신이 낮으면 "저탄수 상품을 더 보여 드릴까요?" | Instacart Smart Shop: 식이 선호 최대 14개와 가구 정보, LLM으로 의도한 선택과 우연한 구매를 구분, 확신이 낮으면 질문(2025-03-18)[I1] | Fabric + Azure ML 랭킹, GPT-6.x(선호 추론·질문 생성), Foundry IQ 필터(15-B05 태그), Cosmos DB 프로필 | M | 신규 |
| 15-C09 | 호환성 체커 | "이 노트북에 이 모니터를 4K 60Hz로 연결할 수 있어?" → 호환 여부, 필요한 케이블·어댑터, 근거 스펙 인용, 함께 담기 | Best Buy Ask Blue: 비교·차이·호환성 확인, 리뷰·재고·가격 결합, 사람 상담 연결(2026-08 실적 콜, 2026-09-24 보도, 2차)[BB1] | Content Understanding(스펙 PDF 구조화) → Foundry IQ + knowledge graph(preview) 또는 Fabric IQ 온톨로지(포트·규격 관계) → gpt-6.2-sol 추론 | M | 부분 중복(C01) |
| 15-C10 | 쇼핑 메모리 프로필 | "내가 뭘 좋아하는지 알아?" → 가족·반려동물·식이·선호 브랜드 프로필 카드, 수정·삭제, 추천 이유에 반영 | Amazon Alexa for Shopping: 개인화 프로필 조회·수정(2026-05-13)[AM2]. Zalando: 7월 중순부터 학습한 선호(브랜드·색·소재) 반영(2026-11-11)[Z1] | Foundry Agent Service Memory(preview) + Cosmos DB + 동의·삭제 UI(Entra External ID) | S | 부분 중복(C01) |
| 15-C11 | 검색 결과·PDP AI 오버뷰 | "캠핑 의자" 검색 → 상단에 고려 사항·가격대·추천 스펙 요약과 필터 제안 / PDP 상단에 구매 포인트 요약 | Amazon AI overviews: 미국 전체로 확대 중(2026-05-13)[AM2]. Target Guided Search·PDP 리뷰 요약(2024-06-20)[T1] | Foundry IQ agentic retrieval(질의 계획·답변 합성, GA) + GPT-6.x + 캐시 | S | 부분 중복(C01) |
| 15-C12 | 메이크업 셰이드·루틴 매칭 | "지금 쓰는 ○○ 쿠션 21호와 비슷한 것"이나 피부 고민 입력 → 우리 몰에서 대응하는 셰이드 후보와 루틴 | Zalando: 어시스턴트가 스킨케어 루틴과 메이크업 셰이드를 매칭(2026-11-11)[Z1]. L'Oréal Paris Beauty Genius: 웹·WhatsApp에서 루틴·제품 추천(2024-05-21 공개)[L1][L2] | Fabric(셰이드 속성 표: 명도, 언더톤, 브랜드 간 대응) + Foundry IQ + GPT-6.x ※셀피로 피부톤을 추정하는 기능은 생체정보 이슈가 있어 데모에서 뺀다 | S | 신규 |
| 15-C13 | 음성 장보기 | 스피커·TV·앱에 "늘 먹던 우유 두 개" → 과거 주문을 확인하는 질문 → 주문 | Amazon: Alexa+로 탐색한 고객의 기기 내 구매가 기존 Alexa의 3배(2025-11-18)[AM1]. Echo Show 음성·터치 쇼핑(2026-05-13)[AM2] | Foundry voice agent(GA) + Voice Live + Azure Speech 한국어 HD 음성 + 주문 MCP + 확인 단계 | M | 부분 중복(C01·D01) |
| 15-C14 | 이벤트 플래너 → 예산 장바구니 | "아이 생일파티 10명, 15만 원" → 테마·장식·음식·답례품 계획과 예산에 맞춘 장바구니 | Walmart Sparky: 행사 맥락 제안, 파티 계획 예시(2025-06-06)[W1]. Target ChatGPT 앱: 행사형 질문 → 큐레이션(2025-11-25)[T3] | C01 쇼핑 에이전트 + Code Interpreter(예산 최적화) + Foundry IQ | S | 부분 중복(C04·C05) |
| 15-C15 | 건강 기준 큐레이션 페이지 | 기준 문서(예: 당뇨 식단 가이드)를 고른다 → 기준에 맞는 상품·레시피 페이지 자동 구성, 상품별 판정 근거 표시 | Instacart: 미국당뇨병협회(ADA)와 만든 Inspiration Page(2025-03-18)[I1] | Foundry IQ(가이드 문서) + Microsoft-Decision-1.1(상품별 기준 충족 판정) + 15-B05 태그 + GPT-6.x 설명 ※건강 관련 표현은 법무 검수 | M | 신규 |
| 15-C16 | F&B 옴니채널 주문 에이전트 | 키오스크·전화·앱에서 같은 에이전트가 주문, 업셀, 최적 딜 적용 / 본사가 메뉴·가격을 전 매장에 한 번에 반영 | Papa John's: Food Ordering agent 첫 배포(앱·웹·전화·키오스크·차량)(Google, 2026-01-11)[GC1] | Foundry voice agent + Voice Live(전화·키오스크) + 메뉴·가격 MCP + Foundry IQ(딜 규칙) + TTS Avatar(키오스크, 선택) ※TTS Avatar는 Korea Central에 없음 | M | 신규(D01 음성 기술 공유) |
| 15-C17 | 개인화 홈 화면 생성 | 고객 A와 B로 로그인을 바꾼다 → 홈 모듈 배치와 배너 카피가 다르게 생성 | Walmart Content Decision Platform: 고객별 홈페이지, 미국 출시 목표 2025년 말(2024-10-09)[W5] | Fabric + Azure ML(모듈 선택) + GPT-6.x(카피) + gpt-image-2.5-flare(배너 변형) | M | 부분 중복(A04) |
| 15-C18 | PDP 질문 위젯 (자체 브랜드) | 셔츠 상세 페이지에서 "세탁하면 줄어요?" → 소재·관리 정보와 리뷰를 근거로 한 답변 | Target Shopping Assistant: 로그인 고객 대상, 일부 자체 브랜드 PDP에서 실험(2024-12-06)[T2]. Home Depot: 수백만 PDP에서 Magic Apron 답변(2025-03-06)[HD1] | Foundry IQ(상품·리뷰) + GPT-6.x 소형 모델 + 웹 위젯 | S | 부분 중복(C01·C07) |
| 15-C19 ★ | B2B 도면·물량 → 자재 목록·견적 | 평면도 PDF를 올리거나 음성으로 "30평 아파트 욕실 2개 리모델링" → 공정별 자재 목록, 누락 품목 제안, 견적서 | Home Depot Blueprint Takeoffs: 도면 → 전체 자재 목록과 견적, 몇 주 → 며칠(2025-11-19)[HD3]. 프로용 자재 목록 빌더: 음성·텍스트·업로드 → 그룹화와 누락 제안(2025-11 베타 → 2026-01 전국)[HD2] | Content Understanding(도면·문서) + GPT-6.x 비전 + Code Interpreter(물량 산출) + Foundry IQ(자재 카탈로그·대체품) + 견적 MCP(ERP·Dynamics 365) + 사람 검토 | L | 신규 |
| 15-C20 | 손글씨·레시피 사진 → 장바구니 | (C04와 같음) | Amazon 목록 사진 업로드(2026-11-23)[AM4]. Target List Scanner(2025-11-25)[T3]. Instacart Cart Assistant 사진 목록(2026-06-23)[I3]. Albertsons AI(2차)[P1] | C04 재사용 | S | 중복(C04) |
| 15-C21 | 식단 계획 그로서리 에이전트 | (C04와 같음) | Kroger 식단·쇼핑 어시스턴트(2026-01-11)[KR1]. Woolworths Olive 식단·특가(2026-01-11)[GC1]. Albertsons AI: 장보기 평균 46분 → 최소 4분 주장(2차)[P1]. Tesco 직원 대규모 베타(2026-04-09, 검색 요약)[TS1]. Carrefour Hopla(2023-06, 검색 요약)[CF1] | C04 재사용 | S | 중복(C04) |
| 15-C22 | 구매 결정 1픽·오디오 요약 | (C07과 같음) | Amazon Help Me Decide, Hear the Highlights 누적 700만 분 이상, 리뷰 하이라이트 참여 +100%(2025-11-18)[AM1]. Walmart: 뷰티 상품 약 1,000개 AI 오디오 요약(2차)[P1] | C07 재사용 | S | 중복(C07) |
| 15-C23 | 실시간 카메라·이미지+텍스트 검색 | (C02와 같음) | Amazon Lens Live(Lens 참여 +13%), 이미지+텍스트 검색, circle to search(2025-11-18, 2026-11-23)[AM1][AM4]. Zalando: 이미지를 올린 뒤 "기장 더 길게"로 수정(2026-11-11)[Z1] | C02 재사용 | S | 중복(C02) |

### D. 고객 서비스 (4)

| ID | 데모명 | 화면 (입력 → 출력) | 레퍼런스 | Azure 구현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| 15-D01 ★ | 매장 전화 의도 분석 → 점포 이슈 조기 감지 | 점포로 걸려 온 통화 → 의도(재고 문의, 픽업 지연, 불만) 분류 → 점포별 이슈 히트맵과 점장 알림 | Kroger: CX Agent Studio로 매장 전화 의도를 분석해 이슈를 일찍 해결하고 직원 생산성을 높임(2026-01-11)[KR1] | Azure Speech 배치 STT(ko-KR, Korea Central) → gpt-6-luna 분류 또는 Microsoft-Decision-1.1 → Fabric 대시보드 → Teams 알림 | M | 부분 중복(D03) |
| 15-D02 | 대화 속 주문·배송 카드 | 쇼핑 대화 중 "주문 어디쯤 왔어?" → 배송 단계, 도착 예정 시각, 반품 버튼이 있는 인터랙티브 카드 | Zalando: 주문을 조회한 고객의 92%가 주문 카드와 상호작용(텍스트 답변은 65%)(2026-11-11)[Z1] | Foundry Agent Service + OMS MCP + Adaptive Cards 또는 AG-UI 어댑터(Agent Framework, preview) | S | 부분 중복(D01) |
| 15-D03 | 고객 인식형 셀프서비스 CS | (D01과 같음) | Walmart Customer Support Assistant: 고객 인식, 주문 찾기, 반품 처리(2024-10-09)[W5]. Mercado Pago 'Mago': 상호작용 87%를 사람 없이 해결(2026-02-24 실적 콜)[ML1]. Home Depot: 채팅·SMS·음성 AI 상담(2026-01-11)[HD2]. Klarna: CS 채팅의 3분의 2 처리(기존 카탈로그)[K1] | D01 재사용 | M | 중복(D01) |
| 15-D04 | 상담원 답변 추천 + QA LLM | (D03과 같음) | Wayfair Agent Co-pilot: 평균 처리 시간 −10%, 별도 QA LLM으로 품질 평가(2024-06-19)[WF3] | D03 재사용 | M | 중복(D03) |

### E. 매장 운영 (6)

| ID | 데모명 | 화면 (입력 → 출력) | 레퍼런스 | Azure 구현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| 15-E01 ★ | AI 작업 우선순위·교대 계획 | 점장이 아침에 앱을 연다 → 결품과 판매 추세를 바탕으로 작업이 직원별로 배정되고, 교대 계획 초안과 "이 작업이 먼저인 이유"가 나온다 | Walmart: AI 작업 관리로 교대 계획 90분 → 30분(2025-06-24)[W4]. Home Depot Sidekick: 재고 보충 우선순위, 비전으로 결품 감지(2023-01-18)[HD4]. Lowe's: 판매 추세로 어느 베이를 언제 관리할지 알려 주는 MST 도구(2026 계획, 2026-02-25 실적 콜)[LW2] | Fabric Real-Time Intelligence(판매·결품 이벤트) + Azure ML(우선순위 점수) + Foundry Agent Service(이유 설명·교대 초안) + Teams 게시. E02의 비전 결과를 입력으로 받는다 | M | 부분 중복(E04·E02) |
| 15-E02 ★ | 직원–고객 실시간 통역 | 직원이 단말에 말한다 → 고객 언어로 음성·자막 통역. PB 상품명과 매장 용어는 용어집대로 | Walmart: 44개 언어 실시간 통역, PB 상품명(Great Value) 인식(2025-06-24)[W4]. Lowe's: Mylow Companion 스페인어 지원(2026-02-25 실적 콜, 2026-03-16 스토리)[LW2][LW3] | gpt-realtime-translate 또는 Azure Speech STT + Translator(LLM 모드·용어집) + TTS ※gpt-realtime 계열과 Live interpreter는 Korea Central에 없음 | S | 부분 중복(E03·C06) |
| 15-E03 | 신입 온보딩·SOP 코치 | (E01과 같음) | Target Store Companion: 약 2,000개 매장(2024-06-20)[T1]. Walmart: 긴 프로세스 문서 → 단계별 안내, 주간 사용자 90만 명 이상, 하루 질의 300만 건 이상(2025-06-24)[W4]. Lowe's Mylow Companion: 1,700개 이상 매장(2025-05-05)[LW1], 고객 서비스 약 200bp 개선[LW2] | E01 재사용 | M | 중복(E01) |
| 15-E04 | 점장 Copilot 브리핑 | (E04와 같음) | M&S: Microsoft 365 Copilot 11,000석, 매장 데이터 요약, 근무표, 교대 인수인계(2026-03-25)[MS1] | E04 재사용 + Microsoft 365 Copilot | M | 중복(E04) |
| 15-E05 | 배송 기사 핸즈프리 비전 안내 | 휴대폰 카메라로 시연한다. 배송지에 도착하면 → 동선 안내, 위험 요소(개, 미끄러운 계단) 경고, 배송 증빙 촬영, 다음 기사를 위한 메모 자동 저장 | Amazon 배송 기사용 스마트 글라스(개발 중): 핸즈프리 스캔, 길 안내, 위험 감지(2025-10-22)[AM5] | GPT-6.x 비전(위험 판정) + Voice Live(음성) + Cosmos DB(주소별 메모) + 국내 지도 API MCP | L | 신규 |
| 15-E06 | 매장 설비 디지털 트윈 이상 예측 | 냉장 쇼케이스의 온도·전력 추세 → 고장 위험 매장 상위 5곳, 예상 폐기 손실, 정비 작업 지시 초안 | Walmart: 시설의 실시간 디지털 트윈으로 문제를 미리 예측·예방(2025-07-24)[W2] | Azure IoT Operations → Fabric Real-Time Intelligence(Eventhouse, 이상 탐지) + Fabric data agent + Foundry Agent Service(원인 설명·작업 지시) + Teams | L | 신규 |

### F. 머천다이징·가격·공급망 (5)

| ID | 데모명 | 화면 (입력 → 출력) | 레퍼런스 | Azure 구현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| 15-F01 ★ | 트렌드 → 무드보드 → 테크팩 | 시즌과 카테고리를 입력한다 → 트렌드 요약, 무드보드 이미지, 컬렉션명·컬러·소재 제안 → 디자이너 수정 → 협력사용 테크팩 초안 | Walmart Trend-to-Product: 콘셉트부터 매장까지 약 6개월 → 6–8주(약 18주 단축), 리서치·디자인 몇 주 → 몇 분(2025-04-09)[W3] | Foundry Agent Service + Web Search(Web IQ)·Deep Research → gpt-image-2.5(무드보드·플랫 스케치) → GPT-6.x 구조화 출력(테크팩 JSON → 문서) → Fabric 판매 데이터로 보정 | M | 부분 중복(G03) |
| 15-F02 | 머천다이저 어시스턴트 + 티켓 발행 | (G01과 같음) | Walmart Wally: 점포·채널별 매출, 원인 진단, 해결이 안 되면 티켓 발행, 앞으로 가드레일 안에서 자율 실행(2025-03-18)[W6] | G01 재사용 + Logic Apps(티켓) | M | 중복(G01) |
| 15-F03 ★ | 물류센터 운영 인사이트 에이전트 | 운영 관리자가 "오후 출고 병목이 어디야?"라고 묻는다 → 공정별 병목, 원인, 인력 재배치·정비 일정 제안 | Amazon Project Eluna: 시설의 실시간·과거 데이터로 병목을 쉬운 말로 알려 주고 대안 제시, 테네시 물류센터 배치(2025-10-22)[AM5] | Fabric Real-Time Intelligence(WMS·설비 이벤트) + Fabric data agent + Foundry Agent Service + Teams | M | 부분 중복(G01) |
| 15-F04 | 주문 출고 거점 선택 에이전트 | 주문이 들어온다 → 매장과 물류센터 중 출고 거점 선택, 이유(속도·비용·재고·날씨·매장 혼잡), 배송 약속 시간 | Walmart: Fulfillment Engine의 AI 에이전트 그룹이 출고 거점 선택, 다중 에이전트 배송 워크플로, 일부 배송창 30분 미만(2025-12-08)[W7] | Azure ML(소요 시간·비용 예측) + 최적화 함수 + Microsoft Agent Framework 멀티에이전트(재고·배송·날씨) + Fabric RTI + Web IQ Weather | L | 신규 |
| 15-F05 ★ | 배송 위험 예측·사전 안내 | 내일 배송 목록 → 위험 건(좁은 진입로, 악천후, 공사) 표시, 고객 사전 안내 문자 초안, 차량·인원 권고 | Home Depot Route intelligence: 고객 데이터·날씨·도로 상태·지도 이미지로 진입 장애와 배송 위험 예측(2026-01-11)[HD2] | 국내 지도 API MCP(또는 Azure Maps) + Web IQ Weather + GPT-6.x 비전(현장 사진·과거 배송 메모) + 알림톡·SMS 대행 API | M | 신규 |

### G. 리테일 미디어·인사이트 (5)

| ID | 데모명 | 화면 (입력 → 출력) | 레퍼런스 | Azure 구현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| 15-G01 ★ | 쇼핑 에이전트 안 스폰서드 프롬프트 | PDP 추천 질문 칩 가운데 'Sponsored' 칩을 누른다 → AI 답변과 광고 상품 담기 / 광고주 콘솔에서 자동 생성된 프롬프트를 켜고 끄며 노출·클릭·구매 리포트 확인 | Amazon Sponsored Prompts: 상품 페이지·브랜드 스토어·키워드로 자동 생성, 기본 옵트인, 개별 끄기, 노출·클릭·구매 지표(2025-11-30, 2차)[AD2]. bol Shopper Agent: 리테일 미디어 내장(2026-09, 2차)[BC1] | GPT-6.x(프롬프트 생성) + Foundry IQ(상품 근거) + A05 검수(광고 표시·과장 표현) + Fabric(귀속 분석) + APIM(광고주 API) | M | 부분 중복(G04) |
| 15-G02 ★ | 소비자 인사이트 에이전트 | 브랜드 매니저가 "20대 남성 선크림 트렌드와 우리 브랜드의 기회는?"이라고 묻는다 → 사내 리서치 PDF·PPT·엑셀을 인용한 요약, 트렌드, 권고 | Estée Lauder Companies ConsumerIQ: Copilot Studio + Azure OpenAI, 데이터 수집 몇 주 → 몇 분(2025-04-29)[EL1] | Foundry IQ(SharePoint 인덱싱, 문서 권한) + Foundry Agent Service 또는 Copilot Studio + Web Search(Web IQ) + Teams·Microsoft 365 Copilot 게시 | S | 부분 중복(G03·G02) |
| 15-G03 ★ | 합성 쇼퍼 시뮬레이터 | 새 PDP·프로모션 페이지 URL을 넣는다 → 페르소나 10명의 에이전트 쇼핑 세션 리플레이, 이탈 지점, 개선 제안 | Shopify SimGym: 수십억 건 구매 데이터로 학습한 AI 에이전트가 쇼퍼 행동을 시뮬레이션(Winter '26 Edition)[SH1] | Foundry Browser Automation(GA, Live View) + GPT-6.x 페르소나 + Foundry 평가(작업 완료율) + Clarity(실사용자 비교) | M | 신규(H03·H04 인접) |
| 15-G04 | 주간 트렌드 스포터 페이지 | 고객용 '이번 주 뜨는 트렌드' 페이지: 트렌드명, 설명, 대표 상품, AI 비주얼. 매주 자동 갱신 | Zalando Trend Spotter: 검색 급증·판매 패턴 + 소셜 리스닝, 매주 갱신(2026-05-06)[Z2] | 15-A01 파이프라인 + Static Web Apps | S | 부분 중복(G03) |
| 15-G05 | 셀러 광고 상담 에이전트 | (G04와 같음) | Mercado Libre: AI 에이전트가 광고 어드바이저를 돕고 셀러를 직접 응대, AI 입찰(2026-02-24 실적 콜)[ML1] | G04 재사용 | M | 중복(G04) |

### H. 에이전틱 커머스 (4)

| ID | 데모명 | 화면 (입력 → 출력) | 레퍼런스 | Azure 구현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| 15-H01 ★ | 가격 이력 + 조건부 자동구매 | 상품의 1년 가격 이력을 본다 → "25만 원 이하가 되면 담아 줘. 결제 전에는 물어봐" → 감시 중 카드 → 조건이 맞으면 알림·승인 → 주문 | Amazon: 1년 가격 이력(수억 개 상품), 조건부 Scheduled Actions, price alerts, Auto Buy(2026-05-13)[AM2]. Auto Buy는 30분마다 확인하고 6개월 유지(2차)[P1] | Fabric(가격 이력) + Foundry Agent Service + Routines(preview) 또는 Functions 타이머 + Logic Apps 승인 + 주문 MCP + Entra(위임 범위) | M | 부분 중복(H05) |
| 15-H02 | 다른 몰 상품 대리 구매 | 우리 몰에 없는 상품 → 제휴 브랜드몰에서 찾아 비교 → 고객 승인 → 에이전트가 기본 배송지·결제수단으로 대신 주문하고 추적 | Amazon Buy for Me: 대상 상품 6.5만 개 → 50만 개 이상(2025-11-18)[AM1]. Shop Direct(2026-05-13)[AM2] | Foundry Agent Service + 파트너 MCP·A2A(우선) / Browser Automation(GA, 차선) + PSP 토큰·Key Vault + Logic Apps 승인 + 감사 로그 | L | 부분 중복(H06·H05) |
| 15-H03 | 외부 AI 앱 계정 연동·멤버십·픽업 | (H01과 같음) | Target ChatGPT 앱: Target 계정 결제, Drive Up·픽업(2025-11-25)[T3]. Instacart ChatGPT 앱: ACP+Stripe 결제(2025-12-08)[I2]. Sephora ChatGPT 앱: Beauty Insider 연동, 결제는 추후(2026-03-24)[SP1]. Gemini 안 Walmart·Sam's Club: 계정 연동, 기존 장바구니 합치기(2026-01-11)[W8]. Nike·Ulta·Wayfair UCP(2026)[NK1][UL1][WF4] | H01 재사용 + OAuth 계정 연동 | M | 중복(H01) |
| 15-H04 | 정기 재구매 위임 | "늘 사던 강아지 간식 매달 담아 줘" → 과거 주문에서 상품을 찾아 반복 일정 생성, 담기 전에 알림·승인 | Amazon: 과거 주문 기반 장바구니, 월간 재구매 Scheduled Actions(2026-05-13)[AM2]. Walmart Sparky 자동 재주문 예정(2025-06-06)[W1]. Kroger 재주문·배송 예약(2026-01-11)[KR1] | 15-H01 재사용 + Fabric(구매 주기 예측) | S | 부분 중복(C04·H05) |

### I. 본사·백오피스 (8)

| ID | 데모명 | 화면 (입력 → 출력) | 레퍼런스 | Azure 구현 스택 | 난이도 | 기존 ID |
|---|---|---|---|---|---|---|
| 15-I01 ★ | 고객·직원·파트너·개발자 '슈퍼 에이전트' 허브 | 데모 사이트 첫 화면에서 프런트 에이전트 4개 가운데 하나를 고른다 → 하위 전문 에이전트(재고, 혜택, 정산, 광고)로 넘기는 과정을 트레이스로 보여 준다 | Walmart: 슈퍼 에이전트 4종(Sparky, Associate, Marty, Developer)과 하위 전문 에이전트(복리후생 안내, 머천트 매출 추세)(2025-07-24)[W2] | Foundry Agent Service(A2A tool, GA) + Microsoft Agent Framework(handoff·Magentic) + Agent 365 레지스트리 + Entra Agent ID + Foundry 트레이싱 | L | 신규(I01·I04 인접) |
| 15-I02 | B2B 영업 사전 브리핑 | 내일 방문할 B2B 고객을 고른다 → 구매 이력, 진행 중인 프로젝트, 추천 상품, 제안 포인트를 담은 1페이지 브리프 | Lowe's Pro Companion: 대형 Pro 고객 상담을 준비하고 추천을 미리 확보(2026-02-25 실적 콜)[LW2] | Fabric data agent(매출·견적) + Foundry Agent Service + Dataverse·Dynamics 365 MCP 서버(또는 CRM API) + Microsoft 365 Copilot·Teams 게시 | S | 신규 |
| 15-I03 | HR·복리후생 안내 에이전트 | 직원이 "연차 며칠 남았어?", 점장이 "다음 주 근무표 규정 알려 줘"라고 묻는다 → 규정 근거 답변과 링크. 개인 데이터는 본인에게만 | Coles mycoles Assistant: 직원 11.5만 명, 월 1.5만 건 이상 질문, 연 3만 시간 이상 절감 추정(Microsoft, 2025-10-24)[CL1]. Walmart 복리후생 안내 에이전트(2025-07-24)[W2] | Foundry IQ(HR 규정, 문서 권한 필터) + HR 시스템 MCP(본인 인증) + Copilot Studio 또는 Foundry Agent + Teams | S | 부분 중복(E01) |
| 15-I04 | 멀티 배너 화이트라벨 에이전트 + 데이터 격리 | 같은 엔진으로 배너 3개(백화점, 마트, 편의점)를 바꿔 본다 → 톤, 카탈로그, 시작 프롬프트가 바뀌고, 대화·주문 이력이 배너끼리 공유되지 않음을 보여 준다 | Instacart Cart Assistant: 리테일러 브랜드로 배포, 배포마다 대화·주문 이력·선호를 격리(2026-06-23)[I3] | 배너별 Foundry 프로젝트 + Foundry IQ 인덱스 분리 + APIM 구독·정책 + Entra + Cosmos DB 파티션 | M | 부분 중복(C01·I04) |
| 15-I05 | 디지털 디자인·마케팅 산출물 감사 | 배너나 랜딩 페이지를 올린다 → 브랜드 가이드·접근성·법정 표기 위반 목록과 수정안 | Home Depot: 본사 직원 수천 명에게 Gemini Enterprise 에이전트 제공(프로젝트 병목 예측, 마케팅 카피, 디지털 디자인 감사)(2026-01-11)[HD2] | GPT-6.x 비전 + Foundry IQ(가이드) + A05 재사용 + Logic Apps 승인 | S | 부분 중복(A05) |
| 15-I06 | 섀도 모드·직원 베타 출시 콘솔 | 새 쇼핑 에이전트를 고객에게 보이지 않는 섀도 모드로 실제 질의에 답하게 하고 기록한다 → 직원 베타 → 일부 고객 순으로 전환하며, 단계별 품질과 전환을 비교(선택 편향 표시) | Nordstrom: 자체 쇼핑 에이전트를 백그라운드에서 운영, 초기 테스트에서 전환 상승(선택 편향 경고), 에이전틱 체크아웃은 만들어 두고 대기(BCG 2026-10-21, 2차)[BC1]. Tesco: 고객 출시 전 직원 대규모 베타(2026-04-09, 검색 요약)[TS1]. Mercado Libre: 3대 시장 일부 사용자에게 자체 에이전트 제공(2026-11-04 실적 콜)[ML2] | Foundry 평가(멀티턴·Insights, GA) + Azure App Configuration(기능 플래그) + Azure AI Gateway·APIM(트래픽 분할, 구성 추정) + Fabric 실험 분석 | M | 부분 중복(I04) |
| 15-I07 | 셀러 상시 운영 에이전트 (권고·실행 모드) | (I02와 같음) | Amazon Seller Assistant(2026-09-23, 기존 I02 레퍼런스)[AM6]. Mercado Libre Seller Assistant: GMV의 약 20%에 조언(2026-02-24)[ML1] | I02 재사용 | S | 중복(I02) |
| 15-I08 | 파트너 통합 포털 에이전트 | (I02·G04와 같음) | Walmart Marty: 공급사·셀러·광고주의 온보딩, 주문, 캠페인(2025-07-24)[W2] | I02·G04 재사용 | M | 중복(I02·G04) |

---

## 3. 강한 후보 24개

선정 기준은 네 가지다.
1. 레퍼런스가 1차 출처이고 수치가 있다.
2. 화면이 한눈에 보인다.
3. 국내 리테일 업태에 바로 옮길 수 있다.
4. 기존 PoC와 겹치지 않거나, 겹쳐도 새 화면이 분명하다.

| ID | 데모명 | 근거 수치·특징 | 국내 대응 업태 예시 |
|---|---|---|---|
| 15-A01 | 트렌드 → 24시간 캠페인 | Zalando 온사이트 콘텐츠 약 90% AI, 6–8주 → 며칠 | 패션 플랫폼, 백화점 온라인몰 |
| 15-A02 | 모델 디지털 트윈 룩북 | H&M·Zara·Zalando가 동의·보수 체계를 갖추고 운영 | 패션 SPA, 홈쇼핑 |
| 15-A03 | 고객 이미지 → 맞춤 디자인 | adidas 이커머스 매출 +12%(2차) | 스포츠·잡화 브랜드 |
| 15-B01 | 이미지 품질 검수·보정 | Zalando 상품 최대 85%가 3일 안에 게시 | 오픈마켓, 패션 플랫폼 |
| 15-B02 | 사진 → 판매글 | eBay 하루 80만 건, 판매자 1,000만 명 | C2C, 리셀 플랫폼 |
| 15-B03 | 알고토리얼 컬렉션 | Etsy 테마당 상품 약 80배 | 오픈마켓, 라이프스타일 몰 |
| 15-B04 | 카테고리 구매 가이드 | Amazon Shopping Guides | 가전 양판점, 종합몰 |
| 15-C01 | 관심사 구독 알림 | Amazon Interests, 약 20%가 장바구니 담기 | 종합몰, 앱 중심 리테일러 |
| 15-C04 | 방 사진 리디자인 → 쇼핑 | Wayfair Decorify·Muse, IKEA Kreativ | 가구·인테리어 플랫폼 |
| 15-C05 | 사이즈 추천 + 핏 리뷰 | Zalando 장바구니 +4%, Amazon 월 수십억 건 | 패션 플랫폼 |
| 15-C06 | DIY 어드바이저 + 자재 계산 | Lowe's Mylow 이용 고객 온라인 전환 약 2배 | 홈 임프루브먼트, 공구 전문몰 |
| 15-C08 | 식이 맞춤 진열 | Instacart Smart Shop, 식이 선호 14개 | 대형마트, 퀵커머스 |
| 15-C19 | B2B 도면 → 견적 | Home Depot 몇 주 → 며칠 | 건자재 B2B, 인테리어 자재 유통 |
| 15-D01 | 매장 전화 의도 분석 | Kroger CX Agent Studio | 대형마트, SSM 체인 |
| 15-E01 | AI 작업 우선순위 | Walmart 교대 계획 90분 → 30분 | 대형마트, 편의점 본사 |
| 15-E02 | 직원–고객 실시간 통역 | Walmart 44개 언어 | 관광 상권 매장, 면세점, H&B |
| 15-F01 | 트렌드 → 테크팩 | Walmart 약 18주 단축 | PB 의류, SPA |
| 15-F03 | 물류센터 운영 인사이트 | Amazon Project Eluna | 이커머스 물류센터 |
| 15-F05 | 배송 위험 예측 | Home Depot Route intelligence | 가구·가전 설치 배송 |
| 15-G01 | 에이전트 안 스폰서드 프롬프트 | Amazon·bol(2차) | 리테일 미디어 운영사 |
| 15-G02 | 소비자 인사이트 에이전트 | ELC ConsumerIQ, Azure OpenAI 기반 | 뷰티·식품 제조사 |
| 15-G03 | 합성 쇼퍼 시뮬레이터 | Shopify SimGym | 자사몰 운영사 |
| 15-H01 | 가격 이력 + 조건부 자동구매 | Amazon Auto Buy, Scheduled Actions | 종합몰, 가전몰 |
| 15-I01 | 슈퍼 에이전트 허브 | Walmart 슈퍼 에이전트 4종 | 그룹사 공통 데모 사이트의 내비게이션 구조 |

---

## 4. 영역별 개수

| 영역 | 후보 | 신규 | 부분 중복 | 중복 | 강한 후보 |
|---|---|---|---|---|---|
| A 마케팅·크리에이티브 | 6 | 1 | 3 | 2 | 3 |
| B 상품·카탈로그 | 7 | 3 | 3 | 1 | 4 |
| C 쇼핑 경험 | 23 | 8 | 11 | 4 | 6 |
| D 고객 서비스 | 4 | 0 | 2 | 2 | 1 |
| E 매장 운영 | 6 | 2 | 2 | 2 | 2 |
| F 머천다이징·가격·공급망 | 5 | 2 | 2 | 1 | 3 |
| G 리테일 미디어·인사이트 | 5 | 1 | 3 | 1 | 3 |
| H 에이전틱 커머스 | 4 | 0 | 3 | 1 | 1 |
| I 본사·백오피스 | 8 | 2 | 4 | 2 | 1 |
| **합계** | **68** | **19** | **33** | **16** | **24** |

기존 ID별 보강 레퍼런스(중복·부분 중복으로 연결된 것)

| 기존 ID | 연결된 후보 |
|---|---|
| A01 | 15-A01, 15-A06 |
| A02 | 15-A04 |
| A04 | 15-A05, 15-C17 |
| A05 | 15-A06, 15-I05 |
| B01 | 15-B02, 15-B06 |
| B02 | 15-B01, 15-B05 |
| B04 | 15-B07 |
| C01 | 15-C06, 15-C09, 15-C10, 15-C11, 15-C13, 15-C18, 15-I04 |
| C02 | 15-C02, 15-C03, 15-C23 |
| C03 | 15-A02 |
| C04 | 15-C14, 15-C20, 15-C21, 15-H04 |
| C05 | 15-C14 |
| C06 | 15-C07, 15-E02 |
| C07 | 15-C18, 15-C22 |
| D01 | 15-C13, 15-D02, 15-D03 |
| D03 | 15-D01, 15-D04 |
| E01 | 15-C07, 15-E03, 15-I03 |
| E02 | 15-E01 |
| E03 | 15-E02 |
| E04 | 15-E01, 15-E04 |
| G01 | 15-F02, 15-F03 |
| G02 | 15-G02 |
| G03 | 15-A01, 15-F01, 15-G02, 15-G04 |
| G04 | 15-G01, 15-G05, 15-I08 |
| H01 | 15-H03 |
| H05 | 15-H01, 15-H02, 15-H04 |
| H06 | 15-H02 |
| I02 | 15-B06, 15-I07, 15-I08 |
| I04 | 15-I04, 15-I06 |

---

## 5. Azure 구현 공통 메모

- **Korea Central에 없는 것**: 해당 데모는 해외 리전과 개인정보가 없는 합성 데이터로 구성한다. 근거는 01·02번 문서다.

  | 서비스 | 제공 리전 | 영향받는 데모 |
  |---|---|---|
  | gpt-image-2.5, Sora 2 | APAC 리전 없음 | A01, A02, A03, A04, A06, B01, C02, C03, C04, C17, F01 |
  | TTS Avatar, MAI-Voice-2.1 | Korea Central 없음 | C16 |
  | Content Understanding | APAC은 Japan East, Southeast Asia, Australia East | B05, C09, C19 |
  | gpt-realtime 계열·gpt-realtime-translate | APAC은 South India | E02 |
  | Cohere Embed-V5 | Korea Central 목록에 없음 | B02, B03, C02, C04 |
  | Computer Use | Korea Central 없음 | 해당 데모는 Korea Central에서 되는 Browser Automation을 쓴다 |

- **preview에 기대는 기능**: 데모 화면에 상태를 표시한다.
  - Memory, Routines: C01, C10, H01
  - MAI-Image-2.7-Flash: C02
  - Sora 2: A04
  - Foundry IQ knowledge graph, Microsoft-Retriever-1: C09
  - Agent Framework AG-UI 어댑터: D02
- **지도**: Azure Maps는 한국 데이터가 간소화돼 있다. C07, E05, F05는 국내 지도 API를 MCP로 감싸 쓴다.
- **알림**: 국내 발송은 알림톡·SMS 대행사 API를 Functions로 연동하는 것을 전제로 한다(C01, A05, F05). Azure Communication Services의 국내 SMS 지원 여부는 이번에 확인하지 않았다.
- **비전**: Azure AI Vision Image Analysis 4.0은 2028-09 퇴역 예정이다. 새 데모는 GPT-6.x 비전과 Cohere Embed로 만든다(B01, B02, C04, E05).
- **인물 이미지**: A02, A03, C04는 동의한 성인 이미지만 쓴다. C2PA와 'AI 생성' 표시를 넣고, 국내 AI 기본법의 표시 의무를 반영한다. A02처럼 실제 모델을 재현하는 경우 동의 범위와 보수 기록을 화면에 남긴다. C12는 셀피 기반 피부톤 추정을 넣지 않는다.
- **광고 표시**: G01은 대화 안 광고에 '광고' 표시를 넣고, A05 검수 에이전트로 과장 표현을 거른다.
- **위임·결제**: H01과 H02는 Azure가 결제를 제공하지 않으므로 PSP 샌드박스를 쓴다. 위임 범위는 Entra로, 승인은 Logic Apps로 처리하고, 감사 로그를 남긴다. H05와 같은 구조다.
- **재사용 기반**: 새 후보 대부분은 기존 데모의 기반에 붙는다.
  - C01 쇼핑 에이전트(customer-chatbot-solution-accelerator): C05·C06·C09·C10·C11·C14
  - D01 음성 에이전트(art-voice-agent-accelerator): C13·C16·D01
  - G01 데이터 에이전트(unified data foundation accelerator): E01·F03·I02
  - I01 멀티에이전트(MACAE): I01·F01

---

## 6. 미확인·주의 사항

- **검색 한도**: WebSearch는 배정량인 20회를 모두 썼다. 이후에는 WebFetch로만 원문을 확인했다.
- **Costco**: 2024–2026년 공식 GenAI 고객·직원 기능을 찾지 못했다. 검색 1회에 BCG 기사 일부만 확인한 결과다.
- **eBay 쇼핑 에이전트**: eBay 뉴스룸 목록에서 찾지 못했다. 확인한 것은 magical listing뿐이다[EB1].
- **Etsy**
  - Gift Mode(2024-01)는 1차 출처를 열지 못했다. etsy.com이 403을 반환했다.
  - ChatGPT 앱 대화형 검색(2026-05)은 검색 요약으로만 확인했다[E2].
- **H&M 디지털 트윈**: BoF 원문이 403이었다. 30명이라는 규모와 시점은 검색 요약 기준이다. Reuters 기사에는 "H&M이 마케팅용 AI 모델 클론을 만들었다"는 언급만 있다[HM1][ZR1].
- **JS 렌더링으로 본문을 열지 못한 발표**: 셋 다 검색 요약으로만 확인했다.
  - Carrefour Hopla(2023-06)[CF1]
  - Klarna 마케팅 절감 수치[K2]
  - Tesco 직원 베타(2026-04-09)와 OpenAI dots 영국 협업[TS1]
- **Albertsons AI**: Publicis Commerce 리포트(2차)로만 확인했다. 46분에서 4분으로 줄었다는 수치도 회사 주장의 재인용이다. Albertsons 뉴스룸은 403을 반환했다[P1].
- **Walmart**
  - Sparky 광고는 eMarketer 원문이 403이라 검색 요약으로만 확인했다[W11].
  - 앱 AI 오디오 요약, AR 쇼룸, Kroger의 Cart Assistant 연동 계획, Rufus Auto Buy 세부 조건(30분, 6개월)은 Publicis 리포트(2차) 기준이다[P1].
- **Nike**: 앱 안의 Nike AI(2025-06, 미국 iOS)는 LinkedIn 게시물(2차)로만 확인했다. 1차로 확인한 것은 UCP 체크아웃 발표다[NK1].
- **Best Buy Ask Blue**: Digital Commerce 360 기사(2차) 기준이며, 실적 콜 원문은 열지 않았다[BB1].
- **BCG 기사(2차) 기준인 것**: Nordstrom 에이전트, bol Shopper Agent, Instacart 'Clementine'(BCG 기사에 이름만 등장)[BC1]
- **Amazon Sponsored Prompts**: Intentwise 블로그(2차) 기준이다. Amazon Ads 1차 발표는 열지 않았다[AD2].
- **Amazon 기능 출시일**: Interests, Help Me Decide, Lens Live, Shopping Guides는 원문에 출시일이 없다. 그래서 '기준일에 운영 중'으로 적었다[AM1][AM4].
- **L'Oréal Beauty Genius**: 미국 페이지에 출시일이 없다. 1차로 확인한 것은 VivaTech 2024 공개뿐이다[L1][L2].
- **Mercado Libre**: Motley Fool과 StockAnalysis의 실적 콜 녹취를 인용했다. 회사가 올린 원문은 아니다[ML1][ML2].
- **Lowe's**: 수치는 LSEG 실적 콜 녹취에 실린 CEO 발언이다. Q1 2026 콜(2026-05-20)은 열지 않았다[LW2].
- **Zalando 시장 수**: 출처마다 25개, 27개, 29개로 다르다. 2026-11 기사의 29개를 따랐다[Z1][Z2].
- **IKEA**: Ingka 뉴스룸에서 2025–2026년 GenAI 어시스턴트 발표를 찾지 못했다. Billie 챗봇은 확인하지 못했다.
- **Shopify Winter '26 Edition**: 페이지에 날짜가 없다. 2025-12는 06번 문서의 추정치다[SH1].
- **Macy's, Klarna CS, Brand Agents**: 기존 카탈로그와 06번 문서의 출처를 그대로 인용했고, 이번에 다시 열지 않았다[MC1][K1][MSA1].
- **Azure 쪽 미확인**
  - Fabric Real-Time Intelligence의 디지털 트윈 기능 상태
  - Azure AI Gateway로 에이전트 트래픽을 나누는 구성(I06, 추정)
  - Dataverse·Dynamics 365 MCP 서버의 GA 여부(I02)
  - 리전과 모델 가용성은 2026-12-09 기준 01·02번 문서를 따랐다.

---

## 7. 출처

**Amazon**
- [AM1] How Amazon is making it easier to shop by leveraging GenAI and AgenticAI — About Amazon — 2025-11-18 — https://www.aboutamazon.com/news/retail/amazon-agentic-ai-gen-ai-shopping
- [AM2] Alexa for Shopping: Amazon's AI assistant for personalized shopping — About Amazon — 2026-05-13 (2026-11-13 업데이트) — https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant
- [AM3] Amazon's Enhance My Listing uses Gen AI to improve product listings — About Amazon — 2024-09-19 (2025-05-08 업데이트) — https://www.aboutamazon.com/news/innovation-at-amazon/amazon-generative-ai-seller-growth-shopping-experience
- [AM4] 9 visual search features that help you quickly find what you're looking for on Amazon — About Amazon — 2024-10-02 (2026-11-23 업데이트) — https://www.aboutamazon.com/news/retail/visual-search-shopping-features
- [AM5] Amazon's newest AI and robotics systems are empowering employees and speeding up delivery — About Amazon — 2025-10-22 — https://www.aboutamazon.com/news/operations/amazon-delivering-future-2025-online-shopping-speed-delivery
- [AM6] Amazon gives sellers a smarter Seller Assistant and a new plugin for Amazon Quick — About Amazon — 2026-09-23 (기존 카탈로그 I02 인용) — https://www.aboutamazon.com/news/innovation-at-amazon/seller-assistant-plugin-amazon-quick-claude
- [AD2] Explained: Sponsored Prompts ads on Amazon — Intentwise — 2025-11-30 (2차) — https://www.intentwise.com/blog/explained-sponsored-prompts-ads-on-amazon

**Walmart**
- [W1] The Future of Shopping Is Agentic. Meet Sparky — Walmart — 2025-06-06 — https://corporate.walmart.com/news/2025/06/06/walmart-the-future-of-shopping-is-agentic-meet-sparky
- [W2] All in on Agents (Suresh Kumar) — Walmart Global Tech — 2025-07-24 — https://tech.walmart.com/content/walmart-global-tech/en_us/blog/post/all-in-on-agents.html
- [W3] In an ever-changing environment, Walmart uses GenAI to create cool for customers (Trend-to-Product) — Walmart — 2025-04-09 — https://corporate.walmart.com/news/2025/04/09/in-an-ever-changing-environment-walmart-uses-genai-to-create-cool-for-customers
- [W4] Walmart Unveils New AI-Powered Tools To Empower 1.5 Million Associates — Walmart — 2025-06-24 — https://corporate.walmart.com/news/2025/06/24/walmart-unveils-new-ai-powered-tools-to-empower-1-5-million-associates
- [W5] Walmart reveals plan for scaling artificial intelligence, generative AI, augmented reality and immersive commerce experiences — Walmart — 2024-10-09 — https://corporate.walmart.com/news/2024/10/09/walmart-reveals-plan-for-scaling-artificial-intelligence-generative-ai-augmented-reality-and-immersive-commerce-experiences
- [W6] Walmart develops GenAI-powered assistant for Walmart merchants (Wally) — Walmart — 2025-03-18 — https://corporate.walmart.com/news/2025/03/18/walmart-develops-genai-powered-assistant-for-walmart-merchants
- [W7] Inside the AI network orchestrating Walmart's fastest holiday deliveries yet — Walmart Global Tech — 2025-12-08 — https://tech.walmart.com/content/walmart-global-tech/en_us/blog/post/inside-the-ai-network-orchestrating-walmarts-fastest-holiday-deliveries-yet.html
- [W8] Walmart and Google turn AI discovery into effortless shopping experiences — Walmart — 2026-01-11 — https://corporate.walmart.com/news/2026/01/11/walmart-and-google-turn-ai-discovery-into-effortless-shopping-experiences
- [W9] Technology (회사 기술 소개 페이지) — Walmart — 2026-12-09 열람 — https://corporate.walmart.com/about/technology
- [W10] Walmart partners with OpenAI to create AI-first shopping experiences — Walmart — 2025-10-14 (06번 문서 인용, 이번에 다시 열지 않음) — https://corporate.walmart.com/news/2025/10/14/walmart-partners-with-openai-to-create-ai-first-shopping-experiences
- [W11] Walmart bets on agentic AI with advertising assistant, Sparky ads — eMarketer — 날짜 미확인 (검색 요약, 본문 403) — https://www.emarketer.com/content/walmart-bets-on-agentic-ai-with-advertising-assistant-sparky-ads

**Target**
- [T1] Target to Roll Out Transformative GenAI Technology to its Store Team Members Chainwide — Target — 2024-06-20 — https://corporate.target.com/press/release/2024/06/target-to-roll-out-transformative-genai-technology-to-its-store-team-members-chainwide
- [T2] Meet Target's New GenAI-powered Bullseye Gift Finder — Target — 2024-12-06 — https://corporate.target.com/news-features/article/2024/12/bullseye-gift-finder
- [T3] How the new Target app experience in ChatGPT makes shopping easier — Target — 2025-11-25 — https://corporate.target.com/news-features/article/2025/11/target-chatgpt

**The Home Depot**
- [HD1] Unveiling Magic Apron: The Home Depot's Smartest Tool Yet — The Home Depot — 2025-03-06 — https://corporate.homedepot.com/news/company/unveiling-magic-apron-home-depots-smartest-tool-yet
- [HD2] The Home Depot and Google Cloud Launch Agentic AI Tools to Help Customers and Associates Bring Projects from 'How-to' to 'Done' — The Home Depot — 2026-01-11 — https://corporate.homedepot.com/news/partnerships/home-depot-and-google-cloud-launch-agentic-ai-tools-help-customers-and-associates
- [HD3] The Home Depot Launches AI-Powered Blueprint Takeoffs — The Home Depot — 2025-11-19 — https://corporate.homedepot.com/news/company/home-depot-launches-ai-powered-blueprint-takeoffs
- [HD4] The Home Depot Launches New In-Store Application to Help Associates Provide Better Customer Experience (Sidekick) — The Home Depot — 2023-01-18 — https://corporate.homedepot.com/news/company/home-depot-launches-new-store-application-help-associates-provide-better-customer

**Lowe's**
- [LW1] Lowe's deploys first at-scale AI assistant for retail associates — Lowe's — 2025-05-05 — https://corporate.lowes.com/newsroom/press-releases/lowes-deploys-first-scale-ai-assistant-retail-associates-05-05-25
- [LW2] Q4 2025 Lowe's Companies Inc Earnings Call (LSEG transcript) — Lowe's — 2026-02-25 — https://corporate.lowes.com/sites/lowes-corp/files/2026-02/low-usq-transcript_2026-02-25.pdf
- [LW3] From bookseller to Lowe's Tech: Lourdes Villa helps power Spanish translation in Mylow Companion — Lowe's — 2026-03-16 (검색 요약) — https://corporate.lowes.com/newsroom/stories/inspiring-people/bookseller-lowes-tech-lourdes-villa-helps-power-spanish-translation-mylow-companion

**Instacart · Kroger · Albertsons · 식료품**
- [I1] Instacart Launches AI-Powered 'Smart Shop' Technology and New Features... — Instacart — 2025-03-18 — https://company.instacart.com/pressreleases/instacart-launches-ai-powered-smart-shop-and-new-features-that-make-healthy-choices-easy
- [I2] Instacart App Launches in OpenAI ChatGPT — First Company to Offer New Instant Checkout App Experience — Instacart IR — 2025-12-08 — https://investors.instacart.com/News/news-releases/news-details/2025/Instacart-App-Launches-in-OpenAI-ChatGPT-First-Company-to-Offer-New-Instant-Checkout-App-Experience-12-08-2025/default.aspx
- [I3] Cart Assistant from Instacart: the AI-Powered Shopping Assistant Retailers Can Make Their Own — Instacart — 2026-06-23 — https://company.instacart.com/enterprise-blog/cart-assistant-from-instacart
- [I4] New Omnichannel and AI Solutions to Help Grocery Thrive — Instacart — 2023-10-20 갱신 — https://company.instacart.com/updates/new-omnichannel-and-ai-solutions-to-help-grocery-thrive
- [KR1] Kroger Scales Generative AI Strategy with Google Cloud to Drive Digital Growth and Personalization — Kroger IR — 2026-01-11 — https://ir.kroger.com/news/news-details/2026/Kroger-Scales-Generative-AI-Strategy-with-Google-Cloud-to-Drive-Digital-Growth-and-Personalization/default.aspx
- [GC1] Google Cloud Brings Shopping and Customer Service Together with Gemini Enterprise for Customer Experience (Kroger, Lowe's, Woolworths, Papa John's) — Google Cloud Press Corner — 2026-01-11 — https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience
- [P1] Retailer Intelligence Winter 2025: AI in the Aisles (Walmart, Amazon, Albertsons, Kroger, Instacart) — Publicis Commerce — 2025 겨울 (2차) — https://go.publiciscommerce.com/hubfs/PublicisCommerce_RetailerIntelligenceWinter2025.pdf

**Zalando · H&M · Inditex**
- [Z1] From conversational tool to a lifestyle agent: how the Zalando Assistant has grown up — Zalando — 2026-11-11 — https://corporate.zalando.com/en/technology/conversational-tool-lifestyle-agent-how-zalando-assistant-has-grown
- [Z2] How Zalando tells better stories — Zalando — 2026-05-06 — https://corporate.zalando.com/en/technology/how-zalando-tells-better-stories
- [Z3] Zalando explores digital twins – high-fidelity replicas of real models — Zalando — 2025-05-07 — https://corporate.zalando.com/en/technology/zalando-explores-digital-twins-high-fidelity-replicas-real-models
- [Z4] Zalando delivers strong Q1 as artificial intelligence and ABOUT YOU integration drive growth and efficiencies — Zalando — 2026-05-06 — https://corporate.zalando.com/en/financials/zalando-q1-2026-results
- [HM1] H&M Knows Its AI Models Will Be Controversial — Business of Fashion — 2025-03 (검색 요약, 본문 403) — https://www.businessoffashion.com/articles/technology/hm-plans-to-use-ai-models/
- [ZR1] Zara turns to AI to generate fashion imagery using real-life models — Reuters (Investing.com 전재) — 2025-12-18 — https://www.investing.com/news/stock-market-news/zara-turns-to-ai-to-generate-fashion-imagery-using-reallife-models-4414956

**홈·가구**
- [WF1] Wayfair Introduces New AI-Powered Tool 'Muse' to Inspire and Personalize the Home Shopping Experience — Wayfair — 2025-02-11 — https://www.aboutwayfair.com/category/company-news/wayfair-introduces-new-ai-powered-tool-muse-to-inspire-and-personalize-the-home-shopping-experience
- [WF2] Wayfair Launches Decorify, a Virtual Room Styler Powered by Generative AI — Wayfair — 2023-07-25 — https://www.aboutwayfair.com/category/company-news/wayfair-launches-decorify-a-virtual-room-styler-powered-by-generative-ai
- [WF3] Agent Co-pilot: Wayfair's Gen-AI Assistant for Digital Sales Agents — Wayfair Tech Blog — 2024-06-19 — https://www.aboutwayfair.com/careers/tech-blog/agent-co-pilot-wayfairs-gen-ai-assistant-for-digital-sales-agents
- [WF4] Wayfair Partners with Google to Make it Easier to Shop for Your Home — Wayfair — 2026-01-12 — https://www.aboutwayfair.com/category/tech-innovation/wayfair-partners-with-google-to-make-it-easier-to-shop-for-your-home
- [IK1] IKEA launches new AI-powered assistant in OpenAI GPT Store — Ingka Group — 2024-02-05 — https://www.ingka.com/newsroom/ikea-launches-new-ai-powered-assistant-in-openai-gpt-store/
- [IK2] IKEA launches new AI-powered, digital experience empowering customers to create lifelike room designs (Kreativ) — IKEA US — 2022-06-22 — https://www.ikea.com/us/en/newsroom/corporate-news/ikea-launches-new-ai-powered-digital-experience-empowering-customers-to-create-lifelike-room-designs-pub58c94890/
- [IK3] IKEA reinvents home shopping with smart new app features — Ingka Group — 2025-02-20 — https://www.ingka.com/newsroom/ikea-reinvents-home-shopping-with-smart-new-app-features/

**뷰티**
- [L1] L'Oréal accelerates beauty tech leadership – VivaTech 2024 (Beauty Genius, CREAITECH) — L'Oréal — 2024-05-21 — https://www.loreal.com/en/press-release/research-and-innovation/vivatech-2024/
- [L2] Beauty Genius — L'Oréal Paris USA — 2026-12-09 열람 — https://www.lorealparisusa.com/beauty-genius
- [SP1] Sephora App in ChatGPT Brings a New Personalized Beauty Experience — Sephora — 2026-03-24 — https://newsroom.sephora.com/sephora-app-in-chatgpt-brings-a-new-personalized-beauty-experience/
- [UL1] Ulta Beauty and Google Introduce Gemini-Enabled Shopping Experiences That Streamline Beauty Discovery and Purchase — Google Cloud Press Corner — 2026-04-22 — https://www.googlecloudpresscorner.com/2026-04-22-Ulta-Beauty-and-Google-Introduce-Gemini-Enabled-Shopping-Experiences-That-Streamline-Beauty-Discovery-and-Purchase
- [EL1] ELC Partners With Microsoft to Create ConsumerIQ Tool for Data-Driven Insights — The Estée Lauder Companies — 2025-04-29 — https://www.elcompanies.com/en-gb/news-and-media/newsroom/company-features/2025/elc-microsoft-consumer-iq

**스포츠**
- [NK1] Nike Is Serving Athletes Faster Through AI-Powered Shopping on Google — NIKE, Inc. — 2026-05-19 — https://about.nike.com/en-GB/newsroom/releases/nike-is-serving-athletes-faster-through-ai-powered-shopping-on-google
- [NK2] #nike #ai (Nike AI 앱 기능 언급) — LinkedIn 게시물 — 날짜 미확인, 2025 추정 (2차, 검색 요약) — https://www.linkedin.com/posts/jasonloveland_nike-ai-activity-7394761836887449600-5o-s
- [AD1] Adidas: Generative Commerce Starts Now – Powered by Adidas — WARC — 2025-12-15 (2차) — https://www.warc.com/en/article/adidas%3A-generative-commerce-starts-now-%E2%80%93-powered-by-adidas.-59a0121b6b50482a9d5930e55ef80e10

**마켓플레이스**
- [E1] Etsy Q1 2025 Earnings Presentation (algotorial curation, GenAI 푸시 카피) — Etsy IR — 2025 Q1 — https://investors.etsy.com/_assets/_1c5078aacbd2ae57abf993d94ea76a51/etsy/db/938/9483/presentation/Q1-2025-Earnings-Presentation.pdf
- [E2] From Keywords to Conversation: Etsy's next steps into conversational search with app in ChatGPT — Etsy — 2026-05 (검색 요약, 본문 403) — https://www.etsy.com/news/from-keywords-to-conversation-etsyas-next-steps-into-conversational-search-with-app-in-chatgpt
- [EB1] eBay makes selling easier with enhanced camera-first experience — eBay — 2026-11-11 — https://www.ebayinc.com/stories/news/ebay-makes-selling-easier-with-a-new-camera-first-experience/
- [ML1] MercadoLibre (MELI) Q4 2025 Earnings Call Transcript — The Motley Fool — 콜 2026-02-24 — https://www.fool.com/earnings/call-transcripts/2026/02/26/mercadolibre-meli-q4-2025-earnings-transcript/
- [ML2] MercadoLibre Q3 2026 Earnings Call Transcript — StockAnalysis — 콜 2026-11-04 — https://stockanalysis.com/stocks/meli/transcripts/725398-q3-2026/

**유럽·호주 리테일러 · 핀테크**
- [K1] Klarna (OpenAI 고객 사례) — OpenAI — 2024 (기존 카탈로그 D01 인용) — https://openai.com/index/klarna/
- [K2] AI helps Klarna cut marketing agency spend by 25% and run more campaigns — Klarna — 2024-05 (검색 요약, 본문 JS 렌더링) — https://www.klarna.com/international/press/ai-helps-klarna-cut-marketing-agency-spend-by-25-and-run-more-campaigns/
- [CF1] Carrefour integrates OpenAI technologies and launches a generative AI-powered shopping experience (Hopla) — Carrefour — 2023-06 (검색 요약) — https://www.carrefour.com/en/news/2023/carrefour-integrates-openai-technologies-and-launches-generative-ai-powered-shopping
- [TS1] Tesco launches large-scale colleague trial of new AI assistant, designed to lighten the load for customers — Tesco PLC — 2026-04-09 (검색 요약) — https://www.tescoplc.com/tesco-launches-large-scale-colleague-trial-of-new-ai-assistant-designed-to-lighten-the-load-for-customers
- [MS1] M&S gives every Store Manager and every Store Support Centre colleague latest AI tools with 11,000 Microsoft 365 Copilot licenses — Marks & Spencer — 2026-03-25 — https://corporate.marksandspencer.com/newsroom/press-releases/ms-gives-every-store-manager-and-every-store-support-centre-colleague
- [CL1] Coles partnership with Microsoft transforms people and culture experience with AI solutions — Microsoft Source Asia — 2025-10-24 — https://news.microsoft.com/source/asia/features/coles-partnership-with-microsoft-transforms-people-and-culture-experience-with-ai-solutions/

**기타·2차**
- [BB1] How Best Buy is using AI — Digital Commerce 360 — 2026-09-24 (2차) — https://www.digitalcommerce360.com/2026/09/24/ecommerce-trends-how-best-buy-is-using-ai/
- [BC1] How Retailers Can Win With AI Shopping Agents in 2026 (Nordstrom, bol) — BCG — 2026-10-21 (2차) — https://www.bcg.com/publications/2026/retailers-win-ai-shopping-agents
- [MC1] Next '26: Building the agentic enterprise, industry highlights (Ask Macy's) — Google Cloud — 2026-04 (기존 카탈로그 C03 인용) — https://cloud.google.com/transform/next-26-building-the-agentic-enterprise-industry-highlights
- [SH1] Shopify Editions Winter '26 (Sidekick, SimGym, Agentic Storefronts) — Shopify — 2025-12 추정, 페이지에 날짜 없음 — https://www.shopify.com/editions/winter2026
- [MSA1] Conversations that Convert: Copilot Checkout and Brand Agents (Alexander Del Rossa) — Microsoft Advertising — 2026-01-08 (06번 문서 인용) — https://about.ads.microsoft.com/en/blog/post/january-2026/conversations-that-convert-copilot-checkout-and-brand-agents
