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
};
