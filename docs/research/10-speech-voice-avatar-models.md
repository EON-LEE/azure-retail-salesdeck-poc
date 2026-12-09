# 10. 음성·보이스·실시간 음성 에이전트·아바타 (Azure, 리테일 데모 관점)

> 조사일: 2026-12-09. 범위: TTS·STT·Voice Live·Foundry 음성 에이전트·TTS Avatar·통역·음악.
> 01(F·J)·02(5)의 내용을 반복하지 않고 확장·정정한다.
> 가격은 USD 정가로, Azure Retail Prices API로 확인했다(2026-12-09 조회, KC·SEA·EUS·EUS2) [35]. 공식 가격 페이지에는 금액이 렌더링되지 않는다 [36].
> 리전 약어: KC=Korea Central, JE=Japan East, SEA=Southeast Asia, CI=Central India, EUS(2)=East US(2), WUS2=West US 2, WE=West Europe, SC=Sweden Central.

## 핵심

- **한국어 보이스 구성**
  - 표준 9종 + Multilingual 1종
  - DragonHD 2종
  - MAI-Voice 4종(preview)
  - Partner 1종(preview)
  - Voice Live 전용 `azure-realtime` native 2종
- **Korea Central에서 되는 것**: STT, Neural TTS, 커스텀 보이스, 표준 음성번역, Voice Live(캐스케이드 LLM만, 처리는 Global).
- **Korea Central에서 안 되는 것**: TTS Avatar, HD·MAI 보이스(단독 호출), Personal voice, Live Interpreter, LLM Speech, MAI-Transcribe.
  - 따라서 아바타·고급 음성은 **SEA**(KC 기준 RTT 68 ms), 통역·realtime 음성은 **JE**(29–30 ms)를 쓴다 [4][37].
- **정정·주의 3건**
  1. ACS로 구매한 한국 번호는 Foundry 음성 에이전트 Teams Phone extensibility(TPE) 바인딩에 쓸 수 없다. 이 바인딩은 Teams 리소스 계정만 받는다 [28].
  2. HD 보이스의 스타일·감정 태그는 영어 전용이다. 한국어로 감정을 연출하려면 MAI-Voice를 쓴다 [2][3].
  3. 표준 아바타 Jeff와 Lisa의 graceful·technical 스타일은 2026-12부터 사용할 수 없다 [12].

## 1) 모델·서비스 표

