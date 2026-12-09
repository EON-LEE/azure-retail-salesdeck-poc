# 8. Azure 이미지 생성·편집 모델 리뷰 (모델별)

> 조사일: 2026-12-09 · 범위: Azure에서 호출 가능한 이미지 생성·편집 모델과 유틸리티(누끼·업스케일·3D·C2PA·CCC), 리더보드, 리테일 데모 매핑
> 가격: Azure Retail Prices API 정가(USD, Global Standard, 2026-12-09 조회) [12]. 표기: (미확인)=1차 출처로 확인 못 함, (추정)=계산·구성 추정. 02 보고서 1장의 수치를 1차 문서로 재검증했고, 바뀐 내용은 아래 "변경 사항"에 모았다.

**변경 사항 (02 보고서 이후 확인)**
- `gpt-image-1`: 수명주기표 퇴역일 2026-10-28. Agent 문서(2026-12-08)에 "retired and can't be deployed"로 나온다 [6][9]. `dall-e-3`는 2026-03-04에 퇴역했다 [1].
- `MAI-Image-2.5`·`2.5-Flash`·`2.5-Pro`는 2026-11-24에 퇴역했고, `MAI-Image-2e`는 2026-08-28에 퇴역했다 [6].
- **FLUX 4종 퇴역 예정**: `FLUX-1.1-pro`·`FLUX.1-Kontext-pro`는 2027-01-05, `FLUX.2-pro`·`FLUX.2-flex`는 2027-01-20이다. 대체 모델은 표에 없다 [6]. 리전표(2026-10-19) 기준으로 Korea Central에 배포할 수 있는 이미지 모델은 FLUX뿐이다. MAI-2.7과 Stability는 확인하지 못했다 [5].
- `gpt-image-2.6-sunburst/-flare`는 REST 레퍼런스(2026-11-13)와 가격 미터(2026-11-01 발효)에만 있다. 모델 표, 리전표, 카탈로그 카드에는 없다(카드는 "No Data Available") [2][4][5][12][17].
- `input_fidelity`는 gpt-image-1.5(high/low)와 1-mini(low)만 지원하고, gpt-image-2에서는 생략해야 한다. gpt-image-2는 모든 입력을 high fidelity로 처리한다 [3][13]. 따라서 poc-catalog C03의 "input_fidelity=high" 표기는 고쳐야 한다.

---

## 1) 모델 표

### 1-A. OpenAI 계열 (Azure OpenAI, Microsoft 직판·호스팅)

| 모델 | 제공 | 상태·날짜 | 리전(KC 여부) | 가격 (1M tok: 텍스트입력 / 이미지입력 / 이미지출력) | 입력·출력 사양 | 강점 | 한계 | 출처 |
|---|---|---|---|---|---|---|---|---|
| `gpt-image-2.5-sunburst` | Azure OpenAI | **GA**, 2026-09-08(카드·리전표. Responses 문서·수명주기표는 09-09). 퇴역 예정 2027-09-09 | Global Standard: eastus2·westus3·polandcentral·swedencentral·uaenorth. **KC ❌, APAC ❌** | $5 / $8 / $30(캐시 $1.25 / $2). 1024² 출력분(추정): low $0.006, medium $0.013, high $0.053, xhigh $0.094, max $0.211 | 입력 이미지 최대 16장(장당 <50MB). 출력 1–10장, b64. `size`는 16px 배수, 비율 1:3–3:1, 최장변 3,840px, 총 655,360–8,294,400px(2560×1440 초과는 실험적). `quality` low~max·auto. 투명·불투명 배경. `mask`, `markup`, 스트리밍 | 편집 정밀도 최상(MS 표). 인·아웃페인팅, 객체 교체, 멀티 레퍼런스, 텍스트 렌더링(카드) | 쿼터 2–12 RPM(Tier 1–6). 한국어 렌더링은 공식 언급도 실측도 없다 | [1][2][3][5][6][7][12][13][17] |
| `gpt-image-2.5-flare` | Azure OpenAI | **GA**, 2026-09-08. 퇴역 예정 2027-09-09 | 위와 같음. 추가로 Global PTU: spaincentral | sunburst와 단가 동일. 같은 품질에서도 토큰 수는 모델마다 다를 수 있다(OpenAI) | 위와 같음 | 일상 생성 최고속. gpt-image-2보다 지연 50% 감소(MS 블로그) | 2–12 RPM | [1][5][7][13][14] |
| `gpt-image-2` | Azure OpenAI | **GA**, 2026-04-21. 퇴역 예정 2027-10-21 | Global 5개 리전. Global PTU는 **australiaeast**(APAC 유일). DZ는 쿼터·미터에만 있다. **KC ❌** | $5 / $8 / $30. Batch는 50%($2.5 / $4 / $15), DZ는 +10%. 1024²: low $0.006, medium $0.053, high $0.211 | `size` 규칙은 2.5와 같다. `quality` low/medium/high. 투명 배경은 preview. 얼굴 보존 | 4K. **"Japanese, Korean, Chinese, Hindi, and Bengali" 지원 확대**(공식) | 쿼터: Global 6–36 RPM, DZ 2–12 RPM(how-to는 "5장/분/배포"로 표기). Azure 1024² high에 4–5분이 걸렸다는 댓글이 있다(비공식) | [1][2][5][7][12][13][15] |
| `gpt-image-1.5` | Azure OpenAI | 제한 액세스(신청 필요). 수명주기표는 GA로 표기, 퇴역 예정 2027-06-16 | Global 5개 리전. **Data Zone US**(eastus2·westus3)·**EU**(polandcentral·swedencentral). KC ❌ | $5 / $8 / $32 | 1024², 1024×1536, 1536×1024. `input_fidelity` high/low | 얼굴·로고 보존. Agent 도구 예제 모델 | 고정 3사이즈. 쿼터 Global 9–90 RPM | [1][3][5][6][9][12] |
| `gpt-image-1-mini` | Azure OpenAI | 제한 액세스. 수명주기표는 GA, 퇴역 예정 2027-04-07 | Global 5개 리전. KC ❌ | $2 / $2.5 / $8 | 3사이즈. 기본 quality는 medium. `input_fidelity`는 low만 | 최저가 | 전용 얼굴 보존 없음. AA T2I 85위 | [1][3][6][12][31] |
| `gpt-image-2.6-sunburst/-flare` | OpenAI API(2026-11-04 출시) | **Azure 미출시(미확인)**: REST enum과 미터만 있다 | 리전표에 없음 | 미터상 2.5와 동일 단가. OpenAI 1024²: low $0.025, medium $0.043, high $0.053 | `complexity`(기본 high), `markup`, SVG·GIF 출력(프리뷰 액세스) | AA T2I 1위(1265, max) | Azure에서 배포 불가로 보인다 | [2][12][13][17][31] |

