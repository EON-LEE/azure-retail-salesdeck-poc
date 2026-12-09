# 16. 모델 출처 점검: Azure가 직접 제공하는 모델로 바꾸기

> 조사일: 2026-12-09. 새 원칙은 "데모 모델은 Azure가 직접 제공하는 것을 쓴다"이다. 파트너가 운영하는 모델(예: fal)과 자체 호스팅 오픈소스는 Azure 제공 대안이 없을 때만 쓴다.
> 방법:
> - `az cognitiveservices model list`를 24개 리전에서 읽기 전용으로 조회하고 Node로 집계했다 [C1].
> - Korea Central(KC) 서비스 가용성은 `az cognitiveservices account list-skus`와 `az provider show`로 확인했다 [C2][C3].
> - 판매 주체와 약관은 Learn 문서로 확인했다. WebSearch는 5회 썼다.
>
> 분류: (a) Foundry Models sold by Azure, (b) Azure AI 서비스, (c) 파트너 운영·Marketplace 모델, (d) 자체 호스팅 오픈소스.
> 약어: GS=Global Standard, DZ=Data Zone Standard, GPTU=Global Provisioned, RPTU=Regional Provisioned, GB=Global Batch.
> 이 문서는 [08](08-image-models.md)·[09](09-video-models.md)·[10](10-speech-voice-avatar-models.md)·[11](11-llm-vision-embedding-models.md)의 모델 사실을 출처 기준으로 다시 정리한다. 가격·성능 수치는 해당 문서를 따른다.

## 요점

1. **모델 시트 35개 중 29개는 Azure가 제공한다.** 내역은 (a) 15개, (a·b) 2개, (b) 12개다.
   - 바꿔야 할 것은 6개다. (c)는 fal 영상 3개(MiniMax H3 Max, Kling v3 Pro, LTX v2.5)이고, (d)는 Wan2.2·TRELLIS.2·BiRefNet이다.
   - FLUX.2 pro는 (a)지만 2027-01-20에 은퇴한다 [S4]. 사실상 빼야 한다.
   - Cohere Embed V5는 (a)다. Learn의 "Cohere models sold by Azure" 표에 있고, KC에 GS SKU가 있다 [S1][C1].
2. **Azure가 직접 제공하는 영상 생성 모델은 지금 하나도 없다.**
   - 24개 리전 Models API에서 `videoGenerations` 기능을 가진 모델은 `sora-2`(2025-12-08) 하나다. 상태는 `Deprecated`이고 추론은 2026-11-02에 끝났다 [C1].
   - MAI 영상 모델은 없다. Models API, MAI 발표 글 [S24], 검색 모두 같은 결과다.
   - Foundry 안의 영상 생성은 fal 5종뿐이다. fal은 Microsoft 시설 밖에서 운영되고 Product Terms·DPA·인증이 적용되지 않는다 [S3].
   - Azure가 제공하는 생성형 영상 출력은 TTS Avatar(토킹헤드)뿐이다. Speech 비디오 번역은 기존 영상의 음성을 바꾼다.
3. **이미지→3D도 Azure 제공 경로가 없다.**
   - Foundry 카탈로그의 3D 모델은 NVIDIA `Trellis-NIM-microservice` 하나다. 파트너 모델이고 Marketplace NIM 구독으로 고객의 managed compute에 올린다 [S16][S17].
   - TRELLIS.2는 카탈로그에 없다 [C4][S18].
4. **관리형 누끼·업스케일 API가 없다.**
   - Image Analysis 4.0 배경 제거는 2025-03-31에 퇴역했다 [S15].
   - Azure 제공 경로는 생성형 투명 배경 출력뿐이다. 해당 모델은 gpt-image-2.5와 gpt-image-2(preview 기능), MAI-Image-2.7이다.
5. **KC에는 이미지 생성 모델이 FLUX 4종뿐이다.**
   - KC에 배포할 수 있는 이미지 생성 모델은 FLUX 4종(GS)뿐이고, 모두 2027-01에 은퇴한다 [C1][S4].
   - 은퇴 뒤에는 KC 리소스에 둘 수 있는 이미지 생성 모델이 없다.
6. **데모 영향**
   - A02는 "생성형 영상"을 "자동 편집 모션 숏폼"으로 재정의한다. G04의 영상 소재도 같은 파이프라인으로 바꾼다.
   - B04는 "360° 스핀 이미지"로 재정의하거나, 예외 데모로 표시한다.
   - A01에서 BiRefNet을, A07에서 FLUX.2 pro를 뺀다.
7. **시트에는 없지만 검토할 Azure 제공 모델**
   - 음성: gpt-live-1(전이중 음성, GA), gpt-realtime-translate(음성 통역, GA).
   - 이미지·영상: MAI-Image-2.6(GA), TTS Avatar 배치 합성(투명 배경 webm).
   - 영상 분석: Video Indexer(KC 리소스 가능).
   - 매장 온디바이스: Foundry Local.

---

## 1) 분류 기준과 근거

| 분류 | 뜻 | 약관·운영 (원문) | 출처 |
|---|---|---|---|
| (a) Foundry Models sold by Azure | Azure OpenAI 전 모델과 Microsoft가 고른 파트너 모델(BFL, Cohere, DeepSeek, Meta, Microsoft MAI·Decision, Mistral, Moonshot, xAI) | "Models sold by Azure are also hosted by Azure and operated by Azure … billed through your Azure subscription, covered by Azure service-level agreements, and supported by Microsoft." | [S1] |
| (b) Azure AI 서비스 | Speech, Translator, Content Understanding, Document Intelligence, Azure AI Search(Foundry IQ), Video Indexer, Agent Service 도구 | Microsoft 서비스. MAI-Voice·MAI-Transcribe는 (a) 문서의 Microsoft 절에 "MAI models available through Azure Speech in Foundry Tools"로 나온다 | [S1][S8] |
| (c) 파트너·Marketplace | Models from partners and community(Claude, Cohere embed v3, NVIDIA NIM 등)와 fal | 파트너 모델은 "Models from partners and community that are not sold by Azure are Non-Microsoft Products under the Product Terms."<br>fal은 더 엄격하다: "Fal services are operated outside of Microsoft facilities … you are electing to share your organization's data with fal and egress data from Microsoft. Your Microsoft customer agreements, including Product Terms, DPA, and certifications do not apply" | [S2][S3] |
| (d) 자체 호스팅 오픈소스 | 고객이 VM·AKS·managed compute에 올리는 오픈 웨이트 | 모델 라이선스는 고객 책임이고, Azure는 인프라만 제공한다 | 08·09 문서 |

