# 11. Azure LLM·비전·임베딩·문서 모델 상세 (데모 구축용)

> 조사일 2026-12-09. 가격은 Azure Retail Prices API 정가(USD, 1M 토큰 입력/출력, Global Standard, short-context)다 [S5]. Claude는 Anthropic 공시 단가를 CCU($0.01/CCU)로 청구한다 [S9][S47].
> 플랫폼·리전 일반론은 01 보고서를 따른다. KC=Korea Central. 배포 유형 약어: G=Global Standard, DZ=Data Zone(APAC, G 대비 +20%), F=Flex(preview, 약 50%), B=Global Batch(50%), R=Regional Standard, RP=Regional PTU.

**데모 설계에 바로 영향을 주는 사실**
- **GPT-6.x에는 Batch가 없다.**
  - 가격 미터와 Batch 지역표 어디에도 GPT-6.x Batch가 없고, 할인은 F뿐이다. gpt-6.1-terra는 F도 없다.
  - KC에서 B로 쓸 수 있는 모델은 gpt-5.4, 5.4-mini, 5.1, 5, 4.1·4o 계열, o3·o3-mini다 [S2][S5]. 표에 있는 o4-mini는 2026-11-19에 퇴역했다 [S16].
  - 카탈로그 B02·C07의 "gpt-6-luna Batch"는 "gpt-6-luna Flex"로 고쳐야 한다.
- **GPT-6 sol·astra는 Chat Completions로 도구를 호출할 수 없다.**
  - 대상: gpt-6-astra, 6.1-sol, 6.2-astra, 6.2-sol. Chat Completions에 function tools를 보내면 요청이 실패하고, reasoning_effort none도 받지 않는다.
  - 도구 호출은 Responses API로만 한다 [S3].
- **Deep Research 경로가 바뀌었다.**
  - o3-deep-research는 2026-11-19에 퇴역했다(대체 모델 gpt-5.6-sol). Deep Research 도구도 deprecated다 [S4][S22].
  - 대안은 최신 GPT + Web Search(Web IQ)다 [S23]. 카탈로그 G03을 고쳐야 한다.
- **Cohere Embed V5는 Foundry IQ의 네이티브 vectorizer·AML skill·마법사를 지원하지 않는다** [S32]. 앱에서 벡터를 직접 push해야 한다.
- **Claude는 KC에 배포할 수 없다.** 한국 소재 EA 구독과 CSP 구독으로는 구매할 수 없고, SLA 주체는 Anthropic이다 [S7][S8].

---

## 1) 모델 표