### 1-B. Black Forest Labs (Foundry Models sold by Azure, Microsoft 판매. BFL 이용약관 준수 요구)

| 모델 | 제공 | 상태·날짜 | 리전(KC 여부) | 가격 | 입력·출력 사양 | 강점 | 한계 | 출처 |
|---|---|---|---|---|---|---|---|---|
| `FLUX.2-pro` | Azure 직판 | 모델 표 각주는 Preview, 수명주기표는 GA. **퇴역 예정 2027-01-20** | Global Standard 전 리전(APAC: australiaeast·japaneast·japanwest·**koreacentral**·southindia). DZ US/EU. **KC ✅**(단, 처리 위치는 전 세계) | 첫 MP $0.03 + 추가 MP당 $0.015 + 참조 이미지 MP당 $0.015(DZ +10%). 1MP $0.03, 4MP $0.075(추정) | 텍스트 32K tok, 참조 최대 **8장**(API 전용, 플레이그라운드 불가). 출력 1장 PNG/JPG, 최대 4MP | 멀티 레퍼런스, hex 컬러 지정, JSON 프롬프트(BFL) | 쿼터 15/30/100 RPM. **Foundry 기본 콘텐츠 필터 없음**. 응답이 Kontext·flex보다 느림. AA T2I 57위, 편집 58위 | [4][5][6][10][12][31][32][38] |
| `FLUX.2-flex` | Azure 직판 | 위와 같음. 퇴역 예정 2027-01-20 | 전 리전(KC ✅). DZ 없음 | 출력 MP당 $0.05 + 참조 MP당 $0.05 | 참조 최대 **10장**, 최대 4MP. `guidance` 1.5–10(기본 4.5), `steps` ≤50 | 타이포그래피·세부 보존 특화 | 5/10/25 RPM. AA T2I 42위, 편집 64위 | [4][5][10][12][38] |
| `FLUX.1-Kontext-pro` | Azure 직판 | GA. 퇴역 예정 2027-01-05 | 전 리전(KC ✅). DZ US/EU | 장당 $0.04(DZ $0.044) | 텍스트 5K tok + 이미지 1장, 최대 1MP. OpenAI 호환 Image API(generations·edits) | 캐릭터 일관성 편집 | 6 RPM. AA 편집 80위 | [4][5][6][10][12] |
| `FLUX-1.1-pro` | Azure 직판 | GA. 퇴역 예정 2027-01-05 | 전 리전(KC ✅). DZ US/EU | 장당 $0.04 | 텍스트 5K tok, 최대 1.6MP. Image API(generations) | 빠른 T2I | 6 RPM. AA T2I 104위 | [4][5][6][10][12] |

FLUX.2 [max]·[klein]·[dev]와 FLUX 3·3.1(BFL, 2026-10~12)은 Foundry 모델 표와 가격 미터에 없다 [4][12][31].

### 1-C. Microsoft AI MAI-Image (Foundry Models sold by Azure)