판정 시 주의:
- **Models API에 나온다고 (a)는 아니다.** Claude도 GS SKU로 나오지만 (c)다 [C1][S2].
- fal 모델은 `Fal.EnableDeploy`를 등록하지 않은 이 구독의 Models API에 나오지 않는다 [C1].
- Phi-4 계열 serverless는 문서상 "partners and community → Microsoft"에 있다. 2027-01-17에 은퇴하고 Foundry Managed Compute로 옮겨 간다 [S2][S4].

---

## 2) 분류표 (모델 시트 35개)

| 모델 (시트 id) | 분류 | 근거 | Korea Central | 대체안 |
|---|---|---|---|---|
| gpt-image-2.5-sunburst | a | [S1] 이미지 모델 목록. API GA, 추론 종료 2027-09-08 [C1] | ❌ GS 5곳(eastus2·polandcentral·swedencentral·uaenorth·westus3) | 유지 |
| gpt-image-2.5-flare | a | [S1]. API GA [C1] | ❌ 위 5곳 + spaincentral GPTU | 유지 |
| gpt-image-2 | a | [S1]. API GA, 2027-10-21 [C1] | ❌ 위 5곳 + australiaeast GPTU | 유지 |
| mai-image-2.7 | a | "offered as part of Microsoft Foundry Models sold by Azure" [S5]. API **Preview**, `deprecation.inference` 2027-02-17 [C1] | ❌ GS 7곳(eastus·southindia·swedencentral·uaenorth·westcentralus·westeurope·westus) | 유지. GA가 필요하면 MAI-Image-2.6 |
| mai-image-2.7-flash | a | 위와 같음 | ❌ 위와 같음 | GA가 필요하면 MAI-Image-2.6-Flash |
| flux-2-pro | a | "Black Forest Labs models sold by Azure" [S1]. **은퇴 2027-01-20** [S4]. API는 GA에 날짜 자리표시값(2099-06-03)만 있다 [C1] | ✅ GS(처리는 전 세계) | **삭제**. 비교군은 MAI-Image-2.6·gpt-image-1.5 |
| minimax-h3-max | **c** | fal 운영. Product Terms·DPA 미적용 [S3] | 해당 없음(fal 처리) | 4-1 Azure 네이티브 모션 파이프라인 |
| kling-v3-pro | **c** | fal, US Data Zone [S3] | 해당 없음 | 위와 같음 |
| ltx-2.5 | **c** | fal, Global Standard [S3] | 해당 없음 | 위와 같음 |
| wan-2.2 | **d** | 오픈 웨이트(Apache 2.0) 자체 호스팅 [09 문서] | GPU VM 가능(NC40ads_H100_v5) | 위와 같음. 생성형 모션이 꼭 필요할 때만 예외 |
| speech-neural-ko | b | Azure Speech [S8] | ✅ Neural TTS·배치 합성 | 유지 |
| speech-hd-ko | b | Azure Speech HD voices [S8] | ❌ 단독 리소스. Voice Live KC 리소스에서는 HD 음성을 Global로 처리 [S8] | 유지(southeastasia) |
| mai-voice-2.1 | a·b | MAI 모델을 Azure Speech로 제공 [S1][S6]. **Public preview** | ❌ 리전표 'MAI voices' 열에 KC 없음 [S8] | 유지(southeastasia). 한국어 음성 4종: Grant·Haena·Harper·Junho [S6] |
| speech-stt-ko | b | Azure Speech [S8] | ✅ 실시간·fast·배치 전사, 커스텀 학습 | 유지 |
| mai-transcribe-2.5 | a·b | Azure Speech LLM speech(enhanced mode) [S1][S7] | ❌ 9개 리전(centralindia·centralus·eastus·northeurope·southeastasia·swedencentral·westeurope·westus·westus2). Voice Live KC 리소스에서는 mai-transcribe-2를 Global로 처리 [S8] | 유지 |
| voice-live | b (LLM은 a) | Azure Speech [S13] | ✅ 리소스 생성 가능. 단 KC는 cascaded LLM만 제공(Global 처리)하고 실시간 네이티브 모델은 없다 [S8] | 유지 |
| gpt-realtime-2.1 | a | [S1] 오디오 모델. API GA, 2027-07-31 [C1] | ❌ API 7곳(centralus·eastus2·francecentral·southindia·swedencentral·uaenorth·westus3). Voice Live로는 japaneast·southeastasia [S8] | 유지 |
| tts-avatar | b | Azure Speech [S9] | ❌ 11곳(westus2·eastus·eastus2·southcentralus·southeastasia·centralindia·westeurope·swedencentral·northeurope·italynorth·francecentral) [S8] | 유지 |
| live-interpreter | b | Azure Speech [S8] | ❌ 5곳(eastus·japaneast·southeastasia·westeurope·westus2). KC는 실시간 음성 번역만 제공 | 유지. 대안으로 gpt-realtime-translate(a) |
| gpt-6.2-astra | a | [S1] | ✅ GS·DZ·GPTU [C1] | 유지 |
| gpt-6.2-sol | a | [S1] | ✅ GS·DZ·GPTU [C1] | 유지 |
| gpt-6.1-terra | a | [S1] | ✅ GS·DZ [C1] | 유지 |
| gpt-6-luna | a | [S1] | ✅ GS·DZ·GPTU [C1]. 11번 문서의 "DZ ❌"는 정정한다 | 유지 |
| gpt-5.4-mini | a | [S1] | ✅ GS·DZ·RPTU·GPTU·GB [C1] | 유지 |
| decision-1.1 | a | "Microsoft models sold by Azure", GA [S1] | ✅ GS·DZ [C1] | 유지 |
| cohere-embed-v5 | **a** | "Cohere models sold by Azure"에 Embed-V5-Pro·Fast가 있다 [S1]. GA, 은퇴 2027-08-10 [S4] | ✅ GS(Pro·Fast) [C1] | 유지. Foundry IQ 네이티브 vectorizer는 미지원이라 앱이 벡터를 넣는다(11번 문서) |
| text-embedding-3-large | a | [S1] | ✅ Regional Standard·GS·DZ [C1] | 유지 |
| foundry-iq | b | Azure AI Search | ✅ (Microsoft.Search 공급자) [C3] | 유지 |
| content-understanding | b | Foundry Tools [S14] | ❌ APAC은 australiaeast·japaneast·southeastasia [S14] | 유지. KC 처리가 필요하면 Video Indexer·Document Intelligence |
| document-intelligence | b | Foundry Tools | ✅ FormRecognizer S0 [C2] | 유지 |
| browser-automation | b | Agent Service 도구(11번 문서) | ✅ (11번 문서) | 유지 |
| computer-use | b (모델은 a) | Agent Service 도구 + Azure OpenAI 모델(11번 문서) | ❌ eastus2·swedencentral (11번 문서) | 유지 |
| web-search | b* | Microsoft 1st-party지만 Web IQ 약관을 따른다. "Data might be sent outside the Azure compliance boundary" [S20] | 해당 없음(전 세계 처리) | 유지. 약관 차이를 데모 화면에 표시 |
| trellis-2 | **d** | MIT 자체 호스팅. 의존 라이브러리 nvdiffrast는 연구·평가용 라이선스(08번 문서) | GPU VM 가능 | Azure 제공 경로 없음 → 4-3 |
| birefnet | **d** | MIT 자체 호스팅. Microsoft 문서도 "third-party utility"로 안내한다 [S15] | GPU VM 가능 | gpt-image-2.5-flare 등의 투명 배경 출력 → 4-2 |

