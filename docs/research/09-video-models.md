# 09. Azure 영상 생성·영상 AI: 모델별 조사

> 조사일: 2026-12-09. 범위는 Foundry 영상 생성(Sora·fal), 오픈웨이트 자체 호스팅, 영상 이해·현지화 서비스, 리더보드, 리테일 데모 매핑이다.
> 방법: Learn 문서, Azure Retail Prices API, Azure Models API(`az cognitiveservices model list`, 읽기 전용), GitHub/HF 원문, 리더보드 원문을 확인했다.
> 이 문서는 [02](02-visual-multimodal-genai.md) 2절의 Sora 2 내용을 대체한다.

## 요점

1. **Sora 2는 Azure에서 퇴역했다.**
   - Models API(2026-12-09 조회) 기준 `sora-2` 2025-12-08은 `lifecycleStatus: Deprecated`, `deprecation.inference: 2026-11-02`이다. Learn 정의상 API 값 `Deprecated`는 "Retired, 410 Gone"을 뜻한다 [3][4].
   - 이 모델을 신규 배포하면 `ServiceModelDeprecated … deprecated since 11/02/2026` 오류가 난다 [6].
   - OpenAI는 Videos API와 `sora-2`·`sora-2-pro`를 2026-09-24에 종료했고 대체 모델은 없다 [10][12].
   - 따라서 00·02 문서와 카탈로그 A02·G04의 Sora 2 전제를 고쳐야 한다.
2. **Foundry의 관리형 영상 생성은 fal 경유 5종뿐이다.** 모두 Public preview다.
   - Microsoft 약관(Product Terms·DPA·인증)이 적용되지 않는다.
   - fal은 Microsoft 시설 밖에서 처리하고(처리 위치는 공개되지 않음), Kling은 US Data Zone이다. KC 안에서 처리되는 관리형 영상 생성은 없다 [14].
3. **한국에서 라이선스 제약이 없는 오픈웨이트는 Wan2.2(Apache 2.0)다.**
   - HunyuanVideo-1.5와 MiniMax H3 오픈웨이트는 라이선스 지역에서 한국을 제외한다 [24][26][27].
4. **Azure에서 쓸 수 있는 모델 중 리더보드 최고 순위는 MiniMax H3 Max(fal)다.** AA 기준 T2V 10위, I2V 14위다 [20][21].
5. **영상 이해·현지화 서비스의 리전 사정은 서비스마다 다르다.**
   - Content Understanding: KC 없음.
   - Video Indexer: KC 가격 미터가 있음.
   - Speech 비디오 번역: ko-KR을 지원하지만 리전은 미국·West Europe뿐이다 [31][7][37][40].

---

## 1) 모델·서비스 표

### 1-A. 관리형 영상 생성 (Foundry)

가격은 출력 영상 1초당 USD이며 Retail Prices API 값이다 [7].

