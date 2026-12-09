# 20. 공개 리테일 AI 유스케이스 목록 대비 커버리지 점검

> 조사일 2026-12-09. 리테일·CPG AI 유스케이스를 공개한 목록 28개(Microsoft·Google·AWS·NVIDIA·Salesforce·Shopify·Deloitte·BCG·McKinsey·NRF·산업부·대한상의 등)를 모아 중복을 없앤 체크리스트를 만들고, 데모 카탈로그 77개([`../poc-catalog.json`](../poc-catalog.json))와 아이디어 풀 157개([`../idea-pool.md`](../idea-pool.md))에 하나씩 매핑했다. 누락 항목 중 Azure가 직접 제공하는 모델·서비스로 시연할 수 있는 것은 데모로 제안한다.

## 핵심 요약

- 체크리스트는 229개다. 카탈로그가 덮는 항목은 82개(35.8%), 아이디어 풀까지 합치면 163개(71.2%)다. 부분 커버 47개를 더하면 91.7%다.
- 어디에도 없는 항목은 19개다. 이 중 13개는 Azure로 시연할 수 있고, 6개는 로봇·무인 매장 하드웨어나 리테일 고유가 아닌 수평 IT 영역이라 데모 대상에서 뺐다.
- 카탈로그 커버율이 낮은 영역은 I 본사·백오피스(12.5%), F 머천다이징·가격·공급망(17.9%), E 매장 운영(29.0%)이다. 이 영역에서 여러 목록이 공통으로 꼽는 항목(구색 최적화, 재고 재배치, 결품 컨트롤타워, 공급망 교란 경보, 인력 계획, 손실 방지, HR Q&A 등)은 대부분 아이디어 풀에만 있다.
- 쇼핑 경험(C)은 누락이 없다. 고객 서비스(D)와 에이전틱 커머스(H)도 풀까지 합치면 80% 이상이다.
- 새로 확인한 누락·부분 항목 중 우선 15개는 배송 경로 최적화, 매장 직원 대화형 POS(엔드리스 아일), 카테고리 상시 머천다이징 에이전트팀, 시즌 바잉 플랜·초기 배분, 세그먼트 발견, 콘텐츠 성과 학습 루프, 위조상품 탐지, 라이브 채팅 모더레이션, 바코드 없는 상품 인식, 매장 에너지 최적화, 가전 A/S 배차, 여정 마찰 분석, ESG 공시, 에이전트용 멤버십 혜택, 매장 IT 헬프데스크다. 7장에 데모 사양을 적었다.
- Microsoft 자체 목록(MS-R·MS-T·MS-L·MS-G·MS-D, MS-R의 파트너 솔루션 포함)이 꼽은 항목은 83개다. 이 중 어디에도 없는 것이 7개, 부분 커버가 17개다(4.2절). "Microsoft가 꼽은 리테일 유스케이스를 전부 시연한다"고 하려면 이 항목부터 채운다.

## 1. 사용한 목록

| 코드 | 목록 | 발행·갱신 | URL | 열람 범위 |
|---|---|---|---|---|
| MS-R | Microsoft for Retail 유스케이스 탭 16개(쇼핑객 경험·머천다이징·공급망·프론트라인)와 파트너 솔루션 | 확인 2026-12-09 (가이드 표기 2026-09·2026-11) | https://www.microsoft.com/en-us/ai/retail | 전체 열람 |
| MS-T | Microsoft NRF 2026 발표: Copilot Studio 리테일 템플릿 3종 | 2026-01-08 | https://news.microsoft.com/source/2026/01/08/microsoft-propels-retail-forward-with-agentic-ai-capabilities-that-power-intelligent-automation-for-every-retail-function/ | 검색 요약 + 03 파일 |
| MS-L | microsoft/aibast-agents-library: 솔루션 72개 중 리테일·B2C·공통 관련 약 26개(retail_cpg 스택 6, b2c 스택 4) | push 2026-12-09 | https://github.com/microsoft/aibast-agents-library | gh로 검색 인덱스·카탈로그 열람 |
| MS-G | Microsoft 리테일 가이드 3종: Dynamic Content Creation(에이전트 5종), How AI Shopping Assistants Transform the Customer Journey(역량 5종), Building an Agile Supply Chain in Retail(Sense·Plan·Act·Learn) | 2026-08 · 2026-07 · 2026-11 | https://marketingassets.microsoft.com/adobe/assets/urn:aaid:aem:b5de027a-c8a3-4d89-8c65-c8cfd7003a86/original/as/Other-Dynamic-Content-Creation.pdf | PDF 전체 열람. 나머지 두 PDF는 아래 URL |
| MS-D | Dynamics 365 Commerce MCP 서버·대화형 POS 템플릿 | 2026-06-29 · 2026-12-08 | https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/12/08/whats-new-dynamics-365-commerce/ | 03 파일 인용(이번에 원문 미열람) |
| GC-1 | Google Cloud "1,302 real-world gen AI use cases" 리테일 섹션(고객·직원·크리에이티브·코드·데이터·보안 에이전트, 약 170건) | 갱신 2026-04-22 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders | 리테일 섹션 전체 열람(보안은 Nestlé에서 잘림) |
| GC-2 | Google Cloud NRF 2026: Gemini Enterprise for Customer Experience(쇼핑·CS·외식 주문 기능 약 15개) | 2026-01-11 | https://www.googlecloudpresscorner.com/2026-01-11-Google-Cloud-Brings-Shopping-and-Customer-Service-Together-with-Gemini-Enterprise-for-Customer-Experience | 전체 열람 |
| GC-3 | GoogleCloudPlatform/generative-ai 리테일 노트북 3개 | 확인 2026-12-09 | https://github.com/GoogleCloudPlatform/generative-ai/tree/main/gemini/use-cases/retail | gh로 목록 확인 |
| AWS-1 | AWS for Retail(생성형 AI 유스케이스 3개·솔루션 영역 6개), Solutions for Retail(9개), Retail & CPG 생성형 AI 페이지 | © 2026, 날짜 미표기 | https://aws.amazon.com/retail/ | 전체 열람 |
| AWS-2 | AWS Solutions Library 가이던스 저장소 중 리테일 관련 약 50개 | push ~2026-12-09 | https://github.com/aws-solutions-library-samples | gh로 저장소 이름·날짜 확인(본문은 일부만) |
| NV-1 | NVIDIA Retail 산업 페이지(사업 영역 3개)와 AI Blueprints(리테일 4개 + 관련 10여 개) | 2026 (블루프린트 push ~2026-12-09) | https://www.nvidia.com/en-us/industries/retail/ | 전체 열람 + gh 목록 |
| NV-2 | NVIDIA State of AI in Retail and CPG 2026 설문 | 2026-01-07 | https://blogs.nvidia.com/blog/ai-in-retail-cpg-survey-2026/ | 전체 열람 |
| SF | Salesforce Commerce Innovations(B2C·B2B·OMS·POS 기능 약 60개, GA 2026-09 ~ 2027-01) | 2026-12 확인 | https://www.salesforce.com/commerce/innovations/ | 전체 열람 |
| SH | Shopify Editions Fall ’26(에이전트·Sidekick·POS·결제·마케팅 등 약 100개) | 2026 가을 | https://www.shopify.com/editions/fall2026 | 약 95% 열람(개발자 절 끝부분 잘림) |
| DL | Deloitte Consumer AI Dossier(현재 5 + 신흥 5)와 AI Dossier(139건 중 리테일 관련 약 30건) | 페이지 © 2026 | https://www.deloitte.com/us/en/what-we-do/capabilities/applied-artificial-intelligence/content/ai-use-cases.html | 전체 열람(일부 항목 제목 잘림) |
| BCG-M | BCG "Always-On Merchandising": 머천다이징 에이전트 10종 | 2026-04-15 | https://www.bcg.com/publications/2026/how-agentic-ai-is-transforming-retail-merchandising | 전체 열람 |
| BCG-O | BCG "How Agentic AI Improves Retail On-Shelf Availability": 가용성 에이전트 5종 | 2026-11-23 | https://www.bcg.com/publications/2026/agentic-ai-retail-on-shelf-availability | 전체 열람 |
| BCG-R | BCG "How CPG and Retail Leaders Maximize AI ROI": 수요 가치사슬 영역 | 2026-06-24 | https://www.bcg.com/publications/2026/how-cpg-retail-leaders-maximize-ai-roi | 전체 열람 |
| BCG-A | BCG "How Retailers Can Win With AI Shopping Agents": 리테일러 대응 권고 약 25개 | 2026-10-21 | https://www.bcg.com/publications/2026/retailers-win-ai-shopping-agents | 약 85% 열람 |
| MCK | McKinsey "Merchants unleashed"(2026-01-09), "Shopping in the age of AI"(2026), State of Fashion 2025 | 2025–2026 | https://www.mckinsey.com/industries/retail/our-insights/merchants-unleashed-how-agentic-ai-transforms-retail-merchandising | 접속 시간 초과. 검색 요약만 |
| NRF | NRF·PwC "Managing and Governing Agentic AI in Retail", NRF "Own the agentic commerce experience", VDC NRF 2026 리뷰 | 2026-03-19 외 | https://nrf.com/research/managing-and-governing-agentic-ai-in-retail | 요약 페이지만(본 보고서는 다운로드형) |
| RTP | Retail TouchPoints 2026 기고 4편(AI 적용 영역) | 2026 | https://www.retailtouchpoints.com/executive-viewpoints/retail-is-changing-fast-heres-where-ai-is-already-making-the-difference/621302/ | 검색 요약만 |
| BAIN | Bain "Generative AI potential · Retail" 유스케이스 라이브러리 | 날짜 미표기 | https://view.ceros.com/bain/strategy-process-v1-2-1-2-1-1-3-1-2-1-2-1-1-2 | Ceros 페이지가 렌더링되지 않아 1건만 확인 |
| IDC | IDC AI Spending Guide 리테일 유스케이스 | 2022 (2025–2026판 미확보) | https://itbusinessnet.com/2022/03/spending-on-artificial-intelligence-solutions-will-double-in-the-united-states-by-2025-according-to-a-new-idc-spending-guide/ | 참고만 |
| KR-1 | 산업통상자원부 「유통산업 AI 활용전략」: 5대 활용 분야, 3대 전략·세부 과제 | 2024-12-27 | https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/169991/view | 전체 열람 |
| KR-2 | 산업통상자원부 유통-AI 얼라이언스 발족: 10대 선도 프로젝트, 중소유통 생성형 AI 모델 | 2025-04-23 | https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/170450/view | 전체 열람 |
| KR-3 | 산업통상부 유통물류 M.AX: 물류센터 AI 표준모델, 지역 유통 AI 시범사업, AI 자율운영 물류 플랫폼 | 2026-05-06 | https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/171801/view | 전체 열람 |
| KR-4 | 대한상의 제41차 유통위원회 "에이전틱 AI 시대, 유통산업의 변화와 미래 경쟁력" | 2026-11-13 | https://jscci.korcham.net/front/boardlink/boardlinkContentsView.do?boardId=13&contId=20120946134&menuId=9987 | 전체 열람 |