| 모델 | 제공 | 상태·날짜 | 리전(KC 여부) | 가격 (1M tok: 텍스트 / 이미지입력 / 출력) | 입력·출력 사양 | 강점 | 한계 | 출처 |
|---|---|---|---|---|---|---|---|---|
| `MAI-Image-2.7` | Azure 직판 | **Preview**, 버전 2026-11-02. 발표 2026-11-17(Ignite) | Global Standard. 리전표(2026-10-19)와 카드에 리전 정보가 없다(미확인) | $5 / $8 / $34. MS 발표 "~$35/1,000장"(1024²), AA 집계 $34.82/1k | 참조 최대 5장(편집, multipart). 출력 1장 PNG(b64). width·height ≥768. 예제는 2048×2048(최대치는 미기재). `background:"transparent"` | **AA 편집 1위(1217)**, T2I 5위. Arena T2I·편집 모두 5위. 라벨·포장·간판 텍스트 개선 주장 | Preview(SLA 없음). 쿼터·언어 미기재(2.6까지는 `en`) | [11][12][16][17][31][32][34][35] |
| `MAI-Image-2.7-Flash` | Azure 직판 | Preview, 2026-11-02 | 위와 같음(미확인) | $1.75 / $2.5 / $10. "~$10/1,000장" | 2.7과 동일 기능 | 저가. AA T2I 14위, 편집 8위 | 위와 같음 | [11][12][16][31][32] |
| `MAI-Image-2.6` / `-Flash` | Azure 직판 | 2026-07-31. 수명주기표는 GA(퇴역 예정 2027-05-01), 모델 표는 Preview | eastus·westcentralus·westus·swedencentral·westeurope·**southindia**·uaenorth. **KC ❌** | 2.6: $5 / $8 / $38. Flash: $1.75 / $2.5 / $19. `web_grounding` 1천 회당 $14 | 총 ≤2,359,296px(≈1536²), ≥768px, 참조 5장. `auto_aspect_ratio`, `web_grounding`(Bing). 언어 `en` | 텍스트·인물·3D 개선 | 쿼터 6–36 RPM | [4][5][6][11][12][39] |

### 1-D. 기타 카탈로그·오픈웨이트·유틸리티

| 모델 | 제공 | 상태·날짜 | 리전(KC 여부) | 가격 | 입력·출력 사양 | 강점 | 한계 | 출처 |
|---|---|---|---|---|---|---|---|---|
| Stability `SD 3.5 Large`·`Stable Image Ultra`·`Core` | 파트너(Marketplace PAYG, 출력 이미지당 과금). **Non-Microsoft Product** | 2025-02-12 Foundry 출시. Marketplace 오퍼는 판매 중지 상태가 아니다(카탈로그 API 레코드 2026-11~12). Learn 파트너 문서(2026-11-24)에는 없다 | (미확인) | Azure 단가(미확인) | SD3.5L 8.1B, 1MP, T2I·I2I | Ultra는 제품 이미지용 | Content Safety가 기본 적용되며 끌 수 없다. Arena T2I 88위(SD3.5L) | [19][20][21][34] |
| Bria(`Bria-2.3-Fast`) | 파트너 | Azure 제품 페이지에 파트너로 표기. 카탈로그 카드는 "No Data" | (미확인) | (미확인) | – | – | Bria 최신 FIBO 2.0(Azure 제공 여부 미확인)은 AA T2I 36위 | [22][31] |
| fal 경유 | fal(Microsoft 외부 운영) | **이미지 모델 없음**. 영상 5종만 있다(2026-11-07). 가격 미터도 영상뿐 | – | – | – | – | Product Terms·DPA 미적용 | [12][18] |
| azureml 레지스트리 오픈 모델 | 고객 관리형 컴퓨트 | SD 1.4/1.5/2.1/XL(+refiner), SD inpainting, SAM(vit-b/l/h) | 고객 지정 리전(추정) | GPU 시간 | – | – | 구세대 모델 | [23] |
| 누끼·업스케일 오픈웨이트 | 자체 호스팅(AKS·Azure ML, 추정) | AI Vision 배경 제거는 **2025-03-31 퇴역**. 문서가 Florence-2(알파맵)와 BiRefNet을 안내한다 | 고객 리전 | GPU 시간 | BiRefNet **MIT**, Real-ESRGAN **BSD-3**, SwinIR **Apache-2.0**, SAM2 Apache-2.0, FLUX.2-klein-4B Apache-2.0, Qwen-Image-Edit-2511 Apache-2.0 | 픽셀 보존 | **RMBG-2.0은 비상업 라이선스(gated)**. 관리형 업스케일러는 확인하지 못했다 | [24][40] |
| `TRELLIS.2-4B`(이미지→3D) | Microsoft Research 오픈웨이트 | HF 공개 2025-12-01. Foundry 카탈로그 미등재. TRELLIS v1은 Foundry Labs(HF로 연결) | 자체 호스팅 | GPU 시간 | 이미지 → GLB(PBR), 512³–1536³. H100 기준 약 3/17/60초. GPU ≥24GB, Linux | **MIT** | 의존성 nvdiffrast·nvdiffrec는 "non-commercially(research or evaluation)"로 제한된다 | [25][26][27] |

### 1-E. 쿼터·지연·안전·권리