| 모델 | 제공 | 상태 | 컨텍스트·모달리티 | 가격(1M 입력/출력) | Korea Central | 메모 | 출처 |
|---|---|---|---|---|---|---|---|
| gpt-6.2-astra | OpenAI(Azure 판매) | GA, 2026-11-17 | 1.05M(입력 922K/출력 128K), 텍스트+이미지→텍스트 | $8/$40 · F $4/$20 · 장문 $16/$60 | G·DZ($9.60/$48)·F ✅ | OpenAI "가장 어려운 작업"용. effort low~max(none 불가) | S1 S2 S3 S5 S11 |
| gpt-6.2-sol | 〃 | GA, 2026-11-17 | 〃 | $2/$10 · F $1/$5 · 장문 $4/$15 | G·DZ($2.40/$12)·F ✅ | OpenAI 권장 "능력·비용 균형". model router 풀 미포함(2026-11-18 기준) | S1 S2 S5 S11 S16 |
| gpt-6.1-sol | 〃 | GA(퇴역 2028-03-11) | 〃 | $2/$10 · F $1/$5 | G·DZ·F ✅ | Voice Live Pro 지원 모델. none 불가 | S1 S3 S4 S5 S26 |
| gpt-6.1-terra | 〃 | GA, 2026-10-26(퇴역 2027-10-26) | 〃 | $1/$5 · 장문 $2/$7.50 · F·B 없음 | G·DZ ✅ / F ❌ | "시각 추론·정밀 computer use·자연스러운 글" 포지션. effort none 지원 | S1 S4 S5 S11 S13 |
| gpt-6-luna | 〃 | GA(퇴역 2028-03-11) | 〃 | $0.10/$0.50 · F $0.05/$0.25 | G·F ✅ / DZ ❌ | 대량·정형 작업용. **Decisions API 유일 지원 모델**. Voice Live Lite | S1 S4 S5 S24 S26 |
| gpt-6-astra / gpt-6-sol | 〃 | GA, 2026-09 | 〃 | $10/$50 · $2/$10 | G·F ✅ | 6.2와 단가 비교 시 참고 | S1 S5 |
| gpt-5.6-sol / terra / luna | 〃 | GA, 2026-07-09(퇴역 2028-01-11) | 1.05M, 텍스트+이미지 | $4/$20 · $2/$12 · $0.20/$1.20(F 50%) | G·F ✅, DZ(sol만) | `reasoning.mode=pro`, Responses multi-agent(preview) | S1 S3 S4 S5 S25 |
| gpt-5.4 / 5.4-mini / 5.4-nano | 〃 | GA(퇴역 2027-09) | 1.05M / 400K / 400K, 텍스트+이미지 | $2.50/$15 · $0.75/$4.50 · $0.20/$1.25 · B 50%(5.4-mini $0.375/$2.25) | G ✅. DZ·B·RP는 5.4·5.4-mini만 | **국내 처리 LLM 경로는 RP뿐**(5.4·5.4-mini·5.2·5·5-mini·4.1 등) | S1 S2 S4 S5 |
| gpt-5-mini / gpt-5-nano | 〃 | GA(퇴역 2027-07-13 / 2027-02-09) | 400K, 텍스트+이미지 | $0.25/$2 · $0.05/$0.40 | G ✅(KC B 표 미기재) | 최저가 레거시 | S1 S2 S4 S5 |
| Claude Opus 5.5 | Anthropic(파트너, CCU) | Azure-hosted GA, 2026-09-22 발표 | 1M/128K, 텍스트+이미지+PDF, 도구(client computer use, web search, MCP connector), structured outputs | $4/$20 · Fast $8/$40(Azure-hosted만) · Batch 50% · US DZ 1.1x | ❌(US 7개 리전·Sweden Central) | Arena 한국어 1위(아래 3절). 4.7 이후 토크나이저는 같은 텍스트에 약 30% 많은 토큰 | S6 S7 S9 S10 S14 |
| Claude Sonnet 5.5 / Haiku 5.5 | 〃 | GA | 1M/128K | $2/$10 · $0.10/$0.50(프롬프트 100K 이하, 초과 시 $0.50/$2.50) | ❌ | Haiku는 분류·추출·라우팅용 | S6 S9 S10 |
| grok-4.7 | xAI(Azure 판매) | GA(퇴역 2027-10-05) | 500K(입출력 합), 텍스트+이미지, 언어 표기 en, 도구 ✅ | $2/$6 · 장문 $4/$12 | G ✅ | GA Grok 4.7부터 최소 6개월 제공 | S1 S2 S4 S5 |
| DeepSeek-V4-Pro / V4-Flash | DeepSeek | GA. V4.1-Flash는 preview | 입력 1M/출력 384K, 텍스트 전용, en·zh, 도구 ✅ | $1.74/$3.48 · $0.19/$0.51(V4.1-Flash $0.30/$1.20) | G ✅(V4.1 지역표 미기재) | 저가 추론 대안 | S1 S2 S4 S5 |
| Kimi-K3.1-Pro | Moonshot | GA, 2026-11-04 | 입력 1M/출력 262K, 텍스트+이미지, en·zh, 도구 ✅ | $2.30/$11.50 | 지역표 미기재, KC 미터 있음(미확인) | Fireworks판(FW-Kimi-K3)은 별도 활성화 필요 | S1 S4 S5 S16 |
| Mistral-Large-3 / mistral-large-4-latest | Mistral | Preview | 텍스트+이미지, **ko 표기**, 도구 ✅ | $0.50/$1.50 · $0.70/$2.10 | G ✅ | mistral-medium-3-5(preview)는 도구 호출 No | S1 S2 S4 S5 |
| Llama-4-Maverick-17B-128E | Meta | GA(퇴역 2027-02-03) | 1M, 텍스트+이미지, ko 미표기, 도구 호출 No(모델표) | $0.25/$1 | G ✅ | 한국어 데모 비권장 | S1 S2 S4 S5 |
| MAI-Thinking-1 | Microsoft | Preview(퇴역 2027-03-02) | 256K, 텍스트 전용, 출력 64K, 도구 ✅ | $2/$8 | G ✅ | 언어 표기 없음 | S1 S2 S4 S5 |
| Microsoft-Decision-1.1 | Microsoft | GA | 입력 32K, 텍스트·JSON·이미지 → 선택지별 보정 확률(설명 생성 안 함) | $0.042(DZ $0.05) | **DZ ✅** | yes/no·다지선다·평점·루브릭 판정 | S1 S2 S5 |
| Phi-4 / Phi-4-multimodal | Microsoft | GA. serverless는 2027-01-17 퇴역(→ Managed Compute) | 16K / 128K(텍스트+이미지+오디오), ko 표기, 도구 No | $0.125/$0.50 · $0.08/$0.32 | G ✅ | 신규 데모 비권장 | S4 S5 S7 |
| Cohere command-a | Cohere | GA(퇴역 2027-02-15) | 입력 131K/출력 8K, 텍스트, ko ✅, 도구 ✅ | $2.50/$10 | G ✅ | — | S1 S2 S4 S5 |

