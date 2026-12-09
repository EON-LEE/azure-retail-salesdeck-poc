# 6. 에이전틱 커머스 & 기타 플레이어 (한국 시장 포함)

> 조사일: 2026-12-09 · 범위: 소비자 AI 쇼핑 에이전트(OpenAI·Google·Microsoft·Amazon·Perplexity·Meta·Anthropic), 프로토콜(ACP·UCP·AP2·A2A·MCP·WebMCP·Web Bot Auth·APP), 결제 레일과 에이전트 신뢰(Visa·Mastercard·PayPal·Stripe·Adyen·Klarna), Black Friday/Cyber Week 2026 데이터, "에이전트 레디" 체크리스트와 Azure 매핑, 커머스 플랫폼(Salesforce·Shopify·Adobe·Cafe24), 글로벌·한국 리테일러 자체 AI
>
> 방법과 한계: 공식 발표·문서·법원 문서를 우선했다. 원문 열람에 실패해 검색 요약으로만 확인한 항목은 **(검색 요약)**, 2차 보도는 **(2차)**로 표기했다. 조사 도중 팀 공용 WebSearch 한도가 소진돼 일부 글로벌 리테일러와 SAP·commercetools·BigCommerce·VTEX·Oracle·NVIDIA는 다시 검증하지 못했다. 이 항목들은 「미확인·주의 사항」에 따로 모았다.

## 핵심 요약

1. **OpenAI는 ChatGPT 안에서 결제하는 방식을 접고, 개인 에이전트와 월렛 중심으로 방향을 바꿨다.** ACP 기반 Instant Checkout(2025-09 출시)은 2026-03-25 단독 기능으로서 우선순위가 내려갔다. 이후 ACP는 상품 피드와 프로모션 같은 디스커버리 쪽으로 확장됐고, 결제는 머천트 앱이나 자사 사이트에서 이뤄진다[3][4]. 대신 개인 에이전트 **dots**(2026-09-29)와 **ChatGPT Wallet**(2026-11-13)이 나왔다. Wallet은 미국 Pro 사용자 대상이며, 구매마다 생체 인증으로 승인하고 결제는 네트워크 토큰으로 처리한다[1][2].
2. **한국에도 들어왔다.** OpenAI는 2026-12-03 올리브영·무신사·NOL·G마켓·컬리·요기요·교보문고·하나투어 8개사와 dots 쇼핑 연동을 발표했다. 상품 탐색·비교·장바구니 담기까지 지원하고, **최종 결제는 사용자가 각 플랫폼에서 직접** 한다[8].
3. **Google UCP가 여러 진영이 쓰는 표준으로 자리 잡고 있다.** 2026-01-11 발표됐고 Shopify·Etsy·Wayfair·Target·Walmart가 공동 개발했다. Visa·Mastercard·Stripe·Adyen·Best Buy·Home Depot·Zalando 등 20여 곳이 지지하며, A2A·AP2·MCP와 호환된다[9]. 2026-09 기준 "수십만 개 브랜드·리테일러"가 직접 체크아웃을 쓰고 있다[10]. Visa ICC, PayPal Agent Ready, Stripe, Salesforce도 UCP를 지원한다[31][28][26][43].
4. **Microsoft는 Copilot Checkout과 Brand Agents를 내놨다.** Copilot Checkout은 2026-01-08 출시됐고 ACP를 채택했으며 PayPal·Stripe·Shopify가 파트너다. Brand Agents는 Shopify 머천트용이며 Clarity를 기반으로 한다[11]. Ignite 2026에서는 **Web IQ Commerce**(400억 건 이상 리스팅의 구조화 상품 데이터, private preview)를 발표했다[13]. Clarity의 BFCM 2026 분석에서 Copilot 에이전트 세션은 주요 에이전트 가운데 상호작용률(61.02%)과 구매율(0.90%)이 가장 높았다[14].
5. **Cyber Week 2026은 Salesforce가 "첫 에이전틱 홀리데이"로 규정했다.** 글로벌 온라인 매출 $352.4B(+4.7%), AI·에이전트가 영향을 준 매출 $77.5B(약 4분의 1), AI 레퍼럴 트래픽 +93%를 기록했다. 비인간 트래픽이 브랜드 사이트 방문의 약 3분의 1을 차지했고, 자사 쇼퍼 에이전트를 운영한 브랜드는 매출이 69% 더 빠르게 늘었다[18]. 반면 에이전트 세션 가운데 구매가 감지된 비율은 약 1/500에 그쳤다[14]. 트래픽은 폭증하는데 전환 경로는 아직 미성숙하다는 뜻이다.
6. **결제 레일은 토큰, 위임·의도 증명, 에이전트 식별로 모이고 있다.** 관련 오퍼링은 Visa TAP와 Intelligent Commerce Connect(pilot)[31][33], Mastercard Agent Pay·Agent Connect[35]–[37], Stripe SPT·MPP·Link agent wallet[26], PayPal Agent Ready·WebMCP[28][30], Adyen Agentic+Klarna[39]다. **한국 카드사 6곳(KB국민·삼성·신한·카카오뱅크·하나·현대)이 Visa Agentic Ready에 참여**했다(2026-04-30)[34].
7. **봇 관리의 기준이 "좋은 봇과 나쁜 봇"에서 "검증된 에이전트와 미검증 에이전트"로 바뀌고 있다.** Cloudflare는 Web Bot Auth와 KYA를, Akamai는 signed와 signaled의 구분을 내세운다[40][41]. Azure Front Door Premium WAF에는 **AI bot ruleset(preview)**이 나왔다. 학습 크롤러·AI 검색·AI 인터랙티브 에이전트·미검증 에이전트의 4개 범주로 나누고, 운영사 단위로 예외를 걸 수 있다[16]. 다만 Front Door가 Web Bot Auth 서명 검증을 지원하는지는 확인되지 않았다.
8. **커머스 플랫폼은 자사몰 쇼퍼 에이전트와 외부 AI 채널 신디케이션을 함께 추진한다.** Salesforce는 Agentforce Commerce(2026-06-24)에서 Shopper·Buyer·Merchant Agent를 GA로 냈고 ChatGPT 연동도 7월에 GA가 됐다[42]. Shopify는 Agentic Storefronts(ChatGPT·Copilot·Perplexity)와 Catalog·Checkout MCP를 제공한다[44]. Adobe는 LLM Optimizer와 Brand Concierge를 내놨다[45].
9. **한국 시장은 자체 에이전트, 선택적 개방, 외부 에이전트 통제가 동시에 진행된다.**
   - 네이버: 쇼핑 AI 에이전트 베타(2026-02-26)[47]
   - 카카오: ChatGPT in 카카오톡, Kanana, PlayMCP, 선물하기 에이전트 커머스 실험[48][49]
   - 쿠팡: **외부 AI 에이전트는 사전 서면 승인을 받도록 의무화**(2026-12-04 시행, 검색 요약)[51]
   - 올리브영: '올영 티키'[55]
   - 무신사: ChatGPT 앱[56]
   - 홈쇼핑 AI 쇼호스트: 현대 AI-REAL, 롯데 루시[60][59]
   - Azure 기반으로 확인된 사례는 **현대백화점 HEYDI(Azure OpenAI)**다[62].
10. **Amazon은 여전히 닫힌 구조다.** Rufus는 2026-05-13 'Alexa for Shopping'으로 이름이 바뀌었고, Buy for Me 대상 상품은 50만 개를 넘었다[21]. Perplexity Comet 소송에서는 2026-08-04 항소심이 가처분을 취소했고, 2026-11-30 지방법원이 Perplexity의 기각 신청을 일부 받아들이고 일부 기각했다[22][23].

---

## 1. 소비자 AI 쇼핑 에이전트와 프로토콜 지형 (2026-12 기준)

### 1.1 플레이어별 현황

| 플레이어 | 주요 오퍼링 | 프로토콜·표준 | 상태·날짜 | 출처 |
|---|---|---|---|---|
| **OpenAI** | ChatGPT 쇼핑(탐색, 비교, 이미지 기반 유사상품 검색, 대화형 필터), 머천트 앱(Walmart Sparky 등), 개인 에이전트 **dots**(자체 클라우드 PC·브라우저에서 백그라운드 작업), **ChatGPT Wallet**(에이전트가 실제 카드번호 없이 결제) | ACP(디스커버리용 피드·프로모션으로 확장, Salesforce·Stripe 같은 제3자 경로 포함), Wallet 문서에 Web Bot Auth와 WebMCP 언급 | Instant Checkout 2025-09 출시, **2026-03-25 단독 기능 우선순위 하향**("did not offer the level of flexibility"). dots는 2026-09-29 Pro·Business Premium, 2026-12 초 Plus로 확대(국내는 12-03부터 순차). Wallet은 2026-11-13, 미국 Pro·만 18세 이상·미국 발행 카드 | [1][2][3][4][8] |
| **Google** | AI Mode·Gemini 네이티브 체크아웃(Google Pay, PayPal 예정, 리테일러가 판매 주체), **Business Agent**(브랜드 보이스로 답하는 가상 판매원), Merchant Center 대화형 속성, Direct Offers(AI Mode 독점 할인 광고 파일럿) | **UCP**(A2A·AP2·MCP 호환), AP2 | 2026-01-11 발표(미국 적격 리테일러). 2026-09-16 "수십만 브랜드" 직접 체크아웃, 카트 이전 지원, 미국 단계적 확대 후 호주·캐나다는 2027년 초. Business Agent는 YouTube 광고 베타(미국). 2026-11 캐나다 일부 머천트(lululemon 등) 롤아웃 (검색 요약) | [9][10] |
| **Microsoft** | **Copilot Checkout**(대화 안에서 결제, 머천트가 판매 주체), **Brand Agents**(자사몰 브랜드 보이스 에이전트, Shopify, Clarity 대시보드), **Web IQ Commerce**(AI 쇼핑 에이전트용 구조화 상품 데이터, 400억 건 이상 리스팅), Clarity Agentic Analytics | ACP 채택(머천트 온보딩), PayPal·Stripe·Shopify | Checkout은 2026-01-08 미국 Copilot.com에서 시작해 Bing·MSN·Edge로 확대 예정. 2026-04 카탈로그 50만 개 이상 머천트, 미국 모바일 앱으로 확대(검색 요약). Web IQ Commerce는 2026-11 private preview | [11][12][13][15] |
| **Amazon** | **Alexa for Shopping**(구 Rufus, 2026-05-13 개명), Buy for Me(외부 브랜드 사이트 대리 구매, 대상 상품 6.5만 → 50만 개 이상), Auto-buy, Lens Live, Help Me Decide | 자체 생태계(외부 프로토콜 채택은 확인 안 됨) | Rufus 사용 고객 2.5억 명 이상(2025), 사용 시 구매 전환 가능성 60% 이상 상승(회사 발표). 외부 에이전트에는 소송으로 대응(아래 Perplexity 참고) | [21][70] |
| **Perplexity** | Comet(브라우저 에이전트), Instant Buy(PayPal) | PayPal | Instant Buy는 2025-11(YouTube 출처만 확인). **Amazon v. Perplexity**: 2026-03 1심 가처분(Comet의 Amazon 쇼핑 금지, 검색 요약), 2026-08-04 제9순회항소법원이 가처분 취소·환송, 2026-11-30 기각 신청 일부 인용·일부 기각 | [22][23][24] |
| **Meta** | **Muse** 개인 에이전트(WhatsApp 등 Meta 앱에서 쇼핑), Facebook 광고 안 네이티브 체크아웃(Stripe 제휴) | Shopify·Stripe 제휴(2차) | 2026-09 출시, 초기 미국 한정. Amazon이 Muse의 쇼핑을 차단했다는 보도(2차). BFCM 기간 Meta 에이전트 세션 +60%(Clarity) | [25][26][14][18] |
| **Anthropic** | Claude 기반 에이전트 쇼핑 트래픽, MCP 표준 창시 | MCP | Clarity BFCM 분석에서 구매율 0.71%(Copilot 다음으로 높음), 세션 2,074 → 7,519 | [14] |