- MS-G 나머지 PDF: https://marketingassets.microsoft.com/adobe/assets/urn:aaid:aem:310ca9db-bdd0-4650-9493-2372cb6f2a59/original/as/Other-How-AI-Shopping-Assistants-Transform-the-Customer-Journey.pdf · https://marketingassets.microsoft.com/adobe/assets/urn:aaid:aem:2b034ae2-5dee-4bd4-a885-15d939ce1db5/original/as/Other-Building-an-Agile-Supply-Chain-in-Retail.pdf
- DL Consumer AI Dossier: https://www.deloitte.com/us/en/what-we-do/capabilities/applied-artificial-intelligence/articles/ai-dossier-consumer.html
- AWS-1 추가: https://aws.amazon.com/solutions/retail/ · https://aws.amazon.com/retail-consumer-goods/generative-ai/
- NV-1 블루프린트: https://github.com/NVIDIA-AI-Blueprints
- SF 리테일 페이지: https://www.salesforce.com/retail/
- MCK 추가: https://www.mckinsey.com/industries/retail/our-insights/shopping-in-the-age-of-ai-redefining-stores-for-a-new-era · https://www.mckinsey.com/industries/retail/our-insights/llm-to-roi-how-to-scale-gen-ai-in-retail
- NRF 추가: https://nrf.com/research/own-the-agentic-commerce-experience · https://www.vdcresearch.com/Coverage/AIDC/reports/views/VDC_View_NRF2026.pdf