**API 주의사항** [S3][S27][S15]
- **GPT-6 reasoning 기본값**: sol·luna·6.1-sol의 기본 effort는 medium이다. `max`는 GPT-6/5.6 + Responses API에서만 쓸 수 있다.
- **추론 토큰**: 추론 토큰은 출력 단가로 과금된다. 문서는 추론·출력용으로 25K 토큰 여유를 권장한다.
- **비전 입력**:
  - 이미지 한 장당 최대 20MB.
  - `detail=low`는 512×512 한 장으로 처리하고, `detail=high`는 512 타일로 나눠 처리한다.
  - GPT-4o/4.1은 요청당 이미지 50장까지다(GPT-6 한도는 미기재).

### 1-b. 에이전트 도구용 모델

| 도구/모델 | 상태 | 사용 모델 | KC | 메모 | 출처 |
|---|---|---|---|---|---|
| Computer Use tool(`{"type":"computer"}`) | GA | GPT-6.1(sol/terra), GPT-6(astra/luna/sol), gpt-5.4(샘플 기본값). computer-use-preview는 이전 대상 | ❌(East US 2·Sweden Central ✅) | 요청당 스크린샷 1장, 액션 일괄 실행. classic 문서상 gpt-5.4 computer use는 limited access 신청 필요 | S18 S19 S21 |
| Browser Automation tool | GA | 모델 무관(MCP 도구 세트 + Playwright Workspaces 원격 브라우저) | ✅ | Live View, Key Vault 자격증명 주입, **Web Bot Auth 요청 서명**, VNet 사설 앱 접근 | S20 S21 |
| model-router 2025-11-18 | GA. Auto·Messages API·요청별 제어는 preview | 45개 모델(OpenAI 6.1-terra/sol, 6-astra/sol/luna, 5.6, 5.5, 5.4 계열 등 + Claude 5.5/5/4.x + mai-code-2-flash + grok-4.6/4.1-fast/4 + DeepSeek-V4.1-Flash/V3.2 + Llama-4-Maverick + Fireworks GLM-5.3/Kimi-K3) | G·DZ ✅ | 라우팅 수수료 $0.14/1M 입력(DZ $0.154) + 선택 모델 단가. 컨텍스트는 풀 최소값. 이미지는 받지만 라우팅 판단은 텍스트 기준. Claude는 같은 리소스에 G 배포가 있어야 라우팅되므로 KC 리소스에서는 Claude로 라우팅 불가(추정) | S15 S16 S17 S5 |
| Deep Research | 도구 deprecated, o3-deep-research 퇴역(2026-11-19) | 최신 GPT + Web Search. prompt agent에 직접 추가하면 Web IQ, toolbox 경유면 Bing Grounding | Web Search ✅ | Web IQ 데이터는 Azure 컴플라이언스 경계 밖에서 처리될 수 있음 | S4 S22 S23 |
| Responses multi-agent orchestration | Preview | GPT-5.6(문서 기준). GPT-6.x 모델표에도 기능 표기 | Responses 지원 리전 | `multi_agent.enabled`, `max_concurrent_subagents`. reasoning.summary와 함께 쓸 수 없음 | S1 S3 S25 |
| Decisions API(`/openai/v1/decisions`) | 상태 표기 없음 | gpt-6-luna만 | 롤아웃 중(East US 2 제외) | 질문 유형 3가지: predicate(확률), choice, score. 이미지 입력 가능(예: "상품 파손 여부") | S24 |

### 1-c. 비용 티어 (데모 예산용)

| 티어 | 용도 | 후보(1M 입력/출력) | 할인·가산 |
|---|---|---|---|
| T0 판정 | 리뷰 감성, 규정 위반 여부, LLM-judge | Decision-1.1 $0.042, gpt-6-luna Decisions API(예시 응답의 출력 토큰 0) | — |
| T1 대량 | 속성 정규화, 리뷰 요약 | gpt-6-luna $0.10/$0.50, Haiku 5.5 $0.10/$0.50, DeepSeek-V4-Flash $0.19/$0.51, gpt-5.4-nano $0.20/$1.25 | luna F $0.05/$0.25, 5.4-mini B $0.375/$2.25 |
| T2 비전·워커 | 이미지→속성, 브라우저 작업 | gpt-6.1-terra $1/$5, gpt-5.4-mini $0.75/$4.50 | terra는 할인 없음 |
| T3 오케스트레이션 | 쇼핑·CS 에이전트, NL2SQL | gpt-6.2-sol $2/$10, Sonnet 5.5 $2/$10, grok-4.7 $2/$6 | 6.2-sol F $1/$5, DZ +20% |
| T4 고난도 | 협상, 복잡한 정책, 장시간 에이전트 | gpt-6.2-astra $8/$40, Opus 5.5 $4/$20 | astra F $4/$20, Claude Batch 50% |

