# 2. 리테일 비주얼·멀티모달 크리에이티브 GenAI (크로스 클라우드)

> 조사일: 2026-12-09 · 범위: Azure 이미지 생성·편집, 동영상 생성, 가상 피팅(VTO), 3D, 아바타·음성·음악, AWS/Google/Adobe 크리에이티브 스택, 저작권 면책·C2PA·한국 표시 규제, 리테일 크리에이티브 사례(글로벌·한국)

---

## 핵심 요약

- **Azure 이미지 모델은 2026-12 기준 3개 계열.** ① OpenAI `gpt-image-2.5-sunburst`·`gpt-image-2.5-flare`(GA, 2026-09-08), `gpt-image-2`(GA, 2026-04-21), `gpt-image-1.5/1/1-mini`(제한 액세스) ② Black Forest Labs `FLUX.2-pro`·`FLUX.2-flex`(Preview), `FLUX.1-Kontext-pro`, `FLUX-1.1-pro` ③ Microsoft `MAI-Image-2.7`·`2.7-Flash`(Preview, Ignite 2026), `2.6`, `2.5` 계열. `dall-e-3`는 **2026-03-04 퇴역**했다 [1][2][9][12].
- **이미지 안 한글 텍스트:** 한국어를 공식 언급한 것은 **gpt-image-2뿐**이다("Japanese, Korean, Chinese, Hindi, and Bengali" 지원 확대) [4]. MAI-Image는 지원 언어가 `en`만으로 표기되고 [2], FLUX.2와 Nano Banana Pro는 한국어 품질이 확인되지 않았다(미확인) [8][33]. 데모 전 실측이 필요하고, 텍스트 오버레이로 대체하는 경로를 함께 준비해야 한다.
- **리전 함정:** gpt-image 전 계열의 Global Standard 배포 리전은 eastus2·westus3·polandcentral·swedencentral·uaenorth뿐이다. **APAC(Korea Central 포함) 배포 리전이 없다.** FLUX는 koreacentral을 포함한 전 리전에서 Global Standard로 배포할 수 있고, MAI-Image의 APAC 배포 리전은 southindia뿐이다 [3].
- **동영상:** `sora-2`(Preview)는 텍스트/이미지/영상 → 영상 생성, 리믹스, 오디오 생성을 지원한다. 해상도는 720×1280/1280×720, 길이는 4·8·12초, 동시 작업은 2건까지다. **사람 얼굴이 들어간 입력 이미지는 거부되고 실존 인물은 생성할 수 없어** 패션 모델 영상에는 제약이 크다 [10]. Ignite 2026(11/17–20)에서 fal 경유 **Kling v3 Pro·LTX 2.5·MiniMax H3**가 Public preview로 추가됐다. 다만 fal은 Microsoft 외부에서 운영되어 Product Terms·DPA가 적용되지 않는다 [11][12].
- **가상 피팅:** Azure에는 전용 VTO API가 없다. 멀티이미지 편집(gpt-image Edit 최대 16장, FLUX.2 8~10장, MAI 5장)으로 구현해야 한다(구현 패턴은 추정). 경쟁사는 **Google Vertex AI Virtual Try-On이 GA**(`virtual-try-on-001`, 2026-01-23)이고 [30], **AWS Nova Canvas VTO는 Nova Canvas 자체가 2026-09-30 EOL**되어 더는 쓸 수 없다 [24][25].
- **경쟁 구도 변화:** AWS는 1st-party 이미지·영상 모델(Nova Canvas/Reel)을 2026-09-30에 종료했고, 현재 Bedrock 생성 모델은 Stability AI(이미지)와 Luma Ray2(영상)뿐이다 [25][26][27]. re:Invent 2026 브리핑에도 신규 이미지·영상 모델 발표는 없었다 [28]. Google은 Imagen 4를 deprecate(2026-03-24)하고 Gemini 이미지(Nano Banana) 체제로 옮겼다. Veo 3.1은 GA이고 Lyria 3는 Preview다 [30][31].
- **아바타·음성은 Azure의 강점이다.** TTS Avatar(비디오 4K, 포토 아바타 VASA-2 preview, 실시간, Voice Live 연동) [17]와 MAI-Voice-2.1(Public preview, 23개 언어, 한국어 보이스 4종) [19]을 묶으면 국내 홈쇼핑·라이브커머스의 **AI 쇼호스트 데모**에 적합하다. 단, Avatar와 MAI Voice는 Korea Central에서 제공되지 않는다 [18][19].
- **법무:** Microsoft Customer Copyright Commitment(CCC)는 Azure OpenAI 출력을 대상으로 한다. 이미지 생성에는 범용 완화조치(저작권 메타프롬프트, 평가 보고서)만 요구된다 [20]. FLUX·MAI의 CCC 적용 여부는 미확인이고, fal은 MS 약관 밖이다 [11]. Azure OpenAI 이미지에는 **C2PA Content Credentials가 자동으로 부착**된다 [14].
- **한국 규제:** AI기본법(2026-01-22 시행)은 생성형 AI 결과물 표시를 요구한다. 딥페이크는 명확한 표시가 필요하고, 그 외 결과물은 비가시 워터마크도 허용된다. 과태료는 최소 1년 이상 계도·유예된다 [38]. 공정위 「추천·보증 심사지침」 개정(2026-06-01 시행)으로 **AI 가상인물 광고에는 '가상인물' 표시가 의무**다 [41]. 홈쇼핑 방송에는 AI 전용 고지 규정이 없고 기존 심의규정이 적용된다 [45].
- **국내 레퍼런스:** 현대홈쇼핑 **'AI-REAL' 100% AI 방송**(2026-11)은 테스트 방송에서 협력사 비용을 80% 이상 줄이고 매출 목표의 120%를 달성했다. 기술 벤더는 공개되지 않았다 [43]. GS샵·롯데홈쇼핑·NS홈쇼핑은 AI 콘텐츠 가이드와 심의 체계를 운영 중이다 [45].

---

## 1. Azure 이미지 생성·편집

### 1.1 모델 비교 (Microsoft Foundry)

