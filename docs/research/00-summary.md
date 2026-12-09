# 조사 파일 목록

> 조사일 2026-12-09. 데모 목록은 [`../poc-catalog.json`](../poc-catalog.json), 모델 추천은 [`../models.md`](../models.md), 나머지 후보는 [`../idea-pool.md`](../idea-pool.md)에 정리했다.

| 파일 | 내용 |
|---|---|
| [01](01-azure-platform-capabilities.md) | Azure 플랫폼: Foundry 모델·에이전트·검색·음성, Korea Central 가용성, 가격 |
| [02](02-visual-multimodal-genai.md) | 이미지·영상·가상 피팅·3D·아바타 1차 조사 (영상은 09가 최신) |
| [03](03-microsoft-retail-solutions-and-stories.md) | Microsoft 리테일 오퍼링, 솔루션 가속기, Azure 고객 사례 |
| [04](04-aws-retail-genai.md) | AWS 리테일 GenAI, Amazon.com 기능, 고객 사례 |
| [05](05-gcp-retail-genai.md) | Google Cloud 리테일 GenAI, Google 쇼핑 기능, 고객 사례 |
| [06](06-agentic-commerce-and-other-players.md) | 에이전틱 커머스, 결제, 커머스 플랫폼, 한국 플레이어 |
| [07](07-market-data-and-use-cases.md) | 시장 수치, 한국 시장, AI 기본법·개인정보 |
| [08](08-image-models.md) | 이미지 모델 전수 검토, 리더보드, 데모별 추천 |
| [09](09-video-models.md) | 영상 모델 (Sora 2 은퇴, fal 모델, 자체 호스팅), 영상 분석·더빙 |
| [10](10-speech-voice-avatar-models.md) | 음성·실시간 에이전트·아바타·통역 |
| [11](11-llm-vision-embedding-models.md) | LLM·비전·임베딩·문서 모델, 한국어 성능 |
| [12](12-demo-ideas-microsoft.md) | Microsoft 샘플·템플릿에서 뽑은 데모 후보 |
| [13](13-demo-ideas-competitors.md) | AWS·Google·NVIDIA·커머스 플랫폼 데모의 Azure 재현 후보 |
| [14](14-demo-ideas-korea-asia.md) | 한국·아시아 리테일러 AI 기능에서 뽑은 후보 |
| [15](15-demo-ideas-global-retailers.md) | 글로벌 리테일러 AI 기능에서 뽑은 후보 |
| [16](16-azure-model-provenance.md) | 모델 출처 분류(Azure 직접 제공·서비스·파트너·자체 호스팅), Azure 우선 대체안 |
| [17](17-coverage-by-format.md) | 커버리지 점검: 업태 24개 |
| [18](18-coverage-by-function.md) | 커버리지 점검: 기능 35개 |
| [19](19-coverage-by-journey-channel.md) | 커버리지 점검: 고객 여정·세그먼트·채널·결제 |
| [20](20-coverage-vs-frameworks.md) | 커버리지 점검: 업계 표준 유스케이스 목록 28개 대조 |

## 1차 조사 이후 바뀐 것

- Sora 2는 2026-11-02 은퇴했다. 영상 생성은 fal 경유 모델(MiniMax H3·Kling v3·LTX 2.5, Preview) 또는 Wan2.2 자체 호스팅으로 한다.
- 은퇴: gpt-image-1, DALL·E 3, MAI-Image-2.5, Deep Research 도구. FLUX 전 모델은 2027-01 은퇴 예정이다.
- GPT-6.x는 Batch가 없다. 대량 처리는 gpt-6-luna Flex나 gpt-5.4-mini Batch로 한다.
- gpt-image-2 계열에는 `input_fidelity`를 넣지 않는다.
- ACS로 산 한국 번호는 Foundry 음성 에이전트에 연결할 수 없다. Teams Phone이나 Twilio를 쓴다.
- 신세계그룹은 2026-04-17 OpenAI 협업 논의 중단을 직접 밝혔다(14). 06의 '불확실' 표기를 대체한다.
