# 모델 검토

> 기준일 2026-12-09. 데모에 쓸 Azure 모델을 모달리티별로 정리했다. 근거와 출처는 [research/08](research/08-image-models.md) 이미지, [09](research/09-video-models.md) 영상, [10](research/10-speech-voice-avatar-models.md) 음성·아바타, [11](research/11-llm-vision-embedding-models.md) LLM·임베딩, [16](research/16-azure-model-provenance.md) 모델 출처에 있다. 가격은 정가(USD)다.

## 모델 출처 원칙

데모의 기본 스택은 아래 (a)·(b)만 쓴다. `docs/report/build.mjs`가 이 규칙을 검사한다.

| 분류 | 뜻 | 예 |
|---|---|---|
| (a) Azure 직접 제공 | Foundry Models sold directly by Azure. Microsoft 제품 약관 적용 | gpt-6.x, gpt-image-2.5·2, MAI-Image·Voice·Transcribe, Microsoft-Decision, Cohere Embed V5, text-embedding-3 |
| (b) Azure AI 서비스 | Azure가 운영하는 AI 서비스 | Speech, Voice Live, TTS Avatar, Live Interpreter, Translator, Content Understanding, Document Intelligence, Foundry IQ, Video Indexer, Content Safety |
| (c) 파트너 운영 (예외) | Foundry에서 부르지만 제3자가 운영. Microsoft DPA 밖 | fal 경유 MiniMax H3, Kling v3, LTX 2.5 |
| (d) 자체 호스팅 (예외) | 오픈소스를 Azure GPU에 직접 올림 | Wan2.2, TRELLIS.2, BiRefNet |

Azure가 직접 제공하는 경로가 없는 것: 영상 생성, 이미지→3D, 관리형 배경 제거·업스케일, 음악 생성. 이 경우 Azure 모델만으로 대체 구성을 기본으로 하고, (c)·(d)는 예외 옵션으로만 둔다.

## 데모 유형별 추천

| 데모 유형 | 주 모델 | 대안 | 메모 |
|---|---|---|---|
| 상품 연출컷·편집 | gpt-image-2.5-sunburst | MAI-Image-2.7 | Korea Central 배포 불가. 기본 분당 2장, 쿼터 단계에 따라 12장 |
| 한글 배너·POP | gpt-image-2 | 가격·할인율은 템플릿 오버레이 | 한국어 지원을 공식 언급한 유일한 모델. 공개 테스트에서 13문구 중 12개 정확 |
| 대량 변형 | gpt-image-2.5-flare | MAI-Image-2.7-Flash | 저비용·고속 |
| 가상 피팅 | gpt-image-2.5-sunburst 멀티이미지 편집 | MAI-Image-2.7 | 전용 API 없음. gpt-image-2 계열에는 `input_fidelity`를 넣지 않는다 |
| 누끼 | gpt-image-2.5-flare 투명 배경 출력의 알파를 원본 사진에 합성 | 없음 | 관리형 배경 제거·업스케일 서비스는 없다. 정확도 실측 필요 |
| 360° 스핀·다각도 | gpt-image-2.5-sunburst 다각도 이미지 + 일관성 검사(gpt-6.1-terra) | 예외: TRELLIS.2 자체 호스팅, NVIDIA Trellis-NIM(파트너) | Azure가 제공하는 image→3D 모델은 없다 |
| 숏폼 영상 | gpt-image-2.5 키프레임 + Speech 내레이션·자막 + FFmpeg 자동 편집(Container Apps Jobs, Korea Central) + 선택 TTS Avatar | 예외: fal 경유 MiniMax H3·Kling v3·LTX 2.5 | Azure가 제공하는 영상 생성 모델은 없다(Sora 2 은퇴). 10초당 약 $0.05–0.2, fal은 $1.2–1.6 |
| 한국어 내레이션 | ko-KR SunHi·Hyunsu DragonHD | MAI-Voice-2.1 Haena·Junho | 한국어 감정 표현은 MAI-Voice만 가능 |
| 실시간 음성 에이전트 | Voice Live + gpt-6-luna 또는 gpt-6.1-terra | gpt-realtime-2.1 (Japan East) | Korea Central은 cascaded 구성만, 처리는 Global |
| 디지털 휴먼 | TTS Avatar (Southeast Asia) | Photo avatar (Preview) | 실시간 $0.50/분, 대기 중에도 과금 |
| 통역 | Live Interpreter (Japan East) | Speech STT + Translator + TTS | |
| 받아쓰기 | MAI-Transcribe-2.5 | Azure Speech STT (Korea Central) | 한국어 CER 2.95 (Microsoft 측정) |
| 쇼핑·CS 에이전트 | gpt-6.2-sol | gpt-6-luna | 툴 호출은 Responses API로 |
| 대량 생성·태깅 | gpt-6-luna (Flex) | gpt-5.4-mini (Batch) | GPT-6.x에는 Batch가 없다 |
| 사진 판단(진열·라벨·파손) | gpt-6.1-terra | gpt-6.2-sol | terra는 시각 추론·computer use용 |
| 분류·점수 | Microsoft-Decision-1.1 | gpt-6-luna Decisions API | 확률값을 돌려준다 |
| 사진·이미지 검색 | Cohere Embed V5 | text-embedding-3-large | Foundry IQ는 Embed V5를 직접 호출하지 못해 앱이 벡터를 넣는다 |
| 한국어 OCR | Document Intelligence (Korea Central) | Content Understanding (Japan East) + GPT-6 비전 | mistral-ocr는 Azure에서 영어만 표기 |
| 웹 작업 자동화 | Browser Automation (Korea Central) | Computer Use (East US 2·Sweden Central) | |
| 리서치 | Web Search (Web IQ) + gpt-6.2-sol | 없음 | Deep Research 도구는 은퇴 |