### 1.2 프로토콜·표준 한눈에 보기

| 표준 | 주도 | 레이어(역할) | 2026 상태 | 출처 |
|---|---|---|---|---|
| **ACP** (Agentic Commerce Protocol) | OpenAI + Stripe | 상품 피드와 체크아웃 세션 | ChatGPT는 2026-03 디스커버리 중심으로 전환. ACP 통합 리테일러는 Target·Sephora·Nordstrom·Lowe's·Best Buy·Home Depot·Wayfair. Copilot Checkout도 채택. PayPal은 2025-10 ACP 참여 발표 | [3][4][5][6][11] |
| **UCP** (Universal Commerce Protocol) | Google 주도, 리테일러·플랫폼 공동 개발 | 디스커버리, 구매, 사후 지원 전 구간 | 운영 중(미국). Merchant Center UCP 통합 허브에서 카트 이전과 체크아웃 테스트 지원 | [9][10] |
| **AP2** (Agent Payments Protocol) | Google | 에이전트 결제의 신뢰·인가 | UCP와 호환된다고 명시. 세부 사양은 이번 조사에서 재확인하지 못함 | [9] |
| **A2A** | (Google 시작) | 에이전트 간 통신 | UCP와 호환 | [9] |
| **MCP** | Anthropic 시작, 업계 공용 | 에이전트와 도구·데이터 연결 | Azure APIM에서 REST를 MCP로 노출(GA), Shopify Catalog·Checkout MCP, 카카오 PlayMCP(2025-08, 국내 최초), 무신사 MCP 기반 기술 | [17][44][48][56] |
| **WebMCP** | 제안 단계의 웹 표준. Google·Microsoft·OpenAI가 지원한다고 언급됨 | 웹사이트가 에이전트에게 구조화된 도구를 노출 | Chrome·Edge·ChatGPT 내장 브라우저가 예시로 언급됨. PayPal Store Sync에서 테스트 중(2026-09-16) | [30][2] |
| **Web Bot Auth** | (Cloudflare 등) | 에이전트 HTTP 요청에 암호 서명 | ChatGPT Wallet이 사이트 접근용 서명 요청으로 언급. KYA는 서명 위에 신원 맥락을 더하는 별도 층 | [2][40][41] |
| **Visa TAP** (Trusted Agent Protocol) | Visa | 에이전트 신원과 의도 신호 | Intelligent Commerce Connect(pilot)가 TAP·MPP·ACP·UCP 지원. B2B 인보이스 결제 pilot(2026-10) | [31][32][33] |
| **Mastercard Agent Pay** | Mastercard | 에이전틱 토큰과 검증 | Agent Pay for Machines(2026-06), Agent Connect(2026-09), 신뢰·인텔리전스 서비스(2026-09) | [35][36][37] |
| **MPP** (Machine Payments Protocol) | Stripe + Tempo | 머신 간 소액·반복 결제(스테이블코인과 법정화폐) | 사용 가능(Sessions 2026) | [26] |
| **APP** (Agentic Product Protocol) | Klarna | AI용 상품 피드 표준 | 2025-12-15 발표: 상품 1억 개 이상, 가격 4억 건, 12개 시장 | [38] |

**해석:** 지형은 네 층으로 나뉜다. ① 디스커버리·피드 층(ACP 피드, UCP, Merchant Center, APP, Shopify Catalog, Web IQ Commerce), ② 행동 층(MCP, WebMCP, 체크아웃 API), ③ 신원·신뢰 층(Web Bot Auth, KYA, TAP, Agent Pay), ④ 결제 토큰 층(SPT, 네트워크 토큰, Wallet)이다. 리테일러는 하나만 고를 수 없고 **여러 프로토콜을 동시에 지원**해야 한다. PSP와 플랫폼이 "한 번 연결로 여러 채널"을 파는 이유가 여기에 있다(PayPal Store Sync·Agent Ready, Visa ICC, Stripe Agentic Commerce Suite, Shopify Agentic Storefronts)[28][29][31][26][44].

---

## 2. 결제 레일, 에이전트 신뢰, 트래픽 관리

| 플레이어 | 2026 주요 발표 | 상태 | 출처 |
|---|---|---|---|
| **Visa** | Intelligent Commerce Connect: Visa Acceptance Platform 단일 연동으로 결제 개시·토큰화·지출 통제·인증 제공. 네트워크·프로토콜·토큰 금고에 중립적인 "on-ramp"이며 Visa 외 카드도 지원. 지원 프로토콜은 TAP·MPP·ACP·UCP | Pilot. 파트너는 Aldar·**AWS**·Diddo·Highnote·Mesh·Payabli·Sumvin(페이지 날짜 표기 04/09/2026) | [31] |
| Visa | BILL·Billtrust와 AI 에이전트 B2B 인보이스 결제 라이브 파일럿. 에이전트는 TAP로 등록 | Pilot (2026-10) | [32][33] |
| Visa | **Visa Agentic Ready** 아태 출범. 발급사가 통제된 환경에서 에이전트 주도 거래를 검증. 한국 6개사 참여 | 운영 중 (2026-04-30) | [34] |
| **Mastercard** | Agent Pay for Machines(고빈도·저지연 머신 결제, 카드와 스테이블코인) | 발표 (2026-06-10) | [35] |
| Mastercard | Agent Connect와 Agent Suite for Merchants(AI 쇼핑 노출, Agent Pay 수용 준비) | 발표 (2026-09-09) | [36] |
| Mastercard | 신뢰·인텔리전스 서비스(에이전트 개입 여부와 위임 범위를 발급사·머천트에 제공, Skyfire와 에이전트 신원 협업) | 발표 (2026-09-30) | [37] |
| **Stripe** | Agentic Commerce Suite(카탈로그 업로드, 에이전트 접근 관리), **SPT**(카드·Klarna·Affirm), MPP, Link agent wallet, Issuing for agents(preview), **Radar 봇 남용 방지**(합법 에이전트와 사기 구분, preview), Meta 광고 안 네이티브 체크아웃 제휴, Google UCP 구매 "곧" 지원 | 대부분 사용 가능, 일부 preview (Sessions 2026-04-29) | [26][27] |
| **PayPal** | ChatGPT용 ACP 참여(2025-10-28), **Agent Ready**(ACP 경로로 ChatGPT, UCP 경로로 Google AI Mode·Gemini), **Store Sync**(카탈로그를 AI 채널에 노출), **WebMCP**(상품 탐색·카트·체크아웃 개시 후 PayPal로 승인 인계. 샌드박스 기준 추론 비용 약 4.6배 절감, 약 2배 빠름, 30여 단계를 구조화 호출 3회로 축소. 방향성 지표) | Agent Ready·Store Sync는 문서화되어 있으나 GA 여부 미표기. WebMCP는 Store Sync 머천트 대상 선택 기능 | [6][28][29][30] |
| **Adyen + Klarna** | Adyen Agentic 체크아웃에서 Klarna 사용 가능. 카드 외 첫 결제수단이며 기존 Adyen·Klarna 머천트는 추가 연동 불필요 | 발표 (2026-11-20) | [39] |
| **Klarna** | Agentic Product Protocol(상품 1억 개 이상 실시간 피드) | 발표 (2025-12-15) | [38] |
| **OpenAI** | ChatGPT Wallet 파트너: Amex·Chase·Mastercard·Visa(네트워크·발급사), Adyen·Checkout.com·Stripe(결제), Forter·Riskified·Sardine·Signifyd(사기 방지) | 미국 롤아웃 (2026-11-13) | [2] |

### 2.1 봇과 에이전트 트래픽 관리 ("Know Your Agent")

- **Cloudflare:** Web Bot Auth는 요청의 암호 서명과 출처를 검증하고, KYA는 에이전트·운영자·대리하는 사용자의 신원 맥락을 더한다. 두 단계를 분리해 구매 에이전트의 입장 여부를 결정하라는 것이 2026 쇼핑시즌 권고다[40].
- **Akamai:** "signal verified"와 "signed" 두 검증 단계를 엣지 보안 판단에 쓴다. KYA는 서명 검증을 보완할 뿐 대체하지 않는다(2026-12)[41].
- **Azure Front Door Premium WAF AI bot ruleset (preview):** `Microsoft_AIBotRuleSet_1.0`에 4개 규칙이 있다. 800101 AI training, 800102 AI search, 800103 AI Interactive agents, 800104 미검증 AI 에이전트다. 기본 동작은 Log이고 Allow·Block·JS challenge·CAPTCHA·Redirect를 고를 수 있다. 800101~800103은 운영사 검증을 거친다. `AIProvider` 매치 변수로 OpenAI·Google 같은 운영사 단위 예외를 만들 수 있다. WAF 로그의 `provider_s` 필드에는 OpenAI·Google·Anthropic·Amazon·Meta·Perplexity가 기록되고 WAF insights 대시보드도 제공된다(문서 갱신 2026-11-29)[16]. **Web Bot Auth 서명 검증을 지원한다는 문서는 확인되지 않았다.**
- **Microsoft Clarity:** CDN 연동 서버 로그로 봇 활동을 측정한다[69]. **Agent Activity 대시보드**(2026-11-04, 전 세계 제공)는 Google·OpenAI·Anthropic 에이전트가 검색·폼 제출·로그인·체크아웃 같은 행동을 어디까지 했는지, 어디서 막혔는지를 보여준다. 시뮬레이션 평가는 커머스·여행 분야를 지원한다[15].
- **Stripe Radar 봇 남용 방지(preview):** 결제 단계에서 합법 에이전트와 사기를 구분한다[26].

### 2.2 한국

- Visa Agentic Ready에 KB국민카드·삼성카드·신한카드·카카오뱅크·하나카드·현대카드가 참여했다. 토큰화, 신원 인증, 리스크 관리 기반으로 에이전트 결제를 사전 검증한다[34].
- 동의와 사고 책임 같은 국내 제도 공백 논의가 보도됐다(검색 요약)[67][68]. 상세한 규제 분석은 7번 영역에서 다룬다.