| 이름 | 제공 | 상태·날짜 | 리전 | 가격 | 사양(해상도·길이·오디오·입력) | 강점 | 한계 | 출처 |
|---|---|---|---|---|---|---|---|---|
| `sora-2` (2025-12-08) | Azure OpenAI (sold by Azure) | **퇴역**: 추론 종료 2026-11-02. 2025-10-06판은 2026-07-15 퇴역. Learn 개념 문서(2026-11-24)는 아직 "preview"로 표기 | Global Standard: eastus2, swedencentral | Global $0.10, DZ $0.11, Regional $0.132(northeurope 미터, 2026-06-01). 미터만 있고 DZ·Regional 배포 SKU는 없음 | T2V, I2V(`input_reference` 1장, jpeg/png/webp, 출력 해상도와 일치해야 함), 생성 영상 remix, 오디오 생성. 720×1280(기본)/1280×720. 4·8·12초(기본 4초). 프롬프트 ≤4,000자. 샘플 응답상 생성 24시간 후 만료(`expires_at`). 기본 쿼터 2 job req/분 | 오디오, remix | 사람 얼굴 입력 거부. 실존 인물·저작권 캐릭터·음악 불가. 18세 미만 적합 콘텐츠만. 라틴 문자 프롬프트 권장. 영상 C2PA 문서 없음(이미지만 명시) | [1][2][3][6][7][8][13] |
| Sora 2 Pro | 가격 미터만 존재 | 배포 불가: Models API·모델 목록에 `sora-2-pro` 없음 | – | Global $0.30, DZ $0.33, Regional $0.396. high res $0.50/$0.55/$0.66 | OpenAI API 기준(종료됨): 1920×1080·1080×1920은 Pro 전용, 16·20초는 OpenAI의 두 모델 공통 | – | Azure 미제공 | [2][3][7][11] |
| `sora` 1세대 (2025-05-02) | Azure OpenAI | 2025-05 Preview 출시, I2V 2025-08, V2V 2025-09. 현재 Models API에 없음(퇴역일 미확인) | eastus2, swedencentral | 해상도×길이 구간 과금 $0.15~3.60(예: 720p 1–5초 $0.45, 1080p 16–20초 $3.60) | 480×480~1920×1080 9종, 1–20초. `n_variants` 1–4(720p ≤2, 1080p 불가). 동시 2잡. 입력 이미지 ≤2장 또는 영상 1개(≤5초). 쿼터 60 RPM | – | – | [1][7][8][9] |
| Kling v3 Pro | fal 운영, Foundry 경유, Azure 청구 | Public preview. Ignite 2026, 문서 2026-11-07, 미터 2026-11-01 | **US Data Zone**(미터는 미국 9개 리전) | 오디오 off $0.1232, on $0.1848, on+voice control $0.2156 | T2V, I2V(시작 이미지 + 선택적 끝 이미지). 3–15초(1초 단위, 기본 5초). T2V 화면비 16:9·9:16·1:1. `multi_prompt` 멀티샷, `elements`(@Element1…). 네이티브 오디오. 출력 해상도는 스키마에 없음(AA 표기 1080p) | 멀티샷, 객체 참조 | **음성은 중국어·영어만**(다른 언어는 영어로 번역) | [7][14][16][17][20] |
| LTX v2.5 Fast | fal | Public preview | Global Standard. 미터 37개 리전(KC 포함), 처리는 fal 시설 | 720p $0.09, 1080p $0.13, 1440p $0.19, 2160p $0.30 | T2V, I2V(+`end_image_url`). 720p–2160p. 6–20초(1440p 이상 또는 48/50fps는 ≤10초). 24/25/48/50fps. 영상·오디오 동시 생성. `camera_motion` 8종 | 4K, 저가 | AA T2V 34위 | [7][14][18][20] |
| LTX v2.5 Pro | fal | Public preview | Global Standard | 720p $0.12, 1080p $0.17 | 720p/1080p, 6·8·10초, 24/25/50fps, 오디오 동기, 끝 이미지 | 품질 모드 | ≤10초 | [7][14] |
| MiniMax H3 Max | fal(fal 출시 2026-08-27). Hailuo 앱의 H3 | Public preview | Global Standard | 480P $0.05, 768P $0.08, 1080P $0.16(T2V·I2V·Ref2V 동일) | T2V, I2V(`image_url`·`end_image_url`), **Reference-to-video**(이미지·영상·오디오 ≤12개, 클립 2–15초, 합계 ≤15초). 0.92–15초(기본 5초·768P). 1080P는 768P를 잠재 공간에서 정제. 출력이 요청보다 약 0.7초 길 수 있음. T2V 화면비 6종(21:9~9:16). `target_audio_url`로 사운드트랙 교체 | Azure 내 최고 순위 | Foundry 문서에 오디오 언급 없음. 한국어 대사는 오픈웨이트 README 기준이고 이 엔드포인트에서는 미확인 | [7][14][19][20][27] |
| MiniMax H3 Max Turbo | fal | Public preview | Global Standard | 480P $0.025, 768P $0.04, 1080P $0.08 | T2V, I2V. 해상도·길이는 H3 Max와 같음 | 최저가 | Ref2V 없음. 리더보드 미등재 | [7][14] |

fal 공통 사항 [14][15]:
- **약관**: 원문은 "Fal services are operated outside of Microsoft facilities … Product Terms, DPA, and certifications do not apply"다. 조직 데이터가 fal로 이동한다. 같은 이유로 CCC도 적용되지 않을 것으로 보인다(약관 구조상 추론).
- **사전 등록**: 구독 Owner 또는 Contributor가 `Fal.EnableDeploy`를 등록한다(반영까지 최대 30분). 배포에는 Foundry Owner 역할이 필요하다.
- **쿼터**: Free tier 0 RPM, Tier 1–4는 2 RPM, Tier 5–7은 40 RPM.
- **기존 fal 계정**: 기존 fal 배포나 자격 증명은 쓸 수 없다.
- **Ignite 2026 발표 문구**: "Video generation models from fal, including Kling, LTX and MiniMax, are now in preview in Foundry."
- **목록에 없는 모델**: Models API(2026-12-09)에서 확인했다. Kling 4.0, Wan 3.0, Seedance, Veo, Runway, FLUX 3 영상, MAI 영상 모델은 Foundry에 없다 [3].