---

## 3) Azure가 제공하는 생성 미디어 인벤토리 (2026-12-09)

### 3-1. 이미지 생성·편집

| 모델 | 분류 | 상태·은퇴 | 리전(KC) | 메모 |
|---|---|---|---|---|
| gpt-image-2.5-sunburst / flare | a | GA, 2027-09 [C1][S4] | GS 5곳(KC ❌) | 참조 이미지 최대 16장, mask, 투명 배경(08번 문서). 쿼터 2–12 RPM |
| gpt-image-2 | a | GA, 2027-10-21 | GS 5곳 + australiaeast GPTU | 한국어 텍스트를 공식 언급한 모델. 투명 배경은 preview 기능 |
| gpt-image-1.5 | a | API는 GA(08번 문서는 제한 액세스), 2027-06-16 | GS + DZ(US·EU) | `input_fidelity`로 얼굴·로고 보존 |
| gpt-image-1-mini | a | GA, 2027-04-07 | GS 5곳 | 최저가, 쿼터 12–180 RPM |
| MAI-Image-2.7 / Flash | a | Preview(2026-11-02). API 추론 종료일 2027-02-17 | GS 7곳(APAC은 southindia) | `background:"transparent"`는 2.7에만 명시됐다 [S5] |
| MAI-Image-2.6 / Flash | a | GA, 2027-05-01 | GS 7곳 + swedencentral DZ | `web_grounding`(Bing), `auto_aspect_ratio` [S5] |
| FLUX.2-pro·flex, FLUX.1-Kontext-pro, FLUX-1.1-pro | a | 은퇴 2027-01-05 / 2027-01-20 [S4] | GS 22곳(KC ✅) | 기본 콘텐츠 필터 없음(08번 문서) |

### 3-2. 영상 생성

| 항목 | 결과 |
|---|---|
| Azure 제공 모델 | **없음**. `sora-2`는 Deprecated이고 추론이 2026-11-02에 끝났다. 24개 리전에서 `videoGenerations` 기능이 있는 모델은 이것 하나다 [C1] |
| 문서 불일치 | "Foundry Models sold by Azure"(2026-11-24)는 아직 sora-2를 "It's in preview"로 적고 있다 [S1]. 문서가 갱신되지 않은 것이다 |
| MAI | 영상 모델 없음 [C1][S24] |
| 파트너 | fal 5종(Kling v3 Pro, LTX v2.5 Fast·Pro, MiniMax H3 Max·Max Turbo), Public preview, (c) [S3]. 발표 글은 "more models planned over time"이라고만 했다 [S23] |
| 토킹헤드(좁은 의미의 생성형 영상) | TTS Avatar: 비디오 아바타, 포토 아바타(VASA-1, VASA-2 preview) → 3-4 |

### 3-3. 음성·TTS·오디오