확인했지만 항목으로 쓰지 않은 것: Gartner Hype Cycle for Retail Technologies 2026(2026-06-30, https://www.gartner.com/en/documents/8076165)은 유료라 항목 목록을 확인하지 못했다. 대한상의 「2026 유통시장 소비 트렌드」(2026-01-21, https://retaildb.or.kr/notice/board/bbs/detail/164)는 검색 요약만 확인했고 유스케이스 목록이 아니다. AWS NRF 2026·re:Invent 2026 블로그는 본문이 렌더링되지 않아 13 파일의 기존 정리를 따랐다.

## 2. 판정 기준

| 표시 | 뜻 |
|---|---|
| ● | 카탈로그 데모(A01–I06)가 이 유스케이스를 시연한다 |
| ◐ | 아이디어 풀에만 있다 |
| △ | 가장 가까운 데모가 일부만 시연한다. 빠진 부분은 메모에 적었다 |
| ○ | 어디에도 없고, Azure로 시연할 수 있다 |
| ✕ | 어디에도 없고, 하드웨어 중심이거나 리테일 고유가 아닌 수평 영역이라 데모에서 뺀다 |

- 체크리스트 항목은 위 목록에 나온 것만 넣었다. 카탈로그에는 있지만 어느 목록에도 없는 데모(예: A07 모델 비교, B08 생활 환산 인포그래픽, D06 AI 비서 대리 상담 대응)는 체크리스트에 넣지 않았다. 그래서 커버율은 "목록이 꼽은 것을 얼마나 덮는가"를 뜻한다.
- 같은 유스케이스가 여러 목록에 나오면 한 항목으로 합치고 출처를 모두 적었다. "출처 수"는 그 항목을 꼽은 목록 코드 수다.
- 매핑은 화면 설명(screen) 기준으로 판단했다. 같은 패턴을 데이터만 바꿔 재사용할 수 있으면 ●로 봤다(예: C-15 와인 소믈리에 → C11 뷰티 어드바이저).

## 3. 영역별 커버율

| 영역 | 항목 | ● | ◐ | △ | ○ | ✕ | 카탈로그 커버율 | 카탈로그+풀 | 부분 포함 |
|---|---|---|---|---|---|---|---|---|---|
| A 마케팅·크리에이티브 | 26 | 11 | 9 | 5 | 1 | 0 | 42.3% | 76.9% | 96.2% |
| B 상품·카탈로그 | 22 | 12 | 4 | 5 | 1 | 0 | 54.5% | 72.7% | 95.5% |
| C 쇼핑 경험 | 31 | 19 | 10 | 2 | 0 | 0 | 61.3% | 93.5% | 100.0% |
| D 고객 서비스 | 18 | 8 | 7 | 1 | 2 | 0 | 44.4% | 83.3% | 88.9% |
| E 매장 운영 | 31 | 9 | 10 | 6 | 3 | 3 | 29.0% | 61.3% | 80.6% |
| F 머천다이징·가격·공급망 | 39 | 7 | 15 | 14 | 2 | 1 | 17.9% | 56.4% | 92.3% |
| G 리테일미디어·인사이트 | 20 | 6 | 6 | 7 | 1 | 0 | 30.0% | 60.0% | 95.0% |
| H 에이전틱 커머스 | 18 | 7 | 8 | 2 | 1 | 0 | 38.9% | 83.3% | 94.4% |
| I 본사·백오피스 | 24 | 3 | 12 | 5 | 2 | 2 | 12.5% | 62.5% | 83.3% |
| 합계 | 229 | 82 | 81 | 47 | 13 | 6 | 35.8% | 71.2% | 91.7% |

- 카탈로그 커버율 = ● / 항목. 카탈로그+풀 = (● + ◐) / 항목. 부분 포함 = (● + ◐ + △) / 항목.
- F는 항목 수가 가장 많고(BCG·Microsoft 공급망 가이드가 세분화) △가 많다. 대부분 F01·F05 같은 기존 데모를 넓히면 닫힌다(7장).

## 4. 목록별 커버율

### 4.1 전체

| 코드 | 항목 | ● | ◐ | △ | ○ | ✕ | 카탈로그+풀 |
|---|---|---|---|---|---|---|---|
| MS-R | 34 | 12 | 9 | 7 | 3 | 3 | 61.8% |
| MS-T | 8 | 7 | 1 | 0 | 0 | 0 | 100.0% |
| MS-L | 35 | 9 | 20 | 5 | 1 | 0 | 82.9% |
| MS-G | 29 | 12 | 8 | 9 | 0 | 0 | 69.0% |
| MS-D | 2 | 1 | 0 | 1 | 0 | 0 | 50.0% |
| GC-1 | 79 | 43 | 20 | 10 | 1 | 5 | 79.7% |
| GC-2 | 21 | 15 | 5 | 1 | 0 | 0 | 95.2% |
| GC-3 | 2 | 1 | 1 | 0 | 0 | 0 | 100.0% |
| AWS-1 | 19 | 11 | 3 | 3 | 2 | 0 | 73.7% |
| AWS-2 | 45 | 23 | 16 | 2 | 4 | 0 | 86.7% |
| NV-1 | 28 | 13 | 11 | 0 | 1 | 3 | 85.7% |
| NV-2 | 9 | 3 | 4 | 1 | 0 | 1 | 77.8% |
| SF | 28 | 13 | 10 | 5 | 0 | 0 | 82.1% |
| SH | 37 | 12 | 21 | 3 | 1 | 0 | 89.2% |
| DL | 38 | 23 | 6 | 5 | 1 | 3 | 76.3% |
| BCG-M | 11 | 5 | 3 | 3 | 0 | 0 | 72.7% |
| BCG-O | 4 | 0 | 1 | 3 | 0 | 0 | 25.0% |
| BCG-R | 10 | 5 | 1 | 2 | 2 | 0 | 60.0% |
| BCG-A | 17 | 6 | 4 | 6 | 1 | 0 | 58.8% |
| MCK | 6 | 2 | 4 | 0 | 0 | 0 | 100.0% |
| NRF | 8 | 5 | 2 | 1 | 0 | 0 | 87.5% |
| RTP | 7 | 6 | 1 | 0 | 0 | 0 | 100.0% |
| BAIN | 1 | 0 | 0 | 1 | 0 | 0 | 0.0% |
| IDC | 2 | 2 | 0 | 0 | 0 | 0 | 100.0% |
| KR-1 | 5 | 0 | 1 | 2 | 2 | 0 | 20.0% |
| KR-2 | 2 | 0 | 1 | 1 | 0 | 0 | 50.0% |
| KR-3 | 5 | 0 | 0 | 3 | 0 | 2 | 0.0% |
| KR-4 | 5 | 2 | 1 | 1 | 1 | 0 | 60.0% |

### 4.2 Microsoft 목록 중 누락·부분 커버 항목

| ID | 유스케이스 | 판정 | Microsoft 출처 |
|---|---|---|---|
| A-09 | 고객 세분화·마이크로 세그먼트 발견 | △ | MS-G, MS-L |
| A-14 | 콘텐츠 성과 측정 → 다음 생성에 반영 | △ | MS-G |
| A-15 | 채널·타이밍 캠페인 오케스트레이션 | △ | MS-G, MS-L |
| B-09 | 리뷰에서 상품 속성 보강 | △ | MS-G |
| D-16 | 설치·수리 기사 배차·첫 방문 해결 | ○ | MS-L |
| E-02 | 대화형 POS·엔드리스 아일 | △ | MS-D |
| E-13 | 조직적 소매 범죄(ORC) 사건 연결 | ○ | MS-R |
| E-16 | 매장 에너지·냉난방 최적화 | ○ | MS-R |
| E-17 | 전자가격표(ESL) 가격 반영 | △ | MS-R |
| E-19 | 무인 매장·프릭션리스 결제 | ✕ | MS-R |
| E-30 | 매장 픽업·배달 피킹 최적화 | △ | MS-G |
| F-03 | 초기 배분·재고 포지셔닝 | △ | MS-G, MS-L |
| F-09 | 결품 근본 원인·학습 | △ | MS-G |
| F-18 | 바잉 플랜·OTB(머천다이즈 재무 계획) | △ | MS-R |
| F-29 | 서비스 수준·비용 성과 → 정책 학습 | △ | MS-G |
| F-37 | 거래 조건·리베이트 관리 | △ | MS-R |
| G-02 | 실시간 운영 인사이트 | △ | MS-G |
| G-06 | 경쟁 인텔리전스(신상품·판촉·구색) | △ | MS-L, MS-R |
| G-12 | 오디언스 데이터 수익화·클린룸 | △ | MS-R |
| G-19 | 옴니채널 여정 마찰 분석 | △ | MS-L, MS-R |
| G-20 | 고객 ID 통합·360 뷰 | ○ | MS-R |
| I-11 | 보안 운영(SOC) | ✕ | MS-R |
| I-12 | 개발 생산성(코드 에이전트·마이그레이션) | △ | MS-R |
| I-13 | 임직원 문서·메일·회의 생산성 | ✕ | MS-R |

MS-R의 ○·✕ 항목(E-13, E-16, E-19, G-20, I-11, I-13) 가운데 E-13·E-16·E-19는 Microsoft for Retail 페이지에 나열된 파트너 솔루션(Auror, Schneider Electric, AiFi·1MRobotics)에서 나왔다.

## 5. 마스터 체크리스트 (229개)

### A 마케팅·크리에이티브 (26)

| ID | 유스케이스 | 출처 | 출처 수 | 매핑 | 판정 | 메모 |
|---|---|---|---|---|---|---|
| A-01 | 상품 연출컷·배경 생성 | GC-1(Casas Bahia, Mondelez, P&G, Authentic Brands), AWS-1(상품 이미지), MS-G(Content Builder), DL(Marketing content assistant) | 4 | A01 | ● |  |
| A-02 | 광고 배너·SNS 소재 대량 변형 | GC-1(Ocado 배너, Carrefour Marketing Studio), AWS-2(CPG 마케팅 콘텐츠 생성), DL(Social media content generation), MS-R(Dynamic content creation) | 4 | A01·A10 | ● |  |
| A-03 | 캠페인 기획·스토리보드 | GC-1(Kraft Heinz 8주 → 8시간) | 1 | A10 | ● |  |
| A-04 | 상품·광고 영상 생성 | GC-1(L'Oréal·Authentic Brands Veo), AWS-1(상품 영상), DL(AI-enabled creative tools) | 3 | A02 | ● |  |
| A-05 | 시장·로케일별 이미지·카피 현지화 | GC-1(Puma 인도 CTR +10%, Swarovski 현지화 10배, Levi's), NV-1(Catalog Enrichment 로케일), DL(Language translation at scale), SH(번역 동기화) | 4 | A06 | ● |  |
| A-06 | 영상 더빙·립싱크 현지화 | NV-1(Content Localization) | 1 | X-A07 | ◐ |  |
| A-07 | 브랜드 톤·언어 어시스턴트 | GC-1(Estée Lauder 'Ella'), DL(Marketing content multiplier) | 2 | A06·A05 | ● |  |
| A-08 | 개인화 CRM 메시지(이메일·푸시·알림톡) | MS-R(Dynamic content creation), MS-L(personalized-marketing), AWS-1(개인화 이메일), GC-1(Swarovski 오픈율 +17%), DL(Connected customer) | 5 | A04 | ● |  |
| A-09 | 고객 세분화·마이크로 세그먼트 발견 | NV-2(고객 분석·세분화), MS-G(마이크로 세그먼트), MS-L(personalized-marketing 오디언스) | 3 | A04·M-A8 | △ | A04는 세그먼트를 입력으로 받는다. 세그먼트를 찾아내는 화면은 없다 |
| A-10 | 장바구니 이탈 복구 | MS-L(cart-abandonment-recovery), GC-1(Natura WhatsApp 구매 전환 +112%), SH(WhatsApp 자동 복구) | 3 | M-A7 | ◐ |  |
| A-11 | 멤버십 이탈 방지·윈백 | MS-L(customer-loyalty-rewards, customer-sentiment-churn) | 1 | M-A8 | ◐ |  |
| A-12 | 1:1 실시간 오퍼(Next best action) | MS-L(next-best-action), GC-1(Target Circle 개인화 오퍼), MS-G(Ospree Duty Free 전환 +22%) | 3 | M-C6·X-F02 | ◐ |  |
| A-13 | 브랜드·법규 컴플라이언스 검수 | MS-G(Content Guardian), MS-L(content-launch-clearance), AWS-2(영상 콘텐츠 컴플라이언스), DL(규정 준수 마케팅 자료) | 4 | A05 | ● |  |
| A-14 | 콘텐츠 성과 측정 → 다음 생성에 반영 | MS-G(Content Grade) | 1 | A04 | △ | A04는 A/B 리포트까지. 결과를 다음 생성 규칙으로 저장하는 루프가 없다 |
| A-15 | 채널·타이밍 캠페인 오케스트레이션 | MS-G(Content Conductor), MS-L(campaign-delivery-optimizer), SH(Campaign Autopilot) | 3 | A04 | △ | 발송 대상·채널은 고르지만 집행 중 재배분이 없다 |
| A-16 | 매장·라디오 오디오 광고 | GC-1(T&C Surf 라디오 카피) | 1 | A11 | ● |  |
| A-17 | 라이브 커머스 진행 | AWS-1(BeLive 라이브 영상 파트너) | 1 | A03 | ● | 목록에는 AI 사용 여부가 적혀 있지 않다 |
| A-18 | 영상 하이라이트·숏클립 편집 | AWS-2(Video content optimization assistant), DL(AI-enabled creative tools: 푸티지 태깅) | 2 | A12 | ● |  |
| A-19 | 라이브 커머스 채팅 모더레이션 | AWS-2(Live chat content moderation with GenAI, 2026-04) | 1 | — | ○ |  |
| A-20 | 버추얼 인플루언서·브랜드 페르소나 운영 | GC-1(Magalu 'Lu', 팔로워 1,400만) | 1 | A03 | △ | A03은 방송 진행만. SNS 계정 운영·응대는 없다 |
| A-21 | SNS·커뮤니티 댓글 응대 | GC-1(Nectar 커뮤니티 에이전트) | 1 | 14-A7 | △ | 14-A7은 리뷰 답글 초안만 |
| A-22 | 고객 참여형 맞춤 디자인·POD | GC-1(Puma AI Creator 18만 디자인), SH(Print-on-demand 디자인) | 2 | 15-A03·X-A08 | ◐ |  |
| A-23 | 브랜드 전용 생성 플랫폼 | GC-1(P&G 내부 이미지 플랫폼), DL(Marketing content multiplier) | 2 | X-A09·15-A06 | ◐ |  |
| A-24 | 쇼퍼블 영상·SNS 피드 | SH(Instagram 쇼퍼블 동기화), BCG-A(에이전트 유입 고객용 영상·UGC) | 2 | X-A03 | ◐ |  |
| A-25 | 기획전·랜딩 페이지 생성 | SF(Figma → Page Designer AI), SH(Canvas 스토어 디자인) | 2 | M-A10 | ◐ |  |
| A-26 | 오디오 콘텐츠(팟캐스트형 상품 소개) | NV-1(PDF-to-Podcast) | 1 | M-A6 | ◐ |  |

### B 상품·카탈로그 (22)

| ID | 유스케이스 | 출처 | 출처 수 | 매핑 | 판정 | 메모 |
|---|---|---|---|---|---|---|
| B-01 | 상세설명 자동 생성 | GC-1(Adore Me 월 30–40시간 → 1시간, Belk, Wisconsin Cheese Mart), AWS-1(상품 설명), AWS-2(Generating product descriptions), NV-1(Catalog Enrichment), DL(Marketing content assistant) | 5 | B01 | ● |  |
| B-02 | 스펙시트·문서 → 상품 데이터 | GC-1(Trace One 데이터시트), AWS-2(Product information management) | 2 | B01 | ● |  |
| B-03 | 이미지 기반 속성 추출 | MS-T(Catalog enrichment agent), MS-G(Intelligent catalog enrichment), GC-3(product_attributes_extraction), AWS-2(Product catalog enhancement) | 4 | B02 | ● |  |
| B-04 | 카테고리 자동 분류 | SF(Agentic Product Categorization), MS-T(Catalog enrichment agent) | 2 | B02 | ● |  |
| B-05 | 중복 리스팅 탐지·병합 | GC-1(Miinto 효율 +40%, 전환 +20%) | 1 | B02 | ● |  |
| B-06 | 상품 데이터 품질·준비도 점수 | GC-1(Tokopedia 판매 상품 수 +5%), SF(Custom Readiness Insights), SH(Catalog eligibility check) | 3 | H02·B02 | ● |  |
| B-07 | 협력사 상품 온보딩·오류 해결 | MS-T(온보딩·오류 해결 자동화), BCG-A(3P 셀러 빠른 온보딩·데이터 보강) | 2 | B06·B02 | ● |  |
| B-08 | 상품 이미지 품질·표준화 | GC-1(Casas Bahia 전환 최대 +60%) | 1 | B06 | ● |  |
| B-09 | 리뷰에서 상품 속성 보강 | MS-G(Review mining) | 1 | B02·C07 | △ | 리뷰를 요약하지만 속성으로 되돌려 넣지 않는다 |
| B-10 | 상품 지식그래프 | MS-G(Knowledge graph construction) | 1 | M-B3·X-B02 | ◐ |  |
| B-11 | 페르소나별 상세설명 | AWS-2(Product attribution and personalization) | 1 | X-B03 | ◐ |  |
| B-12 | 셀러 리스팅 개선 제안 | AWS-2(Personalized retail seller listings, 2026-12), SH(Sidekick 일괄 수정) | 2 | 15-B06 | ◐ |  |
| B-13 | 사진 → 판매글 | GC-1(Tradera 리스팅 시간 −50%, OLX 광고 자동 작성, Mercari) | 1 | B07 | ● |  |
| B-14 | 포장 뒷면 문구 생성 | GC-1(Ocado 약 5만 상품) | 1 | B03·X-F03 | △ | B03은 검수만, X-F03은 PB 콘셉트 목업 |
| B-15 | 식이·건강 적합성 태그 | GC-1(Spoon Guru 하루 140억 데이터 포인트) | 1 | 15-B05 | ◐ |  |
| B-16 | 3D·AR 상품 시각화 | AWS-2(Realtime 3D product visualization, 2026-12-09), NV-1(3D object generation), AWS-1(SHOWin3D 파트너) | 3 | B04 | ● | B04의 TRELLIS.2는 자체 호스팅 |
| B-17 | 동일·유사 상품 매칭 | GC-1(Mercado Libre 임베딩 매칭) | 1 | B02·F02 | ● |  |
| B-18 | 공공 상품정보 표준 DB 연계 | KR-1(표준 DB 40만 → 100만 건), KR-2(표준데이터 100만 개), KR-4(상품·재고 정보 정비) | 3 | B02 | △ | B02는 자사 표준 카테고리 매핑만. 공공 표준 DB 대조가 없다 |
| B-19 | 디지털 자산(DAM) 태깅·검색 | SF(Content Block Tagging), DL(AI-enabled creative tools) | 2 | B02 | △ |  |
| B-20 | 사내 상품 지식 RAG | GC-1(BuySell 'Buddy'), MS-R(AI-assisted associates) | 2 | B09 | ● |  |
| B-21 | 위조상품 의심 리스팅 탐지 | KR-1(AI 기반 위조상품 모니터링 강화) | 1 | — | ○ |  |
| B-22 | 중고 매입 감정·등급 판정 | GC-1(BuySell Technologies 감정사 이미지 인식) | 1 | B07·14-C11 | △ | 시세 추정은 있지만 상태 등급·진위 의심 신호가 없다 |

### C 쇼핑 경험 (31)

| ID | 유스케이스 | 출처 | 출처 수 | 매핑 | 판정 | 메모 |
|---|---|---|---|---|---|---|
| C-01 | 대화형 쇼핑 어시스턴트 | MS-R(AI shopping assistant), MS-T(Personalized shopping agent), MS-G(Discover), GC-1(Liverpool, Woolworths Olive, Kingfisher, Dunelm, Zazzle), GC-2(Shopping agent), NV-1(Retail Shopping Assistant), SF(Carter), SH(Storefront agent), DL(Virtual shopping assistant), MCK(탐색·검색 1순위), IDC(Expert shopping advisors) | 11 | C01 | ● |  |
| C-02 | 검색창 시맨틱·자연어 검색 | GC-1(Mercado Libre, Lowe's, Toolstation 무결과 2% → 0.1%, GroupBy), AWS-2(Low-cost semantic search), SH(Predictive search, 담기 +8%) | 3 | M-C5 | ◐ |  |
| C-03 | 사진·멀티모달 검색 | GC-1(THE ICONIC 무결과 5% → 약 0, Cia. Hering, Vody), AWS-2(Visual search, Similarity search) | 2 | C02 | ● |  |
| C-04 | 영상 속 상품 찾기 | NV-1(Retail Shopping Assistant 영상 입력), GC-2(영상 입력) | 2 | X-C04 | ◐ |  |
| C-05 | 개인화 추천·크로스셀 | GC-1(425DEGREE 담기 +10%, FamilyMart CTR 4배, PopChill, Casas Bahia), AWS-2(Personalized ecommerce recommendations), NV-1(Personalized search & recs), SF(Cross-Sell/Upsell), SH(Personalized discovery), MS-L(cross-selling) | 6 | 14-C8 | ◐ |  |
| C-06 | 실시간 행동 기반 개인화 | AWS-2(Retail Hyper Personalization), MS-G(Real-time consumer profiling), KR-4(고객 일상 분석) | 3 | M-C6 | ◐ |  |
| C-07 | 테마 컬렉션 자동 확장 | GC-1(Etsy 테마당 80배), SH(Multi-source collections) | 2 | 15-B03 | ◐ |  |
| C-08 | 로그인 고객 기억·맥락 | SF(Authenticated Shopper Context), MS-G(Preference learning) | 2 | C08 | ● |  |
| C-09 | PDP 맥락 Q&A | SF(Page Awareness), GC-1(Varejo de Moda PDP 어시스턴트) | 2 | C14 | ● |  |
| C-10 | 상품 비교 | SF(Product Comparisons), MS-G(Compare), GC-2(Kroger 상품 비교) | 3 | C14·C01 | ● |  |
| C-11 | 리뷰 요약 | GC-1(Best Buy) | 1 | C07 | ● |  |
| C-12 | 선물 추천·행사 장바구니 | GC-1(Best Buy Gift Finder, Reliance '생일파티 계획') | 1 | C05 | ● |  |
| C-13 | 레시피·손글씨 목록 → 장바구니 | GC-2(손글씨 레시피 사진 → 회원 할인 장바구니, Kroger·Woolworths 식단 계획), GC-1(Bunnings 손글씨 목록) | 2 | C04 | ● |  |
| C-14 | 공간 제약 반영 추천 | GC-2(방·공간 제약 확인) | 1 | C10 | ● |  |
| C-15 | 카테고리 전문 어드바이저(와인·향·타이어) | GC-1(Carrefour 대만 AI 소믈리에, La Maison du Whisky, Jo Malone 향 추천, blackcircles 타이어 NPS 79) | 1 | C11·C01 | ● | 뷰티(C11)로 패턴은 있다. 와인·향 버전은 데이터만 바꾸면 된다 |
| C-16 | 가상 피팅 | GC-1(Cia. Hering, Macy's, Varejo de Moda), AWS-2(Virtual try-ons), DL(Seeing is believing) | 3 | C03 | ● |  |
| C-17 | AI 스타일리스트·코디 | GC-1(Omoda 전환 2.5배, Stylitics), MS-L(personalized-shopping-assistant), MS-T(Outfit building), AWS-1(가상 스타일리스트) | 4 | C03·A08 | ● |  |
| C-18 | 사이즈·핏 추천 | DL(Fashion tech) | 1 | C12 | ● |  |
| C-19 | 체형 스캔·개인 아바타 | AWS-1(Bodd 3D 바디 스캔 파트너), AWS-2(Personalized avatar) | 2 | 14-C6 | ◐ |  |
| C-20 | DIY·시공 프로젝트 어드바이저 | GC-1(Home Depot Magic Apron, Bunnings Buddy), GC-2(Lowe's Mylow) | 2 | 15-C06 | ◐ |  |
| C-21 | 시공·설치 전문가 연결 | GC-1(Bunnings 시공업체 연결) | 1 | 15-C06 | △ | 15-C06은 자재 계산까지 |
| C-22 | 호환성 확인(부품·타이어) | GC-1(blackcircles TyreMate) | 1 | X-C10·15-C09 | ◐ |  |
| C-23 | 지점 재고·위치 기반 쇼핑 | SF(Shop the Store), GC-2(지역 매장 실시간 재고), GC-1(Home Depot 매장 모드) | 3 | 15-C07 | ◐ |  |
| C-24 | 음성 쇼핑 | NV-1(음성 주문), AWS-2(Voice AI in-app ordering), GC-1(Wendy's FreshAI) | 3 | C16 | ● |  |
| C-25 | 외식 옴니채널 음성 주문 | GC-2(Food Ordering agent: 앱·웹·전화·키오스크·차량), GC-1(Papa John's), AWS-2(Voice AI drive-thru) | 3 | C18 | ● |  |
| C-26 | 외식 주문 업셀·최적 딜 | GC-2(Upselling and deal-finding) | 1 | C18·C15 | ● |  |
| C-27 | 메신저 쇼핑(LINE·WhatsApp) | GC-1(Shop Global LINE, Natura WhatsApp, Allegro) | 1 | C17 | ● |  |
| C-28 | 혜택 최적화·무료배송 임계 안내 | SF(Approaching Discounts), SH(Discount visibility), NRF(딜 탐색에 AI 사용 31%) | 3 | C15 | ● |  |
| C-29 | 식이·알레르기 맞춤 쇼핑 | GC-1(Spoon Guru 적합성) | 1 | M-C8·15-C08 | ◐ |  |
| C-30 | 쇼핑 에이전트 대화 중 체크아웃 | SH(채팅에서 체크아웃 시작), MS-G(Transact), GC-2(동의 기반 결제) | 3 | C01·H05 | ● |  |
| C-31 | 소비자 가격 비교 렌즈 | GC-1(Comoferta 선반 사진 가격 비교) | 1 | F02 | △ | 리테일러 쪽 가격 감시(F02)만 있다 |

### D 고객 서비스 (18)

| ID | 유스케이스 | 출처 | 출처 수 | 매핑 | 판정 | 메모 |
|---|---|---|---|---|---|---|
| D-01 | 주문·배송·반품 CS 에이전트 | MS-R(AI-enabled customer service), GC-1(Woolworths, Manhattan Associates, Camanchaca), DL(Digital contact center, Customer support on demand), NV-1(AI Virtual Assistant), SF(MCP Server for OMS), IDC(Augmented customer service agents) | 6 | D01 | ● |  |
| D-02 | 전화 음성 상담 | GC-1(Home Depot AI 전화, 10초 안에 용건 파악), GC-2(40개 이상 언어), AWS-2(Voice agents, Amazon Connect CX), NV-1(Nemotron voice agent) | 4 | D01 | ● |  |
| D-03 | 상담원 실시간 어시스트·요약 | GC-1(Best Buy Agent Assist, 통화 후 작업 30–90초 단축), GC-2(Human-assisted support) | 2 | D03 | ● |  |
| D-04 | 통화 QA 자동 채점·트렌드 질의 | GC-2(Adaptive scorecards, 처리 시간 급증 질의), GC-1(Woolworths 실시간 요약) | 2 | D03 | ● |  |
| D-05 | 에스컬레이션 맥락 이관·티켓 처리 | MS-L(ai-customer-assistant), GC-1(Mercari AI-Driven CS, 업무 −20% 이상) | 2 | D04 | ● |  |
| D-06 | 반품·불만 심사(사진·정책) | MS-L(returns-complaints-resolution), AWS-2(Agentic complaint management), GC-2(파손 가전 사진 검토) | 3 | D02 | ● |  |
| D-07 | 한 번에 해결(셰이드 매칭·현지 교체·보상) | GC-2(Active problem solving) | 1 | D02·C11 | ● |  |
| D-08 | 배송 지연 선제 안내 | MS-L(order-status-communication), MS-G(고객이 느끼기 전 예외 해결) | 2 | M-D3 | ◐ |  |
| D-09 | 보증 등록·A/S 사전 점검 | MS-L(warranty-registration) | 1 | M-D6 | ◐ |  |
| D-10 | 사기 탐지·조사 | MS-L(fraud-detection-alert), AWS-2(Transactional fraud detection), NV-1(Financial fraud detection), GC-1(Grupo Boticário 실시간 사기 방지), SH(위험 요인을 보여 주는 사기 차단), MS-R(e-book: 사기 방지) | 6 | X-D01 | ◐ |  |
| D-11 | 차지백·결제 분쟁 대응 | SH(AI 차지백 대응문, 미수령 분쟁 승소 +60%) | 1 | X-D02 | ◐ |  |
| D-12 | 상담원 교육 시뮬레이션 | AWS-2(AI-assisted call center agent training), GC-2(시뮬레이션 교육) | 2 | D05 | ● |  |
| D-13 | 상담 기록 → 에이전트 자동 생성 | GC-2(AI-builds-AI) | 1 | X-D05 | ◐ |  |
| D-14 | 매장 전화 의도 분석 → 점포 이슈 | GC-2(Kroger) | 1 | 15-D01 | ◐ |  |
| D-15 | 상담원·직원 대리 주문 | SF(Order on Behalf of Support) | 1 | D01 | △ | D01은 조회·반품 접수까지 |
| D-16 | 설치·수리 기사 배차·첫 방문 해결 | MS-L(field-service-dispatch, first-time-fix) | 1 | — | ○ |  |
| D-17 | 커넥티드 제품 원격 진단·선제 연락 | AWS-2(Smart products device telemetry + Amazon Connect) | 1 | — | ○ |  |
| D-18 | 서비스 예약(설치·상담) | GC-1(Best Buy Agent Assist 예약) | 1 | M-E5 | ◐ |  |

### E 매장 운영 (31)

| ID | 유스케이스 | 출처 | 출처 수 | 매핑 | 판정 | 메모 |
|---|---|---|---|---|---|---|
| E-01 | 매장 직원 코파일럿 | MS-R(AI-assisted associates), MS-T(Store operations agent), MS-L(store-associate-copilot), GC-1(Victoria's Secret, FairPrice 직원 1.2만 명), AWS-1(AI Agent Companion 파트너), AWS-2(AI at the Edge for Retail), NV-1(Store copilots) | 7 | E01 | ● |  |
| E-02 | 대화형 POS·엔드리스 아일 | SF(Agent for Store Associates, GA 2027-01), MS-D(D365 Commerce 대화형 POS 템플릿, Preview 2026-12) | 2 | E01 | △ | E01은 재고 조회까지. 고객 대신 주문·결제 링크가 없다 |
| E-03 | 진열·결품 비전 점검 | DL(Vision-enabled store operations), GC-1(Arpalus, Honeywell, Home Depot Sidekick), NV-1(재고 관리), AWS-1(컴퓨터 비전), RTP(매장 상태 비전), MCK(매장 단위 결품 위험) | 6 | E02 | ● |  |
| E-04 | 플래노그램 준수 점검 | DL(Store shelf placement compliance), AWS-2(Managing planograms) | 2 | E02 | ● |  |
| E-05 | 작업 우선순위·교대·인력 계획 | MS-R(AI-powered workforce), MS-T(인력·KPI 추천), GC-1(Home Depot Sidekick 작업 우선순위), AWS-2(Workforce management), MCK(트래픽 기반 인력 예측), DL(Next-generation store operations) | 6 | 15-E01 | ◐ |  |
| E-06 | 점장 데일리 브리핑·예외 알림 | MS-R(Store insights and execution), MS-T(예외 플래그·운영 추천) | 2 | E04 | ● |  |
| E-07 | 매장 실행 피드백 → 본사 | BCG-M(Store execution agent), RTP(매장 운영 대응) | 2 | E04·X-E05 | ● |  |
| E-08 | 교대 인수인계·현장 허들 보드 | MS-L(tiered-huddle-board) | 1 | M-E1 | ◐ |  |
| E-09 | CCTV 분석(혼잡·대기열·계산대 오픈) | NV-1(Video Search and Summarization), AWS-2(Retail video analytics), RTP(트래픽에 맞춘 계산대 오픈) | 3 | E06 | ● |  |
| E-10 | 동선 기반 레이아웃 개선 | BAIN(영상 동선 요약 → 레이아웃 변경), NRF(VDC: 매장 레이아웃 계획) | 2 | E06·X-E04 | △ | E06은 혼잡 히트맵까지. 레이아웃 변경안이 없다 |
| E-11 | 매장 디지털 트윈 시뮬레이션 | MCK(디지털 트윈), NV-1(Store simulation) | 2 | X-E04·14-F7 | ◐ |  |
| E-12 | 셀프계산대·손실 방지 | NV-1(Asset protection), NRF(VDC: 손실 방지·셀프 계산), AWS-1(손실 방지) | 3 | X-E02 | ◐ |  |
| E-13 | 조직적 소매 범죄(ORC) 사건 연결 | MS-R(Auror Crime Intelligence 파트너) | 1 | — | ○ |  |
| E-14 | 매장 설비 고장 → 작업지시 | MS-L(asset-maintenance-forecast), AWS-2(Restaurant monitoring agents) | 2 | M-E2·X-E06 | ◐ |  |
| E-15 | 냉장 설비 예지보전·콜드체인 | MS-L(asset-maintenance-forecast), NV-2(추적성) | 2 | 15-E06·M-E3 | ◐ |  |
| E-16 | 매장 에너지·냉난방 최적화 | AWS-1(BrainBox AI × Sleep Country 탈탄소), AWS-2(Smart and sustainable buildings), MS-R(Schneider Electric 파트너) | 3 | — | ○ |  |
| E-17 | 전자가격표(ESL) 가격 반영 | AWS-1(Last Yard ESL 파트너), MS-R(VusionCloud 파트너) | 2 | F05 | △ | 가격 결정(F05)만 있고 매장 반영 단계가 없다 |
| E-18 | 매장 로봇(선반 스캔·진열) | GC-1(Simbe ROI 4배), NV-2(매장 로봇), DL(Programmable robots), KR-3(휴머노이드) | 4 | — | ✕ |  |
| E-19 | 무인 매장·프릭션리스 결제 | DL(Autonomous stores), NV-1(Autonomous checkout), GC-1(Cainz), MS-R(AiFi·1MRobotics 파트너) | 4 | — | ✕ |  |
| E-20 | 스마트 카트 | GC-1(FairPrice), NV-1(Caper Cart) | 2 | — | ✕ |  |
| E-21 | 바코드 없는 상품 이미지 인식 계산 | GC-1(Lush Lens, 계산 대기 3분) | 1 | — | ○ |  |
| E-22 | 직원–고객 실시간 통역 | GC-1(Nuts.com 실시간 통역), GC-2(40개 이상 언어) | 2 | E05 | ● |  |
| E-23 | 디지털 휴먼 키오스크 | NV-1(Digital Human) | 1 | E03 | ● |  |
| E-24 | 클라이언텔링(고객 인식·VIP 제안) | SH(In-store recognition, 인식 고객 LTV 약 60% 높음), SF(직원에게 고객 선호 기반 추천) | 2 | 14-E7 | ◐ |  |
| E-25 | 판매원 교육·직무 준비 | MS-R(Workforce readiness), GC-2(시뮬레이션 교육) | 2 | D05 | ● |  |
| E-26 | 매장 엣지·오프라인 AI | AWS-2(AI at the Edge for Retail), GC-1(McDonald's 엣지, GPC 매장 분산 클라우드) | 2 | 14-E5 | ◐ |  |
| E-27 | 외식 매장 관제(주방 장비·식자재) | AWS-2(Restaurant monitoring agents), GC-1(Atlas 레스토랑 AI OS) | 2 | X-E06 | ◐ |  |
| E-28 | 신선식품 발주 코치 | GC-1(Fortenova 신선 발주 도우미), DL(부패 재고를 줄이는 재고 계획) | 2 | 14-E2 | ◐ |  |
| E-29 | 매장 IT 헬프데스크(POS·기기 장애) | GC-1(7-Eleven Vietnam 해결 시간 −50%, Falabella 2시간 → 30분) | 1 | M-E2 | △ | M-E2는 냉장 설비 고장 기준 |
| E-30 | 매장 픽업·배달 피킹 최적화 | MS-G(Routing fulfillment), KR-3(피킹 자동화) | 2 | 15-F04 | △ |  |
| E-31 | 프랜차이즈 메뉴·가격 일괄 변경·점포 분석 | GC-2(Operator analytics, 수천 개 매장 일괄 변경) | 1 | C18·G01 | △ |  |

### F 머천다이징·가격·공급망 (39)

| ID | 유스케이스 | 출처 | 출처 수 | 매핑 | 판정 | 메모 |
|---|---|---|---|---|---|---|
| F-01 | 수요예측 | MS-R(Demand planning and forecasting), MS-G(Sense), GC-1(Coop 정확도 +43%, OTTO 최대 +30%, Tchibo, GPA, Grupo Boticário 결품 최대 −40%), AWS-2(Demand forecast for retail), DL(Consumer demand planning), BCG-R(선도 영역), NV-2(수요예측), RTP(수요예측) | 8 | F01 | ● |  |
| F-02 | 자동 발주·보충 | MS-G(Optimizing replenishment), RTP(자율 재주문), DL(Next-generation store operations) | 3 | F01 | ● |  |
| F-03 | 초기 배분·재고 포지셔닝 | MS-G(Positioning inventory, allocation), MS-L(inventory-visibility: 배분 제안) | 2 | F01·M-F1 | △ | 발주량과 매장 간 이동은 있지만 시즌 초기 배분이 없다 |
| F-04 | 매장 간 재고 재배치 | MS-L(inventory-rebalancing), NV-2(실시간 재고 재배치), RTP(재고 이동 제안) | 3 | M-F1 | ◐ |  |
| F-05 | 크로스채널 재고 가시성 | MS-L(inventory-visibility), MS-R(Predictive visibility) | 2 | M-F1·E01 | ◐ |  |
| F-06 | 결품 대응 컨트롤타워 | BCG-O(AVA coordinator), MCK(결품 위험 감지·보충 조정), BCG-M(Inventory agent) | 3 | M-F5 | ◐ |  |
| F-07 | 재고는 있는데 진열 안 됨 탐지 | BCG-O(Store inventory and shelf execution agent) | 1 | E02 | △ | E02는 사진 판정만. 재고 데이터와 맞춰 매출 영향 순으로 정렬하지 않는다 |
| F-08 | 공급사·DC 입고 준비도 감시 | BCG-O(Supplier and DC readiness agent) | 1 | M-F4·M-F5 | △ |  |
| F-09 | 결품 근본 원인·학습 | BCG-O(Root cause and learning agent), MS-G(Learn) | 2 | M-F5 | △ |  |
| F-10 | 공급망 교란·공급사 리스크 경보 | MS-L(supply-chain-disruption-alert, supplier-risk-monitoring), AWS-1(Nova 교란 감지·재고 재배분), MS-R(Predictive visibility and risk), MS-G(교란 시뮬레이션), DL(Supply chain optimization, Autonomous supply chain operations) | 5 | M-F4·X-F06 | ◐ |  |
| F-11 | 가격 최적화 | MS-R(Price and promotion optimization), BCG-M(Pricing agent, Value agent), BCG-R(선도 영역), NV-2(동적 가격), RTP(가격 조정), AWS-2(Retail pricing agent), GC-1(Revionics 대화형 가격 에이전트), SH(Smart Pricing), DL(Dynamic pricing and inventory optimization) | 9 | F05 | ● |  |
| F-12 | 경쟁사 가격 모니터링 | BCG-M(경쟁가 감시), MS-L(competitive-intelligence) | 2 | F02 | ● |  |
| F-13 | 프로모션 증분·잠식·일정 충돌 | BCG-M(Promotion agent), DL(Planning for promotions) | 2 | F05 | △ | F05는 사전 시나리오 중심. 사후 증분·잠식 분석이 없다 |
| F-14 | 프로모션·특가 후보 선정 | GC-1(Woolworths 차세대 프로모션) | 1 | F03·14-F2 | ● |  |
| F-15 | 마크다운·클리어런스 | MS-G(마크다운 위험), DL(부패 재고 감소) | 2 | M-F2 | ◐ |  |
| F-16 | 구색 최적화 | MS-R(Assortment and category orchestration), DL(Items assortment planning), BCG-M(Assortment agent), BCG-R(가격·구색), MCK(구색·카테고리 결정) | 5 | M-F3 | ◐ |  |
| F-17 | 매장별 공간·플래노그램 계획 | BCG-M(Assortment, space and inventory agent), AWS-2(Managing planograms) | 2 | M-F3·X-E03 | ◐ |  |
| F-18 | 바잉 플랜·OTB(머천다이즈 재무 계획) | MS-R(Merchandise planning: buy plans, Board·o9 파트너) | 1 | M-F6 | △ | M-F6은 시즌 출시 결정까지. 매입 한도·수량 계획이 없다 |
| F-19 | 머천다이징 오케스트레이터 | BCG-M(Orchestration agent) | 1 | F05 | △ | F05는 가격·프로모션만 조정 |
| F-20 | 원가 변동 분석 → 협상 근거 | BCG-M(Cost and negotiations agent) | 1 | F04 | △ |  |
| F-21 | 공급사 협상 | NV-2(공급사 협상), BCG-M(Cost and negotiations agent) | 2 | F04 | ● |  |
| F-22 | 소싱·공급사 협업 | MS-R(Intelligent sourcing and supplier collaboration), MS-L(procurement-supplier-collaboration), SH(Product sourcing via agents) | 3 | 14-F5·X-F10 | ◐ |  |
| F-23 | 창고 운영 멀티에이전트·병목 | NV-1(Multi-Agent Intelligent Warehouse), MS-R(Connected warehousing and transportation), NV-2(창고 physical AI) | 3 | X-F05·15-F03 | ◐ |  |
| F-24 | 물류센터 AI 표준모델(공간·작업 표준화) | KR-3(공간 재설계·업무 표준화·입출고·피킹 자동화), KR-1(AI 자동화 풀필먼트센터) | 2 | X-F05 | △ |  |
| F-25 | 주문 출고지 라우팅 | SF(Cost-Based Order Routing), MS-G(Routing fulfillment) | 2 | X-F07·15-F04 | ◐ |  |
| F-26 | 배송 경로 최적화(라스트마일·차량) | DL(Fleet network optimization, Fleet telemetry & route optimization), NV-1(cuOpt 라스트마일), BCG-R(운송 최적화 선도 영역), KR-1(배송시간 −10%·총배송비 −20% 목표) | 4 | — | ○ |  |
| F-27 | 배송 약속(ETA) 예측 | SF(Shipping and Delivery Estimates) | 1 | 14-F6 | ◐ |  |
| F-28 | 품절 대체상품 | MS-G(Substitutions) | 1 | X-C09 | ◐ |  |
| F-29 | 서비스 수준·비용 성과 → 정책 학습 | MS-G(Learn: 서비스 수준·마진·풀필먼트 비용) | 1 | F01 | △ |  |
| F-30 | 신상품 개발 | BCG-R(CPG 콘셉트·혁신), DL(AI-orchestrated product design), AWS-2(Generating food concepts) | 3 | F06 | ● |  |
| F-31 | PB 식품 콘셉트·배합 | AWS-2(Generating food concepts) | 1 | X-F03 | ◐ |  |
| F-32 | 상품 이력·추적성 | NV-2(추적성 38%), AWS-2(Product traceability) | 2 | M-F8 | ◐ |  |
| F-33 | 신선 입고 품질 판정 | NV-1(Metropolis 품질 검사) | 1 | X-F09 | ◐ |  |
| F-34 | CPG 매출 성장 관리(RGM) | BCG-R(Revenue growth management), DL(Planning for promotions) | 2 | F05·X-F02 | △ |  |
| F-35 | CPG 거래처 계획 | BCG-R(Customer planning) | 1 | — | ○ |  |
| F-36 | 디지털 셸프 모니터링(CPG) | BCG-R(Digital shelf), BCG-A(에이전트 노출) | 2 | F02·X-B04·H03 | △ |  |
| F-37 | 거래 조건·리베이트 관리 | MS-R(B2B commerce and trade agreements) | 1 | X-I03 | △ |  |
| F-38 | 물류센터 로봇(피킹·입고 분류·AMR) | DL(Robotic stowing & picking, Vision-guided induction, AMR), KR-3(로봇·AI 융합), NV-1(Isaac Sim) | 3 | — | ✕ |  |
| F-39 | 통합 사업 계획(S&OP) | DL(Integrated business planning) | 1 | F01·M-F6 | △ |  |

### G 리테일미디어·인사이트 (20)

| ID | 유스케이스 | 출처 | 출처 수 | 매핑 | 판정 | 메모 |
|---|---|---|---|---|---|---|
| G-01 | 본사 데이터 에이전트(자연어 → SQL) | GC-1(Grupo Coppel 며칠 → 몇 분, NotCo SAP 질의, Gordon Food Service, Product Genius), AWS-2(Retail analytics using GenAI, Agentic data analyst), SH(ChatGPT 사이드바), SF(Order Management Insights for Slack), DL(Data access for all) | 5 | G01 | ● |  |
| G-02 | 실시간 운영 인사이트 | MS-G(Iceland Foods Fabric Real-Time Intelligence), GC-1(Morrisons 최대 15분 지연) | 2 | G01 | △ | G01은 일 단위 분석 중심 |
| G-03 | 리뷰·VOC·NPS 분석 | GC-1(Mattel 처리량 100배, SBF NPS 분류 정확도 16% → 84%, Etsy), MS-L(product-feedback-synthesizer), AWS-2(Sentiment analysis) | 3 | G02 | ● |  |
| G-04 | 소비자 감성·트렌드 센싱 | BCG-M(Consumer sentiment agent), MS-G(Content Scout), MS-R(Consumer and competitive insights) | 3 | G03 | ● |  |
| G-05 | 소비자 인사이트 리서치 에이전트 | GC-1(Mars 상품·소비자 데이터 에이전트), MS-R(Consumer insights), DL(Next-level market intelligence) | 3 | G06 | ● |  |
| G-06 | 경쟁 인텔리전스(신상품·판촉·구색) | MS-L(competitive-intelligence), MS-R(Competitive insights) | 2 | F02·G06 | △ | F02는 가격만 |
| G-07 | 합성 쇼퍼 사이트 시뮬레이션 | SH(SimGym, Tested recommendations) | 1 | X-G04·15-G03 | ◐ |  |
| G-08 | 합성 소비자 패널(선호 시뮬레이션) | DL(Next-level market intelligence: 소비자 선호 시뮬레이션) | 1 | G05 | ● |  |
| G-09 | 리테일 미디어 셀프서브 광고 | AWS-1(Amazon Ads 크리에이티브), AWS-2(Advertising agents), SH(Campaign Autopilot), BCG-A(오프사이트·매장 확장) | 4 | G04 | ● |  |
| G-10 | 광고 입찰 최적화 | AWS-2(Agentic bidding) | 1 | G04 | △ |  |
| G-11 | 광고 증분 효과 측정 | BCG-A(1P 거래 데이터로 증분 측정) | 1 | G04 | △ |  |
| G-12 | 오디언스 데이터 수익화·클린룸 | MS-R(Data enrichment and monetization) | 1 | G04 | △ |  |
| G-13 | 매장 리테일 미디어(사이니지) | NV-1(In-store retail media), BCG-A(매장으로 확장) | 2 | X-G03·14-G7 | ◐ |  |
| G-14 | 쇼핑 에이전트 안 스폰서드 프롬프트 | BCG-A(자사 에이전트 안 스폰서드 프롬프트) | 1 | 15-G01 | ◐ |  |
| G-15 | 외부 AI 플랫폼 광고 | SH(ChatGPT Ads), BCG-A(외부 AI 플랫폼 스폰서드 노출) | 2 | 14-G4 | ◐ |  |
| G-16 | 마케팅 ROI·예산 재배분 | DL(Efficient marketing spend, AI-supported budget allocation), SH(Unified marketing reports), BCG-A(에이전트 유입·간접 트래픽 측정) | 3 | 14-G2·G01 | △ | 14-G2는 AI 채널 유입 분석만. 예산 재배분 시나리오가 없다 |
| G-17 | 셀러·브랜드 진단 리포트 | SH(Growth guidance, Collective analytics), SF(Contextual Insights) | 2 | 14-G3·X-G02 | ◐ |  |
| G-18 | 출점 입지 분석 | GC-3(Retail AI Location Strategy) | 1 | X-G01·M-G3 | ◐ |  |
| G-19 | 옴니채널 여정 마찰 분석 | MS-L(omnichannel-engagement), AWS-1(Woodmark E-Commerce Analysis 파트너), MS-R(Contentsquare 파트너) | 3 | G01 | △ | G01로 질의는 되지만 채널 간 이탈 지점을 찾는 화면이 없다 |
| G-20 | 고객 ID 통합·360 뷰 | MS-R(Data enrichment: 리테일 데이터 통합), KR-4(현장 데이터 자산화, 온·오프라인 통합) | 2 | — | ○ |  |

### H 에이전틱 커머스 (18)

| ID | 유스케이스 | 출처 | 출처 수 | 매핑 | 판정 | 메모 |
|---|---|---|---|---|---|---|
| H-01 | 커머스 기능 MCP 노출 | MS-G(MCP·ACP 상호운용), SF(MCP Server for OMS), SH(One MCP for agents), MS-D(D365 Commerce MCP 서버), KR-4(AI 연동 거래 인프라) | 5 | H01 | ● |  |
| H-02 | AI 채널 상품 피드(UCP·ACP) | SF(UCP Integration), SH(Google AI sales, Catalog compare-at prices), BCG-A(피드·API로 상품·재고·가격 공유) | 3 | H02 | ● |  |
| H-03 | 외부 에이전트 체크아웃 | SH(Shop Pay in agents, Shop skill), SF(UCP checkout), NV-1(Retail Agentic Commerce), NRF(에이전트 대리 구매), BCG-A(체크아웃은 자사 플랫폼에) | 5 | H05 | ● |  |
| H-04 | 에이전트 접근 정책·봇 검증 | BCG-A(개방·선별·방어 선택), SF(Verified Bot Matching), NRF(AI 위협 방어) | 3 | H04 | ● |  |
| H-05 | GEO·에이전트 노출 진단 | BCG-A(에이전트 결과 누락 원인 수정), BCG-R(디지털 셸프 가시성), AWS-1(Pattern GEO Scorecard), KR-4(개인비서 AI 쇼핑 확산) | 4 | H03 | ● |  |
| H-06 | 브랜드 에이전트 ↔ 개인 에이전트(A2A) | NV-1(Agent-to-agent), GC-1(Unilever 글로벌 브랜드 쇼핑, Ulta AI Mode) | 2 | H06 | ● |  |
| H-07 | 위임 구매 | NRF(에이전트 대리 구매), MS-G(Autonomous order execution) | 2 | H07 | ● |  |
| H-08 | AI 채널 지식베이스 승인(/ask) | SH(Knowledge base review, /ask endpoint) | 1 | X-H03 | ◐ |  |
| H-09 | WebMCP 도구 선언 | SH(WebMCP tools) | 1 | X-H04 | ◐ |  |
| H-10 | 멀티브랜드·크로스몰 장바구니 | SH(Multi-brand cart, Universal checkout) | 1 | X-H01 | ◐ |  |
| H-11 | 에이전트로 스토어 생성 | SH(Store preview via CLI, Canvas in AI agents) | 1 | X-H07 | ◐ |  |
| H-12 | 외부 어시스턴트에서 스토어 운영 | SH(Grok·Gemini·Copilot 커넥터), SF(Commerce Operations MCP and Agent Plugins) | 2 | 14-I3 | ◐ |  |
| H-13 | B2B 메신저 재주문 | SF(Carter for Buyers) | 1 | X-H05 | ◐ |  |
| H-14 | B2B 계약 카탈로그 검색·견적 | SH(B2B search), MS-R(B2B commerce) | 2 | X-H06 | ◐ |  |
| H-15 | 위임 토큰·한도 기반 주문 | NRF(거버넌스·보안 기반) | 1 | M-H3 | ◐ |  |
| H-16 | 매장 위치·실시간 재고 에이전트 노출 | SH(AI store-location discovery), BCG-A(실시간 재고 제공), SF(Shop the Store) | 3 | H01·H02 | △ | 상품 피드·장바구니만. 매장 위치·지점 재고 도구가 없다 |
| H-17 | 에이전트용 멤버십 혜택 표현 | BCG-A(Loyalty for agents: 회원가·배송 보장·포인트 현금가치) | 1 | — | ○ |  |
| H-18 | 에이전트 유입 고객 회원 전환 | BCG-A(에이전트 유입 쇼퍼 등록·로열티 가입) | 1 | H05 | △ |  |

### I 본사·백오피스 (24)

| ID | 유스케이스 | 출처 | 출처 수 | 매핑 | 판정 | 메모 |
|---|---|---|---|---|---|---|
| I-01 | HR·복리후생 Q&A | MS-L(ask-hr, benefits-enrollment-assistant) | 1 | 15-I03 | ◐ |  |
| I-02 | 구매 요청·조달 심사 | MS-L(procurement-agent, procurement-support) | 1 | M-I2 | ◐ |  |
| I-03 | 계약 위험 검토·계약서 초안 | MS-L(contract-risk-review), DL(Drafting contracts and SoWs) | 2 | I03 | ● |  |
| I-04 | 공급사 제안서 비교·평가 | GC-1(Mood Fabrics 벤더 600곳 이상, Grupo Dia) | 1 | I06·M-I1 | △ |  |
| I-05 | 가맹·B2B 주문서 검증 | MS-L(order-entry-validation), GC-1(Unilever 하루 7.5만 주문 디지털화) | 2 | M-I6 | ◐ |  |
| I-06 | ERP 예외(AP·AR) 해결 | AWS-2(Agentic ERP AP/AR exception handling) | 1 | X-I01 | ◐ |  |
| I-07 | 판촉비 공제 매칭 | AWS-2(Trade promotion deduction agents) | 1 | X-I03 | ◐ |  |
| I-08 | 문서 위변조·영수증 사기 | AWS-2(Fraud detection with IDP) | 1 | M-A9 | △ |  |
| I-09 | 공급사 클레임 | MS-L(supplier-claim-engagement) | 1 | M-I7 | ◐ |  |
| I-10 | 커머스 장애 원인 분석·로그 이상 탐지 | SF(AI-Powered Anomaly Detection) | 1 | M-I4·X-I06 | ◐ |  |
| I-11 | 보안 운영(SOC) | GC-1(Etsy·Dunelm SecOps), MS-R(Best Buy 보안 자동화, 해결 20% 단축) | 2 | — | ✕ |  |
| I-12 | 개발 생산성(코드 에이전트·마이그레이션) | GC-1(Wayfair 환경 구성 55% 단축, Leroy Merlin PR 분석), MS-R(Ahold Delhaize 엔지니어링 +40%), SF(AI Migration Toolkit), AWS-1(IT effectiveness) | 4 | X-I04 | △ | X-I04는 체크아웃 회귀 테스트 한 가지 |
| I-13 | 임직원 문서·메일·회의 생산성 | GC-1(Workspace 사례 다수), MS-R(Levi's Copilot 에이전트) | 2 | — | ✕ |  |
| I-14 | 임직원 리서치·업무 에이전트 허브 | GC-1(FairPrice 1.2만 명, Mars), MS-R(AI-powered workforce) | 2 | 15-I01 | ◐ |  |
| I-15 | 경영 보고·브리핑 팩 | MS-L(briefing-pack-builder, meeting-prep) | 1 | M-G2 | ◐ |  |
| I-16 | B2B 영업 사전 브리핑·크로스셀 | MS-L(cross-selling, account-intelligence) | 1 | 15-I02 | ◐ |  |
| I-17 | 에이전트 거버넌스·비용·신뢰 | NRF(Managing and governing agentic AI), BCG-R(가드레일 안 자동 운영) | 2 | I04 | ● |  |
| I-18 | 모델 라우팅·경량화 | NV-1(LLM Router, Data Flywheel) | 1 | M-I5 | ◐ |  |
| I-19 | ESG·탄소 공시 | AWS-2(ESG reporting from sustainability documents, Sustainability Insights Framework), AWS-1(BrainBox 탈탄소) | 2 | — | ○ |  |
| I-20 | 협력사·셀러 지원 헬프데스크 | SH(Sidekick Business Q&A: 정산·차지백) | 1 | I02 | ● |  |
| I-21 | 중소 유통 사장님용 생성형 AI | KR-1·KR-2(중소유통 생성형 AI 모델 보급) | 2 | 14-A7·14-I5 | ◐ |  |
| I-22 | 정책·약관 페이지 자동 생성 | SH(Auto-generated policies) | 1 | — | ○ |  |
| I-23 | 해외 판매 규정·HS 코드 점검 | KR-3(해외진출 지원 프로젝트) | 1 | A06·14-F5 | △ | 출처 연결이 약하다(KR-3은 사업명만) |
| I-24 | 마켓플레이스 셀러 품질 관리 | BCG-A(셀러 배송·반품 기준 집행) | 1 | I02·I06 | △ |  |

## 6. 풀에만 있는데 여러 목록이 꼽은 항목

목록 3개 이상이 꼽았는데 카탈로그에 없는 항목이다. 카탈로그로 올릴 후보로 본다.

| ID | 유스케이스 | 출처 수 | 출처 | 풀 ID |
|---|---|---|---|---|
| C-05 | 개인화 추천·크로스셀 | 6 | GC-1, AWS-2, NV-1, SF, SH, MS-L | 14-C8 |
| D-10 | 사기 탐지·조사 | 6 | MS-L, AWS-2, NV-1, GC-1, SH, MS-R | X-D01 |
| E-05 | 작업 우선순위·교대·인력 계획 | 6 | MS-R, MS-T, GC-1, AWS-2, MCK, DL | 15-E01 |
| F-10 | 공급망 교란·공급사 리스크 경보 | 5 | MS-L, AWS-1, MS-R, MS-G, DL | M-F4·X-F06 |
| F-16 | 구색 최적화 | 5 | MS-R, DL, BCG-M, BCG-R, MCK | M-F3 |
| A-10 | 장바구니 이탈 복구 | 3 | MS-L, GC-1, SH | M-A7 |
| A-12 | 1:1 실시간 오퍼(Next best action) | 3 | MS-L, GC-1, MS-G | M-C6·X-F02 |
| C-02 | 검색창 시맨틱·자연어 검색 | 3 | GC-1, AWS-2, SH | M-C5 |
| C-06 | 실시간 행동 기반 개인화 | 3 | AWS-2, MS-G, KR-4 | M-C6 |
| C-23 | 지점 재고·위치 기반 쇼핑 | 3 | SF, GC-2, GC-1 | 15-C07 |
| E-12 | 셀프계산대·손실 방지 | 3 | NV-1, NRF, AWS-1 | X-E02 |
| F-04 | 매장 간 재고 재배치 | 3 | MS-L, NV-2, RTP | M-F1 |
| F-06 | 결품 대응 컨트롤타워 | 3 | BCG-O, MCK, BCG-M | M-F5 |
| F-22 | 소싱·공급사 협업 | 3 | MS-R, MS-L, SH | 14-F5·X-F10 |
| F-23 | 창고 운영 멀티에이전트·병목 | 3 | NV-1, MS-R, NV-2 | X-F05·15-F03 |

## 7. 누락 항목 데모 제안

모델은 Azure가 직접 제공하는 것만 쓴다(Foundry 직접 판매 모델과 Azure AI 서비스). fal 경유 모델과 자체 호스팅 모델은 넣지 않았다. 이미지 유사도에는 기존 카탈로그(C02)와 같이 Cohere Embed V5를 넣었고, 대안으로 gpt-6.1-terra 설명문 + text-embedding-3-large를 적었다.

### 7.1 우선 15개

| 순위 | 영역 | 데모 | 화면 (입력 → 출력) | Azure 모델·서비스 | 난이도 | 출처 목록 | 체크리스트 | 재사용 |
|---|---|---|---|---|---|---|---|---|
| 1 | F | 배송 경로 최적화 + 자연어 제약 변경 | 내일 배송 주문·차량·시간창 업로드 → 기사별 경로·순서·ETA·총거리 지도 → "3호차 오후 결근, 냉동 먼저" 입력 → 제약 반영 재계산 → 비용·지연 전후 비교와 변경 이유 | gpt-6.2-sol(제약 해석·설명), Azure Maps Route Matrix·Route Directions, Azure Functions(OR-Tools 경로 계산), Web IQ Weather, Fabric | M | DL, NV-1, BCG-R, KR-1 | F-26 | 14-F6·15-F05(풀) |
| 2 | E | 대화형 POS·엔드리스 아일 | 직원 태블릿에 "이 운동화 260 있어?"(음성) → 이 매장·인근 매장·온라인 재고 → 없으면 고객 대신 주문(택배·매장 픽업) → 결제 링크 문자 → 주문 확인 | gpt-6.2-sol, Voice Live, Azure Speech STT, Foundry IQ, Foundry Agent Service + MCP(재고·장바구니·결제 링크: D365 Commerce MCP 또는 Functions 목업), 결제는 H05처럼 PSP 샌드박스 | M | SF, MS-D, MS-T | E-02, D-15 | E01, H01 |
| 3 | F | 카테고리 상시 머천다이징 에이전트팀 | 카테고리(예: 생수) 선택 → 가격·프로모션·구색·재고·원가 에이전트가 신호 감지(경쟁가 인하, 원가 인상 요청, 판촉 일정 충돌, 결품 위험) → 오케스트레이터가 충돌 정리 → 제안 카드(근거·예상 매출·마진) → MD 승인·반려 → 결정 기록 저장 | gpt-6.2-astra(오케스트레이터), gpt-6.2-sol(전문 에이전트), Microsoft-Decision-1.1(위험 등급), Fabric data agent, Azure ML(탄력성·증분), Microsoft Agent Framework, Foundry Agent Service Memory | L | BCG-M, MCK, MS-R, RTP | F-13, F-19, F-20 | F05, F02, F04, F01 |
| 4 | F | 시즌 바잉 플랜(OTB)·초기 배분 | 다음 시즌·카테고리·예산 → 작년 판매·트렌드·잔여 재고로 OTB 계산 → 스타일·컬러·사이즈별 매입 수량안 → 매장 클러스터별 초기 배분 → 소진율 시뮬레이션 → 바이어 수정·승인 | gpt-6.2-sol, Azure ML(수요·사이즈 커브), Fabric, Code Interpreter(OTB 계산), Foundry Agent Service | M | MS-R, MS-G, MS-L | F-18, F-03 | F01, F06 |
| 5 | A | 고객 세그먼트 자동 발견·페르소나 카드 | 가명 처리한 구매·앱 행동 데이터 → 군집화 → 세그먼트별 이름·규모·특징·대표 행동·추천 채널 카드 → 세그먼트를 고르면 A04 메시지 생성으로 이어짐 | gpt-6.2-sol(세그먼트 해석·명명), text-embedding-3-large, Azure ML 또는 Fabric 노트북(군집화), Fabric | S | NV-2, MS-G, MS-L | A-09 | A04, G05 |
| 6 | A | 콘텐츠 성과 학습 루프 | 집행한 배너·카피·영상과 CTR·전환 → 이긴 소재의 요인 분석(색·모델 컷·혜택 문구) → 규칙을 메모리에 저장 → 다음 생성 프롬프트에 자동 반영 → 채널·시간대 예산 재배분 제안 | gpt-6.1-terra(이미지 요인 분석), gpt-6.2-sol, gpt-image-2.5-flare(재생성), Foundry Agent Service Memory(Preview), Fabric | M | MS-G, MS-L, SH | A-14, A-15 | A01, A04, A10 |
| 7 | B | 위조상품 의심 리스팅 탐지 | 오픈마켓 리스팅(이미지·제목·가격·셀러 이력) → 정품 이미지와 로고·디자인 비교, 정가 대비 가격 이상, 의심 문구 → 의심 점수와 근거 → 권리자 확인 큐 → 판매 중지 안내문 초안. "가품 판정"이 아니라 "의심 신호"로 표시 | gpt-6.1-terra(시각 비교), Cohere Embed V5(이미지 유사도. 대안: terra 설명문 + text-embedding-3-large), Microsoft-Decision-1.1(의심 점수), Foundry IQ(정품·권리자 DB) | M | KR-1 | B-21 | B02, B05 |
| 8 | A | 라이브 커머스 채팅 모더레이션·질문 추출 | 라이브 채팅 스트림 → 욕설·스팸·외부 링크·개인정보 실시간 숨김 → 구매 질문 묶기("사이즈 문의 42건") → 쇼호스트 화면에 질문 Top 3와 답변 초안 → 방송 후 리포트 | Azure AI Content Safety(텍스트), gpt-6-luna(분류·질문 추출), Microsoft-Decision-1.1, Event Hubs, Web PubSub | S | AWS-2 | A-19 | A03, A13 |
| 9 | E | 바코드 없는 상품 이미지 인식 계산 | 계산대 카메라로 빵·과일 촬영 → 후보 3개와 확신도 → 직원 탭으로 확정 → POS 등록 → 오인식 로그로 레퍼런스 사진 보강 | gpt-6.1-terra, Cohere Embed V5(레퍼런스 사진 벡터. 대안: terra 설명문 + text-embedding-3-large), Foundry IQ, Microsoft-Decision-1.1(확신도 임계) | M | GC-1 | E-21 | C02 |
| 10 | E | 매장 에너지·냉난방 최적화 | 매장별 전력·온도·영업시간·날씨 → 낭비 구간(폐점 후 냉방, 문 열림) 탐지 → 설정 변경안과 예상 절감액 → 시설팀 승인 → 전후 비교 | gpt-6.2-sol, Fabric Real-Time Intelligence(이상 감지), Web IQ Weather, Logic Apps, Teams | M | AWS-1, AWS-2, MS-R | E-16 | M-E3(풀) |
| 11 | D | 가전 A/S: 원격 진단 → 기사 배차 | 커넥티드 가전 에러코드·온도 또는 고객 사진 → 원인 추정·자가 조치 안내 → 안 되면 기술·부품·지역·시간창으로 기사 배정 → 출동 전 부품 체크리스트 → 고객 안내 전화 | gpt-6.2-sol, gpt-6.1-terra(사진 진단), Foundry IQ(수리 매뉴얼), Azure Maps, Fabric Real-Time Intelligence, Voice Live | M | MS-L, AWS-2 | D-16, D-17 | B09, M-D6(풀) |
| 12 | G | 옴니채널 여정 마찰 분석 | 웹·앱·매장·CS 이벤트(비식별) → 채널 간 이탈 지점 Top 10(예: 앱에서 매장 픽업 선택 후 이탈) → 원인 가설·영향 매출 → 개선 실험안 → 실험 전후 비교 | gpt-6.2-sol, Fabric data agent, Fabric(이벤트 모델) | M | MS-L, AWS-1, MS-R | G-19 | G01 |
| 13 | I | ESG·탄소 공시 보조 | 협력사 제출 자료·포장 사양·물류 거리 → 배출 계수 매핑 → 스코프 3 산정 초안과 누락 데이터 목록 → 공시 문구 초안 → 근거 표 | Document Intelligence, Content Understanding, gpt-6.2-sol, Foundry IQ(배출 계수·기준서), Code Interpreter(계산) | M | AWS-2, AWS-1 | I-19 | I03 |
| 14 | H | 에이전트용 멤버십 혜택 피드 | 멤버십 규칙(회원가·포인트·무료배송) → 에이전트가 비교할 수 있는 필드("회원 실결제 12,300원", "포인트 현금가치 3%")로 변환 → UCP·ACP 피드와 MCP 응답에 포함 → 외부 에이전트 시뮬레이션에서 노출 확인 → 에이전트로 들어온 비회원에게 가입 안내 | gpt-6-luna, API Management(MCP), Foundry Agent Service, Foundry 평가 | S | BCG-A | H-17, H-18 | H01, H02, H05 |
| 15 | E | 매장 IT 헬프데스크 | 직원이 Teams에 "카드 단말기 E-203" + 화면 사진 → 장애 KB 근거로 단계별 해결 → 허용된 원격 조치(재시작) 실행 → 안 되면 ITSM 티켓 이관 → 반복 장애 통계 | gpt-6.1-terra(화면 사진), gpt-6-luna, Foundry IQ, Foundry Agent Service, Logic Apps, Teams | S | GC-1 | E-29 | E01, M-E2(풀) |

순위는 출처 수, Microsoft 목록 포함 여부, 국내 리테일 적합성, 기존 데모와의 차별성 순으로 매겼다. 2번(대화형 POS)은 Microsoft D365 Commerce 템플릿이 있어 Azure 피치와 바로 연결된다. 3번은 F05를 넓히는 대형 데모라 L로 잡았다.

### 7.2 추가 후보

| 영역 | 데모 | 화면 (입력 → 출력) | Azure 모델·서비스 | 난이도 | 출처 목록 | 체크리스트 |
|---|---|---|---|---|---|---|
| B | 중고 매입 감정·등급 판정 | 중고 명품·전자제품 사진 → 모델 식별·상태 등급·결함 위치 → 진위 의심 신호 → 실거래 시세 기반 매입가 제안 → 감정사 확인 | gpt-6.1-terra, Cohere Embed V5, Foundry IQ, Microsoft-Decision-1.1 | M | GC-1 | B-22 |
| F | 가용성(OSA) 근본 원인·학습 에이전트 | 결품 SKU → 입고·DC·매장 재고·진열 사진(E02)을 함께 봐서 "재고는 있는데 진열 안 됨" 등 원인 분류 → 매출 영향 순 작업 → 반복 원인 학습 | gpt-6.2-sol, Fabric data agent, Microsoft-Decision-1.1, Microsoft Agent Framework | M | BCG-O, MS-G | F-07, F-08, F-09 |
| F | 디지털 셸프 모니터링(CPG) | 리테일러 사이트의 자사 상품 노출 순위·가격·평점·콘텐츠 누락 수집 → 문제 목록 → 개선 요청서 | Browser Automation, gpt-6.1-terra(스크린샷), gpt-6-luna, Fabric | M | BCG-R, BCG-A | F-36 |
| G | 고객 ID 통합·360 요약 | 회원·주문·CS 기록 → 표기 차이(이름·전화·주소)로 같은 고객 후보 쌍 → 병합 판정과 근거 → 고객 360 요약 카드 | gpt-6-luna, Microsoft-Decision-1.1, text-embedding-3-large, Fabric | M | MS-R, KR-4 | G-20 |
| E | 프랜차이즈 메뉴·가격 일괄 변경 | "전 매장 아메리카노 300원 인상, 대학가 제외" → 대상 매장·키오스크·앱 메뉴 변경안 → 승인 → 반영 → 매장별 판매 영향 리포트 | gpt-6.2-sol, Foundry Agent Service + MCP(메뉴·가격), Logic Apps, Fabric data agent | S | GC-2 | E-31 |
| A | SNS·커뮤니티 댓글 응대 | 브랜드 SNS 댓글 → 문의·불만·칭찬·위험 분류 → 답글 초안(브랜드 톤) → 위험 건은 사람 승인 → 상품 피드백은 G02로 | gpt-6-luna, gpt-6.2-sol, Azure AI Content Safety, Microsoft-Decision-1.1, Logic Apps | S | GC-1 | A-20, A-21 |
| I | 해외 판매 규정·HS 코드 점검 | 상품 상세 → 국가 선택 → HS 코드 후보와 근거, 성분·표시 규정 위반 후보, 현지어 표시 문구 → 수출 서류 초안 | gpt-6.2-sol, Foundry IQ(관세율표·국가별 규정), Azure Translator, Document Intelligence | M | KR-3 | I-23 |
| E | ORC 사건 연결·증거 정리 | 점포별 도난 사건 보고서·영상 요약(얼굴 비식별) → 수법·시간·품목이 비슷한 사건 묶기 → 사건 파일·경찰 제출 초안 | Content Understanding(영상 요약), gpt-6.2-sol, text-embedding-3-large, Fabric | M | MS-R | E-13 |
| F | 통합 사업 계획(S&OP) 브리핑 | 판매·수요·공급 계획 불일치 목록 → 시나리오별 재고·매출 영향 → 회의용 결정 안건 초안 | gpt-6.2-sol, Fabric data agent, Azure ML | M | DL | F-39 |
| G | 마케팅 ROI·예산 재배분 | 채널별 비용·매출·AI 채널 유입 → 기여 추정 → 다음 달 예산 재배분 시나리오 3안 | gpt-6.2-sol, Azure ML(MMM), Fabric, Code Interpreter | M | DL, SH, BCG-A | G-16 |
| I | 마켓플레이스 셀러 품질 관리 | 셀러별 배송 지연·반품·문의 지표 → 기준 위반 셀러 → 경고·개선 요청 메시지 초안 → 노출 제한 승인 | gpt-6-luna, Microsoft-Decision-1.1, Fabric, Logic Apps | S | BCG-A | I-24 |
| F | 거래 조건·리베이트 대사 | 공급사 계약서·리베이트 조건 → 매입 실적과 대조 → 미청구·과지급 리베이트 목록 → 정산 요청서 | Document Intelligence, gpt-6.2-sol, Fabric | M | MS-R | F-37 |
| I | 정책·약관 페이지 자동 생성 | 반품·배송·멤버십 내부 규정 → 고객용 정책 페이지·FAQ 초안 → 규정이 바뀌면 영향 페이지 표시 | gpt-6.2-sol, Foundry IQ, A05 검수 재사용 | S | SH | I-22 |
| F | CPG 거래처 계획 | 리테일러별 판매·판촉·재고 → 다음 분기 거래처 계획 초안(물량·판촉·투자) | gpt-6.2-sol, Fabric data agent | M | BCG-R | F-35 |

### 7.3 기존 데모를 넓혀 닫을 수 있는 부분 항목

| 체크리스트 | 방법 |
|---|---|
| B-09 | B02에 "리뷰에서 속성 추출" 단계 추가 |
| B-14 | B03을 "문구 생성 → 검수"로 확장 |
| B-18 | B02에 공공 상품정보 표준 DB 대조 추가 |
| B-19 | B02 태깅을 캠페인 자산에도 적용 |
| C-21 | 15-C06 결과에 시공 업체 연결 단계 추가 |
| C-31 | F02를 소비자용 사진 가격 비교로 변형 |
| E-10 | E06 히트맵에서 레이아웃 변경안 생성 |
| E-17 | F05 승인 후 전자가격표 반영 단계 추가 |
| E-30 | 15-F04에 매장 피킹 순서 추가 |
| F-24 | X-F05를 중소 물류센터 진단으로 변형 |
| F-29 | F01에 서비스 수준·비용 학습 루프 추가 |
| F-34 | F05를 CPG 가격대·팩·판촉 방식 시나리오로 변형 |
| G-02 | G01에 Fabric Real-Time Intelligence 연결 |
| G-06 | F02에 경쟁사 신상품·판촉 감시(Web Search) 추가 |
| G-10, G-11, G-12 | G04에 입찰 최적화·증분 측정·클린룸 오디언스 단계 추가 |
| H-16 | H01 MCP에 매장 위치·지점 재고 도구 추가 |
| I-04 | I06에 공급사 제안 비교표 추가 |
| I-08 | M-A9 영수증 검수에 위변조 판정 추가 |
| I-12 | X-I04 범위 밖. 코드 에이전트는 수평 영역 |

### 7.4 데모로 만들지 않을 항목

| ID | 유스케이스 | 이유 |
|---|---|---|
| E-18 | 매장 로봇 | 로봇 하드웨어가 핵심. 사진 기반 점검은 E02로 시연 |
| E-19 | 무인 매장 | 센서·카메라 인프라가 핵심. 손실 방지 일부는 X-E02로 시연 |
| E-20 | 스마트 카트 | 카트 하드웨어가 핵심 |
| F-38 | 물류센터 로봇 | 로봇·시뮬레이션(Isaac Sim) 영역. 운영 판단은 X-F05로 시연 |
| I-11 | 보안 운영(SOC) | 리테일 고유 업무가 아니고 Sentinel·Security Copilot 영역 |
| I-13 | 문서·메일·회의 생산성 | 리테일 고유 업무가 아니고 M365 Copilot 영역 |

## 8. 열람 한계·주의

- McKinsey 페이지는 세 번 모두 응답 시간 초과였다. 검색 요약에 나온 유스케이스만 반영했다.
- Gartner Hype Cycle for Retail Technologies 2026은 유료(403)라 항목을 확인하지 못했다. Gartner 출처 항목은 없다.
- Bain 유스케이스 라이브러리는 Ceros 인터랙티브 페이지라 본문이 렌더링되지 않았다. 검색 요약에 나온 1건(영상 동선 요약 → 레이아웃)만 반영했다.
- IDC는 2022년판 지출 가이드만 확인했다. 2025–2026판을 확보하면 다시 대조한다.
- AWS NRF 2026·re:Invent 2026 블로그, Agentic Shopping Assistant 신기능 7종 블로그는 본문이 렌더링되지 않았다. AWS는 AWS-1 페이지와 Solutions Library 저장소 목록(AWS-2)으로 대신했다. AWS-2 항목은 저장소 이름과 갱신일 기준이고 README를 모두 읽지는 않았다.
- NRF 보고서는 요약 페이지만 읽었다(본문은 다운로드형).
- △·● 판정은 화면 설명을 기준으로 한 분석자 판단이다. 같은 패턴 재사용(데이터만 교체)은 ●로 봤다.
- 체크리스트는 목록 기준이므로, 목록에 없는 국내 고유 사례(홈쇼핑 심의, AI 비서 대리 상담 등)는 이 표에 나타나지 않는다. 그런 사례는 14 파일과 카탈로그에 이미 있다.