| 항목 | gpt-image (Azure OpenAI) | FLUX | MAI-Image |
|---|---|---|---|
| 기본 쿼터 | Tier 1→6 자동 승급. 2.5: 2→12 RPM. gpt-image-2: Global 6→36, DZ 2→12. 1.5: 9→90. 1-mini: 12→180 [7] | pro 15/30/100, flex 5/10/25, Kontext·1.1 6 RPM [10] | 2.6: 6→36 RPM. 2.7은 미기재 [11] |
| 지연 | 문서: 보통 10–30초, 복잡한 경우 최대 60초 [1]. AA 중앙값(OpenAI API 측정): 2.5 Flare(max) 55.6초, Sunburst(max) 110.7초, gpt-image-2(high) 97.8초 [33] | 수치 없음(pro가 상대적으로 느림) [10] | AA(Azure 측정): MAI-2.5 26.5초, 2.5-Pro 26.3초 [33]. 2.7은 미확인 |
| 콘텐츠 필터 | 입력·출력 모더레이션과 abuse monitoring. `moderation` low/auto. 사실적 미성년 이미지는 기본 차단(신청 가능, Enterprise는 자동 승인). 필터 opt-out 신청 가능 [1][2] | **배포 시 기본 필터 없음** → Content Safety를 따로 구성. `safety_tolerance` 0–7 [10][38] | 시스템 수준 필터·분류기. 사실적 미성년 편집은 기본 차단 [11] |
| C2PA | "All AI-generated images from Azure OpenAI ... include Content Credentials". 매니페스트는 "AI Generated Image"/"Azure OpenAI ImageGen". 문서에 명시된 모델은 DALL·E와 GPT-image-1 계열 [28] | (미확인) | (미확인) |
| CCC | Covered Product = "any Azure OpenAI model in Microsoft Foundry Models ... (excluding free Previews)". 이미지 생성은 범용 완화조치(메타프롬프트·평가 보고서) 외 추가 요건 없음 [29][30] | 정의 문언상 대상 밖(Azure OpenAI 모델이 아님). MS 확인 필요 | 위와 같음 |

---

## 2) 품질 순위 근거

| 리더보드(스냅샷) | Azure 제공 모델 순위 | 경쟁 모델(참고) |
|---|---|---|
| **AA-Image-T2I v2.1**(121개, 2026-12-09 조회) [31] | 2.5 Sunburst(max) 3위 1227 · MAI-2.7 5위 1212 · 2.5 Flare(max) 6위 1211 · gpt-image-2(high) 7위 1196 · MAI-2.6 13위 1166 · MAI-2.7-Flash 14위 1161 · 1.5(high) 19위 1123 · FLUX.2 flex 42위 1025 · FLUX.2 pro 57위 1003 · Kontext pro 91위 926 · FLUX1.1 pro 104위 871 | GPT Image 2.6 Sunburst(max) 1위 1265(Azure 미출시) · Nano Banana 3 4위 1215(2026-12-08 출시) · FLUX 3.1 Fast/Quality 8·9위 · Kling Image 4.0 10위 · Nano Banana 2.1 11위 1170 · Seedream 5.5 17위 1132 · Nano Banana Pro 22위 1115 · Recraft V4.1 Utility 44위 · Ideogram 4.0(Quality) 45위 |
| **AA-Image-Editing v2.1**(2026-12-09 조회) [32] | **MAI-2.7 1위 1217** · 2.5 Sunburst(max) 4위 1205 · 2.5 Flare(max) 6위 1189 · MAI-2.7-Flash 8위 1179 · MAI-2.6 13위 · gpt-image-2 16위 1144 · 1.5 26위 · FLUX.2 pro 58위 1008 · flex 64위 995 · Kontext pro 80위 907 | 2.6 Sunburst/Flare(max) 2·3위 · Nano Banana 3 5위 1189 · Kling Image 4.0 7위 · Seedream 5.5 11위 1157 · Nano Banana 2.1 14위 · Nano Banana Pro 28위 · Ideogram 4.6 35위 |
| **Arena Text-to-Image**(페이지 표기 2026-12-08, 누적 7,281,712표) [34] | **2.5 Sunburst 1위 1429** · 2.5 Flare 3위 1399 · gpt-image-2(Medium) 4위 1381 · MAI-2.7 5위 1377 · MAI-2.6 8위 1329 · Kontext pro 71위 · FLUX1.1 pro 80위 · FLUX.2는 순위 미표시 | 2.6 Sunburst(Medium) 2위 1415 · 2.6 Flare 6위 · Nano Banana 3 7위 1356 · Nano Banana 2.1 10위 · Seedream 5.5 12위 1296 · Nano Banana Pro 23위 · Ideogram 3.0 74위 · Recraft V3 79위 |
| **Arena Image Edit**(2026-12-08) [35] | **2.5 Sunburst 1위 1518** · 2.5 Flare 2위 1485 · MAI-2.7 5위 1474 · gpt-image-2(Medium) 6위 1461 · MAI-2.6 9위 · Kontext pro 59위 | 2.6 Sunburst(Medium) 3위 1481 · Nano Banana 3 4위 1480 · Seedream 5.5 11위 · Nano Banana 2.1 12위 · Nano Banana Pro 21위 |
| MS 발표(2026-11-17) [16] | AA-Image-Editing v2.1(2026-11-16 기준) MAI-2.7 1위, 1,215 Elo(5,478표). GPT Image 2.6 Sunburst(max)보다 4점 높다 | – |
| **한글 렌더링**(IOV Labs, 2026-05-29 스냅샷. fal.ai 경유, 한글 14문구, GPT-4o OCR, CER) [36] | gpt-image-2 CER 0.038(12/13) · gpt-image-1.5 0.083(12/14) · flux-2-flash 0.145(9/14. FLUX.2 pro/flex 아님) | recraft-v4-pro·seedream-5·nano-banana-pro 0.000(14/14) · ideogram-v3 0.302(5/14) · imagen-4 1.332(0/14) |