## 이미지

| 모델 | 상태 | 리전 | 가격 | 메모 |
|---|---|---|---|---|
| gpt-image-2.5-sunburst | GA (2026-09-08) | eastus2, westus3, polandcentral, swedencentral, uaenorth | 토큰당 $5 텍스트 입력, $8 이미지 입력, $30 이미지 출력 (1M). 1024² 한 장 약 $0.006–0.21 | Arena 생성·편집 1위 (2026-12-08). 참조 이미지 최대 16장, 마스크, 투명 배경 |
| gpt-image-2.5-flare | GA (2026-09-08) | 위와 같음 | 위와 같은 단가 체계 | 대량·고속용 |
| gpt-image-2 | GA (2026-04-21) | 위와 같음 + australiaeast 예약 용량 | 위와 같음 | 한국어 텍스트 공식 지원 |
| MAI-Image-2.7 / 2.7-Flash | Preview (Ignite 2026) | 문서 미기재 | 1,000장당 약 $35 / $10 | Artificial Analysis 편집 1위, 생성 5위. 저작권 보증(CCC)·C2PA 적용 미확인 |
| MAI-Image-2.6 | GA | APAC은 southindia 등 | 문서 참조 | 모델 비교 데모의 GA 기준선 (FLUX 대체) |
| gpt-image-1.5 | GA (제한 액세스) | eastus2 등 | gpt-image 단가 체계 | `input_fidelity`를 지원하는 세대 |
| FLUX.2 pro / flex | Preview, 2027-01 은퇴 예정 | Korea Central 가능 (Global Standard) | 첫 MP $0.03 + MP당 $0.015 / MP당 $0.05 | 순위 42–64위. 콘텐츠 필터 없음 → Content Safety 별도 |
| FLUX.1 Kontext pro, FLUX 1.1 pro | 2027-01 은퇴 예정 | Korea Central 가능 | 장당 $0.04 | 신규 데모에는 쓰지 않는다 |

- 은퇴: gpt-image-1 (2026-10-28), DALL·E 3 (2026-03-04), MAI-Image-2.5 (2026-11-24)
- gpt-image-2.6: API 참조와 가격 항목에는 있지만 아직 배포 목록에 없다
- fal on Foundry에는 이미지 모델이 없다