**공통 단가 규칙** [S5][S9]
- **캐시 읽기**: 6.2-sol $0.10, 6-luna $0.01. Claude는 Opus·Sonnet 5.5가 0.05x다.
- **GPT-6 장문 요청**: 임계 초과 시 입력 2x, 출력 1.5x.
- **Priority 처리**: 약 2x(gpt-6-sol $4/$20).

**예산 예시(추정, 이미지 토큰 수 미검증)**: 1만 SKU × (입력 1,500 + 출력 300 토큰)

| 모델 | 비용 |
|---|---|
| luna Flex | ≈$1.5 |
| terra | ≈$30 |
| 6.2-sol | ≈$60 |

---

## 2) 임베딩·리랭커·문서 모델 표

| 모델/서비스 | 유형·상태 | 사양 | 한국어 | 가격 | Korea Central | 메모·출처 |
|---|---|---|---|---|---|---|
| text-embedding-3-large | 텍스트 임베딩, GA(퇴역 2028-02-09) | 3,072차원(축소 가능), 입력 8,192 tok | MIRACL 평균 54.9. Cohere 한국어 벤치 70(경쟁사 공시) | G $0.13, KC DZ $0.156 | G·DZ·**R ✅(국내 처리 유일)** | S1 S2 S4 S5 S34 |
| text-embedding-3-small | 〃 | 1,536차원, 8,192 tok | MIRACL 44.0 | G $0.02, KC DZ $0.024 | G·DZ ✅ | S1 S5 |
| Cohere-Embed-V5-Pro / Fast | 텍스트·이미지·**텍스트+이미지 융합**, GA(2026-09-30, 퇴역 2027-08-10) | 2048~256차원(Matryoshka), 128K 컨텍스트, float/int8/binary. Pro와 Fast는 같은 임베딩 공간 | ko 표기. 한국어 다국어 벤치 Pro 85·Fast 83, 한국 금융 PDF 페이지 이미지 검색 Pro 79.5(Cohere 공시) | 텍스트 $0.12/$0.08, 이미지 $0.40(둘 다) | 지역표 미기재, KC G 미터 있음(미확인) | Foundry IQ 네이티브 미지원 → 앱에서 벡터 push. S1 S4 S5 S32 S34 |
| embed-v-4-0 | 텍스트(512 tok)+이미지(2MP), GA(퇴역 2027-06-01) | 256/512/1024/1536차원 | ko 표기. 한국어 벤치 79 | 텍스트 $0.12, 이미지 $0.47 | 미확인(미터 있음) | Foundry IQ AML skill 지원(serverless 배포). S1 S4 S5 S32 |
| Cohere-rerank-v5-pro / fast | 리랭커, GA(2026-10-21, 퇴역 2027-08-10) | 32K 컨텍스트 | **Azure 모델표 언어 목록에 ko 없음**. Cohere 블로그: 한국어 RCP-nDCG@10 Pro 91.8, Fast 89.9(v4 Pro 89.8) | $0.05 / $0.02 per 1M tok | 지역표 미기재(미확인) | S1 S4 S5 S35 S48 |
| Cohere-rerank-v4.0-pro / fast | 리랭커, GA(퇴역 2027-09-14 → v5) | — | ko 미표기 | $2.50 / $2 per 1K 검색 | G ✅ | S1 S2 S4 S5 |
| Foundry IQ semantic ranker | L2 재정렬(Bing 기반 다국어 모델) | 상위 50건 재정렬. 문서당 요약 입력 최대 2,000 tok | 다국어. 한국어 수치 미공개 | $1/1K 쿼리(01 보고서 J) | ✅ | S31 |
| Foundry IQ agentic retrieval | 질의 계획 + 재정렬. GA(2026-10-01 API: minimal/low/medium) | 플래너는 Azure OpenAI 모델(2026-11-01-preview에 GPT-6 식별자 추가) | — | 검색 토큰 + 플래너 LLM 토큰 | ✅ | S30 |
| microsoft-retriever-1 | Foundry IQ가 호스팅하는 검색 계획 모델, **Preview** | 외부 플래너 불필요. 입력 토큰만 과금(출력 무료), 단가 미공개. 단일 의도 질의만(다중 의도는 일반 경로로 우회) | 미확인 | 미공개 | 지원 리전 미확인 | Standard Knowledge Retrieval 요금제 필요. **임베딩 모델 아님**. S28 S29 S30 |
| 한국어 분석기 `ko.microsoft` / `ko.lucene` | 형태소 분석기 | — | ✅ | — | ✅ | 하이브리드 검색의 키워드 측. S33 |
| Content Understanding | GA(2025-11-01 API). analyzer: prebuilt-read/layout/digitalParse/documentSearch/imageSearch/receipt/invoice/procurement, custom | LLM은 BYO Foundry 배포 | OCR·손글씨 ko, ko-KR 값 정규화 | Basic $1·Standard $5 per 1K페이지(+contextualization $1/1M tok + LLM 토큰, Japan East) | ❌(APAC: Japan East·SEA·Australia East) | S36 S37 S5 |
| Document Intelligence | GA. prebuilt-read/layout/receipt/invoice, custom | — | Read ko(인쇄·손글씨), receipt ko, invoice ko(KR) | Read $1.50(100만 페이지 초과분 $0.60), prebuilt·layout $10, custom $30, 분류기 $3 per 1K페이지 | KC 미터 있음(가용 추정) | S38 S39 S5 |
| mistral-ocr-4-0 | OCR, GA(2026-06-23 출시, 퇴역 2027-10-01) | PDF 30페이지·30MB, Text/JSON/Markdown | **Azure 표기 en만**. 개인 벤치 한국어 계약서 CER 0.20 | $4/1K페이지(annotation $5) | G ✅ | OmniDocBench 93.07, OlmOCRBench 85.20(Mistral 공시). S1 S2 S5 S40 S45 |
| mistral-document-ai-2512 | Deprecated(2026-12-15), 퇴역 2027-02-15 | — | en | $3/1K페이지 | — | 신규 사용 금지. S4 S5 |
| Cohere-parse-v5 | 이미지·표·양식 → Markdown, **Preview**(퇴역 2027-01-15) | — | ko ✅ | $1.50/1K페이지(DZ $1.65) | 미확인 | 01 보고서의 "GA" 표기는 정정 필요. S1 S4 S5 |