---

## 3. Black Friday / Cyber Week 2026 에이전틱 데이터

| 출처 | 지표 | 값 |
|---|---|---|
| Salesforce (2026-12-03, 실측) [18] | 글로벌 / 미국 온라인 매출 | $352.4B(+4.7%) / $83.5B(+4.8%) |
| 〃 | AI·에이전트 영향 매출 | **$77.5B(온라인 지출의 약 4분의 1)**. 사전 전망은 $75.8B였다[19] |
| 〃 | AI 도구에서 쇼핑을 시작한 비율 / 개인 에이전트 사용 경험 | 5명 중 1명 / 31%(Meta Muse, OpenAI Dots 예시) |
| 〃 | AI 레퍼럴 트래픽 / 비인간 트래픽 비중 | +93% / 브랜드 사이트 방문의 약 3분의 1 |
| 〃 | 쇼퍼 에이전트를 운영하는 리테일러 | 3곳 중 1곳 |
| 〃 | 에이전트 운영 브랜드의 성과 | 매출 성장 69% 더 빠름. 에이전트와 상호작용한 고객의 주문당 지출 +54% |
| 〃 | 서비스 | Service Cloud가 주문·반품·교환 관련 통화 3,000만 건 이상 처리(+57%). Kogan은 문의의 약 절반을 Agentforce가 처리 |
| Microsoft Clarity (2026-12-03) [14] | 표본 | 커머스 프로젝트 979개(도메인 1,047개), 2026-11-18~30 |
| 〃 | 추수감사절 주간 증가율 | 에이전트 세션 +23%, 사람 세션 +16% |
| 〃 | 상호작용률(카트·체크아웃 등 1회 이상 행동) | Copilot 61.02%, Meta 50.75%, OpenAI 46.82%, Google 44.54%, Anthropic 39.01% |
| 〃 | 구매 감지율 | Copilot 0.90%, Anthropic 0.71%, Meta 0.20%, OpenAI 0.17%, Google 0.09%. 전체 약 1/500(사람 개입 세션 포함 가능) |
| Adobe (2026-12) [20] | 미국 리테일 사이트 AI 레퍼럴 트래픽 | Cyber Monday까지 전년 대비 +91% (검색 요약, PDF 원문 판독 불가) |
| Salesforce (2025 홀리데이, 2026-06 인용) [42] | AI 영향 매출 / AI 레퍼럴 전환율 | 글로벌 온라인 매출의 20%($262B) / 소셜 대비 8배 |
| Adobe (2026-04-20) [45] | 미국 리테일 AI 트래픽 | 2026-03 전년 대비 +269% |

**시사점:** "트래픽은 크게 늘었지만(약 +90%) 에이전트 세션의 구매율은 낮다(약 0.2%)." 이 간극이 바로 Azure 데모가 들어갈 자리다. 상품 데이터 구조화, MCP·체크아웃 API, 에이전트 식별과 정책, 측정이 모두 이 간극을 줄이는 수단이다. 자사 쇼퍼 에이전트의 효과(+54% AOV, 69% 빠른 성장)는 "자사몰 에이전트" 데모의 ROI 근거로 쓸 수 있다. 단 모두 벤더가 집계한 수치이므로 7번 영역과 교차 검증이 필요하다.

---

## 4. "에이전트 레디 리테일러" 체크리스트와 Azure 매핑

| # | 체크 항목 | 근거·레퍼런스 | Azure 매핑(상태) | 비고 |
|---|---|---|---|---|
| 1 | **AI 채널용 상품 피드** (ACP 피드, UCP/Merchant Center, Copilot 카탈로그, Klarna APP) | ChatGPT 디스커버리 전환[3][4], UCP[9], Copilot 50만 개 이상 머천트[12], APP[38] | Fabric(OneLake) 또는 Data Factory 피드 파이프라인, Azure OpenAI(Foundry) 속성 보강, APIM 피드 엔드포인트 (**추정**) | 채널별 스키마 변환이 필요하다 |
| 2 | **대화형 속성** (FAQ, 호환 액세서리, 대체재, 사이즈·용도) | Google 신규 속성[9], lululemon 테스트에서 AI Mode 추천의 50%에 노출[10]. 피드 모범사례 적용 시 전환 +5%[10] | Foundry 모델로 PDP 배치 생성, 사람 검수, Azure AI Search 인덱스 (**추정**) | 표시광고법·라벨링 준수 검수 필요(B 영역) |
| 3 | **카탈로그·재고·가격 조회 MCP 서버** | Shopify Catalog(MCP/REST)[44], 무신사 MCP 기반 기술[56], 카카오 PlayMCP[48] | **APIM "Expose REST API as MCP server"(GA)**[17], Azure Functions·Container Apps 커스텀 MCP 서버 (**추정**, 상태는 1번 영역에서 확인) | 기존 커머스 API를 재사용할 수 있다 |
| 4 | **장바구니·체크아웃 API** (ACP·UCP 체크아웃 세션, 카트 이전) | ACP 가이드[5], UCP 카트 이전[10], Shopify Checkout Kit·Checkout MCP[44] | APIM과 Functions·Container Apps로 ACP·UCP 엔드포인트 구현, 기존 커머스 엔진(D365 Commerce·SFCC 등) 연동 (**추정**) | 리테일러가 판매 주체(MoR) 지위를 유지하는 구조 |
| 5 | **에이전트 결제 수용** (위임 토큰, 에이전틱 토큰) | Stripe SPT[26], PayPal Agent Ready[28], Visa ICC[31], Mastercard Agent Pay[36], ChatGPT Wallet 토큰[2] | PSP 연동(Azure는 결제 자체를 제공하지 않음), Key Vault, APIM 정책 (**추정**) | 국내는 PG·카드사 제도 이슈가 있다[67] |
| 6 | **에이전트 식별·검증** (Web Bot Auth, KYA) | ChatGPT Wallet의 서명 요청[2], Cloudflare·Akamai[40][41] | **Front Door Premium WAF AI bot ruleset(preview)**: 운영사 검증과 AIProvider 예외[16]. HTTP 서명 검증은 APIM 정책이나 Functions로 직접 구현 (**추정**) | Front Door의 Web Bot Auth 지원은 **미확인** |
| 7 | **에이전트 접근 정책** (허용, 챌린지, 차단, 약관) | 쿠팡 사전 승인 의무화[51], Amazon v. Perplexity[22][23] | WAF 규칙(Allow·JS challenge·CAPTCHA), robots.txt, 파트너 전용 APIM 구독·OAuth (**추정**) | 약관과 기술 통제를 일치시켜야 한다 |
| 8 | **에이전트 친화 웹 체크아웃** (WebMCP) | PayPal WebMCP[30], ChatGPT Wallet의 WebMCP 도구 언급[2] | App Service·Static Web Apps 프런트에 WebMCP 도구 선언 (**추정**, 표준이 제안 단계) | 화면 조작 대비 비용·속도 이점(방향성 지표) |
| 9 | **자사 쇼퍼(브랜드) 에이전트** | 에이전트 상호작용 시 AOV +54%[18], Brand Agents 전환율 3배[11], Agentforce Shopper Agent GA[42] | **Foundry Agent Service(GA)**[13], Azure AI Search, Azure OpenAI 모델, A2A 연동 (**A2A 상태는 1번 영역에서 확인**) | 한국어·다국어 지원이 중요하다(HEYDI[62]) |
| 10 | **타사 AI 서피스 안의 브랜드 존재** (ChatGPT 앱, Copilot Brand Agents, Google Business Agent, 카카오톡) | Walmart Sparky 앱[4], 무신사·카페24 ChatGPT 앱[56][54], Business Agent[9], 카카오 에이전트[48] | 채널 앱이 호출할 MCP 서버를 Azure에 호스팅 (**추정**) | 채널마다 정책과 심사가 다르다 |
| 11 | **에이전트 트래픽·전환 측정** | Clarity Agent Activity[15], BFCM 분석[14], WAF `provider_s`[16] | Clarity, Front Door WAF 로그와 Azure Monitor·Log Analytics, Fabric 대시보드 (**추정**) | 사람 개입 세션은 분리해 귀속해야 한다[14] |
| 12 | **에이전트 시뮬레이션 테스트** | Clarity 시뮬레이션 평가(커머스·여행)[15], Shopify SimGym[44] | Foundry 에이전트와 Playwright 기반 합성 쇼퍼 (**추정**) | 런칭 전 QA |
| 13 | **사람 승인·감사 기록 (HITL)** | ChatGPT Wallet의 구매별 생체 승인과 승인 기록[2] | Entra ID 인증, Logic Apps·Teams 승인, 감사 로그 (**추정**) | 국내 동의·책임 규정과 연결된다 |
| 14 | **사내 에이전트 거버넌스** (리테일러가 만든 에이전트의 ID와 MCP 통제) | Ignite 2026 발표 | Entra Agent ID(구성요소 preview), **MCP Firewall(preview)**, Agent 365의 MCP 거버넌스(preview, Azure AI Gateway 연동), 에이전틱 트래픽 수집(GA)[13] | 플랫폼 상세는 1번 영역 |
| 15 | **AI 에이전트용 상품 데이터 공급** (Microsoft 측) | Web IQ Commerce(400억 건 이상 리스팅, private preview)[13] | Web IQ Commerce | 리테일러용이 아니라 에이전트 빌더용 데이터 레이어다 |

---

## 5. 커머스 플랫폼의 에이전트 (2026)