**Learn 문서 불일치 해소**: 아래 근거로 보아, 개념 문서의 'Limitations' 절과 REST 퀵스타트는 **1세대 `sora` 잡 API** 사양이다(문서에 명시된 문장은 아니고 근거에 의한 판단). Sora 2와 1세대를 나눠 보면 다음과 같다.

| 구분 | 1세대 `sora` | Sora 2 |
|---|---|---|
| API | `/openai/v1/video/generations/jobs` | v1 Videos API(`client.videos.create`) |
| 파라미터 | `n_seconds`, `n_variants`, `inpaint_items` | `size`, `seconds`, `input_reference` |
| 해상도 | 9종, 400 오류 안내에 480×480~1920×1080 | 720×1280, 1280×720 두 가지만(`input_reference`도 동일) |
| 길이 | 1–20초 | 4·8·12초 |
| 가격 미터 | 해상도×길이 구간별 | 초당 단일가 |
| 기본 쿼터 | 60 RPM | 2 job req/분 |

출처: [1][7][8][9]

### 1-B. 오픈웨이트 자체 호스팅

| 이름 | 제공 | 상태·날짜 | 리전 | 가격 | 사양 | 강점 | 한계 | 출처 |
|---|---|---|---|---|---|---|---|---|
| Wan2.2 (T2V-A14B, I2V-A14B, TI2V-5B) | Alibaba Wan | 가중치 2025-07-28 공개 | 자체 VM(KC 가능) | 인프라비 | A14B: MoE 27B(활성 14B), offload 옵션 사용 시 단일 GPU ≥80GB. TI2V-5B: 1280×704(720P)@24fps, offload 옵션 사용 시 ≥24GB(RTX 4090), 소비자 GPU 1장에서 5초 720P를 9분 이내 생성 | **Apache 2.0**. Azure-Samples 템플릿 있음 | Arena T2V 45위·I2V 46위. Wan 3.0은 오픈웨이트 저장소 없음(Wan-Video GitHub 기준) | [22][23][24][28] |
| LTX-2.5 (22B) | Lightricks | 2026-08 | 자체 VM | 인프라비 | 기본 1024×1536@24fps, 4K는 3840×2176. FP8·offload 지원. 파이프라인: DFR, A2Vid(오디오→영상), Retake(구간 재생성), **DubIt**(화자·입모양 유지 재더빙) | 립싱크 재더빙 | **LTX-2.x Community License**: 연매출 $10M 이상 기업은 유료 라이선스. 예외는 비생산 환경의 테스트·평가뿐이고, 최종 사용자에게 영향이 있으면 예외가 아님. 최소 VRAM 미기재 | [20][25] |
| HunyuanVideo-1.5 | Tencent | 2025-11-20 | – | – | 오프로딩 시 최소 14GB | 저VRAM | **라이선스 지역에서 EU·UK·한국 제외**("must not use … Output … outside the Territory") | [26] |
| MiniMax H3 (오픈) | MiniMax | 라이선스 2026-08-02 | – | – | 33B(그중 13B는 AdaLN 캐시 가능), 768p, 4–15초, 24fps, 32kHz 스테레오 오디오, 대사 11개 언어(한국어 포함). 2K 재생성·Context-IR은 API 전용. SGLang 예시 `--num-gpus 4` | 오디오 동시 생성 | **EU·UK·한국·미국 제외**. 연매출 $20M 초과 시 사전 서면 승인. UI에 "MiniMax H3" 표시 의무 | [27] |

GPU 인프라 시간당 가격(Linux PAYG) [7][29][30]:

| VM | GPU | KC | eastus2 |
|---|---|---|---|
| NC40ads_H100_v5 | H100 NVL 94GB ×1 | $9.423 | $6.98 |
| NC80adis_H100_v5 | H100 NVL ×2 | $18.846 | – |
| ND96isr_H100_v5 | H100 ×8 | $132.732 | – |
| NC24ads_A100_v4 | A100 ×1 | $4.959 | – |

- ND96isr_H200_v5는 KC 미터가 없다.
- Container Apps 서버리스 GPU는 A100·T4만 제공한다. KC는 없고, APAC A100은 australiaeast뿐이다.
- Azure-Samples/comfyui-on-azure는 H100 VM(예: NC40ads_H100_v5)에 ComfyUI를 올리고, Terraform으로 Wan 2.2와 LTX-2를 내려받는다 [28].