## 영상

Azure가 직접 제공하는 영상 생성 모델은 지금 없다(24개 리전 Models API 조회, 2026-12-09). 아래 표의 생성 모델은 모두 예외 옵션이다. 기본은 '숏폼 영상' 추천 행의 자동 편집 구성이다.

| 모델 | 상태 | 리전 | 가격 | 메모 |
|---|---|---|---|---|
| MiniMax H3 Max / Max Turbo | Public preview (fal) | fal 운영 | 초당 $0.025–0.16 | Azure에서 쓸 수 있는 영상 모델 중 순위가 가장 높다 (AA text-to-video 10위) |
| Kling v3 Pro | Public preview (fal) | 미국 데이터 존 | 초당 $0.1232–0.2156 | 자체 음성은 중국어·영어만. 한국어는 TTS를 따로 붙인다 |
| LTX v2.5 Fast / Pro | Public preview (fal) | fal 운영 | 초당 $0.09–0.30 | 최대 4K |
| Wan2.2 | 오픈 웨이트 (Apache 2.0) | Azure GPU VM·AKS 자체 호스팅 | H100 VM 시간당 $9.42 (Korea Central) | Microsoft 약관 안에서 돌릴 수 있는 유일한 경로 |
| sora-2 | 은퇴 (추론 종료 2026-11-02) | 없음 | 없음 | OpenAI도 Sora 2 API를 2026-09-24에 종료 |

- fal 모델은 Azure 미터로 과금되지만 Microsoft 제품 약관·DPA가 적용되지 않고 데이터가 fal로 나간다. 합성 데이터로만 시연한다.
- 영상 이해: Content Understanding 비디오(약 1FPS·512px, 최대 2시간, Japan East), Video Indexer(Korea Central 미터 있음).
- 영상 더빙: Speech 비디오 번역은 한국어 양방향 지원, 분당 $1, 미국·서유럽 리전만.

## 음성·아바타

| 모델·서비스 | 상태 | 리전 | 가격 | 메모 |
|---|---|---|---|---|
| Azure Speech 한국어 Neural | GA | Korea Central 가능 | 1M자당 $15 | 표준 9종 + HyunsuMultilingual |
| 한국어 HD (SunHi·Hyunsu DragonHD) | GA | Korea Central 단독 불가 → Southeast Asia | 1M자당 $22 | HD 스타일은 영어 텍스트에서만 동작 |
| MAI-Voice-2.1 / Flash | Preview | Southeast Asia 등 | 미확인 | Haena·Junho는 감정 스타일, Grant·Harper는 콜센터·내레이터 스타일 |
| Voice Live | GA | Korea Central은 cascaded만, 처리는 Global | 고객 발화 분당 약 $0.010–0.019, 에이전트 발화 분당 약 $0.037–0.077 | 노이즈 제거, 턴 감지, 아바타 연동 |
| gpt-realtime-2.1 | GA | Japan East (Voice Live 경유), South India (직접) | 토큰 과금 | 응답 지연이 가장 짧다 (블로그 측정 0.42초) |
| Foundry 음성 에이전트 | GA (Ignite 2026) | 웹, Teams Phone, Twilio, SIP (Preview) | Voice Live 기준 | ACS 한국 번호는 연결 불가 |
| TTS Avatar | GA (Photo avatar는 Preview) | Southeast Asia (Korea Central 없음) | 실시간 분당 $0.50 | 커스텀 아바타는 승인제, 출연 동의 필요 |
| Live Interpreter | GA (2025-11-18), LLM 모드는 Ignite 2026 추가 | Japan East, Southeast Asia 등 (Korea Central 없음) | 입력 시간당 $1 + 음성 출력 시간당 $1.5 + 텍스트 1M자당 $10 | 한·일·중·영 양방향. 표준 음성 번역(시간당 $2.5)은 Korea Central 가능 |
| MAI-Transcribe-2 / 2.5 | 문서에 상태 표기 없음 | Southeast Asia 등 (Korea Central·Japan East 없음) | MAI-Transcribe-2 시간당 $0.54, 2.5는 미확인 | 한국어 CER 2.95 (2.5, Microsoft 측정) |