- 측정 조건이 다르다. AA는 GPT 계열을 quality=max(2.5·2.6) 또는 high(2)로, 장당 $0.21 기준으로 측정했다. Arena의 2.6은 Medium 기준이다. Midjourney와 Adobe Firefly는 두 리더보드 모두에 없다 [31][34].
- 한국어를 공식 언급한 모델은 gpt-image-2뿐이다 [15]. MAI 2.5·2.6은 언어 표기가 `en`이다 [4]. FLUX.2는 "다국어 프롬프트 수용"만 밝혔고, 렌더링 언어는 명시하지 않았다 [38]. 연합뉴스 실사용 비교(2026-04-25)는 챗GPT 이미지 2.0의 한글이 나노바나나2보다 자연스럽다고 평가했다(정성 평가, 검색 요약) [37]. **gpt-image-2.5와 MAI-2.7의 한글 실측은 공개된 것이 없다.**

---

## 3) 데모별 추천 모델

| 데모(카탈로그 ID) | 주 모델 | 대안 | 핵심 파라미터 | 주의 |
|---|---|---|---|---|
| 상품 누끼 (A01·B01) | BiRefNet(MIT) 자체 호스팅. 픽셀을 보존하는 분할(추정 구성) | gpt-image-2.5-flare `edits` + `background=transparent`. MAI-2.7 `background:"transparent"` | `output_format=png`. `quality=medium` | 생성형 누끼는 로고·글자가 다시 그려질 수 있다(추정). RMBG-2.0은 비상업 라이선스 |
| 라이프스타일·연출컷 (A01) | gpt-image-2.5-sunburst `edits` | MAI-2.7 `edits`(참조 ≤5장, 약 $0.035/장). KC가 필수면 FLUX.2-pro(≤8장) | 상품컷과 무드 레퍼런스를 함께 입력(≤16장). `size=1536x1024`, `quality=high` | 2–12 RPM이므로 결과를 미리 캐시한다. FLUX는 2027-01-20 퇴역 예정 |
| 시즌 변형 | gpt-image-2.5-sunburst `edits` + `mask`(배경만) | `markup` 가이드. MAI-2.7 | mask: 알파 0인 영역이 편집 대상, PNG, 원본과 같은 크기, <4MB, 첫 이미지에 적용 | `mask`와 `markup`은 함께 쓸 수 없다 |
| 컬러웨이 변형 | gpt-image-2.5-sunburst `edits` + `mask`/`markup` + 색상 지시 | FLUX.2-pro/flex(프롬프트에 hex 코드. flex는 `guidance` 조정) | `n` ≤10 | hex 정확도를 공식 주장한 것은 FLUX뿐(BFL). 퇴역 일정에 유의 |
| 한글 배너·POP·전단 (A01·A06) | **gpt-image-2**(한국어 공식 언급, CER 0.038) | 2.5-sunburst(병행 실측). 폴백: 글자 없는 배경 + HTML/SVG 한글 오버레이 | `quality=high`. 짧은 문구. `size=1024x1536` 등 | 가격·할인율은 오버레이로 넣는다. OCR로 검수한다. MAI 프롬프트는 영어로 번역한다 |
| 광고 소재 대량 변형 (G04) | gpt-image-2.5-flare | MAI-2.7-Flash(약 $0.01/장), FLUX.2-pro($0.03/MP, KC) | `quality=low` 또는 `medium`(1024² 기준 $0.006 / $0.013, 추정). `n=10`. `output_format=jpeg` | flare는 2–12 RPM, FLUX.2-pro는 15–100 RPM이다. 쿼터 증설을 신청한다 |
| 패키지 목업 (G03) | gpt-image-2.5-sunburst | MAI-2.7(포장 텍스트 개선 주장), FLUX.2-flex | `background=transparent`. `size` 최대 3840 | SVG·GIF는 2.6 기능이라 Azure에서 미확인 |
| 가상 피팅 (C03) | gpt-image-2.5-sunburst `edits` | MAI-2.7(≤5장), FLUX.2-flex(≤10장) | 인물 1장 + 의류 N장. `input_fidelity`는 **생략**. `quality=high` | 전용 VTO API가 없다. 핏·사이즈는 보장되지 않는다. 사실적 미성년 이미지는 차단된다. 동의를 받고 고지한다 |
| 모델·마네킹 교체 | gpt-image-2.5-sunburst `edits` + `mask`(인물 영역) | MAI-2.7 | 의류컷을 첫 장에 넣는다 | 초상권. 공정위 '가상인물' 표시 의무(02 보고서) |
| 이미지 번역 (A06) | gpt-image-2 `edits` + `mask`(텍스트 영역) | 2.5-sunburst. 폴백은 OCR + Translator + 오버레이 | 목표 문자열을 프롬프트에 그대로 명시 | 언어별로 실측해야 한다 |
| 화질 개선·업스케일 | Real-ESRGAN(BSD-3) 또는 SwinIR(Apache-2.0) 자체 호스팅 | gpt-image-2.5 `edits`로 `size` 최대 3840×2160 재생성. FLUX.2 최대 4MP | – | 관리형 업스케일러가 없다(미확인). 생성형 업스케일은 세부가 바뀔 수 있다 |
| 이미지→3D (B04) | TRELLIS.2-4B(Azure GPU VM/AKS) | TRELLIS v1 | 512³(H100 약 3초)–1536³(약 60초). GLB 텍스처 4096 | nvdiffrast·nvdiffrec은 연구·평가 용도로만 허가. 상용 전환 전에 라이선스를 검토한다 |