### 1-C. 영상 이해·편집·현지화

| 이름 | 제공 | 상태·날짜 | 리전 | 가격 | 사양 | 강점 | 한계 | 출처 |
|---|---|---|---|---|---|---|---|---|
| Content Understanding 영상 | Foundry Tools | GA `2025-11-01`, `2026-06-01-preview` | 14개 리전. APAC은 australiaeast·japaneast·southeastasia, **KC 없음** | 콘텐츠 추출 $1/시간 + contextualization $1/1M tok + 연결한 LLM 토큰 | `prebuilt-videoSearch`·`prebuilt-videoAnalysis`: WebVTT 자막(화자 분리), 키프레임, 세그먼트 설명. `returnDetails:true`이면 `cameraShotTimesMs`(샷 경계) 반환. `fieldSchema`, `enableSegment`+`contentCategories`(영상은 1개). 입력 320×240–1920×1080, URL ≤4GB·2시간, 직접 업로드 ≤200MB·30분. 처리량 4시간 분량/분 | 자연어로 세그먼트 정의(하이라이트), GPT-5.x/6.x BYO | 약 1 FPS 샘플링, 512×512 축소(작은 글씨 누락 가능), 음악·효과음 무시 | [7][31][32][33][34] |
| Video Indexer | Azure AI | 운영 중: 문서 2026-12-04, 최근 기능 2026-03(GPT-5.x 요약). 퇴역 공지 없음 | KC 가격 미터 있음 | 영상 인덱싱 Basic $0.045/분, Standard $0.09/분, Advanced $0.15/분 | 장면·샷·키프레임·편집 샷 유형, OCR, 객체, 오디오 효과(환호·박수·웃음, Advanced Audio), 자막 VTT/TTML/SRT, 번역, 화자 16명, 텍스트 요약. 체험 2,400분 | 문서가 "highlight reels"를 용도로 명시. projects(클립 편집) GA | 얼굴 식별·유명인 인식은 Limited Access | [7][35][36] |
| Speech 비디오 번역 | Azure Speech | API `2026-03-01`(preview 표기 없음) | 미국 9개 리전 + westeurope. **APAC 없음** | 자동 $1/분, PersonalVoice +$0.2/분, 수정 재합성 $0.2/분 | mp4 <5GB·<4시간. **ko-KR 원본·대상 모두 지원**(표준·개인 음성). 자막 WebVTT 출력·burn-in. `enableLipSync` 파라미터. 반복(iteration) 편집. 보존 31일 | 더빙과 자막을 한 번에 생성 | PersonalVoice는 액세스 신청 필요 | [7][37][38][39][40] |
| Speech fast transcription | Azure Speech | 리전 표에 지원 표시(상태 미기재) | **koreacentral 포함** | Speech 요금 | ko-KR 자막 생성 | KC 안에서 처리 | – | [40] |
| TTS Avatar(진행자) | Azure Speech | 02 문서 5절 참조 | westus2, eastus(2), southcentralus, southeastasia, centralindia, westeurope, swedencentral, northeurope, italynorth, francecentral. **KC 없음** | – | 실존 인물 없이 진행자 영상 제작 | – | '가상인물' 표시 필요 | [40] |

---

## 2) 품질 순위 근거