- 음악 생성 모델은 Azure에 없다. 라이선스 음원을 쓴다.

## LLM

| 모델 | 용도 | 가격 (1M 입력/출력) | Korea Central | 메모 |
|---|---|---|---|---|
| gpt-6.2-astra | 가장 어려운 추론 | $8 / $40 | Global | Chat Completions 툴 호출 불가 → Responses API |
| gpt-6.2-sol | 기본 에이전트 두뇌 | $2 / $10 | Global, APAC Data Zone | 위와 같음 |
| gpt-6.1-terra | 시각 추론, computer use | $1 / $5 | Global | Flex 없음 |
| gpt-6-luna | 대량 단순 작업, 저지연 음성 | $0.10 / $0.50 | Global | Decisions API 지원, Flex 약 50% |
| gpt-5.4-mini | Batch·국내 처리(Regional PTU) | $0.75 / $4.50 | Batch·PTU 가능 | GPT-6.x의 Batch 대안 |
| Microsoft-Decision-1.1 | 분류·판정 점수 | 입력 1M당 $0.042부터 | APAC Data Zone | GA |
| Claude Opus·Sonnet·Haiku 5.5 | 장시간 에이전트 | $4/$20, $2/$10, $0.10/$0.50 | 불가 | 한국 소재 EA·CSP 구독은 구매 불가 |
| model router | 자동 라우팅 | 입력 1M당 $0.14 | 확인 필요 | 45개 모델, gpt-6.2는 아직 미포함 |

- 한국어: Arena 한국어 리더보드(2026-11-22)에서 Claude Opus 5.5가 1위, GPT-6.1 Sol 13위. 추론 강도를 올리면 한국어 지식 문제 점수가 크게 오른다(개인 벤치마크, 비공식).

## 임베딩·검색·문서

| 모델·서비스 | 메모 |
|---|---|
| Cohere Embed V5 | 텍스트·이미지·혼합 임베딩. 한국어 검색 점수 85 (Cohere 발표, text-embedding-3-large는 70). Korea Central 미확인 |
| text-embedding-3-large | 국내 처리(Regional)가 되는 유일한 임베딩 |
| Foundry IQ (Azure AI Search) | agentic retrieval GA, Serverless GA, SharePoint 문서 권한 반영. Korea Central 가능 |
| Cohere Rerank | 재순위. Korea Central 미확인 |
| Document Intelligence | 한국어 OCR, Korea Central 미터 있음 |
| Content Understanding | 문서·이미지·오디오·비디오 → 구조화. Korea Central 없음 (Japan East) |

## 데모에 쓰지 말 것

- sora-2, gpt-image-1, DALL·E 3, MAI-Image-2.5, o3-deep-research와 Deep Research 도구: 은퇴
- Azure OpenAI tts·tts-hd·whisper: 2026-12-15 은퇴. Phi-4 serverless: 2027-01-17 은퇴. Cohere-parse-v5: 2027-01-15 은퇴
- FLUX 전 모델: 2027-01 은퇴 예정
- Azure AI Vision Product Recognition·배경 제거: 퇴역. Image Analysis 4.0: 2028-09 퇴역 예정
- Personalizer: 퇴역 공지

## 리전 배치

| 리전 | 올릴 것 |
|---|---|
| Korea Central | Foundry Agent Service, Foundry IQ, Cosmos DB, GPT-6.x (Global), Speech STT·Neural TTS, Document Intelligence, Browser Automation, FLUX.2 |
| East US 2 · Sweden Central | gpt-image-2.5·2, Computer Use, Claude |
| Southeast Asia | TTS Avatar, HD·MAI 음성, MAI-Transcribe |
| Japan East | Content Understanding, Live Interpreter, gpt-realtime-2.1 |
| fal 운영 (Foundry 경유) | MiniMax H3, Kling v3, LTX 2.5 |
