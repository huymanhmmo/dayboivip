import { communeNotesProvincial } from './communeNotesProvincial';

export interface CommunePracticalNote {
  advice: string;
  notes: { label: string; value: string }[];
}

export const communePracticalNotes: Record<string, { vi: CommunePracticalNote; en: CommunePracticalNote }> = {
  ...communeNotesProvincial,
  'hoc-boi-tphcm/phu-tho': {
    vi: {
      advice:
        'Phường Phú Thọ tập trung quanh trục Lý Thường Kiệt – Ba Tháng Hai với điểm nhấn là Hồ bơi Phú Thọ (215A Lý Thường Kiệt, Trung tâm TDTT Phú Thọ). Bể mở cửa 05:30–22:00 (khách bơi tự do thường 05:30–18:30, nghỉ Thứ Hai để tổng vệ sinh), giá vé tham khảo khoảng 20.000đ (trẻ em) – 35.000đ (người lớn) và có bãi giữ xe máy, ô tô rộng ngay trong khuôn viên nhà thi đấu.',
      notes: [
        { label: 'Giờ mở cửa tham khảo', value: '05:30 – 22:00 (khách tự do 05:30 – 18:30; thường đóng cửa Thứ Hai hàng tuần để vệ sinh hồ).' },
        { label: 'Giá vé tham khảo', value: 'Trẻ em khoảng 20.000đ/lượt, người lớn 25.000 – 35.000đ/lượt; có vé tháng 500.000 – 600.000đ (xác nhận tại quầy vé).' },
        { label: 'Di chuyển & gửi xe', value: 'Mặt tiền 215A Lý Thường Kiệt (gần ngã tư Ba Tháng Hai); bãi giữ xe máy & ô tô rộng rãi trong khuôn viên Nhà thi đấu Phú Thọ (khung 17:00–18:30 đường Lý Thường Kiệt thường đông).' },
      ],
    },
    en: {
      advice:
        'Phu Tho Ward centers around Ly Thuong Kiet – Ba Thang Hai, anchored by Phu Tho Swimming Pool (215A Ly Thuong Kiet). Public lap swimming generally runs 05:30–18:30 (closed Mondays for maintenance), with reference admission around 20,000–35,000 VND and spacious on-site motorbike and car parking inside the sports complex.',
      notes: [
        { label: 'Reference hours', value: '05:30 – 22:00 daily (general public usually 05:30 – 18:30; closed Mondays for water maintenance).' },
        { label: 'Reference admission', value: 'Around 20,000 VND (children) and 25,000 – 35,000 VND (adults) per session; confirm current rates at the ticket desk.' },
        { label: 'Access & parking', value: '215A Ly Thuong Kiet; large on-site motorbike and car parking inside Phu Tho Sports Complex (expect heavier traffic around 17:00–18:30).' },
      ],
    },
  },
  'hoc-boi-tphcm/cat-lai': {
    vi: {
      advice:
        'Phường Cát Lái kết nối trực tiếp trục Đồng Văn Cống – Phan Văn Đáng – Mai Chí Thọ với các cụm hồ bơi nội khu tiêu biểu như Vista Verde (Đồng Văn Cống). Hồ bơi chung cư thường dùng thẻ từ cư dân và phân tách hầm gửi xe cư dân với bãi khách vãng lai; người học ngoài khu cần xác nhận trước điều kiện vào cổng và quyền giảng dạy với Ban quản lý hoặc giáo viên phụ trách.',
      notes: [
        { label: 'Điều kiện vào hồ', value: 'Hồ bơi nội khu Vista Verde ưu tiên cư dân dùng thẻ từ; khách ngoài cần hỏi rõ quy định bảo lãnh hoặc đăng ký trước với BQL.' },
        { label: 'Giờ & phí tham khảo', value: 'Không bán vé lẻ đại trà như hồ công cộng; lịch tập và chi phí sử dụng hồ phụ thuộc nội quy từng khu căn hộ và giáo viên.' },
        { label: 'Di chuyển & gửi xe', value: 'Tiếp cận từ trục Đồng Văn Cống hoặc Phan Văn Đáng (hướng từ Mai Chí Thọ / Vành đai 2); hầm xe có khu vực dành riêng cho khách vãng lai theo lượt.' },
      ],
    },
    en: {
      advice:
        'Cat Lai Ward runs along the Dong Van Cong – Phan Van Dang – Mai Chi Tho corridor, featuring residential resort pools such as Vista Verde. Condominium pools typically require resident keycards and separate visitor basement parking, so non-residents should confirm guest access and outside-coaching rules with building management before booking.',
      notes: [
        { label: 'Pool access rules', value: 'Residential podium pools (e.g., Vista Verde) are primarily for residents; confirm guest entry and external coach permissions in advance.' },
        { label: 'Hours & fees', value: 'No standard walk-in public ticketing; session hours and facility fees depend on building management and the assigned coach.' },
        { label: 'Access & parking', value: 'Via Dong Van Cong or Phan Van Dang off Mai Chi Tho; underground visitor parking is separated from resident zones.' },
      ],
    },
  },
  'hoc-boi-tphcm/hoa-hoi': {
    vi: {
      advice:
        'Xã Hòa Hội cần xác nhận kỹ địa bàn thực tế trước khi đặt lịch vì dữ liệu danh bạ hiện ghép chung một số điểm tham chiếu cùng tên gọi cũ. Nếu di chuyển về hướng Hồ bơi Hòa Bình (Số 9 Phạm Hùng, Quận 8), lưu ý hồ đóng cửa Thứ Hai hàng tuần để vệ sinh và thay nước; nên gọi xác nhận giờ mở cửa, giá vé và chỗ gửi xe tại quầy trước khi xuất phát.',
      notes: [
        { label: 'Lưu ý địa bàn & bảo trì', value: 'Kiểm tra kỹ khoảng cách di chuyển thực tế; cơ sở tham chiếu Hồ bơi Hòa Bình (9 Phạm Hùng) đóng cửa vào Thứ Hai hàng tuần để thay nước.' },
        { label: 'Giá vé & giờ mở cửa', value: 'Liên hệ trực tiếp quầy vé hoặc giáo viên để xác nhận suất bơi sáng/chiều và biểu phí hiện hành theo từng mùa.' },
        { label: 'Di chuyển & gửi xe', value: 'Hỏi rõ cổng vào, bãi giữ xe máy/ô tô ngay tại cơ sở và thời gian di chuyển thực tế trước giờ hẹn.' },
      ],
    },
    en: {
      advice:
        'In Hoa Hoi Commune, verify the exact pool location before booking because directory matching includes older shared area names. If heading toward Hoa Binh Swimming Pool (9 Pham Hung, District 8), note that it closes on Mondays for water maintenance; confirm current hours, fees, and parking directly beforehand.',
      notes: [
        { label: 'Area & maintenance note', value: 'Double-check travel distance; the referenced Hoa Binh Pool (9 Pham Hung) closes Mondays for cleaning.' },
        { label: 'Hours & admission', value: 'Confirm morning/afternoon session times and current ticket fees directly with the ticket counter or instructor.' },
        { label: 'Access & parking', value: 'Verify the exact entrance gate and on-site motorbike/car parking availability before heading out.' },
      ],
    },
  },
  'hoc-boi-vinh-long/tan-hanh': {
    vi: {
      advice:
        'Phường Tân Hạnh (khu vực Phường 8 & xã Tân Hạnh cũ, TP. Vĩnh Long) có điểm học bơi trọng điểm là Hồ bơi Minh Anh Vĩnh Long (3Y Nguyễn Văn Đáng / Phan Văn Đáng). Bể có mái che kiên cố, giờ mở cửa tham khảo khoảng 06:00–19:00 và giá vé tham khảo khoảng 20.000đ/lượt; các ca học chiều cần đăng ký xếp lịch trước với HLV.',
      notes: [
        { label: 'Giờ mở cửa tham khảo', value: 'Khoảng 06:00 – 19:00 hàng ngày (một số ca học bơi riêng xếp lịch theo khung 07:00 – 18:00).' },
        { label: 'Giá vé tham khảo', value: 'Khoảng 20.000đ/lượt (nên gọi 02703 828 999 hoặc 0913 168 272 để xác nhận giá vé và lịch ca chiều).' },
        { label: 'Di chuyển & gửi xe', value: 'Nằm tại 3Y Nguyễn Văn Đáng (Phường 8, TP. Vĩnh Long); thuận tiện đi xe máy từ khu vực Tân Hạnh, có chỗ gửi xe tại khu vực hồ.' },
      ],
    },
    en: {
      advice:
        'Tan Hanh Ward (covering former Ward 8 and Tan Hanh Commune in Vinh Long City) is served locally by Minh Anh Vinh Long Swimming Pool (3Y Nguyen Van Dang). The roofed pool operates roughly 06:00–19:00 with reference admission around 20,000 VND/session; afternoon coaching slots require advance booking.',
      notes: [
        { label: 'Reference hours', value: 'Approximately 06:00 – 19:00 daily (private/group coaching slots typically scheduled 07:00 – 18:00).' },
        { label: 'Reference admission', value: 'Around 20,000 VND per visit; call the reception desk to confirm current ticket and class rates.' },
        { label: 'Access & parking', value: 'Located at 3Y Nguyen Van Dang, easily reachable from Tan Hanh with on-site motorbike parking.' },
      ],
    },
  },
  'hoc-boi-ha-noi/dai-thanh': {
    vi: {
      advice:
        'Xã Đại Thanh (bao gồm khu vực Kiến Hưng – Thanh Hà – Tam Hiệp – Tả Thanh Oai) có cơ sở trọng điểm là Bể bơi Bốn Mùa Thanh Hà (KĐT Thanh Hà B – Cienco 5). Bể nước ấm trong nhà mở cửa quanh năm theo 2 ca sáng (06:00–11:30) và chiều (14:30–19:30 / 20:30), giá vé ngày tham khảo 40.000–80.000đ/lượt tùy ngày thường hoặc cuối tuần, bãi đỗ xe máy & ô tô rộng ngay trước khu liên hợp thể thao.',
      notes: [
        { label: 'Giờ mở cửa tham khảo', value: 'Ca sáng 06:00 – 11:30; ca chiều 14:30 – 19:30 / 20:30 tất cả các ngày trong tuần (nước ấm bốn mùa).' },
        { label: 'Giá vé tham khảo', value: 'Ngày thường: trẻ em 40.000–50.000đ, người lớn 50.000–70.000đ; cuối tuần: 50.000–80.000đ/lượt (có vé tháng/quý tại quầy).' },
        { label: 'Di chuyển & gửi xe', value: 'Khu liên hợp thể thao Thanh Hà B – Cienco 5 (trục đường phía Nam Hà Nội / Kiến Hưng); có bãi đỗ xe máy (~5.000đ/lượt) và ô tô rộng ngay bên ngoài bể.' },
      ],
    },
    en: {
      advice:
        'Dai Thanh Commune (spanning the Thanh Ha – Kien Hung – Tam Hiep – Ta Thanh Oai area) is anchored by Thanh Ha Four-Season Indoor Pool in Thanh Ha B – Cienco 5 Urban Area. The heated indoor pool runs morning (06:00–11:30) and afternoon/evening (14:30–19:30 / 20:30) sessions year-round, with reference day passes from 40,000–80,000 VND and wide motorbike/car parking right outside the sports complex.',
      notes: [
        { label: 'Reference hours', value: 'Morning 06:00 – 11:30; afternoon/evening 14:30 – 19:30 / 20:30 daily (heated indoor pool year-round).' },
        { label: 'Reference admission', value: 'Weekdays: 40,000–50,000 VND (children), 50,000–70,000 VND (adults); weekends: 50,000–80,000 VND per session.' },
        { label: 'Access & parking', value: 'Located at Thanh Ha B Sports Complex (Cienco 5 southern axis); spacious on-site motorbike (~5,000 VND) and car parking directly outside the pool.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-uyen': {
    vi: {
      advice:
        'Phường Tân Uyên (sáp nhập từ phường Uyên Hưng, xã Bạch Đằng, Tân Lập, Tân Mỹ thuộc TP. Tân Uyên, Bình Dương cũ) có điểm tập trung tâm quanh khu vực Uyên Hưng như Hồ bơi Trung tâm Văn hóa Thể thao Tân Uyên và Hồ bơi Phương Linh. Ngoài ra, người học quanh khu vực Tân Uyên cũ còn có thể tham khảo Hồ bơi Khách sạn Khánh Bình (443 Đường Khánh Bình 28) hoặc Công viên nước Bình Hòa 2 (ĐH 417, Tân Phước Khánh).',
      notes: [
        { label: 'Điểm bơi trọng tâm & lân cận', value: 'Khu vực Uyên Hưng có Hồ bơi Trung tâm VHTT Tân Uyên và Hồ bơi Phương Linh; lân cận có Hồ bơi Khách sạn Khánh Bình (443 Khánh Bình 28) và Công viên nước Bình Hòa 2 (ĐH 417, mở khoảng 08:00–18:00, vé 50.000–100.000đ).' },
        { label: 'Lưu ý giờ mở cửa & vé', value: 'Các hồ địa phương và khu vui chơi nước tại Tân Uyên thường điều chỉnh suất mở cửa theo mùa mưa/nắng; nên hỏi trước ban quản lý hoặc giáo viên lịch nhận khách lẻ.' },
        { label: 'Di chuyển & chuẩn bị', value: 'Ưu tiên đi trục ĐT 746 / ĐT 747 về trung tâm Uyên Hưng; mang sẵn kính bơi, mũ bơi và nước uống cá nhân vì một số hồ dịch vụ nhỏ không cho thuê đầy đủ phụ kiện.' },
      ],
    },
    en: {
      advice:
        'Tan Uyen Ward (formed from Uyen Hung Ward and Bach Dang, Tan Lap, and Tan My Communes in former Tan Uyen City, Binh Duong) centers around Uyen Hung with Tan Uyen Cultural Sports Center Pool and Phuong Linh Pool. Learners across the wider Tan Uyen area can also check Khanh Binh Hotel Pool (443 Khanh Binh 28 Street) or Binh Hoa 2 Water Park (DH 417, Tan Phuoc Khanh).',
      notes: [
        { label: 'Local & nearby pools', value: 'In Uyen Hung: Tan Uyen Cultural Sports Center Pool and Phuong Linh Pool; nearby options include Khanh Binh Hotel Pool (443 Khanh Binh 28) and Binh Hoa 2 Water Park (DH 417, roughly 08:00–18:00, 50,000–100,000 VND).' },
        { label: 'Hours & seasonal check', value: 'Local community and hotel pools in Tan Uyen often adjust session hours between dry and rainy seasons; confirm public access in advance.' },
        { label: 'Access & gear', value: 'Accessible via DT 746 / DT 747 toward Uyen Hung center; bring your own swim goggles, cap, and drinking water as smaller venues may have limited rentals.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-binh': {
    vi: {
      advice:
        'Phường Tân Bình tập trung hai hồ bơi lớn nhất khu vực quận Tân Bình cũ là Hồ bơi Triển lãm Tân Bình (67 Xuân Hồng / 446–448 Hoàng Văn Thụ) và Hồ bơi Cộng Hòa (20 Cộng Hòa). Cụm Triển lãm có bể Olympic 50m và bể thiếu nhi 0,6–1,2m, mở 05:30–20:00 (nghỉ Thứ Hai vệ sinh nước), giá vé tham khảo 20.000–35.000đ/lượt.',
      notes: [
        { label: 'Giờ mở cửa tham khảo', value: '05:30 – 20:00 hàng ngày tại Hồ bơi Triển lãm Tân Bình; nghỉ Thứ Hai hàng tuần để tổng vệ sinh và xử lý nước.' },
        { label: 'Giá vé tham khảo', value: 'Khoảng 20.000 – 35.000đ/lượt (có vé tháng; gọi quầy vé 028.3844.0416 trước khi đến).' },
        { label: 'Di chuyển & gửi xe', value: 'Vào cổng 67 Xuân Hồng hoặc mặt tiền Hoàng Văn Thụ / 20 Cộng Hòa (hồ Cộng Hòa); khu Triển lãm có bãi giữ xe máy & ô tô rộng.' },
      ],
    },
    en: {
      advice:
        'Tan Binh Ward hosts two major public swimming venues: Tan Binh Exhibition Pool (67 Xuan Hong / 446-448 Hoang Van Thu) and Cong Hoa Pool (20 Cong Hoa). The exhibition complex offers a 50m pool and a shallow learners pool, opening 05:30–20:00 (closed Mondays for cleaning) with tickets around 20,000–35,000 VND.',
      notes: [
        { label: 'Reference hours', value: '05:30 – 20:00 daily; typically closed Mondays for water maintenance.' },
        { label: 'Reference admission', value: 'Around 20,000 – 35,000 VND per session; call 028.3844.0416 to confirm ticket desk schedule.' },
        { label: 'Access & parking', value: 'Enter via 67 Xuan Hong or Hoang Van Thu for the Exhibition Pool, or 20 Cong Hoa for Cong Hoa Pool.' },
      ],
    },
  },
  'hoc-boi-da-nang/hoa-khanh': {
    vi: {
      advice:
        'Phường Hòa Khánh (gồm Hòa Khánh Nam, Hòa Minh và Hòa Sơn) có Hồ bơi Khách sạn Xanh (64 Hoàng Văn Thái, Hòa Minh) mở cửa cho khách ngoài với mức vé tham khảo khoảng 60.000đ/lượt, cùng lựa chọn giáp ranh như Hồ bơi ĐH Bách Khoa Đà Nẵng (54 Nguyễn Lương Bằng). Nên gọi quầy lễ tân trước khi đi vào giờ cao điểm chiều.',
      notes: [
        { label: 'Điểm bơi thực tế', value: 'Hồ bơi Khách sạn Xanh (64 Hoàng Văn Thái); ngoài ra có thể di chuyển nhanh sang Hồ bơi ĐH Bách Khoa (54 Nguyễn Lương Bằng) lân cận.' },
        { label: 'Giá vé & lịch mở', value: 'Vé tham khảo tại Khách sạn Xanh khoảng 60.000đ/lượt; xác nhận khung giờ nhận khách ngoài và lịch lớp kèm trước khi tới.' },
        { label: 'Di chuyển & chuẩn bị', value: 'Trục Hoàng Văn Thái thông thoáng, có chỗ để xe trong khuôn viên khách sạn; mang đủ kính bơi, mũ bơi cá nhân.' },
      ],
    },
    en: {
      advice:
        'Hoa Khanh Ward (covering Hoa Khanh Nam, Hoa Minh, and Hoa Son) features Green Hotel Pool (64 Hoang Van Thai), with Da Nang University of Science and Technology Pool (54 Nguyen Luong Bang) just nearby. Confirm walk-in hours before afternoon peak times.',
      notes: [
        { label: 'Primary venues', value: 'Green Hotel Pool (64 Hoang Van Thai) and nearby DUT Pool (54 Nguyen Luong Bang).' },
        { label: 'Reference admission', value: 'Green Hotel day pass is roughly 60,000 VND; confirm public swim hours at reception.' },
        { label: 'Access & gear', value: 'On-site parking along Hoang Van Thai; bring your own swim cap and goggles.' },
      ],
    },
  },
  'hoc-boi-tphcm/thoi-an': {
    vi: {
      advice:
        'Phường Thới An (hợp nhất Thới An và Thạnh Xuân, Quận 12 cũ) có Hồ bơi Thới An Riverside tại 161/9 Đường TA 13, giờ mở cửa tham khảo 06:00–20:00 và giá vé khoảng 25.000–35.000đ/lượt. Người học cũng có thể cân nhắc các điểm lân cận Quận 12 như Hồ bơi Bến Xưa (Hà Huy Giáp) hoặc Hồ bơi Tô Ký nếu gần trục di chuyển hơn.',
      notes: [
        { label: 'Giờ mở cửa tham khảo', value: '06:00 – 20:00 hàng ngày tại Hồ bơi Thới An Riverside (hỏi trước lịch nghỉ vệ sinh đầu tuần nếu đi Thứ Hai).' },
        { label: 'Giá vé tham khảo', value: 'Khoảng 25.000 – 35.000đ/lượt tùy ca và độ tuổi.' },
        { label: 'Di chuyển & gửi xe', value: 'Đường TA 13 kết nối trục Lê Văn Khương; kiểm tra cổng vào và chỗ gửi xe trực tiếp tại khu phức hợp.' },
      ],
    },
    en: {
      advice:
        'Thoi An Ward (former Thoi An and Thanh Xuan in District 12) is served by Thoi An Riverside Pool at 161/9 TA 13 Street, operating roughly 06:00–20:00 with tickets around 25,000–35,000 VND. Nearby District 12 options include Ben Xua Pool and To Ky Pool.',
      notes: [
        { label: 'Reference hours', value: '06:00 – 20:00 daily; check Monday maintenance hours in advance.' },
        { label: 'Reference admission', value: 'Approximately 25,000 – 35,000 VND per visit.' },
        { label: 'Access & parking', value: 'Accessible via Le Van Khuong – TA 13 Street with on-site parking.' },
      ],
    },
  },
  'hoc-boi-lam-dong/phan-thiet': {
    vi: {
      advice:
        'Phường Phan Thiết (hợp nhất Phú Trinh, Lạc Đạo, Bình Hưng) có hai điểm bơi trong khu vực Phú Trinh là Hồ bơi Xuân Mai (13 Trần Khánh Dư) và Hồ bơi Trường Năng Khiếu (162/32 Hải Thượng Lãn Ông). Do lịch mở cửa phục vụ khách ngoài và chiêu sinh theo mùa thường thay đổi giữa mùa học và mùa hè, nên kiểm tra trực tiếp trước khi đến.',
      notes: [
        { label: 'Địa điểm trong phường', value: 'Hồ bơi Xuân Mai (13 Trần Khánh Dư) và Hồ bơi Trường Năng Khiếu (162/32 Hải Thượng Lãn Ông).' },
        { label: 'Lưu ý giờ & vé', value: 'Khung giờ tập và quy định bán vé lượt cho khách ngoài có thể khác nhau theo từng cơ sở; cần hỏi tại quầy hoặc quản lý.' },
        { label: 'Di chuyển & chuẩn bị', value: 'Hai điểm đều nằm ngay khu trung tâm Phú Trinh – Phan Thiết; nên đi ca sáng sớm hoặc chiều mát để tránh nắng.' },
      ],
    },
    en: {
      advice:
        'Phan Thiet Ward (covering Phu Trinh, Lac Dao, and Binh Hung) includes Xuan Mai Pool (13 Tran Khanh Du) and Binh Thuan Sports Gifted School Pool (162/32 Hai Thuong Lan Ong). Check public swim hours ahead as schedules shift between school terms and summer.',
      notes: [
        { label: 'Local venues', value: 'Xuan Mai Pool (13 Tran Khanh Du) and Binh Thuan Gifted School Pool (162/32 Hai Thuong Lan Ong).' },
        { label: 'Schedule check', value: 'Verify walk-in hours and ticketing rules for outside visitors before arriving.' },
        { label: 'Access & timing', value: 'Both sit in central Phu Trinh; early morning or late afternoon offers cooler outdoor conditions.' },
      ],
    },
  },
  'hoc-boi-ca-mau/hoa-binh': {
    vi: {
      advice:
        'Xã Hòa Bình (trục Quốc lộ 1A, Bạc Liêu cũ nay thuộc tỉnh Cà Mau) có điểm bơi địa phương là Hồ bơi Hòa Bình tại Nhà nghỉ – Hồ bơi Hòa Bình trên Quốc lộ 1A. Bể mở cửa tham khảo 06:30–18:30 với mức vé khoảng 30.000đ/lượt, thuận tiện cho người học khu vực dọc Quốc lộ 1A.',
      notes: [
        { label: 'Giờ mở cửa tham khảo', value: 'Khoảng 06:30 – 18:30 hàng ngày.' },
        { label: 'Giá vé tham khảo', value: 'Khoảng 30.000đ/người/lượt (xác nhận lại giá vé hiện hành tại quầy).' },
        { label: 'Di chuyển', value: 'Nằm ngay mặt trục Quốc lộ 1A qua khu vực thị trấn Hòa Bình cũ, dễ tìm và có chỗ đậu xe.' },
      ],
    },
    en: {
      advice:
        'Hoa Binh Commune along National Highway 1A (former Bac Lieu, now Ca Mau) is served locally by Hoa Binh Pool operating roughly 06:30–18:30 at around 30,000 VND per session.',
      notes: [
        { label: 'Reference hours', value: '06:30 – 18:30 daily.' },
        { label: 'Reference admission', value: 'Roughly 30,000 VND per visit.' },
        { label: 'Access', value: 'Directly on National Highway 1A in former Hoa Binh Town.' },
      ],
    },
  },
  'hoc-boi-hue/quang-dien': {
    vi: {
      advice:
        'Xã Quảng Điền (hợp nhất thị trấn Sịa cùng các xã Quảng Phước, Quảng An, Quảng Thọ) có mô hình bể bơi học đường tại Trường Tiểu học số 1 Thị trấn Sịa phục vụ phổ cập bơi dịp hè. Với nhu cầu học bơi dịch vụ mở cửa thường xuyên hoặc bể nước ấm mùa mưa lạnh, người học có thể di chuyển về trung tâm Huế (trục QL49B / Tỉnh lộ 4 qua Thuận An hoặc 01 Hà Huy Tập, Xuân Phú).',
      notes: [
        { label: 'Điểm bơi tại địa bàn', value: 'Bể bơi Trường Tiểu học số 1 Thị trấn Sịa (chủ yếu tổ chức lớp học đường và phổ cập bơi hè cho học sinh).' },
        { label: 'Bể dịch vụ lân cận', value: 'Bể bơi Bãi Biển Thuận An và Bể bơi Trung tâm Thể thao Tỉnh (01 Hà Huy Tập, Xuân Phú) hoặc bể nước ấm Star Fitness – The Manor Crown (62 Tố Hữu).' },
        { label: 'Lưu ý theo mùa', value: 'Khu vực Quảng Điền có mùa mưa bão cuối năm; cần xác nhận lịch mở cửa thực tế của bể học đường hoặc chọn bể trong nhà tại trung tâm Huế.' },
      ],
    },
    en: {
      advice:
        'Quang Dien Commune (formed from former Sia Town and Quang Phuoc, Quang An, Quang Tho) has school-based swim training at Sia Town Primary School No. 1 during summer campaigns. For year-round public or heated pools, learners usually travel into central Hue (01 Ha Huy Tap or 62 To Huu).',
      notes: [
        { label: 'Local venue', value: 'Sia Town Primary School No. 1 pool (focused on seasonal school and drowning-prevention lessons).' },
        { label: 'Nearby city pools', value: 'Thuan An Beach Pool, Hue Provincial Sports Center (01 Ha Huy Tap), and Star Fitness heated indoor pool (62 To Huu).' },
        { label: 'Seasonal note', value: 'Outdoor school pools run mainly in warm months; confirm year-round schedules before visiting.' },
      ],
    },
  },
  'hoc-boi-hue/thanh-thuy': {
    vi: {
      advice:
        'Phường Thanh Thủy (hợp nhất Thủy Dương, Thủy Phương, Thủy Thanh thuộc TX. Hương Thủy cũ) có Bể bơi Trung tâm TDTT Hương Thủy nằm tại khu vực Sân vận động phường Thủy Dương cũ, rất thuận tiện qua trục Quốc lộ 1A / Nguyễn Tất Thành. Người học muốn có nhiều lựa chọn lớp kèm 1:1 hoặc bể nước ấm cũng chỉ mất vài phút di chuyển sang cụm An Cựu City – Hồ Đắc Di lân cận.',
      notes: [
        { label: 'Điểm bơi trọng điểm', value: 'Bể bơi Trung tâm TDTT Hương Thủy (khu vực SVĐ Thủy Dương cũ) phục vụ bơi tự do và các lớp thanh thiếu nhi.' },
        { label: 'Lựa chọn giáp ranh', value: 'Cụm bể KĐT An Cựu City và Bể bơi Dolphin An Cựu (67 Tôn Thất Dương Kỵ / 45 Hồ Đắc Di) ngay sát ranh giới phía Bắc Thanh Thủy.' },
        { label: 'Di chuyển & chuẩn bị', value: 'Kết nối nhanh theo trục Nguyễn Tất Thành – Hoàng Quốc Việt; nên hỏi trước giờ mở cửa theo mùa nắng/mưa.' },
      ],
    },
    en: {
      advice:
        'Thanh Thuy Ward (uniting Thuy Duong, Thuy Phuong, and Thuy Thanh) is served locally by Huong Thuy Sports Center Pool near the former Thuy Duong Stadium off Nguyen Tat Thanh / QL1A. Nearby An Cuu City and Dolphin An Cuu pools sit just across the northern ward boundary.',
      notes: [
        { label: 'Local venue', value: 'Huong Thuy Sports Center Pool (former Thuy Duong Stadium area) for local lap swimming and youth classes.' },
        { label: 'Nearby alternatives', value: 'An Cuu City Pool and Dolphin An Cuu Pool (45 Ho Dac Di / 67 Ton That Duong Ky) minutes away.' },
        { label: 'Access', value: 'Quick access along Nguyen Tat Thanh – Hoang Quoc Viet; confirm seasonal opening hours before going.' },
      ],
    },
  },
  'hoc-boi-tphcm/long-hai': {
    vi: {
      advice:
        'Xã Long Hải (hợp nhất thị trấn Long Hải, Phước Tỉnh, Phước Hưng) đặc thù là vùng du lịch biển nên các hồ bơi nước ngọt tập trung tại khu dã ngoại Zenna Pool Camp (ấp Tân Phước, Phước Tỉnh cũ) và các resort dọc Quốc lộ 44 như Long Hải Beach Resort. Khi cần học kỹ thuật bài bản ở hồ công cộng tiêu chuẩn có làn 25–50m, cư dân thường di chuyển khoảng 15 phút về Hồ bơi Trung tâm TDTT Bà Rịa.',
      notes: [
        { label: 'Hồ nước ngọt tại chỗ', value: 'Zenna Pool Camp (vé tham khảo 50.000–80.000đ/người) và Hồ bơi Long Hải Beach Resort (cần hỏi lễ tân chính sách vé ngày).' },
        { label: 'Hồ tập bài bản gần nhất', value: 'Hồ bơi Trung tâm TDTT Bà Rịa (đường 27 Tháng 4) hoặc cụm hồ TP. Vũng Tàu cũ dọc trục ĐT44A / Quốc lộ 51B.' },
        { label: 'Lưu ý học bơi vùng biển', value: 'Ưu tiên học vững kỹ năng đứng nước và thả nổi ngửa ở hồ nước ngọt có cứu hộ trước khi bơi ngoài bãi biển.' },
      ],
    },
    en: {
      advice:
        'Long Hai Commune (merging Long Hai Town, Phuoc Tinh, and Phuoc Hung) features freshwater resort and camp pools such as Zenna Pool Camp (Phuoc Tinh) and Long Hai Beach Resort along Highway 44. For structured 25m/50m lane coaching, residents commonly head 15 minutes to Ba Ria Sports Center Pool.',
      notes: [
        { label: 'Local pools', value: 'Zenna Pool Camp (day pass roughly 50,000–80,000 VND) and Long Hai Beach Resort (confirm walk-in day access at reception).' },
        { label: 'Nearest lap training', value: 'Ba Ria Sports Center Pool (27 Thang 4 Street) for public lanes and structured coaching.' },
        { label: 'Coastal safety note', value: 'Build confident back-floating and treading water in a supervised freshwater pool before ocean swimming.' },
      ],
    },
  },
  'hoc-boi-tphcm/dau-tieng': {
    vi: {
      advice:
        'Xã Dầu Tiếng (hợp nhất thị trấn Dầu Tiếng, Định An, Định Thành, Định Hiệp) có Hồ bơi Dầu Tiếng nằm trên đường Yết Kiêu (khu phố 2, thị trấn Dầu Tiếng cũ) phục vụ sinh hoạt bơi lội tại chỗ. Đối với nhu cầu học với nhiều HLV chuyên trách hoặc tổ hợp TDTT quy mô lớn hơn, người học có thể tham khảo trục đường 30 Tháng 4 tại Trung tâm TDTT Bến Cát.',
      notes: [
        { label: 'Điểm bơi trung tâm', value: 'Hồ bơi Dầu Tiếng tại đường Yết Kiêu, khu phố 2 (liên hệ trực tiếp quầy vé để kiểm tra giờ mở cửa và giá vé lượt).' },
        { label: 'Lựa chọn mở rộng', value: 'Hồ bơi Trung tâm TDTT Bến Cát (đường 30 Tháng 4) cho các lớp kèm nhóm nhỏ và rèn luyện kỹ thuật.' },
        { label: 'Di chuyển', value: 'Nên xác nhận lịch mở cửa ca sáng/chiều theo mùa mưa và mùa nắng trước khi đưa trẻ nhỏ đi.' },
      ],
    },
    en: {
      advice:
        'Dau Tieng Commune (former Dau Tieng Town and Dinh An, Dinh Thanh, Dinh Hiep) has Dau Tieng Swimming Pool on Yet Kieu Street (Quarter 2). Learners looking for broader coaching options also travel along the DT744/QL13 corridor to Ben Cat Sports Center Pool.',
      notes: [
        { label: 'Local pool', value: 'Dau Tieng Swimming Pool on Yet Kieu Street, Quarter 2 (check current walk-in hours and ticket rates on site).' },
        { label: 'Regional option', value: 'Ben Cat Sports Center Pool (30 Thang 4 Street) for structured adult and kids lessons.' },
        { label: 'Planning tip', value: 'Confirm seasonal opening hours and instructor availability before bringing young children.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/dong-nguyen': {
    vi: {
      advice:
        'Phường Đồng Nguyên (hợp nhất Trang Hạ, Đồng Kỵ, Đồng Nguyên thuộc Từ Sơn) có tiện ích Bể bơi Khu đô thị Vườn Sen ngay trục Tỉnh lộ 277. Ngay sát địa bàn, người học có thể tiếp cận Bể bơi Bốn Mùa ĐH Thể Dục Thể Thao Bắc Ninh (đường Nguyễn Văn Cừ, Từ Sơn) — cơ sở đào tạo thể thao có nước ấm và đội ngũ chuyên môn cao.',
      notes: [
        { label: 'Điểm bơi tại địa bàn & lân cận', value: 'Bể bơi KĐT Vườn Sen (TL277, Đồng Kỵ) và Bể bơi Bốn Mùa ĐH TDTT Bắc Ninh (Nguyễn Văn Cừ, Từ Sơn).' },
        { label: 'Mùa đông', value: 'Ưu tiên bể bốn mùa trong nhà của ĐH TDTT Bắc Ninh hoặc cụm bể Yên Phong lân cận để không bị gián đoạn lịch tập.' },
        { label: 'Di chuyển', value: 'Kết nối thuận tiện theo trục Tỉnh lộ 277 và đường Nguyễn Văn Cừ trung tâm Từ Sơn.' },
      ],
    },
    en: {
      advice:
        'Dong Nguyen Ward (Trang Ha, Dong Ky, and Dong Nguyen in Tu Son) includes the Vuon Sen Urban Area pool on Provincial Road 277. Just minutes away on Nguyen Van Cu Street sits Bac Ninh Sports University Four-Season Pool, offering heated indoor training year-round.',
      notes: [
        { label: 'Local & nearby pools', value: 'Vuon Sen Urban Area Pool (TL277, Dong Ky) and Bac Ninh Sports University Four-Season Pool (Nguyen Van Cu).' },
        { label: 'Winter lessons', value: 'Use the heated indoor university pool during cold northern months for uninterrupted training.' },
        { label: 'Access', value: 'Direct routes along Provincial Road 277 and Nguyen Van Cu in central Tu Son.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/nam-nha-trang': {
    vi: {
      advice:
        'Phường Nam Nha Trang (gồm Phước Hải, Phước Long, Vĩnh Trường, Vĩnh Thái, Phước Đồng) tập trung quanh trục Tố Hữu – Lê Hồng Phong với điểm bơi trong nhà nổi bật là Hồ bơi Venus Fitness & Yoga (Tầng 4, Tòa nhà CT2 VCN Phước Hải). Cư dân khu vực này cũng dễ dàng kết nối sang Hồ bơi Không Quân (75/1 Nguyễn Thị Minh Khai) hoặc Hồ bơi Yersin chỉ trong 5–10 phút.',
      notes: [
        { label: 'Bể trong nhà tại khu vực', value: 'Hồ bơi Venus Fitness & Yoga tại tầng 4 CT2 VCN Phước Hải (đường Tố Hữu) — mát mẻ, tránh nắng gió biển.' },
        { label: 'Bể lân cận trung tâm', value: 'Hồ bơi Không Quân (75/1 Minh Khai) và Hồ bơi Yersin (10–12 Yersin) cho các ca bơi sáng sớm và học kèm.' },
        { label: 'Lưu ý đăng ký', value: 'Kiểm tra chính sách thẻ hội viên/vé lượt khách ngoài tại Venus VCN Phước Hải trước khi sắp xếp giáo viên kèm riêng.' },
      ],
    },
    en: {
      advice:
        'Nam Nha Trang Ward (covering Phuoc Hai, Phuoc Long, Vinh Truong, Vinh Thai, and Phuoc Dong) centers on the To Huu – Le Hong Phong corridor, anchored by the indoor Venus Fitness & Yoga Pool (4th Floor, CT2 VCN Phuoc Hai). Air Force Pool (75/1 Nguyen Thi Minh Khai) and Yersin Pool are within 5–10 minutes.',
      notes: [
        { label: 'Indoor local pool', value: 'Venus Fitness & Yoga Pool (4F CT2 VCN Phuoc Hai, To Huu Street) — shaded from midday sun and coastal wind.' },
        { label: 'Nearby city options', value: 'Air Force Pool (75/1 Minh Khai) and Yersin Pool (10–12 Yersin) for early morning lap sessions.' },
        { label: 'Visitor check', value: 'Confirm day-pass vs membership rules and external coach permissions at VCN Phuoc Hai reception.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/tay-nha-trang': {
    vi: {
      advice:
        'Phường Tây Nha Trang (hợp nhất Ngọc Hiệp, Phương Sài, Vĩnh Ngọc, Vĩnh Thạnh, Vĩnh Hiệp, Vĩnh Trung) có tổ hợp hồ bơi khoáng nóng I-Resort tại thôn Xuân Ngọc (Vĩnh Ngọc cũ). Với nhu cầu học bơi kỹ thuật 25m hoặc bơi kèm cho trẻ em hằng tuần, người dân khu Phương Sài – Ngọc Hiệp – Vĩnh Thạnh thường đi dọc đường 23 Tháng 10 về Hồ bơi Yersin (10–12 Yersin) hoặc Hồ bơi Diên Khánh.',
      notes: [
        { label: 'Điểm bơi tại địa bàn', value: 'Hệ thống hồ bơi Khoáng nóng I-Resort Nha Trang (tổ 19 Xuân Ngọc, Vĩnh Ngọc cũ) phục vụ theo vé khu du lịch.' },
        { label: 'Hồ học kỹ thuật gần nhất', value: 'Hồ bơi Yersin (10–12 Yersin) ở phía Đông và Hồ bơi Trung tâm Thể thao Diên Khánh ở phía Tây dọc trục 23/10.' },
        { label: 'Lưu ý di chuyển', value: 'Trục đường 23 Tháng 10 và Lương Định Của kết nối thẳng vào trung tâm Nha Trang chỉ mất khoảng 10–15 phút.' },
      ],
    },
    en: {
      advice:
        'Tay Nha Trang Ward (Ngoc Hiep, Phuong Sai, Vinh Ngoc, Vinh Thanh, Vinh Hiep, Vinh Trung) hosts I-Resort Mineral Pools in Xuan Ngoc (Vinh Ngoc). For weekly lap lessons and kids coaching, residents along 23 Thang 10 Street typically head to Yersin Pool (10–12 Yersin) or Dien Khanh Sports Center.',
      notes: [
        { label: 'Local complex', value: 'I-Resort Nha Trang mineral pools & water park in Xuan Ngoc (day admission packages).' },
        { label: 'Nearest coaching pools', value: 'Yersin Pool (10–12 Yersin) toward central Nha Trang or Dien Khanh Sports Center to the west.' },
        { label: 'Access', value: 'Straight 10–15 minute ride along 23 Thang 10 Street into downtown Nha Trang.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/van-ninh': {
    vi: {
      advice:
        'Xã Vạn Ninh (hợp nhất thị trấn Vạn Giã, Vạn Phú, Vạn Lương) có Hồ bơi An Hòa tại thôn 9 phục vụ sinh hoạt bơi lội địa phương và các lớp cứu đuối, cùng điểm phổ cập bơi học đường tại Trường Tiểu học Vạn Giã 2. Với bể chuyên thể thao quy mô lớn hơn, người học có thể di chuyển theo Quốc lộ 1A về Hồ bơi Trung tâm TDTT Ninh Hòa.',
      notes: [
        { label: 'Điểm bơi tại chỗ', value: 'Hồ bơi An Hòa (thôn 9, Vạn Ninh) và các lớp bơi học đường theo mùa tại khu vực Vạn Giã.' },
        { label: 'Lựa chọn mở rộng', value: 'Hồ bơi Trung tâm TDTT Ninh Hòa (đường Trần Quý Cáp) theo trục Quốc lộ 1A về phía Nam.' },
        { label: 'Lưu ý cho phụ huynh', value: 'Kiểm tra trước lịch mở cửa cho khách lẻ và khung giờ tránh nắng gắt (ưu tiên 05:30–08:00 hoặc sau 16:00).' },
      ],
    },
    en: {
      advice:
        'Van Ninh Commune (former Van Gia Town, Van Phu, Van Luong) has An Hoa Pool in Hamlet 9 for community swimming and drowning-prevention sessions, alongside seasonal school programs at Van Gia 2 Primary School. Larger municipal facilities are south along QL1A at Ninh Hoa Sports Center.',
      notes: [
        { label: 'Local venue', value: 'An Hoa Pool (Hamlet 9, Van Ninh) and seasonal school pools in Van Gia.' },
        { label: 'Nearby municipal pool', value: 'Ninh Hoa Sports Center Pool (Tran Quy Cap Street) south along National Highway 1A.' },
        { label: 'Timing tip', value: 'Confirm public walk-in hours and choose early morning or post-16:00 slots to avoid midday heat.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/bao-an': {
    vi: {
      advice:
        'Phường Bảo An (hợp nhất Phước Mỹ, Bảo An, Thành Hải thuộc TP. Phan Rang - Tháp Chàm cũ, nay thuộc Khánh Hòa) chưa ghi nhận bể bơi công cộng lớn ngay trong ranh giới phường. Người dân Bảo An thường di chuyển khoảng 10 phút vào trung tâm Phan Rang để học tại Hồ bơi Khách sạn Mường Thanh (49 đường 16/4) hoặc các resort dọc đường Yên Ninh (Ninh Chữ).',
      notes: [
        { label: 'Điểm học phổ biến lân cận', value: 'Hồ bơi Khách sạn Mường Thanh Phan Rang (49 đường 16/4) — nơi nhiều lớp kèm riêng 1:1 khu vực Phan Rang tổ chức tập.' },
        { label: 'Hồ resort tham khảo', value: 'Hồ bơi Long Thuận Hotel & Resort hoặc Hoàn Mỹ Resort trên trục Yên Ninh (xác nhận vé khách ngoài tại lễ tân).' },
        { label: 'Lưu ý di chuyển', value: 'Kết nối nhanh theo trục Thống Nhất – Quốc lộ 27 – đường 16/4 vào trung tâm Phan Rang.' },
      ],
    },
    en: {
      advice:
        'Bao An Ward (former Phuoc My, Bao An, and Thanh Hai in Phan Rang - Thap Cham, now Khanh Hoa) currently has no large public pool within ward borders. Most learners commute about 10 minutes into central Phan Rang for coaching at Muong Thanh Hotel Pool (49 16/4 Street) or Yen Ninh coastal resorts.',
      notes: [
        { label: 'Nearest coaching pool', value: 'Muong Thanh Phan Rang Hotel Pool (49 16/4 Street), frequently used for 1-on-1 and kids lessons.' },
        { label: 'Resort alternatives', value: 'Long Thuan Resort and Hoan My Resort along Yen Ninh Beach Road (confirm walk-in day passes).' },
        { label: 'Access', value: 'Quick 10-minute ride along Thong Nhat / QL27 into downtown Phan Rang.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/truong-sa': {
    vi: {
      advice:
        'Đặc khu Trường Sa là địa bàn hải đảo đặc thù của tỉnh Khánh Hòa, hiện dữ liệu danh bạ trên đất liền chưa ghi nhận hồ bơi dịch vụ dân sự tại các đảo. Các lớp huấn luyện bơi và kỹ năng sinh tồn biển tại đây gắn với công tác quốc phòng, dân sinh tại chỗ; thân nhân hoặc học viên trên đất liền có thể tra cứu các hồ bơi tại Cam Ranh và Nha Trang.',
      notes: [
        { label: 'Đặc thù địa bàn', value: 'Địa bàn hải đảo xa bờ; chưa có cơ sở hồ bơi thương mại bán vé cho khách phổ thông trong dữ liệu.' },
        { label: 'Tham chiếu đất liền', value: 'Các cụm hồ bơi gần cảng Cam Ranh (đường Nguyễn Tất Thành, Phạm Văn Đồng) và trung tâm Nha Trang.' },
        { label: 'Kỹ năng ưu tiên', value: 'Chú trọng kỹ năng đứng nước dài hơi, thả nổi ngửa và giữ bình tĩnh khi gặp sóng dòng.' },
      ],
    },
    en: {
      advice:
        'Truong Sa Special Zone comprises offshore islands in Khanh Hoa Province without commercial public swimming pools listed in the mainland directory. Mainland learners and families can browse supervised pools in Cam Ranh and Nha Trang.',
      notes: [
        { label: 'Area context', value: 'Offshore island special zone; no commercial walk-in pool facilities recorded.' },
        { label: 'Mainland reference', value: 'Public and salt-electrolysis pools in Cam Ranh (Nguyen Tat Thanh / Pham Van Dong) and Nha Trang.' },
        { label: 'Priority skills', value: 'Focus on endurance treading water and calm back-floating for open-water safety.' },
      ],
    },
  },
  'hoc-boi-lam-dong/1-bao-loc': {
    vi: {
      advice:
        'Phường 1 Bảo Lộc (hợp nhất Phường 1, Lộc Phát, Lộc Thanh) có điểm bơi trung tâm là Hồ bơi Khách sạn Seri Bảo Lộc (27 Hai Bà Trưng, sát hồ Đồng Nai). Vì khí hậu cao nguyên Bảo Lộc thường se lạnh và hay có mưa chiều, học viên nên kiểm tra hệ thống mái che hoặc tham khảo thêm Hồ bơi Thiên An có mái che (816/20 Trần Phú, Phường 3 Bảo Lộc).',
      notes: [
        { label: 'Điểm bơi trung tâm', value: 'Hồ bơi Khách sạn Seri Bảo Lộc (27 Hai Bà Trưng, bên hồ Đồng Nai).' },
        { label: 'Lựa chọn có mái che gần nhất', value: 'Hồ bơi Thiên An (816/20 Trần Phú, hướng Lộc Châu – Phường 3 Bảo Lộc) thuận tiện tránh mưa.' },
        { label: 'Lưu ý khí hậu cao nguyên', value: 'Ưu tiên khung giờ ấm nhất trong ngày (09:00–11:00 hoặc 14:00–16:30) và chuẩn bị khăn giữ ấm ngay khi lên bờ.' },
      ],
    },
    en: {
      advice:
        'Ward 1 Bao Loc (former Ward 1, Loc Phat, and Loc Thanh) is anchored by Seri Bao Loc Hotel Pool (27 Hai Ba Trung, beside Dong Nai Lake). Because Bao Loc’s highland weather turns cool and rainy in afternoons, learners also check roofed Thien An Pool (816/20 Tran Phu in Ward 3 Bao Loc).',
      notes: [
        { label: 'Central venue', value: 'Seri Bao Loc Hotel Pool (27 Hai Ba Trung Street, near Dong Nai Lake).' },
        { label: 'Covered alternative', value: 'Thien An Pool (816/20 Tran Phu, Ward 3 Bao Loc) offers roofed protection during rain.' },
        { label: 'Highland timing tip', value: 'Schedule sessions during warmer midday or early afternoon windows and bring a warm towel.' },
      ],
    },
  },
  'hoc-boi-lam-dong/3-bao-loc': {
    vi: {
      advice:
        'Phường 3 Bảo Lộc (hợp nhất Lộc Tiến, Lộc Châu, Đại Lào) có Hồ bơi Thiên An (816/20 Trần Phú, Lộc Châu cũ) với diện tích mặt nước lớn và mái che phù hợp thời tiết mưa cao nguyên, cùng Khu vui chơi nước Lalapool trên đường Phan Chu Trinh (Lộc Tiến cũ). Cần hỏi trước giờ mở cửa theo ngày và nhiệt độ nước trước khi đưa trẻ nhỏ tới tập.',
      notes: [
        { label: 'Điểm bơi chính trong phường', value: 'Hồ bơi Thiên An (816/20 Trần Phú — rẽ hẻm 816 cách UBND Lộc Tiến cũ ~100m) và khu Lalapool (Phan Chu Trinh).' },
        { label: 'Ưu điểm thực tế', value: 'Hồ Thiên An có mái che rộng, phân khu mực nước cho cả trẻ em lẫn người lớn.' },
        { label: 'Chuẩn bị khi đi bơi', value: 'Mang mũ bơi, kính bơi và áo khoác giữ ấm cho bé sau khi lên khỏi mặt nước tại vùng cao.' },
      ],
    },
    en: {
      advice:
        'Ward 3 Bao Loc (Loc Tien, Loc Chau, and Dai Lao) features roofed Thien An Pool (816/20 Tran Phu, former Loc Chau) and Lalapool family water area on Phan Chu Trinh (former Loc Tien). Confirm daily hours and water temperature before bringing younger learners.',
      notes: [
        { label: 'Local venues', value: 'Thien An Pool (816/20 Tran Phu, near former Loc Tien center) and Lalapool (Phan Chu Trinh).' },
        { label: 'Key advantage', value: 'Thien An offers a large roofed pool suitable for rainy highland afternoons.' },
        { label: 'Preparation', value: 'Pack swim caps, goggles, and a warm robe/jacket for exiting the water in cool highland air.' },
      ],
    },
  },
  'hoc-boi-an-giang/tan-chau': {
    vi: {
      advice:
        'Phường Tân Châu (hợp nhất Long Thạnh và Long Sơn) có điểm tập bơi trọng tâm là Hồ bơi Sân vận động Tân Châu tại số 1 Võ Văn Kiệt — nơi CLB Bơi lội Tân Châu tổ chức các khóa học bơi từ 6 tuổi và kỹ năng sinh tồn. Phụ huynh có con nhỏ cũng nên theo dõi thêm các đợt phổ cập bơi miễn phí mùa hè do địa phương phối hợp tổ chức.',
      notes: [
        { label: 'Điểm bơi tại chỗ', value: 'Hồ bơi Sân vận động Tân Châu (Số 1 Võ Văn Kiệt) với lớp cơ bản đến nâng cao cho trẻ từ 6 tuổi và người lớn.' },
        { label: 'Kỹ năng ưu tiên vùng sông', value: 'Tập trung kỹ năng thở nước, nổi ngửa tự cứu và đứng nước ở khu vực có cứu hộ giám sát.' },
        { label: 'Lịch tập thuận tiện', value: 'Xác nhận ca sáng/chiều tại cổng sân vận động và tránh bơi vào khung nắng gắt giữa trưa.' },
      ],
    },
    en: {
      advice:
        'Tan Chau Ward (Long Thanh and Long Son) is served locally by Tan Chau Stadium Pool at 1 Vo Van Kiet Street, where Tan Chau Swimming Club hosts survival and technique classes for ages 6+ and adults.',
      notes: [
        { label: 'Local venue', value: 'Tan Chau Stadium Pool (1 Vo Van Kiet) offering beginner and survival swimming classes.' },
        { label: 'River-delta safety focus', value: 'Prioritize rhythmic breathing, back-floating, and treading water under supervision.' },
        { label: 'Schedule check', value: 'Confirm morning and late-afternoon session times directly at the stadium desk.' },
      ],
    },
  },
  'hoc-boi-an-giang/cho-moi': {
    vi: {
      advice:
        'Xã Chợ Mới (hợp nhất thị trấn Chợ Mới, Kiến An, Kiến Thành) có sẵn hai điểm bơi ngay trung tâm: Hồ bơi Sóng Xanh trên đường Nguyễn Văn Hưởng (SĐT 0906.993.936) chuyên mở lớp theo khóa cho trẻ từ 6 tuổi và người lớn, cùng Hồ bơi Huyện Chợ Mới trên đường Trần Hưng Đạo (SĐT 0296.3883.344).',
      notes: [
        { label: 'Điểm học có khóa bài bản', value: 'Hồ bơi Sóng Xanh (đường Nguyễn Văn Hưởng — SĐT 0906.993.936) có khóa dạy bơi ếch, bơi sải và sinh tồn.' },
        { label: 'Hồ công cộng trung tâm', value: 'Hồ bơi Huyện Chợ Mới (đường Trần Hưng Đạo — SĐT 0296.3883.344) gần khu công viên.' },
        { label: 'Lưu ý trước khi đến', value: 'Gọi trước một trong hai số trên để xác nhận lịch khai giảng ca mới và giá vé bơi tự do.' },
      ],
    },
    en: {
      advice:
        'Cho Moi Commune (former Cho Moi Town, Kien An, Kien Thanh) has two central pools: Song Xanh Pool on Nguyen Van Huong Street (0906.993.936) offering structured 20-session courses for ages 6+ and adults, and Cho Moi District Public Pool on Tran Hung Dao Street (0296.3883.344).',
      notes: [
        { label: 'Structured lessons', value: 'Song Xanh Pool (Nguyen Van Huong St, tel: 0906.993.936) for breaststroke, freestyle, and survival courses.' },
        { label: 'Public district pool', value: 'Cho Moi District Pool (Tran Hung Dao St, tel: 0296.3883.344) near the central park.' },
        { label: 'Booking tip', value: 'Call ahead to confirm current course intake dates and walk-in admission fees.' },
      ],
    },
  },
  'hoc-boi-an-giang/co-to': {
    vi: {
      advice:
        'Xã Cô Tô (hợp nhất thị trấn Cô Tô, Tà Đảnh, Tân Tuyến thuộc khu vực Tri Tôn) hiện chưa ghi nhận bể bơi thương mại quy mô lớn hoạt động cố định trong danh bạ. Vào dịp hè, phụ huynh cần theo dõi lịch lắp đặt bể bơi di động phổ cập tại trường học địa phương hoặc di chuyển về hướng Hồ bơi Yết Kiêu Long Xuyên (88 Nguyễn Xí) khi cần lớp kèm chuyên sâu.',
      notes: [
        { label: 'Thực tế địa bàn', value: 'Chưa có hồ bơi dịch vụ lớn mở quanh năm trong danh bạ; chủ yếu có hoạt động phổ cập bơi hè theo trường/xã.' },
        { label: 'Bể tiêu chuẩn gần nhất', value: 'Di chuyển theo trục ĐT941 / QL91 về Hồ bơi Yết Kiêu Long Xuyên (88 Nguyễn Xí, P. Mỹ Bình).' },
        { label: 'Cảnh báo an toàn', value: 'Tuyệt đối không cho trẻ tự tập bơi tại hồ đá, kênh mương hoặc suối khu vực đồi núi khi không có cứu hộ.' },
      ],
    },
    en: {
      advice:
        'Co To Commune (former Co To Town, Ta Danh, and Tan Tuyen in Tri Ton) has no permanent commercial pool recorded in the directory. Families rely on seasonal school portable pools during summer or travel to Yet Kieu Long Xuyen Pool (88 Nguyen Xi) for year-round coaching.',
      notes: [
        { label: 'Local status', value: 'No permanent commercial swim center listed; check summer school portable pool programs.' },
        { label: 'Nearest full facility', value: 'Yet Kieu Pool in Long Xuyen (88 Nguyen Xi, My Binh Ward) via DT941 / QL91.' },
        { label: 'Safety note', value: 'Never allow unsupervised swimming in local quarries, canals, or seasonal streams.' },
      ],
    },
  },
  'hoc-boi-hai-phong/tu-ky': {
    vi: {
      advice:
        'Xã Tứ Kỳ (hợp nhất thị trấn Tứ Kỳ, Minh Đức, Quang Khải, Quang Phục) có Bể bơi Bích Đồng tại thôn Bích Đồng chuyên tổ chức lớp bơi cơ bản và phòng chống đuối nước cho trẻ từ 6 tuổi, cùng hoạt động bơi học đường tại các trường tiểu học dịp hè. Vào mùa đông lạnh, người học có thể di chuyển lên bể bốn mùa Paradise Pool tại trung tâm Hải Phòng.',
      notes: [
        { label: 'Điểm bơi tại địa phương', value: 'Bể bơi Bích Đồng (thôn Bích Đồng, Tứ Kỳ) nhận dạy bơi cơ bản và sinh tồn theo mùa.' },
        { label: 'Bể bốn mùa lân cận', value: 'Di chuyển lên trung tâm Hải Phòng (Paradise Pool – Lê Hồng Phong hoặc Aqua-Tots Dương Kinh) nếu muốn học mùa lạnh.' },
        { label: 'Lưu ý cho phụ huynh', value: 'Xác nhận sĩ số lớp và độ sâu khu nước nông trực tiếp tại bể Bích Đồng trước khi đăng ký cho bé.' },
      ],
    },
    en: {
      advice:
        'Tu Ky Commune (former Tu Ky Town, Minh Duc, Quang Khai, Quang Phuc) is served locally by Bich Dong Pool in Bich Dong Hamlet offering basic and drowning-prevention classes for children aged 6+, alongside summer school programs. For heated winter swimming, head to Paradise Pool in central Hai Phong.',
      notes: [
        { label: 'Local pool', value: 'Bich Dong Pool (Bich Dong Hamlet) for seasonal youth and beginner lessons.' },
        { label: 'Heated option', value: 'Paradise Four-Season Pool (Le Hong Phong, Hai Phong) during colder winter months.' },
        { label: 'Parent check', value: 'Verify class size and shallow-end depth directly at Bich Dong Pool before enrolling.' },
      ],
    },
  },
  'hoc-boi-hai-phong/ha-bac': {
    vi: {
      advice:
        'Xã Hà Bắc (hợp nhất Tân Việt, Cẩm Việt, Hồng Lạc thuộc khu vực Thanh Hà cũ) hiện chưa ghi nhận bể bơi thương mại cố định trong danh bạ, chủ yếu tiếp cận các lớp phổ cập hè tại trường học hoặc cụm xã lân cận. Để học bài bản với nước lọc tuần hoàn và cứu hộ túc trực, người học có thể đi về trung tâm Hải Phòng (Paradise Pool, Bến Bính, Aqua-Tots).',
      notes: [
        { label: 'Thực tế địa bàn', value: 'Chưa có bể bơi dịch vụ lớn mở quanh năm trong ranh giới xã; thường tập trung theo đợt phổ cập hè.' },
        { label: 'Bể gần & bốn mùa', value: 'Cụm bể nội thành Hải Phòng (Paradise Pool – Ngô Quyền, Bến Bính – Hồng Bàng, Aqua-Tots – Dương Kinh).' },
        { label: 'Lưu ý an toàn sông ngòi', value: 'Khu vực nhiều sông rạch nên ưu tiên trang bị kỹ năng nổi ngửa và đứng nước cho học sinh.' },
      ],
    },
    en: {
      advice:
        'Ha Bac Commune (Tan Viet, Cam Viet, and Hong Lac in former Thanh Ha) has no permanent commercial swim center listed locally, relying primarily on seasonal school initiatives. Residents travel to central Hai Phong (Paradise Pool, Ben Binh, or Aqua-Tots) for year-round indoor lessons.',
      notes: [
        { label: 'Local status', value: 'No year-round commercial pool recorded inside the commune; check local summer school classes.' },
        { label: 'City options', value: 'Paradise Pool (Ngo Quyen), Ben Binh Pool (Hong Bang), and Aqua-Tots (Duong Kinh).' },
        { label: 'Safety priority', value: 'Focus on back-floating and treading water given surrounding rivers and canals.' },
      ],
    },
  },
  'hoc-boi-phu-tho/phu-my': {
    vi: {
      advice:
        'Xã Phú Mỹ (hợp nhất Liên Hoa, Lệ Mỹ, Phú Mỹ thuộc Phù Ninh cũ) hiện chưa có bể bơi thương mại cố định trong dữ liệu địa phương. Với khoảng cách thuận tiện theo Quốc lộ 2 hoặc ĐT325 về trung tâm Việt Trì, cư dân Phú Mỹ thường chọn Bể bơi Happy Land (1606A Hùng Vương), Bể bơi Khu Liên hợp TDTT tỉnh Phú Thọ hoặc bể bốn mùa Minh Phương.',
      notes: [
        { label: 'Thực tế địa bàn', value: 'Chưa ghi nhận bể dịch vụ lớn trong xã Phú Mỹ; ưu tiên kiểm tra bể phổ cập trường học vào tháng 5–8.' },
        { label: 'Cụm bể trung tâm Việt Trì', value: 'Bể bơi Khu Liên hợp TDTT tỉnh (đường Hùng Vương), Happy Land Việt Trì và Bể bốn mùa Minh Phương.' },
        { label: 'Mùa học thuận lợi', value: 'Mùa hè từ tháng 4–9 phù hợp mọi bể; mùa lạnh chọn bể bốn mùa Minh Phương tại KĐT Minh Phương.' },
      ],
    },
    en: {
      advice:
        'Phu My Commune (Lien Hoa, Le My, Phu My in former Phu Ninh) has no permanent commercial pool listed locally. Residents commute along QL2 / DT325 into central Viet Tri for Happy Land Pool (1606A Hung Vuong), Phu Tho Provincial Sports Complex, or Minh Phuong Four-Season Pool.',
      notes: [
        { label: 'Local status', value: 'No permanent commercial pool recorded inside Phu My; check summer school programs.' },
        { label: 'Viet Tri options', value: 'Phu Tho Sports Complex (Hung Vuong St), Happy Land Pool, and Minh Phuong Four-Season Pool.' },
        { label: 'Winter tip', value: 'Use Minh Phuong Four-Season Pool for heated indoor sessions during cold months.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/vinh-thuc': {
    vi: {
      advice:
        'Xã Vĩnh Thực (gồm Vĩnh Trung và Vĩnh Thực) là xã đảo thuộc khu vực Móng Cái cũ nên chưa có bể bơi dịch vụ nước ngọt trong danh bạ. Việc rèn luyện kỹ năng bơi an toàn cho trẻ em địa phương gắn với chương trình phổ cập hè; khi vào đất liền hoặc học tại Hạ Long, có thể tham khảo Cung Quy hoạch – Hội chợ và Khu Liên hợp Thể thao Quảng Ninh (Đại Yên).',
      notes: [
        { label: 'Đặc thù xã đảo', value: 'Xã đảo tách biệt đất liền; chưa có cơ sở bể bơi thương mại mở bán vé lượt trong dữ liệu.' },
        { label: 'Bể tiêu chuẩn trên đất liền', value: 'Nhà thi đấu Thể thao Dưới nước Quảng Ninh (Đại Yên), Cung Quy hoạch (Trần Quốc Nghiễn) hoặc bể khu vực Hạ Long.' },
        { label: 'Lưu ý an toàn', value: 'Luôn mặc áo phao khi di chuyển xuồng/tàu và tập kỹ năng nổi ngửa giữ sức trong vùng nước sâu.' },
      ],
    },
    en: {
      advice:
        'Vinh Thuc Commune (Vinh Trung and Vinh Thuc) is an island commune off Mong Cai without commercial freshwater pools in the local directory. Mainland learners across Quang Ninh use the Provincial Aquatic Sports Arena (Dai Yen) or Central Luxury / Exhibition Complex pools in Ha Long.',
      notes: [
        { label: 'Island context', value: 'Offshore island commune with no commercial ticketed pool listed locally.' },
        { label: 'Mainland venues', value: 'Quang Ninh Aquatic Sports Arena (Dai Yen) and indoor hotel/exhibition pools in Ha Long.' },
        { label: 'Water safety', value: 'Always wear lifejackets on ferries/boats and prioritize calm back-floating skills.' },
      ],
    },
  },
  'hoc-boi-tuyen-quang/dong-tam': {
    vi: {
      advice:
        'Xã Đồng Tâm (hợp nhất Đồng Tiến, Tân Phước, Đồng Tâm thuộc Bắc Quang cũ) nằm trên trục kết nối vùng núi Hà Giang – Tuyên Quang cũ và hiện chưa có bể bơi thương mại cố định trong xã. Người học cần kiểm tra lịch mở lớp bơi di động hè tại trung tâm xã/huyện cũ hoặc di chuyển về cụm bể trung tâm như Khách sạn Yên Biên Luxury (Hà Giang) và Spa2 Ngọc Hà (Tuyên Quang).',
      notes: [
        { label: 'Thực tế địa bàn', value: 'Chưa ghi nhận bể bơi thương mại cố định trong xã Đồng Tâm; chủ yếu có lớp phổ cập hè theo trường.' },
        { label: 'Bể bốn mùa tham khảo', value: 'Bể bơi Khách sạn Yên Biên Luxury (517 Nguyễn Trãi, TP. Hà Giang cũ) hoặc Bể 4 Mùa Spa2 Ngọc Hà.' },
        { label: 'An toàn vùng núi', value: 'Cảnh giác lũ quét và dòng chảy xiết tại sông suối mùa mưa; chỉ học bơi tại bể có giám sát.' },
      ],
    },
    en: {
      advice:
        'Dong Tam Commune (Dong Tien, Tan Phuoc, Dong Tam in former Bac Quang) currently has no permanent commercial pool recorded locally. Residents check seasonal school programs or travel to regional hotel/four-season pools such as Yen Bien Luxury (517 Nguyen Trai) or Spa2 Ngoc Ha.',
      notes: [
        { label: 'Local status', value: 'No permanent commercial swim facility recorded; seasonal portable pools may open in summer.' },
        { label: 'Regional heated pools', value: 'Yen Bien Luxury Hotel Pool (517 Nguyen Trai, former Ha Giang) and Spa2 Ngoc Ha Four-Season Pool.' },
        { label: 'Safety reminder', value: 'Avoid river or stream swimming during rainy season flash floods; train only in supervised pools.' },
      ],
    },
  },
  'hoc-boi-tuyen-quang/yen-minh': {
    vi: {
      advice:
        'Xã Yên Minh (hợp nhất thị trấn Yên Minh cùng các xã Lao Và Chải, Hữu Vinh, Đông Minh, Vần Chải) là vùng cao nguyên đá nên khí hậu lạnh nhiều tháng trong năm và chưa có bể bơi thương mại cố định trong danh bạ. Việc tập bơi chủ yếu triển khai qua bể lắp ghép trường học vào tháng hè nắng ấm hoặc tại cụm bể bốn mùa TP. Hà Giang / Tuyên Quang.',
      notes: [
        { label: 'Thực tế vùng cao', value: 'Địa hình đồi núi và mùa đông lạnh; chưa có hồ bơi dịch vụ hoạt động quanh năm tại Yên Minh.' },
        { label: 'Cụm bể bốn mùa khu vực', value: 'Tổ hợp Bơi lội Bốn Mùa H2T Hà Giang (192 Lý Thường Kiệt) và Khách sạn Yên Biên Luxury.' },
        { label: 'Thời điểm học phù hợp', value: 'Ưu tiên tháng 5–8 nếu tập bể ngoài trời/bể trường học; chọn bể nước ấm có mái che vào mùa thu đông.' },
      ],
    },
    en: {
      advice:
        'Yen Minh Commune (former Yen Minh Town and surrounding highland communes) sits in a cool mountain plateau with no permanent commercial pool recorded locally. Lessons run mainly via summer school portable pools or indoor heated centers like H2T Four-Season Complex (192 Ly Thuong Kiet) and Yen Bien Luxury.',
      notes: [
        { label: 'Highland context', value: 'Cool mountain climate with no year-round commercial pool inside Yen Minh.' },
        { label: 'Regional indoor pools', value: 'H2T Four-Season Complex (192 Ly Thuong Kiet) and Yen Bien Luxury Hotel Pool.' },
        { label: 'Best season', value: 'May–August for local outdoor school programs; heated indoor pools in autumn and winter.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/thieu-hoa': {
    vi: {
      advice:
        'Xã Thiệu Hóa (hợp nhất thị trấn Thiệu Hóa và Thiệu Phúc, Thiệu Công, Thiệu Nguyên, Thiệu Long) có Bể bơi Thắng Thoa tại thôn Đông Mỹ (xã Thiệu Duy cũ) phục vụ bơi lội và các lớp phòng chống đuối nước dịp hè. Khi cần bể bốn mùa nước ấm hoặc tiêu chuẩn 50m quanh năm, cư dân dễ dàng đi dọc trục Quốc lộ 45 / Quốc lộ 47 về trung tâm TP. Thanh Hóa (Sun Sport Complex, Vinhomes Star City, VietKids).',
      notes: [
        { label: 'Điểm bơi tại địa phương', value: 'Bể bơi Thắng Thoa (thôn Đông Mỹ, Thiệu Duy) và các bể lắp ghép trường học tổ chức vào dịp hè.' },
        { label: 'Bể tiêu chuẩn & bốn mùa gần nhất', value: 'Sun Sport Complex (KĐT Nam TP, Đông Vệ), Bể bốn mùa Vinhomes Star City (Đông Hải) và VietKids.' },
        { label: 'Di chuyển', value: 'Cách trung tâm TP. Thanh Hóa khoảng 15–20 phút theo Quốc lộ 45, thuận tiện đi lại cho cả lớp tối.' },
      ],
    },
    en: {
      advice:
        'Thieu Hoa Commune (former Thieu Hoa Town and neighboring communes) has Thang Thoa Pool in Dong My Hamlet (former Thieu Duy) for seasonal swimming and drowning-prevention classes. Year-round heated and Olympic-sized pools in Thanh Hoa City (Sun Sport Complex, Vinhomes Star City) are 15–20 minutes away via QL45.',
      notes: [
        { label: 'Local venue', value: 'Thang Thoa Pool (Dong My Hamlet, Thieu Duy) and summer school portable pools.' },
        { label: 'City year-round pools', value: 'Sun Sport Complex (Dong Ve) and Vinhomes Star City Four-Season Pool (Dong Hai).' },
        { label: 'Commute', value: 'About 15–20 minutes into central Thanh Hoa City along National Highway 45.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/ayun-pa': {
    vi: {
      advice:
        'Phường Ayun Pa (hợp nhất Đoàn Kết, Sông Bờ, Cheo Reo, Hòa Bình thuộc TX. Ayun Pa) có Hồ bơi Trần Gia Sang tại số 44 Nguyễn Công Trứ (phường Đoàn Kết cũ). Hồ tách khu vực người lớn và trẻ em riêng biệt, phù hợp cho các lớp học bơi cơ bản và rèn luyện kỹ năng phòng chống đuối nước ngay tại địa phương mà không cần đi xa.',
      notes: [
        { label: 'Điểm bơi trung tâm', value: 'Hồ bơi Trần Gia Sang (Số 44 Nguyễn Công Trứ, Tổ 1, Đoàn Kết cũ) phục vụ cả trẻ em và người lớn.' },
        { label: 'An toàn cho trẻ em', value: 'Kiểm tra kỹ biển mực nước giữa hồ trẻ em và hồ người lớn trước khi cho bé xuống tập.' },
        { label: 'Lịch hoạt động', value: 'Hỏi trực tiếp tại hồ giờ mở cửa ca sáng/chiều và lịch khai giảng các lớp bơi hè.' },
      ],
    },
    en: {
      advice:
        'Ayun Pa Ward (uniting Doan Ket, Song Bo, Cheo Reo, and Hoa Binh) features Tran Gia Sang Pool at 44 Nguyen Cong Tru Street (former Doan Ket Ward), offering separated adult and children’s sections for local beginner and water-safety lessons.',
      notes: [
        { label: 'Local venue', value: 'Tran Gia Sang Pool (44 Nguyen Cong Tru, former Doan Ket) for kids and adult lessons.' },
        { label: 'Child safety', value: 'Always keep young learners in the designated shallow children’s zone.' },
        { label: 'Schedule', value: 'Check morning/afternoon walk-in hours and summer course dates directly on site.' },
      ],
    },
  },
  'hoc-boi-da-nang/nam-phuoc': {
    vi: {
      advice:
        'Xã Nam Phước (hợp nhất thị trấn Nam Phước, Duy Phước, Duy Vinh thuộc Duy Xuyên cũ) có Hồ bơi Xuyên Tây trên đường Nguyễn Văn Trỗi (SĐT 0914.246.689) với hệ thống nước ấm hoạt động quanh năm và các lớp dạy kỹ năng sinh tồn. Ngoài ra, cư dân Nam Phước chỉ mất khoảng 10–15 phút qua cầu Câu Lâu / ĐT608 tới cụm hồ Hội An và Điện Bàn.',
      notes: [
        { label: 'Điểm bơi tại chỗ', value: 'Hồ bơi Xuyên Tây (đường Nguyễn Văn Trỗi — SĐT 0914.246.689) có nước ấm và đào tạo kỹ năng sinh tồn.' },
        { label: 'Điểm lân cận', value: 'Hồ bơi Trung tâm VHTT Điện Bàn (Vĩnh Điện) hoặc Almanity Hoi An Wellness Resort (326 Lý Thường Kiệt, Hội An).' },
        { label: 'Lưu ý đặt lịch', value: 'Gọi trước số 0914.246.689 để xác nhận giờ mở cửa, giá vé lượt và ca học bơi phù hợp.' },
      ],
    },
    en: {
      advice:
        'Nam Phuoc Commune (former Nam Phuoc Town, Duy Phuoc, Duy Vinh) is served locally by Xuyen Tay Pool on Nguyen Van Troi Street (tel: 0914.246.689), featuring heated water year-round and survival swimming courses. Dien Ban Sports Center and Hoi An pools are 10–15 minutes away.',
      notes: [
        { label: 'Local heated pool', value: 'Xuyen Tay Pool (Nguyen Van Troi St, tel: 0914.246.689) with year-round warm water.' },
        { label: 'Nearby alternatives', value: 'Dien Ban Cultural Sports Center Pool (Vinh Dien) and Almanity Hoi An Resort (326 Ly Thuong Kiet).' },
        { label: 'Contact tip', value: 'Call 0914.246.689 ahead for current walk-in hours, ticket prices, and class times.' },
      ],
    },
  },
  'hoc-boi-vinh-long/binh-minh': {
    vi: {
      advice:
        'Phường Bình Minh (hợp nhất Thuận An, Thành Phước, Cái Vồn thuộc TX. Bình Minh cũ) có Hồ bơi Thành Phước tại Tổ 1, Khóm 4 (phường Thành Phước cũ — SĐT 0939.844.448). Hồ có mái che mát, lọc nước tuần hoàn và phân khu mực nước từ nông đến sâu phù hợp cả trẻ em lẫn người lớn, tránh nắng tốt và thuận tiện ngay trung tâm Bình Minh.',
      notes: [
        { label: 'Điểm bơi trọng điểm', value: 'Hồ bơi Thành Phước (Tổ 1, Khóm 4, Thành Phước cũ — SĐT 0939.844.448) có mái che và lọc tuần hoàn.' },
        { label: 'Lựa chọn qua cầu Cần Thơ / QL1A', value: 'Có thể mở rộng sang cụm hồ Vĩnh Long (Minh Anh 3Y Nguyễn Văn Đáng) hoặc khu vực Cái Răng – Ninh Kiều.' },
        { label: 'Liên hệ trước', value: 'Gọi 0939.844.448 để hỏi lịch mở cửa từng ngày, giá vé và lớp HLV nhận dạy kèm.' },
      ],
    },
    en: {
      advice:
        'Binh Minh Ward (former Thuan An, Thanh Phuoc, and Cai Von) features Thanh Phuoc Pool at Group 1, Hamlet 4 (tel: 0939.844.448), offering a shaded roofed pool with circulating filtration and shallow-to-deep zones for both kids and adults.',
      notes: [
        { label: 'Local venue', value: 'Thanh Phuoc Pool (Group 1, Hamlet 4, former Thanh Phuoc, tel: 0939.844.448) with shade roof.' },
        { label: 'Regional options', value: 'Minh Anh Pool in Vinh Long City or pools across Can Tho Bridge in Cai Rang / Ninh Kieu.' },
        { label: 'Contact tip', value: 'Call 0939.844.448 to check daily opening times, tickets, and private instructor slots.' },
      ],
    },
  },
  'hoc-boi-dong-nai/tan-phu': {
    vi: {
      advice:
        'Xã Tân Phú (hợp nhất thị trấn Tân Phú, Phú Lộc, Trà Cổ, Phú Thanh, Phú Xuân) có Hồ bơi Đông Thức tại số 110 đường Tà Lài (thị trấn Tân Phú cũ) với mức vé phổ thông phù hợp học sinh. Ngoài ra, trong khu vực huyện Tân Phú cũ còn có các hồ dịch vụ lân cận ở Phú Lâm, Phú Bình phục vụ các lớp học bơi cơ bản vào khung giờ chiều.',
      notes: [
        { label: 'Điểm bơi tại trung tâm', value: 'Hồ bơi Đông Thức (110 đường Tà Lài, thị trấn Tân Phú cũ) — nên đến khung chiều 16:00–18:00 để gặp trực tiếp quản lý/HLV.' },
        { label: 'Hồ lân cận trong vùng', value: 'Các hồ bơi khu vực Phú Lâm và Phú Bình dọc Quốc lộ 20 phục vụ thanh thiếu nhi địa phương.' },
        { label: 'Lưu ý chuẩn bị', value: 'Mang theo kính bơi, mũ bơi cá nhân và kiểm tra trước lịch đóng cửa vệ sinh hồ theo tuần.' },
      ],
    },
    en: {
      advice:
        'Tan Phu Commune (former Tan Phu Town and surrounding communes) includes Dong Thuc Pool at 110 Ta Lai Street, alongside nearby community pools in Phu Lam and Phu Binh along National Highway 20 for afternoon kids and adult lessons.',
      notes: [
        { label: 'Central venue', value: 'Dong Thuc Pool (110 Ta Lai Street, former Tan Phu Town) — visit 16:00–18:00 to speak with staff or coaches.' },
        { label: 'Nearby area pools', value: 'Community service pools in Phu Lam and Phu Binh along Highway 20.' },
        { label: 'Preparation', value: 'Bring personal goggles and swim caps, and confirm weekly pool cleaning days.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-dinh': {
    vi: {
      advice:
        'Phường Tân Định (hợp nhất Tân Định và Đa Kao thuộc Quận 1 cũ) chưa có hồ bơi công cộng nằm trực tiếp bên trong ranh giới mới, nhưng chỉ cách Hồ bơi Yết Kiêu (Số 1 Nguyễn Thị Minh Khai) và Hồ bơi CLB Nguyễn Bỉnh Khiêm (25 Nguyễn Bỉnh Khiêm) khoảng 5–7 phút di chuyển dọc trục Hai Bà Trưng – Đinh Tiên Hoàng – Nguyễn Thị Minh Khai.',
      notes: [
        { label: 'Hồ công cộng sát ranh giới', value: 'Hồ bơi Yết Kiêu (1 Nguyễn Thị Minh Khai) và Hồ bơi Nguyễn Bỉnh Khiêm (25 Nguyễn Bỉnh Khiêm) cách vài phút đi xe.' },
        { label: 'Lưu ý địa danh Hoa Lư', value: 'SVĐ Hoa Lư (2 Đinh Tiên Hoàng, Đa Kao) là trung tâm TDTT nhưng không có hồ bơi mở cho khách lẻ.' },
        { label: 'Khung giờ khuyến nghị', value: 'Nên đi ca sáng 05:30–07:30 hoặc ca đầu giờ chiều tại Yết Kiêu để tránh quá tải giờ tan tầm.' },
      ],
    },
    en: {
      advice:
        'Tan Dinh Ward (former Tan Dinh and Da Kao in District 1) has no public pool inside its borders, yet sits only 5–7 minutes from Yet Kieu Aquatic Center (1 Nguyen Thi Minh Khai) and Nguyen Binh Khiem Club Pool (25 Nguyen Binh Khai) via Dinh Tien Hoang and Hai Ba Trung.',
      notes: [
        { label: 'Closest public pools', value: 'Yet Kieu Pool (1 Nguyen Thi Minh Khai) and Nguyen Binh Khiem Pool (25 Nguyen Binh Khiem) minutes away.' },
        { label: 'Hoa Lu Stadium note', value: 'Hoa Lu Stadium (2 Dinh Tien Hoang) does not operate a walk-in swimming pool.' },
        { label: 'Best time to swim', value: 'Early morning (05:30–07:30) or early afternoon slots are noticeably quieter than 17:30–19:00.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-son-nhi': {
    vi: {
      advice:
        'Phường Tân Sơn Nhì (hợp nhất Tân Sơn Nhì, Sơn Kỳ, Tân Quý, Tân Thành thuộc Tân Phú cũ) nổi bật với tổ hợp Hồ bơi Celadon Sports & Resort Club (Số 2 đường D2, KĐT Celadon City, sát AEON Mall Tân Phú). Người tìm hồ dịch vụ vé lượt phổ thông ngay gần đó có thể tham khảo thêm Hồ bơi Tây Thạnh (87 Chế Lan Viên) hoặc Hồ bơi Lý Thánh Tông.',
      notes: [
        { label: 'Cơ sở tại địa bàn', value: 'Celadon Sports & Resort Club (Số 2 đường D2, Celadon City) — cần kiểm tra chính sách hội viên hoặc vé ngày khách ngoài.' },
        { label: 'Hồ dịch vụ vé lượt gần nhất', value: 'Hồ bơi Tây Thạnh (87 Chế Lan Viên) và Hồ bơi Lý Thánh Tông (180/22 Lý Thánh Tông).' },
        { label: 'Gửi xe & di chuyển', value: 'Khu vực đường Bờ Bao Tân Thắng – D2 rất rộng, có bãi gửi xe máy và ô tô thuận tiện cho gia đình.' },
      ],
    },
    en: {
      advice:
        'Tan Son Nhi Ward (former Tan Son Nhi, Son Ky, Tan Quy, Tan Thanh) centers around Celadon Sports & Resort Club (2 D2 Street, Celadon City near AEON Mall Tan Phu). For standard walk-in day passes nearby, learners also use Tay Thanh Pool (87 Che Lan Vien) or Ly Thanh Tong Pool.',
      notes: [
        { label: 'Local complex', value: 'Celadon Sports & Resort Club (2 D2 Street) — confirm membership vs guest day-pass access.' },
        { label: 'Walk-in alternatives', value: 'Tay Thanh Pool (87 Che Lan Vien) and Ly Thanh Tong Pool (180/22 Ly Thanh Tong).' },
        { label: 'Parking', value: 'Wide motorbike and car parking around Bo Bao Tan Thang – D2 Street.' },
      ],
    },
  },
  'hoc-boi-tphcm/di-an': {
    vi: {
      advice:
        'Phường Dĩ An (hợp nhất An Bình, Dĩ An, Tân Đông Hiệp) có điểm bơi trọng tâm là Hồ bơi Hoàng Hùng tại số 7/79 Đường số 10, Khu Trung tâm Hành chính Dĩ An. Vị trí nằm ngay trung tâm khu hành chính giúp người học từ An Bình, Tân Đông Hiệp và khu Làng Đại học Thủ Đức dễ dàng tiếp cận bằng cả xe máy lẫn ô tô.',
      notes: [
        { label: 'Điểm bơi trọng tâm', value: 'Hồ bơi Hoàng Hùng (7/79 Đường số 10, Khu TTHC Dĩ An) phục vụ bơi tự do và các lớp học bơi địa phương.' },
        { label: 'Lựa chọn giáp ranh Làng ĐH', value: 'Hồ bơi Nhà khách ĐHQG TP.HCM hoặc Hồ bơi ĐH TDTT (Linh Trung, Thủ Đức) chỉ cách 10–15 phút.' },
        { label: 'Kiểm tra trước khi đi', value: 'Xác nhận khung giờ mở cửa theo ca, giá vé lượt và ngày vệ sinh nước định kỳ tại quầy vé Hoàng Hùng.' },
      ],
    },
    en: {
      advice:
        'Di An Ward (An Binh, Di An, Tan Dong Hiep) is anchored by Hoang Hung Pool at 7/79 Road No. 10 inside Di An Administrative Center, offering convenient access for residents and nearby University Village learners.',
      notes: [
        { label: 'Primary venue', value: 'Hoang Hung Pool (7/79 Road 10, Di An Administrative Center).' },
        { label: 'Nearby University Village', value: 'VNU Guest House Pool and Ho Chi Minh City Sports University Pool are 10–15 minutes away.' },
        { label: 'Check ahead', value: 'Confirm daily walk-in hours, ticket rates, and weekly maintenance schedules at the ticket desk.' },
      ],
    },
  },
  'hoc-boi-quang-ngai/tra-giang': {
    vi: {
      advice:
        'Xã Trà Giang được hợp nhất từ Nghĩa Sơn, Nghĩa Lâm và Nghĩa Thắng, hiện chưa ghi nhận bể bơi dịch vụ cố định trong xã. Học viên địa phương thường di chuyển khoảng 15–17 km về hướng trung tâm TP. Quảng Ngãi (KĐT 577 hoặc đường Lê Lợi) theo trục ĐT624 và QL1A để học bơi bài bản tại bể lọc tuần hoàn.',
      notes: [
        { label: 'Cụm bể gần nhất', value: 'Bể bơi Khách sạn Central Quảng Ngãi (01 Lê Lợi, ~15,4 km) và Hồ bơi KDC 577 Trương Quang Trọng (~16,3 km).' },
        { label: 'Di chuyển thuận tiện', value: 'Ưu tiên ghép buổi học theo ca 60–90 phút vào cuối tuần hoặc chiều muộn để tiết kiệm thời gian đi lại.' },
        { label: 'Lưu ý an toàn', value: 'Trẻ em vùng nông thôn nên ưu tiên học kỹ năng nổi ngửa, đứng nước và tự cứu trước khi bơi đường dài.' },
      ],
    },
    en: {
      advice:
        'Tra Giang Commune (combining Nghia Son, Nghia Lam, and Nghia Thang) has no listed public pool inside the commune. Learners typically travel 15–17 km toward central Quang Ngai City for regulated pool lanes and private instruction.',
      notes: [
        { label: 'Nearest pools', value: 'Central Quang Ngai Hotel Pool (01 Le Loi, ~15.4 km) and KDC 577 Pool (~16.3 km).' },
        { label: 'Scheduling tip', value: 'Book longer 60–90 minute private sessions on weekends to offset commute distance.' },
        { label: 'Water safety focus', value: 'Prioritize floating, treading water, and survival breathing for school-age children.' },
      ],
    },
  },
  'hoc-boi-ha-tinh/son-giang': {
    vi: {
      advice:
        'Xã Sơn Giang (hợp nhất Sơn Lâm, Quang Diệm và Sơn Giang thuộc khu vực Hương Sơn cũ) là địa bàn đồi núi phía Tây Hà Tĩnh, hiện chưa có bể bơi thương mại trong danh bạ. Phụ huynh thường cho trẻ làm quen bể lắp ghép phổ cập dịp hè tại trường hoặc di chuyển về cụm bể Hồng Lĩnh và TP. Hà Tĩnh.',
      notes: [
        { label: 'Hướng bể lân cận', value: 'Bể bơi Thể thao Hồng Lĩnh (~33,4 km), Bể bơi Như Nam Hồng Lĩnh (~36 km) hoặc Công Đoàn TP. Hà Tĩnh (~33,4 km).' },
        { label: 'Phổ cập bơi hè', value: 'Theo dõi thông báo bể bơi di động do trường học và Đoàn xã Hương Sơn tổ chức vào tháng 6–8.' },
        { label: 'Hẹn lịch trước', value: 'Hỏi giáo viên khả năng gộp lớp gia đình vào dịp nghỉ hè hoặc cuối tuần khi xuống khu vực Hồng Lĩnh.' },
      ],
    },
    en: {
      advice:
        'Son Giang Commune in western Ha Tinh (merging Son Lam, Quang Diem, and Son Giang) currently lacks permanent year-round pools. Residents usually check seasonal school swim programs in summer or commute ~33–36 km to Hong Linh and Ha Tinh City.',
      notes: [
        { label: 'Regional pools', value: 'Hong Linh Sports Pool (~33.4 km) and Ha Tinh Labor Union Pool (~33.4 km).' },
        { label: 'Seasonal option', value: 'Portable summer training pools often operate at local schools between June and August.' },
        { label: 'Check ahead', value: 'Confirm outdoor pool opening status before traveling during cooler autumn/winter months.' },
      ],
    },
  },
  'hoc-boi-thai-nguyen/bach-thong': {
    vi: {
      advice:
        'Xã Bạch Thông được sắp xếp từ Đồng Thắng, Dương Phong và Quang Thuận, chưa có bể bơi cố định được ghi nhận trong xã. Khi cần học bơi bài bản quanh năm hoặc bơi nước ấm mùa lạnh miền núi, học viên thường di chuyển về trục trung tâm TP. Thái Nguyên.',
      notes: [
        { label: 'Bể tiêu chuẩn lân cận', value: 'Bể bơi bốn mùa Prime Fitness (số 1 Hoàng Văn Thụ) và Bể bơi ĐH Sư phạm Thái Nguyên (~60,9 km).' },
        { label: 'Mùa vụ miền Bắc', value: 'Ưu tiên bể bốn mùa có gia nhiệt nếu học vào giai đoạn từ tháng 10 đến tháng 3.' },
        { label: 'Chuẩn bị buổi tập', value: 'Xác nhận trước lịch mở cửa và lịch kèm 1-1 với HLV tại trung tâm để tránh trùng ca đông sinh viên.' },
      ],
    },
    en: {
      advice:
        'Bach Thong Commune (formed from Dong Thang, Duong Phong, and Quang Thuan) has no listed pool within commune limits. Learners looking for structured coaching or winter-heated water travel to Thai Nguyen City.',
      notes: [
        { label: 'City options', value: 'Prime Fitness Four-Season Pool and Thai Nguyen University of Education Pool (~60.9 km south).' },
        { label: 'Cool-season planning', value: 'Choose indoor heated pools from October through March in northern uplands.' },
        { label: 'Before visiting', value: 'Reserve coaching slots ahead to avoid peak student lap-swim hours.' },
      ],
    },
  },
  'hoc-boi-da-nang/dien-ban-bac': {
    vi: {
      advice:
        'Phường Điện Bàn Bắc (gộp Điện Thắng Bắc, Điện Hòa và Điện Tiến) nằm ngay cửa ngõ phía Nam giáp quận Cẩm Lệ, thuận lợi hơn nhiều so với các xã vùng ven nhờ chỉ cách cụm bể bơi Hòa Xuân – Cẩm Lệ khoảng 7–8 km theo trục QL1A và Phạm Hùng.',
      notes: [
        { label: 'Bể gần trong 15 phút', value: 'Hồ bơi Trung tâm Thể thao Quận Cẩm Lệ, Hồ bơi Caribe Hòa Xuân và Hồ bơi BV Y học Cổ truyền Đà Nẵng (~7,6 km).' },
        { label: 'Lựa chọn cho trẻ em', value: 'Khu vực Hòa Xuân có cả bể mái che và khung giờ sáng sớm/chiều muộn thuận tiện đưa đón sau giờ học.' },
        { label: 'Lưu ý di chuyển', value: 'Trục QL1A qua Điện Thắng – Cẩm Lệ đông xe tải giờ cao điểm, nên đi trước ca bơi 20 phút.' },
      ],
    },
    en: {
      advice:
        'Dien Ban Bac Ward (merging Dien Thang Bac, Dien Hoa, and Dien Tien) borders southern Da Nang, putting learners just a 15-minute ride (~7.6 km) from regulated pools in Hoa Xuan and Cam Le.',
      notes: [
        { label: 'Closest pools (~7.6 km)', value: 'Cam Le District Sports Pool, Caribe Hoa Xuan Pool, and Da Nang Traditional Medicine Hospital Pool.' },
        { label: 'Family convenience', value: 'Easy afternoon access along National Highway 1A and Pham Hung Bridge.' },
        { label: 'Check ahead', value: 'Verify seasonal heat/rain cover and walk-in lane availability before bringing kids.' },
      ],
    },
  },
  'hoc-boi-vinh-long/hoa-minh': {
    vi: {
      advice:
        'Xã Hòa Minh giữ nguyên địa giới cù lao trên sông Cổ Chiên, chưa có hồ bơi thương mại trong xã. Để học bơi ở bể nước ngọt lọc tuần hoàn an toàn cho trẻ em, người dân qua bến phà hoặc cầu về khu vực trung tâm Trà Vinh cũ cách khoảng 13–15 km.',
      notes: [
        { label: 'Bể bơi gần nhất', value: 'Hồ bơi KDL Sinh Thái Huỳnh Kha (~13,2 km) và Hồ bơi Nhà Thi Đấu Trà Vinh gần Ao Bà Om (~14,6 km).' },
        { label: 'Bơi cù lao sông nước', value: 'Trẻ em vùng cù lao cần chú trọng kỹ năng nổi tự cứu và áo phao khi qua đò, không tập bơi ngoài rạch nước chảy xiết.' },
        { label: 'Kế hoạch buổi học', value: 'Nên xếp 2 buổi/tuần kết hợp đưa đón sang cụm Phường 4 – Phường 8 Trà Vinh cũ.' },
      ],
    },
    en: {
      advice:
        'Hoa Minh is an island commune on the Co Chien River with no listed public pool on-site. Families cross toward central former Tra Vinh City (~13–15 km) for filtered freshwater training pools.',
      notes: [
        { label: 'Nearest freshwater pools', value: 'Huynh Kha Eco-Tourism Pool (~13.2 km) and Tra Vinh Sports Arena Pool (~14.6 km).' },
        { label: 'River safety priority', value: 'Children living near river crossings should master back-floating and treading water before deep-water drills.' },
        { label: 'Logistics', value: 'Confirm ferry timings and weekend pool hours before planning your commute.' },
      ],
    },
  },
  'hoc-boi-tay-ninh/tan-phu': {
    vi: {
      advice:
        'Xã Tân Phú thuộc vùng Tân Châu cũ (gộp Tân Hưng, Mỏ Công, Trà Vong, Tân Phong, Tân Phú) hiện chưa có bể bơi chuẩn trong danh bạ nội xã. Người học tại khu vực thường di chuyển khoảng 24 km xuôi ĐT785 – ĐT784 về trung tâm Hòa Thành và TP. Tây Ninh cũ.',
      notes: [
        { label: 'Cụm bể gần nhất (~24 km)', value: 'Hồ bơi CANA Tây Ninh (22 Lý Thường Kiệt, Hòa Thành) và Hồ bơi Gia đình Thảo My Hòa Thành.' },
        { label: 'Tổ chức lớp nhóm', value: 'Phụ huynh tại Tân Phú có thể ghép nhóm 3–4 bé cùng tuyến đường để mời HLV dạy theo ca cuối tuần tại Hòa Thành.' },
        { label: 'Xác nhận giờ mở cửa', value: 'Kiểm tra lịch vệ sinh thay nước đầu tuần trước khi chạy xe xuống cụm Hòa Thành.' },
      ],
    },
    en: {
      advice:
        'Tan Phu Commune in northern Tay Ninh (merging Tan Hung, Mo Cong, Tra Vong, Tan Phong, and Tan Phu) has no listed pool inside the commune; most learners travel ~24 km south to Hoa Thanh.',
      notes: [
        { label: 'Nearest venues (~24 km)', value: 'CANA Tay Ninh Pool (22 Ly Thuong Kiet) and Thao My Family Pool in Hoa Thanh.' },
        { label: 'Group sessions', value: 'Families often coordinate small carpool groups for weekend 90-minute coaching blocks.' },
        { label: 'Check ahead', value: 'Verify weekday cleaning closures with the pool desk prior to departure.' },
      ],
    },
  },
  'hoc-boi-tphcm/tru-van-tho': {
    vi: {
      advice:
        'Xã Trừ Văn Thố (hợp nhất từ Trừ Văn Thố, Cây Trường II và Thị trấn Lai Uyên) nằm dọc trục QL13 cửa ngõ phía Bắc TP.HCM. Trong danh bạ nội xã chưa ghi nhận bể cố định nhưng chỉ cách cụm bể khu vực Bến Cát và Dầu Tiếng khoảng 17–21 km.',
      notes: [
        { label: 'Hồ bơi gần theo trục QL13', value: 'Hồ bơi Trung tâm TDTT Bến Cát (~17,0 km xuôi QL13) và Hồ bơi Dầu Tiếng đường Yết Kiêu (~21,2 km).' },
        { label: 'Giờ cao điểm container', value: 'Quốc lộ 13 đoạn Lai Uyên – Bến Cát có nhiều xe tải nặng, nên chọn khung sáng sớm hoặc chiều Chủ nhật.' },
        { label: 'Đối tượng học', value: 'Phù hợp cho học sinh Bàu Bàng – Lai Uyên tập bơi ếch cơ bản và rèn sức bền vào cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Tru Van Tho Commune (including former Lai Uyen Town and Cay Truong II along National Highway 13) currently relies on neighboring pools in Ben Cat (~17 km south) and Dau Tieng (~21 km west).',
      notes: [
        { label: 'Closest pools', value: 'Ben Cat Sports Center Pool (~17 km via QL13) and Dau Tieng Pool (~21.2 km).' },
        { label: 'Commute timing', value: 'National Highway 13 sees heavy freight traffic; early morning or Sunday sessions offer smoother travel.' },
        { label: 'Check ahead', value: 'Confirm coach availability and entry fees directly with the Ben Cat or Dau Tieng desk.' },
      ],
    },
  },
  'hoc-boi-da-nang/song-kon': {
    vi: {
      advice:
        'Xã Sông Kôn (gộp A Ting, Jơ Ngây và Sông Kôn vùng Đông Giang cũ) thuộc khu vực miền núi phía Tây Đà Nẵng, hiện chưa có bể bơi dịch vụ trong xã. Đường Quốc lộ 14G nối về trung tâm Hòa Vang và Liên Chiểu mất khoảng 30–36 km.',
      notes: [
        { label: 'Bể gần nhất theo QL14G', value: 'Hồ bơi Trung tâm Thể thao Hòa Vang (~29,3 km) và Hồ bơi ĐH Bách Khoa Đà Nẵng (~35,5 km).' },
        { label: 'Đặc thù địa bàn suối', value: 'Ưu tiên trang bị kỹ năng nổi tự cứu và cách xử lý khi gặp nước xiết cho thanh thiếu niên vùng cao.' },
        { label: 'Xác nhận thời tiết', value: 'Đường đèo dốc 14G có sương và mưa giông vào chiều muộn mùa mưa, nên đi tập vào buổi sáng.' },
      ],
    },
    en: {
      advice:
        'Song Kon Commune (merging A Ting, Jo Ngay, and Song Kon in upland Da Nang) does not have a permanent commercial pool; learners travel east along Highway 14G to Hoa Vang or Lien Chieu.',
      notes: [
        { label: 'Nearest pools', value: 'Hoa Vang Sports Center Pool (~29.3 km) and Da Nang University of Technology Pool (~35.5 km).' },
        { label: 'Travel note', value: 'Mountain road QL14G is best traveled in clear morning hours; check seasonal pool schedules first.' },
        { label: 'Safety focus', value: 'Emphasize survival floating and cramp-recovery habits for youth living near streams.' },
      ],
    },
  },
  'hoc-boi-dong-nai/thong-nhat': {
    vi: {
      advice:
        'Xã Thống Nhất (hợp nhất Gia Tân 1, Gia Tân 2, Phú Cường và Phú Túc) trải dài theo trục QL20 cửa ngõ đi Định Quán – Đà Lạt, hiện chưa có hồ bơi đăng ký trực tiếp trong danh bạ. Từ khu vực Gia Tân đi về cụm Long Khánh hoặc Tân Phú chỉ khoảng 20–30 phút xe máy.',
      notes: [
        { label: 'Bể gần khu vực', value: 'Hồ bơi Nàng Quen Bảo Vinh (~21,4 km) và Hồ bơi Thủy Tiên Long Khánh (~26,1 km) theo hướng QL1A/Long Khánh.' },
        { label: 'Lựa chọn ngược hướng QL20', value: 'Cư dân phía Phú Túc – La Ngà cũng có thể tham khảo Hồ bơi Đông Thức Tân Phú trên tuyến QL20.' },
        { label: 'Kiểm tra trước', value: 'Hỏi quầy vé về giờ mở cửa buổi chiều và khung giờ đón lớp trẻ em để chủ động đưa đón.' },
      ],
    },
    en: {
      advice:
        'Thong Nhat Commune (merging Gia Tan 1, Gia Tan 2, Phu Cuong, and Phu Tuc along Highway 20 in Dong Nai) has no listed on-site pool, with learners mainly heading to Long Khanh (~21–26 km).',
      notes: [
        { label: 'Nearest pools', value: 'Nang Quen Bao Vinh Pool (~21.4 km) and Thuy Tien Long Khanh Pool (~26.1 km).' },
        { label: 'Alternate route', value: 'Learners near Phu Tuc on Highway 20 can also check Dong Thuc Pool toward Tan Phu.' },
        { label: 'Before going', value: 'Call ahead for weekend lane hours and youth beginner class times.' },
      ],
    },
  },
  'hoc-boi-quang-binh/truong-phu': {
    vi: {
      advice:
        'Xã Trường Phú (gộp Trường Thủy, Mai Thủy và Phú Thủy khu vực Lệ Thủy cũ) nằm ở phía Nam Quảng Bình, hiện chưa ghi nhận bể bơi thương mại trong xã. Phụ huynh học bơi tiêu chuẩn thường kết hợp di chuyển ra cụm bể TP. Đồng Hới cách khoảng 35 km dọc QL1A.',
      notes: [
        { label: 'Bể bơi tại Đồng Hới (~34,6 km)', value: 'Bể bơi Nhà Thiếu Nhi Quảng Bình (01 Hùng Vương), Regal Legend Pool (Bảo Ninh) và KS Mường Thanh Holiday.' },
        { label: 'Phòng chống đuối nước Lệ Thủy', value: 'Khu vực hay có lũ mùa mưa nên trẻ cần được ưu tiên rèn đứng nước, nổi ngửa và mặc áo phao đúng cách.' },
        { label: 'Mùa cao điểm học bơi', value: 'Nên đặt lịch giáo viên từ đầu tháng 5–6 để kịp khóa cơ bản 12–15 buổi trong kỳ nghỉ hè.' },
      ],
    },
    en: {
      advice:
        'Truong Phu Commune (formed from Truong Thuy, Mai Thuy, and Phu Thuy in southern Quang Binh) currently has no listed commercial pool; most structured classes take place ~34.6 km north in Dong Hoi.',
      notes: [
        { label: 'Nearest pools (~34.6 km)', value: 'Quang Binh Children House Pool, Regal Legend Pool (Bao Ninh), and Muong Thanh Holiday Pool.' },
        { label: 'Flood-belt priority', value: 'Strong back-floating and treading skills are essential for children in Le Thuy.' },
        { label: 'Seasonal note', value: 'Book summer lessons early (May–June) while outdoor pools run full schedules.' },
      ],
    },
  },
  'hoc-boi-vinh-long/tan-phu': {
    vi: {
      advice:
        'Xã Tân Phú mới được sáp nhập từ Tân Phú (Châu Thành), Tiên Long và Phú Đức, nằm sát bờ sông Tiền hướng về trung tâm Bến Tre cũ. Dù trong xã chưa có hồ niêm yết, khoảng cách tới các hồ bơi lớn ở TP. Bến Tre cũ chỉ khoảng 14,5 km.',
      notes: [
        { label: 'Bể bơi gần nhất (~14,5 km)', value: 'Hồ bơi Muối Khoáng LPHOME (910/1 Võ Nguyên Giáp, Sơn Đông) và Hồ bơi Hoàng Lam (Đường số 5, Phú Khương).' },
        { label: 'Bể nước muối dịu nhẹ', value: 'LPHOME Sơn Đông sử dụng nước muối khoáng giúp hạn chế cay mắt cho trẻ nhỏ mới làm quen nước.' },
        { label: 'Di chuyển', value: 'Đi theo trục ĐT884 qua cầu Rạch Miễu hướng Sơn Đông khoảng 20–25 phút xe máy.' },
      ],
    },
    en: {
      advice:
        'Tan Phu Commune (combining Tan Phu, Tien Long, and Phu Duc along the Tien River) sits just ~14.5 km from established pools in former Ben Tre City.',
      notes: [
        { label: 'Closest venues (~14.5 km)', value: 'LPHOME Mineral Salt Pool (Son Dong) and Hoang Lam Pool (Phu Khuong).' },
        { label: 'Kid-friendly water', value: 'Salt-treated water at LPHOME is gentler on children’s eyes and skin during early drills.' },
        { label: 'Commute', value: 'Around 20–25 minutes via DT884; verify late-afternoon lap hours ahead.' },
      ],
    },
  },
  'hoc-boi-da-nang/phuoc-nang': {
    vi: {
      advice:
        'Xã Phước Năng (gộp Phước Đức, Phước Mỹ, Phước Năng vùng Phước Sơn cũ) là địa bàn vùng cao biên giới Tây Nam Đà Nẵng cách trung tâm đồng bằng trên 70 km theo đường Hồ Chí Minh. Do xa bể bơi đô thị, nhu cầu cốt lõi là chương trình phổ cập bơi trường học mùa hè và giáo dục kỹ năng an toàn khe suối.',
      notes: [
        { label: 'Cụm bể đồng bằng gần nhất', value: 'Hồ bơi Trung tâm Thể thao Hòa Vang (~76 km) và Hồ bơi ĐH TDTT Đà Nẵng (~73,5 km) khi về thành phố.' },
        { label: 'Giải pháp tại địa phương', value: 'Theo dõi lịch lắp đặt bể bơi bạt phổ cập mùa hè tại các trường TH/THCS cụm Phước Sơn cũ.' },
        { label: 'An toàn vùng suối núi', value: 'Tuyệt đối không cho trẻ tập bơi ở thác, vũng xoáy suối đầu nguồn khi có mưa thượng nguồn.' },
      ],
    },
    en: {
      advice:
        'Phuoc Nang Commune in highland southwestern Da Nang (merging Phuoc Duc, Phuoc My, and Phuoc Nang) sits over 70 km along Ho Chi Minh Highway from urban swimming complexes.',
      notes: [
        { label: 'Closest urban pools', value: 'Da Nang Sports University Pool (~73.5 km) and Hoa Vang Sports Center (~76.1 km).' },
        { label: 'Local seasonal option', value: 'Check commune school announcements for portable summer water-safety programs.' },
        { label: 'Mountain river safety', value: 'Never swim in upland streams during afternoon rain due to sudden flash-current rises.' },
      ],
    },
  },
  'hoc-boi-quang-ngai/son-tinh': {
    vi: {
      advice:
        'Xã Sơn Tịnh (hợp nhất Thị trấn Tịnh Hà, Tịnh Bình và Tịnh Sơn) nằm sát bờ Bắc sông Trà Khúc và tiếp giáp ngay khu vực Trương Quang Trọng (TP. Quảng Ngãi cũ). Học viên tại đây chỉ mất khoảng 12–18 phút di chuyển (~9 km) để đến các hồ bơi chuẩn trong thành phố.',
      notes: [
        { label: 'Hồ bơi gần nhất (8,8–11,3 km)', value: 'Hồ bơi Khu Dân Cư 577 tại Trương Quang Trọng (~8,8 km) và Bể bơi Khách sạn Central Quảng Ngãi trên đường Lê Lợi (~11,3 km).' },
        { label: 'Đi qua cầu Trà Khúc', value: 'Từ Tịnh Hà đi theo QL1A/ĐT623B qua khu Trương Quang Trọng cực kỳ thuận lợi cho ca học chiều.' },
        { label: 'Xác nhận lớp thiếu nhi', value: 'Kiểm tra khung giờ khu nước nông và số học viên tối đa mỗi nhóm khi đăng ký.' },
      ],
    },
    en: {
      advice:
        'Son Tinh Commune (combining Tinh Ha Town, Tinh Binh, and Tinh Son) sits immediately north of the Tra Khuc River, only ~8.8–11.3 km from Quang Ngai City pools.',
      notes: [
        { label: 'Closest pools', value: 'KDC 577 Pool in Truong Quang Trong (~8.8 km) and Central Hotel Pool on Le Loi (~11.3 km).' },
        { label: 'Quick access', value: '12–18 minutes across the Tra Khuc bridge for after-school or weekend sessions.' },
        { label: 'Check ahead', value: 'Verify kids’ shallow-zone depth and coach availability at the front desk.' },
      ],
    },
  },
  'hoc-boi-da-nang/dong-giang': {
    vi: {
      advice:
        'Xã Đông Giang mới (gộp Thị trấn Prao, Tà Lu, A Rooi, Zà Hung) là trung tâm vùng Đông Giang phía Tây Đà Nẵng. Địa bàn chưa có hồ bơi thương mại cố định; học viên cần học tại bể tiêu chuẩn thường di chuyển xuôi QL14G khoảng 43–50 km về Hòa Vang hoặc Liên Chiểu.',
      notes: [
        { label: 'Cụm bể gần theo QL14G', value: 'Hồ bơi Trung tâm Thể thao Hòa Vang (~42,9 km) và Hồ bơi ĐH Bách Khoa Đà Nẵng (~49,5 km).' },
        { label: 'Học tập trung cuối tuần', value: 'Nên kết hợp lịch về Đà Nẵng và đặt ca dạy kèm liên tiếp thứ Bảy – Chủ nhật để đảm bảo tiến độ.' },
        { label: 'Phòng tránh đuối nước', value: 'Chủ động cho trẻ làm quen áo phao, giữ hơi và kỹ năng nổi an toàn ngay từ bậc tiểu học.' },
      ],
    },
    en: {
      advice:
        'Dong Giang Commune (centering around former Prao Town, Ta Lu, A Rooi, and Za Hung) currently lacks permanent commercial pools, with learners commuting down Highway 14G to Hoa Vang (~42.9 km).',
      notes: [
        { label: 'Closest pools', value: 'Hoa Vang Sports Center Pool (~42.9 km) and Da Nang University of Technology Pool (~49.5 km).' },
        { label: 'Weekend blocks', value: 'Many families schedule back-to-back weekend sessions when visiting urban Da Nang.' },
        { label: 'Before travel', value: 'Confirm opening hours and weather conditions along the QL14G pass.' },
      ],
    },
  },
  'hoc-boi-vinh-long/trung-thanh': {
    vi: {
      advice:
        'Xã Trung Thành (hợp nhất Thị trấn Vũng Liêm, Trung Hiếu và Trung Thành) là trung tâm vùng Vũng Liêm của Vĩnh Long. Từ đây người học có thể lựa chọn sang Hồ bơi Phương Anh tại xã Tam Bình lân cận hoặc di chuyển về cụm bể Trà Vinh cũ (~21 km theo QL53).',
      notes: [
        { label: 'Bể gần trong khu vực', value: 'Hồ bơi Phương Anh Tam Bình (hướng ĐT905/Tam Bình) hoặc cụm KDL Huỳnh Kha & Nhà Thi Đấu Trà Vinh (~21 km qua QL53).' },
        { label: 'Tuyến QL53 thuận lợi', value: 'Đường QL53 từ Vũng Liêm xuống Cầu Ngang – Trà Vinh bằng phẳng, thuận tiện đi học bơi 2 buổi/tuần.' },
        { label: 'Kỹ năng ưu tiên', value: 'Trẻ em vùng sông Măng Thít – Cổ Chiên nên hoàn thiện bơi ếch 25m kết hợp đứng nước tối thiểu 2 phút.' },
      ],
    },
    en: {
      advice:
        'Trung Thanh Commune (incorporating former Vung Liem Town, Trung Hieu, and Trung Thanh) sits along National Highway 53, connecting easily to neighboring Tam Binh or Tra Vinh City (~21 km).',
      notes: [
        { label: 'Regional options', value: 'Phuong Anh Pool in neighboring Tam Binh, or Huynh Kha Eco Pool / Tra Vinh Arena Pool (~21 km via QL53).' },
        { label: 'Training goal', value: 'Focus on combining 25m breaststroke with 2-minute stationary water treading.' },
        { label: 'Check ahead', value: 'Verify weekend opening hours and instructor schedules before heading out.' },
      ],
    },
  },
  'hoc-boi-can-tho/khanh-hoa': {
    vi: {
      advice:
        'Phường Khánh Hòa (gộp Khánh Hòa, Vĩnh Hiệp và Hòa Đông thuộc khu vực Vĩnh Châu, Sóc Trăng cũ — nay thuộc TP. Cần Thơ mở rộng) nằm ven biển Đông với nhiều kênh rạch và vùng nuôi trồng thủy sản, cách cụm hồ bơi trung tâm Cái Răng khoảng 70 km.',
      notes: [
        { label: 'Bể bơi lớn tại trung tâm Cần Thơ', value: 'Hồ bơi KĐT Nam Long Cái Răng, Nam Long 2 Central Lake và Minh Phương Cái Răng (~70,5 km về phía Tây Bắc).' },
        { label: 'Lớp phổ cập khu vực Vĩnh Châu', value: 'Phụ huynh có thể hỏi thêm lịch bể bơi di động hè tại các trường quanh trung tâm Vĩnh Châu cũ.' },
        { label: 'Lưu ý vùng ven biển', value: 'Phân biệt rõ độ mặn và dòng chảy cửa biển; chỉ để trẻ tập ở bể lọc nước ngọt hoặc vùng có cứu hộ.' },
      ],
    },
    en: {
      advice:
        'Khanh Hoa Ward (merging Khanh Hoa, Vinh Hiep, and Hoa Dong near the former Vinh Chau coastal belt, now under Can Tho) lies ~70 km from central Cai Rang swimming pools.',
      notes: [
        { label: 'Major urban pools', value: 'Nam Long Cai Rang Pool, Nam Long 2 Central Lake, and Minh Phuong Cai Rang (~70.5 km).' },
        { label: 'Local summer checks', value: 'Ask local schools around former Vinh Chau center about seasonal portable learn-to-swim pools.' },
        { label: 'Coastal safety', value: 'Teach children survival floating in controlled pools rather than tidal canals or beaches.' },
      ],
    },
  },
  'hoc-boi-hai-phong/an-phu': {
    vi: {
      advice:
        'Xã An Phú mới (gộp An Bình, An Phú, Cộng Hòa) thuộc địa giới Hải Phòng mở rộng, nằm trong bán kính di chuyển rất ngắn tới cụm bể bơi phía Nam nội đô Dương Kinh chỉ khoảng 10 km hoặc hướng về Bích Đồng (Tứ Kỳ) ~22 km.',
      notes: [
        { label: 'Bể chuẩn quốc tế gần (~9,8 km)', value: 'Aqua-Tots Swim Schools Hải Phòng tại KĐT Sao Đỏ (Anh Dũng 2, Dương Kinh) — bể nước ấm trong nhà chuyên dạy trẻ em.' },
        { label: 'Lựa chọn công cộng khác', value: 'Bể bơi bốn mùa Paradise Pool Lê Hồng Phong (~23,6 km) hoặc Bể bơi Bích Đồng Tứ Kỳ (~22,1 km).' },
        { label: 'Điểm mạnh mùa lạnh', value: 'Aqua-Tots và Paradise Pool đều duy trì gia nhiệt nước ấm giúp trẻ theo hết khóa mùa thu đông.' },
      ],
    },
    en: {
      advice:
        'An Phu Commune (merging An Binh, An Phu, and Cong Hoa) enjoys short ~10 km access to modern indoor heated pools in Duong Kinh, Hai Phong.',
      notes: [
        { label: 'Nearest heated option (~9.8 km)', value: 'Aqua-Tots Swim Schools Hai Phong (Sao Do Urban Area, Duong Kinh) — year-round 30–32°C indoor kids instruction.' },
        { label: 'Other indoor options', value: 'Paradise Pool Le Hong Phong (~23.6 km) and Bich Dong Pool in Tu Ky (~22.1 km).' },
        { label: 'Book ahead', value: 'Reserve trial classes with Aqua-Tots ahead as small-group slots fill quickly.' },
      ],
    },
  },
  'hoc-boi-quang-binh/hoan-lao': {
    vi: {
      advice:
        'Xã Hoàn Lão mới (hợp nhất Thị trấn Hoàn Lão cùng Trung Trạch, Đại Trạch, Tây Trạch, Hòa Trạch) nằm ngay trục Quốc lộ 1A phía Bắc TP. Đồng Hới. Quãng đường di chuyển vào cụm bể bơi chuẩn tại Đồng Hải – Bảo Ninh chỉ khoảng 18 km (25–30 phút).',
      notes: [
        { label: 'Cụm bể gần nhất (~18,3 km)', value: 'Bể bơi Nhà Thiếu Nhi Quảng Bình (01 Hùng Vương), Regal Legend Pool (Bảo Ninh) và KS Mường Thanh Holiday.' },
        { label: 'Giao thông QL1A thuận lợi', value: 'Từ Hoàn Lão chạy thẳng QL1A qua cầu Nhật Lệ hoặc vào đường Hùng Vương rất dễ định hướng.' },
        { label: 'Xác nhận giờ bơi', value: 'Kiểm tra lịch mở cửa mùa hè và chính sách vé ngày của bể khách sạn trước khi đi.' },
      ],
    },
    en: {
      advice:
        'Hoan Lao Commune (incorporating former Hoan Lao Town and surrounding communes along National Highway 1A) sits just ~18.3 km north of Dong Hoi’s main pools.',
      notes: [
        { label: 'Closest pools (~18.3 km)', value: 'Quang Binh Children House Pool (01 Hung Vuong), Regal Legend Pool (Bao Ninh), and Muong Thanh Holiday.' },
        { label: 'Quick commute', value: 'A straightforward 25–30 minute drive south along Highway 1A into central Dong Hoi.' },
        { label: 'Check ahead', value: 'Verify non-guest day pass policies at resort/hotel pools before arriving.' },
      ],
    },
  },
  'hoc-boi-phu-tho/hop-ly': {
    vi: {
      advice:
        'Xã Hợp Lý (hợp nhất Ngọc Mỹ, Quang Sơn và Hợp Lý khu vực Lập Thạch cũ) nay thuộc Phú Thọ, hiện chưa có bể bơi thương mại niêm yết trong xã. Học viên có thể hướng ra trục Cao tốc Nội Bài – Lào Cai về trung tâm Việt Trì cũ chỉ khoảng 20–24 km.',
      notes: [
        { label: 'Bể bơi bốn mùa gần nhất', value: 'Bể bơi Bốn Mùa Minh Phương TP. Việt Trì (~19,8 km) và Bể bơi Khu Liên hợp Thể thao Việt Trì (~23,7 km).' },
        { label: 'Lớp bốn mùa cho trẻ', value: 'Bể Minh Phương có mái che và nước ấm, giúp duy trì buổi tập ổn định khi trời gió lạnh vùng trung du.' },
        { label: 'Gửi xe & chuẩn bị', value: 'Liên hệ trước để hỏi vé tháng, ca học cuối tuần và giờ kiểm tra nước.' },
      ],
    },
    en: {
      advice:
        'Hop Ly Commune (merging Ngoc My, Quang Son, and Hop Ly in former Lap Thach area) lies ~20–24 km from Viet Tri’s indoor heated and competition swimming facilities.',
      notes: [
        { label: 'Closest pools', value: 'Minh Phuong Four-Season Pool (~19.8 km) and Viet Tri Sports Complex Pool (~23.7 km).' },
        { label: 'All-weather training', value: 'Minh Phuong provides enclosed heated lanes suitable for cooler northern seasons.' },
        { label: 'Check ahead', value: 'Confirm weekend coach schedules and lane availability before departing.' },
      ],
    },
  },
  'hoc-boi-lam-dong/dak-song': {
    vi: {
      advice:
        'Xã Đắk Song mới (gộp Đắk Môl và Đắk Hòa dọc trục QL14 – Đường Hồ Chí Minh qua Đắk Nông cũ, nay thuộc Lâm Đồng mở rộng) là địa bàn cao nguyên khí hậu mát mẻ quanh năm. Trong danh bạ hiện chưa ghi nhận bể bơi nước ấm công cộng trong xã, các bể nước ấm lớn nằm ở cụm Đà Lạt hoặc Bảo Lộc cách trên 80 km.',
      notes: [
        { label: 'Đặc thù cao nguyên lạnh', value: 'Nhiệt độ tối và sáng sớm tại Đắk Song khá lạnh, nếu có bể trường học/dịch vụ địa phương cần hỏi rõ hệ thống gia nhiệt trước khi cho trẻ xuống nước.' },
        { label: 'Cụm bể nước ấm trong tỉnh', value: 'Hồ bơi nước ấm Phù Đổng / Dalat Wonder (Đà Lạt) và Hồ bơi KS Seri / Thiên An (Bảo Lộc) cách trên 80 km.' },
        { label: 'Phòng tránh đuối nước hồ rẫy', value: 'Khu vực có nhiều hồ thủy lợi tưới cà phê; tuyệt đối không để trẻ tự tiếp cận bờ đập sâu.' },
      ],
    },
    en: {
      advice:
        'Dak Song Commune (merging Dak Mol and Dak Hoa along Highway 14 in western highland Lam Dong) sits over 80 km from the province’s listed heated pools in Da Lat and Bao Loc.',
      notes: [
        { label: 'Highland climate note', value: 'Cool mornings and evenings require verifying heated water if checking local guesthouse or school pools.' },
        { label: 'Listed heated pools', value: 'Phu Dong and Dalat Wonder heated pools in Da Lat, or Seri Hotel in Bao Loc (>80 km).' },
        { label: 'Safety around farm reservoirs', value: 'Irrigation ponds are deep with steep banks; keep children supervised and prioritize survival float skills.' },
      ],
    },
  },
  'hoc-boi-phu-tho/hoang-cuong': {
    vi: {
      advice:
        'Xã Hoàng Cương mới (gộp Ninh Dân, Mạn Lạn và Hoàng Cương khu vực Thanh Ba cũ) có lợi thế chỉ cách cụm bể bơi trung tâm Việt Trì khoảng 10–11 km theo trục Quốc lộ 2, thuận tiện cho học sinh và người đi làm đi tập bơi mỗi tuần.',
      notes: [
        { label: 'Cụm bể gần nhất (~10,8 km)', value: 'Bể bơi Khu Liên hợp Thể thao Việt Trì (Thọ Sơn) và Bể bơi Happy Land (1606A Hùng Vương, Gia Cẩm).' },
        { label: 'Thời gian di chuyển ngắn', value: 'Chỉ khoảng 15–20 phút theo đường Hùng Vương – QL2 vào trung tâm Việt Trì cũ.' },
        { label: 'Kiểm tra lịch học', value: 'Bể Việt Trì thường đông học sinh dịp hè buổi 16:30–18:00; học kèm nên đặt ca sáng hoặc đầu giờ chiều.' },
      ],
    },
    en: {
      advice:
        'Hoang Cuong Commune (merging Ninh Dan, Man Lan, and Hoang Cuong) sits just ~10.8 km along Highway 2 from central Viet Tri’s major swimming pools.',
      notes: [
        { label: 'Closest pools (~10.8 km)', value: 'Viet Tri Sports Complex Pool (Hung Vuong St.) and Happy Land Pool (1606A Hung Vuong).' },
        { label: 'Short commute', value: 'A 15–20 minute ride directly into central Viet Tri.' },
        { label: 'Peak-hour tip', value: 'Summer slots from 16:30–18:00 are busy with youth groups; book morning sessions if learning 1-on-1.' },
      ],
    },
  },
  'hoc-boi-phu-tho/thuong-long': {
    vi: {
      advice:
        'Xã Thượng Long (hợp nhất Phúc Khánh, Nga Hoàng và Thượng Long vùng Yên Lập cũ) hiện chưa ghi nhận bể bơi cố định trong xã. Từ đây di chuyển xuống cụm Việt Trì cũ hoặc qua hướng Tích Sơn (Vĩnh Yên cũ) mất khoảng 22–25 km.',
      notes: [
        { label: 'Bể bơi lân cận (22–25 km)', value: 'Hồ bơi Tỉnh Đội Tích Sơn (~22,7 km), Bể bơi Việt Trì và Happy Land Hùng Vương (~24,8 km).' },
        { label: 'Phổ cập bơi địa phương', value: 'Phụ huynh khu vực Yên Lập cũ nên theo dõi lịch lắp đặt bể bơi hè tại trường tiểu học/THCS gần nhà.' },
        { label: 'Chuẩn bị buổi học', value: 'Chuẩn bị kính bơi, mũ bơi vừa đầu và liên hệ HLV trước khi đi xa để đảm bảo có làn tập.' },
      ],
    },
    en: {
      advice:
        'Thuong Long Commune (merging Phuc Khanh, Nga Hoang, and Thuong Long) has no listed commercial pool locally, with nearest documented pools ~23–25 km away toward Viet Tri and Vinh Yen.',
      notes: [
        { label: 'Nearest pools', value: 'Tinh Doi Vinh Phuc Pool (~22.7 km) and Viet Tri Sports Complex / Happy Land (~24.8 km).' },
        { label: 'Local checks', value: 'Ask local schools in former Yen Lap area about seasonal portable swim classes.' },
        { label: 'Check ahead', value: 'Confirm lane openings and instructor slots before making the trip.' },
      ],
    },
  },
  'hoc-boi-tuyen-quang/xuan-giang': {
    vi: {
      advice:
        'Xã Xuân Giang mới (gộp Nà Khương và Xuân Giang vùng Quang Bình cũ — nay thuộc Tuyên Quang mở rộng) nằm giữa tuyến kết nối về TP. Hà Giang cũ và TP. Tuyên Quang cũ (~63 km). Hiện xã chưa có bể bơi thương mại cố định trong danh bạ.',
      notes: [
        { label: 'Cụm bể trong tỉnh (~63,1 km)', value: 'Hồ bơi Khách sạn Yên Biên Luxury (517 Nguyễn Trãi, Hà Giang cũ) hoặc Bể bơi 4 Mùa Spa2 Ngọc Hà (86 Nguyễn Trãi, Minh Xuân).' },
        { label: 'Khuyến nghị cho trẻ miền núi', value: 'Phối hợp các buổi dã ngoại cuối tuần để cho trẻ tập làm quen nước tại bể khách sạn có kiểm soát nhiệt độ.' },
        { label: 'An toàn khe suối', value: 'Chú ý trang bị kỹ năng tự nổi và tránh xa khu vực đập tràn, suối sâu vào mùa mưa lũ.' },
      ],
    },
    en: {
      advice:
        'Xuan Giang Commune (merging Na Khuong and Xuan Giang in former Quang Binh, now under expanded Tuyen Quang) lies ~63 km from urban hotel and four-season pools.',
      notes: [
        { label: 'Urban pools (~63 km)', value: 'Yen Bien Luxury Hotel Pool (517 Nguyen Trai, former Ha Giang) and Ngoc Ha 4-Season Pool (Minh Xuan).' },
        { label: 'Seasonal caution', value: 'Verify winter heating availability in advance and watch stream currents during rainy months.' },
        { label: 'Check ahead', value: 'Confirm day-pass access with hotel reception before visiting.' },
      ],
    },
  },
  'hoc-boi-ca-mau/nguyen-phich': {
    vi: {
      advice:
        'Xã Nguyễn Phích mới (gộp Thị trấn U Minh, xã Nguyễn Phích và phần còn lại của Khánh Thuận) là cửa ngõ rừng tràm U Minh Hạ giáp trung tâm TP. Cà Mau cũ. Từ trung tâm U Minh cũ đi vào cụm hồ bơi Phường 1 – Phường 9 Cà Mau hết khoảng 35 km.',
      notes: [
        { label: 'Cụm hồ bơi tại TP. Cà Mau cũ (~34,9 km)', value: 'Hồ bơi Thanh Thế – Nhà Thiếu Nhi Cà Mau (Lê Duẩn), KS Phú Cường (Phường 2) và KS Mường Thanh Luxury (Phường 9).' },
        { label: 'Ưu tiên bơi sinh tồn vùng sông rạch', value: 'Địa bàn nhiều kênh rạch rừng tràm nên rất cần kỹ năng nổi ngửa, đứng nước và mặc áo phao đúng chuẩn cho học sinh.' },
        { label: 'Ghép buổi cuối tuần', value: 'Phụ huynh vùng U Minh có thể ghép ca học 90 phút sáng thứ Bảy hoặc Chủ nhật tại Nhà Thiếu Nhi Cà Mau.' },
      ],
    },
    en: {
      advice:
        'Nguyen Phich Commune (combining former U Minh Town, Nguyen Phich, and part of Khanh Thuan) lies near U Minh Ha forest, roughly 35 km northwest of central Ca Mau pools.',
      notes: [
        { label: 'Closest pools (~34.9 km)', value: 'Thanh The Children House Pool (Le Duan), Phu Cuong Hotel, and Muong Thanh Luxury Ca Mau.' },
        { label: 'Canal-belt safety', value: 'Survival floating and life-jacket habits are vital for students living along forested waterways.' },
        { label: 'Planning', value: 'Call ahead to book weekend coaching slots at Thanh The Children House Pool.' },
      ],
    },
  },
  'hoc-boi-tay-ninh/phuoc-chi': {
    vi: {
      advice:
        'Xã Phước Chỉ (gộp Phước Bình và Phước Chỉ vùng Trảng Bàng cũ) nằm ở phía Nam Tây Ninh bên dòng sông Vàm Cỏ Đông, rất thuận đường qua khu vực Tân An – Đức Hòa. Quãng đường tới hồ bơi gần nhất theo danh bạ chỉ khoảng 10 km.',
      notes: [
        { label: 'Hồ bơi gần nhất (~9,8 km)', value: 'Hồ bơi Biển Đông Tân An (Nguyễn An Ninh, Phường 1, Tân An cũ) cách khoảng 10 km hướng cầu Bến Lức – Tân An.' },
        { label: 'Lựa chọn ngược lên Tây Ninh', value: 'Nếu đi theo trục QL22B lên Hòa Thành có thêm Hồ bơi CANA và Thảo My (~30 km).' },
        { label: 'Kiểm tra lịch mở cửa', value: 'Xác nhận giờ bơi buổi chiều và vé lượt tại quầy trước khi di chuyển qua sông Vàm Cỏ.' },
      ],
    },
    en: {
      advice:
        'Phuoc Chi Commune (merging Phuoc Binh and Phuoc Chi in southern Tay Ninh near the Vam Co Dong River) is only ~9.8 km from Bien Dong Tan An Pool.',
      notes: [
        { label: 'Closest venue (~9.8 km)', value: 'Bien Dong Tan An Pool (Nguyen An Ninh St.), plus CANA and Thao My pools in Hoa Thanh (~30.3 km north).' },
        { label: 'Commute note', value: 'Allow buffer time at river crossings and confirm afternoon opening hours at the ticket counter.' },
        { label: 'For beginners', value: 'Arrange instructor slots ahead for breaststroke or water-survival basics.' },
      ],
    },
  },
  'hoc-boi-dong-nai/loc-ninh': {
    vi: {
      advice:
        'Xã Lộc Ninh (hợp nhất Thị trấn Lộc Ninh, Lộc Thái và Lộc Thuận thuộc vùng Bình Phước cũ — nay thuộc Đồng Nai mở rộng) là khu vực cửa khẩu phía Bắc cách Đồng Xoài/Biên Hòa khá xa. Trong danh bạ huyện cũ hiện chưa ghi nhận bể thương mại có kiểm chứng đầy đủ tại trung tâm Lộc Ninh.',
      notes: [
        { label: 'Hướng tìm bể tại chỗ', value: 'Kiểm tra trực tiếp tình trạng hoạt động theo mùa của các bể bơi tư nhân, bể trường học hoặc khu vui chơi tại khu vực trung tâm Thị trấn Lộc Ninh cũ.' },
        { label: 'Cụm bể đã niêm yết xa hơn', value: 'Hồ bơi Đông Thức Tân Phú (~45,6 km) hoặc cụm Biên Hòa (trên 100 km).' },
        { label: 'An toàn ao hồ vườn cây', value: 'Phụ huynh cần che chắn kỹ ao tưới tiêu cao su/hồ tiêu và ưu tiên khóa học kỹ năng nổi cơ bản cho trẻ.' },
      ],
    },
    en: {
      advice:
        'Loc Ninh Commune (merging former Loc Ninh Town, Loc Thai, and Loc Thuan in northern expanded Dong Nai) has no verified commercial pool listed locally in the directory yet.',
      notes: [
        { label: 'Local verification', value: 'Check directly with schools or private recreational venues around former Loc Ninh Town for seasonal summer hours.' },
        { label: 'Documented regional pools', value: 'Dong Thuc Tan Phu Pool (~45.6 km) and Bien Hoa city complexes (>100 km).' },
        { label: 'Safety note', value: 'Ensure strict supervision near plantation irrigation ponds and prioritize survival floating when training kids.' },
      ],
    },
  },
  'hoc-boi-dong-thap/chau-thanh': {
    vi: {
      advice:
        'Xã Châu Thành mới (hợp nhất Thị trấn Tân Hiệp, Thân Cửu Nghĩa và Long An thuộc Châu Thành Tiền Giang cũ — nay thuộc Đồng Tháp) nằm ngay cửa ngõ QL1A nối TP. Mỹ Tho cũ và Vĩnh Kim. Học viên trong xã đi tới Hồ bơi Vĩnh Kim hoặc cụm Mỹ Tho chỉ mất 15–25 phút.',
      notes: [
        { label: 'Hồ bơi lân cận thuận đường', value: 'Hồ bơi Vĩnh Kim (ấp Đông Hòa, xã Vĩnh Kim lân cận) và Hồ bơi Thành phố Mỹ Tho (145–243 Tết Mậu Thân).' },
        { label: 'Giao thông QL1A – cao tốc', value: 'Từ Tân Hiệp theo QL1A về Mỹ Tho hoặc rẽ ĐT876 xuống Vĩnh Kim đều dễ đi cả xe máy và ô tô.' },
        { label: 'Khuyến nghị lịch học', value: 'Nên hỏi trước giờ mở cửa sáng sớm (06:00–08:30) hoặc chiều mát (15:30–18:00) để tránh nắng gắt.' },
      ],
    },
    en: {
      advice:
        'Chau Thanh Commune (incorporating former Tan Hiep Town, Than Cuu Nghia, and Long An along National Highway 1A, now under Dong Thap) sits between Vinh Kim Pool and My Tho City.',
      notes: [
        { label: 'Nearby pools', value: 'Vinh Kim Pool (neighboring Vinh Kim Commune) and My Tho City Pool (Tet Mau Than St.).' },
        { label: 'Easy Highway 1A access', value: 'A 15–25 minute commute either east into My Tho or south via DT876 to Vinh Kim.' },
        { label: 'Best swim times', value: 'Early morning or late afternoon sessions (15:30–18:00) avoid peak tropical midday heat.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/tan-tien': {
    vi: {
      advice:
        'Phường Tân Tiến (hợp nhất Hương Gián, Tân Tiến và Xuân Phú) nằm liền kề trung tâm phường Bắc Giang mới. Học viên chỉ cần di chuyển khoảng 4 km qua cầu hoặc trục đường Nghĩa Long – Hùng Vương là tới ngay cụm bể bơi bốn mùa nước ấm.',
      notes: [
        { label: 'Bể bốn mùa ngay cạnh (~4,1 km)', value: 'Bể bơi Bốn Mùa Nhà Thi Đấu Bắc Giang (đường Nghĩa Long) và Bể bơi TUTA Fitness & Pool (số 3 Hùng Vương, phường Bắc Giang).' },
        { label: 'Tập luyện quanh năm', value: 'Cả hai cơ sở đều có hệ thống gia nhiệt mùa đông, phù hợp học bơi liên tục kể cả tháng 11–3.' },
        { label: 'Chọn ca học', value: 'Phụ huynh từ Tân Tiến – Hương Gián có thể đặt ca 17:00–19:30 sau giờ tan trường, nhớ kiểm tra vé lẻ vs thẻ tháng.' },
      ],
    },
    en: {
      advice:
        'Tan Tien Ward (merging Huong Gian, Tan Tien, and Xuan Phu) borders central Bac Giang Ward, putting year-round heated indoor pools roughly 4 km away.',
      notes: [
        { label: 'Nearest indoor heated pools (~4.1 km)', value: 'Bac Giang Sports Arena 4-Season Pool (Nghia Long St.) and TUTA Fitness & Pool (3 Hung Vuong).' },
        { label: 'All-season classes', value: 'Heated water keeps lessons uninterrupted through northern Vietnam winters.' },
        { label: 'Check ahead', value: 'Compare single-entry passes vs coaching packages at the reception desk.' },
      ],
    },
  },
  'hoc-boi-ninh-binh/yen-thang': {
    vi: {
      advice:
        'Phường Yên Thắng (gộp Yên Thắng, Khánh Thượng và phường Yên Bình) nằm giữa trục kết nối TP. Ninh Bình cũ và TP. Tam Điệp cũ. Nhờ vị trí trung tâm phía Nam tỉnh, cư dân đi tới các bể bơi bốn mùa và bể thi đấu chỉ khoảng 10–11 km (~15–20 phút).',
      notes: [
        { label: 'Cụm bể gần (~10,9 km)', value: 'Bể bơi Bốn Mùa Lavender (Trịnh Tú), TT Thể thao Mai Thế Hệ (142 Nam Thành) hướng Ninh Bình cũ, hoặc Bể Sắc Màu Tam Điệp.' },
        { label: 'Lựa chọn mùa lạnh & mùa hè', value: 'Lavender và Mai Thế Hệ hỗ trợ bơi trong nhà ấm áp, trong khi khu Sắc Màu Tam Điệp có làn thi đấu rộng.' },
        { label: 'Di chuyển QL1A', value: 'Từ khu Yên Bình ra QL1A đi Tam Điệp hoặc lên Ninh Bình đều thuận đường, nhớ hỏi giờ lọc nước nghỉ trưa.' },
      ],
    },
    en: {
      advice:
        'Yen Thang Ward (combining Yen Thang, Khanh Thuong, and Yen Binh) sits conveniently along the Highway 1A corridor between central Ninh Binh and Tam Diep (~10.9 km to major pools).',
      notes: [
        { label: 'Closest pools (~10.9 km)', value: 'Lavender 4-Season Pool and Mai The He Sports Center toward central Ninh Binh, or Sac Mau Competition Pool in Tam Diep.' },
        { label: 'Year-round options', value: 'Choose indoor heated pools in winter and full lap lanes in warmer months.' },
        { label: 'Check ahead', value: 'Confirm midday cleaning breaks and private instructor hours before visiting.' },
      ],
    },
  },
  'hoc-boi-vinh-long/tan-hoa': {
    vi: {
      advice:
        'Xã Tân Hòa mới (gộp Long Thới, Tân Hòa và Thị trấn Cầu Quan thuộc Tiểu Cần, Trà Vinh cũ — nay thuộc Vĩnh Long) nằm cạnh sông Hậu và trục QL60. Hiện xã chưa có hồ niêm yết cố định, người học thường di chuyển lên khu vực Phường 8 – Ao Bà Om (Trà Vinh cũ) khoảng 25–26 km.',
      notes: [
        { label: 'Cụm bể tiêu chuẩn lân cận', value: 'Hồ bơi Nhà Thi Đấu Trà Vinh gần Ao Bà Om (~25,6 km) và Hồ bơi KDL Sinh Thái Huỳnh Kha (~31,3 km).' },
        { label: 'Di chuyển theo QL60', value: 'Từ Cầu Quan theo QL60 hoặc tuyến đê sông lên TP. Trà Vinh cũ mất khoảng 35–40 phút xe máy.' },
        { label: 'Trọng tâm phòng chống đuối nước', value: 'Ưu tiên khóa kỹ năng nổi, bơi ếch chậm giữ sức và xử lý sự cố rơi xuống kênh rạch cho trẻ.' },
      ],
    },
    en: {
      advice:
        'Tan Hoa Commune (merging Long Thoi, Tan Hoa, and former Cau Quan Town near the Hau River) lies ~25–31 km from regulated pools in central former Tra Vinh City.',
      notes: [
        { label: 'Nearest pools', value: 'Tra Vinh Sports Arena Pool near Ao Ba Om (~25.6 km) and Huynh Kha Eco Pool (~31.3 km).' },
        { label: 'Commute route', value: 'Follow National Highway 60 north for ~35–40 minutes; weekend double sessions work best.' },
        { label: 'Water safety', value: 'Prioritize calm breaststroke endurance and back-floating drills for riverside learners.' },
      ],
    },
  },
  'hoc-boi-ca-mau/tan-loc': {
    vi: {
      advice:
        'Xã Tân Lộc (hợp nhất Tân Lộc Bắc, Tân Lộc Đông và Tân Lộc thuộc Thới Bình cũ) chỉ cách trung tâm TP. Cà Mau cũ khoảng 9–10 km theo hướng QL63 và đường Quản Lộ – Phụng Hiệp. Đây là khoảng cách rất gần để trẻ em và người lớn sang học bơi tại cụm hồ tiêu chuẩn.',
      notes: [
        { label: 'Hồ bơi gần nhất (~9,2 km)', value: 'Hồ bơi Thanh Thế – Nhà Thiếu Nhi Cà Mau (Lê Duẩn), KS Phú Cường (Phường 2) và KS Mường Thanh Luxury (Phường 9).' },
        { label: 'Tuyến đi thuận tiện', value: 'Theo đường Quản Lộ – Phụng Hiệp hoặc ĐT983 vào trung tâm Cà Mau mất khoảng 15–20 phút.' },
        { label: 'Gợi ý chọn hồ', value: 'Nhà Thiếu Nhi Cà Mau có không gian rộng cho lớp trẻ em, còn bể khách sạn yên tĩnh hơn cho người lớn kèm 1-1.' },
      ],
    },
    en: {
      advice:
        'Tan Loc Commune (merging Tan Loc Bac, Tan Loc Dong, and Tan Loc) sits just ~9.2 km northeast of central Ca Mau’s main swimming pools.',
      notes: [
        { label: 'Closest pools (~9.2 km)', value: 'Thanh The Children House Pool (Le Duan), Phu Cuong Hotel, and Muong Thanh Luxury Ca Mau.' },
        { label: 'Easy commute', value: 'Around 15–20 minutes via the Quan Lo – Phung Hiep corridor.' },
        { label: 'Choosing a venue', value: 'Thanh The suits youth group basics, while hotel pools fit quieter adult 1-on-1 coaching.' },
      ],
    },
  },
  'hoc-boi-nghe-an/tan-an': {
    vi: {
      advice:
        'Xã Tân An (hợp nhất Hương Sơn, Nghĩa Phúc và Tân An thuộc khu vực Tân Kỳ cũ) nằm ở vùng bán sơn địa phía Tây Nghệ An. Trong danh bạ hiện chưa có hồ bơi thương mại trong xã; các cụm bể đã xác minh gần theo tuyến đường xuống đồng bằng là Diễn Châu (~45 km) và Cửa Lò.',
      notes: [
        { label: 'Hướng tìm bể theo vùng', value: 'Phụ huynh tại Tân An nên kiểm tra thêm bể bơi lắp ghép hè tại trường học hoặc thị trấn Lạt cũ trước khi chạy xuống đồng bằng.' },
        { label: 'Bể đã niêm yết lân cận', value: 'Bể bơi Trung tâm TDTT Diễn Châu (~44,7 km) và cụm bể khách sạn Mường Thanh / Summer Cửa Lò.' },
        { label: 'An toàn mùa mưa lũ', value: 'Khu vực nhiều khe suối dốc từ sông Con; rèn cho trẻ phản xạ nổi ngửa khi mặc quần áo thường là kỹ năng rất hữu ích.' },
      ],
    },
    en: {
      advice:
        'Tan An Commune (merging Huong Son, Nghia Phuc, and Tan An in western Nghe An) has no commercial pool documented locally; listed regional pools lie east in Dien Chau (~44.7 km) and Cua Lo.',
      notes: [
        { label: 'Local check', value: 'Ask schools around former Tan Ky center about seasonal summer portable training pools.' },
        { label: 'Documented pools', value: 'Dien Chau Sports Center Pool (~44.7 km) and hotel pools in Cua Lo.' },
        { label: 'Upland safety', value: 'Emphasize calm floating and stream-safety awareness before rainy season.' },
      ],
    },
  },
  'hoc-boi-ninh-binh/dong-thai': {
    vi: {
      advice:
        'Xã Đồng Thái (hợp nhất Yên Đồng, Yên Thành và Yên Thái thuộc Yên Mô cũ) nằm sát ranh giới TP. Tam Điệp cũ. Nhờ tuyến ĐT480 – QL1A thông thoáng, cư dân đi lên cụm bể bơi tiêu chuẩn tại Tam Điệp chỉ mất khoảng 13–15 km (~20 phút).',
      notes: [
        { label: 'Cụm bể gần nhất (~13,9 km)', value: 'Bể bơi Tiêu Chuẩn Thi Đấu Sắc Màu Tam Điệp (Tổ 1 Tây Sơn) và Bể bơi Dong Giao Garden (Ngõ 110 Núi Vàng).' },
        { label: 'Phù hợp luyện kỹ thuật', value: 'Bể Sắc Màu có làn bơi dài chuẩn thi đấu phù hợp cả trẻ em học bơi cơ bản lẫn người lớn rèn bơi sải.' },
        { label: 'Lưu ý mùa vụ', value: 'Kiểm tra lịch hoạt động theo mùa và giờ mở cửa sáng/chiều tại Tam Điệp khi thời tiết chuyển lạnh.' },
      ],
    },
    en: {
      advice:
        'Dong Thai Commune (merging Yen Dong, Yen Thanh, and Yen Thai) borders Tam Diep, putting competition-size and garden pools roughly 13.9 km (~20 minutes) away.',
      notes: [
        { label: 'Closest pools (~13.9 km)', value: 'Sac Mau Competition Pool (Tay Son, Tam Diep) and Dong Giao Garden Pool (110 Nui Vang).' },
        { label: 'All-level training', value: 'Sac Mau’s long lanes suit both youth beginner drills and adult freestyle lap training.' },
        { label: 'Seasonal note', value: 'Verify operating hours during cooler northern months before driving in.' },
      ],
    },
  },
  'hoc-boi-an-giang/phu-tan': {
    vi: {
      advice:
        'Xã Phú Tân (gộp Thị trấn Phú Mỹ, Tân Hòa, Tân Trung và Phú Hưng) nằm bên bờ sông Tiền, đối diện khu vực trung tâm Chợ Mới qua phà/cầu và chỉ cách cụm hồ bơi Chợ Mới chưa tới 7 km đường chim bay (khoảng 15–20 phút đi đường bộ/qua sông).',
      notes: [
        { label: 'Hồ bơi gần nhất (~6,6 km)', value: 'Hồ bơi Sóng Xanh Chợ Mới (Nguyễn Văn Hưởng) và Hồ bơi Huyện Chợ Mới (Trần Hưng Đạo).' },
        { label: 'Hỏi lớp theo khóa', value: 'Hồ bơi Sóng Xanh thường có khóa học bơi trọn gói theo độ tuổi; gọi 0906.993.936 để kiểm tra lịch khai giảng.' },
        { label: 'Bối cảnh vùng lũ đầu nguồn', value: 'Cư dân Phú Tân nên chú trọng hoàn thiện bơi ếch và đứng nước sớm cho học sinh tiểu học.' },
      ],
    },
    en: {
      advice:
        'Phu Tan Commune (combining former Phu My Town, Tan Hoa, Tan Trung, and Phu Hung along the Tien River) connects directly across to Cho Moi’s swim centers (~6.6 km).',
      notes: [
        { label: 'Closest pools (~6.6 km)', value: 'Song Xanh Cho Moi Pool (Nguyen Van Huong St.) and Cho Moi District Pool (Tran Hung Dao St.).' },
        { label: 'Structured youth courses', value: 'Song Xanh runs beginner breaststroke and survival programs; call ahead to check intake dates.' },
        { label: 'Delta flood awareness', value: 'Prioritize water-treading endurance early for primary school students.' },
      ],
    },
  },
  'hoc-boi-dong-thap/my-an-hung': {
    vi: {
      advice:
        'Xã Mỹ An Hưng (gộp Tân Mỹ, Hội An Đông, Mỹ An Hưng A và B) nằm đối diện cụm trung tâm Cao Lãnh qua cầu Cao Lãnh / sông Tiền, chỉ cách các hồ bơi chuẩn tại TP. Cao Lãnh cũ khoảng 6 km (~15 phút).',
      notes: [
        { label: 'Hồ bơi gần nhất (~6,1 km)', value: 'Hồ bơi Khu Liên Hợp TDTT Đồng Tháp (02 Duy Tân), TT Hoạt động Thanh Thiếu Nhi (38 Điện Biên Phủ) và KS Cao Lãnh.' },
        { label: 'Đa dạng nhu cầu', value: 'Bể Liên Hợp TDTT và Thanh Thiếu Nhi phù hợp cho học sinh tập bài bản, còn hồ khách sạn gọn và yên tĩnh hơn cho người lớn.' },
        { label: 'Di chuyển thuận tiện', value: 'Qua cầu Cao Lãnh hoặc bến phà cũ vào phường Mỹ Phú rất nhanh cho các buổi chiều thứ Ba/Năm/Bảy.' },
      ],
    },
    en: {
      advice:
        'My An Hung Commune sits just across the Tien River from central Cao Lanh, putting Đồng Tháp’s primary swimming centers only ~6.1 km away.',
      notes: [
        { label: 'Closest pools (~6.1 km)', value: 'Dong Thap Sports Complex Pool (02 Duy Tan), Youth Center Pool (38 Dien Bien Phu), and Cao Lanh Hotel Pool.' },
        { label: 'Right fit', value: 'Sports Complex and Youth Center suit structured youth classes; hotel pool works well for quieter adult practice.' },
        { label: 'Quick ride', value: 'Roughly 15 minutes across Cao Lanh Bridge; check morning and late-afternoon entry hours.' },
      ],
    },
  },
  'hoc-boi-vinh-long/vinh-thanh': {
    vi: {
      advice:
        'Xã Vĩnh Thành (hợp nhất Phú Sơn, Tân Thiềng và Vĩnh Thành thuộc Chợ Lách cũ — nay thuộc Vĩnh Long mở rộng) nằm dọc trục QL57 kết nối thuận tiện qua cầu Hàm Luông về trung tâm Bến Tre cũ (~15 km) hoặc ngược về Vĩnh Long (~22 km).',
      notes: [
        { label: 'Hướng Bến Tre cũ (~14,7 km)', value: 'Hồ bơi Muối Khoáng LPHOME (910/1 Võ Nguyên Giáp, Sơn Đông) và Hồ bơi Hoàng Lam (Đường số 5, Phú Khương).' },
        { label: 'Hướng TP. Vĩnh Long cũ (~22,2 km)', value: 'Hồ bơi Minh Anh (3Y Nguyễn Văn Đáng, Phường 8) theo hướng phà Đình Khao hoặc QL57.' },
        { label: 'Lựa chọn cho bé', value: 'Gia đình vùng vườn cây ăn trái nên cho trẻ làm quen hồ nước muối dịu nhẹ và học kỹ năng nổi chống sặc nước.' },
      ],
    },
    en: {
      advice:
        'Vinh Thanh Commune (merging Phu Son, Tan Thieng, and Vinh Thanh in former Cho Lach along Highway 57) sits between central Ben Tre (~14.7 km) and Vinh Long (~22.2 km).',
      notes: [
        { label: 'Closest pools (~14.7 km)', value: 'LPHOME Mineral Salt Pool (Son Dong) and Hoang Lam Pool (Phu Khuong) via Highway 57.' },
        { label: 'Westward option', value: 'Minh Anh Pool in Vinh Long (~22.2 km) offers another structured beginner alternative.' },
        { label: 'Check ahead', value: 'Verify afternoon coaching hours and weekday lane availability before traveling.' },
      ],
    },
  },
  'hoc-boi-dong-nai/phu-hoa': {
    vi: {
      advice:
        'Xã Phú Hòa mới (hợp nhất Phú Điền, Phú Lợi và Phú Hòa thuộc vùng Định Quán cũ) nằm bên trục QL20 cạnh khu vực Tân Phú. Học viên khu vực này có thể chạy ngược QL20 khoảng 15–20 phút về khu vực Tân Phú hoặc xuôi xuống Long Khánh (~31–35 km).',
      notes: [
        { label: 'Lựa chọn trên trục QL20 & Long Khánh', value: 'Hồ bơi Đông Thức Tân Phú (110 đường Tà Lài, Tân Phú) hoặc Hồ bơi Nàng Quen Bảo Vinh (~30,8 km) & Thủy Tiên Long Khánh (~34,9 km).' },
        { label: 'Điểm gần thực tế', value: 'Từ trung tâm Định Quán cũ hướng lên Tà Lài (Tân Phú) thường gọn và ít dốc hơn khi đưa trẻ đi học.' },
        { label: 'Xác nhận ca bơi', value: 'Hỏi trước lịch mở cửa và giáo viên hướng dẫn theo ca chiều hoặc cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Phu Hoa Commune (combining Phu Dien, Phu Loi, and Phu Hoa in former Dinh Quan) lies right on Highway 20, making Tan Phu’s Dong Thuc Pool or Long Khanh pools (~31 km) practical training hubs.',
      notes: [
        { label: 'Regional options', value: 'Dong Thuc Tan Phu Pool (110 Ta Lai Rd.) along Highway 20, or Nang Quen Bao Vinh (~30.8 km) / Thuy Tien Long Khanh (~34.9 km).' },
        { label: 'Logistics', value: 'Book back-to-back weekend sessions to maximize travel along Highway 20.' },
        { label: 'Check ahead', value: 'Confirm opening hours and youth coach schedules before heading out.' },
      ],
    },
  },
  'hoc-boi-lam-dong/la-da': {
    vi: {
      advice:
        'Xã La Dạ mới (gộp Đa Mi và La Dạ dọc trục QL55 đèo Đa Mi nối Hàm Thuận Bắc với Bảo Lộc) là xã miền núi có nhiều hồ thủy điện và sông suối. Trong xã chưa có bể bơi dịch vụ; cụm bể gần nhất theo QL55 nằm tại khu vực Bảo Lộc cách khoảng 28 km.',
      notes: [
        { label: 'Cụm bể Bảo Lộc (~28 km)', value: 'Hồ bơi Lộc Nga Bảo Lộc (~27,9 km), Hồ bơi Thiên An Bảo Lộc (816/20 Trần Phú) và Lalapool Lộc Tiến (~28,5 km).' },
        { label: 'Địa hình đèo dốc QL55', value: 'Đường đèo Đa Mi nhiều khúc cua và sương mù chiều tối; ưu tiên đi học vào khung giờ sáng nắng ráo.' },
        { label: 'Cảnh báo hồ thủy điện', value: 'Tuyệt đối tránh khu vực lòng hồ Hàm Thuận – Đa Mi và học kỹ năng nổi an toàn trong bể có người giám sát.' },
      ],
    },
    en: {
      advice:
        'La Da Commune (merging Da Mi and La Da along mountain Highway 55 between Binh Thuan and Bao Loc) sits ~28 km south of Bao Loc’s listed pools.',
      notes: [
        { label: 'Closest pools (~28 km)', value: 'Loc Nga Bao Loc Pool (~27.9 km), Thien An Pool (816/20 Tran Phu), and Lalapool Loc Tien (~28.5 km).' },
        { label: 'Mountain pass note', value: 'Highway 55 through Da Mi Pass sees afternoon mist—schedule daylight morning trips.' },
        { label: 'Reservoir safety', value: 'Stay away from hydropower reservoir shorelines; train kids strictly in supervised pools.' },
      ],
    },
  },
  'hoc-boi-dong-thap/go-cong-dong': {
    vi: {
      advice:
        'Xã Gò Công Đông (gộp Tân Thành và Tăng Hòa ven biển Tân Thành cũ — nay thuộc Đồng Tháp mở rộng) hiện chưa có bể bơi thương mại niêm yết trong xã. Học viên địa phương thường chạy ngược ĐT862/ĐT871 khoảng 10–15 phút vào khu vực trung tâm Gò Công cũ để tập bơi nước ngọt.',
      notes: [
        { label: 'Hồ bơi gần nhất vùng Gò Công', value: 'Hồ bơi Ánh Dương Gò Công (1255 Mạc Văn Thành, ĐT871 đi Vàm Láng) ngay trục nối từ Gò Công Đông vào trung tâm Gò Công cũ.' },
        { label: 'Lựa chọn xa hơn', value: 'Hồ bơi Thành phố Mỹ Tho (đường Tết Mậu Thân) nếu di chuyển theo QL50 vào nội đô Mỹ Tho cũ.' },
        { label: 'Phân biệt tắm biển vs học bơi', value: 'Biển Tân Thành nhiều phù sa và thủy triều lên xuống nhanh; trẻ em nên học bơi bài bản tại bể nước ngọt trước.' },
      ],
    },
    en: {
      advice:
        'Go Cong Dong Commune (merging Tan Thanh and Tang Hoa along the coast, now under expanded Dong Thap) relies on nearby freshwater pools just inland along DT871 in former Go Cong City.',
      notes: [
        { label: 'Nearest freshwater pool', value: 'Anh Duong Go Cong Pool (1255 Mac Van Thanh on DT871), ~10–15 minutes inland toward central Go Cong.' },
        { label: 'Larger city option', value: 'My Tho City Pool further west via National Highway 50.' },
        { label: 'Coastal safety', value: 'Strong tidal currents near Tan Thanh shore mean beginners should train exclusively in regulated freshwater pools first.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/thuong-xuan': {
    vi: {
      advice:
        'Xã Thường Xuân (hợp nhất Thị trấn Thường Xuân cùng Thọ Thanh, Ngọc Phụng và Xuân Dương) thuộc khu vực miền núi phía Tây Thanh Hóa. Trong danh bạ hiện chưa có bể bơi niêm yết tại xã; các bể đã xác minh nằm xuôi theo QL47 về Thiệu Hóa (~38 km) và TP. Thanh Hóa cũ (~50 km).',
      notes: [
        { label: 'Bể đã niêm yết lân cận', value: 'Bể bơi Thắng Thoa Thiệu Hóa (~37,7 km), Sun Sport Complex & Vinhomes Star City TP. Thanh Hóa (~50,5 km).' },
        { label: 'Tra cứu địa phương', value: 'Hỏi thêm trường TH/THCS khu vực Thị trấn Thường Xuân cũ về bể lắp ghép phổ cập vào tháng 6–8 hằng năm.' },
        { label: 'An toàn sông Chu', value: 'Rèn kỹ năng nổi ngửa và phản xạ bình tĩnh khi gặp dòng chảy sông suối cho trẻ vùng Thường Xuân.' },
      ],
    },
    en: {
      advice:
        'Thuong Xuan Commune (merging former Thuong Xuan Town, Tho Thanh, Ngoc Phung, and Xuan Duong) in western Thanh Hoa lies ~38–50 km west of listed pools in Thieu Hoa and central Thanh Hoa.',
      notes: [
        { label: 'Documented pools', value: 'Thang Thoa Pool in Thieu Hoa (~37.7 km) and Sun Sport Complex / Vinhomes Star City (~50.5 km).' },
        { label: 'Local summer check', value: 'Ask primary/secondary schools around former Thuong Xuan Town about summer portable swim programs.' },
        { label: 'River safety', value: 'Prioritize water treading and calm floating habits for children living near the Chu River.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/tam-son': {
    vi: {
      advice:
        'Phường Tam Sơn (gộp Tương Giang và Tam Sơn thuộc TP. Từ Sơn cũ) có lợi thế rất lớn dù chưa có bể trong ranh giới phường: chỉ cách cụm bể bơi Đồng Kỵ – Yên Phong từ 2,8 đến 5,4 km (10 phút đi xe).',
      notes: [
        { label: 'Bể gần nhất (3–5 km)', value: 'Bể bơi KĐT Vườn Sen Đồng Kỵ (TL277, ~2,8 km), Bể bơi Anh Vũ Yên Phụ (~5,3 km) và Bể bơi KCN Yên Phong Viglacera (~5,4 km).' },
        { label: 'Thuận tiện cho cả gia đình', value: 'Trục Tỉnh lộ 277 và ĐT286 rất gần giúp phụ huynh dễ đưa trẻ đi học 3 buổi/tuần sau giờ tan tầm.' },
        { label: 'Lưu ý theo mùa', value: 'Hỏi rõ mái che/nước ấm tại bể định chọn nếu học vào giai đoạn giao mùa thu đông ở Bắc Ninh.' },
      ],
    },
    en: {
      advice:
        'Tam Son Ward (merging Tuong Giang and Tam Son in former Tu Son City) enjoys ~3–5 km access to pools in neighboring Dong Nguyen and Yen Phong.',
      notes: [
        { label: 'Closest pools (2.8–5.4 km)', value: 'Vuon Sen Dong Ky Pool on DT277 (~2.8 km), Anh Vu Yen Phu Pool (~5.3 km), and Yen Phong Viglacera (~5.4 km).' },
        { label: 'After-school convenience', value: 'Short 10-minute rides along DT277/DT286 make weekday evening classes practical.' },
        { label: 'Check ahead', value: 'Verify heating or roof coverage if planning classes in cooler autumn months.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/hop-thinh': {
    vi: {
      advice:
        'Xã Hợp Thịnh mới (hợp nhất Thường Thắng, Mai Trung, Hùng Thái, Sơn Thịnh và Hợp Thịnh thuộc Hiệp Hòa, Bắc Giang cũ — nay thuộc Bắc Ninh mở rộng) nằm ngay sát cầu Đông Xuyên qua Yên Phong. Từ đây chỉ mất khoảng 16–18 km qua cầu để sang các bể bơi khu vực Yên Phong.',
      notes: [
        { label: 'Cụm bể gần nhất (~16–18 km)', value: 'Bể bơi KCN Yên Phong Viglacera (~16,3 km), Bể bơi Khánh Sinh Long Châu (~16,3 km) và Bể bơi Anh Vũ Yên Phụ (~18,0 km).' },
        { label: 'Tuyến qua cầu Đông Xuyên', value: 'Đi theo trục ĐT295/ĐT286 qua khu công nghiệp Yên Phong khá nhanh và dễ tìm đường.' },
        { label: 'Kiểm tra lịch học', value: 'Các bể gần KCN thường đông vào 17:30–19:00 giờ tan ca, nên hỏi trước khung giờ ưu tiên cho lớp trẻ em.' },
      ],
    },
    en: {
      advice:
        'Hop Thinh Commune (combining five northern communes in expanded Bac Ninh) sits across the river from Yen Phong, putting established pools ~16–18 km south.',
      notes: [
        { label: 'Closest pools (~16–18 km)', value: 'Yen Phong Viglacera Pool (~16.3 km), Khanh Sinh Long Chau Pool (~16.3 km), and Anh Vu Yen Phu (~18.0 km).' },
        { label: 'Route', value: 'Cross the Dong Xuyen bridge via DT295/DT286 toward Yen Phong.' },
        { label: 'Peak hours', value: 'Pools near the industrial park get busy at 17:30–19:00; verify calmer slots for youth beginners.' },
      ],
    },
  },
  'hoc-boi-can-tho/vi-thuy': {
    vi: {
      advice:
        'Xã Vị Thủy mới (hợp nhất Thị trấn Nàng Mau, Vị Thắng và Vị Trung thuộc Hậu Giang cũ — nay thuộc TP. Cần Thơ) nằm ngay trên Quốc lộ 61 chỉ cách trung tâm Vị Thanh cũ khoảng 10–12 km. Phụ huynh và học sinh tại đây thuận tiện di chuyển ra Hồ bơi Bông Sen Vị Thanh hoặc hướng về Cái Răng.',
      notes: [
        { label: 'Hồ bơi gần nhất vùng Vị Thanh', value: 'Hồ bơi Bông Sen Vị Thanh (60 Trần Hưng Đạo, phường Vị Tân — cách trung tâm Nàng Mau khoảng 15–20 phút theo QL61).' },
        { label: 'Cụm bể lớn tại trung tâm Cần Thơ', value: 'Hồ bơi KDL Mỹ Khánh, Hùng Quân và ĐH Nam Cần Thơ (~32,2 km về phía Đông Bắc).' },
        { label: 'Chủ động hẹn lớp', value: 'Xác nhận giờ nhận khách ngoài tại quầy lễ tân Bông Sen hoặc liên hệ HLV ghép nhóm tại khu vực Vị Thanh.' },
      ],
    },
    en: {
      advice:
        'Vi Thuy Commune (incorporating former Nang Mau Town, Vi Thang, and Vi Trung along National Highway 61, now part of Can Tho) sits just ~15–20 minutes from Vi Thanh’s pools and ~32 km from urban Can Tho.',
      notes: [
        { label: 'Closest pool', value: 'Bong Sen Vi Thanh Pool (60 Tran Hung Dao, Vi Tan Ward) along Highway 61.' },
        { label: 'Larger city complexes (~32 km)', value: 'Hung Quan Pool and Nam Can Tho University (DNC) Pool in An Binh / Cai Rang.' },
        { label: 'Check ahead', value: 'Verify non-guest swim hours and beginner course schedules before departing.' },
      ],
    },
  },
  'hoc-boi-dak-lak/krong-bong': {
    vi: {
      advice:
        'Xã Krông Bông (hợp nhất Thị trấn Krông Kmar, Hòa Lễ và Khuê Ngọc Điền) thuộc khu vực thung lũng phía Đông Nam Đắk Lắk. Hiện xã chưa có hồ bơi thương mại trong danh bạ; đường tỉnh 9 và QL27 nối về cụm bể bơi nước ấm hiện đại tại Buôn Ma Thuột cách khoảng 46 km.',
      notes: [
        { label: 'Cụm bể chuẩn tại Buôn Ma Thuột (~45,9 km)', value: 'Hệ thống Hồ bơi Trường Quốc tế Hoàng Việt (42 Phạm Hùng), Bể bơi nước nóng Victory School và KS Mường Thanh Luxury.' },
        { label: 'Bể nước ấm cao nguyên', value: 'Victory School và Hoàng Việt phù hợp cho học viên tập mùa gió lạnh cao nguyên mà không bị cóng nước.' },
        { label: 'An toàn sông Krông Ana', value: 'Ưu tiên dạy trẻ kỹ năng nổi ngửa và tránh tắm tự phát ở thác Krông Kmar hoặc đoạn sông nước xoáy.' },
      ],
    },
    en: {
      advice:
        'Krong Bong Commune (combining former Krong Kmar Town, Hoa Le, and Khue Ngoc Dien) sits ~46 km southeast of Buon Ma Thuot’s heated school and hotel swimming pools.',
      notes: [
        { label: 'Nearest heated & school pools (~45.9 km)', value: 'Hoang Viet International School Pool, Victory School Heated Pool, and Muong Thanh Luxury Buon Ma Thuot.' },
        { label: 'Cool-weather fit', value: 'Heated pools in Buon Ma Thuot allow comfortable training year-round.' },
        { label: 'Local safety', value: 'Avoid unsupervised swimming at waterfalls or river bends; prioritize survival floats.' },
      ],
    },
  },
  'hoc-boi-vinh-long/hoa-binh': {
    vi: {
      advice:
        'Xã Hòa Bình mới (gộp Xuân Hiệp, Thới Hòa và Hòa Bình vùng Trà Ôn cũ) nằm ở phía Nam tỉnh Vĩnh Long, giữa cụm Tam Bình và TP. Vĩnh Long cũ. Người học trong xã có thể chọn Hồ bơi Phương Anh Tam Bình gần hơn hoặc di chuyển khoảng 17,4 km về cụm bể trung tâm Vĩnh Long.',
      notes: [
        { label: 'Bể bơi lân cận', value: 'Hồ bơi Phương Anh Tam Bình (giáp địa bàn) hoặc Hồ bơi Minh Anh, Công viên Nước Hoàng Hảo & Cá Heo Vĩnh Long (~17,4 km).' },
        { label: 'Đường đi thuận tiện', value: 'Theo tuyến ĐT907 – QL1A hoặc qua cầu Mỹ Thuận / Quốc lộ 53 vào nội đô Vĩnh Long mất 25–30 phút.' },
        { label: 'Kinh nghiệm cho bé', value: 'Chọn khung giờ cuối tuần tại Công viên Nước Hoàng Hảo hoặc đăng ký lớp cơ bản kèm riêng tại Hồ bơi Minh Anh.' },
      ],
    },
    en: {
      advice:
        'Hoa Binh Commune (merging Xuan Hiep, Thoi Hoa, and Hoa Binh in former Tra On) connects easily to neighboring Tam Binh and central Vinh Long pools (~17.4 km).',
      notes: [
        { label: 'Nearest venues', value: 'Phuong Anh Pool in neighboring Tam Binh, or Minh Anh Pool, Hoang Hao Water Park, and Ca Heo Pool (~17.4 km).' },
        { label: 'Weekend planning', value: 'Combine 25–30 minute highway access with 60–90 minute structured swim blocks.' },
        { label: 'Check ahead', value: 'Confirm opening hours and kids shallow-pool access before visiting.' },
      ],
    },
  },
  'hoc-boi-tuyen-quang/hong-thai': {
    vi: {
      advice:
        'Xã Hồng Thái mới (gộp Đà Vị, Sơn Phú và Hồng Thái vùng Na Hang cũ — nay thuộc Tuyên Quang) là xã vùng cao cách TP. Tuyên Quang cũ khoảng 72 km theo tuyến QL2C/QL279. Trong xã hiện chưa có hồ bơi thương mại trong danh bạ.',
      notes: [
        { label: 'Cụm bể trong tỉnh (~72 km)', value: 'Bể bơi Thể thao Z113 (Yên Sơn), Bể bơi 4 Mùa Spa2 Ngọc Hà (Minh Xuân) và cụm KS Yên Biên (~72,7 km).' },
        { label: 'Khuyến nghị địa bàn lòng hồ', value: 'Cư dân gần khu vực thủy điện Na Hang cần chú trọng mặc áo phao khi đi thuyền và kiểm tra lớp phổ cập bơi trường học mùa hè.' },
        { label: 'Lập lịch học tập trung', value: 'Nếu học ở bể bốn mùa trung tâm tỉnh, nên hẹn trước HLV ca học cuối tuần để tối ưu thời gian đi lại.' },
      ],
    },
    en: {
      advice:
        'Hong Thai Commune (merging Da Vi, Son Phu, and Hong Thai in highland former Na Hang) sits ~72 km from listed pools in central Tuyen Quang.',
      notes: [
        { label: 'Province pools (~72 km)', value: 'Z113 Sports Pool (Yen Son) and Ngoc Ha 4-Season Pool (86 Nguyen Trai, Minh Xuan).' },
        { label: 'Lake-region safety', value: 'Always wear life jackets on reservoir boats and check local schools for summer swim camps.' },
        { label: 'Before visiting', value: 'Confirm heated-pool schedules and instructor availability ahead of travel.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/cam-thuy': {
    vi: {
      advice:
        'Xã Cẩm Thủy (hợp nhất Thị trấn Phong Sơn và Cẩm Ngọc) là trung tâm cửa ngõ miền núi dọc Quốc lộ 217 và Đường Hồ Chí Minh. Dù chưa có bể cố định niêm yết trong xã, người học dễ dàng di chuyển khoảng 38–46 km về Thiệu Hóa, Bỉm Sơn hoặc TP. Thanh Hóa cũ.',
      notes: [
        { label: 'Cụm bể gần nhất', value: 'Bể bơi Thắng Thoa Thiệu Hóa (~38,6 km xuôi QL45), Bể bơi Trường Thành Bỉm Sơn (~45,7 km) và RACER CITY TP. Thanh Hóa (~45,7 km).' },
        { label: 'Học bơi mùa đông', value: 'RACER CITY (Tầng 5 TTTM Thanh Hóa) và Trường Thành Bỉm Sơn hỗ trợ bể bốn mùa nước ấm.' },
        { label: 'An toàn sông Mã', value: 'Trang bị cho học sinh kỹ năng nổi ngửa giữ sức và kiểm tra bể lắp ghép hè tại khu vực Phong Sơn cũ.' },
      ],
    },
    en: {
      advice:
        'Cam Thuy Commune (merging former Phong Son Town and Cam Ngoc along Highway 217) connects south and east to pools in Thieu Hoa (~38.6 km), Bim Son, and Thanh Hoa City (~45.7 km).',
      notes: [
        { label: 'Regional pools', value: 'Thang Thoa Thieu Hoa Pool (~38.6 km), Truong Thanh Bim Son (~45.7 km), and RACER CITY 4-Season Pool (~45.7 km).' },
        { label: 'Indoor winter choice', value: 'RACER CITY offers climate-controlled lanes inside central Thanh Hoa.' },
        { label: 'Check ahead', value: 'Verify operating hours and local summer school pool schedules around former Phong Son.' },
      ],
    },
  },
  'hoc-boi-tphcm/vung-tau': {
    vi: {
      advice:
        'Phường Vũng Tàu (hợp nhất các phường 1, 2, 3, 4, 5, Thắng Nhì và Thắng Tam của TP. Vũng Tàu cũ — nay thuộc TP.HCM) có đường bờ biển Bãi Trước – Bãi Sau dài. Dù gần biển, phụ huynh vẫn ưu tiên cho trẻ học bơi tại hồ nước ngọt tiêu chuẩn trong khách sạn hoặc trung tâm thể thao như khu Thùy Vân trước khi bơi ngoài biển.',
      notes: [
        { label: 'Hồ bơi tiêu biểu', value: 'Hồ bơi The Imperial Hotel Vũng Tàu (159 Thùy Vân, khu vực Bãi Sau) cùng các hồ bơi khách sạn và CLB dọc trục Lê Lợi – Thùy Vân.' },
        { label: 'Khách ngoài vào hồ', value: 'Các hồ bơi khách sạn thường áp dụng vé bơi ngày hoặc yêu cầu đi kèm HLV đối tác; cần hỏi lễ tân trước khi đến.' },
        { label: 'Kỹ năng bơi biển', value: 'Sau khi thành thạo bơi ếch ở hồ nước ngọt, nên học thêm cách nhận biết dòng chảy xa bờ (rip current) tại Bãi Sau.' },
      ],
    },
    en: {
      advice:
        'Vung Tau Ward (incorporating former Wards 1–5, Thang Nhi, and Thang Tam along Front and Back Beaches, now part of expanded HCMC) blends resort pools with open-water access. Beginners and expat families typically master strokes in calm hotel pools along Thuy Van before swimming in ocean surf.',
      notes: [
        { label: 'Highlighted pool', value: 'The Imperial Hotel Vung Tau Pool (159 Thuy Van St., Back Beach) and coastal hotel pools.' },
        { label: 'Walk-in policy', value: 'Confirm non-guest day passes, towel policies, and weekend crowd levels with hotel reception.' },
        { label: 'Ocean awareness', value: 'Keep youth lessons in freshwater pools first before tackling waves or tidal currents at Back Beach.' },
      ],
    },
  },
  'hoc-boi-ha-noi/tu-liem': {
    vi: {
      advice:
        'Phường Từ Liêm (hợp nhất Cầu Diễn, Mễ Trì, Phú Đô cùng phần còn lại của Mai Dịch, Mỹ Đình 1, Mỹ Đình 2) tập trung mật độ cư dân cao quanh trục Lê Quang Đạo – Hồ Tùng Mậu – Đại lộ Thăng Long, kết nối nhanh tới bể bốn mùa trong nhà và Cung Thể thao Dưới nước Mỹ Đình.',
      notes: [
        { label: 'Cụm bể lân cận thuận đường', value: 'Cung Thể thao Dưới nước Mỹ Đình (Lê Đức Thọ), Green Pool 24 Nguyễn Cơ Thạch, KĐT FLC Premier Parc Đại Mỗ và ĐH Công Nghiệp Hà Nội.' },
        { label: 'Học bơi mùa đông', value: 'Green Pool và FLC Đại Mỗ có mái che – nước ấm quanh năm, thuận tiện cho trẻ đi học sau giờ tan trường.' },
        { label: 'Di chuyển giờ cao điểm', value: 'Nút giao Mễ Trì – Lê Quang Đạo thường ùn lúc 17:30–18:30; nên chọn ca sáng sớm hoặc sau 19:00.' },
      ],
    },
    en: {
      advice:
        'Tu Liem Ward (merging Cau Dien, Me Tri, Phu Do, and parts of My Dinh) anchors western Hanoi around the My Dinh Stadium corridor, offering fast access to competition lanes and indoor heated pools.',
      notes: [
        { label: 'Nearby pools', value: 'My Dinh National Aquatics Center (Le Duc Tho St.), Green Pool 24 Nguyen Co Thach, and FLC Premier Parc Dai Mo.' },
        { label: 'All-season options', value: 'Indoor heated venues along Nguyen Co Thach and Dai Mo run reliably through Hanoi winters.' },
        { label: 'Traffic tip', value: 'Avoid the Me Tri – Le Quang Dao rush from 17:30–18:30 or schedule morning/evening sessions.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/nha-trang': {
    vi: {
      advice:
        'Phường Nha Trang (hợp nhất Vạn Thạnh, Lộc Thọ, Vĩnh Nguyên, Tân Tiến và Phước Hòa) là trung tâm ven biển sầm uất nhất của tỉnh Khánh Hòa. Học viên địa phương thường chọn hồ bơi 25m–50m như Hồ bơi Yersin ngay khu trung tâm để tập kỹ thuật trước khi bơi biển Trần Phú.',
      notes: [
        { label: 'Hồ bơi trung tâm', value: 'Hồ bơi Yersin Nha Trang (10–12 Yersin) nằm ngay lõi trung tâm, thuận tiện cho học sinh và người đi làm.' },
        { label: 'Lựa chọn mở rộng', value: 'Khu vực phía Bắc cầu Trần Phú có Mường Thanh Luxury Viễn Triều, còn phía Tây có khu khoáng nóng I-Resort.' },
        { label: 'Lưu ý khung giờ', value: 'Hồ bơi trung tâm thường mát mẻ và vắng hơn vào ca sáng 05:30–08:00 trước nắng trưa.' },
      ],
    },
    en: {
      advice:
        'Nha Trang Ward (combining Van Thanh, Loc Tho, Vinh Nguyen, Tan Tien, and Phuoc Hoa) is central Nha Trang’s coastal core, anchored by central Yersin Pool and beachfront hotel pools.',
      notes: [
        { label: 'Central training pool', value: 'Yersin Pool (10–12 Yersin St.) provides central lap and beginner access minutes from Tran Phu Beach.' },
        { label: 'Best swim times', value: 'Morning hours (05:30–08:00) offer cooler air, lighter crowds, and calmer lane conditions.' },
        { label: 'Check ahead', value: 'Verify walk-in lap lanes and seasonal school swim schedules at the ticket desk.' },
      ],
    },
  },
  'hoc-boi-tphcm/ban-co': {
    vi: {
      advice:
        'Phường Bàn Cờ (hợp nhất Phường 1, 2, 3, 4 và 5 của Quận 3 cũ) nằm ngay lõi trung tâm TP.HCM với trục Nguyễn Đình Chiểu – Võ Văn Tần – Hồ Xuân Hương, nổi bật với Hồ bơi Trung tâm Thể thao Hồ Xuân Hương dễ tiếp cận cả bằng xe máy lẫn xe buýt.',
      notes: [
        { label: 'Hồ bơi trong phường', value: 'Hồ bơi Trung tâm Thể thao Hồ Xuân Hương (Số 2 Hồ Xuân Hương) với lịch sử dạy bơi lâu năm ngay khu Quận 3 cũ.' },
        { label: 'Cụm lân cận sát bên', value: 'Hồ bơi Kỳ Đồng (40 Kỳ Đồng), Hồ bơi Victory (14 Võ Văn Tần) và Hồ bơi FOSCO (40 Bà Huyện Thanh Quan).' },
        { label: 'Gửi xe & giờ đông', value: 'Khu Hồ Xuân Hương – Trương Định đông vào chiều 17:00–18:30; nên kiểm tra suất bơi tự do và ca học trước khi vào cổng.' },
      ],
    },
    en: {
      advice:
        'Ban Co Ward (combining former District 3 Wards 1–5) sits in the historic heart of Ho Chi Minh City around Ho Xuan Huong and Vo Van Tan, offering multiple walkable urban pools.',
      notes: [
        { label: 'In-ward pool', value: 'Ho Xuan Huong Sports Center Pool (2 Ho Xuan Huong St.), a classic central training spot.' },
        { label: 'Close alternatives', value: 'Ky Dong Pool (40 Ky Dong), Victory Hotel Pool (14 Vo Van Tan), and FOSCO Pool (40 Ba Huyen Thanh Quan).' },
        { label: 'Peak crowds', value: 'Late afternoons (17:00–18:30) get busy with office lap swimmers and youth classes.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-duong': {
    vi: {
      advice:
        'Phường Bình Dương mới (hợp nhất Phú Mỹ, Hòa Phú, Phú Tân và Phú Chánh thuộc khu vực Thành phố mới Bình Dương cũ — nay thuộc TP.HCM) có hạ tầng đường rộng thoáng quanh trục Hùng Vương – Lê Lợi – Mỹ Phước Tân Vạn, thuận tiện kết nối tới cụm hồ bơi Tân Uyên hoặc Thuận An.',
      notes: [
        { label: 'Định hướng tìm hồ', value: 'Kiểm tra các hồ bơi khu căn hộ/nhà ở xã hội tại Thành phố mới hoặc di chuyển 15–20 phút sang Hồ bơi Trung tâm VHTT Tân Uyên và Hồ bơi Phương Linh.' },
        { label: 'Ưu thế giao thông', value: 'Đường nội khu Thành phố mới rộng, bãi đỗ ô tô thoải mái hơn hẳn khu vực nội đô cũ.' },
        { label: 'Kiểm tra quyền vào hồ', value: 'Với hồ bơi chung cư tại Hòa Phú – Phú Tân, cần hỏi rõ bảo vệ hoặc ban quản lý về vé khách ngoài.' },
      ],
    },
    en: {
      advice:
        'Binh Duong Ward (merging Phu My, Hoa Phu, Phu Tan, and Phu Chanh in the former Binh Duong New City hub, now under HCMC) features wide arterial roads connecting easily to Tan Uyen and VSIP pools.',
      notes: [
        { label: 'Nearby venues', value: 'Check Tan Uyen Sports Center Pool and Phuong Linh Pool (~15–20 minutes east), or VSIP corridor residence pools.' },
        { label: 'Easy parking', value: 'Wide boulevards around Hung Vuong and Le Loi allow hassle-free car or motorbike commutes.' },
        { label: 'Access check', value: 'Residence pools in New City apartment towers often restrict external guests—verify pass rules first.' },
      ],
    },
  },
  'hoc-boi-tphcm/thu-duc': {
    vi: {
      advice:
        'Phường Thủ Đức mới (hợp nhất Bình Thọ, Linh Chiểu, Trường Thọ, Linh Tây và Linh Đông) là đầu mối dọc tuyến Metro số 1 và đường Võ Văn Ngân – Kha Vạn Cân, kết nối nhanh tới Ánh Viên Swim Club (Đỗ Xuân Hợp) và cụm hồ bơi Masteri An Phú – Thảo Điền.',
      notes: [
        { label: 'Cụm hồ tiêu biểu khu Đông', value: 'Ánh Viên Swim Club (523A Đỗ Xuân Hợp), Hồ bơi Masteri An Phú (179 Xa lộ Hà Nội) và khu căn hộ Vista Verde.' },
        { label: 'Lựa chọn cho trẻ & người lớn', value: 'Khu vực dọc Xa lộ Hà Nội – Đỗ Xuân Hợp có nhiều hồ dạy kèm theo nhóm nhỏ và khóa bơi sinh tồn.' },
        { label: 'Di chuyển Metro / Vành đai', value: 'Phụ huynh đưa đón quanh ngã tư Bình Thái – Võ Văn Ngân nên né khung giờ cao điểm 17:00–18:30.' },
      ],
    },
    en: {
      advice:
        'Thu Duc Ward (merging Binh Tho, Linh Chieu, Truong Tho, Linh Tay, and Linh Dong along Metro Line 1) offers convenient east-side access to Anh Vien Swim Club and Hanoi Highway pools.',
      notes: [
        { label: 'Popular east-side venues', value: 'Anh Vien Swim Club (523A Do Xuan Hop St.), Masteri An Phu (179 Hanoi Hwy), and Vista Verde.' },
        { label: 'Expat & youth fit', value: 'Well suited for structured kids learn-to-swim groups and early-morning adult fitness laps.' },
        { label: 'Commute tip', value: 'Expect heavier traffic around Binh Thai and Vo Van Ngan intersections from 17:00–18:30.' },
      ],
    },
  },
  'hoc-boi-tphcm/lai-thieu': {
    vi: {
      advice:
        'Phường Lái Thiêu (hợp nhất Bình Nhâm, Lái Thiêu và Vĩnh Phú thuộc Thuận An cũ — nay thuộc TP.HCM) nằm dọc Quốc lộ 13 cửa ngõ Bắc Sài Gòn. Trong phường tập trung nhiều hồ bơi dịch vụ lẫn nội khu như Hồ bơi Nhật An, The Emerald Golf View và Opal Skyline.',
      notes: [
        { label: 'Hồ bơi trong địa bàn', value: 'Hồ bơi Nhật An (A86 KP Bình Đức — hồ dịch vụ mở đón học viên ngoài), cùng hồ nội khu Opal Skyline (Nguyễn Văn Tiết) và The Emerald Golf View.' },
        { label: 'Phân biệt hồ công cộng vs chung cư', value: 'Hồ bơi Nhật An thuận tiện cho khách ngoài đăng ký học; các hồ chung cư mặt tiền QL13 ưu tiên cư dân hoặc khách có thẻ.' },
        { label: 'Tránh kẹt xe QL13', value: 'Đoạn qua cổng chào Bình Dương – Lái Thiêu đông xe giờ tan ca, đi đường Nguyễn Văn Tiết hoặc ĐT745 thường thoáng hơn.' },
      ],
    },
    en: {
      advice:
        'Lai Thieu Ward (combining Binh Nham, Lai Thieu, and Vinh Phu along National Highway 13, now part of expanded HCMC) is anchored by Nhat An Pool plus modern high-rise pools.',
      notes: [
        { label: 'Primary venues', value: 'Nhat An Pool (A86 Binh Duc) welcomes outside learners; Opal Skyline and Emerald Golf View primarily serve residents.' },
        { label: 'Family convenience', value: 'Check morning or evening instructor slots at Nhat An for kids’ breaststroke and water safety.' },
        { label: 'Traffic tip', value: 'Use Nguyen Van Tiet or DT745 during peak Highway 13 commuter hours.' },
      ],
    },
  },
  'hoc-boi-ha-noi/ha-dong': {
    vi: {
      advice:
        'Phường Hà Đông mới (hợp nhất Phúc La, Vạn Phúc, Quang Trung, Hà Cầu, La Khê, Văn Quán và phần giáp ranh Đại Mỗ – Tân Triều) sở hữu nhiều lựa chọn học bơi đa dạng bậc nhất phía Tây Nam Hà Nội từ bể 50m ngoài trời đến bể bốn mùa trong nhà.',
      notes: [
        { label: 'Cụm bể trong & giáp ranh', value: 'Bể bơi Học viện An Ninh C500 (19/5 Văn Quán), Bể bơi bốn mùa An Hưng – Dương Nội (Tố Hữu), Hồ Gươm Plaza (102 Trần Phú) và Thanh Hà Cienco 5.' },
        { label: 'Chọn theo mùa', value: 'Mùa hè bể 50m C500 rất thoáng cho người tập sức bền; mùa lạnh nên chuyển sang bể nước ấm Hồ Gươm Plaza hoặc An Hưng.' },
        { label: 'Tiện ích Metro Cát Linh – Hà Đông', value: 'Khu vực Trần Phú – Văn Quán có đường sắt trên cao giúp học sinh và sinh viên di chuyển thuận tiện.' },
      ],
    },
    en: {
      advice:
        'Ha Dong Ward (merging Phuc La, Van Phuc, Quang Trung, Ha Cau, La Khe, and Van Quan) anchors southwest Hanoi with both 50m outdoor training lanes and indoor heated pools.',
      notes: [
        { label: 'Top local pools', value: 'C500 People’s Security Academy (50m outdoor), Ho Guom Plaza (102 Tran Phu, indoor heated), and An Hung – Duong Noi.' },
        { label: 'Seasonal split', value: 'Use C500 for summer lap endurance and Ho Guom Plaza or An Hung during winter cold snaps.' },
        { label: 'Transit', value: 'Stations along the Cat Linh – Ha Dong metro line sit minutes from Tran Phu pools.' },
      ],
    },
  },
  'hoc-boi-tphcm/duc-nhuan': {
    vi: {
      advice:
        'Phường Đức Nhuận (hợp nhất Phường 4, 5 và 9 của quận Phú Nhuận cũ) nằm trên hai trục huyết mạch Hoàng Văn Thụ – Nguyễn Kiệm – Phan Đăng Lưu, gắn với Hồ bơi Trung tâm TDTT Quân khu 7 có mái che lớn và rất gần cụm Rạch Miễu.',
      notes: [
        { label: 'Hồ bơi trọng điểm', value: 'Hồ bơi Trung tâm TDTT Quân khu 7 (202 Hoàng Văn Thụ) với mái vòm thép lớn che nắng mưa và hồ 50m rộng rãi.' },
        { label: 'Điểm mở rộng sát ranh', value: 'Hồ bơi Rạch Miễu (01 Hoa Phượng, khu Phan Xích Long) chỉ cách 5–10 phút chạy xe.' },
        { label: 'Ưu điểm học giờ trưa/chiều', value: 'Mái che tại Quân khu 7 giúp phụ huynh và học viên tránh nắng gắt khi tập vào khung 14:00–16:00.' },
      ],
    },
    en: {
      advice:
        'Duc Nhuan Ward (combining former Phu Nhuan Wards 4, 5, and 9) centers along Hoang Van Thu St., giving swimmers sheltered 50m lanes at Military Zone 7 Pool and quick access to Rach Mieu.',
      notes: [
        { label: 'Main venue', value: 'Military Zone 7 Sports Center Pool (202 Hoang Van Thu St.) with full-span steel shade roof.' },
        { label: 'Nearby option', value: 'Rach Mieu Sports Center Pool (1 Hoa Phuong) is a 5–10 minute ride away.' },
        { label: 'Sun protection', value: 'Covered lanes at Military Zone 7 make midday and early afternoon sessions much more comfortable.' },
      ],
    },
  },
  'hoc-boi-tphcm/nhieu-loc': {
    vi: {
      advice:
        'Phường Nhiêu Lộc (hợp nhất Phường 9, 11, 12 và 14 của Quận 3 cũ dọc kênh Nhiêu Lộc – Thị Nghè) có tâm điểm là Hồ bơi Kỳ Đồng quen thuộc với nhiều thế hệ học viên nội thành nhờ vị trí dễ tìm, làn bơi phân khu rõ ràng.',
      notes: [
        { label: 'Hồ bơi trong phường', value: 'Hồ bơi Kỳ Đồng (Số 40 Kỳ Đồng) có cả hồ lớn 25m lẫn khu nông 0,6m tách riêng cho trẻ nhỏ.' },
        { label: 'Kết nối qua đường Trần Quốc Thảo – Lê Văn Sỹ', value: 'Dễ dàng tiếp cận từ cả Quận 1, Quận 10 cũ và Phú Nhuận; gửi xe ngay cổng khu thể thao.' },
        { label: 'Giờ vắng khách', value: 'Buổi sáng sớm (06:00–08:00) hoặc đầu giờ chiều các ngày trong tuần thường thông thoáng hơn cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Nhieu Loc Ward (combining former District 3 Wards 9, 11, 12, and 14 along the Nhieu Loc canal) centers around Ky Dong Pool, an accessible neighborhood fixture with separate kids and lap pools.',
      notes: [
        { label: 'Primary venue', value: 'Ky Dong Pool (40 Ky Dong St.) featuring a 25m main basin and dedicated 0.6m children’s pool.' },
        { label: 'Quieter hours', value: 'Early mornings (06:00–08:00) and weekday early afternoons avoid after-school rushes.' },
        { label: 'Check ahead', value: 'Confirm maintenance closure days and coach lane policies at the entrance.' },
      ],
    },
  },
  'hoc-boi-ha-noi/nghia-do': {
    vi: {
      advice:
        'Phường Nghĩa Đô (hợp nhất Nghĩa Tân, Nghĩa Đô cùng phần khu vực Cổ Nhuế 1, Mai Dịch, Xuân Tảo, Dịch Vọng) là một trong những địa bàn tập trung nhiều bể bơi dạy học bài bản nhất khu Tây Hà Nội từ trường bơi trẻ em chuẩn Mỹ đến bể thi đấu 50m.',
      notes: [
        { label: 'Các bể tiêu biểu', value: 'Bể bơi Bốn Mùa Nghĩa Tân (14 Tô Hiệu), Bể bơi Học viện Kỹ thuật Quân sự (236 Hoàng Quốc Việt — 50m ngoài trời) và Aqua-Tots Cầu Giấy (Dịch Vọng).' },
        { label: 'Chọn đúng nhu cầu', value: 'Trẻ nhỏ nên chọn Aqua-Tots hoặc bể nước ấm Nghĩa Tân; người tập sức bền 50m mùa hè ưu tiên bể Học viện KTQS.' },
        { label: 'Kiểm tra lịch mở cửa mùa', value: 'Bể ngoài trời Hoàng Quốc Việt hoạt động theo mùa nắng ấm; bể trong nhà Tô Hiệu duy trì suốt 4 mùa.' },
      ],
    },
    en: {
      advice:
        'Nghia Do Ward (incorporating Nghia Tan, Nghia Do, and adjoining Cau Giay sections) hosts one of western Hanoi’s densest clusters of learn-to-swim schools and 50m lap pools.',
      notes: [
        { label: 'Key local pools', value: 'Nghia Tan 4-Season Pool (14 To Hieu), Military Technical Academy Pool (236 Hoang Quoc Viet — 50m), and nearby Aqua-Tots Cau Giay.' },
        { label: 'Choosing by goal', value: 'Select Nghia Tan or Aqua-Tots for winter warm-water kids lessons; pick Hoang Quoc Viet for summer 50m lap work.' },
        { label: 'Check ahead', value: 'Confirm seasonal opening dates for the outdoor Military Technical Academy pool.' },
      ],
    },
  },
  'hoc-boi-hai-phong/hong-bang': {
    vi: {
      advice:
        'Phường Hồng Bàng (hợp nhất Hoàng Văn Thụ, Minh Khai, Phan Bội Châu, Thượng Lý, Sở Dầu, Hùng Vương, Gia Viên) là trung tâm lõi của Hải Phòng, quy tụ từ bể bơi thể thao truyền thống Bến Bính đến bể bốn mùa hiện đại trong KĐT Vinhomes Imperia.',
      notes: [
        { label: 'Cụm bể trong phường', value: 'Bể bơi Bến Bính (Số 1 Nguyễn Thượng Hiền), Bể bơi Hạ Lý (80 Hạ Lý) và Bể bốn mùa Aqua Dreams (Tầng 3 Clubhouse Vinhomes Imperia).' },
        { label: 'Đa dạng phân khúc', value: 'Bến Bính – Hạ Lý phù hợp phong trào phổ thông; Aqua Dreams có nước ấm quanh năm và tiện ích cao cấp.' },
        { label: 'Kiểm tra thẻ hội viên', value: 'Bể Vinhomes Imperia cần hỏi trước điều kiện vé khách ngoài hoặc đăng ký qua HLV liên kết.' },
      ],
    },
    en: {
      advice:
        'Hong Bang Ward forms central Hai Phong’s historic core (Hoang Van Thu to Thuong Ly), offering everything from traditional athletic lap training at Ben Binh to indoor heated pools inside Vinhomes Imperia.',
      notes: [
        { label: 'Local venues', value: 'Ben Binh Pool (1 Nguyen Thuong Hien), Ha Ly Pool (80 Ha Ly), and Aqua Dreams 4-Season Pool (Vinhomes Imperia).' },
        { label: 'Year-round heated swim', value: 'Aqua Dreams maintains heated indoor water through Hai Phong’s cold winter months.' },
        { label: 'Access check', value: 'Confirm non-resident day passes or coaching access at Vinhomes Imperia reception before going.' },
      ],
    },
  },
  'hoc-boi-hue/thuan-hoa': {
    vi: {
      advice:
        'Phường Thuận Hóa (hợp nhất Phú Hội, Phú Nhuận, Phường Đúc, Vĩnh Ninh, Phước Vĩnh và Trường An) là khu trung tâm bờ Nam sông Hương, tập trung cụm thiết chế bơi lội quy chuẩn lớn nhất TP. Huế quanh trục Hà Huy Tập – Lê Quý Đôn – Nguyễn Thái Học.',
      notes: [
        { label: 'Cụm bể trung tâm', value: 'Bể bơi Trung tâm Thể thao tỉnh (01 Hà Huy Tập), Bể bơi Kình Ngư (02 Lê Quý Đôn) và Bể bơi SVĐ Tự Do (Nguyễn Thái Học).' },
        { label: 'Thời tiết đặc trưng xứ Huế', value: 'Mùa mưa lạnh tháng 10–1 ở Huế mưa dai và lạnh, cần kiểm tra hệ thống mái che/nước ấm trước khi đăng ký khóa.' },
        { label: 'Di chuyển nội đô', value: 'Các điểm nằm rất gần nhau trong bán kính 1–2 km quanh cầu Trường Tiền và khu Phú Nhuận.' },
      ],
    },
    en: {
      advice:
        'Thuan Hoa Ward (combining central southern-bank wards including Phu Hoi, Phu Nhuan, and Vinh Ninh) houses Hue’s flagship swimming complex around Ha Huy Tap and Le Quy Don.',
      notes: [
        { label: 'Flagship pools', value: 'Provincial Sports Center Pool (1 Ha Huy Tap), Kinh Ngu Aquatics Center (2 Le Quy Don), and Tu Do Stadium Pool.' },
        { label: 'Monsoon season note', value: 'Hue experiences heavy autumn/winter rains (Oct–Jan); verify roofed or heated availability before signing up.' },
        { label: 'Central walkability', value: 'All three main complexes sit within 1–2 km of each other south of Truong Tien Bridge.' },
      ],
    },
  },
  'hoc-boi-ha-noi/ba-dinh': {
    vi: {
      advice:
        'Phường Ba Đình (hợp nhất Quán Thánh, Trúc Bạch, Điện Biên, Đội Cấn, Kim Mã cùng phần Cửa Nam – Thụy Khuê) quy tụ dày đặc các bể bơi bốn mùa trong nhà yên tĩnh và bể 50m công lập uy tín ngay lõi nội đô Hà Nội.',
      notes: [
        { label: 'Bể bốn mùa & 50m trong phường', value: 'Bể bơi bốn mùa 73 Vạn Bảo, Khách sạn La Thành (226 Vạn Phúc), Khăn Quàng Đỏ (ngõ 267 Hoàng Hoa Thám) và Bể 115 Quán Thánh (50m có bể vầy).' },
        { label: 'Ưu thế bốn mùa', value: '73 Vạn Bảo, La Thành và Khăn Quàng Đỏ đều gia nhiệt quanh năm, lọc ozone/nước ít mùi clo, rất hợp trẻ nhỏ và nhân viên văn phòng.' },
        { label: 'Gửi xe ô tô / xe máy', value: 'Cổng 226 Vạn Phúc (La Thành) và 115 Quán Thánh có sân gửi xe rộng hơn so với các ngõ nhỏ.' },
      ],
    },
    en: {
      advice:
        'Ba Dinh Ward covers central Hanoi’s diplomatic and heritage core (Quan Thanh, Kim Ma, Doi Can), packed with year-round heated indoor pools and a full 50m public training pool.',
      notes: [
        { label: 'Highlighted pools', value: '73 Van Bao 4-Season Pool, La Thanh Hotel Pool (226 Van Phuc), Khan Quang Do (267 Hoang Hoa Tham), and 115 Quan Thanh (50m).' },
        { label: 'Gentle indoor water', value: 'Van Bao and La Thanh feature year-round temperature control with lower chlorine odor.' },
        { label: 'Parking tip', value: 'La Thanh Hotel (226 Van Phuc) and 115 Quan Thanh offer the easiest parking in the district.' },
      ],
    },
  },
  'hoc-boi-ha-noi/cau-giay': {
    vi: {
      advice:
        'Phường Cầu Giấy (hợp nhất Dịch Vọng, Dịch Vọng Hậu, Quan Hoa, Yên Hòa và phần Mỹ Đình 1, 2) sở hữu hệ thống bể bơi hiện đại dọc trục Trần Thái Tông – Tôn Thất Thuyết – Trung Kính, phục vụ tốt cả gia đình trẻ lẫn dân văn phòng khu văn phòng Duy Tân.',
      notes: [
        { label: 'Bể tiêu biểu trong khu vực', value: 'Aqua-Tots Cầu Giấy (Lô TH1 Dịch Vọng — chuẩn Mỹ cho bé), Bể bốn mùa Số 7 Tôn Thất Thuyết và Bể Nghĩa Tân (14 Tô Hiệu).' },
        { label: 'Lớp cho dân văn phòng Duy Tân', value: 'Bể số 7 Tôn Thất Thuyết thuận tiện bơi sáng sớm 06:00 hoặc sau 17:30 gần cụm công sở.' },
        { label: 'Xác nhận ca học', value: 'Aqua-Tots xếp lớp theo lứa tuổi và cấp độ cố định; cần đăng ký đánh giá đầu vào trước.' },
      ],
    },
    en: {
      advice:
        'Cau Giay Ward (combining Dich Vong, Dich Vong Hau, Quan Hoa, and Yen Hoa) surrounds the Duy Tan business hub with both US-franchise kids swim schools and indoor lap pools.',
      notes: [
        { label: 'Key pools', value: 'Aqua-Tots Cau Giay (Dich Vong Urban Area — indoor kids instruction), 7 Ton That Thuyet 4-Season Pool, and Nghia Tan Pool nearby.' },
        { label: 'Office-worker fit', value: '7 Ton That Thuyet is ideal for early-morning or post-work laps near Duy Tan office towers.' },
        { label: 'Check ahead', value: 'Aqua-Tots requires pre-booking a level assessment before joining small-group classes.' },
      ],
    },
  },
  'hoc-boi-ha-noi/dong-da': {
    vi: {
      advice:
        'Phường Đống Đa (hợp nhất Thịnh Quang, Quang Trung, Láng Hạ, Nam Đồng, Ô Chợ Dừa, Trung Liệt) nằm trên các trục lớn Chùa Bộc – Thái Hà – Hoàng Cầu – Nguyễn Chí Thanh, có đầy đủ bể bốn mùa khách sạn, trường bơi quốc tế lẫn bể 50m ngoài trời.',
      notes: [
        { label: 'Cụm bể trong địa bàn', value: 'Aqua-Tots Hoàng Cầu (36 Hoàng Cầu), Bể bốn mùa KS Bảo Sơn (50 Nguyễn Chí Thanh), Bể 14 Đặng Tiến Đông và Bể 50m ĐH Thủy Lợi (ngõ 95 Chùa Bộc).' },
        { label: 'Đa dạng ngân sách', value: 'Đặng Tiến Đông và Thủy Lợi dễ tiếp cận về chi phí; Bảo Sơn và Aqua-Tots có tiện ích phòng tắm nóng lạnh khép kín.' },
        { label: 'Giao thông giờ tan tầm', value: 'Trục Chùa Bộc – Tây Sơn – Thái Hà hay ùn từ 17:00–18:30; nên đi sớm hoặc đi tàu điện Cát Linh – Hà Đông ra ga La Thành/Thái Hà.' },
      ],
    },
    en: {
      advice:
        'Dong Da Ward (spanning Hoang Cau, Trung Liet, Lang Ha, and Quang Trung) offers every format from an outdoor 50m university pool to heated 4-star hotel and specialized children’s indoor pools.',
      notes: [
        { label: 'Top pools', value: 'Aqua-Tots Hoang Cau (36 Hoang Cau), Bao Son Hotel 4-Season (50 Nguyen Chi Thanh), 14 Dang Tien Dong, and Thuy Loi University (50m).' },
        { label: 'Budget & comfort mix', value: 'Thuy Loi and Dang Tien Dong offer great value; Bao Son and Aqua-Tots prioritize heated indoor comfort.' },
        { label: 'Transit option', value: 'La Thanh and Thai Ha elevated metro stations ease peak-hour congestion on Chua Boc – Tay Son.' },
      ],
    },
  },
  'hoc-boi-ha-noi/hai-ba-trung': {
    vi: {
      advice:
        'Phường Hai Bà Trưng (hợp nhất Đồng Nhân, Phố Huế, Bạch Đằng, Lê Đại Hành, Nguyễn Du, Thanh Nhàn và phần Phạm Đình Hổ) nằm ngay khu vực trung tâm phía Đông Nam nội thành, gắn liền với bể bốn mùa Tăng Bạt Hổ và các bể quy mô lớn lân cận.',
      notes: [
        { label: 'Bể bốn mùa lõi trung tâm', value: 'Bể bơi Tăng Bạt Hổ (Số 3 Tăng Bạt Hổ) nổi bật với nước ấm gia nhiệt ozone và mái che kín gió.' },
        { label: 'Bể lân cận 5–10 phút', value: 'Bể 50m ĐH Bách Khoa (Tạ Quang Bửu) cho mùa hè và Bể Bốn Mùa Times City (458 Minh Khai).' },
        { label: 'Lưu ý vé & lịch lớp', value: 'Tăng Bạt Hổ có nhiều ca dạy kèm buổi chiều; người bơi tự do nên chọn buổi sáng hoặc tối muộn.' },
      ],
    },
    en: {
      advice:
        'Hai Ba Trung Ward (covering Pho Hue, Nguyen Du, Le Dai Hanh, and Thanh Nhan) anchors southeast central Hanoi around the popular Tang Bat Ho Indoor Heated Pool.',
      notes: [
        { label: 'Primary venue', value: 'Tang Bat Ho Pool (3 Tang Bat Ho St.) with ozone-filtered heated indoor lanes.' },
        { label: 'Nearby major pools', value: 'HUST 50m Pool (Ta Quang Buu) for summer laps and Times City Indoor Pool (458 Minh Khai) 10 minutes away.' },
        { label: 'Best hours', value: 'Morning and late evening slots tend to have more open lap lanes than late afternoon class blocks.' },
      ],
    },
  },
  'hoc-boi-ha-noi/long-bien': {
    vi: {
      advice:
        'Phường Long Biên (hợp nhất Cự Khối, Phúc Đồng, Thạch Bàn, Long Biên cùng phần Bồ Đề – Gia Thụy – Bát Tràng) trải dài bên kia sông Hồng qua cầu Chương Dương – Vĩnh Tuy, nổi bật với bể bơi bốn mùa trong TTTM AEON Mall và các bể KĐT mới thông thoáng.',
      notes: [
        { label: 'Bể nổi bật trong phường', value: 'Bể bơi bốn mùa Renaissance – AEON Mall Long Biên (27 Cổ Linh — chuẩn Nhật Bản), Bể bốn mùa Mai Phúc (190 Mai Phúc) và Bể sinh thái Bát Tràng.' },
        { label: 'Tiện ích AEON Mall', value: 'Renaissance tích hợp phòng gym, bồn tắm ấm và bãi gửi xe miễn phí rộng rãi tại TTTM Cổ Linh.' },
        { label: 'Lựa chọn phía Việt Hưng', value: 'Cư dân phía Bắc phường có thể qua thêm Olympia Việt Hưng hoặc Green House CT17 chỉ cách vài phút.' },
      ],
    },
    en: {
      advice:
        'Long Bien Ward (stretching across the Red River around Co Linh, Thach Ban, and Phuc Dong) combines Japanese-standard indoor club swimming at AEON Mall with spacious neighborhood pools.',
      notes: [
        { label: 'Highlighted pools', value: 'Renaissance 4-Season Pool at AEON Mall Long Bien (27 Co Linh), Mai Phuc Pool (190 Mai Phuc), and nearby Viet Hung pools.' },
        { label: 'Expat & family appeal', value: 'AEON Mall provides easy indoor parking, clean locker rooms, and 30°C heated lanes year-round.' },
        { label: 'Membership check', value: 'Verify Renaissance day-visit passes vs monthly club membership rules at the 1st-floor desk.' },
      ],
    },
  },
  'hoc-boi-ha-noi/tay-ho': {
    vi: {
      advice:
        'Phường Tây Hồ (hợp nhất Bưởi, Phú Thượng, Xuân La cùng phần Nhật Tân – Quảng An – Tứ Liên – Yên Phụ – Thụy Khuê) ôm trọn không gian thoáng đãng ven Hồ Tây, nơi tập trung đông cộng đồng người nước ngoài với cả bể ngoài trời view hồ lẫn bể bốn mùa.',
      notes: [
        { label: 'Bể tiêu biểu ven Hồ Tây', value: 'Green Pool Thụy Khuê (Tầng 3 số 20 Thụy Khuê — bốn mùa nước ấm view hồ) và Bể bơi Khách sạn Thắng Lợi (200 Yên Phụ — ngoài trời mặt hồ).' },
        { label: 'Phù hợp người nước ngoài & trẻ em', value: 'Khu Xuân Diệu – Yên Phụ – Thụy Khuê có nhiều HLV giao tiếp song ngữ Anh–Việt dạy kèm tại bể hoặc tận nhà.' },
        { label: 'Mùa đông Hà Nội', value: 'Ưu tiên Green Pool Thụy Khuê hoặc Aqua-Tots Tây Hồ (Starlake) vào giai đoạn gió mùa Đông Bắc.' },
      ],
    },
    en: {
      advice:
        'Tay Ho Ward (spanning Xuan La, Buoi, Phu Thuong, and the West Lake peninsula rim) is Hanoi’s main expat hub, offering lakeside resort pools alongside heated indoor options.',
      notes: [
        { label: 'Top local pools', value: 'Green Pool Thuy Khue (20 Thuy Khue — indoor heated West Lake view) and Thang Loi Hotel Pool (200 Yen Phu — outdoor lakeside).' },
        { label: 'Bilingual instruction', value: 'Private English-speaking swim coaches frequently teach around Xuan Dieu, Thuy Khue, and nearby Starlake.' },
        { label: 'Seasonal split', value: 'Pick Green Pool Thuy Khue or Aqua-Tots Starlake during chilly winter months.' },
      ],
    },
  },
  'hoc-boi-hue/vy-da': {
    vi: {
      advice:
        'Phường Vỹ Dạ mới (hợp nhất Thủy Vân, Xuân Phú và Vỹ Dạ) nằm dọc bờ sông Như Ý – Tố Hữu khu đô thị mới phía Đông TP. Huế, có đầy đủ từ bể nước ấm chung cư cao cấp đến bể phổ cập thanh thiếu nhi.',
      notes: [
        { label: 'Bể bơi trong phường', value: 'Bể bơi nước ấm Star Fitness – The Manor Crown (Tầng 5–6, 62 Tố Hữu) và Bể bơi Trung tâm Thanh thiếu nhi (57 Lâm Hoằng), gần cụm 01 Hà Huy Tập.' },
        { label: 'Tập quanh năm mùa lạnh', value: 'Star Fitness The Manor Crown có nước ấm trong nhà, khắc phục được mùa mưa rét đặc trưng của Huế.' },
        { label: 'Cho trẻ em & gia đình', value: 'Trung tâm Thanh thiếu nhi 57 Lâm Hoằng có khuôn viên rộng rãi dễ đưa đón từ dọc đường Phạm Văn Đồng – Bà Triệu.' },
      ],
    },
    en: {
      advice:
        'Vy Da Ward (merging Thuy Van, Xuan Phu, and Vy Da along To Huu Blvd) anchors Hue’s modern east side with both indoor heated fitness pools and youth swim centers.',
      notes: [
        { label: 'In-ward venues', value: 'Star Fitness 4-Season Pool at The Manor Crown (62 To Huu) and Youth Center Pool (57 Lam Hoang).' },
        { label: 'All-weather comfort', value: 'The Manor Crown’s heated indoor setup keeps swim training steady through Hue’s rainy winter.' },
        { label: 'Check ahead', value: 'Confirm day-pass rates at Star Fitness and seasonal class openings on Lam Hoang St.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-hoa': {
    vi: {
      advice:
        'Phường Bình Hòa (hợp nhất Bình Hòa và Vĩnh Phú ven trục QL13 – Đại lộ Hữu Nghị, cửa ngõ KCN VSIP 1) tập trung nhiều khu căn hộ hiện đại có hồ bơi tràn viền sạch đẹp dành cho cư dân và chuyên gia.',
      notes: [
        { label: 'Hồ bơi trong địa bàn', value: 'Hồ bơi The Habitat Bình Dương (08 Đại lộ Hữu Nghị, VSIP 1), Canary Heights và ParkView Apartment (KDC Bình Đáng).' },
        { label: 'Quy định hồ nội khu', value: 'Phần lớn hồ tại VSIP 1 yêu cầu thẻ cư dân hoặc đi kèm cư dân/bên giảng dạy được BQL cấp phép; khách ngoài muốn học cần hỏi trước.' },
        { label: 'Phương án mở cho khách ngoài', value: 'Nếu không có thẻ cư dân, có thể di chuyển 5–10 phút sang Hồ bơi Nhật An ở phường Lái Thiêu lân cận.' },
      ],
    },
    en: {
      advice:
        'Binh Hoa Ward (merging Binh Hoa and Vinh Phu around VSIP 1 Industrial Park along Highway 13) features modern residential pools designed primarily for apartment residents and expat professionals.',
      notes: [
        { label: 'Key complexes', value: 'The Habitat Binh Duong (8 Huu Nghi Blvd, VSIP 1), Canary Heights, and ParkView Apartment.' },
        { label: 'Resident-pass rule', value: 'Compound pools require resident keycards or management approval for outside instructors—verify rules before booking.' },
        { label: 'Public alternative nearby', value: 'Nhat An Pool in adjacent Lai Thieu Ward is 5–10 minutes away for walk-in learners.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-tien': {
    vi: {
      advice:
        'Phường Bình Tiên (hợp nhất Phường 1, 7 và 8 của Quận 6 cũ dọc trục Hậu Giang – Bình Tiên – Đại lộ Võ Văn Kiệt) có Hồ bơi Trung tâm VHTT Quận 6 ngay đường Hậu Giang và giáp ranh sát Hồ bơi Nhà Thiếu nhi Quận 6.',
      notes: [
        { label: 'Hồ bơi công cộng thuận tiện', value: 'Hồ bơi Trung tâm Văn hóa Thể thao Quận 6 (đường Hậu Giang) và lân cận ngay Hồ bơi Nhà Thiếu nhi Quận 6 (212 Nguyễn Văn Luông).' },
        { label: 'Giao thông trục Võ Văn Kiệt', value: 'Đường Võ Văn Kiệt – Hậu Giang kết nối nhanh từ Quận 5, Quận 8 cũ và Bình Tân sang học bơi.' },
        { label: 'Lưu ý thay nước', value: 'Kiểm tra lịch nghỉ bảo trì định kỳ (thường vào đầu tuần ở nhiều hồ công lập TP.HCM) trước khi đến.' },
      ],
    },
    en: {
      advice:
        'Binh Tien Ward (combining former District 6 Wards 1, 7, and 8 along Hau Giang and Vo Van Kiet) centers around the District 6 Sports Center Pool and sits minutes from Nguyen Van Luong pools.',
      notes: [
        { label: 'Accessible public pools', value: 'District 6 Culture & Sports Center Pool (Hau Giang St.) and nearby Children’s House Pool (212 Nguyen Van Luong).' },
        { label: 'Smooth corridor', value: 'Vo Van Kiet Blvd offers fast traffic-light-free access from Districts 5, 8, and Binh Tan.' },
        { label: 'Check ahead', value: 'Many public municipal pools close on Mondays for water treatment—confirm before going.' },
      ],
    },
  },
  'hoc-boi-ha-noi/bach-mai': {
    vi: {
      advice:
        'Phường Bạch Mai (hợp nhất Bạch Mai, Bách Khoa, Quỳnh Mai, Minh Khai, Đồng Tâm, Phương Mai, Trương Định) là cụm giáo dục – dân cư sầm uất quanh Tạ Quang Bửu – Giải Phóng – Minh Khai, có cả bể 50m sinh viên lẫn bể bốn mùa ngầm quy mô lớn tại Times City.',
      notes: [
        { label: 'Các bể tiêu biểu', value: 'Bể bơi ĐH Bách Khoa Hà Nội (Ngõ 40 Tạ Quang Bửu — 50m ngoài trời) và Bể bơi Bốn Mùa Vinhomes Times City (Tầng hầm B2 tòa T18, 458 Minh Khai).' },
        { label: 'Lưu ý vào cửa Times City', value: 'Bể Times City ưu tiên cư dân Vinhomes hoặc học viên có người bảo lãnh/lớp đối tác liên kết; hỏi rõ quy định trước khi qua.' },
        { label: 'Lựa chọn mở mùa hè', value: 'Bể ĐH Bách Khoa có mức vé phổ thông, làn 50m rộng rãi cho sinh viên và người tập sức bền.' },
      ],
    },
    en: {
      advice:
        'Bach Mai Ward (combining Bach Khoa, Minh Khai, Dong Tam, and Bach Mai) covers Hanoi’s university cluster around Ta Quang Buu and Minh Khai, featuring both HUST’s 50m pool and Times City’s indoor heated complex.',
      notes: [
        { label: 'Main pools', value: 'HUST Pool (40 Ta Quang Buu — outdoor 50m) and Vinhomes Times City 4-Season Pool (Basement B2, T18, 458 Minh Khai).' },
        { label: 'Entry policy difference', value: 'HUST Pool is open to the public seasonally; Times City primarily serves residents and authorized partner lessons.' },
        { label: 'Transit note', value: 'Expect busy student traffic on Le Thanh Nghi and Dai Co Viet around noon and 17:30.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/quy-nhon': {
    vi: {
      advice:
        'Phường Quy Nhơn (hợp nhất Đống Đa, Hải Cảng, Thị Nại và Trần Phú) là trung tâm ven biển sầm uất nhất tỉnh. Thay vì cho trẻ tập trực tiếp ngoài biển sóng lớn, phụ huynh thường chọn các hồ nước ngọt nội đô dọc đường Diên Hồng, Nguyễn Huệ hoặc Tây Sơn trước khi bơi biển.',
      notes: [
        { label: 'Hồ bơi trung tâm', value: 'Trung tâm Phổ cập Bơi lội Quy Nhơn (282 Diên Hồng), Hồ bơi Khách sạn Sài Gòn Quy Nhơn (24 Nguyễn Huệ) và điểm liên kết đường Tây Sơn.' },
        { label: 'Lớp cho khách sạn & cá nhân', value: 'Bể khách sạn ven đường Nguyễn Huệ phù hợp học kèm 1-1 kín đáo; cơ sở Diên Hồng phục vụ đông học sinh phổ cập hè.' },
        { label: 'Thời điểm thuận tiện', value: 'Chọn khung sáng 06:00–08:30 hoặc chiều 16:00–18:00 để tránh nắng gắt miền Trung.' },
      ],
    },
    en: {
      advice:
        'Quy Nhon Ward (combining central coastal neighborhoods including Tran Phu, Hai Cang, and Thi Nai) pairs oceanfront access with inland training pools on Dien Hong and Nguyen Hue.',
      notes: [
        { label: 'Central pools', value: 'Quy Nhon Municipal Swim Center (282 Dien Hong) and Saigon Quy Nhon Hotel Pool (24 Nguyen Hue).' },
        { label: '1-on-1 vs youth classes', value: 'Hotel pools offer quiet adult/private coaching; Dien Hong handles structured youth water-safety groups.' },
        { label: 'Timing', value: 'Morning (06:00–08:30) and late afternoon avoid harsh midday coastal UV.' },
      ],
    },
  },
  'hoc-boi-dong-thap/cao-lanh': {
    vi: {
      advice:
        'Phường Cao Lãnh (hợp nhất các phường 1, 3, 4, 6, Hòa Thuận cùng Hòa An, Tịnh Thới, Tân Thuận Tây, Tân Thuận Đông) là trung tâm dịch vụ bơi lội lớn nhất khu vực Đồng Tháp Mười với cụm hồ từ 25m thiếu nhi đến 50m thi đấu.',
      notes: [
        { label: 'Cụm hồ tiêu biểu', value: 'Hồ bơi Khu Liên Hợp TDTT Đồng Tháp (02 Duy Tân), TT Thanh Thiếu Nhi (38 Điện Biên Phủ) và Khách sạn Cao Lãnh (8 đường 30/4).' },
        { label: 'Phân khu cho bé', value: 'Cơ sở 38 Điện Biên Phủ tách rõ khu nước nông cho lứa tuổi mầm non, tiểu học tập làm quen nước.' },
        { label: 'Lưu ý lịch tập', value: 'Hỏi quầy vé Liên Hợp TDTT trước về các khung giờ đội tuyển tỉnh tập luyện để không vướng làn.' },
      ],
    },
    en: {
      advice:
        'Cao Lanh Ward consolidates central Cao Lanh and neighboring riverside communes, offering Đồng Tháp’s widest mix of municipal youth pools and 50m training lanes.',
      notes: [
        { label: 'Main pools', value: 'Dong Thap Sports Complex (02 Duy Tan), Youth Center Pool (38 Dien Bien Phu), and Cao Lanh Hotel Pool.' },
        { label: 'Beginner fit', value: 'The Youth Center features shallow sections tailored for young children’s survival and breaststroke basics.' },
        { label: 'Check ahead', value: 'Confirm public lane access windows at the Sports Complex before arriving.' },
      ],
    },
  },
  'hoc-boi-lam-dong/xuan-huong-da-lat': {
    vi: {
      advice:
        'Phường Xuân Hương - Đà Lạt (hợp nhất Phường 1, 2, 3, 4 và 10 trung tâm TP. Đà Lạt cũ) tập trung gần như toàn bộ các bể bơi nước ấm tiêu chuẩn của phố núi, cho phép trẻ em và người lớn tập bơi quanh năm bất chấp tiết trời se lạnh.',
      notes: [
        { label: 'Cụm bể nước ấm nội đô', value: 'Hồ bơi nước ấm Phù Đổng (02 Trần Nhân Tông), Dalat Wonder (111 Nguyễn Văn Trỗi) và Hồ bơi nước mặn Stillus Boutique (Triệu Việt Vương).' },
        { label: 'Nhiệt độ duy trì 28–32°C', value: 'Hầu hết bể trong phường đều gia nhiệt ổn định, giúp học viên nhỏ không bị hạ thân nhiệt.' },
        { label: 'Di chuyển dốc đèo nội ô', value: 'Đường Trần Nhân Tông và Nguyễn Văn Trỗi nhiều dốc hẹp; nên đến trước 15 phút để thay đồ và khởi động kỹ.' },
      ],
    },
    en: {
      advice:
        'Xuan Huong - Da Lat Ward covers central Da Lat around Xuan Huong Lake, hosting the highland city’s main indoor heated pools kept at 28–32°C year-round.',
      notes: [
        { label: 'Heated indoor pools', value: 'Phu Dong Heated Pool (2 Tran Nhan Tong), Dalat Wonder (111 Nguyen Van Troi), and Stillus Boutique Saltwater Pool (Trieu Viet Vuong).' },
        { label: 'Cold-weather advantage', value: 'Climate-controlled indoor water lets kids and adults train comfortably despite cool mountain evenings.' },
        { label: 'Preparation', value: 'Warm up thoroughly indoors and pack warm dry layers for the walk back out into mountain air.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/ha-long': {
    vi: {
      advice:
        'Phường Hạ Long mới (gộp Hồng Hà và Hồng Hải) nằm dọc cung đường bao biển Trần Quốc Nghiễn – Bến Đoan, sở hữu cả bể bơi bốn mùa thi đấu tầm khu vực lẫn bể muối khoáng ngắm vịnh cho gia đình và người học bơi mùa đông.',
      notes: [
        { label: 'Bể nổi bật trong phường', value: 'Bể bơi Cung Quy hoạch & Hội chợ Triển lãm (Trần Quốc Nghiễn — 50m bốn mùa) và Bể bốn mùa Lê Thánh Tông (01 Điện Biên Phủ), gần iFit Sapphire Bến Đoan.' },
        { label: 'Tập luyện mùa rét', value: 'Bể Điện Biên Phủ duy trì nhiệt độ nước khoảng 30–31°C vào mùa đông vùng vịnh.' },
        { label: 'Kết nối Bãi Cháy', value: 'Cư dân phía Bãi Cháy qua cầu Bãi Cháy mất khoảng 10–15 phút để tập tại cụm Hòn Gai.' },
      ],
    },
    en: {
      advice:
        'Ha Long Ward (combining Hong Ha and Hong Hai along the scenic Hon Gai waterfront) pairs a 50m Olympic indoor venue with heated 4-season family pools.',
      notes: [
        { label: 'Highlighted pools', value: 'Quang Ninh Exhibition Palace Pool (50m heated), Le Thanh Tong 4-Season Pool (1 Dien Bien Phu), and iFit Sapphire nearby.' },
        { label: 'Winter comfort', value: 'Heated indoor lanes maintain ~30–31°C water even during northern bay cold fronts.' },
        { label: 'Check ahead', value: 'Confirm non-resident day passes or coaching slots at iFit Sapphire and Palace schedules.' },
      ],
    },
  },
  'hoc-boi-tphcm/tam-thang': {
    vi: {
      advice:
        'Phường Tam Thắng (hợp nhất Phường 7, 8, 9 và Nguyễn An Ninh khu vực Vũng Tàu cũ — nay thuộc TP.HCM) nổi bật với hồ bơi tầng 3 KĐT Chí Linh điện phân muối cùng nhiều trục đường nội đô dễ kết nối qua trung tâm Vũng Tàu.',
      notes: [
        { label: 'Hồ bơi trong phường', value: 'Hồ bơi Chung cư Gateway Chí Linh Luxury Pool (Tầng 3 tòa Gateway, KĐT Chí Linh, khu Nguyễn An Ninh cũ).' },
        { label: 'Điểm mở rộng lân cận', value: 'Hồ bơi Maxim khu vực Phường 7 cũ và The Imperial Hotel (159 Thùy Vân, phường Vũng Tàu).' },
        { label: 'Công nghệ muối dịu nhẹ', value: 'Gateway Chí Linh xử lý nước bằng điện phân muối giúp trẻ em đỡ cay mắt hơn bể clo truyền thống.' },
      ],
    },
    en: {
      advice:
        'Tam Thang Ward (combining former Vung Tau Wards 7–9 and Nguyen An Ninh, now part of expanded HCMC) anchors the Chi Linh residential belt with elevated saltwater pool access.',
      notes: [
        { label: 'Featured pool', value: 'Gateway Chi Linh Luxury Pool (3rd floor, Gateway Tower) using gentle salt-electrolysis filtration.' },
        { label: 'Nearby venues', value: 'Maxim Pool (former Ward 7) and Imperial Hotel Pool (159 Thuy Van) are within 10–15 minutes.' },
        { label: 'Check ahead', value: 'Verify walk-in ticket fees and guest parking entry at Gateway Tower reception.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-son-nhat': {
    vi: {
      advice:
        'Phường Tân Sơn Nhất (hợp nhất Phường 4, 5 và 7 của quận Tân Bình cũ) nằm quanh trục Cộng Hòa – Hoàng Văn Thụ – Xuân Hồng, nổi bật với hai hồ bơi công cộng 50m lâu năm phục vụ đông đảo học viên khu sân bay.',
      notes: [
        { label: 'Hồ bơi trong phường', value: 'Hồ bơi Triển lãm Tân Bình (67 Xuân Hồng / 446–448 Hoàng Văn Thụ — 50m + hồ thiếu nhi) và Hồ bơi Cộng Hòa (20 Cộng Hòa).' },
        { label: 'Phân khu cho người mới', value: 'Cụm Triển lãm Tân Bình có hồ nhỏ sâu 0,6–1,2m tách riêng giúp người mới đứng vững trước khi ra hồ lớn.' },
        { label: 'Né ùn tắc Cộng Hòa', value: 'Khu vực vòng xoay Lăng Cha Cả và đường Cộng Hòa rất đông lúc 17:00–18:30; nên chọn ca sáng sớm hoặc tối sau 19:00.' },
      ],
    },
    en: {
      advice:
        'Tan Son Nhat Ward (combining former Tan Binh Wards 4, 5, and 7 near the airport corridor) offers two accessible public 50m complexes right off Hoang Van Thu and Cong Hoa.',
      notes: [
        { label: 'Local complexes', value: 'Tan Binh Exhibition Center Pool (67 Xuan Hong / 448 Hoang Van Thu) and Cong Hoa Pool (20 Cong Hoa St.).' },
        { label: 'Beginner zones', value: 'Tan Binh Exhibition provides a dedicated 0.6–1.2m learner pool alongside its 50m Olympic basin.' },
        { label: 'Traffic note', value: 'Lang Cha Ca roundabout and Cong Hoa bottleneck from 17:00–18:30—early morning or post-19:00 swims are smoother.' },
      ],
    },
  },
  'hoc-boi-tphcm/tang-nhon-phu': {
    vi: {
      advice:
        'Phường Tăng Nhơn Phú (hợp nhất Tân Phú, Hiệp Phú, Tăng Nhơn Phú A, B và Long Thạnh Mỹ thuộc TP. Thủ Đức cũ) tập trung đông sinh viên Khu Công nghệ cao và gia đình trẻ, thuận tiện tiếp cận hồ công lập đường Lê Văn Việt và các cụm hồ nội khu.',
      notes: [
        { label: 'Hồ bơi trong địa bàn', value: 'Hồ bơi Trung tâm TDTT Quận 9 cũ (343 Lê Văn Việt, khu Hiệp Phú) với vé phổ thông và hồ lớn riêng cho sinh viên – trẻ em.' },
        { label: 'Lựa chọn nội khu & lân cận', value: 'Cụm hồ Vinhomes Grand Park (Long Thạnh Mỹ — dành cho cư dân) và Ánh Viên Swim Club (523A Đỗ Xuân Hợp, lân cận).' },
        { label: 'Kiểm tra lịch mở cửa', value: 'Trục Lê Văn Việt hay có giờ học thể chất học sinh; hỏi trước ca mở tự do chiều tối tại quầy vé.' },
      ],
    },
    en: {
      advice:
        'Tang Nhon Phu Ward (combining Hiep Phu, Tang Nhon Phu A/B, Tan Phu, and Long Thanh My near the Saigon Hi-Tech Park) centers around the District 9 Sports Pool on Le Van Viet St.',
      notes: [
        { label: 'Public option', value: 'Former District 9 Sports Center Pool (343 Le Van Viet) with budget day passes and separate kids shallow zones.' },
        { label: 'Residential & nearby options', value: 'Vinhomes Grand Park pools (residents only) and Anh Vien Swim Club (523A Do Xuan Hop) 10 minutes southwest.' },
        { label: 'Check ahead', value: 'Confirm public walk-in slots around afternoon school team practices.' },
      ],
    },
  },
  'hoc-boi-ha-noi/ngoc-ha': {
    vi: {
      advice:
        'Phường Ngọc Hà mới (gộp Vĩnh Phúc, Liễu Giai, Cống Vị, Ngọc Khánh và phần Ngọc Hà – Đội Cấn – Kim Mã cũ) là khu vực nhiều trường học và ngoại giao đoàn phía Tây Ba Đình, gắn liền với cụm bể bơi bốn mùa quanh Đội Cấn – Vạn Phúc – Hoàng Hoa Thám.',
      notes: [
        { label: 'Bể bốn mùa sát bên', value: 'Bể bơi bốn mùa Khách sạn La Thành (226 Vạn Phúc / cổng 218 Đội Cấn), 73 Vạn Bảo và Khăn Quàng Đỏ (ngõ 267 Hoàng Hoa Thám).' },
        { label: 'Phù hợp trẻ em & người lớn bận rộn', value: 'Cả 3 bể đều có mái che kín gió và gia nhiệt bốn mùa, thuận tiện đưa đón sau giờ học.' },
        { label: 'Lưu ý gửi xe', value: 'Cổng 226 Vạn Phúc có bãi xe ô tô rộng hơn các con ngõ khu vực Hoàng Hoa Thám.' },
      ],
    },
    en: {
      advice:
        'Ngoc Ha Ward (spanning Lieu Giai, Cong Vi, Ngoc Khanh, and Doi Can in central-west Hanoi) enjoys immediate access to three heated indoor pools around Van Phuc and Van Bao.',
      notes: [
        { label: 'Nearby indoor pools', value: 'La Thanh Hotel Pool (226 Van Phuc / 218 Doi Can), 73 Van Bao 4-Season Pool, and Khan Quang Do (267 Hoang Hoa Tham).' },
        { label: 'Expat & family convenience', value: 'Central embassy-quarter location with reliable winter water heating and indoor locker rooms.' },
        { label: 'Parking tip', value: 'The 226 Van Phuc entrance offers easier car access than narrow Hoang Hoa Tham lanes.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/kinh-bac': {
    vi: {
      advice:
        'Phường Kinh Bắc (hợp nhất Suối Hoa, Tiền Ninh Vệ, Vạn An, Hòa Long, Khúc Xuyên và Kinh Bắc) là trung tâm hành chính – thể thao Bắc Ninh cũ, nơi tập trung bể bơi điện phân muối trường chuyên và trung tâm đào tạo vận động viên.',
      notes: [
        { label: 'Bể bơi trong phường', value: 'Bể bơi Bốn Mùa THPT Chuyên Bắc Ninh (đường Hồ Ngọc Lân — lọc điện phân muối), Bể bơi Dolphin (146 Lê Hồng Phong) và TT Đào tạo VĐV (Hàn Thuyên).' },
        { label: 'Chất lượng nước thân thiện', value: 'Bể THPT Chuyên Bắc Ninh có nước ấm bốn mùa và xử lý muối giúp giảm cay mắt cho trẻ nhỏ.' },
        { label: 'Hỏi giờ mở cho công chúng', value: 'Xác nhận trước khung giờ nhận học viên ngoài giờ học chính khóa tại cổng trường Chuyên và khu Hàn Thuyên.' },
      ],
    },
    en: {
      advice:
        'Kinh Bac Ward unites central Bac Ninh City’s historic and educational districts, featuring saltwater heated lanes at Bac Ninh Gifted High School alongside commercial and athletic pools.',
      notes: [
        { label: 'In-ward venues', value: 'Bac Ninh Gifted High School 4-Season Pool (Ho Ngoc Lan), Dolphin Pool (146 Le Hong Phong), and Provincial Athletes Training Center (Han Thuyen).' },
        { label: 'Winter-ready water', value: 'Indoor heated and salt-treated options keep training comfortable during cool northern winters.' },
        { label: 'Public hours', value: 'Confirm non-student afternoon and evening access windows before visiting school or athlete facilities.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-loi-trung': {
    vi: {
      advice:
        'Phường Bình Lợi Trung (hợp nhất Phường 5, 11 và 13 quận Bình Thạnh cũ dọc trục Phạm Văn Đồng – Lê Quang Định – Nơ Trang Long) nằm liền kề Hồ bơi Đại Đồng và rất thuận hướng sang khu Gò Vấp hoặc Phú Nhuận.',
      notes: [
        { label: 'Hồ bơi gần nhất (5–10 phút)', value: 'Hồ bơi Đại Đồng – TT TDTT Bình Thạnh (25A Nơ Trang Long) ngay sát ranh, cùng Hồ bơi Làng Hoa (57/1 Lê Văn Thọ) hướng Gò Vấp.' },
        { label: 'Bể 50m & 25m tách riêng', value: 'Hồ bơi Đại Đồng có đủ bể 50m, bể 25m tập kỹ thuật và hồ vầy trẻ em phục vụ nhiều lứa tuổi.' },
        { label: 'Giao thông Phạm Văn Đồng', value: 'Từ trục Phạm Văn Đồng rẽ Lê Quang Định hoặc Nơ Trang Long sang khu thể thao rất thông thoáng.' },
      ],
    },
    en: {
      advice:
        'Binh Loi Trung Ward (combining former Binh Thanh Wards 5, 11, and 13 near Pham Van Dong Blvd) sits minutes from the large Dai Dong Municipal Aquatics Center.',
      notes: [
        { label: 'Closest pools (5–10 mins)', value: 'Dai Dong Sports Center Pool (25A No Trang Long) just south, and Lang Hoa Pool (Le Van Tho) to the northwest.' },
        { label: 'Versatile basins', value: 'Dai Dong splits a 50m lap pool, 25m teaching pool, and shallow kids section.' },
        { label: 'Check ahead', value: 'Verify Monday cleaning schedules and afternoon youth lane closures.' },
      ],
    },
  },
  'hoc-boi-tphcm/gia-dinh': {
    vi: {
      advice:
        'Phường Gia Định (hợp nhất Phường 1, 2, 7 và 17 quận Bình Thạnh cũ quanh nút giao Hàng Xanh – Bạch Đằng – Phan Đăng Lưu) có lợi thế tiếp cận nhanh cả Hồ bơi Đại Đồng lẫn cụm Rạch Miễu khu Phan Xích Long.',
      notes: [
        { label: 'Cụm hồ công lập gần nhất', value: 'Hồ bơi Đại Đồng (25A Nơ Trang Long) và Hồ bơi Rạch Miễu (01 Hoa Phượng, khu Phan Xích Long) chỉ cách 5–10 phút di chuyển.' },
        { label: 'Lựa chọn hai làn riêng cho nữ', value: 'Hồ bơi Rạch Miễu bố trí 2 làn riêng cho nữ và lưới che nắng khu trẻ em.' },
        { label: 'Né kẹt xe Bạch Đằng – Hàng Xanh', value: 'Khung 17:00–18:30 khu vực Bà Chiểu khá đông; nên đi trước 16:30 hoặc sau 19:00.' },
      ],
    },
    en: {
      advice:
        'Gia Dinh Ward (combining former Binh Thanh Wards 1, 2, 7, and 17 around Ba Chieu and Phan Dang Luu) connects directly within 5–10 minutes to both Dai Dong and Rach Mieu pools.',
      notes: [
        { label: 'Top nearby pools', value: 'Dai Dong Pool (25A No Trang Long) and Rach Mieu Sports Center (1 Hoa Phuong, Phan Xich Long area).' },
        { label: 'Helpful features', value: 'Rach Mieu designates two women-only lanes and shades its children’s wading pool.' },
        { label: 'Traffic note', value: 'Ba Chieu Market streets get busy around 17:00–18:30; plan buffers for weekday evening lessons.' },
      ],
    },
  },
  'hoc-boi-tphcm/phu-nhuan': {
    vi: {
      advice:
        'Phường Phú Nhuận (hợp nhất Phường 8, 10, 11, 13 và 15 quận Phú Nhuận cũ quanh trục Nguyễn Văn Trỗi – Huỳnh Văn Bánh – Phan Đình Phùng) nằm kề sát cả Hồ bơi Quân khu 7 có mái che lẫn Hồ bơi Rạch Miễu.',
      notes: [
        { label: 'Hồ bơi sát ranh 5 phút', value: 'Hồ bơi Trung tâm TDTT Quân khu 7 (202 Hoàng Văn Thụ — mái vòm lớn) và Hồ bơi Rạch Miễu (01 Hoa Phượng — cụm 3 hồ).' },
        { label: 'Bơi tránh nắng ban ngày', value: 'Quân khu 7 có mái che vòm thép lớn phù hợp cho phụ huynh ngại nắng trưa hoặc chiều sớm.' },
        { label: 'Đa dạng giáo viên kèm', value: 'Cả hai cụm công lập đều có nhiều HLV dạy kèm 1-1 lẫn nhóm nhỏ cho trẻ từ 5 tuổi.' },
      ],
    },
    en: {
      advice:
        'Phu Nhuan Ward (covering Nguyen Van Troi and Huynh Van Banh neighborhoods) sits five minutes between shaded Military Zone 7 Pool and the 3-basin Rach Mieu complex.',
      notes: [
        { label: 'Closest pools', value: 'Military Zone 7 Pool (202 Hoang Van Thu — huge roof cover) and Rach Mieu Pool (1 Hoa Phuong).' },
        { label: 'Shade advantage', value: 'Zone 7’s full steel canopy allows midday swimming without direct sun exposure.' },
        { label: 'Check ahead', value: 'Verify admission ticket counters and private instructor rules before booking.' },
      ],
    },
  },
  'hoc-boi-tphcm/vinh-hoi': {
    vi: {
      advice:
        'Phường Vĩnh Hội (hợp nhất Phường 1, 2, 3 và 4 của Quận 4 cũ) sở hữu ngay hai cơ sở bơi lội công lập trọng điểm khu vực cù lao Quận 4 là Hồ bơi Khánh Hội (Vân Đồn 2) và Hồ bơi Vân Đồn trên trục Khánh Hội.',
      notes: [
        { label: 'Hồ bơi ngay trong phường', value: 'Hồ bơi Khánh Hội / Vân Đồn 2 (1A Vĩnh Hội — sát công viên Khánh Hội) và Hồ bơi Vân Đồn (120–122 Khánh Hội).' },
        { label: 'Phân khu trẻ em & người lớn', value: 'Khánh Hội có hồ 25m kết hợp hồ thiếu nhi tách biệt trong khuôn viên công viên thoáng mát.' },
        { label: 'Kết nối qua cầu Ông Lãnh / Kênh Tẻ', value: 'Rất gần khu vực Quận 1, Quận 5 và Quận 7 cũ; lưu ý gửi xe và hỏi ngày nghỉ thay nước đầu tuần.' },
      ],
    },
    en: {
      advice:
        'Vinh Hoi Ward (combining former District 4 Wards 1–4) houses both public municipal swimming venues in the district: Khanh Hoi (Van Don 2) and Van Don Pool.',
      notes: [
        { label: 'In-ward venues', value: 'Khanh Hoi Pool (1A Vinh Hoi St., next to Khanh Hoi Park) and Van Don Sports Center Pool (120–122 Khanh Hoi St.).' },
        { label: 'Family access', value: 'Budget public admission with a 25m main pool plus separate shallow kids pool.' },
        { label: 'Check ahead', value: 'Confirm Monday maintenance schedules and afternoon youth class lane splits.' },
      ],
    },
  },
  'hoc-boi-ha-noi/bo-de': {
    vi: {
      advice:
        'Phường Bồ Đề mới (gộp Ngọc Lâm, Đức Giang, Gia Thụy, Thượng Thanh và phần Bồ Đề – Ngọc Thụy – Long Biên cũ) nằm dọc bờ Đông cầu Chương Dương – Đông Trù, kết nối chỉ 5–10 phút tới các bể bốn mùa tại Mai Phúc, Việt Hưng và Cổ Linh.',
      notes: [
        { label: 'Bể bốn mùa sát bên', value: 'Bể bơi Bốn Mùa Mai Phúc (190 Mai Phúc), Olympia Việt Hưng (Lô TH05) và Renaissance AEON Mall Long Biên (27 Cổ Linh).' },
        { label: 'Tập quanh năm không ngại gió sông', value: 'Khu ven sông Hồng gió khá lạnh vào mùa đông; ưu tiên chọn các bể bốn mùa có mái che kín.' },
        { label: 'Đường đi thuận tiện', value: 'Trục Nguyễn Văn Cừ – Ngô Gia Tự – Chu Huy Mân thông thoáng hơn nhiều so với khu phố cổ bên kia cầu.' },
      ],
    },
    en: {
      advice:
        'Bo De Ward (combining Ngoc Lam, Gia Thuy, Duc Giang, and Bo De across the Chuong Duong Bridge) connects in 5–10 minutes to indoor heated pools in Viet Hung, Mai Phuc, and AEON Mall Long Bien.',
      notes: [
        { label: 'Nearby heated pools', value: 'Mai Phuc 4-Season Pool (190 Mai Phuc), Olympia Viet Hung, and Renaissance AEON Mall Long Bien (27 Co Linh).' },
        { label: 'Winter wind tip', value: 'Choose enclosed heated pools during windy Red River winter months.' },
        { label: 'Commute advantage', value: 'Wider avenues along Nguyen Van Cu and Chu Huy Man make evening pickups easier.' },
      ],
    },
  },
  'hoc-boi-ha-noi/dai-mo': {
    vi: {
      advice:
        'Phường Đại Mỗ mới (hợp nhất Đại Mỗ, Dương Nội, Mộ Lao và phần Mễ Trì – Trung Văn – Trung Hòa) nằm ngay hành lang Tố Hữu – Lê Quang Đạo kéo dài, rất giàu lựa chọn bể bốn mùa trong nhà của các khu đô thị mới phía Tây.',
      notes: [
        { label: 'Bể bơi trong & sát ranh', value: 'Bể bơi KĐT FLC Premier Parc Đại Mỗ (Lê Quang Đạo kéo dài), Bể bốn mùa An Hưng – Dương Nội (Tố Hữu) và Việt Đức Complex (187 Nguyễn Tuân).' },
        { label: 'Môi trường bốn mùa hiện đại', value: 'Hầu hết là bể nước ấm trong nhà lọc ozone hoặc điện phân muối, phù hợp trẻ nhỏ tập suốt năm.' },
        { label: 'Lưu ý giờ cao điểm Tố Hữu', value: 'Trục Tố Hữu – Lê Văn Lương hay ùn xe lúc 17:30–18:30; có thể dùng xe buýt nhanh BRT hoặc đi ca tối sau 19:00.' },
      ],
    },
    en: {
      advice:
        'Dai Mo Ward (incorporating Dai Mo, Duong Noi, and Mo Lao along Le Quang Dao and To Huu) gives families access to modern heated indoor pools across western new urban developments.',
      notes: [
        { label: 'Local heated options', value: 'FLC Premier Parc Dai Mo Pool (Le Quang Dao ext.), An Hung – Duong Noi Pool (To Huu), and Viet Duc Complex nearby.' },
        { label: 'Year-round standard', value: 'Enclosed heated basins keep classes uninterrupted through winter.' },
        { label: 'Traffic note', value: 'To Huu experiences rush-hour slowdowns from 17:30–18:30; after-19:00 slots run smoother.' },
      ],
    },
  },
  'hoc-boi-ha-noi/dinh-cong': {
    vi: {
      advice:
        'Phường Định Công mới (gộp Định Công, Hoàng Liệt, Thịnh Liệt, Đại Kim và phần Tân Triều – Thanh Liệt) ôm trọn khu Linh Đàm – Trần Điền với loạt bể bơi bốn mùa nước ấm phục vụ từ trẻ nhỏ đến người bơi sau giờ làm.',
      notes: [
        { label: 'Cụm bể trong phường', value: 'Bể bơi Nước Mặn Bốn Mùa Định Công (trục Trần Điền KĐT Định Công), Green Pool Hoàng Mai (5 Linh Đường) và Bể tầng 22 Rainbow Linh Đàm.' },
        { label: 'Lựa chọn lọc muối dịu nhẹ', value: 'Bể Định Công dùng điện phân muối khoáng phù hợp cho bé nhạy cảm da và mắt.' },
        { label: 'Di chuyển Vành đai 3 – Giải Phóng', value: 'Nút giao Linh Đàm – Nguyễn Hữu Thọ thường đông giờ tan tầm, nên đi đường nội bộ KĐT nếu đón bé bằng xe máy.' },
      ],
    },
    en: {
      advice:
        'Dinh Cong Ward (combining Dinh Cong, Dai Kim, and Linh Dam peninsula areas) offers heated saltwater and indoor high-rise pools right in southern Hanoi.',
      notes: [
        { label: 'In-ward venues', value: 'Dinh Cong Saltwater 4-Season Pool (Tran Dien), Green Pool Hoang Mai (5 Linh Duong), and Rainbow Linh Dam 22nd-floor Pool.' },
        { label: 'Kid-friendly water', value: 'Dinh Cong’s salt-treated water avoids harsh chlorine irritation for younger swimmers.' },
        { label: 'Peak traffic', value: 'Expect congestion near Ring Road 3 and Nguyen Huu Tho around 17:30.' },
      ],
    },
  },
  'hoc-boi-ha-noi/gia-lam': {
    vi: {
      advice:
        'Xã Gia Lâm mới (hợp nhất Trâu Quỳ, Đa Tốn, Dương Xá, Kiêu Kỵ, Cổ Bi, Bát Tràng và phần Thạch Bàn) sở hữu cụm tiện ích bơi lội quy mô đại đô thị quanh Vinhomes Ocean Park 1, Đặng Xá và làng gốm Bát Tràng.',
      notes: [
        { label: 'Cụm bể trong địa bàn', value: 'Aqua-Tots Gia Lâm (PT-01 Vinhomes Ocean Park — chuẩn Mỹ cho bé), Bể mái kính Sapphire 2 (Ocean Park 1), Bể Đặng Xá và Bể sinh thái Bát Tràng.' },
        { label: 'Lưu ý quy định từng bể', value: 'Aqua-Tots và bể Đặng Xá nhận học viên đăng ký dịch vụ/khách ngoài; bể Sapphire 2 ưu tiên thẻ cư dân Ocean Park.' },
        { label: 'Đỗ xe & tiếp cận', value: 'Hạ tầng đường Lý Thánh Tông – Đại lộ 52m rộng rãi, gửi xe ô tô thuận tiện nhất khu vực phía Đông.' },
      ],
    },
    en: {
      advice:
        'Gia Lam Commune (incorporating Trau Quy, Da Ton, Dang Xa, and Bat Trang) anchors eastern Hanoi’s Ocean Park belt with an international kids swim school and indoor glass-roofed pools.',
      notes: [
        { label: 'Top pools', value: 'Aqua-Tots Gia Lam (Vinhomes Ocean Park — year-round 30–32°C kids school), Sapphire 2 Glass-Roof Pool, Dang Xa Pool, and Bat Trang Eco Pool.' },
        { label: 'Access split', value: 'Aqua-Tots and Dang Xa serve outside enrollees; Sapphire 2 primarily requires Vinhomes resident passes.' },
        { label: 'Easy parking', value: 'Wide boulevards around Ocean Park allow effortless car drop-offs.' },
      ],
    },
  },
  'hoc-boi-ha-noi/hoang-mai': {
    vi: {
      advice:
        'Phường Hoàng Mai (gộp Hoàng Liệt, Hoàng Văn Thụ, Lĩnh Nam, Tân Mai, Tương Mai, Vĩnh Hưng, Yên Sở và phần Giáp Bát – Thịnh Liệt) có mật độ bể bốn mùa dày đặc ở trục Linh Đường, Trần Điền và kết nối nhanh sang Times City.',
      notes: [
        { label: 'Bể bốn mùa quanh trục Linh Đàm – Tân Mai', value: 'Green Pool Hoàng Mai (05 Linh Đường), Bể Nước Mặn Định Công (Trần Điền), Rainbow Linh Đàm (tầng 22) và Times City lân cận.' },
        { label: 'Tập cả mùa đông', value: 'Các cơ sở đều trang bị gia nhiệt tự động và xông hơi nóng lạnh phục vụ người đi làm buổi tối.' },
        { label: 'Kiểm tra thẻ cư dân vs vé lẻ', value: 'Green Pool và Định Công bán vé/khóa mở cho khách ngoài; bể khu chung cư cao tầng nên hỏi rõ quy định giữ xe.' },
      ],
    },
    en: {
      advice:
        'Hoang Mai Ward spans Linh Dam, Tan Mai, and Yen So in southeast Hanoi, supported by multiple year-round heated indoor pools along Linh Duong and Tran Dien.',
      notes: [
        { label: 'Key heated pools', value: 'Green Pool Hoang Mai (5 Linh Duong), Dinh Cong Saltwater Pool, and Rainbow Linh Dam.' },
        { label: 'Evening fitness', value: 'Indoor heated water and steam-room facilities make post-work swimming comfortable year-round.' },
        { label: 'Check ahead', value: 'Confirm single-entry tickets vs monthly memberships at each desk.' },
      ],
    },
  },
  'hoc-boi-ha-noi/phu-dien': {
    vi: {
      advice:
        'Phường Phú Diễn (hợp nhất Phú Diễn, Phúc Diễn cùng phần Cổ Nhuế 1 và Mai Dịch) nằm dọc Quốc lộ 32 – Đức Diễn – Phạm Văn Đồng, nơi học viên có đủ bể 50m sinh viên ngoài trời lẫn bể bốn mùa công lập giá hợp lý.',
      notes: [
        { label: 'Các bể ngay trong phường', value: 'Bể bơi ĐH Công Nghiệp Hà Nội (298 Cầu Diễn — 50m ngoài trời), Bể Bốn Mùa Từ Liêm (2 Đức Diễn) và Green Stars (234 Phạm Văn Đồng).' },
        { label: 'Lựa chọn theo mùa & chi phí', value: 'ĐH Công Nghiệp phù hợp sinh viên tập mùa hè; bể Đức Diễn và Green Stars giúp duy trì bơi nước ấm mùa lạnh.' },
        { label: 'Tuyến Metro Nhổn – Ga Hà Nội', value: 'Đoạn trên cao qua Cầu Diễn rất thuận tiện di chuyển tới cổng ĐH Công Nghiệp.' },
      ],
    },
    en: {
      advice:
        'Phu Dien Ward (combining Phu Dien, Phuc Dien, and parts of Co Nhue 1 along Highway 32) offers both a 50m outdoor university pool and year-round indoor heated complexes.',
      notes: [
        { label: 'Local pools', value: 'Hanoi University of Industry Pool (298 Cau Dien — 50m outdoor), Duc Dien 4-Season Pool (2 Duc Dien), and Green Stars (234 Pham Van Dong).' },
        { label: 'Budget & season balance', value: 'HaUI suits warm-weather 50m student laps; Duc Dien and Green Stars stay heated all winter.' },
        { label: 'Transit', value: 'Elevated metro stations along Cau Dien drop off steps from the university campus.' },
      ],
    },
  },
  'hoc-boi-ha-noi/tay-mo': {
    vi: {
      advice:
        'Phường Tây Mỗ mới (gộp phần Tây Mỗ – Đại Mỗ – Dương Nội – An Khánh dọc Đại lộ Thăng Long) gắn liền với hệ sinh thái bể bơi đại đô thị Vinhomes Smart City và cụm bể bốn mùa khu Dương Nội – Đại Mỗ.',
      notes: [
        { label: 'Bể bơi tiêu biểu', value: 'Bể bơi Vườn Nhật Zen Park Smart City (ngoài trời cảnh quan resort), Bể bốn mùa phân khu Sapphire Smart City, KĐT FLC Premier Parc Đại Mỗ và An Hưng – Dương Nội.' },
        { label: 'Phân biệt hồ nội khu Vinhomes', value: 'Các bể Smart City ưu tiên cư dân có vân tay/thẻ cư dân; khách ngoài nên chọn bể dịch vụ FLC Đại Mỗ hoặc An Hưng Tố Hữu.' },
        { label: 'Di chuyển thuận lợi', value: 'Đường gom Đại lộ Thăng Long và Lê Quang Đạo kéo dài thông thoáng cho xe ô tô gia đình.' },
      ],
    },
    en: {
      advice:
        'Tay Mo Ward centers along Thang Long Blvd around Vinhomes Smart City, pairing resort-style resident complexes with public indoor four-season pools nearby in Dai Mo and Duong Noi.',
      notes: [
        { label: 'Key pools', value: 'Zen Park Japanese Garden Pool & Sapphire 4-Season Pool (Smart City — residents), plus open indoor pools at FLC Dai Mo and An Hung.' },
        { label: 'Access policy note', value: 'Smart City facilities enforce resident biometric/card access; non-residents should choose FLC Dai Mo or An Hung.' },
        { label: 'Parking', value: 'Easy car parking along the Thang Long service road and Le Quang Dao extension.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/cam-pha': {
    vi: {
      advice:
        'Phường Cẩm Phả (hợp nhất Cẩm Trung, Cẩm Thành, Cẩm Bình, Cẩm Tây và Cẩm Đông) có lựa chọn bơi lội độc đáo bậc nhất Quảng Ninh nhờ kết hợp bể thể thao 50m, bể bốn mùa và đặc biệt là bể khoáng mặn nóng tự nhiên.',
      notes: [
        { label: 'Cụm bể tiêu biểu', value: 'Bể bơi Khoáng Nóng Trung tâm Điều dưỡng Địa chất (Cẩm Thạch — nước khoáng ấm tự nhiên), TT Thể thao Than Cẩm Phả (Trần Phú — 50m) và Green Yoga & Fitness (Thanh Niên).' },
        { label: 'Lợi thế nước khoáng ấm quanh năm', value: 'Bể khoáng nóng Địa chất phù hợp bơi dưỡng sinh, phục hồi xương khớp và học bơi mùa đông gió biển.' },
        { label: 'Kiểm tra lịch mở cửa', value: 'Bể Than Cẩm Phả thường mở rộng vào mùa hè và có lịch rèn luyện thể lực nội bộ ngành.' },
      ],
    },
    en: {
      advice:
        'Cam Pha Ward spans central Cam Pha City and stands out for combining a 50m athletic pool with a unique natural thermal mineral-water swimming facility.',
      notes: [
        { label: 'Top pools', value: 'Geology Rehabilitation Thermal Mineral Pool (Cam Thach — year-round warm mineral water), Cam Pha Coal Sports Center (50m), and Green Yoga & Fitness.' },
        { label: 'Wellness & winter swim', value: 'Naturally warm mineral water at Cam Thach stays comfortable through cold coastal winters.' },
        { label: 'Check ahead', value: 'Verify public walk-in hours at the Coal Sports Center outside summer peak.' },
      ],
    },
  },
  'hoc-boi-hai-phong/le-chan': {
    vi: {
      advice:
        'Phường Lê Chân (hợp nhất Hàng Kênh, Dư Hàng Kênh, Kênh Dương, An Biên và Trần Nguyên Hãn) là một trong những địa bàn sầm uất nhất nội thành Hải Phòng với đủ từ bể 50m truyền thống Việt – Tiệp đến bể bốn mùa nước mặn hiện đại.',
      notes: [
        { label: 'Bể bơi trong phường', value: 'Bể bốn mùa Hồ Sen (10 Hồ Sen), CT Pool Hoàng Huy Commerce (Tầng 3, đường Võ Nguyên Giáp — điện phân muối) và lân cận sát Cung VHLĐ Việt – Tiệp (53 Lạch Tray).' },
        { label: 'Độ sâu an toàn cho người mới', value: 'Bể Hồ Sen có mực nước thoai thoải từ 0,8–1,4m giúp người mới học tự tin đứng chân chạm đáy.' },
        { label: 'Gửi xe & giao thông', value: 'Trục Võ Nguyên Giáp (Hoàng Huy Commerce) đỗ ô tô thuận tiện hơn khu phố Hồ Sen vào giờ tan tầm.' },
      ],
    },
    en: {
      advice:
        'Le Chan Ward anchors south-central Hai Phong (Hang Kenh to Kenh Duong), offering both gentle-depth indoor heated teaching pools and modern saltwater residence clubs.',
      notes: [
        { label: 'Main pools', value: 'Ho Sen 4-Season Pool (10 Ho Sen — 0.8–1.4m gradual depth), CT Pool Hoang Huy Commerce (Vo Nguyen Giap — salt-treated), and Viet Tiep 50m nearby.' },
        { label: 'Great for beginners', value: 'Ho Sen’s 0.8–1.4m profile is particularly reassuring for anxious adult and child learners.' },
        { label: 'Parking tip', value: 'Hoang Huy Commerce along Vo Nguyen Giap offers far easier car parking than inner Ho Sen streets.' },
      ],
    },
  },
  'hoc-boi-da-nang/hai-chau': {
    vi: {
      advice:
        'Phường Hải Châu (hợp nhất Thanh Bình, Thuận Phước, Thạch Thang, Phước Ninh và Hải Châu lõi trung tâm) quy tụ cụm cơ sở bơi lội tập trung bậc nhất Đà Nẵng dọc trục 30/4 – Duy Tân – 2/9 và Lý Thường Kiệt.',
      notes: [
        { label: 'Các bể tiêu biểu', value: 'Bể bơi Bốn Mùa 30/4 (39 đường 30/4 — nước ấm), Bể Quân khu 5 (7 Duy Tân — 50m), Bể Thành tích cao (đường 2/9) và Fuji Swimming Club FHOME (16 Lý Thường Kiệt).' },
        { label: 'Chống rét mùa mưa miền Trung', value: 'Bốn Mùa 30/4 và Fuji FHOME có gia nhiệt trong nhà, giúp duy trì học bơi vào mùa mưa bão tháng 10–12.' },
        { label: 'Vị trí dễ đón trả', value: 'Đường 30/4 và Duy Tân rộng rãi, thuận tiện ghép lịch học bơi sau giờ làm hoặc tan học tại các trường nội đô.' },
      ],
    },
    en: {
      advice:
        'Hai Chau Ward covers central Da Nang from the Han River bridge to Duy Tan, packing indoor heated pools, a 50m military sports complex, and downtown fitness clubs into one walkable district.',
      notes: [
        { label: 'Downtown venues', value: '30/4 4-Season Pool (39 30/4 St.), Military Zone 5 Pool (7 Duy Tan — 50m), Da Nang High-Performance Pool (2/9 St.), and Fuji Club FHOME (16 Ly Thuong Kiet).' },
        { label: 'Rainy-season training', value: '30/4 Pool and Fuji FHOME keep water heated indoors during Da Nang’s Oct–Dec rainy season.' },
        { label: 'Access check', value: 'Verify public walk-in windows at the High-Performance Pool when athletes are not training.' },
      ],
    },
  },
  'hoc-boi-tphcm/an-khanh': {
    vi: {
      advice:
        'Phường An Khánh mới (hợp nhất Thủ Thiêm, An Lợi Đông, Thảo Điền, An Khánh và An Phú thuộc TP. Thủ Đức cũ) là trung tâm trường bơi quốc tế – song ngữ lớn nhất TP.HCM với nhiều bể nước ấm chuyên biệt cho trẻ sơ sinh và gia đình nước ngoài.',
      notes: [
        { label: 'Cụm trường bơi & hồ nổi bật', value: 'Baby Fish Swim Academy (76/10 Quốc Hương), Australia Swim School (172 Nguyễn Văn Hưởng) và Hồ bơi Masteri An Phú (179 Xa lộ Hà Nội).' },
        { label: 'Lựa chọn cho trẻ mầm non & expat', value: 'Khu Thảo Điền có giáo viên nói tiếng Anh bản xứ/song ngữ và bể nước ấm kiểm soát nhiệt độ theo chuẩn Úc/quốc tế.' },
        { label: 'Lưu ý đặt lịch & ngập triều', value: 'Đường Quốc Hương – Nguyễn Văn Hưởng có thể ngập nhẹ khi triều cường; nên đặt lịch đánh giá trình độ trước khi tới.' },
      ],
    },
    en: {
      advice:
        'An Khanh Ward now unites Thao Dien, An Phu, and Thu Thiem into Ho Chi Minh City’s premier expat swim hub, packed with warm-water baby/toddler swim schools and bilingual coaches.',
      notes: [
        { label: 'Leading venues', value: 'Baby Fish Swim Academy (76/10 Quoc Huong), Australia Swim School (172 Nguyen Van Huong), and Masteri An Phu (179 Hanoi Hwy).' },
        { label: 'International instruction', value: 'Small-group English-language survival and stroke classes tailored for infants, toddlers, and expat families.' },
        { label: 'Local tip', value: 'Schedule ahead for assessments and watch tidal high-water alerts along lower Quoc Huong.' },
      ],
    },
  },
  'hoc-boi-tphcm/bay-hien': {
    vi: {
      advice:
        'Phường Bảy Hiền (hợp nhất Phường 10, 11 và 12 quận Tân Bình cũ quanh ngã tư Bảy Hiền – Cách Mạng Tháng 8 – Hoàng Văn Thụ) chỉ cách Hồ bơi Triển lãm Tân Bình chưa đầy 5 phút di chuyển.',
      notes: [
        { label: 'Hồ bơi trọng điểm gần nhất', value: 'Hồ bơi Triển lãm Tân Bình (67 Xuân Hồng / 446–448 Hoàng Văn Thụ) với bể 50m Olympic và bể tập 0,6–1,2m cho người mới.' },
        { label: 'Lựa chọn công lập thay thế', value: 'Từ ngã tư Bảy Hiền xuôi Cách Mạng Tháng 8 cũng rất gần Hồ bơi Công viên Lê Thị Riêng (875 CMT8).' },
        { label: 'Di chuyển giờ cao điểm', value: 'Nút giao Bảy Hiền thường đông xe khung 17:00–18:30; chọn buổi sáng hoặc sau 19:00 sẽ thoải mái hơn.' },
      ],
    },
    en: {
      advice:
        'Bay Hien Ward (covering former Tan Binh Wards 10–12 around Bay Hien intersection) sits under five minutes from both Tan Binh Exhibition Pool and Le Thi Rieng Park Pool.',
      notes: [
        { label: 'Nearest pools', value: 'Tan Binh Exhibition Pool (67 Xuan Hong / 448 Hoang Van Thu) and Le Thi Rieng Park Pool (875 CMT8).' },
        { label: 'All-level layout', value: 'Tan Binh Exhibition pairs a shallow 0.6–1.2m teaching pool with a full 50m training pool.' },
        { label: 'Rush hour note', value: 'Bay Hien intersection backs up between 17:00 and 18:30; allow extra travel buffer.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-thanh': {
    vi: {
      advice:
        'Phường Bình Thạnh mới (hợp nhất Phường 12, 14 và 26 quận Bình Thạnh cũ dọc Nơ Trang Long – Phan Văn Trị – Xô Viết Nghệ Tĩnh) sở hữu ngay Hồ bơi Đại Đồng quy mô lớn nhất khu Bắc nội thành.',
      notes: [
        { label: 'Hồ bơi trong địa bàn', value: 'Hồ bơi Đại Đồng – Trung tâm TDTT Bình Thạnh (25A Nơ Trang Long) gồm đủ bể 50m thi đấu, bể 25m tập luyện và hồ vầy thiếu nhi.' },
        { label: 'Lân cận khu Nguyễn Hữu Cảnh', value: 'Xuôi về phía cầu Sài Gòn có thêm Hồ bơi Hải Quân (12 Nguyễn Hữu Cảnh — bể 50m + 25m mái che) và Vinhomes Central Park.' },
        { label: 'Kiểm tra ngày thay nước', value: 'Xác nhận ngày bảo trì định kỳ đầu tuần và chuẩn bị nón bơi khi bơi tại hồ 50m Đại Đồng.' },
      ],
    },
    en: {
      advice:
        'Binh Thanh Ward (combining former Wards 12, 14, and 26 around No Trang Long and Chu Van An) centers around Dai Dong Sports Pool, with Hai Quan Pool minutes south.',
      notes: [
        { label: 'Primary pools', value: 'Dai Dong Municipal Pool (25A No Trang Long — 50m, 25m, and kids basins) and Hai Quan Pool nearby (12 Nguyen Huu Canh).' },
        { label: 'Facilities', value: 'Dai Dong offers clear open sky views toward Landmark 81 and affordable municipal entry tickets.' },
        { label: 'Check ahead', value: 'Confirm weekly cleaning days and swim-cap rules at the entrance.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-thoi': {
    vi: {
      advice:
        'Phường Bình Thới (hợp nhất Phường 3, 8 và 10 Quận 11 cũ dọc Lạc Long Quân – Bình Thới – Hòa Bình) nằm ngay sát Công viên nước Đầm Sen và cụm hồ bơi Phú Thọ – Res 11.',
      notes: [
        { label: 'Hồ bơi ngay trong & sát phường', value: 'Hồ bơi nội khu Chung cư Res 11 (205 Lạc Long Quân), Công viên nước Đầm Sen (03 Hòa Bình) và Hồ bơi Phú Thọ (215A Lý Thường Kiệt).' },
        { label: 'Phân biệt mục đích tập luyện', value: 'Đầm Sen hợp cho trẻ dạn nước vui chơi; để tập bơi kỹ thuật ếch/sải bài bản nên chọn cụm 3 hồ Phú Thọ.' },
        { label: 'Kiểm tra vé hồ chung cư', value: 'Hồ Res 11 nằm trên tầng tiện ích chung cư nên cần xác nhận trước quy định bảo lãnh khách ngoài.' },
      ],
    },
    en: {
      advice:
        'Binh Thoi Ward (combining former District 11 Wards 3, 8, and 10) sits directly beside Dam Sen Water Park, Res 11 tower pool, and Phu Tho Sports Complex.',
      notes: [
        { label: 'Closest options', value: 'Phu Tho Sports Complex (215A Ly Thuong Kiet — best for structured strokes), Res 11 (205 Lac Long Quan), and Dam Sen.' },
        { label: 'Choosing by goal', value: 'Use Dam Sen for playful water confidence and Phu Tho’s 25m/50m pools for formal lap coaching.' },
        { label: 'Resident check', value: 'Res 11 requires checking condo security rules for non-resident lessons.' },
      ],
    },
  },
  'hoc-boi-tphcm/chanh-hung': {
    vi: {
      advice:
        'Phường Chánh Hưng (hợp nhất Phường 4, 5, Rạch Ông và Hưng Phú của Quận 8 cũ dọc trục Phạm Hùng – Tạ Quang Bửu) tập trung cả 3 hồ bơi lớn nhất khu Nam Cầu Chữ Y – Nguyễn Tri Phương.',
      notes: [
        { label: 'Cụm 3 hồ trong phường', value: 'Hồ bơi Hòa Bình (09 Phạm Hùng — có mái che, 25m & hồ trẻ em), Samland Giai Việt (854 Tạ Quang Bửu — mở tối muộn) và Chánh Hưng (306/1 Phạm Hùng — 50m).' },
        { label: 'Chọn theo nhu cầu', value: 'Hòa Bình hợp trẻ nhỏ tránh nắng nhờ mái che; Samland tiện cho người đi làm học ca tối sau 18:00; Chánh Hưng có hồ 50m thoáng.' },
        { label: 'Gửi xe & đi lại', value: 'Trục Phạm Hùng – Tạ Quang Bửu kết nối nhanh qua cầu Chánh Hưng, cầu Nguyễn Tri Phương.' },
      ],
    },
    en: {
      advice:
        'Chanh Hung Ward unites central District 8 neighborhoods along Pham Hung and Ta Quang Buu, offering three well-known pools covering shaded learning, evening laps, and 50m endurance.',
      notes: [
        { label: 'Local trio', value: 'Hoa Binh Pool (9 Pham Hung — shaded 25m + kids), Samland Giai Viet (854 Ta Quang Buu — evening-friendly), and Chanh Hung (306/1 Pham Hung — 50m).' },
        { label: 'Evenings & shade', value: 'Office workers favor Samland after 18:00, while daytime learners benefit from Hoa Binh’s partial roof.' },
        { label: 'Check ahead', value: 'Confirm non-resident passes at Samland and weekend maintenance hours at Hoa Binh.' },
      ],
    },
  },
  'hoc-boi-tphcm/hoc-mon': {
    vi: {
      advice:
        'Xã Hóc Môn mới (hợp nhất Thị trấn Hóc Môn, Tân Hiệp và Tân Xuân) có đủ 3 cơ sở bơi lội quen thuộc cho người dân ngoại thành phía Tây Bắc gồm Nhà Thiếu nhi huyện, Hồ bơi Sư đoàn 317 và Hồ bơi Củ Tỏi lân cận.',
      notes: [
        { label: 'Cụm hồ khu vực Hóc Môn', value: 'Hồ bơi Nhà Thiếu nhi Hóc Môn (16 Đỗ Văn Dậy — chuyên mực nước thiếu nhi), Hồ bơi Sư đoàn 317 (139 Lê Lợi, Tân Hiệp — 25m yên tĩnh) và Hồ bơi Củ Tỏi (Phan Văn Hớn).' },
        { label: 'Điểm mạnh về độ an toàn', value: 'Sư đoàn 317 giữ khuôn viên đơn vị thoáng mát, kỷ luật tốt; Nhà Thiếu nhi phù hợp khóa cơ bản hè.' },
        { label: 'Kiểm tra lịch mùa hè', value: 'Đăng ký sớm các ca chiều thứ Bảy – Chủ nhật vì mùa nắng lớp thiếu nhi tại Hóc Môn rất đông.' },
      ],
    },
    en: {
      advice:
        'Hoc Mon Commune (incorporating former Hoc Mon Town, Tan Hiep, and Tan Xuan) serves northwest Ho Chi Minh City with three distinct community, youth, and defense-compound pools.',
      notes: [
        { label: 'Local options', value: 'Hoc Mon Children’s House Pool (16 Do Van Day), Division 317 Pool (139 Le Loi — quiet 25m), and nearby Cu Toi Pool (Phan Van Hon).' },
        { label: 'Calm environment', value: 'Division 317 offers disciplined grounds for focused lessons, while the Children’s House targets elementary youth.' },
        { label: 'Weekend tip', value: 'Summer weekend afternoons fill rapidly—book morning slots where possible.' },
      ],
    },
  },
  'hoc-boi-tphcm/sai-gon': {
    vi: {
      advice:
        'Phường Sài Gòn (hợp nhất Bến Nghé, Đa Kao và Nguyễn Thái Bình thuộc Quận 1 cũ) là lõi trung tâm lịch sử tập trung các tổ hợp bơi lội lâu đời nhất thành phố dọc trục Nguyễn Thị Minh Khai – Nguyễn Bỉnh Khiêm.',
      notes: [
        { label: 'Cụm hồ trung tâm Quận 1 cũ', value: 'Hồ bơi Yết Kiêu (01 Nguyễn Thị Minh Khai — 50m Olympic + 25m mái che), CLB Nguyễn Bỉnh Khiêm (25 Nguyễn Bỉnh Khiêm) và Cung VHLĐ (55B NTMK).' },
        { label: 'Đa dạng trình độ', value: 'Yết Kiêu có đủ hồ khởi động có mái che cho trẻ em lẫn làn 50m chuẩn thi đấu cho người bơi chuyên sâu.' },
        { label: 'Gửi xe & quy định giờ', value: 'Các hồ trung tâm bán vé theo suất hoặc giờ mở cố định trong ngày; nên kiểm tra suất bơi chiều trước khi tới.' },
      ],
    },
    en: {
      advice:
        'Sai Gon Ward covers historic central District 1 (Ben Nghe, Da Kao, and Nguyen Thai Binh), home to Ho Chi Minh City’s flagship municipal aquatics hubs along Nguyen Thi Minh Khai.',
      notes: [
        { label: 'Flagship venues', value: 'Yet Kieu Aquatics Center (1 NTMK — 50m Olympic + covered 25m), Nguyen Binh Khiem Club (25 NBK), and Labor Culture Palace (55B NTMK).' },
        { label: 'For every level', value: 'Yet Kieu’s shaded warm-up and kids pools complement serious 50m lap lanes.' },
        { label: 'Session rules', value: 'Municipal pools here operate on scheduled swim blocks—check session start times before arriving.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-phu': {
    vi: {
      advice:
        'Phường Tân Phú mới (gộp Phú Trung, Hòa Thạnh, Tân Thới Hòa và Tân Thành dọc Lũy Bán Bích – Thoại Ngọc Hầu – Hòa Bình) kết nối rất gần cả 3 hồ bơi lớn của khu Tân Phú là Lý Thánh Tông, Tây Thạnh và Celadon.',
      notes: [
        { label: 'Hồ bơi trong và sát ranh', value: 'Hồ bơi Lý Thánh Tông (180/22 Lý Thánh Tông — ~1.300m² có một phần mái che), Hồ bơi Tây Thạnh (87 Chế Lan Viên) và Celadon Sports Club (số 2 D2).' },
        { label: 'Lựa chọn chi phí & tiện ích', value: 'Tây Thạnh và Lý Thánh Tông có mức vé phổ thông, chia 3 cấp độ sâu; Celadon đạt chuẩn club nghỉ dưỡng gần AEON Mall.' },
        { label: 'Tiếp cận nhanh', value: 'Từ trục Lũy Bán Bích rẽ Lý Thánh Tông chỉ mất 5–10 phút xe máy.' },
      ],
    },
    en: {
      advice:
        'Tan Phu Ward (combining Phu Trung, Hoa Thanh, Tan Thoi Hoa, and Tan Thanh along Luy Ban Bich) sits minutes from Ly Thanh Tong, Tay Thanh, and Celadon Sports pools.',
      notes: [
        { label: 'Closest pools', value: 'Ly Thanh Tong Pool (180/22 Ly Thanh Tong — partial shade), Tay Thanh Pool (87 Che Lan Vien), and Celadon Sports Club (2 D2 St.).' },
        { label: 'Budget vs club style', value: 'Tay Thanh and Ly Thanh Tong provide affordable tiered basins; Celadon delivers resort-grade locker rooms next to AEON Mall.' },
        { label: 'Check ahead', value: 'Confirm Celadon non-member day access or private coaching rules before booking.' },
      ],
    },
  },
  'hoc-boi-dong-thap/my-tho': {
    vi: {
      advice:
        'Phường Mỹ Tho (hợp nhất Phường 1, Phường 2 và Tân Long khu vực trung tâm Mỹ Tho cũ — nay thuộc Đồng Tháp mở rộng) quy tụ các hồ bơi phong trào và thi đấu truyền thống ngay quanh đường Hùng Vương và Tết Mậu Thân.',
      notes: [
        { label: 'Cụm hồ trung tâm', value: 'Hồ bơi Thành phố Mỹ Tho (145–243 Tết Mậu Thân), Hồ bơi Tỉnh Tiền Giang (01 Phan Lương Trực) và Hồ bơi Trường THPT Nguyễn Đình Chiểu (8 bis Hùng Vương).' },
        { label: 'Phù hợp học sinh & người mới', value: 'Bể Mỹ Tho và Nguyễn Đình Chiểu có mức chi phí tiết kiệm, dễ theo học các khóa phổ cập bơi cơ bản.' },
        { label: 'Lựa chọn mở rộng', value: 'Nếu cần bể lớn phân khu chuẩn thi đấu, ưu tiên cơ sở số 01 Phan Lương Trực.' },
      ],
    },
    en: {
      advice:
        'My Tho Ward anchors central former My Tho City (now part of expanded Dong Thap), offering affordable public pools and provincial training lanes along Hung Vuong and Tet Mau Than.',
      notes: [
        { label: 'Main venues', value: 'My Tho City Pool (145–243 Tet Mau Than), Provincial Pool (1 Phan Luong Truc), and Nguyen Dinh Chieu High School Pool (8 bis Hung Vuong).' },
        { label: 'Youth swim focus', value: 'School and municipal pools run popular seasonal breaststroke and safety programs at modest fees.' },
        { label: 'Check ahead', value: 'Verify school-year public hours at Nguyen Dinh Chieu Pool outside summer vacation.' },
      ],
    },
  },
  'hoc-boi-can-tho/binh-thuy': {
    vi: {
      advice:
        'Phường Bình Thủy (hợp nhất An Thới, Bình Thủy và phần Bùi Hữu Nghĩa) là trung tâm đào tạo bơi lội mạnh nhất khu Tây Cần Thơ với cụm hồ chuẩn Olympic của Quân khu 9 và hồ dịch vụ dọc Quốc lộ 91B.',
      notes: [
        { label: 'Hồ bơi trong địa bàn', value: 'CLB Bơi lội Quân Khu 9 (Số 9 Nguyễn Đệ — hồ 50m Olympic + hồ 25m), TT Thể thao QK9 (CMT8) và Hồ bơi Rạch Súc (QL91B).' },
        { label: 'Ưu điểm rèn kỹ thuật & cứu hộ', value: 'Hồ bơi QK9 nổi tiếng kỷ luật cứu hộ nghiêm túc, phân làn sải – ếch rõ ràng cho cả trẻ em lẫn người lớn.' },
        { label: 'Lưu ý trang phục', value: 'Vào cụm thể thao Quân khu 9 cần mang kính, mũ bơi và đồ bơi đúng quy định câu lạc bộ.' },
      ],
    },
    en: {
      advice:
        'Binh Thuy Ward hosts western Can Tho’s most established swim training complexes, led by the Military Region 9 Olympic 50m club and Rach Suc public pool.',
      notes: [
        { label: 'Primary pools', value: 'Military Region 9 Swim Club (9 Nguyen De — 50m + 25m pools), MR9 Sports Center (CMT8), and Rach Suc Pool (QL91B).' },
        { label: 'Structured standards', value: 'Strong lifeguard supervision and disciplined lap lanes suit serious technique refinement.' },
        { label: 'Dress code', value: 'Proper swimwear and swim caps are required at MR9 facilities.' },
      ],
    },
  },
  'hoc-boi-can-tho/cai-khe': {
    vi: {
      advice:
        'Phường Cái Khế (hợp nhất An Hòa, Cái Khế và Bùi Hữu Nghĩa) nằm dọc bờ sông Hậu – cồn Cái Khế, sở hữu cả hồ bơi thể thao công lập quy mô lớn lẫn hồ bơi khách sạn 5 sao có khu trẻ em tách riêng.',
      notes: [
        { label: 'Hồ bơi trong phường', value: 'Hồ bơi Công an TP. Cần Thơ (54 Sông Hậu) và Hồ bơi Khách sạn Mường Thanh Luxury Cần Thơ (Cồn Cái Khế — ~700m², có Jacuzzi & hồ vầy 0,5m).' },
        { label: 'Lân cận 5 phút qua cầu', value: 'CLB Bơi lội Quân Khu 9 (Số 9 Nguyễn Đệ) ngay khu An Hòa giáp ranh.' },
        { label: 'Xác nhận vé khách ngoài', value: 'Tại Mường Thanh Luxury cần hỏi lễ tân trước về vé bơi ngày hoặc quy định học kèm 1-1.' },
      ],
    },
    en: {
      advice:
        'Cai Khe Ward stretches along the Hau River waterfront, combining large municipal lanes on Song Hau St. with a 700m² luxury hotel complex on Cai Khe Islet.',
      notes: [
        { label: 'In-ward options', value: 'Can Tho Police Sports Pool (54 Song Hau) and Muong Thanh Luxury Hotel Pool (Cai Khe Islet — 0.5m kids zone + 2m main pool).' },
        { label: 'Right next door', value: 'MR9 Swim Club (9 Nguyen De) is five minutes away.' },
        { label: 'Hotel access', value: 'Confirm non-guest day passes at Muong Thanh reception before bringing an external coach.' },
      ],
    },
  },
  'hoc-boi-can-tho/cai-rang': {
    vi: {
      advice:
        'Phường Cái Răng mới (hợp nhất Lê Bình, Thường Thạnh, Ba Láng và Hưng Thạnh) là khu đô thị đại học phía Nam sông Cần Thơ, tập trung cụm hồ bơi mới khang trang nhất thành phố quanh khu Nam Long và ĐH Nam Cần Thơ.',
      notes: [
        { label: 'Hồ bơi ngay trong địa bàn', value: 'Hồ bơi ĐH Nam Cần Thơ DNC Pool (168 Nguyễn Văn Cừ nối dài — >1.200m²), Hồ bơi KĐT Nam Long Cái Răng (Đường 1B), Nam Long 2 Central Lake và Hồ bơi Minh Phương (32P Trương Vĩnh Nguyên).' },
        { label: 'Phù hợp gia đình & sinh viên', value: 'DNC Pool có mái che khán đài và khu nước cạn cho bé; Minh Phương có cầu trượt nước tạo hứng thú cho trẻ nhỏ.' },
        { label: 'Giao thông thông thoáng', value: 'Các khu đô thị Nam Long và trục Nguyễn Văn Cừ nối dài rất rộng, đỗ ô tô thoải mái.' },
      ],
    },
    en: {
      advice:
        'Cai Rang Ward anchors southern Can Tho across the river, hosting the city’s newest university and residential pools around Nam Long and Nam Can Tho University.',
      notes: [
        { label: 'Top pools', value: 'DNC Pool (168 Nguyen Van Cu ext. — 1,200m² national-standard), Nam Long Cai Rang & Nam Long 2 pools, and Minh Phuong Pool (kids water slide).' },
        { label: 'Family & student friendly', value: 'DNC serves both lap swimmers and shallow-water beginners; Minh Phuong is popular with young kids.' },
        { label: 'Easy access', value: 'Wide new urban roads provide convenient parking around Nam Long.' },
      ],
    },
  },
  'hoc-boi-can-tho/ninh-kieu': {
    vi: {
      advice:
        'Phường Ninh Kiều (hợp nhất Tân An, Thới Bình và Xuân Khánh) là trung tâm lõi Bến Ninh Kiều – 30 Tháng 4 của TP. Cần Thơ, thuận tiện nhất để học tại Hồ bơi Hùng Quân (An Bình) hoặc hồ tầng cao Vinpearl trên đường 30/4.',
      notes: [
        { label: 'Điểm học trọng điểm', value: 'Hồ bơi Vinpearl Hotel Cần Thơ (Tầng 6, 209 Đường 30/4 — phù hợp người lớn kèm 1-1) và Hồ bơi Hùng Quân (122 Hoàng Quốc Việt — nhiều tầng độ sâu cho bé từ 4 tuổi).' },
        { label: 'Kết nối sang Cái Khế', value: 'Từ trung tâm Ninh Kiều sang khu 54 Sông Hậu hoặc Mường Thanh Cái Khế cũng chỉ mất 5–10 phút.' },
        { label: 'Kiểm tra lịch học kèm', value: 'Tại Hùng Quân nên hỏi trước các khung giờ lớp nhóm trẻ em buổi chiều để chọn giờ tập ít đông.' },
      ],
    },
    en: {
      advice:
        'Ninh Kieu Ward forms downtown Can Tho around 30 Thang 4 Blvd and the riverfront, linking hotel rooftop lap options with the city’s well-known family teaching pool at Hung Quan.',
      notes: [
        { label: 'Core options', value: 'Vinpearl Hotel Can Tho Pool (6th floor, 209 30/4 St. — quiet adult 1-on-1) and Hung Quan Pool (122 Hoang Quoc Viet — graduated depths for ages 4+).' },
        { label: 'Nearby', value: 'Cai Khe waterfront pools sit 5–10 minutes northeast.' },
        { label: 'Check ahead', value: 'Verify non-guest hotel passes at Vinpearl and late-afternoon youth schedules at Hung Quan.' },
      ],
    },
  },
  'hoc-boi-ha-noi/o-cho-dua': {
    vi: {
      advice:
        'Phường Ô Chợ Dừa mới (gồm Ô Chợ Dừa cùng phần Cát Linh, Thành Công, Trung Liệt, Điện Biên) nằm quanh hồ Hoàng Cầu – Chùa Bộc – Thái Hà, sở hữu cả trường bơi trẻ em chuẩn Mỹ, bể bốn mùa dịch vụ lẫn bể 50m mái che ĐH Thủy Lợi.',
      notes: [
        { label: 'Bể bơi trong cụm Hoàng Cầu – Thái Thịnh', value: 'Aqua-Tots Hoàng Cầu (36 Hoàng Cầu — nước ấm 30–32°C cho bé), Bể bốn mùa Đặng Tiến Đông (14 Đặng Tiến Đông — 25m) và Bể ĐH Thủy Lợi (ngõ 95 Chùa Bộc — 50m có mái che).' },
        { label: 'Phù hợp mọi độ tuổi', value: 'Trẻ nhỏ nên vào Aqua-Tots; học sinh/người đi làm muốn bơi sải 50m mùa hè ưu tiên ĐH Thủy Lợi.' },
        { label: 'Tuyến ga La Thành – Thái Hà', value: 'Có thể đi tàu điện trên cao Cát Linh – Hà Đông để tránh tắc đường quanh Hoàng Cầu – Chùa Bộc giờ tan tầm.' },
      ],
    },
    en: {
      advice:
        'O Cho Dua Ward surrounds Hoang Cau Lake and Chua Boc in central Hanoi, blending a US-franchise indoor kids swim academy with neighborhood 25m heated lanes and a shaded 50m campus pool.',
      notes: [
        { label: 'Top pools', value: 'Aqua-Tots Hoang Cau (36 Hoang Cau — 30–32°C kids school), 14 Dang Tien Dong 4-Season Pool, and Thuy Loi University Pool (95 Chua Boc — covered 50m).' },
        { label: 'Season note', value: 'Aqua-Tots and Dang Tien Dong stay heated year-round; verify seasonal opening months at Thuy Loi.' },
        { label: 'Transit tip', value: 'La Thanh and Thai Ha elevated metro stops sit right nearby.' },
      ],
    },
  },
  'hoc-boi-ha-noi/thanh-xuan': {
    vi: {
      advice:
        'Phường Thanh Xuân mới (hợp nhất Nhân Chính, Thanh Xuân Bắc, Thanh Xuân Trung, Thượng Đình và Trung Hòa) là điểm nóng của các bể bơi bốn mùa hiện đại tại Hà Nội với bể nước mặn Hapulico quy mô 1.000m² và bể mái vòm kính Việt Đức Complex.',
      notes: [
        { label: 'Bể nổi bật trong phường', value: 'Hapu Swimming Pool (Tầng B1, 21T2 Hapulico, 83 Vũ Trọng Phụng — nước mặn 31°C chia 3 bể) và Bể bốn mùa Việt Đức Complex (187 Nguyễn Tuân — mái vòm kính).' },
        { label: 'Ưu thế cho trẻ em & mẹ bầu', value: 'Hapulico dùng điện phân muối giảm mùi clo; hầm gửi xe rộng nhưng giờ 17:30–19:00 rất đông.' },
        { label: 'Mẹo đi lại', value: 'Khu vực Nguyễn Tuân – Vũ Trọng Phụng nhiều xe giờ cao điểm; nên đi sớm trước 16:30 hoặc sau 19:30.' },
      ],
    },
    en: {
      advice:
        'Thanh Xuan Ward (combining Nhan Chinh, Trung Hoa, and Thanh Xuan Trung) hosts two of Hanoi’s most popular indoor four-season pools: Hapulico’s 1,000m² heated saltwater complex and glass-domed Viet Duc Complex.',
      notes: [
        { label: 'Top heated pools', value: 'Hapu Swimming Pool (Basement B1, 83 Vu Trong Phung — 31°C saltwater with 3 basins) and Viet Duc Complex (187 Nguyen Tuan).' },
        { label: 'Why families pick it', value: 'Hapulico’s saltwater filtration minimizes eye/skin irritation for infants and sensitive swimmers.' },
        { label: 'Peak hours', value: '17:30–19:00 is very busy in the basement garage and lanes—arrive 15 minutes early or book morning/late evening slots.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/hac-thanh': {
    vi: {
      advice:
        'Phường Hạc Thành (hợp nhất 12 phường lõi trung tâm TP. Thanh Hóa cũ như Lam Sơn, Ba Đình, Đông Vệ, Đông Hải, Điện Biên) tập trung đầy đủ nhất các tổ hợp bơi lội từ bể 10 làn Olympic đến bể bốn mùa vách kính hiện đại của tỉnh.',
      notes: [
        { label: 'Tổ hợp tiêu chuẩn tại trung tâm', value: 'Sun Sport Complex (KĐT Nam TP, Đông Vệ — 10 làn 50m), Bể bốn mùa RACER CITY (Tầng 5 số 27–29 Lê Lợi), Vinhomes Star City (Đông Hải — điện phân muối 31°C) và TT TDTT Hạc Thành.' },
        { label: 'Mùa đông chọn bể nào?', value: 'RACER CITY và Vinhomes Star City có hệ thống gia nhiệt giữ ấm 31°C quanh năm.' },
        { label: 'Giờ mở cửa dài', value: 'Sun Sport Complex tham khảo mở từ 05:00–21:00 giúp người đi làm linh hoạt bơi sáng sớm hoặc tối.' },
      ],
    },
    en: {
      advice:
        'Hac Thanh Ward unifies central Thanh Hoa City, giving residents top-tier facilities ranging from a 10-lane Olympic complex to glass-walled four-season heated rooftop pools.',
      notes: [
        { label: 'Main complexes', value: 'Sun Sport Complex (Dong Ve — 10-lane 50m + kids pool), RACER CITY (5th fl., 27–29 Le Loi — heated indoor), and Vinhomes Star City (saltwater 31°C).' },
        { label: 'All-weather fit', value: 'RACER CITY and Vinhomes Star City provide heated lanes for cool winter months.' },
        { label: 'Extended hours', value: 'Sun Sport Complex runs long daily hours (around 05:00–21:00) suited for early lap sessions.' },
      ],
    },
  },
  'hoc-boi-dak-lak/buon-ma-thuot': {
    vi: {
      advice:
        'Phường Buôn Ma Thuột mới (hợp nhất Thành Công, Tân Tiến, Tân Thành, Tự An, Tân Lợi và Cư Êbur) tập trung gần như toàn bộ hệ thống bể bơi nước nóng và trường học chất lượng cao của thủ phủ Tây Nguyên.',
      notes: [
        { label: 'Các bể tiêu biểu', value: 'Bể bơi nước nóng Victory School (01 Lê Hồng Phong — trong nhà ấm quanh năm), Hệ thống 3 bể Trường QT Hoàng Việt (42 Phạm Hùng), Nhà VHTT Thanh Thiếu Nhi (04B Nguyễn Công Trứ) và Mường Thanh Luxury (81 Nguyễn Tất Thành).' },
        { label: 'Tránh lạnh cao nguyên', value: 'Victory School và Hoàng Việt có mái che/nước ấm nên học sinh không ngại tập buổi chiều tối mùa mưa gió.' },
        { label: 'Phổ thông vs kèm riêng', value: 'Nhà VHTT Thanh Thiếu Nhi đông vui lớp phổ cập hè giá mềm; khách sạn Mường Thanh hợp người lớn tập riêng.' },
      ],
    },
    en: {
      advice:
        'Buon Ma Thuot Ward spans the city center of Dak Lak, concentrating its year-round heated indoor school pools, municipal youth swim center, and 5-star hotel lap pool.',
      notes: [
        { label: 'Highlighted pools', value: 'Victory School Heated Pool (1 Le Hong Phong), Hoang Viet International School (42 Pham Hung), Dak Lak Youth Center (04B Nguyen Cong Tru), and Muong Thanh Luxury.' },
        { label: 'Cool highland evenings', value: 'Victory School’s heated indoor setup keeps kids comfortable through rainy or windy highland seasons.' },
        { label: 'Check ahead', value: 'Confirm public after-school registration hours at Victory and Hoang Viet campuses.' },
      ],
    },
  },
  'hoc-boi-ha-noi/xuan-phuong': {
    vi: {
      advice:
        'Phường Xuân Phương (hợp nhất Phương Canh, Xuân Phương cùng phần Đại Mỗ, Tây Mỗ, Vân Canh, Minh Khai) nằm ngay cạnh trục Trần Hữu Dực – Đường 70, thuận tiện sang bể bốn mùa KĐT FLC Premier Parc Đại Mỗ, bể Đức Diễn và cụm Smart City.',
      notes: [
        { label: 'Các bể gần thuận tiện', value: 'Bể bơi KĐT FLC Premier Parc Đại Mỗ (Lê Quang Đạo kéo dài), Bể bốn mùa Từ Liêm (2 Đức Diễn) và cụm Smart City lân cận.' },
        { label: 'Đi lại qua cầu vượt Trần Hữu Dực', value: 'Từ Xuân Phương – Phương Canh chạy thẳng Trần Hữu Dực sang Mỹ Đình hoặc rẽ QL32 về Đức Diễn chỉ mất 10 phút.' },
        { label: 'Lưu ý học mùa đông', value: 'Ưu tiên bể nước ấm Đức Diễn hoặc FLC Đại Mỗ để không gián đoạn khóa bơi khi gió mùa về.' },
      ],
    },
    en: {
      advice:
        'Xuan Phuong Ward (combining Phuong Canh and Xuan Phuong west of My Dinh) links directly via Tran Huu Duc Blvd to indoor heated pools at FLC Premier Parc Dai Mo and Duc Dien.',
      notes: [
        { label: 'Closest indoor options', value: 'FLC Premier Parc Dai Mo Pool (Le Quang Dao ext.) and Tu Liem 4-Season Pool (2 Duc Dien).' },
        { label: 'Commute', value: 'About 10 minutes across Tran Huu Duc overpass toward My Dinh or Highway 32.' },
        { label: 'Check ahead', value: 'Verify guest ticket fees and private coaching access at FLC reception.' },
      ],
    },
  },
  'hoc-boi-ha-noi/dong-ngac': {
    vi: {
      advice:
        'Phường Đông Ngạc mới (gộp Đức Thắng, Cổ Nhuế 2, Thụy Phương và Đông Ngạc) sở hữu ngay bể bốn mùa nước ấm muối khoáng Ecohome 3 và bể mái vòm 9 làn của Học viện Tài chính, rất thuận cho sinh viên và gia đình Bắc Từ Liêm cũ.',
      notes: [
        { label: 'Bể bơi trong phường', value: 'Bể bơi Bốn Mùa Ecohome (KĐT Ecohome 3, Tân Xuân — gia nhiệt muối khoáng) và Bể Học viện Tài chính (58 Lê Văn Hiến — 9 làn mái vòm).' },
        { label: 'Chọn theo mùa vụ', value: 'Học viện Tài chính mở chủ yếu vào mùa nắng nóng; mùa thu đông nên chọn Ecohome 3 hoặc Aqua-Tots Tây Hồ lân cận.' },
        { label: 'Di chuyển trục Tân Xuân – Cổ Nhuế', value: 'Gần chân cầu Thăng Long và nút Phạm Văn Đồng nên đi sớm nếu tập vào khung 17:30.' },
      ],
    },
    en: {
      advice:
        'Dong Ngac Ward (combining Duc Thang, Co Nhue 2, Thuy Phuong, and Dong Ngac near Thang Long Bridge) hosts Ecohome 3’s heated saltwater indoor pool alongside the 9-lane Academy of Finance pool.',
      notes: [
        { label: 'Local venues', value: 'Ecohome Four-Season Pool (Ecohome 3, Tan Xuan St. — heated saltwater) and Academy of Finance Pool (58 Le Van Hien — seasonal 9 lanes).' },
        { label: 'All-weather pick', value: 'Ecohome maintains warm indoor water in winter while the campus pool fits warm-weather student lap swimming.' },
        { label: 'Check ahead', value: 'Confirm outside-visitor slots at Ecohome and campus hours at 58 Le Van Hien.' },
      ],
    },
  },
  'hoc-boi-ha-noi/linh-nam': {
    vi: {
      advice:
        'Phường Lĩnh Nam (hợp nhất Lĩnh Nam, Thanh Trì, Trần Phú, Yên Sở cũ) nằm ven đê Hữu Hồng phía Đông Nam, thuận đường qua Ngọc Hồi tới Green Pool Thanh Trì hoặc lên cầu Vĩnh Tuy sang khu Times City – Long Biên.',
      notes: [
        { label: 'Hướng bể bốn mùa gần nhất', value: 'Green Pool Thanh Trì (ngõ 673 Ngọc Hồi), Times City (458 Minh Khai) và Housinco Tân Triều.' },
        { label: 'Trục đường Tam Trinh – Lĩnh Nam', value: 'Một số đoạn Tam Trinh đang mở rộng dễ ùn xe tải nhẹ; chọn ca tối sau 19:00 hoặc sáng sớm cuối tuần đi sẽ thoáng hơn.' },
        { label: 'Gợi ý cho trẻ em', value: 'Green Pool Thanh Trì nằm trong Trung tâm VHTT, giáo viên có bằng sư phạm thể thao kèm trẻ rất sát.' },
      ],
    },
    en: {
      advice:
        'Linh Nam Ward spans southeast Hanoi along the Red River dike, connecting smoothly toward Green Pool Thanh Tri on Ngoc Hoi or north to Times City and AEON Long Bien.',
      notes: [
        { label: 'Nearest indoor pools', value: 'Green Pool Thanh Tri (673 Ngoc Hoi), Times City 4-Season Pool (458 Minh Khai), and Renaissance AEON Long Bien.' },
        { label: 'Traffic tip', value: 'Tam Trinh roadworks can slow afternoon commutes; morning weekend slots offer smoother access.' },
        { label: 'Family note', value: 'Green Pool Thanh Tri runs year-round heated lanes inside the district sports compound.' },
      ],
    },
  },
  'hoc-boi-ha-noi/phu-thuong': {
    vi: {
      advice:
        'Phường Phú Thượng (hợp nhất Phú Thượng, Xuân La, Xuân Đỉnh và Xuân Tảo) bao trọn KĐT Ciputra và Starlake Tây Hồ Tây, nơi tập trung trường bơi quốc tế Aqua-Tots Tây Hồ và cụm bể bốn mùa Ecohome – Cổ Nhuế.',
      notes: [
        { label: 'Bể bơi nổi bật khu vực', value: 'Aqua-Tots Tây Hồ (Lô H3-LC KĐT Starlake — chuẩn Mỹ nước ấm 30–32°C), Bể bốn mùa Ecohome 3 và Green Pool 20 Thụy Khuê.' },
        { label: 'Thuận tiện cho cư dân Ciputra – Starlake', value: 'Nhiều gia đình chọn Aqua-Tots cho trẻ mầm non – tiểu học nhờ quy trình giám sát chặt và phòng thay đồ gia đình.' },
        { label: 'Di chuyển Võ Chí Công – Lạc Long Quân', value: 'Đường Võ Chí Công rộng rãi giúp đưa đón con học bơi từ cầu Nhật Tân sang rất nhanh.' },
      ],
    },
    en: {
      advice:
        'Phu Thuong Ward covers Ciputra and Starlake in northwest Hanoi, anchored by Aqua-Tots Tay Ho inside Starlake and heated neighborhood pools near Thang Long Bridge.',
      notes: [
        { label: 'Highlighted pools', value: 'Aqua-Tots Tay Ho (Lot H3-LC Starlake — 30–32°C kids swim school), Ecohome 3 Pool, and Green Pool Thuy Khue.' },
        { label: 'Expat & family hub', value: 'Wide Vo Chi Cong avenues give fast drop-off access for families living across Ciputra and West Lake.' },
        { label: 'Booking tip', value: 'Schedule Aqua-Tots placement assessments ahead for weekday after-school slots.' },
      ],
    },
  },
  'hoc-boi-ha-noi/phuc-loi': {
    vi: {
      advice:
        'Phường Phúc Lợi (gồm phần Phúc Lợi, Việt Hưng, Giang Biên, Thạch Bàn và Cổ Bi) có mật độ bể bơi bốn mùa trong nhà rất cao, nổi bật quanh khu Việt Hưng – Mai Phúc và sát trục Chu Huy Mân.',
      notes: [
        { label: 'Các bể ngay gần nhà', value: 'Bể bốn mùa Mai Phúc (190 Mai Phúc), Bể bốn mùa Olympia Việt Hưng (Lô TH05 KĐT Việt Hưng) và Green House CT17 Việt Hưng.' },
        { label: 'Công nghệ nước & mùa vụ', value: 'Cả 3 cơ sở đều có gia nhiệt nước ấm quanh năm; Olympia Việt Hưng dùng hệ thống lọc tuần hoàn kiểu Nhật.' },
        { label: 'Gửi xe & đón trẻ', value: 'Đường nội bộ KĐT Việt Hưng và phố Mai Phúc thoáng rộng, dễ dừng đỗ ô tô gia đình.' },
      ],
    },
    en: {
      advice:
        'Phuc Loi Ward spans eastern Long Bien around Viet Hung and Mai Phuc, giving families three year-round heated indoor pools within a few minutes’ drive.',
      notes: [
        { label: 'Nearby heated pools', value: 'Mai Phuc 4-Season Pool (190 Mai Phuc), Olympia Viet Hung (Lot TH05), and Green House CT17.' },
        { label: 'Year-round standard', value: 'All three maintain warm indoor lanes suitable for children’s lessons through northern winters.' },
        { label: 'Easy drop-off', value: 'Spacious Viet Hung streets offer stress-free car parking right outside.' },
      ],
    },
  },
  'hoc-boi-ha-noi/viet-hung': {
    vi: {
      advice:
        'Phường Việt Hưng (hợp nhất Giang Biên, Phúc Đồng, Việt Hưng và Phúc Lợi) là trung tâm khu đô thị phía Bắc Long Biên, sở hữu hai bể bốn mùa tiêu chuẩn ngay trong KĐT Việt Hưng và bể Mai Phúc cách chỉ 5 phút.',
      notes: [
        { label: 'Bể bốn mùa trong địa bàn', value: 'Bể bơi Bốn Mùa Olympia Việt Hưng (Lô TH05 KĐT Việt Hưng), Green House CT17 Việt Hưng (tòa GH6) và Bể Mai Phúc (190 Mai Phúc).' },
        { label: 'Lựa chọn cho cả bé và người lớn', value: 'Olympia Việt Hưng tách rõ khu trẻ em và khu người lớn; Green House có nhiều cây xanh yên tĩnh.' },
        { label: 'Kết nối AEON Mall Cổ Linh', value: 'Từ Việt Hưng chạy thẳng Đoàn Khuê – Cổ Linh cũng tới AEON Mall trong vòng 10 phút.' },
      ],
    },
    en: {
      advice:
        'Viet Hung Ward anchors northern Long Bien’s planned urban quarter, housing Olympia Viet Hung, Green House CT17, and nearby Mai Phuc heated indoor pools.',
      notes: [
        { label: 'In-ward options', value: 'Olympia Viet Hung (Lot TH05) and Green House CT17 (GH6 Tower), plus Mai Phuc 4-Season Pool (190 Mai Phuc).' },
        { label: 'Family fit', value: 'Separate shallow youth areas and quiet residential streets suit beginner swim lessons.' },
        { label: 'Bonus nearby', value: 'Renaissance Pool at AEON Mall Long Bien is a 10-minute straight drive south.' },
      ],
    },
  },
  'hoc-boi-ha-noi/vinh-hung': {
    vi: {
      advice:
        'Phường Vĩnh Hưng mới (gộp Vĩnh Hưng cùng phần Lĩnh Nam, Thanh Trì, Vĩnh Tuy) nằm kề sát đại đô thị Times City trên trục Minh Khai – Tam Trinh, thuận tiện nhất là tiếp cận cụm bể bốn mùa Times City hoặc sang Green Pool Thanh Trì.',
      notes: [
        { label: 'Bể gần sát ranh', value: 'Bể Bốn Mùa Vinhomes Times City (Tầng hầm B2 tòa T18, 458 Minh Khai) và Green Pool Thanh Trì (ngõ 673 Ngọc Hồi).' },
        { label: 'Quy định vào cửa', value: 'Bể Times City ưu tiên cư dân hoặc học viên có đối tác liên kết/bảo lãnh; Green Pool Thanh Trì đón khách ngoài theo vé lượt hoặc khóa.' },
        { label: 'Lưu ý giao thông Minh Khai', value: 'Nên đi sớm trước 17:00 hoặc sau 19:00 để tránh giờ tan tầm chân cầu Vĩnh Tuy.' },
      ],
    },
    en: {
      advice:
        'Vinh Hung Ward sits adjacent to Times City and the Vinh Tuy Bridge corridor, putting Times City’s basement 4-season pools and Green Pool Thanh Tri minutes away.',
      notes: [
        { label: 'Closest heated pools', value: 'Vinhomes Times City 4-Season Pool (458 Minh Khai) and Green Pool Thanh Tri (673 Ngoc Hoi).' },
        { label: 'Access difference', value: 'Times City enforces resident/partner rules while Green Pool Thanh Tri sells walk-in tickets and course packages.' },
        { label: 'Commute note', value: 'Minh Khai near Vinh Tuy ramp slows down around 17:30—plan morning or later evening swims.' },
      ],
    },
  },
  'hoc-boi-ha-noi/xuan-dinh': {
    vi: {
      advice:
        'Phường Xuân Đỉnh mới (gồm Xuân Đỉnh cùng phần Cổ Nhuế 1, Xuân La, Xuân Tảo) ôm trục Phạm Văn Đồng – Võ Chí Công – Ngoại Giao Đoàn, tập trung đồng thời trường bơi trẻ em quốc tế, bể 50m học viện và bể chung cư bốn mùa.',
      notes: [
        { label: 'Cụm bể trong bán kính 3 km', value: 'Aqua-Tots Tây Hồ (Starlake), Bể Bốn Mùa Green Stars (234 Phạm Văn Đồng) và Bể 50m Học viện Kỹ thuật Quân sự (236 Hoàng Quốc Việt).' },
        { label: 'Phân loại cho từng đối tượng', value: 'Trẻ mầm non chọn Aqua-Tots; cư dân Ngoại Giao Đoàn / Green Stars tiện tập nước ấm tại 234 Phạm Văn Đồng; sinh viên bơi hè chọn HVKTQS.' },
        { label: 'Đi lại Vành đai 3 trên cao', value: 'Trục Phạm Văn Đồng mới thông thoáng nhưng các lối rẽ vào khu tập thể cần chú ý làn đường.' },
      ],
    },
    en: {
      advice:
        'Xuan Dinh Ward borders Starlake and the Diplomatic Corps district along Pham Van Dong, uniting an international kids swim school, indoor condo heated lanes, and a 50m outdoor campus pool.',
      notes: [
        { label: 'Pools within 3 km', value: 'Aqua-Tots Tay Ho (Starlake), Green Stars 4-Season Pool (234 Pham Van Dong), and Military Technical Academy 50m Pool.' },
        { label: 'Match by need', value: 'Aqua-Tots excels for preschool water safety; Green Stars provides winter lap heat; MTA offers summer 50m endurance.' },
        { label: 'Check ahead', value: 'Confirm seasonal opening months before heading to the outdoor MTA 50m pool.' },
      ],
    },
  },
  'hoc-boi-ha-noi/yen-so': {
    vi: {
      advice:
        'Phường Yên Sở mới (hợp nhất Thịnh Liệt, Yên Sở, Tứ Hiệp và phần Hoàng Liệt) nằm ở cửa ngõ phía Nam quanh công viên Yên Sở – Giải Phóng – Linh Đàm, dễ tiếp cận loạt bể bốn mùa tại Linh Đường và Ngọc Hồi.',
      notes: [
        { label: 'Bể bốn mùa lân cận 5–10 phút', value: 'Green Pool Hoàng Mai (5 Linh Đường), Rainbow Linh Đàm (tầng 22 tòa A2-CT2) và Green Pool Thanh Trì (ngõ 673 Ngọc Hồi).' },
        { label: 'Tập luyện cuối tuần', value: 'Kết hợp dạo công viên Yên Sở rồi cho trẻ học bơi tại cụm Linh Đàm rất tiện cho cả gia đình.' },
        { label: 'Chú ý nút Pháp Vân', value: 'Khu vực cửa ngõ Giải Phóng – Pháp Vân đông xe khách liên tỉnh vào cuối tuần; nên di chuyển theo đường nội khu Gamuda – Tam Trinh.' },
      ],
    },
    en: {
      advice:
        'Yen So Ward anchors southern Hanoi around Yen So Park, linking within 5–10 minutes to heated indoor pools in Linh Dam and Thanh Tri.',
      notes: [
        { label: 'Nearby heated pools', value: 'Green Pool Hoang Mai (5 Linh Duong), Rainbow Linh Dam (22nd fl.), and Green Pool Thanh Tri (673 Ngoc Hoi).' },
        { label: 'Family routine', value: 'Easy weekend pairing with Yen So Park activities for south-Hanoi families.' },
        { label: 'Traffic tip', value: 'Expect heavier weekend coach traffic near Phap Van interchange; use inner Linh Dam or Tam Trinh routes.' },
      ],
    },
  },
  'hoc-boi-tphcm/an-hoi-dong': {
    vi: {
      advice:
        'Phường An Hội Đông (hợp nhất Phường 15 và 16 quận Gò Vấp cũ quanh Thống Nhất – Lê Đức Thọ – Xóm Mới) sở hữu Hồ bơi Đạt Đức ngay trên trục Thống Nhất và nằm sát Hồ bơi Làng Hoa.',
      notes: [
        { label: 'Hồ bơi trong và sát ranh', value: 'Hồ bơi Đạt Đức (410 Thống Nhất — nhiều bóng cây xanh, chia khu trẻ em) và Hồ bơi Làng Hoa (57/1 Lê Văn Thọ — lọc ozone).' },
        { label: 'Lựa chọn cho trẻ nhạy cảm clo', value: 'Hồ Làng Hoa lân cận ứng dụng lọc ozone ít mùi clo; Hồ Đạt Đức thuận tiện đi bộ/xe máy ngay trục Thống Nhất.' },
        { label: 'Khung giờ thoáng', value: 'Ca sáng từ 06:00–08:30 tại cả hai hồ thường ít đông hơn chiều cuối tuần.' },
      ],
    },
    en: {
      advice:
        'An Hoi Dong Ward (covering former Go Vap Wards 15 and 16 along Thong Nhat) sits right beside neighborhood Dat Duc Pool and ozone-treated Lang Hoa Pool.',
      notes: [
        { label: 'Closest local pools', value: 'Dat Duc Pool (410 Thong Nhat — tree-shaded with separate kids zone) and Lang Hoa Pool (57/1 Le Van Tho — ozone filtration).' },
        { label: 'Comfort tip', value: 'Lang Hoa’s ozone system is gentler on sensitive eyes; morning hours are calmest.' },
        { label: 'Check ahead', value: 'Confirm opening hours and weekday youth lane closures at the gate.' },
      ],
    },
  },
  'hoc-boi-tphcm/hoa-binh': {
    vi: {
      advice:
        'Phường Hòa Bình (hợp nhất Phường 5 và 14 Quận 11 cũ quanh trục Hòa Bình – Lạc Long Quân – Ông Ích Khiêm) nằm đối diện Công viên nước Đầm Sen và cách Hồ bơi Phú Thọ chưa tới 10 phút.',
      notes: [
        { label: 'Lựa chọn sát bên', value: 'Công viên nước Đầm Sen (3 Hòa Bình), Hồ bơi Phú Thọ (215A Lý Thường Kiệt) và Hồ bơi Lý Thánh Tông (180/22 Lý Thánh Tông hướng Tân Phú).' },
        { label: 'Tách mục tiêu vui chơi vs học kỹ thuật', value: 'Đầm Sen hợp cho trẻ vui chơi làm quen nước; học kỹ thuật bài bản nên sang cụm 3 hồ Phú Thọ hoặc Lý Thánh Tông có phần mái che.' },
        { label: 'Giao thông Lũy Bán Bích – Hòa Bình', value: 'Đoạn trước cổng Đầm Sen đông đúc vào Chủ nhật và ngày lễ; đi tập nên chọn ca sáng ngày thường.' },
      ],
    },
    en: {
      advice:
        'Hoa Binh Ward (combining former District 11 Wards 5 and 14 beside Dam Sen Park) places residents within minutes of Dam Sen Water Park, Phu Tho Sports Complex, and Ly Thanh Tong Pool.',
      notes: [
        { label: 'Nearby venues', value: 'Phu Tho Sports Complex (215A Ly Thuong Kiet), Ly Thanh Tong Pool (180/22 Ly Thanh Tong), and Dam Sen (3 Hoa Binh).' },
        { label: 'Right pick for lessons', value: 'Pick Phu Tho or partially shaded Ly Thanh Tong for structured lessons; reserve Dam Sen for recreational water play.' },
        { label: 'Weekend crowds', value: 'Roads beside Dam Sen get congested on Sundays—book weekday morning or early afternoon slots.' },
      ],
    },
  },
  'hoc-boi-tphcm/minh-phung': {
    vi: {
      advice:
        'Phường Minh Phụng (hợp nhất Phường 1, 7 và 16 Quận 11 cũ dọc trục Minh Phụng – Ba Tháng Hai – Hồng Bàng) kết nối cực gần cả cụm hồ Quận 6 (Phú Lâm, Nhà Thiếu nhi Quận 6) lẫn cụm Phú Thọ và Quận 5.',
      notes: [
        { label: 'Hồ bơi trong bán kính 2 km', value: 'Hồ bơi Nhà Thiếu nhi Quận 6 (212 Nguyễn Văn Luông), Hồ bơi Phú Lâm (157 Kinh Dương Vương), Hồ bơi Phú Thọ (215A Lý Thường Kiệt) và Hồ bơi Tản Đà (69 Tản Đà — có mái che).' },
        { label: 'Chọn hồ có mái che', value: 'Hồ bơi Tản Đà có mái che kín chắn nắng mưa rất tiện nếu muốn học vào khung giờ trưa.' },
        { label: 'Hỏi lịch thay nước', value: 'Các hồ công lập khu vực Quận 6 – Quận 11 thường nghỉ vệ sinh Thứ Hai; nên xác nhận trước khi đi.' },
      ],
    },
    en: {
      advice:
        'Minh Phung Ward (covering former District 11 Wards 1, 7, and 16 around 3 Thang 2 and Minh Phung) sits within 2 km of District 6, Phu Tho, and Chinatown covered pools.',
      notes: [
        { label: 'Nearby options within 2 km', value: 'District 6 Children’s House Pool (212 Nguyen Van Luong), Phu Tho Complex, and roofed Tan Da Pool (69 Tan Da).' },
        { label: 'Sun protection', value: 'Tan Da Pool offers full overhead shelter if scheduling daytime or rainy-season classes.' },
        { label: 'Check ahead', value: 'Verify Monday municipal maintenance closures before going.' },
      ],
    },
  },
  'hoc-boi-tphcm/thuan-an': {
    vi: {
      advice:
        'Phường Thuận An mới (gồm Hưng Định, An Thạnh và An Sơn vùng ven sông Sài Gòn — nay thuộc TP.HCM) có điểm tập quen thuộc là Hồ bơi Tiên Phong tại An Thạnh cũ và kết nối nhanh sang cụm Lái Thiêu trên trục QL13.',
      notes: [
        { label: 'Hồ bơi trong & sát địa bàn', value: 'Hồ bơi Tiên Phong (99E/2 An Thạnh 15 — tách khu người lớn và trẻ nhỏ) và cụm Hồ bơi Nhật An tại phường Lái Thiêu kế bên.' },
        { label: 'Giao thông vùng An Sơn – Hưng Định', value: 'Đường ĐT745 qua chợ Búng khá hẹp giờ tan tầm; hẹn học kèm nên chừa thêm thời gian di chuyển.' },
        { label: 'Xác nhận giờ mở cửa', value: 'Hỏi trực tiếp quản lý hồ về suất mở tự do và lịch giáo viên dạy kèm từng buổi.' },
      ],
    },
    en: {
      advice:
        'Thuan An Ward (combining Hung Dinh, An Thanh, and An Son along the Saigon River, now part of HCMC) is served locally by Tien Phong Pool and sits minutes from Lai Thieu.',
      notes: [
        { label: 'Local pools', value: 'Tien Phong Pool (99E/2 An Thanh 15 — separate kids and adult areas) and nearby Nhat An Pool in Lai Thieu.' },
        { label: 'Commute note', value: 'Allow extra travel buffer along DT745 near Bung Market during afternoon rush.' },
        { label: 'Check ahead', value: 'Verify current ticket fees, opening hours, and coach availability directly at the gate.' },
      ],
    },
  },
  'hoc-boi-hai-phong/an-bien': {
    vi: {
      advice:
        'Phường An Biên (hợp nhất An Dương, An Biên, Trần Nguyên Hãn và Vĩnh Niệm thuộc nội thành Hải Phòng) kết nối thẳng dọc trục Trần Nguyên Hãn – Hồ Sen – Võ Nguyên Giáp tới hàng loạt bể bốn mùa nước ấm.',
      notes: [
        { label: 'Cụm bể sát ranh 5–10 phút', value: 'Bể Bốn Mùa Hồ Sen (10 Hồ Sen — đáy thoai thoải 0,8–1,4m), CT Pool Hoàng Huy Commerce (Võ Nguyên Giáp — điện phân muối) và Bể nước mặn Cựu Viên (cầu Niệm).' },
        { label: 'Lựa chọn qua cầu Niệm', value: 'Từ khu Vĩnh Niệm – An Dương qua cầu Niệm sang Cựu Viên hoặc Hải Long (91 Quán Trữ) cũng rất gần.' },
        { label: 'Tập mùa đông đất Cảng', value: 'Tất cả các cơ sở lân cận kể trên đều là bể trong nhà hoặc có mái che nước ấm quanh năm.' },
      ],
    },
    en: {
      advice:
        'An Bien Ward links inner Hai Phong neighborhoods toward both Ho Sen 4-Season Pool, CT Pool Hoang Huy Commerce, and across Niem Bridge to Cuu Vien saltwater pools.',
      notes: [
        { label: 'Closest heated pools', value: 'Ho Sen 4-Season Pool (10 Ho Sen), CT Pool Hoang Huy Commerce (Vo Nguyen Giap), and Cuu Vien Saltwater Pool.' },
        { label: 'Beginner-friendly', value: 'Ho Sen offers gradual 0.8–1.4m depths while Hoang Huy and Cuu Vien use gentle saltwater filtration.' },
        { label: 'Check ahead', value: 'Verify walk-in passes vs club membership at Hoang Huy Commerce.' },
      ],
    },
  },
  'hoc-boi-hai-phong/an-duong': {
    vi: {
      advice:
        'Phường An Dương (gộp Thị trấn An Dương, Nam Sơn, An Hải, Lê Lợi và Đồng Thái) nằm ở cửa ngõ phía Tây Hải Phòng dọc Quốc lộ 5, sở hữu cả bể công lập trung tâm lẫn hai bể tư nhân nổi tiếng là Biển Đông và Muối khoáng Trang Quan.',
      notes: [
        { label: 'Bể bơi trong khu vực An Dương', value: 'Bể bơi Trung tâm VHTT An Dương, Trung tâm Bơi lặn Biển Đông (Quỳnh Hoàng — có mái che, lọc Tây Ban Nha) và Bể muối khoáng Trang Quan (ngõ 54 Chùa Nghèo, An Đồng).' },
        { label: 'Ưu điểm muối khoáng & mái che', value: 'Trang Quan dùng muối khoáng nhẹ mắt; Biển Đông có mái che mát phục vụ các ca học ban ngày.' },
        { label: 'Lưu ý trục QL5 – Tôn Đức Thắng', value: 'Hạn chế đi qua ngã tư Quán Toan giờ cao điểm xe container; ưu tiên lối đường Máng Nước hoặc cầu An Đồng.' },
      ],
    },
    en: {
      advice:
        'An Duong Ward anchors western Hai Phong along Highway 5, combining a municipal sports pool with covered Bien Dong Pool and gentle-water Trang Quan Mineral Salt Pool.',
      notes: [
        { label: 'Local venues', value: 'An Duong Sports Center Pool, Bien Dong Swim Center (roofed), and Trang Quan Salt Pool (An Dong).' },
        { label: 'Kid-friendly water', value: 'Trang Quan’s mineral salt treatment reduces chlorine sting for sensitive swimmers.' },
        { label: 'Traffic tip', value: 'Watch heavy truck traffic on Highway 5; local backroads through An Dong are calmer for family drop-offs.' },
      ],
    },
  },
  'hoc-boi-hai-phong/kien-an': {
    vi: {
      advice:
        'Phường Kiến An (hợp nhất Bắc Sơn, Trần Thành Ngọ, Đồng Hòa, Nam Sơn) sở hữu cụm bể bơi đa dạng từ bể nước mặn bốn mùa đầu tiên tại Hải Phòng ở Cựu Viên tới bể bốn mùa Hải Long và bể 50m ĐH Hải Phòng.',
      notes: [
        { label: 'Cụm bể trong phường', value: 'Bể bơi nước mặn Cựu Viên (Bắc Sơn — điện phân Pháp + Jacuzzi, 3 mức sâu 0,4/0,8/1,2m), Bể bốn mùa Hải Long (91 Quán Trữ — kín gió) và Bể 50m ĐH Hải Phòng (171 Phan Đăng Lưu).' },
        { label: 'Chọn theo thời tiết', value: 'Mùa đông và ngày mưa nên chọn Cựu Viên hoặc Hải Long; mùa hè sinh viên và người tập cự ly có thể qua bể 50m ĐH Hải Phòng.' },
        { label: 'Đa dạng độ sâu cho trẻ nhỏ', value: 'Cựu Viên phân rõ khu 0,4m và 0,8m cực kỳ an toàn cho trẻ mới làm quen nước.' },
      ],
    },
    en: {
      advice:
        'Kien An Ward (uniting Bac Son, Tran Thanh Ngo, and Dong Hoa) stands out with Hai Phong’s pioneer Cựu Viên 3-depth saltwater pool, heated Hai Long Pool, and Hai Phong University’s 50m pool.',
      notes: [
        { label: 'In-ward options', value: 'Cuu Vien Saltwater Pool (Bac Son — 0.4/0.8/1.2m basins), Hai Long 4-Season Pool (91 Quan Tru), and HPU 50m Campus Pool (171 Phan Dang Luu).' },
        { label: 'Seasonal fit', value: 'Cuu Vien and Hai Long operate comfortably year-round while HPU offers summer 50m training.' },
        { label: 'Check ahead', value: 'Verify public hours at the university campus during academic terms.' },
      ],
    },
  },
  'hoc-boi-cao-bang/thuc-phan': {
    vi: {
      advice:
        'Phường Thục Phán (hợp nhất Hợp Giang, Sông Hiến, Đề Thám và Hưng Đạo) là trung tâm TP. Cao Bằng cũ, nơi quy tụ cả bể bơi trong nhà nước ấm 5 sao tại phố Kim Đồng và bể thể thao công lập của tỉnh.',
      notes: [
        { label: 'Các bể tại trung tâm', value: 'Hồ bơi Trong nhà Khách sạn Mường Thanh Luxury Cao Bằng (042 Kim Đồng — kín gió bốn mùa) và Bể Trung tâm HL&TĐ TDTT Cao Bằng (Kim Đồng — ngoài trời chuẩn thi đấu).' },
        { label: 'Học bơi mùa lạnh vùng núi', value: 'Cao Bằng rét sâu từ cuối thu đến đầu xuân; chỉ nên cho trẻ tập trong bể kín gió nước ấm tại khu Kim Đồng.' },
        { label: 'Kiểm tra vé khách ngoài', value: 'Liên hệ trước lễ tân Mường Thanh Luxury để hỏi giờ nhận khách không lưu trú và suất mời HLV.' },
      ],
    },
    en: {
      advice:
        'Thuc Phan Ward unites central Cao Bang around Kim Dong St., combining an enclosed heated 5-star hotel pool for winter months with the provincial outdoor training pool.',
      notes: [
        { label: 'Central venues', value: 'Muong Thanh Luxury Indoor Pool (042 Kim Dong) and Provincial Sports Training Pool (Kim Dong).' },
        { label: 'Mountain winter note', value: 'Enclosed hotel heating makes winter swim lessons viable despite sharp northern highland cold.' },
        { label: 'Check ahead', value: 'Confirm hotel day-pass access at Muong Thanh reception before visiting.' },
      ],
    },
  },
  'hoc-boi-tuyen-quang/ha-giang-1': {
    vi: {
      advice:
        'Phường Hà Giang 1 (hợp nhất Nguyễn Trãi, Quang Trung, Phương Thiện và Phương Độ) nằm dọc trục đường Nguyễn Trãi phía Nam Hà Giang cũ, gắn liền với cụm bể khách sạn Yên Biên Luxury và kết nối vài phút qua phường Hà Giang 2.',
      notes: [
        { label: 'Cụm bể trung tâm Hà Giang cũ', value: 'Hồ bơi Khách sạn Yên Biên Luxury (517 Nguyễn Trãi — ngoài trời) và Tổ hợp Bơi lội Bốn Mùa H2T (192 Lý Thường Kiệt, phường Hà Giang 2 kế bên — nước ấm 28–32°C).' },
        { label: 'Lựa chọn khi trời rét', value: 'H2T ở 192 Lý Thường Kiệt duy trì nước ấm 28–32°C quanh năm, rất hữu ích cho trẻ em vào mùa đông miền núi.' },
        { label: 'Hỏi lịch mở cửa trước', value: 'Gọi kiểm tra khung giờ đón khách ngoài tại Yên Biên Luxury hoặc hotline H2T (0978 204 996).' },
      ],
    },
    en: {
      advice:
        'Ha Giang 1 Ward anchors southern central Ha Giang along Nguyen Trai St., right beside Yen Bien Luxury Hotel Pool and minutes from H2T’s year-round heated complex in Ha Giang 2.',
      notes: [
        { label: 'Main options', value: 'Yen Bien Luxury Hotel Pool (517 Nguyen Trai — outdoor) and nearby H2T 4-Season Pool (192 Ly Thuong Kiet — 28–32°C heated).' },
        { label: 'Cold season pick', value: 'Head five minutes north to H2T for reliable indoor warm water in winter.' },
        { label: 'Check ahead', value: 'Confirm hotel guest-pass fees at Yen Bien or call H2T ahead for youth slot schedules.' },
      ],
    },
  },
  'hoc-boi-tuyen-quang/ha-giang-2': {
    vi: {
      advice:
        'Phường Hà Giang 2 (hợp nhất Ngọc Hà, Trần Phú, Minh Khai và phần Quang Trung) là khu trung tâm bờ Đông sông Lô, sở hữu Tổ hợp Bơi lội Bốn Mùa H2T trang bị máy cấp nhiệt nước ấm quanh năm hiếm có tại vùng cực Bắc.',
      notes: [
        { label: 'Bể nước ấm trọng điểm', value: 'Tổ hợp Bơi lội Bốn Mùa H2T Hà Giang (192 Lý Thường Kiệt, Trần Phú cũ — gia nhiệt tự động 28–32°C, ĐT 0978 204 996).' },
        { label: 'Lựa chọn ngoài trời gần kề', value: 'Cụm Hồ bơi Khách sạn Yên Biên Luxury (517 Nguyễn Trãi) ngay bên kia cầu Yên Biên.' },
        { label: 'Phù hợp trẻ nhỏ miền núi', value: 'Nước ấm ổn định tại H2T giúp trẻ hoàn thành khóa học bơi sinh tồn trọn vẹn kể cả vào tháng 10–3.' },
      ],
    },
    en: {
      advice:
        'Ha Giang 2 Ward covers central Tran Phu and Ngoc Ha across the Lo River, anchored by the H2T 4-Season Indoor Heated Swimming Complex.',
      notes: [
        { label: 'Primary indoor heated pool', value: 'H2T 4-Season Pool (192 Ly Thuong Kiet — kept at 28–32°C year-round; phone 0978 204 996).' },
        { label: 'Why it matters locally', value: 'Automatic water heating makes winter swimming safe and accessible for highland school children.' },
        { label: 'Check ahead', value: 'Verify weekend beginner group times by phone before heading over.' },
      ],
    },
  },
  'hoc-boi-dien-bien/dien-bien-phu': {
    vi: {
      advice:
        'Phường Điện Biên Phủ (hợp nhất Him Lam, Tân Thanh, Mường Thanh, Thanh Bình, Thanh Trường và Thanh Minh) tập trung các bể bơi trọng điểm của lòng chảo Điện Biên từ bể 50m công lập đến bể khách sạn và cụm khoáng nóng Thanh Luông lân cận.',
      notes: [
        { label: 'Các bể tiêu biểu', value: 'Bể bơi Trung tâm HL&TĐ TDTT Điện Biên (Trường Chinh — 50m), Hồ bơi KS Mường Thanh Grand (514 Võ Nguyên Giáp), Him Lam Resort và Khu khoáng nóng Thanh Luông (cách ~4 km).' },
        { label: 'Lợi thế khoáng nóng mùa lạnh', value: 'Khoáng nóng Thanh Luông & U Va có nguồn nước ấm tự nhiên quanh năm, phù hợp tập nhẹ nhàng vào mùa đông Tây Bắc.' },
        { label: 'Kiểm tra lịch mở cửa', value: 'Hỏi trước lịch giải phong trào tại sân Trường Chinh và vé ngày cho khách ngoài tại Mường Thanh Grand.' },
      ],
    },
    en: {
      advice:
        'Dien Bien Phu Ward encompasses the central valley floor, offering a 50m provincial sports pool, a 4-star hotel pool, and natural thermal mineral pools just 4 km outside town.',
      notes: [
        { label: 'Key pools', value: 'Provincial Sports Center Pool (Truong Chinh — 50m), Muong Thanh Grand Hotel (514 Vo Nguyen Giap), Him Lam Resort, and Thanh Luong Hot Springs (~4 km).' },
        { label: 'Winter option', value: 'Thanh Luong natural thermal mineral pools stay warm through cool valley winters.' },
        { label: 'Check ahead', value: 'Confirm public hours at the Sports Center and non-guest day passes at hotels.' },
      ],
    },
  },
  'hoc-boi-lai-chau/doan-ket': {
    vi: {
      advice:
        'Phường Đoàn Kết mới (hợp nhất Đoàn Kết, Quyết Tiến, Quyết Thắng và Lản Nhì Thàng) là khu trung tâm tỉnh Lai Châu với bể bơi rộng gần 500m² tại Khách sạn Mường Thanh Grand và bể dân sinh Đầu Nguồn.',
      notes: [
        { label: 'Cụm bể trung tâm', value: 'Hồ bơi Khách sạn Mường Thanh Grand Lai Châu (004 Hoàng Văn Thái — ~500m², có khu trẻ em) và Bể Thể thao Đầu Nguồn (Bế Văn Đàn).' },
        { label: 'Bể công lập gần kề', value: 'Bể bơi Trung tâm HL&TĐ TDTT Lai Châu (đường 30/4, phường Tân Phong / Đông Phong cũ).' },
        { label: 'Thời tiết vùng cao', value: 'Khí hậu Lai Châu mát mẻ quanh năm nhưng sáng sớm và chiều tối hơi se lạnh; nên tập vào khung có nắng ấm đối với bể ngoài trời.' },
      ],
    },
    en: {
      advice:
        'Doan Ket Ward centers on central Lai Chau City, linking the 500m² Muong Thanh Grand Hotel Pool with Dau Nguon neighborhood pool and the nearby provincial sports center.',
      notes: [
        { label: 'Central pools', value: 'Muong Thanh Grand Lai Chau (004 Hoang Van Thai — ~500m² with kids zone), Dau Nguon Pool (Be Van Dan), and Provincial Sports Pool (30/4 St.).' },
        { label: 'Highland sun timing', value: 'For outdoor pools, schedule late-morning or mid-afternoon sessions when mountain air is warmest.' },
        { label: 'Check ahead', value: 'Verify seasonal opening hours and non-guest admission fees directly at hotel reception.' },
      ],
    },
  },
  'hoc-boi-son-la/to-hieu': {
    vi: {
      advice:
        'Phường Tô Hiệu mới (hợp nhất Quyết Thắng, Quyết Tâm, Chiềng Lề và Tô Hiệu) là lõi đô thị TP. Sơn La cũ, nơi học viên có thể lựa chọn bể 4 mùa nước ấm KGT duy trì ~31°C hoặc bể khách sạn Mường Thanh Luxury.',
      notes: [
        { label: 'Các bể trong phường', value: 'Bể bơi 4 Mùa Nước Ấm KGT Sơn La (KĐT mới Quyết Thắng — heat pump ~31°C quanh năm), Hồ bơi KS Mường Thanh Luxury (02 Tô Hiệu) và Bể TT HL TDTT tỉnh (Chiềng Lề).' },
        { label: 'Ưu điểm học mùa lạnh', value: 'Bể KGT Quyết Thắng khắc phục hoàn toàn cái rét vùng cao Tây Bắc nhờ gia nhiệt ổn định và lọc cát thạch anh.' },
        { label: 'Kiểm tra lịch phổ cập hè', value: 'Cơ sở Chiềng Lề thường tổ chức nhiều lớp học sinh và giải bơi tỉnh vào dịp nghỉ hè.' },
      ],
    },
    en: {
      advice:
        'To Hieu Ward unifies central Son La City, featuring KGT’s indoor 31°C heated four-season pool alongside Muong Thanh Luxury and the provincial sports training facility.',
      notes: [
        { label: 'Main venues', value: 'KGT 4-Season Heated Pool (Quyet Thang — ~31°C year-round), Muong Thanh Luxury (2 To Hieu), and Provincial Sports Pool (Chieng Le).' },
        { label: 'All-season choice', value: 'KGT’s heat-pump pool keeps highland swim classes comfortable during winter cold snaps.' },
        { label: 'Check ahead', value: 'Verify afternoon public slots and hotel guest-pass fees prior to arriving.' },
      ],
    },
  },
  'hoc-boi-son-la/moc-chau': {
    vi: {
      advice:
        'Phường Mộc Châu (hợp nhất Mộc Lỵ, Mường Sang và Chiềng Hắc) là trung tâm thị xã cao nguyên Mộc Châu mới, kết nối rất gần tới bể bơi bốn mùa mái kính tại Thảo Nguyên Resort giúp bơi ấm áp giữa tiết trời sương mù.',
      notes: [
        { label: 'Bể nước ấm cao nguyên', value: 'Bể bơi Bốn Mùa Thảo Nguyên Resort Mộc Châu (trong nhà mái kính, nước nóng quanh năm) và Bể Mường Thanh Holiday (Hoàng Quốc Việt — ngoài trời view đồi chè).' },
        { label: 'Phân biệt theo thời tiết', value: 'Với khí hậu se lạnh quanh năm ở Mộc Châu, trẻ em và người sợ lạnh nên ưu tiên bể trong nhà tại Thảo Nguyên Resort.' },
        { label: 'Xác nhận khách ngoài', value: 'Cả hai bể nằm trong khu nghỉ dưỡng/khách sạn 4 sao nên cần hỏi lễ tân về vé ngày trước khi qua.' },
      ],
    },
    en: {
      advice:
        'Moc Chau Ward anchors the cool Moc Chau plateau, offering glass-enclosed indoor heated swimming at Thao Nguyen Resort plus outdoor tea-hill views at Muong Thanh Holiday.',
      notes: [
        { label: 'Top options', value: 'Thao Nguyen Resort 4-Season Pool (glass-roofed heated indoor) and Muong Thanh Holiday Moc Chau (outdoor seasonal).' },
        { label: 'Weather advice', value: 'Moc Chau nights and winter mornings turn chilly—pick Thao Nguyen Resort’s indoor heated pool for regular lessons.' },
        { label: 'Check ahead', value: 'Call resort reception to confirm outside visitor day-pass rates and hours.' },
      ],
    },
  },
  'hoc-boi-thai-nguyen/phan-dinh-phung': {
    vi: {
      advice:
        'Phường Phan Đình Phùng mới (gộp Trưng Vương, Quang Trung, Hoàng Văn Thụ, Tân Thịnh, Gia Sàng, Phan Đình Phùng…) là toàn bộ khu trung tâm TP. Thái Nguyên cũ, quy tụ bể bốn mùa điện phân muối lẫn bể ĐH Sư phạm và Olympia Gia Sàng.',
      notes: [
        { label: 'Cụm bể trung tâm', value: 'Bể Bốn Mùa Prime Fitness (Tầng 3 Tháp đôi Prime, số 1 Hoàng Văn Thụ — điện phân muối nước ấm), Bể ĐH Sư phạm Thái Nguyên (20 Lương Ngọc Quyến) và Olympia Gia Sàng (116 Bắc Nam).' },
        { label: 'Tập mùa đông vs mùa hè', value: 'Prime Fitness hoạt động 4 mùa không cay mắt; ĐH Sư phạm và Olympia Gia Sàng đông vui, rộng rãi vào mùa hè.' },
        { label: 'Lưu ý gửi xe & giờ tan học', value: 'Đường Hoàng Văn Thụ – Lương Ngọc Quyến nhiều học sinh giờ 17:00; học kèm nên hẹn ca sớm hoặc tối.' },
      ],
    },
    en: {
      advice:
        'Phan Dinh Phung Ward encompasses downtown Thai Nguyen City, spanning Prime Fitness’s indoor heated saltwater pool, Thai Nguyen University of Education Pool, and Olympia Gia Sang.',
      notes: [
        { label: 'Downtown venues', value: 'Prime Fitness 4-Season Pool (Prime Twin Towers, 1 Hoang Van Thu — heated saltwater), Education University Pool (20 Luong Ngoc Quyen), and Olympia Gia Sang.' },
        { label: 'Year-round split', value: 'Prime Fitness operates indoor heated lanes through winter; campus and Olympia pools thrive in warmer months.' },
        { label: 'Check ahead', value: 'Verify non-member day passes at Prime Twin Towers reception.' },
      ],
    },
  },
  'hoc-boi-thai-nguyen/song-cong': {
    vi: {
      advice:
        'Phường Sông Công (hợp nhất Thắng Lợi, Phố Cò và Cải Đan) nằm ngay trục công nghiệp phía Nam Thái Nguyên, có bể 25m công lập ngay trung tâm và tổ hợp bể sinh thái Dũng Tân quy mô gần 3.000m².',
      notes: [
        { label: 'Bể bơi trong phường', value: 'Bể bơi Trung tâm VHTT TP. Sông Công (đường 3/2, Thắng Lợi cũ — 25m có mái che khán đài) và Bể KDL sinh thái Dũng Tân (Cải Đan cũ — gần 3.000m²).' },
        { label: 'Lựa chọn cho trẻ & gia đình', value: 'Cả hai bể tách riêng khu trẻ em và khu người lớn tập bơi kỹ thuật ếch, sải.' },
        { label: 'Kiểm tra lịch mở theo mùa', value: 'Bể ngoài trời ở Sông Công phục vụ chính vào giai đoạn nắng ấm tháng 4–10.' },
      ],
    },
    en: {
      advice:
        'Song Cong Ward (combining Thang Loi, Pho Co, and Cai Dan) provides both a 25m municipal training pool on 3/2 St. and the massive nearly 3,000m² Dung Tan Eco-Tourism swimming complex.',
      notes: [
        { label: 'Local options', value: 'Song Cong Sports Center Pool (3/2 St. — 25m with shaded stands) and Dung Tan Eco-Park Pool (Cai Dan — ~3,000m²).' },
        { label: 'Family fit', value: 'Separate youth shallow areas and open fitness lanes make weekend trips easy.' },
        { label: 'Seasonal note', value: 'Confirm outdoor pool opening dates before visiting in early spring or late autumn.' },
      ],
    },
  },
  'hoc-boi-phu-tho/viet-tri': {
    vi: {
      advice:
        'Phường Việt Trì mới (gộp Tân Dân, Gia Cẩm, Minh Nông, Dữu Lâu và Trưng Vương) là trung tâm TP. Việt Trì với tổ hợp bể bốn mùa Minh Phương, bể muối khoáng Happy Land và bể thi đấu Khu Liên hợp Thể thao tỉnh.',
      notes: [
        { label: 'Cụm bể tại Việt Trì', value: 'Bể bơi Khu Liên hợp Thể thao tỉnh (đường Hùng Vương, Thọ Sơn cũ), Happy Land (1606A Hùng Vương — muối khoáng) và Bể bốn mùa Minh Phương (KĐT Minh Phương — nước ấm).' },
        { label: 'Tập luyện quanh năm', value: 'Minh Phương Four Seasons có gia nhiệt nước ấm kết hợp gym/yoga; Liên hợp Thể thao và Happy Land lý tưởng cho mùa hè.' },
        { label: 'Dễ tìm trên trục Hùng Vương', value: 'Hai cơ sở lớn nằm ngay mặt trục Hùng Vương, bãi gửi xe ô tô rộng rãi.' },
      ],
    },
    en: {
      advice:
        'Viet Tri Ward spans central Viet Tri City, pairing the provincial sports complex and saltwater Happy Land Pool on Hung Vuong Blvd with Minh Phuong’s indoor heated complex.',
      notes: [
        { label: 'Core venues', value: 'Viet Tri Provincial Sports Complex (Hung Vuong), Happy Land Pool (1606A Hung Vuong — saltwater), and Minh Phuong 4-Season Pool (Minh Phuong Urban Area).' },
        { label: 'Winter vs summer', value: 'Train indoors at Minh Phuong during cooler winter fronts and outdoors along Hung Vuong in summer.' },
        { label: 'Check ahead', value: 'Verify public lane hours when provincial school competitions are scheduled.' },
      ],
    },
  },
  'hoc-boi-phu-tho/vinh-yen': {
    vi: {
      advice:
        'Phường Vĩnh Yên (hợp nhất Tích Sơn, Hội Hợp, Đồng Tâm và Thanh Trù) kết nối liền kề với khu vực Vĩnh Phúc (Nguyễn Chí Thanh, Đống Đa cũ), rất thuận tiện tới bể bốn mùa Fami Fitness lọc ozone và Hồ bơi Tỉnh Đội Tích Sơn.',
      notes: [
        { label: 'Các bể ngay khu trung tâm Vĩnh Yên cũ', value: 'Hồ bơi Tỉnh Đội Vĩnh Phúc (đường Lam Sơn, Tích Sơn — có mái che) và Bể Bốn Mùa Fami Fitness (32A Nguyễn Chí Thanh — lọc ozone nước ấm).' },
        { label: 'Phân loại theo nhu cầu', value: 'Fami Fitness có nước ấm quanh năm sạch mùi clo cho bé; Hồ bơi Tỉnh Đội có mái che chi phí dễ tiếp cận.' },
        { label: 'Di chuyển nội đô ngắn', value: 'Từ Tích Sơn sang đường Nguyễn Chí Thanh chỉ mất khoảng 5–8 phút xe máy.' },
      ],
    },
    en: {
      advice:
        'Vinh Yen Ward covers western former Vinh Yen City (Tich Son to Dong Tam), offering shaded swimming at Tinh Doi Pool and ozone-heated indoor lanes at Fami Fitness minutes away.',
      notes: [
        { label: 'Main options', value: 'Tinh Doi Vinh Phuc Pool (Lam Son St. — roofed) and Fami Fitness 4-Season Pool (32A Nguyen Chi Thanh — ozone-heated).' },
        { label: 'All-weather comfort', value: 'Fami Fitness maintains warm indoor water year-round while Tinh Doi keeps entry fees accessible.' },
        { label: 'Check ahead', value: 'Confirm private instructor availability and weekend guest passes at reception.' },
      ],
    },
  },
  'hoc-boi-lang-son/dong-kinh': {
    vi: {
      advice:
        'Phường Đông Kinh mới (hợp nhất Vĩnh Trại, Đông Kinh, Yên Trạch và Mai Pha) là trung tâm TP. Lạng Sơn cũ, gắn liền với bể ngoài trời Khách sạn Mường Thanh Luxury, bể trong nhà Mai Pha và bể bốn mùa Vincom ở phường kế bên.',
      notes: [
        { label: 'Các bể tại trung tâm Lạng Sơn', value: 'Bể Khách sạn Mường Thanh Luxury Lạng Sơn (68 Ngô Quyền — mở tham khảo 14:30–19:00), Bể Trong nhà Trường Anh Việt (Mai Pha) và Bể Bốn Mùa Vincom Plaza (số 2 Trần Hưng Đạo, ~05:30–21:30).' },
        { label: 'Ưu tiên nước ấm xứ Lạng', value: 'Mùa đông Lạng Sơn rét đậm, nên chọn Bể bốn mùa tầng 5 Vincom Plaza hoặc bể kín mái che Trường Anh Việt.' },
        { label: 'Lưu ý giờ mở cửa', value: 'Kiểm tra lại khung giờ nhận khách ngoài tại khách sạn Mường Thanh trước khi di chuyển.' },
      ],
    },
    en: {
      advice:
        'Dong Kinh Ward anchors central Lang Son City (Vinh Trai to Mai Pha), connecting Muong Thanh Luxury and indoor Mai Pha School Pool with the heated 4-season Vincom Plaza pool nearby.',
      notes: [
        { label: 'Local venues', value: 'Vincom Plaza 4-Season Pool (5th fl., 2 Tran Hung Dao — heated 05:30–21:30), Truong Anh Viet Indoor Pool (Mai Pha), and Muong Thanh Luxury (68 Ngo Quyen).' },
        { label: 'Winter climate tip', value: 'Lang Son winters turn very cold—choose Vincom’s climate-controlled pool from Nov through March.' },
        { label: 'Check ahead', value: 'Verify afternoon public opening times at Muong Thanh hotel reception.' },
      ],
    },
  },
  'hoc-boi-lao-cai/lao-cai': {
    vi: {
      advice:
        'Phường Lào Cai mới (gộp Cốc Lếu, Duyên Hải, Kim Tân, Lào Cai, Vạn Hòa) tập trung cả bể bốn mùa thông minh Đức Huy Grand, bể trong nhà Sapaly gần cửa khẩu và bể thể thao công lập đường Hoàng Liên.',
      notes: [
        { label: 'Cụm bể ngay trong trung tâm', value: 'Bể Bốn Mùa Đức Huy Grand Hotel (072–074 Trần Hưng Đạo — điều nhiệt nước ấm quanh năm), Bể trong nhà KS Sapaly (48 Nguyễn Huệ) và Bể Nhà Thi Đấu TDTT tỉnh (Hoàng Liên, Kim Tân).' },
        { label: 'Chọn theo mùa', value: 'Đức Huy Grand và Sapaly có mái che trong nhà giúp học bơi quanh năm; bể Kim Tân chủ yếu sôi động các khóa hè.' },
        { label: 'Gửi xe thuận tiện', value: 'Trục Đại lộ Trần Hưng Đạo rộng thoáng hơn khu vực phố cửa khẩu Nguyễn Huệ.' },
      ],
    },
    en: {
      advice:
        'Lao Cai Ward unites central Lao Cai City (Coc Leu, Kim Tan, and border districts), featuring year-round temperature-controlled swimming at Duc Huy Grand alongside Sapaly Hotel and provincial lanes.',
      notes: [
        { label: 'Top options', value: 'Duc Huy Grand 4-Season Pool (072–074 Tran Hung Dao — heated year-round), Sapaly Hotel Indoor Pool (48 Nguyen Hue), and Provincial Sports Pool (Kim Tan).' },
        { label: 'Best year-round fit', value: 'Duc Huy Grand’s heated indoor filtration runs smoothly through misty winter months.' },
        { label: 'Parking tip', value: 'Tran Hung Dao Blvd offers spacious parking compared to busy border-gate streets.' },
      ],
    },
  },
  'hoc-boi-lao-cai/yen-bai': {
    vi: {
      advice:
        'Phường Yên Bái (hợp nhất Đồng Tâm, Yên Ninh, Minh Tân và Nguyễn Thái Học — nay thuộc Lào Cai mở rộng) sở hữu đủ hai cơ sở bể bốn mùa nước ấm lọc điện phân muối của hệ thống I Fitness & Yoga cùng bể thi đấu 50m tại Đồng Tâm.',
      notes: [
        { label: 'Cụm bể trong phường', value: 'Bể Bốn Mùa Trung tâm I Fitness & Yoga (đường Nguyễn Thái Học), Bể Bốn Mùa I Fitness & Yoga (02 Hoàng Hoa Thám, Yên Ninh) và Bể 50m TT Huấn luyện TDTT tỉnh (Đinh Tiên Hoàng, Đồng Tâm).' },
        { label: 'Bể nước ấm quanh năm', value: 'Cả hai bể I Fitness đều gia nhiệt nước ấm và điện phân muối, giúp trẻ em tập cả mùa đông không ngại rét.' },
        { label: 'Kết nối khu vực lân cận', value: 'Cư dân từ các xã vùng quanh Yên Bái cũ có thể ghé cụm Nguyễn Thái Học hoặc Hoàng Hoa Thám để hẹn lớp cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Yen Bai Ward unites central former Yen Bai City (now part of expanded Lao Cai), offering two indoor heated saltwater pools at I Fitness & Yoga plus a seasonal 50m provincial pool.',
      notes: [
        { label: 'In-ward venues', value: 'I Fitness & Yoga Pools (Nguyen Thai Hoc St. & 02 Hoang Hoa Tham — heated saltwater) and Provincial Sports 50m Pool (Dinh Tien Hoang).' },
        { label: 'Winter suitability', value: 'Heated saltwater lanes keep lessons comfortable during chilly northern mountain seasons.' },
        { label: 'Check ahead', value: 'Compare single-session drop-in prices vs monthly passes at the I Fitness reception desks.' },
      ],
    },
  },
  'hoc-boi-hung-yen/thai-binh': {
    vi: {
      advice:
        'Phường Thái Bình (hợp nhất Lê Hồng Phong, Bồ Xuyên, Tiền Phong và Tân Hòa — nay thuộc Hưng Yên mở rộng) quy tụ các bể bơi nước ấm tầng cao hiện đại bậc nhất khu vực quanh Quang Trung – Lý Bôn – Lê Lợi.',
      notes: [
        { label: 'Bể bơi trong phường', value: 'Sunrise Swimming Pool – Khách sạn Selegend (Tầng 12, 36 Quang Trung — có mái che, xông sục), Bể Bốn Mùa Eden Garden (458 Lý Bôn và Tầng 4 Chung cư Eden Garden Lê Lợi — heat-pump 31°C).' },
        { label: 'Học bơi quanh năm', value: 'Hệ thống Eden Garden và Selegend đều che chắn kín gió, giúp trẻ duy trì lịch học đều vào mùa lạnh.' },
        { label: 'Hỏi vé lẻ vs thẻ hội viên', value: 'Cần xác nhận trực tiếp quầy lễ tân Selegend và Eden Garden về suất dành cho khách ngoài hoặc học kèm 1-1.' },
      ],
    },
    en: {
      advice:
        'Thai Binh Ward covers downtown former Thai Binh City (now part of expanded Hung Yen), anchored by elevated indoor heated pools at Selegend Hotel and Eden Garden.',
      notes: [
        { label: 'Highlighted pools', value: 'Sunrise Pool at Selegend Hotel (12th fl., 36 Quang Trung), Eden Garden Pool (458 Ly Bon), and Eden Garden Condos (31°C heat pump, Le Loi).' },
        { label: 'All-weather comfort', value: 'Sheltered indoor heating keeps water comfortable despite winter winds.' },
        { label: 'Check ahead', value: 'Ask hotel/condo reception about outside-visitor passes and private lesson booking rules.' },
      ],
    },
  },
  'hoc-boi-ninh-binh/ha-nam': {
    vi: {
      advice:
        'Phường Hà Nam (hợp nhất Lam Hạ, Tân Hiệp, Quang Trung và Hoàng Đông khu vực Phủ Lý cũ — nay thuộc Ninh Bình mở rộng) kết nối nhanh tới bể bơi công lập Sân vận động tỉnh và bể bốn mùa 5 sao Khách sạn Mường Thanh Luxury.',
      notes: [
        { label: 'Bể bơi khu vực Phủ Lý cũ', value: 'Bể Bốn Mùa Khách sạn Mường Thanh Luxury Hà Nam (đường Lê Hoàn, gần cầu Hồng Phú — nước ấm 4 mùa) và Bể Tân Thủy tại Sân vận động tỉnh (Lý Thái Tổ).' },
        { label: 'Mục tiêu học sinh & người lớn', value: 'Bể Tân Thủy thường mở lớp phổ cập hè và cấp chứng nhận cơ bản; Mường Thanh phù hợp học bốn mùa.' },
        { label: 'Lưu ý di chuyển QL1A', value: 'Trục Lê Hoàn – Lý Thái Tổ đi lại thuận tiện từ cả khu vực Duy Tiên và trung tâm Phủ Lý cũ.' },
      ],
    },
    en: {
      advice:
        'Ha Nam Ward covers northern former Phu Ly City (now under expanded Ninh Binh), placing residents minutes from Mường Thanh Luxury’s 4-season indoor pool and the Provincial Stadium swimming center.',
      notes: [
        { label: 'Key venues', value: 'Muong Thanh Luxury Ha Nam (Le Hoan St. — year-round heated indoor) and Tan Thuy Provincial Stadium Pool (Ly Thai To St.).' },
        { label: 'All-season choice', value: 'Tan Thuy runs active summer youth safety courses, while Muong Thanh provides winter warmth.' },
        { label: 'Check ahead', value: 'Confirm day-pass access with hotel reception before visiting.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/uong-bi': {
    vi: {
      advice:
        'Phường Uông Bí (hợp nhất Quang Trung, Thanh Sơn, Yên Thanh và Trưng Vương) nằm dọc trục QL18 với đủ cả bể bốn mùa nước ấm công nghiệp mỏ, bể dạy kèm tư nhân và khu sinh thái Suối Ngọc.',
      notes: [
        { label: 'Cụm bể trong khu vực Uông Bí', value: 'Bể Bốn Mùa Than Nam Mẫu (Quang Trung cũ — nước ấm quanh năm), Hot Swimming Uông Bí (Ngõ 2 Trần Quang Khải — có mái che một phần) và Khu sinh thái Suối Ngọc (Nam Khê cũ).' },
        { label: 'Lựa chọn mùa đông', value: 'Bể Than Nam Mẫu có hệ thống nước ấm giúp trẻ em và gia đình không bị gián đoạn tập bơi khi trời trở gió.' },
        { label: 'Xác nhận giờ mở cửa', value: 'Hỏi trước lịch khai giảng khóa trẻ em tại Hot Swimming hoặc khung giờ đón công chúng của bể Than Nam Mẫu.' },
      ],
    },
    en: {
      advice:
        'Uong Bi Ward spans central Uong Bi City along Highway 18, combining year-round heated lanes at Than Nam Mau with local swim school Hot Swimming and eco-park swimming at Suoi Ngoc.',
      notes: [
        { label: 'Main options', value: 'Than Nam Mau 4-Season Pool (heated year-round), Hot Swimming Uong Bi (2 Tran Quang Khai), and Suoi Ngoc Eco Pool (Nam Khe).' },
        { label: 'Year-round training', value: 'Than Nam Mau maintains heated water through northern winter cold fronts.' },
        { label: 'Check ahead', value: 'Confirm public walk-in slots and youth class start dates at each desk.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/yen-phong': {
    vi: {
      advice:
        'Xã Yên Phong mới (hợp nhất Thị trấn Chờ, Trung Nghĩa, Long Châu và Đông Tiến) là thủ phủ công nghiệp quanh KCN Samsung – Viglacera, tập trung tới 3 bể bơi phục vụ chuyên gia, công nhân viên và học sinh địa phương.',
      notes: [
        { label: 'Cụm bể tại Yên Phong', value: 'Bể bơi KCN Yên Phong Viglacera (trong nhà & ngoài trời), Bể bơi Khánh Sinh (thôn Chi Long, Long Châu — sát Samsung, có bạt che nắng) và Bể bơi Anh Vũ (đường 286, Yên Phụ — có bể sục).' },
        { label: 'Tránh khung giờ tan ca KCN', value: 'Khung 17:30–19:00 xung quanh KCN Samsung – Yên Phong lượng xe đưa đón công nhân rất đông; nên đi sớm hơn hoặc vào buổi sáng cuối tuần.' },
        { label: 'Xác nhận thẻ hội viên', value: 'Khu Viglacera có phần tiện ích cho chuyên gia và cư dân KĐT, hãy hỏi trước vé lẻ cho khách ngoài.' },
      ],
    },
    en: {
      advice:
        'Yen Phong Commune (combining Cho Town, Long Chau, and neighboring industrial zones) serves Samsung-area professionals and families with three distinct pools within short rides.',
      notes: [
        { label: 'Local options', value: 'Yen Phong Viglacera Pool (indoor & outdoor), Khanh Sinh Pool (Chi Long near Samsung — sun-shaded), and Anh Vu Pool (Route 286 — with spa jets).' },
        { label: 'Rush hour note', value: 'Shift changes near the Samsung industrial zone slow traffic around 17:30–19:00; morning or weekend slots are smoother.' },
        { label: 'Check ahead', value: 'Verify guest day passes at Viglacera reception prior to arrival.' },
      ],
    },
  },
  'hoc-boi-quang-binh/dong-ha': {
    vi: {
      advice:
        'Phường Đông Hà (hợp nhất Phường 1, 3, 4 và Đông Giang) là trung tâm TP. Đông Hà cũ (nay thuộc địa bàn hợp nhất với Quảng Bình), nổi bật với bể bốn mùa vách kính trên tầng mái Vincom Plaza và cụm bể khách sạn Mường Thanh Grand.',
      notes: [
        { label: 'Bể bơi tại Đông Hà', value: 'Bể Bốn Mùa Vincom Plaza Đông Hà (tầng mái góc Trương Công Kỉnh – Lê Lợi — có cả bể nước ấm trong nhà và bể ngoài trời), KS Mường Thanh Grand (68 Lê Duẩn) và Bể Hạnh Nguyên (KĐT Nam Đông Hà).' },
        { label: 'Khắc phục mùa mưa gió Lào', value: 'Bể nước ấm vách kính Vincom Plaza giúp trẻ em tập đều cả mùa gió mùa Đông Bắc lẫn những ngày nắng nóng.' },
        { label: 'Gửi xe tiện lợi', value: 'Hầm TTTM Vincom Plaza thuận tiện đỗ xe cho phụ huynh kết hợp đưa đón con học bơi.' },
      ],
    },
    en: {
      advice:
        'Dong Ha Ward anchors central Dong Ha around Le Loi and Le Duan, highlighted by a rooftop glass-walled four-season heated pool inside Vincom Plaza alongside hotel and community options.',
      notes: [
        { label: 'Top pools', value: 'Vincom Plaza 4-Season Pool (rooftop heated indoor + outdoor), Muong Thanh Grand (68 Le Duan), and Hanh Nguyen Pool (Nam Dong Ha).' },
        { label: 'All-weather comfort', value: 'Vincom’s climate-controlled glass enclosure shields learners from both winter chill and summer heat.' },
        { label: 'Parking', value: 'Easy basement parking inside Vincom Plaza for family drop-offs.' },
      ],
    },
  },
  'hoc-boi-quang-binh/dong-hoi': {
    vi: {
      advice:
        'Phường Đồng Hới (hợp nhất Đồng Hải, Đồng Phú, Phú Hải và Đức Ninh Đông) là trung tâm lõi TP. Đồng Hới, nơi quy tụ từ bể thiếu nhi công lập Hùng Vương đến hồ điện phân muối hiện đại tại Bảo Ninh – Nhật Lệ.',
      notes: [
        { label: 'Cụm bể trung tâm Đồng Hới', value: 'Bể Nhà Thiếu Nhi Quảng Bình (01 Hùng Vương — có mái lưới che cho trẻ), Regal Legend Pool (đường Võ Nguyên Giáp, Bảo Ninh — điện phân muối), KS Mường Thanh Holiday (119 Trương Pháp) và KS SAM (118A Hữu Nghị).' },
        { label: 'Chọn theo nhu cầu', value: 'Nhà Thiếu Nhi hợp học bơi cơ bản và sinh tồn hè; Regal Legend có muối khoáng êm dịu mắt cho bé.' },
        { label: 'Xác nhận ngày mở cửa', value: 'Hỏi trước chính sách bán vé cho khách ngoài tại các bể khách sạn ven biển Bảo Ninh – Trương Pháp.' },
      ],
    },
    en: {
      advice:
        'Dong Hoi Ward covers central Dong Hoi across both banks of the Nhat Le River, uniting a public youth training pool on Hung Vuong with modern resort saltwater swimming at Regal Legend.',
      notes: [
        { label: 'Core venues', value: 'Quang Binh Children’s House Pool (1 Hung Vuong — shaded youth lanes), Regal Legend Pool (Bao Ninh — saltwater), Muong Thanh Holiday (119 Truong Phap), and SAM Hotel.' },
        { label: 'Family pick', value: 'Regal Legend uses gentler salt filtration while Hung Vuong focuses on affordable youth swim skills.' },
        { label: 'Check ahead', value: 'Confirm non-guest pass rules at hotel and resort desks before going.' },
      ],
    },
  },
  'hoc-boi-dak-lak/tan-an': {
    vi: {
      advice:
        'Phường Tân An (gộp Tân An, Ea Tu và Hòa Thuận) nằm ở cửa ngõ Đông Bắc Buôn Ma Thuột dọc Quốc lộ 14 – Nguyễn Tất Thành, nơi tập trung hệ thống 3 bể Trường Quốc tế Hoàng Việt, bể khách sạn Mường Thanh và hồ Dr. Thanh.',
      notes: [
        { label: 'Các bể ngay trong phường', value: 'Hệ thống Hồ bơi Trường Quốc tế Hoàng Việt (42 Phạm Hùng — 3 bể trong nhà), KS Mường Thanh Luxury (81 Nguyễn Tất Thành — 550m²) và Hồ bơi Dr. Thanh (3/9 Đặng Nguyên Cẩn — hạn chế clo).' },
        { label: 'Thuận tiện trục QL14 – Nguyễn Tất Thành', value: 'Vị trí cửa ngõ giúp người học từ Cư M’gar hoặc Buôn Hồ vào thành phố tiếp cận nhanh mà không phải xuyên lõi chợ trung tâm.' },
        { label: 'Xác nhận giờ nhận học viên ngoài', value: 'Hỏi trước lịch tiếp nhận khách ngoài tại Trường Hoàng Việt và lễ tân Mường Thanh.' },
      ],
    },
    en: {
      advice:
        'Tan An Ward sits on northeastern Buon Ma Thuot’s Highway 14 gateway, packing Hoang Viet International School’s 3-pool indoor complex, Muong Thanh Luxury, and low-chlorine Dr. Thanh Pool.',
      notes: [
        { label: 'In-ward options', value: 'Hoang Viet International School (42 Pham Hung — 3 enclosed pools), Muong Thanh Luxury (81 Nguyen Tat Thanh), and Dr. Thanh Pool (3/9 Dang Nguyen Can).' },
        { label: 'Easy highway access', value: 'Convenient arrival for learners commuting from northern districts without crossing downtown traffic.' },
        { label: 'Check ahead', value: 'Confirm outside-student registration windows at Hoang Viet School.' },
      ],
    },
  },
  'hoc-boi-dong-nai/bien-hoa': {
    vi: {
      advice:
        'Phường Biên Hòa (hợp nhất Tân Hạnh, Hóa An, Bửu Hòa và Tân Vạn) nằm ngay cửa ngõ cầu Đồng Nai – Quốc lộ 1K, kết nối nhanh qua trung tâm Biên Hòa cũ (Hồ bơi Sông Phố 05 Nguyễn Ái Quốc) hoặc hướng Làng Đại học Thủ Đức.',
      notes: [
        { label: 'Cụm bể gần khu vực Biên Hòa', value: 'Hồ bơi Sông Phố Biên Hòa (05 Nguyễn Ái Quốc, Tân Phong — bể lớn truyền thống tỉnh), Cát Tường (02 Lê Quý Đôn, Tân Hiệp) và Thảo Linh (Long Bình).' },
        { label: 'Tùy chọn hướng Dĩ An / QL1K', value: 'Cư dân phía Tân Hạnh – Hóa An đi ngược QL1K khoảng 10–15 phút cũng tới ngay cụm Hồ bơi Bình Nguyên và Nhà khách ĐHQG.' },
        { label: 'Kiểm tra lưu lượng xe tải', value: 'Nút ngã tư Vũng Tàu và đường Bùi Hữu Nghĩa nhiều xe tải nặng; nên ưu tiên giờ sáng hoặc cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Bien Hoa Ward spans western Bien Hoa along Highway 1K across the Dong Nai River bridge, giving easy access eastward to Song Pho Pool and westward toward the VNU University Village pools.',
      notes: [
        { label: 'Regional pools', value: 'Song Pho Pool (05 Nguyen Ai Quoc — province flagship lanes), Cat Tuong (2 Le Quy Don), and VNU/Binh Nguyen pools just west along QL1K.' },
        { label: 'Commute note', value: 'Watch heavy freight traffic on Bui Huu Nghia and Vung Tau Junction during weekday afternoons.' },
        { label: 'Check ahead', value: 'Verify team training lane schedules at Song Pho before heading over.' },
      ],
    },
  },
  'hoc-boi-tay-ninh/long-an': {
    vi: {
      advice:
        'Phường Long An mới (hợp nhất Phường 1, 3, 4, 5, 6, Hướng Thọ Phú và Bình Thạnh khu vực TP. Tân An cũ — nay thuộc Tây Ninh mở rộng) quy tụ toàn bộ các hồ bơi trọng điểm khu Tân An gồm Hồ bơi 175 có mái che toàn phần, Biển Đông và Hàng Giang.',
      notes: [
        { label: 'Hồ bơi trong địa bàn Tân An cũ', value: 'Hồ bơi 175 – Tỉnh đội Long An (175 Quốc lộ 62 — mái che kín toàn phần tránh nắng mưa), Hồ bơi Biển Đông (Nguyễn An Ninh) và Hàng Giang (Hướng Thọ Phú).' },
        { label: 'Lợi thế tập bất chấp thời tiết', value: 'Hồ bơi 175 có mái che toàn bộ giúp học sinh học buổi trưa hoặc mùa mưa không bị gián đoạn.' },
        { label: 'Đa dạng lựa chọn', value: 'Biển Đông nằm ngay trung tâm thuận tiện đi lại; Hàng Giang có khuôn viên sinh thái thoáng mát.' },
      ],
    },
    en: {
      advice:
        'Long An Ward unites central former Tan An City (now part of expanded Tay Ninh), hosting covered all-weather military-managed 175 Pool alongside central Bien Dong and Hang Giang pools.',
      notes: [
        { label: 'Local trio', value: '175 Long An Military Pool (175 QL62 — full-roof sun/rain cover), Bien Dong Pool (Nguyen An Ninh St.), and Hang Giang Eco Pool (Huong Tho Phu).' },
        { label: 'Sun & rain shelter', value: 'Pool 175’s full canopy keeps daytime and rainy-season swim classes running steadily.' },
        { label: 'Check ahead', value: 'Confirm opening hours and swim-cap rules at the QL62 gate.' },
      ],
    },
  },
  'hoc-boi-tay-ninh/tan-ninh': {
    vi: {
      advice:
        'Phường Tân Ninh (hợp nhất Phường 1, 2, 3, IV, Hiệp Ninh và Thái Bình) là khu lõi trung tâm TP. Tây Ninh cũ, nơi có hồ bơi bốn mùa nước ấm 5 sao duy nhất trong vùng tại Meliá Vinpearl cùng cụm công lập Thanh Thiếu Nhi và Mai Anh.',
      notes: [
        { label: 'Hồ bơi trong địa bàn', value: 'Hồ bơi Bốn Mùa Meliá Vinpearl (90 Lê Duẩn — nước ấm trong nhà), Hồ bơi TT Sinh hoạt Thanh Thiếu Nhi (đường 30/4 — mái che lưới cho bé) và Hồ bơi Mai Anh (140A Phạm Văn Xuyên).' },
        { label: 'Phù hợp từng ngân sách', value: 'Thanh Thiếu Nhi và Mai Anh có mức vé bình dân gần gũi; Meliá Vinpearl cung cấp trải nghiệm trong nhà 5 sao ngắm núi Bà Đen.' },
        { label: 'Kiểm tra vé khách ngoài', value: 'Tại Meliá Vinpearl cần hỏi lễ tân chính sách vé bơi lẻ và quy định HLV đi cùng.' },
      ],
    },
    en: {
      advice:
        'Tan Ninh Ward spans downtown former Tay Ninh City, featuring the city’s only 5-star indoor heated pool at Melia Vinpearl alongside public youth lanes and Mai Anh family pool.',
      notes: [
        { label: 'In-ward options', value: 'Melia Vinpearl 4-Season Pool (90 Le Duan — indoor heated), Tay Ninh Youth Center Pool (30/4 St.), and Mai Anh Pool (140A Pham Van Xuyen).' },
        { label: 'Budget & comfort range', value: 'Youth Center and Mai Anh serve budget neighborhood lessons; Vinpearl offers heated indoor comfort.' },
        { label: 'Check ahead', value: 'Confirm Vinpearl day-pass availability at the hotel desk before visiting.' },
      ],
    },
  },
  'hoc-boi-vinh-long/tra-vinh': {
    vi: {
      advice:
        'Phường Trà Vinh (hợp nhất Phường 1, 3 và 9 khu vực trung tâm Trà Vinh cũ — nay thuộc Vĩnh Long mở rộng) kết nối trong bán kính vài km tới cả Hồ bơi KDL Sinh Thái Huỳnh Kha (Phường 4 cũ) và Hồ bơi Nhà Thi Đấu gần Ao Bà Om.',
      notes: [
        { label: 'Cụm hồ tiêu biểu sát trung tâm', value: 'Hồ bơi KDL Sinh Thái Huỳnh Kha (đường Chu Văn An — lọc tuần hoàn kèm khu trò chơi trẻ em) và Hồ bơi Nhà Thi Đấu Trà Vinh (khu Ao Bà Om).' },
        { label: 'Di chuyển nội ô thuận lợi', value: 'Đường Chu Văn An và trục Nguyễn Đáng rộng rãi, đi từ trung tâm Phường Trà Vinh sang chỉ 5–10 phút.' },
        { label: 'Trọng tâm cho trẻ nhỏ', value: 'Khu vực nhiều sông rạch nên cho trẻ tập thuần thục đứng nước và nổi ngửa tại khu nông trước khi bơi cự ly dài.' },
      ],
    },
    en: {
      advice:
        'Tra Vinh Ward covers central former Tra Vinh City (now part of expanded Vinh Long), sitting 5–10 minutes from Huynh Kha Eco Pool and the Sports Arena Pool near Ao Ba Om.',
      notes: [
        { label: 'Nearest pools', value: 'Huynh Kha Eco-Tourism Pool (Chu Van An St. — kids water play + lap area) and Tra Vinh Sports Arena Pool (Ao Ba Om complex).' },
        { label: 'Short rides', value: 'Both complexes lie within 5–10 minutes via wide Chu Van An and Nguyen Dang boulevards.' },
        { label: 'Check ahead', value: 'Verify afternoon public swim hours and weekday class schedules at the gate.' },
      ],
    },
  },
  'hoc-boi-vinh-long/long-ho': {
    vi: {
      advice:
        'Xã Long Hồ (hợp nhất Thị trấn Long Hồ, Long An và Long Phước) nằm ngay cửa ngõ phía Nam TP. Vĩnh Long cũ dọc Quốc lộ 53 – Quốc lộ 57, có Công viên Nước Hoàng Hảo ngay sát địa bàn và cách hồ bơi có mái che Minh Anh chỉ khoảng 10 phút.',
      notes: [
        { label: 'Hồ bơi ngay gần nhất', value: 'Hồ bơi Công viên Nước Hoàng Hảo (71A QL57, Thanh Đức — cách TP. Vĩnh Long cũ ~2 km), Hồ bơi Minh Anh (3Y Nguyễn Văn Đáng — có mái che kiên cố) và Hồ bơi Cá Heo (160 Bờ Kinh).' },
        { label: 'Tránh nắng rát cho bé', value: 'Nếu học bơi đều vào giờ ban ngày nên chọn Hồ bơi Minh Anh nhờ hệ thống mái che kiên cố.' },
        { label: 'Di chuyển QL53 – QL57', value: 'Nút giao QL53 và QL57 kết nối trực tiếp vào khu Thanh Đức và Phường 8 rất dễ đi.' },
      ],
    },
    en: {
      advice:
        'Long Ho Commune borders southern Vinh Long along Highways 53 and 57, placing families minutes from Hoang Hao Water Park and fully roofed Minh Anh Pool.',
      notes: [
        { label: 'Closest pools', value: 'Hoang Hao Water Park Pool (71A QL57, Thanh Duc), roofed Minh Anh Pool (3Y Nguyen Van Dang), and Ca Heo Pool (160 Bo Kinh).' },
        { label: 'Shade tip', value: 'Pick Minh Anh Pool’s solid roofed enclosure if scheduling mid-morning or afternoon beginner classes.' },
        { label: 'Check ahead', value: 'Confirm weekend water-park crowd hours vs quiet weekday coaching slots.' },
      ],
    },
  },
  'hoc-boi-an-giang/rach-gia': {
    vi: {
      advice:
        'Phường Rạch Giá (gộp Vĩnh Quang, Vĩnh Thanh, Vĩnh Thanh Vân, Vĩnh Lạc và khu trung tâm Rạch Giá cũ — nay thuộc An Giang mở rộng) sở hữu cụm hồ bơi sầm uất từ hồ KĐT lấn biển Phú Cường đến bể có mái che trong TTTM Go!.',
      notes: [
        { label: 'Cụm hồ ngay tại Rạch Giá', value: 'Hồ bơi Phú Cường Park (01 Nguyễn Thanh Nhàn, KĐT Lấn Biển), Bể bơi TTTM Go! Rạch Giá (đường 3/2 — có mái che) và Hồ bơi Khách sạn Sài Gòn Rạch Giá (844 Nguyễn Trung Trực).' },
        { label: 'Lựa chọn theo nhu cầu', value: 'Go! Rạch Giá tiện cho gia đình kết hợp mua sắm và tránh nắng; Phú Cường Park rộng thoáng chuẩn khu đô thị; KS Sài Gòn yên tĩnh cho người lớn.' },
        { label: 'Gió biển buổi chiều', value: 'Khu lấn biển gió khá mạnh vào cuối chiều, trẻ nhỏ mới tập cần mang khăn choàng giữ ấm sau khi lên bờ.' },
      ],
    },
    en: {
      advice:
        'Rach Gia Ward anchors coastal former Kien Giang (now part of expanded An Giang), blending seaside urban pools at Phu Cuong Park with a shaded mall pool inside Go! Rach Gia.',
      notes: [
        { label: 'Main options', value: 'Phu Cuong Park Pool (1 Nguyen Thanh Nhan, seafront urban zone), Go! Rach Gia Mall Pool (3/2 St. — shaded), and Saigon Rach Gia Hotel (844 Nguyen Trung Truc).' },
        { label: 'Practical picks', value: 'Go! Mall suits shaded family classes while Saigon Hotel offers quiet 1-on-1 adult practice.' },
        { label: 'Check ahead', value: 'Verify non-guest passes at Saigon Rach Gia reception and evening wind conditions at Phu Cuong.' },
      ],
    },
  },
  'hoc-boi-ca-mau/an-xuyen': {
    vi: {
      advice:
        'Phường An Xuyên (hợp nhất Phường 1, Phường 2, Phường 9 và Tân Xuyên) là toàn bộ khu trung tâm TP. Cà Mau cũ, quy tụ đầy đủ các hồ bơi trọng điểm của đất Mũi từ Nhà Thiếu Nhi Cà Mau đến hai bể khách sạn 4–5 sao trên đường Phan Ngọc Hiển.',
      notes: [
        { label: 'Các hồ trong trung tâm', value: 'Hồ bơi Thanh Thế – Nhà Thiếu Nhi Cà Mau (Lê Duẩn — có mái che lưới), KS Mường Thanh Luxury (Phan Ngọc Hiển, P.9 cũ), KS Phú Cường (30 Phan Ngọc Hiển) và Hồ bơi Bạch Đằng (P.7 cũ).' },
        { label: 'Phổ thông vs kèm riêng', value: 'Nhà Thiếu Nhi là địa chỉ truyền thống học phí bình dân cho thiếu nhi; Phú Cường và Mường Thanh phù hợp kèm 1-1 riêng tư.' },
        { label: 'Trọng tâm bơi sinh tồn', value: 'Mạng lưới kênh rạch Cà Mau chằng chịt, phụ huynh nên cho trẻ luyện kỹ năng đứng nước ít nhất 2 phút.' },
      ],
    },
    en: {
      advice:
        'An Xuyen Ward consolidates downtown Ca Mau City (former Wards 1, 2, and 9), hosting the Children’s House municipal learn-to-swim hub alongside two modern hotel pools on Phan Ngoc Hien.',
      notes: [
        { label: 'Downtown venues', value: 'Thanh The Children’s House Pool (Le Duan — shaded net cover), Muong Thanh Luxury Ca Mau, Phu Cuong Hotel (30 Phan Ngoc Hien), and Bach Dang Pool.' },
        { label: 'Choosing a pool', value: 'Thanh The is ideal for budget youth courses; hotel pools offer quieter 1-on-1 adult instruction.' },
        { label: 'Check ahead', value: 'Confirm hotel day passes at Phu Cuong or Muong Thanh front desks.' },
      ],
    },
  },
  'hoc-boi-ca-mau/bac-lieu': {
    vi: {
      advice:
        'Phường Bạc Liêu mới (hợp nhất Phường 1, 2, 3, 7 và 8 khu vực TP. Bạc Liêu cũ — nay thuộc Cà Mau mở rộng) có hai điểm bơi lội trung tâm ngay trên trục Lê Duẩn và Điện Biên Phủ là ĐH Bạc Liêu và Khách sạn Công Tử Bạc Liêu.',
      notes: [
        { label: 'Hồ bơi tại Bạc Liêu cũ', value: 'Hồ bơi Trường Đại học Bạc Liêu (đường Lê Duẩn — có mái che, mở lớp hè cho học sinh) và Hồ bơi Tầng 5 Khách sạn Công Tử Bạc Liêu (13 Điện Biên Phủ — view sông Bạc Liêu).' },
        { label: 'Phân biệt đối tượng phục vụ', value: 'ĐH Bạc Liêu phù hợp cho học sinh – sinh viên tập bơi phổ cập; bể tầng 5 KS Công Tử hợp người lớn tập nhẹ hoặc khách lưu trú.' },
        { label: 'Xác nhận giờ nhận khách ngoài', value: 'Kiểm tra trước lịch nghỉ hè của ĐH Bạc Liêu và chính sách vé ngày tại quầy lễ tân khách sạn.' },
      ],
    },
    en: {
      advice:
        'Bac Lieu Ward unites central former Bac Lieu City (now part of expanded Ca Mau), offering a shaded campus pool at Bac Lieu University and a 5th-floor hotel pool on Dien Bien Phu St.',
      notes: [
        { label: 'Central venues', value: 'Bac Lieu University Pool (Le Duan — roofed, active in summer youth courses) and Cong Tu Bac Lieu Hotel (5th fl., 13 Dien Bien Phu).' },
        { label: 'Access split', value: 'Check university summer schedule openings for non-students and hotel day-pass policies at reception.' },
        { label: 'Safety focus', value: 'Reinforce basic floating and breaststroke endurance for local students.' },
      ],
    },
  },
  'hoc-boi-quang-binh/nam-dong-ha': {
    vi: {
      advice:
        'Phường Nam Đông Hà (gộp Phường 2, 5, Đông Lễ và Đông Lương thuộc TP. Đông Hà cũ) sở hữu Bể bơi Hạnh Nguyên ngay KĐT Nam Đông Hà và kết nối chỉ vài phút lên bể bốn mùa vách kính Vincom Plaza Đông Hà.',
      notes: [
        { label: 'Bể bơi tại chỗ & gần nhất', value: 'Bể bơi Hạnh Nguyên (KĐT Nam Đông Hà — có mái che mát cho thiếu nhi) và cụm Bể Bốn Mùa Vincom Plaza Đông Hà / KS Mường Thanh Grand trên đường Lê Duẩn – Lê Lợi.' },
        { label: 'Lựa chọn theo mùa', value: 'Hạnh Nguyên sôi động các lớp phổ cập mùa hè; mùa lạnh gió Lào nên sang bể nước ấm Vincom Plaza.' },
        { label: 'Đi lại QL1A thuận tiện', value: 'Từ trục Lê Duẩn – QL9 rẽ vào KĐT Nam Đông Hà rất thoáng, dễ đưa đón trẻ buổi chiều.' },
      ],
    },
    en: {
      advice:
        'Nam Dong Ha Ward (covering southern former Dong Ha City around Nam Dong Ha Urban Area) combines Hanh Nguyen’s shaded community pool with quick access north to Vincom Plaza’s 4-season pool.',
      notes: [
        { label: 'Main pools', value: 'Hanh Nguyen Pool (Nam Dong Ha — shaded summer kids classes) and Vincom Plaza 4-Season Pool minutes north.' },
        { label: 'Cool-season backup', value: 'Switch to Vincom Plaza’s indoor heated lanes during chilly winter winds.' },
        { label: 'Check ahead', value: 'Confirm afternoon beginner slots at Hanh Nguyen before heading over.' },
      ],
    },
  },
  'hoc-boi-ha-noi/bat-trang': {
    vi: {
      advice:
        'Xã Bát Tràng mới (gồm phần Bát Tràng, Kim Đức, Cự Khối, Thạch Bàn và Đa Tốn) sở hữu ngay Bể bơi Bốn Mùa Sinh Thái Bát Tràng tại thôn 1 làng cổ và nằm sát cụm đại đô thị Vinhomes Ocean Park.',
      notes: [
        { label: 'Các bể gần nhất', value: 'Bể Bốn Mùa Sinh Thái Bát Tràng (Thôn 1 Làng cổ — trong nhà nước ấm), Aqua-Tots Gia Lâm (Ocean Park) và Bể mái kính Sapphire 2.' },
        { label: 'Tập luyện ven sông Hồng', value: 'Bể trong nhà tại Bát Tràng giúp tránh gió rét từ bãi bồi sông Hồng vào mùa đông.' },
        { label: 'Gợi ý kết hợp', value: 'Cuối tuần dễ kết hợp tham quan làng gốm và cho trẻ học bơi theo khung giờ sáng.' },
      ],
    },
    en: {
      advice:
        'Bat Trang Commune (incorporating the ceramic village alongside adjacent parts of Cu Khoi, Thach Ban, and Da Ton) links an indoor heated village pool with neighboring Vinhomes Ocean Park.',
      notes: [
        { label: 'Local options', value: 'Bat Trang Eco 4-Season Pool (Hamlet 1 — indoor heated), Aqua-Tots Gia Lam (Ocean Park), and Sapphire 2.' },
        { label: 'Winter protection', value: 'Enclosed heated water shields swimmers from cool Red River breezes.' },
        { label: 'Check ahead', value: 'Verify village-pool weekend opening hours ahead of arrival.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/tuan-chau': {
    vi: {
      advice:
        'Phường Tuần Châu mới (gộp Đại Yên, Tuần Châu và Hà Khẩu) sở hữu Nhà thi đấu Thể thao Dưới nước chuẩn Olympic tại Khu Liên hợp Thể thao Quảng Ninh và cụm bể bơi ven vịnh khu vực Bến Du Thuyền Tuần Châu.',
      notes: [
        { label: 'Cụm bể quy chuẩn tại phường', value: 'Nhà thi đấu Thể thao Dưới nước – Khu Liên hợp Thể thao Quảng Ninh (phường Đại Yên cũ — chuẩn SEA Games trong nhà) và Bể bơi Bến Du Thuyền Tuần Châu.' },
        { label: 'Tập kỹ thuật & thể lực', value: 'Cụm thể thao Đại Yên có cơ sở vật chất thi đấu 50m trong nhà hiếm có tại miền Bắc.' },
        { label: 'Lưu ý di chuyển QL18', value: 'Kiểm tra lịch giải đấu quốc gia/tỉnh tại Đại Yên trước khi đến tìm lớp hoặc bơi tự do.' },
      ],
    },
    en: {
      advice:
        'Tuan Chau Ward (uniting Dai Yen, Tuan Chau Island, and Ha Khau along Ha Long Bay) hosts the SEA Games-grade Quang Ninh Aquatics Arena alongside bayfront resort pools.',
      notes: [
        { label: 'Flagship venues', value: 'Quang Ninh Aquatics Arena (Dai Yen — Olympic indoor 50m) and Tuan Chau Marina Pool.' },
        { label: 'High-standard lanes', value: 'Dai Yen’s national-grade indoor complex suits serious lap swimmers and structured youth training.' },
        { label: 'Check ahead', value: 'Confirm public admission schedules around regional swim meets at Dai Yen.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/van-don': {
    vi: {
      advice:
        'Đặc khu Vân Đồn (hợp nhất Thị trấn Cái Rồng cùng các xã đảo và ven biển) nổi bật với bể bơi tràn viền tại KĐT Sonasea Vân Đồn Harbor City, bên cạnh nhu cầu phổ cập bơi sinh tồn vùng vịnh Bái Tử Long cho học sinh.',
      notes: [
        { label: 'Hồ bơi tại Vân Đồn', value: 'Bể bơi Sonasea Vân Đồn Harbor City (ngoài trời view vịnh Bái Tử Long); cần đối chiếu điều kiện tiếp nhận khách ngoài tại lễ tân khu nghỉ dưỡng.' },
        { label: 'Lựa chọn bể bốn mùa gần nhất', value: 'Nếu cần bể bốn mùa nước ấm mùa lạnh có thể qua khu vực Hòn Gai / Cẩm Phả.' },
        { label: 'Kỹ năng thiết yếu vùng đảo', value: 'Học sinh các xã đảo cần chú trọng đứng nước tối thiểu 3 phút, thả nổi ngửa và mặc áo phao đúng cách khi đi tàu đò.' },
      ],
    },
    en: {
      advice:
        'Van Don Special Zone (uniting Cai Rong Town and outer islands of Bai Tu Long Bay) features resort lap swimming at Sonasea Harbor City alongside coastal water-safety instruction.',
      notes: [
        { label: 'Listed venue', value: 'Sonasea Van Don Harbor City Pool (seaside infinity layout); verify non-guest day passes at reception.' },
        { label: 'Heated winter backup', value: 'Head inland to Cam Pha Thermal Pool or Hon Gai indoor pools during chilly winter months.' },
        { label: 'Island safety', value: 'Prioritize sustained treading water and back-floating for boat-commuting youth.' },
      ],
    },
  },
  'hoc-boi-phu-tho/phuc-yen': {
    vi: {
      advice:
        'Phường Phúc Yên (hợp nhất Hùng Vương, Hai Bà Trưng, Phúc Thắng và Tiền Châu) nằm ngay cửa ngõ Tây Bắc Hà Nội cạnh hồ Đại Lải, thuận tiện kết nối cả về Vĩnh Yên (Fami Fitness, Tỉnh Đội) lẫn khu vực Mê Linh Plaza.',
      notes: [
        { label: 'Hướng bể gần từ Phúc Yên', value: 'Bể Bốn Mùa Mê Linh Plaza (TTTM Mê Linh — cách ~10–15 phút về hướng Hà Nội) hoặc cụm Vĩnh Yên (Fami Fitness & Tỉnh Đội Vĩnh Phúc).' },
        { label: 'Tập quanh năm', value: 'Mê Linh Plaza và Fami Fitness đều có hệ thống nước ấm trong nhà qua mùa đông.' },
        { label: 'Lưu ý vùng hồ Đại Lải', value: 'Không cho trẻ tập bơi tự phát ngoài mặt hồ Đại Lải sâu và nhiều bùn dốc; ưu tiên bể lọc tiêu chuẩn.' },
      ],
    },
    en: {
      advice:
        'Phuc Yen Ward sits along Highway 2 between Hanoi’s northern gateway and Vinh Yen, putting indoor heated pools at Me Linh Plaza and Vinh Yen within a 15-minute commute.',
      notes: [
        { label: 'Nearest indoor pools', value: 'Me Linh Plaza 4-Season Pool (~15 mins south) and Fami Fitness / Tinh Doi pools in Vinh Yen (~15 mins west).' },
        { label: 'Open-water warning', value: 'Avoid unsupervised swimming in Dai Lai Lake; train beginners exclusively in regulated pools.' },
        { label: 'Check ahead', value: 'Confirm weekend day passes and coach access at Me Linh Plaza.' },
      ],
    },
  },
  'hoc-boi-phu-tho/vinh-phuc': {
    vi: {
      advice:
        'Phường Vĩnh Phúc mới (gộp Định Trung, Liên Bảo, Khai Quang và Ngô Quyền — nay thuộc Phú Thọ mở rộng) nằm liền kề trục Nguyễn Chí Thanh – Lam Sơn của trung tâm Vĩnh Yên cũ, sát bên bể bốn mùa Fami Fitness và Hồ bơi Tỉnh Đội.',
      notes: [
        { label: 'Bể sát trung tâm', value: 'Bể Bốn Mùa Fami Fitness & Yoga (32A Nguyễn Chí Thanh — khử trùng ozone nước ấm) và Hồ bơi Tỉnh Đội Vĩnh Phúc (đường Lam Sơn — có mái che).' },
        { label: 'Thuận tiện cho KCN Khai Quang', value: 'Người đi làm tại KCN Khai Quang chỉ mất 5–10 phút để ghé bơi buổi sáng hoặc sau 17:30.' },
        { label: 'Lựa chọn sạch clo cho bé', value: 'Fami Fitness dùng công nghệ ozone dịu nhẹ mắt và da trẻ nhỏ.' },
      ],
    },
    en: {
      advice:
        'Vinh Phuc Ward covers Khai Quang, Lien Bao, and Ngo Quyen in central former Vinh Yen City, placing residents minutes from Fami Fitness’s ozone-heated pool and Tinh Doi Pool.',
      notes: [
        { label: 'Nearby venues', value: 'Fami Fitness 4-Season Pool (32A Nguyen Chi Thanh — ozone heated) and Tinh Doi Pool (Lam Son — roofed).' },
        { label: 'Industrial-park convenience', value: 'A 5–10 minute commute from Khai Quang Industrial Park for post-work laps.' },
        { label: 'Check ahead', value: 'Verify family locker availability and class schedules at Fami reception.' },
      ],
    },
  },
  'hoc-boi-ninh-binh/hoa-lu': {
    vi: {
      advice:
        'Phường Hoa Lư (hợp nhất Ninh Mỹ, Ninh Khánh, Đông Thành và Tân Thành) là lõi trung tâm đô thị Ninh Bình cũ, quy tụ cả hai bể bơi bốn mùa hàng đầu tỉnh là Lavender Ninh Bình và Trung tâm Thể thao Mai Thế Hệ.',
      notes: [
        { label: 'Bể bốn mùa ngay trong phường', value: 'Bể Bốn Mùa Lavender Ninh Bình (đường Trịnh Tú, Ninh Khánh — mái che kín, xông hơi Jacuzzi) và Bể TT Thể thao Mai Thế Hệ (142 Nam Thành — lọc muối biển).' },
        { label: 'Lựa chọn muối biển an toàn cho trẻ', value: 'Mai Thế Hệ sử dụng điện phân muối biển êm dịu da mắt; Lavender có nước ấm và sục thư giãn.' },
        { label: 'Đường phố rộng thoáng', value: 'Trục Trịnh Tú – Trần Hưng Đạo – Nam Thành dễ gửi xe ô tô và xe máy.' },
      ],
    },
    en: {
      advice:
        'Hoa Lu Ward unites central Ninh Binh City (Ninh Khanh to Dong Thanh), featuring both flagship indoor heated facilities: Lavender 4-Season Pool and saltwater Mai The He Sports Center.',
      notes: [
        { label: 'In-ward options', value: 'Lavender 4-Season Pool (Trinh Tu — indoor heated + Jacuzzi) and Mai The He Pool (142 Nam Thanh — saltwater indoor).' },
        { label: 'Gentle water choice', value: 'Mai The He’s salt filtration is gentle for kids learning breath control.' },
        { label: 'Check ahead', value: 'Confirm evening lap hours and weekend beginner groups at each reception desk.' },
      ],
    },
  },
  'hoc-boi-ninh-binh/nam-dinh': {
    vi: {
      advice:
        'Phường Nam Định mới (hợp nhất Quang Trung, Vị Xuyên, Lộc Vượng và Cửa Bắc — nay thuộc Ninh Bình mở rộng) sở hữu bể bơi muối khoáng nước ấm tầng 6 Nam Định Tower ngay Điện Biên và bể sinh thái Lộc Vượng quy mô 2.000m².',
      notes: [
        { label: 'Bể bơi trọng điểm trong phường', value: 'Bể Muối Khoáng Roman – Nam Định Tower (Tầng 6 số 91 Điện Biên — nước ấm điện phân muối) và Bể Khu sinh thái Lộc Vượng (107 Trần Thị Dung — 2.000m² ngoài trời).' },
        { label: 'Phù hợp theo mùa', value: 'Roman Nam Định Tower duy trì nước ấm kín gió suốt mùa lạnh; Lộc Vượng rộng thoáng phục vụ đông học sinh dịp hè.' },
        { label: 'Lưu ý gửi xe trung tâm', value: 'Gửi xe hầm Nam Định Tower tiện lợi nếu đi học vào những ngày mưa phùn gió bấc.' },
      ],
    },
    en: {
      advice:
        'Nam Dinh Ward anchors downtown former Nam Dinh City (now under expanded Ninh Binh), pairing the indoor heated saltwater Roman Pool at Nam Dinh Tower with the 2,000m² Loc Vuong pool.',
      notes: [
        { label: 'Top pools', value: 'Roman Saltwater Pool (6th fl., 91 Dien Bien — heated indoor) and Loc Vuong Eco Pool (107 Tran Thi Dung — 2,000m² outdoor).' },
        { label: 'All-season split', value: 'Train indoors at Nam Dinh Tower through cool winter drizzle and use Loc Vuong in summer.' },
        { label: 'Check ahead', value: 'Verify guest drop-in rates at the 6th-floor Roman desk.' },
      ],
    },
  },
  'hoc-boi-ninh-binh/tam-diep': {
    vi: {
      advice:
        'Phường Tam Điệp (hợp nhất Bắc Sơn, Tây Sơn và Quang Sơn) có đủ cả bể tiêu chuẩn thi đấu 50m x 25m Sắc Màu Tam Điệp lẫn bể sân vườn nước giếng lọc sạch tại Dong Giao Garden.',
      notes: [
        { label: 'Các bể trong phường', value: 'Bể Tiêu chuẩn Thi đấu Sắc Màu Tam Điệp (Tổ 1 Tây Sơn — 50m x 25m có mái che khán đài) và Bể Dong Giao Garden (Ngõ 110 Núi Vàng, Trung Sơn cũ).' },
        { label: 'Tập thể lực vs gia đình', value: 'Sắc Màu phù hợp rèn bơi sải cự ly 50m và lớp chuyên môn; Dong Giao Garden không gian sân vườn nhẹ nhàng cho trẻ nhỏ.' },
        { label: 'Lưu ý mùa lạnh', value: 'Kiểm tra lịch mở cửa mùa thu đông vì hai cơ sở chủ yếu mang tính ngoài trời/bán mái che.' },
      ],
    },
    en: {
      advice:
        'Tam Diep Ward unites central Tam Diep neighborhoods, featuring the 50m x 25m Sac Mau competition pool alongside the family-oriented Dong Giao Garden Pool.',
      notes: [
        { label: 'Local options', value: 'Sac Mau Competition Pool (Tay Son — 50m lanes) and Dong Giao Garden Pool (110 Nui Vang).' },
        { label: 'Choosing by goal', value: 'Sac Mau fits 50m freestyle training while Dong Giao offers shaded garden grounds for kids.' },
        { label: 'Seasonal note', value: 'Confirm outdoor operating months once northern autumn temperatures drop.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/bim-son': {
    vi: {
      advice:
        'Phường Bỉm Sơn (hợp nhất Đông Sơn, Lam Sơn, Ba Đình và Hà Vinh) nằm dọc Quốc lộ 1A cửa ngõ Bắc Thanh Hóa, nổi bật với Tổ hợp Bể bơi Trường Thành 25m phân làn và bể phổ cập công lập đường Trần Phú.',
      notes: [
        { label: 'Bể bơi tại Bỉm Sơn', value: 'Bể bơi Trường Thành Complex (33 Lê Lợi, Đông Sơn — ~1.000m² có bể 25m & bể vầy trẻ em) và Bể TT VHTT & Truyền thông Bỉm Sơn (Trần Phú, Ba Đình).' },
        { label: 'Phục vụ gia đình & học sinh', value: 'Trường Thành có phân khu nông riêng cho trẻ tập đứng và khu 25m cho người lớn rèn sức bền.' },
        { label: 'Giao thông trục Lê Lợi – QL1A', value: 'Đường Lê Lợi ngay trung tâm thị xã cũ giúp phụ huynh từ Hà Trung sang học bơi rất gần.' },
      ],
    },
    en: {
      advice:
        'Bim Son Ward anchors northern Thanh Hoa along Highway 1A, featuring Truong Thanh Complex’s 1,000m² 25m training and kids pools alongside the municipal public center.',
      notes: [
        { label: 'Main pools', value: 'Truong Thanh Complex (33 Le Loi — 25m lap lanes + separate wading pool) and Bim Son Culture & Sports Pool (Tran Phu).' },
        { label: 'Family convenience', value: 'Truong Thanh separates shallow toddler areas from 25m fitness lanes.' },
        { label: 'Check ahead', value: 'Verify afternoon public lap hours and summer course dates.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/sam-son': {
    vi: {
      advice:
        'Phường Sầm Sơn (hợp nhất Bắc Sơn, Quảng Tiến, Quảng Cư và Trung Sơn) là đô thị biển nổi tiếng, sở hữu quần thể bể bơi FLC Sầm Sơn với bể nước mặn 5.100m² và bể bốn mùa nước nóng trong nhà tại Grand Hotel.',
      notes: [
        { label: 'Cụm bể trong phường', value: 'Hệ thống Bể bơi Quần thể FLC Sầm Sơn (đường Hồ Xuân Hương — có bể nước mặn lớn và bể bốn mùa nước nóng trong nhà Grand Hotel) và Bể KS Dragon Sea (43 Hồ Xuân Hương).' },
        { label: 'Học bơi trước khi ra biển Sầm Sơn', value: 'Sóng biển Sầm Sơn tương đối mạnh; trẻ nhỏ nên hoàn thành kỹ năng nổi và thở nước trong bể trước khi tắm biển.' },
        { label: 'Xác nhận vé khách ngoài', value: 'Hỏi trước lễ tân FLC Grand Hotel hoặc Dragon Sea về gói vé bơi ngày cho người không lưu trú.' },
      ],
    },
    en: {
      advice:
        'Sam Son Ward covers the beachfront strip along Ho Xuan Huong Blvd, pairing FLC Sam Son’s expansive saltwater and indoor heated Grand Hotel pools with Dragon Sea Hotel.',
      notes: [
        { label: 'Coastal venues', value: 'FLC Sam Son Resort Pools (saltwater complex + Grand Hotel heated indoor) and Dragon Sea Hotel Pool (43 Ho Xuan Huong).' },
        { label: 'Surf safety reminder', value: 'Sam Son surf can have strong undertows—teach kids survival floating in pools before ocean play.' },
        { label: 'Check ahead', value: 'Confirm non-guest day passes at hotel front desks, especially on summer weekends.' },
      ],
    },
  },
  'hoc-boi-ha-tinh/thanh-sen': {
    vi: {
      advice:
        'Phường Thành Sen (hợp nhất Bắc Hà, Thạch Quý, Tân Giang, Thạch Hưng — vùng trung tâm TP. Hà Tĩnh cũ) kết nối trực tiếp tới Tổ hợp Hào Quang Hà Tĩnh có mái lưới che mát, bể 50m công lập và bể bốn mùa 5 sao Meliá Vinpearl.',
      notes: [
        { label: 'Cụm bể tại trung tâm Hà Tĩnh', value: 'Tổ hợp Hào Quang (01 Nam Ngạn — 3 bể 0,5m/0,85m/1,45m có mái lưới), Bể 50m TT HL&TĐ TDTT (Ngõ 5 Nguyễn Biểu), Công Đoàn (Nguyễn Tất Thành) và Bể bốn mùa Meliá Vinpearl (Hàm Nghi).' },
        { label: 'Phân cấp độ sâu rõ rệt cho bé', value: 'Hào Quang thiết kế 3 mực nước tách biệt 0,5m cho mầm non, 0,85m cho học sinh và 1,45m cho người lớn.' },
        { label: 'Học mùa đông Hà Tĩnh', value: 'Mùa lạnh miền Trung nên ưu tiên bể bốn mùa Meliá Vinpearl có gia nhiệt tự động.' },
      ],
    },
    en: {
      advice:
        'Thanh Sen Ward anchors downtown Ha Tinh City, linking the 3-depth Hao Quang complex and 50m provincial pool with Ha Tinh’s only indoor heated 5-star hotel pool at Melia Vinpearl.',
      notes: [
        { label: 'City pools', value: 'Hao Quang Complex (01 Nam Ngan — 0.5m/0.85m/1.45m shaded basins), Provincial 50m Pool (Nguyen Bieu), and Melia Vinpearl 4-Season Pool.' },
        { label: 'Kids progression', value: 'Hao Quang’s dedicated 0.85m student basin is well suited for elementary breaststroke drills.' },
        { label: 'Check ahead', value: 'Confirm Melia Vinpearl guest-pass pricing if booking off-season indoor swim lessons.' },
      ],
    },
  },
  'hoc-boi-ha-tinh/song-tri': {
    vi: {
      advice:
        'Phường Sông Trí (hợp nhất Hưng Trí, Kỳ Trinh, Kỳ Châu và Kỳ Lợi khu vực TX. Kỳ Anh cũ) nằm sát Khu kinh tế Vũng Áng, có đủ cả bể khách sạn Mường Thanh Grand Kỳ Anh lẫn bể mái lưới phổ cập tại trung tâm Hưng Trí.',
      notes: [
        { label: 'Bể bơi ngay trong phường', value: 'Bể bơi Khách sạn Mường Thanh Grand Hà Tĩnh (Kỳ Trinh, KKT Vũng Áng) và Bể bơi Trung tâm VHTT & TT Thị xã Kỳ Anh (đường Lê Đại Hành, Hưng Trí — có mái che lưới).' },
        { label: 'Phục vụ chuyên gia & học sinh', value: 'Cụm Kỳ Anh thường tổ chức các chương trình dạy bơi phòng chống đuối nước cho học sinh vùng ven biển Vũng Áng.' },
        { label: 'Kiểm tra lịch mở cửa', value: 'Hỏi lễ tân Mường Thanh về vé bơi cho khách ngoài và lịch lớp phổ cập hè tại đường Lê Đại Hành.' },
      ],
    },
    en: {
      advice:
        'Song Tri Ward spans the Vung Ang industrial corridor in southern Ha Tinh (Hung Tri to Ky Trinh), combining Muong Thanh Grand Hotel Pool with the shaded municipal pool on Le Dai Hanh.',
      notes: [
        { label: 'Local venues', value: 'Muong Thanh Grand Ha Tinh Pool (Vung Ang Economic Zone) and Ky Anh Sports Center Pool (Le Dai Hanh — mesh sun cover).' },
        { label: 'Coastal safety', value: 'Local municipal pools run subsidized youth water-safety programs every summer.' },
        { label: 'Check ahead', value: 'Confirm non-guest hotel swim hours at Muong Thanh reception.' },
      ],
    },
  },
  'hoc-boi-hung-yen/yen-my': {
    vi: {
      advice:
        'Xã Yên Mỹ mới (gộp Thị trấn Yên Mỹ, Tân Lập, Trung Hòa và Tân Minh) nằm gần trục QL39A – KCN Thăng Long II, tập trung các bể bơi dịch vụ đông đúc như Minh Hoàng Yên Mỹ và Aqua Water Park.',
      notes: [
        { label: 'Cụm bể tại Yên Mỹ', value: 'Bể bơi Minh Hoàng Yên Mỹ (mái che một phần), Aqua Water Park Yên Mỹ (ngã 5 vòng xuyến cạnh sân bóng TPG) và Bể Thể thao Minh Hoàng (Liêu Trung, Liêu Xá gần KCN Thăng Long II).' },
        { label: 'Lựa chọn cho trẻ nhỏ', value: 'Aqua Water Park có cầu trượt vui nhộn, trong khi Minh Hoàng phù hợp tập kỹ thuật bơi ếch – bơi sải đều đặn.' },
        { label: 'Khung giờ đỡ nắng', value: 'Chọn buổi sáng 06:00–08:00 hoặc sau 16:30 để tránh nắng hè đồng bằng Bắc Bộ.' },
      ],
    },
    en: {
      advice:
        'Yen My Commune anchors central Hung Yen near Highway 39A and Thang Long II Industrial Park, served by Minh Hoang pools and Aqua Water Park.',
      notes: [
        { label: 'Local options', value: 'Minh Hoang Yen My Pool (partial shade), Aqua Water Park Yen My (TPG Football Field roundabout), and Minh Hoang Sports Pool (Lieu Xa).' },
        { label: 'Seasonal fit', value: 'These outdoor/semi-shaded venues run full schedules during warm months from April through October.' },
        { label: 'Check ahead', value: 'Verify weekend youth class timings and weekday evening lap hours.' },
      ],
    },
  },
  'hoc-boi-da-nang/cam-le': {
    vi: {
      advice:
        'Phường Cẩm Lệ (hợp nhất Hòa Thọ Tây, Hòa Thọ Đông và Khuê Trung) nằm dọc trục Cách Mạng Tháng 8, kết nối trong vài phút tới Hồ bơi Quận Cẩm Lệ, cụm Hòa Xuân (Caribe, BV Y học Cổ truyền) và cụm Hải Châu lân cận.',
      notes: [
        { label: 'Các bể quanh trục CMT8 – Hòa Xuân', value: 'Hồ bơi Trung tâm Thể thao Quận Cẩm Lệ (đường CMT8 — 25m nhiều làn), Hồ bơi Caribe Hòa Xuân (có cầu trượt) và Hồ bơi trong nhà BV Y học Cổ truyền (Đinh Gia Trinh).' },
        { label: 'Chọn nơi cho người mới nhát nước', value: 'Bể trong nhà BV Y học Cổ truyền yên tĩnh kín gió, trong khi TT Thể thao Cẩm Lệ phù hợp kèm 1-1 nâng cao kỹ thuật.' },
        { label: 'Đi lại qua cầu Cẩm Lệ', value: 'Từ Khuê Trung qua cầu Cẩm Lệ hoặc Nguyễn Tri Phương sang Hòa Xuân mất chưa tới 10 phút.' },
      ],
    },
    en: {
      advice:
        'Cam Le Ward (combining Khue Trung and Hoa Tho along Cach Mang Thang 8) sits minutes from the District Sports Pool and neighboring covered and family pools in Hoa Xuan.',
      notes: [
        { label: 'Closest pools', value: 'Cam Le District Sports Pool (CMT8 St. — 25m lanes), Caribe Hoa Xuan Pool (kids slides), and Traditional Medicine Hospital Indoor Pool.' },
        { label: 'Quiet vs family', value: 'The indoor hospital pool stays calm for nervous beginners while Caribe entertains younger children.' },
        { label: 'Check ahead', value: 'Verify public walk-in slots at the Traditional Medicine Hospital desk.' },
      ],
    },
  },
  'hoc-boi-da-nang/hoa-cuong': {
    vi: {
      advice:
        'Phường Hòa Cường (hợp nhất Bình Thuận, Hòa Thuận Tây, Hòa Cường Bắc và Hòa Cường Nam) là khu vực thể thao trọng điểm phía Nam Hải Châu với Bể Bốn Mùa 30/4 nước ấm, Bể 50m Quân khu 5 và Bể Thành tích cao đường 2/9.',
      notes: [
        { label: 'Tổ hợp bể trong phường', value: 'Bể Bốn Mùa 30/4 (39 đường 30/4 — trong nhà nước ấm quanh năm), Bể Quân khu 5 (7 Duy Tân — 50m ngoài trời) và Bể Thành tích cao (đường 2/9).' },
        { label: 'Linh hoạt thời tiết Đà Nẵng', value: 'Mùa hè có thể chọn làn 50m Quân khu 5; mùa mưa gió từ tháng 10 chuyển sang Bể Bốn Mùa 30/4 có gia nhiệt.' },
        { label: 'Tiện gửi xe khu trung tâm', value: 'Đường Duy Tân – 30/4 – 2/9 rộng thoáng, thuận lợi cho cả phụ huynh đưa đón bằng ô tô.' },
      ],
    },
    en: {
      advice:
        'Hoa Cuong Ward concentrates Da Nang’s core athletic facilities around 30/4 St. and Duy Tan, spanning a year-round heated indoor pool, 50m Military Zone 5, and the 2/9 High-Performance center.',
      notes: [
        { label: 'Core venues', value: '30/4 4-Season Pool (39 30/4 St. — indoor heated), Military Zone 5 Pool (7 Duy Tan — 50m), and High-Performance Pool (2/9 St.).' },
        { label: 'Monsoon readiness', value: '30/4 Pool maintains heated indoor training throughout Da Nang’s rainy autumn.' },
        { label: 'Check ahead', value: 'Confirm public hours at the Military Zone 5 and 2/9 complexes.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/bac-nha-trang': {
    vi: {
      advice:
        'Phường Bắc Nha Trang (gộp Vĩnh Hòa, Vĩnh Hải, Vĩnh Phước và Vĩnh Thọ) nằm dọc bờ biển phía Bắc cầu Trần Phú, có hồ bơi sát biển đường Bãi Dương (Sông Đà Nha Trang), khu MH Sport Vĩnh Hải và hồ tầng cao Mường Thanh Viễn Triều.',
      notes: [
        { label: 'Các bể trong phường', value: 'Hồ bơi Tòa nhà Sông Đà Nha Trang (Số 6 Bãi Dương — ngoài trời sát biển mở tự do), MH Sport Nha Trang (Vĩnh Hải — dạy bơi sinh tồn từ 5 tuổi) và Mường Thanh Luxury Viễn Triều (Phạm Văn Đồng).' },
        { label: 'Chọn hồ phù hợp trẻ nhỏ', value: 'MH Sport chú trọng lộ trình trẻ từ 5 tuổi và người sợ nước; Sông Đà thoáng mát gió biển.' },
        { label: 'Lưu ý gió biển Hòn Chồng', value: 'Khu vực Phạm Văn Đồng – Bãi Dương gió biển chiều tối khá mát, nên mang áo khoác nhẹ cho trẻ khi lên hồ.' },
      ],
    },
    en: {
      advice:
        'Bac Nha Trang Ward spans the northern beach promenade past Tran Phu Bridge, featuring public sea-breeze swimming on Bai Duong, survival swim coaching at MH Sport, and Muong Thanh Vien Triều.',
      notes: [
        { label: 'Local options', value: 'Song Da Pool (6 Bai Duong — open public coastal pool), MH Sport Nha Trang (Vinh Hai — ages 5+ survival), and Muong Thanh Luxury Vien Trieu.' },
        { label: 'Kid-friendly coaching', value: 'MH Sport runs structured classes tailored for young beginners and water-anxious adults.' },
        { label: 'Check ahead', value: 'Bring a light windbreaker after afternoon sessions due to steady ocean breezes.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/cam-ranh': {
    vi: {
      advice:
        'Phường Cam Ranh mới (hợp nhất Cam Phú, Cam Lộc và Cam Phúc Nam) quy tụ đủ cả cụm bể bơi điện phân muối có mái lưới che nắng tại 50/7 Phạm Văn Đồng lẫn hai hồ công lập phục vụ phổ cập bơi địa phương.',
      notes: [
        { label: 'Các hồ trong phường', value: 'Hồ bơi Cam Ranh – Điện phân muối (50/7 Phạm Văn Đồng — không mùi clo nồng, có mái lưới), Hồ bơi TT TDTT TP. Cam Ranh (Phạm Văn Đồng) và TT Thể thao Cam Ranh (Nguyễn Tất Thành — 25m).' },
        { label: 'Bảo vệ da bé khỏi nắng biển', value: 'Cơ sở 50/7 Phạm Văn Đồng có mái lưới giảm nắng và xử lý muối giúp trẻ ít rát da.' },
        { label: 'Trọng tâm an toàn vịnh biển', value: 'Các khóa học tại Cam Ranh thường kết hợp kỹ năng đứng nước và xử lý dòng chảy ven vịnh.' },
      ],
    },
    en: {
      advice:
        'Cam Ranh Ward unites central Cam Ranh neighborhoods, pairing a sun-shaded saltwater pool on Pham Van Dong with two municipal 25m training pools.',
      notes: [
        { label: 'Main options', value: 'Cam Ranh Saltwater Pool (50/7 Pham Van Dong — shaded & low-chlorine) and Municipal Sports Pools on Pham Van Dong and Nguyen Tat Thanh.' },
        { label: 'Sun protection', value: 'The overhead mesh cover on Pham Van Dong reduces harsh midday glare for daytime learners.' },
        { label: 'Check ahead', value: 'Verify afternoon youth class start times at each ticket counter.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/binh-dinh': {
    vi: {
      advice:
        'Phường Bình Định mới (hợp nhất phường Bình Định, Nhơn Khánh và Nhơn Phúc thuộc TX. An Nhơn cũ) sở hữu ngay Công viên Nước An Nhơn quy mô lớn độ sâu đa tầng 0,7–1,8m và Hồ bơi An Nhơn trên đường Lê Hồng Phong.',
      notes: [
        { label: 'Hồ bơi tại khu vực An Nhơn', value: 'Công viên Nước An Nhơn (96 Nguyễn Thị Minh Khai — phân khu từ 0,7m đến 1,8m có máng trượt) và Hồ bơi Thị xã An Nhơn (đường Lê Hồng Phong).' },
        { label: 'An toàn cho trẻ mới tập', value: 'Khu 0,7m tại Công viên Nước An Nhơn giúp trẻ đứng vững để tập thở và đạp chân ếch tự tin.' },
        { label: 'Di chuyển QL1A thuận tiện', value: 'Từ các xã Nhơn Khánh, Nhơn Phúc chạy ra trung tâm Bình Định chỉ 5–10 phút.' },
      ],
    },
    en: {
      advice:
        'Binh Dinh Ward covers central An Nhon Town, featuring multi-depth pools (0.7–1.8m) at An Nhon Water Park alongside the Le Hong Phong neighborhood pool.',
      notes: [
        { label: 'Local options', value: 'An Nhon Water Park (96 Nguyen Thi Minh Khai — 0.7m to 1.8m pools) and An Nhon Town Pool (Le Hong Phong St.).' },
        { label: 'Beginner zones', value: 'Graduated 0.7m shallow basins allow children to practice breathing and kicking comfortably.' },
        { label: 'Check ahead', value: 'Confirm quiet morning slots vs lively weekend water-park crowds.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/quy-nhon-dong': {
    vi: {
      advice:
        'Phường Quy Nhơn Đông (gộp Nhơn Bình, Nhơn Hội, Nhơn Lý và Nhơn Hải) nằm phía Đông Bắc đầm Thị Nại, có tổ hợp dã ngoại – công viên nước Cửa Biển Seagate Park ngay đầu cầu Thị Nại và cụm hồ nước mặn resort FLC Nhơn Lý.',
      notes: [
        { label: 'Địa điểm trong khu vực', value: 'Hồ bơi KDL Sinh thái Cửa Biển Seagate Park (bờ Bắc cầu Thị Nại — trải nghiệm kỹ năng nước) và Quần thể FLC Quy Nhơn (Nhơn Lý — hồ vô cực & nước mặn).' },
        { label: 'Lựa chọn học kèm gần trung tâm', value: 'Nếu học kỹ thuật bơi cơ bản bài bản theo tuần, cư dân Nhơn Bình qua cầu Thị Nại vào trung tâm Quy Nhơn (282 Diên Hồng) chỉ mất 10 phút.' },
        { label: 'Lưu ý gió biển bán đảo Phương Mai', value: 'Khu Nhơn Lý – Nhơn Hội gió mạnh buổi chiều, cần chú ý giữ ấm cho trẻ sau buổi tập.' },
      ],
    },
    en: {
      advice:
        'Quy Nhon Dong Ward stretches across Nhon Binh and the Phuong Mai peninsula, featuring Seagate Park near Thi Nai Bridge and FLC Quy Nhon’s resort pools, plus quick bridge access to downtown Quy Nhon.',
      notes: [
        { label: 'In-ward options', value: 'Seagate Park Eco Water Complex (Thi Nai Bridge) and FLC Quy Nhon Resort Pools (Nhon Ly).' },
        { label: 'City lessons backup', value: 'From Nhon Binh, crossing Thi Nai Bridge takes 10 minutes to central Dien Hong public swim classes.' },
        { label: 'Check ahead', value: 'Confirm non-guest access at FLC and strong afternoon winds along the peninsula.' },
      ],
    },
  },
  'hoc-boi-tphcm/an-phu': {
    vi: {
      advice:
        'Phường An Phú (gộp An Phú và Bình Chuẩn khu vực Thuận An cũ — nay thuộc TP.HCM) có điểm dạy bơi học đường – cộng đồng quen thuộc là CLB Bơi lội Bảo Vân tại đường Lê Thị Trung và Hồ bơi Minh Quân ở trục Bình Chuẩn.',
      notes: [
        { label: 'Hồ bơi trong phường', value: 'Hồ bơi Bảo Vân (204/2 Lê Thị Trung — điểm tổ chức ngày hội phòng chống đuối nước học sinh) và Hồ bơi Minh Quân (Bình Chuẩn 63).' },
        { label: 'Kết nối khu VSIP – Lái Thiêu', value: 'Cư dân phía gần vòng xoay An Phú cũng dễ sang cụm Bình Hòa hoặc Lái Thiêu trên trục ĐT743.' },
        { label: 'Tránh kẹt xe giờ tan ca', value: 'Ngã sáu An Phú – Mỹ Phước Tân Vạn rất đông xe container lúc 17:00–18:30; ưu tiên tập sáng hoặc cuối tuần.' },
      ],
    },
    en: {
      advice:
        'An Phu Ward (combining former Thuan An wards An Phu and Binh Chuan, now part of expanded HCMC) centers locally around Bao Van Swim Club and Minh Quan Pool.',
      notes: [
        { label: 'Local venues', value: 'Bao Van Swim Club (204/2 Le Thi Trung — active in school water-safety drills) and Minh Quan Pool (Binh Chuan 63).' },
        { label: 'Traffic note', value: 'An Phu Six-Way Roundabout sees heavy industrial freight traffic at 17:00–18:30—morning or weekend slots run smoother.' },
        { label: 'Check ahead', value: 'Verify walk-in hours and coach schedules directly at the pool desk.' },
      ],
    },
  },
  'hoc-boi-tphcm/ba-ria': {
    vi: {
      advice:
        'Phường Bà Rịa (hợp nhất Phước Trung, Phước Nguyên, Long Toàn và Phước Hưng khu vực trung tâm TP. Bà Rịa cũ — nay thuộc TP.HCM) nổi bật với Hồ bơi Trung tâm TDTT Bà Rịa quy mô 50m 8 làn trên đường 27 Tháng 4.',
      notes: [
        { label: 'Hồ bơi trọng điểm tại Bà Rịa', value: 'Hồ bơi Trung tâm TDTT Bà Rịa (đường 27 Tháng 4 — bể 50m 8 làn chuẩn thi đấu), kết nối 15 phút xuống cụm Vũng Tàu (Gateway Chí Linh, Maxim).' },
        { label: 'Phù hợp luyện thể lực & thi đấu', value: 'Mặt hồ 50m 8 làn rất thoáng cho thanh thiếu niên và người lớn rèn bơi sải đường dài.' },
        { label: 'Giao thông trung tâm thông thoáng', value: 'Đường 27 Tháng 4 rộng rãi, bãi xe trung tâm thể thao dễ đỗ cả ô tô gia đình.' },
      ],
    },
    en: {
      advice:
        'Ba Ria Ward anchors downtown former Ba Ria City (now part of expanded HCMC), featuring an 8-lane 50m municipal sports pool on 27 Thang 4 Blvd.',
      notes: [
        { label: 'Main venue', value: 'Ba Ria Sports Center Pool (27 Thang 4 St. — 8-lane 50m competition size).' },
        { label: 'Easy coastal extension', value: 'Gateway Chi Linh and Vung Tau pools lie 15–20 minutes south along Highway 51.' },
        { label: 'Parking & hours', value: 'Wide boulevards allow easy parking; check team practice hours at the gate.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-tan': {
    vi: {
      advice:
        'Phường Bình Tân mới (gộp Bình Hưng Hòa B, Bình Trị Đông A và Tân Tạo dọc QL1A – Mã Lò – Hồ Văn Long) có hai điểm học bơi dễ tiếp cận là Hồ bơi Chung cư Lê Thành khu Mã Lò và Hồ bơi Tân Tạo phục vụ cư dân khu công nghiệp.',
      notes: [
        { label: 'Hồ bơi trong địa bàn', value: 'Hồ bơi Chung cư Lê Thành (đường Mã Lò, khu An Lạc — không gian thoáng, ít mùi clo) và Hồ bơi Tân Tạo (đường Hồ Văn Long — giá ưu đãi).' },
        { label: 'Kết nối sang Tân Phú – Quận 6', value: 'Theo đường Tên Lửa – Kinh Dương Vương chỉ mất 10–15 phút để tới Hồ bơi Phú Lâm hoặc Celadon Sports Club.' },
        { label: 'Né giờ cao điểm QL1A', value: 'Trục Hương lộ 2 – Quốc lộ 1A qua ngã tư Gò Mây/Bà Hom khá đông giờ tan ca; nên đi đường nội bộ khu Tên Lửa.' },
      ],
    },
    en: {
      advice:
        'Binh Tan Ward covers Ma Lo and Ho Van Long along western Saigon’s industrial belt, anchored by Le Thanh Residence Pool and budget-friendly Tan Tao public pool.',
      notes: [
        { label: 'Local options', value: 'Le Thanh Residence Pool (Ma Lo St. — low chlorine odor) and Tan Tao Public Pool (Ho Van Long St.).' },
        { label: 'Nearby backup', value: 'Phu Lam Pool and Celadon Sports Club sit 10–15 minutes east via Ten Lua.' },
        { label: 'Check ahead', value: 'Confirm outside-visitor entry terms at Le Thanh and shift-end crowds at Tan Tao.' },
      ],
    },
  },
  'hoc-boi-tphcm/cau-kieu': {
    vi: {
      advice:
        'Phường Cầu Kiệu (hợp nhất Phường 1, 2, 7 và phần 15 quận Phú Nhuận cũ quanh Phan Xích Long – cầu Kiệu) nằm ngay tại Hồ bơi Rạch Miễu với đủ 3 bể tiêu chuẩn và 2 làn bơi riêng cho nữ.',
      notes: [
        { label: 'Hồ bơi trung tâm phường', value: 'Hồ bơi Rạch Miễu – Trung tâm TDTT Rạch Miễu (Số 1 Hoa Phượng, khu Phan Xích Long — 50m 10 làn + 25m + hồ trẻ em lưới che nắng).' },
        { label: 'Ưu điểm cho nữ & trẻ nhỏ', value: 'Bố trí 2 làn riêng cho nữ bơi thoải mái và khu ghế chờ có mái che cho phụ huynh.' },
        { label: 'Đi lại quanh Phan Xích Long', value: 'Rạch Miễu rất đông vào chiều 17:00–18:30; chọn ca sáng hoặc trưa sẽ thông thoáng hơn.' },
      ],
    },
    en: {
      advice:
        'Cau Kieu Ward encompasses the vibrant Phan Xich Long quarter of Phu Nhuan, centered directly around the 3-basin Rach Mieu Municipal Sports Complex.',
      notes: [
        { label: 'In-ward centerpiece', value: 'Rach Mieu Sports Center (1 Hoa Phuong — 10-lane 50m, 25m teaching, and shaded semi-circular kids pool).' },
        { label: 'Helpful features', value: 'Includes two designated women-only lanes and covered parent seating.' },
        { label: 'Best times', value: 'Morning laps beat the heavy 17:00–18:30 post-work crowd.' },
      ],
    },
  },
  'hoc-boi-tphcm/khanh-hoi': {
    vi: {
      advice:
        'Phường Khánh Hội (hợp nhất Phường 8, 9 cùng phần Phường 2, 4 Quận 4 cũ) kết nối trực tiếp với hai hồ bơi công lập ngay trục Khánh Hội – Vĩnh Hội thuộc cù lao Quận 4 là Hồ bơi Vân Đồn và Hồ bơi Khánh Hội.',
      notes: [
        { label: 'Hồ bơi sát ranh 3 phút', value: 'Hồ bơi Vân Đồn (120–122 Khánh Hội — bể thể thao phân làn có khán đài) và Hồ bơi Khánh Hội / Vân Đồn 2 (1A Vĩnh Hội — có hồ 25m và hồ thiếu nhi).' },
        { label: 'Phù hợp học sinh Quận 4 cũ', value: 'Mực nước công lập vừa tầm và lực lượng cứu hộ trực giúp phụ huynh yên tâm khi cho trẻ tập.' },
        { label: 'Lưu ý kẹt cầu Kênh Tẻ – Khánh Hội', value: 'Nên ưu tiên di chuyển nội quận trước giờ cao điểm 17:00.' },
      ],
    },
    en: {
      advice:
        'Khanh Hoi Ward sits immediately beside both municipal swimming complexes in former District 4 along Khanh Hoi and Vinh Hoi streets.',
      notes: [
        { label: 'Closest pools', value: 'Van Don Sports Center (120–122 Khanh Hoi) and Khanh Hoi Pool (1A Vinh Hoi — 25m + separate kids pool).' },
        { label: 'Family access', value: 'Affordable municipal tickets with full lifeguard oversight.' },
        { label: 'Check ahead', value: 'Confirm weekly cleaning closures and evening session times.' },
      ],
    },
  },
  'hoc-boi-tphcm/phu-my': {
    vi: {
      advice:
        'Phường Phú Mỹ (gộp Phú Mỹ và Mỹ Xuân dọc Quốc lộ 51 — nay thuộc TP.HCM mở rộng) có Hồ bơi Trung tâm Thể thao TX. Phú Mỹ ngay đường Độc Lập, phục vụ cư dân đô thị cảng Cái Mép – Thị Vải học bơi cơ bản và sinh tồn.',
      notes: [
        { label: 'Hồ bơi tại địa bàn', value: 'Hồ bơi Trung tâm Thể thao Thị xã Phú Mỹ (đường Độc Lập) có cứu hộ và các lớp bơi kèm cấp tốc.' },
        { label: 'Lựa chọn mở rộng về Bà Rịa', value: 'Nếu cần làn bơi 50m 8 làn có thể xuôi QL51 khoảng 15–20 phút về Trung tâm TDTT Bà Rịa.' },
        { label: 'An toàn giao thông QL51', value: 'Trục QL51 nhiều xe container ra vào cảng Cái Mép; phụ huynh đưa đón trẻ nhỏ nên đi đường nội khu Độc Lập.' },
      ],
    },
    en: {
      advice:
        'Phu My Ward spans the Cai Mep port corridor along Highway 51 (now part of expanded HCMC), served locally by the Phu My Sports Center Pool on Doc Lap St.',
      notes: [
        { label: 'In-ward option', value: 'Phu My Sports Center Pool (Doc Lap St.) for basic lessons and survival drills.' },
        { label: 'Larger backup', value: 'Ba Ria Sports Center’s 8-lane 50m pool lies 15–20 minutes south via QL51.' },
        { label: 'Road safety', value: 'Avoid heavy port truck traffic on Highway 51 when transporting kids; stick to inner Doc Lap access.' },
      ],
    },
  },
  'hoc-boi-tphcm/phu-thuan': {
    vi: {
      advice:
        'Phường Phú Thuận (hợp nhất Phú Thuận và Phú Mỹ thuộc Quận 7 cũ dọc Huỳnh Tấn Phát – Đào Trí – Phú Mỹ Hưng) nằm liền kề loạt hồ bơi cao cấp gồm Jamona City, Maia Club nước mặn đáy cát và Sky Garden 2.',
      notes: [
        { label: 'Các hồ trong và giáp ranh', value: 'Hồ bơi Jamona City (Đào Trí — nội khu resort), Hồ bơi Nước mặn Maia Club (19 Tôn Dật Tiên — đáy trải cát trắng dịu nhẹ) và Sky Garden 2 (2 Phạm Văn Nghị).' },
        { label: 'Hồ nước mặn cho bé sợ nước', value: 'Maia Club ở khu Phú Mỹ Hưng kế bên có độ sâu 1,4–1,6m cộng hồ trẻ em và nước mặn rất êm da.' },
        { label: 'Chú ý triều cường Huỳnh Tấn Phát', value: 'Đường Huỳnh Tấn Phát đôi khi ngập nhẹ khi triều cao; ưu tiên đi ngả Nguyễn Văn Linh – Nguyễn Lương Bằng.' },
      ],
    },
    en: {
      advice:
        'Phu Thuan Ward covers southeastern District 7 around Dao Tri and the eastern edge of Phu My Hung, connecting Jamona City with Maia Club’s unique sand-bottom saltwater pool.',
      notes: [
        { label: 'Top options', value: 'Jamona City Pool (Dao Tri — residence), Maia Club Saltwater Pool (19 Ton Dat Tien — sand bottom + kids zone), and Sky Garden 2.' },
        { label: 'Kid appeal', value: 'Maia Club’s gentler saltwater and shallow sand-edge pool help anxious children relax faster.' },
        { label: 'Local note', value: 'Watch tidal high-water alerts on Huynh Tan Phat; approach via Nguyen Luong Bang when rainy.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-son-hoa': {
    vi: {
      advice:
        'Phường Tân Sơn Hòa (hợp nhất Phường 1, 2 và 3 quận Tân Bình cũ quanh công viên Hoàng Văn Thụ – Phạm Văn Hai – Lê Văn Sỹ) kề sát cả Hồ bơi Quân khu 7 có mái vòm lớn lẫn cụm Triển lãm Tân Bình – Cộng Hòa.',
      notes: [
        { label: 'Hồ bơi trong bán kính 5 phút', value: 'Hồ bơi Trung tâm TDTT Quân khu 7 (202 Hoàng Văn Thụ — mái che lớn chống nắng), Triển lãm Tân Bình (67 Xuân Hồng) và Cộng Hòa (20 Cộng Hòa).' },
        { label: 'Lựa chọn tránh nắng', value: 'Quân khu 7 là lựa chọn lý tưởng nhất khu Tân Bình nếu gia đình muốn bơi khung giờ nắng chiều.' },
        { label: 'Di chuyển qua công viên Hoàng Văn Thụ', value: 'Nút vòng xoay Lăng Cha Cả đông giờ cao điểm; có thể đi sớm để gửi xe thoải mái bên cổng sân vận động.' },
      ],
    },
    en: {
      advice:
        'Tan Son Hoa Ward surrounds Hoang Van Thu Park right beside Tan Son Nhat Airport, giving swimmers 5-minute access to covered Military Zone 7 Pool and Tan Binh Exhibition 50m lanes.',
      notes: [
        { label: 'Closest pools', value: 'Military Zone 7 Pool (202 Hoang Van Thu — huge shaded roof), Tan Binh Exhibition (67 Xuan Hong), and Cong Hoa (20 Cong Hoa).' },
        { label: 'Daytime shade', value: 'Zone 7’s steel canopy shields the full 50m pool from direct afternoon sun.' },
        { label: 'Check ahead', value: 'Allow buffer around Lang Cha Ca roundabout during 17:00–18:30.' },
      ],
    },
  },
  'hoc-boi-vinh-long/phu-khuong': {
    vi: {
      advice:
        'Phường Phú Khương (hợp nhất Phường 8, Phú Khương, Phú Hưng và Nhơn Thạnh thuộc TP. Bến Tre cũ — nay thuộc Vĩnh Long mở rộng) sở hữu Hồ bơi Hoàng Lam ngay Đường Số 5 và nằm sát cụm Hồ bơi Muối Khoáng LPHOME trên trục Võ Nguyên Giáp.',
      notes: [
        { label: 'Hồ bơi khu vực Bến Tre cũ', value: 'Hồ bơi Hoàng Lam (Đường Số 5, Phú Khương — phổ thông cho học sinh) và Hồ bơi Muối Khoáng LPHOME (910/1 Võ Nguyên Giáp, Sơn Đông — điện phân muối dịu mắt).' },
        { label: 'Phân loại lựa chọn', value: 'Hoàng Lam hợp học bơi hè tiết kiệm; LPHOME phù hợp trẻ nhỏ hoặc học viên tránh hóa chất clo.' },
        { label: 'Kết nối qua cầu Hàm Luông', value: 'Đường Võ Nguyên Giáp rộng thoáng, dễ đưa đón trẻ từ vùng lân cận.' },
      ],
    },
    en: {
      advice:
        'Phu Khuong Ward covers central-north former Ben Tre City (now part of expanded Vinh Long), anchored locally by Hoang Lam Pool and nearby LPHOME Mineral Salt Pool.',
      notes: [
        { label: 'Local options', value: 'Hoang Lam Pool (Street No. 5, Phu Khuong) and LPHOME Mineral Salt Pool (910/1 Vo Nguyen Giap, Son Dong).' },
        { label: 'Skin & eye comfort', value: 'LPHOME’s natural salt electrolysis avoids sharp chlorine odor for sensitive kids.' },
        { label: 'Check ahead', value: 'Confirm opening hours and beginner course schedules at each counter.' },
      ],
    },
  },
  'hoc-boi-vinh-long/phuoc-hau': {
    vi: {
      advice:
        'Phường Phước Hậu (hợp nhất Phường 3, Phường 4 và Phước Hậu thuộc TP. Vĩnh Long cũ) nằm cạnh cụm hồ bơi trung tâm gồm Hồ bơi Cá Heo trên đường Bờ Kinh, Hồ bơi Minh Anh có mái che (Phường 8) và Hoàng Hảo (Long Hồ).',
      notes: [
        { label: 'Các hồ ngay trung tâm Vĩnh Long cũ', value: 'Hồ bơi Cá Heo (160 Bờ Kinh — mực nước nông hợp bé mới tập nổi), Hồ bơi Minh Anh (3Y Nguyễn Văn Đáng — có mái che kiên cố) và Công viên Nước Hoàng Hảo (71A QL57).' },
        { label: 'Tránh nắng trưa Vĩnh Long', value: 'Nếu cho bé học giờ ban ngày nên ưu tiên mái che kiên cố tại Minh Anh.' },
        { label: 'Di chuyển ngắn 5–10 phút', value: 'Từ đường Bờ Kinh sang Nguyễn Văn Đáng hoặc qua cầu sang Thanh Đức rất gần.' },
      ],
    },
    en: {
      advice:
        'Phuoc Hau Ward spans central-south former Vinh Long City (Wards 3, 4, and Phuoc Hau), putting families minutes from gentle beginner Ca Heo Pool, roofed Minh Anh Pool, and Hoang Hao Water Park.',
      notes: [
        { label: 'Closest pools', value: 'Ca Heo Pool (160 Bo Kinh — shallow toddler confidence), roofed Minh Anh Pool (3Y Nguyen Van Dang), and Hoang Hao Water Park.' },
        { label: 'Shade option', value: 'Choose Minh Anh’s solid roof if scheduling daytime youth lessons.' },
        { label: 'Check ahead', value: 'Verify afternoon group-class hours at Ca Heo and Minh Anh counters.' },
      ],
    },
  },
  'hoc-boi-dong-thap/go-cong': {
    vi: {
      advice:
        'Phường Gò Công (hợp nhất Phường 1, Phường 5 và Long Hòa thuộc TP. Gò Công cũ — nay thuộc Đồng Tháp mở rộng) tiếp giáp trực tiếp với đường Mạc Văn Thành (ĐT871), nơi có Hồ bơi Ánh Dương Gò Công phục vụ bơi giải nhiệt và tập cơ bản.',
      notes: [
        { label: 'Hồ bơi gần trung tâm Gò Công', value: 'Hồ bơi Ánh Dương Gò Công (1255 Mạc Văn Thành, ĐT871 — giá vé tham khảo 10.000–20.000đ/lượt, có phân khu cho trẻ tập).' },
        { label: 'Lựa chọn quy mô lớn hơn', value: 'Nếu cần bể thi đấu dài hơn theo trục QL50 vào Mỹ Tho cũ có Hồ bơi Thành phố Mỹ Tho và Hồ bơi Tỉnh Tiền Giang.' },
        { label: 'Kiểm tra trực tiếp giờ mở', value: 'Xác nhận tại quầy đường Mạc Văn Thành khung giờ vắng khách buổi sáng hoặc chiều mát.' },
      ],
    },
    en: {
      advice:
        'Go Cong Ward unites downtown former Go Cong City (now part of expanded Dong Thap), giving residents quick access along DT871 to Anh Duong Go Cong Pool.',
      notes: [
        { label: 'Nearest freshwater pool', value: 'Anh Duong Go Cong Pool (1255 Mac Van Thanh on DT871 — budget entry ~10,000–20,000 VND reference).' },
        { label: 'City backup', value: 'My Tho City Pool sits further west along Highway 50 for larger public lap sessions.' },
        { label: 'Check ahead', value: 'Confirm opening hours and youth swim lesson availability at the counter.' },
      ],
    },
  },
  'hoc-boi-dong-thap/sa-dec': {
    vi: {
      advice:
        'Phường Sa Đéc (hợp nhất Phường 1, 2, 3 và 4 thuộc TP. Sa Đéc cũ) là đô thị hoa bên sông Tiền nằm giữa TP. Cao Lãnh và TP. Vĩnh Long. Hiện danh bạ gợi ý kiểm tra các bể dịch vụ nội ô Sa Đéc hoặc qua cầu Cao Lãnh / cầu Mỹ Thuận (~20–25 km) tới cụm bể chuẩn Cao Lãnh và Vĩnh Long.',
      notes: [
        { label: 'Cụm bể chuẩn gần nhất ngoài Sa Đéc', value: 'Khu Liên hợp TDTT & TT Thanh Thiếu Nhi Cao Lãnh (qua cầu Cao Lãnh hướng ĐT848/QL30) hoặc Hồ bơi Minh Anh / Cá Heo (qua QL80 sang Vĩnh Long).' },
        { label: 'Tra cứu bể tại chỗ', value: 'Kiểm tra thêm lịch mở cửa mùa hè của bể bơi nhà thiếu nhi hoặc khách sạn trong khu vực trung tâm Sa Đéc cũ.' },
        { label: 'Bơi sinh tồn vùng sông Tiền', value: 'Trẻ em vùng cù lao, kênh rạch Sa Đéc cần được ưu tiên rèn kỹ năng nổi ngửa và đứng nước an toàn.' },
      ],
    },
    en: {
      advice:
        'Sa Dec Ward consolidates downtown former Sa Dec City between Cao Lanh and Vinh Long; while checking seasonal local venues, structured directory pools lie ~20–25 km away across Cao Lanh Bridge or in Vinh Long.',
      notes: [
        { label: 'Nearest documented pools', value: 'Cao Lanh Sports Complex & Youth Center across Cao Lanh Bridge, or Minh Anh Pool east in Vinh Long.' },
        { label: 'Local check', value: 'Ask Sa Dec schools or youth centers about summer learn-to-swim pools.' },
        { label: 'Delta safety', value: 'Focus on back-floating and sustained treading skills for riverfront students.' },
      ],
    },
  },
  'hoc-boi-an-giang/long-xuyen': {
    vi: {
      advice:
        'Phường Long Xuyên (hợp nhất Mỹ Bình, Mỹ Long, Mỹ Xuyên và Mỹ Phước) là trung tâm sầm uất nhất vùng An Giang cũ bên sông Hậu, quy tụ đầy đủ cả CLB Yết Kiêu truyền thống, Hồ bơi TP. Long Xuyên nhiều làn và Công viên Nước Sao Vàng.',
      notes: [
        { label: 'Cụm hồ ngay trong trung tâm', value: 'CLB Bơi lội Yết Kiêu (88 Nguyễn Xí, Mỹ Bình — sửa dáng chuẩn), Hồ bơi TP. Long Xuyên (đường Âu Cơ — làn thể thao + hồ vầy) và Công viên Nước Sao Vàng (108 Điện Biên Phủ).' },
        { label: 'Phân loại theo mục tiêu', value: 'Trẻ sợ nước có thể làm quen tại Sao Vàng; học kỹ thuật bài bản ếch/sải chọn Yết Kiêu hoặc Hồ bơi Thành phố.' },
        { label: 'Đa dạng giờ tập', value: 'Khu Mỹ Bình – Mỹ Long có các ca sáng sớm 05:30–08:00 mát mẻ tránh nắng gắt miền Tây.' },
      ],
    },
    en: {
      advice:
        'Long Xuyen Ward anchors downtown Long Xuyen along the Hau River, offering Yet Kieu’s veteran swim club, multi-lane municipal swimming on Au Co, and kid-friendly Sao Vang Water Park.',
      notes: [
        { label: 'Downtown trio', value: 'Yet Kieu Swim Club (88 Nguyen Xi), Long Xuyen City Pool (Au Co St. — lap lanes + toddler pool), and Sao Vang Water Park (108 Dien Bien Phu).' },
        { label: 'Match your goal', value: 'Use Sao Vang for playful water acclimation and Yet Kieu or Au Co for structured stroke coaching.' },
        { label: 'Best times', value: 'Early mornings (05:30–08:00) avoid strong afternoon Mekong sun.' },
      ],
    },
  },
  'hoc-boi-can-tho/an-binh': {
    vi: {
      advice:
        'Phường An Bình (hợp nhất An Bình, Mỹ Khánh và Long Tuyền) là cửa ngõ sinh thái – đại học phía Tây Nam Cần Thơ, sở hữu ngay ba điểm bơi lớn gồm Hồ bơi Hùng Quân, ĐH Nam Cần Thơ (DNC Pool) và KDL Mỹ Khánh.',
      notes: [
        { label: 'Các hồ trong phường', value: 'Hồ bơi Hùng Quân (122 Hoàng Quốc Việt — nhiều tầng độ sâu cho trẻ từ 4 tuổi), DNC Pool (168 Nguyễn Văn Cừ nối dài — >1.200m²) và Hồ bơi Mỹ Khánh (335 Lộ Vòng Cung).' },
        { label: 'Thuận tiện cho gia đình & sinh viên', value: 'Hùng Quân chuyên dạy trẻ em bài bản; DNC Pool có mái che khán đài và khu người lớn rộng rãi.' },
        { label: 'Trục đường rộng dễ đi', value: 'Nguyễn Văn Cừ nối dài và Hoàng Quốc Việt thông thoáng, thuận lợi gửi xe máy lẫn ô tô.' },
      ],
    },
    en: {
      advice:
        'An Binh Ward combines Can Tho’s western university corridor with My Khanh orchards, anchored by Hung Quan Swim Center, the 1,200m² DNC University Pool, and My Khanh Eco Pool.',
      notes: [
        { label: 'In-ward venues', value: 'Hung Quan Pool (122 Hoang Quoc Viet — graduated kids depths), DNC Pool (168 Nguyen Van Cu ext. — 1,200m²), and My Khanh Pool.' },
        { label: 'Best pick', value: 'Hung Quan specializes in progressive youth coaching (ages 4+), while DNC offers expansive lap space.' },
        { label: 'Easy access', value: 'Wide boulevards along Nguyen Van Cu extension allow hassle-free drop-offs.' },
      ],
    },
  },
  'hoc-boi-ca-mau/tan-thanh': {
    vi: {
      advice:
        'Phường Tân Thành mới (gộp Phường 5, Tân Thành và phần Phường 7 TP. Cà Mau cũ) nằm ngay phía Đông trung tâm Cà Mau, thuận tiện di chuyển 5–10 phút sang Hồ bơi Bạch Đằng (Phường 7 cũ), Nhà Thiếu Nhi và cụm Phan Ngọc Hiển.',
      notes: [
        { label: 'Hồ bơi sát trung tâm', value: 'Hồ bơi Bạch Đằng Cà Mau (đường Bạch Đằng), Hồ bơi Thanh Thế – Nhà Thiếu Nhi (Lê Duẩn — mái che lưới) và cụm KS Phú Cường – Mường Thanh (Phan Ngọc Hiển).' },
        { label: 'Lựa chọn cho trẻ em', value: 'Bạch Đằng có hồ vầy và cho thuê dụng cụ; Nhà Thiếu Nhi mở đều các lớp phổ cập phòng chống đuối nước hè.' },
        { label: 'Di chuyển nội thành ngắn', value: 'Quãng đường từ Tân Thành vào các hồ trung tâm Cà Mau chỉ khoảng 5–15 phút xe máy.' },
      ],
    },
    en: {
      advice:
        'Tan Thanh Ward covers eastern former Ca Mau City (including former Ward 5 and part of Ward 7), placing residents 5–15 minutes from Bach Dang Pool, the Children’s House, and Phan Ngoc Hien hotel pools.',
      notes: [
        { label: 'Nearby venues', value: 'Bach Dang Pool (Bach Dang St.), Thanh The Children’s House (Le Duan — shaded net), and Phu Cuong / Muong Thanh hotel pools.' },
        { label: 'Family convenience', value: 'Bach Dang includes a shallow kids area and gear rentals while Thanh The runs summer youth safety classes.' },
        { label: 'Check ahead', value: 'Verify afternoon lesson hours before visiting.' },
      ],
    },
  },
  'hoc-boi-ha-noi/an-khanh': {
    vi: {
      advice:
        'Xã An Khánh (hợp nhất Đông La, An Khánh và phần Dương Nội – La Phù dọc Đại lộ Thăng Long) có lợi thế sát cụm bể bơi khu Smart City, Thiên đường Bảo Sơn và bể bốn mùa An Hưng trên đường Tố Hữu.',
      notes: [
        { label: 'Các bể gần địa bàn', value: 'Bể Bốn Mùa Sapphire – Vinhomes Smart City (An Khánh), Bể Vườn Nhật Zen Park và Bể bốn mùa An Hưng – Dương Nội (đường Tố Hữu).' },
        { label: 'Phân biệt hồ nội khu', value: 'Bể tại Smart City ưu tiên cư dân Vinhomes; học viên ngoài khu nên chọn Bể bốn mùa An Hưng hoặc FLC Đại Mỗ lân cận.' },
        { label: 'Di chuyển Đại lộ Thăng Long', value: 'Đường gom Đại lộ Thăng Long và Lê Trọng Tấn rộng thoáng, dễ đưa đón trẻ cuối tuần.' },
      ],
    },
    en: {
      advice:
        'An Khanh Commune borders Vinhomes Smart City and Duong Noi along Thang Long Blvd, connecting residents to resident-only Smart City heated lanes and open indoor pools at An Hung and Dai Mo.',
      notes: [
        { label: 'Closest indoor pools', value: 'Sapphire 4-Season Pool (Smart City — residents) and An Hung – Duong Noi 4-Season Pool (To Huu — open access).' },
        { label: 'Non-resident access', value: 'Use An Hung or FLC Dai Mo if you do not hold a Vinhomes resident pass.' },
        { label: 'Commute', value: 'Wide service lanes along Thang Long Blvd allow easy car drop-offs.' },
      ],
    },
  },
  'hoc-boi-ha-noi/cua-nam': {
    vi: {
      advice:
        'Phường Cửa Nam mới (hợp nhất Hàng Bài, Phan Chu Trinh, Trần Hưng Đạo và Cửa Nam lõi Hoàn Kiếm) có ngay Bể bơi Bốn Mùa 33C Phạm Ngũ Lão và kết nối chỉ vài phút xuống Bể bơi Tăng Bạt Hổ.',
      notes: [
        { label: 'Bể bốn mùa trong & sát phường', value: 'Bể Bốn Mùa 33C Phạm Ngũ Lão (Phan Chu Trinh cũ — nước ấm quanh năm) và Bể Tăng Bạt Hổ (Số 3 Tăng Bạt Hổ — lọc ozone).' },
        { label: 'Lớp cho dân văn phòng & trẻ em', value: 'Phù hợp bơi sáng sớm 06:00 hoặc sau 18:00 ngay khu vực trung tâm.' },
        { label: 'Lưu ý gửi xe trung tâm', value: 'Hạn chế đi ô tô vào các tuyến phố hẹp quanh Phạm Ngũ Lão giờ tan tầm; gửi xe máy tại cổng thuận tiện hơn.' },
      ],
    },
    en: {
      advice:
        'Cua Nam Ward consolidates central Hoan Kiem around Hang Bai and Phan Chu Trinh, offering immediate access to the year-round heated 33C Pham Ngu Lao Pool and Tang Bat Ho nearby.',
      notes: [
        { label: 'Downtown heated pools', value: '33C Pham Ngu Lao 4-Season Pool and nearby Tang Bat Ho Pool (3 Tang Bat Ho).' },
        { label: 'Office convenience', value: 'Popular for pre-work morning laps and after-work 1-on-1 adult lessons.' },
        { label: 'Parking tip', value: 'Motorbikes or ride-hailing work best due to limited downtown car parking on Pham Ngu Lao.' },
      ],
    },
  },
  'hoc-boi-ha-noi/duong-noi': {
    vi: {
      advice:
        'Phường Dương Nội mới (hợp nhất Dương Nội, Phú La, Yên Nghĩa và La Phù) có tâm điểm là Bể Bốn Mùa An Hưng – Dương Nội trên trục Tố Hữu và kết nối nhanh sang bể FLC Premier Parc Đại Mỗ.',
      notes: [
        { label: 'Bể bốn mùa trong phường', value: 'Bể Bốn Mùa An Hưng – Dương Nội (tòa CT7 KĐT An Hưng, Tố Hữu — nước ấm lọc ozone) và KĐT FLC Premier Parc Đại Mỗ (Lê Quang Đạo kéo dài).' },
        { label: 'Cứu hộ & làn tập riêng', value: 'Bể An Hưng tách làn riêng cho học viên tập luyện và duy trì cứu hộ túc trực.' },
        { label: 'Giao thông Tố Hữu – Lê Trọng Tấn', value: 'Đi từ khu Yên Nghĩa – Phú La theo đường Lê Trọng Tấn ra Tố Hữu rất nhanh.' },
      ],
    },
    en: {
      advice:
        'Duong Noi Ward (covering Duong Noi, Phu La, and Yen Nghia) centers around the An Hung indoor heated pool on To Huu Blvd and neighboring FLC Dai Mo.',
      notes: [
        { label: 'Local heated options', value: 'An Hung – Duong Noi 4-Season Pool (CT7 An Hung, To Huu) and FLC Premier Parc Dai Mo Pool.' },
        { label: 'Dedicated teaching lanes', value: 'An Hung sets aside clear learner lanes with ozone-filtered warm water year-round.' },
        { label: 'Commute note', value: 'To Huu slows down from 17:30–18:30; Le Trong Tan approach or evening slots run smoother.' },
      ],
    },
  },
  'hoc-boi-ha-noi/hoai-duc': {
    vi: {
      advice:
        'Xã Hoài Đức mới (hợp nhất Thị trấn Trạm Trôi, Di Trạch, Đức Giang và Đức Thượng dọc Quốc lộ 32) có bể bốn mùa điện phân muối Hinode Royal Park và nằm cạnh bể KĐT Tân Tây Đô có mái che.',
      notes: [
        { label: 'Cụm bể khu vực Trạm Trôi', value: 'Bể Bốn Mùa Hinode Royal Park (Di Trạch — nước ấm điện phân muối) và Bể KĐT Tân Tây Đô (Tân Lập — có bể trẻ em 0,8m).' },
        { label: 'Phù hợp cư dân phía Tây', value: 'Học viên khu vực Hoài Đức không cần chạy vào tận Cầu Giấy để tìm bể bốn mùa.' },
        { label: 'Xác nhận khách ngoài', value: 'Hỏi trước ban quản lý Hinode Royal Park về chính sách vé khách ngoài và chỗ gửi xe.' },
      ],
    },
    en: {
      advice:
        'Hoai Duc Commune (combining Tram Troi Town and Di Trach along Highway 32) hosts Hinode Royal Park’s heated saltwater pool beside covered neighborhood lanes at Tan Tay Do.',
      notes: [
        { label: 'Nearby venues', value: 'Hinode Royal Park 4-Season Pool (Di Trach — heated saltwater) and Tan Tay Do Pool (Tan Lap — 0.8m kids zone).' },
        { label: 'Western suburb convenience', value: 'Avoids a long Highway 32 commute into central Cau Giay.' },
        { label: 'Check ahead', value: 'Confirm outside-visitor entry terms at Hinode Royal Park reception.' },
      ],
    },
  },
  'hoc-boi-ha-noi/hoang-liet': {
    vi: {
      advice:
        'Phường Hoàng Liệt mới (hợp nhất Hoàng Liệt, Văn Điển, Tam Hiệp và Thanh Liệt) tập trung loạt bể bốn mùa nổi tiếng khu bán đảo Linh Đàm như Green Pool Hoàng Mai, Rainbow Linh Đàm và cụm Thanh Trì kế bên.',
      notes: [
        { label: 'Bể bốn mùa trong phường', value: 'Green Pool Hoàng Mai (Số 5 Linh Đường — nước ấm kèm xông hơi) và Bể tầng 22 Rainbow Linh Đàm (tòa A2-CT2 KĐT Tây Nam Linh Đàm).' },
        { label: 'Lựa chọn mở rộng sát ranh', value: 'Bể Nước Mặn Định Công (Trần Điền) và Green Pool Thanh Trì (673 Ngọc Hồi) cách khoảng 5–10 phút.' },
        { label: 'Tránh kẹt đường Linh Đường', value: 'Khung giờ 17:30–18:30 quanh khu HH Linh Đàm rất đông xe; nên hẹn ca sáng hoặc sau 19:00.' },
      ],
    },
    en: {
      advice:
        'Hoang Liet Ward covers the bustling Linh Dam peninsula and Van Dien, packing indoor heated pools like Green Pool Hoang Mai, 22nd-floor Rainbow Linh Dam, and Green Pool Thanh Tri nearby.',
      notes: [
        { label: 'In-ward heated pools', value: 'Green Pool Hoang Mai (5 Linh Duong — with herbal steam room) and Rainbow Linh Dam (22nd fl., A2-CT2).' },
        { label: 'Close alternatives', value: 'Dinh Cong Saltwater Pool and Green Pool Thanh Tri sit 5–10 minutes away.' },
        { label: 'Traffic tip', value: 'Expect dense motorbike traffic around HH Linh Dam at 17:30–18:30.' },
      ],
    },
  },
  'hoc-boi-ha-noi/khuong-dinh': {
    vi: {
      advice:
        'Phường Khương Đình (hợp nhất Hạ Đình, Khương Đình, Khương Trung và Đại Kim dọc trục Nguyễn Trãi – Khương Đình – Vành đai 3) nằm ngay giữa cụm Hapulico nước mặn và bể vòm kính Housinco Tân Triều.',
      notes: [
        { label: 'Các bể bốn mùa sát bên', value: 'Hapu Swimming Pool (83 Vũ Trọng Phụng — nước mặn 31°C chia 3 bể) và Bể bốn mùa Housinco Tân Triều (CT5 Tây Nam Kim Giang I).' },
        { label: 'Chọn hồ êm dịu cho trẻ nhỏ', value: 'Hapulico lọc điện phân muối hạn chế mùi clo cay mắt cho trẻ sơ sinh và học sinh.' },
        { label: 'Đường đi thoáng hơn qua Ngụy Như Kon Tum', value: 'Từ Khương Trung – Hạ Đình sang Hapulico qua đường Vũ Trọng Phụng nhanh nhưng nên tránh giờ tan tầm 17:30.' },
      ],
    },
    en: {
      advice:
        'Khuong Dinh Ward spans Ha Dinh, Khuong Trung, and Dai Kim along the Ring Road 3 corridor, sitting minutes between Hapulico’s heated saltwater pools and glass-roofed Housinco Tan Trieu.',
      notes: [
        { label: 'Closest heated pools', value: 'Hapu Swimming Pool (83 Vu Trong Phung — 31°C saltwater with 3 depths) and Housinco Tan Trieu (5th fl., Kim Giang).' },
        { label: 'Kid-friendly filtration', value: 'Hapulico’s saltwater system avoids strong chlorine sting for toddlers and sensitive swimmers.' },
        { label: 'Peak-hour note', value: 'Vu Trong Phung gets busy around 17:30; arrive early for basement parking.' },
      ],
    },
  },
  'hoc-boi-ha-noi/kim-lien': {
    vi: {
      advice:
        'Phường Kim Liên (gộp Kim Liên, Khương Thượng, Nam Đồng và Phương Liên – Trung Tự) sở hữu ngay Bể bơi 50m có mái che ĐH Thủy Lợi ở ngõ 95 Chùa Bộc và nằm kề sát Bể bốn mùa 14 Đặng Tiến Đông.',
      notes: [
        { label: 'Các bể ngay khu Chùa Bộc – Thái Thịnh', value: 'Bể ĐH Thủy Lợi (ngõ 95 Chùa Bộc — 50m có mái che thép + khu trẻ em 1m) và Bể bốn mùa Đặng Tiến Đông (14 Đặng Tiến Đông — nước ấm 25m).' },
        { label: 'Tập mùa hè vs mùa đông', value: 'Mùa hè bể Thủy Lợi rộng thoáng 6 làn 50m; mùa đông rét nên sang Đặng Tiến Đông hoặc Aqua-Tots Hoàng Cầu.' },
        { label: 'Di chuyển qua đường Phạm Ngọc Thạch – Chùa Bộc', value: 'Khung 17:00–18:30 quanh nút Chùa Bộc hay ùn, phụ huynh đưa đón trẻ bằng xe máy sẽ cơ động hơn.' },
      ],
    },
    en: {
      advice:
        'Kim Lien Ward covers Chua Boc and Trung Tu in central Hanoi, placing swimmers steps from Thuy Loi University’s covered 50m pool and 14 Dang Tien Dong’s year-round indoor pool.',
      notes: [
        { label: 'Local choices', value: 'Thuy Loi University Pool (95 Chua Boc — covered 50m + 1m kids pool) and 14 Dang Tien Dong 4-Season Pool (heated 25m).' },
        { label: 'Seasonal split', value: 'Thuy Loi shines in warmer months for 50m endurance while Dang Tien Dong stays heated all winter.' },
        { label: 'Check ahead', value: 'Confirm seasonal opening months at Thuy Loi before planning spring or autumn swims.' },
      ],
    },
  },
  'hoc-boi-ha-noi/lang': {
    vi: {
      advice:
        'Phường Láng mới (gồm Láng Thượng cùng phần Láng Hạ và Ngọc Khánh dọc đường Láng – Nguyễn Chí Thanh – Chùa Láng) gắn liền với Bể bơi Bốn Mùa Khách sạn Bảo Sơn ngay số 50 Nguyễn Chí Thanh và rất gần cụm Vạn Bảo – Hoàng Cầu.',
      notes: [
        { label: 'Bể bốn mùa trong & sát phường', value: 'Bể Bốn Mùa Khách sạn Bảo Sơn (50 Nguyễn Chí Thanh — khách sạn 4 sao kín gió nước ấm) và Bể 73 Vạn Bảo (lọc ozone).' },
        { label: 'Thuận tiện cho sinh viên Ngoại thương – Ngoại giao', value: 'Từ phố Chùa Láng ra Bảo Sơn chỉ mất 3–5 phút đi bộ hoặc xe máy.' },
        { label: 'Kiểm tra vé lẻ khách sạn', value: 'Hỏi quầy lễ tân Khách sạn Bảo Sơn chính sách vé lượt và gói khóa học kèm riêng.' },
      ],
    },
    en: {
      advice:
        'Lang Ward (covering Lang Thuong along Nguyen Chi Thanh and Chua Lang) anchors directly around Bao Son Hotel’s 4-season indoor pool and sits minutes from 73 Van Bao.',
      notes: [
        { label: 'Primary pools', value: 'Bao Son Hotel 4-Season Pool (50 Nguyen Chi Thanh — 4-star indoor heated) and nearby 73 Van Bao Pool.' },
        { label: 'Campus & office access', value: 'Walking distance from Chua Lang universities and Nguyen Chi Thanh offices.' },
        { label: 'Check ahead', value: 'Verify non-guest day tickets vs monthly packages at Bao Son reception.' },
      ],
    },
  },
  'hoc-boi-ha-noi/phu-luong': {
    vi: {
      advice:
        'Phường Phú Lương (hợp nhất Phú Lãm, Kiến Hưng, Phú Lương và Cự Khê) nằm dọc trục Ba La – QL21B – KĐT Thanh Hà, nơi sở hữu hai bể bốn mùa mái che quy mô lớn tại KĐT Thanh Hà Cienco 5.',
      notes: [
        { label: 'Bể bốn mùa ngay trong địa bàn', value: 'Bể Bốn Mùa Thanh Hà Cienco 5 (Khu liên hợp thể thao Thanh Hà B, Kiến Hưng — 1.250m²) và Bể KĐT Thanh Hà (Cự Khê — nước ấm mùa đông).' },
        { label: 'Lựa chọn mở rộng', value: 'Hướng lên trung tâm Hà Đông có thêm Bể Học viện An Ninh C500 (50m) và Hồ Gươm Plaza.' },
        { label: 'Tuyến trục phía Nam rộng rãi', value: 'Đường trục phía Nam Cienco 5 thông thoáng, đỗ xe ô tô đưa trẻ đi học bơi rất dễ.' },
      ],
    },
    en: {
      advice:
        'Phu Luong Ward encompasses Kien Hung, Phu Luong, and the Thanh Ha Cienco 5 corridor, anchored by Thanh Ha’s large 1,250m² covered four-season swimming complex.',
      notes: [
        { label: 'Primary pools', value: 'Thanh Ha Cienco 5 Sports Complex (1,250m² heated indoor) and KDT Thanh Ha 4-Season Pool.' },
        { label: 'Easy access', value: 'Wide southern arterial boulevards provide smooth traffic and parking for families.' },
        { label: 'Check ahead', value: 'Verify weekend 1-on-1 coaching slots and kids zone depth schedules.' },
      ],
    },
  },
  'hoc-boi-ha-noi/thanh-liet': {
    vi: {
      advice:
        'Phường Thanh Liệt (gồm Tả Thanh Oai, Thanh Liệt cùng phần Đại Kim – Hạ Đình dọc đường Kim Giang – Nguyễn Xiển) nằm ngay cạnh bể bốn mùa mái vòm kính Housinco Tân Triều và không xa Bể 50m C500 Văn Quán.',
      notes: [
        { label: 'Bể gần nhất', value: 'Bể bốn mùa Housinco Tân Triều (Tầng 5 CT5 Tây Nam Kim Giang I — có cứu hộ trực và giấy phép hoạt động) và Bể C500 Văn Quán (50m ngoài trời).' },
        { label: 'Học bơi quanh năm', value: 'Housinco Tân Triều có mái kính giữ ấm giúp trẻ duy trì lớp học suốt mùa thu đông.' },
        { label: 'Di chuyển Kim Giang – Cầu Bươu', value: 'Đoạn đường Kim Giang hẹp vào giờ tan tầm; nên đi qua trục Chu Văn An kéo dài (KĐT The Manor) để tránh tắc.' },
      ],
    },
    en: {
      advice:
        'Thanh Liet Ward links Kim Giang and the Chu Van An corridor right beside Housinco Tan Trieu’s glass-domed heated pool and minutes from C500’s 50m pool.',
      notes: [
        { label: 'Nearest pools', value: 'Housinco Tan Trieu 4-Season Pool (5th fl., Kim Giang) and C500 Academy 50m Pool (seasonal).' },
        { label: 'Traffic tip', value: 'Use the wider Chu Van An extension rather than narrow Kim Giang Road during evening rush hour.' },
        { label: 'Check ahead', value: 'Confirm outside-visitor tickets and hours at Housinco reception.' },
      ],
    },
  },
  'hoc-boi-ha-noi/tuong-mai': {
    vi: {
      advice:
        'Phường Tương Mai (gộp Giáp Bát, Phương Liệt, Mai Động và phần Minh Khai) nằm kề sát tổ hợp Bể Bốn Mùa Vinhomes Times City và kết nối dọc trục Tân Mai – Giải Phóng sang bể Định Công, Hoàng Mai.',
      notes: [
        { label: 'Các bể bốn mùa lân cận', value: 'Bể Bốn Mùa Times City (458 Minh Khai — cụm 4.000m² trong nhà), Bể Nước Mặn Định Công (Trần Điền) và Green Pool Hoàng Mai (5 Linh Đường).' },
        { label: 'Phân biệt vào cửa', value: 'Times City ưu tiên cư dân/lớp liên kết; Định Công và Green Pool bán vé mở cho khách ngoài.' },
        { label: 'Đi lại trục Kim Đồng – Minh Khai', value: 'Nút ngã tư Kim Đồng – Giải Phóng đang hoàn thiện hầm chui nên kiểm tra hướng rẽ tránh giờ 17:30.' },
      ],
    },
    en: {
      advice:
        'Tuong Mai Ward connects Giap Bat and Mai Dong directly next to Vinhomes Times City and within 10 minutes of public indoor heated pools in Dinh Cong and Linh Dam.',
      notes: [
        { label: 'Nearby heated pools', value: 'Times City 4-Season Pool (residents/partners), Dinh Cong Saltwater Pool (public), and Green Pool Hoang Mai (public).' },
        { label: 'Access tip', value: 'Use Dinh Cong or Green Pool for straightforward walk-in day passes or external private instructors.' },
        { label: 'Traffic note', value: 'Allow extra time near Giai Phong – Kim Dong junction during weekday rush hours.' },
      ],
    },
  },
  'hoc-boi-hai-phong/duong-kinh': {
    vi: {
      advice:
        'Phường Dương Kinh (hợp nhất Hòa Nghĩa, Tân Thành, Anh Dũng và Hải Thành) là cửa ngõ đi Đồ Sơn dọc đường Phạm Văn Đồng – Anh Dũng 2, quy tụ cả Trường bơi chuẩn Mỹ Aqua-Tots lẫn Bể bốn mùa Hali Pool.',
      notes: [
        { label: 'Bể bốn mùa trong phường', value: 'Aqua-Tots Swim Schools Hải Phòng (Đường 11 KĐT Sao Đỏ, Anh Dũng 2 — 30–32°C cho bé) và Bể bốn mùa Hali Pool (Đường 6 Anh Dũng 2 — điện phân muối + UV).' },
        { label: 'Chuẩn nước dịu nhẹ quanh năm', value: 'Cả hai bể đều gia nhiệt trong nhà và không sử dụng nồng độ clo cao gây cay mắt.' },
        { label: 'Đường KĐT rộng thoáng', value: 'Khu Sao Đỏ – Anh Dũng 2 có đường nội khu rộng giúp phụ huynh đỗ ô tô đưa đón rất thuận lợi.' },
      ],
    },
    en: {
      advice:
        'Duong Kinh Ward covers southern Hai Phong’s Anh Dung 2 development zone, featuring both US-standard Aqua-Tots kids instruction and Hali Pool’s saltwater UV four-season club.',
      notes: [
        { label: 'Top indoor heated pools', value: 'Aqua-Tots Hai Phong (Road 11, Sao Do — 30–32°C kids school) and Hali Pool (Road 6, Anh Dung 2 — saltwater + UV).' },
        { label: 'Gentle indoor standard', value: 'Both offer modern year-round warm water and family changing facilities.' },
        { label: 'Easy drop-off', value: 'Wide Anh Dung 2 boulevards make parking effortless.' },
      ],
    },
  },
  'hoc-boi-hai-phong/gia-vien': {
    vi: {
      advice:
        'Phường Gia Viên (gộp Đằng Giang, Cầu Đất, Lạch Tray và Gia Viên) nằm ngay lõi trung tâm văn hóa thể thao Hải Phòng, sở hữu cả Bể 50m Cung Việt – Tiệp và Bể Bốn Mùa Paradise Pool khu Ngã 5 Lê Hồng Phong.',
      notes: [
        { label: 'Bể bơi trong phường', value: 'Bể Bốn Mùa Paradise Pool (Số 2 Lô 1A KĐT Ngã 5 – Lê Hồng Phong — 3 khu sâu 0,4m/0,8m/1,4m) và Bể Cung Việt – Tiệp (53 Lạch Tray — 50m ngoài trời).' },
        { label: 'Chọn theo mùa & độ tuổi', value: 'Paradise Pool điện phân muối nước ấm hợp trẻ từ 3–4 tuổi học cả mùa đông; Việt – Tiệp rộng thoáng cho bơi thể lực mùa hè.' },
        { label: 'Di chuyển trục Lạch Tray – Lê Hồng Phong', value: 'Nút Ngã 5 Cát Bi dễ đi lại và có chỗ gửi xe thuận tiện.' },
      ],
    },
    en: {
      advice:
        'Gia Vien Ward sits in downtown Hai Phong between Lach Tray and Le Hong Phong, pairing the classic 50m Viet Tiep outdoor pool with Paradise Pool’s 3-depth indoor heated saltwater club.',
      notes: [
        { label: 'In-ward options', value: 'Paradise 4-Season Pool (Le Hong Phong — 0.4/0.8/1.4m saltwater) and Viet Tiep Palace Pool (53 Lach Tray — 50m).' },
        { label: 'Kid & winter comfort', value: 'Paradise Pool handles infants through adults indoors year-round.' },
        { label: 'Check ahead', value: 'Verify summer lap lane hours at Viet Tiep and weekend group times at Paradise.' },
      ],
    },
  },
  'hoc-boi-hai-phong/ngo-quyen': {
    vi: {
      advice:
        'Phường Ngô Quyền mới (hợp nhất Máy Chai, Vạn Mỹ, Cầu Tre và phần Gia Viên) kết nối trong bán kính vài km tới cả Paradise Pool (Ngã 5 Lê Hồng Phong), Cung Việt – Tiệp (53 Lạch Tray) và cụm Hồng Bàng qua cầu Lạc Long.',
      notes: [
        { label: 'Các bể gần nhất', value: 'Bể Bốn Mùa Paradise Pool (Ngã 5 Lê Hồng Phong — nước ấm điện phân muối) và Bể 50m Cung Việt – Tiệp (53 Lạch Tray).' },
        { label: 'Hướng Thủy Nguyên mới', value: 'Qua cầu Hoàng Văn Thụ sang KĐT Bắc Sông Cấm cũng rất nhanh nếu cần thêm lựa chọn bể bốn mùa mới.' },
        { label: 'Gửi xe & giờ cao điểm', value: 'Đoạn Lê Lợi – Đà Nẵng – Cầu Đất đông xe giờ tan tầm; chọn buổi sáng hoặc sau 19:00 đi bơi thoải mái hơn.' },
      ],
    },
    en: {
      advice:
        'Ngo Quyen Ward spans central port-side Hai Phong (May Chai to Cau Tre), placing residents minutes from Paradise 4-Season Pool, Viet Tiep 50m Pool, and Bac Song Cam across the river.',
      notes: [
        { label: 'Closest venues', value: 'Paradise Pool (Le Hong Phong), Viet Tiep Pool (53 Lach Tray), and Bac Song Cam Pool across Hoang Van Thu Bridge.' },
        { label: 'All-weather pick', value: 'Paradise Pool keeps warm saltwater indoors through winter months.' },
        { label: 'Check ahead', value: 'Confirm public lane availability before arriving during rush hours.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/bac-giang': {
    vi: {
      advice:
        'Phường Bắc Giang mới (hợp nhất Thọ Xương, Ngô Quyền, Xương Giang, Hoàng Văn Thụ, Trần Phú, Dĩnh Kế, Dĩnh Trì) là khu lõi trung tâm TP. Bắc Giang cũ, quy tụ hai bể bốn mùa nước ấm lớn là Nhà Thi Đấu tỉnh và TUTA Fitness & Pool.',
      notes: [
        { label: 'Bể bốn mùa trong phường', value: 'Bể Bốn Mùa Nhà Thi Đấu Bắc Giang (đường Nghĩa Long — chuẩn 50m lọc ozone nước ấm) và TUTA Fitness & Pool (Số 3 Hùng Vương — trong nhà kèm gym).' },
        { label: 'Ưu thế bơi 50m quanh năm', value: 'Nhà Thi Đấu Bắc Giang có làn 50m hiếm thấy nhưng vẫn có gia nhiệt và làn riêng cho lớp kèm.' },
        { label: 'Giao thông trung tâm thuận lợi', value: 'Hai đường Nghĩa Long và Hùng Vương rộng thoáng, có bãi đỗ ô tô ngay gần cổng.' },
      ],
    },
    en: {
      advice:
        'Bac Giang Ward consolidates downtown former Bac Giang City, featuring two year-round heated indoor options: the 50m Provincial Sports Arena Pool and TUTA Fitness & Pool.',
      notes: [
        { label: 'In-ward options', value: 'Bac Giang Sports Arena 4-Season Pool (Nghia Long — 50m ozone-heated) and TUTA Fitness & Pool (3 Hung Vuong — indoor heated + gym).' },
        { label: 'Year-round standard', value: 'Both provide winter heating and locker rooms suitable for continuous training.' },
        { label: 'Check ahead', value: 'Compare single-visit tickets at Nghia Long vs club packages at 3 Hung Vuong.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/quang-hanh': {
    vi: {
      advice:
        'Phường Quang Hanh (hợp nhất Cẩm Thạch, Cẩm Thủy và Quang Hanh) nằm giữa Hạ Long và Cẩm Phả bên vịnh Bái Tử Long, nổi bật ngay địa bàn Cẩm Thạch với Bể bơi Khoáng Nóng Trung tâm Điều dưỡng Địa chất.',
      notes: [
        { label: 'Bể bơi đặc trưng trong phường', value: 'Bể bơi Khoáng Nóng Trung tâm Điều dưỡng Địa chất (Cẩm Thạch — nguồn nước khoáng mặn ấm tự nhiên quanh năm).' },
        { label: 'Bể thể thao lân cận 10 phút', value: 'Sang trung tâm Cẩm Phả kế bên có thêm Bể 50m Than Cẩm Phả và Green Yoga & Fitness (đường Thanh Niên).' },
        { label: 'Lợi ích bơi dưỡng sinh & mùa rét', value: 'Nước khoáng ấm tự nhiên rất hợp cho người lớn tuổi, trẻ sợ lạnh và người phục hồi khớp.' },
      ],
    },
    en: {
      advice:
        'Quang Hanh Ward (combining Cam Thach, Cam Thuy, and Quang Hanh) sits right along Bai Tu Long Bay, famed locally for Cam Thach’s natural heated mineral swimming center.',
      notes: [
        { label: 'Unique local pool', value: 'Geology Rehabilitation Thermal Mineral Pool (Cam Thach — naturally warm salty mineral water year-round).' },
        { label: 'Nearby lap lanes', value: 'Cam Pha’s 50m Coal Sports Pool and Green Fitness are 10 minutes east.' },
        { label: 'Check ahead', value: 'Verify public swimming session hours and mineral-water maintenance periods.' },
      ],
    },
  },
  'hoc-boi-lao-cai/sa-pa': {
    vi: {
      advice:
        'Phường Sa Pa (hợp nhất Hàm Rồng, Ô Quý Hồ, Sa Pả và Cầu Mây) là khu du lịch vùng cao khí hậu lạnh quanh năm, sở hữu hai bể bơi bốn mùa vách kính nước ấm giữ 30–33°C tại Pistachio Hotel và Silk Path Grand.',
      notes: [
        { label: 'Bể nước ấm trong phường', value: 'Bể Bốn Mùa Pistachio Hotel (29 Thác Bạc — 4 mặt kính duy trì 30–32°C) và Silk Path Grand Resort (Đồi Quan Chu Lý — vách kính panorama 31–33°C).' },
        { label: 'Lưu ý điều kiện vào cửa', value: 'Cả hai đều là bể khách sạn 4–5 sao; du khách không lưu trú cần gọi hỏi lễ tân chính sách vé bơi lẻ.' },
        { label: 'Giữ ấm sau khi lên bờ', value: 'Không khí Sa Pa nhiều sương lạnh, luôn chuẩn bị áo ấm và sấy khô tóc ngay trong khu phòng tắm.' },
      ],
    },
    en: {
      advice:
        'Sa Pa Ward covers downtown Sa Pa’s high mountain town, offering two glass-enclosed heated hotel pools maintained at 30–33°C even during winter fog and frost.',
      notes: [
        { label: 'Heated indoor pools', value: 'Pistachio Hotel (29 Thac Bac — 30–32°C glass box) and Silk Path Grand Resort (31–33°C panorama pool).' },
        { label: 'Guest access rule', value: 'Hotel pools prioritize guests; contact reception beforehand regarding non-resident day passes.' },
        { label: 'Mountain care', value: 'Dry hair completely indoors before stepping back out into chilly Sa Pa air.' },
      ],
    },
  },
  'hoc-boi-thai-nguyen/pho-yen': {
    vi: {
      advice:
        'Phường Phổ Yên mới (gộp Ba Hàng, Hồng Tiến, Bãi Bông và Đắc Sơn) là trung tâm công nghiệp phía Nam Thái Nguyên quanh KCN Yên Bình, có cả bể 25m công lập mái vòm thép lẫn bể dịch vụ tư nhân gần khu dân cư Samsung.',
      notes: [
        { label: 'Các bể tại Phổ Yên', value: 'Bể Thể thao Phổ Yên – TT TDTT (Lý Nam Đế, Ba Hàng — 25m mái vòm thép sâu 1,0–1,8m) và Bể Hoàng Hải Phổ Yên (đường 47M, Đồng Tiến).' },
        { label: 'Thuận tiện cho con em KCN', value: 'Nằm sát khu dân cư Ba Hàng – Đồng Tiến giúp phụ huynh tan ca dễ đón trẻ học bơi.' },
        { label: 'Kiểm tra lịch mở cửa mùa vụ', value: 'Hỏi trực tiếp quầy vé về tháng mở/đóng cửa trong năm và giờ lớp thiếu nhi cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Pho Yen Ward covers Ba Hang and neighboring zones near the Yen Binh Industrial Park, pairing a steel-canopy 25m municipal pool on Ly Nam De with Hoang Hai neighborhood pool.',
      notes: [
        { label: 'Local options', value: 'Pho Yen Sports Center Pool (Ly Nam De — 25m with roof cover, 1.0–1.8m depth) and Hoang Hai Pool (47M St., Dong Tien).' },
        { label: 'Shift-friendly timing', value: 'Convenient after-work access for Samsung-area families.' },
        { label: 'Seasonal note', value: 'Confirm outdoor/semi-covered opening months outside warm summer season.' },
      ],
    },
  },
  'hoc-boi-tuyen-quang/minh-xuan': {
    vi: {
      advice:
        'Phường Minh Xuân mới (gộp Ỷ La, Tân Hà, Phan Thiết và Minh Xuân) là lõi trung tâm TP. Tuyên Quang cũ, quy tụ bể bốn mùa nước ấm Spa2 Ngọc Hà (86 Nguyễn Trãi) và bể ngoài trời có sục Jacuzzi tại Royal Plaza Center.',
      notes: [
        { label: 'Cụm bể trong trung tâm', value: 'Bể Bốn Mùa Spa2 Ngọc Hà (86 Nguyễn Trãi / đường Chiến Thắng Sông Lô — gia nhiệt quanh năm), Royal Plaza Center (Lý Thái Tổ — lọc châu Âu) và Z113 (Yên Sơn lân cận).' },
        { label: 'Chọn theo mùa', value: 'Mùa đông Tuyên Quang lạnh nên chọn bể bốn mùa Spa2 Ngọc Hà; mùa hè Royal Plaza thoáng rộng cho gia đình.' },
        { label: 'Vị trí dễ tìm', value: 'Các điểm đều nằm trên trục chính Nguyễn Trãi – Lý Thái Tổ gần cầu Nông Tiến.' },
      ],
    },
    en: {
      advice:
        'Minh Xuan Ward spans downtown Tuyen Quang City, pairing year-round indoor heated lanes at Spa2 Ngoc Ha with outdoor European-filtered lanes at Royal Plaza Center.',
      notes: [
        { label: 'City options', value: 'Spa2 Ngoc Ha 4-Season Pool (86 Nguyen Trai / Chien Thang Song Lo) and Royal Plaza Center (Ly Thai To — with kids section and Jacuzzi).' },
        { label: 'All-weather split', value: 'Ngoc Ha runs heated indoor lanes through winter cold fronts; Royal Plaza fits sunny months.' },
        { label: 'Check ahead', value: 'Confirm public guest fees and coaching schedules at each desk.' },
      ],
    },
  },
  'hoc-boi-lang-son/tam-thanh': {
    vi: {
      advice:
        'Phường Tam Thanh (hợp nhất Tam Thanh và Hoàng Đồng khu trung tâm Tây Bắc TP. Lạng Sơn cũ) sở hữu ngay Bể bơi Cung Thanh Thiếu Nhi trên đường Yết Kiêu và nằm sát bể bốn mùa Vincom Plaza đường Trần Hưng Đạo.',
      notes: [
        { label: 'Bể bơi trong và sát ranh', value: 'Bể Cung Thanh Thiếu Nhi Lạng Sơn (đường Yết Kiêu — mái lưới che nắng cho trẻ 5–15 tuổi) và Bể Bốn Mùa Vincom Plaza (số 2 Trần Hưng Đạo — nước ấm quanh năm).' },
        { label: 'Mùa hè vs mùa đông', value: 'Cung Thanh Thiếu Nhi là địa chỉ phổ cập hè quen thuộc giá mềm; mùa đông chuyển sang tầng 5 Vincom Plaza.' },
        { label: 'Đường đi gần chợ Đêm – Ga Lạng Sơn', value: 'Các điểm chỉ cách nhau vài phút di chuyển nội thành.' },
      ],
    },
    en: {
      advice:
        'Tam Thanh Ward (combining Tam Thanh and Hoang Dong in northwest central Lang Son) pairs the Yet Kieu Youth Center summer pool with the heated 4-season Vincom Plaza pool minutes east.',
      notes: [
        { label: 'Closest venues', value: 'Lang Son Youth Palace Pool (Yet Kieu — shaded summer classes for ages 5–15) and Vincom Plaza 4-Season Pool (2 Tran Hung Dao).' },
        { label: 'Seasonal choice', value: 'Use the Youth Palace for budget summer basics and Vincom for heated winter training.' },
        { label: 'Check ahead', value: 'Confirm summer intake dates at Yet Kieu and day-pass hours at Vincom.' },
      ],
    },
  },
  'hoc-boi-ha-noi/chuong-duong': {
    vi: {
      advice:
        'Xã Chương Dương mới (hợp nhất Chương Dương, Lê Lợi, Thắng Lợi và Tự Nhiên thuộc Thường Tín cũ) nằm ven đê Hữu Hồng phía Nam Hà Nội. Để tập tại bể lọc tuần hoàn cố định, học viên thường di chuyển khoảng 10–15 phút vào khu trung tâm Thị trấn Thường Tín cũ hoặc sang Ngọc Hồi.',
      notes: [
        { label: 'Bể bơi gần thuận tiện nhất', value: 'Bể bơi Trung tâm TDTT Thường Tín (khu vực thị trấn Thường Tín cũ) hoặc Green Pool Thanh Trì (ngõ 673 Ngọc Hồi — bể bốn mùa nước ấm).' },
        { label: 'An toàn vùng bãi ven sông Hồng', value: 'Tuyệt đối không cho trẻ em tự tập bơi ngoài bãi sông Hồng hay ao đầm nội đồng; ưu tiên học nổi và đứng nước ở bể có cứu hộ.' },
        { label: 'Lớp phổ cập hè', value: 'Theo dõi thông báo bể lắp ghép mùa hè tại cụm trường tiểu học Chương Dương – Tự Nhiên.' },
      ],
    },
    en: {
      advice:
        'Chuong Duong Commune along the Red River south of Hanoi relies on pools in nearby central Thuong Tin Town (~10–15 minutes west) or year-round indoor heated lanes at Green Pool Thanh Tri.',
      notes: [
        { label: 'Nearest pools', value: 'Thuong Tin District Sports Pool (seasonal) and Green Pool Thanh Tri (673 Ngoc Hoi — indoor heated year-round).' },
        { label: 'River safety', value: 'Never swim in Red River sandbanks or farm ponds; keep youth training in supervised pools.' },
        { label: 'Check ahead', value: 'Verify summer portable pool schedules at local commune schools.' },
      ],
    },
  },
  'hoc-boi-ha-noi/noi-bai': {
    vi: {
      advice:
        'Xã Nội Bài mới (gộp Phú Cường, Hiền Ninh, Thanh Xuân, Mai Đình và Phú Minh quanh sân bay Nội Bài) nằm ngay cửa ngõ đường Võ Văn Kiệt – Quốc lộ 2, thuận tiện nhất là lên Bể bơi Trung tâm TDTT Sóc Sơn hoặc xuôi về Bể bốn mùa Mê Linh Plaza.',
      notes: [
        { label: 'Cụm bể gần sân bay Nội Bài', value: 'Bể bơi Trung tâm TDTT Sóc Sơn (đường Núi Đôi — 25m ngoài trời) và Bể Bốn Mùa Mê Linh Plaza (TTTM Mê Linh — nước ấm trong nhà quanh năm).' },
        { label: 'Di chuyển nhanh theo đường Võ Văn Kiệt', value: 'Từ khu Phú Minh – Mai Đình xuống TTTM Mê Linh Plaza chỉ mất khoảng 10–15 phút ô tô hoặc xe máy.' },
        { label: 'Lựa chọn mùa đông', value: 'Nhờ hệ thống điều nhiệt trong nhà, Mê Linh Plaza giúp học viên khu Nội Bài bơi thoải mái qua mùa lạnh.' },
      ],
    },
    en: {
      advice:
        'Noi Bai Commune surrounds Noi Bai International Airport (Phu Minh to Thanh Xuan), placing families 10–15 minutes north to Soc Son Sports Pool or south via Vo Van Kiet to indoor heated Me Linh Plaza.',
      notes: [
        { label: 'Closest pools', value: 'Me Linh Plaza 4-Season Pool (indoor heated, 10–15 mins south) and Soc Son District Sports Pool (Nui Doi St., seasonal).' },
        { label: 'Easy highway links', value: 'Quick access along Vo Van Kiet and Highway 2 without urban bottlenecks.' },
        { label: 'Check ahead', value: 'Confirm opening hours at Soc Son Sports Center outside summer months.' },
      ],
    },
  },
  'hoc-boi-ha-tinh/ky-anh': {
    vi: {
      advice:
        'Xã Kỳ Anh mới (hợp nhất Thị trấn Kỳ Đồng, Kỳ Giang, Kỳ Tiến và Kỳ Phú) nằm dọc trục QL1A phía Bắc TX. Kỳ Anh cũ, thuận tiện di chuyển khoảng 10–15 phút vào cụm bể Hưng Trí và KKT Vũng Áng tại phường Sông Trí kế bên.',
      notes: [
        { label: 'Hồ bơi gần nhất theo QL1A', value: 'Bể bơi Trung tâm VHTT & TT Kỳ Anh (đường Lê Đại Hành, Hưng Trí cũ — có mái che lưới) và Bể KS Mường Thanh Grand Kỳ Anh (Kỳ Trinh).' },
        { label: 'Phổ cập bơi vùng biển ngang', value: 'Khu vực Kỳ Xuân – Kỳ Phú giáp biển nên phụ huynh cần ưu tiên cho trẻ học kỹ năng nổi ngửa và xử lý chuột rút.' },
        { label: 'Đi lại thuận tiện', value: 'Chạy thẳng Quốc lộ 1A từ Kỳ Đồng vào Hưng Trí chỉ khoảng 10–12 km đường bằng phẳng.' },
      ],
    },
    en: {
      advice:
        'Ky Anh Commune (combining former Ky Dong Town, Ky Giang, Ky Tien, and Ky Phu along Highway 1A) connects in 10–15 minutes south to Song Tri’s municipal and hotel pools.',
      notes: [
        { label: 'Nearest pools', value: 'Ky Anh Sports Center Pool (Le Dai Hanh, former Hung Tri — mesh shade) and Muong Thanh Grand Ky Anh Hotel Pool.' },
        { label: 'Coastal safety', value: 'Prioritize floating and cramp-recovery skills for children living near coastal beaches.' },
        { label: 'Check ahead', value: 'Verify summer municipal class dates and hotel guest-pass fees.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/ninh-phuoc': {
    vi: {
      advice:
        'Xã Ninh Phước (hợp nhất Thị trấn Phước Dân, Phước Thuận và Phước Hải — vùng Ninh Thuận cũ nay thuộc Khánh Hòa mở rộng) nằm gần trục QL1A kết nối khu vực Phan Rang – Bảo An. Khi tra cứu hồ bơi cố định, người học có thể kiểm tra hồ dịch vụ khu vực trung tâm Phan Rang cũ hoặc hướng Nha Trang.',
      notes: [
        { label: 'Hướng tìm bể gần nhất', value: 'Hỏi trước các hồ bơi dịch vụ, khách sạn tại trung tâm Phan Rang – Tháp Chàm cũ (cách ~8–10 km theo QL1A) hoặc lịch phổ cập bơi trường học tại Phước Dân.' },
        { label: 'Đặc thù nắng gió Ninh Thuận cũ', value: 'Thời tiết nhiều nắng gió quanh năm thuận lợi tập bơi sáng sớm 06:00–08:00 hoặc sau 16:30.' },
        { label: 'An toàn kênh mương thủy lợi', value: 'Khu vực có nhiều mương dẫn nước nông nghiệp chảy xiết; nhắc nhở trẻ tuyệt đối không xuống tắm tự phát.' },
      ],
    },
    en: {
      advice:
        'Ninh Phuoc Commune (incorporating former Phuoc Dan Town, Phuoc Thuan, and Phuoc Hai in southern expanded Khanh Hoa) connects ~8–10 km north along Highway 1A toward central Phan Rang.',
      notes: [
        { label: 'Regional search tip', value: 'Check municipal and hotel swimming options around former Phan Rang – Thap Cham (~8–10 km) or school summer programs in Phuoc Dan.' },
        { label: 'Best swim times', value: 'Early mornings (06:00–08:00) and late afternoons dodge intense sunny winds.' },
        { label: 'Canal safety', value: 'Supervise children strictly around irrigation canals and focus on water-survival basics.' },
      ],
    },
  },
  'hoc-boi-tay-ninh/tan-an': {
    vi: {
      advice:
        'Phường Tân An mới (hợp nhất Phường 7 cũ cùng Bình Tâm, Nhơn Thạnh Trung và An Vĩnh Ngãi — nay thuộc Tây Ninh mở rộng) nằm sát khu trung tâm Tân An (phường Long An), rất gần Hồ bơi 175 có mái che toàn phần và Hồ bơi Biển Đông.',
      notes: [
        { label: 'Hồ bơi gần nhất (5–10 phút)', value: 'Hồ bơi 175 Tỉnh đội Long An (175 Quốc lộ 62 — mái che kín nắng mưa), Hồ bơi Biển Đông (Nguyễn An Ninh) và Hàng Giang (Hướng Thọ Phú).' },
        { label: 'Lựa chọn cho ngày nắng/mưa', value: 'Hồ bơi 175 giúp phụ huynh khu Bình Tâm – Nhơn Thạnh Trung đưa con đi học đều đặn bất kể thời tiết.' },
        { label: 'Di chuyển qua cầu Tân An / Vành đai', value: 'Qua tuyến Hùng Vương – QL62 sang khu vực Phường 6 cũ chỉ mất vài phút.' },
      ],
    },
    en: {
      advice:
        'Tan An Ward (uniting former Ward 7, Binh Tam, and Nhon Thanh Trung across eastern former Tan An City) sits 5–10 minutes from roofed Pool 175 and central Bien Dong Pool.',
      notes: [
        { label: 'Closest pools', value: '175 Military Pool (175 QL62 — fully roofed), Bien Dong Pool (Nguyen An Ninh), and Hang Giang Eco Pool.' },
        { label: 'All-weather fit', value: 'Pool 175’s full roof keeps beginner sessions steady through afternoon rains or tropical glare.' },
        { label: 'Check ahead', value: 'Verify gate admission hours and youth lane times.' },
      ],
    },
  },
  'hoc-boi-dong-thap/my-tra': {
    vi: {
      advice:
        'Phường Mỹ Trà (hợp nhất Mỹ Phú, Nhị Mỹ, An Bình và Mỹ Trà) ôm trọn lõi trung tâm hành chính Cao Lãnh cũ với hai bể công lập trọng điểm ngay trên địa bàn Mỹ Phú là Khu Liên Hợp TDTT Đồng Tháp và Nhà Thiếu Nhi tỉnh.',
      notes: [
        { label: 'Hồ bơi ngay tại Mỹ Phú cũ', value: 'Hồ bơi Khu Liên Hợp TDTT Đồng Tháp (Số 2 Duy Tân — chuẩn thi đấu) và Hồ bơi TT Thanh Thiếu Nhi tỉnh (38 Điện Biên Phủ — mái che lưới cho bé).' },
        { label: 'Lựa chọn cho từng lứa tuổi', value: 'Trẻ mầm non, tiểu học tập rất hợp tại 38 Điện Biên Phủ; thanh thiếu niên bơi sức bền sang số 2 Duy Tân.' },
        { label: 'Đường nội ô rộng rãi', value: 'Hai đường Duy Tân và Điện Biên Phủ sạch đẹp, rất dễ gửi xe và chờ con học bơi.' },
      ],
    },
    en: {
      advice:
        'My Tra Ward incorporates former My Phu, the administrative core of Cao Lanh, putting both the Dong Thap Sports Complex Pool and Provincial Youth Center Pool right inside the ward.',
      notes: [
        { label: 'In-ward venues', value: 'Dong Thap Sports Complex Pool (2 Duy Tan — competition lanes) and Youth Center Pool (38 Dien Bien Phu — shaded kids tiers).' },
        { label: 'Age fit', value: 'Dien Bien Phu suits younger learners while Duy Tan handles serious lap training.' },
        { label: 'Check ahead', value: 'Confirm public hours outside provincial swim-team training sessions.' },
      ],
    },
  },
  'hoc-boi-ca-mau/hoa-thanh': {
    vi: {
      advice:
        'Phường Hòa Thành mới (gộp Hòa Tân, Hòa Thành và phần Phường 6 – Phường 7 TP. Cà Mau cũ) nằm ngay cửa ngõ phía Đông Nam trung tâm Cà Mau, chỉ cách Hồ bơi Bạch Đằng và cụm Nhà Thiếu Nhi khoảng 10–15 phút.',
      notes: [
        { label: 'Hồ bơi gần trung tâm Cà Mau', value: 'Hồ bơi Bạch Đằng (đường Bạch Đằng, P.7 cũ), Hồ bơi Thanh Thế – Nhà Thiếu Nhi (đường Lê Duẩn) và cụm khách sạn Phan Ngọc Hiển.' },
        { label: 'Ưu tiên dạy bơi cho học sinh vùng ven', value: 'Khu vực Hòa Tân – Hòa Thành nhiều kênh rạch, phụ huynh nên cho trẻ học sớm kỹ năng nổi ngửa và đứng nước.' },
        { label: 'Thời gian di chuyển ngắn', value: 'Theo trục Quản Lộ – Phụng Hiệp hoặc đường Bạch Đằng vào trung tâm rất thuận đường.' },
      ],
    },
    en: {
      advice:
        'Hoa Thanh Ward borders southeastern central Ca Mau, putting families 10–15 minutes from Bach Dang Pool, the Children’s House learn-to-swim center, and Phan Ngoc Hien hotel pools.',
      notes: [
        { label: 'Nearest pools', value: 'Bach Dang Pool (Bach Dang St.), Thanh The Children’s House (Le Duan), and Phu Cuong / Muong Thanh hotel pools.' },
        { label: 'Rural canal safety', value: 'Teach children back-floating and calm water treading early.' },
        { label: 'Check ahead', value: 'Verify afternoon group course availability at Bach Dang or Thanh The.' },
      ],
    },
  },
  'hoc-boi-ha-noi/thuong-tin': {
    vi: {
      advice:
        'Xã Thường Tín mới (hợp nhất Thị trấn Thường Tín, Tiền Phong, Hiền Giang và Hòa Bình) có ngay Bể bơi Trung tâm TDTT Thường Tín phục vụ dân sinh và học sinh quanh trục QL1A cửa ngõ phía Nam Hà Nội.',
      notes: [
        { label: 'Hồ bơi tại chỗ', value: 'Bể bơi Trung tâm TDTT Thường Tín (khu vực thị trấn cũ — có làn ngăn sóng, phòng thay đồ riêng và cứu hộ trực).' },
        { label: 'Phương án bốn mùa mùa đông', value: 'Nếu học bơi vào mùa lạnh tháng 11–3 có thể đi dọc QL1A khoảng 15 phút lên Green Pool Thanh Trì (673 Ngọc Hồi).' },
        { label: 'Lựa chọn khung giờ sáng', value: 'Mùa hè bể huyện buổi chiều rất đông học sinh; học kèm nên đặt lịch sáng sớm.' },
      ],
    },
    en: {
      advice:
        'Thuong Tin Commune (incorporating former Thuong Tin Town along Highway 1A south of Hanoi) is served by the local District Sports Pool in summer and Green Pool Thanh Tri (~15 mins north) in winter.',
      notes: [
        { label: 'Local & heated options', value: 'Thuong Tin District Sports Pool (seasonal outdoor) and Green Pool Thanh Tri (673 Ngoc Hoi — heated indoor).' },
        { label: 'Beat the summer crowd', value: 'Morning sessions are calmer than crowded late-afternoon student periods.' },
        { label: 'Check ahead', value: 'Confirm seasonal opening months at the district sports desk.' },
      ],
    },
  },
  'hoc-boi-ha-noi/thach-that': {
    vi: {
      advice:
        'Xã Thạch Thất mới (hợp nhất Thị trấn Liên Quan, Cẩm Yên, Đại Đồng và Kim Quan) sở hữu Bể bơi Nhà Thi Đấu Thạch Thất có mái che 25m x 12m ngay trung tâm Liên Quan và nằm gần bể 6 làn ĐH FPT Hòa Lạc.',
      notes: [
        { label: 'Bể bơi trong địa bàn', value: 'Bể bơi Nhà Thi Đấu Thạch Thất (thị trấn Liên Quan cũ — có mái che, 25m x 12m) và Bể ĐH FPT Hòa Lạc (Thạch Hòa — 6 làn ngoài trời).' },
        { label: 'Phù hợp học kèm 1-1 cho bé', value: 'Nhà Thi Đấu Liên Quan có mái che giúp trẻ em học buổi chiều không lo say nắng.' },
        { label: 'Kiểm tra lịch sinh viên Hòa Lạc', value: 'Bể ĐH FPT ưu tiên sinh viên trong trường; khách ngoài nên hỏi trước quy định ra vào.' },
      ],
    },
    en: {
      advice:
        'Thach That Commune (uniting former Lien Quan Town with neighboring western communes) features a covered 25m x 12m indoor-roofed district pool and sits near FPT University’s 6-lane campus pool.',
      notes: [
        { label: 'Local venues', value: 'Thach That Arena Pool (Lien Quan — roofed 25m x 12m) and FPT University Hoa Lac Pool (6 lanes, campus rules).' },
        { label: 'Daytime comfort', value: 'The roofed district arena protects young beginners from midday sun and summer showers.' },
        { label: 'Check ahead', value: 'Verify non-student access policies at FPT Hoa Lac before visiting.' },
      ],
    },
  },
  'hoc-boi-hai-phong/hung-dao': {
    vi: {
      advice:
        'Phường Hưng Đạo (gộp Đa Phúc, Hưng Đạo, Anh Dũng và Hải Thành) nằm ngay lõi KĐT Sao Đỏ – Anh Dũng 2 bên cầu Rào, nơi tập trung cả Trường bơi chuẩn Mỹ Aqua-Tots Hải Phòng lẫn Bể bốn mùa điện phân muối Hali Pool.',
      notes: [
        { label: 'Bể bốn mùa trong địa bàn', value: 'Aqua-Tots Swim Schools Hải Phòng (Đường 11 KĐT Sao Đỏ — nước ấm 30–32°C cho bé) và Hali Pool (Đường 6 Anh Dũng 2 — muối + UV kèm gym).' },
        { label: 'Thuận tiện cho cả nội thành lẫn Dương Kinh', value: 'Từ trung tâm Lê Chân qua cầu Rào 1 hoặc cầu Rào 2 chỉ mất 5–10 phút.' },
        { label: 'Đặt lịch giữ chỗ', value: 'Nên liên hệ Aqua-Tots hoặc Hali Pool trước để xếp đúng khung giờ đánh giá đầu vào.' },
      ],
    },
    en: {
      advice:
        'Hung Dao Ward anchors Hai Phong’s Rao Bridge – Anh Dung 2 residential belt, directly hosting Aqua-Tots Hai Phong (30–32°C kids school) and saltwater Hali Pool.',
      notes: [
        { label: 'Top heated venues', value: 'Aqua-Tots Hai Phong (Sao Do — warm kids instruction) and Hali Pool (Anh Dung 2 — saltwater + UV + gym).' },
        { label: 'Quick bridge access', value: '5–10 minutes from central Hai Phong via Rao 1 or Rao 2 Bridges.' },
        { label: 'Check ahead', value: 'Pre-book level assessments for kids’ small-group slots.' },
      ],
    },
  },
  'hoc-boi-tphcm/an-nhon-tay': {
    vi: {
      advice:
        'Xã An Nhơn Tây mới (hợp nhất Phú Mỹ Hưng, An Phú và An Nhơn Tây khu vực Bắc Củ Chi) nằm cách trung tâm Củ Chi khoảng 15–20 km theo Tỉnh lộ 7 – Tỉnh lộ 15. Để tập tại bể chuẩn có cứu hộ, học viên thường di chuyển về Hồ bơi Trung tâm VHTT Củ Chi (Tỉnh lộ 8).',
      notes: [
        { label: 'Hồ bơi công lập gần nhất', value: 'Hồ bơi Trung tâm VHTT Củ Chi (Tỉnh lộ 8, xã Củ Chi — hồ 50m nước giếng khoáng lọc sạch).' },
        { label: 'Lựa chọn rèn kỹ năng hè', value: 'Phụ huynh khu vực Bắc Củ Chi có thể ghép nhóm cuối tuần xuống thị trấn Củ Chi cũ hoặc hỏi lịch phổ cập bơi trường học.' },
        { label: 'An toàn kênh Đông – sông Sài Gòn', value: 'Nhắc nhở trẻ không tắm tự phát tại các đoạn kênh thủy lợi; ưu tiên khóa học bơi nổi cơ bản trước.' },
      ],
    },
    en: {
      advice:
        'An Nhon Tay Commune in northern Cu Chi sits ~15–20 km from the 50m Cu Chi District Sports Pool along Provincial Roads 7 and 8.',
      notes: [
        { label: 'Nearest public 50m pool', value: 'Cu Chi Culture & Sports Center Pool (Provincial Road 8 — filtered mineral well water).' },
        { label: 'Weekend planning', value: 'Families often combine weekend errands in central Cu Chi with structured youth lessons.' },
        { label: 'Canal safety', value: 'Discourage swimming in irrigation canals; build strong breaststroke and floating habits in regulated pools.' },
      ],
    },
  },
  'hoc-boi-tphcm/phuoc-thang': {
    vi: {
      advice:
        'Phường Phước Thắng (hợp nhất Phường 11 và Phường 12 khu vực cửa ngõ Bắc Vũng Tàu cũ — nay thuộc TP.HCM) kết nối trực tiếp dọc trục đường 30 Tháng 4 – 2 Tháng 9 vào Hồ bơi Chung cư Gateway Chí Linh và cụm trung tâm Vũng Tàu.',
      notes: [
        { label: 'Hồ bơi gần nhất trên trục vào phố', value: 'Hồ bơi Chung cư Gateway Chí Linh Luxury Pool (Tầng 3 KĐT Chí Linh — điện phân muối dịu mắt) và Hồ bơi Maxim (Phường 7 cũ).' },
        { label: 'Hướng ngược lên Bà Rịa', value: 'Nếu cần làn bơi 50m 8 làn có thể qua cầu Cỏ May lên Trung tâm TDTT Bà Rịa (~10–15 phút).' },
        { label: 'Lưu ý gió biển Chí Linh', value: 'Buổi chiều muộn gió khá lộng; mang khăn lau khô người ngay cho trẻ sau khi lên khỏi hồ tầng 3.' },
      ],
    },
    en: {
      advice:
        'Phuoc Thang Ward covers Vung Tau’s northern highway gateway (former Wards 11 and 12, now part of expanded HCMC), linking minutes south to Gateway Chi Linh’s saltwater pool or north to Ba Ria’s 50m complex.',
      notes: [
        { label: 'Closest pools', value: 'Gateway Chi Linh Luxury Pool (3rd fl. — saltwater filtration), Maxim Pool, and Ba Ria Sports 50m Pool north across Co May Bridge.' },
        { label: 'Gentle water', value: 'Gateway’s salt treatment helps prevent chlorine eye sting for kids.' },
        { label: 'Check ahead', value: 'Confirm public guest fees at Gateway reception before going.' },
      ],
    },
  },
  'hoc-boi-tay-ninh/kien-tuong': {
    vi: {
      advice:
        'Phường Kiến Tường (hợp nhất Phường 1, Phường 2 và Phường 3 TX. Kiến Tường cũ vùng Đồng Tháp Mười — nay thuộc Tây Ninh mở rộng) nằm ngay trục Quốc lộ 62. Do vùng biên giới Đồng Tháp Mười cách Tân An trên 60 km, phụ huynh nên ưu tiên hỏi lịch phổ cập bơi tại chỗ trước khi tính đường xa.',
      notes: [
        { label: 'Tra cứu bể bơi tại chỗ', value: 'Kiểm tra trực tiếp các bể bơi dịch vụ tư nhân, hồ bơi trường học hoặc bể lắp ghép hè tại khu trung tâm Kiến Tường cũ.' },
        { label: 'Bể đã niêm yết trên tuyến QL62', value: 'Theo QL62 về phía trung tâm Tân An cũ có Hồ bơi 175 có mái che toàn phần (~60–65 km).' },
        { label: 'Kỹ năng sống còn mùa nước nổi', value: 'Vùng trũng Đồng Tháp Mười ngập sâu mùa nước nổi; trẻ em cần thành thạo đứng nước, nổi ngửa và mặc áo phao đúng quy cách.' },
      ],
    },
    en: {
      advice:
        'Kien Tuong Ward covers downtown former Kien Tuong Town in the flood-prone Dong Thap Muoi basin along Highway 62 (~60 km west of listed pools in Tan An).',
      notes: [
        { label: 'Local verification', value: 'Ask local schools and municipal offices in central Kien Tuong about summer portable swim programs first.' },
        { label: 'Listed Highway 62 venue', value: '175 Long An Military Pool (~60–65 km east in Tan An) is the nearest listed year-round roofed pool.' },
        { label: 'Flood-season safety', value: 'Master back-floating, water treading, and life-jacket habits before seasonal floods.' },
      ],
    },
  },
};