---

## 4) 구현용 API 메모

- **gpt-image Images API** [1][2][3]
  - 생성: `POST https://{res}.openai.azure.com/openai/v1/images/generations?api-version=preview`(JSON).
  - 편집: `POST .../openai/v1/images/edits`(multipart `image[]` 최대 16장, JSON 참조도 가능). 배포 경로형 `.../openai/deployments/{dep}/images/edits?api-version=2025-04-01`도 문서에 있다.
  - 주요 파라미터: `model`=배포명. `size`="WxH". `quality`. `n`(1–10). `output_format`(png·jpeg). `output_compression`(0–100). `background`. `stream`+`partial_images`(0–3, 이벤트 `image_generation.partial_image`, OpenAI 기준 부분 이미지 1장당 출력 100토큰 추가). `moderation`. `mask`. `markup`(2.5). `input_fidelity`(1.5·1-mini만). `safety_identifier`(`user` 대체).
  - 응답: `b64_json`과 `usage`.
  - 오류: `contentFilter`, 429.
  - 문서 간 불일치: WebP 출력(how-to는 미지원, REST와 카드는 지원), 프롬프트 최대 길이(모델 표 4,000자, REST 32,000자).
- **Responses API `image_generation`** [8]
  - `tools=[{"type":"image_generation"}]`. 헤더 `x-ms-oai-image-generation-deployment`로 이미지 배포를 지정한다.
  - 지원 이미지 모델: 1·1-mini·1.5·2.5-flare·2.5-sunburst. gpt-image-2는 목록에 없다.
  - Azure에서는 **스트리밍과 멀티턴 편집을 지원하지 않는다**.
- **Agent Service 이미지 생성 도구**(preview, 2026-12-08) [9]
  - `ImageGenTool(model, quality, size)`. 오케스트레이터 모델과 이미지 모델 배포가 같은 프로젝트에 있어야 한다.
  - 편집·마스크·부분 이미지 스트리밍은 Images API를 직접 호출하라고 권고한다.
- **FLUX(BFL 경로)** [10][38]
  - `POST https://{res}.api.cognitive.microsoft.com/providers/blackforestlabs/v1/{flux-2-pro|flux-2-flex|flux-kontext-pro|flux-pro-1.1}?api-version=preview`. 모델 ID와 경로 이름이 다르다.
  - 파라미터: `model`, `prompt`, `width`/`height`(≥64), `seed`, `output_format`, `safety_tolerance`, `input_image`~`input_image_8`(base64), flex 전용 `guidance`·`steps`.
  - OpenAI 호환 경로(Kontext·1.1만): `https://{res}.services.ai.azure.com/openai/v1/images/generations|edits?api-version=preview`.
  - BFL 네이티브 API는 비동기(`polling_url`, 서명 URL 10분)이고, pro·max는 프롬프트 업샘플링이 기본이다(`disable_pup`).
- **MAI** [11]
  - 생성: `POST https://{res}.services.ai.azure.com/mai/v1/images/generations`(JSON: `model`, `prompt`, `width`, `height`, `background`).
  - 편집: `.../mai/v1/images/edits`(multipart, `image` 필드 반복 ≤5).
  - `auto_aspect_ratio`와 `web_grounding`은 2.6 전용이다.
  - 배포 예: `az cognitiveservices account deployment create --model-name "MAI-Image-2.7" --model-format Microsoft --model-version 2026-11-02 --sku-name GlobalStandard`.