| 리더보드 | 스냅샷 | Azure에서 쓸 수 있는 모델 | 상위·비교 모델 |
|---|---|---|---|
| AA Text-to-Video (AA-Video-T2V v2.1) [20] | 2026-12-09 조회. 페이지에 날짜 없음 | MiniMax H3 Max **10위**(Elo 1147). Kling 3.0 1080p Pro **28위**(1000, 기준점). LTX-2.5 Fast 34위(936), Pro 36위(931) | 1위 Agnes Video 3.0 Preview 1178. 3위 Wan 3.0 1172. 4위 MiniMax H3 768p 1163. 6위 Seedance 2.5 1151. 8위 Gemini Omni Flash 1.2 1150. 12위 Kling 4.0 1143. 31위 Veo 3.1 962. **Sora 미등재** |
| AA Image-to-Video (v2.1) [21] | 2026-12-09 조회 | MiniMax H3 Max **14위**(1118). Kling 3.0 Pro **29위**(1000). LTX-2.5 Fast 37위(917), Pro 38위(915) | 1위 Seedance 2.5 1163. 2위 MAGI-2 1162. 6위 Kling 4.0 1140. 7위 MiniMax H3 768p 1136. 16위 Wan 3.0 1112. 19위 Gemini Omni Flash 1.2 1087. 32위 Veo 3.1 952 |
| Arena Text-to-Video [22] | 2026-12-01. 51개 모델, 983,988표 | "MiniMax H3" 11위(1,456). Kling 3.0 Pro는 순위 없음 | 1위 Gemini Omni 1.2 Flash 1,541. 4위 kling-4.0 1,505. 6위 Seedance 2.5 1,487. 8위 Wan 3.0 1,476. **14위 Sora 2 Pro 1,368**. 15위 Veo 3.1(Audio) 1,364. 41위 HunyuanVideo 1.5. 45위 Wan 2.2 A14B |
| Arena Image-to-Video [23] | 2026-12-01. 51개 모델, 2,699,223표 | "MiniMax H3" **3위**(1,495) | 1위 Gemini Omni 1.2 Flash 1,510. 2위 kling-4.0 1,498. 4위 Seedance 2.5 1,495. 6위 Wan 3.0 1,483. 43위 HunyuanVideo 1.5. 46위 Wan 2.2. 50위 Runway Gen-4 Turbo. Sora 미등재 |

정리하면 Foundry의 Kling은 v3(2026-02 출시)이고 4.0이 아니다. Foundry의 LTX는 두 리더보드 모두 하위권이다.

---

## 3) 데모별 추천

| 데모 (카탈로그) | 주 모델 | 대안 | 설정 | 주의 |
|---|---|---|---|---|
| 상품 사진 → 숏폼 광고 (A02) | MiniMax H3 Max I2V | Kling v3 Pro I2V. 자체 호스팅 Wan2.2 TI2V-5B | 9:16 원본 이미지 준비. 1080P, 6–10초, `prompt_expansion_mode=balanced`. 한국어 내레이션은 Neural TTS(KC)로 별도 생성 후 mux | 10초 기준 $1.60(H3 Max), Kling 오디오 off $1.23. fal은 DPA 밖이므로 공개 상품컷만 사용 |
| 룩북 영상 | MiniMax H3 Max Ref2V(모델·의상 이미지 ≤12개) | Kling v3 Pro I2V + `elements` | 768P로 시안을 만들고 1080P로 최종 출력 | 실존 모델 사진은 초상권 동의 필요. '가상인물' 표시(공정위, 02 문서 10절) |
| UGC형 리뷰 클립(실존 인물 없음) | Kling v3 Pro T2V `multi_prompt`(손·POV 컷) | H3 Max Turbo 768P($0.04/s, 변형 대량 생성) | 9:16, `generate_audio=false` | 실제 사용 후기처럼 연출 금지. AI 생성 표시 |
| 매장 사이니지 루프 | LTX v2.5 Fast I2V | LTX v2.5 Pro 1080p | 2160p, 10초, 25fps. `end_image_url`을 시작 이미지와 같게 지정(루프). `camera_motion=static` 또는 `dolly_in`. 오디오 off | 1440p 이상은 10초까지. 4K 10초 $3.00 |
| 시즌 프로모션 | Kling v3 Pro T2V 멀티샷(`shot_type=customize`) | MiniMax H3 Max T2V 1080P 15초 | 16:9와 9:16 각각 생성. 한글 카피는 오버레이. BGM은 라이선스 음원 사용(Foundry에 음악 생성 모델 없음) | 15초 상한 |
| 영상 현지화·더빙 (A06) | Speech 비디오 번역(ko-KR↔en/ja/zh-CN, PlatformVoice) | KC 처리가 필요하면 fast transcription(KC) → GPT 번역 → Neural TTS(KC) → ffmpeg. 립싱크는 LTX-2.5 DubIt | `exportSubtitleInVideo=true`, `subtitleMaxCharCountPerSegment` | 리전이 미국·서유럽뿐. 보존 31일. 개인 음성은 신청 필요 |
| 라이브커머스 하이라이트 클리핑 | CU 커스텀 분석기(`enableSegment`, `contentCategories` 1개, 필드 `productName`·`priceMentioned`·`isHighlight`, `returnDetails`) + ffmpeg(Container Apps Job)로 컷·9:16 크롭 | Video Indexer(샷·장면, Advanced Audio 환호·박수, 텍스트 요약) | CU 리전은 japaneast 또는 southeastasia | 1 FPS·512px라 가격표 글씨가 누락될 수 있음. 2시간 넘는 방송은 분할 |
| 상품 360° 스핀 (B04) | TRELLIS.2(MIT) → GLB → 턴테이블 렌더(02 문서 4절) | H3 Max Ref2V(전·후·측면 등 여러 장, 참조 파일 ≤12). Kling I2V(시작=정면, 끝=후면) | 결정적 렌더를 우선 | 생성형은 형상·로고 왜곡 위험이 있어 상세페이지 정확성 검수 필요 |
| 레시피·요리 클립 (C04) | Kling v3 Pro T2V `multi_prompt` 3–4샷 | MiniMax H3 Max T2V | 9:16, 10–15초, 한국어 TTS 내레이션 | 판매 상품과 다른 외관 금지. AI 표시 |