| 모델 | 상태 | 핵심 기능 | 해상도 | 편집·참조 입력 | 한글 텍스트 | Global Standard 리전 | 가격·쿼터 |
|---|---|---|---|---|---|---|---|
| `gpt-image-2.5-sunburst` | **GA**, 버전 2026-09-08 [1][6] | 가장 높은 성능, 편집 정밀도 최상. 인페인팅·아웃페인팅·객체 교체/제거, 멀티이미지 참조, 투명 배경 [1][6] | 커스텀 W×H(16px 배수, 1:3~3:1, 최장변 3,840px, 총 655,360~8,294,400px). 2560×1440 초과는 실험적 [1] | Edit API 입력 최대 16장(장당 50MB 미만, PNG/JPG) [1] | 문서에 언어 언급 없음(미확인) | eastus2, westus3, polandcentral, swedencentral, uaenorth [3] | 1M 토큰 단위 과금(가격 페이지는 단위만 표시, 금액 미표시) [13] |
| `gpt-image-2.5-flare` | **GA**, 2026-09-08 [1] | 고품질 일상 생성용 최고속·저비용 모델 [1] | 위와 동일 [1] | 인페인팅 [1] | 미확인 | 위와 동일 [3] | 토큰 과금 [13] |
| `gpt-image-2` | **GA**, 2026-04-21 [1][4] | 4K, 편집 성능 개선, 얼굴 보존, 다국어 텍스트 렌더링 [1][4] | 16px 배수, 최장변 3,840px, 비율 최대 3:1, 655,360~8,294,400px [1] | 인페인팅·변형 [1] | **일·한·중·힌디·벵골어 지원 확대**(블로그) [4] | 위와 동일 [3] | 텍스트 입력 $5(캐시 $1.25), 이미지 입력 $8(캐시 $2), 이미지 출력 $30 / 1M 토큰(Global) [4]. 기본 쿼터 5장/분/배포 [1] |
| `gpt-image-1.5` | 제한 액세스(신청 필요). how-to 표는 'Limited access preview', 출시 블로그는 GA로 표기해 불일치 [1][5] | 최대 4배 빠른 생성, 얼굴·로고 보존 개선 [5] | 1024², 1024×1536, 1536×1024 [1] | 마스크 인페인팅 [1] | 미확인 | Global은 위와 동일. **Data Zone**: US(eastus2, westus3), EU(polandcentral, swedencentral) [3] | 입력 $8, 캐시 $2, 출력 $32 / 1M 토큰(Global) [5] |
| `gpt-image-1`, `gpt-image-1-mini` | 제한 액세스 [1] | 1-mini는 저비용·대량 생성용, `input_fidelity` 미지원 [1] | 3종 고정 [1] | 마스크 [1] | 미확인 | 위와 동일 [3] | 기본 5장/분 [1] |
| `dall-e-3` | **2026-03-04 퇴역**. 기존 배포도 작동하지 않음 [1] | – | – | – | – | – | – |
| `FLUX.2-pro` | **Preview** [2] | 멀티 레퍼런스 일관성, hex 컬러 매칭, 구조화 JSON 제어, 포즈 가이드 [8] | 최대 4MP(초과분은 4MP로 리사이즈) [8] | 참조 이미지: 문서 8장, 블로그 10장으로 불일치. **멀티 레퍼런스는 API에서만 가능(플레이그라운드 불가)** [2][8] | 'legible text' 주장. 한국어 미확인 [8] | **koreacentral 포함 전 리전** [3] | 첫 1MP $0.03, 이후 MP당 $0.015, 참조 이미지 MP당 $0.015 [8] |
| `FLUX.2-flex` | **Preview** [2] | `guidance`(1.5~10), `steps`(≤50) 세밀 제어 [2] | – | 참조 최대 10장 [2] | 미확인 | koreacentral 포함 [3] | 미확인 |
| `FLUX.1-Kontext-pro` | 상태 미기재 [2] | 캐릭터 일관성, 고급 편집. Azure Images API(generations/edits) 호환 [2] | – | 이미지 1장 [2] | 미확인 | koreacentral 포함 [3] | 미확인 |
| `FLUX-1.1-pro` | 상태 미기재 [2] | 빠른 추론, 높은 프롬프트 충실도 [2] | – | – | 미확인 | koreacentral 포함 [3] | 미확인 |
| `MAI-Image-2.7`, `2.7-Flash` | **Preview**, 2026-11-02. Ignite 2026 발표 [9][12] | 정밀 편집, 멀티 레퍼런스 편집, 텍스트 렌더링·인물·상업 사진 품질 개선. **투명 배경 생성**(2.7) [9] | 최소 768px. 최대 픽셀은 미기재 | 편집 참조 최대 5장 [9] | 프롬프트 언어 `en` [2] | 리전표(2026-10-19 갱신)에 아직 없음 [3] | 미확인 |
| `MAI-Image-2.6`, `2.6-Flash` | 2026-07-31 버전. Preview 표기가 문서마다 다름 [2][9] | `web_grounding`(Bing 검색 반영), `auto_aspect_ratio` [9] | 총 2,359,296px(≈1536²) [9] | 5장 [9] | `en` [2] | eastus, westcentralus, westus, swedencentral, westeurope, southindia, uaenorth [3] | 6~36 RPM(Tier 1~6) [9] |
| `MAI-Image-2.5`, `2.5-Flash`, `2.5-Pro` | **Preview** [2][9] | 2.5-Pro: 객체·캐릭터 일관성, 재질 정확도 강화 [9] | 1,048,576px(≈1024²) [9] | 5장 [9] | `en` [2] | 위와 동일 [3] | 2~12 RPM [9] |

**보충 사항**
- **API 옵션:** Edit API는 GA다. 마스크는 알파 0 영역을 편집하며 입력 이미지와 크기가 같은 PNG여야 한다. `input_fidelity=high`로 설정하면 얼굴과 특징 보존이 강화된다(1-mini는 미지원). `background=transparent`를 쓰려면 PNG 출력이 필요하다. 생성에는 보통 10~30초가 걸린다 [1].
- **C2PA:** 문서는 "All AI-generated images from Azure OpenAI ... include Content Credentials"라고 명시한다. 매니페스트에는 `"AI Generated Image"`와 softwareAgent `"Azure OpenAI ImageGen"`이 들어가고, contentcredentials.org/verify에서 검증할 수 있다 [14]. FLUX·MAI·Sora 2의 C2PA 부착 여부는 문서에서 확인하지 못했다(미확인).
- **퇴역 주의:** Azure AI Vision Image Analysis 4.0 **Segment API(배경 제거)는 2025-03-31 퇴역**했다. 문서가 권하는 대안은 Florence-2와 BiRefNet이다 [15]. 상품 누끼 작업은 gpt-image의 `background=transparent`나 MAI-Image-2.7의 투명 배경으로 대체할 수 있다.
- **파트너 모델:** 파트너·커뮤니티 모델 문서(2026-11-24)의 현행 목록에는 **Stability AI·Bria 이미지 모델이 없다**. 해당 문서는 퇴역 모델을 제외하고 나열하므로, Foundry에서 Stability·Bria를 쓸 수 있는지는 미확인이다. "sold by Azure"가 아닌 파트너 모델은 Product Terms상 **Non-Microsoft Products**다 [16].
- **OpenAI 로드맵:** OpenAI API에는 `GPT-Image-2.6`(Sunburst/Flare, SVG·애니메이션 GIF 출력, markup-guided edit)이 이미 있다 [7]. Azure 문서(2026-11-24 기준)에는 2.5까지만 올라와 있다.

---

## 2. Azure 동영상 생성

### 2.1 Sora 2 (Azure OpenAI in Foundry)

| 항목 | 내용 |
|---|---|
| 상태 | **Preview**. v1 API를 쓰며 api-version은 `preview` [10]. 모델 목록에는 `sora-2`만 있다 [2]. |
| 모달리티 | 텍스트→영상, 이미지→영상, (생성된) 영상→영상. **오디오 생성**과 **리믹스**(기존 영상의 부분 수정)를 지원한다 [10]. |
| 해상도·길이(Sora 2 API 표) | `720×1280`(기본) 또는 `1280×720`, `4/8/12`초(기본 4초) [10]. 같은 문서의 'Limitations' 절에는 1~20초·1080p 등 1세대 Sora 수치가 섞여 있으므로 Sora 2는 API 표 기준으로 보는 것이 안전하다. |
| 이미지→영상 | `input_reference` 1장. 이미지 해상도가 출력 해상도와 정확히 같아야 한다 [10]. |
| 운영 제한 | 동시 작업 2건, 생성 결과 24시간 보관, 생성 시간 1~5분 [10]. |
| 콘텐츠 제한 | 18세 미만에게 적합한 콘텐츠만 생성된다. 저작권 캐릭터·음악은 거부되고, **실존 인물(공인 포함)은 생성할 수 없으며, 사람 얼굴이 포함된 입력 이미지는 거부된다** [10]. 문서에는 "Sora 2 blocks all IP and photorealistic content"라는 문구도 있다 [10]. 프롬프트는 영어 등 라틴 문자로 쓰는 것이 권장된다 [10]. |
| 리전 | 검색 요약으로는 East US 2와 Sweden Central(Global Standard)이 나오지만 원문 표에서는 확인하지 못했다(미확인) [2][48]. |
| 가격 | 초당 과금(가격 페이지에서 단위만 확인) [13]. 서드파티 집계의 '$0.10/초'는 미확인이다. |

### 2.2 fal 경유 영상 모델 (Ignite 2026, Public preview)