| 이름 | 종류 | 상태·날짜 | 한국어 지원(보이스명) | 리전 | 가격(USD) | 핵심 사양 | 출처 |
|---|---|---|---|---|---|---|---|
| Azure Speech Neural TTS | TTS | GA (문서 2026-11-30) | 여성: `ko-KR-SunHiNeural`, `ko-KR-JiMinNeural`, `ko-KR-SeoHyeonNeural`, `ko-KR-SoonBokNeural`, `ko-KR-YuJinNeural`<br>남성: `ko-KR-InJoonNeural`(style `sad`), `ko-KR-BongJinNeural`, `ko-KR-GookMinNeural`, `ko-KR-HyunsuNeural`<br>Multilingual: `ko-KR-HyunsuMultilingualNeural` | KC ✅ (실시간·배치) | $15/1M자. Embedded $15/1M자 | 전체 SSML 지원(prosody·break·phoneme·lexicon, ko-KR viseme). 24/48 kHz. 요청당 최대 10분. 기본 30 TPS(최대 1,000까지 조정). 한자는 1자를 2자로 과금 | [1][10][15][35] |
| HD voices (DragonHD / DragonHDOmni) | TTS | DragonHD는 HD 리전에서 GA. Omni는 700+ 보이스 | `ko-KR-SunHi:DragonHDLatestNeural`(F), `ko-KR-Hyunsu:DragonHDLatestNeural`(M). 둘 다 multilingual | 단독 호출: SEA·CI·EUS·EUS2·WE·SC·WUS2·CC·FC. **KC·JE ❌**. Voice Live 경유 시 KC·JE는 Global, SEA·CI는 Regional 처리 | $22/1M자. KC에도 미터가 있다(2026-12-01) | 지연 <300 ms. **실시간 전용**(배치 ❌). `temperature`, `enhancePronunciation` 지원. prosody ❌, express-as는 Omni만. 스타일·감정 태그는 영어 텍스트에만 적용 | [1][2][4][35] |
| MAI-Voice-2.1 / -2.1-Flash | TTS (Microsoft AI) | Public preview (문서 2026-10-01) | `ko-KR-Haena`(F)·`ko-KR-Junho`(M): `excited`, `joyful`, `happy`, `softvoice`, `sad` 등 감정 12–14종<br>`ko-KR-Grant`(M)·`ko-KR-Harper`(F): `agent`, `customer_call_center`, `narrator`, `audiobook`, `educational`, `neutral`<br>표기는 `ko-KR-Haena:MAI-Voice-2.1-Flash`. 단, 언어지원 표와 Voice Live 문서는 `:MAI-Voice-2(-Flash)`로 표기하고 Haena·Junho만 싣는다 | 리소스: SEA·CI·EUS·EUS2·WE·SC·WUS2·CC·FC (**KC·JE ❌**). 실제 처리는 14개 리전으로 글로벌 라우팅(JE·East Asia 포함) | 가격표에는 "MAI-Voice per 1M chars" 미터명만 있다. 금액 미확인 | 23개 언어. Flash는 저지연 에이전트용, 2.1은 롱폼용. `mstts:express-as`로 스타일 지정. 인스턴트 보이스 클로닝(5–60초, gated, LA 신청) | [1][3][4][6][36] |
| Partner Voices | TTS | Public preview (2026-11-17). 프로덕션 비권장 | `TTS-038`(M, DataoceanAI). 모델은 `DragonHDV2.5Neural`, 전체 이름은 voice list API로 조회 | HD 리전과 같다 | HD와 같다 | F0 티어 불가 | [18][31] |
| `azure-realtime` | Voice Live 전용 S2S | Pro tier. API `2026-01-01-preview` 이상 필요 | native voice `sunhi`(F), `hyunsu`(M) | SEA·JE·CI 등에서 Global. **KC ❌** | Voice Live Pro 요율 | `azure-realtime-native` 보이스 34종 | [4][5][6] |
| Azure OpenAI TTS | TTS | `gpt-4o-mini-tts`(2025-03-20, 2025-12-15). `tts`·`tts-hd`는 preview | 한국어 전용 보이스 없음 | `gpt-4o-mini-tts` Global은 EUS2뿐. Speech 경유 OpenAI 보이스(preview)는 NCUS·SC | 텍스트 입력 $0.60/1M tok, 오디오 출력 $12/1M tok | 지연 >500 ms(Speech 문서의 비교) | [1][2][23][24][35] |
| Custom voice (Professional) / CNV lite | 커스텀 TTS | GA, **Limited Access**: Microsoft 관리 고객만, 승인된 use case만. lite는 preview | ko-KR: HD, Neural, lite, cross-lingual, multi-style, multilingual 모두 ✅ | KC 학습·HD endpoint ✅ | 학습 $52/compute h(단일 스타일 20–40h, 상한 96h)<br>호스팅 $4.032/h<br>합성 $24/1M자(HD $48/1M자) | 성우의 서면 동의와 동의 녹음 필요. 합성음 사실 고지와 피드백 채널 의무. lite는 20–50문장, 데모·평가용 | [1][15][16][35] |
| Personal voice | 제로샷 보이스 클론 | Limited Access | ko-KR ✅ | EA·EUS·EUS2·SEA·SC·WE·WUS2 (**KC·JE ❌**) | 합성 $24/1M자. 프로필 저장 $600/1K(API 단위) | 샘플 5–90초 + 구두 동의. `speakerProfileId`로 호출 | [4][17][35] |
| Azure STT (실시간·Fast·Batch) | STT | GA. Ignite 2026 발표: 실시간 50+ 언어 네이티브 다국어, 일부 리전 약 100 ms | ko-KR: 실시간·fast·batch ✅. custom speech(오디오·텍스트·phrase list) ✅ | KC ✅ (custom 학습 포함) | 실시간 $1/h. fast $0.36/h(프로모 미터 $0.10/h, 2026-09-01부터). batch $0.18/h. custom 실시간 $1.2/h. 부가기능 $0.30/h | 동시 요청 100(조정 가능). 실시간 화자분리 240분/세션. fast는 <500 MB, <5h, 600 RPM | [1][4][10][31][35] |
| Azure LLM Speech | STT·번역 | GA(Ignite 2026). 2025-11에는 preview. 현재 릴리스 "11-2026" | 전사 ko ✅. 번역 타깃은 en·zh·de·fr·it·ja·es·pt·ko | CI·EUS·NE·SEA·WE·WUS·WUS2 (**KC·JE ❌**) | 미확인(Retail API에 미터 없음) | fast transcription의 `enhancedMode`로 호출. 100+ 언어. 화자분리 지원(번역 작업에서는 ❌) | [4][10][20][31][32] |
| MAI-Transcribe-2 / 2.5 | STT (Microsoft AI) | 문서에 상태 표기 없음(2026-12-03) | ko ✅. 지원 언어는 2가 60개, 2.5가 65개 | CI·CUS·EUS·NE·SEA·SC·WE·WUS·WUS2 (**KC·JE ❌**). Voice Live 경유 시 전 리전 Global·DZ | MAI-Transcribe-2 $0.54/h(EUS). 2.5 단가 미확인 | 화자분리, 단어 타임스탬프, phrase list(2.5는 1만 단어, 2는 200), `clean`/`verbatim`. 2.5 기본 한도 600 RPM, 100 h/일 | [10][19][35] |
| OpenAI STT (Foundry) | STT | `gpt-transcribe`(2026-07-28)<br>`gpt-live-transcribe`(2026-07-29, 실시간 권장)<br>`gpt-realtime-whisper`(2026-05-06)<br>`gpt-4o-transcribe-diarize`(preview) | 공식 언어 목록 미확인 | Global: CC·CUS·EUS2·WUS3·FC·SC·South India·UAEN. **APAC는 South India뿐** | gpt-transcribe $0.27/h. gpt-live-transcribe·gpt-realtime-whisper $1.02/h. gpt-4o-transcribe 오디오 입력 $6/1M tok | `/audio` 파일 25 MB | [23][24][35] |
| **Voice Live API** | 음성 에이전트 런타임 | GA(Ignite 2025). API `2026-04-10`, `2026-07-15`(WebRTC·Live-Reference AEC) | 다국어 자동 STT 모델에 ko-KR 포함. `azure_semantic_vad_multilingual`이 ko 지원 | KC: 캐스케이드 LLM(gpt-4o~gpt-6.1-sol)만, 모두 Global 처리. realtime 모델 ❌.<br>SEA·JE: `gpt-realtime-2.1` Global | **Pro**: LLM 오디오 입력 $0.032·출력 $0.064, 표준 음성 입력 $0.017·출력 $0.031, 텍스트 $0.004/$0.016 (per 1K tok)<br>**Std**: LLM 오디오 $0.011/$0.022, 표준 음성 $0.015/$0.026<br>**Lite**: LLM 오디오 $0.004/$0.012, 표준 음성 $0.015/$0.025<br>**BYO**: 음성 $0.0125/$0.023<br>KC와 SEA 동일 | 잡음 제거 3모드, 서버 AEC, 시맨틱 VAD·barge-in, 함수 호출·MCP, viseme·단어 타임스탬프, 아바타, BYOM 4모드(PTU, Claude는 preview). 세션 ≤60분. 신규 연결 100/분 | [4][5][6][7][8][9][10][35] |
| `gpt-realtime-2.1` / `-mini` (Realtime API 직접 호출) | S2S | 2026-07-07 | Korean 포함. 단, 이 목록은 gpt-realtime·-mini 기준 | Global: CC·CUS·EUS2·WUS3·FC·SC·South India·UAEN. DZ는 미국·EU만 | 2.1: 오디오 $32/$64, 텍스트 $4/$24 (per 1M tok, DZ는 +10%)<br>mini: 오디오 $10/$20 | 입력 32K, 출력 4K tok | [7][23][24][35] |
| `microsoft-realtime-flash-1`, `phi4-mm-realtime` | S2S (Voice Live Lite) | Preview | flash-1의 한국어 지원 미확인. phi4는 8개 언어로 한국어 ❌ | flash-1: SEA·EUS2·WUS2 Global, CI Regional<br>phi4: SEA·JE Regional | Lite 요율 | flash-1의 τ³-Voice 점수 70.9 vs gpt-realtime-2.1 63.7(MS 내부 측정, retail 영역 +3.5) | [4][5][7][31] |
| GPT-Live (`gpt-live-1`) | 풀듀플렉스 S2S | 문서 2026-11-24. 상태·리전·단가 미확인 | multilingual로만 기술(언어 목록 없음) | 미확인 | 음성 세션과 백엔드를 별도 과금. WebRTC 최소 15초 과금 | 듣기와 말하기를 동시에 한다. Responses 백엔드로 작업 위임. WebSocket(PCM 16/24 kHz, G.711)·WebRTC | [25] |
| Foundry 음성 에이전트 + 전화 | 에이전트 채널 | **GA 2026-11-18**(일부 기능 preview) | Voice Live 설정을 그대로 쓴다 | KC ✅ (01 D-1) | Voice Live 요율 | 채널: preview 웹앱, TPE(ACS 필요), Twilio(ACS·Event Grid 불필요), SIP(preview), 아웃바운드 call-job API.<br>네트워크 격리 프로젝트에서는 전화 채널 ❌ | [27][28][31] |
| ACS 한국 번호 | PSTN | Toll-free 수신만 GA. 발신·SMS ❌ | — | 구매 가능한 과금지: AU·CA·FR·DE·IT·JP·ES·UK·US. **한국 과금지는 목록에 없다** | 미확인 | Foundry TPE 바인딩에는 쓸 수 없다 | [28][29] |
| TTS Avatar – 비디오(표준) | 아바타 | GA | 립싱크 지원 언어는 TTS와 같다. ko-KR viseme ✅ | WUS2·EUS·EUS2·SCUS·SEA·CI·WE·SC·NE·Italy North·FC(용량 제한). **KC·JE ❌** | 실시간 $0.50/분, 배치 $1.00/분<br>4K(HD 미터): 실시간 $0.70/분, 배치 $1.35/분<br>활성 시간을 초 단위로 과금 | 해상도 1920×1080 또는 3840×2160, 25 fps<br>실시간: H264, 투명 배경 ❌(배경색·이미지·크롭은 가능)<br>배치: H264·HEVC·VP9·AV1, VP9 webm은 알파 채널 지원<br>캐릭터: Rowan·Celine·Nia·Malik, Harry(business·casual·youthful), Lisa(casual-sitting. business·coach 스타일은 preview), Lori, Max·Meg(formal·casual·business)<br>제스처는 배치 전용<br>실시간 연결 한도: 말하기 30분, 유휴 5분, 신규 연결 2/분 | [4][10][11][12][13][15][35] |
| Photo avatar (VASA-1 / VASA-2) | 아바타 | VASA-1: 현재 문서에 preview 표기 없음<br>VASA-2: Public preview(Ignite 2026) | 비디오 아바타와 같다 | VASA-2는 WUS2·CI·SEA·SC만 | 실시간 아바타 미터 | 512×512, 25 fps<br>VASA-1: 머리, 배치·실시간<br>VASA-2: 상반신, 실시간만<br>VASA-2 표준 캐릭터: Leonie, Leonie Professional, George, Marcel<br>VASA-1 표준 캐릭터 30종(Hyejin·Sakura·Ren·Liwei·Ling 등)<br>`scene`으로 줌·위치·회전·움직임 폭 조절 | [11][12][13][31] |
| Custom avatar (비디오·포토) | 아바타 | GA, **Limited Access**(Microsoft 관리 고객) | 비디오 아바타와 같다 | 비디오 아바타 학습: WUS2·SEA·WE | 학습 $15/compute h(통상 20–40h, 상한 96h)<br>호스팅 $0.60/h<br>실시간 $0.60/분(4K $0.80)<br>배치 $2.00/분(4K $2.70)<br>포토 아바타 생성 $2/개 | 비디오: 녹화 ≥10분 + 동의 영상. 4K 학습 가능. voice sync for avatar 지원<br>포토: 사진 1장. 실존 인물이면 본인의 동의 영상 필요 | [4][14][15][16][35] |
| Live Interpreter / 실시간 음성번역 | 음성→음성 번역 | Live Interpreter GA(2025-11-18). Ignite 2026에 LLM 기반 모델 추가(`?setfeature=llm`) | LLM 모드에서 ko·ja·zh·zh-TW·en이 소스·타깃 모두 ✅ | Live Interpreter: EUS·JE·SEA·WE·WUS2 (**KC ❌**). 표준 음성번역은 KC ✅ | Live Interpreter: 입력 $1/h + 표준 음성 출력 $1.5/h(개인 음성 $2/h) + 텍스트 $10/1M자<br>표준 음성번역: $2.5/h | 입력 언어 자동 감지(open range). 화자의 스타일·톤 유지. MS 발표: 번역 오류 30% 감소, 종단 간 3초 미만. personal voice는 LA | [1][4][21][31][32][35] |
| `gpt-realtime-translate` | 음성→음성 번역 | 2026-05-06 | 언어 목록 미공개 | Global. APAC 배포 리전은 South India뿐 | $2.04/h | 연속 스트림 처리. 무음 구간에도 오디오를 계속 보내야 한다 | [23][24][26][35] |
| Video translation | 더빙 | GA | ko-KR 소스·타깃 ✅ (표준 음성·personal voice 모두) | CUS·EUS·EUS2·NCUS·SCUS·WCUS·WE·WUS·WUS2·WUS3 (**APAC ❌**) | 입력 $5/h + 표준 음성 출력 $15/h(개인 음성 $20/h) | 자막 생성, 사람 검수 iteration. 데이터 보관 31일(API 2026-03-01) | [1][4][22][35] |
| 음악·효과음 | — | Foundry에 음악 생성 모델 없음 | — | — | — | fal on Foundry는 영상 모델 5종뿐이다. 그중 Kling v3 Pro는 네이티브 오디오, LTX v2.5는 영상과 동기화된 오디오를 만든다 | [38] |