| 모델·서비스 | 분류 | 상태 | KC | 메모 |
|---|---|---|---|---|
| Azure Speech Neural TTS | b | GA | ✅ | 배치 합성 API GA. `wordBoundaryEnabled`로 단어 타이밍 JSON 출력, `backgroundAudio`로 배경음 혼합 [S12] |
| HD voices | b | GA | ❌(단독) | Voice Live에서는 HD 가능 리전으로 라우팅 [S8] |
| MAI-Voice-2.1 / Flash | a·b | Public preview | ❌ | 23개 언어, 한국어 4종, 감정 스타일. Flash는 Voice Live 연동 [S6] |
| 커스텀 음성·Personal voice | b | 제한 액세스 | 커스텀 ✅, Personal ❌ | [S8] |
| gpt-4o-mini-tts | a | GA(2025-12-15) | ❌(eastus2만) | 스타일 지시형 TTS [C1] |
| tts / tts-hd / whisper (Azure OpenAI) | a | **2026-12-15 은퇴** | – | [S4] |
| gpt-audio-1.5 / gpt-audio(-mini) | a | GA | ❌ | Chat Completions로 오디오 출력 [S1] |
| gpt-realtime-2.1 / mini, gpt-realtime-1.5 | a | GA | ❌ | [C1] |
| gpt-live-1 | a | GA(2026-09-10, 은퇴 2027-09-10) | ❌ | 양방향 동시 청취·발화 음성 API. 입력은 오디오·텍스트·이미지, 10개 언어(언어명 미기재) [S19][S4] |
| Voice Live 전용 모델 | b | `microsoft-realtime-flash-1`(preview, Lite 요금), `azure-realtime`(Pro, 전용 음성), `phi4-mm-realtime`(preview) | ❌ | KC 리소스는 cascaded LLM만 [S13][S8] |
| 음악 생성 | – | **없음** | – | 검색과 Models API 모두 해당 모델이 없다. 배경음은 라이선스 음원을 쓴다 |

### 3-4. 아바타·토킹헤드

| 기능 | 상태 | 리전 | 메모 |
|---|---|---|---|
| 표준 비디오 아바타 (실시간·배치) | GA | 11곳, KC ❌ | 1080p·4K, 25fps [S9] |
| 표준 포토 아바타 (`vasa-1`, 예: `anika`) | 문서에 preview 표기 없음 | 위와 같음 | 512×512. `scene`으로 줌·위치·회전 조정 [S11] |
| VASA-2 포토 아바타 | Preview, 실시간만 | westus2·centralindia·southeastasia·swedencentral | 상반신 [S10] |
| 커스텀 비디오·포토 아바타 | 제한 액세스 | – | 포토 아바타는 Foundry에서 캐릭터를 생성해 만들 수도 있다. 실존 인물이면 동의 영상 필요 [S10] |
| 배치 합성 옵션 | – | – | `webm`+`vp9`+`#00000000` → 투명 배경. `backgroundImage`(정적 이미지 URL). 자막 `external_file`·`soft_embedded`·`hard_embedded`. 한 작업에 입력 최대 1,000개 [S11] |

### 3-5. 음성 번역·더빙

| 기능 | 분류 | 상태 | 리전 |
|---|---|---|---|
| Speech 비디오 번역 (ko-KR 양방향) | b | API 2026-03-01(09번 문서) | 미국 9곳 + westeurope. KC ❌ [S8] |
| Live Interpreter | b | GA(10번 문서) | eastus·japaneast·southeastasia·westeurope·westus2 |
| 실시간 음성 번역 | b | GA | KC ✅ |
| gpt-realtime-translate | a | GA, 2027-11-09, 시간 단위 과금 | API 7곳, KC ❌ [C1][S1] |
| Translator (문서·용어집) | b | GA | KC ✅ [C2] |

### 3-6. 3D

| 경로 | 분류 | 상태 | 메모 |
|---|---|---|---|
| Azure 제공 3D 생성 모델 | – | **없음** | azureml-assets 시스템 모델에 TRELLIS 없음 [C4] |
| NVIDIA `Trellis-NIM-microservice` | c | 카드상 GA, NVIDIA AI Enterprise | 이미지→3D, 텍스트→3D. Marketplace NIM SaaS 구독(90일 체험) + managed compute GPU 시간 과금 + NVIDIA 부가 요금. 카드에 "commercial use" 표기 [S16][S17] |
| TRELLIS(v1) | d | Foundry Labs 페이지가 Hugging Face로 연결 | [S18] |
| TRELLIS.2-4B | d | 카탈로그 미등재 | 08번 문서 |

### 3-7. 누끼·업스케일

| 기능 | Azure 제공 경로 | 비고 |
|---|---|---|
| 누끼 | 관리형 API 없음 (Segment·background removal은 2025-03-31 퇴역) [S15] | 생성형: gpt-image-2.5 `background=transparent`, gpt-image-2(preview 기능), MAI-Image-2.7 `background:"transparent"`. 문서가 안내하는 대안은 Florence-2(오픈소스, d)와 BiRefNet(서드파티, d) [S15] |
| 업스케일 | 관리형 API 없음(검색으로 확인하지 못함) | 생성형 재렌더링: gpt-image-2.5 `size` 최장변 3,840px. 디테일이 바뀔 수 있다 |
| Azure 밖의 Microsoft 온디바이스 기능 | Windows AI APIs(Copilot+ PC NPU 필요) | Image Super Resolution(최대 8배), Image Foreground Extractor(배경 제거), Object Erase [S22]. 매장 PC·키오스크 데모용 |

### 3-8. OCR·문서·임베딩·리랭크·영상 이해

| 기능 | 모델·서비스 | 분류 | KC | 메모 |
|---|---|---|---|---|
| OCR·문서 | Document Intelligence | b | ✅ | 한국어 Read·영수증 |
| | Content Understanding | b | ❌ | japaneast·southeastasia·australiaeast [S14] |
| | mistral-ocr-4-0 | a | ✅ GS | 언어 표기는 `en`만 [S1] |
| | Cohere-parse-v5 | a | ✅ GS | Preview, ko 지원, **2027-01-15 은퇴** [S4] |
| | mistral-document-ai-2512 | a | – | 2026-12-15 Deprecated, 2027-02-15 은퇴 [S4] |
| 임베딩 | text-embedding-3-large / small | a | ✅ | 3-large는 Regional Standard 가능 |
| | Cohere-Embed-V5-Pro / Fast | a | ✅ GS | 텍스트·이미지·융합 입력, GA |
| | embed-v-4-0 | a | ✅ GS | 2027-06-01 은퇴 → V5 [S4]. Foundry IQ AML skill 지원(11번 문서) |
| | Cohere-embed-v3 | c | – | 파트너(Marketplace), 2027-02-15 은퇴 [S2][S4] |
| 리랭크 | Cohere-rerank-v5-pro / fast | a | ✅ GS | 언어 목록에 ko 없음 [S1] |
| | Azure AI Search semantic ranker | b | ✅ | 다국어 |
| 영상 이해 | Content Understanding 비디오 | b | ❌ | 약 1FPS·512px(09번 문서) |
| | Video Indexer | b | ✅ ARM 공급자에 Korea Central 포함 [C3] | 장면·샷·OCR·하이라이트 |