**벤더 공시 비전·컴퓨터 사용 수치**
- **OpenAI** [S12]
  - GPT-6 Astra: ScreenSpot-Pro(도구 없음) 92.7%(GPT-5.6 Sol 76.9%), OSWorld 2.0 72.6%(Claude Opus 5 70.2%), BrowseComp 91.5%.
  - gpt-6.1-terra: MMMU-Pro 등 수치를 차트로만 공개했고 텍스트로는 상대 비교만 있다 [S13].
- **Anthropic** [S14]: Claude Opus 5.5 OSWorld 2.1 81.8%, Chartography(도구 사용) 89.0%.

---

## 3) 한국어 성능 근거

1. **LMArena 한국어 텍스트**(2026-11-22 갱신, 13만 8,692표) [S43]
   - Claude 계열: Opus 5.5(High) 1위 1,502, Opus 5(High) 5위 1,482.
   - OpenAI 계열: GPT-6.1 Sol(Max) 13위 1,473, GPT-5.6 Sol(xHigh) 14위 1,463.
   - 기타: Grok 4.20 Beta 1 1,446, DeepSeek-V4-Pro 1,415, DeepSeek-V4-Flash 1,395, Llama 4 Maverick 215위.
   - GPT-6.2와 MAI 모델은 목록에 없다.
2. **개인 벤치마크**(daekeun-ml, 2026-08) [S41][S42]
   - 성격: 공식 결과가 아니다. GPT-5.6과 Claude 5는 Bedrock을 경유해 측정했다.

   | 모델 | KMMLU-Pro | CLIcK | KoBALT-700 |
   |---|---|---|---|
   | Claude Opus 5 | 95.64 | 95.84 | 88.14 |
   | GPT-5.6 Sol | 93.64 | 95.50 | 84.29 |
   | GPT-5.6 Terra | 84.44 | 92.24 | 76.57 |
   | GPT-5.6 Luna | 85.54 | 91.53 | 77.00 |
   | Claude Sonnet 5 | 85.83 | 92.08 | 76.14 |
   | DeepSeek-V4-Flash(high) | 79.20 | 90.63 | 73.29 |

   - **reasoning 설정 효과**: GPT-5.1의 KMMLU(0-shot)는 reasoning none 65.90에서 medium 83.73으로 올랐다. 한국어 지식형 과제에서는 effort none을 피한다.
   - 같은 벤치의 다른 모델(KMMLU 0-shot): gpt-5-mini 76.47, gpt-5-nano 69.28, gpt-4.1 65.49.
