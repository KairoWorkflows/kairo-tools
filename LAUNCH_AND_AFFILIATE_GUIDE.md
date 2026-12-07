# KairoTools — Hướng Dẫn Deploy 0đ, Đăng Ký Affiliate & Kéo Traffic Tuần Đầu

> **Mục tiêu:** Đưa website **KairoTools** (21 trang tĩnh chuẩn SEO) lên mạng miễn phí, gắn link Affiliate SaaS hoa hồng cao (USD về Việt Nam), và kéo những lượt bấm chuyển đổi đầu tiên ngay trong tuần này.

---

## Bước 1: Deploy Miễn Phí 0đ Lên Vercel hoặc Cloudflare Pages (5 phút)

Dự án đã được cấu hình xuất web tĩnh (`output: "export"` trong `next.config.ts`), nên chạy cực nhanh và **miễn phí 100%** trên cả Vercel lẫn Cloudflare Pages.

### Cách A: Deploy nhanh nhất qua Cloudflare Pages (Khuyên dùng — không giới hạn băng thông)
1. Đẩy thư mục `kairo-tools` lên một repo GitHub (public hoặc private đều được).
2. Vào [dash.cloudflare.com](https://dash.cloudflare.com) -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
3. Chọn repo `kairo-tools` với cấu hình:
   - **Framework preset:** `Next.js (Static HTML Export)`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Bấm **Save and Deploy** -> Sau ~2 phút bạn sẽ có link sống dạng `https://kairo-tools.pages.dev`.

### Cách B: Deploy qua Vercel
1. Đẩy repo lên GitHub -> vào [vercel.com/new](https://vercel.com/new) -> Import repo `kairo-tools` -> bấm **Deploy** (Vercel tự nhận diện Next.js).

*(Khi đã có link thật hoặc sau này mua tên miền riêng ~\$10/năm trên Cloudflare Registrar / Porkbun / Namecheap, chỉ cần đặt biến môi trường `NEXT_PUBLIC_SITE_URL=https://tenmiencuaban.com` để `sitemap.xml` và `robots.txt` tự động cập nhật).*

---

## Bước 2: Đăng Ký 4 Chương Trình Affiliate Chủ Lực (Rút Tiền Về VN Dễ)

**Mẹo duyệt hồ sơ nhanh:** Hãy deploy web ở Bước 1 **trước**, sau đó dùng chính link web KairoTools (đã có sẵn trang `/about`, `/disclosure`, `/privacy` và 3 bộ công cụ thật) để nộp đơn Affiliate. Các đối tác SaaS duyệt web công cụ rất dễ!

| Đối tác | Hoa hồng thực tế | Nền tảng & Rút tiền về VN | Link đăng ký |
| :--- | :--- | :--- | :--- |
| **Make.com** | **35% recurring** (12 tháng) | Make Affiliate Dashboard -> **Wise** | `https://www.make.com/en/partners/affiliate` |
| **Hostinger VPS** | **40% – 60% / đơn VPS** | Hostinger Affiliate / Impact -> **PayPal / Bank** | `https://www.hostinger.com/affiliates` |
| **ElevenLabs** | **22% recurring** (12 tháng, cookie 90 ngày) | **PartnerStack** -> Rút thẳng Bank VN qua **Airwallex** hoặc PayPal | `https://elevenlabs.io/affiliates` |
| **Fliki** | **30% recurring trọn đời** | Fliki Affiliate -> **PayPal** | `https://fliki.ai/affiliate` |

### Gắn link Affiliate vào toàn bộ website trong 1 phút:
Mở đúng 1 file duy nhất: **`src/config/affiliates.ts`**, thay các dòng `url:` bằng link tracking của bạn rồi đẩy lại lên GitHub (`git push`) — toàn bộ nút CTA trên cả 21 trang sẽ tự động cập nhật!

---

## Bước 3: Nộp Sitemap Lên Google Search Console (Bắt Đầu Chạy SEO Tự Động)

1. Vào [search.google.com/search-console](https://search.google.com/search-console) -> Thêm website của bạn.
2. Vào mục **Sitemaps** -> gửi đường dẫn: `sitemap.xml`.
3. Vào **URL Inspection** -> yêu cầu index thủ công 4 trang quan trọng nhất trước:
   - `/`
   - `/calculators/automation-cost`
   - `/compare/zapier-vs-make-10000-tasks`
   - `/compare/n8n-self-hosted-vs-cloud`

---

## Bước 4: Chiến Lược Kéo Traffic & Click Affiliate Ngay Tuần Đầu (Không Chờ SEO)

Thay vì ngồi đợi Google 2–3 tháng, hãy dùng ngay 3 kênh **đúng tệp người đang trả tiền automation**:

### 1. Đồng bộ ngay với kênh X `@KairoWorkflows`
Đăng 1 bài chia sẻ dạng **Build in Public** kèm ảnh chụp thanh biểu đồ so sánh trên KairoTools (nhớ quy tắc X: **không gắn link ở bài chính**, để link trong **reply đầu tiên**):
> *"Zapier bills \$5,148/yr for 5,000 AI agent runs (15 steps each).*
> *Make.com bills \$1,560/yr.*
> *n8n Cloud bills \$648/yr.*
> *Self-hosted n8n on a KVM VPS bills \$78/yr (or \$798/yr if you honestly count 1.5 hrs/mo of maintenance).*
> *Built a free zero-signup calculator so you can check your exact workload before upgrading. Link in reply."*

### 2. Chia sẻ hữu ích (không spam) trên Reddit & Cộng đồng Automation
- Các subreddit cực hợp: `r/n8n`, `r/automation`, `r/nocode`, `r/SaaS`, `r/Entrepreneur`.
- Góc chia sẻ được upvote mạnh nhất: *"I built a free calculator that actually factors in hidden VPS maintenance time (hrs/mo × hourly rate) when comparing n8n self-hosted vs n8n Cloud vs Make vs Zapier — feedback welcome!"*
- Người làm kỹ thuật cực thích điểm **tính luôn chi phí thời gian bảo trì VPS** vì nó trung thực hơn các bài quảng cáo VPS giá rẻ thông thường.

### 3. Mở rộng thêm trang SEO Programmatic mỗi tuần (Giao Agent làm trong 5 phút)
Mỗi tuần chỉ cần bảo Agent:
> *"Thêm 5 trang so sánh mới vào `src/data/comparisons.ts` cho các từ khóa tìm kiếm dài (ví dụ: Make vs Zapier cho 25,000 tasks, ElevenLabs cho Audiobook 10 giờ, n8n trên VPS 4GB vs 8GB RAM...)"*

Mỗi lần thêm 5–10 trang và `git push`, `sitemap.xml` tự mở rộng, tăng đều lượng từ khóa đuôi dài đổ về các nút CTA Affiliate của bạn.