---

## 4) 대체 레시피

### 4-1. 숏폼 상품 영상 (A02·G04): Azure 네이티브 파이프라인

Azure 제공 모델로 "생성형 모션"은 만들 수 없다. 대신 **키프레임 생성 + 내레이션 + 자동 편집**으로 숏폼 광고를 만든다.

| 단계 | 하는 일 | 구성요소 | 분류 | 리전 |
|---|---|---|---|---|
| 1. 스토리보드 | 브리프 → JSON(컷 3~5개, 컷 길이, 카메라 모션 종류, 카피, 내레이션 문장) | gpt-6.2-sol structured outputs | a | KC GS·DZ |
| 2. 상품 레이어 | 상품 사진 → 투명 배경 PNG | gpt-image-2.5-flare `edits` + `background=transparent` (4-2) | a | eastus2·swedencentral 등 |
| 3. 배경·연출 키프레임 | 컷별 배경 플레이트(상품 없이)와 연출컷. 9:16·16:9를 따로 생성 | gpt-image-2.5-sunburst `edits`(상품컷+무드 참조 ≤16장), 한글 문구는 gpt-image-2 | a | 위와 같음 |
| 4. 내레이션·자막 | 한국어 음성 + 단어 타이밍(`[nnnn].word.json`) → 자막 파일 | Speech 배치 합성(ko-KR Neural, `wordBoundaryEnabled`). 감정이 필요하면 MAI-Voice-2.1 Haena·Junho | b / a·b | Neural은 KC ✅. MAI·HD는 southeastasia |
| 5. (선택) 프레젠터 | 쇼호스트 컷: 투명 배경 webm을 겹치거나, 키프레임을 `backgroundImage`로 지정 | TTS Avatar 배치 합성(비디오 아바타 또는 `vasa-1` 포토 아바타), 작업당 입력 최대 1,000개 | b | southeastasia 등 |
| 6. 렌더링 | 켄 번스(`zoompan`), 2.5D 패럴랙스(상품 레이어 `overlay` 좌표 애니메이션), 전환(`xfade`), 한글 자막·가격 오버레이(ASS·`drawtext`, Noto Sans KR 등 OFL 폰트), 9:16·16:9 크롭, BGM 덕킹 | FFmpeg를 Azure Container Apps Jobs에서 실행(큐 트리거). 모델이 아니라 인프라다 | 인프라 | KC ✅ [C3] |
| 7. 검수 | 프레임 샘플 → 로고·라벨 일치, 오탈자, 금칙 표현 점검. 영상에 'AI 생성' 라벨 | gpt-6.1-terra, Azure AI Content Safety | a / b | KC ✅ |
| 8. (선택) 현지화 | 한국어 → en·ja·zh-CN 더빙·자막 | Speech 비디오 번역 | b | eastus2·westeurope 등 |

**바뀌는 점**

- 잃는 것
  - 실제 생성형 모션: 피사체 움직임, 장면 안으로 들어가는 카메라, 천·액체·사람 동작.
  - 네이티브 오디오·효과음, 참조 기반 영상 일관성(MiniMax Ref2V), 실사 인물 연출(아바타로 일부만 대체).
  - 결과물은 "모션 그래픽형"이 된다. 데모 이름과 설명을 바꿔야 기대치가 맞는다.
- 얻는 것
  - 모든 모델 호출이 Microsoft 약관(Product Terms·DPA) 안에 있다.
  - 원본 픽셀의 누끼 레이어를 쓰면 로고·라벨을 보존한다.
  - 타임라인이 결정적이라 수정·재현이 쉽다. 합성 방식이라 4K 출력도 가능하다.
  - TTS·렌더링은 KC에서 처리한다. Speech는 리소스 리전 안에서 처리한다 [S8].
- 비용(추정)
  - 10초 1편, 키프레임 3장 기준으로 약 $0.05–0.2이고 렌더링 컴퓨트는 별도다(gpt-image-2.5 1024² 장당 medium $0.013, high $0.053, 08번 문서).
  - fal은 MiniMax H3 Max 1080P 10초 $1.60, Kling 오디오 off $1.23이다(09번 문서).
- 일괄 모드(1,000개)
  - 병목은 gpt-image 쿼터다(2.5는 2–12 RPM, gpt-image-2 Global은 6–36 RPM).
  - 배경 플레이트는 카테고리별로 재사용하고, SKU마다 누끼만 만든다.

**예외 경로**: 고객이 생성형 모션을 꼭 봐야 하면 기본 off 토글로만 둔다.
- 1순위는 Wan2.2 자체 호스팅(d)이다. 데이터가 고객 테넌트 안에 있고 Apache 2.0이지만, 품질은 낮다(Arena T2V 45위, A14B 기준. 09번 문서).
- 2순위는 fal MiniMax H3 Max(c)다. 품질은 가장 높지만 데이터가 fal로 나가므로 합성 데이터만 쓴다.

### 4-2. 누끼 (A01): BiRefNet 대체

1. 기본: gpt-image-2.5-flare `images/edits`, `background="transparent"`, `output_format=png`, `quality=medium`.
   - 장점: A01의 다른 단계와 같은 API·약관이다.
   - 한계: 생성형이라 상품을 다시 그린다. 로고·작은 글씨가 바뀔 수 있다(08번 문서). 쿼터가 2–12 RPM이다.
