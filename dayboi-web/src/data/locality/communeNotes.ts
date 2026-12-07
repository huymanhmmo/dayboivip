export interface CommunePracticalNote {
  advice: string;
  notes: { label: string; value: string }[];
}

export const communePracticalNotes: Record<string, { vi: CommunePracticalNote; en: CommunePracticalNote }> = {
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
};