**리전 한눈표 (데모 후보 4곳)**

| 기능 | KC | JE | SEA | CI |
|---|---|---|---|---|
| HD·MAI 단독 호출 / Personal voice | ❌ / ❌ | ❌ / ❌ | ✅ / ✅ | ✅ / ❌ |
| LLM Speech·MAI-Transcribe / Live Interpreter | ❌ / ❌ | ❌ / ✅ | ✅ / ✅ | ✅ / ❌ |
| Avatar 실시간·배치 / 커스텀 비디오 학습 / VASA-2 | ❌ | ❌ | ✅ / ✅ / ✅ | ✅ / ❌ / ✅ |
| Voice Live realtime 모델 | ❌ | 2.1 (Global) | 2.1·flash-1 (Global) | 2.1-regional·flash-1 (Regional) |
| Voice Live HD 처리 / mai-transcribe 처리 | Global / Global | Global / Global | Regional / Global | Regional / Global |
| KC에서의 RTT (P50) | — | 29–30 ms | 68 ms | 121 ms |

- 출처: [4][37]. 지연은 2026-07-30까지 30일간의 측정치다.
- 단독 Speech 리소스는 리소스 리전에서 저장·처리한다.
- Voice Live의 WebRTC는 Global Standard 배포를 쓰고 가장 가까운 리전으로 라우팅한다 [4][8].