2. 보강(추정 레시피, 실측 필요): 결과물의 알파 채널만 마스크로 받아 **원본 사진 픽셀**에 적용한다. 상품 픽셀은 원본 그대로 남는다. 원본과 정렬이 어긋난 결과는 SSIM·에지 비교로 걸러 낸다.
3. 대안 모델
   - MAI-Image-2.7 `background:"transparent"`: Preview다. edits 엔드포인트의 투명 배경 지원은 문서에 없다.
   - gpt-image-2 `background=transparent`: preview 기능이다.
   - 대량 처리: gpt-image-1-mini(12–180 RPM). 품질은 낮다.
4. Azure 밖 Microsoft 대안: 매장 PC 데모라면 Windows AI Image Foreground Extractor(Copilot+ PC 온디바이스) [S22].

**잃는 것**: 픽셀 단위로 정확한 매트, 그리고 1,000개 단위 처리량과 단가(BiRefNet은 GPU 1대로 빠르고 싸다).

### 4-3. 이미지→3D (B04)

Azure가 제공하는 경로는 없다. 선택지는 세 가지다.

| 안 | 내용 | 분류 | 잃는 것 |
|---|---|---|---|
| A. 재정의 (Azure 제공만) | "360° 스핀 뷰": gpt-image-2.5-sunburst 멀티 참조로 8~24각도 이미지 생성 → 웹 스핀 뷰어 | a | GLB·AR 없음. 각도 간 형상 일관성이 보장되지 않아 상세페이지 정확성 검수가 필요하다 |
| B. 파트너 예외 | NVIDIA `Trellis-NIM-microservice`를 Foundry managed compute에 배포. 데이터는 고객 Azure 안에서 처리 | c | Non-Microsoft Product. Marketplace 구독과 GPU 상시 비용이 든다. TRELLIS 버전·라이선스 원문은 미확인 |
| C. 자체 호스팅 예외 | TRELLIS.2-4B(Azure GPU VM·AKS) | d | nvdiffrast 연구용 라이선스 문제, 운영 부담 |

권고: B04는 A안으로 바꾸거나, 화면에 "Azure 제공 모델 없음(예외)" 배지를 달고 Wave 3에 남긴다. 예외라면 C보다 B가 라이선스 정리가 쉽다. NVIDIA 카드에 상업적 사용 표기가 있기 때문인데, 이 판단은 추정이다.

### 4-4. 모델 비교 스튜디오 (A07)

- FLUX.2 pro를 뺀다. 2027-01-20에 은퇴하고 기본 콘텐츠 필터가 없다.
- 이미지 비교군은 gpt-image-2.5-sunburst·flare, gpt-image-2, MAI-Image-2.7(Preview)과 MAI-Image-2.6(GA), gpt-image-1.5, gpt-image-1-mini다. 모두 (a)다.
- 화면에 "Preview / GA / 은퇴일 / 처리 리전" 배지를 단다.

### 4-5. 업스케일

- 관리형 업스케일러가 없다.
- gpt-image-2.5로 최장변 3,840px까지 재생성할 수 있지만 세부가 바뀔 수 있다.
- 매장 PC라면 Windows AI Image Super Resolution을 쓴다.
- Real-ESRGAN 등 자체 호스팅(d)은 예외로만 쓴다.

---

## 5) Korea Central 가용성 요약

| 모델·서비스 | KC | KC에서 되는 것 | KC가 안 될 때 가까운 곳 | 근거 |
|---|---|---|---|---|
| gpt-image-2.5·2 계열 | ❌ | – | APAC은 gpt-image-2의 australiaeast GPTU뿐. GS는 미국·유럽·UAE | C1 |
| MAI-Image-2.7·2.6 | ❌ | – | southindia(GS) | C1 |
| FLUX 4종 | ✅ GS | 2027-01까지만 | – | C1, S4 |
| gpt-6.2-astra·sol, gpt-6-luna | ✅ | GS·DZ·GPTU | – | C1 |
| gpt-6.1-terra | ✅ | GS·DZ | – | C1 |
| gpt-5.4-mini | ✅ | GS·DZ·RPTU·GPTU·GB | – | C1 |
| Microsoft-Decision-1.1 | ✅ | GS·DZ | – | C1 |
| Cohere-Embed-V5-Pro·Fast, rerank-v5, embed-v-4-0 | ✅ | GS | – | C1 |
| text-embedding-3-large | ✅ | Regional Standard·GS·DZ | – | C1 |
| gpt-realtime-2.1, gpt-live-1, gpt-realtime-translate | ❌ | – | southindia(GS). Voice Live 경유는 japaneast·southeastasia | C1, S8 |
| Speech STT·Neural TTS·배치 합성·커스텀 음성 | ✅ | 처리도 KC 안 | – | S8, C2 |
| HD voices, MAI-Voice | ❌ | Voice Live KC 리소스에서 HD는 Global | southeastasia | S8 |
| MAI-Transcribe-2.5 | ❌ | Voice Live KC 리소스에서 mai-transcribe-2를 Global로 | southeastasia | S7, S8 |
| Voice Live | ✅ | cascaded LLM(Global) | japaneast·southeastasia(네이티브 실시간) | S8 |
| TTS Avatar | ❌ | – | southeastasia | S8 |
| Live Interpreter | ❌ | 실시간 음성 번역 | japaneast·southeastasia | S8 |
| Speech 비디오 번역 | ❌ | – | 미국·westeurope | S8 |
| Foundry IQ(AI Search), Document Intelligence, Translator, Content Safety | ✅ | – | – | C2, C3 |
| Content Understanding | ❌ | – | japaneast·southeastasia | S14 |
| Video Indexer | ✅ | ARM 리소스 | – | C3 |
| Container Apps Jobs(FFmpeg 렌더링) | ✅ | – | – | C3 |

---

## 6) 시트에 없지만 검토할 Azure 제공 모델