---

## 4) 구현용 API 메모

**fal on Foundry** [14][17][18][19]
- 경로: `https://{resource}.services.ai.azure.com/providers/falai/{kling/v3/pro|lightricks/ltx-2.5|minimax/h3-max|minimax/h3-max-turbo}/{text-to-video|image-to-video|reference-to-video}`.
  - LTX는 경로 끝에 `/fast` 또는 `/pro`가 붙는다.
  - 문서의 경로 목록에는 `/v1`이 없지만 샘플의 `BASE_URL`에는 `/providers/falai/v1/…`이 들어 있다. 둘 다 테스트한다.
- 인증: Entra 토큰(scope `https://cognitiveservices.azure.com/.default`).
- 요청 본문: `"model": "<배포명>"`과 fal 파라미터.
- 비동기 처리:
  1. POST 요청이 `request_id`를 반환한다.
  2. `GET …/requests/{id}/status`를 `COMPLETED`가 될 때까지 폴링한다.
  3. `GET …/requests/{id}`의 `.video.url`을 Bearer 토큰으로 다운로드한다.
- 모델별 파라미터:

| 모델 | 파라미터 |
|---|---|
| Kling | `prompt` 또는 `multi_prompt`(둘 중 하나만), `duration` "3"–"15", `aspect_ratio`(T2V만), `generate_audio`(기본 true), `shot_type`, `negative_prompt`, `cfg_scale` 0–1, `start_image_url`, `end_image_url`, `elements` |
| LTX | `image_url`, `end_image_url`, `duration` 6–20 또는 auto, `resolution`(기본 1080p), `fps`(기본 25), `aspect_ratio` auto/16:9/9:16, `generate_audio`, `camera_motion` |
| MiniMax | `duration`(float, 기본 5), `resolution` 480P/768P/1080P, `prompt_expansion_mode` disabled/balanced/quality, `image_url`, `end_image_url`, `target_audio_url`(≥2초·≤15MB), `enable_safety_checker`(기본 true), `seed` |

**Sora 2** (퇴역. 기존 코드 마이그레이션 참고용) [1]
- `client.videos.create(model, prompt, size, seconds, input_reference)`, `videos.remix(video_id, prompt)`, `videos.retrieve`, `download_content(variant="video")`.
- 상태 값: `queued`, `in_progress`, `completed`, `failed`.

**Content Understanding** [34]

```
POST {endpoint}/contentunderstanding/analyzers/prebuilt-videoSearch:analyze?api-version=2025-11-01
{"inputs":[{"url":"<blob-sas-url>"}]}
→ Operation-Location: …/analyzerResults/{id} (GET 폴링)
PATCH {endpoint}/contentunderstanding/defaults?api-version=2026-06-01-preview
{"modelDeployments":{"<model>":"<deployment>"}}
```

**Speech 비디오 번역** [38]
- 요청: `PUT https://{resource}.cognitiveservices.azure.com/videotranslation/translations/{id}?api-version=2026-03-01`. `Operation-Id` 헤더가 필요하다.
- `input` 필드: `sourceLocale`, `targetLocale`, `voiceKind`, `speakerCount`, `subtitleMaxCharCountPerSegment`, `exportSubtitleInVideo`, `enableLipSync`, `autoCreateFirstIteration`, `videoFileUrl`.
- 결과: `translatedVideoFileUrl`, `targetLocaleSubtitleWebvttFileUrl`.
- 두 번째 반복(iteration)부터는 `webvttFile`이 필수다.

**리전 배치**