**지연·정확도 근거**

- **음성 에이전트 지연**(MS 방향성 측정, n=10, warm p50, 2026-08) [33]
  - Realtime API 직접(gpt-realtime-1.5): 0.34 s
  - Voice Live + BYOM: 0.42 s
  - Voice Live + prompt agent(gpt-4o-mini): 1.70 s
  - Voice Live + prompt agent(GPT-5 추론): 4.37 s
  - 세션 수립에 약 4.5 s가 더 걸린 사례가 있다.
- **턴 감지**: `azure_semantic_vad` v2의 Full-Duplex-Bench v1.5 점수가 46.3%에서 72.2%로 올랐다 [31].
- **한국어 전사 정확도**(MS 발표, David AI 리더보드, 채널 분리 음성) [34]

| 모델 | KO CER | KO DER(화자분리 오류율) |
|---|---|---|
| MAI-Transcribe-2.5 | 2.95 | 25.27 |
| MAI-Transcribe-2 | 4.10 | — |
| Scribe v3 | 5.11 | — |
| Gemini 3.5 Transcribe | 5.77 | — |
| Azure LLM Speech | 5.81 | 39.54 |
| GPT-Transcribe | 6.98 | — |
| gpt-4o-transcribe-diarize | — | 42.64 |
| Nemotron 3 Diarization (DER 최저) | — | 19.32 |

## 2) 데모별 추천 스택

### 1. AI 쇼호스트 (홈쇼핑형)

- **주 스택**
  - 녹화 방송: 배치 아바타 `meg`·`max`(business·formal).
    - 배치 전용 제스처 `introduction-to-products-1~3`, `display-number`, `five-star-praise`를 쓴다.
  - 음성: MAI-Voice-2.1 `ko-KR-Haena`·`ko-KR-Junho` + `excited`·`joyful` 스타일.
    - 아바타와 MAI 보이스를 함께 쓸 수 있는지는 미확인이다. 확인 전에는 `ko-KR-SunHi:DragonHDLatestNeural`(한국어 감정 스타일 ❌)를 쓴다.
  - 합성: VP9 webm 알파로 상품 영상 위에 합성한다.
  - 라이브 Q&A: Voice Live + 같은 캐릭터의 실시간 아바타. 시청자 채팅 질문은 에이전트가 답하고 아바타가 발화한다.
- **대안**: VASA-2 포토 아바타 `leonie`(상반신, 실시간 전용, preview) 또는 커스텀 아바타(LA, voice sync).
- **리전·비용**: SEA 한 곳. 배치 10분 방송은 $10–13.5 + TTS. 라이브는 $0.50/분(시간당 $30) + Voice Live.
- **주의**
  - 공정위 「추천·보증 심사지침」(2026-06-01 시행): 가상인물이 나오면 그 인물 가까이에 '가상인물'을 표시한다. 실제로 경험하지 않은 사용 후기를 말하게 하면 표시를 해도 부당광고가 될 수 있다 [44].
  - 커스텀 아바타는 약관상 합성 사실을 고지해야 한다 [16].
  - Jeff, Lisa graceful·technical 스타일은 쓰지 않는다 [12].

