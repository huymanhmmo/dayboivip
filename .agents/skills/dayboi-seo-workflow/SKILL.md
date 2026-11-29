---
name: dayboi-seo-workflow
description: Quy trình tự động khép kín từ A đến Z (chọn cụm từ khóa -> chống trùng lặp -> nghiên cứu thực địa -> lập brief -> viết bài Astro chuẩn Gemini-era SEO/GEO -> kiểm toán nội dung & kỹ thuật -> đồng bộ dữ liệu -> build -> git push) cho dự án dayboi.vip. Kích hoạt khi người dùng gõ /dayboi-seo-workflow hoặc yêu cầu tiếp tục viết bài theo kế hoạch SEO.
user-invocable: true
argument-hint: "[MÃ-BÀI | --next | --tier 1 | chủ đề]"
metadata:
  version: 1.0.0
  owner: Swim For Life Việt Nam (dayboi.vip)
---

# Workflow Sản Xuất SEO End-to-End (`dayboi.vip`)

> **Mục tiêu:** Tự động hóa trọn vẹn quy trình từ lúc chọn từ khóa đến khi push bài hoàn chỉnh lên GitHub/production, đảm bảo đúng [Ke_Hoach_Su_Dung_Skill_Viet_Bai.md](../../../Bộ%20từ%20khóa%20dạy%20bơi/Ke_Hoach_Su_Dung_Skill_Viet_Bai.md) mà **không cần người dùng nhắc lại từng bước**.

---

## Kích Hoạt & Chế Độ Chạy

Người dùng có thể gọi workflow theo một trong các cách sau:
- `/dayboi-seo-workflow` hoặc `/dayboi-seo-workflow --next` → Tự động chọn cụm **pending có độ ưu tiên cao nhất** trong [Ke_Hoach_Viet_Bai_SEO.md](../../../Bộ%20từ%20khóa%20dạy%20bơi/Ke_Hoach_Viet_Bai_SEO.md).
- `/dayboi-seo-workflow NEW-POOL-KTQS` → Chạy trọn quy trình cho đúng mã bài được chỉ định.
- `/dayboi-seo-workflow --tier 1` → Báo cáo nhanh danh sách bài còn lại của Tier 1 rồi chọn bài tiếp theo hoặc chạy theo lô (nếu người dùng yêu cầu số lượng).

---

## Quy Trình Tự Động 6 Bước (Từ Đầu Tới Cuối)

**Bắt buộc đi tuần tự đủ 6 bước dưới đây, không bỏ bước:**

### Bước 1: Định Vị Cụm Từ Khóa & Kiểm Tra Chống Cannibalization
1. Chạy script kiểm tra trạng thái thực tế trong codebase:
   ```powershell
   python .agents/skills/dayboi-seo-workflow/scripts/check_cluster_status.py --summary
   python .agents/skills/dayboi-seo-workflow/scripts/check_cluster_status.py <MA-BAI | --next>
   ```
2. Đọc kỹ đầu ra JSON để chốt:
   - **Mã bài, Tier, Từ khóa chính, Từ khóa phụ cùng Intent, URL đích, Pillar liên kết.**
   - **Track xử lý:**
     * **Track A1** (`NEW-POOL-*` đã có sẵn URL trong `dayboi-web/src/data/venues/routes.json`): **Cấm tạo URL thứ 2 chạy song song**. Nâng cấp trực tiếp hồ sơ venue tại canonical hiện có (hoặc đồng bộ `detailHref` / `routes.json` nếu chuyển sang bài Spoke chuyên sâu để chỉ giữ đúng **1 URL indexable**).
     * **Track A2** (`NEW-POOL-*` chưa có trong `routes.json`): Viết bài Spoke `.astro` mới + đăng ký `blogPosts.js` + bổ sung vào `locationResearch*.js` / `communePoolsData.js`.
     * **Track B** (`NEW-HCM-*`, `NEW-BD-*`): Làm giàu dữ liệu trong `locationResearchHcm.js` / `communePoolsData.js` đạt `passesQualityGate` (≥ 2 bể, đủ `exactSourceUrl` + `instructors`) và mở profile trong `locationAreas.js` (`hcmAreaProfiles`) cho `[location]/[area].astro`.
     * **Track C** (`NEW-LOC-*`): Viết trang Pillar/Landing theo TP + đối tượng, rà soát ranh giới để không ăn thịt trang chung toàn quốc (`/hoc-boi-nguoi-lon/`, `/hoc-boi-tre-em/`, `/hoc-boi-gia-re/`).
     * **Track D** (`NEW-TOPIC-*`): Viết bài Pillar hoặc Spoke chuyên sâu theo độ rộng search intent.

---

### Bước 2: Đọc Skill Chuyên Môn & Nghiên Cứu Dữ Liệu Thực Tế
Trước khi viết một dòng nội dung nào, **đọc `SKILL.md` của đúng các skill tương ứng Track** và thu thập dữ liệu xác thực:

| Track | Skill Bắt Buộc Đọc & Thực Thi | Đầu Ra Cần Có Trước Khi Viết |
| --- | --- | --- |
| **Track A1 / A2** | `location-research` (v2.0) + `local-recruitment-research` (v2.0) | • Địa chỉ mới (mở ngoặc địa chỉ cũ) + mốc nhận diện<br>• BQL/quầy vé tách bạch với 2–4 đầu mối HLV/trung tâm (`exactSourceUrl` là bài viết cụ thể, không lấy trang chủ)<br>• Đủ `nicheAttributes` (nước ấm, mái che, độ sâu hồ trẻ em, tuổi nhận, bãi xe), `realFeedback`, `commonIssues`<br>• Tải/chọn **≥ 5 ảnh thật** vào `dayboi-web/public/images/locations/...` hoặc `classes/` và **kiểm tra bằng mắt qua `read_file`** (loại bỏ ảnh dính SĐT môi giới/watermark) |
| **Track B** | `programmatic-seo` + `location-research` (v2.0) + `local-recruitment-research` (v2.0) + `seo-local` | • Đủ ≥ 3–5 bể bơi thật trong quận (đủ 4 lớp bể) đạt `passesQualityGate`<br>• Nội dung độc bản cho `hcmAreaProfiles`: `nearbyAreas`, `relatedSlugs`, `audienceFocus`, `localAdvice` |
| **Track C** | `content-strategy` + `seo-content-brief` | • Ma trận so sánh bể bơi theo quận/nhu cầu tại TP mục tiêu<br>• Điểm khác biệt rõ rệt với trang chung toàn quốc |
| **Track D** | `seo-content-brief` | • Phân tích SERP gaps & chốt định dạng `Pillar` (3.000–4.500 từ) hay `Spoke` (1.500–2.500 từ)<br>• Chuẩn bị sẵn **tuyên bố y tế (YMYL disclaimer)** nếu bài liên quan sức khỏe/trẻ sơ sinh/bà bầu/miễn bơi |

> [!CAUTION]
> **Quy tắc trung thực dữ liệu:** Không bao giờ bịa SĐT, giá vé, giờ mở cửa hoặc `exactSourceUrl`. Nếu bể mới mở hoặc chưa xác minh được qua nguồn công khai, ghi rõ `[Cần khảo sát thực tế / xác nhận tại quầy]` theo đúng quy ước của `local-recruitment-research`.

---

### Bước 3: Sản Xuất Nội Dung Chuẩn Gemini-Era SEO & GEO
Đọc và tuân thủ 100% `dayboi-content-writer/SKILL.md` (v4.0.0) và `seo-images`:
1. **Unique Expertise:** Case study thật từ lớp học Swim For Life (độ tuổi, nỗi sợ nước, số buổi tiến bộ, lỗi kỹ thuật cụ thể và cách HLV sửa).
2. **Độ dài đúng Intent (không bôi chữ):** Pillar `3.000–4.500 từ` (10–15 mục) | Spoke/Review bể `1.500–2.500 từ` (6–10 mục).
3. **Cấu trúc GEO & AI Mode:**
   - **Inverted Pyramid:** 2–3 câu đầu dưới `<h1>` và mỗi `<h2>` trả lời thẳng câu hỏi (40–60 từ), front-load giá trị ở **30% đầu trang** (`seo-geo` / `ai-seo`).
   - **Conversational Follow-ups:** Chuyển `<h2>`/`<h3>` thành **5–8 câu hỏi nối tiếp** thực tế của phụ huynh/học viên.
   - **Messy Middle:** Emotional Priming ngay đầu bài + Reduce Friction (minh bạch học phí/vé/nút tư vấn) + khối **"Chọn nhanh theo nhu cầu"** (giải quyết Paradox of Choice).
4. **Multimodal & HTML Chuẩn Astro:**
   - **≥ 5 ảnh thật** (dùng `<figure class="post-image">`, `alt` mô tả ngữ cảnh, `<figcaption>` **tuyệt đối không ghi `"Chú thích:"`**).
   - **Video-First:** Với bài kỹ thuật hoặc review bể bơi, ưu tiên nhúng **1 video thực tế** + khai báo `VideoObject`.
   - **Mã HTML sạch:** Chỉ dùng `<strong>` (cấm Markdown `**` trong HTML), `<table>` thuần không inline `style="..."`, Title ≤ 60 ký tự, Meta 130–155 ký tự, **≥ 5 internal links** về Pillar/Hub liên quan.

---