| 플랫폼 | 오퍼링 | 외부 AI 채널·프로토콜 | 상태·날짜 | 출처 |
|---|---|---|---|---|
| **Salesforce** | **Agentforce Commerce**: Shopper Agent(자사몰에서 탐색부터 체크아웃·서비스까지), Buyer Agent(B2B, WhatsApp·SMS 구매), Merchant Agent(카탈로그·규칙·정렬을 자연어로 관리, 작업 시간 88% 단축), Agentic Commerce Search(Cimulate 인수 기반, 비 Salesforce 사이트에도 적용 가능), Storefront Next | ChatGPT 연동(Business Manager에서 카탈로그 동기화, 머천트가 판매 주체), Google Search·AI Mode·Gemini 연동(2026 여름), UCP 지원 발표 | Shopper·Buyer·Merchant Agent는 2026-06-24 GA, Agentic Commerce Search와 ChatGPT 연동은 2026-07 GA. 고객은 PacSun(OpenAI 연동), Iceland Foods(Storefront Next pilot) | [42][43] |
| **Shopify** | **Agentic Storefronts**(한 번 입력한 상품 데이터를 ChatGPT·Copilot·Perplexity에 노출, 다른 채널 추가 예정), **Shopify Catalog**(전체 머천트 상품을 MCP 도구나 REST로 검색), Checkout Kit(웹·iOS·Android·RN), Checkout MCP, **Sidekick**(Pulse 인사이트, 앱·플로우 생성, ShopifyQL 리포트, 이미지·이메일 편집, 승인 기반 자금 이체), **SimGym**(AI 에이전트로 쇼핑 행동 시뮬레이션) | ChatGPT·Copilot·Perplexity. UCP 공동 개발사. Copilot Checkout과 Brand Agents의 Shopify 머천트 자동 적용 | Winter '26 Edition(2025-12 추정). Catalog 직접 피드는 일부 파트너에 "곧" 제공 | [44][9][11] |
| **Adobe** | **LLM Optimizer**(AI 디스커버리 노출 측정·개선) → **Brand Visibility**로 고도화, **Brand Concierge**(자사몰 대화형 쇼핑), Commerce 디스커버리 강화 | — | 2026-04-20 Summit 발표, Brand Visibility는 2026-08-03 GA 예정(실제 출시 미확인) | [45][46] |
| **Stripe** | Agentic Commerce Suite(카탈로그 업로드, 에이전트 접근 관리. 플랫폼 커넥티드 계정은 preview) | ACP 공동 개발, UCP(Google) 구매 "곧", Meta | 2026-04-29 | [26] |
| **PayPal** | Store Sync와 Agent Ready(한 번 연결로 여러 AI 채널) | ACP, UCP, WebMCP | 2025-10 ~ 2026-09 | [28][29][30] |
| **Cafe24 (한국)** | 국내 기업 최초로 'Apps in ChatGPT'에 앱 출시 | OpenAI Apps | 2026-02-23 (검색 요약, 본문은 CAPTCHA로 열람 실패) | [54] |
| SAP · commercetools · BigCommerce · VTEX · Oracle · NVIDIA retail blueprints | — | — | **이번 조사에서 확인 못함**(검색 한도 소진). 「미확인·주의 사항」 참고 | — |

---

## 6. 글로벌 리테일러 자체 AI와 에이전트 (이번 조사에서 검증한 범위)

| 리테일러 | 국가 | 기능 | 영역 | 벤더·클라우드 | 날짜 | 출처 |
|---|---|---|---|---|---|---|
| **Walmart** | US | OpenAI와 제휴해 ChatGPT Instant Checkout 참여, Sparky 언급, ChatGPT Enterprise 도입과 OpenAI 자격증 프로그램. 카탈로그 보강으로 패션 생산 리드타임 최대 18주 단축, 고객 상담 해결 시간 최대 40% 단축 | H·C·I | OpenAI | 2025-10-14 | [7] |
| Walmart | US | **ChatGPT 안 Walmart 앱(Sparky 기반)**: 계정 연동, 로열티, Walmart 자체 결제 | H·C | OpenAI(채널) | 2026-03-25 | [4] |
| Target · Sephora · Nordstrom · Lowe's · Best Buy · The Home Depot · Wayfair | US | ChatGPT ACP 통합(피드·디스커버리) | H | OpenAI(ACP) | 2026-03 | [3][4] |
| Shopify · Etsy · Wayfair · Target · Walmart | US | UCP 공동 개발 | H | Google | 2026-01-11 | [9] |
| Best Buy · Macy's · The Home Depot · Flipkart · Zalando 등 | US·IN·EU | UCP 지지(endorse) | H | Google | 2026-01-11 | [9] |
| Lowe's · Michael's · Poshmark · Reebok | US | Google **Business Agent** 런칭 파트너 | C·H | Google | 2026-01 | [9] |
| Tapestry (Coach, Kate Spade) | US | UCP 체크아웃으로 Search·AI Mode·Gemini에서 판매 | H | Google | 2026-09 | [10] |
| lululemon | US·CA | 대화형 속성 테스트(관련 AI Mode 추천의 50%에 노출) | B·H | Google | 2026-09 | [10] |
| Petco · e.l.f. · Samsonite · Rugs USA | US | AI Mode Direct Offers 파일럿 | G | Google | 2026-01 | [9] |
| Urban Outfitters · Anthropologie · Ashley · Etsy 셀러 | US | Copilot Checkout 런칭 머천트 | H | Microsoft, PayPal·Stripe | 2026-01-08 | [11] |
| Alexander Del Rossa | US | Brand Agents 도입, 에이전트 지원 세션 전환율 3배 이상 | C | Microsoft(Clarity·Shopify) | 2026-01 | [11] |
| PacSun | US | Agentforce Commerce와 OpenAI 연동으로 ChatGPT 노출 | H | Salesforce·OpenAI | 2026-06 | [42] |
| Iceland Foods | UK | Storefront Next 파일럿 | C | Salesforce | 2026-06 | [42] |
| Kogan | AU | Agentforce가 문의의 약 절반 처리(Cyber Week) | D | Salesforce | 2026-12 | [18] |
| Amazon | US | Alexa for Shopping(구 Rufus), Buy for Me, Auto-buy, Lens Live, Help Me Decide, Hear the Highlights | C·H | AWS(자체) | 2025-11, 개명 2026-05-13 | [21] |
| Klarna | SE | APP(상품 피드 표준), Adyen Agentic 결제수단 | H | — | 2025-12 / 2026-11 | [38][39] |

> Lowe's Mylow, Home Depot Magic Apron, IKEA, Zalando Assistant, H&M, Instacart, Kroger, Target·Sephora 자체 도구, Alibaba(Taobao·Accio), JD.com, Mercado Libre, Shein·Temu는 이번 조사에서 2026년 상태를 검증하지 못했다. 「미확인·주의 사항」을 참고한다.

---

## 7. 한국 시장

### 7.1 포털·플랫폼

| 기업 | 기능 | 영역 | 벤더·모델 | 날짜·상태 | 출처 |
|---|---|---|---|---|---|
| **네이버** | 네이버플러스 스토어 앱의 **쇼핑 AI 에이전트 베타**. 1.0 버전은 상품 요약·비교, 리뷰 분석, 개인 쇼핑 이력 기반 구매 팁, 대화형 세부 탐색을 제공한다. 처음엔 디지털·리빙·생활 카테고리였고 상반기 중 뷰티·식품으로 확대 예정이었다. 이후 실시간 트렌드, 연관 상품 추천, **장바구니 담기** 기능을 단계적으로 고도화할 계획이다 | C | **멀티 에이전트 구조**에서 자사·외부 모델 중 성능이 가장 좋은 것을 쓰고, 커머스 특화 LLM '쇼핑 인텔리전스'를 활용한다(HyperCLOVA X는 보도자료에 명시되지 않음) | 2026-02-26 베타 | [47] |
| **카카오** | ChatGPT in 카카오톡(OpenAI 공동 개발, GPT-5, 2025-10 출시 예정 발표). '카카오 에이전트'로 선물하기·카카오맵·예약하기·멜론을 앱 전환 없이 이용. **Kanana in 카카오톡**(온디바이스 Kanana Nano, 먼저 제안하는 AI). **PlayMCP**(2025-08, 국내 최초 MCP 플랫폼), PlayTools, 에이전틱 AI 빌더 | H·C | OpenAI와 자체 Kanana | 2025-09-23 발표 | [48] |
| 카카오 | 2026-04부터 **Kanana와 선물하기를 연동한 에이전트 커머스 실험**(채팅 안에서 추천부터 결제까지). 대표가 "하반기 카톡에서 AI가 결제까지"라고 발언. 친구 생일 알림과 선물 추천 | H | 자체 | 2026-02~05 보도 (검색 요약) | [49][50] |
| **쿠팡** | **AI 이용정책 개정**: 사전 서면 승인을 받았거나 쿠팡이 허용한 방식이 아니면 AI 에이전트·봇·크롤러로 접속하거나 이용할 수 없다. 회사는 기존 기준을 구체화한 것이며 고객정보 보호 조치라고 설명했다 | H(방어) | — | 2026-12-04 시행 (검색 요약) | [51][52] |
| **OpenAI × 국내 8개사** | dots로 올리브영(피부 상태별 추천), 무신사(가진 옷 사진 참고 추천), NOL, G마켓, 컬리, 요기요, 교보문고, 하나투어 상품을 탐색·비교하고 재고·배송·매장 수령 여부를 확인하며 장바구니에 담는다. **결제는 사용자가 각 플랫폼에서 직접** 한다. 이메일 발송 같은 중요 작업은 사용자 승인 필요 | H·C | OpenAI | 2026-12-03 순차 제공 | [8] |
| **카페24** | 'Apps in ChatGPT'에 국내 최초로 앱 출시 | H | OpenAI | 2026-02-23 (검색 요약) | [54] |

### 7.2 리테일러·버티컬