### 2. 매장 키오스크 디지털 휴먼

- **주 스택**
  - Foundry 음성 에이전트(Foundry IQ 매장 정보)를 SEA의 Voice Live 리소스에 올린다.
  - 실시간 아바타: `lisa`/`casual-sitting` 또는 `harry`.
  - STT: `azure-speech` 자동 다국어 모델(ko·ja·zh·en 포함) + `azure_semantic_vad_multilingual`.
  - 음성: `ko-KR-SunHi:DragonHDLatestNeural`(multilingual).
  - 세로 화면: crop + `resolution` 1080×1920, 배경 이미지 [6][7][13].
- **대안**: VASA-1 포토 아바타(`hyejin` 등, 512×512).
- **지연·비용**
  - 아바타는 활성 시간을 과금한다. 하루 8시간씩 30일 상시 활성이면 키오스크 한 대당 약 $7,200/월이다. 유휴 시간에는 로컬 영상을 재생하는 'Local Video for Idle' 패턴과 근접 감지로 세션을 시작하는 방식을 쓴다 [15].
  - 연결 한도는 말하기 30분, 유휴 5분이다. 자동 재연결을 켠다. 신규 연결 2/분은 키오스크가 많으면 증설을 요청한다 [10].
  - 방화벽에서 TURN 서버(`relay.communication.microsoft.com`, UDP 3478, TCP 443)를 허용한다 [13].

### 3. 전화 CS 음성 에이전트

- **주 스택**
  - Foundry 음성 에이전트(GA) + Voice Live.
  - 음성: `ko-KR-SunHi:DragonHDLatestNeural`(GA) 또는 `ko-KR-Harper:MAI-Voice-2.1-Flash`(`customer_call_center`, preview).
  - STT: `mai-transcribe-2` + `phrase_list`. 또는 `azure-speech` + custom speech(KC에서 학습 가능).
  - 전화 통화에서는 `silence_duration_ms`를 늘린다 [28].
- **전화 회선**
  - Teams Phone 번호(Operator Connect·Direct Routing) + TPE, Twilio, 또는 SIP(preview)로 사내 PBX·SBC에 연결한다.
  - ACS 한국 toll-free 번호를 쓰려면 ACS Call Automation으로 직접 구현해야 한다(art-voice-agent-accelerator 참고) [28][29].
- **리전·비용**(분당 추정, 문서의 오디오 토큰 환산치 적용: 입력 약 10 tok/s, 출력 약 20 tok/s) [5]

| 구성 | 처리 위치 | 입력 | 출력 | 별도 비용 |
|---|---|---|---|---|
| KC Voice Live + gpt-5.4 (Pro) | Global | $0.010/분 | $0.037/분 | 텍스트·컨텍스트 토큰 |
| JE Voice Live + gpt-realtime-2.1 (Pro) | Global | $0.019/분 | $0.077/분 | 텍스트·컨텍스트 토큰 |
| KC BYOM + KC Regional PTU (국내 처리 요건) | LLM은 국내(01 K). 음성 처리 범위는 미확인 | $0.0075/분 | $0.028/분 | PTU |

- **주의**: 지연 측정상 추론 모델은 4 s를 넘는다 [33]. 비추론 모델을 쓴다.

### 4. 드라이브스루·푸드 주문 음성

- **주 스택**
  - JE 또는 SEA의 Voice Live + `gpt-realtime-2.1-mini`(Standard).
  - 잡음·에코: `azure_deep_noise_suppression`, `server_echo_cancellation`(클라이언트에서 재생음을 가공하면 Live-Reference AEC, API 2026-07-15).
  - 턴 감지: `azure_semantic_vad_multilingual` + `remove_filler_words`.
  - 메뉴명 인식: `phrase_list`.
  - 함수 호출로 POS·메뉴 MCP에 연결하고 화면에 주문을 확인시킨다 [6].
- **대안**: `microsoft-realtime-flash-1`(Lite, SEA, 한국어 검증 필요) + MAI-Voice-2.1-Flash.
- **비용**: Standard는 입력 $0.0066/분, 출력 $0.026/분. Lite는 입력 $0.003/분, 출력 $0.030/분 [5][35].

### 5. 상품 영상 내레이션·더빙

- **내레이션**
  - 주: MAI-Voice-2.1 `ko-KR-Grant`(`narrator`). 광고 톤은 `ko-KR-Haena`(`excited`). SEA.
  - 대안: KC 배치 합성(`ko-KR-SunHiNeural`, $15/1M자). HD 보이스는 배치 합성을 지원하지 않는다 [2].
- **더빙**
  - Video translation으로 ko↔en·ja·zh를 처리한다. EUS·WE 등 미국·EU 리전만 가능하다.
  - 10분 영상 약 $3.3(표준 음성). personal voice는 LA다 [22][35].
- **효과음**: 영상 생성 단계의 동기 오디오를 쓴다(Kling v3 Pro, LTX v2.5) [38].

### 6. 오디오 리뷰·상담 요약

- **주 스택**: fast transcription `enhancedMode` + `MAI-Transcribe-2.5`(SEA)로 전사 → GPT로 요약·VOC 태깅 → MAI-Voice-2.1로 오디오 브리핑.
  - 옵션: `diarization`, `phraseList`, `transcribeStyle: clean`.
- **대안(KC만 쓸 때)**: fast transcription 기본 모델(화자분리 ✅, $0.36/h) + KC Neural TTS.
- **비용**: MAI-Transcribe-2 $0.54/h. 한도는 <500 MB, <5h [10][19].