### Bước 4: Gắn Schema, Rà Soát Chất Lượng & Xuất Tài Sản 12 Touchpoints
1. **Schema JSON-LD (`seo-schema`):**
   - Bắt buộc: `Article` (hoặc `BlogPosting` với tác giả HLV / Nguyễn Huy Mạnh) + `BreadcrumbList`.
   - Bổ sung: `VideoObject` (nếu có video), `LocalBusiness`/`SportsActivityLocation` (nếu đủ NAP bể bơi), `FAQPage` (hỗ trợ AI parsing; lưu ý Google đã bỏ FAQ Rich Result trên SERP từ 07/05/2026 nên không phụ thuộc FAQ để lấy rich snippet).
2. **Kiểm toán nội dung (`seo-content`):**
   - Rà soát bài viết để loại bỏ câu văn rập khuôn kiểu AI (*AI-typical phrasing*), xóa ký tự Unicode ẩn, kiểm tra đạt chuẩn **Who / How / Why**.
3. **12 Touchpoints (Phân phối đa kênh):**
   - Luôn tạo kèm **1 kịch bản video ngắn (45–60 giây)** hoặc **1 bài Q&A ngắn** rút từ bài viết để đăng YouTube Shorts / TikTok / Facebook / Zalo trỏ link về bài gốc.

---

### Bước 5: Đồng Bộ Codebase, Đánh Dấu Tiến Độ & Kiểm Toán Kỹ Thuật
1. **Cập nhật codebase trong `dayboi-web/`:**
   - Track A2 / C / D: tạo/sửa file `.astro` trong `dayboi-web/src/pages/` và đăng ký metadata vào `dayboi-web/src/data/blogPosts.js`.
   - Track A1 / A2 / B: cập nhật dữ liệu venue vào `locationResearch*.js` / `communePoolsData.js` / `locationAreas.js` / `routes.json` (khi cần).
2. **Đánh dấu hoàn thành để không lặp lại ở phiên sau:**
   - Cập nhật ký hiệu `✅` + URL thực tế cho cụm bài đã xong trong [Ke_Hoach_Viet_Bai_SEO.md](../../../Bộ%20từ%20khóa%20dạy%20bơi/Ke_Hoach_Viet_Bai_SEO.md) và đánh dấu các từ khóa con tương ứng trong [Bo_Tu_Khoa_Gom_Nhom.md](../../../Bộ%20từ%20khóa%20dạy%20bơi/Bo_Tu_Khoa_Gom_Nhom.md).
3. **Chạy toàn bộ lệnh kiểm toán & build trong `dayboi-web/`:**
   ```powershell
   cd d:\04_dayboivip\dayboi-web
   npm run optimize:images
   npm run images:dimensions
   npm run audit:locations
   npm run audit:seo:strict
   npm run build
   ```
   *(Nếu chỉnh sửa trang Pillar/Hub đang có traffic, chạy `seo-drift baseline` trước khi sửa và `seo-drift compare` sau khi sửa để chắc chắn không rớt canonical/H1/schema).*

---

### Bước 6: Git Push & Báo Cáo Bàn Giao
1. **Thực thi `git-push`:**
   - Kiểm tra `git status` (chỉ stage các file liên quan, **không** add nhầm thư mục tạm như `.worktrees/`).
   - Commit với message rõ ràng (VD: `feat(seo): xuat ban bai NEW-POOL-KTQS va cap nhat ke hoach`) và `git push origin main`.
2. **Báo cáo gọn cho người dùng gồm đủ 5 ý:**
   - Cụm bài đã xong & URL xuất bản (`https://dayboi.vip/...`).
   - Kết quả chạy `audit:seo:strict` và `npm run build` (chỉ báo Pass khi thực sự chạy thành công sau lần sửa cuối).
   - Commit hash đã push lên `origin/main`.
   - Tài sản **12 Touchpoints** (kịch bản Shorts/TikTok/Facebook Q&A) sẵn dùng.
   - Đề xuất mã bài tiếp theo trong hàng đợi (từ `check_cluster_status.py --next`) và nhắc lịch theo dõi **Leads (Hotline/Zalo) + Search Console (`seo-google`)** sau 14–30 ngày.

---

## Quy Tắc Cứng Khi Chạy Workflow
- **Không viết đại trà Tier 4 (`Volume = 0`)** trừ khi có lớp tuyển sinh thật tại điểm đó hoặc là câu hỏi tư vấn tỷ lệ chuyển đổi cao.
- **Một intent = Một URL:** Luôn chạy `check_cluster_status.py` ở Bước 1; nếu thấy trùng trong `routes.json`, ưu tiên nâng cấp canonical duy nhất (Track A1).
- **Chạy theo lô:** Nếu người dùng yêu cầu làm nhiều bài cùng lúc (VD: *"làm hết Tuần 1"*), giữ vững chất lượng nghiên cứu từng bài và chạy `audit:seo:strict` + `build` + `git push` sau mỗi bài hoặc mỗi lô đã hoàn thiện.
