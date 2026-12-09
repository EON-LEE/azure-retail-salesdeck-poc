# 14. 데모 아이디어 — 한국·아시아 리테일러의 GenAI·AI 에이전트 기능 (2024–2026)

> 조사일: 2026-12-09 · 범위: 한국(포털·이커머스·패션·장보기·편의점·대형마트·백화점·홈쇼핑·면세·배달·뷰티·서점·카페24)과 아시아(Alibaba·JD·Meituan·라쿠텐·메루카리·ZOZO·이온·패밀리마트·로손·Shopee·Lazada·Grab)가 2024~2026년에 내놓은 GenAI·에이전트 기능
> 방법: WebSearch 14회(한국어 8, 영어 3, 일본어 2, 중국어 1). 기사 탐색에는 Bing 뉴스 RSS를 WebFetch로 읽었고, 본문은 회사 보도자료와 언론 기사 원문으로 확인했다.
> 앞선 조사와의 관계: 06번 7장(네이버 쇼핑 에이전트 베타, 카카오, 쿠팡 정책, dots 8개사, 올영 티키, 무신사 ChatGPT 앱, HEYDI, AI-REAL, 롯데홈쇼핑 루시 등)에 이미 있는 내용은 반복하지 않고, 새로 확인한 기능과 수치만 적었다.

---

## 핵심 요약

- **홈쇼핑·라이브커머스의 AI 쇼호스트가 여러 형태로 나뉘었다.** SK스토아는 사람 쇼호스트와 AI '아이사'가 함께 진행했고(2026-11-27), 11번가는 AI 쇼호스트 3명을 공개해 고객 투표로 대표 진행자를 뽑았다(2026-11-01). JD는 아바타 라이브로 심야·새벽에만 주문 360만 건을 받았다. 같은 시기에 방송 영상 실시간 요약(현대홈쇼핑), 생방송 자막 검수(GS샵), AI 생성 콘텐츠 표시 기준(공영홈쇼핑)도 나왔다.
- **상품 페이지 단위의 대화형 도우미가 자사몰의 기본 기능이 되고 있다.** ZOZOTOWN(2026-12-02), 현대홈쇼핑(2026-12-09), GS샵(2026-09-16), 11번가(2026-10-29)가 냈다. 쿠팡은 상품 하이라이트·AI 인포그래픽·AI 비교·리뷰 요약을 넣었다(2026-08-07).
- **외부 에이전트를 두고 개방과 차단이 동시에 진행된다.** ChatGPT 앱·플러그인은 GS25·CU·롯데면세점·더현대 하이·CJ온스타일·요기요가 냈다. 반면 네이버는 외부 에이전트의 상품 검색을 막고 '피클'의 로그인 연동을 차단했다(2026-12-02). 네이버와 통신 3사는 AI의 고객센터 대리 상담도 제한했다. 과기정통부는 AI 에이전트 안전 가이드라인을 검토 중이다(2026-12-04 간담회).
- **직원·셀러·협력사용 에이전트에서 수치가 나오기 시작했다.** GS샵 MD 큐레이션은 행사 준비 시간을 약 70% 줄였고, 롯데백화점 AI 비즈센터는 입점 검토 시간을 최대 80% 줄였다. 네이버 애드부스트 쇼핑은 광고 전환 매출이 125% 높았다. 라쿠텐 RMS는 문의 대응 시간을 월 67시간에서 20시간으로 줄였다. BGF리테일은 'AI 합성소비자'로 신상품 반응을 예측한다.
- **아시아 플랫폼은 에이전트가 실제로 행동하는 기능까지 갔다.** 타오바오×Qwen은 목표가에 도달하면 자동으로 주문한다(30일 추적). JD JoyAI는 전화로 예약하고 친구의 에이전트와 일정을 맞추며, 구매는 사용자 확인 후에 한다. 라쿠텐 AI 컨시어지는 검색에서 구매까지 걸리는 시간을 41% 줄이고 객단가를 17% 올렸다. 메루카리 mercari0는 사진으로 카드 시세를 알려주고, ZOZO 동적 썸네일은 검색 경유 주문 금액을 3.89% 올렸다.
- **06번의 불확실 항목 정정:** 신세계그룹 뉴스룸이 2026-04-17 보도자료에서 리플렉션AI에 집중하려고 OpenAI와의 협업 논의를 중단했다고 직접 밝혔다[53]. 따라서 06번의 '이마트 앱 AI 쇼핑 에이전트(OpenAI)'는 출시 예정 기능으로도 쓰지 않는다.

---

## 표기 규칙

- **후보 ID:** `14-영역번호` 형식이다(이 문서 전용 임시 ID). 카탈로그에 넣을 때 정식 ID를 새로 매긴다.
- **기존 ID 중복 여부**
  - 신규: 카탈로그(A01~I04)에 해당 데모가 없다.
  - 부분(X): X와 핵심은 같지만 화면·대상·도구가 다르다. X의 변형이나 확장으로 만들 수 있다.
  - 중복(X): 사실상 X와 같다. 레퍼런스를 보강하려고 넣었다.
- **[KR]:** 한국 특화 요소(카카오톡·알림톡, 라이브커머스·홈쇼핑 방송, 편의점 가맹·발주, 외국인 관광객·면세, 퀵커머스·배달앱, K-뷰티, 백화점 VIP·입점)가 들어간 후보다.
- **난이도:** S는 1~2주(단일 에이전트, 합성 데이터), M은 3~6주(여러 도구와 전용 UI), L은 6주 이상(커스텀 모델, 외부 연동, Preview 의존이 큼).
- **(검색 요약):** 검색 결과 요약이나 기사 제목으로만 확인한 항목이다.
- **레퍼런스 열**은 해당 기업이 실제로 한 일만 적는다. '화면' 열은 우리가 만들 데모 설계다. 기업이 그 화면을 그대로 냈다는 뜻이 아니다.
- **Azure 모델·서비스 이름과 상태**는 01번 보고서(2026-12-09 기준)를 따른다. 문서에 없는 매핑은 '(확인 필요)'로 표시했다.

---

## 데모 후보 전체 목록 (62개)

### A. 마케팅·크리에이티브 (8)