| 모델·서비스 | 분류 | 상태 | KC | 리테일 데모 용도 |
|---|---|---|---|---|
| gpt-live-1 | a | GA, 2027-09-10 은퇴 | ❌ | 동시에 듣고 말하는 음성 컨시어지(C13·E03·D01), 이미지 입력 가능. 한국어 지원은 미확인 [S19] |
| gpt-realtime-translate | a | GA | ❌ | 직원–고객 통역(E05)의 모델 기반 대안. 시간 단위 과금 [S1] |
| gpt-realtime-2.1-mini | a | GA | ❌ | 저가 실시간 음성 |
| microsoft-realtime-flash-1 (Voice Live) | Microsoft | Preview | ❌ | Lite 요금 음성 주문(C16·C18) [S13] |
| MAI-Image-2.6 / Flash | a | GA | ❌ | MAI-2.7 Preview의 GA 대체. `web_grounding`(Bing 사용, 데이터 경계 확인 필요) [S5] |
| gpt-image-1.5 | a | GA(API) | ❌(DZ US·EU) | 가상 피팅·로고 보존(`input_fidelity`) |
| gpt-image-1-mini | a | GA | ❌ | 대량 변형·대량 누끼 |
| TTS Avatar 배치 + 포토 아바타 | b | GA(VASA-2 Preview) | ❌ | A02 프레젠터형 숏폼, A03 사전 녹화 방송 [S11] |
| Video Indexer | b | 운영 중 | ✅ | A12 하이라이트·E06 CCTV 검색을 KC에서 처리하는 대안 [C3] |
| Cohere-rerank-v5-pro / fast | a | GA | ✅ GS | 상품 검색 재정렬(ko는 실측 필요) |
| embed-v-4-0 | a | GA, 2027-06-01 은퇴 | ✅ GS | Foundry IQ 네이티브 연동이 필요할 때 V5 대신 |
| MAI-Thinking-1 | a | Preview, 2027-03-02 | ✅ GS | Microsoft 자체 추론 LLM(언어 미표기) |
| model-router | a | GA | ✅ GS·DZ | 비용 라우팅 |
| Foundry Local (+Phi·Qwen·Mistral·GPT-OSS·Whisper) | Microsoft 런타임(모델 라이선스는 모델별) | 문서에 preview 표기 없음 | 온디바이스 | 오프라인 매장 키오스크, 직원 단말. 매장 서버는 Foundry Local on Azure Local(Arc) [S21] |
| Azure AI Content Safety | b | GA | ✅ | A01·A05·G04 생성물 검수 |
| Windows AI APIs | Microsoft(Azure 아님) | Copilot+ PC | 온디바이스 | 매장 PC의 누끼·업스케일 [S22] |

쓰지 말 것:
- Phi-4 serverless: 2027-01-17 은퇴 [S4].
- Cohere-parse-v5: 2027-01-15 은퇴.
- Azure OpenAI tts·tts-hd·whisper: 2026-12-15 은퇴.
- MAI-Code-1.1-Flash: Models API 추론 종료일이 2026-12-09다 [C1].

---

## 7) 데모 목록 영향

| 데모 | 지금 | 바꿀 것 | 잃는 것 |
|---|---|---|---|
| **A02** 상품 사진 → 숏폼 광고 영상 | fal 3종 + Wan2.2 | **재정의**: "상품 사진 → 숏폼 모션 광고(자동 편집)". 4-1 파이프라인을 쓴다. 프레젠터형 옵션은 TTS Avatar. fal·Wan은 기본 off 예외 토글이거나 삭제한다 | 생성형 모션·네이티브 오디오 |
| **G04** 리테일 미디어 에이전트 | minimax-h3-max | 영상 소재를 4-1 파이프라인으로 바꾸거나, 이미지 소재(gpt-image-2·2.5-flare)만 둔다. 에이전트 본체는 그대로다 | 생성형 영상 소재 |
| **B04** 이미지 → 3D | TRELLIS.2 | A안("360° 스핀 뷰")으로 재정의하거나, "예외" 배지를 달고 NVIDIA TRELLIS NIM(c)을 쓴다 | GLB·AR(A안) |
| **A01** 연출컷·배너 | BiRefNet 포함 | BiRefNet을 빼고 gpt-image 투명 배경 + 알파 차용 합성(4-2)을 쓴다 | 픽셀 단위로 정확한 누끼 |
| **A07** 모델 비교 | FLUX.2 pro 포함 | FLUX를 빼고 MAI-Image-2.6·gpt-image-1.5를 넣는다 | – |
| A03·E03·C13 | TTS Avatar·Voice Live | 유지. 음성 품질 비교용으로 gpt-live-1을 검토한다 | – |
| E05 | Live Interpreter | 유지. gpt-realtime-translate를 비교군으로 검토한다 | – |
| 그 밖의 데모 | (a)·(b)만 사용 | 변화 없음 | – |

모델 시트에서는 minimax-h3-max, kling-v3-pro, ltx-2.5, wan-2.2, trellis-2, birefnet, flux-2-pro를 빼거나 "예외·은퇴" 표시를 단다.

---

## 8) 미확인 항목

- **MAI-Image-2.7**
  - Models API의 `deprecation.inference` 2027-02-17이 Preview 만료를 뜻하는지, GA 전환 시점을 뜻하는지 모른다. 은퇴 일정 문서에는 2.7 행이 없다.
  - edits에서 투명 배경이 되는지 모른다. 한글 렌더링도 실측하지 않았다.
- **MAI-Voice-2.1 리전**
  - MAI 문서는 "accessible globally"라고 쓰고 japaneast·eastasia 등을 서빙 리전으로 든다.
  - Speech 리전표의 'MAI voices' 열에는 japaneast가 없다.
  - KC 리소스에서 호출할 수 있는지 실측이 필요하다.