| 리테일러 | 기능 | 영역 | 벤더·클라우드 | 날짜·상태 | 출처 |
|---|---|---|---|---|---|
| **CJ올리브영** | **'올영 티키'**: 생성형 AI 뷰티 쇼핑 어시스턴트. 고민별 추천·비교, 사용법, **매장별 재고** 안내, 신조어 처리, 후속 질문 제안, **음성·사진·바코드 입력** | C | 미공개 | 2026-11-11 약 100만 명 대상 시범, 12월 정식 출시 예정 | [55] |
| 올리브영 | dots 쇼핑 파트너 | H | OpenAI | 2026-12-03 | [8] |
| **무신사** | **ChatGPT 안 무신사 앱**: TPO·날씨·계절·가격대·브랜드 취향·후기를 바탕으로 대화형 추천하고 무신사 스토어로 연결. 'AI 트렌드 큐레이션'(외부 트렌드 실시간 분석, 모자 카테고리부터). 자체 **MCP 기반 AI 기술**에 투자 | H·C·G | OpenAI(채널), 자체 MCP | 2026-06-09 | [56] |
| **에이블리** | AI 옷입기(사진 위 가상 착용), AI 스타일(콘셉트 이미지 생성), AI 채팅(사용자가 만드는 챗봇), 사이즈 추천 고도화 | C·A | 자체 추천 기술 | 2026-06 보도 | [56] |
| **지그재그(카카오스타일)** | 쇼핑 성향별 개인화 홈 화면, AI 스타일링 콘텐츠. 이미지 검색 '직잭렌즈'와 대화형 '지그봇'(검색 요약) | C | 미공개 | 2026-06 보도 | [56][57] |
| **신세계·이마트** | OpenAI와 AI 커머스 MOU(2026-04-06): 연내 이마트 앱에 AI 쇼핑 에이전트(쇼핑목록 추천, 매장 자동 주차 등록) 도입, 2027년 ChatGPT에서 추천부터 결제·배송까지 상용화, SSG닷컴 등으로 확대. 그러나 **2026-04-17 OpenAI와 협업 논의를 중단하고 Reflection AI와 리테일·데이터센터 협력을 추진**한다는 보도가 있다 | H·C | (OpenAI → Reflection AI, 보도) | **불확실** (검색 요약) | [53] |
| 이마트 | Microsoft 'Agenthon'에서 Copilot 기반 AI 에이전트 구축 경험 공유 | I | Microsoft | 2026-01 (검색 요약) | [65] |
| **현대백화점그룹** | **HEYDI(헤이디)**: 오프라인 매장 고객용 쇼핑 큐레이션 AI 어시스턴트(상황 인식형 추천, 다국어). 고객 만족도 4.51점, 월 사용량 약 9천 건에서 약 8만 건으로 9배 증가 | E·C | **Azure OpenAI** | 2026-03-26 Microsoft 발표 | [62] |
| 현대백화점그룹(현대퓨처넷) | 한국마이크로소프트와 업무협약. Microsoft AI Foundry·Azure AI로 그룹 AX와 리테일 AI 에이전트 개발 | C·I | Microsoft Azure | 2026-08 (검색 요약, 원문 410) | [63] |
| **현대홈쇼핑** | **'AI-REAL'**: 쇼호스트와 카메라 없이 AI가 목소리부터 화면까지 생성하는 업계 최초 100% AI 방송. 데이터홈쇼핑 채널 '현대홈쇼핑 플러스샵'에 적용하며 농·축·수산물로 시작해 가공식품·리빙으로 확대. 테스트 방송에서 **협력사 제반 비용 80% 이상 절감, 매출 목표 대비 120%** | A | 미공개 | 2026-11 도입 (월은 검색 요약 기준) | [60] |
| **롯데홈쇼핑** | 가상 쇼호스트 **루시**(루시톡라이브, 누적 주문 약 500억 원, 해당 시간대 주문이 다른 방송보다 50% 많음). 엘라이브의 음성 AI 'AI 미숙'(가전 주문 3배 이상). AI 하이라이트 숏폼 월 1,000건 이상(30배). ARS 주소봇(STT와 AI 검증). 협력사 챗봇 '모니'(월 1,500건 이상). 사내 챗봇(누적 2만 건 이상). 영상 검수 시간 약 1/10로 단축 | A·D·I | 미공개 | 2026-03-02 보도 | [59] |
| **롯데(롯데이노베이트)** | 롯데 VCM에서 AI 에이전트 10여 종 공개. 식품·유통 분야는 **가격 모니터링, 원물가·수요 예측, 리뷰 분석 기반 점포 경쟁력 진단**. 음성·모션 AI 비서도 포함. 이후 그룹웨어·ERP와 연계한 에이전틱 AI로 고도화 예정 | F·G | LLM·RAG·STT·TTS(벤더 미공개) | 2026-07-15 | [58] |
| 롯데면세점 | Microsoft 인더스트리 서밋에서 M365 Copilot·Copilot Studio 업무 혁신 사례 발표 예정 | I | Microsoft | 2026-09 (검색 요약) | [64] |
| **CJ온스타일** | 실시간 문의 AI 챗봇, AI 영상·숏폼 제작 자동화 | D·A | 미공개 | 2026 (검색 요약) | [61] |
| **11번가** | AI 판매자 지원 도구와 초개인화 계획(브로셔) | B·C | 미공개 | 2026 (검색 요약) | [66] |
| G마켓 · 컬리 · NOL · 요기요 · 교보문고 · 하나투어 | dots 쇼핑 파트너 | H | OpenAI | 2026-12-03 | [8] |
| GS리테일 · BGF리테일(CU) · SSG닷컴 · 롯데온 · 컬리 자체 AI | — | — | — | **이번 조사에서 확인 못함** | — |

### 7.3 한국 시장 해석

1. **포털과 메신저는 자체 에이전트를 만든다.** 네이버는 쇼핑 AI 에이전트, 카카오는 Kanana와 선물하기를 붙였다. 동시에 카카오는 OpenAI와 손잡고 PlayMCP로 외부 도구 생태계도 키운다[47][48].
2. **버티컬 플랫폼은 외부 에이전트 채널에 선택적으로 열고 있다.** 무신사와 카페24는 ChatGPT 앱을 냈고, 올리브영·컬리·G마켓 등은 dots 파트너가 됐다[56][54][8]. 다만 결제는 자사에 남겨둔다[8].
3. **최대 이커머스(쿠팡)는 외부 에이전트를 막는다**[51]. 미국 Amazon의 대응(Perplexity 소송, Muse 차단 보도)과 같은 패턴이다[22][25].
4. **결제 인프라는 준비 단계다.** 카드사는 Visa Agentic Ready로 검증 중이고[34], 국내 제도는 공백이라는 지적이 있다(검색 요약)[67].
5. **홈쇼핑과 라이브커머스는 AI 쇼호스트로 비용을 줄이고 매출을 늘린 실적이 가장 구체적인 분야다**[59][60].

→ 한국 고객용 Azure 메시지는 네 가지다. ① 자사 앱·매장용 쇼퍼 에이전트(HEYDI·올영 티키형). ② 선택한 외부 에이전트에게만 여는 "에이전트 레디 API·MCP 게이트웨이". ③ 쿠팡처럼 정책을 집행하는 에이전트 트래픽 통제. ④ AI 쇼호스트·콘텐츠.

---

## 유스케이스 카드