| ID | 영역 | 데모명 | 화면(입력→출력) | 레퍼런스(기업·기능·날짜·URL) | Azure 구현 스택 | 난이도 | 기존 ID 중복 여부 |
|---|---|---|---|---|---|---|---|
| 14-A1 | A | 협업형 AI 쇼호스트 (사람 MC + AI 공동 진행) [KR] | PD 콘솔에 대사·상품 Q&A를 입력하거나 시청자 질문을 고른다 → 스튜디오 화면의 AI 쇼호스트가 한국어 음성·제스처로 바로 답하고 '가상인물' 표시를 띄운다 | SK스토아: AI 쇼호스트 '아이사'가 인간 쇼호스트와 처음 공동 진행했다. 쇼호스트가 말을 걸면 PD가 대사를 즉석 입력하고, 아이사가 음성과 제스처로 구현한다(방송 2026-11-27) [fnnews 2026-11-25](https://www.fnnews.com/news/202611251038556054). 11번가: AI 쇼호스트 3명을 공개하고 고객 투표로 대표 진행자를 뽑았으며, 행사 기간 라이브를 6회 편성했다(2026-11-01~) [etnews 2026-10-30](https://www.etnews.com/20261030000068) | TTS Avatar 실시간(Southeast Asia 리전) + Voice Live, MAI-Voice-2.1 한국어 음성, Foundry IQ(상품 Q&A 근거), gpt-6.1-terra, PD용 웹 콘솔(Static Web Apps + Web PubSub) | M | 부분(A03: 단독 AI 방송에 사람과의 공동 진행·PD 콘솔을 더함) |
| 14-A2 | A | 심야 무인 아바타 라이브 편성 [KR] | 상품·혜택 시트와 편성표를 입력한다 → 아바타 호스트가 새벽 시간대 라이브를 돌리며 채팅 질문에 실시간으로 답하고, 시간대별 주문 대시보드를 보여준다 | JD 'JoyAvatar' 디지털 아바타 라이브: 10만 개 이상 머천트, GMV RMB 18억 이상, 1,400만 시간 이상 방송, 심야·새벽 주문 360만 건 이상(Singles' Day 2026) [JD 2026-11-12](https://jdcorporateblog.com/from-tokens-to-ai-powered-shopping-how-jd-com-brings-ai-into-singles-day-2026/). JD는 JoyStreamer를 2025년 말까지 5만 개 이상 머천트가 썼다고 밝혔다(검색 요약) [MarketBeat 2026-05-12](https://www.marketbeat.com/earnings/reports/2026-5-12-jdcom-inc-stock/) | TTS Avatar(배치 비디오 합성 + 실시간), Voice Live, Foundry Agent Service(채팅 답변), Foundry IQ, 외부 라이브 송출(RTMP), Fabric Real-Time Intelligence(주문 지표) | M | 부분(A03: 24시간·무인 편성과 채팅 응답) |
| 14-A3 | A | 방송 실시간 영상 요약·하이라이트 클립 [KR] | 방송 영상이나 녹화본을 넣는다 → 상품 시연 장면과 핵심 포인트를 30초 요약 카드·숏폼 클립으로 만들어 상품 페이지에 바로 붙인다 | 현대홈쇼핑: AI 쇼핑 어시스턴트에 '일부 데이터방송 실시간 영상 요약'(상품 시연 장면·핵심 포인트 압축) 기능을 넣었다(2026-12-09 오픈) [newsis 2026-12-08](https://www.newsis.com/view/NISX20261208_0003899800). 롯데홈쇼핑 AI 하이라이트 숏폼 월 1,000건 이상(06번 [59]) | Content Understanding 비디오 분석기(Japan East), Video Indexer(장면·자막), gpt-6.1-sol(요약·카피), Container Apps의 ffmpeg(클립 컷), MAI-Voice-2.1 내레이션 | M | 신규(카탈로그에 없음. 06번 유스케이스 카드에만 있음) |
| 14-A4 | A | 생방송 자막·고지 심의 에이전트 [KR] | 방송 자막 스트림과 대본을 넣는다 → 과장·금지 표현, 가격·혜택 오기, 'AI 생성'·'가상인물' 표시 누락을 실시간으로 경고하고 대체 문구를 제시한 뒤 심의 로그를 남긴다 | GS샵: 사내 AI 과제 '생방송 자막 검수'를 구현했다(2026-11-24) [newspim](https://www.newspim.com/news/view/20261124000045). CJ온스타일: 방송 자막 유형 자동 분류 PoC를 했다(2026-06-17) [etnews](https://www.etnews.com/20260617000101). 공영홈쇼핑: AI 생성 콘텐츠를 명시하는 내부 기준을 마련했다(2026-11-09) [newsq 2026-12-01](https://www.newsq.co.kr/news/articleView.html?idxno=501134) | Azure Speech 실시간 STT(Korea Central), gpt-6.1-terra + Foundry IQ(방송심의규정·표시광고 규정·사내 가이드 RAG), Microsoft-Decision-1.1(위반 확률), Fabric RTI 경고 보드, Teams 알림 | M | 부분(A05: 사전 생성물 검수를 라이브 자막으로 넓힘) |
| 14-A5 | A | 생성형 AI 스토리 캠페인 영상 | 캠페인 콘셉트 한 줄을 넣는다 → 스토리보드·키프레임 → 컷별 영상·내레이션 → 15초·30초 편집본을 채널별 비율로 출력한다 | 11번가: 그랜드십일절 생성형 AI 광고('눈을 뗄 수 없는 그랜드십일절')로 조회 1,900만 회(+111%)를 기록하고 집행 예산을 전년보다 32% 줄였다. KODAF 2026 AI크리에이티브 부문 대상(2026-12-09) [zdnet](https://zdnet.co.kr/view/?no=20261209083416) | gpt-6.2-sol(스토리·콘티), gpt-image-2.5-sunburst(키프레임), Sora 2(Preview. 실존 인물을 만들 수 없으므로 가상 캐릭터 사용), fal Kling v3 Pro(Preview, 대안), MAI-Voice-2.1, C2PA 확인 | M | 부분(A02: 상품 사진 숏폼을 스토리형 캠페인으로 확장) |
| 14-A6 | A | 외국인 관광객용 GEO 다국어 콘텐츠 [KR] | 매장·혜택·팝업 정보를 넣는다 → 영어·일본어·중국어(간체·번체) 구조화 페이지(FAQ·schema.org)를 만들고, "서울 쇼핑 혜택" 같은 질의로 AI 답변에 노출되는지 점검한다 | 롯데백화점: GEO 솔루션 '골든노트 인덱스'로 4개 언어 콘텐츠를 최적화하고 공항·성수·홍대 옥외광고를 병행했다(2026-08-05) [newspim](https://www.newspim.com/news/view/20260805000044). GS샵: 상품 약 10만 건과 콘텐츠 약 2,000건을 최적화해 AI 검색 노출이 최대 3.9배가 됐다(2026-12-03) [ziksir](https://www.ziksir.com/news/articleView.html?idxno=155489) | Translator(LLM 모드·용어집), gpt-6.1-terra(구조화 페이지 생성), Foundry Agent + Web Search(Web IQ)로 노출 점검, Microsoft Clarity AI Visibility | S | 부분(H03 진단과 A06 현지화를 합친 관광객 특화) |
| 14-A7 | A | 사장님 AI 마케팅 키트 [KR] | 가게 리뷰와 메뉴 사진을 넣는다 → 홍보 숏폼 줄거리·자막, 외국인용 메뉴 설명(재료·맵기), 리뷰 답글 초안을 만든다 | 배민 '외식업 AI 세미나'(2026-12-02) 사례: 리뷰 분석으로 홍보 영상을 만들어 조회 160만 회를 넘겼고, 영어 메뉴 안내도 만들었다 [fnnews 2026-12-03](https://www.fnnews.com/news/202612030929032810). 라쿠텐 Rakuten AI for RMS의 리뷰 답글 작성 [mynavi 2026-07-09](https://news.mynavi.jp/techplus/article/20260709-4678616/) | gpt-6.1-terra, Sora 2(Preview) 또는 템플릿 슬라이드 영상, Translator, MAI-Voice-2.1, Copilot Studio(사장님용 채널) | S | 부분(A02·A06을 소상공인 셀프서비스로) |
| 14-A8 | A | 실물 상품 + AI 배경·가상 모델 방송 스튜디오 [KR] | 실물 상품 촬영본과 콘셉트를 넣는다 → AI 가상 배경 루프와 가상 모델 착장 컷을 만들어 방송 화면에 합성하고 'AI 생성 이미지' 자막을 자동으로 붙인다 | GS샵: AI 스튜디오(2024-07 도입, 2025-09 기준 AI 활용 방송 비중 60% 초과), 가상 모델 '재이'(2026-02). 공영홈쇼핑: 자체 AI 모델 '공영희'(2026-07) [newsq 2026-12-01](https://www.newsq.co.kr/news/articleView.html?idxno=501134) | gpt-image-2.5-sunburst / FLUX.2-pro(Korea Central 배포 가능, Preview), Sora 2 배경 루프, C2PA, 14-A4 검수 재사용 | M | 부분(A01·A03) |

### B. 상품·카탈로그 (4)

| ID | 영역 | 데모명 | 화면(입력→출력) | 레퍼런스(기업·기능·날짜·URL) | Azure 구현 스택 | 난이도 | 기존 ID 중복 여부 |
|---|---|---|---|---|---|---|---|
| 14-B1 | B | 생활 환산 AI 인포그래픽 | 스펙(용량·크기·소비전력)을 넣는다 → "10kg 세탁기 = 티셔츠 약 25장"처럼 생활 단위로 바꾼 문장과 아이콘·차트 인포그래픽을 만든다. 판매자 원본은 그대로 둔다 | 쿠팡: 상세페이지 추가 이미지 영역에 AI 인포그래픽을 테스트하고(2026-04-02) [etnews](https://www.etnews.com/20260402000264), 냉장고·에어컨 등 로켓배송 가전·침대·커튼으로 넓혔다(2026-08-07) [etnews](https://www.etnews.com/20260807000048) | gpt-6.1-terra(환산 규칙·JSON), Code Interpreter(단위 계산 검증), Functions의 SVG 템플릿 렌더링 또는 gpt-image-2(한글 텍스트), Foundry 평가(수치 오류 검출) | S | 부분(B01) |
| 14-B2 | B | 상품 하이라이트·구매 포인트 카드 | 상세와 리뷰를 넣는다 → 상품명 아래 3줄 하이라이트, 라이프스타일별 장점, 한 줄 요약을 만들고, 인기 상품 1,000개의 '구매 포인트' 기획전을 꾸린다 | 쿠팡 '상품 하이라이트'·'상품 한눈에 보기'(2026-08-07) [etnews](https://www.etnews.com/20260807000048). 11번가 'AI 요약 문구'·'AI 쇼핑 기획전'(인기 상품 약 1,000개, 2026-10-29) [etnews](https://www.etnews.com/20261029000085). Lazada 'AI Selling Points'(2025-04-08) [Lazada](https://lazada-com.oss-ap-southeast-1.aliyuncs.com/218-press-release.pdf) | gpt-6-luna Batch(대량 생성), Foundry IQ(리뷰), Foundry 평가(사실성), Fabric(인기 상품 선정) | S | 부분(B01·C07) |
| 14-B3 | B | 셀러 셀프 AI 리스팅 | 상품 사진과 키워드를 넣는다 → 속성을 자동으로 채우고 제목·설명 개선안, 배경·모델 이미지 보정, 다국어 번역을 제안한다 → 셀러가 수락한다 | Lazada 'AI Smart Listing'·'AI Smart Product Optimisation'·'AI 번역'(2025-04-08) [Lazada](https://lazada-com.oss-ap-southeast-1.aliyuncs.com/218-press-release.pdf). 라쿠텐 Rakuten AI for RMS: 상품 설명 생성·이미지 가공, 5만 개 이상 점포 무료(2026-07) [mynavi](https://news.mynavi.jp/techplus/article/20260709-4678616/). JD AI 상세페이지 콘텐츠: 한 머천트의 매출 +20% [JD 2026-11-12](https://jdcorporateblog.com/from-tokens-to-ai-powered-shopping-how-jd-com-brings-ai-into-singles-day-2026/) | Content Understanding(Japan East), gpt-6.1-terra, gpt-image-2.5-sunburst(배경 편집), Translator, 셀러 포털 UI | M | 중복(B01·B02. 셀러용 UI 변형) |
| 14-B4 | B | 동적 검색 썸네일 | 검색 조건(성별·연령·용도)을 받는다 → 상품마다 등록된 여러 이미지 중 클릭될 확률이 가장 높은 컷을 고르고(밴딧), 새 이미지도 일부 노출해 탐색한다 | ZOZOTOWN '동적 썸네일'(2026-03부터): 검색 조건에 맞춰 AI가 썸네일을 고른다. 검색 경유 주문 금액 +3.89%(일부 숍 A/B). SIGIR-AP 2026 산업 논문으로 채택됐다(발표 2026-12-09) [jiji](https://www.jiji.com/jc/article?k=000000636.000096287&g=prt) | gpt-6-luna(이미지 속성 태깅: 착용자·연출 유형), Azure ML(톰슨 샘플링 밴딧), Fabric RTI(클릭 로그), Foundry IQ | M | 신규 |

### C. 쇼핑 경험 (14)

| ID | 영역 | 데모명 | 화면(입력→출력) | 레퍼런스(기업·기능·날짜·URL) | Azure 구현 스택 | 난이도 | 기존 ID 중복 여부 |
|---|---|---|---|---|---|---|---|
| 14-C1 | C | 다중 상품 사진 렌즈 + 결과 공유 | 거리 사진 1장을 넣는다 → 상품을 최대 8개 검출해 각각 동일·유사 상품을 보여주고, 결과를 링크로 공유한다 | 무신사 '무신사 렌즈'(2026-10-29): 한 장에서 최대 8개 상품을 인식한다. 검출·유사도 모델은 자체 개발이며 29CM에도 도입을 추진한다 [fnnews](https://www.fnnews.com/news/202610290832112425). 네이버 스마트렌즈: 촬영하면 AI브리핑을 거쳐 AI탭에서 후속 질문과 구매로 이어진다(2026-07-15) [navercorp](https://www.navercorp.com/media/pressReleasesDetail?seq=10034477) | GPT-6.x 비전(바운딩 박스·구조화 출력), Cohere Embed-V5(이미지 임베딩, Global), Foundry IQ 벡터 검색, Cosmos DB(공유 링크) | S | 부분(C02에 다중 검출·공유를 더함) |
| 14-C2 | C | 배송 약속 인지 쇼핑 에이전트 [KR] | "내일 도착 가능한 밀키트만"이라고 묻는다 → 배송지 기준으로 실제 배송 가능한 상품만 보여주고, 상품별 도착 예정일과 주문 마감 시각을 붙인다 | 네이버 쇼핑 AI 에이전트 배송 특화(2026-09-17): 6월 대비 대화 수 +60%, 거래액 +82% [fnnews](https://www.fnnews.com/news/202609171454411117). 3월 대비 8월 MAU 약 5배·일평균 거래액 약 4배, 일부 상품군 에이전트 내 결제 연내 시범 [ajunews 2026-10-25](https://www.ajunews.com/view/20261025135439958) | Foundry Agent Service, Foundry IQ(상품), 배송 약속 API(Functions MCP: 권역·마감 시각·재고), 국내 주소·지도 API(OpenAPI 도구), gpt-6.2-sol | M | 부분(C01에 배송 약속 도구를 더함) |
| 14-C3 | C | 상품 페이지 'AI에게 묻기' | 상품 상세의 상담 버튼을 누른다 → 소재·사이즈·관리법 Q&A, "20대 여성 리뷰만 요약", 더 싼 유사품, 함께 입을 아이템, 비교표를 보여주고, 대화에서 말한 체형을 기억한다 | ZOZOTOWN 상품 상담 AI(2026-12-02) [impress](https://ai.watch.impress.co.jp/docs/news/2161175.html). 현대홈쇼핑 AI 쇼핑 어시스턴트: 전 상품군, 상품 페이지 'H' 아이콘, 특징 요약·유사 상품 비교·관심 방송 알림·리뷰 요약·최적 할인 안내(2026-12-09) [newsis](https://www.newsis.com/view/NISX20261208_0003899800). GS샵 AI 쇼핑 어시스턴트: 뷰티부터, 가격·성분·사용감 비교(2026-09-16) [fnnews](https://www.fnnews.com/news/202609160946217435). 11번가 'AI 어시스턴트'(2026-10-29) | Foundry Agent Service(상품 단위 컨텍스트), Foundry IQ(상세·리뷰 필터 질의), Memory(Preview: 체형·사이즈), gpt-6.1-terra | S | 부분(C01·C07) |
| 14-C4 | C | 5060 간편 쇼핑 비서 [KR] | 큰 글씨 화면에서 음성으로 "고구마 방송 다음에 언제 해?"라고 묻는다 → 편성을 찾아 방송 알림을 등록하고, "더 싼 거 있어?"에는 유사 상품과 가장 싸게 사는 방법을 답한다 | 현대홈쇼핑: 5060 세대를 겨냥한 AI 쇼핑 어시스턴트(2026-12-08 발표, 12-09 오픈). 관심 방송 알림을 포함하고, 기사 제목 예시는 "다음 고구마 방송 언제야?"다 [newsis](https://www.newsis.com/view/NISX20261208_0003899800). 세븐일레븐 챗봇 '치릴릴': 시니어용 '간편모드' 고도화(이르면 2027 상반기) [etnews 2026-09-09](https://www.etnews.com/20260909000275) | Voice Live(한국어 음성 입출력), Foundry Agent Service, 편성표·알림 API(MCP), 카카오 알림톡(국내 BSP 연동), 접근성 UI | M | 부분(C01) |
| 14-C5 | C | 날씨·위치 기반 스타일 어시스턴트 | "오늘 날씨에 입을 아우터"라고 묻고 위치를 허용한다 → 기온·강수, 구매 패턴, 트렌드를 반영한 코디 추천과 코디 보드를 보여준다 | W컨셉 'W.Assistant': VIP 대상 베타(2026-09-29 시작). 대화·이미지로 날씨·취향·구매 패턴·트렌드를 반영해 추천하며, 위치 기반 날씨 추천을 계획한다 [etnews 2026-10-05](https://www.etnews.com/20261001000413) | Foundry Agent Service, Web IQ Weather(GA), Foundry IQ, gpt-image-2(코디 보드), Cosmos DB(구매 이력) | S | 부분(C03) |
| 14-C6 | C | 옷장 사진·체형 아바타 코디 시착 | 내가 가진 코트·구두 사진과 키·몸무게를 넣는다 → 어울리는 신상 상의를 추천하고, 상·하의 조합 착용 이미지를 만든 뒤 장바구니에 담는다 | 무신사 × OpenAI dots: 가진 코트·구두 사진을 참고해 하객룩 상의를 찾는다(2026-12-03) [aitimes](https://www.aitimes.com/news/articleView.html?idxno=218051). 롯데이노베이트 칼리버스: 가상 시착 경량 모델을 내재화해 10초 안팎에 착용 이미지를 만든다(2026-12-09) [aitimes.kr](https://www.aitimes.kr/news/articleView.html?idxno=43104). JD 'Oxygen TryOn': 7천만 개 상품 [JD 2026-11-12](https://jdcorporateblog.com/from-tokens-to-ai-powered-shopping-how-jd-com-brings-ai-into-singles-day-2026/). 메루카리 'L' 구상(2026-12-02) | GPT-6.x 비전(옷장 아이템 속성 추출), Foundry IQ(코디 규칙·상품), gpt-image-2.5-sunburst 멀티이미지 편집(input_fidelity=high), '참고용 이미지' 고지 | M | 부분(C03) |
| 14-C7 | C | 쿠폰·혜택 최적 조합 계산기 [KR] | "이거 제일 싸게 사는 법"을 묻는다 → 쿠폰·카드 청구할인·포인트·멤버십 조합별 최종가 표와 근거를 보여준다 | 현대홈쇼핑 AI 쇼핑 어시스턴트 '최적 할인·프로모션 안내'(2026-12-09) [newsis](https://www.newsis.com/view/NISX20261208_0003899800). 타오바오 Qwen 쇼핑 어시스턴트: 축제 할인 집계·결제 시 쿠폰 조합 추천(2026-05-11) [Alibaba Cloud](https://www.alibabacloud.com/blog/alibaba-opens-all-of-taobao-to-qwen-ai-ushering-in-a-new-agentic-shopping-experience_603104). G마켓 × dots: 로그인 시 장바구니·쿠폰 혜택 비교 [hankooki 2026-12-08](https://www.hankooki.com/news/articleView.html?idxno=350320) | Foundry Agent Service, Code Interpreter(조합 최적화), Foundry IQ(혜택 약관), 프로모션 엔진 API(MCP) | S | 신규 |
| 14-C8 | C | 개인화 홈·장바구니 크로스셀 + 추천 이유 | 앱에 접속한다 → 고객별로 특가 섹션 순서가 바뀌고, 장바구니에 담을 때 "같이 사면 좋은 상품"과 한 줄 이유를 보여준다 | 컬리: 홈 특가 노출 순서와 장바구니 연관 상품을 개인화. 추천 개편 실험에서 장바구니 담기 클릭률 +3~13%(2026-12-06) [etnews](https://www.etnews.com/20261204000245). 11번가 'Ai홈'(2026-10-29). 신세계백화점 'S마인드'(구매 데이터 2억 건 이상) [zdnet 2026-09-15](https://zdnet.co.kr/view/?no=20260915160934). 메루카리 'Q': 추천마다 짧은 이유를 붙인다(2026-12-02) [Mercari](https://about.mercari.com/en/press/news/articles/20261202_mercari0/) | Fabric(행동 로그·피처), Azure ML 추천 모델, Foundry IQ 벡터, gpt-6-luna(추천 이유·섹션 카피), Foundry 평가 | M | 신규(카탈로그에 추천 데모가 없음) |
| 14-C9 | C | 팀 주문 에이전트 (배달) [KR] | "5명, 1인 1.5만 원, 회사 근처 점심"이라고 말한다 → 배달·포장을 판단하고 매장·메뉴 조합안 3개를 낸다 → 하나를 고르면 주문서를 만든다 | 요기요 × dots: 인원·예산·배달·포장 조건에 맞춰 매장·메뉴를 추천하고 주문·결제를 지원한다. 예시는 5명·1인 1만5천 원 팀 점심이다(2026-12-03). 요기요는 2026-02에 Apps in ChatGPT를 냈다 [fnnews](https://www.fnnews.com/news/202612030916290954) | Foundry Agent Service, Code Interpreter(예산 분배), 매장·메뉴 MCP(APIM REST→MCP), 국내 지도 API, 사람 승인 단계 | M | 부분(C04) |
| 14-C10 | C | 영상통화 재주문 | 영상통화에서 카메라로 상품을 비추며 "이거 또 시켜줘"라고 말한다 → 상품을 인식하고 지난 주문과 맞춰 주문 초안을 만든다 → 고객이 승인한다 | JD 'Dr. Joy'(JoyAI 앱): 영상통화로 상품을 가리키며 요청하면(예: 기저귀 재주문) 몇 초 안에 주문한다. Singles' Day 기간 JoyAI 앱 최고 DAU가 평소의 5배를 넘었다(2026-11-12) [JD](https://jdcorporateblog.com/from-tokens-to-ai-powered-shopping-how-jd-com-brings-ai-into-singles-day-2026/) | Voice Live(음성), GPT-6.x 비전(프레임 인식), Foundry IQ(상품 이미지 벡터), 주문 MCP, 승인 UI | M | 부분(C02·D01) |
| 14-C11 | C | 리셀·수집품 시세 렌즈 | 카드·한정판 사진을 찍는다 → 품목을 식별하고 실제 체결가 기반 시세, 컬렉션 총액, 관심 목록의 고가·저가 여부를 보여준다 | 메루카리 'T by mercari0': 포켓몬·원피스 카드 사진으로 메루카리 실제 판매가 기반 현재 가치를 보여주고, 컬렉션·워치리스트를 관리한다(2026-12-02) [Mercari](https://about.mercari.com/en/press/news/articles/20261202_mercari0/) | GPT-6.x 비전, Cohere Embed-V5(이미지), Foundry IQ(거래 이력), Fabric(시세 집계), 투자 조언이 아니라는 고지 | M | 신규 |
| 14-C12 | C | 사진·메뉴 음성 설명 (접근성) | 음식·상품 사진을 넣는다 → 대체 텍스트와 음성 설명(재료·양·포장 상태)을 만든다 | 배민: 음식 사진을 AI 음성으로 설명해 시각장애인 접근성을 높였다(2026-04-23, 제목만 확인, 검색 요약) [주간동아](https://weekly.donga.com/economy/article/all/11/6195352/1) | GPT-6.x 비전(대체 텍스트), Azure Speech 한국어 Neural TTS(Korea Central), 웹 접근성 ARIA | S | 신규 |
| 14-C13 | C | 한·영·한자 혼용 상세 읽어주기 | 상세·약관·전자책 텍스트를 넣는다 → 한자·영어·숫자·날짜를 정규화해 자연스럽게 읽고, 읽는 문장을 하이라이트한다 | 교보문고 온디바이스 AI 음성: '金九'를 '김구'로 읽는 등 한자·영어를 자연스럽게 읽는다. 5개 언어, 4개 음성, 0.5~2배속(2026-12-09) [fnnews](https://www.fnnews.com/news/202612091425165095) | gpt-6-luna(텍스트 정규화·SSML 생성), Azure Speech TTS(Korea Central Neural) / MAI-Voice-2.1, Foundry Local(온디바이스 선택지) | S | 부분(C07 오디오 요약) |
| 14-C14 | C | 최대 4개 상품 동시 비교 AI 컨시어지 | "피부에 순한 선크림"이라고 묻는다 → 문맥에 맞는 상품을 제안하고 최대 4개를 특징·가격·재고·리뷰 요약으로 나란히 비교한다 | 라쿠텐 이치바 'AI 컨시어지'(2025-12 출시): 최대 4개 상품을 동시에 비교하며, 검색부터 구매까지 걸리는 시간 약 −41%, 평균 주문 금액 약 +17% [mynavi 2026-07-09](https://news.mynavi.jp/techplus/article/20260709-4678616/). 'Rakuten AI'를 이치바 앱에 탑재: 텍스트·음성·이미지 입력, 약 5억 개 상품(2026-01-05) [Rakuten](https://corp.rakuten.co.jp/news/press/2026/0105_02.html) | C01 스택(Foundry Agent Service, Foundry IQ agentic retrieval, gpt-6.2-sol)에 비교표 렌더러를 더함 | S | 중복(C01. 레퍼런스 보강) |

### D. 고객 서비스 (3)

| ID | 영역 | 데모명 | 화면(입력→출력) | 레퍼런스(기업·기능·날짜·URL) | Azure 구현 스택 | 난이도 | 기존 ID 중복 여부 |
|---|---|---|---|---|---|---|---|
| 14-D1 | D | AI 비서 대리 상담 대응 데스크 [KR] | 고객의 AI 비서가 전화·채팅으로 문의한다 → 'AI 발신'을 판별하고, 본인 인증 링크로 위임을 확인한 뒤, 구조화 응답 채널(MCP)로 돌려 상담사 대기열을 보호한다 | 피클(AI 비서)을 통한 고객센터 문의가 급증해 상담사 피로도가 높아졌다는 지적이 나왔다. 네이버는 대리 상담에 응하지 않고 2026-12-02부터 피클의 로그인 연동을 막았으며, 통신 3사도 대리 상담을 제한한다 [dt 2026-12-03](https://www.dt.co.kr/article/12098837) [asiae 2026-12-07](https://www.asiae.co.kr/article/2026120710232121846). 과기정통부는 2026-12-04 간담회를 열고 공통 가이드라인을 검토 중이다. JD JoyAI는 전화를 걸어 예약·문의하고 결과를 보고한다(2026-12-07) [JD](https://jdcorporateblog.com/jd-com-launches-joyai-beta-a-personal-ai-agent-that-turns-everyday-requests-into-action/) | Voice Live + Teams Phone extensibility·ACS(전화), Foundry Agent Service(판별·정책), Microsoft-Decision-1.1(전사·패턴으로 AI 발신 확률 판정), APIM REST→MCP(주문 조회 전용 채널), Entra(위임 동의), Log Analytics | M | 부분(D01·H04) |
| 14-D2 | D | 전화·채팅 공통 지식 AI 고객센터 | 전화 음성봇과 채팅봇이 같은 상담 지식으로 상품 정보·매장 위치·배송·환불 절차를 안내하고, 개별 처리가 필요한 건은 상담사에게 넘긴다 | 다이소 고객센터: KTcs AICC '하이큐리'로 생성형 AI 상담을 도입했다. RAG 기반이며 전화·채팅이 공통 지식을 쓴다(2026-10-27) [zdnet](https://zdnet.co.kr/view/?no=20261027153329) | Foundry voice agent(GA) + Voice Live, Foundry IQ(상담 지식), Teams Phone·Twilio, 상담사 핸드오프 요약 | M | 중복(D01. 국내 레퍼런스 보강) |
| 14-D3 | D | 리콜 조기 경보·고객 안내 [KR] | 리뷰·CS·식약처 공지를 실시간으로 감시한다 → 리콜 후보와 위해 신호 점수를 매기고, 판매 중지안과 구매자 알림톡 초안을 만들어 사람 승인을 받는다 | GS샵: 사내 AI 과제 '리콜 조기 탐지·대응 자동화'를 구현했다(2026-11-24) [newspim](https://www.newspim.com/news/view/20261124000045) | Fabric RTI(이벤트스트림), Foundry Agent + Web Search(Web IQ, 공지 수집), Microsoft-Decision-1.1, Logic Apps + Teams 승인, 알림톡(국내 BSP) | M | 부분(G02) |

### E. 매장 운영 (7)

| ID | 영역 | 데모명 | 화면(입력→출력) | 레퍼런스(기업·기능·날짜·URL) | Azure 구현 스택 | 난이도 | 기존 ID 중복 여부 |
|---|---|---|---|---|---|---|---|
| 14-E1 | E | 점주 아바타 비서 [KR] | 점주가 태블릿 아바타에게 음성으로 "택배 접수 어떻게 해?", "지난번 1+1 때 얼마나 팔렸지?"라고 묻는다 → 매뉴얼 답변, 과거 행사 실적, 오늘의 발주 포인트를 보여준다 | 패밀리마트: 인형 AI 어시스턴트 '레이첼·아키라'를 약 7,000개 점포에 도입했다. 2024-07부터 생성형 AI로 업무 매뉴얼 음성 검색과 과거 할인·쿠폰 기획 실적 조회를 지원하며, 화면에 '발주 포인트' 메뉴가 있다 [FamilyMart 2024-08-02](https://www.family.co.jp/content/dam/family/company/news_releases/2024/20240802_newsrelease_01.pdf). 세븐일레븐: 경영주 전용 AI 챗봇 'GPT브니'(2023-07) [viva100](https://www.viva100.com/article/202307253917724), 점포 운영 챗봇 'AI-FC'(2024-05, 검색 요약) [yna](https://www.yna.co.kr/view/AKR20240509024000030) | TTS Avatar 실시간(Southeast Asia) + Voice Live, Foundry IQ(점포 매뉴얼), Fabric data agent(행사 실적), Foundry Agent Service | M | 부분(E01·E03) |
| 14-E2 | E | 편의점 신선식품 발주 코치 [KR] | 점포 판매·날씨·행사·폐기 이력을 모은다 → 내일 도시락·샌드위치 권장 발주량과 이유를 보여주고, 점주가 수정·확정하면 마감 알림을 보낸다 | GS25: 신선식품 자동 발주 등에 AI를 쓴다(검색 요약) [mk](https://www.mk.co.kr/news/all/12155628). 패밀리마트 아바타의 '발주 포인트' 메뉴(2024-08-02) [FamilyMart](https://www.family.co.jp/content/dam/family/company/news_releases/2024/20240802_newsrelease_01.pdf) | Azure ML(수요예측), Web IQ Weather, Fabric, gpt-6.1-terra(이유 설명), 점주용 모바일 웹·Teams, 알림톡 | M | 부분(F01을 가맹점주용으로) |
| 14-E3 | E | AI 스마트미러 뷰티 진단 → 매장 체험 [KR] | 거울 앞에서 촬영한다 → 얼굴형·퍼스널컬러·피부·두피를 분석해 제품을 추천하고, 결과를 휴대폰으로 보낸 뒤 매장에서 시연으로 잇는다 | 미러로이드 × 현대백화점 신촌·판교 팝업: 신촌 50일간 상담 3,828건, AI 추천 제품 구매 전환율 89%(첫 달) [서울신문 2026-12-04](https://www.seoul.co.kr/news/economy/2026/12/04/20261204500158) | GPT-6.x 비전(화장품 수준 분석. 의료적 표현 금지, 정확도 PoC 필요), gpt-image-2.5-sunburst(메이크업 시뮬레이션), Foundry IQ(제품 DB), 결과 QR·링크, Foundry 가드레일 | M | 부분(E03·C03) |
| 14-E4 | E | 매장 통번역 데스크 [KR] | 직원과 외국인 고객이 마주 보고 말한다 → 언어를 자동 감지해 통역하고, 도서명·브랜드명 같은 고유명사는 사전으로 정확하게 옮긴다 | 교보문고 × 플리토 '보글' 매장 PoC: 광화문·강남 보글존, 동대문은 태블릿. 도서 카테고리와 작가명을 사전 학습했다(2026-10-14) [bloter](https://www.bloter.net/news/articleView.html?idxno=675620) | Azure Speech 음성 번역(Korea Central STT) + Translator(adaptive custom translation·용어집), 지연 비교용 gpt-realtime-translate(South India) | S | 부분(C06·E03) |
| 14-E5 | E | 오프라인 매장 안내봇 (온디바이스) | 키오스크에 "요즘 인기 소설"이라고 묻는다 → 추천과 매장 서가 위치를 네트워크 없이 보여준다 | 교보문고 '책봇': 삼성전자·인텔과 만든 온디바이스 AI로, 추천 도서와 서가 위치를 안내한다(2026-01-28 공개) [nocutnews](https://www.nocutnews.co.kr/news/6463601). dots에서 교보문고 지점별 재고·바로드림 확인(2026-12-03) [aitimes](https://www.aitimes.com/news/articleView.html?idxno=218051) | Foundry Local(GA) + Phi-4 계열, 로컬 벡터 인덱스, 매장 진열 위치 DB, 온라인 시 Foundry IQ와 동기화 | S | 부분(E03) |
| 14-E6 | E | 원격 아바타 접객 + 생성형 AI 1차 응대 [KR] | 매장 화면의 아바타가 단순 문의는 AI로 답하고, 어려운 문의는 원격 직원이 같은 아바타로 이어받는다(직원 1명이 여러 매장 담당) | 로손 × AVITA: 원격 아바타 접객을 6개 광역에 14개 점포로 넓혔고, 생성형 AI 대화 아바타가 있는 오사카 매장을 열었다(2024-09-03) [AVITA](https://avita.co.jp/en/news/hKmIBMdj). 삿포로 3개 점포 아바타 도입(2026-07-11, 검색 요약) [Japan Times](https://www.japantimes.co.jp/business/2025/06/23/companies/tech-lawson-store/) | TTS Avatar 실시간 + Voice Live, Foundry Agent Service(핸드오프), Azure Communication Services(원격 직원 영상·음성), Fabric(응대 로그) | M | 부분(E03) |
| 14-E7 | E | 백화점 VIP 클라이언텔링 세일즈 에이전트 [KR] | 판매사원이 고객을 고른다 → 구매·방문·관심 브랜드를 분석해 오늘 먼저 제안할 상품·혜택과 연락 문구를 만든다 | 신세계백화점 'AI 세일즈 에이전트': 영업 현장에서 고객에게 관심 상품과 혜택을 먼저 제안한다. 개발을 마쳤고 2027년 초 도입 예정이다. 'S마인드'는 구매 데이터 2억 건 이상을 쓴다 [zdnet 2026-09-15](https://zdnet.co.kr/view/?no=20260915160934) [nocutnews 2026-10-31](https://www.nocutnews.co.kr/news/6600100) | Fabric data agent(CRM), Foundry Agent Service(hosted), Foundry IQ(상품·행사), gpt-6.2-sol, Teams·모바일 게시, Purview(개인정보 분류) | M | 부분(E01·A04) |

### F. 머천다이징·가격·공급망 (7)

| ID | 영역 | 데모명 | 화면(입력→출력) | 레퍼런스(기업·기능·날짜·URL) | Azure 구현 스택 | 난이도 | 기존 ID 중복 여부 |
|---|---|---|---|---|---|---|---|
| 14-F1 | F | MD 프로모션 큐레이션 멀티에이전트 | MD가 "다음 주 겨울 홈파티 기획전"이라고 입력한다 → 후보 1,000개를 추출하고 대화로 좁힌 뒤, 하위 매장(카테고리관)을 자동으로 구성·배치하고 행사명·카피를 제안한다 | GS샵 'MD 큐레이션 시스템'(AWS 공동 개발, 2026-11-02 오픈): 상품 큐레이션·매장 자동 매핑·트렌드 센싱·카피라이팅 4개 에이전트. 시범 운영에서 준비 시간 약 70% 단축, 지난달 프로모션의 약 40%를 이 시스템으로 만들었다 [newspim](https://www.newspim.com/news/view/20261103000095) | Microsoft Agent Framework 워크플로(4개 에이전트), Fabric data agent(판매·행동), Foundry IQ(상품), Web Search(트렌드), gpt-6.2-sol, MD 검토 UI | M | 부분(I01·F03) |
| 14-F2 | F | AI 특가딜 후보 선정 | 행사 기간과 예산을 넣는다 → 구매 실적·후기·계절 수요로 특가 후보와 근거·예상 판매량을 내고, 신상품·단독 기획은 MD가 직접 추가한다 | G마켓 빅스마일데이: 구매 실적·후기·계절 수요를 분석해 특가 상품을 골라 특가딜을 약 1,000개에서 3,000개로 늘린다(2026-10-22) [etoday](https://www.etoday.co.kr/news/view/2638720) | Fabric data agent, Azure ML(수요), gpt-6-luna(후기 신호), Foundry Agent(근거 요약) | S | 부분(F03) |
| 14-F3 | F | 합성 소비자 패널 [KR] | 신상품 콘셉트·가격·구성을 넣는다 → 수천 개 페르소나의 응답으로 구매 의향·적정가·반대 이유를 내고, 실제 판매와 비교해 보정한다 | BGF리테일 × 인텔리시아 'AI 합성소비자' MOU(2026-07-14): 수백만 가상 소비자로 신상품·가격·프로모션 반응을 예측하고 조사를 3~5일로 줄인다. 2026-05부터 도시락 PoC [etnews 2026-07-15](https://www.etnews.com/20260715000102). 메루카리 'P'(AI 페르소나로 출시 전 테스트, 구상) [Mercari 2026-12-02](https://about.mercari.com/en/press/news/articles/20261202_mercari0/) | gpt-6-luna Batch(페르소나 대량 시뮬레이션), Fabric(실구매 분포로 페르소나 가중치), Code Interpreter(통계), Foundry 평가(실측 대비 오차) | M | 부분(G03) |
| 14-F4 | F | 홈쇼핑 방송 전략·사후 리뷰 에이전트 [KR] | 다음 방송 상품을 넣는다 → 지난 유사 방송의 분 단위 시청·주문 곡선을 분석해 시연 순서와 혜택 제시 시점을 제안하고, 방송 후 리뷰를 자동으로 쓴다 | GS샵 AX:CEL 팀전 우승 '방송 전략 수립 솔루션': 흩어진 시청·주문 데이터로 지난 방송 분석, 방송 전 전략, 방송 후 리뷰를 잇는다(2026-11-24) [newspim](https://www.newspim.com/news/view/20261124000045) | Fabric data agent(시청·주문), Fabric RTI(방송 중 지표), Foundry Agent Service, Video Indexer(방송 장면 정렬) | M | 부분(G01) |
| 14-F5 | F | B2B 소싱 에이전트 | "PB 텀블러 5천 개, 단가 3천 원 이하"라고 입력한다 → 시장 분석, 공급사 후보, 인증·규제 체크, 견적 비교를 거쳐 협상 초안을 만들고 사람이 승인한다 | Alibaba 'Accio Work'(2026-03 말): 노코드 기업용 에이전트 플랫폼. 시장 분석·상품 디자인·소싱·100개 이상 시장 컴플라이언스·VAT·재고·물류를 다루고 공급사 협상을 실행한다. 고위험 작업은 사용자 승인이 필요하다. Accio MAU 1천만 이상 [The Daily Star 2026-03-29](https://www.thedailystar.net/news/tech-startup/news/alibaba-launches-ai-agent-platform-accio-work-4138351). Accio Sourcing Expert(Auto Mode) 유럽 SME 무료(2026-11-19) [PR Newswire](https://www.prnewswire.com/news-releases/alibabacom-launches-european-sme-startup-pack-making-accio-sourcing-expert-free-302944448.html) | Foundry Agent Service(멀티 에이전트), Web Search(Web IQ), Browser Automation(GA, Korea Central), Foundry IQ(공급사·규제), Agent Framework 승인 단계 | L | 부분(F04·G03) |
| 14-F6 | F | 배달 도착시간 예측 + 지연 선제 안내 [KR] | 점주가 준비 시간만 고른다 → 날씨·교통·가게 특성을 반영해 도착 시간을 예측하고, 지연이 예상되면 고객 안내문과 보상안을 자동으로 만든다 | 배민 가게배달 AI 예측(2026-06-17~24 도입 예정): 점주가 준비 시간만 고르면 기상·교통·가게 특성·배달 상황을 반영해 배달 시간을 예측한다. 3월 실증에서 안내 시간 준수율이 약 4.7배가 됐다 [etnews 2026-06-11](https://www.etnews.com/20260611000241) | Azure ML(ETA 모델), Web IQ Weather, 국내 교통 데이터 API, gpt-6-luna(안내 문구), 알림톡 | M | 신규 |
| 14-F7 | F | 매장 디지털트윈 진열 시뮬레이션 [KR] | 매장 도면과 플래노그램을 넣는다 → 3D 가상 매장에서 진열·동선 변경안별 예상 매출을 비교한다 | BGF리테일 × 인텔리시아 디지털트윈 '파라스토어': 실제 CU 매장을 가상으로 구현해 진열·동선·MD 구성을 미리 시뮬레이션할 예정이다(협약 2026-07-14) [etnews](https://www.etnews.com/20260715000102) | Fabric(판매·동선), Azure ML(시뮬레이션), 웹 3D 뷰어, gpt-6.2-sol(변경안 설명) | L | 부분(E02) |

### G. 리테일미디어·인사이트 (7)

| ID | 영역 | 데모명 | 화면(입력→출력) | 레퍼런스(기업·기능·날짜·URL) | Azure 구현 스택 | 난이도 | 기존 ID 중복 여부 |
|---|---|---|---|---|---|---|---|
| 14-G1 | G | 셀러 광고 오토파일럿 [KR] | 셀러가 상품 연동과 예산만 설정한다 → AI가 소재 구성, 노출 대상 선정, 입찰을 최적화하고 주간 성과 리포트를 낸다 | 네이버 '애드부스트 쇼핑': 스마트스토어 상품 연동과 예산만 설정하면 AI가 소재·타깃·입찰을 맡는다. 미집행 광고주 대비 광고 전환 매출 약 +125%, CPA 8주 평균 −10%·12주 평균 −14%(약 2.7만 계정 분석, 2026-12-04) [navercorp](https://www.navercorp.com/media/pressReleasesDetail?seq=10034952). 배민애즈: AI 소재 최적화·상품 추천·성과 리포트(2026-11-24) [zdnet](https://zdnet.co.kr/view/?no=20261124100410). Grab AI Merchant Assistant 광고 캠페인 생성(2025-04-09) [Grab](https://investors.grab.com/news-and-events/news-details/2025/Grab-deploys-agentic-AI-to-empower-merchants-and-driver-partners-2025-KuA890N398/) | Foundry Agent Service, Fabric(오디언스·성과), Azure ML(입찰), gpt-image-2(소재), Foundry 가드레일 | M | 부분(G04를 소상공인 셀프서비스로) |
| 14-G2 | G | AI 채널별 유입·매출 분석 | 사이트 로그를 모은다 → ChatGPT·Gemini·Claude·Perplexity 등 15종 AI 서비스별 유입·구매 전환·매출 비중을 대시보드로 보여준다 | 카페24 'AI 유입 도메인' 분석(2026-08-18): AI 서비스 15종별 유입·구매·매출. 2026년 2분기 AI 경유 방문 +72%, AI 경유 주문 +195%(전년 대비) [heraldcorp](https://biz.heraldcorp.com/article/10843466). 현대백화점: 추석 시즌 ChatGPT·Gemini 경유 방문 4배 이상 [asiatoday 2026-11-15](https://www.asiatoday.co.kr/kn/view.php?key=20261115010005535) | Microsoft Clarity(AI Visibility·Agent Activity), Fabric(리퍼러 분류), Power BI | S | 부분(H03·H04 측정) |
| 14-G3 | G | 셀러 AI 리포트·진단 + 설정 바로가기 | 몰 데이터를 넣는다 → 8개 영역을 진단하고 관점(마케터·MD·임원)을 고르게 하며, "장바구니 이탈 높음" 같은 항목에서 해당 설정 화면으로 바로 이동시킨다 | 카페24 'AI 리포트'(2026-10-27): 8개 분석 영역, 5개 관점, 개선 항목에서 관리자 설정 화면으로 바로 연결 [heraldcorp](https://biz.heraldcorp.com/article/10915777). 라쿠텐 RMS 데이터 분석 에이전트(2026-04 추가): 동일 장르 평균·유사 규모 점포와 비교하고 심화 질문을 제안하며, 이용 점포의 72.9%가 추가 질문을 했다 [mynavi](https://news.mynavi.jp/techplus/article/20260709-4678616/). JD AI 비즈니스 진단(2026-11-12) | Fabric data agent, Foundry Agent Service(관점별 지시), 딥링크 액션(OpenAPI 도구), Foundry 평가 | M | 부분(G01·I02) |
| 14-G4 | G | 대화형 AI 광고 캠페인 매니저 | 몰 관리자에서 AI 채널 광고 계정을 연결한다 → 상품을 자동 연동하고 예산·목표를 정한 뒤, 심사 상태와 ROAS를 확인한다 | 카페24 '챗GPT 광고': 관리자에서 상품명·가격·이미지를 자동 연동하고, 일일 예산·목표를 설정한다. OpenAI 심사 후 노출되며 노출·클릭·구매·매출·ROAS를 확인한다(2026-12-09) [etnews](https://www.etnews.com/20261209000368) | Microsoft Advertising의 Copilot 광고 지면 연동(API 범위 확인 필요), Merchant Center 피드(H02 재사용), Fabric 성과 분석, Foundry Agent | M | 부분(G04·H02) |
| 14-G5 | G | 인과 AI 구매 요인 분석 → 매장 시책 | 판매 데이터와 앱 설문을 넣는다 → 구매 요인 인과 그래프를 만들고 매대 문구·진열 시책을 제안한 뒤 효과를 검증한다 | 후지쓰 × 패밀리마트: 인과 AI와 LLM으로 친환경 이너웨어의 구매 요인을 분석해 매장 시책과 효과를 검증하는 실증(2026-11~2027-02) [cloud.watch.impress 2026-11-24](https://cloud.watch.impress.co.jp/docs/news/2158226.html) | Fabric, Azure ML(DoWhy·EconML), gpt-6.1-sol(가설·설명), Fabric data agent | L | 부분(F03) |
| 14-G6 | G | AI 대리 작성 리뷰 탐지 [KR] | 리뷰 스트림을 받는다 → 계정을 연동한 에이전트가 썼을 가능성과 허위 리뷰 의심 점수를 매겨 노출을 보류하고 검수 큐로 보낸다 | 출시된 기능이 아니라 실제 문제 제기다. 플랫폼 업계는 AI 에이전트가 이용자 계정으로 리뷰를 남기면 허위 리뷰가 쌓일 수 있다고 우려한다(2026-12-07) [asiae](https://www.asiae.co.kr/article/2026120710232121846). '네이버 쇼핑 후기까지 대신 쓰는 AI 피클'(2026-11-05, 제목만, 검색 요약) [이데일리·MSN](https://www.msn.com/ko-kr/news/other/네이버-쇼핑-후기까지-대신-쓰는-ai-피클-검색-넘어-일-처리한다/ar-AA2gNyYN) | Microsoft-Decision-1.1(판정 확률), gpt-6-luna(문체·패턴), Front Door WAF 봇 신호·세션 텔레메트리, Fabric | M | 부분(G02·H04) |
| 14-G7 | G | 매장 사이니지 광고 효과 측정 | 사이니지 카메라(비식별)로 시청 인원·체류를 잰다 → POS와 연계해 광고주 리포트를 만든다 | '마트·편의점 광고판에 AI 카메라'(서울경제, 2026-12-07, 제목만, 검색 요약) [MSN](https://www.msn.com/ko-kr/news/other/마트-편의점-광고-효과까지-측정-ai-카메라로-광고-경쟁력-높인다/ar-AA2j40fo) | 엣지 비식별 인원 계수 모델(Azure ML + IoT Edge), Fabric RTI, POS 연계, Purview. 개인정보 영향평가가 먼저다 | L | 신규 |

### H. 에이전틱 커머스 (7)

| ID | 영역 | 데모명 | 화면(입력→출력) | 레퍼런스(기업·기능·날짜·URL) | Azure 구현 스택 | 난이도 | 기존 ID 중복 여부 |
|---|---|---|---|---|---|---|---|
| 14-H1 | H | 목표가 위임 자동구매 | 상품·목표가·기간·상한을 정한다 → 30일 동안 가격을 추적하다가 조건이 맞으면 사전 승인 한도 안에서 자동 주문하고 알린다 | 타오바오 'Qwen 쇼핑 어시스턴트': 사용자가 선호 판매자의 상품에 목표가를 정하면 30일간 추적하고, 가격이 맞으면 자동으로 주문한다(2026-05-11) [Alibaba Cloud](https://www.alibabacloud.com/blog/alibaba-opens-all-of-taobao-to-qwen-ai-ushering-in-a-new-agentic-shopping-experience_603104) | Foundry Agent Service + Routines(Preview) 또는 Functions 타이머, Cosmos DB(관심 목록), 주문 MCP, Entra 사전 동의·한도, 알림톡, 감사 로그 | M | 신규(06번 카드 '가격 조건 자동 구매'와 같은 축. 카탈로그에는 없음) |
| 14-H2 | H | 단톡방 대화 맥락 주문 에이전트 [KR] | 단체 채팅에서 "오늘 뭐 시켜 먹지?"라는 말이 오간다 → 주문 의사를 감지해 메뉴 후보 투표를 띄우고, 배달 파트너 에이전트와 A2A로 주문·결제한다 | 카카오: '카나나 인 카카오톡'과 쿠팡이츠를 잇는 에이전트 간 협업(A2A)을 시작한다고 밝혔다. 대화방 안의 온디바이스 AI가 주문 의사를 파악해 메뉴를 추천하고, 대화방 안에서 주문·결제까지 한다(2026-08-06 발표, 출시일 미정). PlayMCP는 MCP 도구 3,400개 이상, 하루 10만 회 이상 호출 [bloter](https://www.bloter.net/news/articleView.html?idxno=670240) [heraldcorp](https://biz.heraldcorp.com/article/10832642) | Foundry Agent Service A2A tool(GA), Foundry Local(온디바이스 의도 감지, Phi-4 계열), Teams·웹 채팅 데모(카카오톡 직접 연동이 아니라 시뮬레이터), 결제는 H05 재사용 | L | 부분(H06) |
| 14-H3 | H | 외부 에이전트 접근 정책 콘솔 [KR] | 에이전트별(dots·Muse·피클 등)로 허용 범위를 정한다(검색만, 장바구니까지, 로그인 연동, 고객센터 대리 상담) → 정책을 적용하고 위반 로그를 보여준다 | 네이버: 외부 AI 에이전트의 상품 검색·데이터 접근을 허용하지 않는다(2026-09-30) [newsis](https://www.newsis.com/view/NISX20260929_0003807589). 피클 로그인 연동 차단(2026-12-02) [dt](https://www.dt.co.kr/article/12098837). G마켓: dots는 허용하되 승인받지 않은 외부 AI는 제한한다 [hankooki 2026-12-08](https://www.hankooki.com/news/articleView.html?idxno=350320). 쿠팡 AI 이용정책(2026-12-04, 06번 [51]) | Front Door Premium WAF AI bot ruleset(Preview), APIM(파트너 구독·스코프), Entra(OAuth 동의·Agent ID), Log Analytics, 정책 UI | M | 부분(H04에 계정 연동·CS 채널 정책을 더함) |
| 14-H4 | H | 에이전트·MCP 마켓플레이스 | 사내외 개발자가 MCP 서버와 에이전트를 등록한다 → 보안·성능·안전 심사를 거쳐 승인하고, 카탈로그 노출과 호출 통계를 관리한다 | 카카오 AI 에이전트 마켓플레이스(2026-12-04 공개): 에이전트·MCP 서버·스킬을 등록·유통하고, 'AI 빌더'로 만들며, 심사와 상시 성능·안전 점검을 한다. 놀유니버스가 여행 MCP 서버 8개를 올릴 예정이다 [etnews](https://www.etnews.com/20261204000220) | API Management(MCP 게이트웨이) + Azure API Center(MCP 레지스트리, 상태 확인 필요), Azure AI Gateway(GA), Foundry 평가·AI Red Teaming, Entra Agent ID | M | 부분(H01·I04) |
| 14-H5 | H | 몰 앱을 ChatGPT·Copilot에 동시 배포 [KR] | 같은 MCP 서버로 ChatGPT 앱과 Copilot 에이전트를 노출한다 → 상품·행사를 찾고 상세페이지나 장바구니로 이동한다 | GS25 '우리동네GS' ChatGPT 플러그인(2026-09-01), CU 커스텀GPT '오늘의 CU픽' [etnews 2026-09-09](https://www.etnews.com/20260909000275). 롯데면세점 ChatGPT 쇼핑(2026-07-16) [etnews](https://www.etnews.com/20260716000112). '더현대 하이' ChatGPT 앱(2026-11-15) [asiatoday](https://www.asiatoday.co.kr/kn/view.php?key=20261115010005535). Shopee App in ChatGPT 8개 시장(2026-06-22) [Sea](https://www.sea.com/news/406) | APIM REST→MCP(GA), Azure Functions MCP 확장, Foundry Agent(Copilot 게시), H01 재사용 | S | 중복(H01) |
| 14-H6 | H | 에이전트 인챗 결제 (카테고리 시범) | 쇼핑 에이전트 대화 안에서 결제한다 → 결제 수단·한도를 확인하고 사람이 최종 승인한 뒤 영수증을 받는다 | 네이버: 일부 상품군에서 AI 쇼핑 에이전트 내 결제를 연내 시범 적용한다 [ajunews 2026-10-25](https://www.ajunews.com/view/20261025135439958). Qwen 앱: 대화 안에서 Taobao·Fliggy 상품을 Alipay로 결제(2026-01) [CNBC 2026-01-21](https://www.cnbc.com/2026/01/21/china-tech-ai-agentic-commerce-super-apps-alibaba-taobao-qwen-tencent-wechat-doubbao-weixin.html). 카카오페이: 금융결제원 주관 'AI 에이전트 결제' 공동실증 MOU(2026-12-01) [asiatoday](https://www.asiatoday.co.kr/kn/view.php?key=20261202010000724) | H05 스택(APIM + Functions, PSP 샌드박스, Entra, Logic Apps 감사 로그) | L | 중복(H05) |
| 14-H7 | H | 개인 에이전트용 장바구니 빌드 API | 외부 개인 에이전트가 "이번 주 장보기"를 요청한다 → 몰 API가 바구니·총액·배송 시간을 돌려주고, 사용자가 승인하면 주문한다 | Meta Muse 싱가포르 출시(2026-10-28): Grab에서 장보기 바구니를 꾸려 총액·배송 시간을 확인하고 사용자 승인 후 주문하며, Shopee에서 상품을 검색·비교한다. 자격 증명과 결제 수단은 에이전트에게 보이지 않는다 [marketing-interactive](https://www.marketing-interactive.com/meta-brings-personal-ai-agent-muse-to-singapore). G마켓, Muse 연동 추진(2026-12-08, 제목만, 검색 요약) [mk](https://www.mk.co.kr/news/business/12229064) | APIM REST→MCP, Functions(장바구니 견적), Front Door(에이전트 식별), H05 승인 흐름 | M | 중복(H01·H05) |

### I. 본사·백오피스 (5)

| ID | 영역 | 데모명 | 화면(입력→출력) | 레퍼런스(기업·기능·날짜·URL) | Azure 구현 스택 | 난이도 | 기존 ID 중복 여부 |
|---|---|---|---|---|---|---|---|
| 14-I1 | I | 입점 제안서 자동 작성·라우팅 [KR] | 브랜드가 대화로 브랜드명·고객층·제품 특징을 넣고 홈페이지·SNS 링크를 준다 → 검토 양식에 맞춘 제안서를 만들고 담당 MD를 매칭해 피드백까지 잇는다 | 롯데백화점 'AI 비즈센터': 대화 입력과 자료로 제안서를 자동 작성하고 담당 부서 매칭·피드백까지 지원한다. 입점 검토 시간 최대 80% 단축(공개 2026-07-23 검색 요약, 기능은 2026-10-31 보도) [nocutnews](https://www.nocutnews.co.kr/news/6600100) [yna](https://www.yna.co.kr/view/AKR20260722147400030) | Foundry Agent Service, Browser Automation(GA, Korea Central. 홈페이지·SNS 수집), Content Understanding(브로셔), gpt-6.2-sol(양식 작성), Logic Apps 라우팅 | M | 부분(I02) |
| 14-I2 | I | 셀러센터 AI 비서 | 셀러가 질문한다 → 규정 답변, 기능 바로가기, 스토어 리스크 점검, 고객 문의 답변 초안·교정을 준다 | Lazada 'Lazzie Seller'(2025-04-08) [Lazada](https://lazada-com.oss-ap-southeast-1.aliyuncs.com/218-press-release.pdf). 라쿠텐 RMS 문의 답변 작성·교정: 한 점포의 월 대응 시간 67시간 → 20시간 [mynavi 2026-07-09](https://news.mynavi.jp/techplus/article/20260709-4678616/). JD 'Jingmai AI 머천트 운영센터'(2026-11-12). G마켓 판매자 관리 사이트 AI 에이전트 도입 계획(2026-10-15) [newspim](https://www.newspim.com/news/view/20261015000077) | Foundry Agent Service, Foundry IQ(규정), 정산·주문 MCP, gpt-6.1-terra | M | 중복(I02) |
| 14-I3 | I | 브랜드 자사몰 운영 대행 에이전트 | 브랜드 담당자가 지시한다 → 상품 등록, 기획전 세팅, 고객 문의 답변 초안을 만들고 승인 후 반영한다 | 롯데온 × 플래티어 'New LECS powered by X2BEE': 내장 AI 에이전트가 상품 등록·기획전 세팅·고객 문의 응대를 처리한다(MOU 2026-11-11, 출시 예정) [hankyung 2026-11-12](https://www.hankyung.com/article/202611122197i) | Microsoft Agent Framework 워크플로, Browser Automation(레거시 어드민), Foundry IQ, 14-B3·14-D2 재사용 | M | 부분(I01·D01) |
| 14-I4 | I | 제휴채널 주문 처리 자동화 | 외부 채널 주문을 수집한다 → 상품코드를 매칭하고 검수한 뒤 등록한다 | GS샵 AX:CEL 개인전 우승 솔루션: 주문 4건 기준 업무 시간 25분 → 3분, 2026-10월 말부터 실무 적용(2026-11-24) [newspim](https://www.newspim.com/news/view/20261124000045) | Browser Automation(GA, Korea Central) 또는 Logic Apps, gpt-6-luna(상품 매칭), Microsoft-Decision-1.1(검수 신뢰도) | S | 부분(I03) |
| 14-I5 | I | 사장님 백오피스 자동화 [KR] | 출퇴근 기록 사진·엑셀로 급여를 계산하고, 납품 명세서 사진을 매입 장부로 만든다 | 배민 외식업 AI 세미나 사례: 출퇴근 일지와 급여 계산을 AI로 자동화해 1시간을 10분으로 줄였고, 납품업체 명세서 처리에도 쓴다(2026-12-02) [fnnews 2026-12-03](https://www.fnnews.com/news/202612030929032810) | Content Understanding(명세서), gpt-6.1-terra + Code Interpreter(급여), Copilot Studio(사장님용 채널) | S | 부분(I03) |

---

## 기존 카탈로그 ID에 붙일 새 레퍼런스

| 기존 ID | 추가할 레퍼런스 |
|---|---|
| A03 AI 쇼호스트 | 현대홈쇼핑 AI-REAL 첫 정규 방송 2026-11-16(제주 하트골드키위, 월 1회 이상)[42], SK스토아 아이사 공동 진행[39], 11번가 AI 쇼호스트 3명[28], NS홈쇼핑 AI 쇼호스트(2026-05-20 시험)[38], JD JoyAvatar[73] |
| A05 브랜드·규제 검수 | 공영홈쇼핑 AI 생성 콘텐츠 표시 내부 기준(2026-11-09)[38] |
| B01 상세페이지 | 라쿠텐 RMS 상품 설명 생성(5만 개 이상 점포)[79], JD AI 상세페이지(+20%)[73], Lazada Smart Listing[90] |
| C01 쇼핑 에이전트 | 라쿠텐 AI 컨시어지(검색~구매 −41%, 객단가 +17%)[79], 네이버 쇼핑 에이전트(MAU 5배, 거래액 4배, 거래의 78%가 멤버십 이용자)[5], 쿠팡 AI 상품 비교[16], JD Dongdong(AI 쇼핑 상담 활성 이용자 약 8천만, +200%)[73] |
| C02 사진 검색 | 무신사 렌즈[24], 네이버 스마트렌즈[2], 라쿠텐 이미지 입력[78] |
| C03 가상 피팅 | 칼리버스 10초 시착[48], JD Oxygen TryOn(7천만 상품)·안경 시착[73], 타오바오 AI 가상 착용(소재 질감·드레이프)[68] |
| C04 레시피→장바구니 | 이온 '그린빈즈' AI 에이전트: "4인 가족 저녁", 냉장고 사진 → 메뉴·부족 재료, 채팅 내 주문·결제(2027 초 목표, Google Cloud)[84] |
| C05 선물 컨시어지 | 현대 HEYDI: 선물을 문장으로 입력하면 추천·이유·구매 버튼, 하루 평균 약 1만5천 명·출시 1년 누적 230만 명[43]; 롯데 시시호시 AI 큐레이터(2026-10-27)[47]; JD JoyAI 기념일 기억·선물 선택[74] |
| C06 매장 다국어 | 롯데 '더스틴' 영·일·중 다국어와 QR(2026-04)[46], 교보 보글[61], 현대백화점 ChatGPT for Kakao 연동(2026-04, 누적 약 86만 명)[42] |
| C07 리뷰 요약 | 쿠팡 리뷰 요약[16], 11번가 AI 어시스턴트[27], ZOZO 조건부 리뷰 요약[82] |
| D01 옴니채널 CS | 다이소 KTcs[58], 라쿠텐 RMS 문의 답변(67→20시간)[79] |
| E01 직원 코파일럿 | 패밀리마트 아바타(약 7,000점)[85], 세븐일레븐 GPT브니[55] |
| E03 디지털 휴먼 키오스크 | 로손 원격 아바타·생성형 AI 아바타[87], 교보 책봇[59], 미러로이드(전환 89%)[52] |
| F01 수요예측·발주 | GS25 신선식품 AI 발주(검색 요약)[57] |
| G01 본사 데이터 에이전트 | GS샵 '매출 급등락 원인 분석'[36], 라쿠텐 RMS 데이터 분석 에이전트[79] |
| G03 트렌드→상품 기획 | GS샵 MD 시스템의 트렌드 센싱 에이전트[35] |
| G04 리테일 미디어 | 네이버 애드부스트 쇼핑(+125%)[6], 배민애즈[20] |
| H01 MCP 게이트웨이 | GS25·CU[1], 롯데면세점[50], 더현대 하이[42], CJ온스타일 ChatGPT 쇼핑(2026-05)[40], 요기요[23], Shopee[89], 카카오 PlayMCP[12] |
| H04 에이전트 트래픽 관제 | 네이버 외부 에이전트 불허·피클 차단[8][9], 통신 3사 대리 상담 제한[9], G마켓 미승인 AI 제한[11] |
| H05 에이전틱 체크아웃 | 카카오페이 공동실증[15], 네이버 인챗 결제 시범[5], Qwen Alipay[70], JoyAI 사용자 확인 후 구매[74] |
| H06 A2A | 카카오×쿠팡이츠 A2A[12], JoyAI 친구 에이전트와 A2A[74] |
| I01 멀티에이전트 런칭 | GS샵 MD 큐레이션 카피라이팅 에이전트[35] |
| I02 협력사 지원 | Lazada Lazzie Seller[90], JD Jingmai[73], G마켓[31], 라쿠텐 RMS[79], Shopee ChatGPT for Business[89], Grab[91] |
| I04 신뢰·비용 콘솔 | CJ온스타일 Claude Enterprise 전사 도입·AI 효율화 랩[40], GS샵 AX:CEL(178명, 94개 솔루션)[36] |

---

## 레퍼런스 상세

### 한국 — 포털·플랫폼

- **네이버**
  - **AI탭:** 2026-04-28 베타, 2026-06-26 정식 출시. 1천만 명이 쓴다. 검색부터 의사결정까지 걸리는 시간을 최대 60~70% 줄였다. 스마트렌즈로 찍으면 AI브리핑을 거쳐 AI탭에서 후속 질문과 구매로 이어진다. 부동산·웨일·건강 에이전트를 순차 공개한다[2].
  - **쇼핑 AI 에이전트:** 정식 출시일은 6월(파이낸셜뉴스)과 7월 1일(연합뉴스, 검색 요약)로 보도가 갈린다[3][4]. 배송 특화 기능(배송지 기준 필터, 도착 예정일·마감 시각) 이후 대화 수가 60%, 거래액이 82% 늘었다[4]. 결제는 일부 상품군에서 연내 시범 적용하고 PC 웹으로 넓힌다. 거래의 40%가 디지털·가전이고 78%가 멤버십 이용자다[5].
  - **애드부스트 쇼핑:** 2026-12-04 발표[6].
  - **개인형 실행 에이전트 앱:** 연내 출시 계획. 쇼핑·플레이스·예약·지도·네이버페이를 잇고, 외부 사이트는 격리된 브라우저 환경에서 처리한다. 결제·예약 확정은 사용자가 한다[7].
  - **외부 에이전트 정책:** 외부 에이전트의 상품 검색과 데이터 접근을 허용하지 않는다[8]. 피클의 로그인 연동을 차단했고, 신뢰할 수 있는 파트너와의 연동은 점진적으로 늘린다[9].
- **카카오**
  - 카나나 in 카카오톡 × 쿠팡이츠 A2A 발표(2026-08-06). ChatGPT for Kakao는 2분기 누적 가입자 1,300만 명, 리텐션 약 70~80%다. 연말까지 AI 서비스 MAU 1천만 명이 목표다[12][13].
  - AI 에이전트 마켓플레이스(2026-12-04)[14].
  - 카카오페이의 금융결제원 'AI 에이전트 결제' 공동실증 MOU(2026-12-01)[15].
- **피클(외부 AI 비서):** 이용자 대신 상품을 검색·주문하고, 고객센터에 전화하고, 예약한다. 통화 내용을 전달하거나 요약한다[9]. 이용자가 70만 명을 넘었다는 보도가 있다(제목만, 검색 요약)[67]. 정부는 2026-12-04 간담회 이후 가이드라인을 검토하고 있다[10].
- **카페24**
  - 챗GPT 광고(2026-12-09)[62].
  - AI 유입 도메인 분석(2026-08-18)[63].
  - AI 리포트(2026-10-27)[64].
  - Apps in ChatGPT(2026-02-23, 06번).

### 한국 — 이커머스·패션·장보기·배달

- **쿠팡:** AI 기능 5종(상품 한눈에 보기, 상품 하이라이트, AI 인포그래픽, 리뷰 요약, AI 상품 비교)을 2026-08-07에 확대했다. 모델은 공개하지 않았다[16]. 인포그래픽은 2026-04에 먼저 테스트했다[17]. 쿠팡 뉴스룸 원문은 403으로 열리지 않았다[18].
- **11번가:** 그랜드십일절(2026-11-01~11)에 AI 쇼핑 기획전·Ai홈·AI 키워드 제안·AI 어시스턴트·AI 요약 문구를 넣었다[27]. AI 쇼호스트 3명과 '플레이트립'을 선보였고[28], 생성형 AI 광고로 대상을 받았다[29].
- **G마켓:** 빅스마일데이 AI 특가 선정[30], 판매자 관리 사이트 AI 에이전트 계획[31], dots 참여(검색·가격 비교, 로그인 시 장바구니·쿠폰 비교)[11], Muse 연동 추진(검색 요약)[32].
- **무신사:** 무신사 렌즈(2026-10-29)[24], dots 참여(2026-12-03)[25].
- **W컨셉:** W.Assistant 베타(2026-09-29). 모델·벤더는 공개하지 않았다[26].
- **컬리:** 홈~장바구니 개인화와 ML 파이프라인 통합(2026-12-06), 장바구니 담기 CTR +3~13%. 프리미엄 식품 대상 AI 검색·추천도 같은 해에 냈다[33].
- **배민**
  - 가게배달 AI 배달시간 예측(2026-06)[19].
  - 배민애즈(2026-11-24, 음식배달 광고주 대상)[20].
  - 외식업 AI 플레이북·세미나(2026-12-02)[21].
  - 음식 사진 AI 음성 설명(제목만)[22].
- **요기요:** dots 연동(클라우드 브라우저가 요기요 웹을 탐색). 2026-02 Apps in ChatGPT, MCP 지원 계획[23].
- **롯데온:** 플래티어와 New LECS MOU(2026-11-11)[49].
- **롯데이노베이트 칼리버스:** 가상 시착 경량 모델 내재화(10초)[48], 롯데백화점 '시시호시' AI 큐레이터(선물 대상·목적·분위기·가격대 선택 → 추천, 2026-10-27)[47].

### 한국 — 편의점·대형마트

- **GS25:** '우리동네GS' ChatGPT 전용 플러그인(2026-09-01). ChatGPT 안에서 앱과 같은 상세페이지를 보고, 로그인 없이 앱 통합검색으로 이동한다. 매장 정보로 넓힐 계획이다[1]. 신선식품 AI 자동 발주(검색 요약)[57].
- **BGF리테일(CU)**
  - '오늘의 CU픽'(ChatGPT 커스텀GPT): 신상품·카테고리·블로그 리뷰·SNS 인증샷으로 학습했다[1].
  - AI 합성소비자와 파라스토어 디지털트윈(2026-07-14 MOU)[54].
- **세븐일레븐:** 세븐앱 챗봇 '치릴릴' 고도화 계획(상황별 상품 추천, 시니어 간편모드)[1], GPT브니(2023-07)[55], AI-FC(2024-05, 검색 요약)[56].
- **롯데마트:** '내일농장' AI 선별. 비파괴 당도와 외부 흠집·내부 결함을 판정하며, 과일 10개 품목에 적용한다. AI 선별 과일 매출이 200억 원을 넘었다(2025-11~2026-10)[51]. 생성형 AI가 아니라 비전 기반이라 데모 후보에서는 뺐다.
- **이마트·SSG닷컴:** 2026-04-06 OpenAI MOU 보도(검색 요약)[95] 이후, 2026-04-17 신세계그룹 뉴스룸이 리플렉션AI 협력에 집중하려고 OpenAI 협업 논의를 중단한다고 밝혔다. 리플렉션AI와의 협력 범위는 소싱·발주·가격·물류·재고·고객관리이며, 이마트가 선도한다[53]. 이마트 앱 AI 쇼핑 에이전트의 출시는 확인하지 못했다.

### 한국 — 백화점·면세·홈쇼핑·뷰티·서점·생활용품

- **현대백화점**
  - HEYDI: 하루 평균 약 1만5천 명, 누적 230만 명[43].
  - '더현대 하이' ChatGPT 앱(2026-11-15)[42].
  - 미러로이드 스마트미러 팝업(전환율 89%)[52].
- **신세계백화점:** S마인드(서울대 협업, ICML 채택), AI 세일즈 에이전트(2027 초 도입 예정)[44][43].
- **롯데백화점:** AI 비즈센터[43][45], GEO '골든노트 인덱스'와 더스틴 다국어(2026-04)[46].
- **롯데면세점:** ChatGPT 기반 쇼핑 서비스(2026-07-16, 면세업계 최초). 특가·베스트셀러·선물 추천에서 구매 페이지로 잇는다[50].
- **홈쇼핑**
  - 현대홈쇼핑: AI 쇼핑 어시스턴트(자체 개발, 2026-12-09)[41], AI-REAL 정규 방송(2026-11-16)[42].
  - GS샵: AI 쇼핑 어시스턴트[34], MD 큐레이션(AWS)[35], AX:CEL 94개[36], GEO 3.9배·PC 몰 AI 개인화(2026-11-23)[37].
  - CJ온스타일: Claude Enterprise 전사 도입(2026-06-17), ChatGPT 쇼핑(2026-05), 앱·웹 방문 4배(1월 대비)[40], 라이브커머스 챗봇 'AiON'(2025-09, AWS 공동 개발, 6개 프로그램)[38].
  - SK스토아: 아이사 공동 진행[39].
  - NS홈쇼핑·공영홈쇼핑[38].
- **CJ올리브영:** 올영 티키(06번), dots(피부 관리 목적 추천)[25].
- **다이소:** KTcs 하이큐리 AI 고객센터[58].
- **교보문고:** 책봇[59], 온디바이스 TTS[60], 보글 PoC[61], dots(지점별 재고·바로드림)[25].
- **아모레퍼시픽:** 2026-11 임직원 '바이브 코딩' 해커톤 등 사내 활용 기사만 확인했다(고객용 신규 기능 없음, 제목만).

### 아시아

- **Alibaba**
  - Qwen 앱 × 타오바오·티몰 전 상품 연결(40억 개 이상): 대화로 탐색·비교·주문·배송 관리를 하고, 주문·물류·애프터서비스 스킬 라이브러리를 쓴다. 정기 구매품 소진 알림을 예정하고 있다.
  - 타오바오 앱 'Qwen 쇼핑 어시스턴트': 비교·추천, AI 가상 착용, 쿠폰 조합, 30일 가격 추적 자동 주문(2026-05-11)[68][69].
  - Qwen 앱 Alipay 인챗 결제(2026-01 중순)[70].
  - Accio Work(2026-03)[71], Accio Sourcing Expert(2026-11-19)[72].
- **JD**
  - Singles' Day 2026(2026-11-12)[73]: Oxygen TryOn, 안경 시착, Dr. Joy 영상통화 주문, Dongdong AI 쇼핑 어시스턴트, Jingmai AI 머천트 운영센터(신규 머천트 80%가 효율 향상), Jingdiandian AI 디자인 에이전트(콘텐츠 비용 최대 −99%), AI 상세페이지, AI 비즈니스 진단, JoyAvatar 라이브, MetaBrain 3.0 물류 LLM.
  - JoyAI 베타(2026-12-07): 작업 실행, 전화 대행, 친구 에이전트와 A2A, 개인화. 구매는 사용자 확인 후에 하고, 자체 JoyAI LLM을 쓴다. 중국 한정 베타다[74].
- **Meituan(검색 요약):** AI 앱 '小美'를 2025-09 공개 베타로 냈다(자연어로 배달 주문·식사 계획·식당 추천)[77]. 메이투안 앱의 AI 비서 '小团'과 에이전트 간 연결을 실적 발표에서 언급했다[76].
- **ByteDance:** Doubao가 Douyin 커머스와 연동해 예약 등을 자율 수행한다(2025-12 업그레이드)[70].
- **라쿠텐**
  - 이치바 앱 Rakuten AI(2026-01-05)[78].
  - AI 컨시어지(2025-12)와 디스커버리 추천(2025-11)[79].
  - Rakuten AI for RMS: 상품 설명·이미지 가공·문의 답변·리뷰 답글, 데이터 분석 에이전트(2026-04)[79].
  - 생태계 전체에서 에이전트 11개 출시, 8개 개발 중[79].
  - Rakuten Travel AI 에이전트 렌터카 검색·예약(2026-11-17)[80].
- **메루카리:** mercari0(Q·T 출시, A·L·P는 구상), AI 출품 서포트(2024)[81].
- **ZOZO:** 상품 상담 생성형 AI(2026-12-02, PC·스마트폰 브라우저, 앱은 예정)[82], 동적 썸네일[83].
- **이온:** 그린빈즈 AI 에이전트(발표 2026-10-22, 2027 초 목표, Google Cloud)[84].
- **패밀리마트:** 아바타 AI 어시스턴트(2024)[85], 후지쓰 인과 AI 실증(2026-11~)[86].
- **로손:** AVITA 아바타 + 생성형 AI 매장(2024-09)[87].
- **Shopee:** App in ChatGPT(8개 시장), 셀러용 ChatGPT for Business 체험(발표 2026-06-22)[89].
- **Lazada:** 셀러용 GenAI 기능(2025-04-08)[90].
- **Grab:** AI Merchant Assistant. LLM 챗봇으로 인사이트, 선제 액션 제안, 광고 캠페인 생성, 메뉴 업데이트를 한다. Claude와 OpenAI 모델을 쓴다(2025-04-09)[91].
- **Meta Muse(싱가포르):** Shopee·Grab·ShopBack·Agoda·Klook·Lazada 등과 연결(2026-10-28)[92].

---

## 영역별 개수

| 영역 | 개수 | 신규 | 부분 | 중복 | 한국 특화 [KR] |
|---|---|---|---|---|---|
| A 마케팅·크리에이티브 | 8 | 1 | 7 | 0 | 7 |
| B 상품·카탈로그 | 4 | 1 | 2 | 1 | 0 |
| C 쇼핑 경험 | 14 | 4 | 9 | 1 | 4 |
| D 고객 서비스 | 3 | 0 | 2 | 1 | 2 |
| E 매장 운영 | 7 | 0 | 7 | 0 | 6 |
| F 머천다이징·가격·공급망 | 7 | 1 | 6 | 0 | 4 |
| G 리테일미디어·인사이트 | 7 | 1 | 6 | 0 | 2 |
| H 에이전틱 커머스 | 7 | 1 | 3 | 3 | 3 |
| I 본사·백오피스 | 5 | 0 | 4 | 1 | 2 |
| **합계** | **62** | **9** | **46** | **7** | **30** |

---

## 미확인·주의 사항

- **원문 접근 실패(2차 기사나 검색 요약으로 대체)**
  - 쿠팡 뉴스룸: 403. 전자신문 기사로 확인했다.
  - 연합뉴스·매일경제·주간동아·Japan Times·MSN 경유 기사: 본문 접근 불가. 연합뉴스는 네이버 쇼핑 에이전트 정식 출시·롯데 AI 비즈센터 공개일·세븐일레븐 AI-FC, 매일경제는 GS25 AI 발주, 주간동아는 배민 음식 사진 음성 설명, Japan Times는 로손 삿포로, MSN은 서울경제 AI 카메라·이데일리 피클 후기 기사다.
  - 카카오 뉴스룸: 목록이 클라이언트 렌더링이라 읽지 못했다.
- **제목·검색 요약으로만 확인한 것:** G마켓 Meta Muse 연동, 피클 이용자 70만 명 돌파, 무신사 AI 대리 활동·상담 제한, SSG닷컴의 AI 에이전트 '개방' 입장(한국경제 제목), 마트·편의점 AI 카메라 광고 측정, 배민 음식 사진 AI 음성 설명, 메이투안 '小美'·'小团', JD JoyStreamer 5만 머천트, 세븐일레븐 재팬 Telexistence 'Astra' 휴머노이드(2025-09).
- **날짜가 출처마다 다른 것**
  - 네이버 쇼핑 AI 에이전트 정식 출시: 6월과 7월 1일로 갈린다.
  - 롯데백화점 AI 비즈센터 공개일: 2026-07-23은 검색 요약 기준이다.
  - 디지털타임스 요약에 피클 차단일이 '2025년 12월 2일'로 나왔으나, 아시아경제·한국아이닷컴 기준으로 2026-12-02로 적었다.
- **이번 조사에서 2026년 신규 기능을 확인하지 못한 곳:** 홈플러스, 갤러리아, 이마트24, LG생활건강, 신라·신세계면세점, 29CM 자체 AI(이미지 검색은 도입 추진만), 지그재그·에이블리의 2026 하반기 신규 기능, 유니클로(UNIQLO IQ는 기존 서비스이고 '접객 AI'는 채용 공고에만 나옴, 검색 요약), Shein, Temu·Pinduoduo, 세븐일레븐 재팬의 생성형 AI 상품 기획·발주, 카카오 선물하기 에이전트의 하반기 정식 출시 여부.
- **벤더·모델 공개 범위:** 국내 기능 대부분은 모델·클라우드를 공개하지 않았다. 공개된 것은 다음과 같다.
  - GS샵 MD 큐레이션: AWS
  - CJ온스타일: Claude Enterprise, AiON은 AWS 공동 개발
  - 다이소: KTcs 하이큐리
  - 교보 책봇: 삼성전자·인텔
  - 현대홈쇼핑 AI 쇼핑 어시스턴트: 자체 개발
  - 무신사 렌즈: 자체 모델
  - 칼리버스: 자체 경량 모델
  - Grab: Claude·OpenAI
  - 이온: Google Cloud
  - 패밀리마트 아바타: Couger
  - JD JoyAI: 자체 LLM
- **회사 집계 수치:** 전환율·시간 단축 등은 모두 각 회사가 발표한 값이다. 예를 들어 ZOZO +3.89%는 일부 숍의 A/B 결과이고, 미러로이드 89%는 팝업 첫 달 값이다.
- **Azure 매핑 중 확인이 필요한 것**
  - Azure API Center의 MCP 레지스트리 상태(14-H4).
  - Microsoft Advertising Copilot 광고의 API 연동 범위(14-G4).
  - 국내 알림톡·SMS는 Azure 기본 기능이 아니라 국내 BSP 연동이 필요하다.
  - TTS Avatar·gpt-image·Sora 2·Content Understanding·gpt-realtime은 Korea Central에 없다(01번 보고서). 표의 매핑은 아키텍처 제안이다.
- **법·정책 주의**
  - 14-D1·14-G6·14-H3는 진행 중인 정책 논쟁(피클, 정부 가이드라인)에 걸려 있다.
  - 14-G7은 매장 카메라 영상을 다루므로 개인정보 영향평가가 먼저다.
  - 14-E3는 화장품 수준 분석으로 한정하고 의료적 표현을 쓰지 않는다.
  - 14-A1·14-A2·14-A8에는 '가상인물' 표시가 필요하다(공정위 추천·보증 심사지침, 2026-06-01 시행).

---

## 출처

1. 편의점업계, 상품 탐색부터 추천까지 AI로…대고객 서비스 고도화 — 전자신문 — 2026-09-09 — https://www.etnews.com/20260909000275
2. 정보 탐색 넘어 실행까지 자연스럽게 연결… 네이버 'AI탭'이 만드는 새로운 검색 경험 — NAVER Corp. — 2026-07-15 — https://www.navercorp.com/media/pressReleasesDetail?seq=10034477
3. 네이버 쇼핑 'AI 에이전트' 정식 출시…대화하며 구매까지 제안 — 연합뉴스 — 2026-06-30 (검색 요약) — https://www.yna.co.kr/view/AKR20260630141500017
4. 네이버 쇼핑 AI 에이전트, 실시간 배송정보 반영해 추천 고도화 — 파이낸셜뉴스(연합뉴스) — 2026-09-17 — https://www.fnnews.com/news/202609171454411117
5. 추천부터 결제까지…네이버쇼핑, AI 에이전트로 구매 전 과정 연결한다 — 아주경제 — 2026-10-25 — https://www.ajunews.com/view/20261025135439958
6. 네이버 AI 광고 솔루션 '애드부스트 쇼핑' 효과 입증…광고주 부담은 낮추고 광고 전환 매출은 2배 늘렸다 — NAVER Corp. — 2026-12-04 — https://www.navercorp.com/media/pressReleasesDetail?seq=10034952
7. 네이버, 연내 '실행형 AI 에이전트' 출격…쇼핑·예약·결제까지 연결 — 디지털투데이 — 2026-11-12 — https://www.digitaltoday.co.kr/news/articleView.html?idxno=714863
8. 메타 AI '뮤즈', 韓 와도 이용자 대신 네이버 쇼핑 못 한다 — 뉴시스 — 2026-09-30 — https://www.newsis.com/view/NISX20260929_0003807589
9. 올 게 왔다…네이버, AI 비서 '피클' 차단 "허용 여부 검토할 것" — 디지털타임스 — 2026-12-03 — https://www.dt.co.kr/article/12098837
10. '피클' 논란에 …정부, AI 에이전트 안전장치 마련 나선다 — 아시아경제 — 2026-12-07 — https://www.asiae.co.kr/article/2026120710232121846
11. AI 쇼핑에 엇갈린 유통가…G마켓·올리브영 '협력', 쿠팡·네이버 '견제' — 한국아이닷컴 — 2026-12-08 — https://www.hankooki.com/news/articleView.html?idxno=350320
12. 카카오, '쿠팡이츠' 손잡고 AI 수익화 시동 — 블로터 — 2026-08-06 — https://www.bloter.net/news/articleView.html?idxno=670240
13. 카톡에서 쿠팡이츠 음식 주문한다…AI 생태계 본격 확장, 정신아 "내년부터 AI 수익화" — 헤럴드경제 — 2026-08-06 — https://biz.heraldcorp.com/article/10832642
14. AI 에이전트 경험은 이렇게…놀 '여행'·카카오 '마켓' 출시 — 전자신문 — 2026-12-04 — https://www.etnews.com/20261204000220
15. 카카오페이, AI 에이전트 결제 실증 참여…금융권 공동 표준 마련 — 아시아투데이 — 2026-12-02 — https://www.asiatoday.co.kr/kn/view.php?key=20261202010000724
16. 쿠팡, 'AI'로 쇼핑 경험 고도화…상품 비교·리뷰 요약 기능 확대 — 전자신문 — 2026-08-07 — https://www.etnews.com/20260807000048
17. "10kg 세탁기는 티셔츠 25장 가능"… 쿠팡, 복잡한 상세페이지 'AI'가 그린다 — 전자신문 — 2026-04-02 — https://www.etnews.com/20260402000264
18. [보도자료] 쿠팡, AI로 쇼핑 경험 개선…"비교부터 구매 결정까지 한 번에" — 쿠팡 뉴스룸 — 2026-08-07 (403, 검색 요약) — https://news.coupang.com/archives/65494/
19. 쿠팡이츠 공세 맞선 배민…가게 배달에 AI 예측 기능 적용 — 전자신문 — 2026-06-11 — https://www.etnews.com/20260611000241
20. 배민, 통합 광고관리 '배민애즈' 공개…AI로 광고 집행·성과 분석 — 지디넷코리아 — 2026-11-24 — https://zdnet.co.kr/view/?no=20261124100410
21. 급여 계산 1시간→10분…배민, 외식업주 AI 활용 지원 — 파이낸셜뉴스 — 2026-12-03 — https://www.fnnews.com/news/202612030929032810
22. 배달의민족, 음식 사진 AI 음성으로 설명… 시각장애인 접근성 높인다 — 주간동아 — 2026-04-23 (제목만, 검색 요약) — https://weekly.donga.com/economy/article/all/11/6195352/1
23. 요기요, 챗GPT '닷츠' 연동 확대…메뉴 탐색부터 주문·결제까지 — 파이낸셜뉴스(뉴스1) — 2026-12-03 — https://www.fnnews.com/news/202612030916290954
24. 무신사, 사진 한 장으로 상품 찾는다…AI 이미지 검색 '무신사 렌즈' 출시 — 파이낸셜뉴스(뉴스1) — 2026-10-29 — https://www.fnnews.com/news/202610290832112425
25. 오픈AI '닷츠', 올리브영·무신사 등 국내 8개사 연동...플러스 요금제 확대 — AI타임스 — 2026-12-03 — https://www.aitimes.com/news/articleView.html?idxno=218051
26. W컨셉, 대화형 AI 쇼핑 도입…'대화·이미지'로 상품 찾는다 — 전자신문 — 2026-10-05 — https://www.etnews.com/20261001000413
27. 11번가, '그랜드십일절' 개막…AI 쇼핑 도입·특가 상품 총력전 — 전자신문 — 2026-10-29 — https://www.etnews.com/20261029000085
28. 11번가, AI 쇼호스트 첫선…'그랜드십일절' 라이브 커머스 차별화 — 전자신문 — 2026-10-30 — https://www.etnews.com/20261030000068
29. 뉴턴·갈릴레오도 빠진 '그랜드십일절'…11번가 AI크리에티브 광고 대상 — 지디넷코리아 — 2026-12-09 — https://zdnet.co.kr/view/?no=20261209083416
30. G마켓, '빅스마일데이'에 AI 도입…특가상품 3배 늘린다 — 이투데이 — 2026-10-22 — https://www.etoday.co.kr/news/view/2638720
31. G마켓, 내년 셀러 지원 확대…핫딜 개편·AI 관리 도입 — 뉴스핌 — 2026-10-15 — https://www.newspim.com/news/view/20261015000077
32. "AI에이전트 쇼핑 속도낸다" … G마켓, 메타 '뮤즈'와 연동 — 매일경제 — 2026-12-08 (제목만, 검색 요약) — https://www.mk.co.kr/news/business/12229064
33. 컬리, 홈 화면부터 장바구니까지 개인화…AI로 맞춤 큐레이션 강화 — 전자신문 — 2026-12-06 — https://www.etnews.com/20261204000245
34. GS샵, 'AI 쇼핑 어시스턴트' 도입…"이름 몰라도 일상어로 검색" — 파이낸셜뉴스(연합뉴스) — 2026-09-16 — https://www.fnnews.com/news/202609160946217435
35. GS샵, AI로 프로모션 준비시간 약 70% 단축…MD 시스템 도입 — 뉴스핌 — 2026-11-03 — https://www.newspim.com/news/view/20261103000095
36. GS샵, AI 과제 94개 구현…주문 처리시간 25분→3분 — 뉴스핌 — 2026-11-24 — https://www.newspim.com/news/view/20261124000045
37. [유통 직썰] AI로 무장한 GS샵…상품기획부터 결제까지 갈아엎는다 — 직썰 — 2026-12-03 — https://www.ziksir.com/news/articleView.html?idxno=155489
38. 쇼호스트 없는 방송, AI 품은 홈쇼핑 [뉴스Q] — 뉴스Q — 2026-12-01 — https://www.newsq.co.kr/news/articleView.html?idxno=501134
39. SK스토아 AI 쇼호스트, 스튜디오로…인간 쇼호스트와 '합동진행' — 파이낸셜뉴스(뉴시스) — 2026-11-25 — https://www.fnnews.com/news/202611251038556054
40. CJ온스타일, '클로드' 전사 도입…AI 네이티브 전환 가속 — 전자신문 — 2026-06-17 — https://www.etnews.com/20260617000101
41. '다음 고구마 방송 언제야?' 현대홈쇼핑, AI로 5060 쇼핑 문턱 낮춘다 — 뉴시스 — 2026-12-08 — https://www.newsis.com/view/NISX20261208_0003899800
42. 쇼핑 추천도 방송도 AI가 한다…현대백화점그룹의 유통 실험 — 아시아투데이 — 2026-11-15 — https://www.asiatoday.co.kr/kn/view.php?key=20261115010005535
43. "AI 로 선물 고른다"…백화점 업계, AI 개발 전쟁 '치열' — 노컷뉴스 — 2026-10-31 — https://www.nocutnews.co.kr/news/6600100
44. 검색 대신 AI에 묻자…백화점도 'AI 추천 경쟁' 뛰어들었다 — 지디넷코리아 — 2026-09-15 — https://zdnet.co.kr/view/?no=20260915160934
45. 롯데백화점, 'AI 비즈센터' 도입…신규 브랜드 입점 절차 간소화 — 연합뉴스 — 2026-07-22 (검색 요약) — https://www.yna.co.kr/view/AKR20260722147400030
46. 롯데백화점, AI 검색 최적화로 외국인 발길 잡는다 — 뉴스핌 — 2026-08-05 — https://www.newspim.com/news/view/20260805000044
47. 칼리버스, 롯데백화점 '시시호시'에 AI 큐레이터 도입 — 이데일리 — 2026-10-27 — https://www.edaily.co.kr/News/Read?newsId=02856886645617184
48. AI가 10초 만에 내 체형에 맞춰 옷 입혀준다…칼리버스, 가상 시착 특화 경량 AI 모델 구축 — 인공지능신문 — 2026-12-09 — https://www.aitimes.kr/news/articleView.html?idxno=43104
49. 롯데온, 브랜드 자사몰 사업 키운다…AI로 상품등록·CS 처리 — 한국경제 — 2026-11-12 — https://www.hankyung.com/article/202611122197i
50. 롯데면세점, 챗GPT 기반 쇼핑 서비스 도입…AI 커머스 강화 — 전자신문 — 2026-07-16 — https://www.etnews.com/20260716000112
51. 롯데마트, 스마트팜·AI로 기후변화 대응···'내일농장' 매출 10%↑ — 직썰 — 2026-11-25 — https://www.ziksir.com/news/articleView.html?idxno=154604
52. 미러로이드, 현대백화점 AI 스마트미러 팝업 운영… 추천 제품 구매 전환율 89% 기록 — 서울신문 — 2026-12-04 — https://www.seoul.co.kr/news/economy/2026/12/04/20261204500158
53. 신세계그룹-리플렉션AI "리테일 전면 혁신" 본격 추진 — 신세계그룹 뉴스룸 — 2026-04-17 — https://www.shinsegaegroupnewsroom.com/shinsegae-group-and-reflection-ai-launch-full-scale-comprehensive-retail-innovation/
54. BGF리테일, 인텔리시아 손잡고 'AI 합성소비자' 기술 도입 — 전자신문 — 2026-07-15 — https://www.etnews.com/20260715000102
55. 세븐일레븐, 세븐앱 챗봇에 챗-GPT 기반 경영주 전용 AI챗봇 도입 — 브릿지경제 — 2023-07-25 — https://www.viva100.com/article/202307253917724
56. 세븐일레븐, 점포 운영 돕는 생성형 AI 챗봇 도입 — 연합뉴스 — 2024-05-09 (검색 요약) — https://www.yna.co.kr/view/AKR20240509024000030
57. 편의점서도 AI쇼핑 경쟁 시작됐다 — 매일경제 — 2026 (검색 요약, 본문 미열람) — https://www.mk.co.kr/news/all/12155628
58. 다이소 고객센터에 생성형AI 도입, KTcs 상담 플랫폼 적용 — 지디넷코리아 — 2026-10-27 — https://zdnet.co.kr/view/?no=20261027153329
59. 교보문고, AI 기반 도서 추천 서비스 '책봇' 공개 — 노컷뉴스 — 2026-01-29 — https://www.nocutnews.co.kr/news/6463601
60. "한자·영어, 자연스럽게 읽어준다"…교보문고, 온디바이스 AI 음성기술 도입 — 파이낸셜뉴스(뉴스1) — 2026-12-09 — https://www.fnnews.com/news/202612091425165095
61. 플리토, 교보문고 매장에 AI 통번역 '보글' 도입…외국인 응대 지원 — 블로터 — 2026-10-14 — https://www.bloter.net/news/articleView.html?idxno=675620
62. 카페24 쇼핑몰서 챗GPT 광고 바로 집행한다 — 전자신문 — 2026-12-09 — https://www.etnews.com/20261209000368
63. 카페24, 'AI 유입 도메인' 분석 출시…AI별 유입·구매·매출 한눈에 — 헤럴드경제 — 2026-08-18 — https://biz.heraldcorp.com/article/10843466
64. 카페24, 'AI 리포트' 출시…"AI가 쇼핑몰 성과 분석·개선 방향 제시" — 헤럴드경제 — 2026-10-27 — https://biz.heraldcorp.com/article/10915777
65. 마트·편의점 광고 효과까지 측정…AI 카메라로 광고 경쟁력 높인다 — 서울경제(MSN) — 2026-12-07 (제목만, 검색 요약) — https://www.msn.com/ko-kr/news/other/마트-편의점-광고-효과까지-측정-ai-카메라로-광고-경쟁력-높인다/ar-AA2j40fo
66. 네이버 쇼핑 후기까지 대신 쓰는 AI '피클'…검색 넘어 일 처리한다 — 이데일리(MSN) — 2026-11-05 (제목만, 검색 요약) — https://www.msn.com/ko-kr/news/other/네이버-쇼핑-후기까지-대신-쓰는-ai-피클-검색-넘어-일-처리한다/ar-AA2gNyYN
67. 피클 이용자 70만 돌파…네이버·쿠팡 로그인 차단 — 재경일보 — 2026-12-04 (제목만, 검색 요약) — https://news.jkn.co.kr/post/1145504
68. Alibaba Opens All of Taobao to Qwen AI, Ushering in a New Agentic Shopping Experience — Alibaba Cloud Blog — 2026-05-11 — https://www.alibabacloud.com/blog/alibaba-opens-all-of-taobao-to-qwen-ai-ushering-in-a-new-agentic-shopping-experience_603104
69. Qwen-Taobao integration to boost 618 shopping — China Daily — 2026-05-12 — https://www.chinadaily.com.cn/a/202605/12/WS6a0280e1a310d6866eb480fe.html
70. Chinese tech giants enter the 'agentic commerce' race as AI reshapes super apps — CNBC — 2026-01-21 — https://www.cnbc.com/2026/01/21/china-tech-ai-agentic-commerce-super-apps-alibaba-taobao-qwen-tencent-wechat-doubbao-weixin.html
71. Alibaba launches AI agent platform Accio Work — The Daily Star — 2026-03-29 — https://www.thedailystar.net/news/tech-startup/news/alibaba-launches-ai-agent-platform-accio-work-4138351
72. Alibaba.com Launches "European SME Startup Pack", Making Accio Sourcing Expert Free — PR Newswire — 2026-11-19 — https://www.prnewswire.com/news-releases/alibabacom-launches-european-sme-startup-pack-making-accio-sourcing-expert-free-302944448.html
73. From Tokens to AI-Powered Shopping: How JD.com Brings AI into Singles' Day 2026 — JD Corporate Blog — 2026-11-12 — https://jdcorporateblog.com/from-tokens-to-ai-powered-shopping-how-jd-com-brings-ai-into-singles-day-2026/
74. JD.com Launches JoyAI Beta: A Personal AI Agent That Turns Everyday Requests into Action — JD Corporate Blog — 2026-12-07 — https://jdcorporateblog.com/jd-com-launches-joyai-beta-a-personal-ai-agent-that-turns-everyday-requests-into-action/
75. JD.com Q1 2026 Earnings Results & Call Transcript — MarketBeat — 2026-05-12 (검색 요약) — https://www.marketbeat.com/earnings/reports/2026-5-12-jdcom-inc-stock/
76. Meituan Q1 FY2026 Earnings Call Transcript — ROIC AI — 2026-06-01 (검색 요약) — https://www.roic.ai/quote/HKEX-83690/transcripts/2026-year/1-quarter
77. 美团 2025 企业社会责任报告 — 美团 — 2026 (검색 요약, 본문 미열람) — https://s3plus.meituan.net/v1/mss_f5ecef526b384cbaa1117230d53b4bd6/smart/%E7%BE%8E%E5%9B%A22025%E5%B9%B4%E7%A4%BE%E4%BC%9A%E8%B4%A3%E4%BB%BB%E6%8A%A5%E5%91%8A_5bpptl.pdf
78. 楽天、エージェント型AIツール「Rakuten AI」を「楽天市場」のスマートフォンアプリに搭載 — 楽天グループ — 2026-01-05 — https://corp.rakuten.co.jp/news/press/2026/0105_02.html
79. 「楽天市場」AI活用最前線 - AIで"売れる店"と"楽しい買い物"をどう創る？ — TECH+(マイナビニュース) — 2026-07-09 — https://news.mynavi.jp/techplus/article/20260709-4678616/
80. Rakuten Travel Adds Car Rental Search and Booking to AI Agent — Rakuten Group — 2026-11-17 — https://global.rakuten.com/corp/news/press/2026/1117_01.html
81. Mercari Launches mercari0, Bringing New AI Services to Life — Mercari — 2026-12-02 — https://about.mercari.com/en/press/news/articles/20261202_mercari0/
82. ZOZOTOWN、商品選びを生成AIに相談できる新機能 — Impress AI Watch — 2026-12-02 — https://ai.watch.impress.co.jp/docs/news/2161175.html
83. ZOZOTOWN、検索結果のサムネイル画像をAIが自動で最適化 対象商品の検索経由の受注金額が3.89％向上 — 時事ドットコム(PR TIMES) — 2026-12-09 — https://www.jiji.com/jc/article?k=000000636.000096287&g=prt
84. イオン、ネット通販でAIエージェント導入 対話しながら商品購入 — 日本経済新聞 — 2026-10-22 — https://www.nikkei.com/article/DGXZQOUC226SR0S6A021C2000000/
85. 店長業務をサポートする人型AIアシスタント 生成AI搭載により業務マニュアルの音声検索が可能に — ファミリーマート — 2024-08-02 — https://www.family.co.jp/content/dam/family/company/news_releases/2024/20240802_newsrelease_01.pdf
86. 富士通とファミリーマート、「因果AI」を活用した脱炭素製品の購買行動分析・需要創出の実証実験を開始 — クラウド Watch — 2026-11-24 — https://cloud.watch.impress.co.jp/docs/news/2158226.html
87. AVITA and Lawson Open First "Experiential Flagship Store" Featuring Avatars and Generative AI in Osaka — AVITA — 2024-09-03 — https://avita.co.jp/en/news/hKmIBMdj
88. Lawson beta tests futuristic convenience store with KDDI — The Japan Times — 2025-06-23 (403, 검색 요약) — https://www.japantimes.co.jp/business/2025/06/23/companies/tech-lawson-store/
89. Sea and OpenAI Deepen Strategic Partnership to Drive AI Adoption and Innovation Across Southeast Asia and Brazil — Sea — 2026-06-22 — https://www.sea.com/news/406
90. Three in Four Southeast Asian ECommerce Sellers Require Additional Support in Their AI Adoption, Lazada Report Reveals — Lazada — 2025-04-08 — https://lazada-com.oss-ap-southeast-1.aliyuncs.com/218-press-release.pdf
91. Grab deploys agentic AI to empower merchants and driver partners — Grab Holdings — 2025-04-09 — https://investors.grab.com/news-and-events/news-details/2025/Grab-deploys-agentic-AI-to-empower-merchants-and-driver-partners-2025-KuA890N398/
92. Meta brings personal AI agent Muse to Singapore — Marketing-Interactive — 2026-10-28 — https://www.marketing-interactive.com/meta-brings-personal-ai-agent-muse-to-singapore
93. 7-Eleven Japan × Telexistence 'Astra' 보도자료 — セブン-イレブン・ジャパン — 2025-09 (검색 요약, 본문 미열람) — https://www.sej.co.jp/var/rev0/0009/0280/12592919122.pdf
94. UNIQLO IQ — I&CO — 날짜 미확인 (검색 요약) — https://iandco.com/ja/work/uniqlo-iq
95. 이마트 장보기, 챗GPT서 한다…신세계-오픈AI 손 잡아 — 지디넷코리아 — 2026-04-06 (검색 요약) — https://zdnet.co.kr/view/?no=20260406150706