3. **한국어 문서 OCR — KoOCR-Bench v2.0c**(2026-11 결과, 1,070페이지) [S44]
   - 이해상충: 운영사 Schift가 자사 엔진도 함께 채점한다.
   - 결과: Claude Opus 5.5 API 0.924(1위), gpt-6-sol API 0.918, Upstage Document Parse 0.868, NAVER CLOVA OCR 0.853.
   - Azure DI, CU, Mistral OCR 4는 측정 대상에 없다.
4. **한국어 계약서 OCR**(개인, 2026-08, 7개 PDF 65페이지) [S45]
   - 문자 오류율(CER): Claude Sonnet 5 0.0437, CLOVA 0.0449, Upstage Standard 0.1781, **Mistral OCR 4 0.2017**.
   - 표 구조(TEDS): Sonnet 5 0.789, Mistral OCR 4 0.669.
5. **검색**(Cohere 자체 공시) [S34][S35]
   - Embed 5 한국어 다국어 벤치: Pro 85, Fast 83, Embed 4 79, OpenAI text-embedding-3-large 70.
   - Rerank 5 한국어(RCP-nDCG@10, Cohere 자체 지표): Pro 91.8.
6. **Azure 모델표의 언어 표기** [S1][S7]
   - ko 있음: Cohere(command-a, Embed V5, embed-v-4, parse-v5), Mistral Large 3/4, Phi-4 계열.
   - ko 없음: DeepSeek·Kimi(en·zh), Grok(en), Llama 4, mistral-ocr-4-0(en), Cohere rerank v4/v5.
   - 언어 목록 자체가 없음: GPT·Claude는 "multilingual"로만 표기되고, Decision-1.1·MAI-Thinking-1은 표기가 없다.
7. **Horangi 4(W&B Korea)**: 평가 구성만 확인했다(KMMLU, KMMLU-Pro, KoBALT, HRM8K, BFCL, IFEval-Ko 등 20개 이상) [S46]. 순위는 확인하지 못했다(5절).

---

## 4) 데모 유형별 추천 모델

| 데모 | 주 모델 | 저가 대안 | 이유(근거) |
|---|---|---|---|
| 쇼핑 어시스턴트(채팅+도구) | gpt-6.2-sol(Responses API, effort low~medium) + Foundry IQ agentic retrieval | gpt-6.1-terra($1/$5) | OpenAI 권장 균형형이고 KC에서 G·DZ·F 모두 가능하다. sol은 Chat Completions로 도구를 부를 수 없다. terra는 none을 지원해 저지연이다 [S3][S11] |
| 사진으로 찾기 | Cohere-Embed-V5-Pro로 색인, Fast로 질의(융합 벡터). Foundry IQ 또는 Cosmos DB에 직접 push. 재정렬은 rerank-v5-fast | embed-v-4-0(AML skill 지원), 또는 gpt-6-luna 캡션 → text-embedding-3-large(R 가능) | 융합 검색 82.3, 한국어 85(공시). V5는 vectorizer 네이티브 미지원이고 KC 배포 여부는 미확인이다 [S32][S34] |
| PDP·속성 일괄 생성 | gpt-6.1-terra(이미지→속성 JSON, structured outputs) + gpt-6-luna Flex(설명문) | gpt-5.4-mini Global Batch($0.375/$2.25) | GPT-6 Batch는 없다. terra는 시각 추론 포지션이다 [S2][S5][S11] |
| 리뷰 요약 | gpt-6-luna Flex($0.05/$0.25) + Decision-1.1 분류 | gpt-5.4-nano($0.20/$1.25) | 대량 정형 작업. Decision-1.1은 $0.042/1M이고 APAC DZ에서 가능하다. GPT-5.6 Luna KMMLU-Pro 85.54(참고치) [S5][S41] |
| CS 에이전트 | gpt-6.2-sol(APAC DZ $2.40/$12) + Foundry IQ 정책 RAG | gpt-6.1-terra. 국내 처리 요구 시 gpt-5.4-mini RP | 레지던시 단계별 전환 데모가 가능하다. 국내 LLM 처리는 RP뿐이다 [S2] |
| 음성 에이전트 두뇌 | Voice Live Pro + gpt-6.1-sol(effort low) | Voice Live Lite + gpt-6-luna(effort none) | Voice Live 목록에 6.2·6.1-terra는 없다. 6.1-sol은 none 불가. KC는 cascaded만 가능하고 Global 처리다(01 보고서) [S3][S26] |
| HQ NL2SQL 데이터 에이전트 | gpt-6.2-sol(effort medium) + Fabric Data Agent tool(KC ✅) | gpt-6.1-terra | 한국어 지식 과제는 reasoning을 켜야 점수가 오른다. NL2SQL 벤치 수치는 없다 [S21][S42] |
| 진열 사진 점검 | gpt-6.2-sol 비전(`detail=high`, structured outputs) → gpt-6-luna Decisions API 판정(결품 확률) | gpt-6.1-terra | Product Recognition은 퇴역했다. Decisions API는 이미지 판정 확률을 반환한다. 이미지 한 장 최대 20MB [S24][S27] |
| 라벨·표시사항 검수 | Document Intelligence read/layout(KC) 또는 CU(Japan East) + gpt-6.2-sol 판정(Foundry IQ 법규 RAG) | gpt-6-luna Decisions(위반 여부), 구독 자격이 있으면 Claude Sonnet 5.5(해외) | KoOCR에서 gpt-6-sol 0.918. mistral-ocr-4-0은 en 표기에 한국어 CER 0.20이라 비권장이다 [S44][S45] |
| 멀티에이전트 워크플로 | 오케스트레이터 gpt-6.2-sol + 워커 gpt-6-luna/6.1-terra(MAF 1.0) | model-router Cost 모드(수수료 $0.14/1M) | 라우터 풀에 6.2가 없고, KC에서는 Claude 라우팅이 안 된다(추정) [S16][S17] |
| 브라우저 자동화 가격 모니터링 | Browser Automation(KC ✅) + gpt-6.1-terra. 상품 매칭은 gpt-6-luna | gpt-5.4-mini(도구 지원표 ✅) | terra는 computer use 포지션이다. 다만 Agent Service 도구 지원표에 GPT-6 행이 없어 사전 검증이 필요하다. Computer Use tool은 KC 불가 [S11][S18][S21] |