- **인증**: api-key 또는 Entra. scope는 FLUX·MAI가 `https://cognitiveservices.azure.com/.default`, OpenAI v1 예제가 `https://ai.azure.com/.default`다 [1][10][11].
- **리전 설계** [5]
  - gpt-image는 KC 리소스에 배포할 수 없다. eastus2·westus3·swedencentral·polandcentral·uaenorth 중 한 곳에 별도 리소스를 만든다.
  - FLUX는 KC 리소스에 배포할 수 있다(Global Standard라 처리는 전 세계).
  - MAI-2.6의 APAC 리전은 southindia뿐이다.

---

## 5) 미확인 항목

- gpt-image-2.6의 Azure 출시 여부와 시점. REST enum, 가격 미터, OpenAI 문서에는 있지만 카탈로그에는 없다.
- gpt-image-2.5 관련
  - 한글 렌더링 정확도(공식 언급도 실측도 없다)
  - 편집 시 입력 이미지 토큰 수
  - Sunburst와 Flare의 장당 토큰 차이
  - Azure에서 `moderation`·`complexity`의 동작
  - C2PA 부착 여부의 명시
- gpt-image-2
  - Data Zone 배포 가능 여부: 쿼터·미터에는 있고 리전표(2026-10-19)에는 없다.
  - Global Batch: 미터만 있다.
- 리전표와 가격 미터의 불일치: KC 리전에도 gpt-image 가격 미터가 있지만 배포는 안 된다. 미터가 있다고 가용한 것은 아니다.
- MAI-Image-2.7·Flash의 리전, 쿼터, 최대 해상도, 지원 언어, 지연, C2PA.
- FLUX
  - 2027-01 퇴역 이후 후속 모델(FLUX.2 max, FLUX 3 등)의 등재 여부
  - C2PA, Azure 경로 지연, FLUX.2 pro/flex의 한글 렌더링
- Stability AI의 Azure 단가, 리전, 현재 배포 가능 여부. Bria 카드 내용. TRELLIS.2의 Foundry 등재 여부.
- CCC: MAI·FLUX가 적용 대상인지. Product Terms 정의상으로는 대상 밖으로 읽히므로 MS 확인이 필요하다.
- 생성형 누끼·업스케일의 상품 디테일 보존 정도(실측 필요).
- 문서 간 상태 표기가 엇갈린다: gpt-image-1.5·1-mini(제한 액세스 vs GA), FLUX.2(Preview vs GA), MAI-2.6(Preview vs GA).
- Arena 수치는 웹 요약 도구로 두 번 대조했다. 페이지 원문을 직접 내려받지는 못했다(403).

---

## 출처