| 모델 | 모달리티 | 해상도 | 길이 | 배포 | 특징 |
|---|---|---|---|---|---|
| Kling v3 Pro | T2V, I2V(시작·끝 이미지) | API 스키마에 미기재 | 3~15초 | **US Data Zone** | 네이티브 오디오, 멀티샷, 16:9·9:16·1:1 [11] |
| LTX v2.5 Fast | T2V, I2V | 720p~**2160p** | 6~20초(1440p 이상은 10초까지) | Global Standard PayGo | 영상·오디오 동기 생성 [11] |
| LTX v2.5 Pro | T2V, I2V | 720p, 1080p | 6~10초 | Global Standard PayGo | 품질 최적화 [11] |
| MiniMax H3 Max | T2V, I2V, **Reference-to-video**(이미지·영상·오디오 참조 최대 12개) | 480P, 768P, 1080P | 0.92~15초 | Global Standard PayGo | [11] |
| MiniMax H3 Max Turbo | T2V, I2V | 위와 동일 | 위와 동일 | Global Standard PayGo | [11] |

- 관리자가 구독에서 `Fal.EnableDeploy` 프리뷰 기능을 등록해야 한다. 쿼터는 Tier 1~4가 2 RPM, Tier 5~7이 40 RPM이다 [11].
- **법무 핵심:** 문서 원문은 "Fal services are operated outside of Microsoft facilities ... Your Microsoft customer agreements, including Product Terms, DPA, and certifications do not apply"다. 데이터가 Microsoft 밖으로 나가므로 고객 PoC 전에 법무 검토가 필요하다 [11].

---

## 3. 가상 피팅(VTO)

| 구분 | 제품·방식 | 상태 | 비고 |
|---|---|---|---|
| **Azure** | 전용 VTO API는 확인되지 않았다. 다음 멀티이미지 편집으로 구현한다: gpt-image-2/2.5 Edit(입력 최대 16장, `input_fidelity=high`) [1], FLUX.2 멀티 레퍼런스(8~10장) [2], MAI-Image-2.7 멀티 레퍼런스(5장) [9] | 모델별 상태를 따름 | 구현 패턴은 추정이다. 사실적 이미지에서 미성년자 편집은 MAI에서 기본 차단된다 [9]. 핏·사이즈 정확도는 보장되지 않는다. |
| Google Cloud | Vertex AI Virtual Try-On `virtual-try-on-001` | **GA 2026-01-23**. 프리뷰 엔드포인트는 2026-03-19까지 이전해야 함 [30] | 인물 이미지 1장과 상품 이미지 배열을 받아 1~4장을 출력한다 [32] |
| Google 소비자 | Google Shopping try-on(2025-05 발표), Doppl(Labs 앱, 2025-06-26, 미국) [34] | 실험 앱 | 정지 이미지를 '착용 영상'으로 바꾸는 기능이 있다 [34] |
| AWS | Nova Canvas Virtual try-on(2025-07-02 출시) [24] | **Nova Canvas EOL 2026-09-30** [25] | 현재 Bedrock 모델 목록에 1st-party VTO가 없다 [27] |
| 오픈소스 | IDM-VTON | **CC BY-NC-SA 4.0(비상업)** [23] | 상업 PoC에는 쓸 수 없다. CatVTON·OOTDiffusion 라이선스는 미확인 |
| 리테일 사례 | Macy's 'Ask Macy's'(멀티모달 쇼핑 컨시어지, 가상 피팅 기능 포함) | Google Next '26(2026-04) 발표 [35] | Gemini Enterprise for Customer Experience 기반 [35] |

---

## 4. 3D·AR

- **Microsoft TRELLIS.2:** 코드와 모델 모두 **MIT 라이선스**다. 4B 파라미터 image→3D 모델로, O-Voxel 표현과 PBR 속성(base color, roughness, metallic, opacity)을 지원하고 **GLB로 내보낸다**. 해상도는 512³~1536³이며 H100 기준 생성 시간은 약 3초/17초/60초다. NVIDIA GPU 24GB 이상이 필요하고 Linux 전용이며 A100/H100에서 검증됐다. nvdiffrast와 nvdiffrec은 별도 라이선스다 [21].
- **Azure 제공 형태:** Foundry 카탈로그 제공 여부는 미확인이다. NVIDIA NGC에 TRELLIS NIM 컨테이너가 있다(검색 결과 요약 기준) [22]. Azure ML 관리형 온라인 엔드포인트나 AKS에 A100/H100 GPU로 자체 호스팅하는 구성이 현실적이다(추정).
- **경쟁사:** AWS와 Google의 1st-party image→3D API는 이번 조사에서 확인하지 못했다(미확인).

---

## 5. 아바타·음성·음악

| 영역 | Azure | 경쟁사 |
|---|---|---|
| **TTS Avatar** | **비디오 아바타**: 1920×1080 또는 3840×2160, 25fps, 커스텀 아바타 4K 학습 가능, VP9 webm 알파 채널. **포토 아바타**: VASA-1(머리), VASA-2(상반신, preview, 실시간 전용), 512×512. 배치·실시간(WebRTC H264) 합성, **Voice Live에서 아바타 음성 에이전트** 구성 가능. 커스텀 아바타는 Limited Access로, 비디오 아바타는 녹화 10분, 포토 아바타는 사진 1장과 동의 음성 약 1분이 필요하다 [17]. **리전**: westus2, eastus, eastus2, southcentralus, southeastasia, centralindia, westeurope, swedencentral, northeurope, italynorth, francecentral(용량 제한). **koreacentral은 없다** [18]. | AWS·Google의 1st-party 아바타 API는 미확인 |
| **MAI-Voice** | `MAI-Voice-2.1`·`MAI-Voice-2.1-Flash` **Public preview**. 23개 언어를 지원하며 **ko-KR 보이스는 Grant, Haena, Harper, Junho**이다. SSML 감정 스타일을 쓸 수 있고, 인스턴트 보이스 클로닝(5~60초 클립, 동의 기반, gated)을 지원한다. Flash는 실시간 에이전트용이고 2.1은 롱폼 내레이션용이다. 글로벌 라우팅 14개 리전(동아시아·동남아·일본 동부 등)에서 제공되며 **koreacentral은 포함되지 않는다** [19]. | AWS: Nova 2 Sonic, Nova 2.5 Sonic(Bedrock 목록) [27]. Google: Gemini 3.8 Flash TTS, Flash-Lite TTS [31] |
| **Korea Central Speech** | 제공: Neural TTS, 배치 합성, 커스텀 보이스 학습, 커스텀 보이스 HD 엔드포인트. 미제공: MAI 보이스, (단독) HD 보이스, Personal voice. Voice Live koreacentral 리소스의 HD 보이스는 Global로 처리되고, gpt-realtime 계열은 제공되지 않는다 [18]. | – |
| **Azure OpenAI 오디오** | `gpt-4o-mini-tts`(2025-03-20, 2025-12-15), `tts`/`tts-hd`(preview), `gpt-realtime-2.1`/`-mini`, `gpt-realtime-translate` [2] | – |
| **음악 생성** | Foundry 문서에서는 음악 생성 모델을 확인하지 못했다(**공백**, 미확인) | Google Lyria 3 Pro(184초)·Lyria 3 Clip(30초) Preview(2026-03-25), Lyria 2 GA [30][31] |

---

## 6. 경쟁사 크리에이티브 스택 (2026-12 시점)