| 용도 | 리전 |
|---|---|
| fal(처리는 fal) | Kling은 미국 리전의 Foundry 리소스(US Data Zone). LTX·MiniMax는 Global Standard |
| Content Understanding | japaneast 또는 southeastasia |
| 비디오 번역 | eastus2 또는 westeurope |
| TTS Avatar | southeastasia |
| 자막·TTS·자체 호스팅 GPU | KC |

**출처 표시**: Azure 문서가 Content Credentials 자동 부착을 명시하는 대상은 이미지뿐이다 [13]. 영상에는 가시 라벨을 별도로 넣는다.

---

## 5) 미확인 항목

**Sora 2**
- 퇴역일이 출처마다 다르다. 서드파티 추적기는 2026-10-15 [41][42], Models API와 오류 메시지는 2026-11-02다.
- 기존 배포가 410을 반환하는지는 실측하지 않았다.
- Sora 2 Pro 미터가 존재하는 이유를 확인하지 못했다.
- 1세대 `sora`의 퇴역일을 확인하지 못했다.

**fal**
- Kling 출력 해상도(Foundry 기준)
- LTX·MiniMax 엔드포인트의 한국어 음성 생성 여부
- `/v1` 경로 표기 불일치
- Azure Content Safety 필터 적용 여부
- 출력물의 C2PA·워터마크 적용 여부
- "Azure Fal" 미터의 MACC 차감 여부
- fal의 데이터 보존 기간
- MiniMax 출력이 요청보다 길어진 부분(+0.7초)의 과금 여부
- 구독에 `Fal.EnableDeploy`를 등록하지 않아 Models API로 fal 모델을 검증하지 못했다.

**자체 호스팅**
- Foundry 관리형 컴퓨트(Hugging Face 컬렉션)로 Wan·LTX를 배포할 수 있는지: 카탈로그 페이지가 "No Data"를 표시했다.
- LTX-2.5의 최소 VRAM, MiniMax H3의 GPU 메모리 요구량
- KC의 H100 용량·쿼터
- Microsoft가 운영하는 데모가 LTX-2.x 라이선스의 테스트·평가 예외에 해당하는지(법무 확인 필요)

**영상 이해·현지화**
- Video Indexer KC 가용성: 가격 미터만 확인했고, 리전 문서에는 목록이 없다.
- `enableLipSync`의 실제 동작
- 비디오 번역 시간당 미터($5/h 입력, $15/h 표준 출력, $20/h 커스텀 출력)의 적용 조건
- CU 영상 분석기 중 `prebuilt-videoSearch`·`prebuilt-videoAnalysis` 외의 목록
- CU "Video Field Extraction $9/h" 미터(swedencentral만 있음)의 의미

**리더보드**
- AA 페이지의 오디오 설정(With/No Audio)과 갱신일
- Arena의 "MiniMax H3"가 fal H3 Max와 같은 모델인지

---

## 출처