1. How to Use Image Generation Models from OpenAI — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e
2. Images – Create an image (REST) — Microsoft Learn — 2026-11-13 갱신 — https://learn.microsoft.com/en-us/azure/foundry/reference/rest/images-create-image
3. Images – Create an image edit (REST) — Microsoft Learn — 2026-11-13 갱신 — https://learn.microsoft.com/en-us/azure/foundry/reference/rest/images-create-image-edit-multipart-images-create-image-edit-json
4. Foundry Models sold by Azure — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure
5. Region availability for Foundry Models sold by Azure — Microsoft Learn — 2026-10-19 갱신 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability
6. Model retirement schedule — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule
7. Azure OpenAI quotas and limits (Quota tiers) — Microsoft Learn — 메타 2026-08-20(2.5 행 포함) — https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits
8. Responses API how-to (Image generation) — Microsoft Learn — 2026-12-09 조회 — https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/responses
9. Use the image generation tool (preview) — Microsoft Learn — 2026-12-08 갱신 — https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/image-generation
10. Deploy and use FLUX models in Microsoft Foundry — Microsoft Learn — 2026-11-24 갱신(본문 2026-07-24) — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-flux
11. Deploy and use MAI image models (preview) — Microsoft Learn — 2026-11-24 갱신(본문 2026-09-21) — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-mai-image
12. Azure Retail Prices API (serviceName 'Foundry Models', eastus2·koreacentral) — Microsoft — 2026-12-09 조회 — https://prices.azure.com/api/retail/prices
13. Image generation guide (GPT-Image-2.6/2.5, 비용 계산기 공식) — OpenAI API Docs — 2026-12-09 조회 — https://developers.openai.com/api/docs/guides/image-generation
14. Create multimodal applications with OpenAI models in Microsoft Foundry — Microsoft Community Hub — 2026-09-10(09-15 갱신) — https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/create-multimodal-applications-with-openai-models-in-microsoft-foundry/4543593
15. Introducing OpenAI's GPT-image-2 in Microsoft Foundry — Microsoft Community Hub — 2026-04-21(05-04 갱신) — https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-openais-gpt-image-2-in-microsoft-foundry/4500571
16. MAI Image 2.7: Frontier quality at a fraction of the cost — Microsoft AI — 2026-11-17 — https://microsoft.ai/news/introducing-mai-image-2-7/
17. Foundry 모델 카탈로그 카드: gpt-image-2.5-sunburst(GA, 2026-09-08), gpt-image-2.6-sunburst(No Data Available), MAI-Image-2.7(Preview, 2026-11-02) — 2026-12-09 조회 — https://ai.azure.com/catalog/models/gpt-image-2.5-sunburst · https://ai.azure.com/catalog/models/gpt-image-2.6-sunburst · https://ai.azure.com/catalog/models/MAI-Image-2.7
18. Fal models on Microsoft Foundry (preview) — Microsoft Learn — 2026-11-07 갱신 — https://learn.microsoft.com/en-us/azure/foundry/how-to/fal-ai-models/enable-fal-models
19. Foundry Models from partners and community — Microsoft Learn — 2026-11-24 갱신 — https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-from-partners
20. Azure Marketplace catalog API (publisherId 'stabilityai': SD3.5L·Core·Ultra, isStopSell=false) — 2026-12-09 조회 — https://catalogapi.azure.com/offers?api-version=2018-08-01-beta&$filter=publisherId%20eq%20'stabilityai'
21. Introducing Stability AI Generative Visual Models to Azure AI Foundry — Microsoft Community Hub — 2025-02-12 — https://techcommunity.microsoft.com/blog/machinelearningblog/introducing-stability-ai-generative-visual-models-to-azure-ai-foundry/4377271
22. Foundry Models (제품 페이지, Bria·Stability·BFL 파트너 표기) — Microsoft Azure — 2026-12-09 조회 — https://azure.microsoft.com/en-us/products/ai-foundry/models/
23. Azure/azureml-assets (assets/models/system) — GitHub — 2026-12-09 조회 — https://github.com/Azure/azureml-assets/tree/main/assets/models/system
24. Remove the background in images (retired) — Microsoft Learn — 2026-10-19 갱신 — https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/how-to/background-removal
25. microsoft/TRELLIS.2 README(MIT), HF TRELLIS.2-4B(2025-12-01 생성) — GitHub/Hugging Face — 2026-12-09 조회 — https://github.com/microsoft/TRELLIS.2
26. nvdiffrast LICENSE(NVIDIA Source Code License, §3.3 비상업), nvdiffrec LICENSE — GitHub — 2026-12-09 조회 — https://github.com/NVlabs/nvdiffrast/blob/main/LICENSE.txt
27. TRELLIS — Microsoft Foundry Labs — 2026-12-09 조회 — https://labs.ai.azure.com/innovations/trellis/
28. Content Credentials (classic) — Microsoft Learn — 2026-11-24 갱신(본문 2026-02-27) — https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/content-credentials
29. Customer Copyright Commitment Required Mitigations — Microsoft Learn — 2026-07-13 갱신 — https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/customer-copyright-commitment
30. Microsoft Product Terms Glossary("Covered Product") — Microsoft — 2026-12-09 조회 — https://www.microsoft.com/licensing/terms/product/Glossary/all
31. AA-Image-T2I v2.1 leaderboard — Artificial Analysis — 2026-12-09 조회 — https://artificialanalysis.ai/image/leaderboard/text-to-image
32. AA-Image-Editing v2.1 leaderboard — Artificial Analysis — 2026-12-09 조회 — https://artificialanalysis.ai/image/leaderboard/editing
33. Image Model Comparisons(생성 시간, 최근 3일 중앙값) — Artificial Analysis — 2026-12-09 조회 — https://artificialanalysis.ai/text-to-image
34. Text-to-Image leaderboard — Arena(arena.ai, 구 LMArena) — 페이지 표기 2026-12-08 — https://arena.ai/leaderboard/text-to-image
35. Image Edit leaderboard — Arena — 페이지 표기 2026-12-08 — https://arena.ai/leaderboard/image-edit
36. Korean Text Rendering in Text-to-Image Models (Han Kim, IOV Labs) — 스냅샷 2026-05-29 — https://labs.iovstudio.kr/papers/korean-text-rendering-bench.pdf
37. [실제 써보니] 챗GPT 이미지 2.0, 한글 표현 '확 달라졌다' — 연합뉴스 — 2026-04-25(검색 요약 기준) — https://www.yna.co.kr/view/AKR20260425046100017
38. BFL docs: FLUX.2 overview, FLUX.2 [pro] API reference, Multi-Language Prompting — Black Forest Labs — 2026-12-09 조회 — https://docs.bfl.ai/flux_2/flux2_overview · https://docs.bfl.ml/guides/usecases_t2i_multi_language.md
39. What's new in Microsoft Foundry, October 2026 — Microsoft Foundry Blog — 2026-10 — https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-october-2026/
40. 라이선스 확인(GitHub/HF API): BiRefNet MIT, Real-ESRGAN BSD-3-Clause, SwinIR Apache-2.0, SAM2 Apache-2.0, FLUX.2-klein-4B Apache-2.0, FLUX.2-dev other, Qwen-Image-Edit-2511 Apache-2.0, RMBG-2.0 other(gated) — 2026-12-09 조회 — https://github.com/ZhengPeng7/BiRefNet · https://github.com/xinntao/Real-ESRGAN · https://huggingface.co/briaai/RMBG-2.0