| 벤더 | 이미지 | 영상 | VTO·기타 | 상태 변화 |
|---|---|---|---|---|
| **AWS (Bedrock)** | Stability AI: Stable Image Ultra 1.0, Stable Image Core 1.0, SD 3.5 Large와 편집 서비스(Inpaint, Outpaint, Erase Object, Remove Background, Search and Replace/Recolor, Style Guide/Transfer, Control Sketch/Structure, Upscale 3종) [27] | Luma Ray2 [27] | – | **Nova Canvas·Nova Reel 2026-09-30 EOL**(호출 시 ResourceNotFoundException) [25][26]. re:Invent 2026 브리핑에 신규 이미지·영상 모델 없음 [28] |
| **Google (Vertex AI)** | Gemini 3 Pro Image(Nano Banana Pro), Nano Banana 2.1, Gemini 3.1 Flash Image, 3.1 Flash-Lite Image, 2.5 Flash Image [31]. Nano Banana Pro: 2K/4K, 입력 이미지 최대 14장, 인물 최대 5명 일관성, Google 검색 그라운딩, **SynthID**, 이미지 속 텍스트 언어 변환 예시 [33] | Veo 3.1·3.1 Fast **GA**(2025-11-17), Veo 3.1 Lite Preview(2026-04-02), Gemini Omni 1.2 Flash [30][31] | Virtual Try-On GA(2026-01-23) [30], Lyria 3 Preview [30] | **Imagen 4 deprecated**(2026-03-24, 2026-06-30까지 이전). Imagen product recontext deprecated(2026-02-17) → 대체 모델 `gemini-2.5-flash-image` [30] |
| **Adobe** | Firefly Enterprise: "commercially safe" 포지셔닝, 브랜드 자산 Custom Models, **Firefly Foundry**(브랜드 학습 "IP-protected" 모델), GenStudio, Content Credentials 적용 [37] | (미확인) | – | IP 면책 세부 조건은 페이지에 없음(미확인) [37] |
| **Meta / Amazon Ads** | Advantage+ creative, Amazon Ads image/video generator | – | – | 이번 조사에서 1차 출처를 확인하지 못함(미확인) |

---

## 7. 기능 비교표 (요약)

| 기능 | Azure | AWS | GCP | 기타 | 비고 |
|---|---|---|---|---|---|
| 이미지 생성·편집 | gpt-image-2.5 sunburst·flare, gpt-image-2(GA). gpt-image-1.x(제한 액세스). FLUX.2 pro·flex(Preview). MAI-Image-2.7(Preview) [1][2][9] | Stability Ultra·Core·SD3.5와 편집 서비스. Nova Canvas EOL [25][27] | Gemini 이미지(Nano Banana Pro 등). Imagen 4 deprecated [30][31] | Adobe Firefly [37]. OpenAI API gpt-image-2.6 [7] | Azure가 모델 선택 폭이 가장 넓다. 단, OpenAI 이미지 모델은 APAC 배포 리전 없음 [3] |
| 상품 연출·배경 | Edit API(마스크, 최대 16장, `input_fidelity`, 투명 배경). FLUX.2 hex 컬러. MAI-2.7 투명 배경 [1][8][9] | Stability Remove BG, Search and Replace, Outpaint 등 [27] | product recontext deprecated → Gemini 2.5 Flash Image. Nano Banana Pro 14장 합성 [30][33] | – | Azure AI Vision 배경 제거는 2025-03-31 퇴역 [15] |
| 한글 텍스트 렌더링 | gpt-image-2: 한국어 지원 확대를 공식 언급 [4]. MAI는 `en` [2]. FLUX 미확인 | 미확인 | Nano Banana Pro는 텍스트 렌더링·번역을 지원하나 한국어 명시는 없음 [33] | – | 모든 모델에서 실측이 필요하다 |
| 동영상 생성 | Sora 2(Preview, 720p, 4~12초, 오디오, 리믹스) [10]. fal 경유 Kling·LTX(최대 2160p)·MiniMax(Preview, MS 외부 운영) [11] | Luma Ray2. Nova Reel EOL [26][27] | Veo 3.1 GA, Veo 3.1 Lite, Gemini Omni [30][31] | – | Sora 2는 사람 얼굴 입력과 실존 인물이 불가하다 [10] |
| 가상피팅 | 전용 API 없음. 멀티이미지 편집으로 구현(추정) | Nova Canvas VTO 소멸(EOL) [25] | **VTO API GA** [30] | IDM-VTON은 비상업 라이선스 [23] | Google이 우위 |
| 3D | 관리형 모델은 미확인. TRELLIS.2(MIT) 자체 호스팅 [21] | 미확인 | 미확인 | NVIDIA NGC TRELLIS NIM [22] | – |
| 아바타 | **TTS Avatar**(비디오·포토, 실시간, Voice Live) [17] | 미확인 | 미확인 | – | koreacentral 미지원 [18] |
| TTS·음성 | MAI-Voice-2.1(Preview, 한국어 4종), Neural/HD, 커스텀 보이스, gpt-realtime [2][19] | Nova 2·2.5 Sonic [27] | Gemini 3.8 Flash TTS [31] | – | – |
| 음악 | 미확인(공백) | 미확인 | Lyria 3 Preview, Lyria 2 GA [30][31] | – | – |

---

## 8. Azure 크리에이티브 PoC 레시피

1. **상품 연출컷 스튜디오(배경 교체·시즌 연출 대량 생성)**
   - 모델: `gpt-image-2.5-sunburst`(정밀 편집) 또는 `gpt-image-2.5-flare`(대량 생성). 상품 누끼는 `background=transparent`로 만든다 [1].
   - 보조 서비스: Blob Storage, Functions 또는 Container Apps 배치, Azure AI Content Safety, C2PA 검증 단계 [14].
   - 주의점: 배포 리전이 US/EU/UAE뿐이다(Korea Central 없음). 기본 쿼터는 문서상 GPT-image-1 계열과 gpt-image-2 기준 5장/분/배포(2.5 계열은 미기재)이므로 데모용으로 증설을 신청해야 한다 [1][3].
2. **한글 프로모션 배너·POP·상세페이지 배너**
   - 모델: 카피는 LLM으로 쓰고 이미지는 `gpt-image-2`로 생성한다(한국어 렌더링 지원 확대) [4].
   - 폴백: 텍스트 없는 배경을 생성한 뒤 브랜드 폰트로 템플릿 오버레이(HTML/SVG)한다.
   - 검수: 비전 모델로 OCR 검수(오탈자·가격 표기)를 한다.
   - 주의점: 가격·할인율 같은 사실 정보는 모델에 렌더링을 맡기지 말고 오버레이로 넣는 것을 권장한다.
3. **컬러웨이·변형 소재 대량 생성(브랜드 컬러 고정)**
   - 모델: `FLUX.2-pro/flex`. hex 컬러 매칭과 참조 이미지 8~10장을 쓴다 [2][8].
   - 장점: koreacentral에서 Global Standard 배포가 가능하다 [3].
   - 비용: MP 단위 과금(첫 MP $0.03, 이후 $0.015) [8].
   - 주의점: Preview 상태이고 멀티 레퍼런스는 API에서만 된다 [2]. CCC 적용 여부는 미확인이다.
4. **상품 이미지 → 숏폼·라이브커머스 티저 영상**
   - 모델: `sora-2` 이미지→영상(1280×720 또는 720×1280, 8~12초)과 리믹스로 버전을 만든다 [10]. 내레이션은 MAI-Voice-2.1 한국어 보이스로 입힌다 [19].
   - 주의점: 사람 얼굴 입력이 거부되므로 **상품 단독 모션**으로 연출해야 한다. 동시 작업 2건, 결과 24시간 보관, Preview 상태 [10]. 모델(인물) 착용 영상이 필요하면 아바타를 합성하거나, 법무 승인 후 fal(Kling·MiniMax)을 쓴다 [11].
5. **AI 쇼호스트·매장 키오스크 아바타**
   - 구성: TTS Avatar(동의를 받은 실제 진행자로 만든 커스텀 비디오 아바타, 또는 포토 아바타 VASA-2)와 **Voice Live** 실시간 대화를 결합하고, AI Search로 상품 Q&A를 붙인다 [17][18].
   - 음성: MAI-Voice ko-KR 또는 커스텀 보이스 [19].
   - 주의점: 아바타 리전은 Southeast Asia 등이다(Korea Central 미지원) [18]. 커스텀 아바타는 Limited Access다 [17]. 공정위 '가상인물' 표시 의무와 방미심위 심의를 따라야 한다 [41][45].
6. **가상 피팅 데모(멀티이미지 편집형)**
   - 모델: `gpt-image-2`/`2.5`에 인물 사진과 의류 이미지를 함께 넣는 Edit(`input_fidelity=high`) [1]. 대안은 FLUX.2 멀티 레퍼런스다 [2].
   - 주의점: 동의를 받은 성인 이미지만 쓴다(MAI는 미성년 사실적 편집을 기본 차단) [9]. '참고용 이미지' 고지를 넣는다. 정확도 기준으로는 Google VTO API가 비교 대상이 된다 [30].