### 7. 관광객 카운터 통역

- **주 스택**: Live Interpreter LLM 모드를 JE 리소스로 쓴다(KC에서 RTT 29–30 ms, 처리 위치는 일본).
  - 엔드포인트: `wss://<res>.cognitiveservices.azure.com/stt/speech/universal/v2?setfeature=llm`
  - `AutoDetectSourceLanguageConfig` open range로 입력 언어를 자동 감지한다.
  - 한국어↔영·일·중을 지원한다 [1][21].
- **대안**
  - Voice Live + gpt-realtime-2.1에 통역 프롬프트.
  - `gpt-realtime-translate`($2.04/h, Global).
  - KC 표준 음성번역($2.5/h) + TTS.
- **비용·성능**: 시간당 약 $2.5 + 텍스트 요금. MS 발표 기준 종단 간 3초 미만 [31].

### 8. 매장 직원 핸즈프리 어시스턴트

- **주 스택**
  - Foundry prompt agent(재고 MCP, SOP는 Foundry IQ).
  - 모바일 PWA에서 WebRTC로 연결하고 `azure_deep_noise_suppression_headset`을 켠다.
  - 음성: `ko-KR-Hyunsu:DragonHDLatestNeural`.
  - 모델: KC Voice Live의 `gpt-5.6-luna`(Std) 또는 `gpt-6-luna`(Lite). 처리는 Global이다.
- **대안**: Teams 전화로 에이전트를 부르는 방식(TPE). 음성 에이전트는 Teams 앱 게시 카드를 지원하지 않는다 [27].
- **비용**: Std 표준 음성 기준 입력 $0.009/분, 출력 $0.031/분(추정).

## 3) 구현용 메모

### Voice Live

- **엔드포인트**
  - WebSocket: `wss://<res>.services.ai.azure.com/voice-live/realtime?api-version=2026-04-10&model=<m>`
  - 에이전트 연결 시 `agent_id`와 `project_id`를 쓴다.
  - WebRTC: `.../voice-live/realtime/calls?api-version=2026-07-15`. 아바타는 사이드밴드 제어를 지원하지 않는다 [6][8].
- **인증**: Entra 역할 `Cognitive Services User` + `Foundry User`, scope `https://ai.azure.com/.default`.
  - 단독 Speech 리소스는 Agent 연동과 BYOM을 지원하지 않는다 [6].
- **`session.update` 주요 키**
  - `input_audio_transcription.model`: `azure-speech`, `azure-speech-streaming`, `azure-llm-speech`, `mai-transcribe-2`, `gpt-live-transcribe` 등
  - `turn_detection`: `azure_semantic_vad_multilingual`, `languages`, `interrupt_response`
  - `input_audio_noise_reduction`, `input_audio_echo_cancellation`(`reference_source: client`, `channels: 2`)
  - `voice`: `type`은 `azure-standard`, `azure-custom`, `azure-personal`, `azure-realtime-native` 중 하나. `temperature`, `rate`(0.5–1.5)
  - `output_audio_timestamp_types: ["word"]`, `animation.outputs: ["viseme_id"]`
  - 비디오 아바타: `avatar{character, style, video{crop, resolution, background}}`
  - 포토 아바타: `{type: "photo-avatar", model: "vasa-1"|"vasa-2", scene}`
  - 아바타 SDP 교환: `session.avatar.connect` [6]
- **BYOM**: `profile=`로 모드를 고른다.
  - `byom-foundry-openai-responses`, `byom-azure-openai-chat-completion`, `byom-azure-openai-realtime`, `byom-foundry-anthropic-messages`(preview)
  - 다른 Foundry 리소스의 모델은 `foundry-resource-override`로 지정한다.
  - 콘텐츠 필터는 비동기 모드를 권장한다 [9].
- **SDK**: `azure-ai-voicelive`(PyPI), `@azure/ai-voicelive`(npm), `Azure.AI.VoiceLive`(NuGet), `com.azure:azure-ai-voicelive`(Maven) [9]

### 아바타·TTS·STT

- **실시간 아바타**
  - ICE 정보: `GET /tts/cognitiveservices/avatar/relay/token/v1`
  - `AvatarConfig("lisa","casual-sitting")`, `photoAvatarBaseModel`, `AvatarSceneConfig`, `backgroundImage`, `setCropRange` [13]
- **SSML 예**
  - MAI-Voice: `<voice name="ko-KR-Haena:MAI-Voice-2.1-Flash"><mstts:express-as style="excited">`
  - HD: `parameters="temperature=0.8;enhancePronunciation=true"`
  - personal voice: `<mstts:ttsembedding speakerProfileId=…>` [2][3]
- **API·SDK 버전**
  - fast transcription·MAI-Transcribe: `api-version=2025-10-15`, `enhancedMode.model` [19]
  - Video translation: API `2026-03-01` [22]
  - Speech SDK 1.53.x(2026-11). iOS는 Swift Package Manager로 배포한다 [45].
  - Speech MCP server(에이전트 도구)는 KC를 포함한 전 리전에서 제공된다 [4].

### 전화

- Foundry telephony API는 `api-version=v1`이다.
- SIP 기능은 `Foundry-Features: VoiceAgents=V1Preview` 헤더가 필요하다. 아웃바운드 캠페인도 preview opt-in이 필요하다.
- 수신은 Event Grid `IncomingCall` 이벤트로 받는다 [28].
- TPE의 PSTN 연결은 Calling Plans, Operator Connect, Direct Routing 중 하나로 한다 [30].

### 샘플 repo (2026-12-09 조회, 최근 push 날짜)

