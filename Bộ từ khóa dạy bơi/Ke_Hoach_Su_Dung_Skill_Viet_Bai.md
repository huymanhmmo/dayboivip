# Kế Hoạch Sử Dụng Bộ Skill SEO Để Sản Xuất 137 Cụm Bài Viết — dayboi.vip

> **Mục tiêu:** Quy chuẩn hóa quy trình phối hợp **4 skill nội bộ vừa nâng cấp** (`dayboi-content-writer` v4.0.0, `local-recruitment-research` v2.0.0, `location-research` v2.0.0, `git-push`) cùng **hệ sinh thái skill SEO cài sẵn** (`seo-content-brief`, `content-strategy`, `programmatic-seo`, `seo-content`, `ai-seo`, `seo-geo`, `seo-local`, `seo-schema`, `seo-images`, `seo-technical`, `seo-drift`, `seo-google`, `seo-bing`) để triển khai toàn bộ **137 cụm bài (586 từ khóa, tổng volume 7,220/tháng)** từ [Ke_Hoach_Viet_Bai_SEO.md](file:///d:/04_dayboivip/Bộ%20từ%20khóa%20dạy%20bơi/Ke_Hoach_Viet_Bai_SEO.md) và [Bo_Tu_Khoa_Gom_Nhom.md](file:///d:/04_dayboivip/Bộ%20từ%20khóa%20dạy%20bơi/Bo_Tu_Khoa_Gom_Nhom.md).

---

## 1. Bản Đồ Phân Loại 137 Cụm Bài & Ma Trận Phối Hợp Skill

Dựa trên phân tích cấu trúc thực tế của `dayboi-web` và [Ke_Hoach_Viet_Bai_SEO.md](file:///d:/04_dayboivip/Bộ%20từ%20khóa%20dạy%20bơi/Ke_Hoach_Viet_Bai_SEO.md), 137 cụm bài được chia thành **4 nhóm quy trình (Workflow Track)** khác nhau thay vì dùng chung một khuôn mẫu:

| Track | Mã Cụm | Số Bài | Số Từ Khóa | Tổng Vol | Kiến Trúc Đích Trong `dayboi-web` | Chuỗi Skill Chính (Core Pipeline) |
| --- | --- | --- | --- | --- | --- | --- |
| **Track A** — Review Bể Bơi | `NEW-POOL-*` | 87 | 308 | 3,510 | **2 nhánh xử lý** (xem Mục 2A):<br>• *Nhánh A1 (đã có trong `routes.json`)*: Nâng cấp `/dia-diem-hoc-boi/[venue]/` hoặc chuyển `detailHref` sang bài Spoke `.astro`<br>• *Nhánh A2 (chưa có trong `routes.json`)*: Bài Spoke `.astro` + đăng ký `blogPosts.js` + `locationResearch`/`communePoolsData.js` | `location-research` (v2.0) + `local-recruitment-research` (v2.0) → `dayboi-content-writer` (v4.0, Spoke 1.500–2.500 từ) → `seo-local` + `seo-schema` + `seo-images` → `seo-content` → `git-push` |
| **Track B** — Trang Quận / Khu Vực | `NEW-HCM-*` (7), `NEW-BD-*` (2) | 9 | 47 | 950 | Hệ thống danh bạ `[location]/[area].astro` (`hcmAreaProfiles` trong `locationAreas.js` & `locationResearchHcm.js` / `communePoolsData.js`) | `programmatic-seo` + `local-recruitment-research` (v2.0) + `location-research` (v2.0) → `seo-local` → `seo-technical` → `git-push` |
| **Track C** — Hub Đối Tượng Theo TP & Tỉnh Lẻ | `NEW-LOC-*` | 8 | 60 | 1,000 | Trang Pillar/Landing `.astro` (`BlogLayout.astro`) + `blogPosts.js` (liên kết chéo Hub Tỉnh/TP & Hub Đối tượng toàn quốc) | `content-strategy` + `seo-content-brief` → `dayboi-content-writer` (v4.0, Pillar 3.000–4.500 từ / Spoke mở rộng) → `ai-seo` + `seo-geo` + `seo-schema` → `seo-content` → `git-push` |
| **Track D** — Chuyên Đề, Lộ Trình, FAQ & Quy Định | `NEW-TOPIC-*` | 33 | 171 | 1,760 | Bài Spoke/Pillar `.astro` (`BlogLayout.astro`) + `blogPosts.js` | `seo-content-brief` → `dayboi-content-writer` (v4.0, Pillar hoặc Spoke theo độ rộng intent) → `seo-geo` + `ai-seo` → `seo-schema` → `seo-content` → `git-push` |
| **Tổng cộng** | | **137** | **586** | **7,220** | | |

---

## 2. Quy Trình Chuẩn Cho Từng Track (SOP Tích Hợp Skill)

### Track A: Bài Review & Lớp Học Tại Từng Bể Bơi (`NEW-POOL-*` — 87 bài)

> [!IMPORTANT]
> **Kiểm tra chống tự ăn thịt (Pre-flight Check trước khi viết mọi bài `NEW-POOL-*`):**
> Hệ thống `dayboi-web/src/data/venues/routes.json` hiện đã có **418 venue**. Nhiều bể trong danh sách cần viết (ví dụ: *Hồ bơi Phú Thọ, Hồ bơi Rạch Miễu, Hapulico, ĐH Bách Khoa HN, Kỳ Đồng, Linh Đàm, Yết Kiêu, Mỹ Đình, Lê Thị Riêng, Lam Sơn, Bà Rịa, HV An Ninh C500, Đặng Tiến Đông, Làng Hoa, Nghĩa Tân, Cung VHLĐ, Tôn Thất Thuyết, Tô Ký...*) **đã có URL tự sinh tại `/dia-diem-hoc-boi/<slug>/` (`indexable: true`)**. Tuyệt đối không tạo thêm URL thứ 2 chạy song song cùng intent.

1. **Bước 0 — Kiểm tra `routes.json` & chọn nhánh:**
   * **Nhánh A1 (Bể ĐÃ CÓ trong `routes.json`):** `buildVenueDetail.ts` hiện render nội dung bán-tự-động (ảnh minh họa chung, ghi chú *"Chưa có bảng giá hiện hành..."*). Khi nâng cấp cụm này:
     * Dùng `location-research` v2.0 cập nhật đủ `venueContact`, `instructors`, `nicheAttributes`, `realFeedback`, `commonIssues` vào `locationResearch*.js` / `communePoolsData.js`.
     * Nếu nâng cấp lên bài Spoke chuyên sâu `.astro` (hoặc gán `detailHref` trong record gốc tại `locationResearch*.js`), đồng bộ `routes.json` / `venues/catalog.js` để chỉ giữ **1 URL chính được index (`indexable: true`)**, tránh trùng lặp `/dia-diem-hoc-boi/...` và `/hoc-boi-.../`.
   * **Nhánh A2 (Bể CHƯA CÓ trong `routes.json`, VD: `NEW-POOL-KTQS`, `NEW-POOL-QHH`, `NEW-POOL-HVTC`, `NEW-POOL-DHTL`):**
     * Chạy đầy đủ pipeline để xuất bản bài Spoke `.astro` mới tại root (hoặc đăng ký vào hệ thống `/dia-diem-hoc-boi/` nếu đồng nhất cấu trúc), kèm đăng ký vào `blogPosts.js` và bổ sung dữ liệu vào `locationResearch*.js` / `communePoolsData.js`.
2. **Bước 1 — Nghiên cứu thực địa & đa nguồn (`location-research` v2.0 + `local-recruitment-research` v2.0):**
   * Chuẩn hóa **Địa chỉ mới (Địa chỉ cũ trước sáp nhập)** + mốc nhận diện gần bể.
   * Thu thập **2–4 đầu mối HLV/Trung tâm** tách bạch rõ với **SĐT Ban quản lý / Quầy vé**. Bắt buộc lấy `exactSourceUrl` là URL bài viết cụ thể (không lấy URL trang chủ).
   * Điền đủ trường **Agentic Completeness** (`nicheAttributes`: nước ấm/bốn mùa, mái che, độ sâu hồ trẻ em, tuổi nhận học viên, bãi gửi xe) và **Unique Expertise** (`realFeedback`, `commonIssues`).
3. **Bước 2 — Sưu tầm & kiểm duyệt ảnh/video (`local-recruitment-research` Bước 4 + `seo-images`):**
   * Lưu **tối thiểu 5 ảnh thật** vào `dayboi-web/public/images/locations/{khu-vuc}/{ten-be}/` (kebab-case, >5KB, kiểm tra bằng `read_file` để loại ảnh dính SĐT môi giới/watermark).
   * Áp dụng **Video-First**: ưu tiên nhúng 1 video review bể/hướng dẫn thực tế + khai báo `VideoObject` schema.
4. **Bước 3 — Viết bài Spoke `.astro` (`dayboi-content-writer` v4.0.0):**
   * Độ dài **1.500 – 2.500 từ**, chia **6–10 phân đoạn `<h2>`/`<h3>` dạng câu hỏi nối tiếp** (giờ mở cửa, giá vé lượt/tháng, độ sâu, nước ấm/mái che, chỗ gửi xe, học phí kèm 1-1/nhóm).
   * Áp dụng **Inverted Pyramid** (trả lời thẳng 40–60 từ dưới `<h1>` và mỗi `<h2>`), bảng HTML thuần `<table>` (không inline CSS), thẻ `<strong>` (cấm Markdown `**`).
   * Áp dụng **Messy Middle**: Emotional Priming + Reduce Friction + khối **"Chọn nhanh theo nhu cầu"** (nhóm tiết kiệm / kèm 1-1 sợ nước / trẻ nhỏ).
   * Gắn **tối thiểu 5 internal links**: về trang Hub Thành phố (`/hoc-boi-ha-noi/` hoặc `/hoc-boi-tphcm/`), Hub Quận, `/bang-gia/`, `/khoa-hoc-boi/`, và các bể lân cận.
5. **Bước 4 — Schema & Kiểm toán (`seo-local` + `seo-schema` + `seo-content`):**
   * Khai báo `Article` (`author`: `Person` HLV phụ trách hoặc Nguyễn Huy Mạnh) + `BreadcrumbList` + `LocalBusiness`/`SportsActivityLocation` (nếu có NAP đầy đủ) + `VideoObject` (nếu có video) + `FAQPage` (hỗ trợ AI parsing).
   * Chạy kiểm tra nội dung với `seo-content` (xóa AI-typical phrasing, ký tự Unicode ẩn, kiểm tra Who/How/Why).

---

### Track B: Trang Danh Bạ Quận / Khu Vực (`NEW-HCM-*` & `NEW-BD-*` — 9 cụm)

> [!NOTE]
> **Hiện trạng codebase đã kiểm chứng:**
> Trong `dayboi-web/src/data/locationResearchHcm.js` đã có dữ liệu sơ bộ cho `quan-5`, `quan-7`, `quan-8`, `quan-11`, `binh-duong`, nhưng `dayboi-web/src/data/locationAreas.js` (`hcmAreaProfiles`) hiện chưa khai báo `quan-5`, `quan-6`, `quan-7`, `quan-8`, `quan-9`, `quan-11`, `tan-phu` nên các trang `/hoc-boi-tphcm/quan-7/`... chưa được xuất bản qua `[location]/[area].astro`. Ngoài ra `passesQualityGate` yêu cầu **mỗi quận phải có ≥ 2 bể bơi**, mỗi bể đủ `venueContact.exactSourceUrl` + `instructors.length > 0` với `exactSourceUrl` hợp lệ (`https://`, không phải trang chủ, không phải `dayboi.vip`).

1. **Bước 1 — Kiến trúc pSEO chống thin content (`programmatic-seo` + `seo-local`):**
   * Không viết bài blog rời cho từ khóa cấp quận (`học bơi quận 7`, `học bơi tân phú`...); dùng đúng kiến trúc `[location]/[area].astro` để xuất bản tại `/hoc-boi-tphcm/{quan-slug}/`.
   * Thiết kế nội dung độc bản cho từng `areaProfile`: `nearbyAreas`, `relatedSlugs`, `audienceFocus`, `localAdvice` (giải quyết Paradox of Choice theo đặc thù từng quận).
2. **Bước 2 — Làm giàu dữ liệu đạt `passesQualityGate` (`location-research` v2.0 + `local-recruitment-research` v2.0):**
   * Khảo sát tối thiểu **3–5 bể bơi thật mỗi quận** (đủ 4 lớp: công cộng, dịch vụ tư nhân, chung cư nội khu, bể trường học), đủ trường `nicheAttributes`, `realFeedback`, `commonIssues`.
   * Với cụm Bình Dương cũ (`NEW-BD-DIAN` — Dĩ An & Làng Đại Học; `NEW-BD-TANUYEN` — Tân Uyên): kiểm tra slug phường/xã tương ứng trong `dayboi-web/src/data/geo/communes/` + `communePoolsData.js` và `communePracticalNotes` (`area.ts`), cập nhật `laiThieuPools` / `communePoolsData.js` đúng địa giới mới–cũ.
3. **Bước 3 — Kiểm toán danh bạ (`npm run audit:locations` + `seo-technical`):**
   * Xác nhận trang quận xuất bản không dính `noindex`, internal links liên quận (`relatedSlugs`) thông suốt, trỏ về các bài review bể bơi chi tiết trong quận (Track A).

---

### Track C: Trang Hub Đối Tượng Theo Thành Phố & Tỉnh Lẻ (`NEW-LOC-*` — 8 cụm)

Áp dụng cho 4 cụm Tier 1 (`NEW-LOC-HN-NGUOILON`, `NEW-LOC-HCM-NGUOILON`, `NEW-LOC-HN-TREEM`, `NEW-LOC-HN-GIARE`), 2 cụm Tier 2 (`NEW-LOC-HCM-TREEM`, `NEW-LOC-HCM-GIARE`) và 2 cụm Tier 4 tỉnh lẻ (`NEW-LOC-NINHTHUAN`, `NEW-LOC-CUALO`).

1. **Bước 1 — Phân ranh giới tránh Cannibalization (`content-strategy` + `seo-content-brief`):**
   * Đối chiếu nội dung đã có của `/hoc-boi-nguoi-lon/`, `/hoc-boi-tre-em/`, `/hoc-boi-gia-re/`, `/hoc-boi-ha-noi/`, `/hoc-boi-tphcm/`.
   * Bài `NEW-LOC-*` **không viết lại lý thuyết chung toàn quốc**, mà tập trung **chọn bể theo quận tại Hà Nội/TP.HCM cho đúng đối tượng đó** (VD: bể nước ấm & ít đông cho người lớn sợ nước tại HN; bể nông 0.6–0.9m cho trẻ em; nhóm bể vé rẻ 25–45k & học phí tiết kiệm).
   * Với 2 cụm tỉnh lẻ (`NEW-LOC-NINHTHUAN`, `NEW-LOC-CUALO`): kiểm tra dữ liệu tỉnh trong `locationResearch` / `locations.js` trước để ghép vào hub tỉnh hiện hữu nếu đã có, hoặc tạo trang địa phương khi có lớp tuyển sinh thật.
2. **Bước 2 — Soạn thảo (`dayboi-content-writer` v4.0.0 — Pillar 3.000–4.500 từ cho 4 bài HN/HCM trọng điểm):**
   * Bảng ma trận **"Chọn nhanh theo khu vực & nhu cầu"** (Quận trung tâm / Phía Tây / Phía Nam / Bể bốn mùa / Kèm 1-1 vs Nhóm).
   * Case study thực tế học viên tại Hà Nội & TP.HCM.
   * Follow-up questions (học phí gồm vé chưa, có lớp tối sau 18h không, sợ nước 35–50 tuổi bao nhiêu buổi biết bơi).
3. **Bước 3 — Tối ưu trích dẫn AI & Schema (`ai-seo` + `seo-geo` + `seo-schema` + `seo-content`):**
   * Front-load câu trả lời tổng hợp bảng giá & tiêu chí chọn bể ngay 30% đầu trang để tối ưu tỷ lệ trích dẫn AI Overviews / ChatGPT / Gemini.

---

### Track D: Bài Chuyên Đề, Lộ Trình, FAQ & Quy Định (`NEW-TOPIC-*` — 33 cụm)

1. **Bước 1 — Phân tích SERP Gap & Intent (`seo-content-brief`):**
   * Phân loại rõ độ dài:
     * **Pillar (3.000–4.500 từ):** `NEW-TOPIC-BE-4-5-TUOI`, `NEW-TOPIC-BAO-LAU`, `NEW-TOPIC-BE-2-3-TUOI`, `NEW-TOPIC-TRE-SO-SINH`, `NEW-TOPIC-LOI-ICH`, `NEW-TOPIC-TREN-CAN`.
     * **Spoke (1.500–2.500 từ):** `NEW-TOPIC-MIEN-BOI` (cần mẫu đơn tải/copy sạch + căn cứ y tế minh bạch), `NEW-TOPIC-CUU-HO`, `NEW-TOPIC-MIEN-PHI`, `NEW-TOPIC-CON-GAI`, `NEW-TOPIC-HLV-BOI`, `NEW-TOPIC-TIEU-CHUAN-BE`, các FAQ đơn từ khóa Tier 3–4.
2. **Bước 2 — Sản xuất chuyên môn HLV (`dayboi-content-writer` v4.0.0):**
   * Đưa **Unique Expertise**: cơ học nước, nhịp thở, tâm lý từng độ tuổi, số buổi thực tế tại Swim For Life (thay vì câu trả lời chung chung).
   * Bài kỹ thuật (`NEW-TOPIC-TREN-CAN`, `NEW-TOPIC-BOI-CHO`, `NEW-TOPIC-HOC-NOI`, `NEW-TOPIC-HOC-LAN`, `NEW-TOPIC-KHONG-BIET-BOI`): bắt buộc **Instructional Visuals** (ảnh từng bước) + ưu tiên **Video-First** + `VideoObject` schema.
3. **Bước 3 — Chuẩn hóa GEO & Quality Gate (`seo-geo` + `ai-seo` + `seo-content` + `seo-schema`):**
   * **Lưu ý Schema cập nhật 2026 (từ `seo-schema`):** Google đã ngừng hiển thị FAQ Rich Results trên SERP từ 07/05/2026; vẫn giữ `FAQPage` hoặc `QAPage` để AI Search/LLM bóc tách dễ dàng, nhưng giá trị SERP chính dựa vào `Article` (`BlogPosting`), `BreadcrumbList`, `VideoObject`, `Course`/`Service` (khi hợp lệ) và nội dung Inverted Pyramid.
   * **Quy chuẩn E-E-A-T YMYL cho chủ đề sức khỏe/trẻ sơ sinh/bà bầu/miễn bơi (`NEW-TOPIC-MIEN-BOI`, `NEW-TOPIC-TRE-SO-SINH`, `NEW-TOPIC-BA-BAU`, `NEW-TOPIC-CHIEU-CAO`):** Bắt buộc có tuyên bố miễn trừ trách nhiệm y tế rõ ràng và khuyến nghị tham khảo bác sĩ chuyên khoa đối với bệnh lý tim mạch, hô hấp, da liễu, thai kỳ.

---

## 3. Lộ Trình Triển Khai Theo 4 Tier & 15 Bài Ưu Tiên Tháng 1

### Tier 1 — Tháng 1: 15 Bài Trọng Điểm (167 Từ Khóa | 3,880 Vol/Tháng)

Triển khai theo **4 Wave (Tuần 1 → Tuần 4)** để vừa ra bài nhanh, vừa khóa kín liên kết nội bộ:

| Tuần | Mã Bài | Vol | Track & Trạng Thái Codebase | Combo Skill Áp Dụng | Ghi Chú Kỹ Thuật Đặc Biệt |
| --- | --- | --- | --- | --- | --- |
| **Tuần 1** | `NEW-POOL-KTQS` | 710 | Track A2 (chưa có trong `routes.json`) | `location-research` → `local-recruitment-research` → `dayboi-content-writer` → `seo-local` + `seo-schema` + `seo-content` | Top 1 volume toàn bộ kế hoạch; gom đủ 9 biến thể giá vé tháng, giờ mở cửa |
| **Tuần 1** | `NEW-HCM-Q7` | 370 | Track B (`quan-7` có trong `locationResearchHcm.js`, thiếu ở `hcmAreaProfiles`) | `programmatic-seo` + `location-research` → `local-recruitment-research` → `seo-local` + `seo-technical` | Mở khóa trang `/hoc-boi-tphcm/quan-7/` trước để nhận internal link từ Phú Mỹ Hưng, TDTU (`NEW-POOL-TDT`) |
| **Tuần 1** | `NEW-HCM-TANPHU` | 220 | Track B (`tan-phu` chưa có ở `locationAreas.js`) | `programmatic-seo` + `location-research` → `local-recruitment-research` → `seo-local` + `seo-technical` | Tích hợp cụm hồ bơi Tây Thạnh vào trang Quận Tân Phú |
| **Tuần 1** | `NEW-POOL-PHUTHO` | 330 | **Track A1** (đã có `/dia-diem-hoc-boi/ho-boi-phu-tho-trung-tam-tdtt-phu-tho-tphcm/`) | `location-research` + `local-recruitment-research` → `dayboi-content-writer` → `seo-local` + `seo-schema` | **Kiểm tra chống trùng URL**; nâng cấp nội dung, ảnh thật & lịch học 21 biến thể ngay tại canonical URL duy nhất |
| **Tuần 2** | `NEW-POOL-RACHMIEU` | 220 | **Track A1** (đã có `/dia-diem-hoc-boi/ho-boi-rach-mieu-trung-tam-tdtt-rach-mieu-tphcm/`) | `location-research` + `local-recruitment-research` → `dayboi-content-writer` → `seo-local` + `seo-schema` | Nâng cấp canonical URL duy nhất; phủ đủ 19 từ khóa lịch học, đăng ký |
| **Tuần 2** | `NEW-POOL-QHH` | 220 | Track A2 (chưa có trong `routes.json`) | `location-research` → `local-recruitment-research` → `dayboi-content-writer` → `seo-schema` | Liên kết chặt với Hub `/hoc-boi-hue/` |
| **Tuần 2** | `NEW-POOL-HVTC` | 220 | Track A2 (chưa có trong `routes.json`) | `location-research` → `local-recruitment-research` → `dayboi-content-writer` → `seo-schema` | Nhắm cụm "bể bơi thông minh HVTC", liên kết Hub Bắc Từ Liêm & Hà Nội |
| **Tuần 2** | `NEW-POOL-DHTL` | 170 | Track A2 (chưa có trong `routes.json`) | `location-research` → `local-recruitment-research` → `dayboi-content-writer` → `seo-schema` | Liên kết Hub Đống Đa (`/hoc-boi-ha-noi/dong-da/`) |
| **Tuần 3** | `NEW-LOC-HN-NGUOILON` | 310 | Track C (Pillar mở rộng) | `content-strategy` + `seo-content-brief` → `dayboi-content-writer` (Pillar) → `ai-seo` + `seo-content` | Liên kết chéo `/hoc-boi-nguoi-lon/`, `/hoc-boi-ha-noi/` & bể 4 mùa HN |
| **Tuần 3** | `NEW-LOC-HCM-NGUOILON` | 190 | Track C (Pillar mở rộng) | `content-strategy` + `seo-content-brief` → `dayboi-content-writer` (Pillar) → `ai-seo` + `seo-content` | Liên kết chéo `/hoc-boi-nguoi-lon/`, `/hoc-boi-tphcm/` & các quận HCM |
| **Tuần 3** | `NEW-LOC-HN-TREEM` | 160 | Track C (Pillar mở rộng) | `content-strategy` + `seo-content-brief` → `dayboi-content-writer` (Pillar) → `ai-seo` + `seo-content` | Liên kết `/hoc-boi-tre-em/`, `/tre-may-tuoi-hoc-boi/` & `NEW-TOPIC-BE-4-5-TUOI` |
| **Tuần 3** | `NEW-LOC-HN-GIARE` | 150 | Track C (Spoke mở rộng) | `seo-content-brief` → `dayboi-content-writer` → `ai-seo` + `seo-content` | Tách biệt rõ intent giá rẻ ở Hà Nội với `/hoc-boi-gia-re/` và `/bang-gia/` |
| **Tuần 4** | `NEW-TOPIC-MIEN-BOI` | 240 | Track D (Spoke + Mẫu đơn) | `seo-content-brief` → `dayboi-content-writer` → `seo-geo` + `seo-schema` + `seo-content` | Cung cấp mẫu đơn chuẩn + bảng bệnh được miễn + disclaimer y tế YMYL |
| **Tuần 4** | `NEW-TOPIC-BE-4-5-TUOI` | 200 | Track D (Pillar trẻ nhỏ) | `seo-content-brief` → `dayboi-content-writer` (Pillar) → `seo-geo` + `seo-content` | Khối Paradox of Choice theo độ tuổi & tâm lý bé 4–5 tuổi; Video-First |
| **Tuần 4** | `NEW-TOPIC-BAO-LAU` | 170 | Track D (Pillar giải đáp) | `seo-content-brief` → `dayboi-content-writer` (Pillar) → `ai-seo` + `seo-content` | Bảng số buổi theo độ tuổi/kiểu bơi + case study thực tế từng học viên |

---

### Tier 2 — Tháng 2: 30 Bài Mở Rộng (186 Từ Khóa | 2,410 Vol/Tháng)

* **Nhóm Quận/Khu Vực (Track B — 3 bài):** `NEW-HCM-Q6` (110), `NEW-BD-DIAN` (90 — Làng ĐH & Dĩ An), `NEW-HCM-Q5` (80). Làm trước ở Tuần 1–2 Tháng 2 để làm nền Hub cho các bể trong quận.
* **Nhóm Địa Phương Đối Tượng (Track C — 2 bài):** `NEW-LOC-HCM-TREEM` (110), `NEW-LOC-HCM-GIARE` (80).
* **Nhóm Bể Bơi (Track A — 16 bài):**
  * *Nhánh A1 (đã có trong `routes.json`, cần nâng cấp tại canonical URL):* `NEW-POOL-HAPULICO` (70), `NEW-POOL-BKHN` (60), `NEW-POOL-KYDONG` (60), `NEW-POOL-LINHDAM` (60).
  * *Nhánh A2 (nghiên cứu mới & viết Spoke):* `NEW-POOL-AEON` (110 — gộp rõ cụm Aeon Long Biên/Hà Đông/Tân Phú), `NEW-POOL-1010` (90), `NEW-POOL-VTS` (90), `NEW-POOL-CVNVT` (70), `NEW-POOL-HVQY` (70), `NEW-POOL-TDT` (70), `NEW-POOL-HVCT` (70), `NEW-POOL-20TK` (70), `NEW-POOL-THDV` (60), `NEW-POOL-CIPUTRA` (50), `NEW-POOL-HVCS` (50), `NEW-POOL-HVHC` (50).
* **Nhóm Chuyên Đề & Độ Tuổi (Track D — 9 bài):** `NEW-TOPIC-BE-2-3-TUOI` (140), `NEW-TOPIC-TRE-SO-SINH` (140 — kèm disclaimer y tế), `NEW-TOPIC-LOI-ICH` (100), `NEW-TOPIC-CUU-HO` (90), `NEW-TOPIC-MIEN-PHI` (90), `NEW-TOPIC-CON-GAI` (90), `NEW-TOPIC-TREN-CAN` (80 — bắt buộc Video-First + ảnh kỹ thuật từng bước), `NEW-TOPIC-HLV-BOI` (60), `NEW-TOPIC-TIEU-CHUAN-BE` (50).

---

### Tier 3 — Tháng 3: 48 Bài Chuyên Sâu & Long-Tail FAQ (157 Từ Khóa | 930 Vol/Tháng)

* **Nhóm Quận HCM còn lại (Track B — 3 bài):** `NEW-HCM-Q8` (40), `NEW-HCM-Q11` (20), `NEW-HCM-Q9` (20). Lưu ý đối soát `NEW-HCM-Q8` với `NEW-POOL-HOABINH` (Quận 8) để không trùng từ khóa cấp quận vs tên bể.
* **Nhóm Kỹ Thuật & Nhu Cầu Ngách (Track D — 13 bài):** ưu tiên các bài dễ kéo chuyển đổi khóa học như `NEW-TOPIC-CAP-TOC` (40), `NEW-TOPIC-BUOI-TOI` (40), `NEW-TOPIC-MUA-DONG` (40), `NEW-TOPIC-MUA-HE` (30), `NEW-TOPIC-HOC-NOI` (10), `NEW-TOPIC-KHONG-BIET-BOI` (10), sau đó đến nhóm FAQ (`CHUAN-BI`, `NOI-QUY`, `CO-KHO`, `BOI-CHO`, `CHIEU-CAO`, `DON-HOC-BOI`, `GIAM-CAN`).
* **Nhóm 32 Bể Bơi (Track A — 32 bài):** Chia làm 2 đợt:
  * Đợt 1: Nâng cấp các bể đã có trong `routes.json` (`YETKIEU`, `MYDINH`, `LTR`, `LAMSON`, `BARIA`, `NTP`, `HVAN`...).
  * Đợt 2: Viết mới các bể có HLV/lớp tuyển sinh tại Hà Nội & TP.HCM (`DAIDONG`, `HOABINH`, `GTVT`, `HAIQUAN`, `DTG`, `DHHH`, `HVMM`, `DHTDTT`, `NBK`, `KYHOA`, `HVQS`, `TANDA`, `VANDON`, `MIPEC`, `UFM`, `LANANH`, `THAIHA`, `NTH`, `HVQP`, `KEANGNAM`, `ETOWN`, `LIDO`, `THD`, `NDC`, `RAINBOW`).

---

### Tier 4 — Chọn Lọc Theo Tuyển Sinh Thực Tế: 44 Bài (76 Từ Khóa | 0 Vol Công Cụ)

* **Nguyên tắc xuất bản Tier 4:** Không viết hàng loạt theo chỉ tiêu. Chỉ kích hoạt quy trình Track A/D khi:
  1. **Có lớp tuyển sinh thực tế hoặc HLV phụ trách tại bể đó** (như `NEW-POOL-VANTHANH`, `NEW-POOL-QUANTH`, `NEW-POOL-ECOPARK`, `NEW-POOL-VANBAO`, `NEW-POOL-DTD`, `NEW-POOL-LANGHOA`, `NEW-POOL-XALA`, `NEW-POOL-TOKY`, `NEW-BD-TANUYEN`), HOẶC
  2. **Là câu hỏi có tỷ lệ chuyển đổi/E-E-A-T cao ở khâu tư vấn bán hàng** (`NEW-TOPIC-THEO-BUOI`, `NEW-TOPIC-CUOI-TUAN`, `NEW-TOPIC-GV-NAM-NU`, `NEW-TOPIC-KINH-CAN`, `NEW-TOPIC-DEN-DA`, `NEW-TOPIC-BA-BAU`, `NEW-TOPIC-HOC-LAN`, `NEW-TOPIC-MUA-DO-BOI`).
* Với các bể đã có sẵn trong `routes.json` (`DTD`, `LANGHOA`, `OLYMPIA`, `NGHIATAN`, `CVHLD`, `TTT`, `TOKY`), chỉ cần bổ sung `realFeedback`, `commonIssues`, `nicheAttributes` và ảnh thật vào hồ sơ gốc.

---

## 4. Quy Trình Kiểm Toán, Phân Phối Đa Kênh & Đo Lường (Cross-Cutting SOP)

Mọi bài viết ở cả 4 Track trước khi coi là hoàn thành **bắt buộc** đi qua 4 cổng sau:

1. **Cổng 1 — Kiểm toán Nội dung & Chất lượng (`seo-content` + `ai-seo`):**
   * Rà soát loại bỏ văn phong AI rập khuôn (*AI-typical phrasing*), ký tự Unicode ẩn.
   * Kiểm tra đạt chuẩn **Who / How / Why** (tác giả HLV có chuyên môn, trải nghiệm thật, mục đích giúp người học).
   * Kiểm tra đủ **12 Touchpoints**: xuất kèm 1 kịch bản video ngắn (45–60s) hoặc 1 bài Q&A ngắn để đăng YouTube Shorts/TikTok/Facebook/Zalo trỏ link về bài gốc.

2. **Cổng 2 — Kiểm toán Ảnh, Technical & Build (`seo-images` + `seo-technical` + `dayboi-web` scripts):**
   Chạy tuần tự trong thư mục `dayboi-web/`:
   ```powershell
   npm run optimize:images
   npm run images:dimensions
   npm run audit:locations
   npm run audit:seo:strict
   npm run build
   ```
   *(Lưu ý: với các trang mục tiêu chính, có thể chạy `seo-drift baseline` trước khi sửa các trang có sẵn và `seo-drift compare` sau khi build để bảo đảm không vỡ canonical, title, H1 hay JSON-LD).*

3. **Cổng 3 — Đồng bộ Codebase & Push GitHub (`git-push`):**
   * Xác nhận đăng ký bài mới vào `dayboi-web/src/data/blogPosts.js` (nếu là bài blog/Spoke) và cập nhật `exactSourceUrl` vào `communePoolsData.js` / `locationResearch*.js` (nếu là bể bơi).
   * Thực hiện bắt buộc theo skill `git-push`: `git status` → `git add -A` → `git commit -m "..."` → `git push origin main`.

4. **Cổng 4 — Nộp Index & Đo Lường Thực Chất (`seo-google` + `seo-bing`):**
   * Sitemap tự động cập nhật sau deploy; dùng `seo-google` kiểm tra indexation & hiệu suất Search Console ở mốc **14 / 30 / 60 ngày**. Có thể dùng `seo-bing` (IndexNow) nếu đã cấu hình key để đẩy index cho Microsoft Copilot/Bing.
   * **Chỉ số đánh giá thành công (theo `dayboi-content-writer` v4.0):**
     * **Chuyển đổi thật:** Click nút Hotline, Zalo, Form đăng ký trên từng bài/bể.
     * **Độ phủ đa bề mặt:** Impressions từ Search, Discover và Video/Image trong Search Console (thay vì đếm mật độ từ khóa hay vị trí đơn lẻ).