1. Sora 2 video generation overview (preview) — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/video-generation
2. Foundry Models sold by Azure — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure
3. Azure Models API(`az cognitiveservices model list`; eastus2·swedencentral·koreacentral·northeurope·eastus·westus3·japaneast) — 2026-12-09 조회 — https://learn.microsoft.com/en-us/rest/api/aiservices/accountmanagement/models
4. Foundry Models lifecycle and support policy — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements
5. Model retirement schedule(Sora 행 없음) — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule
6. Sora-2 deployment blocks on "ServiceModelDeprecated" — Microsoft Q&A — 2026-11-07/08 — https://learn.microsoft.com/en-gb/answers/questions/6064511/sora-2-deployment-blocks-on-servicemodeldeprecated
7. Azure Retail Prices API(Sora, `productName eq 'Azure Fal'`(유효 2026-11-01), Video Translation, Azure Content Understanding, Video Indexer, GPU VM) — 2026-12-09 조회 — https://prices.azure.com/api/retail/prices
8. Azure OpenAI quotas and limits — Microsoft Learn — 2026-08-20 — https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits
9. What's new in Azure OpenAI (classic) — Microsoft Learn — 2026-12-01 — https://learn.microsoft.com/en-us/azure/ai-foundry/openai/whats-new
10. OpenAI API Deprecations(2026-03-24 공지, 2026-09-24 종료) — 2026-12-09 조회 — https://developers.openai.com/api/docs/deprecations
11. OpenAI Video generation guide(종료 안내 포함) — 2026-12-09 조회 — https://developers.openai.com/api/docs/guides/video-generation
12. What to know about the Sora discontinuation(앱 2026-04-26, API 2026-09-24 종료) — OpenAI Help — 2026-12-09 조회 — https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation
13. Content Credentials in Azure OpenAI (classic) — Microsoft Learn — 2026-11-24 — https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/content-credentials
14. Fal models on Microsoft Foundry (preview) — Microsoft Learn — 2026-11-07 — https://learn.microsoft.com/en-us/azure/foundry/how-to/fal-ai-models/enable-fal-models
15. Microsoft Ignite 2026 Book of News — Microsoft — 2026-11(행사 11/17–20) — https://news.microsoft.com/events/ignite/2026/book-of-news
16. Kling Video v3 Pro Text to Video(가격) — fal — 2026-12-09 조회 — https://fal.ai/models/fal-ai/kling-video/v3/pro/text-to-video
17. Kling Video v3 Pro API reference — fal — 2026-12-09 조회 — https://fal.ai/docs/model-api-reference/video-generation-api/kling-video-v3-pro.md
18. LTX 2.5 Image to Video Fast API — fal — 2026-12-09 조회 — https://fal.ai/models/lightricks/ltx-2.5/image-to-video/fast/api
19. MiniMax H3 Max Text/Image to Video API(출시 2026-08-27) — fal — https://fal.ai/models/minimax/h3-max/text-to-video/api , https://fal.ai/models/minimax/h3-max/image-to-video/api
20. Text-to-Video Leaderboard (AA-Video-T2V v2.1) — Artificial Analysis — 2026-12-09 조회 — https://artificialanalysis.ai/video/leaderboard/text-to-video
21. Image-to-Video Leaderboard (AA-Video-I2V v2.1) — Artificial Analysis — 2026-12-09 조회 — https://artificialanalysis.ai/video/leaderboard/image-to-video
22. Text-to-Video Arena — Arena(구 LMArena) — 2026-12-01 — https://arena.ai/leaderboard/text-to-video
23. Image-to-Video Arena — Arena — 2026-12-01 — https://arena.ai/leaderboard/image-to-video
24. Wan-Video/Wan2.2 README·License — GitHub — 2026-12-09 조회 — https://github.com/Wan-Video/Wan2.2
25. Lightricks/LTX-2 README·LICENSE-2_x — GitHub — 2026-12-09 조회 — https://github.com/Lightricks/LTX-2
26. Tencent-Hunyuan/HunyuanVideo-1.5 README·LICENSE — GitHub — 2026-12-09 조회 — https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5
27. MiniMax-AI/MiniMax-H3 README, MiniMax H3 Community License(2026-08-02) — GitHub/HF — https://github.com/MiniMax-AI/MiniMax-H3 , https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE
28. Azure-Samples/comfyui-on-azure — GitHub — 2026-07-23 갱신 — https://github.com/Azure-Samples/comfyui-on-azure
29. NCads_H100_v5 size series — Microsoft Learn — 2026-07-28 — https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/gpu-accelerated/ncadsh100v5-series
30. Serverless GPUs in Azure Container Apps — Microsoft Learn — 2026-09-24 — https://learn.microsoft.com/en-us/azure/container-apps/gpu-serverless-overview
31. Content Understanding video overview — Microsoft Learn — 2026-10-19 — https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/video/overview
32. Content Understanding service quotas and limits — Microsoft Learn — 2026-11-11 — https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/service-limits
33. Content Understanding region and language support — Microsoft Learn — 2026-12-04 — https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/language-region-support
34. Content Understanding REST quickstart — Microsoft Learn — 2026-10-19 — https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/quickstart/use-rest-api
35. What is Azure AI Video Indexer — Microsoft Learn — 2026-12-04 — https://learn.microsoft.com/en-us/azure/azure-video-indexer/video-indexer-overview
36. Azure AI Video Indexer release notes — Microsoft Learn — 2026-12-04 — https://learn.microsoft.com/en-us/azure/azure-video-indexer/release-notes
37. Video translation overview — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/video-translation-overview
38. How to use video translation — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/video-translation-get-started
39. Speech language support(Video translation 표) — Microsoft Learn — 2026-11-30 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=speech-translation
40. Supported regions for Azure Speech — Microsoft Learn — 2026-12-08 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/regions
41. Sora 2 API Shut Down(2차, 2026-03-25 게시·2026-10-01 갱신) — LaoZhang AI Blog — https://blog.laozhang.ai/en/posts/sora-2-api-discontinued
42. sora-2(2차 추적기, 2026-12-08 갱신) — foundry-model-availability-notifications — https://jinlee794.github.io/foundry-model-availability-notifications/models/sora-2/