7. **3D 상품 뷰어 / AR**
   - 구성: TRELLIS.2(MIT)로 GLB를 생성하고 웹 3D 뷰어에서 보여준다 [21]. Azure ML 또는 AKS에 A100/H100을 붙여 호스팅한다(추정).
   - 주의점: GPU 비용이 들고, 반사·투명 소재에서는 품질 검증이 필요하다. 의존성 라이선스를 별도로 확인해야 한다 [21].
8. **브랜드 보이스 내레이션·다국어 현지화**
   - 구성: MAI-Voice-2.1(23개 언어)이나 커스텀 보이스로 상품 영상 다국어 더빙을 만든다. 실시간 통역에는 `gpt-realtime-translate`를 쓴다 [2][19].
   - 주의점: 보이스 클로닝은 gated이고 동의가 필수다 [19].
- **공통 거버넌스 레이어(모든 레시피):** Content Safety 필터를 적용하고, C2PA를 보존하며(편집·압축 과정에서 메타데이터가 제거되지 않게), AI 생성 표시 워터마크·자막을 자동 삽입하고(AI기본법) [38], 사람 검수 단계를 둔다.

---

## 9. Azure 공백과 우회 방법

| 공백 | 영향 | 우회 |
|---|---|---|
| gpt-image·Sora 2의 **APAC 배포 리전 부재**(국내 리전 내 처리 불가) [3] | 데이터 레지던시에 민감한 고객이 반발할 수 있다 | 상품 이미지 위주로 쓰고 개인정보 입력을 피한다. FLUX는 koreacentral에 **배포**할 수 있지만, Global Standard는 "배포된 모든 Azure 리전에서 처리될 수 있음"이므로 국내 처리를 보장하지 않는다 [3]. 1.5는 Data Zone(US/EU)을 쓸 수 있다 [3]. |
| Sora 2의 **인물 제약**(얼굴 입력 거부, 실존 인물 불가), 720p, 최대 12초, Preview [10] | 패션 모델 착용 영상을 만들 수 없다 | 상품 단독 모션으로 연출한다. 진행자는 TTS Avatar로 대체한다 [17]. fal(Kling·MiniMax)은 MS 약관 밖이라 법무 승인 후에만 쓴다 [11]. |
| **전용 VTO API 없음**(Google은 GA) [30] | VTO 경쟁 데모에서 열세 | 멀티이미지 편집을 쓰고 정확도 한계를 명시한다. 오픈소스 VTO는 대부분 비상업 라이선스다 [23]. |
| **음악 생성 모델 없음**(미확인) | 광고 BGM 자동화가 어렵다 | 라이선스 음원 라이브러리를 쓰거나 Sora 2·LTX·Kling의 네이티브 오디오를 활용한다 [10][11]. |
| **관리형 3D 생성 없음**(미확인) | – | TRELLIS.2를 자체 호스팅한다 [21]. |
| MAI-Image: 프롬프트 언어 `en`, Preview, APAC은 southindia만 [2][3] | 한국어 프롬프트를 직접 넣기 어렵다 | LLM으로 프롬프트를 번역한 뒤 전달한다. |
| AI Vision **배경 제거 퇴역**(2025-03-31) [15] | 기존 아키텍처 자료가 구식이 된다 | gpt-image 투명 배경, MAI-2.7 투명 배경, Florence-2, BiRefNet [1][9][15] |
| TTS Avatar·MAI Voice **Korea Central 미지원** [18][19] | 지연(latency) 우려 | Southeast Asia나 Japan East를 쓰고 지연을 실측한다 [18][19]. |
| **낮은 기본 쿼터**: gpt-image 5장/분, MAI 2~36 RPM, fal Tier 1~4는 2 RPM [1][9][11] | 라이브 데모 중 429 오류 위험 | 쿼터 증설을 신청하고, 사전 생성 결과를 캐시한다. |
| CCC 범위가 Azure OpenAI 중심 [20] | FLUX·MAI·fal 출력에 대한 면책이 불분명하다 | 고객에게 상용 산출물을 쓸 때는 Azure OpenAI 모델을 우선 권장한다. 그 밖의 모델은 계약 확인이 필요하다. |

---

## 10. 법무·브랜드 세이프티

**저작권 면책**

| 항목 | Microsoft | Google | AWS | Adobe |
|---|---|---|---|---|
| 대상 | **Azure OpenAI**와 Configurable GAI Services의 Output Content. 이미지 생성 모델은 범용 완화조치 외 "No additional requirements" [20] | 2023-10-13 블로그 기준 학습데이터 면책(전 서비스)과 생성 출력 면책(당시 목록에 Imagen 미명시. 현행 목록은 Service Terms에서 확인 필요) [36] | Service Terms **50.10 'Indemnified Generative AI Services'**: Nova Micro/Lite/Pro, Ergo, Nova Sonic, Nova Act, Titan 임베딩, Amazon Q, Lex, Connect 등. **이미지·영상 생성 모델은 목록에 없음** [29] | "commercially safe", Firefly Foundry 'IP-protected' [37]. 면책 조건은 미확인 |
| 조건·제외 | 범용 완화조치(2023-12-01 발효): ① 저작권 침해 방지 메타프롬프트 ② 평가(레드팀 등) 보고서 보관. 텍스트·코드 용도는 Protected material 필터와 Prompt Shield가 필수 [20] | 고의 침해는 제외 [36] | 필터를 끄거나 방해한 경우, 미세조정으로 수정한 경우, 침해를 알았던 경우, **상표 청구**는 제외 [29] | – |
| 파트너 모델 | 'sold by Azure'가 아닌 모델은 Non-Microsoft Products [16]. fal은 MS 약관·DPA 미적용 [11]. FLUX·MAI의 CCC 적용은 미확인 | – | Stability·Luma는 50.10 목록에 없음 [29] | – |

**콘텐츠 출처 표시**
- Azure OpenAI 이미지: C2PA를 자동 부착한다("AI Generated Image", 발급자 Microsoft) [14].
- Google Nano Banana Pro: SynthID를 적용한다 [33].
- AWS: Nova Canvas는 비가시 워터마크와 Content Credentials를 부착했으나 EOL됐다 [25].
- 유의: C2PA 메타데이터는 편집·압축·SNS 업로드 과정에서 제거될 수 있다. 가시 표시(자막·라벨)를 병행해야 한다.

**한국 규제**
- **AI기본법(「인공지능 발전과 신뢰 기반 조성 등에 관한 기본법」), 2026-01-22 시행** [38]
  - 의무 주체는 고영향AI나 생성형AI를 이용한 제품·서비스를 제공하는 **AI사업자**다.
  - **딥페이크 결과물**은 "이용자의 연령 등을 고려하여 명확하게 인식할 수 있는 방법으로 표시"해야 한다.
  - 딥페이크가 아닌 결과물(애니메이션·웹툰 등)은 "**눈에 보이지 않는 디지털 워터마크도 허용**"되며, 알림창이나 UI로 안내할 수 있다.
  - "**최소 1년 이상 규제를 유예**"하며, 그 기간에는 과태료 계도기간을 운영한다 [38][40].
  - 실제와 구분하기 어려운 결과물이 예술·창작물이면 감상·전시를 저해하지 않는 방식으로 표시할 수 있다(법령 검색 요약 기준, 조문번호 미확인) [39].
  - 시사점: 리테일러가 고객에게 생성형 AI 기능(가상 피팅, AI 상담 아바타)을 **제공**하면 의무 대상이 될 가능성이 크다. AI로 광고 소재를 만들어 게시만 하는 경우의 의무 범위는 가이드라인으로 확인해야 한다(미확인).
- **공정위 「추천·보증 등에 관한 표시·광고 심사지침」 개정, 2026-06-01 시행** [41]
  - AI로 생성한 가상인물이 추천·보증하면 가상인물임을 표시해야 한다.
  - 사진·영상에서는 등장하는 동안 가까운 위치에 "가상인물"을, 글 게시물에서는 제목이나 첫 부분에 "AI를 기반으로 생성된 가상인물이 포함된 게시물입니다"를 표시한다.
  - 표시를 했더라도 가상인물이 실제 사용 경험처럼 말하면 부당 광고가 될 수 있다 [41].