- **문서 간 날짜 불일치**
  - MAI-Transcribe-2-Streaming: 은퇴 일정은 2026-12-04, Models API는 2027-03-31이다.
  - FLUX: Models API에는 날짜 자리표시값(2099-06-03)만 있다. 은퇴 일정 문서 기준으로 2027-01을 따랐다.
  - gpt-image-2.5: 버전 표기가 2026-09-08(API)과 2026-09-09(은퇴 일정)로 다르다.
- **Cohere V5 상태**: Models API의 일부 리전(canadaeast·francecentral 등)에 Preview 항목(2027-01-23)이 함께 나온다.
- **새 음성 모델**
  - gpt-live-1의 언어 목록(한국어 여부)과 가격.
  - `azure-realtime`, `microsoft-realtime-flash-1`의 실체와 한국어 지원.
- **TTS Avatar**: 배치 아바타 단가, 포토 아바타 VASA-1의 GA 여부, Voice Live 아바타를 KC 리소스에서 쓸 수 있는지.
- **NVIDIA TRELLIS NIM**: TRELLIS 버전(v1인지 .2인지), 라이선스 원문, GPU SKU, 리전. 카드의 "Version 2"는 자산 버전으로 보인다.
- **기타**
  - Speech 비디오 번역의 GA 표기.
  - gpt-image-2.5·MAI 출력의 C2PA 부착 여부.
  - 4-2의 알파 차용 합성 정확도와 4-1의 일괄 처리 시간은 실측이 필요하다.
  - fal 모델은 이 구독에 `Fal.EnableDeploy`가 없어 Models API로 확인하지 못했다.

---

## 출처

**CLI (2026-12-09, 읽기 전용)**
- C1. `az cognitiveservices model list --location <region>`: australiaeast, canadaeast, centralindia, centralus, eastus, eastus2, francecentral, italynorth, japaneast, japanwest, koreacentral, northcentralus, northeurope, polandcentral, southcentralus, southeastasia, southindia, spaincentral, swedencentral, uaenorth, westcentralus, westeurope, westus, westus3. 필드는 `model.format`, `lifecycleStatus`, `deprecation.inference`, `skus[].name`, `capabilities`(`videoGenerations`, `imageGenerations`, `realtimeLive` 등)를 봤다.
- C2. `az cognitiveservices account list-skus --location koreacentral --kind {FormRecognizer|SpeechServices|TextTranslation|ContentSafety|ComputerVision|AIServices}` → 모두 KC SKU 있음.
- C3. `az provider show --namespace {Microsoft.VideoIndexer|Microsoft.Search|Microsoft.App|Microsoft.CognitiveServices}` → 모두 Korea Central 포함.
- C4. `gh api search/code` "trellis repo:Azure/azureml-assets" → 0건. 대조군으로 "Phi-4-mini-instruct" 검색은 21건이었다.

**Microsoft Learn·Microsoft**
- S1. Foundry Models sold by Azure — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure
- S2. Foundry Models from partners and community — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-from-partners
- S3. Fal models on Microsoft Foundry (preview) — 2026-11-07 — https://learn.microsoft.com/en-us/azure/foundry/how-to/fal-ai-models/enable-fal-models
- S4. Model retirement schedule — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule
- S5. Deploy and use MAI image models in Microsoft Foundry — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-mai-image
- S6. MAI-Voice-2.1 and MAI-Voice-2.1-Flash — 2026-10-01 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/mai-voices
- S7. MAI-Transcribe — 2026-12-03 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/mai-transcribe
- S8. Supported regions for Azure Speech (STT·TTS·TTS avatar·Speech translation·LLM speech·Voice Live 탭) — 2026-12-08 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/regions
- S9. Text to speech avatar overview — 2026-11-24 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/what-is-text-to-speech-avatar
- S10. Custom text to speech avatar overview — 2026-11-24 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/what-is-custom-text-to-speech-avatar
- S11. Batch synthesis properties (avatar) — 2026-11-24 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/batch-synthesis-avatar-properties
- S12. Batch synthesis properties for text to speech — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/batch-synthesis-properties
- S13. Voice Live API overview — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live
- S14. Content Understanding region and language support — 2026-12-04 — https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/language-region-support
- S15. Remove the background in images (retired) — 2026-10-19 — https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/how-to/background-removal
- S16. Deploy Foundry Models to managed compute with pay-as-you-go billing (classic), NVIDIA NIM 목록 — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry-classic/how-to/deploy-models-managed-pay-go?view=foundry-classic
- S17. Trellis-NIM-microservice 모델 카드 — 조회 2026-12-09 — https://ai.azure.com/catalog/models/Trellis-NIM-microservice
- S18. TRELLIS — Microsoft Foundry Labs — 조회 2026-12-09 — https://labs.ai.azure.com/innovations/trellis/
- S19. gpt-live-1 모델 카드 — 조회 2026-12-09 — https://ai.azure.com/catalog/models/gpt-live-1
- S20. Use web search tool in Foundry Agent Service — 2026-12-08 — https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/web-search
- S21. What is Foundry Local? — 2026-11-03 — https://learn.microsoft.com/en-us/azure/foundry-local/what-is-foundry-local
- S22. Imaging overview for Windows AI APIs — 2026-12-07 — https://learn.microsoft.com/en-us/windows/ai/apis/imaging
- S23. Building the next generation of multimodal AI experiences with fal in Microsoft Foundry — Microsoft Community Hub — 2026-11-05 — https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/building-the-next-generation-of-multimodal-ai-experiences-with-fal-in-microsoft-/4570032
- S24. New MAI models in Microsoft Foundry across text, image, voice, and speech — Microsoft Community Hub — 2026-06-02(08-12 갱신) — https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/new-mai-models-in-microsoft-foundry-across-text-image-voice-and-speech/4524632

**선행 조사(이 저장소)**: [08 이미지](08-image-models.md), [09 영상](09-video-models.md), [10 음성·아바타](10-speech-voice-avatar-models.md), [11 LLM·임베딩](11-llm-vision-embedding-models.md)