---

## 5) 미확인 항목

**한국어·벤치마크 수치**
- **Horangi 4 순위**: horangi.ai가 DNS 응답이 없고, 집계 사이트(aib.vote)는 봇 차단으로 열리지 않았다.
- **GPT-6.x 한국어 벤치**: KMMLU·HAE-RAE 수치가 없다. 근거는 Arena와 KoOCR뿐이다.
- **gpt-6.1-terra MMMU-Pro**: 검색 요약의 "85.5%"는 원문 텍스트에서 확인하지 못했다.
- **Microsoft-Decision-1.1·MAI-Thinking-1**: 한국어 지원 여부를 확인하지 못했다.
- **Semantic ranker**: 한국어 품질 수치가 없다.
- **LMArena 순위**: WebFetch로 요약 추출한 값이다. 하위 순위는 재확인이 필요하다.

**리전·가용성**
- **KC 배포 가능 여부**: Cohere Embed V5, rerank v5, embed-v-4-0, parse-v5, Kimi-K3.1-Pro, DeepSeek-V4.1-Flash. 지역표는 2026-10-19 갱신이라 반영되지 않았고, KC 가격 미터만 확인했다.
- **Microsoft-Retriever-1**: 지원 리전, 단가, 한국어 품질을 확인하지 못했다.
- **Decisions API**: GA 여부와 KC 롤아웃 여부를 확인하지 못했다.
- **Claude Sonnet·Haiku 5.5 Azure-hosted(v2)**: 지역표에서 US DZ로만 보인다. G 리전 제공 여부는 확인하지 못했다.
- **Agent Service 도구 지원표**(2026-12-08): GPT-6.x, Claude, grok-4.7 행이 없다. 도구별 PoC가 필요하다.
- **Document Intelligence의 KC 가용**: 가격 미터로만 확인했다.

**가격·기타**
- **GPT-6 장문 단가 임계 토큰**: Azure 문서에는 "OpenAI와 동일"이라고만 되어 있다.
- **model router 수수료의 KC 미터**: 없다. westus3 Global 미터 기준으로 적었다.
- **Fabric data agent 내부 모델**: 확인하지 못했다.
- **조사 범위**: WebSearch는 13회 썼다. 한국어 언론 교차 검증은 하지 않았다.

---