- **홈쇼핑 방송:** 방송미디어통신심의위원회는 AI 사용 여부와 관계없이 「상품소개 및 판매방송 심의에 관한 규정」을 적용한다. "AI 콘텐츠에 대한 별도 심의 기준이나 생성 사실 고지 의무는 아직 마련되지 않았다"(2026-07 기준) [45].
  - GS샵의 건강기능식품 방송에 쓰인 AI 생성 신체 이미지는 '권고'를 받았다(2026-06-22 의결) [45].
- **정보통신망법 개정안(AI 생성물 표시·고지 의무):** 2026-01-27 발의(검색 요약 기준). 시행 여부는 미확인이다 [42].

---

## 11. 리테일 크리에이티브 사례

| 누가 | 무엇 | 벤더·클라우드 | 날짜 | 출처 |
|---|---|---|---|---|
| 현대홈쇼핑 | 'AI-REAL': 쇼호스트·카메라 없이 음성부터 화면까지 AI로 만드는 100% AI 방송. 테스트 방송에서 협력사 비용 80% 이상 절감, 매출 목표 대비 120%. 첫 정규 방송은 플러스샵 '제주 하트 골드키위'이고, 농·축·수산물 방송을 월 1회 이상 정례화할 계획 | **미공개** | 2026-11-15 발표, 11-16 첫 정규 방송 | [43][44] |
| GS샵 | 'AI 콘텐츠 제작 가이드' 수립("실물은 지키고 이해는 돕는다"), 매주 AI 영상 심의 시사회, AI 이미지에 "실제 사람이 아닌 생성형 AI 이미지" 자막 표시 | 미공개 | 2026-05 | [45] |
| 롯데홈쇼핑 | 미디어월·방송 CG·사전 제작 영상·오디오에 AI 활용, 다이어트 식품의 AI 비포·애프터 연출 제한, 가상 쇼호스트 '루시' 운영 | 미공개 | 2026 | [45][46] |
| NS홈쇼핑 | AI 쇼호스트로 두유 방송 진행. 상품(고등어)은 실물로 촬영하고 배경(어시장)만 AI로 제작. AI 쇼호스트임을 명확히 표시 | 미공개 | 2026 | [45] |
| CJ온스타일 | AI로 모바일 판매방송 크리에이터를 발굴하고 숏폼 영상을 제작(2차 출처, 검색 요약) | 미공개 | 2026 | [46] |
| Macy's | 'Ask Macy's' 멀티모달 쇼핑 컨시어지(텍스트·이미지 처리, 가상 피팅 기능) | Google Cloud, Gemini Enterprise for CX | 2026-04(Next '26) | [35] |
| Central Department Store | 뷰티 리테일용 AI 피부 분석 | AWS | 2026-12(re:Invent 브리핑) | [28] |
| CarMax | 차량 페이지 5,000개의 리뷰 요약 생성, 편집 검토 승인율 80% (참고: **텍스트** 사례) | Azure OpenAI in Foundry | 날짜 미기재 | [47] |

> Azure 이름이 명시된 리테일 **이미지·영상 생성** 공개 사례는 이번 조사에서 확인하지 못했다(검색 한도 소진). Microsoft 블로그들은 리테일 용도만 언급하고 고객명은 없다 [4][5][8]. 3번 영역(MS 고객사례) 담당의 교차 확인이 필요하다.

---

## 유스케이스 카드

영역코드 | 유스케이스 | 레퍼런스(누가·무엇·언제·상태) | Azure 구현 스택(추정이면 '추정') | 데모 임팩트(상/중/하) | 출처URL
---|---|---|---|---|---
A | 상품 라이프스타일 연출컷·배경 교체 대량 생성 | MS: gpt-image-1.5 블로그가 "full product catalogs (variants, environments, and angles) from a single source image"를 리테일 용도로 제시(2025-12, 고객명 없음) | gpt-image-2.5-sunburst/flare Edit, Blob, Functions 배치, Content Safety, C2PA | 상 | https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-openai%E2%80%99s-gpt-image-1-5-in-microsoft-foundry/4478139
A | 한글 프로모션 배너·POP·상세페이지 배너 자동 생성 | MS: gpt-image-2 GA, 한국어 등 다국어 텍스트 렌더링 지원 확대(2026-04-21, GA) | LLM 카피, gpt-image-2, 텍스트 오버레이 폴백, 비전 OCR 검수(추정) | 상 | https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-openais-gpt-image-2-in-microsoft-foundry/4500571
A | 광고 소재 컬러웨이·변형 A/B 대량 생성(브랜드 hex 고정) | BFL: FLUX.2 [pro] Foundry 출시, e-commerce 히어로샷·변형 시나리오 제시(2025-12-15, Preview) | FLUX.2-pro/flex(koreacentral Global Standard), 참조 이미지 8~10장 | 중 | https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/black-forest-labs-flux-2-visual-intelligence-for-enterprise-creative-now-on-micr/4477561
A | 상품 이미지 → 숏폼·티저 영상 생성 | MS: Sora 2 문서가 "Bring a product photo to life"를 이미지+텍스트 입력 예시로 제시(Preview) | sora-2 I2V와 리믹스, MAI-Voice 한국어 내레이션 | 상 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/video-generation
A | AI 쇼호스트 기반 라이브커머스·홈쇼핑 방송 | 현대홈쇼핑 'AI-REAL' 100% AI 방송(2026-11, 운영 중, 벤더 미공개) | TTS Avatar(커스텀, 동의 기반), Voice Live, MAI-Voice ko-KR, Sora 2 인서트 영상(추정) | 상 | https://www.ehyundai.com/newPortal/group/GN/GNN000010_V.do?seq=1232
A | AI 배경·CG 합성(상품은 실물, 배경만 AI) | NS홈쇼핑 어시장 배경 AI 제작, 롯데홈쇼핑 미디어월·CG(2026, 운영) | gpt-image-2 또는 FLUX 배경 생성, Sora 2 배경 루프 영상(추정) | 중 | https://zdnet.co.kr/view/?no=20260729143001
A | 브랜드 보이스 내레이션·다국어 더빙 | MS: MAI-Voice-2.1/Flash 23개 언어, ko-KR 보이스 4종, 인스턴트 클로닝(gated)(Public preview) | MAI-Voice-2.1, 커스텀 보이스, Speech 배치 합성 | 중 | https://learn.microsoft.com/en-us/azure/ai-services/speech-service/mai-voices
B | 상품 누끼(투명 배경)·카탈로그 이미지 표준화 | MS: AI Vision 배경 제거 2025-03-31 퇴역, gpt-image·MAI-Image-2.7이 투명 배경 지원(GA/Preview) | gpt-image `background=transparent`, MAI-Image-2.7, Florence-2/BiRefNet(추정) | 중 | https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/how-to/background-removal
B | 상품 이미지 속 텍스트 현지화(역직구·다국어 몰) | Google: Nano Banana Pro가 메뉴·간판 등 이미지 속 언어 변환을 시연(paid preview 발표 시점) | gpt-image-2 Edit로 텍스트 교체, LLM 번역(추정) | 중 | https://blog.google/innovation-and-ai/technology/developers-tools/gemini-3-pro-image-developers/
C | 가상 피팅(Virtual Try-On) | Google Vertex AI VTO GA(2026-01-23). Macy's Ask Macy's 가상 피팅(2026-04). AWS Nova Canvas VTO는 EOL(2026-09-30) | gpt-image-2/2.5 멀티이미지 Edit(`input_fidelity=high`) 또는 FLUX.2 멀티 레퍼런스(추정) | 상 | https://docs.cloud.google.com/vertex-ai/generative-ai/docs/release-notes
C | 3D·AR 상품 뷰어 자동 생성 | MS Research: TRELLIS.2 image→3D(MIT, GLB/PBR) 공개 | TRELLIS.2를 Azure ML 또는 AKS(A100/H100)에 호스팅, 웹 3D 뷰어(추정) | 중 | https://github.com/microsoft/TRELLIS.2
C | 뷰티 AI 피부 분석·메이크업 시뮬레이션 | Central Department Store, AWS 기반 AI 피부 분석(2026-12 브리핑) | GPT 비전 분석, gpt-image Edit 메이크업 시뮬레이션(추정) | 중 | https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates
D | 영상 아바타 CS 상담원(웹·앱) | MS: Voice Live 아바타 음성 에이전트와 실시간 아바타 지원 | Voice Live, TTS Avatar(실시간 WebRTC), Agent Service, AI Search(추정) | 중 | https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/what-is-text-to-speech-avatar
E | 매장 키오스크·디지털 휴먼 안내 | MS: TTS Avatar 실시간 합성, VASA-2 포토 아바타(Preview) | TTS Avatar(포토/비디오), Voice Live, MAI-Voice ko-KR(추정) | 상 | https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/what-is-text-to-speech-avatar
E | 매장 사이니지·미디어월 콘텐츠 자동 생성 | 롯데홈쇼핑 미디어월에 AI 활용(2026) | gpt-image-2(4K), Sora 2·LTX 2160p 루프 영상(추정) | 중 | https://zdnet.co.kr/view/?no=20260729143001
I | 크리에이티브 거버넌스(AI 표시·C2PA·심의 워크플로) | GS샵 AI 콘텐츠 가이드와 주간 심의(2026-05). AI기본법 표시 의무(2026-01-22). 공정위 가상인물 표시(2026-06-01) | Content Safety, C2PA 검증, 워터마크·자막 자동 삽입, 승인 워크플로(Logic Apps 등, 추정) | 중 | https://www.korea.kr/news/policyNewsView.do?newsId=148958380

---

## 데모/PoC 시사점

- **한국 세일즈 1순위 데모는 "AI 쇼호스트 + 상품 숏폼 + 한글 배너" 3종 세트다.** 현대홈쇼핑 AI-REAL이 실제 레퍼런스이고 [43], Azure는 아바타(TTS Avatar, Voice Live), 영상(Sora 2), 이미지(gpt-image-2), 음성(MAI-Voice ko-KR)을 한 플랫폼에서 시연할 수 있다 [10][17][19].
- **한글 렌더링 실측표를 미리 만들어 둔다.** gpt-image-2, 2.5-sunburst/flare, FLUX.2, MAI-2.7을 같은 프롬프트(가격, 할인율, 상품명, 긴 문장)로 돌려 정확도를 기록해 두면, 고객 질문에 숫자로 답할 수 있다. 오버레이 폴백도 반드시 시연한다.
- **Sora 2 데모는 '사람 없는 상품 영상'으로 설계한다** [10]. 사람이 필요한 장면은 아바타로 처리한다.
- **경쟁 메시지:**
  - AWS는 1st-party 이미지·영상 모델(Nova Canvas/Reel)이 EOL됐다 [25][26].
  - Google은 VTO와 Veo·Lyria에서 앞서지만 Imagen을 단종하고 Gemini 이미지로 재편했다 [30].
  - Azure의 강점은 OpenAI 최신 이미지 모델 GA, 모델 선택 폭(OpenAI·FLUX·MAI), 아바타·음성 통합, C2PA, CCC다 [1][14][17][20].
- **리전·쿼터를 사전에 점검한다.** gpt-image는 eastus2나 swedencentral에, FLUX는 koreacentral에, 아바타는 southeastasia에 배포한다. 데모 전에 쿼터 증설을 신청하고 결과를 사전 캐시한다 [1][3][18].
- **fal 모델은 "보여주기용"과 "고객 데이터용"을 분리한다** [11]. 고객 실데이터로 PoC하기 전에 법무 확인이 필요하다.
- **모든 산출물에 AI 생성 표시를 자동 삽입하는 과정을 데모 흐름에 포함한다.** AI기본법과 공정위 대응을 보여주는 것 자체가 영업 포인트가 된다 [38][41].

---

## 미확인·주의 사항

- Sora 2 Azure 리전(East US 2, Sweden Central)은 검색 요약으로만 확인했다. 초당 단가($0.10)는 서드파티 수치다. Sora 2 출력의 C2PA 부착 여부, Sora 2 오디오의 한국어 음성 품질은 모두 미확인이다.
- gpt-image-1.5의 상태 표기가 엇갈린다(블로그는 GA, how-to는 Limited access preview) [1][5]. MAI-Image-2.6의 Preview 표기도 문서마다 다르다 [2][9]. FLUX.2-pro의 참조 이미지 수도 문서는 8장, 블로그는 10장으로 다르다 [2][8].
- gpt-image-2 출시 블로그는 이미지 출력 $30/1M 토큰을 표기하면서도 "There is no billing for output tokens for the GPT-image-2 model"이라는 문구를 함께 실어 상충한다 [4]. 실제 청구는 가격 계산기로 확인해야 한다.
- gpt-image-2.5 계열과 2.6의 Azure 단가, 2.5의 언어 지원, gpt-image-2.x 출력의 C2PA 명시 여부는 미확인이다(문서는 "Azure OpenAI의 모든 AI 생성 이미지"라고 포괄적으로만 기술) [14].
- FLUX·MAI·Sora 2(Preview)의 CCC 적용 범위는 미확인이므로 Product Terms를 확인해야 한다. Google의 현행 생성 출력 면책 목록(Imagen, Veo, Gemini Image 포함 여부)과 Adobe 면책 조건도 미확인이다.
- Stability AI·Bria 모델의 Foundry 제공 여부, TRELLIS의 Foundry 카탈로그 등재 여부, CatVTON·OOTDiffusion 라이선스, AWS·Google의 아바타·3D·음악 1st-party API, Meta Advantage+ creative, Amazon Ads 생성 도구의 최신 상태는 모두 미확인이다.
- AI기본법 과태료 금액, 표시 조항의 조문번호, 리테일러(단순 이용자)의 의무 범위, 정보통신망법 개정안 처리 상태는 미확인이다.
- 현대홈쇼핑·GS샵 등 국내 사례는 기술 벤더가 공개되지 않았다. 롯데 '루시'와 CJ온스타일 사례는 검색 요약(2차) 기준이다 [46].
- 이번 조사는 후반부에 웹 검색 한도가 소진되어 공식 페이지 직접 조회로만 보완했다. 이로 인해 글로벌 Azure 크리에이티브 고객사례와 Meta·Amazon Ads 관련 조사가 비어 있다.

---

## 타 영역 참고

- **(1 플랫폼)** Voice Live의 리전별 LLM 처리 범위(koreacentral은 gpt-realtime 미제공) [18], Foundry 쿼터 티어 구조 [9][11]. 상세 검증은 1번 영역에서 한다.
- **(3 MS 리테일 사례)** Azure 이름이 명시된 리테일 이미지·영상 생성 고객사례가 필요하다(이번 조사에서는 CarMax 텍스트 사례만 확인) [47].
- **(6 에이전틱 커머스)**
  - Ignite 2026 **Web IQ Commerce**(Private preview): 400억 개 이상 리스팅의 구조화 상품 데이터를 쇼핑 에이전트에 제공 [12].
  - AWS re:Invent 2026 **Bedrock AgentCore payments**(에이전틱 e-커머스) [28].
  - Macy's 'Ask Macy's' 에이전트 [35].
- **(7 시장·규제)** AI기본법 시행령·가이드라인 세부(고영향 AI 기준, 과태료), 방미심위 AI 콘텐츠 가이드라인 검토 동향 [38][45].

---

## 출처

1. How to Use Image Generation Models from OpenAI — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e
2. Foundry Models sold by Azure — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure
3. Region availability for Foundry Models sold by Azure — Microsoft Learn — 2026-10-19 갱신 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability
4. Introducing OpenAI's GPT-image-2 in Microsoft Foundry — Microsoft Community Hub — 2026-04-21 (2026-05-04 갱신) — https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-openais-gpt-image-2-in-microsoft-foundry/4500571
5. Introducing OpenAI's GPT-image-1.5 in Microsoft Foundry — Microsoft Community Hub — 2025-12-16 (2026-04-03 갱신) — https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-openai%E2%80%99s-gpt-image-1-5-in-microsoft-foundry/4478139
6. gpt-image-2.5-sunburst (Model Catalog) — Microsoft Foundry — 버전 2026-09-08 — https://ai.azure.com/catalog/models/gpt-image-2.5-sunburst
7. Image generation (guide) — OpenAI API Docs — 2026-12-09 조회 — https://developers.openai.com/api/docs/guides/image-generation
8. Black Forest Labs FLUX.2 Visual Intelligence for Enterprise Creative now on Microsoft Foundry — Microsoft Community Hub — 2025-12-15 — https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/black-forest-labs-flux-2-visual-intelligence-for-enterprise-creative-now-on-micr/4477561
9. Deploy and use MAI image models in Microsoft Foundry — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/azure/foundry/foundry-models/how-to/use-foundry-models-mai-image
10. Sora 2 video generation overview (preview) — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/video-generation
11. Fal models on Microsoft Foundry (preview) — Microsoft Learn — 2026-11-07 갱신 — https://learn.microsoft.com/en-us/azure/foundry/how-to/fal-ai-models/enable-fal-models
12. Microsoft Ignite 2026 Book of News — Microsoft — 2026-11 (행사 11/17–20) — https://news.microsoft.com/events/ignite/2026/book-of-news
13. Azure OpenAI Service pricing — Microsoft — 2026-12-09 조회(금액 미렌더링, 과금 단위만 확인) — https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/
14. Content Credentials in Azure OpenAI (classic) — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/content-credentials
15. Remove the background in images (retired) — Microsoft Learn — 2026-10-19 갱신 — https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/how-to/background-removal
16. Foundry Models from partners and community — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-from-partners
17. Text to speech avatar overview — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech-avatar/what-is-text-to-speech-avatar
18. Supported regions for Azure Speech — Microsoft Learn — 2026-12-08 갱신 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/regions
19. MAI-Voice-2.1 and MAI-Voice-2.1-Flash — Microsoft Learn — 2026-10-01 갱신 — https://learn.microsoft.com/en-us/azure/ai-services/speech-service/mai-voices
20. Customer Copyright Commitment Required Mitigations — Microsoft Learn — 2026-07-13 갱신 — https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/customer-copyright-commitment
21. microsoft/TRELLIS.2 — GitHub — 2026-12-09 조회 — https://github.com/microsoft/TRELLIS.2
22. TRELLIS (NIM container) — NVIDIA NGC Catalog — 검색 결과 요약 기준 — https://catalog.ngc.nvidia.com/orgs/nim/microsoft/containers/trellis/-
23. yisol/IDM-VTON — Hugging Face — 2026-12-09 조회 — https://huggingface.co/yisol/IDM-VTON
24. Amazon Nova Canvas adds virtual try-on and style options for image generation — AWS What's New — 2025-07-02 — https://aws.amazon.com/about-aws/whats-new/2025/07/amazon-nova-canvas-virtual-try-on-style-options-image-generation/
25. Nova Canvas (model card) — Amazon Bedrock User Guide — 2026-12-09 조회 — https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-canvas.html
26. Nova Reel (model card) — Amazon Bedrock User Guide — 2026-12-09 조회 — https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-reel.html
27. Models at a glance — Amazon Bedrock User Guide — 2026-12-09 조회 — https://docs.aws.amazon.com/bedrock/latest/userguide/model-cards.html
28. 2026 AWS re:Invent News Briefing — About Amazon — 2026-12-04 갱신 — https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates
29. AWS Service Terms (Section 50.10, Indemnified Generative AI Services) — AWS — 2026-12-09 조회 — https://aws.amazon.com/service-terms/
30. Vertex AI release notes (Generative AI) — Google Cloud — 2026-12-09 조회 — https://docs.cloud.google.com/vertex-ai/generative-ai/docs/release-notes
31. Google models (Generative AI on Vertex AI) — Google Cloud — 2026-12-09 조회 — https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models
32. Generate virtual try-on images — Google Cloud — 2026-12-09 조회 — https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/generate-virtual-try-on-images
33. Developers can build with Nano Banana Pro (Gemini 3 Pro Image) — Google Blog — 게시일 미표기 — https://blog.google/innovation-and-ai/technology/developers-tools/gemini-3-pro-image-developers/
34. Try on looks and discover your style with Doppl — Google Blog — 2025-06-26 — https://blog.google/innovation-and-ai/models-and-research/google-labs/doppl/
35. Google Cloud Next 2026 Wrap Up — Google Cloud Blog — 2026-04-25 — https://cloud.google.com/blog/topics/google-cloud-next/google-cloud-next-2026-wrap-up
36. Protecting customers with generative AI indemnification — Google Cloud Blog — 2023-10-13 — https://cloud.google.com/blog/products/ai-machine-learning/protecting-customers-with-generative-ai-indemnification
37. Adobe Firefly Enterprise — Adobe — 2026-12-09 조회 — https://www.adobe.com/products/firefly/enterprise.html
38. '인공지능기본법' 22일 시행…생성형 AI 결과물 '워터마크' 표시 의무 — 대한민국 정책브리핑(과학기술정보통신부) — 2026-01-21 — https://www.korea.kr/news/policyNewsView.do?newsId=148958380
39. 국가법령정보센터 조문정보(인공지능기본법 표시 관련 조문) — 법제처 — 검색 결과 요약 기준 — https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031810715
40. 정부 소식(인공지능기본법 시행 및 규제 유예 방침) — 코리안넷(okocc.or.kr) — 검색 결과 요약 기준(2차) — https://okocc.or.kr/portal/info/pg_news_korea.do?article.offset=100&articleLimit=10&articleNo=1002134522&mode=view
41. 「추천·보증 등에 관한 표시·광고 심사지침」 개정·시행 — 공정거래위원회(대한민국 정책브리핑) — 2026-05-31 — https://m.korea.kr/briefing/pressReleaseView.do?newsId=156764553
42. 정보통신망 이용촉진 및 정보보호 등에 관한 법률 일부개정법률안(2026-01-27 발의) — 의정보기 — 검색 결과 요약 기준 — https://uijeongbogi.kr/bills/PRC_S2R5P1P2N3O0W1X7V1W0U0U4T4I1I7/
43. 현대홈쇼핑, 업계 최초 100% AI 방송 'AI-REAL' 도입 — 현대백화점그룹 Press Center — 2026-11-15 (본문 "15일 밝혔다") — https://www.ehyundai.com/newPortal/group/GN/GNN000010_V.do?seq=1232
44. 쇼호스트도 카메라도 없다…현대홈쇼핑, 100% AI 방송 도입 — 연합뉴스 — 2026-11-15 — 검색 결과 요약 기준 — https://www.yna.co.kr/view/AKR20261115022000030
45. 사람 밀어낸 홈쇼핑 'AI 쇼호스트', 방송 사고 책임은 누가? — ZDNet Korea — 2026-07-29 — https://zdnet.co.kr/view/?no=20260729143001
46. 쇼호스트 대신 AI 모델 앞세운다…'AI 방송국'으로 생존 찾는 홈쇼핑 — IT조선 — 2026(일자 미확인) — 검색 결과 요약 기준(2차) — https://it.chosun.com/news/articleView.html?idxno=3000000001719
47. Increase customer conversion with AI (CarMax 사례) — Microsoft — 2026-12-09 조회 — https://www.microsoft.com/en-us/ai/use-case/increase-customer-conversion-with-ai
48. [Issue] Unified Gating approved: "Sora 2" missing in Model Catalog (East US 2) — Microsoft Q&A — 검색 결과 요약 기준 — https://learn.microsoft.com/en-us/answers/questions/5687513/issue-unified-gating-approved-sora-2-missing-in-mo