| repo | 최근 push | 내용 |
|---|---|---|
| [microsoft-foundry/voicelive-samples](https://github.com/microsoft-foundry/voicelive-samples) | 2026-12-04 | `python/voice-live-avatar`, `voice-live-voicerag-assistant`, `javascript/voice-live-avatar`·`voice-live-interpreter-demo`·`live-reference-aec`, `csharp/CustomerServiceBot`, `skills/azure-avatar-integrate` |
| [Azure-Samples/cognitive-services-speech-sdk](https://github.com/Azure-Samples/cognitive-services-speech-sdk) | 2026-11-17 | `samples/js/browser/avatar`(자동 재연결·유휴 로컬 영상), `python/web/avatar`, `java/android/avatar`, `swift/ios/avatar`, `batch-avatar`, `custom-voice` |
| [Azure-Samples/art-voice-agent-accelerator](https://github.com/Azure-Samples/art-voice-agent-accelerator) | 2026-12-07 | ACS 전화 + STT→LLM→TTS + Voice Live |
| [Azure-Samples/call-center-voice-agent-accelerator](https://github.com/Azure-Samples/call-center-voice-agent-accelerator) | 2026-12-03 | 콜센터 음성 에이전트 |
| [Azure-Samples/voicelive-api-salescoach](https://github.com/Azure-Samples/voicelive-api-salescoach) | 2026-12-03 | AI 영업 코치(직원 교육 데모로 응용 가능) |
| [Azure-Samples/aisearch-openai-rag-audio](https://github.com/Azure-Samples/aisearch-openai-rag-audio) | 2026-12-06 | VoiceRAG |

### 경쟁사 포지셔닝

- **Google Gemini Live API** [42]
  - 모델: `gemini-3.8-live`(live avatars 포함), `gemini-live-2.5-flash-native-audio`. 둘 다 GA다.
  - ko-KR을 지원하고 HD 보이스 30종을 제공한다.
- **AWS Nova 2.5 Sonic** [40][41]
  - GA 2026-10-05. 리전: us-east-1, us-west-2, eu-north-1, ap-northeast-1. 서울 리전은 없다.
  - Nova 2 Sonic 지원 언어(en·fr·it·de·es·pt·hi)에 한국어가 없다.
- **ElevenLabs** [43]
  - Eleven v4 Turbo(~100 ms), Eleven v3 Conversational(~165 ms). 한국어 ✅.
  - Eleven Realtime 첫 오디오까지 0.57–0.62 s.
  - Eleven Music v2.5. Azure에서는 제공되지 않는다.

### 음악

- Azure에는 음악 생성 모델이 없다. 2026-11-07 기준 fal on Foundry는 영상 모델 5종뿐이다 [38].
- 우회 방법
  - 영상 생성 단계의 동기 오디오(Kling v3 Pro, LTX v2.5, Sora 2는 02 보고서 참고)
  - 라이선스 음원
  - 오픈웨이트 음악 모델을 Azure GPU에 직접 호스팅(MiniMax Music 3.0이 'open weights'로 소개됨, 2026-08-13. 라이선스와 한국어 보컬 지원은 미확인) [39]

## 4) 미확인 항목

1. **단가**
   - MAI-Voice: 가격표에는 미터명만 있고 Retail API에도 없다.
   - MAI-Transcribe-2.5, LLM Speech, GPT-Live 단가.
   - ACS 한국 toll-free 단가.
2. **MAI 한국어 보이스 표기**: `:MAI-Voice-2`와 `:MAI-Voice-2.1` 중 어느 쪽이 맞는지, Grant·Harper가 실제로 제공되는지. voice list API로 확인해야 한다.
3. TTS 아바타·Voice Live 아바타와 MAI-Voice를 함께 쓸 수 있는지.
4. KC에 Neural HD와 Standard Avatar Realtime 가격 미터가 2026-12-01자로 신설됐다. 지역 표(2026-12-08)에는 둘 다 미지원으로 나온다. 실제로 호출 가능한지 확인해야 한다.
5. KC Voice Live에서 `azure-speech` STT와 비HD 표준 보이스의 처리 범위. 문서는 HD, mai-transcribe, LLM만 명시한다.
6. `gpt-realtime-2.1`, `microsoft-realtime-flash-1`, `gpt-live-1`, `gpt-realtime-translate`의 한국어 공식 지원 여부와 품질.
7. GPT-Live의 상태(GA·preview)와 배포 리전.
8. Dragon HD Omni와 Neural HD v3의 ko-KR 보이스 이름. 한국어 스타일 지원 여부.
9. 포토 아바타의 한국어 립싱크 품질. Hyejin 등 동아시아계 캐릭터의 실제 외형(미리보기로 확인 필요). 4K를 지원하는 표준 아바타 목록.
10. 국내 전화 회선: Teams Calling Plan·Operator Connect의 한국 가용성, Twilio 한국 번호.
11. Video translation이 립싱크를 지원하는지(문서에 언급 없음).
12. 표준 Azure STT와 Live Interpreter의 한국어 정확도 공개 수치(찾지 못함).
13. VASA-1, MAI-Transcribe-2/2.5, Live Interpreter LLM 모드의 정확한 GA 날짜.
14. AI 기본법(2026-01-22 시행)의 생성물 표시 의무 세부. 02 보고서 출처 [38]을 인용했고 재검증하지 않았다.
15. OpenAI 오디오 모델(`gpt-live-transcribe` 등)의 배포 리전. 지역 문서(2026-10-19)는 APAC에서 South India만 싣는데, Retail API에는 KC·JE에도 Global 미터가 있다 [24][35].

## 출처

1. Language and voice support (TTS·STT·custom TTS·avatar·speech translation 탭) — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support
2. What are neural text to speech HD voices? — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/high-definition-voices
3. MAI-Voice-2.1 and MAI-Voice-2.1-Flash — Microsoft Learn — 2026-10-01 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/mai-voices
4. Supported regions for Azure Speech (STT·TTS·avatar·translation·LLM speech·Voice Live·MCP 탭) — Microsoft Learn — 2026-12-08 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/regions
5. Voice Live API overview — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live
6. How to use the Voice Live API — Microsoft Learn — 2026-12-09 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-how-to
7. Voice Live API language support — Microsoft Learn — 2026-12-01 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-language-support
8. Voice Live API with WebRTC — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-webrtc
9. Bring Your Own Model (BYOM) with Voice Live API — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-bring-your-own-model
10. Quotas and limits for Azure Speech — Microsoft Learn — 2026-12-08 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-services-quotas-and-limits
11. Text to speech avatar overview — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/what-is-text-to-speech-avatar
12. Supported standard text to speech avatars — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/standard-avatars
13. Real-time synthesis for text to speech avatar — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/real-time-synthesis-avatar
14. Custom text to speech avatar overview — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/what-is-custom-text-to-speech-avatar
15. Text to speech overview (과금 노트: 과금 문자 수, 아바타 활성 시간 과금, 학습 compute hour) — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech
16. Limited Access – custom neural voice / custom avatar — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/text-to-speech/limited-access
17. What is personal voice? — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/personal-voice-overview
18. Partner Voices (preview) — Microsoft Learn — 2026-11-17 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/partner-voices
19. MAI-Transcribe — Microsoft Learn — 2026-12-03 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/mai-transcribe
20. Use Azure LLM Speech — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/llm-speech
21. How to use Live Interpreter — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-use-live-interpreter
22. Video translation overview — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/video-translation-overview
23. Foundry Models sold by Azure (Audio models) — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure
24. Region availability for Foundry Models sold by Azure — Microsoft Learn — 2026-10-19 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability
25. What is GPT-Live? / Use GPT-Live for real-time voice — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/gpt-live , https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/gpt-live
26. GPT Realtime Translate overview — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/gpt-realtime-translate
27. Publish and share a voice-based agent — Microsoft Learn — 2026-11-19 — https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-channels-publish
28. Integrate telephony channels with a voice agent — Microsoft Learn — 2026-11-26 — https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-telephony-channels
29. Phone number management for South Korea (ACS) — Microsoft Learn — 2026-11-26 — https://learn.microsoft.com/en-us/azure/communication-services/concepts/numbers/phone-number-management-for-south-korea
30. Teams Phone extensibility overview — Microsoft Learn — 2026-12-03 — https://learn.microsoft.com/en-us/azure/communication-services/concepts/interop/tpe/teams-phone-extensibility-overview
31. Voice agents in Microsoft Foundry Agent Service now generally available (Ignite 2026) — Microsoft Community Hub — 2026-11-18 — https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/voice-agents-in-microsoft-foundry-agent-service-now-generally-available/4573013
32. Build smarter, connected agentic apps with Foundry Tools (Live Interpreter GA, LLM Speech preview) — Microsoft Community Hub — 2025-11-18 — https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/build-smarter-connected-agentic-apps-with-foundry-tools/4470763
33. Choosing a real-time voice architecture on Microsoft Foundry: three enterprise patterns — Microsoft Community Hub — 2026-09-04 — https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/choosing-a-real-time-voice-architecture-on-microsoft-foundry-three-enterprise-pa/4552676
34. MAI-Transcribe-2.5 Model Card Memo (WER/CER·DER 표, David AI 리더보드) — microsoft.ai — PDF 생성 2026-12-02 — https://microsoft.ai/pdf/MAI-Transcribe-2.5-Model-Card-Memo.pdf
35. Azure Retail Prices API (productName: Azure Speech, Azure OpenAI Media, Azure OpenAI, MAI Models; koreacentral·southeastasia·eastus·eastus2) — Microsoft — 조회 2026-12-09 — https://prices.azure.com/api/retail/prices
36. Azure Speech pricing (금액 미렌더링, 미터명만 확인) — Microsoft — 조회 2026-12-09 — https://azure.microsoft.com/en-us/pricing/details/speech/
37. Azure network round-trip latency statistics — Microsoft Learn — 2026-08-20(2026-07-30까지 30일 데이터) — https://learn.microsoft.com/en-us/azure/networking/azure-network-latency
38. Fal models on Microsoft Foundry (preview) — Microsoft Learn — 2026-11-07 — https://learn.microsoft.com/en-us/azure/foundry/how-to/fal-ai-models/enable-fal-models
39. MiniMax Music 3.0 — MiniMax — 2026-08-13 — https://www.minimax.io/blog/minimax-music-3-0-next-generation-open-weights-production-ready-versatile-music-model
40. Amazon Nova 2.5 Sonic (What's New) — AWS — 2026-10-05 — https://aws.amazon.com/about-aws/whats-new/2026/10/amazon-nova-2.5-Sonic/
41. Amazon Nova 2 Sonic language support — AWS Docs — 조회 2026-12-09 — https://docs.aws.amazon.com/nova/latest/nova2-userguide/sonic-language-support.html
42. Gemini Live API / Configure language and voice — Google Cloud — 조회 2026-12-09 — https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api , https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/configure-language-voice
43. ElevenLabs Models — ElevenLabs Docs — 조회 2026-12-09 — https://elevenlabs.io/docs/models
44. 「추천·보증 등에 관한 표시·광고 심사지침」 개정(가상인물 표시) — 공정거래위원회(정책브리핑) — 2026-05-31(2026-06-01 시행) — https://m.korea.kr/briefing/pressReleaseView.do?newsId=156764553
45. Speech service release notes (Speech SDK 1.51–1.53.1, 2026-07~11) — Microsoft Learn — 조회 2026-12-09 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/releasenotes