## 출처
- S1 Foundry Models sold by Azure — Microsoft Learn — 갱신 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure
- S2 Region availability for Foundry Models sold by Azure — 갱신 2026-10-19 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability
- S3 Azure OpenAI reasoning models — 2026-12-03 — https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning
- S4 Model retirement schedule — 갱신 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule
- S5 Azure Retail Prices API(koreacentral·eastus2·japaneast·westus3·swedencentral) — 조회 2026-12-09 — https://prices.azure.com/api/retail/prices
- S6 Claude models in Microsoft Foundry — 갱신 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/claude-models
- S7 Foundry Models from partners and community — 갱신 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-from-partners
- S8 Compare Azure-hosted and Anthropic-hosted Claude — 갱신 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/claude-models-hosting-comparison
- S9 Anthropic Pricing — 조회 2026-12-09 — https://platform.claude.com/docs/en/about-claude/pricing
- S10 Anthropic Models overview — 조회 2026-12-09 — https://platform.claude.com/docs/en/models/overview
- S11 OpenAI API Models — 조회 2026-12-09 — https://developers.openai.com/api/docs/models
- S12 GPT-6 Astra — OpenAI — 갱신 2026-09-22/09-29/11-17 — https://openai.com/index/gpt-6-astra/
- S13 Introducing GPT-6.1 Terra — OpenAI — 2026-10(Azure 버전 2026-10-26) — https://openai.com/index/introducing-gpt-6-1-terra/
- S14 Introducing Claude Opus 5.5 — Anthropic — 2026-09-22 — https://www.anthropic.com/claude-opus-5-5
- S15 What is model router? — 갱신 2026-12-03 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router
- S16 Supported models for model router — 갱신 2026-11-21 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router-models
- S17 What's new in model router — 2026-11-19 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/whats-new-model-router
- S18 Computer use tool (Agent Service) — 2026-12-08 — https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/computer-use
- S19 Computer Use in Azure OpenAI (classic) — 2026-12-03 — https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/computer-use
- S20 Browser automation tool — 2026-12-07 — https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/browser-automation
- S21 Agent Service limits, quotas, regions(도구×리전/모델 표) — 2026-12-08 — https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/limits-quotas-regions
- S22 Deep Research tool (classic, deprecated) — 갱신 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry-classic/agents/how-to/tools-classic/deep-research
- S23 Web search tool — 2026-12-08 — https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/web-search
- S24 Azure OpenAI Decisions API — 2026-11-06 — https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/decisions
- S25 Multi-agent orchestration (Responses API) — 2026-08-13 — https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/responses-multi-agent
- S26 Voice Live API overview — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live
- S27 Vision-enabled chat models — 갱신 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/gpt-with-vision
- S28 What's new in Foundry IQ — 2026-11-26 — https://learn.microsoft.com/en-us/azure/search/whats-new
- S29 Use Microsoft Retriever 1 — 2026-11-26 — https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-how-to-use-microsoft-retriever
- S30 Agentic retrieval overview — 2026-11-24 — https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview
- S31 Semantic ranker overview — 2026-11-17 — https://learn.microsoft.com/en-us/azure/search/semantic-search-overview
- S32 Integrated vectorization with Foundry catalog models — 2026-11-26 — https://learn.microsoft.com/en-us/azure/search/vector-search-integrated-vectorization-ai-studio
- S33 Language analyzers — 2026-11-17 — https://learn.microsoft.com/en-us/azure/search/index-add-language-analyzers
- S34 Embed 5 — Cohere — 2026-09-30 — https://cohere.com/blog/embed-5
- S35 Rerank 5 — Cohere — 2026-10-21 — https://cohere.com/blog/rerank-5
- S36 CU prebuilt analyzers — 2026-10-30 — https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/prebuilt-analyzers
- S37 CU region and language support — 2026-12-04 — https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/language-region-support
- S38 Document Intelligence language support (prebuilt) — 갱신 2026-10-19 — https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/language-support/prebuilt
- S39 Document Intelligence language support (OCR) — 갱신 2026-10-19 — https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/language-support/ocr
- S40 Mistral OCR 4 — Mistral AI — 2026-06-23 — https://mistral.ai/news/ocr-4/
- S41 Korean LLM Benchmark Suite(README, 개인 벤치) — 2026-08-05 — https://github.com/daekeun-ml/evaluate-llm-on-korean-dataset
- S42 같은 저장소 PREVIOUS_RESULTS — 2026-08 — https://github.com/daekeun-ml/evaluate-llm-on-korean-dataset/blob/main/docs/PREVIOUS_RESULTS.md
- S43 Arena Korean text leaderboard — 2026-11-22 — https://arena.ai/leaderboard/text/korean
- S44 KoOCR-Bench v2.0c — Schift — 갱신 2026-12-03 — https://huggingface.co/datasets/schift-io/koocr-bench-v2
- S45 한국어 계약서 OCR 벤치마크(개인) — 2026-08-11 — https://github.com/ydking0911/OCR-Benchmark
- S46 Horangi 평가 프레임워크 README — W&B — 2026-07-13 — https://github.com/wandb/llm-leaderboard-korean
- S47 Claude Consumption Units billing — 갱신 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/claude-models-billing
- S48 Rerank 5 changelog — Cohere — 조회 2026-12-09 — https://docs.cohere.com/v2/changelog/rerank-v5