| 영역코드 | 유스케이스 | 레퍼런스(누가·무엇·언제·상태) | Azure 구현 스택(추정이면 '추정') | 데모 임팩트 | 출처URL |
|---|---|---|---|---|---|
| H | 외부 AI 어시스턴트용 상품 피드 신디케이션(ACP 피드) | OpenAI가 ACP를 디스커버리용으로 확장. Target·Sephora·Nordstrom·Lowe's·Best Buy·Home Depot·Wayfair 통합(2026-03, 운영 중) | Fabric·Data Factory 피드 파이프라인, Azure OpenAI 속성 보강, APIM 엔드포인트(추정) | 상 | https://www.retaildive.com/news/walmart-sparky-chatgpt-instant-checkout/815647/ |
| H | UCP 기반 네이티브 체크아웃 연동 | Google UCP 2026-01 발표, 2026-09 수십만 브랜드 직접 체크아웃(미국, 확대 중) | APIM, Functions·Container Apps UCP 엔드포인트, 기존 OMS 연동(추정) | 상 | https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/ |
| H | 어시스턴트 안 체크아웃(머천트가 판매 주체) | Microsoft Copilot Checkout 2026-01-08(미국, ACP, PayPal·Stripe·Shopify), 2026-04 50만 개 이상 머천트(검색 요약) | APIM과 Functions로 ACP 체크아웃 세션, PSP 샌드박스(추정) | 상 | https://about.ads.microsoft.com/en/blog/post/january-2026/conversations-that-convert-copilot-checkout-and-brand-agents |
| H | 리테일러 MCP 서버(카탈로그·재고·가격·장바구니) | Shopify Catalog·Checkout MCP(Winter '26), 무신사 MCP 기반 기술(2026-06), 카카오 PlayMCP(2025-08) | **APIM REST→MCP(GA)**, Functions·Container Apps(추정) | 상 | https://learn.microsoft.com/azure/api-management/export-rest-mcp-server |
| H | ChatGPT 안 리테일러 앱 | Walmart Sparky 앱(2026-03-25), 무신사 ChatGPT 앱(2026-06-09), 카페24(2026-02-23) | Azure 호스팅 MCP 서버, Foundry 모델, AI Search(추정) | 상 | https://www.srtimes.kr/news/articleView.html?idxno=204877 |
| H | 개인 에이전트 연동(장바구니까지, 결제는 자사) | OpenAI dots와 올리브영·무신사·G마켓·컬리 등 8개사(2026-12-03, 순차 제공) | 재고·배송·매장 수령 API를 MCP로 노출, APIM 파트너 인증(추정) | 상 | https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=01902406645674912 |
| H | 에이전트 위임 결제(토큰·월렛) | ChatGPT Wallet(2026-11-13, 미국 Pro), Stripe SPT(사용 가능), Visa ICC(pilot), Mastercard Agent Pay | PSP 연동, Key Vault, APIM 토큰 검증 정책(추정) | 중 | https://openai.com/index/introducing-chatgpt-wallet/ |
| H | AI 에이전트·봇 트래픽 분류와 차단·허용 | Azure Front Door AI bot ruleset(preview, 2026-11), 쿠팡 외부 AI 사전 승인(2026-12-04, 검색 요약) | **Front Door Premium WAF AI bot ruleset**, Bot Manager, AIProvider 예외, WAF insights | 상 | https://learn.microsoft.com/azure/web-application-firewall/afds/ai-bot-ruleset |
| H | KYA·서명 에이전트 검증 | Cloudflare Web Bot Auth와 KYA(2026), Akamai signed vs signaled(2026-12), Wallet의 서명 요청 | APIM 정책이나 Functions로 HTTP 메시지 서명 검증, 파트너 레지스트리(추정) | 중 | https://www.akamai.com/blog/security/2026/dec/signed-vs-signaled-what-ai-agent-identity-proves |
| H | 에이전트 분석(행동·마찰·전환) | Clarity Agent Activity(2026-11-04, 전 세계 제공), BFCM 2026 분석 | Clarity, WAF 로그, Log Analytics, Fabric(추정) | 중 | https://clarity.microsoft.com/blog/clarity-connects-agents-LLMs-people/ |
| H | 에이전트 쇼핑 시뮬레이션 QA | Clarity 시뮬레이션 평가, Shopify SimGym | Foundry 에이전트와 Playwright 합성 쇼퍼(추정) | 중 | https://www.shopify.com/editions/winter2026 |
| H | WebMCP 기반 웹 체크아웃 | PayPal WebMCP(2026-09-16, Store Sync 대상 테스트, 방향성 지표로 비용 4.6배 절감) | 웹 프런트 WebMCP 도구, App Service(추정) | 중 | https://developer.paypal.com/community/blog/WebMCP_PayPal_Agent_Ready/ |
| H | 메신저 안 선물 에이전트 | 카카오 Kanana와 선물하기 에이전트 커머스 실험(2026-04~, 검색 요약), ChatGPT in 카카오톡(2025-10) | Foundry Agent, 선물 카탈로그 MCP, HITL 승인(추정) | 상 | https://www.kakaocorp.com/page/detail/11713?lang=KOR |
| H | 브랜드 에이전트를 타사 서피스에 배치 | Google Business Agent(Lowe's 등, 2026), Microsoft Brand Agents(Shopify, 2026-01) | Foundry Agent Service(GA), AI Search(추정) | 상 | https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/ |
| H | 개인 에이전트와 브랜드 에이전트 간 A2A 상호운용 | UCP가 A2A·AP2·MCP와 호환(2026-01) | Foundry Agent Service A2A(상태는 1번 영역 확인), MCP(추정) | 중 | https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/ |
| C | 자사 앱 대화형 쇼핑 에이전트 | 네이버 쇼핑 AI 에이전트 베타(2026-02-26, 멀티 에이전트), Walmart Sparky | Foundry Agent Service, Azure OpenAI, AI Search 하이브리드·벡터(추정) | 상 | https://navercorp.com/media/pressReleasesDetail?seq=34353 |
| C | 뷰티 특화 어시스턴트(음성·사진·바코드, 매장 재고) | CJ올리브영 올영 티키(2026-11-11 시범, 12월 정식 예정) | Foundry Agent, Azure OpenAI 멀티모달, AI Search, Azure AI Speech(추정) | 상 | https://corp.oliveyoung.com/ko/newsroom/press/353 |
| C | 자사몰 Shopper Agent(AOV 개선) | Salesforce Shopper Agent GA(2026-06-24). Cyber Week에서 에이전트 상호작용 시 주문당 지출 +54% | Foundry Agent Service, AI Search, 커머스 API MCP(추정) | 상 | https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/ |
| C | 에이전틱 상품 검색 엔진 | Salesforce Agentic Commerce Search(Cimulate 기반, 2026-07 GA) | Azure AI Search 시맨틱·에이전틱 검색, Azure OpenAI(추정) | 중 | https://www.salesforce.com/news/stories/agentforce-commerce-announcement/ |
| C | 사진 기반 코디 추천과 가상 착용 | 무신사 dots(가진 옷 사진 참고, 2026-12), 에이블리 AI 옷입기(2026-06) | Azure OpenAI 비전, AI Search 이미지 벡터, 이미지 생성(추정, 2번 영역) | 상 | https://www.srtimes.kr/news/articleView.html?idxno=204877 |
| C | 가격 조건 자동 구매·대리 구매 | Amazon Auto-buy, Buy for Me(50만 개 이상 상품) | Functions, Foundry Agent, Logic Apps(추정) | 중 | https://www.aboutamazon.com/news/retail/amazon-agentic-ai-gen-ai-shopping |
| E | 매장 고객용 다국어 쇼핑 큐레이션 | 현대백화점 HEYDI(Azure OpenAI, 월 9천 건에서 8만 건, 고객 만족도 4.51, 2026-03 운영 중) | Azure OpenAI, AI Search, Azure AI Speech·Translator(추정) | 상 | https://news.microsoft.com/source/asia/2026/03/26/%EB%A7%88%EC%9D%B4%ED%81%AC%EB%A1%9C%EC%86%8C%ED%94%84%ED%8A%B8-%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD%EC%9D%84-%EA%B8%80%EB%A1%9C%EB%B2%8C-ai-%ED%97%88%EB%B8%8C-2/?lang=ko |
| A | 100% AI 생성 홈쇼핑 방송 | 현대홈쇼핑 AI-REAL(2026-11, 데이터홈쇼핑. 협력사 비용 80% 이상 절감, 매출 목표 대비 120%) | Azure OpenAI 대본, Azure AI Speech TTS·아바타, 영상 생성(추정, 2번 영역) | 상 | https://www.ehyundai.com/newPortal/group/GN/GNN000010_V.do?seq=1232 |
| A | 가상 쇼호스트·음성 AI 라이브커머스 | 롯데홈쇼핑 루시(누적 주문 약 500억 원), 엘라이브 'AI 미숙'(가전 주문 3배 이상) | Azure AI Speech 아바타·TTS, Azure OpenAI(추정) | 상 | https://www.etnews.com/20260227000206 |
| A | 방송 하이라이트 숏폼 자동 생성 | 롯데홈쇼핑 월 1,000건 이상(30배), CJ온스타일 숏폼 자동화(검색 요약) | Azure AI Content Understanding·Video Indexer, Azure OpenAI(추정) | 중 | https://www.etnews.com/20260227000206 |
| A | AI 답변 노출 최적화(GEO) | Adobe LLM Optimizer와 Brand Visibility(2026-04, GA 예정 2026-08-03), Google AI performance insights(GA, 5개국) | Foundry로 PDP 감사·개선, Clarity AI visibility(추정) | 중 | https://news.adobe.com/news/2026/04/adobe-introduces-brand-visibility-solution |
| B | 대화형 커머스용 상품 속성 자동 생성 | Google Merchant Center 신규 속성(2026-01), lululemon 테스트 노출 50%(2026-09) | Azure OpenAI 배치 생성, 사람 검수, Fabric(추정) | 상 | https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/ |
| F | 머천다이저 에이전트(카탈로그·정렬·규칙을 자연어로 관리) | Salesforce Merchant Agent GA(2026-06-24, 작업 시간 88% 단축) | Foundry Agent, 커머스 관리 API MCP(추정) | 중 | https://www.salesforce.com/news/stories/agentforce-commerce-announcement/ |
| F | 가격 모니터링·수요 예측 에이전트 | 롯데이노베이트 에이전트(2026-07-15 공개) | Foundry Agent, Fabric, Azure ML(추정) | 중 | https://www.etnews.com/20260716000075 |
| G | 리뷰 분석 기반 점포 경쟁력 진단 | 롯데이노베이트(2026-07-15) | Fabric Data Agent, Azure OpenAI(추정) | 중 | https://www.etnews.com/20260716000075 |
| G | AI Mode 안 독점 오퍼 광고 | Google Direct Offers 파일럿(2026-01; Petco, e.l.f. 등) | 오퍼 데이터 관리는 Fabric(추정, 광고 집행은 Google) | 하 | https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/ |
| D | 주문·반품 CS 에이전트(성수기) | Cyber Week 2026에 Service Cloud가 주문·반품 통화 3,000만 건 이상 처리(+57%), Kogan은 문의의 약 절반을 에이전트가 처리 | Foundry Agent, Azure AI Speech, Azure Communication Services(추정) | 중 | https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/ |
| D | ARS 주문 주소 인식과 AI 검증 | 롯데홈쇼핑 주소봇(2026-03 보도) | Azure AI Speech STT, Azure OpenAI 정규화(추정) | 중 | https://www.etnews.com/20260227000206 |
| D | 입점 협력사 상담 챗봇 | 롯데홈쇼핑 '모니'(월 1,500건 이상, 시험성적서 서류 자동 점검 예정) | Copilot Studio 또는 Foundry, AI Search, Document Intelligence(추정) | 중 | https://www.etnews.com/20260227000206 |
| I | 에이전트 B2B 인보이스 결제 | Visa·BILL·Billtrust 라이브 파일럿(2026-10, TAP 등록 에이전트) | Foundry Agent, D365 Finance, 결제 파트너 연동(추정) | 중 | https://visa.gcs-web.com/news-releases/news-release-details/visa-bill-and-billtrust-launch-first-live-pilot-trusted-ai-agent |
| I | 사내 HR·복지 챗봇 | 롯데홈쇼핑 사내 챗봇(누적 2만 건 이상) | Copilot Studio, SharePoint(추정) | 하 | https://www.etnews.com/20260227000206 |
| I | 리테일러 사내 에이전트 ID·MCP 거버넌스 | Ignite 2026 발표: Entra Agent ID(preview 구성요소), MCP Firewall(preview), Agent 365 MCP 거버넌스(preview) | Entra Agent ID, Entra Global Secure Access, Agent 365 | 중 | https://news.microsoft.com/events/ignite/2026/book-of-news |

---

## 데모/PoC 시사점

### Azure로 보여줄 만한 데모 Top 10

1. **Agent-Ready Commerce Gateway (H):** 기존 상품·재고·장바구니 REST API를 **APIM "REST→MCP"(GA)**로 노출한다. ChatGPT·Claude·Copilot Studio 같은 MCP 클라이언트가 이를 호출해 탐색하고 장바구니에 담는 장면을 보여준다. 메시지는 "코드 거의 없이 에이전트 레디"다.
2. **Agent Traffic Control Tower (H):** Front Door Premium **AI bot ruleset(preview)**으로 OpenAI·Google·Anthropic·Meta·Perplexity 트래픽을 분류해 허용·JS 챌린지·차단한다. 쿠팡처럼 "승인된 파트너 에이전트만 허용"하는 정책은 AIProvider 예외와 APIM 구독으로 구현하고, WAF insights로 시각화한다.
3. **K-뷰티 쇼퍼 에이전트 (C):** 올영 티키 형태다. Foundry Agent Service, Azure AI Search(성분·리뷰·매장 재고), 사진·바코드·음성 입력, 매장 픽업 연계로 구성한다.
4. **선물 에이전트 (H·C):** 카카오 선물하기 형태다. 대화 맥락(관계·기념일·예산)을 읽어 추천하고, 주문 초안을 MCP 툴로 만든 뒤 사람이 승인하면(HITL) 주문한다.
5. **AI 채널 피드·대화형 속성 생성기 (B·H):** PDP를 입력하면 Azure OpenAI가 FAQ·호환 액세서리·대체재·사이즈 속성과 ACP·UCP 형식 피드를 만들고, 피드 품질 점수를 매긴다.
6. **HITL 에이전틱 체크아웃 샌드박스 (H):** MCP 체크아웃 툴에 Stripe SPT·PayPal 샌드박스를 붙이고, Entra 인증 기반 사람 승인과 감사 로그를 더한다. ChatGPT Wallet식 승인 UX를 리테일러 쪽에서 재현하는 데모다.
7. **AI 쇼호스트 스튜디오 (A):** 현대 AI-REAL·롯데 루시 형태다. 상품 정보로 대본을 쓰고(Azure OpenAI), Azure AI Speech TTS·아바타로 방송을 만들고, 하이라이트 숏폼을 자동으로 자른다. 2번 영역과 협업한다.
8. **에이전트 시뮬레이션 QA (H):** 합성 쇼핑 에이전트(Foundry와 Playwright)가 자사몰에서 검색, 장바구니, 체크아웃을 시도하고 실패 지점을 리포트한다. Clarity 시뮬레이션의 Azure판이다.
9. **Merchant·Ops 에이전트 (F·G):** Salesforce Merchant Agent·롯데이노베이트 형태다. 자연어로 프로모션·정렬 규칙을 바꾸고, 경쟁사 가격을 모니터링하고, 리뷰로 점포를 진단한다. Foundry와 Fabric Data Agent로 구성한다.
10. **A2A 브랜드 에이전트와 개인 에이전트 (H):** dots 같은 개인 에이전트의 요청에 리테일러 브랜드 에이전트가 A2A·MCP로 재고·배송·혜택·묶음을 제안한다(Foundry Agent Service, A2A 상태는 1번 영역에서 확인).

### 피치 메시지

- **"검색창 다음은 에이전트"는 숫자로 뒷받침된다.** AI 영향 매출이 Cyber Week의 약 4분의 1을 차지했다[18]. 그러나 에이전트 세션 구매율은 약 1/500이다[14]. 따라서 데이터 구조화, API·MCP, 신원·정책, 측정이 경쟁력이 된다.
- **Microsoft 고유 포인트:** Copilot Checkout과 Brand Agents(채널), Clarity(측정), Front Door AI bot ruleset(통제), APIM MCP(노출), Foundry Agent Service(자사 에이전트), Entra Agent ID·MCP Firewall(거버넌스)이 **채널부터 거버넌스까지 한 회사 안에서** 이어진다. BFCM에서 Copilot 에이전트의 상호작용률과 구매율이 가장 높았다는 점도 쓸 수 있다[14].
- **한국 고객 대상:** 결제는 자사에 남기고 탐색·장바구니만 여는 구조가 현실적인 시작점이다. OpenAI의 국내 8개사 연동도 이 방식이다[8]. 외부 에이전트 정책(쿠팡형)과 개방(무신사·올리브영형) 중 무엇을 택하든 Azure로 기술 통제를 구현할 수 있다는 메시지가 좋다.
- **주의:** ChatGPT Instant Checkout을 "현재 주력 기능"으로 소개하면 안 된다(2026-03 우선순위 하향)[3]. ChatGPT Wallet은 미국 Pro 한정이다[2].

---

## 미확인·주의 사항

- **ChatGPT Instant Checkout:** 2026-03-25 단독 기능으로서 우선순위가 내려갔다[3][4]. 현재 ChatGPT 쇼핑은 ACP 피드 기반 디스커버리와 머천트 앱·사이트 결제가 중심이고, 미국에서는 Wallet과 dots 에이전트 결제가 추가됐다. 덱에서 "ChatGPT 안에서 바로 결제"를 일반 기능으로 쓰지 않는다.
- **Rufus → Alexa for Shopping**(2026-05-13 개명)[21]. 덱에 Rufus 이름을 쓰지 않는다.
- **신세계·OpenAI:** 2026-04-06 MOU 이후 04-17에 협업 논의를 중단하고 Reflection AI를 택했다는 내용은 연합뉴스 AMP 페이지의 검색 요약으로만 확인했다[53]. 원문을 직접 확인하기 전까지 이마트 앱 AI 쇼핑 에이전트를 출시된 것으로 쓰지 않는다.
- **쿠팡 AI 이용정책(2026-12-04 시행)과 카카오 2026 에이전트 커머스 계획:** 연합뉴스 원문 접근에 실패해 검색 요약으로만 확인했다[49][50][51].
- **카페24 Apps in ChatGPT:** 원문이 CAPTCHA로 막혀 제목과 날짜만 확인했다[54].
- **현대홈쇼핑 AI-REAL:** 발표 '월'은 검색 요약 기준(2026-11)이다. 기술 벤더는 공개되지 않았다[60].
- **현대퓨처넷·한국MS 협약(2026-08):** 원문이 410 응답을 반환해 검색 요약으로만 확인했다[63].
- **Adobe Cyber Week 수치(+91%):** PDF 원문을 판독하지 못해 검색 요약으로만 확인했다[20].
- **Meta Muse:** 출시와 기능, Amazon의 차단은 2차 매체 기준이다[25]. Muse의 존재와 트래픽은 Salesforce·Clarity 자료가 뒷받침한다[14][18].
- **Perplexity Instant Buy(PayPal):** 이번 조사에서는 YouTube 출처만 확인했다[24].
- **Visa Intelligent Commerce Connect:** 날짜가 "04/09/2026"으로 표기돼 4월 9일인지 9월 4일인지 모호하다[31].
- **Copilot Checkout 50만 개 이상 머천트(2026-04):** 검색 요약 기준이다[12].
- **Azure 매핑:** Front Door의 Web Bot Auth 서명 검증 지원은 확인되지 않았다. Foundry Agent Service의 A2A 지원 상태와 Azure Functions MCP 확장 상태는 이번 조사에서 확인하지 않았다(1번 영역). 표의 '(추정)' 매핑은 아키텍처 제안이지 제품 기능 주장이 아니다.
- **벤더 집계 수치:** Salesforce·Clarity·Adobe·Microsoft·Amazon 수치는 각 사가 집계한 것이다(방법론 상이). Salesforce의 사전 전망($75.8B)과 실측($77.5B)을 구분해야 한다[18][19].
- **검색 한도 소진으로 재검증하지 못한 글로벌 항목(후속 확인 필요):**
  - 리테일러: Lowe's Mylow·Mylow Companion, Home Depot Magic Apron, IKEA AI 어시스턴트, Zalando Assistant, H&M 디지털 트윈, Instacart(ChatGPT 앱), Kroger, Target(Gift Finder 등)·Sephora 자체 도구, Best Buy 자체 상담 어시스턴트, Klarna AI 상담, Alibaba(Taobao AI, Accio), JD.com, Mercado Libre, Shein·Temu
  - 플랫폼: SAP(Joule·Commerce), commercetools, BigCommerce, VTEX, Oracle, NVIDIA retail AI blueprints
  - 위 항목은 이 보고서에서 사실로 주장하지 않는다.
- **한국 리테일러 중 확인하지 못한 곳:** GS리테일, BGF리테일(CU), SSG닷컴, 롯데온, 컬리 자체 AI, 11번가 소비자용 어시스턴트.

## 타 영역 참고

- **[1번 Azure 플랫폼]** Ignite 2026 상태 확인 필요 항목: Foundry Agent Service(GA), Web IQ(GA)와 **Web IQ Commerce(private preview)**, Entra Agent ID 구성요소(preview), MCP Firewall(preview), Agent 365 MCP 거버넌스(preview), 에이전틱 트래픽 수집(GA), Agent Grid(preview), Edge for Business 관리형 에이전트 브라우징(preview)[13], APIM REST→MCP(GA)[17], Front Door AI bot ruleset(preview)[16]. OpenAI dots 페이지에 **"GPT‑6.1 Terra"**가 dots 구동 모델로 언급(2026-11-03 업데이트)되므로 Azure 제공 여부를 확인해야 한다[1]. OpenAI는 dots 중 전문 에이전트를 **Microsoft Agent 365**에 통합하는 작업을 진행 중이다[1].
- **[2번 크리에이티브]** 홈쇼핑 AI 쇼호스트(현대 AI-REAL, 롯데 루시·AI 미숙)와 에이블리 AI 옷입기·AI 스타일은 이미지·영상·음성 생성 데모와 직결된다[59][60][56].
- **[3번 MS 오퍼링·고객 사례]** 현대백화점 HEYDI(Azure OpenAI)[62], 현대퓨처넷·한국MS 협약[63], 이마트 Agenthon(Copilot)[65], 롯데면세점(Copilot Studio)[64]. Copilot Checkout·Brand Agents·Clarity Agentic Analytics는 Microsoft 리테일 피치 소재다[11][15].
- **[4번 AWS]** Rufus → Alexa for Shopping 개명(2026-05-13)[21], Buy for Me 50만 개 이상 상품[21], **AWS가 Visa Intelligent Commerce Connect 파일럿 파트너**[31]. AWS WAF의 Web Bot Auth 지원은 검색 요약에서 언급됐다(미확인).
- **[5번 Google]** UCP(2026-01-11), Business Agent(Search, YouTube 광고 베타), 대화형 속성, Direct Offers, AI performance insights(5개국 GA)[9][10].
- **[7번 시장 데이터·규제]** Salesforce Cyber Week 실측과 사전 전망[18][19], Clarity 에이전트 세션[14], Adobe +91%(검색 요약)[20], Adobe 2026-03 AI 트래픽 +269%[45], 국내 에이전트 결제 제도 공백 논의[67][68].

## 출처

1. Introducing dots — OpenAI — 2026-09-29 (2026-11-03 업데이트) — https://openai.com/index/introducing-dots/
2. Introducing ChatGPT Wallet — OpenAI — 2026-11-13 — https://openai.com/index/introducing-chatgpt-wallet/
3. ChatGPT Revamps Shopping Features, Drops In-App Checkout — MacRumors — 2026-03-25 — https://www.macrumors.com/2026/03/25/chatgpt-revamps-shopping-features/
4. Walmart brings Sparky to ChatGPT as OpenAI rethinks Instant Checkout — Retail Dive — 2026-03-25 — https://www.retaildive.com/news/walmart-sparky-chatgpt-instant-checkout/815647/
5. Get Started with Agentic Commerce Protocol — Agentic Commerce Protocol (OpenAI·Stripe) — 날짜 미표기 — https://agentic-commerce-protocol.com/docs/commerce/guides/get-started
6. OpenAI and PayPal Team Up to Power Instant Checkout and Agentic Commerce in ChatGPT — PayPal Newsroom — 2025-10-28 — https://newsroom.paypal-corp.com/2025-10-28-OpenAI-and-PayPal-Team-Up-to-Power-Instant-Checkout-and-Agentic-Commerce-in-ChatGPT
7. Walmart partners with OpenAI to create AI-first shopping experiences — Walmart — 2025-10-14 — https://corporate.walmart.com/news/2025/10/14/walmart-partners-with-openai-to-create-ai-first-shopping-experiences
8. 챗GPT로 올리브영 쇼핑한다…오픈AI, 국내 8개사와 협업 — 이데일리 — 2026-12-03 — https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=01902406645674912
9. New tech and tools for retailers to succeed in an agentic shopping era — Google (The Keyword) — 2026-01-11 — https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/
10. Retailers: Get ready for AI-driven holiday shopping — Google (The Keyword) — 2026-09-16 — https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/
11. Conversations that Convert: Copilot Checkout and Brand Agents — Microsoft Advertising Blog — 2026-01-08 — https://about.ads.microsoft.com/en/blog/post/january-2026/conversations-that-convert-copilot-checkout-and-brand-agents
12. Win across all three eras of the web — Microsoft Advertising Blog — 2026-04 (검색 요약) — https://about.ads.microsoft.com/en/blog/post/april-2026/win-across-all-three-eras-of-the-web
13. Microsoft Ignite 2026 Book of News — Microsoft — 2026-11 — https://news.microsoft.com/events/ignite/2026/book-of-news
14. What AI Agents Did on Black Friday and Cyber Monday 2026 — Microsoft Clarity Blog — 2026-12-03 — https://clarity.microsoft.com/blog/ai-agents-black-friday-cyber-monday/
15. Agents act, LLMs recommend, People browse: Clarity connects all three — Microsoft Clarity Blog — 2026-11-04 — https://clarity.microsoft.com/blog/clarity-connects-agents-LLMs-people/
16. AI Bot Ruleset (Preview) - Front Door WAF — Microsoft Learn — 2026-11-29 갱신 — https://learn.microsoft.com/azure/web-application-firewall/afds/ai-bot-ruleset
17. Expose REST API as MCP server - Azure API Management — Microsoft Learn — 날짜 미표기 (GA는 검색 요약 기준) — https://learn.microsoft.com/azure/api-management/export-rest-mcp-server
18. The First Agentic Holiday Season: How Shoppers and Brands Teamed Up with AI Agents to Drive Record Cyber Week — Salesforce — 2026-12-03 — https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/
19. Record Cyber Week Expected to Deliver $75.8B in AI-Driven Sales — Salesforce — 2026-11 (사전 전망) — https://www.salesforce.com/news/stories/cyber-week-ai-sales-2026/
20. Adobe Cyber Week recap (PDF) — Adobe — 2026-12 (검색 요약) — https://news.adobe.com/news/downloads/pdfs/2026/12/adobe-cyber-week-recap.pdf
21. How Amazon is making it easier to shop by leveraging GenAI and AgenticAI — About Amazon — 2025-11-18 (2026-05-13 개명 배너) — https://www.aboutamazon.com/news/retail/amazon-agentic-ai-gen-ai-shopping
22. Amazon.com Services, LLC v. Perplexity AI, No. 26-1444 (Opinion) — U.S. Court of Appeals for the Ninth Circuit — 2026-08-04 — https://cdn.ca9.uscourts.gov/datastore/opinions/2026/08/04/26-1444.pdf
23. Order Granting in Part and Denying in Part Defendant's Motion to Dismiss (N.D. Cal. 3:25-cv-09514) — Justia (법원 문서) — 2026-11-30 — https://cases.justia.com/federal/district-courts/california/candce/3%3A2025cv09514/459191/142/0.pdf
24. PayPal and Perplexity Launch Instant Buy Ahead of Black Friday — YouTube — 2025-11 — https://www.youtube.com/watch?v=3Z6_ogRyyHc
25. Meta Muse turns WhatsApp into a shopping agent — The State of AI Marketing — 2026-09 (2차) — https://www.stateofaimarketing.co/news/meta-muse-shopping-agent/
26. Everything we announced at Sessions 2026 — Stripe — 2026-04-29 — https://stripe.com/blog/everything-we-announced-at-sessions-2026
27. Introducing the Agentic Commerce Suite: A complete solution for selling on AI agents — Stripe — 날짜 미확인 — https://stripe.com/blog/agentic-commerce-suite
28. Agent Ready overview — PayPal Developer — 날짜 미표기 — https://developer.paypal.com/agent-ready/overview/
29. Agentic commerce services overview — PayPal Developer — 날짜 미표기 — https://developer.paypal.com/agentic-commerce-services/about/
30. WebMCP is here: PayPal is helping every merchant become agent-ready — PayPal Developer Blog — 2026-09-16 — https://developer.paypal.com/community/blog/WebMCP_PayPal_Agent_Ready/
31. Visa Opens the Door to AI-Driven Shopping for Businesses Worldwide — Visa — 2026 (표기 04/09/2026) — https://www.visa.com.sg/about-visa/newsroom/press-releases/visa-opens-the-door-to-ai-driven-shopping-for-businesses-worldwide.html
32. Visa, BILL and Billtrust Launch First Live Pilot for Trusted AI Agent Payments Between Buyer and Supplier Platforms — Visa — 2026-10 — https://visa.gcs-web.com/news-releases/news-release-details/visa-bill-and-billtrust-launch-first-live-pilot-trusted-ai-agent
33. Trusted Agent Protocol — Visa Developer — 날짜 미표기 — https://developer.visa.com/capabilities/trusted-agent-protocol
34. 비자, 아태지역 파트너들과 '비자 에이전틱 레디' 프로그램 출범… 한국 6개 사와 함께 에이전틱 커머스 리더십 강화 — Visa Korea — 2026-04-30 — https://www.visakorea.com/about-visa/newsroom/press-releases/nr-kr-260430.html
35. Mastercard launches Agent Pay for Machines — Mastercard — 2026-06-10 — https://www.mastercard.com/us/en/news-and-trends/press/2026/june/mastercard-launches-agent-pay-for-machines.html
36. Mastercard launches Agent Connect to help merchants scale AI-powered shopping and agentic commerce — Mastercard — 2026-09-09 — https://www.mastercard.com/us/en/news-and-trends/press/2026/september/mastercard-gives-merchants-a-simpler-way-to-build--connect-and-s.html
37. Mastercard advances agentic commerce with new trust and intelligence services — Mastercard — 2026-09-30 — https://www.mastercard.com/us/en/news-and-trends/press/2026/september/new-trust-and-intelligence-services.html
38. Klarna Launches Agentic Product Protocol — Klarna — 2025-12-15 — https://investors.klarna.com/News--Events/news/news-details/2025/Klarna-Launches-Agentic-Product-Protocol-The-Open-Standard-That-Makes-100M-Products-Instantly-Discoverable-by-AI-Agents/default.aspx
39. Adyen Merchants Can Now Offer Klarna in AI Agent Checkout — Klarna (PDF) — 2026-11-20 — https://s205.q4cdn.com/644747736/files/doc_news/Adyen-Merchants-Can-Now-Offer-Klarna-in-AI-Agent-Checkout-2026.pdf
40. Ready for shopping season: Verifying and authorizing buying agents — Cloudflare Connect 2026 — 2026 — https://www.cloudflare.com/connect/2026/session/ready-for-shopping-season-verifying-and-authorizing-buying-agents/
41. Signed vs. Signaled: What an AI Agent's Identity Proves — Akamai — 2026-12 — https://www.akamai.com/blog/security/2026/dec/signed-vs-signaled-what-ai-agent-identity-proves
42. Salesforce Releases Agentforce Commerce — Salesforce — 2026-06-24 — https://www.salesforce.com/news/stories/agentforce-commerce-announcement/
43. Salesforce Announces Support for Google's UCP — Salesforce — 날짜 미확인 — https://www.salesforce.com/news/stories/google-universal-commerce-protocol-support-announcement/
44. Shopify Editions Winter '26 — Shopify — 2025-12 (추정) — https://www.shopify.com/editions/winter2026
45. Adobe Introduces Brand Visibility Solution to Redefine Customer Experience Orchestration — Adobe — 2026-04-20 — https://news.adobe.com/news/2026/04/adobe-introduces-brand-visibility-solution
46. Product newsletter (July 2026) — Adobe Partner Experience Hub — 2026-07 — https://partners.adobe.com/digitalexperience/newsletter/july-2026-product-newsletter
47. 네이버 쇼핑앱, 대화하며 쇼핑하는 '쇼핑 AI 에이전트' 베타 출시 — NAVER Corp. — 2026-02-26 — https://navercorp.com/media/pressReleasesDetail?seq=34353
48. 카카오톡과 AI의 결합…카카오, 'if(kakao)25'에서 '일상 AI' 비전 공개 — 카카오 — 2025-09-23 — https://www.kakaocorp.com/page/detail/11713?lang=KOR
49. [AI픽] 카카오 정신아 "하반기 카톡서 AI가 결제까지 한다" — 연합뉴스 — 2026-05-07 (검색 요약) — https://www.yna.co.kr/view/AKR20260507064000017
50. 카카오톡에 '에이전트 AI'…추천부터 예약까지(종합) — 연합뉴스 — 2026-02-13 (검색 요약) — https://www.yna.co.kr/amp/view/AKR20260213091351017
51. 쿠팡, 'AI 대리 쇼핑'에 빗장…외부 AI 사전 승인 의무화 — 연합뉴스 — 2026-11-30 (검색 요약) — https://www.yna.co.kr/view/AKR20261130074900030
52. [공지] 이용자 고지사항, AI 이용 정책 개정 예정 안내 — 쿠팡이츠 파트너스 — 2026 (검색 요약) — https://partners.coupangeats.com/news/policies/12688/
53. 신세계그룹, 오픈AI와 협약…챗GPT로 장 보는 'AI 커머스' 추진 — 연합뉴스 — 2026-04-06 (검색 요약, 04-17 협업 중단 내용 포함) — https://www.yna.co.kr/amp/view/AKR20260406116800030
54. 카페24, 국내 최초 오픈AI '앱스 인 챗GPT' 내 앱 론칭 — 카페24 — 2026-02-23 (검색 요약) — https://www.cafe24.com/newsroom/press_release/openai-apps-in-chatgpt-launch_20260223.html
55. CJ올리브영, 모바일 앱에 AI 쇼핑 어시스턴트 '올영 티키' 선보인다 — CJ올리브영 — 2026-11-11 — https://corp.oliveyoung.com/ko/newsroom/press/353
56. 패션 플랫폼 새 승부처는 '초개인화'…'AI' 활용 경쟁 본격화 — SR타임스 — 2026-06-09 — https://www.srtimes.kr/news/articleView.html?idxno=204877
57. The Korean Fashion and Textile Research Journal (지그재그 AI 기능 언급) — 한국의류산업학회 — 날짜 미확인 (검색 요약) — https://kftrj.org/_common/do.php?a=current&aidx=51548&bidx=4599
58. 롯데이노베이트, 롯데 VCM서 AI 에이전트 10여종 공개…그룹 AX 가속 — 전자신문 — 2026-07-16 — https://www.etnews.com/20260716000075
59. 롯데홈쇼핑, 가상 쇼호스트부터 사내 챗봇까지…'AI 홈쇼핑' 전방위 확장 — 전자신문 — 2026-03-02 — https://www.etnews.com/20260227000206
60. 현대홈쇼핑 'AI-REAL' 도입 보도자료 — 현대백화점그룹 Press Center — 2026-11 (월은 검색 요약 기준) — https://www.ehyundai.com/newPortal/group/GN/GNN000010_V.do?seq=1232
61. 쇼호스트 없는 방송, AI 품은 홈쇼핑 [뉴스Q] — 뉴스Q — 2026 (검색 요약) — https://www.newsq.co.kr/news/articleView.html?idxno=501134
62. 마이크로소프트, 대한민국을 '글로벌 AI 허브'로… 실험 단계 넘어 '프론티어 전환' 본격 가동 — Microsoft Source Asia — 2026-03-26 — https://news.microsoft.com/source/asia/2026/03/26/%EB%A7%88%EC%9D%B4%ED%81%AC%EB%A1%9C%EC%86%8C%ED%94%84%ED%8A%B8-%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD%EC%9D%84-%EA%B8%80%EB%A1%9C%EB%B2%8C-ai-%ED%97%88%EB%B8%8C-2/?lang=ko
63. 현대퓨처넷, 한국마이크로소프트와 업무협약 체결 … "리테일 AI 혁신 드라이브" — 한국경제 — 2026-08-04 (검색 요약, 원문 410) — https://www.hankyung.com/article/202608043709P
64. 한국마이크로소프트, '인더스트리 서밋' 개최한다…산업별 AX 전략 공유 — BizCrush News — 2026-09-09 (검색 요약) — https://bizcru.sh/ko/news/article/20260909-2080
65. [마소코멘트] Agenthon편 – 이마트 — YouTube (Microsoft) — 2026-01 (검색 요약) — https://www.youtube.com/watch?v=QE-fvwraR4Y
66. 11번가 2026 회사 브로셔 — 11번가 — 2026 (검색 요약) — https://www.11stcorp.com/resources/guide/2026_11street_Brochure_Kor.pdf
67. AI가 카드 결제하는 시대…비자·마스터는 '인증망 구축', 국내는 '제도 공백' — 위키리크스한국 — 2026 (검색 요약) — https://www.wikileaks-kr.org/news/articleView.html?idxno=195870
68. 비자, AI가 소비자를 대신해 결제하는 시대…에이전틱 커머스의 핵심은 '신뢰와 상호운용성' — 벤처스퀘어 — 2026 (검색 요약) — https://www.venturesquare.net/1131890/
69. New Ways to Measure Bot Activity in Clarity — Microsoft Clarity Blog — 날짜 미확인 (검색 요약) — https://clarity.microsoft.com/blog/updates-to-bot-activity-in-clarity/
70. 'Amazon Rufus' AI experience comes to the Amazon Shopping app — About Amazon — (개명 공지 포함, 검색 요약) — https://www.aboutamazon.com/news/retail/amazon-rufus
