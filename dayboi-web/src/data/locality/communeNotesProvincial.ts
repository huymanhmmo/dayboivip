import type { CommunePracticalNote } from './communeNotes';

export const communeNotesProvincial: Record<string, { vi: CommunePracticalNote; en: CommunePracticalNote }> = {
  'hoc-boi-ha-noi/ba-vi': {
    vi: {
      advice:
        'Xã Ba Vì (sáp nhập từ Ba Vì, Khánh Thượng và phần còn lại Minh Quang, diện tích 125.4 km²) nằm ở vùng núi chân Tản Viên, xa khu nội đô. Điểm học bơi tham chiếu gần trục trung tâm là Bể bơi Bốn Mùa Quảng Oai tại thị trấn Tây Đằng cũ.',
      notes: [
        { label: 'Điểm học tham chiếu', value: 'Bể bơi Bốn Mùa Quảng Oai (khu vực Tây Đằng, Ba Vì) phù hợp học kèm mùa thu đông nhờ nước ấm.' },
        { label: 'Đặc thù di chuyển', value: 'Địa bàn đồi núi rộng 125.4 km²; ưu tiên sắp xếp ca học cuối tuần hoặc ghép nhóm gia đình để tiện đưa đón.' },
        { label: 'An toàn thực tế', value: 'Chú trọng kỹ năng bơi đứng nước và chống đuối nước tại ao hồ, suối khe khu vực chân núi Ba Vì.' },
      ],
    },
    en: {
      advice:
        'Ba Vi Commune (formed from Ba Vi, Khanh Thuong, and remaining Minh Quang, 125.4 sq km) spans hilly terrain near Mount Ba Vi. The key listed facility in the wider district is Quang Oai Four-Season Pool in former Tay Dang Town.',
      notes: [
        { label: 'Reference facility', value: 'Quang Oai Four-Season Pool (Tay Dang area, Ba Vi) offers heated indoor sessions suitable year-round.' },
        { label: 'Commuting note', value: 'With 125.4 sq km of hillside roads, weekend or back-to-back family lessons reduce travel time.' },
        { label: 'Water safety focus', value: 'Emphasize treading water and back-floating due to natural streams and farm ponds across the foothills.' },
      ],
    },
  },
  'hoc-boi-ha-noi/binh-minh': {
    vi: {
      advice:
        'Xã Bình Minh (gồm Bích Hòa, Bình Minh, Cao Viên, Thanh Cao, Lam Điền và phần còn lại Cự Khê – Phú Lương) kết nối nhanh dọc Quốc lộ 21B về khu đô thị Thanh Hà. Người dân thuận tiện sang Bể bơi Bốn Mùa KĐT Thanh Hà tập quanh năm.',
      notes: [
        { label: 'Điểm bơi gần trục', value: 'Bể bơi Bốn Mùa KĐT Thanh Hà (Cienco 5, khu Cự Khê cũ) dễ tiếp cận theo trục đường trục phía Nam.' },
        { label: 'Lộ trình học viên', value: 'Trẻ em các trường quanh Cao Viên – Thanh Cao thường chọn khung giờ sau 17:00 hoặc sáng cuối tuần.' },
        { label: 'Lưu ý chuẩn bị', value: 'Mang đủ kính bơi, mũ bơi và hỏi trước lịch bảo trì nước ấm vào mùa lạnh.' },
      ],
    },
    en: {
      advice:
        'Binh Minh Commune (merging Bich Hoa, Binh Minh, Cao Vien, Thanh Cao, Lam Dien, and parts of Cu Khe – Phu Luong) connects directly toward Thanh Ha Urban Area for year-round indoor lessons at Thanh Ha Four-Season Pool.',
      notes: [
        { label: 'Nearby hub pool', value: 'Thanh Ha Four-Season Pool (Cienco 5 urban corridor) is accessible via the Southern Axis road.' },
        { label: 'Scheduling', value: 'Local families around Cao Vien and Thanh Cao typically favor post-17:00 weekday or weekend morning slots.' },
        { label: 'Gear reminder', value: 'Bring a swim cap and well-fitted goggles; confirm heated water schedules during cooler months.' },
      ],
    },
  },
  'hoc-boi-ha-noi/chuong-my': {
    vi: {
      advice:
        'Phường Chương Mỹ (hợp nhất từ Biên Giang, Chúc Sơn, Đại Yên, Ngọc Hòa, Phụng Châu, Tiên Phương, Thụy Hương và phần Đồng Mai) có điểm tập trung là Bể bơi Trung tâm VHTT Chương Mỹ tại khu Tân Bình, Chúc Sơn.',
      notes: [
        { label: 'Điểm học chính', value: 'Bể bơi Trung tâm VHTT Chương Mỹ (Khu Tân Bình, Chúc Sơn) nằm gần trục Quốc lộ 6 thuận tiện đi lại.' },
        { label: 'Đối tượng phù hợp', value: 'Học sinh quanh Phụng Châu, Tiên Phương, Biên Giang dễ tham gia các khóa phổ cập bơi dịp hè.' },
        { label: 'Lưu ý phòng ngập', value: 'Khu vực ven sông Đáy – Bùi cần ưu tiên cho trẻ học kỹ năng bơi ếch bền và thả nổi tự cứu.' },
      ],
    },
    en: {
      advice:
        'Chuong My Ward (combining Bien Giang, Chuc Son, Dai Yen, Ngoc Hoa, Phung Chau, Tien Phuong, Thuy Huong, and part of Dong Mai) is anchored by Chuong My Sports & Culture Center Pool in Chuc Son.',
      notes: [
        { label: 'Primary facility', value: 'Chuong My Sports Center Pool (Tan Binh area, Chuc Son) sits right off National Highway 6.' },
        { label: 'Best suited for', value: 'Schoolchildren from Phung Chau, Tien Phuong, and Bien Giang joining seasonal summer courses.' },
        { label: 'Safety priority', value: 'Communities near the Day and Bui rivers should prioritize breaststroke endurance and survival floating.' },
      ],
    },
  },
  'hoc-boi-ha-noi/dan-phuong': {
    vi: {
      advice:
        'Xã Đan Phượng (hợp nhất thị trấn Phùng, Đồng Tháp, Song Phượng, Thượng Mỗ và Đan Phượng) nằm dọc trục Quốc lộ 32. Học viên thường di chuyển xuôi hướng Tân Lập sang Bể bơi KĐT Tân Tây Đô.',
      notes: [
        { label: 'Bể liên kết gần', value: 'Bể bơi KĐT Tân Tây Đô (trục Quốc lộ 32, khu Tân Lập cũ) thuận tiện di chuyển bằng xe máy hoặc buýt.' },
        { label: 'Thời điểm tập', value: 'Ưu tiên ca sáng sớm hoặc cuối chiều nếu tập tại khu vực ngoài trời vào cao điểm nắng hè.' },
        { label: 'Kinh nghiệm chọn lớp', value: 'Hỏi trước tình trạng mở cửa theo mùa của bể ngoài trời tại khu đô thị trước khi chốt lịch.' },
      ],
    },
    en: {
      advice:
        'Dan Phuong Commune (merging Phung Town, Dong Thap, Song Phuong, Thuong Mo, and Dan Phuong) sits along National Highway 32, with straightforward access east to Tan Tay Do Urban Area Pool.',
      notes: [
        { label: 'Accessible pool', value: 'Tan Tay Do Pool along Highway 32 (former Tan Lap area) offers a convenient nearby training base.' },
        { label: 'Timing advice', value: 'Choose early morning or late afternoon slots during peak summer sun for outdoor sessions.' },
        { label: 'Check ahead', value: 'Verify seasonal operating hours at urban-complex pools before locking in multi-week schedules.' },
      ],
    },
  },
  'hoc-boi-ha-noi/dong-anh': {
    vi: {
      advice:
        'Xã Đông Anh (hợp nhất Cổ Loa, Đông Hội, Mai Lâm, thị trấn Đông Anh, Tàm Xá, Tiên Dương, Vĩnh Ngọc, Xuân Canh cùng phần Liên Hà, Dục Tú, Uy Nỗ, Việt Hùng) có tâm điểm là Bể bơi Cung Thiếu Nhi Đông Anh trên đường Cao Lỗ.',
      notes: [
        { label: 'Điểm học trung tâm', value: 'Bể bơi Cung Thiếu Nhi Đông Anh (đường Cao Lỗ) dễ tiếp cận từ Cổ Loa, Tiên Dương và khu thị trấn cũ.' },
        { label: 'Lớp cho thiếu nhi', value: 'Phù hợp học sinh tiểu học – THCS làm quen nước bài bản theo chương trình phổ cập hè.' },
        { label: 'Giao thông khung giờ', value: 'Đường Cao Lỗ giờ tan trường 16:45–17:45 khá đông phụ huynh đưa đón; nên đi sớm hơn 10 phút.' },
      ],
    },
    en: {
      advice:
        'Dong Anh Commune (combining Co Loa, Dong Hoi, Mai Lam, former Dong Anh Town, Tam Xa, Tien Duong, Vinh Ngoc, Xuan Canh, and neighboring areas) centers on Dong Anh Children’s Palace Pool on Cao Lo Street.',
      notes: [
        { label: 'Central venue', value: 'Dong Anh Children’s Palace Pool on Cao Lo Street serves surrounding neighborhoods efficiently.' },
        { label: 'Youth focus', value: 'Well suited for primary and middle-school learners joining structured basic swimming classes.' },
        { label: 'Traffic note', value: 'Cao Lo Street gets busy around 16:45–17:45 after school; arrive 10 minutes early for check-in.' },
      ],
    },
  },
  'hoc-boi-ha-noi/duong-hoa': {
    vi: {
      advice:
        'Xã Dương Hòa (hợp nhất Cát Quế, Dương Liễu, Đắc Sở, Minh Khai và Yên Sở – Hoài Đức) giáp trục Đại lộ Thăng Long và Vành đai 4 đang hoàn thiện; cư dân có thể kết nối các bể nội đô hoặc bể bốn mùa theo trục giao thông lớn.',
      notes: [
        { label: 'Lựa chọn trong nhà', value: 'Cụm bể bốn mùa khu vực Minh Khai – Times City trong danh mục tham chiếu phục vụ nhu cầu nước ấm quanh năm.' },
        { label: 'Tối ưu di chuyển', value: 'Học viên quanh Cát Quế – Dương Liễu nên gom lịch học cuối tuần nếu vào nội đô hoặc tìm cụm bể lân cận phía Tây.' },
        { label: 'Gợi ý chuẩn bị', value: 'Kiểm tra kỹ giờ bán vé lượt cho khách ngoài trước khi xuất phát để không mất công chờ ca.' },
      ],
    },
    en: {
      advice:
        'Duong Hoa Commune (merging Cat Que, Duong Lieu, Dac So, Minh Khai, and Yen So in former Hoai Duc) links westward toward Thang Long Boulevard and inner-city four-season pools.',
      notes: [
        { label: 'Indoor reference', value: 'Listed four-season indoor options such as Times City on Minh Khai offer year-round heated water.' },
        { label: 'Commute planning', value: 'Families around Cat Que and Duong Lieu often combine weekend errands with inner-city lessons.' },
        { label: 'Verification tip', value: 'Confirm public day-pass availability and lane rules with residential pool receptions beforehand.' },
      ],
    },
  },
  'hoc-boi-ha-noi/giang-vo': {
    vi: {
      advice:
        'Phường Giảng Võ (hợp nhất Giảng Võ, Cát Linh, Láng Hạ, Ngọc Khánh, Thành Công cùng phần Cống Vị – Kim Mã) nằm ngay lõi trung tâm Ba Đình – Đống Đa, sát cụm Bể bơi bốn mùa 73 Vạn Bảo.',
      notes: [
        { label: 'Điểm học tại chỗ', value: 'Bể bơi bốn mùa 73 Vạn Bảo (khu Kim Mã cũ) rất gần Ngọc Khánh, Thành Công và Cát Linh.' },
        { label: 'Ưu điểm 4 mùa', value: 'Nước ấm trong nhà giúp trẻ em và dân văn phòng khu Láng Hạ – Giảng Võ duy trì tập luyện suốt mùa đông.' },
        { label: 'Gửi xe & giờ cao điểm', value: 'Khu vực Vạn Bảo – Kim Mã đông từ 17:30–19:00; nên cân nhắc khung sáng sớm hoặc trưa.' },
      ],
    },
    en: {
      advice:
        'Giang Vo Ward (combining Giang Vo, Cat Linh, Lang Ha, Ngoc Khanh, Thanh Cong, and parts of Cong Vi – Kim Ma) sits right beside 73 Van Bao Four-Season Pool in central Hanoi.',
      notes: [
        { label: 'Walkable/nearby venue', value: '73 Van Bao Four-Season Pool (former Kim Ma area) is minutes away from Ngoc Khanh and Thanh Cong.' },
        { label: 'Year-round training', value: 'Heated indoor water keeps lessons uninterrupted for students and office workers through winter.' },
        { label: 'Peak-hour note', value: 'Van Bao – Kim Ma traffic builds between 17:30 and 19:00; morning or midday sessions are calmer.' },
      ],
    },
  },
  'hoc-boi-ha-noi/hoa-lac': {
    vi: {
      advice:
        'Xã Hòa Lạc (hợp nhất Tiến Xuân, Thạch Hòa cùng phần Cổ Đông, Bình Yên, Hạ Bằng, Tân Xã, rộng 41.11 km²) là tâm điểm Khu Công nghệ cao và đại học, nổi bật với Bể bơi Thể thao ĐH FPT Hòa Lạc.',
      notes: [
        { label: 'Địa điểm nổi bật', value: 'Bể bơi Thể thao ĐH FPT Hòa Lạc (Khu CNC Hòa Lạc, xã Thạch Hòa cũ) thuận tiện cho sinh viên và chuyên gia.' },
        { label: 'Thủ tục ra vào', value: 'Vì nằm trong khuôn viên đại học, học viên bên ngoài cần hỏi trước quy định đăng ký vé hoặc lịch mở cộng đồng.' },
        { label: 'Thời tiết khu vực', value: 'Khu vực Hòa Lạc nhiều gió thoáng về tối; nên chuẩn bị khăn dày sau ca bơi muộn.' },
      ],
    },
    en: {
      advice:
        'Hoa Lac Commune (merging Tien Xuan, Thach Hoa, and neighboring parts, 41.11 sq km) anchors the Hi-Tech Park and university zone, featuring FPT University Hoa Lac Sports Pool.',
      notes: [
        { label: 'Key venue', value: 'FPT University Hoa Lac Sports Pool (former Thach Hoa) serves local tech staff, families, and students.' },
        { label: 'Campus access', value: 'External visitors should confirm public admission rules and campus gate registration before arriving.' },
        { label: 'Evening breeze', value: 'Open hi-tech campus grounds cool down quickly after sunset; pack a warm towel.' },
      ],
    },
  },
  'hoc-boi-ha-noi/hoan-kiem': {
    vi: {
      advice:
        'Phường Hoàn Kiếm (hợp nhất 14 phường lõi khu phố cổ và trung tâm như Hàng Bạc, Hàng Bông, Cửa Nam, Tràng Tiền...) có lợi thế tiếp cận nhanh Bể bơi Bốn Mùa 33C Phạm Ngũ Lão.',
      notes: [
        { label: 'Điểm tập trung tâm', value: 'Bể bơi Bốn Mùa 33C Phạm Ngũ Lão (khu Phan Chu Trinh cũ) ngay gần Nhà hát Lớn và phố đi bộ.' },
        { label: 'Di chuyển phố cổ', value: 'Đoạn phố quanh Phạm Ngũ Lão – Lý Thường Kiệt cuối tuần thường phân luồng phố đi bộ, lưu ý chọn chỗ gửi xe từ sớm.' },
        { label: 'Khung giờ thoáng', value: 'Buổi sáng sớm từ 06:00–08:00 thường vắng khách và nước rất trong.' },
      ],
    },
    en: {
      advice:
        'Hoan Kiem Ward (uniting 14 historic Old Quarter and central wards) offers immediate access to 33C Pham Ngu Lao Four-Season Pool near the Opera House.',
      notes: [
        { label: 'Central indoor pool', value: '33C Pham Ngu Lao Four-Season Pool sits within walking or short riding distance from Trang Tien and Hang Bai.' },
        { label: 'Weekend street note', value: 'Plan motorbike parking carefully on weekends when nearby walking-street closures take effect.' },
        { label: 'Quietest hours', value: 'Early morning slots (06:00–08:00) offer clear lanes for focused adult or 1-on-1 training.' },
      ],
    },
  },
  'hoc-boi-ha-noi/hong-ha': {
    vi: {
      advice:
        'Phường Hồng Hà (hợp nhất dải ven sông từ Chương Dương, Phúc Tân, Phúc Xá đến Nhật Tân, Phú Thượng, Quảng An, Tứ Liên, Yên Phụ, Bồ Đề, Ngọc Thụy) nổi bật với Bể bơi Khách sạn Thắng Lợi tại 200 Yên Phụ.',
      notes: [
        { label: 'Bể ven hồ Tây', value: 'Bể bơi Khách sạn Thắng Lợi (200 Yên Phụ) có cảnh quan thoáng bên hồ Tây, thuận tiện cho cả khu Yên Phụ – Tứ Liên – Quảng An.' },
        { label: 'Bán đảo rộng', value: 'Phường kéo dài qua cả hai bờ sông Hồng; cư dân phía Bồ Đề – Ngọc Thụy có thể cân nhắc qua cầu Chương Dương hoặc bể lân cận bên Long Biên.' },
        { label: 'Kỹ năng sông nước', value: 'Khu vực sát bãi giữa – ven sông Hồng nên chú trọng rèn kỹ năng nổi ngửa và không bơi ở vùng nước chảy tự nhiên.' },
      ],
    },
    en: {
      advice:
        'Hong Ha Ward (spanning the Red River corridor from Chuong Duong and Phuc Xa to Yen Phu, Quang An, Nhat Tan, and Bo De – Ngoc Thuy) highlights Thang Loi Hotel Pool at 200 Yen Phu.',
      notes: [
        { label: 'West Lake side', value: 'Thang Loi Hotel Pool (200 Yen Phu) provides an airy lakeside setting convenient for Yen Phu and Tu Lien.' },
        { label: 'Cross-river logistics', value: 'Residents on the Bo De – Ngoc Thuy side should factor bridge crossings when scheduling rush-hour lessons.' },
        { label: 'River awareness', value: 'Reinforce back-floating and pool-only training habits for children living near Red River banks.' },
      ],
    },
  },
  'hoc-boi-ha-noi/kien-hung': {
    vi: {
      advice:
        'Phường Kiến Hưng (hợp nhất Kiến Hưng, Phú Lương cùng phần Quang Trung, Hà Cầu, Phú La) là nơi tọa lạc của Bể bơi Bốn Mùa Thanh Hà (KĐT Thanh Hà B - Cienco 5).',
      notes: [
        { label: 'Tổ hợp Thanh Hà', value: 'Bể bơi Bốn Mùa Khu liên hợp thể thao Thanh Hà đáp ứng cả nhu cầu học bơi trẻ em lẫn tập thể lực bốn mùa.' },
        { label: 'Kết nối Hà Đông', value: 'Thuận tiện cho cư dân Kiến Hưng, Xa La, Phú Lương đi qua đường trục Phúc La – Văn Phú.' },
        { label: 'Gửi xe tiện lợi', value: 'Khu liên hợp thể thao KĐT Thanh Hà có mặt bằng để xe rộng rãi hơn các tuyến phố nội thành.' },
      ],
    },
    en: {
      advice:
        'Kien Hung Ward (combining Kien Hung, Phu Luong, and parts of Quang Trung, Ha Cau, Phu La) hosts Thanh Ha Four-Season Pool inside Thanh Ha B - Cienco 5 Urban Area.',
      notes: [
        { label: 'Local complex', value: 'Thanh Ha Sports Complex Four-Season Pool supports both children’s beginner programs and heated adult lap swimming.' },
        { label: 'Access routes', value: 'Easily reached from Xa La, Phu Luong, and Van Phu via the Phuc La arterial road.' },
        { label: 'Parking advantage', value: 'Generous open parking around the Thanh Ha complex makes family drop-offs straightforward.' },
      ],
    },
  },
  'hoc-boi-ha-noi/me-linh': {
    vi: {
      advice:
        'Xã Mê Linh (hợp nhất Tráng Việt, Tiền Phong, Văn Khê, Mê Linh, Đại Thịnh, Hồng Hà cùng phần lân cận, diện tích 34.97 km²) thuận tiện tập bơi tại Bể bơi Bốn Mùa Mê Linh Plaza trên trục Võ Văn Kiệt.',
      notes: [
        { label: 'Điểm tập bốn mùa', value: 'Bể bơi Bốn Mùa TTTM Mê Linh Plaza (khu Tiền Phong cũ) phục vụ ổn định cả mùa lạnh.' },
        { label: 'Tiện cho gia đình', value: 'Có thể kết hợp đưa bé đi học bơi với gửi xe rộng tại tầng hầm/sân trung tâm thương mại.' },
        { label: 'Xác nhận giờ mở', value: 'Liên hệ trước quầy bể bơi tại TTTM để nắm giờ mở cửa ngày thường và cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Me Linh Commune (34.97 sq km across Trang Viet, Tien Phong, Van Khe, Dai Thinh, and Me Linh) is anchored by Me Linh Plaza Four-Season Pool along Vo Van Kiet highway.',
      notes: [
        { label: 'Heated hub', value: 'Me Linh Plaza Four-Season Pool (former Tien Phong) provides reliable indoor water temperature all year.' },
        { label: 'Family convenience', value: 'Spacious shopping-center parking simplifies drop-offs for parents across Dai Thinh and Van Khe.' },
        { label: 'Confirm schedule', value: 'Check weekday vs. weekend lane availability at the mall pool desk before your first visit.' },
      ],
    },
  },
  'hoc-boi-ha-noi/minh-chau': {
    vi: {
      advice:
        'Xã Minh Châu (hợp nhất xã đảo Minh Châu, thị trấn Tây Đằng và Chu Minh, diện tích 39.68 km²) có hạ tầng bơi trung tâm là Bể bơi Bốn Mùa Quảng Oai ngay khu vực Tây Đằng cũ.',
      notes: [
        { label: 'Tâm điểm Tây Đằng', value: 'Bể bơi Bốn Mùa Quảng Oai nằm tại trung tâm hành chính Ba Vì cũ, rất tiện cho học sinh khu Chu Minh – Tây Đằng.' },
        { label: 'Lưu ý vùng bãi bồi', value: 'Người dân khu vực xã đảo Minh Châu cũ cần sắp xếp phương tiện qua sông an toàn khi đưa trẻ sang Tây Đằng học bơi.' },
        { label: 'Phòng đuối nước', value: 'Ưu tiên dạy kỹ năng tự nổi và mặc áo phao đúng cách khi qua đò, gần sông Hồng.' },
      ],
    },
    en: {
      advice:
        'Minh Chau Commune (combining river-island Minh Chau, Tay Dang Town, and Chu Minh, 39.68 sq km) relies on Quang Oai Four-Season Pool in central former Tay Dang.',
      notes: [
        { label: 'Central pool', value: 'Quang Oai Four-Season Pool in Tay Dang serves students across Chu Minh and nearby neighborhoods.' },
        { label: 'Ferry commute note', value: 'Families traveling from the river-island Minh Chau sector should plan safe crossing times with life jackets.' },
        { label: 'Essential skills', value: 'Focus heavily on survival floating and calm breathing for youth growing up beside the Red River.' },
      ],
    },
  },
  'hoc-boi-ha-noi/my-duc': {
    vi: {
      advice:
        'Xã Mỹ Đức (hợp nhất Đại Nghĩa, An Phú, Đại Hưng, Hợp Thanh, Phù Lưu Tế, rộng 61.59 km²) có địa điểm tập trung là Bể bơi Trung tâm TDTT Mỹ Đức tại khu Đại Nghĩa.',
      notes: [
        { label: 'Cơ sở công lập', value: 'Bể bơi Trung tâm TDTT Mỹ Đức (khu thị trấn Đại Nghĩa cũ) là điểm học phổ cập bơi chính của khu vực.' },
        { label: 'Mùa cao điểm hè', value: 'Tháng 5–8 lượng học sinh quanh Hợp Thanh, Phù Lưu Tế đăng ký rất đông; nên chọn ca 06:30–08:00.' },
        { label: 'An toàn sông Đáy', value: 'Vùng nhiều ao hồ và sông Đáy nên rèn kỹ năng bơi ếch dài hơi và đứng nước.' },
      ],
    },
    en: {
      advice:
        'My Duc Commune (merging Dai Nghia, An Phu, Dai Hung, Hop Thanh, and Phu Luu Te, 61.59 sq km) centers around My Duc Sports Center Pool in former Dai Nghia Town.',
      notes: [
        { label: 'Public hub', value: 'My Duc Sports Center Pool in Dai Nghia hosts primary and secondary school swim-safety courses.' },
        { label: 'Summer rush', value: 'Book early morning slots (06:30–08:00) during May–August when student enrollment peaks.' },
        { label: 'Local water safety', value: 'Build treading-water endurance suited to communities near ponds and the Day River.' },
      ],
    },
  },
  'hoc-boi-ha-noi/nam-phu': {
    vi: {
      advice:
        'Xã Nam Phù (hợp nhất Vạn Phúc, Liên Ninh, Ninh Sở, Đông Mỹ, Duyên Thái và phần Ngũ Hiệp – Yên Mỹ – Duyên Hà) giáp ranh Thanh Trì, thuận tiện di chuyển ra Ngọc Hồi hoặc vào trục nội đô theo danh mục tham chiếu.',
      notes: [
        { label: 'Bể bốn mùa tham chiếu', value: 'Ngoài các bể dọc Quốc lộ 1A (Ngọc Hồi), Bể bơi bốn mùa Khách sạn La Thành được liệt kê cho nhu cầu học kèm trong nhà.' },
        { label: 'Kết nối khu Đông Mỹ', value: 'Học viên khu Vạn Phúc – Đông Mỹ dễ di chuyển qua đường đê Hữu Hồng hoặc Quốc lộ 1A.' },
        { label: 'Lưu ý vùng bãi sông', value: 'Dải xã ven sông Hồng cần ưu tiên cho trẻ nhỏ hoàn thành kỹ năng bơi cơ bản trước kỳ nghỉ hè.' },
      ],
    },
    en: {
      advice:
        'Nam Phu Commune (merging Van Phuc, Lien Ninh, Ninh So, Dong My, Duyen Thai, and neighboring Thanh Tri sectors) connects northward via Highway 1A and the Red River dike.',
      notes: [
        { label: 'Indoor reference', value: 'For heated year-round training, listed inner-city venues such as La Thanh Hotel Pool appear in the regional guide.' },
        { label: 'Local transit', value: 'Residents from Van Phuc and Dong My reach Highway 1A swim corridors within 15–20 minutes.' },
        { label: 'Riverbank caution', value: 'Ensure children near Red River alluvial plains master pool-based survival floating early.' },
      ],
    },
  },
  'hoc-boi-ha-noi/ngoc-hoi': {
    vi: {
      advice:
        'Xã Ngọc Hồi (hợp nhất Ngọc Hồi, Duyên Thái, Đại Áng, Khánh Hà và phần Liên Ninh) nằm ngay cửa ngõ phía Nam dọc Quốc lộ 1A, rất gần Green Pool Thanh Trì tại ngõ 673 Ngọc Hồi.',
      notes: [
        { label: 'Điểm học sát trục', value: 'Green Pool Thanh Trì (Trung tâm VHTT Thanh Trì, ngõ 673 Ngọc Hồi) thuận tiện đi lại từ Đại Áng và Khánh Hà.' },
        { label: 'Lưu ý giao thông', value: 'Trục Quốc lộ 1A đoạn Ngọc Hồi có nhiều xe tải trọng lớn; phụ huynh đưa đón trẻ nhỏ cần đi sớm tránh vội vã.' },
        { label: 'Trang bị đầy đủ', value: 'Mang mũ bơi, kính bơi và nước uống riêng khi tập luyện vào buổi chiều.' },
      ],
    },
    en: {
      advice:
        'Ngoc Hoi Commune (merging Ngoc Hoi, Duyen Thai, Dai Ang, Khanh Ha, and part of Lien Ninh) sits along Hanoi’s southern Highway 1A corridor next to Green Pool Thanh Tri at Alley 673 Ngoc Hoi.',
      notes: [
        { label: 'Immediate venue', value: 'Green Pool Thanh Tri (Alley 673 Ngoc Hoi) is the most accessible listed facility for Dai Ang and Khanh Ha.' },
        { label: 'Road safety', value: 'National Highway 1A carries heavy freight traffic; allow extra buffer time for child drop-offs.' },
        { label: 'Pool essentials', value: 'Pack swim caps, goggles, and drinking water for afternoon training blocks.' },
      ],
    },
  },
  'hoc-boi-ha-noi/o-dien': {
    vi: {
      advice:
        'Xã Ô Diên (hợp nhất Hạ Mỗ, Tân Hội, Liên Hà, Hồng Hà, Liên Hồng, Liên Trung và phần Tây Tựu – Tân Lập, rộng 32.06 km²) có điểm bơi liền kề là Bể bơi KĐT Tân Tây Đô trên đường 32.',
      notes: [
        { label: 'Bể KĐT Tân Tây Đô', value: 'Thuận tiện cho cư dân Tân Hội, Tân Lập, Hạ Mỗ tiếp cận nhanh qua Quốc lộ 32.' },
        { label: 'Phân khu vùng bãi', value: 'Học viên từ các xã ven đê như Hồng Hà, Liên Trung nên đi theo trục đê tả Đáy – Quốc lộ 32 cho bằng phẳng.' },
        { label: 'Kiểm tra lịch mở', value: 'Xác nhận trước giờ mở cửa theo mùa và tình trạng vé lượt tại ban quản lý KĐT.' },
      ],
    },
    en: {
      advice:
        'O Dien Commune (32.06 sq km uniting Ha Mo, Tan Hoi, Lien Ha, Hong Ha, Lien Hong, Lien Trung, and parts of Tay Tuu – Tan Lap) connects directly to Tan Tay Do Urban Area Pool on Highway 32.',
      notes: [
        { label: 'Nearby facility', value: 'Tan Tay Do Pool sits right along Highway 32 near the former Tan Lap boundary.' },
        { label: 'Route advice', value: 'Families from Lien Trung and Hong Ha can cut straight south to Highway 32 for smooth access.' },
        { label: 'Seasonal check', value: 'Confirm outdoor pool opening dates and day-pass rules before starting a course.' },
      ],
    },
  },
  'hoc-boi-ha-noi/phu-dong': {
    vi: {
      advice:
        'Xã Phù Đổng (hợp nhất Yên Viên, Ninh Hiệp, Phù Đổng, Thiên Đức, Yên Thường, Yên Viên cùng phần Cổ Bi – Đặng Xá, 41.62 km²) kết nối thuận tiện qua cầu Đuống hoặc trục 179 tới Bể bơi Bốn Mùa KĐT Đặng Xá.',
      notes: [
        { label: 'Bể bốn mùa Đặng Xá', value: 'Nằm tại Tòa nhà Dịch vụ Thể thao KĐT Đặng Xá, phù hợp cả học bơi trẻ em lẫn bơi giữ nhiệt mùa đông.' },
        { label: 'Di chuyển qua Đuống', value: 'Học viên từ Yên Viên – Ninh Hiệp lưu ý giờ cao điểm qua cầu Đuống dễ ùn nhẹ vào buổi sáng và cuối chiều.' },
        { label: 'Cộng đồng thương mại', value: 'Các gia đình buôn bán quanh Ninh Hiệp thường chọn khung tối muộn hoặc sáng sớm để sắp xếp đưa đón con.' },
      ],
    },
    en: {
      advice:
        'Phu Dong Commune (41.62 sq km combining Yen Vien, Ninh Hiep, Phu Dong, Thien Duc, Yen Thuong, and parts of Co Bi – Dang Xa) connects southward to Dang Xa Four-Season Pool in Gia Lam.',
      notes: [
        { label: 'Four-season hub', value: 'Dang Xa Sports Service Building Pool offers year-round heated indoor swimming.' },
        { label: 'Bridge traffic', value: 'Commuters from Yen Vien and Ninh Hiep should avoid peak bottleneck hours across Duong Bridge.' },
        { label: 'Flexible slots', value: 'Early morning or evening slots suit busy trading households in Ninh Hiep.' },
      ],
    },
  },
  'hoc-boi-ha-noi/phu-xuyen': {
    vi: {
      advice:
        'Xã Phú Xuyên (hợp nhất Phú Minh, Phú Xuyên, Hồng Thái, Minh Cường, Nam Phong, Nam Tiến, Quang Hà, Văn Tự cùng phần Tô Hiệu – Vạn Nhất, 64.58 km²) có cơ sở tại chỗ là Bể bơi Trung tâm Thể thao Phú Xuyên ở khu Mỹ Lâm.',
      notes: [
        { label: 'Điểm học tại huyện', value: 'Bể bơi Trung tâm Thể thao Phú Xuyên (Tiểu khu Mỹ Lâm) phục vụ trực tiếp học sinh và cư dân quanh thị trấn cũ.' },
        { label: 'Trục Quốc lộ 1A', value: 'Các xã như Minh Cường, Tô Hiệu di chuyển theo Quốc lộ 1A cũ hoặc cao tốc Pháp Vân – Cầu Giẽ về trung tâm Mỹ Lâm rất gọn.' },
        { label: 'Phương án bốn mùa', value: 'Nếu cần học vào mùa rét sâu ở nội thành, có thể tham khảo thêm Bể bơi Bốn Mùa Nghĩa Tân trong danh mục.' },
      ],
    },
    en: {
      advice:
        'Phu Xuyen Commune (64.58 sq km merging Phu Minh, Phu Xuyen, Hong Thai, Minh Cuong, Nam Phong, and neighboring communes) is served locally by Phu Xuyen Sports Center Pool in My Lam.',
      notes: [
        { label: 'Local center pool', value: 'Phu Xuyen Sports Center Pool (My Lam sub-area) handles seasonal lessons and community lap swimming.' },
        { label: 'Highway 1A access', value: 'Minh Cuong and To Hieu residents reach My Lam smoothly along Old National Highway 1A.' },
        { label: 'Winter alternative', value: 'Heated indoor pools in inner Hanoi such as Nghia Tan are listed for winter continuity.' },
      ],
    },
  },
  'hoc-boi-ha-noi/phuc-thinh': {
    vi: {
      advice:
        'Xã Phúc Thịnh (hợp nhất Bắc Hồng, Nam Hồng, Vân Nội, Vĩnh Ngọc và phần Nguyên Khê, Xuân Nộn, Tiên Dương, Đông Anh, 42.63 km²) nằm dọc trục Nhật Tân – Nội Bài, đi lại rất gần tới Bể bơi Cung Thiếu Nhi Đông Anh.',
      notes: [
        { label: 'Điểm học gần', value: 'Bể bơi Cung Thiếu Nhi Đông Anh (đường Cao Lỗ) chỉ cách trục Vân Nội – Tiên Dương vài phút đi xe.' },
        { label: 'Kết nối cầu Nhật Tân', value: 'Cư dân Vĩnh Ngọc ở đầu cầu Nhật Tân có thêm lựa chọn sang cụm Tây Hồ nếu muốn học bể bốn mùa trong nhà.' },
        { label: 'An toàn giao thông', value: 'Qua các nút giao đường Võ Nguyên Giáp cần đi đúng đường gom khi chở trẻ nhỏ đi tập.' },
      ],
    },
    en: {
      advice:
        'Phuc Thinh Commune (42.63 sq km combining Bac Hong, Nam Hong, Van Noi, Vinh Ngoc, and parts of Dong Anh) sits along the Nhat Tan – Noi Bai corridor beside Dong Anh Children’s Palace Pool.',
      notes: [
        { label: 'Close-by pool', value: 'Dong Anh Children’s Palace Pool on Cao Lo Street is a short ride from Van Noi and Tien Duong.' },
        { label: 'Bridge access', value: 'Vinh Ngoc residents near Nhat Tan Bridge can also access indoor four-season pools in Tay Ho.' },
        { label: 'Frontage roads', value: 'Use local service roads carefully alongside Vo Nguyen Giap Expressway when transporting children.' },
      ],
    },
  },
  'hoc-boi-ha-noi/phuc-tho': {
    vi: {
      advice:
        'Xã Phúc Thọ (hợp nhất thị trấn Phúc Thọ, Long Thượng, Phúc Hòa, Phụng Thượng, Tích Lộc, Trạch Mỹ Lộc, 39.66 km²) có cơ sở trọng tâm là Bể bơi Trung tâm TDTT Phúc Thọ ngay trục Quốc lộ 32.',
      notes: [
        { label: 'Bể trung tâm', value: 'Bể bơi Trung tâm TDTT Phúc Thọ tại khu thị trấn cũ rất thuận lợi cho học sinh Trạch Mỹ Lộc, Phụng Thượng.' },
        { label: 'Mùa học cao điểm', value: 'Hoạt động sôi nổi nhất từ tháng 5 đến tháng 9 với các lớp bơi ếch và phòng đuối nước.' },
        { label: 'An toàn sông Tích', value: 'Khu vực gần sông Tích và sông Đáy nên rèn thói quen khởi động kỹ và không tắm sông tự phát.' },
      ],
    },
    en: {
      advice:
        'Phuc Tho Commune (39.66 sq km uniting former Phuc Tho Town, Long Thuong, Phuc Hoa, Phung Thuong, Tich Loc, and Trach My Loc) centers on Phuc Tho Sports Center Pool along Highway 32.',
      notes: [
        { label: 'District hub', value: 'Phuc Tho Sports Center Pool serves students from Trach My Loc and Phung Thuong along Highway 32.' },
        { label: 'Peak season', value: 'Summer swim-safety programs run most actively from May through September.' },
        { label: 'River caution', value: 'Near the Tich and Day rivers, always pair pool lessons with strict rules against unsupervised river swimming.' },
      ],
    },
  },
  'hoc-boi-ha-noi/phuong-liet': {
    vi: {
      advice:
        'Phường Phương Liệt (hợp nhất Khương Mai cùng phần Thịnh Liệt, Phương Liệt, Định Công, Khương Đình, Khương Trung) tiếp giáp ngay khu Đô thị mới Định Công với điểm bơi nổi bật là Bể bơi Nước Mặn Bốn Mùa Định Công.',
      notes: [
        { label: 'Bể nước mặn 4 mùa', value: 'Bể bơi Nước Mặn Bốn Mùa Định Công (đường Trần Điền) cách khu Khương Mai – Lê Trọng Tấn chỉ vài phút.' },
        { label: 'Tối ưu cho da nhạy cảm', value: 'Công nghệ nước mặn ít mùi clo phù hợp trẻ nhỏ và người học kèm buổi tối sau giờ làm.' },
        { label: 'Đường phố giờ cao điểm', value: 'Nút giao Trường Chinh – Lê Trọng Tấn – Giải Phóng thường đông 17:30–19:00; đi sớm để kịp khởi động.' },
      ],
    },
    en: {
      advice:
        'Phuong Liet Ward (combining Khuong Mai and parts of Dinh Cong, Khuong Dinh, Khuong Trung, Thinh Liet) sits right beside Dinh Cong New Urban Area and Dinh Cong Four-Season Saltwater Pool.',
      notes: [
        { label: 'Saltwater indoor hub', value: 'Dinh Cong Four-Season Saltwater Pool on Tran Dien Street is minutes from Le Trong Tan.' },
        { label: 'Skin-friendly option', value: 'Lower-chlorine saltwater filtration works well for kids and frequent evening adult learners.' },
        { label: 'Junction note', value: 'Allow extra buffer for Truong Chinh – Giai Phong congestion between 17:30 and 19:00.' },
      ],
    },
  },
  'hoc-boi-ha-noi/quang-minh': {
    vi: {
      advice:
        'Xã Quang Minh (hợp nhất Chi Đông, Quang Minh cùng phần Mê Linh, Tiền Phong, Đại Thịnh, Kim Hoa, Thanh Lâm, 32.17 km²) nằm sát KCN Quang Minh và Võ Văn Kiệt, rất thuận tiện sang Bể bơi Bốn Mùa Mê Linh Plaza.',
      notes: [
        { label: 'Bể bốn mùa sát vách', value: 'Bể bơi Bốn Mùa Mê Linh Plaza ngay trên trục Bắc Thăng Long – Nội Bài, phù hợp cả cư dân Chi Đông và Quang Minh.' },
        { label: 'Lịch tập linh hoạt', value: 'Nhân viên các công ty tại KCN Quang Minh thường chọn ca bơi sau 18:00 hoặc cuối tuần.' },
        { label: 'Kiểm tra thẻ/vé', value: 'Hỏi quầy vé về gói tập theo tháng nếu có kế hoạch luyện đều 3 buổi/tuần.' },
      ],
    },
    en: {
      advice:
        'Quang Minh Commune (32.17 sq km uniting Chi Dong, Quang Minh, and adjacent parts) borders Quang Minh Industrial Park with quick access to Me Linh Plaza Four-Season Pool.',
      notes: [
        { label: 'Immediate indoor hub', value: 'Me Linh Plaza Four-Season Pool sits along the Vo Van Kiet corridor right beside the industrial zone.' },
        { label: 'Worker-friendly hours', value: 'Local professionals and families often choose post-18:00 weekday or weekend morning slots.' },
        { label: 'Pass tip', value: 'Ask the pool counter about multi-visit or monthly passes for consistent 3-times-weekly practice.' },
      ],
    },
  },
  'hoc-boi-ha-noi/quang-oai': {
    vi: {
      advice:
        'Xã Quảng Oai (hợp nhất Cam Thượng, Đông Quang, Tiên Phong, Thụy An và phần Tây Đằng – Chu Minh, 49.26 km²) là vùng trung tâm cũ của Ba Vì, nơi đặt Bể bơi Bốn Mùa Quảng Oai.',
      notes: [
        { label: 'Điểm học tại chỗ', value: 'Bể bơi Bốn Mùa Quảng Oai (khu Tây Đằng cũ) giúp học sinh trong xã tiếp cận bể nước ấm gần nhà.' },
        { label: 'Phục vụ quanh năm', value: 'Nhờ hệ thống gia nhiệt, trẻ em vùng Ba Vì không phải ngừng tập khi gió mùa Đông Bắc về.' },
        { label: 'Khuyến nghị an toàn', value: 'Khu vực có nhiều hồ đầm như Thụy An nên ưu tiên dạy trẻ kỹ năng tự nổi và gọi cứu hộ.' },
      ],
    },
    en: {
      advice:
        'Quang Oai Commune (49.26 sq km merging Cam Thuong, Dong Quang, Tien Phong, Thuy An, and parts of Tay Dang – Chu Minh) hosts Quang Oai Four-Season Pool at its former district core.',
      notes: [
        { label: 'Local heated pool', value: 'Quang Oai Four-Season Pool in former Tay Dang provides close-range access for local youth.' },
        { label: 'Winter continuity', value: 'Heated water keeps lessons running smoothly during cold northern monsoon spells.' },
        { label: 'Water safety', value: 'Prioritize calm floating skills given numerous rural lakes around Thuy An.' },
      ],
    },
  },
  'hoc-boi-ha-noi/quoc-oai': {
    vi: {
      advice:
        'Xã Quốc Oai (hợp nhất Thạch Thán, Sài Sơn, Ngọc Mỹ cùng phần Quốc Oai – Phượng Sơn, 24 km²) nằm ngay bên Đại lộ Thăng Long, sử dụng trực tiếp Bể bơi Trung tâm Thể thao Quốc Oai.',
      notes: [
        { label: 'Điểm tập trung tâm', value: 'Bể bơi Trung tâm Thể thao Quốc Oai (khu thị trấn Quốc Oai cũ) rất thuận tiện cho học sinh Sài Sơn – Thạch Thán.' },
        { label: 'Lớp hè phong trào', value: 'Phù hợp đăng ký lớp phổ cập bơi phòng đuối nước dịp nghỉ hè với chi phí vừa phải.' },
        { label: 'Tránh nắng giữa trưa', value: 'Đi vào khung sáng sớm hoặc sau 16:30 để học viên tập thoải mái dưới thời tiết hè.' },
      ],
    },
    en: {
      advice:
        'Quoc Oai Commune (24 sq km combining Thach Than, Sai Son, Ngoc My, and former Quoc Oai Town) lies just off Thang Long Boulevard with Quoc Oai Sports Center Pool at its center.',
      notes: [
        { label: 'Central hub', value: 'Quoc Oai Sports Center Pool serves Sai Son and Thach Than neighborhoods efficiently.' },
        { label: 'Summer classes', value: 'Ideal for affordable seasonal youth swim-safety courses during school holidays.' },
        { label: 'Timing tip', value: 'Book early morning or post-16:30 sessions to beat midday heat.' },
      ],
    },
  },
  'hoc-boi-ha-noi/soc-son': {
    vi: {
      advice:
        'Xã Sóc Sơn (hợp nhất thị trấn Sóc Sơn, Tân Minh, Đông Xuân, Phù Lỗ, Phù Linh, Tiên Dược, Mai Đình, Phú Minh, Quang Tiến, 68.24 km²) tập trung quanh nút giao Quốc lộ 3 và Núi Đôi, nổi bật với Bể bơi Trung tâm TDTT Sóc Sơn.',
      notes: [
        { label: 'Bể đường Núi Đôi', value: 'Bể bơi Trung tâm TDTT Sóc Sơn (đường Núi Đôi) thuận tiện cho học sinh từ Phù Linh, Tiên Dược đến Mai Đình.' },
        { label: 'Địa bàn rộng 68 km²', value: 'Cư dân khu Phù Lỗ hoặc Quang Tiến có thể canh giờ đi theo Quốc lộ 2 / Quốc lộ 3 ngoài giờ xe tải.' },
        { label: 'Rèn sức bền', value: 'Phù hợp luyện kỹ năng bơi ếch chuẩn và đứng nước trước khi đi dã ngoại hồ Đồng Đò – Sóc Sơn.' },
      ],
    },
    en: {
      advice:
        'Soc Son Commune (68.24 sq km merging Soc Son Town, Phu Lo, Phu Linh, Tien Duoc, Mai Dinh, Phu Minh, Quang Tien, Tan Minh, and Dong Xuan) centers on Soc Son Sports Center Pool on Nui Doi Road.',
      notes: [
        { label: 'Hub facility', value: 'Soc Son Sports Center Pool (Nui Doi Street) serves surrounding schools from Phu Linh to Mai Dinh.' },
        { label: 'Wide commune transit', value: 'Commuters from Phu Lo or Quang Tien should plan around highway freight peaks along QL2/QL3.' },
        { label: 'Safety prep', value: 'Master solid survival strokes before summer excursions near Dong Do Lake.' },
      ],
    },
  },
  'hoc-boi-ha-noi/son-dong': {
    vi: {
      advice:
        'Xã Sơn Đồng (hợp nhất Lại Yên, Sơn Đồng, Tiền Yên, An Khánh, Song Phương, Vân Côn, An Thượng và phần Vân Canh) nằm kề Đại lộ Thăng Long, nơi đặt Bể bơi Bốn Mùa Sapphire - Vinhomes Smart City tại khu An Khánh cũ.',
      notes: [
        { label: 'Tiện ích Smart City', value: 'Bể bơi Bốn Mùa Sapphire (Vinhomes Smart City, khu An Khánh) phục vụ nổi bật cho cư dân khu đô thị.' },
        { label: 'Lưu ý quyền dùng bể', value: 'Bể nội khu Vinhomes thường áp dụng kiểm soát thẻ cư dân/vân tay; khách ngoài cần kiểm tra chính sách bảo lãnh trước khi đặt lịch.' },
        { label: 'Kết nối Đại lộ', value: 'Các thôn Lại Yên, Song Phương di chuyển qua đường gom Đại lộ Thăng Long rất nhanh chóng.' },
      ],
    },
    en: {
      advice:
        'Son Dong Commune (merging Lai Yen, Son Dong, Tien Yen, An Khanh, Song Phuong, Van Con, and An Thuong) straddles Thang Long Boulevard, including Sapphire Four-Season Pool inside Vinhomes Smart City.',
      notes: [
        { label: 'Smart City venue', value: 'Sapphire Four-Season Pool in former An Khanh provides heated year-round swimming for residents.' },
        { label: 'Access policy check', value: 'Vinhomes resident pools strictly check resident cards; non-residents must confirm guest access rules upfront.' },
        { label: 'Highway access', value: 'Service roads along Thang Long Boulevard connect Lai Yen and Song Phuong quickly.' },
      ],
    },
  },
  'hoc-boi-ha-noi/son-tay': {
    vi: {
      advice:
        'Phường Sơn Tây (hợp nhất Ngô Quyền, Phú Thịnh, Viên Sơn, Đường Lâm, Trung Hưng, Sơn Lộc, Thanh Mỹ, 23.08 km²) là đô thị phía Tây Hà Nội với điểm học trọng tâm là Bể bơi Thể thao Thị xã Sơn Tây.',
      notes: [
        { label: 'Bể khu Lê Lợi cũ', value: 'Bể bơi Thể thao Thị xã Sơn Tây phục vụ trực tiếp học sinh và người dân khu vực thành cổ Sơn Tây.' },
        { label: 'Phổ cập bơi hè', value: 'Phù hợp cho học sinh Đường Lâm, Trung Hưng, Sơn Lộc tham gia lớp bơi cơ bản mỗi dịp hè.' },
        { label: 'Chuẩn bị vật dụng', value: 'Đem đủ mũ bơi, kính bơi và khăn lau khô; ưu tiên ca sáng sớm hoặc cuối chiều.' },
      ],
    },
    en: {
      advice:
        'Son Tay Ward (23.08 sq km combining Ngo Quyen, Phu Thinh, Vien Son, Duong Lam, Trung Hung, Son Loc, and Thanh My) centers around Son Tay Town Sports Pool.',
      notes: [
        { label: 'Central facility', value: 'Son Tay Sports Pool (former Le Loi Ward) anchors local community and youth swimming.' },
        { label: 'Summer intake', value: 'Convenient for families across Duong Lam and Son Loc booking school-break swim classes.' },
        { label: 'Packing tip', value: 'Bring a swim cap, goggles, and dry towel; morning or late afternoon hours avoid peak glare.' },
      ],
    },
  },
  'hoc-boi-ha-noi/tay-phuong': {
    vi: {
      advice:
        'Xã Tây Phương (hợp nhất Phùng Xá, Hương Ngải, Lam Sơn, Thạch Xá, Quang Trung, thị trấn Quốc Oai, Ngọc Liệp, Phượng Sơn, 31.1 km²) nằm dọc Tỉnh lộ 419 – Quốc Oai, liền kề Bể bơi Trung tâm Thể thao Quốc Oai.',
      notes: [
        { label: 'Điểm bơi trung tâm', value: 'Bể bơi Trung tâm Thể thao Quốc Oai nay nằm ngay trong vùng hợp nhất, thuận lợi cho học sinh Thạch Xá – Phùng Xá.' },
        { label: 'Lớp kèm thiếu nhi', value: 'Thích hợp cho các lớp bơi ếch căn bản và nâng cao sức bền lứa tuổi 6–15 tuổi.' },
        { label: 'Giao thông làng nghề', value: 'Tuyến Tỉnh lộ 419 qua khu làng nghề Phùng Xá – Hữu Bằng có xe giao hàng khá nhiều, nên giữ tốc độ an toàn khi chở trẻ.' },
      ],
    },
    en: {
      advice:
        'Tay Phuong Commune (31.1 sq km merging Phung Xa, Huong Ngai, Lam Son, Thach Xa, Quang Trung, and former Quoc Oai Town) has direct access to Quoc Oai Sports Center Pool.',
      notes: [
        { label: 'Accessible hub', value: 'Quoc Oai Sports Center Pool is easily reached along Provincial Road 419 from Thach Xa and Phung Xa.' },
        { label: 'Youth classes', value: 'Well suited for ages 6–15 learning breaststroke basics and water endurance.' },
        { label: 'Local traffic note', value: 'Watch for craft-village delivery trucks along TL 419 during afternoon commutes.' },
      ],
    },
  },
  'hoc-boi-ha-noi/tay-tuu': {
    vi: {
      advice:
        'Phường Tây Tựu (hợp nhất Minh Khai – Bắc Từ Liêm, Tây Tựu và xã Kim Chung – Hoài Đức) nằm ở phía Tây Bắc dọc đường 32 và Văn Tiến Dũng; học viên thường kết nối về các bể bốn mùa hoặc cụm Bắc Từ Liêm.',
      notes: [
        { label: 'Tham khảo bể bốn mùa', value: 'Danh sách gợi ý ghi nhận các cụm bể bốn mùa lớn (như Times City) cho học viên muốn tập luyện liên tục cả năm.' },
        { label: 'Hướng tiếp cận gần', value: 'Ngoài trục vào nội đô, cư dân Tây Tựu – Kim Chung cũng có thể cân nhắc các bể gần dọc Quốc lộ 32 về phía Tây hoặc Cầu Giấy.' },
        { label: 'Hỏi kỹ giờ mở', value: 'Luôn kiểm tra chính sách vé khách ngoài nếu di chuyển tới các khu đô thị lớn.' },
      ],
    },
    en: {
      advice:
        'Tay Tuu Ward (combining Minh Khai in former Bac Tu Liem, Tay Tuu, and Kim Chung) sits along the northwestern Highway 32 corridor, linking to major four-season pools.',
      notes: [
        { label: 'Four-season reference', value: 'Listed indoor year-round hubs like Times City appear as full-season references for dedicated learners.' },
        { label: 'Corridor options', value: 'Residents along Highway 32 can also evaluate nearby facilities toward Cau Giay or Dan Phuong.' },
        { label: 'Advance verification', value: 'Verify non-resident admission policies before making a cross-district trip.' },
      ],
    },
  },
  'hoc-boi-ha-noi/thanh-oai': {
    vi: {
      advice:
        'Xã Thanh Oai (hợp nhất Kim Bài, Đỗ Động, Kim An, Phương Trung, Thanh Mai, Kim Thư, 26.86 km²) nằm dọc trục Quốc lộ 21B, di chuyển thẳng lên phía Bắc là tới Bể bơi Bốn Mùa KĐT Thanh Hà.',
      notes: [
        { label: 'Điểm bốn mùa gần nhất', value: 'Bể bơi Bốn Mùa KĐT Thanh Hà (Cienco 5) thuận tiện đi thẳng theo đường trục phía Nam hoặc QL21B.' },
        { label: 'Tiết kiệm thời gian', value: 'Nên đặt lịch 2–3 buổi/tuần khung chiều tối hoặc cuối tuần để đảm bảo tiến độ khóa học.' },
        { label: 'Phòng đuối nước nông thôn', value: 'Chú trọng dạy trẻ khu vực Phương Trung – Đỗ Động kỹ năng thả nổi và xử lý tình huống khi trượt chân.' },
      ],
    },
    en: {
      advice:
        'Thanh Oai Commune (26.86 sq km uniting Kim Bai, Do Dong, Kim An, Phuong Trung, Thanh Mai, and Kim Thu) runs along National Highway 21B straight north to Thanh Ha Four-Season Pool.',
      notes: [
        { label: 'Closest heated pool', value: 'Thanh Ha Four-Season Pool in Cienco 5 lies directly north along the Southern Axis / QL21B route.' },
        { label: 'Consistent progress', value: 'Booking 2–3 evening or weekend sessions per week helps keep commute overhead manageable.' },
        { label: 'Rural water safety', value: 'Focus on calm floating and self-rescue responses around local canals and ponds.' },
      ],
    },
  },
  'hoc-boi-ha-noi/thanh-tri': {
    vi: {
      advice:
        'Xã Thanh Trì (hợp nhất Văn Điển, Ngũ Hiệp, Vĩnh Quỳnh, Yên Mỹ, Duyên Hà cùng phần Tứ Hiệp – Yên Sở) sở hữu hai lựa chọn rất gần: Green Pool Thanh Trì (ngõ 673 Ngọc Hồi) và Bể bơi bốn mùa Housinco Tân Triều.',
      notes: [
        { label: 'Green Pool Ngọc Hồi', value: 'Nằm ngay Trung tâm VHTT Thanh Trì (ngõ 673 Ngọc Hồi), thuận tiện đi bộ/xe máy từ Văn Điển và Tứ Hiệp.' },
        { label: 'Housinco Tân Triều', value: 'Bể bốn mùa trong nhà tại tầng 5 Housinco Grand Tower phù hợp cho ai muốn học nước ấm quanh năm.' },
        { label: 'Khung giờ lựa chọn', value: 'Buổi chiều muộn 17:30–19:00 khá đông khách tan tầm; sáng sớm hoặc đầu chiều vắng hơn nhiều.' },
      ],
    },
    en: {
      advice:
        'Thanh Tri Commune (combining Van Dien, Ngu Hiep, Vinh Quynh, Yen My, Duyen Ha, and parts of Tu Hiep – Yen So) offers two convenient nearby choices: Green Pool Thanh Tri and Housinco Tan Trieu Four-Season Pool.',
      notes: [
        { label: 'Public center option', value: 'Green Pool Thanh Tri (Alley 673 Ngoc Hoi) is centrally located for Van Dien and Tu Hiep residents.' },
        { label: 'Heated indoor choice', value: 'Housinco Tan Trieu (5th floor) provides climate-controlled indoor swimming throughout winter.' },
        { label: 'Lane comfort', value: 'Morning or early afternoon hours are significantly quieter than the 17:30–19:00 post-work rush.' },
      ],
    },
  },
  'hoc-boi-ha-noi/thien-loc': {
    vi: {
      advice:
        'Xã Thiên Lộc (hợp nhất Võng La, Kim Chung, Đại Mạch, Kim Nỗ, Tiền Phong, Hải Bối, 27.96 km²) nằm ngay đầu cầu Thăng Long và KCN Bắc Thăng Long, sở hữu Bể bơi Bốn Mùa Mê Linh Plaza ở khu Tiền Phong.',
      notes: [
        { label: 'Bể ngay địa bàn', value: 'Bể bơi Bốn Mùa TTTM Mê Linh Plaza (xã Tiền Phong cũ) tiện cho cư dân Kim Chung, Võng La và Hải Bối.' },
        { label: 'Phục vụ gia đình KCN', value: 'Phù hợp cho kỹ sư, công nhân KCN Thăng Long và con em đi học bơi sau giờ làm.' },
        { label: 'Đặt lịch trước', value: 'Kiểm tra lịch mở cửa và quy định gửi xe máy/ô tô tại bãi TTTM.' },
      ],
    },
    en: {
      advice:
        'Thien Loc Commune (27.96 sq km uniting Vong La, Kim Chung, Dai Mach, Kim No, Tien Phong, and Hai Boi) borders Thang Long Industrial Park and includes Me Linh Plaza Four-Season Pool.',
      notes: [
        { label: 'In-commune indoor pool', value: 'Me Linh Plaza Four-Season Pool (former Tien Phong) is within quick reach of Kim Chung and Hai Boi.' },
        { label: 'Family schedule', value: 'Ideal for North Thang Long industrial zone families scheduling after-work or weekend classes.' },
        { label: 'Mall parking', value: 'Confirm pool desk hours and mall parking access before heading out.' },
      ],
    },
  },
  'hoc-boi-ha-noi/thu-lam': {
    vi: {
      advice:
        'Xã Thư Lâm (hợp nhất Thụy Lâm, Vân Hà, Xuân Nộn, thị trấn Đông Anh, Liên Hà, Dục Tú, Nguyên Khê, Uy Nỗ, Việt Hùng, 43.84 km²) gắn liền với trung tâm Đông Anh cũ và Bể bơi Cung Thiếu Nhi Đông Anh trên đường Cao Lỗ.',
      notes: [
        { label: 'Bể đường Cao Lỗ', value: 'Bể bơi Cung Thiếu Nhi Đông Anh thuận tiện cho học sinh từ Uy Nỗ, Việt Hùng đến Xuân Nộn, Thụy Lâm.' },
        { label: 'Phổ cập bơi trẻ em', value: 'Môi trường phù hợp cho trẻ em cấp 1, cấp 2 tham gia học nhóm nhỏ hoặc kèm 1-1.' },
        { label: 'Khoảng cách các thôn xa', value: 'Cư dân phía Thụy Lâm – Vân Hà nên sắp xếp ca học ban ngày cuối tuần để di chuyển thong thả.' },
      ],
    },
    en: {
      advice:
        'Thu Lam Commune (43.84 sq km combining Thuy Lam, Van Ha, Xuan Non, Uy No, Viet Hung, and parts of former Dong Anh Town) connects directly to Dong Anh Children’s Palace Pool on Cao Lo Street.',
      notes: [
        { label: 'Central hub', value: 'Dong Anh Children’s Palace Pool on Cao Lo Street serves Uy No, Viet Hung, and Xuan Non smoothly.' },
        { label: 'Youth programs', value: 'Well suited for primary and middle-school learners joining small-group or 1-on-1 courses.' },
        { label: 'Outer villages', value: 'Families coming from Thuy Lam or Van Ha often prefer daytime weekend sessions.' },
      ],
    },
  },
  'hoc-boi-ha-noi/thuan-an': {
    vi: {
      advice:
        'Xã Thuận An (hợp nhất Dương Quang, Lệ Chi, Đặng Xá và phần Phú Sơn – Gia Lâm) có lợi thế sở hữu ngay Bể bơi Bốn Mùa Khu Đô Thị Đặng Xá trên trục Quốc lộ 5.',
      notes: [
        { label: 'Bể bốn mùa Đặng Xá', value: 'Nằm tại Tòa nhà Dịch vụ Thể thao KĐT Đặng Xá, rất gần cho cư dân trong KĐT và vùng Dương Quang.' },
        { label: 'Học quanh năm', value: 'Hệ thống nước ấm trong nhà giúp trẻ em duy trì nhịp độ học bơi không bị ngắt quãng mùa đông.' },
        { label: 'Lưu ý qua Quốc lộ 5', value: 'Phụ huynh từ phía Lệ Chi – Phú Sơn qua nút giao QL5 nhớ chọn lối cầu vượt/đèn tín hiệu an toàn.' },
      ],
    },
    en: {
      advice:
        'Thuan An Commune (uniting Duong Quang, Le Chi, Dang Xa, and part of Phu Son in Gia Lam) directly hosts the Dang Xa Urban Area Four-Season Pool off National Highway 5.',
      notes: [
        { label: 'On-site four-season pool', value: 'Located in Dang Xa Sports Service Building, convenient for Dang Xa and Duong Quang residents.' },
        { label: 'All-weather lessons', value: 'Heated indoor water keeps children’s skill progression consistent across winter.' },
        { label: 'Highway crossing', value: 'Commuters from Le Chi and Phu Son should use signalized junctions when crossing QL5.' },
      ],
    },
  },
  'hoc-boi-ha-noi/thuong-cat': {
    vi: {
      advice:
        'Phường Thượng Cát (hợp nhất Liên Mạc, Thượng Cát, Minh Khai – Bắc Từ Liêm, Tây Tựu và phần Cổ Nhuế 2 – Thụy Phương, 14.77 km²) trải dọc bờ Nam sông Hồng gần cầu Thượng Cát quy hoạch; người học cần kết nối bể bốn mùa uy tín.',
      notes: [
        { label: 'Tham chiếu toàn thành phố', value: 'Hệ thống liệt kê cụm bể bốn mùa lớn như Vinhomes Times City (458 Minh Khai) cho nhu cầu học chuẩn nước ấm quanh năm.' },
        { label: 'Lựa chọn gần trục Tây Bắc', value: 'Học viên quanh Liên Mạc – Cổ Nhuế 2 cũng có thể hỏi thêm các bể tại khu Nghĩa Tân (Cầu Giấy) hoặc Tân Tây Đô trên đường 32.' },
        { label: 'An toàn bãi sông', value: 'Khu vực sát đê Liên Mạc – Thượng Cát cần nhấn mạnh cho trẻ không lại gần sông Hồng khi chưa có người lớn giám sát.' },
      ],
    },
    en: {
      advice:
        'Thuong Cat Ward (14.77 sq km merging Lien Mac, Thuong Cat, Minh Khai, Tay Tuu, and parts of Co Nhue 2 – Thuy Phuong) lies along the northwestern Red River bank and links to major listed four-season hubs.',
      notes: [
        { label: 'Citywide indoor reference', value: 'Listed year-round complexes such as Vinhomes Times City serve learners seeking heated indoor lanes.' },
        { label: 'Closer northwest routes', value: 'Residents around Co Nhue 2 and Lien Mac can also check Nghia Tan (Cau Giay) or Tan Tay Do along QL32.' },
        { label: 'Dike-side caution', value: 'Reinforce pool-only rules for children living near Red River embankments.' },
      ],
    },
  },
  'hoc-boi-ha-noi/tran-phu': {
    vi: {
      advice:
        'Xã Trần Phú (hợp nhất Hoàng Văn Thụ, Hữu Văn, Mỹ Lương, Trần Phú cùng phần Đồng Tâm – Tân Tiến) nằm phía Tây Nam vùng Chương Mỹ, kết nối xuôi theo Quốc lộ 6 về khu Hà Đông (như Bể bơi Hồ Gươm Plaza tại 102 Trần Phú, Mộ Lao).',
      notes: [
        { label: 'Bể bốn mùa hướng Hà Đông', value: 'Bể bơi Hồ Gươm Plaza (102 Trần Phú, Hà Đông) là lựa chọn bốn mùa được tham chiếu trên trục Quốc lộ 6.' },
        { label: 'Di chuyển thực tế', value: 'Ngoài phương án đi vào Hà Đông, gia đình có trẻ nhỏ tại Hữu Văn – Mỹ Lương có thể cân nhắc thêm bể tại Chúc Sơn cho gần.' },
        { label: 'Khung giờ phù hợp', value: 'Nên đi vào cuối tuần để tránh áp lực đường trục Quốc lộ 6 giờ cao điểm.' },
      ],
    },
    en: {
      advice:
        'Tran Phu Commune (merging Hoang Van Thu, Huu Van, My Luong, Tran Phu, and neighboring sectors) connects northeast along National Highway 6 toward Ha Dong pools like Ho Guom Plaza (102 Tran Phu, Mo Lao).',
      notes: [
        { label: 'Ha Dong four-season option', value: 'Ho Guom Plaza Pool in Mo Lao is a listed heated indoor destination along the Highway 6 corridor.' },
        { label: 'Distance trade-off', value: 'For younger children, families in Huu Van or My Luong may also weigh closer seasonal pools in Chuc Son.' },
        { label: 'Weekend timing', value: 'Weekend trips avoid weekday bottleneck traffic along National Highway 6.' },
      ],
    },
  },
  'hoc-boi-ha-noi/ung-hoa': {
    vi: {
      advice:
        'Xã Ứng Hòa (hợp nhất Đại Cường, Đại Hùng, Đông Lỗ, Đồng Tân, Kim Đường, Minh Đức, Trầm Lộng, Trung Tú, 67.8 km²) ở phía Nam Ứng Hòa, sử dụng điểm tập trung bốn mùa là Bể bơi Bốn Mùa Vân Đình.',
      notes: [
        { label: 'Điểm bốn mùa trung tâm', value: 'Bể bơi Bốn Mùa Vân Đình (đường Trần Đăng Ninh, thị trấn Vân Đình cũ) thuận tiện di chuyển theo trục Quốc lộ 21B.' },
        { label: 'Tập luyện quanh năm', value: 'Nước ấm giúp học sinh các xã phía Nam không phụ thuộc hoàn toàn vào ba tháng hè.' },
        { label: 'Kỹ năng sinh tồn', value: 'Khu vực nhiều kênh mương thủy lợi nên ưu tiên rèn bơi ếch nhịp thở đều và thả nổi.' },
      ],
    },
    en: {
      advice:
        'Ung Hoa Commune (67.8 sq km uniting eight southern former communes) relies on Van Dinh Four-Season Pool along the Highway 21B corridor.',
      notes: [
        { label: 'Regional four-season pool', value: 'Van Dinh Four-Season Pool (Tran Dang Ninh Street, former Van Dinh Town) is accessible via QL21B.' },
        { label: 'Year-round continuity', value: 'Heated water lets youth practice outside the brief summer vacation window.' },
        { label: 'Canal-country focus', value: 'Prioritize rhythmic breathing and calm back-floating given dense irrigation waterways.' },
      ],
    },
  },
  'hoc-boi-ha-noi/van-dinh': {
    vi: {
      advice:
        'Xã Vân Đình (hợp nhất thị trấn Vân Đình, Cao Sơn Tiến, Phương Tú, Tảo Dương Văn, 41.6 km²) là nơi đặt trực tiếp Bể bơi Bốn Mùa Vân Đình trên đường Trần Đăng Ninh.',
      notes: [
        { label: 'Bể ngay tại xã', value: 'Bể bơi Bốn Mùa Vân Đình (Trần Đăng Ninh) chỉ cách các khu dân cư trung tâm vài phút di chuyển.' },
        { label: 'Phù hợp mọi lứa tuổi', value: 'Đáp ứng tốt cả khóa học bơi trẻ em 6–15 tuổi và người lớn rèn luyện sức khỏe mùa đông.' },
        { label: 'Đặt lịch giờ vắng', value: 'Khung 17:00–18:30 mùa hè thường nhộn nhịp; buổi sáng sớm hoặc đầu chiều rất thoáng.' },
      ],
    },
    en: {
      advice:
        'Van Dinh Commune (41.6 sq km combining former Van Dinh Town, Cao Son Tien, Phuong Tu, and Tao Duong Van) directly hosts Van Dinh Four-Season Pool on Tran Dang Ninh Street.',
      notes: [
        { label: 'In-town convenience', value: 'Van Dinh Four-Season Pool sits right in central Van Dinh for quick family drop-offs.' },
        { label: 'All-age suitability', value: 'Supports both youth beginner courses and winter adult fitness laps.' },
        { label: 'Quieter windows', value: 'Early mornings or early afternoons offer calmer lanes than 17:00–18:30 summer evenings.' },
      ],
    },
  },
  'hoc-boi-ha-noi/vinh-tuy': {
    vi: {
      advice:
        'Phường Vĩnh Tuy (hợp nhất Mai Động, Thanh Lương, Vĩnh Hưng, Vĩnh Tuy) là địa bàn gắn liền với khu đô thị Times City (458 Minh Khai), nổi bật với Bể bơi Bốn Mùa Vinhomes Times City tại tầng hầm B2 Tòa T18.',
      notes: [
        { label: 'Bể trong nhà quy mô lớn', value: 'Bể bơi Bốn Mùa T18 Times City hoạt động quanh năm với hệ thống gia nhiệt và không gian rộng rãi.' },
        { label: 'Quy định ra vào', value: 'Kiểm tra kỹ chính sách thẻ cư dân Vinhomes hoặc điều kiện đi cùng cư dân/hội viên trước khi đặt lịch học.' },
        { label: 'Giao thông Minh Khai', value: 'Trục đường Vành đai 2 – Minh Khai có cầu cạn thuận tiện nhưng khung 17:30–18:45 dễ ùn ở nút giao.' },
      ],
    },
    en: {
      advice:
        'Vinh Tuy Ward (merging Mai Dong, Thanh Luong, Vinh Hung, and Vinh Tuy) encompasses Vinhomes Times City (458 Minh Khai), featuring its underground T18 Four-Season Pool.',
      notes: [
        { label: 'Large indoor complex', value: 'Vinhomes Times City Four-Season Pool (Basement B2, Tower T18) delivers spacious heated swimming year-round.' },
        { label: 'Access check', value: 'Confirm resident-card rules and guest accompaniment policies before booking outside coaching.' },
        { label: 'Minh Khai traffic', value: 'Elevated Ring Road 2 speeds access, though ground-level junctions slow down at 17:30–18:45.' },
      ],
    },
  },
  'hoc-boi-ha-noi/yen-bai': {
    vi: {
      advice:
        'Xã Yên Bài (hợp nhất Vân Hòa, Yên Bài, Thạch Hòa, 68.19 km²) nằm ven sườn Đông núi Ba Vì kéo xuống Hòa Lạc, thuận tiện tiếp cận Bể bơi Thể thao ĐH FPT Hòa Lạc tại khu vực Thạch Hòa.',
      notes: [
        { label: 'Bể khu Thạch Hòa', value: 'Bể bơi Thể thao ĐH FPT Hòa Lạc nằm ngay trong địa bàn hành chính mới, thuận lợi hơn đi vào nội thành.' },
        { label: 'Xác minh mở cửa', value: 'Hỏi trước quy định tiếp nhận học viên ngoài trường đại học trước khi tới.' },
        { label: 'Thời tiết chân núi', value: 'Buổi chiều muộn quanh Vân Hòa – Yên Bài nhiệt độ xuống nhanh, nên chuẩn bị áo khoác mỏng cho trẻ.' },
      ],
    },
    en: {
      advice:
        'Yen Bai Commune (68.19 sq km merging Van Hoa, Yen Bai, and Thach Hoa) stretches from the Ba Vi foothills into Hoa Lac, placing FPT University Hoa Lac Sports Pool within its boundary.',
      notes: [
        { label: 'Local campus pool', value: 'FPT University Hoa Lac Sports Pool in former Thach Hoa saves residents a long trip into central Hanoi.' },
        { label: 'Visitor policy', value: 'Verify external visitor access rules and public hours with campus management first.' },
        { label: 'Foothill climate', value: 'Temperatures drop faster near Van Hoa by evening; bring a dry jacket after swimming.' },
      ],
    },
  },
  'hoc-boi-ha-noi/yen-hoa': {
    vi: {
      advice:
        'Phường Yên Hòa (hợp nhất Mễ Trì, Nhân Chính, Trung Hòa và phần Yên Hòa) nằm giữa khu văn phòng – trường học sôi động, rất gần Bể bơi bốn mùa Việt Đức Complex tại 187 Nguyễn Tuân / 39 Lê Văn Lương.',
      notes: [
        { label: 'Điểm bốn mùa trung tâm', value: 'Việt Đức Complex (187 Nguyễn Tuân, khu Nhân Chính cũ) dễ đi lại từ Trung Hòa, Lê Văn Lương và Mễ Trì.' },
        { label: 'Khung giờ dân văn phòng', value: 'Sáng sớm 06:00–07:30 hoặc trưa khá lý tưởng cho người đi làm muốn tránh cảnh đông đúc buổi tối.' },
        { label: 'Gửi xe tòa nhà', value: 'Đi vào theo cổng 187 Nguyễn Tuân hoặc 39 Lê Văn Lương và hỏi bảo vệ lối xuống hầm gửi xe cho khách bơi.' },
      ],
    },
    en: {
      advice:
        'Yen Hoa Ward (uniting Me Tri, Nhan Chinh, Trung Hoa, and part of Yen Hoa) sits right beside Viet Duc Complex Four-Season Pool (187 Nguyen Tuan / 39 Le Van Luong).',
      notes: [
        { label: 'Central heated option', value: 'Viet Duc Complex Pool in former Nhan Chinh is minutes away from Trung Hoa and Me Tri.' },
        { label: 'Office-friendly slots', value: 'Early morning (06:00–07:30) or lunchtime sessions suit busy professionals avoiding evening crowds.' },
        { label: 'Parking tip', value: 'Check security directions at 187 Nguyen Tuan or 39 Le Van Luong for visitor basement parking.' },
      ],
    },
  },
  'hoc-boi-ha-noi/yen-xuan': {
    vi: {
      advice:
        'Xã Yên Xuân (hợp nhất Đông Xuân, Yên Bình, Yên Trung và phần Tiến Xuân – Thạch Hòa, 90.41 km²) nằm dọc hành lang Hòa Lạc – Xuân Mai, sử dụng điểm bơi tham chiếu là Bể bơi Thể thao ĐH FPT Hòa Lạc.',
      notes: [
        { label: 'Bể tại cụm Hòa Lạc', value: 'Bể bơi Thể thao ĐH FPT Hòa Lạc (khu Thạch Hòa) là cơ sở gần trục Quốc lộ 21 nhất cho cư dân Yên Bình – Tiến Xuân.' },
        { label: 'Kiểm tra lịch học ngoài', value: 'Liên hệ trước để xác nhận khung giờ mở bán vé hoặc dạy kèm cho người dân địa phương.' },
        { label: 'Quãng đường đồi núi', value: 'Địa bàn rộng 90 km²; gom lịch học vào cuối tuần giúp phụ huynh đỡ vất vả đưa đón.' },
      ],
    },
    en: {
      advice:
        'Yen Xuan Commune (90.41 sq km merging Dong Xuan, Yen Binh, Yen Trung, and parts of Tien Xuan – Thach Hoa) sits along the Hoa Lac – Xuan Mai corridor near FPT University Hoa Lac Sports Pool.',
      notes: [
        { label: 'Closest listed venue', value: 'FPT University Hoa Lac Sports Pool in Thach Hoa lies right off National Highway 21.' },
        { label: 'Admission check', value: 'Confirm public guest hours with the university facility prior to arrival.' },
        { label: 'Rural travel', value: 'Covering 90 sq km of foothills, weekend classes help families minimize commuting.' },
      ],
    },
  },
  'hoc-boi-cao-bang/kim-dong': {
    vi: {
      advice:
        'Xã Kim Đồng (hợp nhất Hồng Nam, Thái Cường, Kim Đồng, 112.06 km²) kết nối dọc Quốc lộ 3 hướng về trung tâm Hợp Giang – TP. Cao Bằng, nơi có Bể bơi Trong Nhà Khách sạn Mường Thanh Luxury và Bể bơi Trung tâm TDTT Tỉnh trên đường Kim Đồng.',
      notes: [
        { label: 'Bể bốn mùa kín gió', value: 'Hồ bơi Trong Nhà KS Mường Thanh Luxury Cao Bằng (042 Kim Đồng) duy trì nhiệt độ ổn định hơn bể ngoài trời miền núi.' },
        { label: 'Lựa chọn mùa hè', value: 'Bể bơi Trung tâm HL&TĐ TDTT Tỉnh trên đường Kim Đồng phù hợp học sinh tập bơi phổ cập vào các tháng nắng ấm.' },
        { label: 'Di chuyển vùng cao', value: 'Chặng đường đèo dốc vào trung tâm Cao Bằng buổi tối dễ có sương; nên chọn ca học ban ngày.' },
      ],
    },
    en: {
      advice:
        'Kim Dong Commune (112.06 sq km merging Hong Nam, Thai Cuong, and Kim Dong) connects south to central Cao Bang’s Kim Dong Street, home to Muong Thanh Luxury’s indoor pool and the Provincial Sports Center Pool.',
      notes: [
        { label: 'Sheltered indoor option', value: 'Muong Thanh Luxury Cao Bang Indoor Pool (042 Kim Dong) protects swimmers from chilly mountain drafts.' },
        { label: 'Summer training hub', value: 'The Provincial Sports Center Pool on Kim Dong Street serves seasonal student courses.' },
        { label: 'Mountain road tip', value: 'Schedule daytime sessions to avoid evening fog along highland roads back to the commune.' },
      ],
    },
  },
  'hoc-boi-cao-bang/tan-giang': {
    vi: {
      advice:
        'Phường Tân Giang (hợp nhất Tân Giang, Duyệt Trung, Hòa Chung, Chu Trinh, Lê Chung, 84.26 km²) là nơi đặt trực tiếp Bể bơi Thể thao Tân Giang tại khu trung tâm phường.',
      notes: [
        { label: 'Bể dân sinh tại chỗ', value: 'Bể bơi Thể thao Tân Giang thuận tiện cho người dân Tân Giang, Duyệt Trung, Hòa Chung giải nhiệt và tập cơ bản.' },
        { label: 'Thời điểm hoạt động', value: 'Vì là bể ngoài trời ở vùng núi Cao Bằng, nên xác nhận trước ngày mở cửa theo thời tiết ấm.' },
        { label: 'An toàn sông Bằng', value: 'Rèn kỹ năng nổi ngửa và tránh bơi tự phát tại các đoạn sông Bằng – sông Hiến mùa mưa lũ.' },
      ],
    },
    en: {
      advice:
        'Tan Giang Ward (84.26 sq km merging Tan Giang, Duyet Trung, Hoa Chung, Chu Trinh, and Le Chung) directly hosts Tan Giang Sports Pool for local residents.',
      notes: [
        { label: 'Local venue', value: 'Tan Giang Sports Pool serves nearby neighborhoods across Duyet Trung and Hoa Chung.' },
        { label: 'Seasonal climate', value: 'Outdoor highland operation depends on warm weather; confirm opening days before visiting.' },
        { label: 'River safety', value: 'Reinforce back-floating skills and avoid unsupervised swimming in the Bang and Hien rivers.' },
      ],
    },
  },
  'hoc-boi-tuyen-quang/nong-tien': {
    vi: {
      advice:
        'Phường Nông Tiến (hợp nhất Nông Tiến, Tràng Đà, Thái Bình, 26.99 km²) nằm ngay bên bờ sông Lô – cầu Nông Tiến, sử dụng điểm tập bốn mùa sát bên là Bể bơi Bốn Mùa Khách sạn Spa2 Ngọc Hà.',
      notes: [
        { label: 'Bể bốn mùa cầu Nông Tiến', value: 'Bể bơi Bốn Mùa KS Spa2 Ngọc Hà (đường Chiến Thắng Sông Lô) có nước nóng gia nhiệt cho phép học quanh năm.' },
        { label: 'Tiện cho gia đình', value: 'Di chuyển qua cầu Nông Tiến rất nhanh từ Tràng Đà và trung tâm Nông Tiến.' },
        { label: 'Giữ ấm sau bơi', value: 'Vùng ven sông Lô nhiều gió vào chiều tối; hãy lau khô tóc và mặc áo ấm ngay trong phòng thay đồ.' },
      ],
    },
    en: {
      advice:
        'Nong Tien Ward (26.99 sq km uniting Nong Tien, Trang Da, and Thai Binh) sits beside Nong Tien Bridge over the Lo River, right next to Spa2 Ngoc Ha Hotel Four-Season Pool.',
      notes: [
        { label: 'Heated indoor pool', value: 'Spa2 Ngoc Ha Four-Season Pool (Chien Thang Song Lo Street) keeps heated water available year-round.' },
        { label: 'Quick bridge access', value: 'Residents from Trang Da cross Nong Tien Bridge in minutes for after-school lessons.' },
        { label: 'Post-swim warmth', value: 'Riverside breezes chill fast after sunset; dry hair thoroughly inside before leaving.' },
      ],
    },
  },
  'hoc-boi-tuyen-quang/yen-son': {
    vi: {
      advice:
        'Xã Yên Sơn (hợp nhất thị trấn Yên Sơn, Tứ Quận, Lang Quán, Chân Sơn, 116.62 km²) kết nối thuận lợi theo Quốc lộ 2 về phía TP. Tuyên Quang, liền kề Bể bơi Thể thao Z113 Tuyên Quang ở khu Thắng Quân.',
      notes: [
        { label: 'Điểm bơi Z113', value: 'Bể bơi Thể thao Z113 (xã Thắng Quân cũ, giáp ranh thành phố) thường mở phổ cập hè cho thanh thiếu nhi.' },
        { label: 'Nội quy đơn vị', value: 'Tuân thủ hướng dẫn bảo vệ cổng khu liên hợp quân sự và khung giờ tiếp nhận dân sinh.' },
        { label: 'Quãng đường xã rộng', value: 'Học viên từ Lang Quán, Chân Sơn đi thẳng Quốc lộ 2 hoặc Quốc lộ 37; nhớ khởi động kỹ trước khi xuống nước.' },
      ],
    },
    en: {
      advice:
        'Yen Son Commune (116.62 sq km uniting former Yen Son Town, Tu Quan, Lang Quan, and Chan Son) connects via Highway 2 toward Tuyen Quang City and Z113 Sports Pool in Thang Quan.',
      notes: [
        { label: 'Nearby facility', value: 'Z113 Sports Pool (former Thang Quan, bordering the city) hosts summer community swim programs.' },
        { label: 'Facility gate rules', value: 'Follow gate security check-in procedures and public-session schedules.' },
        { label: 'Travel reminder', value: 'Commuters from Lang Quan and Chan Son along QL2 should allow warm-up time before entering outdoor water.' },
      ],
    },
  },
  'hoc-boi-lao-cai/cam-duong': {
    vi: {
      advice:
        'Phường Cam Đường (hợp nhất Nam Cường, Xuân Tăng, Pom Hán, Bắc Cường, Bắc Lệnh, Bình Minh, Cam Đường, 59.9 km²) quy tụ hai điểm bơi trọng tâm là Bể bơi Bốn Mùa Đức Huy Grand Hotel (Bắc Cường) và Bể bơi Trung tâm Huấn luyện TDTT Lào Cai (Nam Cường).',
      notes: [
        { label: 'Lựa chọn bốn mùa', value: 'Đức Huy Grand Hotel (072–074 Trần Hưng Đạo, Bắc Cường) đáp ứng bơi nước ấm trong nhà quanh năm.' },
        { label: 'Bể tập thể thao', value: 'Khu Trung tâm Huấn luyện TDTT tại Nam Cường phù hợp học sinh luyện sức bền mùa hè.' },
        { label: 'Giao thông Đại lộ', value: 'Trục đại lộ Trần Hưng Đạo thông thoáng, rất dễ sắp xếp đưa đón học viên giữa Bắc Cường và Nam Cường.' },
      ],
    },
    en: {
      advice:
        'Cam Duong Ward (59.9 sq km uniting Nam Cuong, Xuan Tang, Pom Han, Bac Cuong, Bac Lenh, Binh Minh, and Cam Duong) includes both Duc Huy Grand Hotel Four-Season Pool and Lao Cai Sports Training Center Pool.',
      notes: [
        { label: 'Indoor heated choice', value: 'Duc Huy Grand Hotel (072–074 Tran Hung Dao, Bac Cuong) provides year-round temperature-controlled swimming.' },
        { label: 'Athletic option', value: 'Lao Cai Sports Training Center in Nam Cuong suits endurance training during warm months.' },
        { label: 'Easy arterial link', value: 'Broad Tran Hung Dao Boulevard connects Bac Cuong and Nam Cuong cleanly for family drop-offs.' },
      ],
    },
  },
  'hoc-boi-lao-cai/nam-cuong': {
    vi: {
      advice:
        'Phường Nam Cường (hợp nhất Nam Cường – Yên Bái cũ, Minh Bảo, Tuy Lộc, Cường Thịnh, 46.09 km²) là một trong những điểm tham chiếu gắn với hệ thống bể thể thao cấp tỉnh trên địa bàn Lào Cai mới.',
      notes: [
        { label: 'Lưu ý địa danh sáp nhập', value: 'Phường Nam Cường này thuộc cụm Yên Bái cũ; phụ huynh nên phân biệt với khu Nam Cường tại TP. Lào Cai khi tra lịch trình.' },
        { label: 'Cụm bể khu vực Yên Bái', value: 'Người dân quanh Tuy Lộc – Minh Bảo thực tế thường tiện hơn khi sang các bể gần trục trung tâm Yên Bái (như I-Fitness & Yoga hoặc Trung tâm TDTT Tỉnh cũ).' },
        { label: 'Kiểm tra khoảng cách', value: 'Luôn đối chiếu tên đường thực tế trước khi đặt lịch để chọn đúng cơ sở gần nhà nhất.' },
      ],
    },
    en: {
      advice:
        'Nam Cuong Ward (46.09 sq km combining former Yen Bai’s Nam Cuong, Minh Bao, Tuy Loc, and Cuong Thinh) connects to provincial-level swim references across the merged Lao Cai administration.',
      notes: [
        { label: 'Merged-name note', value: 'Distinguish this former Yen Bai sector from Nam Cuong in Lao Cai City when checking pool locations.' },
        { label: 'Practical local choice', value: 'Residents around Tuy Loc and Minh Bao will usually find pools in central former Yen Bai City much closer.' },
        { label: 'Verify route first', value: 'Double-check exact street addresses before booking to avoid cross-region travel.' },
      ],
    },
  },
  'hoc-boi-lao-cai/phuc-loi': {
    vi: {
      advice:
        'Xã Phúc Lợi (hợp nhất Trúc Lâu, Trung Tâm, Phúc Lợi, 160.71 km²) có địa hình thung lũng rộng khu vực Lục Yên cũ; hệ thống tham chiếu gợi ý các bể bốn mùa và trung tâm TDTT cấp tỉnh.',
      notes: [
        { label: 'Điểm bốn mùa tham chiếu', value: 'Bể bơi Bốn Mùa I Fitness & Yoga (phường Nguyễn Thái Học cũ) phù hợp khi lên trung tâm thành phố học nước ấm.' },
        { label: 'Bể công lập tỉnh', value: 'Bể bơi Trung tâm HL TDTT Tỉnh (Đồng Tâm cũ) và cơ sở Nam Cường phục vụ các đợt tập trung thể thao.' },
        { label: 'Ưu tiên an toàn sông Chảy', value: 'Trẻ em vùng Trúc Lâu – Phúc Lợi gần sông Chảy cần học sớm kỹ năng nổi ngửa và tránh tắm sông tự phát.' },
      ],
    },
    en: {
      advice:
        'Phuc Loi Commune (160.71 sq km uniting Truc Lau, Trung Tam, and Phuc Loi in former Luc Yen) connects to provincial four-season and athletic pools listed across the merged region.',
      notes: [
        { label: 'Heated regional pool', value: 'I Fitness & Yoga Four-Season Pool in former Yen Bai City provides heated indoor sessions.' },
        { label: 'Provincial sports centers', value: 'Provincial training centers in Dong Tam and Nam Cuong serve regional swim events.' },
        { label: 'Chay River safety', value: 'Children living near the Chay River should prioritize calm floating skills and avoid natural river currents.' },
      ],
    },
  },
  'hoc-boi-lao-cai/ta-van': {
    vi: {
      advice:
        'Xã Tả Van (hợp nhất Hoàng Liên, Mường Hoa, Tả Van, 158.5 km²) thuộc vùng thung lũng Sa Pa nổi tiếng khí hậu lạnh; ngoài Bể bơi Nhà Thi Đấu TDTT Tỉnh tại Kim Tân, người dân cần ưu tiên bể nước ấm.',
      notes: [
        { label: 'Lựa chọn tại Sa Pa', value: 'Các bể bốn mùa nước ấm ở khu trung tâm Sa Pa (như Pistachio hoặc Silk Path) thực tế gần thung lũng Mường Hoa hơn rất nhiều so với xuống TP. Lào Cai.' },
        { label: 'Lưu ý khí hậu lạnh', value: 'Bể ngoài trời ở vùng núi chỉ phù hợp những trưa nắng ấm hiếm hoi mùa hè; nước ấm trong nhà luôn an toàn hơn cho trẻ.' },
        { label: 'Đèo dốc mù sương', value: 'Di chuyển từ Tả Van lên thị xã Sa Pa hoặc xuống Lào Cai cần tránh khung giờ sương mù dày buổi tối.' },
      ],
    },
    en: {
      advice:
        'Ta Van Commune (158.5 sq km uniting Hoang Lien, Muong Hoa, and Ta Van in the Sa Pa valley) experiences cool mountain weather year-round; while Lao Cai Provincial Sports Hall Pool is listed citywide, heated local pools are far more practical.',
      notes: [
        { label: 'Sa Pa heated options', value: 'Heated indoor pools in central Sa Pa town (such as Pistachio or Silk Path) are much closer than descending to Lao Cai City.' },
        { label: 'Climate caution', value: 'Highland outdoor pools work only on warm summer middays; indoor heated water prevents cold shock.' },
        { label: 'Mountain fog', value: 'Plan travel out of Muong Hoa valley during clear daylight hours.' },
      ],
    },
  },
  'hoc-boi-lao-cai/trung-tam': {
    vi: {
      advice:
        'Phường Trung Tâm (hợp nhất Trung Tâm, Phù Nham, Nghĩa Lợi, Nghĩa Lộ, 43.15 km²) nằm tại vùng lòng chảo Nghĩa Lộ; danh mục tham chiếu liệt kê các cụm bể bốn mùa và TDTT lớn ở khu vực trung tâm tỉnh.',
      notes: [
        { label: 'Tham chiếu cụm bể tỉnh', value: 'Các bể như I Fitness & Yoga Yên Bái hay Trung tâm HL TDTT là nguồn tham khảo tiêu chuẩn khi xuống khu vực đô thị trung tâm.' },
        { label: 'Lưu ý thực tế vùng Mường Lò', value: 'Quãng đường từ Nghĩa Lộ ra TP. Yên Bái cũ khá xa; hãy ưu tiên kiểm tra thêm hồ bơi dân sinh hoạt động theo mùa ngay tại trung tâm Nghĩa Lộ.' },
        { label: 'Phòng đuối nước suối Ngòi Thia', value: 'Mùa mưa lũ nước suối Ngòi Thia dâng nhanh, trẻ nhỏ cần nắm kỹ năng bám vật nổi và không lội suối.' },
      ],
    },
    en: {
      advice:
        'Trung Tam Ward (43.15 sq km combining Trung Tam, Phu Nham, Nghia Loi, and Nghia Lo) anchors the Nghia Lo basin, linking to listed regional indoor and athletic pools.',
      notes: [
        { label: 'Regional benchmarks', value: 'Provincial complexes in former Yen Bai City and Nam Cuong appear as standard regional references.' },
        { label: 'Local practicality', value: 'Because crossing mountain passes takes time, verify seasonal neighborhood pools right inside Nghia Lo first.' },
        { label: 'Flash-flood safety', value: 'Fast-rising seasonal streams around Ngoi Thia require strict swim-safety habits for school-age kids.' },
      ],
    },
  },
  'hoc-boi-dien-bien/muong-thanh': {
    vi: {
      advice:
        'Phường Mường Thanh (hợp nhất Noong Bua, Nam Thanh, Thanh Xương, 27.56 km²) nằm ngay lòng chảo Điện Biên Phủ với hai điểm tập sát cạnh là Bể bơi Trung tâm HL&TĐ TDTT Điện Biên (Trường Chinh) và Hồ bơi KS Mường Thanh Grand (514 Võ Nguyên Giáp).',
      notes: [
        { label: 'Bể thể thao Trường Chinh', value: 'Trung tâm HL&TĐ TDTT Điện Biên ngay tại phường Mường Thanh phục vụ phổ cập bơi hè rất thuận tiện.' },
        { label: 'Bể khách sạn Him Lam', value: 'Mường Thanh Grand Điện Biên Phủ trên trục Võ Nguyên Giáp phù hợp người lớn muốn không gian yên tĩnh, nước lọc kỹ.' },
        { label: 'Nhiệt độ thung lũng', value: 'Sáng sớm lòng chảo Mường Thanh thường se mát; nên khởi động trên cạn kỹ trước khi xuống nước.' },
      ],
    },
    en: {
      advice:
        'Muong Thanh Ward (27.56 sq km uniting Noong Bua, Nam Thanh, and Thanh Xuong) sits in the heart of Dien Bien Phu basin alongside the Provincial Sports Center Pool and Muong Thanh Grand Pool.',
      notes: [
        { label: 'Public center pool', value: 'Dien Bien Sports Training Center on Truong Chinh Street anchors summer youth swim programs.' },
        { label: 'Hotel option', value: 'Muong Thanh Grand (514 Vo Nguyen Giap) in nearby Him Lam offers a calm environment for adult practice.' },
        { label: 'Warm-up tip', value: 'Basin mornings can be brisk; perform thorough dryland warm-ups before entering the water.' },
      ],
    },
  },
  'hoc-boi-dien-bien/thanh-nua': {
    vi: {
      advice:
        'Xã Thanh Nưa (hợp nhất Hua Thanh, Thanh Luông, Thanh Hưng, Thanh Chăn, Thanh Nưa, 176.97 km²) sở hữu ngay cụm Bể bơi Khoáng Nóng Thiên Nhiên Thanh Luông & U Va với nguồn nước ấm tự nhiên quanh năm.',
      notes: [
        { label: 'Lợi thế khoáng nóng', value: 'Bể bơi Khoáng Nóng Thiên Nhiên Thanh Luông (chỉ cách trung tâm Điện Biên Phủ 4 km) giúp trẻ em và người cao tuổi vận động nước ấm rất dễ chịu.' },
        { label: 'Cân bằng cường độ tập', value: 'Nước khoáng ấm tốt cho làm quen nước, nhưng không nên ngâm quá lâu một lượt khi dạy kèm kỹ thuật.' },
        { label: 'Tiếp cận đường bằng phẳng', value: 'Cánh đồng Mường Thanh đường đi từ Thanh Hưng – Thanh Chăn sang Thanh Luông khá bằng phẳng, dễ đưa đón.' },
      ],
    },
    en: {
      advice:
        'Thanh Nua Commune (176.97 sq km uniting Hua Thanh, Thanh Luong, Thanh Hung, Thanh Chan, and Thanh Nua) directly hosts the Thanh Luong & U Va Natural Hot Spring Pools.',
      notes: [
        { label: 'Natural warm water', value: 'Thanh Luong Hot Spring Pool (4 km from central Dien Bien Phu) stays comfortably warm for children and seniors.' },
        { label: 'Session pacing', value: 'Keep active lesson segments concise in warm mineral water and hydrate regularly.' },
        { label: 'Flat basin roads', value: 'Access from Thanh Hung and Thanh Chan across the Muong Thanh plain is flat and convenient.' },
      ],
    },
  },
  'hoc-boi-dien-bien/thanh-yen': {
    vi: {
      advice:
        'Xã Thanh Yên (hợp nhất Noong Luống, Pa Thơm, Thanh Yên, 130.1 km²) là vùng đất gắn với Khu Bể Bơi Khoáng Nóng Thanh Luông & U Va tại Noong Luống.',
      notes: [
        { label: 'Khoáng nóng U Va tại chỗ', value: 'Khu vực Noong Luống có nguồn nước khoáng nóng tự nhiên phù hợp cho gia đình đưa trẻ đi làm quen nước ấm.' },
        { label: 'Kiểm tra phân khu bơi', value: 'Hỏi trước nhân viên khu du lịch khu vực nước có làn thoải mái để tập bơi tách biệt khu tắm ngâm.' },
        { label: 'Đặt lịch ngày thường', value: 'Cuối tuần khách tham quan U Va thường đông; đi ngày thường hoặc sáng sớm dễ tập hơn.' },
      ],
    },
    en: {
      advice:
        'Thanh Yen Commune (130.1 sq km merging Noong Luong, Pa Thom, and Thanh Yen) hosts the Noong Luong / U Va sector of the Thanh Luong & U Va Hot Spring Pools.',
      notes: [
        { label: 'Local mineral pool', value: 'The Noong Luong – U Va thermal complex gives local families year-round warm water close to home.' },
        { label: 'Lap-space check', value: 'Verify which pool section has clear open water for basic strokes away from soaking bathers.' },
        { label: 'Best days to go', value: 'Weekday mornings are far quieter than busy tourist weekends.' },
      ],
    },
  },
  'hoc-boi-lai-chau/muong-than': {
    vi: {
      advice:
        'Xã Mường Than (hợp nhất Phúc Than, Mường Mít, 154.08 km²) nằm ở vùng thung lũng Than Uyên; danh mục khu vực tham chiếu Hồ bơi Khách sạn Mường Thanh Grand Lai Châu tại trung tâm tỉnh.',
      notes: [
        { label: 'Tham chiếu cấp tỉnh', value: 'Hồ bơi KS Mường Thanh Grand Lai Châu (004 Hoàng Văn Thái) có diện tích gần 500m², phù hợp khi kết hợp lên trung tâm thành phố.' },
        { label: 'Lưu ý quãng đường QL32', value: 'Do di chuyển qua trục Quốc lộ 32 khá xa, phụ huynh tại Mường Than nên kiểm tra thêm các bể dân sinh mùa hè tại khu vực Than Uyên.' },
        { label: 'Phòng đuối nước suối Nậm Mu', value: 'Khu vực có nhiều khe suối và hồ thủy lợi; tuyệt đối nhắc trẻ không tắm sông suối khi chưa thành thạo kỹ năng sinh tồn.' },
      ],
    },
    en: {
      advice:
        'Muong Than Commune (154.08 sq km uniting Phuc Than and Muong Mit) lies in the Than Uyen valley, linking to provincial reference facilities such as Muong Thanh Grand Lai Chau.',
      notes: [
        { label: 'Provincial reference', value: 'Muong Thanh Grand Lai Chau (500 sq m outdoor pool) is the main listed complex in the provincial capital.' },
        { label: 'Distance factor', value: 'Given the highway distance along QL32, also check seasonal local pools inside neighboring Than Uyen first.' },
        { label: 'Stream safety', value: 'Emphasize survival floating and strict bans on unsupervised river or stream swimming near Nam Mu.' },
      ],
    },
  },
  'hoc-boi-lai-chau/tan-phong': {
    vi: {
      advice:
        'Phường Tân Phong (hợp nhất Tân Phong, Đông Phong, San Thàng, Nùng Nàng, Bản Giang, 106.77 km²) là trung tâm TP. Lai Châu, nơi đặt Bể bơi Trung tâm Huấn luyện & Thi đấu TDTT Lai Châu trên đường 30 Tháng 4.',
      notes: [
        { label: 'Bể đường 30 Tháng 4', value: 'Trung tâm HL&TĐ TDTT Lai Châu (Đông Phong cũ) là điểm tổ chức lớp phổ cập bơi hè chính cho học sinh nội thị.' },
        { label: 'Lựa chọn gần bên', value: 'Ngoài bể TDTT, cư dân Tân Phong cũng rất gần khu bể KS Mường Thanh Grand bên Đoàn Kết.' },
        { label: 'Mùa học thuận lợi', value: 'Tháng 5–8 nắng ấm rất phù hợp học viên ở các bản San Thàng, Bản Giang ra trung tâm tập bơi.' },
      ],
    },
    en: {
      advice:
        'Tan Phong Ward (106.77 sq km uniting Tan Phong, Dong Phong, San Thang, Nung Nang, and Ban Giang) forms central Lai Chau City and hosts the Provincial Sports Training Center Pool on 30 Thang 4 Street.',
      notes: [
        { label: 'In-ward sports hub', value: 'Lai Chau Sports Training Center in former Dong Phong handles most seasonal school swim-safety courses.' },
        { label: 'Nearby alternative', value: 'Muong Thanh Grand Pool in neighboring Doan Ket is also within a short urban ride.' },
        { label: 'Optimal months', value: 'May through August offer the warmest midday and afternoon conditions for outdoor highland swimming.' },
      ],
    },
  },
  'hoc-boi-lai-chau/than-uyen': {
    vi: {
      advice:
        'Xã Than Uyên (hợp nhất thị trấn Than Uyên, Mường Than, Hua Nà, Mường Cang, 132.09 km²) sử dụng danh mục tham chiếu toàn tỉnh là Hồ bơi Khách sạn Mường Thanh Grand Lai Châu.',
      notes: [
        { label: 'Điểm chuẩn trong danh mục', value: 'Hồ bơi KS Mường Thanh Grand tại phường Đoàn Kết (TP. Lai Châu) được lọc tuần hoàn sạch cho các chuyến lên tỉnh.' },
        { label: 'Tìm kiếm tại chỗ mùa hè', value: 'Với nhu cầu học hàng ngày của học sinh Mường Cang – Hua Nà, phụ huynh nên hỏi thêm hồ bơi tư nhân hoặc trường học ngay thị trấn Than Uyên cũ.' },
        { label: 'Giữ ấm vùng cao', value: 'Chỉ nên cho trẻ xuống bể ngoài trời vào khung giờ trời nắng ráo, không có gió lạnh.' },
      ],
    },
    en: {
      advice:
        'Than Uyen Commune (132.09 sq km combining former Than Uyen Town, Muong Than, Hua Na, and Muong Cang) carries the provincial listing for Muong Thanh Grand Lai Chau Pool.',
      notes: [
        { label: 'Listed standard venue', value: 'Muong Thanh Grand Lai Chau offers clean filtered outdoor swimming when visiting the provincial capital.' },
        { label: 'Daily convenience', value: 'For regular weekday youth classes, check local seasonal pools inside former Than Uyen Town first.' },
        { label: 'Weather check', value: 'Limit outdoor lessons to sunny, low-wind afternoons in this highland valley.' },
      ],
    },
  },
  'hoc-boi-son-la/mai-son': {
    vi: {
      advice:
        'Xã Mai Sơn (hợp nhất thị trấn Hát Lót, Hát Lót và Cò Nòi, 164.4 km²) sở hữu ngay hai điểm học bơi tại trung tâm Hát Lót: Bể bơi 4 Mùa Thị Trấn Hát Lót (có mái che) và Bể bơi Trung tâm VHTT Huyện Mai Sơn.',
      notes: [
        { label: 'Bể 4 mùa mái che', value: 'Bể bơi 4 Mùa Thị Trấn Hát Lót giúp học sinh học đều đặn cả vào mùa thu – đông hoặc ngày mưa gió.' },
        { label: 'Bể công lập Khu 2', value: 'Bể bơi Trung tâm VHTT Mai Sơn phù hợp các đợt phổ cập bơi hè và giải học sinh.' },
        { label: 'Trục Quốc lộ 6', value: 'Học viên từ Cò Nòi lên Hát Lót theo Quốc lộ 6 mất khoảng 10–15 phút, rất thuận tiện đưa đón.' },
      ],
    },
    en: {
      advice:
        'Mai Son Commune (164.4 sq km uniting Hat Lot Town, Hat Lot, and Co Noi) hosts two convenient venues right in Hat Lot: Hat Lot Four-Season Pool and Mai Son Culture & Sports Center Pool.',
      notes: [
        { label: 'Sheltered all-season choice', value: 'Hat Lot Four-Season Pool features a solid roof and heated water for uninterrupted training.' },
        { label: 'Public summer hub', value: 'Mai Son Sports Center Pool in Area 2 handles school-holiday swim-safety cohorts.' },
        { label: 'Highway 6 commute', value: 'Families coming from Co Noi reach Hat Lot cleanly along National Highway 6.' },
      ],
    },
  },
  'hoc-boi-son-la/thao-nguyen': {
    vi: {
      advice:
        'Phường Thảo Nguyên (hợp nhất Cờ Đỏ và Thảo Nguyên, 53.09 km²) trên cao nguyên Mộc Châu sở hữu trực tiếp cụm Bể bơi Bốn Mùa Thảo Nguyên Resort tại tiểu khu Tây Tiến – Khí Tượng.',
      notes: [
        { label: 'Bể nước ấm cao nguyên', value: 'Thảo Nguyên Resort Mộc Châu trang bị gia nhiệt nước ấm trong nhà, khắc phục hoàn toàn cái lạnh sương mù Mộc Châu.' },
        { label: 'Xác nhận vé khách ngoài', value: 'Gọi trước quầy lễ tân resort hỏi giờ bán vé bơi cho cư dân địa phương không lưu trú, nhất là dịp cuối tuần lễ hội.' },
        { label: 'Giữ nhiệt sau bơi', value: 'Chuẩn bị áo khoác dày và khăn khô ngay khi bước ra khỏi nhà bể.' },
      ],
    },
    en: {
      advice:
        'Thao Nguyen Ward (53.09 sq km combining Co Do and Thao Nguyen) on the Moc Chau plateau directly hosts Thao Nguyen Resort’s Four-Season Heated Pool.',
      notes: [
        { label: 'Plateau heated water', value: 'Indoor heating at Thao Nguyen Resort overcomes Moc Chau’s cool misty climate year-round.' },
        { label: 'Day-pass check', value: 'Verify external visitor pricing and hours with the resort reception, especially during peak tourist weekends.' },
        { label: 'Warm outerwear', value: 'Bring a warm coat for stepping back out into plateau evening air.' },
      ],
    },
  },
  'hoc-boi-thai-nguyen/gia-sang': {
    vi: {
      advice:
        'Phường Gia Sàng (hợp nhất Hương Sơn, Đồng Liên, Gia Sàng, Cam Giá, 25.47 km²) ở phía Nam TP. Thái Nguyên có điểm tập ngay trong phường là Bể bơi Olympia Gia Sàng tại 116 đường Bắc Nam.',
      notes: [
        { label: 'Điểm học tại chỗ', value: 'Bể bơi Olympia Gia Sàng (116 đường Bắc Nam) có nhiều làn người lớn và khu an toàn cho trẻ nhỏ.' },
        { label: 'Tiện cho các phường cũ', value: 'Học sinh từ Cam Giá, Hương Sơn qua cầu hoặc dọc Quốc lộ 37 về đường Bắc Nam rất gần.' },
        { label: 'Chống nắng giờ chiều', value: 'Hồ ngoài trời thoáng nên mang theo kem chống nắng hoặc tập sau 16:30.' },
      ],
    },
    en: {
      advice:
        'Gia Sang Ward (25.47 sq km uniting Huong Son, Dong Lien, Gia Sang, and Cam Gia) in southern Thai Nguyen City features Olympia Gia Sang Pool right at 116 Bac Nam Street.',
      notes: [
        { label: 'In-ward facility', value: 'Olympia Gia Sang Pool (116 Bac Nam) provides multiple adult lap lanes alongside a shallow youth area.' },
        { label: 'Quick neighborhood links', value: 'Families from Cam Gia and Huong Son connect swiftly via Bac Nam Avenue.' },
        { label: 'Sun protection', value: 'For outdoor afternoon lessons, schedule after 16:30 or bring UV-protective swimwear.' },
      ],
    },
  },
  'hoc-boi-thai-nguyen/van-xuan': {
    vi: {
      advice:
        'Phường Vạn Xuân (hợp nhất Nam Tiến, Đồng Tiến, Tân Hương, Tiên Phong, 40.2 km²) thuộc đô thị Phổ Yên, nơi đặt Bể bơi Hoàng Hải Phổ Yên trên đường 47M (TDP Hoàng Thanh, Đồng Tiến cũ).',
      notes: [
        { label: 'Điểm bơi Đồng Tiến', value: 'Bể bơi Hoàng Hải Phổ Yên (đường 47M) thuận tiện cho con em công nhân KCN Samsung và cư dân Nam Tiến – Tân Hương.' },
        { label: 'Lớp cơ bản đến nâng cao', value: 'Thường mở khóa học bơi vào buổi chiều tối sau giờ làm và sáng cuối tuần.' },
        { label: 'Gần nút giao cao tốc', value: 'Khu vực nhiều xe đưa đón công nhân giờ giao ca; chú ý an toàn khi chở trẻ bằng xe máy.' },
      ],
    },
    en: {
      advice:
        'Van Xuan Ward (40.2 sq km uniting Nam Tien, Dong Tien, Tan Huong, and Tien Phong in Pho Yen) hosts Hoang Hai Pool along Road 47M in former Dong Tien.',
      notes: [
        { label: 'Local venue', value: 'Hoang Hai Pho Yen Pool on Road 47M serves Samsung industrial park workers’ families and neighboring wards.' },
        { label: 'Course options', value: 'Evening and weekend beginner-to-intermediate classes fit shift-work schedules.' },
        { label: 'Shift-change traffic', value: 'Watch for commuter buses around industrial junctions during 17:00–18:30.' },
      ],
    },
  },
  'hoc-boi-lang-son/chi-lang': {
    vi: {
      advice:
        'Xã Chi Lăng (hợp nhất xã Chi Lăng, thị trấn Chi Lăng và Đồng Mỏ, 80.21 km²) nằm dọc trục Quốc lộ 1A nối về TP. Lạng Sơn; điểm bơi bốn mùa tham chiếu cấp tỉnh là Bể bơi Bốn Mùa Vincom Lạng Sơn.',
      notes: [
        { label: 'Bể bốn mùa trung tâm tỉnh', value: 'Vincom Plaza Lạng Sơn (Tầng 5, số 2 Trần Hưng Đạo) duy trì nước ấm tự động quanh năm.' },
        { label: 'Hành trình qua Quốc lộ 1A', value: 'Từ Đồng Mỏ đi ô tô hoặc tàu/xe lên TP. Lạng Sơn mất khoảng 35–45 phút; nên kết hợp học vào cuối tuần.' },
        { label: 'An toàn sông Thương', value: 'Vùng Chi Lăng nhiều nhánh suối đầu nguồn sông Thương, cần nhắc trẻ không tự ý lội suối mùa mưa.' },
      ],
    },
    en: {
      advice:
        'Chi Lang Commune (80.21 sq km uniting Chi Lang and Dong Mo along National Highway 1A) looks north to provincial indoor heated swimming at Vincom Plaza Lang Son.',
      notes: [
        { label: 'Provincial heated hub', value: 'Vincom Lang Son Four-Season Pool (5th floor, 2 Tran Hung Dao) stays heated year-round.' },
        { label: 'Highway 1A trip', value: 'From Dong Mo, weekend sessions in Lang Son City make the 35–45 minute drive worthwhile.' },
        { label: 'Stream caution', value: 'Remind children around upper Thuong River tributaries never to wade unsupervised after heavy rain.' },
      ],
    },
  },
  'hoc-boi-lang-son/hoa-tham': {
    vi: {
      advice:
        'Xã Hoa Thám (hợp nhất Hưng Đạo và Hoa Thám, 151.78 km²) thuộc vùng núi Bình Gia cũ; danh mục tham chiếu toàn tỉnh dẫn về cụm Bể bơi Bốn Mùa Vincom Lạng Sơn.',
      notes: [
        { label: 'Bể bốn mùa tham chiếu', value: 'Bể bơi Bốn Mùa Vincom Plaza Lạng Sơn là điểm nước ấm chuẩn trong tỉnh khi di chuyển về trung tâm.' },
        { label: 'Khoảng cách vùng núi', value: 'Địa bàn rộng 151.78 km² cách xa thành phố; phụ huynh có thể kiểm tra thêm hoạt động bể di động/phổ cập hè tại trung tâm Bình Gia cũ.' },
        { label: 'Phòng đuối nước vùng cao', value: 'Lũ quét khe suối mùa hè diễn biến nhanh, ưu tiên trang bị áo phao và kỹ năng bám phao cứu sinh.' },
      ],
    },
    en: {
      advice:
        'Hoa Tham Commune (151.78 sq km uniting Hung Dao and Hoa Tham in former Binh Gia) references Vincom Plaza Lang Son as the province’s flagship four-season indoor pool.',
      notes: [
        { label: 'Provincial indoor hub', value: 'Vincom Plaza Lang Son offers reliable heated water whenever visiting the provincial capital.' },
        { label: 'Highland logistics', value: 'Because the commune lies deep in the hills, check seasonal portable pools in nearby Binh Gia Town for weekday practice.' },
        { label: 'Flash-stream safety', value: 'Teach youth never to cross swollen mountain streams during summer storms.' },
      ],
    },
  },
  'hoc-boi-lang-son/luong-van-tri': {
    vi: {
      advice:
        'Phường Lương Văn Tri (hợp nhất phường Chi Lăng và xã Quảng Lạc, 31.76 km²) thuộc lõi TP. Lạng Sơn, nơi đặt trực tiếp Bể bơi Bốn Mùa Vincom Lạng Sơn tại Số 2 Trần Hưng Đạo.',
      notes: [
        { label: 'Bể ngay trung tâm phường', value: 'Bể bơi Bốn Mùa Vincom Plaza (tầng 5) thuận tiện đi lại trong ngày từ cả khu Chi Lăng và Quảng Lạc.' },
        { label: 'Giờ mở cửa dài', value: 'Giờ mở tham khảo từ 05:30 đến 21:30 giúp người đi làm và học sinh linh hoạt chọn ca sáng hoặc tối.' },
        { label: 'Chuẩn bị vật dụng', value: 'Nhớ mang mũ bơi theo quy định của bể bốn mùa trong trung tâm thương mại.' },
      ],
    },
    en: {
      advice:
        'Luong Van Tri Ward (31.76 sq km uniting former Chi Lang Ward and Quang Lac) forms central Lang Son City and directly hosts Vincom Lang Son Four-Season Pool at 2 Tran Hung Dao.',
      notes: [
        { label: 'In-ward convenience', value: 'Located right on the 5th floor of Vincom Plaza, accessible in minutes from Chi Lang and Quang Lac.' },
        { label: 'Extended daily hours', value: 'Reference hours (05:30–21:30) accommodate both early-bird lap swimmers and after-school lessons.' },
        { label: 'Dress code', value: 'Bring a swim cap and clean swimwear as required by the indoor mall facility.' },
      ],
    },
  },
  'hoc-boi-lang-son/that-khe': {
    vi: {
      advice:
        'Xã Thất Khê (hợp nhất Chi Lăng – Tràng Định, Chí Minh và thị trấn Thất Khê, 100.52 km²) nằm ở phía Bắc Lạng Sơn dọc Quốc lộ 4A; danh mục cấp tỉnh tham chiếu Bể bơi Bốn Mùa Vincom Lạng Sơn.',
      notes: [
        { label: 'Tham chiếu bốn mùa tỉnh', value: 'Khi lên TP. Lạng Sơn, Bể bơi Bốn Mùa Vincom Plaza là điểm tập nước ấm thuận tiện nhất.' },
        { label: 'Học hè tại địa phương', value: 'Với nhu cầu thường xuyên hàng tuần ở Thất Khê, phụ huynh cần theo dõi các lớp phổ cập hè hoặc bể di động tại trung tâm Tràng Định cũ.' },
        { label: 'Cảnh giác sông Kỳ Cùng', value: 'Khu vực hạ lưu sông Kỳ Cùng qua Thất Khê chảy xiết mùa mưa; tuyệt đối tránh bơi tự phát ngoài sông.' },
      ],
    },
    en: {
      advice:
        'That Khe Commune (100.52 sq km combining Chi Lang, Chi Minh, and former That Khe Town in Trang Dinh) looks south along QL4A to Lang Son’s provincial listing at Vincom Plaza.',
      notes: [
        { label: 'Provincial indoor pool', value: 'Vincom Plaza Lang Son serves as the province’s premier heated indoor option during city visits.' },
        { label: 'Local summer option', value: 'For regular weekday lessons in That Khe, monitor school-hosted portable pool programs in summer.' },
        { label: 'Ky Cung River caution', value: 'Strong wet-season currents along the Ky Cung River demand strict avoidance of open-river bathing.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/an-sinh': {
    vi: {
      advice:
        'Phường An Sinh (hợp nhất Bình Dương, An Sinh, Việt Dân, Đức Chính, 106.42 km²) nằm tại vùng Đông Triều, sở hữu ngay Bể bơi Trung tâm Thể thao Thị xã Đông Triều tại khu Đức Chính.',
      notes: [
        { label: 'Bể ngay khu Đức Chính', value: 'Trung tâm Thể thao Đông Triều thuận tiện cho học sinh từ Bình Dương, Việt Dân đến tập luyện.' },
        { label: 'Lớp phổ cập hè', value: 'Phù hợp đăng ký khóa bơi ếch và phòng chống đuối nước cho trẻ từ 6 tuổi.' },
        { label: 'Chủ động di chuyển', value: 'Địa bàn kéo lên vùng đồi An Sinh khá rộng (106 km²); nên kết hợp đi vào khung sáng sớm hoặc cuối chiều.' },
      ],
    },
    en: {
      advice:
        'An Sinh Ward (106.42 sq km uniting Binh Duong, An Sinh, Viet Dan, and Duc Chinh) in Dong Trieu directly hosts Dong Trieu Sports Center Pool in former Duc Chinh.',
      notes: [
        { label: 'In-ward sports pool', value: 'Dong Trieu Sports Center Pool in Duc Chinh serves students from Binh Duong and Viet Dan.' },
        { label: 'Youth swim classes', value: 'Well suited for beginner breaststroke and water-safety courses for ages 6+.' },
        { label: 'Rural reach', value: 'Allow extra travel time from northern hillside neighborhoods across the 106 sq km ward.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/bai-chay': {
    vi: {
      advice:
        'Phường Bãi Cháy (hợp nhất Hùng Thắng và Bãi Cháy, 25.39 km²) có điểm bơi nổi bật trên cao là Bể bơi Central Luxury Hạ Long tại tầng 22 Khách sạn Central Luxury (đường Hoàng Quốc Việt, Hùng Thắng).',
      notes: [
        { label: 'Bể tầng 22 Hùng Thắng', value: 'Central Luxury Hạ Long mang lại tầm nhìn thoáng ra vịnh, tiện cho cư dân và người đi làm khu Bãi Cháy – Hùng Thắng.' },
        { label: 'Kiểm tra vé khách ngoài', value: 'Liên hệ trước quầy lễ tân khách sạn về điều kiện mua vé bơi ngày và quy định an toàn cho trẻ nhỏ trên tầng cao.' },
        { label: 'Tránh mùa gió lạnh', value: 'Nếu tập cho trẻ vào mùa đông biển Quảng Ninh, nên hỏi rõ tình trạng gia nhiệt nước trước khi tới.' },
      ],
    },
    en: {
      advice:
        'Bai Chay Ward (25.39 sq km uniting Hung Thang and Bai Chay) features Central Luxury Ha Long Pool on the 22nd floor along Hoang Quoc Viet Boulevard.',
      notes: [
        { label: 'Skyline pool', value: 'Central Luxury’s 22nd-floor pool serves Hung Thang and Bai Chay residents seeking scenic lap space.' },
        { label: 'Visitor check', value: 'Confirm day-pass access for non-hotel guests and child height rules at the front desk.' },
        { label: 'Coastal wind note', value: 'Verify water heating availability during chilly winter months along Ha Long Bay.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/dong-trieu': {
    vi: {
      advice:
        'Phường Đông Triều (hợp nhất Thủy An, Hưng Đạo, Hồng Phong, Nguyễn Huệ, Đức Chính, 40.42 km²) nằm dọc trục Quốc lộ 18 và tiếp giáp sát Bể bơi Trung tâm Thể thao Thị xã Đông Triều.',
      notes: [
        { label: 'Tiếp cận nhanh', value: 'Học viên từ Hưng Đạo, Hồng Phong, Nguyễn Huệ di chuyển theo Quốc lộ 18 tới khu Đức Chính chỉ mất vài phút.' },
        { label: 'Tập luyện phong trào', value: 'Phù hợp cho học sinh tập 2–3 buổi/tuần sau giờ tan học vào mùa xuân – hè.' },
        { label: 'An toàn nút giao QL18', value: 'Quốc lộ 18 nhiều xe container liên tỉnh; chú ý quan sát kỹ khi đưa đón trẻ nhỏ.' },
      ],
    },
    en: {
      advice:
        'Dong Trieu Ward (40.42 sq km uniting Thuy An, Hung Dao, Hong Phong, Nguyen Hue, and Duc Chinh) borders Dong Trieu Sports Center Pool along National Highway 18.',
      notes: [
        { label: 'Quick highway access', value: 'Students from Hung Dao, Hong Phong, and Nguyen Hue reach the Duc Chinh hub in minutes.' },
        { label: 'After-school training', value: 'Well suited for 2–3 weekly afternoon sessions during spring and summer.' },
        { label: 'QL18 road safety', value: 'Exercise caution at Highway 18 intersections heavy with container trucks.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/hong-gai': {
    vi: {
      advice:
        'Phường Hồng Gai (hợp nhất Bạch Đằng, Trần Hưng Đạo, Hồng Gai) là trung tâm Hạ Long với điểm bơi bốn mùa nổi bật ngay bên biển là Bể bơi Bốn Mùa iFit Sapphire Hạ Long (Số 1 Bến Đoan).',
      notes: [
        { label: 'Bể 4 mùa Bến Đoan', value: 'Nằm tại Tầng 2 Tòa The Sapphire Residence (1 Bến Đoan), rất tiện cho dân văn phòng và cư dân khu Bạch Đằng – Hồng Gai.' },
        { label: 'Lớp kèm quanh năm', value: 'Nước ấm trong nhà giúp trẻ em duy trì tiến độ học ngay cả khi Hạ Long có gió mùa lạnh.' },
        { label: 'Gửi xe tòa nhà', value: 'Kiểm tra trước quầy iFit quy định vé khách ngoài và lối gửi xe tại tầng hầm chung cư.' },
      ],
    },
    en: {
      advice:
        'Hong Gai Ward (uniting Bach Dang, Tran Hung Dao, and Hong Gai) in downtown Ha Long features iFit Sapphire Four-Season Pool right at 1 Ben Doan.',
      notes: [
        { label: 'Waterfront indoor hub', value: 'Situated on the 2nd floor of The Sapphire Residence (1 Ben Doan), convenient across central Ha Long.' },
        { label: 'Year-round heated lanes', value: 'Indoor heating keeps children training steadily despite winter bay winds.' },
        { label: 'Guest check-in', value: 'Confirm day passes, coaching policies, and basement parking instructions at the iFit desk.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/mong-cai-1': {
    vi: {
      advice:
        'Phường Móng Cái 1 (hợp nhất Trần Phú, Hải Hòa, Bình Ngọc, Trà Cổ, Hải Xuân, 82.47 km²) thuộc vùng biên giới – biển Trà Cổ; trong danh mục cấp tỉnh có Bể bơi Trung tâm Thể thao Than Cẩm Phả.',
      notes: [
        { label: 'Tham chiếu danh mục tỉnh', value: 'Bể bơi Trung tâm Thể thao Than Cẩm Phả được liệt kê làm chuẩn đối chiếu kỹ thuật cho dải miền Đông Quảng Ninh.' },
        { label: 'Thực tế khoảng cách', value: 'Móng Cái cách Cẩm Phả hơn 130 km theo cao tốc; cư dân nên ưu tiên các bể khách sạn hoặc hồ bơi mở theo mùa ngay tại trung tâm Trần Phú – Trà Cổ.' },
        { label: 'An toàn bãi biển Trà Cổ', value: 'Dạy trẻ nhận biết dòng chảy xa bờ và tuyệt đối tuân thủ cờ báo khu vực tắm an toàn.' },
      ],
    },
    en: {
      advice:
        'Mong Cai 1 Ward (82.47 sq km uniting Tran Phu, Hai Hoa, Binh Ngoc, Tra Co, and Hai Xuan) lies on the northeastern coast; the provincial catalog lists Than Cam Pha Sports Pool as the eastern-corridor reference.',
      notes: [
        { label: 'Provincial reference', value: 'Than Cam Pha Sports Pool represents the eastern-corridor athletic benchmark in the catalog.' },
        { label: 'Local practicality', value: 'Since Cam Pha is over 130 km west, prioritize local hotel or seasonal pools right inside central Mong Cai for weekly practice.' },
        { label: 'Tra Co beach safety', value: 'Teach youth about rip currents and strictly swim inside lifeguard-flagged zones.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/quang-yen': {
    vi: {
      advice:
        'Phường Quảng Yên (hợp nhất Yên Giang, Quảng Yên, Tiền An, 20.69 km²) sở hữu ngay Bể bơi Trung tâm TDTT Thị xã Quảng Yên trên đường Ngô Quyền.',
      notes: [
        { label: 'Bể đường Ngô Quyền', value: 'Bể bơi Trung tâm TDTT Quảng Yên phục vụ trực tiếp học sinh quanh Yên Giang, Tiền An.' },
        { label: 'Khóa bơi sinh tồn', value: 'Khu vực cửa sông Bạch Đằng nhiều nhánh sông rạch; cần ưu tiên khóa học bơi cơ bản trước mỗi kỳ nghỉ hè.' },
        { label: 'Khung giờ thoáng', value: 'Sáng sớm 06:00–07:30 và cuối chiều là hai khung giờ dễ chịu nhất để tập.' },
      ],
    },
    en: {
      advice:
        'Quang Yen Ward (20.69 sq km uniting Yen Giang, Quang Yen, and Tien An) directly hosts Quang Yen Town Sports Center Pool on Ngo Quyen Street.',
      notes: [
        { label: 'Central town pool', value: 'Quang Yen Sports Center Pool on Ngo Quyen serves Yen Giang and Tien An neighborhoods cleanly.' },
        { label: 'Estuary water safety', value: 'With Bach Dang river channels nearby, summer survival swimming is essential for local youth.' },
        { label: 'Best training hours', value: 'Early mornings (06:00–07:30) and late afternoons offer comfortable sun conditions.' },
      ],
    },
  },
  'hoc-boi-quang-ninh/vang-danh': {
    vi: {
      advice:
        'Phường Vàng Danh (hợp nhất Bắc Sơn, Nam Khê, Vàng Danh, Trưng Vương, 93.77 km²) thuộc vùng Uông Bí, nơi có Khu sinh thái Bể bơi Suối Ngọc Uông Bí tại khu Nam Khê.',
      notes: [
        { label: 'Điểm bơi Nam Khê', value: 'Khu sinh thái Bể bơi Suối Ngọc Uông Bí nằm ngay cửa ngõ Nam Khê gần Quốc lộ 18, thuận tiện cho cả Trưng Vương – Bắc Sơn.' },
        { label: 'Môi trường thoáng mát', value: 'Kết hợp bơi rèn thể lực trong không gian xanh mát chân núi, phù hợp gia đình cuối tuần.' },
        { label: 'Di chuyển khu mỏ', value: 'Học viên từ trung tâm Vàng Danh xuống Nam Khê tránh khung giờ xe chở vật liệu lưu thông dày trên đường tỉnh.' },
      ],
    },
    en: {
      advice:
        'Vang Danh Ward (93.77 sq km uniting Bac Son, Nam Khe, Vang Danh, and Trung Vuong) in Uong Bi hosts Suoi Ngoc Uong Bi Eco Pool right in Nam Khe.',
      notes: [
        { label: 'Nam Khe eco pool', value: 'Suoi Ngoc Uong Bi Eco Pool near QL18 serves Nam Khe, Trung Vuong, and Bac Son families easily.' },
        { label: 'Green setting', value: 'Its foothill natural surroundings make weekend family swim sessions refreshing.' },
        { label: 'Road caution', value: 'Allow steady travel margins on mining-corridor roads descending from upper Vang Danh.' },
      ],
    },
  },
  'hoc-boi-phu-tho/nong-trang': {
    vi: {
      advice:
        'Phường Nông Trang (hợp nhất Minh Phương, Nông Trang, Thụy Vân, 15.89 km²) là khu đô thị phát triển tại TP. Việt Trì, sở hữu Bể bơi Bốn Mùa Minh Phương ngay tại Hồ sinh thái KĐT Minh Phương.',
      notes: [
        { label: 'Bể bốn mùa Minh Phương', value: 'Trang bị gia nhiệt nước ấm quanh năm và lọc điện phân an toàn cho da trẻ nhỏ, tích hợp thêm Gym – Yoga.' },
        { label: 'Tiện ích cho gia đình', value: 'Học sinh từ Nông Trang và Thụy Vân di chuyển chỉ mất 5–10 phút.' },
        { label: 'Giữ ấm mùa gió', value: 'Khu vực gần hồ sinh thái chiều tối có gió mát; chuẩn bị khăn choàng cho trẻ nhỏ sau khi lên bờ.' },
      ],
    },
    en: {
      advice:
        'Nong Trang Ward (15.89 sq km uniting Minh Phuong, Nong Trang, and Thuy Van) in Viet Tri directly hosts Minh Phuong Four-Season Pool beside the Minh Phuong Eco-Lake.',
      notes: [
        { label: 'Heated local hub', value: 'Minh Phuong Four-Season Pool uses automated water heating and gentle electrolysis filtration.' },
        { label: 'Quick commute', value: 'Families across Nong Trang and Thuy Van can reach the complex within 5–10 minutes.' },
        { label: 'Evening breeze', value: 'Pack a warm robe for children exiting into lakeside evening air.' },
      ],
    },
  },
  'hoc-boi-phu-tho/phu-tho': {
    vi: {
      advice:
        'Phường Phú Thọ (hợp nhất Hùng Vương, Văn Lung, Hà Lộc, 23.14 km²) kết nối xuôi theo Quốc lộ 2 về TP. Việt Trì, tiếp cận cụm Bể bơi Bốn Mùa Minh Phương, Bể bơi Việt Trì (Thọ Sơn) và Happy Land Việt Trì.',
      notes: [
        { label: 'Trục kết nối QL2', value: 'Di chuyển theo Quốc lộ 2 khoảng 20–25 phút vào trung tâm Việt Trì (Hùng Vương – Minh Phương) khá thuận lợi.' },
        { label: 'Chọn bể theo mùa', value: 'Mùa hè có thể chọn khu bể Việt Trì hoặc Happy Land; mùa thu đông ưu tiên bể bốn mùa Minh Phương.' },
        { label: 'Gom lịch cuối tuần', value: 'Với học viên đi xa từ thị xã Phú Thọ cũ, lịch 2 buổi cuối tuần giúp duy trì kỹ năng ổn định.' },
      ],
    },
    en: {
      advice:
        'Phu Tho Ward (23.14 sq km uniting former Hung Vuong, Van Lung, and Ha Loc) connects southeast along National Highway 2 to Viet Tri’s main listed swim venues.',
      notes: [
        { label: 'Highway 2 route', value: 'Minh Phuong Four-Season, Viet Tri Sports Complex, and Happy Land lie 20–25 minutes away along QL2.' },
        { label: 'Seasonal split', value: 'Choose Happy Land or Viet Tri Complex in summer, and Minh Phuong for winter indoor heating.' },
        { label: 'Weekend rhythm', value: 'Back-to-back weekend sessions cut driving fatigue for families commuting from former Phu Tho Town.' },
      ],
    },
  },
  'hoc-boi-phu-tho/thanh-mieu': {
    vi: {
      advice:
        'Phường Thanh Miếu (hợp nhất Thọ Sơn, Tiên Cát, Bạch Hạc, Thanh Miếu, Sông Lô, 19.57 km²) nằm ngay ngã ba sông Hồng – sông Lô và sở hữu Bể bơi Việt Trì (Khu Liên hợp Thể thao Tỉnh) tại khu Thọ Sơn.',
      notes: [
        { label: 'Bể ngay trục Hùng Vương', value: 'Bể bơi Khu Liên hợp Thể thao Tỉnh (đường Hùng Vương, Thọ Sơn cũ) gồm cả khu trong nhà và khu nông ngoài trời.' },
        { label: 'Lưu ý lịch giải tỉnh', value: 'Kiểm tra trước lịch tổ chức giải bơi học sinh cấp tỉnh để không trùng ca bơi tự do.' },
        { label: 'An toàn ngã ba sông', value: 'Trẻ em quanh Bạch Hạc – Sông Lô cần trang bị vững kỹ năng nổi ngửa và không xuống sông tự phát.' },
      ],
    },
    en: {
      advice:
        'Thanh Mieu Ward (19.57 sq km combining Tho Son, Tien Cat, Bach Hac, Thanh Mieu, and Song Lo) lies at the river confluence and hosts the Provincial Sports Complex Pool on Hung Vuong Avenue.',
      notes: [
        { label: 'Provincial complex', value: 'Viet Tri Sports Complex (former Tho Son) provides both an indoor adult pool and a shallow outdoor youth zone.' },
        { label: 'Event schedule check', value: 'Check for provincial student swim meets before visiting for public lap sessions.' },
        { label: 'Confluence safety', value: 'Youth near Bach Hac and Song Lo need strong survival-floating skills and strict bans on river swimming.' },
      ],
    },
  },
  'hoc-boi-phu-tho/van-xuan': {
    vi: {
      advice:
        'Xã Vạn Xuân (hợp nhất Quang Húc, Lam Sơn, Vạn Xuân, 139.49 km²) ở vùng đồi trung du Tam Nông; danh mục tỉnh Phú Thọ mới tham chiếu cụm bể Vĩnh Yên như Hồ bơi Tỉnh Đội Vĩnh Phúc (đường Lam Sơn, Tích Sơn).',
      notes: [
        { label: 'Đặt đúng địa danh Lam Sơn', value: 'Hồ bơi Tỉnh Đội Vĩnh Phúc nằm trên đường Lam Sơn (TP. Vĩnh Yên cũ), khác với xã Lam Sơn – Tam Nông.' },
        { label: 'Hướng thực tế gần hơn', value: 'Cư dân Vạn Xuân – Tam Nông nếu học hàng ngày nên ưu tiên qua cầu Phong Châu sang TP. Việt Trì sẽ gần hơn rất nhiều so với đi Vĩnh Yên.' },
        { label: 'An toàn sông Thao – Đà', value: 'Vùng hợp lưu Tam Nông nhiều xoáy nước nguy hiểm, trẻ cần học bơi sớm tại bể có cứu hộ.' },
      ],
    },
    en: {
      advice:
        'Van Xuan Commune (139.49 sq km uniting Quang Huc, Lam Son, and Van Xuan in former Tam Nong) sits in the midland hills; while the merged provincial guide lists Vinh Yen’s Provincial Military Pool, Viet Tri lies much closer.',
      notes: [
        { label: 'Address distinction', value: 'Vinh Phuc Military Pool is on Lam Son Street in former Vinh Yen City, distinct from Lam Son commune in Tam Nong.' },
        { label: 'Shorter commute tip', value: 'For regular weekday lessons, crossing east toward Viet Tri’s pools is markedly closer than traveling to Vinh Yen.' },
        { label: 'River confluence care', value: 'Strong eddies near the Red – Da confluence require early pool-based safety training.' },
      ],
    },
  },
  'hoc-boi-phu-tho/vinh-phu': {
    vi: {
      advice:
        'Xã Vĩnh Phú (hợp nhất An Nhân, Vĩnh Thịnh, Ngũ Kiên, Vĩnh Phú, 34.6 km²) thuộc vùng Vĩnh Tường cũ giáp sông Hồng, kết nối nhanh theo Quốc lộ 2 lên cụm Bể bơi Bốn Mùa Fami Fitness và Hồ bơi Tỉnh Đội tại Vĩnh Yên.',
      notes: [
        { label: 'Lựa chọn tại Vĩnh Yên', value: 'Fami Fitness (32A Nguyễn Chí Thanh) khử khuẩn Ozone nước ấm quanh năm; Tỉnh Đội Vĩnh Phúc (đường Lam Sơn) có mái che thoáng.' },
        { label: 'Đi qua Quốc lộ 2', value: 'Từ khu Vĩnh Phú – Ngũ Kiên chạy thẳng QL2 về trung tâm Vĩnh Yên mất khoảng 20 phút.' },
        { label: 'Phòng đuối nước vùng bãi', value: 'Khu vực đê Vĩnh Thịnh – An Nhân sát sông Hồng nên ưu tiên phổ cập bơi trước mùa nước lên.' },
      ],
    },
    en: {
      advice:
        'Vinh Phu Commune (34.6 sq km merging An Nhan, Vinh Thinh, Ngu Kien, and Vinh Phu in former Vinh Tuong) connects northeast via Highway 2 to Fami Fitness Four-Season Pool and Vinh Phuc Military Pool in Vinh Yen.',
      notes: [
        { label: 'Two distinct choices', value: 'Fami Fitness (32A Nguyen Chi Thanh) uses year-round heated Ozone filtration; the Military Pool offers a budget-friendly roofed venue.' },
        { label: 'Direct QL2 link', value: 'Expect a straightforward ~20-minute ride northeast along National Highway 2 into Vinh Yen.' },
        { label: 'Floodplain safety', value: 'Prioritize youth swim-safety completion before summer river rises along the Vinh Thinh dike.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/que-vo': {
    vi: {
      advice:
        'Phường Quế Võ (hợp nhất Phố Mới, Bằng An, Việt Hùng, Quế Tân, 23.51 km²) có sẵn ngay Bể bơi Bốn Mùa Quế Võ tại Khu phố Mới phục vụ cư dân và người lao động KCN Quế Võ.',
      notes: [
        { label: 'Bể 4 mùa Phố Mới', value: 'Có hệ thống gia nhiệt nước ấm mùa đông giúp con em địa phương và nhân sự KCN học bơi quanh năm.' },
        { label: 'Khung giờ tan ca', value: 'Khoảng 17:30–19:30 đường Quốc lộ 18 qua KCN Quế Võ đông công nhân; chọn ca sáng cuối tuần sẽ thư thả hơn.' },
        { label: 'Gần trục QL18', value: 'Người học từ Việt Hùng, Quế Tân di chuyển xuôi QL18 vào Phố Mới rất nhanh.' },
      ],
    },
    en: {
      advice:
        'Que Vo Ward (23.51 sq km uniting Pho Moi, Bang An, Viet Hung, and Que Tan) directly hosts Que Vo Four-Season Pool in Pho Moi for local residents and industrial-park staff.',
      notes: [
        { label: 'On-site heated pool', value: 'Que Vo Four-Season Pool heats its indoor water in winter for uninterrupted year-round training.' },
        { label: 'Shift-hour traffic', value: 'QL18 past Que Vo Industrial Park crowds between 17:30 and 19:30; weekend mornings are calmer.' },
        { label: 'Easy access', value: 'Residents from Viet Hung and Que Tan connect straight into Pho Moi along Highway 18.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/thuan-thanh': {
    vi: {
      advice:
        'Phường Thuận Thành (hợp nhất Hồ, Song Hồ, Gia Đông, Đại Đồng Thành, 26.58 km²) là trung tâm Nam sông Đuống với Bể bơi Trung tâm Thể thao Thuận Thành ngay trên đường Âu Cơ.',
      notes: [
        { label: 'Bể đường Âu Cơ', value: 'Nằm tại trung tâm phường (khu phố Hồ cũ), có khu mực nước nông cho trẻ em mới tập.' },
        { label: 'Khóa bơi hè', value: 'Thường mở các lớp bơi ếch căn bản 8–10 buổi cho học sinh từ Gia Đông, Song Hồ.' },
        { label: 'Chú ý nút giao QL17 – QL38', value: 'Lưu lượng xe qua trung tâm Hồ khá cao vào giờ tan tầm; đưa đón bé sớm để ổn định trang phục.' },
      ],
    },
    en: {
      advice:
        'Thuan Thanh Ward (26.58 sq km uniting Ho, Song Ho, Gia Dong, and Dai Dong Thanh) anchors southern Duong River swimming at Thuan Thanh Sports Center Pool on Au Co Street.',
      notes: [
        { label: 'Au Co Street venue', value: 'Located in central former Ho Town, featuring a dedicated shallow area for young beginners.' },
        { label: 'Summer courses', value: 'Regular 8–10 session breaststroke fundamentals serve schools from Gia Dong and Song Ho.' },
        { label: 'Junction awareness', value: 'Allow buffer time through the busy QL17–QL38 town junctions during after-school hours.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/tu-son': {
    vi: {
      advice:
        'Phường Từ Sơn (hợp nhất Đông Ngàn, Tân Hồng, Phù Chẩn, Đình Bảng, 20.31 km²) có lợi thế đặc biệt khi sở hữu Bể bơi Bốn Mùa ĐH Thể Dục Thể Thao Bắc Ninh trên đường Nguyễn Văn Cừ.',
      notes: [
        { label: 'Bể Olympic ĐH TDTT', value: 'Gồm bể thi đấu 50m trong nhà và bể nhảy cầu cùng đội ngũ giảng viên chuyên môn bơi lội.' },
        { label: 'Kiểm tra lịch sinh viên', value: 'Hỏi trước khung giờ mở cửa phục vụ cộng đồng ngoài giờ học thực hành của sinh viên trường.' },
        { label: 'Kết nối Đình Bảng – Phù Chẩn', value: 'Từ khu Đình Bảng hoặc KCN VSIP Từ Sơn chạy ra Nguyễn Văn Cừ chỉ khoảng 5–10 phút.' },
      ],
    },
    en: {
      advice:
        'Tu Son Ward (20.31 sq km uniting Dong Ngan, Tan Hong, Phu Chan, and Dinh Bang) stands out with Bac Ninh University of Physical Education & Sports Four-Season Pool on Nguyen Van Cu Street.',
      notes: [
        { label: '50m academic facility', value: 'Features an indoor 50m Olympic pool and diving well coached by specialist university faculty.' },
        { label: 'Student-hour check', value: 'Verify public opening windows around scheduled university practical classes.' },
        { label: 'Local proximity', value: 'Only 5–10 minutes from Dinh Bang and VSIP Tu Son along Nguyen Van Cu.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/van-mon': {
    vi: {
      advice:
        'Xã Văn Môn (hợp nhất Yên Phụ, Đông Thọ, Văn Môn, 15.26 km²) thuộc vùng Yên Phong, sở hữu trực tiếp Bể bơi Anh Vũ Yên Phong tại đường 286 (khu An Ninh – Yên Phụ cũ).',
      notes: [
        { label: 'Bể Anh Vũ ngay trục 286', value: 'Có mái che một phần, khu bơi trẻ em riêng, bể sục và cứu hộ trực liên tục.' },
        { label: 'Tiện cho làng nghề & KCN', value: 'Học sinh từ Văn Môn, Đông Thọ, Yên Phụ đi theo Tỉnh lộ 286 tới bể rất gần.' },
        { label: 'Lưu ý xe tải TL286', value: 'Đường 286 qua khu làng nghề Văn Môn có nhiều xe chở hàng; phụ huynh nên đi chậm khi chở trẻ nhỏ.' },
      ],
    },
    en: {
      advice:
        'Van Mon Commune (15.26 sq km uniting Yen Phu, Dong Tho, and Van Mon) directly hosts Anh Vu Yen Phong Pool along Provincial Road 286 in former Yen Phu.',
      notes: [
        { label: 'TL286 facility', value: 'Anh Vu Pool provides partial roof cover, a separate kids’ pool, hydro-massage, and active lifeguards.' },
        { label: 'Close-range access', value: 'Youth from Dong Tho and Van Mon reach the An Ninh – Yen Phu hub quickly along Road 286.' },
        { label: 'Traffic caution', value: 'Watch for craft-village delivery trucks along Provincial Road 286 during afternoon rides.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/viet-yen': {
    vi: {
      advice:
        'Phường Việt Yên (hợp nhất Bích Động, Hồng Thái, Minh Đức, Nghĩa Trung, 51.97 km²) nằm sát cụm công nghiệp lớn và ngay gần Bể bơi Bốn Mùa KĐT Đình Trám Việt Yên.',
      notes: [
        { label: 'Bể bốn mùa Đình Trám', value: 'Nước ấm ổn định trong nhà và lọc tuần hoàn giúp trẻ em và công nhân viên học bơi cả mùa lạnh.' },
        { label: 'Lớp kèm sau giờ làm', value: 'Rất thuận lợi cho nhân sự khu KCN Đình Trám – Quang Châu đăng ký lớp kèm riêng buổi tối.' },
        { label: 'Kết nối Bích Động', value: 'Từ trung tâm Bích Động xuôi Quốc lộ 37 qua ngã tư Đình Trám mất khoảng 5–10 phút.' },
      ],
    },
    en: {
      advice:
        'Viet Yen Ward (51.97 sq km uniting Bich Dong, Hong Thai, Minh Duc, and Nghia Trung) sits directly beside Dinh Tram Urban Area Four-Season Pool.',
      notes: [
        { label: 'Dinh Tram heated pool', value: 'Stable indoor heated water supports year-round swimming for families and industrial staff.' },
        { label: 'Evening coaching', value: 'Convenient 1-on-1 adult or child sessions after shifts at Dinh Trach and Quang Chau zones.' },
        { label: 'Quick connection', value: 'A 5–10 minute ride south from former Bich Dong along Highway 37.' },
      ],
    },
  },
  'hoc-boi-bac-ninh/vo-cuong': {
    vi: {
      advice:
        'Phường Võ Cường (hợp nhất Đại Phúc, Phong Khê, Võ Cường, 18.08 km²) là lõi đô thị TP. Bắc Ninh, sở hữu Bể bơi Sky Garden Viglacera trên tầng thượng Tòa nhà Viglacera (Ngã 6 Đại Phúc).',
      notes: [
        { label: 'Hồ tầng thượng Ngã 6', value: 'Sky Garden Viglacera tại Ngã 6 Đại Phúc thuận tiện cho cư dân và học viên học 1 kèm 1 thoáng đãng.' },
        { label: 'Lựa chọn trong nhà gần', value: 'Nếu học vào mùa rét hoặc ngày mưa, từ Võ Cường qua khu Kinh Bắc (Bể bơi Dolphin hoặc THPT Chuyên) cũng rất gần.' },
        { label: 'Giờ cao điểm Ngã 6', value: 'Vòng xuyến Ngã 6 Bắc Ninh khung 17:15–18:30 thường đông xe; nên sắp xếp gửi xe gọn gàng.' },
      ],
    },
    en: {
      advice:
        'Vo Cuong Ward (18.08 sq km uniting Dai Phuc, Phong Khe, and Vo Cuong) anchors central Bac Ninh City, featuring Sky Garden Viglacera rooftop pool at the Dai Phuc Six-Way Intersection.',
      notes: [
        { label: 'Rooftop option', value: 'Sky Garden Viglacera suits adults and 1-on-1 learners seeking open-air city views.' },
        { label: 'Rain/winter backup', value: 'Indoor heated options in neighboring Kinh Bac (Dolphin or Gifted High School) are minutes away.' },
        { label: 'Roundabout rush', value: 'Expect heavier traffic around Dai Phuc Six-Way Roundabout between 17:15 and 18:30.' },
      ],
    },
  },
  'hoc-boi-hai-phong/an-hai': {
    vi: {
      advice:
        'Phường An Hải (hợp nhất An Đồng, Hồng Thái, Lê Lợi, An Hải, Đồng Thái, 20.28 km²) ở cửa ngõ An Dương, sở hữu Bể bơi Muối khoáng Trang Quan tại ngõ 54 số 12 đường Chùa Nghèo (An Đồng cũ).',
      notes: [
        { label: 'Bể muối khoáng Trang Quan', value: 'Dùng nước muối khoáng dịu nhẹ với da và mắt, thuận tiện cho trẻ nhỏ quanh An Đồng – Đồng Thái.' },
        { label: 'Lối vào đường Chùa Nghèo', value: 'Ngõ 54 đường Chùa Nghèo cần chú ý biển chỉ dẫn; ô tô nên hỏi trước chỗ đậu xe gần bể.' },
        { label: 'Trục đường Máng Nước', value: 'Từ các khu đô thị ven đường Máng Nước đi sang Trang Quan rất gần.' },
      ],
    },
    en: {
      advice:
        'An Hai Ward (20.28 sq km uniting An Dong, Hong Thai, Le Loi, An Hai, and Dong Thai) in western Hai Phong directly hosts Trang Quan Mineral Salt Pool in former An Dong.',
      notes: [
        { label: 'Gentle saltwater option', value: 'Trang Quan Mineral Salt Pool (Alley 54, 12 Chua Ngheo Street) is gentle on children’s eyes and skin.' },
        { label: 'Alley access note', value: 'Watch street signage turning into Alley 54 and confirm car parking space beforehand.' },
        { label: 'Mang Nuoc corridor', value: 'Just minutes away from residential compounds along Mang Nuoc Road.' },
      ],
    },
  },
  'hoc-boi-hai-phong/an-phong': {
    vi: {
      advice:
        'Phường An Phong (hợp nhất An Hòa, Hồng Phong, Đại Bản, Lê Thiện, Tân Tiến, Lê Lợi, 36.39 km²) nằm dọc hành lang Quốc lộ 5 – Quốc lộ 10 phía Tây Hải Phòng; danh mục thành phố tham chiếu Bể bơi bốn mùa Paradise Pool ở Ngã 5 Lê Hồng Phong.',
      notes: [
        { label: 'Điểm bốn mùa trung tâm', value: 'Paradise Pool (Lô 1A KĐT Ngã 5 Lê Hồng Phong) phù hợp nếu muốn học bơi nước ấm quanh năm chuẩn thành phố.' },
        { label: 'Hành trình QL5 – Hồng Bàng', value: 'Từ An Phong đi vào nội đô theo trục Hùng Vương – Cầu Xi Măng hoặc Quốc lộ 5 mất khoảng 25–35 phút.' },
        { label: 'Lưu ý xe container QL5', value: 'Quốc lộ 5 qua khu công nghiệp Nomura mật độ xe tải cao; ưu tiên khung giờ sáng cuối tuần khi đưa trẻ đi học.' },
      ],
    },
    en: {
      advice:
        'An Phong Ward (36.39 sq km uniting An Hoa, Hong Phong, Dai Ban, Le Thien, Tan Tien, and Le Loi) along western Highway 5 connects inward to city four-season hub Paradise Pool.',
      notes: [
        { label: 'City four-season hub', value: 'Paradise Pool (Nga 5 Le Hong Phong) delivers heated indoor training year-round.' },
        { label: 'Inbound commute', value: 'Expect a 25–35 minute drive east via Hung Vuong or QL5 into central Ngo Quyen.' },
        { label: 'Industrial road caution', value: 'With heavy freight along QL5 past Nomura IP, weekend morning trips offer safer family transit.' },
      ],
    },
  },
  'hoc-boi-hai-phong/bac-thanh-mien': {
    vi: {
      advice:
        'Xã Bắc Thanh Miện (hợp nhất Hồng Quang, Lam Sơn, Lê Hồng, 25.27 km²) thuộc địa bàn sáp nhập phía Tây Nam Hải Phòng mới; danh mục tham chiếu hệ thống bể bốn mùa trung tâm như Paradise Pool (Ngô Quyền).',
      notes: [
        { label: 'Lưu ý địa bàn mới sáp nhập', value: 'Khu vực Thanh Miện cũ cách trung tâm cảng Hải Phòng hơn 40–50 km; phụ huynh cần cân nhắc kỹ thời gian đi lại.' },
        { label: 'Giải pháp học thực tế', value: 'Ngoài điểm bốn mùa Paradise Pool khi có dịp vào trung tâm, hãy ưu tiên tìm hồ bơi theo mùa tại thị trấn Thanh Miện hoặc cụm Hải Dương cũ cho trẻ học hàng ngày.' },
        { label: 'An toàn kênh thủy lợi', value: 'Vùng đồng bằng chiêm trũng nhiều sông ngòi thủy nông; dạy trẻ bơi cơ bản trước kỳ nghỉ hè.' },
      ],
    },
    en: {
      advice:
        'Bac Thanh Mien Commune (25.27 sq km uniting Hong Quang, Lam Son, and Le Hong in western expanded Hai Phong) carries the municipal reference to Paradise Four-Season Pool.',
      notes: [
        { label: 'Distance note', value: 'Former Thanh Mien lies 40–50 km southwest of central Hai Phong port; plan cross-city trips selectively.' },
        { label: 'Practical weekday choice', value: 'Use Paradise Pool when visiting downtown, while checking closer seasonal pools near Thanh Mien or former Hai Duong for daily classes.' },
        { label: 'Delta waterway safety', value: 'Dense irrigation canals make early summer swim-safety lessons essential for youth.' },
      ],
    },
  },
  'hoc-boi-hai-phong/cat-hai': {
    vi: {
      advice:
        'Đặc khu Cát Hải (hợp nhất toàn bộ đảo Cát Hải và Cát Bà, 286.98 km²) nổi bật với cụm Bể bơi Flamingo Cát Bà Beach Resort ngay tại bãi tắm Cát Cò 1 & 2.',
      notes: [
        { label: 'Hồ bơi tại Cát Cò', value: 'Flamingo Cát Bà Beach Resort thuận tiện cho du khách và gia đình khu vực trung tâm Cát Bà kết hợp rèn kỹ năng bơi.' },
        { label: 'Kiểm tra vé khách ngoài', value: 'Liên hệ trước lễ tân resort về gói sử dụng bể bơi dành cho khách không lưu trú qua đêm.' },
        { label: 'An toàn biển đảo', value: 'Phân biệt rõ môi trường bể bơi tĩnh và sóng biển Cát Cò có gió lớn; luôn mặc áo phao khi đi tàu thuyền trên vịnh.' },
      ],
    },
    en: {
      advice:
        'Cat Hai Special Zone (286.98 sq km encompassing Cat Hai and Cat Ba islands) highlights Flamingo Cat Ba Beach Resort Pool right at Cat Co 1 & 2 beaches.',
      notes: [
        { label: 'Island resort pool', value: 'Flamingo Cat Ba provides modern pool facilities right beside Cat Co coves.' },
        { label: 'Day-pass check', value: 'Verify non-guest pool access fees and indoor/outdoor water rules with resort reception first.' },
        { label: 'Island safety', value: 'Reinforce the difference between calm pool lanes and ocean swell; always wear life jackets on bay boats.' },
      ],
    },
  },
  'hoc-boi-hai-phong/chu-van-an': {
    vi: {
      advice:
        'Phường Chu Văn An (hợp nhất Sao Đỏ, Văn An, Chí Minh, Thái Học, Cộng Hòa, Văn Đức, 40.86 km²) là trung tâm Chí Linh cũ; danh mục thành phố liên kết tới Aqua-Tots Swim Schools Hải Phòng tại KĐT Sao Đỏ – Anh Dũng 2 (Dương Kinh).',
      notes: [
        { label: 'Phân biệt khu Sao Đỏ', value: 'Lưu ý Aqua-Tots Hải Phòng nằm tại "KĐT Sao Đỏ – Anh Dũng 2" (Dương Kinh, Hải Phòng), khác với phường Sao Đỏ ở Chí Linh.' },
        { label: 'Học chuẩn quốc tế cuối tuần', value: 'Phụ huynh khu Chí Linh có thể kết hợp đưa bé sang Aqua-Tots Hải Phòng cuối tuần hoặc tham khảo thêm bể dân sinh ngay trung tâm Sao Đỏ cũ.' },
        { label: 'Đường QL18 – QL37', value: 'Hành trình về nội đô Hải Phòng qua Quốc lộ 10 mất khoảng 45–60 phút.' },
      ],
    },
    en: {
      advice:
        'Chu Van An Ward (40.86 sq km uniting Sao Do, Van An, Chi Minh, Thai Hoc, Cong Hoa, and Van Duc in former Chi Linh) references Aqua-Tots Swim Schools Hai Phong in Duong Kinh’s Sao Do Urban Area.',
      notes: [
        { label: 'Name clarification', value: 'Note that Aqua-Tots sits in KDT Sao Do (Anh Dung 2, Duong Kinh, central Hai Phong), distinct from Sao Do in Chi Linh.' },
        { label: 'Commute planning', value: 'Since the drive into central Hai Phong takes 45–60 minutes, families often use Aqua-Tots for weekend evaluation or rely on local Chi Linh seasonal pools.' },
        { label: 'Highway travel', value: 'Check QL37–QL10 traffic before setting out with young learners.' },
      ],
    },
  },
  'hoc-boi-hai-phong/dai-son': {
    vi: {
      advice:
        'Xã Đại Sơn (hợp nhất Bình Lãng, Đại Sơn, Thanh Hải, Hưng Đạo – Tứ Kỳ, 22.99 km²) thuộc địa bàn sáp nhập Hải Phòng; điểm tham chiếu đào tạo trẻ em chuẩn hóa là Aqua-Tots Swim Schools Hải Phòng tại Dương Kinh.',
      notes: [
        { label: 'Chương trình chuẩn cho trẻ', value: 'Aqua-Tots (Anh Dũng 2, Dương Kinh) nổi bật với bể nước ấm trong nhà và giáo trình nhỏ theo lứa tuổi.' },
        { label: 'Khoảng cách di chuyển', value: 'Từ vùng Tứ Kỳ cũ đi qua cầu Quý Cao hoặc Quốc lộ 10 sang Dương Kinh mất khoảng 35–45 phút.' },
        { label: 'Mùa hè tại địa phương', value: 'Có thể kết hợp theo dõi thêm lớp phổ cập bơi hè tại trung tâm Tứ Kỳ cũ để tập bổ trợ giữa tuần.' },
      ],
    },
    en: {
      advice:
        'Dai Son Commune (22.99 sq km uniting Binh Lang, Dai Son, Thanh Hai, and Hung Dao in former Tu Ky) references Aqua-Tots Swim Schools Hai Phong in Duong Kinh for structured youth instruction.',
      notes: [
        { label: 'Structured youth curriculum', value: 'Aqua-Tots in Anh Dung 2 offers heated indoor water and progressive age-group swim safety.' },
        { label: 'Commute estimate', value: 'Crossing via Quy Cao Bridge and QL10 to Duong Kinh takes roughly 35–45 minutes.' },
        { label: 'Midweek supplement', value: 'Pair weekend Aqua-Tots trips with nearby summer community pools in former Tu Ky.' },
      ],
    },
  },
  'hoc-boi-hai-phong/do-son': {
    vi: {
      advice:
        'Phường Đồ Sơn (hợp nhất Hải Sơn, Tân Thành, Vạn Hương, Ngọc Xuyên, 25.54 km²) nổi bật với Bể bơi Quốc Tế Đồi Rồng Dragon Ocean ngay trong Khu Du lịch Quốc tế Đồi Rồng.',
      notes: [
        { label: 'Tổ hợp Đồi Rồng', value: 'Bể bơi Quốc tế Đồi Rồng phục vụ cư dân khu du lịch, học viên thể thao và du khách ven biển Đồ Sơn.' },
        { label: 'Xác nhận điều kiện vé', value: 'Kiểm tra trước bảng giá vé bơi lẻ và khung giờ mở cửa theo mùa tại quầy dịch vụ Dragon Ocean.' },
        { label: 'An toàn sóng biển', value: 'Trẻ em vùng biển Đồ Sơn cần học vững kỹ năng đứng nước và tránh tắm biển khi có gió bão.' },
      ],
    },
    en: {
      advice:
        'Do Son Ward (25.54 sq km uniting Hai Son, Tan Thanh, Van Huong, and Ngoc Xuyen) features Dragon Ocean International Pool inside the Do Son coastal tourism complex.',
      notes: [
        { label: 'Dragon Ocean venue', value: 'Serves local residents, visiting swimmers, and resort guests in southern Do Son.' },
        { label: 'Ticket policy check', value: 'Confirm seasonal public day-pass pricing and opening schedules at Dragon Ocean service desks.' },
        { label: 'Coastal safety', value: 'Pair pool lessons with strict surf-safety awareness during windy monsoon tides.' },
      ],
    },
  },
  'hoc-boi-hai-phong/hai-an': {
    vi: {
      advice:
        'Phường Hải An (hợp nhất Cát Bi, Đằng Lâm, Thành Tô, Đằng Hải, Tràng Cát, Nam Hải, Đông Hải 2, 39.99 km²) nằm liền kề trục Lê Hồng Phong, rất thuận tiện sang Bể bơi bốn mùa Paradise Pool tại Ngã 5 Lê Hồng Phong.',
      notes: [
        { label: 'Bể bốn mùa gần trục', value: 'Paradise Pool (Lô 1A KĐT Ngã 5 Lê Hồng Phong) chỉ cách Đằng Lâm – Cát Bi khoảng 5–10 phút đi xe.' },
        { label: 'Bơi quanh năm', value: 'Hệ thống trong nhà giữ ấm giúp học sinh và người đi làm khu sân bay Cát Bi duy trì tập đều qua mùa rét.' },
        { label: 'Trục đường rộng', value: 'Đại lộ Lê Hồng Phong rộng rãi, dễ dàng di chuyển cả xe máy lẫn ô tô vào buổi tối.' },
      ],
    },
    en: {
      advice:
        'Hai An Ward (39.99 sq km uniting Cat Bi, Dang Lam, Thanh To, Dang Hai, Trang Cat, Nam Hai, and Dong Hai 2) sits right off Le Hong Phong Boulevard near Paradise Four-Season Pool.',
      notes: [
        { label: 'Quick city access', value: 'Paradise Pool at Nga 5 Le Hong Phong is a quick 5–10 minute ride from Cat Bi and Dang Lam.' },
        { label: 'Year-round indoor water', value: 'Heated lanes keep aviation staff and neighborhood families swimming through Hai Phong’s winter.' },
        { label: 'Smooth boulevard', value: 'Wide Le Hong Phong Avenue offers hassle-free evening car and motorbike transit.' },
      ],
    },
  },
  'hoc-boi-hai-phong/hai-hung': {
    vi: {
      advice:
        'Xã Hải Hưng (hợp nhất Tân Trào, Ngô Quyền, Đoàn Kết – Thanh Miện, 39.89 km²) kết nối theo hệ thống danh mục Hải Phòng tới Bể bơi Cung Văn hóa Lao động Hữu nghị Việt – Tiệp (53 Lạch Tray) và Paradise Pool (Ngô Quyền).',
      notes: [
        { label: 'Hai điểm nội đô lớn', value: 'Cung Việt – Tiệp (53 Lạch Tray) và Paradise Pool (Lê Hồng Phong) là hai đầu mối dạy bơi uy tín khi vào trung tâm thành phố.' },
        { label: 'Khoảng cách liên vùng', value: 'Từ vùng Thanh Miện cũ di chuyển tới nội thành Hải Phòng mất khoảng 50–60 phút qua QL10.' },
        { label: 'Lựa chọn tại địa phương', value: 'Vào mùa hè, phụ huynh nên khảo sát thêm các bể trường học hoặc hồ dịch vụ lân cận phía Tây để đỡ đi xa hàng tuần.' },
      ],
    },
    en: {
      advice:
        'Hai Hung Commune (39.89 sq km combining Tan Trao, Ngo Quyen, and Doan Ket in former Thanh Mien) references downtown Hai Phong’s Viet-Tiep Friendship Palace Pool (53 Lach Tray) and Paradise Pool.',
      notes: [
        { label: 'Downtown benchmarks', value: 'Viet-Tiep Pool and Paradise Pool provide full-scale athletic and heated indoor options in central Hai Phong.' },
        { label: 'Travel distance', value: 'Expect a 50–60 minute highway trip from former Thanh Mien into Ngo Quyen.' },
        { label: 'Weekday alternative', value: 'Check summer community pools near Thanh Mien or western corridors for frequent weekday practice.' },
      ],
    },
  },
  'hoc-boi-hai-phong/khuc-thua-du': {
    vi: {
      advice:
        'Xã Khúc Thừa Dụ (hợp nhất Bình Xuyên, Hồng Phong, Kiến Phúc – Ninh Giang, 28.79 km²) thuộc vùng hạ lưu sông Luộc mở rộng; danh mục thành phố dẫn về Bể bơi bốn mùa Paradise Pool tại Ngô Quyền.',
      notes: [
        { label: 'Tham chiếu bốn mùa', value: 'Paradise Pool (Ngã 5 Lê Hồng Phong) là bể trong nhà tiêu chuẩn khi gia đình di chuyển lên trung tâm Hải Phòng.' },
        { label: 'Gần hơn theo trục Vĩnh Bảo', value: 'Từ khu Ninh Giang qua cầu Hiệp hoặc theo hướng Vĩnh Bảo – Tiên Lãng thực tế gần nhiều bể huyện hơn là đi thẳng vào nội thành.' },
        { label: 'An toàn sông Luộc', value: 'Trẻ em sống dọc trục sông Luộc cần nắm vững kỹ năng thả nổi ngửa và tránh tắm sông tự phát.' },
      ],
    },
    en: {
      advice:
        'Khuc Thua Du Commune (28.79 sq km uniting Binh Xuyen, Hong Phong, and Kien Phuc in former Ninh Giang) carries the municipal reference to Paradise Four-Season Pool in downtown Hai Phong.',
      notes: [
        { label: 'Indoor reference', value: 'Paradise Pool (Le Hong Phong) offers year-round heated training during downtown trips.' },
        { label: 'Closer regional hubs', value: 'From former Ninh Giang along the Luoc River, pools in neighboring Vinh Bao or Tien Lang can offer shorter drives.' },
        { label: 'Luoc River safety', value: 'Prioritize basic survival floating before summer due to strong currents along the Luoc River.' },
      ],
    },
  },
  'hoc-boi-hai-phong/le-ich-moc': {
    vi: {
      advice:
        'Phường Lê Ích Mộc (hợp nhất Quảng Thanh, Lê Hồng Phong, Quang Trung – Thủy Nguyên, 27.04 km²) qua cầu Bính hoặc cầu Hoàng Văn Thụ thuận tiện sang trung tâm Ngô Quyền tập tại Bể bơi bốn mùa Paradise Pool.',
      notes: [
        { label: 'Bể bốn mùa Lê Hồng Phong', value: 'Paradise Pool nằm ở Ngã 5 Lê Hồng Phong, dễ tiếp cận sau khi qua cầu Hoàng Văn Thụ từ Thủy Nguyên.' },
        { label: 'Tùy chọn tại Thủy Nguyên', value: 'Học viên cũng có thể cân nhắc thêm cụm Bể bơi Bốn Mùa KĐT Bắc Sông Cấm ngay địa bàn Thủy Nguyên cho cự ly gần hơn.' },
        { label: 'Giao thông qua cầu', value: 'Chủ động đi sớm 10 phút vào khung giờ cao điểm buổi chiều qua khu vực cầu Bính / Hoàng Văn Thụ.' },
      ],
    },
    en: {
      advice:
        'Le Ich Moc Ward (27.04 sq km uniting Quang Thanh, Le Hong Phong, and Quang Trung in Thuy Nguyen) connects south across Hoang Van Thu Bridge to Paradise Four-Season Pool.',
      notes: [
        { label: 'City four-season hub', value: 'Paradise Pool at Nga 5 Le Hong Phong is accessible directly south across the Cam River.' },
        { label: 'North-bank alternative', value: 'Also consider the Bac Song Cam Urban Area Four-Season Pool right inside Thuy Nguyen for shorter commutes.' },
        { label: 'Bridge buffer', value: 'Allow an extra 10 minutes for peak-hour crossing at Binh or Hoang Van Thu bridges.' },
      ],
    },
  },
  'hoc-boi-hai-phong/nam-sach': {
    vi: {
      advice:
        'Xã Nam Sách (hợp nhất thị trấn Nam Sách, Hồng Phong, Đồng Lạc, 19.75 km²) nối trục Quốc lộ 37 – Quốc lộ 5 hướng về Hải Phòng, tham chiếu hệ thống bể bốn mùa trung tâm như Paradise Pool (Ngô Quyền).',
      notes: [
        { label: 'Tham chiếu thành phố', value: 'Bể bơi bốn mùa Paradise Pool (Ngã 5 Lê Hồng Phong) phục vụ chuẩn nước ấm trong nhà khi xuống trung tâm thành phố.' },
        { label: 'Di chuyển Quốc lộ 5', value: 'Từ Nam Sách đi về Ngô Quyền mất khoảng 45–55 phút; phù hợp ghép cuối tuần hoặc học kiểm tra kỹ năng.' },
        { label: 'Lựa chọn gần tuần', value: 'Trong tuần, phụ huynh có thể hỏi thêm các bể bơi gần trung tâm Hải Dương cũ hoặc Nam Sách để học sinh tập đều.' },
      ],
    },
    en: {
      advice:
        'Nam Sach Commune (19.75 sq km combining former Nam Sach Town, Hong Phong, and Dong Lac) links eastward toward Hai Phong’s listed Paradise Four-Season Pool.',
      notes: [
        { label: 'Indoor reference', value: 'Paradise Pool in Ngo Quyen offers heated indoor instruction during city visits.' },
        { label: 'Commute planning', value: 'The 45–55 minute QL5 drive suits weekend intensives; pair with nearby western seasonal pools during weekdays.' },
        { label: 'Highway safety', value: 'Plan travel outside heavy truck rush along National Highway 5.' },
      ],
    },
  },
  'hoc-boi-hai-phong/nam-thanh-mien': {
    vi: {
      advice:
        'Xã Nam Thanh Miện (hợp nhất Hồng Phong, Thanh Giang, Chi Lăng Bắc, Chi Lăng Nam, 23.99 km²) thuộc vùng Thanh Miện mở rộng; danh mục toàn thành phố tham chiếu Bể bơi bốn mùa Paradise Pool (Ngô Quyền).',
      notes: [
        { label: 'Bể tham chiếu thành phố', value: 'Paradise Pool (Ngã 5 Lê Hồng Phong) đáp ứng nhu cầu học nước ấm trong nhà khi xuống nội thành Hải Phòng.' },
        { label: 'Lưu ý cự ly đi lại', value: 'Do cách trung tâm Hải Phòng hơn 45 km, phụ huynh nên khảo sát thêm các bể bơi theo mùa quanh Thanh Miện hoặc Vĩnh Bảo để học sinh tập trong tuần.' },
        { label: 'Kỹ năng sông nước', value: 'Ưu tiên cho trẻ từ 6 tuổi học nổi ngửa và bơi ếch căn bản trước mỗi mùa mưa lũ.' },
      ],
    },
    en: {
      advice:
        'Nam Thanh Mien Commune (23.99 sq km uniting Hong Phong, Thanh Giang, Chi Lang Bac, and Chi Lang Nam) references downtown Hai Phong’s Paradise Four-Season Pool across the expanded municipality.',
      notes: [
        { label: 'City four-season hub', value: 'Paradise Pool (Le Hong Phong) provides heated indoor water during city trips.' },
        { label: 'Distance factor', value: 'With over 45 km to downtown Hai Phong, families often pair weekend visits with closer seasonal pools in neighboring towns.' },
        { label: 'Water safety prep', value: 'Ensure kids age 6+ learn back-floating and basic breaststroke before peak rainy months.' },
      ],
    },
  },
  'hoc-boi-hai-phong/nguyen-giap': {
    vi: {
      advice:
        'Xã Nguyên Giáp (hợp nhất Hà Kỳ, Nguyên Giáp, Hà Thanh, Tiên Động – Tứ Kỳ, 27.21 km²) kết nối ra trục Quốc lộ 10 hướng về nội đô Lê Chân, tham chiếu CT Pool Hoàng Huy Commerce (đường Võ Nguyên Giáp).',
      notes: [
        { label: 'Điểm tham chiếu Lê Chân', value: 'CT Pool Hoàng Huy Commerce (tầng 3, đường Võ Nguyên Giáp) nằm trên cửa ngõ phía Nam nội thành Hải Phòng.' },
        { label: 'Lưu ý thẻ cư dân', value: 'Vì là bể tầng 3 chung cư, người học ngoài cần xác nhận trước điều kiện tiếp nhận khách lẻ hoặc HLV đi kèm.' },
        { label: 'Đường QL10 – cầu Khuể', value: 'Từ vùng Tiên Động – Hà Kỳ qua trục TL391 / QL10 nên canh giờ thoáng sáng cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Nguyen Giap Commune (27.21 sq km uniting Ha Ky, Nguyen Giap, Ha Thanh, and Tien Dong) links via National Highway 10 toward Le Chan, referencing CT Pool Hoang Huy Commerce on Vo Nguyen Giap Boulevard.',
      notes: [
        { label: 'Listed city pool', value: 'CT Pool Hoang Huy Commerce (3rd floor, Vo Nguyen Giap) sits on the southern approach into central Hai Phong.' },
        { label: 'Residential rule check', value: 'Confirm non-resident day-pass and coach admission policies with apartment management first.' },
        { label: 'Commute tip', value: 'Weekend mornings make the cross-corridor drive via QL10 noticeably smoother.' },
      ],
    },
  },
  'hoc-boi-hai-phong/phu-lien': {
    vi: {
      advice:
        'Phường Phù Liễn (hợp nhất Bắc Hà, Ngọc Sơn, Trường Sơn, Nam Sơn, Đồng Hòa, Bắc Sơn, Trần Thành Ngọ, Văn Đẩu, 18.46 km²) thuộc lõi Kiến An cũ, sở hữu ngay Bể bơi nước mặn Cựu Viên tại phường Bắc Sơn.',
      notes: [
        { label: 'Bể nước mặn tại chỗ', value: 'Bể bơi nước mặn Cựu Viên (Trung tâm VHTT Cựu Viên, khu Bắc Sơn) rất gần Trường Sơn, Ngọc Sơn và Trần Thành Ngọ.' },
        { label: 'Phù hợp trẻ nhỏ', value: 'Nước mặn ít nồng clo giúp học sinh tiểu học và THCS tập luyện thoải mái vào mùa hè.' },
        { label: 'Trục Trần Nhân Tông', value: 'Di chuyển nội phường quanh khu vực Ngã 5 Kiến An – Cựu Viên chỉ mất 5–10 phút.' },
      ],
    },
    en: {
      advice:
        'Phu Lien Ward (18.46 sq km uniting core former Kien An neighborhoods including Bac Ha, Ngoc Son, Truong Son, Bac Son, and Van Dau) directly hosts Cuu Vien Saltwater Pool.',
      notes: [
        { label: 'In-ward saltwater pool', value: 'Cuu Vien Saltwater Pool (former Bac Son) lies minutes from Truong Son and Ngoc Son.' },
        { label: 'Kid-friendly water', value: 'Gentler saltwater treatment reduces eye irritation during summer youth courses.' },
        { label: 'Local access', value: 'Short 5–10 minute rides connect most neighborhoods across former Kien An.' },
      ],
    },
  },
  'hoc-boi-hai-phong/tan-ky': {
    vi: {
      advice:
        'Xã Tân Kỳ (hợp nhất Đại Hợp, Tân Kỳ, Dân An, Kỳ Sơn, Hưng Đạo – Tứ Kỳ, 116.5 km²) liên kết theo hệ thống Hải Phòng tới Aqua-Tots Swim Schools Hải Phòng tại KĐT Sao Đỏ (Anh Dũng 2, Dương Kinh).',
      notes: [
        { label: 'Trung tâm chuẩn cho bé', value: 'Aqua-Tots Hải Phòng (Dương Kinh) cung cấp bể trong nhà nước ấm và lớp phân cấp theo độ tuổi.' },
        { label: 'Quãng đường xã rộng', value: 'Địa bàn Tứ Kỳ mở rộng 116.5 km²; cân nhắc gom lịch học cuối tuần nếu đưa bé sang Dương Kinh.' },
        { label: 'An toàn sông Thái Bình', value: 'Xã vùng châu thổ nhiều kênh rạch nhánh sông Thái Bình, cần ưu tiên dạy kỹ năng tự nổi sớm.' },
      ],
    },
    en: {
      advice:
        'Tan Ky Commune (116.5 sq km uniting Dai Hop, Tan Ky, Dan An, Ky Son, and Hung Dao in former Tu Ky) connects to Aqua-Tots Swim Schools Hai Phong in Duong Kinh.',
      notes: [
        { label: 'Structured indoor option', value: 'Aqua-Tots Hai Phong (Anh Dung 2, Duong Kinh) features warm indoor water tailored to young kids.' },
        { label: 'Weekend grouping', value: 'Covering 116.5 sq km, families typically group Duong Kinh visits on weekends.' },
        { label: 'Water safety focus', value: 'Ensure youth around Thai Binh River tributaries master calm back-floating early.' },
      ],
    },
  },
  'hoc-boi-hai-phong/thien-huong': {
    vi: {
      advice:
        'Phường Thiên Hương (hợp nhất Thiên Hương, Hoàng Lâm, Lê Hồng Phong, Hoa Động, 21.1 km²) nằm ở Thủy Nguyên đối diện trung tâm Hải Phòng qua sông Cấm, thuận tiện sang Bể bơi bốn mùa Paradise Pool (Ngô Quyền).',
      notes: [
        { label: 'Di chuyển qua cầu', value: 'Từ Thiên Hương – Hoa Động đi qua cầu Hoàng Văn Thụ sang Ngã 5 Lê Hồng Phong (Paradise Pool) chỉ khoảng 15–20 phút.' },
        { label: 'Lựa chọn bên Bắc sông Cấm', value: 'Ngoài hướng vào Ngô Quyền, cư dân cũng có thể dùng Bể bơi Bốn Mùa KĐT Bắc Sông Cấm ngay tại Thủy Nguyên.' },
        { label: 'Khung giờ êm thoáng', value: 'Tránh giờ cao điểm đầu cầu Bính / Hoàng Văn Thụ từ 17:15–18:15.' },
      ],
    },
    en: {
      advice:
        'Thien Huong Ward (21.1 sq km uniting Thien Huong, Hoang Lam, Le Hong Phong, and Hoa Dong) on the north bank connects smoothly across Hoang Van Thu Bridge to Paradise Four-Season Pool.',
      notes: [
        { label: '15–20 min city access', value: 'Cross Hoang Van Thu Bridge directly toward Nga 5 Le Hong Phong for heated indoor lanes.' },
        { label: 'Local Thuy Nguyen option', value: 'Bac Song Cam Urban Area Four-Season Pool right in Thuy Nguyen offers an even shorter commute.' },
        { label: 'Bridge timing', value: 'Avoid peak bridge bottlenecks between 17:15 and 18:15.' },
      ],
    },
  },
  'hoc-boi-hai-phong/thuy-nguyen': {
    vi: {
      advice:
        'Phường Thủy Nguyên (hợp nhất Dương Quan, Thủy Đường, Hoa Động, An Lư, Thủy Hà, 35.45 km²) là trung tâm hành chính Bắc sông Cấm, sở hữu ngay Bể bơi Bốn Mùa KĐT Bắc Sông Cấm Thủy Nguyên.',
      notes: [
        { label: 'Bể 4 mùa ngay tại chỗ', value: 'KĐT Bắc Sông Cấm đáp ứng tốt cho cư dân Dương Quan, Thủy Đường, An Lư học bơi quanh năm không phải qua cầu.' },
        { label: 'Tối ưu cho học sinh', value: 'Đường nội khu Bắc sông Cấm rộng rãi, thuận tiện đậu xe đưa đón trẻ nhỏ.' },
        { label: 'Kiểm tra mở cửa', value: 'Hỏi trước quầy dịch vụ lịch hoạt động ngày thường và chính sách bán vé lượt cho khách ngoài.' },
      ],
    },
    en: {
      advice:
        'Thuy Nguyen Ward (35.45 sq km uniting Duong Quan, Thuy Duong, Hoa Dong, An Lu, and Thuy Ha) hosts the new North Cam River administrative hub and Bac Song Cam Four-Season Pool.',
      notes: [
        { label: 'On-site heated pool', value: 'Bac Song Cam Four-Season Pool serves Duong Quan and Thuy Duong families without crossing city bridges.' },
        { label: 'Easy drop-offs', value: 'Wide boulevards across the new urban district simplify school-run parking.' },
        { label: 'Confirm day passes', value: 'Verify current public ticket rules and coaching lanes at reception first.' },
      ],
    },
  },
  'hoc-boi-hai-phong/tien-lang': {
    vi: {
      advice:
        'Xã Tiên Lãng (hợp nhất thị trấn Tiên Lãng, Quyết Tiến, Tiên Thanh, Khởi Nghĩa, 27.89 km²) có cơ sở trọng tâm ngay tại địa phương là Bể bơi Trung tâm TDTT Tiên Lãng.',
      notes: [
        { label: 'Bể ngay khu thị trấn cũ', value: 'Trung tâm TDTT Tiên Lãng thuận tiện cho học sinh từ Quyết Tiến, Tiên Thanh đến tập bơi dịp hè.' },
        { label: 'Phòng đuối nước vùng cửa sông', value: 'Khu vực tiếp giáp sông Văn Úc và sông Thái Bình nên ưu tiên cho trẻ học đủ kỹ năng nổi và bơi ếch.' },
        { label: 'Lựa chọn khung giờ mát', value: 'Nên tập vào ca 06:00–08:00 hoặc sau 16:30 để tránh nắng gió ngoài trời.' },
      ],
    },
    en: {
      advice:
        'Tien Lang Commune (27.89 sq km combining former Tien Lang Town, Quyet Tien, Tien Thanh, and Khoi Nghia) centers around Tien Lang Sports Center Pool.',
      notes: [
        { label: 'Local district hub', value: 'Tien Lang Sports Center Pool serves youth from Quyet Tien and Tien Thanh right in town.' },
        { label: 'Estuary safety', value: 'Sitting between the Van Uc and Thai Binh rivers makes early swim-safety mastery essential.' },
        { label: 'Optimal hours', value: 'Schedule outdoor classes before 08:00 or after 16:30 to avoid strong sun.' },
      ],
    },
  },
  'hoc-boi-hai-phong/tran-hung-dao': {
    vi: {
      advice:
        'Phường Trần Hưng Đạo (hợp nhất Lê Lợi, Hưng Đạo – Chí Linh, Cộng Hòa, 9.32 km²) nằm trong vùng Chí Linh mở rộng của Hải Phòng; hệ thống thành phố liên kết tới Aqua-Tots Swim Schools Hải Phòng tại Dương Kinh.',
      notes: [
        { label: 'Thông tin tuyến đường', value: 'Aqua-Tots nằm ở Anh Dũng 2 (Dương Kinh, nội thành Hải Phòng), cách khu vực Chí Linh khoảng 45–55 km.' },
        { label: 'Kết hợp tập luyện', value: 'Ngoài lịch học cuối tuần tại Aqua-Tots cho trẻ, phụ huynh có thể tham khảo thêm các bể bơi hè ngay khu trung tâm Sao Đỏ – Chí Linh cũ.' },
        { label: 'Cẩn trọng đường đèo – QL37', value: 'Di chuyển qua Quốc lộ 37 – Quốc lộ 10 cần tính thêm thời gian vào khung giờ cao điểm.' },
      ],
    },
    en: {
      advice:
        'Tran Hung Dao Ward (9.32 sq km uniting Le Loi, Hung Dao in former Chi Linh, and Cong Hoa) references Aqua-Tots Swim Schools Hai Phong in Duong Kinh across the merged city.',
      notes: [
        { label: 'Cross-city distance', value: 'Aqua-Tots in Anh Dung 2 (Duong Kinh) sits roughly 45–55 km southeast of former Chi Linh.' },
        { label: 'Practical routine', value: 'Use Aqua-Tots for specialized weekend youth blocks while checking summer pools near Sao Do for midweek laps.' },
        { label: 'Route buffer', value: 'Factor extra drive time along the QL37–QL10 corridor during peak travel hours.' },
      ],
    },
  },
  'hoc-boi-hai-phong/vinh-bao': {
    vi: {
      advice:
        'Xã Vĩnh Bảo (hợp nhất thị trấn Vĩnh Bảo, Vĩnh Hưng, Tân Hưng, Tân Liên, 30.6 km²) sở hữu trực tiếp Bể bơi Trung tâm Thể thao Vĩnh Bảo ngay trục Quốc lộ 10.',
      notes: [
        { label: 'Bể ngay trung tâm xã', value: 'Bể bơi Trung tâm Thể thao Vĩnh Bảo phục vụ hiệu quả học sinh quanh Tân Hưng, Tân Liên và khu thị trấn cũ.' },
        { label: 'Khóa bơi hè phổ cập', value: 'Địa điểm quen thuộc tổ chức lớp dạy bơi phòng chống đuối nước mỗi dịp hè về.' },
        { label: 'Lưu ý qua nút giao QL10', value: 'Quốc lộ 10 qua Vĩnh Bảo có nhiều xe tải đường dài; phụ huynh chú ý quan sát khi chở học sinh nhỏ.' },
      ],
    },
    en: {
      advice:
        'Vinh Bao Commune (30.6 sq km combining former Vinh Bao Town, Vinh Hung, Tan Hung, and Tan Lien) directly hosts Vinh Bao Sports Center Pool along National Highway 10.',
      notes: [
        { label: 'In-town center', value: 'Vinh Bao Sports Center Pool sits centrally for families from Tan Hung and Tan Lien.' },
        { label: 'Summer safety hub', value: 'Regularly hosts youth anti-drowning classes during the summer break.' },
        { label: 'QL10 road caution', value: 'Use caution crossing National Highway 10 heavy-truck traffic around town junctions.' },
      ],
    },
  },
  'hoc-boi-hung-yen/dien-ha': {
    vi: {
      advice:
        'Xã Diên Hà (hợp nhất Quang Trung – Hưng Hà, Văn Cẩm, Duyên Hải, 27.3 km²) thuộc địa bàn tỉnh Hưng Yên mở rộng; danh mục cấp tỉnh tham chiếu Sunrise Swimming Pool trên tầng 12 Khách sạn Selegend (36 Quang Trung, TP. Thái Bình cũ).',
      notes: [
        { label: 'Điểm bốn mùa Selegend', value: 'Sunrise Swimming Pool (36 Quang Trung, P. Trần Hưng Đạo cũ) có nước sạch và tầm nhìn cao tầng thuận tiện khi vào đô thị.' },
        { label: 'Khoảng cách di chuyển', value: 'Từ vùng Hưng Hà qua cầu hoặc Quốc lộ 39 về trung tâm Thái Bình mất khoảng 30–35 phút.' },
        { label: 'An toàn sông Luộc – Trà Lý', value: 'Vùng đồng bằng kẹp giữa sông Luộc và sông Hồng nên ưu tiên phổ cập kỹ năng thả nổi cho học sinh tiểu học.' },
      ],
    },
    en: {
      advice:
        'Dien Ha Commune (27.3 sq km uniting Quang Trung in former Hung Ha, Van Cam, and Duyen Hai) links southward along Provincial corridors to Sunrise Swimming Pool at Selegend Hotel (36 Quang Trung).',
      notes: [
        { label: 'Regional hotel venue', value: 'Sunrise Swimming Pool (12th floor, 36 Quang Trung) serves as a clean urban swimming destination.' },
        { label: 'Commute note', value: 'Expect a ~30–35 minute trip south from former Hung Ha via Highway 39.' },
        { label: 'Delta safety', value: 'Prioritize basic survival floating for elementary students near the Luoc and Red river branches.' },
      ],
    },
  },
  'hoc-boi-hung-yen/doan-dao': {
    vi: {
      advice:
        'Xã Đoàn Đào (hợp nhất Phan Sào Nam, Minh Hoàng, Đoàn Đào, 22.39 km²) kết nối thuận tiện lên phía Bắc theo trục Quốc lộ 39A tới cụm Bể bơi Minh Hoàng Yên Mỹ và Bể bơi Thể thao Minh Hoàng (Liêu Xá, Yên Mỹ).',
      notes: [
        { label: 'Bể cụm Yên Mỹ', value: 'Bể bơi Minh Hoàng Yên Mỹ và cơ sở tại thôn Liêu Trung (Liêu Xá) dễ tiếp cận từ trục QL39A – cao tốc Hà Nội Hải Phòng.' },
        { label: 'Lớp kèm thiếu nhi', value: 'Phù hợp cho học sinh các trường quanh Phan Sào Nam – Đoàn Đào học bơi hè và rèn thể lực cuối tuần.' },
        { label: 'Đoạn đường QL39', value: 'Đường 39 có xe chở vật liệu qua lại khá nhiều; nhớ đi sớm hơn 10 phút so với giờ vào lớp.' },
      ],
    },
    en: {
      advice:
        'Doan Dao Commune (22.39 sq km combining Phan Sao Nam, Minh Hoang, and Doan Dao) connects north along Highway 39A to Minh Hoang pools in Yen My and Lieu Xa.',
      notes: [
        { label: 'Yen My facilities', value: 'Both Minh Hoang Yen My and Minh Hoang Sports Pool (Lieu Xa) sit along the QL39A corridor.' },
        { label: 'Youth training', value: 'Well suited for weekend and summer beginner courses for school-age children.' },
        { label: 'Highway buffer', value: 'Allow 10 extra minutes along QL39 freight traffic when heading to scheduled lessons.' },
      ],
    },
  },
  'hoc-boi-hung-yen/hoang-hoa-tham': {
    vi: {
      advice:
        'Xã Hoàng Hoa Thám (hợp nhất thị trấn Vương, Hưng Đạo, Nhật Tân, An Viên – Tiên Lữ, 31.85 km²) thuộc vùng Tiên Lữ cũ; danh mục tỉnh Hưng Yên mới liệt kê Sunrise Swimming Pool tại 36 Quang Trung (cụm Thái Bình).',
      notes: [
        { label: 'Xác định khoảng cách thực tế', value: 'Tiên Lữ cách khu trung tâm Thái Bình cũ khoảng 35–40 km qua cầu Triều Dương; học viên nên cân nhắc thêm các bể tại Mỹ Hào – Yên Mỹ hoặc TP. Hưng Yên cũ cho gần hơn nếu tập hàng ngày.' },
        { label: 'Phương án cuối tuần', value: 'Sunrise Swimming Pool phù hợp khi kết hợp lịch công việc hoặc cuối tuần sang cụm đô thị phía Đông.' },
        { label: 'Lưu ý qua cầu Triều Dương', value: 'Kiểm tra lịch mở cửa khách sạn Selegend trước khi di chuyển xa.' },
      ],
    },
    en: {
      advice:
        'Hoang Hoa Tham Commune (31.85 sq km uniting former Vuong Town, Hung Dao, Nhat Tan, and An Vien in Tien Lu) lists Sunrise Swimming Pool (36 Quang Trung) within the merged provincial directory.',
      notes: [
        { label: 'Distance clarity', value: 'Since former Tien Lu sits closer to old Hung Yen City and Yen My (~15–20 km) than to former Thai Binh (~35–40 km across Trieu Duong Bridge), check nearby northern pools for frequent weekday sessions.' },
        { label: 'Weekend trips', value: 'Sunrise Swimming Pool at Selegend Hotel works well when combined with weekend city trips.' },
        { label: 'Call ahead', value: 'Verify non-guest pool hours at Selegend Hotel before making a cross-river drive.' },
      ],
    },
  },
  'hoc-boi-hung-yen/kien-xuong': {
    vi: {
      advice:
        'Xã Kiến Xương (hợp nhất Bình Minh, Quang Trung, Quang Minh, Quang Bình và thị trấn Kiến Xương, 36.73 km²) nằm ngay phía Đông Nam TP. Thái Bình cũ trên trục Quốc lộ 39B, dễ dàng tới Sunrise Swimming Pool (36 Quang Trung).',
      notes: [
        { label: 'Tiếp cận qua QL39B', value: 'Từ trung tâm Kiến Xương chạy theo Quốc lộ 39B khoảng 15–20 phút là tới khu 36 Quang Trung (Khách sạn Selegend).' },
        { label: 'Kiểm tra vé khách ngoài', value: 'Bể tầng 12 tại Khách sạn Selegend nên hỏi trước lễ tân khung giờ cho phép khách không lưu trú và quy định cho trẻ em.' },
        { label: 'An toàn kênh mương', value: 'Vùng Kiến Xương nhiều sông đào thủy lợi; khuyến khích học sinh học vững kỹ năng đứng nước trước hè.' },
      ],
    },
    en: {
      advice:
        'Kien Xuong Commune (36.73 sq km uniting Binh Minh, Quang Trung, Quang Minh, Quang Binh, and former Kien Xuong Town) runs straight northwest along Highway 39B to Sunrise Swimming Pool (36 Quang Trung).',
      notes: [
        { label: 'Short QL39B ride', value: 'Only 15–20 minutes along QL39B from former Kien Xuong Town to 36 Quang Trung.' },
        { label: 'Check guest hours', value: 'Confirm non-resident access hours and child guidelines for the 12th-floor Selegend Hotel pool.' },
        { label: 'Water safety', value: 'Build treading-water endurance for local children living near Kiến Xương irrigation canals.' },
      ],
    },
  },
  'hoc-boi-hung-yen/le-loi': {
    vi: {
      advice:
        'Xã Lê Lợi (hợp nhất Thống Nhất – Kiến Xương và Lê Lợi) hướng lên trục đường Lê Lợi trung tâm Thái Bình cũ với lựa chọn bốn mùa trong nhà là Bể bơi Bốn Mùa Eden Garden Thái Bình (Tầng 4 Chung cư Eden Garden).',
      notes: [
        { label: 'Bể bốn mùa Eden Garden', value: 'Nằm tại Tầng 4 Chung cư Eden Garden (đường Lê Lợi), rất thuận lợi cho học viên muốn tập nước ấm không gián đoạn mùa lạnh.' },
        { label: 'Hỏi quy định chung cư', value: 'Kiểm tra trước lối lên tầng 4, vé gửi xe và giá vé bơi cho khách ngoài tại bàn tiếp đón.' },
        { label: 'Khung giờ êm thoáng', value: 'Buổi sáng sớm hoặc sau 19:00 thường thoáng làn hơn giờ cao điểm ngay sau tan trường.' },
      ],
    },
    en: {
      advice:
        'Le Loi Commune (combining Thong Nhat in former Kien Xuong and Le Loi) connects toward central Le Loi Street’s Eden Garden Four-Season Pool (4th floor, Eden Garden Apartments).',
      notes: [
        { label: 'Heated indoor pool', value: 'Eden Garden Four-Season Pool on Le Loi Street enables continuous winter swim training.' },
        { label: 'Apartment check-in', value: 'Confirm 4th-floor elevator access, visitor rates, and parking with building reception first.' },
        { label: 'Calm lanes', value: 'Early mornings or post-19:00 hours offer clearer space than immediate post-school periods.' },
      ],
    },
  },
  'hoc-boi-hung-yen/my-hao': {
    vi: {
      advice:
        'Phường Mỹ Hào (hợp nhất Bần Yên Nhân, Nhân Hòa, Phan Đình Phùng, Cẩm Xá, 28.36 km²) là trung tâm phía Bắc Hưng Yên dọc Quốc lộ 5, sở hữu hai điểm tại chỗ là Bể bơi Hướng Dương Mỹ Hào và Bể bơi Forestia Park Phố Nối (KĐT Phố Nối House).',
      notes: [
        { label: 'Hai lựa chọn tại Bần Yên Nhân', value: 'Cả Bể bơi Hướng Dương và Forestia Park Phố Nối (đường 39A) đều nằm ngay trong khu vực, tiện cho gia đình quanh Bần – Phố Nối.' },
        { label: 'Không gian đô thị xanh', value: 'Forestia Park nổi bật với khuôn viên KĐT Phố Nối House sạch sẽ, lọc tuần hoàn và phân luồng an toàn cho trẻ nhỏ.' },
        { label: 'Giao thông trục 39A – QL5', value: 'Lưu ý xe tải/xe khách trên Quốc lộ 5 và ngã tư Phố Nối vào giờ tan ca 17:00–18:30.' },
      ],
    },
    en: {
      advice:
        'My Hao Ward (28.36 sq km uniting Ban Yen Nhan, Nhan Hoa, Phan Dinh Phung, and Cam Xa) along National Highway 5 directly hosts Huong Duong Pool and Forestia Park Pho Noi Pool.',
      notes: [
        { label: 'Two in-ward options', value: 'Both Huong Duong Pool and Forestia Park (Road 39A in Pho Noi House) sit minutes from Ban Yen Nhan.' },
        { label: 'Family setting', value: 'Forestia Park offers enclosed urban-park filtration and distinct zones for children and adults.' },
        { label: 'Pho Noi intersection', value: 'Expect busy commuter traffic around the QL5–Road 39A junction between 17:00 and 18:30.' },
      ],
    },
  },
  'hoc-boi-hung-yen/nguyen-van-linh': {
    vi: {
      advice:
        'Xã Nguyễn Văn Linh (hợp nhất Ngọc Long, Liêu Xá, Nguyễn Văn Linh, 20.9 km²) nằm ngay tại địa bàn đặt Bể bơi Thể thao Minh Hoàng ở thôn Liêu Trung, xã Liêu Xá cũ.',
      notes: [
        { label: 'Bể ngay thôn Liêu Trung', value: 'Bể bơi Thể thao Minh Hoàng thuận tiện tối đa cho học sinh và gia đình khu Liêu Xá – Ngọc Long.' },
        { label: 'Tập luyện theo ca', value: 'Thường tập trung đông vào các ca chiều hè; nên đặt lịch lớp cơ bản vào buổi sáng sớm cho trẻ mới bắt đầu.' },
        { label: 'Trang bị đầy đủ', value: 'Mang theo kính bơi vừa cỡ, mũ bơi và dép kẹp chống trơn khu vực thành bể.' },
      ],
    },
    en: {
      advice:
        'Nguyen Van Linh Commune (20.9 sq km uniting Ngoc Long, Lieu Xa, and Nguyen Van Linh) directly contains Minh Hoang Sports Pool in Lieu Trung Village (former Lieu Xa).',
      notes: [
        { label: 'Right in Lieu Xa', value: 'Minh Hoang Sports Pool offers quick neighborhood access across Lieu Xa and Ngoc Long.' },
        { label: 'Beat the afternoon crowd', value: 'Book early morning hours for young beginners during peak summer afternoons.' },
        { label: 'Pool bag check', value: 'Pack snug goggles, a swim cap, and non-slip poolside sandals.' },
      ],
    },
  },
  'hoc-boi-hung-yen/pho-hien': {
    vi: {
      advice:
        'Phường Phố Hiến (hợp nhất An Tảo, Lê Lợi, Hiến Nam, Minh Khai, Trung Nghĩa, Liên Phương, 21.5 km²) là lõi TP. Hưng Yên cũ; danh mục tỉnh hiện tham chiếu bể bốn mùa Eden Garden (đường Lê Lợi, cụm Thái Bình).',
      notes: [
        { label: 'Lưu ý trùng tên đường Lê Lợi', value: 'Chung cư Eden Garden trong danh mục nằm trên đường Lê Lợi ở TP. Thái Bình cũ (cách Phố Hiến khoảng 50 km), khác với phường Lê Lợi tại Phố Hiến.' },
        { label: 'Phương án học tại chỗ', value: 'Để thuận tiện hàng ngày cho học sinh Phố Hiến, phụ huynh nên ưu tiên hỏi thêm các bể bơi gần khu An Tảo – Hiến Nam hoặc lên cụm Mỹ Hào – Văn Giang.' },
        { label: 'An toàn sông Hồng', value: 'Nhắc nhở trẻ khu vực Liên Phương – đê sông Hồng tuân thủ bơi ở hồ có cứu hộ, không xuống sông tự do.' },
      ],
    },
    en: {
      advice:
        'Pho Hien Ward (21.5 sq km uniting central former Hung Yen City wards) carries the provincial reference to Eden Garden Four-Season Pool on Le Loi Street in the expanded province.',
      notes: [
        { label: 'Street-name clarity', value: 'Note that Eden Garden sits on Le Loi Street in former Thai Binh City (~50 km away), not Pho Hien’s Le Loi sector.' },
        { label: 'Daily convenience', value: 'For regular weekday classes near An Tao or Hien Nam, check local seasonal pools or travel north to My Hao / Van Giang.' },
        { label: 'Red River safety', value: 'Keep riverfront youth strictly in supervised pool environments.' },
      ],
    },
  },
  'hoc-boi-hung-yen/tran-hung-dao': {
    vi: {
      advice:
        'Phường Trần Hưng Đạo (hợp nhất Trần Hưng Đạo, Đề Thám, Quang Trung, Phú Xuân, 9.32 km²) là trung tâm Thái Bình cũ, nơi đặt trực tiếp Sunrise Swimming Pool – Khách sạn Selegend trên tầng 12 số 36 Quang Trung.',
      notes: [
        { label: 'Bể ngay tại phường', value: 'Sunrise Swimming Pool tại 36 Quang Trung nằm ngay khu vực hành chính trung tâm, đi bộ hoặc xe máy vài phút từ Đề Thám – Trần Hưng Đạo.' },
        { label: 'Check-in tầng 12', value: 'Hỏi quầy lễ tân tầng 1 cách mua vé khách ngoài và thang máy lên khu bơi tầng 12.' },
        { label: 'Lựa chọn 4 mùa gần', value: 'Nếu cần bơi trong nhà có gia nhiệt mạnh mùa rét, có thể tham khảo thêm cụm Eden Garden hoặc Khách sạn Dầu Khí gần đó.' },
      ],
    },
    en: {
      advice:
        'Tran Hung Dao Ward (9.32 sq km uniting Tran Hung Dao, De Tham, Quang Trung, and Phu Xuan) directly hosts Sunrise Swimming Pool on the 12th floor of Selegend Hotel (36 Quang Trung).',
      notes: [
        { label: 'In-ward convenience', value: 'Located right in central former Thai Binh City, minutes from De Tham and Phu Xuan.' },
        { label: 'Hotel reception check', value: 'Inquire at the ground-floor desk about day passes and elevator access to the 12th-floor pool.' },
        { label: 'Winter heated backup', value: 'Nearby four-season indoor options such as Eden Garden or Dau Khi Hotel also cover coldest winter weeks.' },
      ],
    },
  },
  'hoc-boi-hung-yen/van-giang': {
    vi: {
      advice:
        'Xã Văn Giang (hợp nhất Tân Tiến, Liên Nghĩa, thị trấn Văn Giang, 22.96 km²) sở hữu hệ thống bể bơi nổi bật tại KĐT Ecopark như Bể bơi Bốn Mùa Solforest Ecopark và cụm Resort WestBay, Rừng Cọ, Vườn Tùng.',
      notes: [
        { label: 'Solforest 4 mùa & Resort ngoài trời', value: 'Khu Ecopark có cả bể nước ấm trong nhà (Solforest) cho mùa đông và chuỗi hồ cảnh quan cây xanh cho mùa hè.' },
        { label: 'Lưu ý thẻ cư dân Ecopark', value: 'Hầu hết hồ nội khu Ecopark ưu tiên cư dân và khách có người bảo lãnh hợp lệ; hãy hỏi trước Ban Quản Lý phân khu về lớp dạy kèm.' },
        { label: 'Trục đường Liên Nghĩa – Ecopark', value: 'Học viên từ thị trấn Văn Giang cũ qua cầu Bắc Hưng Hải sang Ecopark chỉ mất 5–10 phút.' },
      ],
    },
    en: {
      advice:
        'Van Giang Commune (22.96 sq km uniting Tan Tien, Lien Nghia, and former Van Giang Town) directly encompasses Ecopark’s Solforest Four-Season Pool and the WestBay / Rung Co / Vuon Tung resort pools.',
      notes: [
        { label: 'Indoor & eco-park variety', value: 'Solforest handles heated year-round training while outdoor resort pools shine during warmer months.' },
        { label: 'Resident-card policy', value: 'Confirm resident sponsorship or day-guest rules with Ecopark management before booking outside coaches.' },
        { label: 'Quick town access', value: 'Just 5–10 minutes west from former Van Giang Town across the Bac Hung Hai bridge.' },
      ],
    },
  },
  'hoc-boi-hung-yen/vu-tien': {
    vi: {
      advice:
        'Xã Vũ Tiên (hợp nhất Vũ Đoài, Duy Nhất, Hồng Phong, Vũ Tiến – Vũ Thư, 32.68 km²) kết nối thuận tiện qua Quốc lộ 10 lên trung tâm TP. Thái Bình cũ tới Bể bơi Bốn Mùa Eden Garden Thái Bình (Chung cư Eden Garden, đường Lê Lợi).',
      notes: [
        { label: 'Bể bốn mùa Lê Lợi', value: 'Tầng 4 Chung cư Eden Garden chỉ cách khu vực Vũ Thư khoảng 15–20 phút theo trục Quốc lộ 10 – Lê Lợi.' },
        { label: 'Học đều cả mùa lạnh', value: 'Phù hợp cho học sinh Vũ Tiến – Duy Nhất muốn học dứt điểm kỹ năng bơi cả vào mùa thu đông.' },
        { label: 'Lưu ý cầu Tân Đệ – QL10', value: 'Trục QL10 qua địa bàn xe lưu thông nhanh; chở trẻ nhỏ đi học cần tuân thủ làn đường an toàn.' },
      ],
    },
    en: {
      advice:
        'Vu Tien Commune (32.68 sq km uniting Vu Doai, Duy Nhat, Hong Phong, and Vu Tien in former Vu Thu) connects via Highway 10 to Eden Garden Four-Season Pool on Le Loi Street.',
      notes: [
        { label: 'Short QL10 link', value: 'Just 15–20 minutes northeast along QL10 into central Le Loi Street.' },
        { label: 'All-season continuity', value: 'Heated indoor water allows students to finish courses even outside summer months.' },
        { label: 'Highway safety', value: 'Maintain steady caution along fast-moving QL10 junctions when transporting children.' },
      ],
    },
  },
  'hoc-boi-ninh-binh/hien-khanh': {
    vi: {
      advice:
        'Xã Hiển Khánh (hợp nhất Hợp Hưng, Trung Thành, Quang Trung, Hiển Khánh – Vụ Bản, 30.24 km²) nằm trên hành lang Vụ Bản; danh mục tỉnh Ninh Bình mới tham chiếu Bể bơi Bốn Mùa – Khách sạn Mường Thanh Luxury Hà Nam (Quang Trung, Phủ Lý).',
      notes: [
        { label: 'Lưu ý cụm địa danh Quang Trung', value: 'Mường Thanh Luxury Hà Nam nằm ở đường Lê Hoàn (Phường Quang Trung, Phủ Lý cũ), cách Hiển Khánh khoảng 25–30 km theo hướng QL21/QL1A.' },
        { label: 'Phương án gần hơn trong tuần', value: 'Học viên khu vực Hiển Khánh – Vụ Bản thực tế đi sang TP. Nam Định cũ (như Roman Nam Định Tower hoặc KST Lộc Vượng) chỉ mất khoảng 15 phút.' },
        { label: 'Kiểm tra mở cửa khách sạn', value: 'Gọi trước quầy lễ tân Mường Thanh Luxury nếu chọn kết hợp đi bơi 4 mùa cuối tuần tại Phủ Lý.' },
      ],
    },
    en: {
      advice:
        'Hien Khanh Commune (30.24 sq km uniting Hop Hung, Trung Thanh, Quang Trung, and Hien Khanh in former Vu Ban) links within the merged province to Muong Thanh Luxury Ha Nam Four-Season Pool.',
      notes: [
        { label: 'Geography note', value: 'Muong Thanh Luxury Ha Nam sits in former Phu Ly (~25–30 km northwest); note the separate Quang Trung ward name.' },
        { label: 'Closer daily option', value: 'For weekday classes, pools in nearby former Nam Dinh City (such as Roman Tower or Loc Vuong) are only ~15 minutes east.' },
        { label: 'Confirm guest pass', value: 'Verify non-guest pool admission rules at the hotel reception before heading to Phu Ly.' },
      ],
    },
  },
  'hoc-boi-ninh-binh/nam-ly': {
    vi: {
      advice:
        'Xã Nam Lý (hợp nhất Tiến Thắng, Phú Phúc, Hòa Hậu – Lý Nhân, 28.69 km²) nằm ven sông Hồng phía Đông Bắc, kết nối theo Quốc lộ 38B – Lý Thái Tổ về Bể bơi Tân Thủy tại Sân vận động tỉnh Hà Nam (Phủ Lý).',
      notes: [
        { label: 'Điểm học có chứng chỉ', value: 'Bể bơi Tân Thủy (Sân vận động tỉnh Hà Nam, đường Lý Thái Tổ) thường tổ chức khóa phòng chống đuối nước kèm cấp chứng chỉ cho học sinh.' },
        { label: 'Quãng đường từ Lý Nhân', value: 'Di chuyển từ Hòa Hậu – Phú Phúc lên khu trung tâm Phủ Lý mất khoảng 25–30 phút; phù hợp gom ca cuối tuần.' },
        { label: 'Phòng đuối nước vùng sông Châu – Hồng', value: 'Trẻ nhỏ vùng bãi bồi Hòa Hậu cần học bơi sớm và tuyệt đối tránh vùng nước sâu ven sông.' },
      ],
    },
    en: {
      advice:
        'Nam Ly Commune (28.69 sq km uniting Tien Thang, Phu Phuc, and Hoa Hau in former Ly Nhan) connects southwest along QL38B toward Tan Thuy Pool at Ha Nam Provincial Stadium.',
      notes: [
        { label: 'Certified youth courses', value: 'Tan Thuy Pool at the stadium (Ly Thai To Street) offers seasonal swim-safety classes with completion certificates.' },
        { label: 'Commute planning', value: 'A 25–30 minute ride from Hoa Hau makes weekend sessions practical for families.' },
        { label: 'River safety', value: 'Pair pool lessons with strict supervision rules near the Chau Giang and Red rivers.' },
      ],
    },
  },
  'hoc-boi-ninh-binh/phu-ly': {
    vi: {
      advice:
        'Phường Phủ Lý (hợp nhất Châu Cầu, Thanh Châu, Liêm Chính, Quang Trung, 11.84 km²) là trung tâm sôi động nhất khu vực Phủ Lý với hai lựa chọn bổ trợ: Bể bơi Tân Thủy (SVD Tỉnh, ngoài trời) và Bể bơi Bốn Mùa KS Mường Thanh Luxury Hà Nam (trong nhà).',
      notes: [
        { label: 'Chọn ngoài trời hay 4 mùa', value: 'Mùa hè học sinh có thể chọn Tân Thủy ở SVD (đường Lý Thái Tổ) thoáng rộng; mùa thu đông hoặc học kèm kín gió chọn Mường Thanh Luxury (đường Lê Hoàn).' },
        { label: 'Khoảng cách nội phường', value: 'Cả hai điểm đều nằm ngay khu vực trung tâm Châu Cầu – Quang Trung, di chuyển chỉ 5–10 phút.' },
        { label: 'Lưu ý qua cầu Hồng Phú', value: 'Giờ tan tầm 17:15–18:15 quanh nút giao cầu Hồng Phú và Lê Hoàn xe khá đông.' },
      ],
    },
    en: {
      advice:
        'Phu Ly Ward (11.84 sq km uniting Chau Cau, Thanh Chau, Liem Chinh, and Quang Trung) sits at the core of former Phu Ly City with both Tan Thuy Outdoor Stadium Pool and Muong Thanh Luxury’s Indoor Four-Season Pool.',
      notes: [
        { label: 'Summer vs. winter pair', value: 'Use Tan Thuy Stadium Pool (Ly Thai To) for spacious summer classes, and Muong Thanh Luxury (Le Hoang) for heated winter training.' },
        { label: 'Short urban reach', value: 'Both complexes sit within 5–10 minutes of Chau Cau and Liem Chinh neighborhoods.' },
        { label: 'Bridge junction note', value: 'Allow extra time near Hong Phu Bridge during 17:15–18:15 rush traffic.' },
      ],
    },
  },
  'hoc-boi-ninh-binh/trung-son': {
    vi: {
      advice:
        'Phường Trung Sơn (hợp nhất Nam Sơn, Trung Sơn, Đông Sơn, 38.15 km²) tại Tam Điệp sở hữu trực tiếp Bể bơi Dong Giao Garden Tam Điệp tại Ngõ 110 Núi Vàng.',
      notes: [
        { label: 'Bể sân vườn tại chỗ', value: 'Dong Giao Garden (Ngõ 110 Núi Vàng, Trung Sơn) sử dụng nước giếng khoan qua lọc sạch, mực nước vừa tầm rất phù hợp gia đình và trẻ em.' },
        { label: 'Tùy chọn 50m lân cận', value: 'Nếu học viên muốn tập bể dài 50m thi đấu, có thể sang Bể bơi Tiêu Chuẩn Sắc Màu Tam Điệp ở phường Tây Sơn kế bên.' },
        { label: 'Lối vào Ngõ 110', value: 'Chuẩn bị dép chống trượt quanh khu sân vườn cây xanh và chọn ca sáng hoặc chiều mát.' },
      ],
    },
    en: {
      advice:
        'Trung Son Ward (38.15 sq km uniting Nam Son, Trung Son, and Dong Son in Tam Diep) directly hosts Dong Giao Garden Tam Diep Pool at Alley 110 Nui Vang.',
      notes: [
        { label: 'Family garden pool', value: 'Dong Giao Garden offers filtered water and friendly depths suited to beginners and families.' },
        { label: '50m nearby option', value: 'Competitive swimmers seeking a 50m pool can hop over to Sac Mau Tam Diep Pool in neighboring Tay Son.' },
        { label: 'Poolside tips', value: 'Bring non-slip sandals for garden paths and target morning or late-afternoon sessions.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/ba-dinh': {
    vi: {
      advice:
        'Xã Ba Đình (hợp nhất Nga Vịnh, Nga Trường, Nga Thiện, Ba Đình – Nga Sơn, 27.22 km²) nối với trục Bỉm Sơn qua vùng Nga Sơn cũ, tham chiếu Bể bơi Trung tâm VHTT & Truyền thông Bỉm Sơn (đường Trần Phú, P. Ba Đình, Bỉm Sơn).',
      notes: [
        { label: 'Phân biệt địa danh Ba Đình', value: 'Xã Ba Đình (Nga Sơn cũ) cách khu Bỉm Sơn khoảng 20–25 km về phía Đông; khác với phường Ba Đình trung tâm TX Bỉm Sơn nơi đặt bể bơi.' },
        { label: 'Kết nối qua QL10 – QL1A', value: 'Học viên đi theo hướng Nga Sơn lên Bỉm Sơn khoảng 30 phút để tham gia các lớp phổ cập tại Trung tâm VHTT Bỉm Sơn.' },
        { label: 'Lưu ý vùng đồng chiêm', value: 'Trẻ nhỏ vùng Nga Thiện – Ba Đình cần nắm kỹ kỹ năng đứng nước và bám vật nổi.' },
      ],
    },
    en: {
      advice:
        'Ba Dinh Commune (27.22 sq km uniting Nga Vinh, Nga Truong, Nga Thien, and Ba Dinh in former Nga Son) references Bim Son Culture & Sports Pool (located in former Ba Dinh Ward, Bim Son).',
      notes: [
        { label: 'Name distinction', value: 'Note that former Nga Son’s Ba Dinh Commune sits 20–25 km east of Bim Son’s Ba Dinh Ward where the pool is located.' },
        { label: 'Route note', value: 'Plan a ~30-minute ride northwest along QL10–QL1A when attending Bim Son community classes.' },
        { label: 'Lowland safety', value: 'Focus on treading water and floating basics for youth near rural irrigation channels.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/dong-son': {
    vi: {
      advice:
        'Phường Đông Sơn (hợp nhất Rừng Thông, Đông Thịnh, Đông Tân, Đông Hòa, Đông Minh, Đông Hoàng, Đông Khê, Đông Ninh, 41.71 km²) thuộc phía Tây TP. Thanh Hóa mở rộng; danh mục cấp tỉnh tham chiếu Bể bơi Trường Thành Complex Bỉm Sơn (33 Lê Lợi, Đông Sơn, Bỉm Sơn).',
      notes: [
        { label: 'Lưu ý trùng tên Đông Sơn', value: 'Bể bơi Trường Thành Complex nằm tại phường Đông Sơn (Bỉm Sơn), cách khu vực Rừng Thông – Đông Sơn (TP. Thanh Hóa) khoảng 35 km về phía Bắc.' },
        { label: 'Lựa chọn sát bên hơn', value: 'Với người dân khu Rừng Thông – Đông Tân, di chuyển vào trung tâm TP. Thanh Hóa (Sun Sport Complex hoặc RACER CITY trên đại lộ Lê Lợi) chỉ mất 10–15 phút.' },
        { label: 'Trục Quốc lộ 45 – 47', value: 'Kết nối trực tiếp qua đại lộ Lê Lợi vào trung tâm thành phố rất bằng phẳng và thuận lợi.' },
      ],
    },
    en: {
      advice:
        'Dong Son Ward (41.71 sq km uniting Rung Thong and seven surrounding former Dong Son communes west of Thanh Hoa City) carries a catalog link to Truong Thanh Complex (in Bim Son’s Dong Son Ward).',
      notes: [
        { label: 'Ward-name distinction', value: 'Truong Thanh Complex sits 35 km north in Bim Son’s Dong Son Ward, distinct from Rung Thong’s new Dong Son Ward.' },
        { label: 'Much closer city pools', value: 'For daily lessons, central Thanh Hoa City pools (Sun Sport Complex or RACER CITY) are just 10–15 minutes east.' },
        { label: 'Smooth city approach', value: 'Le Loi Avenue runs directly into central Thanh Hoa pools without highway detours.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/lam-son': {
    vi: {
      advice:
        'Xã Lam Sơn (hợp nhất thị trấn Lam Sơn, Xuân Bái, Thọ Xương – Thọ Xuân, 24.9 km²) nằm dọc trục đường Hồ Chí Minh / Quốc lộ 47 về TP. Thanh Hóa; danh mục tỉnh tham chiếu Bể bơi Bốn Mùa RACER CITY tại 27–29 Đại lộ Lê Lợi (P. Lam Sơn cũ, TP. Thanh Hóa).',
      notes: [
        { label: 'Phân biệt Lam Sơn Thọ Xuân và TP', value: 'RACER CITY nằm tại TTTM Thanh Hóa (khu phường Lam Sơn cũ ở nội thành), cách vùng Lam Sơn – Thọ Xuân khoảng 45 km dọc Quốc lộ 47.' },
        { label: 'Học bốn mùa cuối tuần', value: 'RACER CITY là bể nước ấm vách kính tầng 5 rất đáng trải nghiệm khi gia đình xuống TP. Thanh Hóa.' },
        { label: 'Tìm lớp gần hàng tuần', value: 'Trong tuần, phụ huynh quanh Xuân Bái – thị trấn Lam Sơn nên ưu tiên kiểm tra thêm bể bơi dịch vụ gần khu vực Thọ Xuân – Sao Vàng.' },
      ],
    },
    en: {
      advice:
        'Lam Son Commune (24.9 sq km uniting former Lam Son Town, Xuan Bai, and Tho Xuong in Tho Xuan) references RACER CITY Four-Season Pool in downtown Thanh Hoa’s former Lam Son Ward.',
      notes: [
        { label: 'Location clarity', value: 'RACER CITY (27–29 Le Loi Boulevard) sits ~45 km east in downtown Thanh Hoa, distinct from Tho Xuan’s Lam Son.' },
        { label: 'Indoor heated choice', value: 'Its 5th-floor heated glass pool is great for city-trip workouts or weekend winter swimming.' },
        { label: 'Weekday options', value: 'For frequent after-school sessions, look for closer seasonal pools around Sao Vang and Tho Xuan.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/minh-son': {
    vi: {
      advice:
        'Xã Minh Sơn (hợp nhất Minh Sơn – Ngọc Lặc, Lam Sơn, Cao Ngọc, Minh Tiến, 81.77 km²) thuộc vùng miền núi Ngọc Lặc; điểm bốn mùa tham chiếu cấp tỉnh là Bể bơi Bốn Mùa RACER CITY (TP. Thanh Hóa).',
      notes: [
        { label: 'Tham chiếu thành phố', value: 'Bể bơi Bốn Mùa RACER CITY trên Đại lộ Lê Lợi (TP. Thanh Hóa) phục vụ nhu cầu nước ấm quanh năm khi xuống tỉnh.' },
        { label: 'Lưu ý khoảng cách vùng cao', value: 'Từ Ngọc Lặc xuôi Quốc lộ 47 – đường Hồ Chí Minh về TP. Thanh Hóa hơn 60 km; cần kết hợp với các hồ bơi hè ngay khu thị trấn Ngọc Lặc cũ cho học sinh.' },
        { label: 'An toàn suối khe mùa mưa', value: 'Nhắc nhở trẻ vùng Cao Ngọc – Minh Tiến không tắm ao hồ sâu hoặc suối chảy xiết khi mưa lớn.' },
      ],
    },
    en: {
      advice:
        'Minh Son Commune (81.77 sq km uniting four former Ngoc Lac communes) looks southeast to RACER CITY Four-Season Pool in Thanh Hoa City within the provincial directory.',
      notes: [
        { label: 'Provincial indoor pool', value: 'RACER CITY on Le Loi Boulevard provides heated indoor water during trips to Thanh Hoa City.' },
        { label: 'Mountain commute', value: 'At over 60 km from downtown, rely on local seasonal pools near former Ngoc Lac Town for regular weekday classes.' },
        { label: 'Storm-runoff safety', value: 'Educate children around Cao Ngoc and Minh Tien to avoid fast-flowing highland streams during summer rains.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/thieu-quang': {
    vi: {
      advice:
        'Xã Thiệu Quang (hợp nhất Thiệu Duy, Thiệu Hợp, Thiệu Thịnh, Thiệu Giang, Thiệu Quang và thị trấn Thiệu Hóa, 35.45 km²) sở hữu ngay điểm học tại chỗ là Bể bơi Thắng Thoa Thiệu Hóa tại thôn Đông Mỹ (Thiệu Duy cũ).',
      notes: [
        { label: 'Bể ngay khu Thiệu Duy', value: 'Bể bơi Thắng Thoa nằm ngay trong địa bàn xã mới, rất tiện cho học sinh Thiệu Giang, Thiệu Thịnh, Thiệu Hợp.' },
        { label: 'Phổ cập kỹ năng nền tảng', value: 'Tập trung hướng dẫn bơi ếch, bơi sải, bơi ngửa và thả nổi phòng chống đuối nước hè.' },
        { label: 'An toàn sông Chu – Mã', value: 'Vùng hợp lưu sông Chu – sông Mã nước xoáy phức tạp; luôn nhắc trẻ bơi tại bể có giám sát.' },
      ],
    },
    en: {
      advice:
        'Thieu Quang Commune (35.45 sq km uniting five northern Thieu Hoa communes and former Thieu Hoa Town) directly hosts Thang Thoa Thieu Hoa Pool in Dong My Village (former Thieu Duy).',
      notes: [
        { label: 'In-commune pool', value: 'Thang Thoa Pool in Dong My serves students across Thieu Giang, Thieu Thinh, and Thieu Hop right at home.' },
        { label: 'Core stroke curriculum', value: 'Covers breaststroke, freestyle, backstroke, and survival floating for summer anti-drowning.' },
        { label: 'River caution', value: 'Strong eddies along the Chu and Ma rivers reinforce the need for pool-only youth training.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/thieu-trung': {
    vi: {
      advice:
        'Xã Thiệu Trung (hợp nhất Thiệu Vận, Thiệu Lý, Thiệu Viên, Thiệu Trung và thị trấn Thiệu Hóa, 21.82 km²) chỉ cách Bể bơi Thắng Thoa Thiệu Hóa (thôn Đông Mỹ, Thiệu Duy cũ) vài phút di chuyển qua trung tâm Thiệu Hóa.',
      notes: [
        { label: 'Di chuyển sang Thiệu Duy', value: 'Từ Thiệu Trung – Thiệu Vận qua Quốc lộ 45 về khu Đông Mỹ mất khoảng 10 phút, thuận tiện đưa đón hàng ngày.' },
        { label: 'Lựa chọn thêm hướng Đông', value: 'Ngoài Thiệu Duy, học viên gần cửa ngõ Thiệu Viên – Thiệu Lý cũng có thể vào TP. Thanh Hóa (Sun Sport Complex hoặc RACER CITY) khá gần.' },
        { label: 'Khung giờ tập hè', value: 'Nên chọn ca sáng sớm 06:00–08:00 hoặc sau 16:30 để tránh nắng nóng gió Lào.' },
      ],
    },
    en: {
      advice:
        'Thieu Trung Commune (21.82 sq km uniting Thieu Van, Thieu Ly, Thieu Vien, Thieu Trung, and former Thieu Hoa Town) lies minutes south of Thang Thoa Thieu Hoa Pool via QL45.',
      notes: [
        { label: 'Quick northern link', value: 'About 10 minutes north along Highway 45 to Dong My Village for summer classes.' },
        { label: 'City option nearby', value: 'Residents on the eastern Thieu Vien side are also only 15–20 minutes from central Thanh Hoa pools.' },
        { label: 'Heat avoidance', value: 'Early mornings or post-16:30 sessions dodge harsh afternoon dry-wind heat.' },
      ],
    },
  },
  'hoc-boi-thanh-hoa/truong-van': {
    vi: {
      advice:
        'Xã Trường Văn (hợp nhất Trường Minh, Trường Trung, Trường Sơn, Trường Giang – Nông Cống, 28.32 km²) kết nối trong hệ thống danh mục tỉnh tới Bể bơi Khách sạn Dragon Sea Sầm Sơn (43 Hồ Xuân Hương, P. Trường Sơn, Sầm Sơn).',
      notes: [
        { label: 'Phân biệt phường/xã Trường Sơn', value: 'Dragon Sea nằm tại phường Trường Sơn ở biển Sầm Sơn (cách cụm Trường Sơn – Nông Cống hơn 35 km).' },
        { label: 'Gợi ý tuyến gần hơn', value: 'Cư dân Trường Văn – Nông Cống muốn học hàng ngày có thể ngược lên Sun Sport Complex (Đông Vệ, TP. Thanh Hóa) sẽ thuận đường hơn đi xuống biển Sầm Sơn.' },
        { label: 'Khi đi du lịch Sầm Sơn', value: 'Nếu ghé Sầm Sơn cuối tuần, nhớ hỏi lễ tân Dragon Sea quy định vé bơi khách ngoài.' },
      ],
    },
    en: {
      advice:
        'Truong Van Commune (28.32 sq km uniting four former Nong Cong communes including Truong Son) carries the provincial catalog reference to Dragon Sea Hotel Pool (in Sam Son’s Truong Son Ward).',
      notes: [
        { label: 'Name distinction', value: 'Dragon Sea sits 35+ km east on Sam Son Beach, separate from former Nong Cong’s Truong Son commune.' },
        { label: 'Closer daily option', value: 'For regular weekday classes, heading northeast to Sun Sport Complex in southern Thanh Hoa City is typically faster.' },
        { label: 'Beach-trip tip', value: 'Confirm non-guest pass rules at Dragon Sea reception when visiting Sam Son.' },
      ],
    },
  },
  'hoc-boi-nghe-an/binh-minh': {
    vi: {
      advice:
        'Xã Bình Minh (hợp nhất Đức Thành, Mã Thành, Tân Thành, Tiến Thành – Yên Thành, 36.7 km²) thuộc vùng Yên Thành cũ; danh mục tỉnh Nghệ An tham chiếu cụm bể khách sạn ven biển đường Bình Minh tại Cửa Lò (Summer Cửa Lò và Mường Thanh Grand Cửa Lò).',
      notes: [
        { label: 'Lưu ý địa danh đường Bình Minh', value: 'Hai bể tại Cửa Lò nằm trên đường Bình Minh (cách Yên Thành khoảng 40 km về phía Đông Nam).' },
        { label: 'Gần hơn dọc Quốc lộ 1A', value: 'Với nhu cầu học hàng tuần của học sinh Yên Thành, sang Bể bơi Mường Thanh Diễn Châu (nước ấm điện phân muối) hoặc Trung tâm TDTT Diễn Châu sẽ gần hơn đáng kể (~20 km).' },
        { label: 'An toàn hồ đập vùng đồi', value: 'Vùng Mã Thành – Tiến Thành nhiều hồ thủy lợi; chú trọng rèn kỹ năng tự nổi cho trẻ em trước mùa hè.' },
      ],
    },
    en: {
      advice:
        'Binh Minh Commune (36.7 sq km uniting Duc Thanh, Ma Thanh, Tan Thanh, and Tien Thanh in former Yen Thanh) carries provincial references to Binh Minh Boulevard hotel pools in Cua Lo.',
      notes: [
        { label: 'Name clarification', value: 'Summer Hotel and Muong Thanh Grand sit on Binh Minh Street in Cua Lo (~40 km southeast of former Yen Thanh).' },
        { label: 'Closer weekday alternative', value: 'For frequent lessons, driving east ~20 km to Muong Thanh Dien Chau (heated saltwater) or Dien Chau Sports Center is far more practical.' },
        { label: 'Reservoir safety', value: 'Rural irrigation reservoirs around Ma Thanh warrant early swim-safety instruction for youth.' },
      ],
    },
  },
  'hoc-boi-nghe-an/cua-lo': {
    vi: {
      advice:
        'Phường Cửa Lò (hợp nhất toàn bộ 7 phường Nghi Hải, Nghi Hòa, Nghi Hương, Nghi Tân, Nghi Thu, Nghi Thủy, Thu Thủy, 29.09 km²) sở hữu ngay hai bể lớn dọc trục biển là Hồ bơi Vô cực KS Summer Cửa Lò và Bể bơi KS Mường Thanh Grand Cửa Lò (232 Bình Minh).',
      notes: [
        { label: 'Hai lựa chọn trên đường Bình Minh', value: 'Mường Thanh Grand có độ sâu thoải 1.0–1.8m và phao cứu sinh phù hợp gia đình/người mới tập; Summer Cửa Lò có hồ vô cực tầng cao ngắm biển.' },
        { label: 'Xác nhận mùa du lịch', value: 'Từ tháng 5 đến tháng 8 lượng khách du lịch biển rất đông; hãy gọi hỏi trước vé khách ngoài và chọn ca sáng sớm 06:00–08:00.' },
        { label: 'Kỹ năng sóng biển Cửa Lò', value: 'Tập thuần thục kỹ năng đứng nước và xử lý chuột rút trước khi xuống tắm biển có sóng lớn.' },
      ],
    },
    en: {
      advice:
        'Cua Lo Ward (29.09 sq km uniting all seven former Cua Lo coastal wards) directly features Summer Cua Lo Infinity Pool and Muong Thanh Grand Cua Lo Pool along Binh Minh Boulevard.',
      notes: [
        { label: 'Beachfront pair', value: 'Muong Thanh Grand (1.0–1.8m sloped depth) suits beginners well; Summer Hotel offers high-floor ocean views.' },
        { label: 'Peak tourist months', value: 'During May–August, confirm external day-pass policies ahead and choose calmer 06:00–08:00 mornings.' },
        { label: 'Surf safety', value: 'Build treading-water stamina in calm pools before entering ocean swells.' },
      ],
    },
  },
  'hoc-boi-nghe-an/dien-chau': {
    vi: {
      advice:
        'Xã Diễn Châu (hợp nhất Diễn Thành, Diễn Hoa, Diễn Phúc, Ngọc Bích, 22.21 km²) sở hữu cả hai điểm bơi chất lượng ngay trung tâm: Bể bơi Trung tâm TDTT Huyện Diễn Châu (Khối 3) và Bể bơi Mường Thanh Diễn Châu (Khối 4).',
      notes: [
        { label: 'Chọn theo nhu cầu', value: 'Mường Thanh Diễn Châu có mái che, lọc điện phân muối không clo và gia nhiệt 28–30°C quanh năm; Trung tâm TDTT phù hợp học phổ cập hè cho học sinh.' },
        { label: 'Thuận tiện trục QL1A', value: 'Cả hai điểm đều nằm sát khu vực Quốc lộ 1A tại thị trấn Diễn Châu cũ, đi từ Diễn Hoa hay Ngọc Bích chỉ mất 5–10 phút.' },
        { label: 'Giữ an toàn giao thông', value: 'Quốc lộ 1A qua Diễn Châu lưu lượng xe liên tỉnh cao; ưu tiên gửi xe gọn trong khuôn viên từng cơ sở.' },
      ],
    },
    en: {
      advice:
        'Dien Chau Commune (22.21 sq km uniting former Dien Thanh, Dien Hoa, Dien Phuc, and Ngoc Bich) hosts both Dien Chau Sports Center Pool (Block 3) and Muong Thanh Dien Chau Pool (Block 4).',
      notes: [
        { label: 'Complementary venues', value: 'Muong Thanh offers roofed heated saltwater (28–30°C) year-round; the Sports Center anchors budget-friendly summer youth classes.' },
        { label: 'Central QL1A access', value: 'Both sit just off National Highway 1A, 5–10 minutes from Dien Hoa and Ngoc Bich.' },
        { label: 'Highway awareness', value: 'Use facility off-street parking to stay clear of busy Highway 1A traffic.' },
      ],
    },
  },
  'hoc-boi-nghe-an/thanh-vinh': {
    vi: {
      advice:
        'Phường Thành Vinh (hợp nhất Cửa Nam, Đông Vĩnh, Hưng Bình, Lê Lợi, Quang Trung, Hưng Chính, 15.54 km²) nằm ngay lõi trung tâm TP. Vinh, nơi đặt Bể bơi Bốn Mùa Elite Fitness Vinh tại Số 01 Lê Hồng Phong (Hưng Bình cũ).',
      notes: [
        { label: 'Bể bốn mùa trung tâm', value: 'Elite Fitness Vinh (01 Lê Hồng Phong) giữ nước ấm tự động 30–32°C quanh năm và khử khuẩn ion bảo vệ mắt tóc.' },
        { label: 'Thuận tiện cho học viên nội thành', value: 'Từ Quang Trung, Lê Lợi, Đông Vĩnh chạy ra ngã tư Lê Hồng Phong chỉ 5–10 phút.' },
        { label: 'Kiểm tra chính sách thẻ', value: 'Hỏi trước quầy lễ tân CLB về gói tập thử, vé ngắn hạn hoặc điều kiện mua khóa HLV cá nhân.' },
      ],
    },
    en: {
      advice:
        'Thanh Vinh Ward (15.54 sq km uniting Cua Nam, Dong Vinh, Hung Binh, Le Loi, Quang Trung, and Hung Chinh) anchors downtown Vinh and hosts Elite Fitness Vinh Four-Season Pool at 01 Le Hong Phong.',
      notes: [
        { label: 'Downtown heated club', value: 'Elite Fitness (01 Le Hong Phong) maintains 30–32°C ion-treated indoor water all year.' },
        { label: 'Central convenience', value: 'Just 5–10 minutes from Quang Trung, Le Loi, and Dong Vinh neighborhoods.' },
        { label: 'Membership check', value: 'Ask front-desk staff about short-term trial options or personal coaching packages.' },
      ],
    },
  },
  'hoc-boi-nghe-an/truong-vinh': {
    vi: {
      advice:
        'Phường Trường Vinh (hợp nhất Bến Thủy, Hưng Dũng, Hưng Phúc, Trung Đô, Trường Thi, Vinh Tân, Hưng Hòa, 34.22 km²) quy tụ hai điểm bơi đa dạng là Bể bơi Bốn Mùa Kình Ngư (KĐT Đồng Dâu, Hưng Dũng) và Bể bơi Quân Khu 4 (124C Lê Duẩn, Bến Thủy).',
      notes: [
        { label: 'Bể 4 mùa Kình Ngư', value: 'Có mái che kiên cố và nước ấm quanh năm tại Hưng Dũng, rất phù hợp trẻ em và người lớn học bốn mùa.' },
        { label: 'Bể 50m Quân Khu 4', value: 'Bể ngoài trời 50m tại 124C Lê Duẩn (mực sâu 1.2–2.2m) thích hợp người biết bơi rèn sức bền mùa hè; trẻ mới tập cần giám sát kỹ ở phần sâu.' },
        { label: 'An toàn sông Lam', value: 'Khu vực Bến Thủy – Hưng Hòa ven sông Lam nên cho trẻ hoàn thành kỹ năng bơi cơ bản trước kỳ nghỉ hè.' },
      ],
    },
    en: {
      advice:
        'Truong Vinh Ward (34.22 sq km uniting Ben Thuy, Hung Dung, Hung Phuc, Trung Do, Truong Thi, Vinh Tan, and Hung Hoa) features Kinh Ngu Four-Season Pool in Hung Dung and Military Region 4’s 50m Pool in Ben Thuy.',
      notes: [
        { label: 'Year-round roofed pool', value: 'Kinh Ngu Pool (Dong Dau, Hung Dung) offers heated sheltered lanes favored by local parents.' },
        { label: '50m outdoor lap pool', value: 'Military Region 4 (124C Le Duan, 1.2–2.2m depth) excels for summer endurance; supervise beginners carefully at deep ends.' },
        { label: 'Lam River caution', value: 'Prioritize survival-swimming literacy for children growing up along the Lam River edge.' },
      ],
    },
  },
  'hoc-boi-nghe-an/vinh-hung': {
    vi: {
      advice:
        'Phường Vinh Hưng (hợp nhất Hưng Đông, Quán Bàu, Nghi Kim, Nghi Liên, 25.47 km²) nằm tại cửa ngõ phía Bắc TP. Vinh, sở hữu Bể bơi Bốn Mùa Pool Plus – VRC Vinh ngay Số 01 Phan Bội Châu (Quán Bàu).',
      notes: [
        { label: 'Tổ hợp VRC Quán Bàu', value: 'Pool Plus – VRC Vinh là bể bốn mùa vách kính hiện đại, tách riêng khu người lớn và trẻ em độc lập.' },
        { label: 'Vị trí nút giao tiện lợi', value: 'Gần ga Vinh và trục QL1A hướng Nghi Kim – Nghi Liên nên đưa đón học sinh rất dễ.' },
        { label: 'Mùa gió Lào & gió mùa', value: 'Không gian trong nhà vách kính giúp tránh hoàn toàn nắng gắt gió Lào mùa hè lẫn giá rét mùa đông.' },
      ],
    },
    en: {
      advice:
        'Vinh Hung Ward (25.47 sq km uniting Hung Dong, Quan Bau, Nghi Kim, and Nghi Lien) forms northern Vinh’s gateway alongside Pool Plus – VRC Vinh Four-Season Pool at 01 Phan Boi Chau.',
      notes: [
        { label: 'Glass-walled indoor hub', value: 'Pool Plus VRC in Quan Bau separates adult lap areas and kids’ zones inside a climate-controlled hall.' },
        { label: 'Gateway transit', value: 'Easy access from Nghi Kim, Nghi Lien, and Hung Dong along major northern roads.' },
        { label: 'All-weather comfort', value: 'Full indoor enclosure shields learners from both scorching Foehn winds and winter cold snaps.' },
      ],
    },
  },
  'hoc-boi-ha-tinh/bac-hong-linh': {
    vi: {
      advice:
        'Phường Bắc Hồng Lĩnh (hợp nhất Bắc Hồng, Đức Thuận, Trung Lương, Xuân Lam, 35.31 km²) sở hữu ngay điểm tập tại chỗ là Bể bơi Thể thao Thị xã Hồng Lĩnh trên đường Nguyễn Đổng Chi (Bắc Hồng cũ).',
      notes: [
        { label: 'Điểm học tại Bắc Hồng', value: 'Bể bơi Thể thao Thị xã Hồng Lĩnh thuận tiện cho học sinh từ Trung Lương, Đức Thuận, Xuân Lam.' },
        { label: 'Lựa chọn mùa hè', value: 'Bể ngoài trời phù hợp các khung giờ 06:00–08:00 hoặc sau 16:30 để tránh nắng nóng vùng núi Hồng Lĩnh.' },
        { label: 'An toàn sông Lam – La', value: 'Khu vực Trung Lương – Xuân Lam gần ngã ba sông La – Lam cần ưu tiên kỹ năng bơi sinh tồn cho trẻ.' },
      ],
    },
    en: {
      advice:
        'Bac Hong Linh Ward (35.31 sq km uniting Bac Hong, Duc Thuan, Trung Luong, and Xuan Lam) directly hosts Hong Linh Town Sports Pool on Nguyen Dong Chi Street.',
      notes: [
        { label: 'In-ward venue', value: 'Hong Linh Sports Pool in former Bac Hong serves Duc Thuan, Trung Luong, and Xuan Lam families locally.' },
        { label: 'Beat peak heat', value: 'Book 06:00–08:00 mornings or post-16:30 afternoons during hot summer weeks.' },
        { label: 'River confluence care', value: 'Ensure youth near the La and Lam rivers master back-floating before summer breaks.' },
      ],
    },
  },
  'hoc-boi-ha-tinh/ha-huy-tap': {
    vi: {
      advice:
        'Phường Hà Huy Tập (hợp nhất Tân Lâm Hương, Thạch Đài, Đại Nài, 32.62 km²) nằm sát trục ngã tư Hàm Nghi – Hà Huy Tập của TP. Hà Tĩnh, tiếp cận nhanh tới Bể bơi Bốn Mùa Meliá Vinpearl Hà Tĩnh.',
      notes: [
        { label: 'Bể 4 mùa trong nhà', value: 'Meliá Vinpearl Hà Tĩnh (ngã tư Hàm Nghi – Hà Huy Tập) điều nhiệt nước ấm quanh năm, tránh nắng gió Lào lẫn mùa mưa rét.' },
        { label: 'Gần trục Đại lộ', value: 'Cư dân Thạch Đài, Đại Nài di chuyển qua đường Hàm Nghi hoặc Hà Huy Tập chỉ mất 5–10 phút.' },
        { label: 'Kiểm tra vé khách ngoài', value: 'Liên hệ trước quầy khách sạn về mức phí bơi lượt hoặc gói hội viên ngắn hạn.' },
      ],
    },
    en: {
      advice:
        'Ha Huy Tap Ward (32.62 sq km uniting Tan Lam Huong, Thach Dai, and Dai Nai) sits minutes from Melia Vinpearl Ha Tinh Four-Season Pool at the Ham Nghi – Ha Huy Tap intersection.',
      notes: [
        { label: 'Heated indoor hotel pool', value: 'Melia Vinpearl provides year-round temperature-controlled swimming shielded from wind and rain.' },
        { label: 'Fast arterial links', value: 'Reachable in 5–10 minutes from Thach Dai and Dai Nai via Ham Nghi Boulevard.' },
        { label: 'Visitor verification', value: 'Confirm day-pass rates or short-term memberships with hotel reception prior to arrival.' },
      ],
    },
  },
  'hoc-boi-ha-tinh/nam-hong-linh': {
    vi: {
      advice:
        'Phường Nam Hồng Lĩnh (hợp nhất Nam Hồng, Đậu Liêu, Thuận Lộc, 36.47 km²) có ngay Bể bơi Như Nam Hồng Lĩnh trên đường Nguyễn Thiếp phục vụ cộng đồng khu vực Nam Hồng.',
      notes: [
        { label: 'Điểm học tại Nam Hồng', value: 'Bể bơi Như Nam (đường Nguyễn Thiếp) có phân khu nước nông và cứu hộ trực, tiện cho học sinh nhỏ tuổi.' },
        { label: 'Hỗ trợ từ Đậu Liêu – Thuận Lộc', value: 'Học viên khu Đậu Liêu di chuyển dọc Quốc lộ 1A lên trung tâm phường rất nhanh.' },
        { label: 'Kiểm tra lịch khóa hè', value: 'Hỏi trước lịch nhận nhóm học bơi cơ bản vào khung giờ mát buổi chiều.' },
      ],
    },
    en: {
      advice:
        'Nam Hong Linh Ward (36.47 sq km uniting Nam Hong, Dau Lieu, and Thuan Loc) directly hosts Nhu Nam Hong Linh Pool on Nguyen Thiep Street.',
      notes: [
        { label: 'Neighborhood pool', value: 'Nhu Nam Pool on Nguyen Thiep offers shallow training water and on-duty lifeguards for children.' },
        { label: 'Quick access', value: 'Families from Dau Lieu connect quickly northward along National Highway 1A.' },
        { label: 'Summer schedule check', value: 'Ask ahead for small-group beginner timings during cooler afternoon windows.' },
      ],
    },
  },
  'hoc-boi-ha-tinh/vung-ang': {
    vi: {
      advice:
        'Phường Vũng Áng (hợp nhất Kỳ Long, Kỳ Thịnh, Kỳ Lợi, 82.98 km²) gắn liền với Khu kinh tế Vũng Áng, sử dụng điểm bơi chuẩn kề bên là Bể bơi Khách sạn Mường Thanh Grand Hà Tĩnh (Kỳ Anh) tại Kỳ Trinh.',
      notes: [
        { label: 'Bể khách sạn KKT Vũng Áng', value: 'Mường Thanh Grand Kỳ Anh (phường Kỳ Trinh cũ) phục vụ tốt cho chuyên gia, cán bộ KKT và gia đình.' },
        { label: 'Lựa chọn công lập gần đó', value: 'Với học sinh cần lớp phổ cập chi phí tiết kiệm, có thể kết hợp sang Trung tâm VHTT Thị xã Kỳ Anh ở Hưng Trí kế bên.' },
        { label: 'An toàn biển Vũng Áng', value: 'Khu vực cảng biển nước sâu nhiều luồng tàu; nhắc trẻ em tuyệt đối không xuống tắm tại vùng biển không có bãi tắm được phép.' },
      ],
    },
    en: {
      advice:
        'Vung Ang Ward (82.98 sq km uniting Ky Long, Ky Thinh, and Ky Loi) anchors the Vung Ang Economic Zone beside Muong Thanh Grand Ha Tinh (Ky Anh) Pool in Ky Trinh.',
      notes: [
        { label: 'EZ hotel facility', value: 'Muong Thanh Grand Ky Anh offers clean filtered pool access for economic-zone staff and families.' },
        { label: 'Budget youth alternative', value: 'Students looking for subsidized summer swim classes can also check Ky Anh Culture Center Pool in Hung Tri.' },
        { label: 'Port-coast safety', value: 'Keep children strictly out of deep port-area waters and train exclusively in supervised pools.' },
      ],
    },
  },
  'hoc-boi-quang-binh/lia': {
    vi: {
      advice:
        'Xã Lìa (hợp nhất xã Thanh, Thuận, Lìa – Hướng Hóa, 71.69 km²) thuộc vùng biên giới miền núi Quảng Trị cũ trong tỉnh mở rộng; danh mục tỉnh hiện tham chiếu các bể khách sạn tại Đồng Hới và Đông Hà (Mường Thanh Grand Quảng Trị).',
      notes: [
        { label: 'Khoảng cách vùng núi Hướng Hóa', value: 'Từ xã Lìa ra tới TP. Đông Hà (Mường Thanh Grand Quảng Trị) hơn 85 km theo QL9; cần cân nhắc rất kỹ trước khi sắp lịch định kỳ.' },
        { label: 'Ưu tiên cơ sở gần khu Lao Bảo – Khe Sanh', value: 'Phụ huynh nên tìm trước các bể bơi theo mùa tại thị trấn Khe Sanh hoặc Lao Bảo cho nhu cầu tập hè của học sinh.' },
        { label: 'Phòng đuối nước sông Sê Pôn', value: 'Vùng biên giới ven sông Sê Pôn và khe suối dốc cần giáo dục trẻ tuyệt đối không tắm suối mùa mưa.' },
      ],
    },
    en: {
      advice:
        'Lia Commune (71.69 sq km uniting Thanh, Thuan, and Lia in former Huong Hoa) sits along the highland border; provincial listings reference urban pools in Dong Ha and Dong Hoi.',
      notes: [
        { label: 'Long mountain distance', value: 'Dong Ha (Muong Thanh Grand Quang Tri) is over 85 km east along Highway 9; plan only for occasional city trips.' },
        { label: 'Local summer checks', value: 'For routine youth classes, inquire locally about seasonal or portable pools around Khe Sanh and Lao Bao first.' },
        { label: 'Se Pon River caution', value: 'Steep borderland streams around the Se Pon River rise rapidly during storms—never swim unsupervised.' },
      ],
    },
  },
  'hoc-boi-quang-binh/quang-tri': {
    vi: {
      advice:
        'Phường Quảng Trị (hợp nhất Phường 1, 2, 3 thị xã Quảng Trị, An Đôn, Hải Lệ, 73.33 km²) kết nối nhanh lên phía Bắc theo Quốc lộ 1A tới cụm bể TP. Đông Hà gồm Bể bơi Bốn Mùa Vincom Plaza Đông Hà, KS Mường Thanh Grand Quảng Trị và Bể bơi Hạnh Nguyên.',
      notes: [
        { label: 'Tuyến 15–20 phút lên Đông Hà', value: 'Di chuyển theo Quốc lộ 1A lên trung tâm Đông Hà (Phường 2 cũ) khá nhanh, có đủ cả bể bốn mùa trong nhà (Vincom) lẫn bể hè mái che (Hạnh Nguyên).' },
        { label: 'Chọn bể theo mùa', value: 'Mùa hè nắng gió miền Trung ưu tiên bể mái che hoặc bốn mùa Vincom; mùa mưa bão chỉ nên bơi trong nhà.' },
        { label: 'An toàn sông Thạch Hãn', value: 'Sông Thạch Hãn chảy qua trung tâm phường có đoạn nước sâu; trang bị vững kỹ năng bơi sinh tồn cho thanh thiếu nhi.' },
      ],
    },
    en: {
      advice:
        'Quang Tri Ward (73.33 sq km uniting former Quang Tri Town wards, An Don, and Hai Le) connects 15–20 minutes north along Highway 1A to Dong Ha’s Vincom Four-Season, Muong Thanh Grand, and Hanh Nguyen pools.',
      notes: [
        { label: 'Short QL1A commute', value: 'Former Ward 2 in Dong Ha provides both indoor heated options (Vincom Plaza) and shaded summer pools (Hanh Nguyen).' },
        { label: 'Seasonal match', value: 'Use Vincom’s glass-enclosed four-season pool during chilly rainy months.' },
        { label: 'Thach Han River safety', value: 'With the Thach Han River flowing through the ward, strong survival floating is vital for local youth.' },
      ],
    },
  },
  'hoc-boi-hue/an-cuu': {
    vi: {
      advice:
        'Phường An Cựu (hợp nhất An Đông, An Tây, An Cựu, 16.71 km²) tại TP. Huế sở hữu ngay hai cơ sở nổi bật ngay trong phường là Tổ hợp Bể bơi KĐT An Cựu City (đường Hoàng Quốc Việt) và Bể bơi Dolphin An Cựu (67 Tôn Thất Dương Kỵ / 45 Hồ Đắc Di).',
      notes: [
        { label: 'Hai lựa chọn tại chỗ', value: 'An Cựu City phù hợp học viên quanh Hoàng Quốc Việt; Dolphin An Cựu thuận tiện cho sinh viên và học sinh khu Hồ Đắc Di – An Tây.' },
        { label: 'Cộng đồng học đường', value: 'Nằm gần nhiều trường đại học, cao đẳng ở phía Nam sông Hương nên buổi chiều khá nhộn nhịp.' },
        { label: 'Lưu ý mùa mưa Huế', value: 'Xác nhận trước tình trạng mái che và nhiệt độ nước vào giai đoạn tháng 10–12 mưa nhiều.' },
      ],
    },
    en: {
      advice:
        'An Cuu Ward (16.71 sq km uniting An Dong, An Tay, and An Cuu) in southern Hue directly hosts An Cuu City Pool Complex (Hoang Quoc Viet) and Dolphin An Cuu Pool (45 Ho Dac Di).',
      notes: [
        { label: 'Two in-ward hubs', value: 'An Cuu City serves the Hoang Quoc Viet corridor, while Dolphin sits right by Ho Dac Di student neighborhoods.' },
        { label: 'Student-hour crowds', value: 'Afternoon lanes pick up with university students; morning or midday sessions offer extra breathing room.' },
        { label: 'Hue rainy season', value: 'Verify roof coverage and water temperature during Hue’s heavy October–December rains.' },
      ],
    },
  },
  'hoc-boi-hue/huong-thuy': {
    vi: {
      advice:
        'Phường Hương Thủy (hợp nhất Thủy Lương, Thủy Châu, Thủy Tân, 33.93 km²) nằm dọc trục Quốc lộ 1A phía Nam Huế, tiếp cận nhanh tới Bể bơi Trung tâm TDTT Thị xã Hương Thủy (phường Phú Bài) và khu vực Sân vận động Hương Thủy (Thủy Dương cũ).',
      notes: [
        { label: 'Điểm học khu vực Thủy Dương – Phú Bài', value: 'Cả hai cụm bể Trung tâm TDTT Hương Thủy đều bám sát Quốc lộ 1A, rất tiện đường cho cư dân Thủy Châu và Thủy Lương.' },
        { label: 'Khóa phổ cập hè', value: 'Phù hợp học sinh rèn kỹ năng bơi ếch cơ bản và phòng tránh đuối nước vùng chiêm trũng.' },
        { label: 'Giao thông QL1A', value: 'Đường Quốc lộ 1A đoạn qua Hương Thủy xe tải nhiều; chú ý làn xe máy khi đưa trẻ đi tập.' },
      ],
    },
    en: {
      advice:
        'Huong Thuy Ward (33.93 sq km uniting Thuy Luong, Thuy Chau, and Thuy Tan) sits along National Highway 1A right beside Huong Thuy Sports Center pools in Phu Bai and former Thuy Duong.',
      notes: [
        { label: 'Corridor access', value: 'Both Huong Thuy Sports Center facilities lie directly off Highway 1A for easy rides from Thuy Chau and Thuy Luong.' },
        { label: 'Youth swim literacy', value: 'Ideal for summer breaststroke fundamentals and seasonal flood readiness.' },
        { label: 'QL1A vigilance', value: 'Stay attentive in motorbike lanes alongside freight vehicles on Highway 1A.' },
      ],
    },
  },
  'hoc-boi-hue/huong-tra': {
    vi: {
      advice:
        'Phường Hương Trà (hợp nhất Tứ Hạ, Hương Văn, Hương Vân, 14.64 km²) phía Bắc Huế có ngay Bể bơi Trung tâm Thể thao Hương Trà tại địa bàn Tứ Hạ cũ.',
      notes: [
        { label: 'Bể ngay khu Tứ Hạ', value: 'Trung tâm Thể thao Hương Trà phục vụ trực tiếp người dân Tứ Hạ, Hương Văn và Hương Vân.' },
        { label: 'An toàn sông Bồ', value: 'Hương Trà nằm bên lưu vực sông Bồ thường lên nước nhanh mùa mưa bão; trẻ nhỏ cần biết thả nổi và giữ bình tĩnh dưới nước.' },
        { label: 'Khung giờ tập hè', value: 'Nên ưu tiên ca sáng sớm hoặc cuối chiều 16:30–18:00 để tránh nắng miền Trung.' },
      ],
    },
    en: {
      advice:
        'Huong Tra Ward (14.64 sq km uniting Tu Ha, Huong Van, and Huong Van) north of central Hue hosts Huong Tra Sports Center Pool right in former Tu Ha.',
      notes: [
        { label: 'In-ward center', value: 'Huong Tra Sports Pool serves Tu Ha and surrounding neighborhoods within minutes.' },
        { label: 'Bo River awareness', value: 'Proximity to the Bo River makes early anti-drowning and floating training essential before monsoon season.' },
        { label: 'Cooler timings', value: 'Choose early mornings or 16:30–18:00 sessions to skip peak midday sun.' },
      ],
    },
  },
  'hoc-boi-hue/phu-bai': {
    vi: {
      advice:
        'Phường Phú Bài (hợp nhất Phú Bài, Thủy Phù, Phú Sơn, Dương Hòa, 344.63 km²) sở hữu ngay Bể bơi Trung tâm TDTT Thị xã Hương Thủy tại khu trung tâm Phú Bài dọc Quốc lộ 1A.',
      notes: [
        { label: 'Điểm học tại Phú Bài', value: 'Bể bơi Trung tâm TDTT Hương Thủy ở Phú Bài thuận tiện cho học sinh gần sân bay, KCN Phú Bài và Thủy Phù.' },
        { label: 'Địa bàn vùng đồi rộng', value: 'Phường rộng 344.63 km² kéo dài tận Dương Hòa – hồ Tả Trạch; cư dân các xã miền núi nên gom lịch cuối tuần xuống trung tâm.' },
        { label: 'Phòng đuối nước hồ đập', value: 'Vùng gần hồ Tả Trạch cần nghiêm cấm trẻ em bơi tự phát tại hồ thủy lợi.' },
      ],
    },
    en: {
      advice:
        'Phu Bai Ward (344.63 sq km uniting Phu Bai, Thuy Phu, Phu Son, and Duong Hoa) hosts Huong Thuy Town Sports Center Pool in central Phu Bai along QL1A.',
      notes: [
        { label: 'Town hub', value: 'Located in central Phu Bai near the industrial zone and airport, serving Thuy Phu commuters cleanly.' },
        { label: 'Vast foothill expanse', value: 'Spanning 344 sq km out to Duong Hoa, outlying families often schedule weekend lessons in town.' },
        { label: 'Reservoir caution', value: 'Reinforce strict bans on unsupervised bathing near Ta Trach Reservoir.' },
      ],
    },
  },
  'hoc-boi-hue/phu-ho': {
    vi: {
      advice:
        'Xã Phú Hồ (hợp nhất Phú Xuân, Phú Lương, Phú Hồ, 57.72 km²) nằm ở vùng đồng bằng trũng Phú Vang; danh mục thành phố tham chiếu Bể bơi Cung An Định (Phan Đình Phùng, trung tâm Huế).',
      notes: [
        { label: 'Di chuyển vào nội đô Huế', value: 'Từ khu vực Phú Hồ qua trục Tỉnh lộ 10C / Quốc lộ 49 lên đường Phan Đình Phùng (Cung An Định) mất khoảng 20–25 phút.' },
        { label: 'Lưu ý trùng tên Phú Xuân', value: 'Phường Phú Xuân cũ trên địa chỉ bể Cung An Định nằm ở nội đô Huế, khác với xã Phú Xuân (Phú Vang) trong xã sáp nhập này.' },
        { label: 'Đặc thù vùng trũng phá', value: 'Trẻ em vùng Phú Hồ – Phú Lương quanh năm tiếp xúc sông ngòi và mùa lụt nên rất cần học kỹ năng bơi ếch và đứng nước.' },
      ],
    },
    en: {
      advice:
        'Phu Ho Commune (57.72 sq km uniting Phu Xuan, Phu Luong, and Phu Ho in lowland Phu Vang) links west into central Hue toward Cung An Dinh Pool on Phan Dinh Phung Street.',
      notes: [
        { label: 'City access', value: 'Allow 20–25 minutes along TL10C / QL49 into downtown Hue’s Cung An Dinh area.' },
        { label: 'Name note', value: 'Distinguish downtown Phu Xuan Ward (near Cung An Dinh) from the rural Phu Xuan sector merged into Phu Ho.' },
        { label: 'Floodplain survival', value: 'Lowland delta communities benefit enormously from teaching children breaststroke endurance and water treading.' },
      ],
    },
  },
  'hoc-boi-hue/phu-xuan': {
    vi: {
      advice:
        'Phường Phú Xuân (hợp nhất Gia Hội, Phú Hậu, Tây Lộc, Thuận Lộc, Thuận Hòa, Đông Ba, 10.38 km²) bao trọn khu vực Kinh thành Huế và Gia Hội, kết nối qua cầu Trường Tiền hoặc Phú Xuân sang Bể bơi Cung An Định (Phan Đình Phùng).',
      notes: [
        { label: 'Qua cầu sang Bờ Nam', value: 'Cung An Định (đường Phan Đình Phùng) nằm ngay phía Bờ Nam sông Hương, chỉ cách khu Đông Ba – Kinh thành khoảng 5–10 phút.' },
        { label: 'Hồ thành nội & sông Hương', value: 'Sống cạnh hệ thống hào thành nội và sông Đông Ba – Hương, trẻ em trong phường cần biết bơi căn bản từ tiểu học.' },
        { label: 'Đường phố giờ cao điểm', value: 'Các cầu bắc qua sông Hương đông vào khung 17:00–18:00; chọn ca sáng hoặc sau 18:15 sẽ thoải mái hơn.' },
      ],
    },
    en: {
      advice:
        'Phu Xuan Ward (10.38 sq km uniting Hue’s historic Citadel wards, Gia Hoi, and Dong Ba) connects right across the Perfume River bridges to Cung An Dinh Pool on Phan Dinh Phung.',
      notes: [
        { label: 'Quick river crossing', value: 'Cung An Dinh on the South Bank is just 5–10 minutes from Dong Ba and the Imperial Citadel.' },
        { label: 'Moat & river safety', value: 'Living beside citadel moats and the Perfume River makes elementary swim competency a top priority.' },
        { label: 'Bridge rush hours', value: 'Avoid 17:00–18:00 bridge congestion by aiming for morning or post-18:15 classes.' },
      ],
    },
  },
  'hoc-boi-hue/thuan-an': {
    vi: {
      advice:
        'Phường Thuận An (hợp nhất Thuận An, Phú Hải, Phú Thuận, 16.11 km²) ở vùng cửa biển – đầm phá Tam Giang sở hữu ngay Bể bơi Bãi Biển Thuận An trên đường Kinh Dương Vương.',
      notes: [
        { label: 'Bể ngay tại chỗ', value: 'Bể bơi Bãi Biển Thuận An (đường Kinh Dương Vương) thuận tiện cho học sinh và gia đình ven biển không phải đi vào nội thành Huế.' },
        { label: 'An toàn biển – phá Tam Giang', value: 'Vùng cửa biển Thuận An sóng gió thay đổi theo mùa; ưu tiên rèn kỹ năng thở nhịp và xử lý sóng trong môi trường hồ bơi trước.' },
        { label: 'Mùa gió chướng', value: 'Mùa đông gió biển thổi mạnh, bể ngoài trời ven biển chỉ phù hợp tập vào các tháng nắng ấm.' },
      ],
    },
    en: {
      advice:
        'Thuan An Ward (16.11 sq km uniting Thuan An, Phu Hai, and Phu Thuan along the Tam Giang lagoon and coast) directly hosts Thuan An Beach Pool on Kinh Duong Vuong Street.',
      notes: [
        { label: 'Coastal venue', value: 'Thuan An Beach Pool saves local coastal families a 15 km trip inland to central Hue.' },
        { label: 'Lagoon & surf caution', value: 'Strong tidal currents near Thuan An inlet require solid pool-honed breathing and treading skills first.' },
        { label: 'Seasonal winds', value: 'Best used during calmer spring–summer months rather than chilly monsoon gusts.' },
      ],
    },
  },
  'hoc-boi-hue/thuy-xuan': {
    vi: {
      advice:
        'Phường Thủy Xuân (hợp nhất Thủy Biều, Thủy Bằng, Thủy Xuân, 37.14 km²) có không gian đồi thông thoáng mát, quy tụ hai điểm bơi ngay trong phường là Bể bơi Thiên nhiên BLUE Thủy Xuân (Kiệt 129 Trần Thái Tông) và Bể bơi Sinh thái Làng Hành Hương (130 Minh Mạng).',
      notes: [
        { label: 'Hai lựa chọn xanh mát', value: 'BLUE Thủy Xuân (Kiệt 129 Trần Thái Tông) gần gũi để tập bơi thường xuyên; Làng Hành Hương (130 Minh Mạng) phù hợp không gian yên tĩnh chuẩn nghỉ dưỡng.' },
        { label: 'Kiểm tra lối kiệt và vé', value: 'Với BLUE Thủy Xuân hỏi trước chỗ đậu xe trong kiệt; với Làng Hành Hương kiểm tra giá vé ngày cho khách không lưu trú.' },
        { label: 'Khí hậu đồi Thiên An', value: 'Chiều muộn ở vùng Thủy Bằng – Thủy Xuân dịu mát nhanh, chuẩn bị khăn lau khô cho trẻ ngay sau khi lên bờ.' },
      ],
    },
    en: {
      advice:
        'Thuy Xuan Ward (37.14 sq km uniting Thuy Bieu, Thuy Bang, and Thuy Xuan) features two peaceful in-ward venues: BLUE Thuy Xuan Natural Pool (Alley 129 Tran Thai Tong) and Pilgrimage Village Pool (130 Minh Mang).',
      notes: [
        { label: 'Local nature pools', value: 'BLUE Thuy Xuan suits frequent neighborhood sessions, while Pilgrimage Village offers resort-grade serenity.' },
        { label: 'Check access details', value: 'Verify lane parking in Alley 129 and non-guest day-pass rules at Pilgrimage Village reception.' },
        { label: 'Hillside breeze', value: 'Pack a dry towel as evening breezes cool quickly across the pine-covered hills.' },
      ],
    },
  },
  'hoc-boi-da-nang/an-hai': {
    vi: {
      advice:
        'Phường An Hải (hợp nhất Phước Mỹ, An Hải Bắc, An Hải Nam, 7.37 km²) nằm dọc bờ Đông sông Hàn đến biển Mỹ Khê, sở hữu ngay Bể bơi nước ấm Meliá Vinpearl Danang Riverfront tại 341 Trần Hưng Đạo.',
      notes: [
        { label: 'Bể nước ấm bờ sông Hàn', value: 'Meliá Vinpearl Danang Riverfront (341 Trần Hưng Đạo) thuận tiện cho cư dân Sơn Trà học bơi nước ấm ngay cả mùa mưa gió miền Trung.' },
        { label: 'Kiểm tra vé khách ngoài', value: 'Gọi trước lễ tân khách sạn xác nhận chính sách bán vé bơi lượt hoặc gói hội viên.' },
        { label: 'An toàn biển Mỹ Khê', value: 'Gần bãi tắm Phước Mỹ, phụ huynh nên rèn cho trẻ kỹ năng nhận biết dòng chảy xa bờ và đứng nước bền.' },
      ],
    },
    en: {
      advice:
        'An Hai Ward (7.37 sq km uniting Phuoc My, An Hai Bac, and An Hai Nam) spans from the Han Riverfront to My Khe Beach, anchored by Melia Vinpearl Danang Riverfront’s heated pool at 341 Tran Hung Dao.',
      notes: [
        { label: 'Riverfront heated water', value: 'Melia Vinpearl (341 Tran Hung Dao) ensures warm indoor swimming even during Da Nang’s autumn-winter storms.' },
        { label: 'Visitor policy', value: 'Call hotel reception beforehand to confirm day-pass pricing and public hours.' },
        { label: 'Beach safety', value: 'Near Phuoc My surf, complement pool skills with rip-current awareness for kids.' },
      ],
    },
  },
  'hoc-boi-da-nang/an-khe': {
    vi: {
      advice:
        'Phường An Khê (hợp nhất Hòa An, Hòa Phát, An Khê, 57.44 km²) ở phía Tây nội đô Đà Nẵng có điểm tập tại chỗ rất tiện lợi là Hồ bơi Thanh Khê trên đường Nguyễn Phước Thái.',
      notes: [
        { label: 'Bể ngay khu An Khê', value: 'Hồ bơi Thanh Khê (đường Nguyễn Phước Thái) chỉ cách Hòa An và khu vực Ngã Ba Huế vài phút đi xe.' },
        { label: 'Phù hợp học sinh', value: 'Phù hợp các khóa học bơi hè chi phí phổ thông cho học sinh quanh Thanh Khê – Cẩm Lệ.' },
        { label: 'Lưu ý nút giao Ngã Ba Huế', value: 'Học viên đi qua cầu vượt Ngã Ba Huế giờ cao điểm chiều nên chủ động sớm 10 phút.' },
      ],
    },
    en: {
      advice:
        'An Khe Ward (57.44 sq km uniting Hoa An, Hoa Phat, and An Khe) in western Da Nang directly hosts Thanh Khe Swimming Pool on Nguyen Phuoc Thai Street.',
      notes: [
        { label: 'In-ward convenience', value: 'Thanh Khe Pool on Nguyen Phuoc Thai sits minutes from Hoa An and the Hue Intersection.' },
        { label: 'Student-friendly classes', value: 'Well suited for affordable summer youth lessons across western districts.' },
        { label: 'Interchange traffic', value: 'Allow a 10-minute buffer around Nga Ba Hue Overpass during evening rush hours.' },
      ],
    },
  },
  'hoc-boi-da-nang/dien-ban': {
    vi: {
      advice:
        'Phường Điện Bàn (hợp nhất Điện Phương, Điện Minh, Vĩnh Điện, 19.78 km²) thuộc vùng Điện Bàn mở rộng của Đà Nẵng mới, sở hữu ngay Hồ bơi Trung tâm Văn hóa Thể thao Điện Bàn tại khu Vĩnh Điện.',
      notes: [
        { label: 'Bể ngay trung tâm Vĩnh Điện', value: 'Trung tâm VHTT Điện Bàn thuận tiện cho học sinh từ Điện Phương, Điện Minh đến tập bơi theo lớp phổ cập.' },
        { label: 'An toàn sông Thu Bồn – Vĩnh Điện', value: 'Khu vực có nhiều nhánh sông Thu Bồn, rất cần trang bị kỹ năng bơi phòng đuối nước cho trẻ tiểu học.' },
        { label: 'Khung giờ tập hợp lý', value: 'Nên đi ca sáng trước 08:00 hoặc sau 16:30 để tránh nắng gió miền Trung.' },
      ],
    },
    en: {
      advice:
        'Dien Ban Ward (19.78 sq km uniting Dien Phuong, Dien Minh, and Vinh Dien) in expanded Da Nang hosts Dien Ban Culture & Sports Center Pool right in Vinh Dien.',
      notes: [
        { label: 'Local central hub', value: 'Dien Ban Sports Center Pool serves families across Dien Phuong and Dien Minh.' },
        { label: 'Thu Bon basin safety', value: 'Surrounding Thu Bon river branches make early swim literacy essential for primary schoolers.' },
        { label: 'Sun-smart hours', value: 'Opt for pre-08:00 mornings or post-16:30 late afternoons.' },
      ],
    },
  },
  'hoc-boi-da-nang/hoa-vang': {
    vi: {
      advice:
        'Xã Hòa Vang (hợp nhất Hòa Phong và Hòa Phú, 107.61 km²) có địa điểm trung tâm là Hồ bơi Trung tâm Thể thao Hòa Vang ngay Khu Hành chính Túy Loan.',
      notes: [
        { label: 'Bể khu Túy Loan', value: 'Hồ bơi Trung tâm Thể thao Hòa Vang rất gần cho cư dân Hòa Phong di chuyển theo Quốc lộ 14B.' },
        { label: 'Học viên từ Hòa Phú', value: 'Học sinh vùng đồi Hòa Phú theo đường Bà Nà – Suối Mơ hoặc QL14G xuống Túy Loan khoảng 15–20 phút.' },
        { label: 'Phòng đuối nước khe suối', value: 'Khu vực nhiều suối đá du lịch vùng Hòa Phú nên nhắc trẻ tuyệt đối tuân thủ bơi ở hồ có cứu hộ.' },
      ],
    },
    en: {
      advice:
        'Hoa Vang Commune (107.61 sq km uniting Hoa Phong and Hoa Phu) centers around Hoa Vang Sports Center Pool in the Tuy Loan Administrative Center.',
      notes: [
        { label: 'Tuy Loan hub', value: 'Hoa Vang Sports Center Pool is easily reached from Hoa Phong along National Highway 14B.' },
        { label: 'Hoa Phu access', value: 'Students descending from foothill Hoa Phu via QL14G reach Tuy Loan in 15–20 minutes.' },
        { label: 'Stream caution', value: 'Discourage unsupervised wading in rocky upland streams around Hoa Phu tourism spots.' },
      ],
    },
  },
  'hoc-boi-da-nang/hoa-xuan': {
    vi: {
      advice:
        'Phường Hòa Xuân (hợp nhất Hòa Xuân, Hòa Châu, Hòa Phước, 27.96 km²) ở phía Nam Đà Nẵng có hai cơ sở tại chỗ là Hồ bơi Caribe Hòa Xuân (ngã tư Diên Hồng – Vũ Đình Liên) và Hồ bơi Bệnh viện Y học Cổ truyền Đà Nẵng (đường Đinh Gia Trinh).',
      notes: [
        { label: 'Hai lựa chọn trong khu đô thị', value: 'Hồ bơi Caribe phù hợp không gian sôi nổi quanh KĐT Hòa Xuân; hồ Bệnh viện YHCT trên đường Đinh Gia Trinh yên tĩnh hơn.' },
        { label: 'Thuận tiện Hòa Châu – Hòa Phước', value: 'Cư dân phía Nam qua cầu Cẩm Lệ hoặc trục Phạm Hùng tiếp cận hai bể chỉ mất 5–10 phút.' },
        { label: 'An toàn sông Cẩm Lệ – Cầu Đỏ', value: 'Trẻ em sống trong khu đô thị ven sông nên thành thạo cả kỹ năng đứng nước lẫn bơi ếch.' },
      ],
    },
    en: {
      advice:
        'Hoa Xuan Ward (27.96 sq km uniting Hoa Xuan, Hoa Chau, and Hoa Phuoc) offers two convenient in-ward pools: Caribe Hoa Xuan Pool and Da Nang Traditional Medicine Hospital Pool.',
      notes: [
        { label: 'Dual local options', value: 'Caribe Pool (Dien Hong – Vu Dinh Lien) anchors KDT Hoa Xuan, while Dinh Gia Trinh’s hospital pool offers a quieter pace.' },
        { label: 'Southern reach', value: 'Just 5–10 minutes from Hoa Chau and Hoa Phuoc via Pham Hung Road.' },
        { label: 'Riverside caution', value: 'Pair pool lessons with survival floating habits for youth near the Cam Le and Cau Do rivers.' },
      ],
    },
  },
  'hoc-boi-da-nang/hoi-an': {
    vi: {
      advice:
        'Phường Hội An (hợp nhất Minh An, Cẩm Phô, Sơn Phong, Cẩm Nam, Cẩm Kim, 11.07 km²) sở hữu ngay Hồ bơi Almanity Hoi An Wellness Resort tại 326 Lý Thường Kiệt.',
      notes: [
        { label: 'Hồ trung tâm Hội An', value: 'Almanity Hoi An Resort (326 Lý Thường Kiệt) nằm ngay rìa phố cổ, thuận tiện di chuyển từ Cẩm Phô và Sơn Phong.' },
        { label: 'Hỏi trước vé khách ngoài', value: 'Vì là khu nghỉ dưỡng wellness, cần gọi hỏi lễ tân chính sách bán vé lượt hoặc gói bơi tháng cho cư dân.' },
        { label: 'An toàn sông Hoài – Cẩm Kim', value: 'Trẻ em khu Cẩm Nam – Cẩm Kim bao quanh bởi sông Thu Bồn rất cần thành thạo bơi tự cứu trước mùa mưa lũ.' },
      ],
    },
    en: {
      advice:
        'Hoi An Ward (11.07 sq km uniting Minh An, Cam Pho, Son Phong, Cam Nam, and Cam Kim) hosts Almanity Hoi An Wellness Resort Pool right at 326 Ly Thuong Kiet.',
      notes: [
        { label: 'Central Hoi An venue', value: 'Conveniently positioned at 326 Ly Thuong Kiet near Cam Pho and Son Phong.' },
        { label: 'Resort day-pass check', value: 'Confirm non-guest day passes or monthly access packages directly with Almanity reception.' },
        { label: 'Island-ward safety', value: 'Surrounded by the Hoai and Thu Bon rivers, youth in Cam Nam and Cam Kim benefit hugely from early swim training.' },
      ],
    },
  },
  'hoc-boi-da-nang/lien-chieu': {
    vi: {
      advice:
        'Phường Liên Chiểu (hợp nhất Hòa Khánh Bắc và phần Hòa Liên, 41.19 km²) có địa điểm trọng tâm là Hồ bơi Trường Đại học Bách Khoa Đà Nẵng ngay Số 54 Nguyễn Lương Bằng.',
      notes: [
        { label: 'Bể ngay trục Nguyễn Lương Bằng', value: 'Hồ bơi ĐH Bách Khoa Đà Nẵng (54 Nguyễn Lương Bằng) rất tiện cho sinh viên và học sinh quanh Hòa Khánh Bắc.' },
        { label: 'Kiểm tra lịch mở cửa cộng đồng', value: 'Hỏi trước bảo vệ/ban quản lý hồ khung giờ phục vụ khách ngoài so với lịch dạy giáo dục thể chất sinh viên.' },
        { label: 'Giao thông xe tải đường QL1A', value: 'Đường Nguyễn Lương Bằng lưu lượng xe chở hàng hướng hầm Hải Vân khá lớn; cần cẩn trọng khi qua đường.' },
      ],
    },
    en: {
      advice:
        'Lien Chieu Ward (41.19 sq km uniting Hoa Khanh Bac and part of Hoa Lien) is anchored by Da Nang University of Science & Technology Pool at 54 Nguyen Luong Bang.',
      notes: [
        { label: 'Campus hub', value: 'Located directly on Nguyen Luong Bang, convenient for students and Hoa Khanh Bac households.' },
        { label: 'Public-hour check', value: 'Verify external visitor hours around university physical-education schedules.' },
        { label: 'Road caution', value: 'Stay alert for heavy freight traffic along Nguyen Luong Bang leading toward Hai Van Tunnel.' },
      ],
    },
  },
  'hoc-boi-da-nang/son-tra': {
    vi: {
      advice:
        'Phường Sơn Trà (hợp nhất Thọ Quang, Nại Hiên Đông, Mân Thái, 56.03 km²) có hai lựa chọn chất lượng ở khu vực bán đảo và sông Hàn là Bể bơi Cen Skills – KS Mường Thanh Grand (962 Ngô Quyền) và Bể bơi nước ấm Meliá Vinpearl Danang Riverfront (341 Trần Hưng Đạo).',
      notes: [
        { label: 'Học có HLV ở Ngô Quyền', value: 'Cen Skills tại tầng 4 KS Mường Thanh Grand (962 Ngô Quyền) chuyên nghiệp về các lớp học bơi kèm cho người lớn và trẻ em.' },
        { label: 'Tùy chọn nước ấm Trần Hưng Đạo', value: 'Meliá Vinpearl Riverfront (341 Trần Hưng Đạo) phù hợp khi muốn tập nước ấm những ngày gió Đông Bắc.' },
        { label: 'An toàn biển Thọ Quang – Mân Thái', value: 'Khu vực ngư dân và bãi biển vịnh Đà Nẵng nhiều luồng nước; nên rèn cho trẻ kỹ năng nổi ngửa vững.' },
      ],
    },
    en: {
      advice:
        'Son Tra Ward (56.03 sq km uniting Tho Quang, Nai Hien Dong, and Man Thai) connects south along Ngo Quyen and Tran Hung Dao to Cen Skills – Muong Thanh Grand Pool and Melia Vinpearl’s heated pool.',
      notes: [
        { label: 'Coached program', value: 'Cen Skills (4th floor, 962 Ngo Quyen) specializes in structured beginner and stroke-refinement classes.' },
        { label: 'Heated winter backup', value: 'Melia Vinpearl (341 Tran Hung Dao) keeps heated water comfortable during coastal winter squalls.' },
        { label: 'Bay-coast safety', value: 'Reinforce calm back-floating alongside pool courses for youth near Man Thai and Tho Quang shores.' },
      ],
    },
  },
  'hoc-boi-da-nang/tam-ky': {
    vi: {
      advice:
        'Phường Tam Kỳ (hợp nhất An Mỹ, An Xuân, Trường Xuân, 8.36 km²) là trung tâm đô thị phía Nam Đà Nẵng mở rộng, sở hữu ngay Hồ bơi Trung tâm Thể thao Tỉnh Quảng Nam trên đường Trần Quý Cáp.',
      notes: [
        { label: 'Bể ngay trung tâm Tam Kỳ', value: 'Hồ bơi Trung tâm Thể thao đường Trần Quý Cáp phục vụ trực tiếp học sinh và người dân nội thị Tam Kỳ.' },
        { label: 'Luyện sức bền thể thao', value: 'Quy mô bể công lập đạt chuẩn giúp thanh thiếu niên tập bơi đường dài và thi giải phong trào.' },
        { label: 'Đi vào giờ mát', value: 'Tránh ca trưa – đầu chiều nắng gắt; buổi sáng 05:30–07:30 và chiều muộn sau 16:30 rất thoáng.' },
      ],
    },
    en: {
      advice:
        'Tam Ky Ward (8.36 sq km uniting An My, An Xuan, and Truong Xuan) in southern expanded Da Nang hosts the Quang Nam Sports Center Pool right on Tran Quy Cap Street.',
      notes: [
        { label: 'Central civic pool', value: 'Located on Tran Quy Cap Street within easy reach of all downtown Tam Ky neighborhoods.' },
        { label: 'Athletic laps', value: 'Standard competition layout supports endurance lap swimmers and school-team practice.' },
        { label: 'Best hours', value: 'Target 05:30–07:30 mornings or post-16:30 afternoons to dodge harsh afternoon sun.' },
      ],
    },
  },
  'hoc-boi-da-nang/tay-ho': {
    vi: {
      advice:
        'Xã Tây Hồ (hợp nhất Tam An, Tam Thành, Tam Phước, Tam Lộc – Phú Ninh, 75.67 km²) thuộc vùng Phú Ninh mở rộng của Đà Nẵng; danh mục toàn thành phố tham chiếu cụm hồ chuẩn quốc gia như Hồ bơi Trường ĐH Thể dục Thể thao Đà Nẵng (44 Dũng Sĩ Thanh Khê).',
      notes: [
        { label: 'Lưu ý khoảng cách Phú Ninh – Thanh Khê', value: 'Trường ĐH TDTT Đà Nẵng nằm ở nội thành Đà Nẵng (cách vùng Phú Ninh – Tam Kỳ khoảng 65–70 km); chủ yếu mang tính tham khảo cấp thành phố.' },
        { label: 'Phương án học gần hàng ngày', value: 'Với nhu cầu học hàng tuần cho trẻ em Tây Hồ – Phú Ninh, đi về Hồ bơi Trung tâm Thể thao tại Tam Kỳ (đường Trần Quý Cáp) chỉ mất khoảng 15 phút.' },
        { label: 'Cảnh giác hồ Phú Ninh', value: 'Tuyệt đối không cho trẻ tắm tự phát tại các khu vực kênh chính và lòng hồ Phú Ninh.' },
      ],
    },
    en: {
      advice:
        'Tay Ho Commune (75.67 sq km uniting Tam An, Tam Thanh, Tam Phuoc, and Tam Loc in former Phu Ninh) includes Da Nang’s citywide reference to the Sports University Pool (44 Dung Si Thanh Khe).',
      notes: [
        { label: 'Distance clarity', value: 'Da Nang Sports University sits 65–70 km north in downtown Da Nang; treat it as a municipal benchmark.' },
        { label: 'Closer daily hub', value: 'For routine weekday classes, Tam Ky’s Sports Center Pool on Tran Quy Cap is just ~15 minutes east.' },
        { label: 'Lake safety', value: 'Enforce strict no-swimming rules around Phu Ninh Lake and irrigation main canals.' },
      ],
    },
  },
  'hoc-boi-da-nang/thanh-khe': {
    vi: {
      advice:
        'Phường Thanh Khê (hợp nhất Xuân Hà, Chính Gián, Thạc Gián, Thanh Khê Tây, Thanh Khê Đông, 7.92 km²) quy tụ ngay hai cơ sở quen thuộc: Hồ bơi Trường Đại học Thể dục Thể thao Đà Nẵng (44 Dũng Sĩ Thanh Khê) và Hồ bơi Thanh Khê (Nguyễn Phước Thái).',
      notes: [
        { label: 'Lựa chọn chuyên sâu tại ĐH TDTT', value: 'Hồ bơi ĐH TDTT Đà Nẵng (44 Dũng Sĩ Thanh Khê) rất mạnh về đào tạo kỹ thuật chuẩn cùng đội ngũ chuyên môn.' },
        { label: 'Hồ dân sinh gần kề', value: 'Hồ bơi Thanh Khê ở khu Thanh Khê Tây – An Khê thuận tiện đăng ký lớp phổ cập mùa hè.' },
        { label: 'Mặt bằng đỗ xe', value: 'Kiểm tra quy định gửi xe tại cổng trường ĐH TDTT khi đến bơi vào khung giờ chiều tối.' },
      ],
    },
    en: {
      advice:
        'Thanh Khe Ward (7.92 sq km uniting Xuan Ha, Chinh Gian, Thac Gian, Thanh Khe Tay, and Thanh Khe Dong) features both Da Nang Sports University Pool (44 Dung Si Thanh Khe) and Thanh Khe Pool (Nguyen Phuoc Thai).',
      notes: [
        { label: 'Technical coaching hub', value: 'Da Nang Sports University Pool (44 Dung Si Thanh Khe) delivers structured technique coaching.' },
        { label: 'Community option', value: 'Thanh Khe Pool nearby serves budget-friendly summer beginner intakes cleanly.' },
        { label: 'Campus parking', value: 'Check visitor bike parking instructions at the university gate during evening sessions.' },
      ],
    },
  },
  'hoc-boi-da-nang/thu-bon': {
    vi: {
      advice:
        'Xã Thu Bồn (hợp nhất Duy Châu, Duy Hòa, Duy Phú, Duy Tân – Duy Xuyên, 108.77 km²) kết nối trong danh mục Đà Nẵng mở rộng tới Bể bơi Quân khu 5 (Số 7 Duy Tân, Hải Châu).',
      notes: [
        { label: 'Lưu ý địa danh Duy Tân', value: 'Bể bơi Quân khu 5 nằm trên đường Duy Tân ở quận Hải Châu cũ (cách vùng Duy Tân – Duy Xuyên khoảng 40 km).' },
        { label: 'Lựa chọn gần trục hơn', value: 'Để học đều trong tuần từ Duy Hòa – Duy Châu, phụ huynh có thể cân nhắc xuống Hồ bơi Trung tâm VHTT Điện Bàn (Vĩnh Điện) hoặc khu Hội An sẽ đỡ xa hơn đi ra Hải Châu.' },
        { label: 'An toàn sông Thu Bồn', value: 'Xã ven hạ lưu sông Thu Bồn có bãi bồi thay đổi dòng chảy; trẻ nhỏ cần biết bơi cơ bản sớm.' },
      ],
    },
    en: {
      advice:
        'Thu Bon Commune (108.77 sq km uniting Duy Chau, Duy Hoa, Duy Phu, and Duy Tan in former Duy Xuyen) references Military Region 5 Pool (7 Duy Tan, Hai Chau) across the merged city.',
      notes: [
        { label: 'Name clarification', value: 'Military Region 5 sits on Duy Tan Street in central Hai Chau (~40 km north), separate from rural Duy Tan.' },
        { label: 'Shorter local ride', value: 'For frequent weekday lessons, pools in neighboring Dien Ban (Vinh Dien) or Hoi An reduce commute time.' },
        { label: 'Thu Bon River safety', value: 'Shifting river sandbars along the lower Thu Bon require strong youth pool-safety training.' },
      ],
    },
  },
  'hoc-boi-quang-ngai/cam-thanh': {
    vi: {
      advice:
        'Phường Cẩm Thành (hợp nhất Nguyễn Nghiêm, Trần Hưng Đạo, Nghĩa Chánh, Chánh Lộ, 7.93 km²) là trung tâm TP. Quảng Ngãi cũ, nơi đặt Bể bơi Khách sạn Central Quảng Ngãi ngay Số 01 đường Lê Lợi (Chánh Lộ).',
      notes: [
        { label: 'Bể trung tâm đường Lê Lợi', value: 'Bể bơi KS Central Quảng Ngãi thuận tiện cho người đi làm khu Nguyễn Nghiêm – Chánh Lộ với phòng thay đồ và khăn tắm sạch sẽ.' },
        { label: 'Lựa chọn công lập gần bên', value: 'Ngoài KS Central, học sinh có thể qua Hồ bơi TT Thanh Thiếu Nhi Diên Hồng ngay đường Hùng Vương kế cận.' },
        { label: 'Xác nhận vé khách ngoài', value: 'Hỏi trước lễ tân khách sạn mức vé lượt và độ sâu khu vực bơi trước khi dẫn trẻ nhỏ đi cùng.' },
      ],
    },
    en: {
      advice:
        'Cam Thanh Ward (7.93 sq km uniting Nguyen Nghiem, Tran Hung Dao, Nghia Chanh, and Chanh Lo) forms central Quang Ngai City and directly hosts Central Hotel Pool at 01 Le Loi.',
      notes: [
        { label: 'Downtown convenience', value: 'Central Hotel Pool offers clean locker facilities right at 01 Le Loi, minutes from Nguyen Nghiem.' },
        { label: 'Youth nearby alternative', value: 'Students can also visit Dien Hong Youth Center Pool just blocks away on Hung Vuong Street.' },
        { label: 'Front-desk check', value: 'Verify non-guest admission rates and pool depth markers before bringing young kids.' },
      ],
    },
  },
  'hoc-boi-quang-ngai/dak-bla': {
    vi: {
      advice:
        'Phường Đăk Bla (hợp nhất Trần Hưng Đạo, Lê Lợi, Nguyễn Trãi – TP. Kon Tum cũ, 14.98 km²) nay thuộc tỉnh Quảng Ngãi mở rộng; danh mục cấp tỉnh tham chiếu Bể bơi Khách sạn Central Quảng Ngãi (01 Lê Lợi, Quảng Ngãi).',
      notes: [
        { label: 'Lưu ý sáp nhập Kon Tum – Quảng Ngãi', value: 'Địa chỉ 01 Lê Lợi của KS Central nằm ở trung tâm TP. Quảng Ngãi (cách Đăk Bla – Kon Tum hơn 170 km đường đèo).' },
        { label: 'Lựa chọn ngay tại khu vực Kon Tum', value: 'Với người dân Đăk Bla, tập luyện hàng ngày tại Bể bơi TT HL&TĐ TDTT Kon Tum (Phan Chu Trinh) hoặc KS Indochine Kon Tum (30 Bạch Đằng) ngay gần nhà thực tế thuận tiện tuyệt đối hơn.' },
        { label: 'An toàn sông Đăk Bla', value: 'Sông Đăk Bla mùa mưa nước xiết; luôn dạy trẻ kỹ năng nổi ngửa và tránh xuống bờ sông trơn trượt.' },
      ],
    },
    en: {
      advice:
        'Dak Bla Ward (14.98 sq km uniting former Kon Tum’s Tran Hung Dao, Le Loi, and Nguyen Trai wards) carries the merged-province link to Central Hotel Pool on Le Loi Street in coastal Quang Ngai.',
      notes: [
        { label: 'Merged-province geography', value: 'Note that Central Hotel (01 Le Loi, Quang Ngai) lies ~170 km east down the pass; do not confuse the street names.' },
        { label: 'Right inside Kon Tum', value: 'For everyday practice in Dak Bla, use Kon Tum Provincial Sports Center (Phan Chu Trinh) or Indochine Hotel (30 Bach Dang) minutes away.' },
        { label: 'Dak Bla River safety', value: 'Keep youth safe from steep slippery banks and fast wet-season Dak Bla currents.' },
      ],
    },
  },
  'hoc-boi-quang-ngai/dak-cam': {
    vi: {
      advice:
        'Phường Đăk Cấm (hợp nhất Ngô Mây, Duy Tân, Đăk Cấm – Kon Tum, 66.33 km²) nằm ở cửa ngõ phía Bắc đô thị Kon Tum; danh mục tham chiếu mở rộng có liệt kê cơ sở trường quốc tế ở tuyến duyên hải như Duy Tân Phú Yên.',
      notes: [
        { label: 'Phân biệt địa danh Duy Tân', value: 'Hồ bơi Trường Quốc tế Duy Tân nằm ở Đại lộ Hùng Vương (Tuy Hòa), cách Kon Tum rất xa; chỉ mang tính đối chiếu danh mục liên vùng.' },
        { label: 'Điểm học ngay tại chỗ', value: 'Học viên Đăk Cấm – Ngô Mây nên chọn Bể bơi TT TDTT Kon Tum trên đường Phan Chu Trinh hoặc KS Indochine (Bạch Đằng) ngay nội thành Kon Tum chỉ cách 5–10 phút.' },
        { label: 'Khí hậu cao nguyên', value: 'Sáng sớm mùa lạnh ở Đăk Cấm nhiệt độ xuống thấp; ưu tiên bơi vào khung 10:00–16:00 những ngày nắng ấm.' },
      ],
    },
    en: {
      advice:
        'Dak Cam Ward (66.33 sq km uniting Ngo May, Duy Tan, and Dak Cam in northern Kon Tum) carries a cross-region catalog entry referencing Duy Tan School Pool in Tuy Hoa.',
      notes: [
        { label: 'Name clarification', value: 'Duy Tan International School Pool is on the Tuy Hoa coast; do not confuse it with Kon Tum’s Duy Tan sector.' },
        { label: 'Immediate local pools', value: 'Students in Dak Cam should go 5–10 minutes south to Kon Tum Sports Center (Phan Chu Trinh) or Indochine Hotel.' },
        { label: 'Highland sun window', value: 'Target sunny late mornings to mid-afternoons (10:00–16:00) for outdoor highland pools.' },
      ],
    },
  },
  'hoc-boi-quang-ngai/kon-plong': {
    vi: {
      advice:
        'Xã Kon Plông (hợp nhất Ngọk Tem, Hiếu, Pờ Ê, 556.8 km²) nằm trên cao nguyên Măng Đen mở rộng; danh mục cấp tỉnh liệt kê các bể công lập lớn tại trung tâm thành phố như TT Thanh Thiếu Nhi Diên Hồng (Quảng Ngãi).',
      notes: [
        { label: 'Đặc thù vùng cao 556 km²', value: 'Khu vực Măng Đen – Kon Plông cách TP. Quảng Ngãi hơn 100 km và cách Kon Tum hơn 50 km qua đèo Violak / Măng Đen.' },
        { label: 'Lựa chọn thời tiết se lạnh', value: 'Khí hậu Kon Plông mát lạnh quanh năm; phụ huynh ưu tiên kiểm tra các bể nước ấm trong khuôn viên khu nghỉ dưỡng Măng Đen hoặc tranh thủ học hè khi xuống đồng bằng.' },
        { label: 'Cẩn trọng thác suối', value: 'Vùng nhiều thác suối đá trơn và hồ thủy điện Đăk Đrinh; nhắc trẻ không xuống suối sâu tự phát.' },
      ],
    },
    en: {
      advice:
        'Kon Plong Commune (556.8 sq km uniting Ngok Tem, Hieu, and Po E on the Mang Den plateau) links provincially to flagship youth pools such as Dien Hong Center in Quang Ngai.',
      notes: [
        { label: 'Remote plateau factor', value: 'Situated over 50–100 km across mountain passes from Kon Tum and Quang Ngai urban centers.' },
        { label: 'Cool highland climate', value: 'Look for heated resort pools around Mang Den or schedule intensive holiday courses when visiting lowlands.' },
        { label: 'Waterfall & stream caution', value: 'Slippery rocky waterfalls and steep rivers around Dak Drinh demand strict supervision.' },
      ],
    },
  },
  'hoc-boi-quang-ngai/kon-tum': {
    vi: {
      advice:
        'Phường Kon Tum (hợp nhất Quang Trung, Quyết Thắng, Thắng Lợi, Trường Chinh, Thống Nhất, 19.14 km²) là trung tâm đô thị Kon Tum; danh mục tham chiếu toàn miền nhắc tới cụm thanh thiếu nhi chuẩn 1.250m² như Phú Yên Cơ sở 2.',
      notes: [
        { label: 'Điểm học ngay tại phường Quyết Thắng', value: 'Ngay trong địa bàn phường Kon Tum mới có Bể bơi TT HL&TĐ TDTT Kon Tum (Phan Chu Trinh, Quyết Thắng) dài 50m và Hồ bơi KS Indochine (30 Bạch Đằng).' },
        { label: 'Tối ưu đi lại nội thị', value: 'Người dân không cần đi xa liên tỉnh mà có thể đăng ký học bơi hè ngay trên đường Phan Chu Trinh.' },
        { label: 'Chú ý gió cao nguyên', value: 'Tránh các buổi chiều muộn nhiều gió lạnh và luôn khởi động khớp vai, cổ chân kỹ.' },
      ],
    },
    en: {
      advice:
        'Kon Tum Ward (19.14 sq km uniting Quang Trung, Quyet Thang, Thang Loi, Truong Chinh, and Thong Nhat) forms central Kon Tum, while cross-region links reference large youth complexes like Phu Yen Branch 2.',
      notes: [
        { label: 'Right in Quyet Thang', value: 'Residents actually have two immediate local pools inside the ward: Kon Tum Provincial Sports Center (50m, Phan Chu Trinh) and Indochine Hotel (30 Bach Dang).' },
        { label: 'Zero long travel needed', value: 'Register summer youth courses right on Phan Chu Trinh without leaving town.' },
        { label: 'Highland wind prep', value: 'Warm up thoroughly and avoid windy late-evening outdoor swims.' },
      ],
    },
  },
  'hoc-boi-quang-ngai/nghia-lo': {
    vi: {
      advice:
        'Phường Nghĩa Lộ (hợp nhất Lê Hồng Phong, Trần Phú, Quảng Phú, Nghĩa Lộ, 17.07 km²) tại TP. Quảng Ngãi sở hữu trực tiếp Hồ bơi Trung tâm Hoạt động Thanh Thiếu Nhi Diên Hồng tại 60–62 đường Hùng Vương (Trần Phú cũ).',
      notes: [
        { label: 'Bể thanh thiếu nhi trung tâm', value: 'Cơ sở Diên Hồng (60–62 Hùng Vương) có mái lưới che, lọc tuần hoàn và phân chia độ sâu rõ cho nhiều độ tuổi.' },
        { label: 'Thuận tiện cho 4 phường cũ', value: 'Học sinh từ Lê Hồng Phong, Quảng Phú, Nghĩa Lộ tới đường Hùng Vương chỉ mất 5–10 phút.' },
        { label: 'Đăng ký khóa hè sớm', value: 'Các ca sáng 06:00–08:00 và chiều 16:30–18:00 thường kín suất sớm từ cuối tháng 5.' },
      ],
    },
    en: {
      advice:
        'Nghia Lo Ward (17.07 sq km uniting Le Hong Phong, Tran Phu, Quang Phu, and Nghia Lo) in central Quang Ngai hosts Dien Hong Youth Activity Center Pool right at 60–62 Hung Vuong.',
      notes: [
        { label: 'Central youth hub', value: 'Dien Hong Pool features shade netting, continuous filtration, and well-marked age-group depths.' },
        { label: 'Minutes from anywhere in town', value: 'Students from Le Hong Phong and Quang Phu arrive along Hung Vuong within 5–10 minutes.' },
        { label: 'Book summer early', value: 'Register before late May to secure cooler early morning or late afternoon class slots.' },
      ],
    },
  },
  'hoc-boi-quang-ngai/truong-quang-trong': {
    vi: {
      advice:
        'Phường Trương Quang Trọng (hợp nhất Trương Quang Trọng, Tịnh Ấn Tây, Tịnh Ấn Đông, Tịnh An, 34.65 km²) nằm ở bờ Bắc sông Trà Khúc, sở hữu ngay Hồ bơi Khu Dân Cư 577 tại KĐT mới 577.',
      notes: [
        { label: 'Bể ngay KĐT 577', value: 'Hồ bơi KDC 577 yên tĩnh, thoáng đãng, rất thuận tiện cho trẻ nhỏ và cư dân bờ Bắc sông Trà Khúc.' },
        { label: 'Kết nối qua cầu Trà Khúc', value: 'Từ Tịnh Ấn Tây hay Tịnh An sang KĐT 577 nhanh chóng mà không cần vào phố đông đúc.' },
        { label: 'An toàn sông Trà Khúc', value: 'Dải dân cư ven sông Trà Khúc cần đặc biệt chú ý phổ cập bơi chống đuối nước trước kỳ nghỉ hè.' },
      ],
    },
    en: {
      advice:
        'Truong Quang Trong Ward (34.65 sq km uniting Truong Quang Trong, Tinh An Tay, Tinh An Dong, and Tinh An) on the north bank of the Tra Khuc River hosts KDC 577 Pool.',
      notes: [
        { label: 'In-ward urban pool', value: 'KDC 577 Pool provides a quiet, uncrowded setting for north-bank residents and children.' },
        { label: 'Skip downtown traffic', value: 'Families in Tinh An Tay and Tinh An reach KDC 577 without crossing the Tra Khuc bridges.' },
        { label: 'Riverbank priority', value: 'Complete basic youth swim training before summer along the Tra Khuc valley.' },
      ],
    },
  },
  'hoc-boi-quang-ngai/tu-nghia': {
    vi: {
      advice:
        'Xã Tư Nghĩa (hợp nhất thị trấn La Hà, Nghĩa Trung, Nghĩa Thương, Nghĩa Hòa, 41.93 km²) chỉ cách Hồ bơi Sinh thái Cocoland River Beach Resort (xã Thu Xá, bên sông Vực Hồng) một quãng đường ngắn về phía Đông.',
      notes: [
        { label: 'Bể resort bên sông Vực Hồng', value: 'Cocoland River Beach Resort mang lại không gian xanh mát, nguồn nước xử lý dịu nhẹ cho gia đình cuối tuần.' },
        { label: 'Hỏi vé bơi khách ngoài', value: 'Gọi trước quầy lễ tân resort xác nhận phí vào cửa sử dụng hồ bơi không lưu trú.' },
        { label: 'Phương án trung tâm gần', value: 'Nếu cần lớp phổ cập học sinh hàng ngày theo trục QL1A, có thể chạy thẳng lên Hồ bơi Diên Hồng (Quảng Ngãi) khoảng 10–15 phút.' },
      ],
    },
    en: {
      advice:
        'Tu Nghia Commune (41.93 sq km uniting former La Ha Town, Nghia Trung, Nghia Thuong, and Nghia Hoa) sits a short ride west of Cocoland River Beach Resort Pool in Thu Xa.',
      notes: [
        { label: 'Riverside eco resort', value: 'Cocoland Resort along the Vuc Hong River offers gentle water treatment in a relaxed coconut-grove setting.' },
        { label: 'Check visitor passes', value: 'Confirm day-use pool pricing with resort reception before visiting.' },
        { label: 'Daily youth option', value: 'For regular weekday classes, Dien Hong Youth Pool in Quang Ngai is just 10–15 minutes north along QL1A.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/bac-ai-tay': {
    vi: {
      advice:
        'Xã Bác Ái Tây (hợp nhất Phước Hòa, Phước Tân, Phước Bình, 478.7 km²) thuộc vùng núi cao giáp Ninh Thuận cũ mở rộng vào Khánh Hòa mới; danh mục tỉnh hiện tham chiếu các điểm dạy bơi nổi bật tại Nha Trang (Lớp Thầy Vinh và Hồ bơi Không Quân ở khu Phước Hòa cũ).',
      notes: [
        { label: 'Lưu ý địa danh Phước Hòa', value: 'Phường Phước Hòa của Nha Trang (nơi đặt Lớp Thầy Vinh và Hồ bơi Không Quân) cách xã Bác Ái Tây – Phước Hòa miền núi hơn 90 km.' },
        { label: 'Thực tế khu vực Bác Ái – Phan Rang', value: 'Với nhu cầu học hàng tuần, gia đình tại Bác Ái Tây đi xuôi xuống cụm đô thị Phan Rang – Tháp Chàm (khoảng 35–40 km) sẽ gần hơn lên Nha Trang rất nhiều.' },
        { label: 'An toàn suối đầu nguồn', value: 'Xã vùng núi rộng 478.7 km² có nhiều thác suối dốc; nghiêm cấm trẻ tắm suối mùa mưa.' },
      ],
    },
    en: {
      advice:
        'Bac Ai Tay Commune (478.7 sq km uniting former Phuoc Hoa, Phuoc Tan, and Phuoc Binh in the western highlands) carries provincial links to Nha Trang’s Phuoc Hoa swim hubs (Thay Vinh & Air Force Pool).',
      notes: [
        { label: 'Name distinction', value: 'Nha Trang’s Phuoc Hoa neighborhood lies 90+ km away; distinguish it from highland Phuoc Hoa.' },
        { label: 'Closer regional option', value: 'Descending south toward Phan Rang – Thap Cham (~35–40 km) is far closer than traveling north to Nha Trang.' },
        { label: 'Mountain stream safety', value: 'Never allow children to wade in steep upland streams during rainy months.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/dai-lanh': {
    vi: {
      advice:
        'Xã Đại Lãnh (hợp nhất Vạn Thạnh, Vạn Thọ, Đại Lãnh – Vạn Ninh, 171 km²) nằm cực Bắc Khánh Hòa bên đèo Cổ Mã; danh mục tỉnh liệt kê Hồ bơi Yersin (10–12 Yersin, P. Vạn Thạnh cũ, Nha Trang).',
      notes: [
        { label: 'Lưu ý trùng tên Vạn Thạnh', value: 'Hồ bơi Yersin nằm ở phường Vạn Thạnh trung tâm TP. Nha Trang (cách Đại Lãnh khoảng 70 km dọc QL1A).' },
        { label: 'Giải pháp học gần hơn', value: 'Trong khu vực Vạn Ninh, cư dân Đại Lãnh đi xuôi vào Hồ bơi An Hòa Vạn Ninh hoặc cụm Ninh Hòa (~20–35 km) sẽ thuận tiện hơn rất nhiều.' },
        { label: 'An toàn vịnh Vân Phong', value: 'Vùng biển sâu vịnh Vân Phong; nhắc trẻ không bơi xa bờ hoặc nhảy cầu cảng.' },
      ],
    },
    en: {
      advice:
        'Dai Lanh Commune (171 sq km uniting Van Thanh, Van Tho, and Dai Lanh in northern Van Ninh) references Yersin Pool (former Van Thanh Ward, downtown Nha Trang) in the provincial directory.',
      notes: [
        { label: 'Name distinction', value: 'Yersin Pool sits 70 km south in downtown Nha Trang’s Van Thanh Ward, separate from Van Ninh’s Van Thanh commune.' },
        { label: 'Closer local choice', value: 'Going south to An Hoa Van Ninh Pool or Ninh Hoa Sports Center saves substantial travel.' },
        { label: 'Bay-coast safety', value: 'Deep Van Phong Bay waters require strict no-diving rules around piers and harbors.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/dien-khanh': {
    vi: {
      advice:
        'Xã Diên Khánh (hợp nhất thị trấn Diên Khánh, Diên An, Diên Toàn, 18.4 km²) sở hữu ngay tại chỗ Hồ bơi Trung tâm Thể thao Diên Khánh trên đường Lý Tự Trọng.',
      notes: [
        { label: 'Bể ngay khu thị trấn cũ', value: 'Trung tâm Thể thao Diên Khánh (đường Lý Tự Trọng) phục vụ tốt cho trẻ em làm quen nước và vượt qua nỗi sợ nước.' },
        { label: 'Đi lại dễ dàng', value: 'Học sinh từ Diên An, Diên Toàn theo trục đường 23/10 hoặc Quốc lộ 1A vào trung tâm Diên Khánh chỉ 5–10 phút.' },
        { label: 'Phòng đuối nước sông Cái', value: 'Sông Cái Nha Trang chảy qua Diên Khánh nhiều đoạn nước xoáy; ưu tiên hoàn thành khóa bơi cơ bản trước mùa mưa.' },
      ],
    },
    en: {
      advice:
        'Dien Khanh Commune (18.4 sq km uniting former Dien Khanh Town, Dien An, and Dien Toan) directly hosts Dien Khanh Sports Center Pool on Ly Tu Trong Street.',
      notes: [
        { label: 'In-town pool', value: 'Dien Khanh Sports Center on Ly Tu Trong helps children overcome water fear in filtered lanes.' },
        { label: 'Quick access', value: 'Minutes from Dien An and Dien Toan via 23/10 Street or National Highway 1A.' },
        { label: 'Cai River caution', value: 'Eddies along the Cai River make early pool-based swim training essential before the rainy season.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/ninh-hoa': {
    vi: {
      advice:
        'Phường Ninh Hòa (hợp nhất Ninh Hiệp, Ninh Đa, Ninh Đông, Ninh Phụng, 35.8 km²) có ngay cơ sở trung tâm là Hồ bơi Trung tâm TDTT Ninh Hòa trên đường Trần Quý Cáp.',
      notes: [
        { label: 'Bể đường Trần Quý Cáp', value: 'Thuận tiện cho học sinh từ Ninh Hiệp, Ninh Đa, Ninh Đông đến học khóa bơi ếch, bơi sải căn bản dịp hè.' },
        { label: 'Chọn ca tránh nắng', value: 'Khu vực Ninh Hòa nắng mạnh từ 09:00 đến 15:30; ưu tiên khung sáng sớm 06:00–08:00 hoặc sau 16:30.' },
        { label: 'Trang bị đầy đủ', value: 'Chuẩn bị kính bơi tốt, nước uống bù khoáng và mũ bơi cho học sinh.' },
      ],
    },
    en: {
      advice:
        'Ninh Hoa Ward (35.8 sq km uniting Ninh Hiep, Ninh Da, Ninh Dong, and Ninh Phung) directly hosts Ninh Hoa Sports Center Pool on Tran Quy Cap Street.',
      notes: [
        { label: 'Central town venue', value: 'Convenient for youth across Ninh Hiep and Ninh Da joining 10-session summer breaststroke and freestyle classes.' },
        { label: 'Heat management', value: 'Ninh Hoa sunshine peaks sharply midday; schedule pre-08:00 mornings or post-16:30 afternoons.' },
        { label: 'Gear reminder', value: 'Pack clear goggles, a swim cap, and hydration.' },
      ],
    },
  },
  'hoc-boi-khanh-hoa/vinh-hai': {
    vi: {
      advice:
        'Xã Vĩnh Hải (hợp nhất Nhơn Hải, Thanh Hải, Vĩnh Hải – Ninh Hải, 83.75 km²) ở phía Nam tỉnh Khánh Hòa mở rộng; danh mục tỉnh hiện hiển thị các điểm ở phường Vĩnh Hải – Nha Trang (MH Sport và Hồ bơi Tòa nhà Sông Đà tại 6 Bãi Dương).',
      notes: [
        { label: 'Phân biệt hai địa danh Vĩnh Hải', value: 'Xã Vĩnh Hải (vùng vịnh Vĩnh Hy – Ninh Hải cũ) cách phường Vĩnh Hải ở Bắc Nha Trang khoảng 85 km dọc đường ven biển.' },
        { label: 'Khi tập tại Nha Trang', value: 'MH Sport (Khu A Tây Nam) dạy bơi sinh tồn cho trẻ từ 5 tuổi và người sợ nước; Sông Đà (6 Bãi Dương) thoáng gió biển.' },
        { label: 'Lựa chọn thực tế tại chỗ', value: 'Cho nhu cầu hàng ngày quanh Vĩnh Hải – Ninh Hải, cư dân nên tìm hồ bơi gần khu vực Phan Rang – Ninh Chữ (~15–20 km) để đỡ di chuyển xa.' },
      ],
    },
    en: {
      advice:
        'Vinh Hai Commune (83.75 sq km uniting Nhon Hai, Thanh Hai, and Vinh Hai near Vinh Hy Bay) carries provincial links to Nha Trang’s Vinh Hai Ward pools (MH Sport & Song Da Building).',
      notes: [
        { label: 'Geography distinction', value: 'Coastal Vinh Hai near Vinh Hy lies ~85 km south of Nha Trang’s Vinh Hai Ward where MH Sport and Song Da sit.' },
        { label: 'Daily convenience', value: 'For regular weekday classes, pools around nearby Ninh Chu and Phan Rang (~15–20 km) are far closer.' },
        { label: 'Bay & reef caution', value: 'Rocky coastlines around Vinh Hy warrant strong pool-honed treading skills before ocean snorkeling.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/al-ba': {
    vi: {
      advice:
        'Xã Al Bá (hợp nhất Ayun – Chư Sê, Kông Htok, Al Bá, 109.18 km²) thuộc địa bàn sáp nhập Gia Lai – Bình Định mới; điểm gần hướng khu vực cao nguyên trong danh mục là Hồ bơi Trần Gia Sang Ayun Pa (44 Nguyễn Công Trứ, Ayun Pa).',
      notes: [
        { label: 'Điểm học hướng Ayun Pa', value: 'Hồ bơi Trần Gia Sang Ayun Pa cách khu vực Chư Sê – Al Bá theo Quốc lộ 25 khoảng 50–55 km về phía Đông Nam.' },
        { label: 'Phối hợp lớp hè địa phương', value: 'Với học sinh học trong tuần tại Al Bá, phụ huynh nên hỏi thêm các hồ bơi tư nhân hoặc bể di động tại trung tâm Chư Sê cũ (~10–15 km).' },
        { label: 'An toàn hồ đập cao nguyên', value: 'Tránh để trẻ tắm ao hồ tưới tiêu cà phê hoặc đập thủy lợi xung quanh Ayun – Chư Sê.' },
      ],
    },
    en: {
      advice:
        'Al Ba Commune (109.18 sq km uniting Ayun in former Chu Se, Kong Htok, and Al Ba) references Tran Gia Sang Ayun Pa Pool (44 Nguyen Cong Tru, Ayun Pa) across the expanded highland-coastal province.',
      notes: [
        { label: 'Highland listing', value: 'Tran Gia Sang Pool in Ayun Pa sits ~50–55 km southeast along Highway 25.' },
        { label: 'Closer town option', value: 'For frequent weekday classes, check seasonal or private pools in nearby Chu Se Town (~10–15 km) first.' },
        { label: 'Farm-pond safety', value: 'Keep children strictly out of agricultural irrigation ponds and reservoirs.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/an-khe': {
    vi: {
      advice:
        'Phường An Khê (hợp nhất Ngô Mây, Tây Sơn, An Phú, An Phước, An Tân, Thành An, 57.44 km²) nằm trên hành lang Quốc lộ 19 vùng Tây Sơn Thượng đạo; danh mục tỉnh hiện tham chiếu Trung tâm Dạy bơi Quy Nhơn – Cơ sở Tây Sơn (231/9 Tây Sơn, TP. Quy Nhơn).',
      notes: [
        { label: 'Lưu ý tên đường Tây Sơn', value: '231/9 Tây Sơn nằm ở phường Quang Trung (TP. Quy Nhơn), cách thị xã An Khê cũ khoảng 75 km qua đèo An Khê.' },
        { label: 'Lựa chọn thực tế tại An Khê', value: 'Nếu học thường xuyên hàng tuần ở An Khê, ưu tiên tìm hồ bơi trường học hoặc hồ dịch vụ ngay trục Ngô Mây – An Tân trước khi tính phương án xuống Quy Nhơn.' },
        { label: 'An toàn sông Ba', value: 'Đầu nguồn sông Ba chảy qua An Khê nhiều thác ghềnh; luôn nhắc trẻ bơi tại bể kiểm soát.' },
      ],
    },
    en: {
      advice:
        'An Khe Ward (57.44 sq km uniting former An Khe Town wards including Tay Son) references Quy Nhon Swim Center – Tay Son Branch (231/9 Tay Son, Quy Nhon) in the merged directory.',
      notes: [
        { label: 'Street-name note', value: '231/9 Tay Son lies ~75 km east down An Khe Pass in central Quy Nhon.' },
        { label: 'Local practicality', value: 'For regular weekday youth classes in An Khe, check seasonal municipal pools in town before scheduling coastal trips.' },
        { label: 'Ba River safety', value: 'Upper Ba River rapids require strict avoidance of natural river swimming.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/an-nhon': {
    vi: {
      advice:
        'Phường An Nhơn (hợp nhất Đập Đá, Nhơn Mỹ, Nhơn Hậu, 3.23 km²) nằm ngay kế bên trung tâm An Nhơn cũ, thuận tiện tập bơi tại Hồ bơi Thị xã An Nhơn (đường Lê Hồng Phong) và Công viên Nước An Nhơn (96 Nguyễn Thị Minh Khai, Bình Định).',
      notes: [
        { label: 'Hai lựa chọn ngay gần nhà', value: 'Chỉ cách khu Đập Đá khoảng 5–10 phút theo Quốc lộ 1A xuống phường Bình Định cũ là tới cả hai cụm bể.' },
        { label: 'Phân khu độ sâu đa dạng', value: 'Công viên Nước An Nhơn có cụm bể từ 0.7m đến 1.8m và máng trượt; chọn ca sáng sớm nếu muốn tập kỹ thuật yên tĩnh.' },
        { label: 'An toàn sông Kôn', value: 'Trẻ em quanh Đập Đá – Nhơn Hậu ven sông Kôn nên hoàn tất kỹ năng bơi cơ bản trước mùa lũ.' },
      ],
    },
    en: {
      advice:
        'An Nhon Ward (3.23 sq km uniting Dap Da, Nhon My, and Nhon Hau) sits right beside An Nhon Town Pool (Le Hong Phong) and An Nhon Water Park (96 Nguyen Thi Minh Khai).',
      notes: [
        { label: 'Minutes away', value: 'Both complexes in neighboring Binh Dinh ward sit just 5–10 minutes south from Dap Da along QL1A.' },
        { label: 'Graduated depths', value: 'An Nhon Water Park offers 0.7m to 1.8m pools; pick morning hours for quiet stroke practice.' },
        { label: 'Kon River readiness', value: 'Youth growing up beside the Kon River benefit greatly from pre-monsoon survival swimming.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/ayun': {
    vi: {
      advice:
        'Xã Ayun (hợp nhất Đak Jơ Ta và Ayun – Mang Yang, 202.24 km²) thuộc vùng cao nguyên rộng lớn; danh mục tham chiếu hướng Đông Nam là Hồ bơi Trần Gia Sang Ayun Pa (44 Nguyễn Công Trứ, Ayun Pa).',
      notes: [
        { label: 'Lưu ý địa bàn cao nguyên', value: 'Xã Ayun (Mang Yang) cách thị xã Ayun Pa khá xa (~85 km); cơ sở Trần Gia Sang là điểm tham chiếu trong cùng mảng địa bàn sáp nhập.' },
        { label: 'Phương án đi lại hợp lý', value: 'Phụ huynh quanh Mang Yang có thể kiểm tra trước hồ bơi tại khu thị trấn Kon Dơng hoặc xuôi Quốc lộ 19 về Pleiku (~30 km) để tiện lịch học hàng tuần.' },
        { label: 'An toàn sông Ayun', value: 'Tuyệt đối nhắc trẻ không tắm suối sâu hoặc lòng hồ thủy lợi vùng Mang Yang.' },
      ],
    },
    en: {
      advice:
        'Ayun Commune (202.24 sq km uniting Dak Jo Ta and Ayun in former Mang Yang) links within the provincial directory to Tran Gia Sang Pool in Ayun Pa (~85 km southeast).',
      notes: [
        { label: 'Commute perspective', value: 'Heading west ~30 km along Highway 19 into Pleiku or checking seasonal pools in Kon Dong is typically much closer than driving to Ayun Pa.' },
        { label: 'Course scheduling', value: 'Check local municipal pools before arranging multi-week highland commutes.' },
        { label: 'Ayun River safety', value: 'Enforce strict pool-only swimming rules around deep plateau reservoirs and streams.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/dien-hong': {
    vi: {
      advice:
        'Phường Diên Hồng (hợp nhất Yên Đỗ, Ia Kring, Diên Hồng, Diên Phú – TP. Pleiku cũ, 1.86 km²) nay thuộc tỉnh mở rộng; danh mục cấp tỉnh tham chiếu Trung tâm Phổ cập Bơi lội Quy Nhơn (282 Diên Hồng, Quy Nhơn).',
      notes: [
        { label: 'Phân biệt đường Diên Hồng Quy Nhơn', value: 'Địa chỉ 282 Diên Hồng nằm tại phường Lý Thường Kiệt, TP. Quy Nhơn (cách Diên Hồng – Pleiku khoảng 165 km qua đèo An Khê).' },
        { label: 'Tập luyện hàng ngày tại Pleiku', value: 'Cư dân trung tâm Pleiku (Yên Đỗ – Ia Kring – Diên Hồng) nên ưu tiên chọn các hồ bơi nước ấm hoặc bể trường học ngay tại nội thành Pleiku để tiện đưa đón mỗi ngày.' },
        { label: 'Lưu ý khí hậu phố núi', value: 'Pleiku sáng sớm và chiều tối se lạnh quanh năm, cần ưu tiên bể trong nhà hoặc khung 10:00–15:30 nắng ấm.' },
      ],
    },
    en: {
      advice:
        'Dien Hong Ward (1.86 sq km in central former Pleiku City) carries a merged-province reference to Quy Nhon Swim Center (282 Dien Hong, Quy Nhon).',
      notes: [
        { label: 'City distinction', value: '282 Dien Hong sits 165 km east on the coast in Quy Nhon, separate from central Pleiku’s Dien Hong Ward.' },
        { label: 'Local Pleiku practice', value: 'For everyday training, residents should select pools right inside Pleiku rather than crossing the passes.' },
        { label: 'Highland chill', value: 'Schedule outdoor plateau swims during sunny 10:00–15:30 windows or choose heated indoor pools.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/pleiku': {
    vi: {
      advice:
        'Phường Pleiku (hợp nhất Tây Sơn, Hội Thương, Hoa Lư, Phù Đổng, Trà Đa, 25 km²) là lõi đô thị Pleiku cũ; danh mục tham chiếu hướng duyên hải ghi nhận Trung tâm Dạy bơi Quy Nhơn (231/9 Tây Sơn, Quy Nhơn).',
      notes: [
        { label: 'Phân biệt đường Tây Sơn', value: '231/9 Tây Sơn thuộc phường Quang Trung, TP. Quy Nhơn, khác với khu vực phường Tây Sơn tại Pleiku.' },
        { label: 'Thực tế sinh hoạt tại Pleiku', value: 'Phụ huynh trung tâm Pleiku nên tìm hiểu các hồ bơi hiện hữu quanh khu Hoa Lư – Phù Đổng hoặc khách sạn địa phương để trẻ tập đều đặn không tốn công đi xa.' },
        { label: 'Chuẩn bị giữ ấm', value: 'Gió cao nguyên khá mạnh về chiều; chuẩn bị áo khoác và khăn dày cho học sinh.' },
      ],
    },
    en: {
      advice:
        'Pleiku Ward (25 sq km uniting former Pleiku City’s core wards) connects in the merged catalog to Quy Nhon Swim Center (231/9 Tay Son, Quy Nhon).',
      notes: [
        { label: 'Name clarification', value: 'Distinguish Quy Nhon’s Tay Son Street (165 km away) from Pleiku’s former Tay Son neighborhood.' },
        { label: 'In-town training', value: 'Seek local municipal or hotel pools around Hoa Lu and Phu Dong for consistent weekly practice.' },
        { label: 'Wind & warmth', value: 'Pack a windproof jacket and dry towel for brisk highland afternoons.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/quy-nhon-nam': {
    vi: {
      advice:
        'Phường Quy Nhơn Nam (hợp nhất Ngô Mây, Nguyễn Văn Cừ, Quang Trung, Ghềnh Ráng, 36.36 km²) nằm ngay tại khu vực sầm uất nhất Quy Nhơn, quy tụ trực tiếp Trung tâm Dạy bơi Quy Nhơn (231/9 Tây Sơn, Quang Trung) và Hồ bơi Anya Hotel Quy Nhơn (03 Nguyễn Trung Tín, Nguyễn Văn Cừ).',
      notes: [
        { label: 'Hai lựa chọn tại chỗ rất tiện', value: 'Học kèm 1:1 linh hoạt tại nhiều bể có Trung tâm Dạy bơi Tây Sơn; muốn bơi thư giãn kèm combo nước uống ở khu Nguyễn Văn Cừ có Anya Hotel.' },
        { label: 'Kết nối khu Ghềnh Ráng', value: 'Cư dân từ Ghềnh Ráng – Bến xe Quy Nhơn ra đường Tây Sơn hoặc Nguyễn Trung Tín chỉ mất 5–10 phút.' },
        { label: 'An toàn bãi biển Hoàng Hậu – Quy Nhơn', value: 'Vùng biển nhiều sóng lớn theo mùa gió chướng; hoàn thiện kỹ năng bơi bể trước khi xuống biển.' },
      ],
    },
    en: {
      advice:
        'Quy Nhon Nam Ward (36.36 sq km uniting Ngo May, Nguyen Van Cu, Quang Trung, and Ghenh Rang) directly hosts Quy Nhon Swim Center (231/9 Tay Son) and Anya Hotel Pool (03 Nguyen Trung Tin).',
      notes: [
        { label: 'Dual in-ward hubs', value: 'Pick Tay Son Center for flexible 1-on-1 multi-pool coaching, or Anya Hotel for city-view Swimming Combos.' },
        { label: 'Quick commute', value: 'Just 5–10 minutes from Ghenh Rang and Ngo May to both venues.' },
        { label: 'Surf caution', value: 'Seasonal shorebreaks along Quy Nhon Beach require solid pool-built stamina first.' },
      ],
    },
  },
  'hoc-boi-binh-dinh/tay-son': {
    vi: {
      advice:
        'Xã Tây Sơn (hợp nhất thị trấn Phú Phong, Tây Xuân, Bình Nghi, 334.62 km²) nằm trên trục Quốc lộ 19 hướng về Quy Nhơn; danh mục tỉnh tham chiếu Trung tâm Dạy bơi Quy Nhơn – Cơ sở Tây Sơn (231/9 Tây Sơn, TP. Quy Nhơn).',
      notes: [
        { label: 'Lưu ý địa chỉ đường Tây Sơn', value: 'Cơ sở 231/9 Tây Sơn nằm ở trung tâm Quy Nhơn (cách Phú Phong – Tây Sơn khoảng 45 km xuôi theo Quốc lộ 19).' },
        { label: 'Kế hoạch học phù hợp', value: 'Gia đình ở Phú Phong – Bình Nghi có thể đăng ký cho bé học ghép vào cuối tuần khi xuống Quy Nhơn hoặc ưu tiên hồ bơi theo mùa gần Quốc lộ 19 tại Phú Phong.' },
        { label: 'Phòng đuối nước sông Kôn', value: 'Thượng nguồn sông Kôn chảy qua Tây Sơn có nhiều vực sâu; nhắc trẻ không tắm sông tự do.' },
      ],
    },
    en: {
      advice:
        'Tay Son Commune (334.62 sq km uniting former Phu Phong Town, Tay Xuan, and Binh Nghi) links east along Highway 19 toward Quy Nhon Swim Center (231/9 Tay Son, Quy Nhon).',
      notes: [
        { label: 'Highway 19 distance', value: '231/9 Tay Son sits ~45 km east in Quy Nhon, distinct from Tay Son commune around Phu Phong.' },
        { label: 'Practical scheduling', value: 'Combine Quy Nhon coaching on weekends while checking local summer pools in Phu Phong for midweek practice.' },
        { label: 'Kon River safety', value: 'Deep pools along the upper Kon River require strict pool-only swimming habits.' },
      ],
    },
  },
  'hoc-boi-dak-lak/tan-tien': {
    vi: {
      advice:
        'Xã Tân Tiến (hợp nhất Ea Yiêng, Ea Uy, Tân Tiến – Krông Pắc, 207.2 km²) thuộc Đắk Lắk mở rộng; danh mục tỉnh liên kết tới Bể bơi Nước Nóng Victory School tại Số 01 Lê Hồng Phong (phường Tân Tiến cũ, TP. Buôn Ma Thuột).',
      notes: [
        { label: 'Phân biệt Tân Tiến Buôn Ma Thuột & Krông Pắc', value: 'Victory School nằm tại trung tâm TP. Buôn Ma Thuột (cách vùng Tân Tiến – Krông Pắc khoảng 40–45 km theo Quốc lộ 26).' },
        { label: 'Ưu điểm nước ấm Victory School', value: 'Bể nước ấm giúp học sinh vùng cao nguyên học thoải mái vào cuối tuần cả những tháng gió lạnh cuối năm.' },
        { label: 'Lựa chọn hàng ngày gần trục QL26', value: 'Trong tuần, phụ huynh quanh Krông Pắc có thể kiểm tra thêm các bể tại thị trấn Phước An cũ để đỡ quãng đường vào thành phố.' },
      ],
    },
    en: {
      advice:
        'Tan Tien Commune (207.2 sq km uniting Ea Yieng, Ea Uy, and Tan Tien in former Krong Pac) references Victory School Heated Pool in central Buon Ma Thuot’s former Tan Tien Ward.',
      notes: [
        { label: 'Location clarity', value: 'Victory School (01 Le Hong Phong, Buon Ma Thuot) sits ~40–45 km west along QL26 from Krong Pac’s Tan Tien.' },
        { label: 'Heated weekend choice', value: 'Heated water works especially well for weekend courses during cool plateau months.' },
        { label: 'Midweek check', value: 'Check seasonal pools around nearby Phuoc An Town for shorter weekday drop-offs.' },
      ],
    },
  },
  'hoc-boi-lam-dong/2-bao-loc': {
    vi: {
      advice:
        'Phường 2 Bảo Lộc (hợp nhất Phường 2 Bảo Lộc, Lộc Tân, ĐamB’ri, 176.72 km²) nằm trên hành lang du lịch ĐamB’ri – Bảo Lộc; danh mục cấp tỉnh có các bể nước ấm nổi bật tại Đà Lạt như Phù Đổng Đà Lạt và Dalat Wonder (khu vực Phường 2 Đà Lạt).',
      notes: [
        { label: 'Phân biệt Phường 2 Bảo Lộc & Đà Lạt', value: 'Hai bể nước ấm Phù Đổng và Dalat Wonder nằm ở TP. Đà Lạt (cách Bảo Lộc khoảng 110 km qua Quốc lộ 20).' },
        { label: 'Điểm học ngay tại Bảo Lộc', value: 'Với cư dân Bảo Lộc – ĐamB’ri, học bơi ngay tại chỗ ở Bể bơi Thiên An Bảo Lộc (có mái che 720m²), Bể bơi Khách sạn Seri (ngay hồ Đồng Nai, P.1 Bảo Lộc) hoặc Lộc Nga gần hơn rất nhiều.' },
        { label: 'Đặc thù mưa cao nguyên', value: 'Bảo Lộc hay mưa chiều từ tháng 5–10; nên ưu tiên hồ có mái che kiên cố như Thiên An để không lỡ buổi học.' },
      ],
    },
    en: {
      advice:
        'Ward 2 Bao Loc (176.72 sq km uniting Ward 2, Loc Tan, and DamBri) carries provincial listings for Da Lat heated pools (Phu Dong & Dalat Wonder) located in Da Lat’s Ward 2.',
      notes: [
        { label: 'City distinction', value: 'Phu Dong and Dalat Wonder are ~110 km northeast in Da Lat—distinct from Bao Loc’s Ward 2.' },
        { label: 'Right inside Bao Loc', value: 'For daily lessons, local Bao Loc pools like Thien An (720 sq m roofed), Seri Hotel, or Loc Nga are far more convenient.' },
        { label: 'Rain-proof planning', value: 'Afternoon showers are frequent from May–October; roofed pools like Thien An keep schedules steady.' },
      ],
    },
  },
  'hoc-boi-lam-dong/blao': {
    vi: {
      advice:
        'Phường B’Lao (hợp nhất Lộc Sơn, B’Lao, Lộc Nga, 33.77 km²) tại TP. Bảo Lộc sở hữu ngay địa điểm bơi lội quen thuộc là Hồ bơi Lộc Nga Bảo Lộc ngay khu vực Lộc Nga.',
      notes: [
        { label: 'Hồ bơi ngay trong phường', value: 'Hồ bơi Lộc Nga thuận tiện cho học sinh từ Lộc Sơn, B’Lao đến học bơi hè với chi phí phổ thông.' },
        { label: 'Phương án tránh mưa', value: 'Vào những ngày mưa dầm cao nguyên, học viên có thể cân nhắc sang Hồ bơi Thiên An Bảo Lộc (có mái che) ở phía Tây thành phố.' },
        { label: 'Giữ ấm sau tập', value: 'Chuẩn bị khăn lau khô và áo ấm nhẹ cho trẻ sau ca bơi chiều.' },
      ],
    },
    en: {
      advice:
        'B’Lao Ward (33.77 sq km uniting Loc Son, B’Lao, and Loc Nga) in Bao Loc directly hosts Loc Nga Pool right in the Loc Nga neighborhood.',
      notes: [
        { label: 'In-ward convenience', value: 'Loc Nga Pool serves families across Loc Son and B’Lao locally for summer classes.' },
        { label: 'Rainy-day backup', value: 'When Bao Loc afternoons turn rainy, roofed Thien An Pool offers a sheltered backup.' },
        { label: 'Warm-up gear', value: 'Pack a dry towel and light sweater for the highland afternoon breeze.' },
      ],
    },
  },
  'hoc-boi-lam-dong/binh-thuan': {
    vi: {
      advice:
        'Phường Bình Thuận (hợp nhất Phú Tài, Phong Nẫm, Hàm Hiệp, 45.16 km²) tại vùng duyên hải Phan Thiết mở rộng nằm ngay cạnh Hồ bơi Trường Năng Khiếu tỉnh Bình Thuận (162/32 Hải Thượng Lãn Ông, Phan Thiết).',
      notes: [
        { label: 'Bể ngay khu Phan Thiết', value: 'Từ Phú Tài – Phong Nẫm chạy ra 162/32 Hải Thượng Lãn Ông chỉ mất 5–10 phút, thuận tiện tập luyện kỹ thuật bài bản.' },
        { label: 'Lựa chọn thêm gần trung tâm', value: 'Có thể tham khảo thêm Hồ bơi Xuân Mai (13 Trần Khánh Dư) ngay gần đó nếu cần thêm khung giờ linh hoạt cho gia đình.' },
        { label: 'Khí hậu nắng ấm quanh năm', value: 'Phan Thiết nắng ráo thuận lợi bơi cả năm; ưu tiên ca sáng sớm hoặc sau 16:30 để tránh nắng gắt.' },
      ],
    },
    en: {
      advice:
        'Binh Thuan Ward (45.16 sq km uniting Phu Tai, Phong Nam, and Ham Hiep) sits right alongside Binh Thuan Gifted School Pool (162/32 Hai Thuong Lan Ong, Phan Thiet).',
      notes: [
        { label: 'Minutes from Phu Tai', value: 'Reachable in 5–10 minutes from Phu Tai and Phong Nam for structured stroke practice.' },
        { label: 'Nearby alternative', value: 'Xuan Mai Pool (13 Tran Khanh Du) nearby adds extra family scheduling flexibility.' },
        { label: 'Coastal sun advice', value: 'Warm year-round weather suits early mornings or post-16:30 afternoon sessions.' },
      ],
    },
  },
  'hoc-boi-lam-dong/cam-ly-da-lat': {
    vi: {
      advice:
        'Phường Cam Ly - Đà Lạt (hợp nhất Phường 5, Phường 6, Tà Nung, 80.92 km²) sở hữu ngay điểm học nước ấm kín gió nổi tiếng cho trẻ em là Hồ bơi Gia đình Vũ Hương tại 55/8 Hàn Thuyên (Phường 5 cũ).',
      notes: [
        { label: 'Nước ấm cho trẻ 4+ tuổi', value: 'Hồ bơi Gia đình Vũ Hương (55/8 Hàn Thuyên) phù hợp cho trẻ từ 4 tuổi và người lớn sợ nước trong nhà ấm áp.' },
        { label: 'Đặt hẹn khung giờ trước', value: 'Quy mô hồ gia đình gọn ấm; phụ huynh nên hẹn lịch trước với giáo viên để tránh trùng nhiều học viên một lúc.' },
        { label: 'Di chuyển từ Tà Nung', value: 'Cư dân khu vực Tà Nung lên đường Hàn Thuyên theo đèo Tà Nung chú ý đi sớm trước khi trời tối sương mù.' },
      ],
    },
    en: {
      advice:
        'Cam Ly - Da Lat Ward (80.92 sq km uniting Ward 5, Ward 6, and Ta Nung) hosts Vu Huong Family Pool at 55/8 Han Thuyen (former Ward 5) offering warm indoor lessons.',
      notes: [
        { label: 'Warm & gentle', value: 'Vu Huong Family Pool suits ages 4+ and water-shy adults with heated indoor water and modest class sizes.' },
        { label: 'Book slots ahead', value: 'Because it is an intimate family facility, reserve your 1-on-1 or small-group slot in advance.' },
        { label: 'Ta Nung pass note', value: 'Commuters ascending from Ta Nung should return before evening fog settles on the pass.' },
      ],
    },
  },
  'hoc-boi-lam-dong/duc-trong': {
    vi: {
      advice:
        'Xã Đức Trọng (hợp nhất thị trấn Liên Nghĩa và Phú Hội, 148.78 km²) có sẵn ngay hai địa điểm tại trung tâm Liên Nghĩa là Hồ bơi Dona Đức Trọng và Hồ bơi Trung tâm TDTT Huyện Đức Trọng (đường Trần Phú).',
      notes: [
        { label: 'Hai lựa chọn tại Liên Nghĩa', value: 'Dona có mái che một phần phù hợp rèn luyện thường xuyên; Trung tâm TDTT đường Trần Phú đạt chuẩn làn bơi kèm cứu hộ trực.' },
        { label: 'Tiện cho cư dân Phú Hội', value: 'Học sinh dọc Quốc lộ 20 – Quốc lộ 27 vào thị trấn Liên Nghĩa cũ chỉ mất 5–15 phút.' },
        { label: 'Lưu ý gió chiều cao nguyên', value: 'Khu vực Liên Nghĩa – sân bay Liên Khương nhiều gió về chiều; mang khăn lớn ủ ấm ngay khi lên bờ.' },
      ],
    },
    en: {
      advice:
        'Duc Trong Commune (148.78 sq km uniting former Lien Nghia Town and Phu Hoi) hosts both Dona Duc Trong Pool and Duc Trong Sports Center Pool right in central Lien Nghia.',
      notes: [
        { label: 'Two central choices', value: 'Dona offers partial roof cover, while the Sports Center on Tran Phu provides standard lanes with lifeguards.' },
        { label: 'Easy highway links', value: 'Minutes from Phu Hoi along National Highways 20 and 27.' },
        { label: 'Plateau breeze', value: 'Pack a generous towel for breezy afternoons across the Lien Khuong valley.' },
      ],
    },
  },
  'hoc-boi-tay-ninh/an-ninh': {
    vi: {
      advice:
        'Xã An Ninh (hợp nhất Lộc Giang, An Ninh Đông, An Ninh Tây – Đức Hòa, 68.81 km²) thuộc vùng Đức Hòa (Long An cũ) sáp nhập vào Tây Ninh mới; danh mục tỉnh hiện tham chiếu Hồ bơi Biển Đông Tân An (Nguyễn An Ninh, Tân An).',
      notes: [
        { label: 'Lưu ý địa danh Nguyễn An Ninh', value: 'Hồ bơi Biển Đông nằm trên đường Nguyễn An Ninh ở TP. Tân An cũ (cách An Ninh – Đức Hòa khoảng 50 km về phía Nam).' },
        { label: 'Gợi ý tuyến gần hơn', value: 'Cư dân An Ninh – Đức Hòa giáp ranh Củ Chi và Trảng Bàng nên có thể kiểm tra thêm các bể tại trung tâm Hậu Nghĩa / Đức Hòa hoặc sang Trảng Bàng (~15–20 km) cho việc tập hàng tuần.' },
        { label: 'An toàn sông Vàm Cỏ Đông', value: 'Khu vực Lộc Giang – An Ninh ven sông Vàm Cỏ Đông cần ưu tiên cho trẻ học bơi sớm trước mùa mưa.' },
      ],
    },
    en: {
      advice:
        'An Ninh Commune (68.81 sq km uniting Loc Giang, An Ninh Dong, and An Ninh Tay in former Duc Hoa) carries the provincial listing for Bien Dong Pool on Nguyen An Ninh Street in Tan An.',
      notes: [
        { label: 'Distance note', value: 'Bien Dong Pool sits ~50 km south in former Tan An City along Nguyen An Ninh Street.' },
        { label: 'Closer daily choice', value: 'Bordering Cu Chi and Trang Bang, families around Duc Hoa often use closer seasonal pools in Hau Nghia or Trang Bang for midweek trips.' },
        { label: 'Vam Co Dong safety', value: 'Prioritize survival floating for youth living near the Vam Co Dong River.' },
      ],
    },
  },
  'hoc-boi-tay-ninh/hoa-thanh': {
    vi: {
      advice:
        'Phường Hòa Thành (hợp nhất Long Thành Trung và Long Thành Nam, 97.29 km²) sở hữu cụm hồ bơi sầm uất ngay Hòa Thành là Hồ bơi CANA Tây Ninh (22 Lý Thường Kiệt) và Hồ bơi Gia đình Thảo My Hòa Thành (đường Huỳnh Thị Lựu, Hiệp Tân).',
      notes: [
        { label: 'Hai lựa chọn tại chỗ', value: 'Hồ bơi CANA nằm ngay TTTM & Giải trí trên đường Lý Thường Kiệt; Thảo My nằm tại khu Hiệp Tân yên tĩnh, phù hợp gia đình.' },
        { label: 'Phục vụ thuận tiện', value: 'Học sinh từ Long Thành Trung, Long Thành Nam di chuyển chỉ khoảng 5–10 phút là tới cả hai bể.' },
        { label: 'Chọn ca sáng hoặc chiều mát', value: 'Tây Ninh mùa khô nắng gắt, nên chọn khung 06:00–08:30 hoặc sau 16:30.' },
      ],
    },
    en: {
      advice:
        'Hoa Thanh Ward (97.29 sq km uniting Long Thanh Trung and Long Thanh Nam) is well served by CANA Tay Ninh Pool (22 Ly Thuong Kiet) and Thao My Family Pool (Huynh Thi Luu, Hiep Tan).',
      notes: [
        { label: 'Two nearby options', value: 'CANA anchors the Lý Thuong Kiet commercial hub, while Thao My offers a quieter family environment.' },
        { label: 'Quick neighborhood rides', value: 'Both pools are within 5–10 minutes of Long Thanh Trung and Long Thanh Nam.' },
        { label: 'Dry-season timing', value: 'Aim for 06:00–08:30 or post-16:30 sessions to avoid intense dry-season sun.' },
      ],
    },
  },
  'hoc-boi-tay-ninh/phuoc-vinh-tay': {
    vi: {
      advice:
        'Xã Phước Vĩnh Tây (hợp nhất Long An, Long Phụng, Phước Vĩnh Tây – Cần Giuộc, 34.4 km²) kết nối trong danh mục tỉnh Tây Ninh mới tới cụm ba bể tại TP. Tân An cũ: Hồ bơi 175 (Quốc lộ 62), Hồ bơi Hàng Giang (Hướng Thọ Phú) và Hồ bơi Biển Đông.',
      notes: [
        { label: 'Các bể tại cụm Tân An', value: 'Hồ bơi 175 (Quốc lộ 62) có mái che kiên cố toàn phần tránh nắng mưa; Hàng Giang và Biển Đông là lựa chọn ngoài trời khu vực Tân An.' },
        { label: 'Khoảng cách Cần Giuộc – Tân An', value: 'Từ Phước Vĩnh Tây qua QL50 hoặc ĐT826 sang Tân An mất khoảng 35–40 phút; ngoài ra cư dân giáp ranh Nhà Bè – Bình Chánh cũng có thể sang cụm Nam Sài Gòn gần hơn.' },
        { label: 'An toàn sông Soài Rạp – Cần Giuộc', value: 'Vùng cửa sông triều cường lên xuống mạnh; rất cần trang bị kỹ năng bơi tự cứu cho học sinh.' },
      ],
    },
    en: {
      advice:
        'Phuoc Vinh Tay Commune (34.4 sq km uniting Long An, Long Phung, and Phuoc Vinh Tay in former Can Giuoc) links provincially to Tan An’s listed trio: 175 Military Pool, Hang Giang, and Bien Dong.',
      notes: [
        { label: 'Tan An trio', value: '175 Pool on QL62 features full roof shelter, while Hang Giang and Bien Dong serve outdoor swimmers.' },
        { label: 'Commute note', value: 'Because Tan An sits 35–40 minutes west, residents bordering Nha Be or Binh Chanh may also look north toward South Saigon pools.' },
        { label: 'Tidal river safety', value: 'Strong tidal swings along the Can Giuoc and Soai Rap rivers require solid youth swim training.' },
      ],
    },
  },
  'hoc-boi-tay-ninh/thanh-dien': {
    vi: {
      advice:
        'Phường Thanh Điền (hợp nhất Hiệp Tân và Thanh Điền, 30.73 km²) là nơi đặt trực tiếp Hồ bơi Gia đình Thảo My Hòa Thành trên trục đường Huỳnh Thị Lựu (phường Hiệp Tân cũ).',
      notes: [
        { label: 'Bể ngay tại Hiệp Tân', value: 'Hồ bơi Gia đình Thảo My thuận tiện cho cư dân Thanh Điền và Hiệp Tân đi học bơi cơ bản hàng ngày.' },
        { label: 'Lựa chọn sát bên', value: 'Chỉ cách đường Huỳnh Thị Lựu vài phút qua trung tâm Hòa Thành còn có Hồ bơi CANA (22 Lý Thường Kiệt) hoặc lên Bốn Mùa Meliá Vinpearl Tây Ninh nếu muốn bơi nước ấm.' },
        { label: 'Khung giờ thoáng', value: 'Sáng sớm hoặc cuối chiều là thời điểm dễ chịu nhất cho trẻ mới làm quen nước.' },
      ],
    },
    en: {
      advice:
        'Thanh Dien Ward (30.73 sq km uniting Hiep Tan and Thanh Dien) directly hosts Thao My Family Pool on Huynh Thi Luu Street (former Hiep Tan).',
      notes: [
        { label: 'In-ward pool', value: 'Thao My Family Pool provides easy neighborhood access for both Thanh Dien and Hiep Tan households.' },
        { label: 'Close alternatives', value: 'CANA Pool (22 Ly Thuong Kiet) and indoor heated Melia Vinpearl are just minutes away.' },
        { label: 'Best windows', value: 'Early mornings and late afternoons provide gentle lighting and water comfort.' },
      ],
    },
  },
  'hoc-boi-dong-nai/bao-vinh': {
    vi: {
      advice:
        'Phường Bảo Vinh (hợp nhất Bảo Vinh và Bảo Quang, 50.9 km²) tại TP. Long Khánh sở hữu trực tiếp Hồ bơi Nàng Quen Bảo Vinh tại Ấp Ruộng Lớn.',
      notes: [
        { label: 'Bể ngay Ấp Ruộng Lớn', value: 'Hồ bơi Nàng Quen Bảo Vinh thuận tiện cho trẻ em và người lớn khu Bảo Vinh – Bảo Quang không cần ra xa trung tâm.' },
        { label: 'Tùy chọn gần khu Xuân An', value: 'Có thể tham khảo thêm Hồ bơi Thủy Tiên Long Khánh (175 Nguyễn Văn Cừ, Xuân An) ngay kế bên nếu muốn thay đổi môi trường tập.' },
        { label: 'Trang bị chống nắng', value: 'Nắng miền Đông buổi trưa khá gắt; ưu tiên lịch học sáng sớm hoặc sau 16:30.' },
      ],
    },
    en: {
      advice:
        'Bao Vinh Ward (50.9 sq km uniting Bao Vinh and Bao Quang) in Long Khanh directly hosts Nang Quen Bao Vinh Pool in Ruong Lon Hamlet.',
      notes: [
        { label: 'In-ward convenience', value: 'Nang Quen Pool in Ruong Lon lets Bao Vinh and Bao Quang residents train close to home.' },
        { label: 'Nearby alternative', value: 'Thuy Tien Long Khanh Pool (175 Nguyen Van Cu, Xuan An) sits minutes south for extra schedule options.' },
        { label: 'Sun protection', value: 'Book before 08:30 or after 16:30 to avoid strong eastern-region midday sun.' },
      ],
    },
  },
  'hoc-boi-dong-nai/binh-phuoc': {
    vi: {
      advice:
        'Phường Bình Phước (hợp nhất Tân Phú, Tân Đồng, Tân Thiện, Tân Bình, Tân Xuân, Tiến Hưng – TP. Đồng Xoài cũ, 86.4 km²) nay thuộc Đồng Nai mở rộng; danh mục tỉnh hiện tham chiếu Hồ bơi Đông Thức Tân Phú (110 đường Tà Lài, xã Tân Phú).',
      notes: [
        { label: 'Lưu ý trùng tên phường Tân Phú', value: 'Hồ bơi Đông Thức nằm tại đường Tà Lài (huyện Tân Phú cũ, Đồng Nai), cách phường Tân Phú / Đồng Xoài khoảng 80 km.' },
        { label: 'Lựa chọn thực tế tại Đồng Xoài', value: 'Để đưa đón hàng ngày thuận tiện cho học sinh khu Tân Bình – Tân Xuân – Tiến Hưng, phụ huynh nên ưu tiên tìm các hồ bơi hiện hữu ngay trung tâm Đồng Xoài (trục QL14 / Phú Riềng Đỏ).' },
        { label: 'Kỹ năng phòng đuối nước', value: 'Chú trọng dạy bơi ếch và đứng nước cho trẻ em vùng suối Cam – hồ Suối Giai.' },
      ],
    },
    en: {
      advice:
        'Binh Phuoc Ward (86.4 sq km uniting former Dong Xoai’s urban wards including Tan Phu) links within expanded Dong Nai to Dong Thuc Tan Phu Pool (110 Ta Lai, Tan Phu).',
      notes: [
        { label: 'Name clarification', value: 'Dong Thuc Pool sits ~80 km southeast in former Tan Phu District, distinct from Dong Xoai’s Tan Phu neighborhood.' },
        { label: 'In-town Dong Xoai choice', value: 'For regular weekday classes, look for local seasonal pools right along QL14 or Phu Rieng Do in Dong Xoai.' },
        { label: 'Lake & stream care', value: 'Reinforce pool-based floating skills around Suoi Cam and nearby rural reservoirs.' },
      ],
    },
  },
  'hoc-boi-dong-nai/binh-tan': {
    vi: {
      advice:
        'Xã Bình Tân (hợp nhất Long Hưng – Phú Riềng, Long Bình, Bình Tân, 190.9 km²) nằm ở khu vực Phú Riềng mở rộng của Đồng Nai; danh mục tỉnh hiện hiển thị Hồ bơi Thảo Linh Long Bình (KP 2A, phường Long Bình, Biên Hòa).',
      notes: [
        { label: 'Phân biệt địa danh Long Bình', value: 'Hồ bơi Thảo Linh thuộc phường Long Bình tại TP. Biên Hòa cũ (cách cụm Long Bình – Phú Riềng hơn 100 km về phía Nam).' },
        { label: 'Phương án học gần Phú Riềng', value: 'Với nhu cầu học hàng tuần, cư dân Bình Tân nên ưu tiên tìm hồ bơi khu trung tâm Đồng Xoài hoặc Phước Long cũ để đỡ quãng đường xa.' },
        { label: 'An toàn hồ thủy lợi', value: 'Vùng trồng điều và cao su có nhiều ao hồ tích nước sâu; tuyệt đối nhắc trẻ tránh xa các hồ tưới tiêu.' },
      ],
    },
    en: {
      advice:
        'Binh Tan Commune (190.9 sq km uniting Long Hung, Long Binh, and Binh Tan in former Phu Rieng) carries a merged-province listing for Thao Linh Long Binh Pool in Bien Hoa.',
      notes: [
        { label: 'Long Binh distinction', value: 'Thao Linh Pool sits over 100 km south in Bien Hoa’s Long Binh Ward, separate from Phu Rieng’s Long Binh.' },
        { label: 'Closer daily routes', value: 'For regular weekday classes, look toward pools in nearby Dong Xoai or Phuoc Long.' },
        { label: 'Irrigation pond safety', value: 'Keep youth strictly away from deep farm reservoirs across local rubber and cashew plantations.' },
      ],
    },
  },
  'hoc-boi-dong-nai/dong-phu': {
    vi: {
      advice:
        'Xã Đồng Phú (hợp nhất thị trấn Tân Phú – Đồng Phú, Tân Tiến, Tân Lập, 138.7 km²) thuộc vùng Đồng Phú cũ giáp Đồng Xoài; danh mục tỉnh tham chiếu Hồ bơi Đông Thức Tân Phú (110 Tà Lài, xã Tân Phú).',
      notes: [
        { label: 'Phân biệt Tân Phú Đồng Phú & Đồng Nai', value: 'Hồ bơi Đông Thức ở 110 Tà Lài thuộc địa bàn Tân Phú hướng Quốc lộ 20 đi Đà Lạt (cách vùng Tân Phú – Đồng Phú khoảng 75 km).' },
        { label: 'Lựa chọn thực tế quanh Đồng Phú', value: 'Học viên khu vực thị trấn Tân Phú cũ di chuyển theo ĐT741 vào Đồng Xoài chỉ mất khoảng 10–15 phút để tìm hồ bơi địa phương gần hơn.' },
        { label: 'Giờ di chuyển ĐT741', value: 'Tuyến ĐT741 lưu lượng xe tải khá đông, chú ý đi sớm khi chở trẻ em đi học.' },
      ],
    },
    en: {
      advice:
        'Dong Phu Commune (138.7 sq km uniting former Tan Phu Town, Tan Tien, and Tan Lap in former Dong Phu) lists Dong Thuc Tan Phu Pool (110 Ta Lai) across expanded Dong Nai.',
      notes: [
        { label: 'Township clarity', value: 'Dong Thuc Pool lies ~75 km away on Highway 20’s Tan Phu corridor, distinct from Dong Phu’s Tan Phu.' },
        { label: 'Shorter local commute', value: 'Neighboring Dong Xoai is only 10–15 minutes northwest along DT741 for daily youth training.' },
        { label: 'DT741 caution', value: 'Allow steady margins around heavy transport trucks along Provincial Road 741.' },
      ],
    },
  },
  'hoc-boi-dong-nai/long-binh': {
    vi: {
      advice:
        'Phường Long Bình (hợp nhất Hố Nai, Tân Biên, Long Bình, 40.2 km²) tại Biên Hòa sở hữu ngay Hồ bơi Thảo Linh Long Bình tại Khu phố 2A (gần trường THCS Hoàng Văn Thụ).',
      notes: [
        { label: 'Bể ngay khu phố 2A', value: 'Hồ bơi Thảo Linh thuận tiện cho học sinh quanh Hố Nai, Tân Biên và Long Bình đến học bơi sau giờ tan trường.' },
        { label: 'Trục Quốc lộ 1A – Xa lộ Hà Nội', value: 'Khu vực KCN Biên Hòa 2 – Tam Hiệp giờ tan ca từ 17:00–18:30 thường ùn ứ; nên đi sớm hơn 15 phút.' },
        { label: 'Hỏi lịch lớp hè', value: 'Liên hệ trước để chọn ca ít người hoặc lớp kèm riêng cho trẻ nhút nhát.' },
      ],
    },
    en: {
      advice:
        'Long Binh Ward (40.2 sq km uniting Ho Nai, Tan Bien, and Long Binh in Bien Hoa) directly hosts Thao Linh Long Binh Pool in Quarter 2A near Hoang Van Thu Secondary School.',
      notes: [
        { label: 'In-ward convenience', value: 'Thao Linh Pool in Quarter 2A serves Ho Nai, Tan Bien, and Long Binh families after school.' },
        { label: 'Rush-hour buffer', value: 'Allow 15 extra minutes between 17:00 and 18:30 around Biên Hòa 2 IP and QL1A junctions.' },
        { label: 'Small-group timing', value: 'Book quieter morning or early-evening slots for shy beginners.' },
      ],
    },
  },
  'hoc-boi-dong-nai/long-khanh': {
    vi: {
      advice:
        'Phường Long Khánh (hợp nhất Xuân An, Xuân Bình, Xuân Hòa, Phú Bình, Bàu Trâm, 21.3 km²) có ngay Hồ bơi Thủy Tiên Long Khánh (175 Nguyễn Văn Cừ, Xuân An) và liền kề Hồ bơi Nàng Quen Bảo Vinh (Ấp Ruộng Lớn).',
      notes: [
        { label: 'Hai lựa chọn gần trung tâm', value: 'Thủy Tiên ngay đường Nguyễn Văn Cừ (Xuân An cũ) tiện đi lại nội thị; Nàng Quen bên Bảo Vinh rộng rãi cho cư dân vùng ven.' },
        { label: 'Khung giờ thoáng', value: 'Đầu giờ sáng 06:00–08:00 và sau 16:30 thời tiết vùng Long Khánh rất dễ chịu.' },
        { label: 'Chuẩn bị vật dụng', value: 'Nhớ mang kính bơi vừa cỡ và kiểm tra trước lịch vệ sinh nước hàng tuần.' },
      ],
    },
    en: {
      advice:
        'Long Khanh Ward (21.3 sq km uniting Xuan An, Xuan Binh, Xuan Hoa, Phu Binh, and Bau Tram) directly features Thuy Tien Pool (175 Nguyen Van Cu) alongside nearby Nang Quen Pool in Bao Vinh.',
      notes: [
        { label: 'Two central choices', value: 'Thuy Tien in Xuan An offers immediate downtown access, while Nang Quen in Bao Vinh adds nearby variety.' },
        { label: 'Comfortable hours', value: '06:00–08:00 mornings and post-16:30 afternoons stay pleasantly mild.' },
        { label: 'Maintenance check', value: 'Confirm weekly water-maintenance schedules before starting a regular lap routine.' },
      ],
    },
  },
  'hoc-boi-dong-nai/nhon-trach': {
    vi: {
      advice:
        'Xã Nhơn Trạch (hợp nhất Hiệp Phước, Long Tân, Phú Thạnh, Phú Hội, Phước Thiền, 108 km²) quy tụ hai điểm bơi phục vụ cả cư dân và chuyên gia KCN là Hồ bơi Terra Flora Nhơn Trạch và Hồ bơi Thành Đạt KCN Nhơn Trạch (đường số 12, KCN Nhơn Trạch 1).',
      notes: [
        { label: 'Hai địa điểm tại chỗ', value: 'Terra Flora nằm ngay khu đô thị trung tâm Nhơn Trạch; Thành Đạt thuận tiện cho người làm việc quanh KCN Nhơn Trạch 1.' },
        { label: 'Lưu ý khung giờ KCN', value: 'Trục đường 25B và 25C đông xe tải nặng và xe đưa đón công nhân vào lúc 17:00–18:30; ưu tiên khung cuối tuần cho trẻ nhỏ.' },
        { label: 'An toàn sông Lòng Tàu – Đồng Nai', value: 'Vùng Phú Thạnh – Long Tân tiếp giáp nhiều nhánh sông lớn nên cần ưu tiên phổ cập kỹ năng thả nổi cho trẻ.' },
      ],
    },
    en: {
      advice:
        'Nhon Trach Commune (108 sq km uniting Hiep Phuoc, Long Tan, Phu Thanh, Phu Hoi, and Phuoc Thien) hosts Terra Flora Pool and Thanh Dat IP Pool (Road 12, Nhon Trach 1).',
      notes: [
        { label: 'Dual local options', value: 'Terra Flora serves central residential neighborhoods, while Thanh Dat fits schedules around Nhon Trach 1 IP.' },
        { label: 'Industrial road caution', value: 'Roads 25B and 25C carry heavy truck traffic at 17:00–18:30; weekend mornings ease family commutes.' },
        { label: 'River delta safety', value: 'Teach strong survival floating early for youth living near Dong Nai and Long Tau river branches.' },
      ],
    },
  },
  'hoc-boi-dong-nai/phuoc-thai': {
    vi: {
      advice:
        'Xã Phước Thái (hợp nhất Tân Hiệp – Long Thành, Phước Bình, Phước Thái, 85.9 km²) nằm dọc hành lang Quốc lộ 51; danh mục tỉnh hiện tham chiếu Hồ bơi Cát Tường Tân Hiệp (Số 02 Lê Quý Đôn, P. Tân Hiệp, Biên Hòa).',
      notes: [
        { label: 'Phân biệt Tân Hiệp Long Thành & Biên Hòa', value: 'Hồ bơi Cát Tường nằm ở phường Tân Hiệp trung tâm TP. Biên Hòa cũ (cách khu Tân Hiệp – Phước Thái tại Long Thành khoảng 35–40 km theo QL51).' },
        { label: 'Tuyến gần hơn hàng ngày', value: 'Học sinh Phước Thái – Phước Bình nên kiểm tra thêm các hồ bơi ngay thị trấn Long Thành cũ (~15 km) hoặc khu Mỹ Xuân – Phú Mỹ để đỡ đi xa.' },
        { label: 'Lưu ý Quốc lộ 51', value: 'Quốc lộ 51 nhiều xe container ra vào cảng Cái Mép; chọn giờ di chuyển hợp lý khi đưa trẻ đi học.' },
      ],
    },
    en: {
      advice:
        'Phuoc Thai Commune (85.9 sq km uniting Tan Hiep in former Long Thanh, Phuoc Binh, and Phuoc Thai) connects along Highway 51 toward Cát Tường Tan Hiep Pool in Bien Hoa.',
      notes: [
        { label: 'Location clarity', value: 'Cat Tuong Pool sits 35–40 km northwest in Bien Hoa’s Tan Hiep Ward, separate from Long Thanh’s Tan Hiep commune.' },
        { label: 'Closer daily hubs', value: 'For weekday training, check pools closer to Long Thanh Town or neighboring Phu My (~10–15 km).' },
        { label: 'Highway 51 caution', value: 'Stay mindful of heavy port freight along QL51 when planning student rides.' },
      ],
    },
  },
  'hoc-boi-dong-nai/ta-lai': {
    vi: {
      advice:
        'Xã Tà Lài (hợp nhất Phú Thịnh, Phú Lập, Tà Lài – Tân Phú, 83.3 km²) nằm ngay bên tuyến đường Tà Lài nối thẳng ra Hồ bơi Đông Thức Tân Phú (110 đường Tà Lài, xã Tân Phú).',
      notes: [
        { label: 'Điểm học gần trục Tà Lài', value: 'Hồ bơi Đông Thức (110 Tà Lài) là cơ sở chính phục vụ học sinh khu vực Phú Lập, Phú Thịnh và Tà Lài.' },
        { label: 'An toàn sông Đồng Nai', value: 'Vùng Tà Lài giáp sông Đồng Nai và rừng Nam Cát Tiên nhiều đoạn nước sâu xoáy; trang bị kỹ năng bơi sinh tồn từ sớm là rất cần thiết.' },
        { label: 'Mùa mưa cao nguyên', value: 'Kiểm tra thời tiết trước khi xuất phát vào các buổi chiều tháng 6–10.' },
      ],
    },
    en: {
      advice:
        'Ta Lai Commune (83.3 sq km uniting Phu Thinh, Phu Lap, and Ta Lai) runs directly down Ta Lai Road to Dong Thuc Tan Phu Pool (110 Ta Lai Street).',
      notes: [
        { label: 'Direct corridor pool', value: 'Dong Thuc Pool on Ta Lai Street anchors basic and survival swim courses for surrounding villages.' },
        { label: 'Dong Nai River caution', value: 'Fast currents near upper Dong Nai channels make pool-based water safety crucial for kids.' },
        { label: 'Rainy-season check', value: 'Check afternoon rain forecasts between June and October before heading down.' },
      ],
    },
  },
  'hoc-boi-dong-nai/tam-hiep': {
    vi: {
      advice:
        'Phường Tam Hiệp (hợp nhất Tân Hiệp, Tân Mai, Bình Đa, Tam Hiệp, 10.8 km²) tại lõi TP. Biên Hòa cũ sở hữu trực tiếp Hồ bơi Cát Tường Tân Hiệp tại Số 02 Lê Quý Đôn (khu Tân Hiệp cũ).',
      notes: [
        { label: 'Bể ngay trung tâm Biên Hòa', value: 'Hồ bơi Cát Tường Tân Hiệp (02 Lê Quý Đôn) thuận tiện cho cả bốn phường cũ Tân Mai, Bình Đa, Tân Hiệp và Tam Hiệp.' },
        { label: 'Lưu ý giao thông Đồng Khởi – QL1A', value: 'Ngã tư Tân Phong và vòng xoay Tam Hiệp rất đông vào 16:45–18:15; nên đi qua đường nhánh nội thị nếu tiện.' },
        { label: 'Chọn ca sáng hoặc cuối tuần', value: 'Khung giờ sáng sớm thoáng làn và ít chịu ảnh hưởng kẹt xe.' },
      ],
    },
    en: {
      advice:
        'Tam Hiep Ward (10.8 sq km uniting Tan Hiep, Tan Mai, Binh Da, and Tam Hiep in central Bien Hoa) directly hosts Cat Tuong Tan Hiep Pool at 02 Le Quy Don.',
      notes: [
        { label: 'Central urban pool', value: 'Cat Tuong Pool (02 Le Quy Don) sits minutes from Tan Mai, Binh Da, and Tam Hiep.' },
        { label: 'Traffic timing', value: 'Tam Hiep and Tan Phong junctions congest at 16:45–18:15; allow extra travel buffer.' },
        { label: 'Clearer sessions', value: 'Morning or weekend hours offer calmer lanes and stress-free rides.' },
      ],
    },
  },
  'hoc-boi-dong-nai/tan-khai': {
    vi: {
      advice:
        'Xã Tân Khai (hợp nhất thị trấn Tân Khai, Tân Hiệp – Hớn Quản, Đồng Nơ, 161.8 km²) thuộc vùng Hớn Quản mở rộng; danh mục tỉnh Đồng Nai hiện liên kết tới Hồ bơi Cát Tường Tân Hiệp (02 Lê Quý Đôn, Biên Hòa).',
      notes: [
        { label: 'Phân biệt Tân Hiệp Hớn Quản & Biên Hòa', value: 'Hồ bơi Cát Tường nằm ở phường Tân Hiệp tại Biên Hòa (cách Tân Khai – Hớn Quản khoảng 85 km dọc Quốc lộ 13).' },
        { label: 'Gợi ý tuyến gần khu Bình Long – Chơn Thành', value: 'Với nhu cầu học hàng tuần, học sinh Tân Khai có thể ưu tiên kiểm tra các hồ bơi ngay thị xã Bình Long hoặc Chơn Thành (~10–15 km) sẽ thuận tiện hơn nhiều.' },
        { label: 'Lưu ý Quốc lộ 13', value: 'Trục Quốc lộ 13 mật độ xe lớn; phụ huynh luôn đi sát đón trẻ ở các điểm gần đường lớn.' },
      ],
    },
    en: {
      advice:
        'Tan Khai Commune (161.8 sq km uniting former Tan Khai Town, Tan Hiep in Hon Quan, and Dong No) links within expanded Dong Nai to Cat Tuong Tan Hiep Pool in Bien Hoa.',
      notes: [
        { label: 'Name clarification', value: 'Cat Tuong Pool sits 85 km south in Bien Hoa’s Tan Hiep Ward, separate from Hon Quan’s Tan Hiep.' },
        { label: 'Closer daily choice', value: 'Check seasonal pools in nearby Binh Long or Chon Thanh (~10–15 km) for regular weekly rides.' },
        { label: 'QL13 safety', value: 'Watch busy National Highway 13 traffic during school-run hours.' },
      ],
    },
  },
  'hoc-boi-dong-nai/tan-trieu': {
    vi: {
      advice:
        'Phường Tân Triều (hợp nhất Tân Phong, Tân Bình, Bình Lợi, Thạnh Phú, 63.3 km²) nằm dọc bờ sông Đồng Nai từ Vĩnh Cửu về Biên Hòa, sở hữu ngay Hồ bơi Sông Phố Biên Hòa tại Số 05 Nguyễn Ái Quốc (Tân Phong cũ).',
      notes: [
        { label: 'Bể đường Nguyễn Ái Quốc', value: 'Hồ bơi Sông Phố (05 Nguyễn Ái Quốc, khu Tân Phong) rất gần cầu Hóa An và thuận tiện cho cư dân Thạnh Phú – Tân Bình xuống tập.' },
        { label: 'Lựa chọn phụ gần đường 768', value: 'Ngoài Sông Phố, người học phía Bình Lợi – Thạnh Phú cũng có thể qua Hồ bơi Babylon bên Trảng Dài theo ĐT768.' },
        { label: 'An toàn cù lao sông Đồng Nai', value: 'Khu vực vườn bưởi Tân Triều bao bọc bởi nhánh sông Đồng Nai; nhắc trẻ luôn mặc áo phao khi qua bến đò.' },
      ],
    },
    en: {
      advice:
        'Tan Trieu Ward (63.3 sq km uniting Tan Phong, Tan Binh, Binh Loi, and Thanh Phu along the Dong Nai River) directly hosts Song Pho Bien Hoa Pool at 05 Nguyen Ai Quoc (former Tan Phong).',
      notes: [
        { label: 'Convenient urban edge', value: 'Song Pho Pool (05 Nguyen Ai Quoc) connects quickly down DT768 from Thanh Phu and Tan Binh.' },
        { label: 'Nearby alternative', value: 'Babylon Pool in adjacent Trang Dai provides another close eastern option.' },
        { label: 'Riverbank caution', value: 'Surrounded by Dong Nai river channels around Tan Trieu islets, insist on life jackets near boats and ferries.' },
      ],
    },
  },
  'hoc-boi-dong-nai/tho-son': {
    vi: {
      advice:
        'Xã Thọ Sơn (hợp nhất Phú Sơn – Bù Đăng, Đồng Nai – Bù Đăng, Thọ Sơn, 307.7 km²) thuộc vùng núi Bù Đăng (Bình Phước cũ) sáp nhập vào Đồng Nai; danh mục tỉnh hiện tham chiếu các cụm bể Biên Hòa và Tân Phú (Đông Thức, Sông Phố, Babylon).',
      notes: [
        { label: 'Đặc thù địa bàn 307 km² vùng Bù Đăng', value: 'Từ Thọ Sơn – Bù Đăng dọc Quốc lộ 14 về cụm Tân Phú hoặc Biên Hòa mất 120–150 km; các bể này phù hợp khi xuống phố lớn.' },
        { label: 'Ưu tiên cơ sở ngay Bù Đăng – Đồng Xoài', value: 'Cho lịch tập hàng tuần của trẻ em, phụ huynh nên tìm trước hồ bơi tư nhân hoặc bể trường học quanh thị trấn Đức Phong (Bù Đăng cũ).' },
        { label: 'An toàn thác suối vùng cao', value: 'Tránh tắm tự phát tại thác Đứng, suối Đăk R’tih hoặc hồ thủy điện trên địa bàn.' },
      ],
    },
    en: {
      advice:
        'Tho Son Commune (307.7 sq km uniting Phu Son, Dong Nai, and Tho Son in former Bu Dang) carries expanded-province references to Bien Hoa and Tan Phu pools.',
      notes: [
        { label: 'Long highland haul', value: 'Bien Hoa and Tan Phu lie 120–150 km south along QL14; check seasonal pools in nearby Duc Phong (Bu Dang) for weekly classes.' },
        { label: 'Local summer checks', value: 'Monitor school portable-pool programs inside former Bu Dang District during May–August.' },
        { label: 'Waterfall safety', value: 'Keep children strictly out of rocky mountain rapids and hydro reservoirs.' },
      ],
    },
  },
  'hoc-boi-dong-nai/trang-dai': {
    vi: {
      advice:
        'Phường Trảng Dài (hợp nhất Trảng Dài và Thiện Tân, 37.3 km²) là khu dân cư đông đúc phía Bắc Biên Hòa, có ngay điểm tập trong phường là Hồ bơi Babylon Trảng Dài (KDC Phú Gia 1).',
      notes: [
        { label: 'Bể ngay KDC Phú Gia 1', value: 'Hồ bơi Babylon Trảng Dài phục vụ trực tiếp học sinh và gia đình Trảng Dài – Thiện Tân không phải đi xuyên kẹt xe ra đường Đồng Khởi.' },
        { label: 'Giao thông đường Bùi Trọng Nghĩa', value: 'Đường nhánh khu Trảng Dài khá đông giờ tan trường; sắp xếp đi trước 16:30 hoặc chọn sáng cuối tuần.' },
        { label: 'Đặt lịch lớp kèm trước', value: 'Do mật độ dân cư phường rất cao, phụ huynh nên đăng ký sớm suất bơi hè cho trẻ từ tháng 5.' },
      ],
    },
    en: {
      advice:
        'Trang Dai Ward (37.3 sq km uniting Trang Dai and Thien Tan) directly hosts Babylon Trang Dai Pool inside Phu Gia 1 Residential Area.',
      notes: [
        { label: 'In-ward convenience', value: 'Babylon Pool in Phu Gia 1 saves families a long congested ride toward central Dong Khoi.' },
        { label: 'Local street rush', value: 'Inner Trang Dai streets get crowded at school dismissal; weekend mornings or pre-16:30 slots flow better.' },
        { label: 'Early summer sign-up', value: 'High neighborhood demand fills beginner youth groups quickly after May.' },
      ],
    },
  },
  'hoc-boi-tphcm/an-dong': {
    vi: {
      advice:
        'Phường An Đông (hợp nhất Phường 5, Phường 7, Phường 9 – Quận 5 cũ, 1.32 km²) sở hữu ngay Hồ bơi Trung tâm TDTT Quận 5 tại Số 100 đường Tản Đà.',
      notes: [
        { label: 'Bể ngay tại số 100 Tản Đà', value: 'Hồ bơi Trung tâm TDTT Quận 5 nằm ngay lõi phường An Đông, đi bộ hoặc xe máy vài phút từ Trần Hưng Đạo, Hùng Vương.' },
        { label: 'Khu vực đông giờ tan học', value: 'Trục Tản Đà – Nguyễn Trãi có nhiều trường học và bệnh viện; ưu tiên ca sáng sớm 06:00–07:30 hoặc tối sau 18:30.' },
        { label: 'Lựa chọn sát cạnh', value: 'Nếu cần đổi làn hoặc giờ mở khác, Hồ bơi Tản Đà (69 Tản Đà) và Lam Sơn (242 Trần Bình Trọng) cũng nằm trong bán kính rất gần.' },
      ],
    },
    en: {
      advice:
        'An Dong Ward (1.32 sq km uniting former District 5’s Wards 5, 7, and 9) directly hosts District 5 Sports Center Pool at 100 Tan Da Street.',
      notes: [
        { label: 'Walkable central venue', value: '100 Tan Da sits minutes from Tran Hung Dao and Hung Vuong boulevards.' },
        { label: 'Timing around schools', value: 'Tan Da – Nguyen Trai gets busy around hospital and school dismissal; early mornings or post-18:30 run smoother.' },
        { label: 'Adjacent backups', value: '69 Tan Da and Lam Son Pool (242 Tran Binh Trong) sit right nearby for extra time flexibility.' },
      ],
    },
  },
  'hoc-boi-tphcm/an-hoi-tay': {
    vi: {
      advice:
        'Phường An Hội Tây (hợp nhất Phường 12, Phường 14 – quận Gò Vấp cũ, 3.81 km²) nằm ở phía Tây Gò Vấp; danh mục hệ thống hiện gắn kết quả gợi ý Hồ bơi Phú Lâm (157 Kinh Dương Vương, Quận 6 cũ).',
      notes: [
        { label: 'Lựa chọn sát nhà tại Gò Vấp', value: 'Hồ bơi Phú Lâm ở Quận 6 cũ cách Gò Vấp khoảng 12–15 km; thực tế cư dân An Hội Tây đi sang Hồ bơi Đạt Đức (410 Thống Nhất) hoặc Hồ bơi Làng Hoa (57/1 Lê Văn Thọ) ngay Gò Vấp chỉ mất 5–10 phút.' },
        { label: 'Di chuyển qua Quang Trung – Phan Huy Ích', value: 'Nếu có việc sang khu Bình Tân – Quận 6, Hồ bơi Phú Lâm thuận tiện rẽ vào đường Kinh Dương Vương.' },
        { label: 'Tránh giờ cao điểm', value: 'Đường Quang Trung – Phan Huy Ích thường ùn ứ khung 17:15–18:45.' },
      ],
    },
    en: {
      advice:
        'An Hoi Tay Ward (3.81 sq km uniting former Go Vap Wards 12 and 14) carries a cross-district listing to Phu Lam Pool (157 Kinh Duong Vuong), though Go Vap pools lie much closer.',
      notes: [
        { label: 'Shorter local options', value: 'Rather than traveling 12–15 km south to Phu Lam, Dat Duc Pool (410 Thong Nhat) and Lang Hoa Pool (57/1 Le Van Tho) in Go Vap are just 5–10 minutes away.' },
        { label: 'Route awareness', value: 'Avoid 17:15–18:45 rush congestion along Quang Trung and Phan Huy Ich.' },
        { label: 'Verify pool lanes', value: 'Check class schedules ahead at whichever neighborhood pool you choose.' },
      ],
    },
  },
  'hoc-boi-tphcm/an-lac': {
    vi: {
      advice:
        'Phường An Lạc (hợp nhất Bình Trị Đông B, An Lạc A, An Lạc, 10.47 km²) ở cửa ngõ Bình Tân sở hữu điểm bơi dân sinh quen thuộc là Hồ bơi Chung cư Lê Thành tại khu dân cư Lê Thành (đường Mã Lò).',
      notes: [
        { label: 'Bể ngay khu Mã Lò', value: 'Hồ bơi Chung cư Lê Thành thuận tiện cho cư dân KDC Lê Thành, Tên Lửa và khu vực bến xe Miền Tây.' },
        { label: 'Hỏi quy định vé khách ngoài', value: 'Kiểm tra trước quầy quản lý hồ bơi chung cư về mức vé lượt cho cư dân ngoài khu và giờ đón lớp học kèm.' },
        { label: 'Lựa chọn thêm gần đó', value: 'Nếu cần hồ công cộng rộng hơn theo trục Kinh Dương Vương, có thể di chuyển vài phút sang Hồ bơi Phú Lâm (157 Kinh Dương Vương).' },
      ],
    },
    en: {
      advice:
        'An Lac Ward (10.47 sq km uniting Binh Tri Dong B, An Lac A, and An Lac) in Binh Tan hosts Le Thanh Apartment Pool inside the Le Thanh residential area on Ma Lo Street.',
      notes: [
        { label: 'Close to Ten Lua', value: 'Convenient for families around Ma Lo, Ten Lua, and the Western Bus Station area.' },
        { label: 'Visitor policy check', value: 'Confirm public day-pass pricing and coach entry rules at the apartment pool reception desk.' },
        { label: 'Public option nearby', value: 'Phu Lam Pool (157 Kinh Duong Vuong) sits minutes east for extra lap lanes.' },
      ],
    },
  },
  'hoc-boi-tphcm/an-nhon': {
    vi: {
      advice:
        'Phường An Nhơn (hợp nhất Phường 5, Phường 6 – quận Gò Vấp cũ, 3.23 km²) nằm bên bờ kênh Tham Lương – Dương Quảng Hàm; danh mục hiện đối chiếu cụm Quận 8 (Samland Giai Việt và Chánh Hưng) bên kia thành phố.',
      notes: [
        { label: 'Phân biệt khu vực Gò Vấp & Quận 8', value: 'Samland Giai Việt và Chánh Hưng đều ở đường Tạ Quang Bửu / Phạm Hùng (khu Quận 8 cũ), cách An Nhơn Gò Vấp hơn 14 km.' },
        { label: 'Lựa chọn sát bên An Nhơn', value: 'Cho nhu cầu học hàng ngày của trẻ em Phường 5 – 6 Gò Vấp cũ, Hồ bơi Đạt Đức (410 Thống Nhất) hoặc các hồ dọc Phan Văn Trị – Bình Thạnh gần hơn rất nhiều (~10 phút).' },
        { label: 'Chủ động di chuyển', value: 'Chỉ nên chọn cụm Chánh Hưng nếu bạn làm việc hoặc có lịch trình thường xuyên phía Nam Sài Gòn.' },
      ],
    },
    en: {
      advice:
        'An Nhon Ward (3.23 sq km uniting former Go Vap Wards 5 and 6) lists District 8 pools (Samland Giai Viet & Chanh Hung) in the cross-ward index, though northern Go Vap facilities sit far closer.',
      notes: [
        { label: 'Cross-city gap', value: 'Samland Giai Viet and Chanh Hung lie 14+ km south near Pham Hung; reserve them only if you commute south.' },
        { label: 'Right nearby in Go Vap', value: 'Dat Duc Pool (410 Thong Nhat) and neighboring Binh Thanh pools sit roughly 10 minutes away for daily classes.' },
        { label: 'Route planning', value: 'Check peak traffic along Nguyen Thai Son and Phan Van Tri before afternoon rides.' },
      ],
    },
  },
  'hoc-boi-tphcm/an-phu-dong': {
    vi: {
      advice:
        'Phường An Phú Đông (hợp nhất Thạnh Lộc và An Phú Đông, 14.59 km²) sở hữu không gian xanh mát ngay tại địa bàn với Hồ bơi Khu Du lịch Bến Xưa tại Số 39A Hà Huy Giáp (Thạnh Lộc cũ).',
      notes: [
        { label: 'Hồ bơi ngay 39A Hà Huy Giáp', value: 'KDL Bến Xưa rất tiện cho gia đình quanh Thạnh Lộc – An Phú Đông đưa trẻ học bơi kết hợp không gian cây xanh bên sông Vàm Thuật.' },
        { label: 'Kiểm tra vé bơi & giờ mở', value: 'Hỏi trước cổng khu du lịch điều kiện mua vé hồ bơi riêng không kèm dịch vụ nhà hàng.' },
        { label: 'Nút giao Ngã Tư Ga', value: 'Đoạn Quốc lộ 1A giao Hà Huy Giáp (Ngã Tư Ga) đông xe container và xe buýt; cẩn thận khi rẽ vào buổi chiều.' },
      ],
    },
    en: {
      advice:
        'An Phu Dong Ward (14.59 sq km uniting Thanh Loc and An Phu Dong) directly hosts Ben Xua Tourism Area Pool at 39A Ha Huy Giap (former Thanh Loc).',
      notes: [
        { label: 'In-ward green setting', value: 'Ben Xua on Ha Huy Giap provides shaded poolside space right beside the Vam Thuat river.' },
        { label: 'Entry check', value: 'Verify pool-only day ticket rates at the Ben Xua gate before entering.' },
        { label: 'Nga Tu Ga traffic', value: 'Watch heavy truck flow where Ha Huy Giap meets Highway 1A.' },
      ],
    },
  },
  'hoc-boi-tphcm/ba-diem': {
    vi: {
      advice:
        'Xã Bà Điểm (hợp nhất Xuân Thới Thượng, Trung Chánh, Bà Điểm, 27.36 km²) có ngay địa điểm học bơi tại chỗ là Hồ bơi Củ Tỏi Hóc Môn trên trục Phan Văn Hớn.',
      notes: [
        { label: 'Hồ ngay trục Phan Văn Hớn', value: 'Hồ bơi Củ Tỏi nằm trực tiếp trong địa bàn Bà Điểm, tiện đi lại từ Trung Chánh và Xuân Thới Thượng.' },
        { label: 'Lựa chọn phụ gần đường Tô Ký', value: 'Học sinh phía Trung Chánh giáp Quận 12 cũ cũng có thể tham khảo thêm Hồ bơi Tô Ký (559 Tô Ký) chỉ cách vài phút.' },
        { label: 'An toàn giờ tan tầm', value: 'Đường Phan Văn Hớn và Quốc lộ 22 cuối ngày nhiều xe tải giao hàng; giữ làn xe máy an toàn khi chở bé.' },
      ],
    },
    en: {
      advice:
        'Ba Diem Commune (27.36 sq km uniting Xuan Thoi Thuong, Trung Chanh, and Ba Diem) directly hosts Cu Toi Hoc Mon Pool along Phan Van Hon Street.',
      notes: [
        { label: 'In-commune pool', value: 'Cu Toi Pool on Phan Van Hon serves Trung Chanh and Xuan Thoi Thuong families locally.' },
        { label: 'Nearby alternative', value: 'Residents near Trung Chanh are also minutes from To Ky Pool (559 To Ky) in adjacent District 12.' },
        { label: 'Afternoon road care', value: 'Allow extra caution around heavy delivery traffic on Phan Van Hon and QL22.' },
      ],
    },
  },
  'hoc-boi-tphcm/ben-cat': {
    vi: {
      advice:
        'Phường Bến Cát (hợp nhất Tân Hưng – Bàu Bàng, Lai Hưng, Mỹ Phước, 100.89 km²) thuộc vùng đô thị công nghiệp Bến Cát sáp nhập vào TP.HCM, sở hữu trực tiếp Hồ bơi Trung tâm TDTT Thị xã Bến Cát trên đường 30 Tháng 4.',
      notes: [
        { label: 'Bể ngay khu Mỹ Phước', value: 'Trung tâm TDTT Bến Cát (đường 30 Tháng 4) phục vụ thuận tiện con em cư dân Mỹ Phước, Lai Hưng và KCN Mỹ Phước 1–3.' },
        { label: 'Khoảng cách Lai Hưng – Tân Hưng', value: 'Từ trục Quốc lộ 13 xuống khu trung tâm Bến Cát đi thẳng rất thoáng, chỉ mất 10–15 phút.' },
        { label: 'Lớp phổ cập hè', value: 'Thường sôi nổi vào các tháng 5–8; ưu tiên ca sáng sớm hoặc sau 16:30 để tránh nắng.' },
      ],
    },
    en: {
      advice:
        'Ben Cat Ward (100.89 sq km uniting Tan Hung, Lai Hung, and My Phuoc in expanded northern HCMC) hosts Ben Cat Sports Center Pool right on 30 Thang 4 Street.',
      notes: [
        { label: 'Central My Phuoc hub', value: 'Serves industrial-park families across My Phuoc 1–3 and Lai Hung within 10–15 minutes off QL13.' },
        { label: 'Summer training', value: 'Popular for May–August youth swim-safety classes; pick pre-08:30 or post-16:30 times.' },
        { label: 'Straight QL13 commute', value: 'Clear arterial access along Highway 13 makes weekend trips smooth.' },
      ],
    },
  },
  'hoc-boi-tphcm/ben-thanh': {
    vi: {
      advice:
        'Phường Bến Thành (hợp nhất Bến Thành, Phạm Ngũ Lão, Cầu Ông Lãnh, Nguyễn Thái Bình, 1.85 km²) ngay lõi Quận 1 cũ sở hữu hai lựa chọn nổi bật tại chỗ: Hồ bơi Cung Văn Hóa Lao Động TP.HCM (55B Nguyễn Thị Minh Khai) và Hồ bơi KS Pullman Saigon Centre (148 Trần Hưng Đạo).',
      notes: [
        { label: 'Hai phong cách tập khác biệt', value: 'Cung Văn Hóa Lao Động (55B Nguyễn Thị Minh Khai) rộng rãi nhiều làn cho người tập nghiêm túc và lớp kèm 1-1 giá hợp lý; Pullman (148 Trần Hưng Đạo) tiện nghi chuẩn khách sạn 5 sao.' },
        { label: 'Di chuyển trung tâm Quận 1', value: 'Cả hai điểm đều nằm trong bán kính vài phút đi xe từ chợ Bến Thành và phố Tây Phạm Ngũ Lão.' },
        { label: 'Gửi xe & giờ cao điểm', value: 'Cổng 55B Nguyễn Thị Minh Khai dễ gửi xe máy; tránh khung 17:30–18:30 quanh vòng xoay Phù Đổng và Trần Hưng Đạo.' },
      ],
    },
    en: {
      advice:
        'Ben Thanh Ward (1.85 sq km uniting downtown former District 1 wards) directly houses two distinct pools: HCMC Labor Culture Palace (55B Nguyen Thi Minh Khai) and Pullman Saigon Centre (148 Tran Hung Dao).',
      notes: [
        { label: 'Two distinct formats', value: 'Labor Culture Palace offers spacious athletic lanes and accessible coaching rates; Pullman delivers 5-star hotel convenience.' },
        { label: 'Walkable downtown', value: 'Both lie within a few minutes of Ben Thanh Market and Pham Ngu Lao.' },
        { label: 'Peak-hour parking', value: 'Use the 55B gate parking and avoid 17:30–18:30 bottlenecks near Phu Dong roundabout.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-chanh': {
    vi: {
      advice:
        'Xã Bình Chánh (hợp nhất Tân Quý Tây, Bình Chánh, An Phú Tây, 21.33 km²) nằm dọc trục Quốc lộ 1A – Nguyễn Văn Linh phía Tây Nam, thuận tiện di chuyển ra Hồ bơi Terra Mia (KDC 6B Intresco, đường Phạm Hùng nối dài).',
      notes: [
        { label: 'Bể KDC 6B Intresco', value: 'Hồ bơi Terra Mia nằm sát đại lộ Nguyễn Văn Linh, dễ tiếp cận khi chạy xe từ Quốc lộ 1A qua đường tránh hoặc Nguyễn Văn Linh.' },
        { label: 'Hỏi điều kiện lớp ngoài', value: 'Vì thuộc khu dân cư/chung cư, xác nhận trước giờ đón khách ngoài và quy định dạy kèm tại ban quản lý.' },
        { label: 'Cẩn thận giao thông QL1A', value: 'Nút giao Bình Điền và QL1A nhiều xe tải nặng; ưu tiên đưa trẻ đi vào sáng cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Binh Chanh Commune (21.33 sq km uniting Tan Quy Tay, Binh Chanh, and An Phu Tay) links eastward along Nguyen Van Linh Boulevard to Terra Mia Pool in 6B Intresco Residential Area.',
      notes: [
        { label: 'Corridor link', value: 'Terra Mia off extended Pham Hung Street connects smoothly from Nguyen Van Linh Boulevard.' },
        { label: 'Guest access check', value: 'Verify non-resident admission fees and coaching access with residential pool management.' },
        { label: 'Highway safety', value: 'Binh Dien and QL1A carry heavy freight; weekend mornings ease family travel.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-dong': {
    vi: {
      advice:
        'Phường Bình Đông (hợp nhất Phường 6, Phường 7, Phường 5 – Quận 8 cũ và An Phú Tây, 8.93 km²) nằm ngay tại khu Chánh Hưng – Phạm Hùng với hai hồ bơi rất gần: Hồ bơi Samland Giai Việt (854 Tạ Quang Bửu) và Hồ bơi Chánh Hưng (306/1 Phạm Hùng).',
      notes: [
        { label: 'Hai lựa chọn trên trục Phạm Hùng – Tạ Quang Bửu', value: 'Samland Giai Việt nằm trong cụm căn hộ Tạ Quang Bửu (hỏi điều kiện khách ngoài trước); Hồ bơi Chánh Hưng ở hẻm 306/1 Phạm Hùng dễ tiếp cận đại chúng hơn.' },
        { label: 'Giao thông qua cầu Chánh Hưng', value: 'Đoạn Phạm Hùng và Tạ Quang Bửu khung 17:00–18:30 khá đông; đi sớm để tránh trễ ca học.' },
        { label: 'Phòng đuối nước kênh rạch', value: 'Khu vực nhiều kênh rạch nhánh cầu Nhị Thiên Đường – Cần Giuộc; rất nên cho trẻ hoàn tất khóa bơi từ 6 tuổi.' },
      ],
    },
    en: {
      advice:
        'Binh Dong Ward (8.93 sq km uniting southern former District 8 wards and An Phu Tay) sits right beside Samland Giai Viet Pool (854 Ta Quang Buu) and Chanh Hung Pool (306/1 Pham Hung).',
      notes: [
        { label: 'Two Chanh Hung picks', value: 'Confirm visitor rules at Samland Giai Viet apartment pool, or pick public-oriented Chanh Hung Pool at 306/1 Pham Hung.' },
        { label: 'Bridge bottlenecks', value: 'Ta Quang Buu and Pham Hung slow between 17:00 and 18:30; allow extra minutes.' },
        { label: 'Canal-side safety', value: 'Give school-age children strong water-safety training around local canals.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-hung': {
    vi: {
      advice:
        'Xã Bình Hưng (hợp nhất Phong Phú, Bình Hưng và Phường 7 Quận 8 cũ, 32.63 km²) sở hữu ngay trên địa bàn Hồ bơi Terra Mia (KDC 6B Intresco, Phạm Hùng nối dài), đồng thời tham chiếu thêm cụm quy mô lớn như Celadon Sports & Resort Club (Bình Tân / Tân Phú).',
      notes: [
        { label: 'Hồ ngay tại Bình Hưng', value: 'Hồ bơi Terra Mia (đường Phạm Hùng nối dài, KDC 6B) ngay trong xã rất tiện cho cư dân Phong Phú – Bình Hưng – Trung Sơn.' },
        { label: 'Phương án cao cấp phía Tây', value: 'Nếu cần tổ hợp thể thao quy mô lớn có bể thi đấu dài và gym, Celadon Sports & Resort Club ở KĐT Celadon City cách khoảng 30 phút qua Vành đai trong / Quốc lộ 1A.' },
        { label: 'Lớp kèm thiếu nhi', value: 'Khu Trung Sơn – 6B Intresco có nhiều lớp kèm riêng 1-1 khung chiều tối và cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Binh Hung Commune (32.63 sq km uniting Phong Phu, Binh Hung, and former Ward 7 District 8) directly hosts Terra Mia Pool in 6B Intresco, alongside the citywide Celadon Sports reference.',
      notes: [
        { label: 'Immediate in-commune option', value: 'Terra Mia Pool on extended Pham Hung serves Phong Phu and Trung Son residents minutes from home.' },
        { label: 'Full-scale sports club', value: 'Celadon Sports & Resort Club lies 30 minutes north for multi-sport members seeking larger pools.' },
        { label: 'Family scheduling', value: 'Evening and weekend 1-on-1 youth sessions are convenient around 6B Intresco.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-hung-hoa': {
    vi: {
      advice:
        'Phường Bình Hưng Hòa (hợp nhất Bình Hưng Hòa, Sơn Kỳ, Bình Hưng Hòa A, 8.47 km²) nằm sát bên KĐT Celadon City với điểm nhấn là Hồ bơi Celadon Sports & Resort Club (đường Bờ Bao Tân Thắng – D2).',
      notes: [
        { label: 'Tổ hợp Celadon sát vách', value: 'Celadon Sports & Resort Club có hồ bơi tiêu chuẩn và tiện ích thể thao đồng bộ, rất tiện từ Sơn Kỳ – Bình Hưng Hòa.' },
        { label: 'Kiểm tra thẻ hội viên', value: 'Xác nhận trước mức vé khách lẻ so với gói hội viên hoặc điều kiện đi cùng cư dân Celadon City.' },
        { label: 'Lựa chọn bình dân gần đó', value: 'Học viên muốn hồ dịch vụ chi phí mềm quanh khu Sơn Kỳ – Tân Phú có thể sang thêm Hồ bơi Tây Thạnh (87 Chế Lan Viên) ngay kế bên.' },
      ],
    },
    en: {
      advice:
        'Binh Hung Hoa Ward (8.47 sq km uniting Binh Hung Hoa, Son Ky, and Binh Hung Hoa A) borders Celadon City and Celadon Sports & Resort Club along Bo Bao Tan Thang.',
      notes: [
        { label: 'Adjacent flagship club', value: 'Celadon Sports & Resort Club offers athletic pools and full amenities steps from Son Ky.' },
        { label: 'Pass policy check', value: 'Verify guest day-pass options versus resident/member-sponsored access before heading over.' },
        { label: 'Budget public backup', value: 'Tay Thanh Pool (87 Che Lan Vien) just next door provides a straightforward public alternative.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-phu': {
    vi: {
      advice:
        'Phường Bình Phú (hợp nhất Phường 10, Phường 11 Quận 6 cũ và Phường 16 Quận 8 cũ, 2.86 km²) quy tụ ngay hai điểm tập ngay trong phường là Hồ bơi Nhà Thiếu nhi Quận 6 – Vĩnh Hảo (212 Nguyễn Văn Luông) và Hồ bơi The Western Capital (116 Lý Chiêu Hoàng).',
      notes: [
        { label: 'Lựa chọn tại chỗ cho trẻ & gia đình', value: 'Nhà Thiếu nhi Quận 6 (212 Nguyễn Văn Luông) rất quen thuộc với các lớp phổ cập trẻ em; The Western Capital (116 Lý Chiêu Hoàng) phù hợp cư dân khu căn hộ.' },
        { label: 'Cân nhắc khi ở phía Phường 16 Q8 cũ', value: 'Học viên từ khu bên kia kênh (An Dương Vương – Trương Đình Hội) qua cầu Lò Gốm hoặc cầu Bình Phú sang Nguyễn Văn Luông mất khoảng 10 phút.' },
        { label: 'Giờ cao điểm Hậu Giang – Lý Chiêu Hoàng', value: 'Chú ý nút giao Bình Phú – Kinh Dương Vương giờ tan tầm chiều.' },
      ],
    },
    en: {
      advice:
        'Binh Phu Ward (2.86 sq km uniting former District 6 Wards 10–11 and District 8 Ward 16) directly features District 6 Children’s House Pool (212 Nguyen Van Luong) and The Western Capital Pool (116 Ly Chieu Hoang).',
      notes: [
        { label: 'Two in-ward pools', value: 'District 6 Children’s House anchors youth beginner courses, while Western Capital serves local apartment residents.' },
        { label: 'Cross-canal note', value: 'Residents from former Ward 16 (D8) cross Lo Gom or Binh Phu bridge in ~10 minutes.' },
        { label: 'Evening traffic', value: 'Expect busy junctions around Kinh Duong Vuong and Ly Chieu Hoang after 17:00.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-tay': {
    vi: {
      advice:
        'Phường Bình Tây (hợp nhất Phường 2, Phường 9 – Quận 6 cũ, 1.05 km²) nằm ngay vùng Chợ Bình Tây – Minh Phụng, liền kề trục Kinh Dương Vương với Hồ bơi Phú Lâm Quận 6 và tham chiếu thêm cụm TDTT Rạch Miễu.',
      notes: [
        { label: 'Điểm gần nhất trên trục Kinh Dương Vương', value: 'Hồ bơi Phú Lâm Quận 6 (trên trục Kinh Dương Vương) chỉ cách khu Bình Tây vài phút đi xe, thuận tiện hơn rất nhiều so với đi sang Rạch Miễu (Phú Nhuận).' },
        { label: 'Hồ công lập gần khác', value: 'Ngoài Phú Lâm, cư dân Phường 2 cũ cũng rất gần Hồ bơi Nhà Thiếu nhi Quận 6 (Nguyễn Văn Luông) và các hồ tại Quận 5 trên đường Tản Đà.' },
        { label: 'Khu vực chợ đầu mối đông xe', value: 'Quanh Hậu Giang – Tháp Mười giờ sáng và chiều nhiều xe tải giao hàng; ưu tiên gửi xe máy gọn trong bãi hồ bơi.' },
      ],
    },
    en: {
      advice:
        'Binh Tay Ward (1.05 sq km uniting former District 6 Wards 2 and 9 around Binh Tay Market) connects swiftly along Kinh Duong Vuong to Phu Lam Pool, with Rach Mieu listed citywide.',
      notes: [
        { label: 'Closest immediate options', value: 'Phu Lam Pool on Kinh Duong Vuong—along with District 6 Children’s House and District 5’s Tan Da pools—are minutes away, unlike distant Rach Mieu.' },
        { label: 'Market traffic awareness', value: 'Navigate carefully around delivery vans near Hau Giang and Thap Muoi market streets.' },
        { label: 'Flexible timings', value: 'Early morning lap sessions avoid daytime commercial congestion.' },
      ],
    },
  },
  'hoc-boi-tphcm/binh-trung': {
    vi: {
      advice:
        'Phường Bình Trưng (hợp nhất Bình Trưng Đông, Bình Trưng Tây, An Phú – Thủ Đức cũ, 14.82 km²) sở hữu ngay Hồ bơi Masteri An Phú (179 Xa lộ Hà Nội) và tham chiếu thêm CLB Bảo Vân (An Phú, Thuận An cũ).',
      notes: [
        { label: 'Lưu ý phân biệt hai phường An Phú', value: 'Masteri An Phú (179 Xa lộ Hà Nội) nằm ngay khu An Phú – Thảo Điền sát bên Bình Trưng; còn CLB Bảo Vân ở 204/2 Lê Thị Trung thuộc khu An Phú (Thuận An, Bình Dương cũ) cách đó khoảng 20 km.' },
        { label: 'Thủ tục tại Masteri An Phú', value: 'Là hồ nội khu chung cư cao cấp, cần kiểm tra thẻ cư dân hoặc quy định tiếp nhận học viên ngoài từ BQL.' },
        { label: 'Tuyến Mai Chí Thọ – Nguyễn Duy Trinh', value: 'Di chuyển qua nút giao An Phú giờ cao điểm thường chậm; cân nhắc dùng metro Bến Thành – Suối Tiên nếu tới khu Thảo Điền – Xa lộ Hà Nội.' },
      ],
    },
    en: {
      advice:
        'Binh Trung Ward (14.82 sq km uniting Binh Trung Dong, Binh Trung Tay, and An Phu in former Thu Duc) sits beside Masteri An Phu Pool (179 Hanoi Highway), while Bao Van Club is listed under the shared An Phu name.',
      notes: [
        { label: 'An Phu distinction', value: 'Masteri An Phu sits right next door at 179 Hanoi Highway, whereas Bao Van Club (204/2 Le Thi Trung) is 20 km north in former Thuan An.' },
        { label: 'Condo rule check', value: 'Confirm resident-card and external coach policies with Masteri An Phu management first.' },
        { label: 'An Phu intersection', value: 'Factor extra commute time around Mai Chi Tho – Nguyen Duy Trinh bottlenecks, or consider the Metro line.' },
      ],
    },
  },
  'hoc-boi-tphcm/can-gio': {
    vi: {
      advice:
        'Xã Cần Giờ (hợp nhất Long Hòa và thị trấn Cần Thạnh, 157.01 km²) sở hữu cơ sở công lập ngay tại chỗ là Hồ bơi Trung tâm TDTT Cần Giờ trên trục đường Duyên Hải.',
      notes: [
        { label: 'Bể ngay đường Duyên Hải', value: 'Trung tâm TDTT Cần Giờ giúp học sinh Cần Thạnh – Long Hòa học bơi bài bản mà không phải qua phà Bình Khánh lên nội thành.' },
        { label: 'An toàn biển & rừng ngập mặn', value: 'Địa bàn bao quanh bởi biển Đông và sông rạch ngập mặn; ưu tiên kỹ năng đứng nước lâu và bơi ếch bền.' },
        { label: 'Mùa gió biển', value: 'Khu vực Cần Thạnh chiều có gió biển mạnh; chuẩn bị khăn lớn ủ ấm ngay khi trẻ lên khỏi nước.' },
      ],
    },
    en: {
      advice:
        'Can Gio Commune (157.01 sq km uniting Long Hoa and former Can Thanh Town) directly hosts Can Gio Sports Center Pool along Duyen Hai Street.',
      notes: [
        { label: 'Local coastal hub', value: 'Can Gio Sports Center saves local youth the Binh Khanh ferry crossing to train.' },
        { label: 'Coastal survival focus', value: 'Prioritize water treading and endurance breaststroke alongside local tidal safety awareness.' },
        { label: 'Sea breeze note', value: 'Bring a warm dry towel for gusty coastal afternoons along Duyen Hai.' },
      ],
    },
  },
  'hoc-boi-tphcm/cau-ong-lanh': {
    vi: {
      advice:
        'Phường Cầu Ông Lãnh (hợp nhất Nguyễn Cư Trinh, Cầu Kho, Cô Giang, Cầu Ông Lãnh, 1.6 km²) có ngay Hồ bơi Khách sạn Pullman Saigon Centre tại Số 148 đường Trần Hưng Đạo.',
      notes: [
        { label: 'Bể khách sạn trên trục Trần Hưng Đạo', value: 'Pullman Saigon Centre (148 Trần Hưng Đạo) thuận tiện cho dân văn phòng và cư dân khu Nguyễn Cư Trinh – Cô Giang.' },
        { label: 'Lựa chọn công lập sát bên', value: 'Nếu cần hồ công cộng chi phí tiết kiệm hoặc nhiều làn bơi tập thể lực, Hồ bơi Cung Văn Hóa Lao Động (55B Nguyễn Thị Minh Khai) và Lam Sơn (242 Trần Bình Trọng) chỉ cách khoảng 5 phút.' },
        { label: 'Xác nhận vé khách ngoài', value: 'Hỏi trước quầy dịch vụ khách sạn Pullman gói bơi lượt hoặc hội viên ngày cho khách không lưu trú.' },
      ],
    },
    en: {
      advice:
        'Cau Ong Lanh Ward (1.6 sq km uniting Nguyen Cu Trinh, Cau Kho, Co Giang, and Cau Ong Lanh) directly houses Pullman Saigon Centre Pool at 148 Tran Hung Dao.',
      notes: [
        { label: '5-star Tran Hung Dao venue', value: 'Pullman Saigon Centre offers upscale convenience right along Tran Hung Dao.' },
        { label: 'Public lanes 5 mins away', value: 'Labor Culture Palace (55B Nguyen Thi Minh Khai) and Lam Son Pool (242 Tran Binh Trong) offer full public lap options nearby.' },
        { label: 'Day-pass check', value: 'Confirm external day-pass availability at Pullman reception beforehand.' },
      ],
    },
  },
  'hoc-boi-tphcm/chanh-phu-hoa': {
    vi: {
      advice:
        'Phường Chánh Phú Hòa (hợp nhất Chánh Phú Hòa và Hưng Hòa – Bến Cát, 69.54 km²) thuộc vùng Bến Cát mới sáp nhập vào TP.HCM; danh mục toàn thành phố tham chiếu cụm quy mô lớn Celadon Sports & Resort Club (Bình Tân / Tân Phú).',
      notes: [
        { label: 'Thực tế khoảng cách Bến Cát – Tân Phú', value: 'Celadon Sports Club nằm ở nội đô phía Tây TP.HCM (cách Chánh Phú Hòa hơn 40 km); là điểm tham khảo cấp thành phố.' },
        { label: 'Lựa chọn gần hơn nhiều cho học hàng tuần', value: 'Cư dân Chánh Phú Hòa – Hưng Hòa nên chạy sang Hồ bơi Trung tâm TDTT Thị xã Bến Cát (đường 30 Tháng 4, chỉ khoảng 10–15 phút) để đưa đón trẻ thuận tiện.' },
        { label: 'Trục Mỹ Phước – Tân Vạn / QL13', value: 'Đường kết nối quanh KCN Mỹ Phước nhiều xe tải; ưu tiên ca bơi cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Chanh Phu Hoa Ward (69.54 sq km uniting Chanh Phu Hoa and Hung Hoa in northern expanded HCMC) lists Celadon Sports & Resort Club citywide, though Ben Cat Sports Center lies far closer.',
      notes: [
        { label: 'Citywide vs. local distance', value: 'Celadon Sports sits 40+ km south in Tan Phu/Binh Tan; treat it as a metropolitan benchmark.' },
        { label: '10–15 min local hub', value: 'Head to neighboring Ben Cat Sports Center Pool on 30 Thang 4 Street for quick weekday drop-offs.' },
        { label: 'Freight corridor', value: 'Watch industrial truck traffic along My Phuoc – Tan Van and Highway 13.' },
      ],
    },
  },
  'hoc-boi-tphcm/cho-lon': {
    vi: {
      advice:
        'Phường Chợ Lớn (hợp nhất Phường 11, 12, 13, 14 – Quận 5 cũ, 1.67 km²) sở hữu ngay tại trung tâm cụm hồ bơi đường Tản Đà là Hồ bơi Tản Đà tại Số 69 Tản Đà (Phường 11 cũ).',
      notes: [
        { label: 'Bể ngay khu Hải Thượng Lãn Ông – Hồng Bàng', value: 'Hồ bơi Tản Đà (Số 69 Tản Đà) ngay sát công viên và tuyến buýt Hồng Bàng – Nguyễn Trãi, đi bộ hoặc xe máy rất tiện.' },
        { label: 'Dự phòng sát bên', value: 'Trong cùng trục đường Tản Đà còn có Hồ bơi Trung tâm TDTT Quận 5 (100 Tản Đà) giúp phụ huynh dễ chọn khung giờ phù hợp.' },
        { label: 'Hạn chế kẹt xe khu Chợ Lớn', value: 'Khu vực quanh chợ Kim Biên – Hải Thượng Lãn Ông xe cộ đông vào buổi sáng muộn và chiều; khung 06:00–07:30 rất dễ di chuyển.' },
      ],
    },
    en: {
      advice:
        'Cho Lon Ward (1.67 sq km uniting former District 5 Wards 11–14) directly hosts Tan Da Swimming Pool at 69 Tan Da Street.',
      notes: [
        { label: 'Central Tan Da cluster', value: '69 Tan Da (plus District 5 Sports Center at 100 Tan Da) sits steps from Hong Bang and Nguyen Trai.' },
        { label: 'Beat market congestion', value: 'Early 06:00–07:30 mornings dodge bustling delivery traffic around Kim Bien and Hai Thuong Lan Ong.' },
        { label: 'Easy transit', value: 'Well connected by major Cholon bus lines and short rides.' },
      ],
    },
  },
  'hoc-boi-tphcm/cho-quan': {
    vi: {
      advice:
        'Phường Chợ Quán (hợp nhất Phường 1, 2, 4 – Quận 5 cũ, 1.28 km²) là tâm điểm bơi lội truyền thống của khu trung tâm với bộ đôi Hồ bơi Lam Sơn (CLB Thể thao Dưới nước Lam Sơn) và Hồ bơi Nước mặn Khách sạn Equatorial tại Số 242 Trần Bình Trọng.',
      notes: [
        { label: 'Hai phân khúc ngay cùng địa chỉ 242 Trần Bình Trọng', value: 'Hồ bơi Lam Sơn có hồ 50m – 25m phục vụ đại chúng và dạy bơi chuẩn kỹ thuật; Tầng 4 Khách sạn Equatorial có hồ nước mặn yên tĩnh cho khách thích dịch vụ cao cấp.' },
        { label: 'Vị trí dễ nhớ', value: 'Nằm ngay gần ngã tư Trần Bình Trọng – Nguyễn Văn Cừ – Trần Hưng Đạo, kết nối nhanh Quận 1, Quận 3, Quận 8.' },
        { label: 'Lưu ý hồ Lam Sơn giờ cao điểm', value: 'Khung 17:00–19:00 tại Lam Sơn rất đông học viên và CLB; đi sáng sớm sẽ có làn thoáng để tập sải/ếch.' },
      ],
    },
    en: {
      advice:
        'Cho Quan Ward (1.28 sq km uniting former District 5 Wards 1, 2, and 4) centers around 242 Tran Binh Trong, housing both the historic Lam Son Aquatic Club and Equatorial Hotel’s 4th-floor Saltwater Pool.',
      notes: [
        { label: 'Public athletic vs. saltwater hotel', value: 'Lam Son offers 50m/25m public lanes and structured coaching; Equatorial offers quiet 4th-floor saltwater comfort.' },
        { label: 'Key junction', value: 'Positioned near Tran Binh Trong and Nguyen Van Cu for fast rides from Districts 1, 3, and 8.' },
        { label: 'Peak-hour crowds', value: 'Lam Son fills up between 17:00 and 19:00; morning hours yield much clearer lap lanes.' },
      ],
    },
  },
  'hoc-boi-tphcm/cu-chi': {
    vi: {
      advice:
        'Xã Củ Chi (hợp nhất Tân Phú Trung, Tân Thông Hội, Phước Vĩnh An, 64.88 km²) nằm dọc trục Quốc lộ 22 – Tỉnh lộ 8, tiếp cận thẳng tới Hồ bơi Trung tâm Văn hóa Thể thao Củ Chi trên Tỉnh lộ 8.',
      notes: [
        { label: 'Điểm học chính tại Tỉnh lộ 8', value: 'Trung tâm VHTT Củ Chi phục vụ tốt học sinh khu Tân Thông Hội, Tân Phú Trung và thị trấn Củ Chi cũ.' },
        { label: 'Giao thông Tỉnh lộ 8 – QL22', value: 'Các nút giao cầu vượt Củ Chi và Quốc lộ 22 lưu lượng xe tải cao; ưu tiên đưa đón sớm và đi gọn làn xe máy.' },
        { label: 'Phòng đuối nước kênh Đông', value: 'Khu vực có tuyến kênh Đông và kênh Thầy Cai; nhắc trẻ chỉ tập bơi tại hồ có cứu hộ.' },
      ],
    },
    en: {
      advice:
        'Cu Chi Commune (64.88 sq km uniting Tan Phu Trung, Tan Thong Hoi, and Phuoc Vinh An) connects along Highway 22 and Provincial Road 8 to Cu Chi Culture & Sports Center Pool.',
      notes: [
        { label: 'District hub', value: 'Cu Chi Culture & Sports Center on TL8 anchors basic and school swim classes locally.' },
        { label: 'Corridor safety', value: 'Use extra caution crossing freight-heavy QL22 and TL8 intersections during commutes.' },
        { label: 'Canal safety', value: 'Reinforce pool-only habits for children near Dong Canal and local waterways.' },
      ],
    },
  },
  'hoc-boi-tphcm/dong-hoa': {
    vi: {
      advice:
        'Phường Đông Hòa (hợp nhất Bình An, Bình Thắng, Đông Hòa – Dĩ An, 21.89 km²) thuộc vùng Làng Đại học Thủ Đức mở rộng vào TP.HCM, sở hữu ngay Hồ bơi Nhà khách ĐHQG TP.HCM và Hồ bơi Bình Nguyên (đường A1, KĐT Bình Nguyên).',
      notes: [
        { label: 'Hai hồ ngay cụm Làng Đại học', value: 'Hồ bơi Nhà khách ĐHQG rất quen thuộc với sinh viên các trường; Hồ bơi Bình Nguyên nằm cạnh KĐT Bình Nguyên thuận tiện cho cư dân và trẻ em học kèm.' },
        { label: 'Kết nối Xa lộ Hà Nội – QL1K', value: 'Từ Bình An, Bình Thắng sang khu vực Làng Đại học chỉ mất 5–10 phút theo trục Quốc lộ 1K hoặc đường Thống Nhất.' },
        { label: 'Tránh kẹt xe ngã tư Thủ Đức / Suối Tiên', value: 'Hạn chế đi qua cửa ngõ Xa lộ Hà Nội vào khung 17:15–18:30 chiều.' },
      ],
    },
    en: {
      advice:
        'Dong Hoa Ward (21.89 sq km uniting Binh An, Binh Thang, and Dong Hoa in former Di An) anchors the National University Village area with VNU Guesthouse Pool and Binh Nguyen Pool.',
      notes: [
        { label: 'Two campus-corridor options', value: 'VNU Guesthouse Pool serves students well, while Binh Nguyen Pool (Road A1) works nicely for families and 1-on-1 learners.' },
        { label: 'Short rides', value: '5–10 minutes from Binh An and Binh Thang via QL1K or Thong Nhat Street.' },
        { label: 'Suoi Tien congestion', value: 'Dodge 17:15–18:30 rush traffic near Suoi Tien and Hanoi Highway gateways.' },
      ],
    },
  },
  'hoc-boi-tphcm/go-vap': {
    vi: {
      advice:
        'Phường Gò Vấp (hợp nhất Phường 10, Phường 17 – quận Gò Vấp cũ, 2.81 km²) nằm kề hai hồ bơi lớn nhất khu Gò Vấp là Hồ bơi Đạt Đức (410 Thống Nhất) và Hồ bơi Làng Hoa (57/1 Lê Văn Thọ).',
      notes: [
        { label: 'Hai điểm rất gần trung tâm phường', value: 'Hồ bơi Đạt Đức (đường Thống Nhất) có kích thước rộng nhiều làn; Làng Hoa (hẻm 57/1 Lê Văn Thọ) gần công viên Làng Hoa thuận tiện cho trẻ nhỏ.' },
        { label: 'Lựa chọn khung giờ vắng', value: 'Cả hai hồ thường rất đông từ 16:30–18:30; nếu học kèm 1-1 nên chọn ca sáng sớm hoặc sau 18:30.' },
        { label: 'Giao thông Thống Nhất – Quang Trung', value: 'Tránh ngã 6 Gò Vấp và đường Quang Trung giờ tan tầm bằng cách đi theo các tuyến nội khu Nguyễn Văn Lượng – Thống Nhất.' },
      ],
    },
    en: {
      advice:
        'Go Vap Ward (2.81 sq km uniting former Go Vap Wards 10 and 17) sits minutes from Go Vap’s two flagship neighborhood pools: Dat Duc Pool (410 Thong Nhat) and Lang Hoa Pool (57/1 Le Van Tho).',
      notes: [
        { label: 'Dual top local hubs', value: 'Dat Duc offers broad multi-lane space, while Lang Hoa sits close to Lang Hoa Park for family classes.' },
        { label: 'Beat the evening wave', value: 'Both pools get busy 16:30–18:30; early morning or post-18:30 slots work best for 1-on-1 focus.' },
        { label: 'Route tip', value: 'Cut through Nguyen Van Luong and Thong Nhat to bypass Six-Way Roundabout jams.' },
      ],
    },
  },
  'hoc-boi-tphcm/hanh-thong': {
    vi: {
      advice:
        'Phường Hạnh Thông (hợp nhất Phường 1, Phường 3 – quận Gò Vấp cũ, 3.37 km²) nằm sát Phạm Văn Đồng – Ngã 6 Gò Vấp; danh mục mới có liên kết tham chiếu sang cụm Bình Hòa – VSIP 1 (The Habitat Bình Dương và Canary Ehome).',
      notes: [
        { label: 'Khoảng cách sang VSIP 1 (Bình Hòa)', value: 'The Habitat và Canary nằm ở Đại lộ Hữu Nghị (phường Bình Hòa, Thuận An cũ), cách Phường 1–3 Gò Vấp khoảng 10–12 km theo hướng Quốc lộ 13; hơn nữa đây là bể nội khu yêu cầu quyền cư dân và BQL.' },
        { label: 'Hồ công cộng gần ngay tại Gò Vấp', value: 'Cư dân Hạnh Thông muốn học dễ dàng hơn không cần thẻ cư dân có thể sang Hồ bơi Đạt Đức (410 Thống Nhất) hoặc Hồ bơi Làng Hoa ở gần nhà (~10 phút).' },
        { label: 'Chú ý nút giao Nguyễn Kiệm', value: 'Vòng xoay Nguyễn Thái Sơn – Nguyễn Kiệm rất đông chiều tối.' },
      ],
    },
    en: {
      advice:
        'Hanh Thong Ward (3.37 sq km uniting former Go Vap Wards 1 and 3) carries catalog links north to VSIP 1 residential pools (The Habitat & Canary), while closer public Go Vap pools sit just 10 minutes away.',
      notes: [
        { label: 'Residential rule & distance', value: 'The Habitat and Canary lie ~10–12 km north off QL13 and require BQL/resident access permissions.' },
        { label: 'Easier public choice', value: 'For immediate non-resident access, Dat Duc Pool (410 Thong Nhat) and Lang Hoa Pool sit ~10 minutes inside Go Vap.' },
        { label: 'Roundabout rush', value: 'Expect dense evening traffic around Nguyen Thai Son roundabout.' },
      ],
    },
  },
  'hoc-boi-tphcm/hoa-hung': {
    vi: {
      advice:
        'Phường Hòa Hưng (hợp nhất Phường 12, 13, 14, 15 – Quận 10 cũ, 2.59 km²) ngay trung tâm Quận 10 sở hữu đồng thời hai hồ bơi dịch vụ lâu năm là Hồ bơi Nguyễn Tri Phương (27A Đồng Nai) và Hồ bơi Công viên Văn hóa Lê Thị Riêng (875 Cách Mạng Tháng 8).',
      notes: [
        { label: 'Hai điểm cách nhau vài phút', value: 'Hồ bơi Nguyễn Tri Phương (khu cư xá Bắc Hải, 27A Đồng Nai) rất thuận tiện cho người tập bơi theo làn; Lê Thị Riêng nằm ngay trục CMT8 tiện buýt và gửi xe.' },
        { label: 'Khung giờ thoáng', value: 'Sáng sớm 05:30–07:30 tại Nguyễn Tri Phương tập bơi thể lực rất ổn định.' },
        { label: 'Đường phố Cư xá Bắc Hải', value: 'Khu Đồng Nai – Thành Thái cuối chiều nhiều xe quán ăn, đi xe máy vào hẻm cổng hồ gọn nhẹ hơn ô tô.' },
      ],
    },
    en: {
      advice:
        'Hoa Hung Ward (2.59 sq km uniting former District 10 Wards 12–15) directly hosts two classic central pools: Nguyen Tri Phuong (27A Dong Nai in Bac Hai) and Le Thi Rieng Cultural Park (875 CMT8).',
      notes: [
        { label: 'Two central landmarks', value: 'Nguyen Tri Phuong anchors disciplined lap training, while Le Thi Rieng sits directly along CMT8 bus routes.' },
        { label: 'Early lap comfort', value: '05:30–07:30 morning sessions at Nguyen Tri Phuong offer steady lanes.' },
        { label: 'Parking tip', value: 'Motorbikes navigate lively evening Bac Hai streets much more easily than cars.' },
      ],
    },
  },
  'hoc-boi-tphcm/linh-xuan': {
    vi: {
      advice:
        'Phường Linh Xuân (hợp nhất Linh Trung, Linh Xuân, Linh Tây – Thủ Đức cũ, 12.29 km²) có sẵn ngay Hồ bơi Lâm Viên tại Số 155 đường Linh Trung (gần khu Làng Đại học và KCX Linh Trung).',
      notes: [
        { label: 'Bể ngay 155 Linh Trung', value: 'Hồ bơi Lâm Viên phục vụ rất tiện cho học sinh, sinh viên khu Linh Trung, Linh Tây và công nhân quanh KCX Linh Trung.' },
        { label: 'Tùy chọn thêm gần Làng Đại học', value: 'Nếu cần đổi làn hoặc giờ mở rộng, Hồ bơi Nhà khách ĐHQG bên Đông Hòa cũng chỉ cách vài phút qua trục Quốc lộ 1A / Hoàng Diệu 2.' },
        { label: 'Nút giao Linh Xuân – Kha Vạn Cân', value: 'Cầu vượt Linh Xuân và ngã tư Thủ Đức thường đông xe tải giờ cao điểm; cẩn trọng khi chở trẻ nhỏ.' },
      ],
    },
    en: {
      advice:
        'Linh Xuan Ward (12.29 sq km uniting Linh Trung, Linh Xuan, and Linh Tay) directly features Lam Vien Pool at 155 Linh Trung Street near Linh Trung EPZ.',
      notes: [
        { label: 'In-ward convenience', value: 'Lam Vien Pool (155 Linh Trung) serves students and families across Linh Tay and Linh Trung within minutes.' },
        { label: 'Nearby campus option', value: 'VNU Guesthouse Pool just across in Dong Hoa offers a close second choice.' },
        { label: 'Overpass traffic', value: 'Watch heavy trucks around the Linh Xuan Overpass and Kha Van Can during rush hours.' },
      ],
    },
  },
  'hoc-boi-tphcm/long-binh': {
    vi: {
      advice:
        'Phường Long Bình (hợp nhất Long Bình và Long Thạnh Mỹ – Thủ Đức cũ, 24.56 km²) là nơi đặt trực tiếp đại đô thị cùng cụm Hồ bơi Vinhomes Grand Park trên trục đường Nguyễn Xiển.',
      notes: [
        { label: 'Hồ bơi nội khu Vinhomes Grand Park', value: 'Phục vụ chủ yếu cho cư dân các phân khu The Rainbow, The Origami, The Beverly trong khuôn viên đại đô thị.' },
        { label: 'Lưu ý quyền ra vào thẻ cư dân', value: 'Khách ngoài không phải cư dân cần kiểm tra chính sách bảo lãnh của chủ căn hộ hoặc ban quản lý trước khi đặt lịch dạy kèm.' },
        { label: 'Giao thông Nguyễn Xiển – Phước Thiện', value: 'Đường Nguyễn Xiển đoạn gần công viên Ánh Sáng và cuối tuần có nhiều xe gia đình; chạy tốc độ vừa phải.' },
      ],
    },
    en: {
      advice:
        'Long Binh Ward (24.56 sq km uniting Long Binh and Long Thanh My in former District 9) hosts the Vinhomes Grand Park pool clusters along Nguyen Xien Boulevard.',
      notes: [
        { label: 'Resident-first complex', value: 'Clusters serve The Rainbow, Origami, and Beverly residents with landscaped outdoor pools.' },
        { label: 'Access policy check', value: 'Non-residents must confirm resident sponsorship and BQL coaching permissions before booking lessons.' },
        { label: 'Local boulevard', value: 'Weekend evenings bring extra family traffic along Nguyen Xien and Phuoc Thien.' },
      ],
    },
  },
  'hoc-boi-tphcm/nha-be': {
    vi: {
      advice:
        'Xã Nhà Bè (hợp nhất thị trấn Nhà Bè, Phú Xuân, Phước Kiển, Phước Lộc, 37.1 km²) nằm dọc trục Nguyễn Hữu Thọ – Huỳnh Tấn Phát với điểm bơi nội bật là Hồ bơi Sunrise Riverside Nhà Bè (đường Nguyễn Hữu Thọ, Phước Kiển).',
      notes: [
        { label: 'Hồ Sunrise Riverside Phước Kiển', value: 'Thuận tiện cho cư dân khu Nguyễn Hữu Thọ – Phước Kiển; nhớ xác nhận điều kiện tiếp nhận học viên ngoài qua ban quản lý dự án.' },
        { label: 'Lưu ý khoảng cách Phú Xuân – Phước Lộc', value: 'Khu vực Huỳnh Tấn Phát – Phú Xuân qua cầu Phước Long hoặc Nguyễn Bình ra Nguyễn Hữu Thọ mất khoảng 10–15 phút.' },
        { label: 'Ngập triều cường & an toàn sông', value: 'Đoạn Huỳnh Tấn Phát dễ ngập khi triều cường rằm/mùng một; kiểm tra lịch nước lên và ưu tiên dạy trẻ bơi sinh tồn sớm.' },
      ],
    },
    en: {
      advice:
        'Nha Be Commune (37.1 sq km uniting former Nha Be Town, Phu Xuan, Phuoc Kien, and Phuoc Loc) highlights Sunrise Riverside Pool along Nguyen Huu Tho Street.',
      notes: [
        { label: 'Phuoc Kien residential hub', value: 'Convenient for Nguyen Huu Tho households; confirm BQL guest and outside-coach rules beforehand.' },
        { label: 'Cross-commune commute', value: 'Residents from Phu Xuan and Huynh Tan Pat reach Nguyen Huu Tho in 10–15 minutes via Phuoc Long Bridge.' },
        { label: 'King-tide watch', value: 'Check high-tide flood advisories along Huynh Tan Phát during full/new moon weeks.' },
      ],
    },
  },
  'hoc-boi-tphcm/phu-lam': {
    vi: {
      advice:
        'Phường Phú Lâm (hợp nhất Phường 12, 13, 14 – Quận 6 cũ, 2 km²) sở hữu ngay trên địa bàn Hồ bơi Phú Lâm tại Số 157 Kinh Dương Vương (Phường 12 cũ), sát bên công viên Phú Lâm.',
      notes: [
        { label: 'Bể ngay 157 Kinh Dương Vương', value: 'Hồ bơi Phú Lâm thuận tiện di chuyển từ các tuyến Tân Hòa Đông, Bà Hom, Hậu Giang và vòng xoay Phú Lâm.' },
        { label: 'Tối ưu cho học sinh & tập luyện', value: 'Phù hợp cả lớp học bơi căn bản thiếu nhi lẫn người lớn bơi thể lực.' },
        { label: 'Vòng xoay Phú Lâm giờ cao điểm', value: 'Tránh đoạn vòng xoay Mũi Tàu – Kinh Dương Vương lúc 17:15–18:30 bằng cách chọn ca sáng sớm hoặc cuối tuần.' },
      ],
    },
    en: {
      advice:
        'Phu Lam Ward (2 sq km uniting former District 6 Wards 12–14) directly features Phu Lam Pool right at 157 Kinh Duong Vuong beside Phu Lam Park.',
      notes: [
        { label: 'Right on Kinh Duong Vuong', value: 'Minutes from Tan Hoa Dong, Ba Hom, Hau Giang, and the Phu Lam roundabout.' },
        { label: 'All-age suitability', value: 'Well suited for both beginner youth intakes and regular adult lap swimming.' },
        { label: 'Roundabout rush', value: 'Morning or weekend hours avoid 17:15–18:30 bottlenecks at Phu Lam roundabout.' },
      ],
    },
  },
  'hoc-boi-tphcm/phu-thanh': {
    vi: {
      advice:
        'Phường Phú Thạnh (hợp nhất Hiệp Tân, Phú Thạnh, Tân Thới Hòa – Tân Phú cũ, 2.99 km²) sở hữu ngay Hồ bơi Lý Thánh Tông tại Số 180/22 đường Lý Thánh Tông (Hiệp Tân cũ).',
      notes: [
        { label: 'Bể trong khu Hiệp Tân', value: 'Hồ bơi Lý Thánh Tông (180/22 Lý Thánh Tông) thuận tiện di chuyển bằng xe máy từ Hòa Bình, Thoại Ngọc Hầu và Nguyễn Sơn.' },
        { label: 'Hỏi trước giờ lớp & lối vào hẻm', value: 'Vì nằm trong hẻm 180 Lý Thánh Tông, ô tô nên kiểm tra chỗ đậu trước; xác nhận khung giờ mở vé tự do.' },
        { label: 'Lựa chọn mở rộng', value: 'Nếu cần hồ công viên rộng hơn gần Đầm Sen – Lạc Long Quân hoặc Celadon City, chỉ mất 10 phút di chuyển.' },
      ],
    },
    en: {
      advice:
        'Phu Thanh Ward (2.99 sq km uniting Hiep Tan, Phu Thanh, and Tan Thoi Hoa) directly hosts Ly Thanh Tong Pool at 180/22 Ly Thanh Tong.',
      notes: [
        { label: 'In-ward neighborhood pool', value: 'Accessible in minutes by motorbike from Hoa Binh, Thoai Ngoc Hau, and Nguyen Son.' },
        { label: 'Alley entry check', value: 'Because 180/22 lies inside an alley, check car parking and public lane schedules beforehand.' },
        { label: 'Nearby option', value: 'Celadon Sports Club sits ~10 minutes north for larger multi-sport amenities.' },
      ],
    },
  },
  'hoc-boi-tphcm/phuoc-long': {
    vi: {
      advice:
        'Phường Phước Long (hợp nhất Phước Bình, Phước Long A, Phước Long B – Thủ Đức cũ, 9.23 km²) quy tụ ngay cơ sở đào tạo nổi tiếng là Ánh Viên Swim Club trong KDC Gia Hòa (523A Đỗ Xuân Hợp, Phước Long B cũ).',
      notes: [
        { label: 'CLB ngay trục Đỗ Xuân Hợp', value: 'Ánh Viên Swim Club (523A Đỗ Xuân Hợp, KDC Gia Hòa) được đầu tư bài bản cho trẻ em học kỹ thuật chuẩn và bơi sinh tồn.' },
        { label: 'Tiếp cận thuận tiện', value: 'Từ Phước Bình, Phước Long A qua cầu Đỗ Xuân Hợp hoặc Liên Phường tới KDC Gia Hòa chỉ mất 5–10 phút.' },
        { label: 'Đường Đỗ Xuân Hợp giờ cao điểm', value: 'Đường Đỗ Xuân Hợp nhỏ và đông xe từ 17:00–18:30; đi sớm hơn 10–15 phút để trẻ không vội vàng.' },
      ],
    },
    en: {
      advice:
        'Phuoc Long Ward (9.23 sq km uniting Phuoc Binh, Phuoc Long A, and Phuoc Long B) directly houses Anh Vien Swim Club inside Gia Hoa Residential Area (523A Do Xuan Hop).',
      notes: [
        { label: 'Dedicated swim academy', value: 'Anh Vien Swim Club at 523A Do Xuan Hop specializes in structured youth technique and water safety.' },
        { label: 'Easy local access', value: 'Just 5–10 minutes from Phuoc Binh and Phuoc Long A along Do Xuan Hop and Lien Phuong.' },
        { label: 'Do Xuan Hop traffic', value: 'Allow 10–15 extra minutes during crowded 17:00–18:30 evening commutes.' },
      ],
    },
  },
  'hoc-boi-tphcm/phuoc-thanh': {
    vi: {
      advice:
        'Xã Phước Thành (hợp nhất Tân Hiệp – Phú Giáo, An Thái, Phước Sang, 123.49 km²) ở phía Bắc TP.HCM mới (vùng Phú Giáo cũ); danh mục liệt kê theo từ khóa Tân Hiệp gồm Hồ bơi Khách sạn Khánh Bình (Tân Uyên cũ) và Hồ bơi Sư Đoàn 317 (Hóc Môn).',
      notes: [
        { label: 'Phân biệt ba địa danh Tân Hiệp', value: 'Khánh Bình (phường Tân Hiệp, TP.HCM mới / Tân Uyên cũ) cách Phước Thành khoảng 35 km về phía Nam theo ĐT741 – ĐT747; còn Sư Đoàn 317 ở tận Hóc Môn (~55 km).' },
        { label: 'Giải pháp tiện lợi gần nhà', value: 'Với nhu cầu học bơi hàng tuần cho học sinh Phước Thành – An Thái, phụ huynh nên ưu tiên tìm hồ bơi ngay thị trấn Phước Vĩnh (Phú Giáo cũ, ~10 km) hoặc đi xuôi về hướng Đồng Xoài / Bến Cát.' },
        { label: 'An toàn sông Bé', value: 'Sông Bé chảy qua khu vực An Thái – Phước Thành có nhiều khúc sâu; luôn nhắc trẻ bơi tại hồ có người lớn giám sát.' },
      ],
    },
    en: {
      advice:
        'Phuoc Thanh Commune (123.49 sq km uniting Tan Hiep in former Phu Giao, An Thai, and Phuoc Sang) carries catalog entries matching Tan Hiep (Khanh Binh Hotel Pool & Division 317 Pool).',
      notes: [
        { label: 'Geography distinction', value: 'Khanh Binh sits ~35 km south in former Tan Uyen while Division 317 is 55+ km away in Hoc Mon—distinct from Phu Giao’s Tan Hiep.' },
        { label: 'Closer daily routes', value: 'Check seasonal pools in neighboring Phuoc Vinh (~10 km) or nearby Ben Cat for frequent weekday lessons.' },
        { label: 'Be River caution', value: 'Deep channels along the Be River require strict pool-only swimming rules for youth.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-an-hoi': {
    vi: {
      advice:
        'Xã Tân An Hội (hợp nhất thị trấn Củ Chi, Phước Hiệp, Tân An Hội, 53.51 km²) là trung tâm hành chính Củ Chi cũ, sở hữu ngay bên cạnh là Hồ bơi Trung tâm Văn hóa Thể thao Củ Chi trên Tỉnh lộ 8.',
      notes: [
        { label: 'Bể ngay trung tâm Củ Chi', value: 'Trung tâm VHTT Củ Chi (Tỉnh lộ 8) thuận tiện đi lại cho học sinh toàn khu thị trấn Củ Chi cũ, Phước Hiệp và Tân An Hội.' },
        { label: 'Lớp phổ cập hè', value: 'Địa điểm phù hợp cho các lớp bơi ếch căn bản và nâng cao sức bền lứa tuổi học đường.' },
        { label: 'Nút giao cầu vượt Củ Chi', value: 'Cẩn trọng xe tải nặng và container khi băng qua khu vực cầu vượt Củ Chi – Tỉnh lộ 8.' },
      ],
    },
    en: {
      advice:
        'Tan An Hoi Commune (53.51 sq km uniting former Cu Chi Town, Phuoc Hiep, and Tan An Hoi) centers on Cu Chi Culture & Sports Center Pool along Provincial Road 8.',
      notes: [
        { label: 'Central Cu Chi hub', value: 'Right beside former Cu Chi Town, serving Phuoc Hiep and Tan An Hoi families cleanly.' },
        { label: 'Youth swim courses', value: 'Ideal for summer breaststroke basics and endurance development.' },
        { label: 'Overpass traffic', value: 'Stay attentive near heavy container traffic around the Cu Chi Overpass.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-dong-hiep': {
    vi: {
      advice:
        'Phường Tân Đông Hiệp (hợp nhất Tân Bình, Thái Hòa, Tân Đông Hiệp – Dĩ An, 21.47 km²) nằm dọc trục ĐT743 – Mỹ Phước Tân Vạn; danh mục hiện đối chiếu cụm Tân Bình nội thành (Hồ bơi Cộng Hòa và Triển lãm Tân Bình) do trùng tên khu vực Tân Bình.',
      notes: [
        { label: 'Phân biệt Tân Bình Dĩ An & Q. Tân Bình', value: 'Hồ bơi Cộng Hòa và Triển lãm Tân Bình nằm ở Phường 4 Quận Tân Bình cũ (cách Dĩ An hơn 18 km qua Phạm Văn Đồng).' },
        { label: 'Hướng gần hơn tại Dĩ An – Làng Đại học', value: 'Học viên Tân Đông Hiệp học hàng tuần đi sang Hồ bơi Nhà khách ĐHQG hoặc Bình Nguyên (Đông Hòa, Dĩ An) hoặc khu Thuận Giao – Lái Thiêu chỉ mất 10–15 phút.' },
        { label: 'Tránh xe container ĐT743', value: 'Đoạn ngã tư Chiêu Liêu – ngã sáu An Phú nhiều xe tải nặng; đi sớm vào cuối tuần sẽ thoải mái hơn.' },
      ],
    },
    en: {
      advice:
        'Tan Dong Hiep Ward (21.47 sq km uniting Tan Binh in former Di An, Thai Hoa, and Tan Dong Hiep) carries name-matched links to inner-city Tan Binh pools, while Di An’s own pools lie much closer.',
      notes: [
        { label: 'Name clarification', value: 'Cong Hoa and Tan Binh Exhibition pools sit 18+ km west in inner Tan Binh, distinct from Di An’s Tan Binh sector.' },
        { label: '10–15 min Di An alternatives', value: 'Head south to VNU Guesthouse Pool or Binh Nguyen Pool in Dong Hoa (or west into Thuan Giao) for quick weekly commutes.' },
        { label: 'DT743 caution', value: 'Avoid heavy industrial freight congestion at Chieu Lieu and An Phu junctions during rush hours.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-hiep': {
    vi: {
      advice:
        'Phường Tân Hiệp (hợp nhất Khánh Bình và Tân Hiệp – Tân Uyên, 47.06 km²) sở hữu ngay tại chỗ Hồ bơi Khách sạn Khánh Bình (Số 443 Đường Khánh Bình 28, khu Khánh Bình cũ); mục Sư Đoàn 317 trong danh sách thuộc địa bàn Hóc Môn.',
      notes: [
        { label: 'Bể ngay tại Khánh Bình 28', value: 'Hồ bơi Khách sạn Khánh Bình (443 Khánh Bình 28) nằm ngay trong phường mới, rất tiện cho cư dân và công nhân khu Nam Tân Uyên.' },
        { label: 'Không nhầm sang Sư Đoàn 317 Hóc Môn', value: 'Hồ bơi Sư Đoàn 317 (139 Lê Lợi, xã Tân Hiệp, Hóc Môn) cách Tân Uyên hơn 35 km, chỉ mang tính tham chiếu trùng tên xã Tân Hiệp cũ.' },
        { label: 'Xác nhận giờ mở tại khách sạn', value: 'Gọi trước lễ tân KS Khánh Bình kiểm tra giá vé bơi cho khách ngoài và giờ nhận lớp kèm.' },
      ],
    },
    en: {
      advice:
        'Tan Hiep Ward (47.06 sq km uniting Khanh Binh and Tan Hiep in former Tan Uyen) directly hosts Khanh Binh Hotel Pool (443 Khanh Binh 28), while Division 317 Pool sits separately in Hoc Mon.',
      notes: [
        { label: 'In-ward option', value: 'Khanh Binh Hotel Pool serves Nam Tan Uyen families and workers right inside the ward.' },
        { label: 'Avoid name mix-up', value: 'Division 317 Pool (139 Le Loi) sits 35+ km away in Hoc Mon’s former Tan Hiep commune.' },
        { label: 'Verify hours', value: 'Confirm non-guest pass pricing and coaching hours with Khanh Binh Hotel reception first.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-hoa': {
    vi: {
      advice:
        'Phường Tân Hòa (hợp nhất Phường 6, 8, 9 – quận Tân Bình cũ, 1.47 km²) nằm dọc trục Lý Thường Kiệt – Lạc Long Quân – Bắc Hải; danh mục gắn kết quả gần khu Phường 6 trung tâm như Hồ bơi Khách sạn Victory (14 Võ Văn Tần) và Hồ bơi FOSCO (40 Bà Huyện Thanh Quan).',
      notes: [
        { label: 'Điểm gần trong bán kính 10–15 phút', value: 'Victory và FOSCO nằm ở khu Phường 6 Quận 3 cũ (cách khu Bắc Hải – Lý Thường Kiệt khoảng 4 km theo trục Cách Mạng Tháng 8).' },
        { label: 'Hồ công cộng sát vách hơn nữa', value: 'Ngoài hướng lên Quận 3, cư dân Tân Hòa đi sang Hồ bơi Nguyễn Tri Phương (27A Đồng Nai), Lê Thị Riêng (875 CMT8) hoặc Phú Thọ (215A Lý Thường Kiệt) chỉ mất 3–5 phút.' },
        { label: 'Kiểm tra mở cửa Victory/FOSCO', value: 'Cả hai hồ khu Quận 3 đều nên xác nhận lại khung giờ tiếp nhận khách lẻ trước khi qua.' },
      ],
    },
    en: {
      advice:
        'Tan Hoa Ward (1.47 sq km uniting former Tan Binh Wards 6, 8, and 9) connects cleanly eastward to District 3’s Victory Hotel and FOSCO pools (and sits even closer to Phu Tho and Nguyen Tri Phuong).',
      notes: [
        { label: 'District 3 venues', value: 'Victory (14 Vo Van Tan) and FOSCO (40 Ba Huyen Thanh Quan) lie ~4 km east down CMT8; verify guest hours first.' },
        { label: '3–5 min immediate neighbors', value: 'Nguyen Tri Phuong (27A Dong Nai), Le Thi Rieng (875 CMT8), and Phu Tho (215A Ly Thuong Kiet) sit right across the border.' },
        { label: 'Traffic note', value: 'Allow buffer time at Bay Hien and Bac Hai junctions during evening peaks.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-hung': {
    vi: {
      advice:
        'Phường Tân Hưng (hợp nhất Tân Phong, Tân Quy, Tân Kiểng, Tân Hưng – Quận 7 cũ, 8.54 km²) tập trung nhiều điểm bơi ngay trong phường như Hồ bơi Sky Garden 2 Phú Mỹ Hưng (Số 2 Phạm Văn Nghị, Tân Phong) và Hồ bơi Hoàng Anh Gia Lai Quận 7 (357 Lê Văn Lương, Tân Quy).',
      notes: [
        { label: 'Lựa chọn theo nhu cầu', value: 'Sky Garden 2 tiện cho cư dân Phú Mỹ Hưng (kiểm tra thẻ cư dân/BQL); Hoàng Anh Gia Lai tại 357 Lê Văn Lương thuận tiện khu Tân Quy – Lotte Mart.' },
        { label: 'Tuyến Nguyễn Thị Thập – Lê Văn Lương', value: 'Tránh các nút giao cầu Kênh Tẻ và ngã tư Nguyễn Thị Thập – Nguyễn Hữu Thọ lúc 17:15–18:45.' },
        { label: 'Xác nhận quy định HLV ngoài', value: 'Cả hai đều nằm trong khuôn viên khu căn hộ; luôn hỏi trước ban quản lý quy định đưa HLV kèm 1-1 vào hồ.' },
      ],
    },
    en: {
      advice:
        'Tan Hung Ward (8.54 sq km uniting Tan Phong, Tan Quy, Tan Kieng, and Tan Hung in former District 7) directly features Sky Garden 2 (2 Pham Van Nghi) and Hoang Anh Gia Lai Pool (357 Le Van Luong).',
      notes: [
        { label: 'Two central D7 spots', value: 'Sky Garden 2 serves Phu My Hung neighborhoods, while 357 Le Van Luong sits conveniently by Lotte Mart.' },
        { label: 'Condo policy check', value: 'Verify resident sponsorship and outside-coach rules with apartment BQL before scheduling sessions.' },
        { label: 'Bridge rush', value: 'Expect dense evening traffic near Kenh Te Bridge and Nguyen Thi Thap between 17:15 and 18:45.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-my': {
    vi: {
      advice:
        'Phường Tân Mỹ (hợp nhất Tân Phú và Phú Mỹ – Quận 7 cũ, 6.45 km²) nằm trọn trong lõi Phú Mỹ Hưng, tiếp giáp ngay Hồ bơi Nước mặn Maia Club Phú Mỹ Hưng (19 Tôn Dật Tiên) và Hồ bơi Sky Garden 2 (Số 2 Phạm Văn Nghị).',
      notes: [
        { label: 'Bể nước mặn Maia Club', value: 'Maia Club (19 Tôn Dật Tiên, hồ Bán Nguyệt) nổi bật với nước mặn thân thiện da mắt và nhiều cây xanh quanh công viên.' },
        { label: 'Hỏi vé khách ngoài & lớp kèm', value: 'Kiểm tra trước mức phí vé ngày hoặc khóa học tại Maia Club cũng như điều kiện cư dân tại Sky Garden 2.' },
        { label: 'Giao thông thông thoáng', value: 'Hệ thống đường nội khu Phú Mỹ Hưng rộng rãi, có nhiều chỗ đậu ô tô và xe máy thuận tiện.' },
      ],
    },
    en: {
      advice:
        'Tan My Ward (6.45 sq km uniting Tan Phu and Phu My in former District 7) encompasses Phu My Hung’s core alongside Maia Club Saltwater Pool (19 Ton Dat Tien) and Sky Garden 2.',
      notes: [
        { label: 'Saltwater resort feel', value: 'Maia Club (19 Ton Dat Tien) provides saltwater lanes framed by Crescent Park greenery.' },
        { label: 'Pass & coaching check', value: 'Verify non-resident admission fees at Maia Club or resident rules at Sky Garden 2 beforehand.' },
        { label: 'Easy parking', value: 'Broad Phu My Hung boulevards make both car and motorbike drop-offs simple.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-phuoc': {
    vi: {
      advice:
        'Phường Tân Phước (hợp nhất Phước Hòa và Tân Phước – Phú Mỹ cũ, 83.62 km²) thuộc hành lang cảng Cái Mép – Phú Mỹ mở rộng; danh mục liên vùng hiển thị Zenna Pool Camp Long Hải (ấp Tân Phước, xã Long Hải).',
      notes: [
        { label: 'Phân biệt Tân Phước Phú Mỹ & Long Hải', value: 'Zenna Pool Camp nằm ở xã Long Hải (ven biển Long Hải – Phước Tỉnh cũ, cách Phú Mỹ khoảng 35–40 km theo QL51 – TL44).' },
        { label: 'Tùy chọn gần tại Phú Mỹ', value: 'Với nhu cầu học hàng tuần tại Tân Phước – Phước Hòa, phụ huynh nên ưu tiên kiểm tra các hồ bơi khu trung tâm thị xã Phú Mỹ cũ (~10 km) cho tiện.' },
        { label: 'Lưu ý xe container QL51', value: 'Đoạn Quốc lộ 51 qua cảng Cái Mép mật độ xe tải nặng rất cao, chú ý an toàn khi đưa trẻ đi học.' },
      ],
    },
    en: {
      advice:
        'Tan Phuoc Ward (83.62 sq km uniting Phuoc Hoa and Tan Phuoc near Cai Mep Port) carries a coastal listing for Zenna Pool Camp Long Hai (in Long Hai’s Tan Phuoc hamlet).',
      notes: [
        { label: 'Geography note', value: 'Zenna Pool Camp lies 35–40 km south on the Long Hai coast, distinct from Phu My’s Tan Phuoc ward.' },
        { label: 'Closer daily option', value: 'For weekday training, look toward pools right in neighboring central Phu My (~10 km north).' },
        { label: 'Port highway caution', value: 'Stay alert for heavy container freight along Highway 51 past Cai Mep.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-son': {
    vi: {
      advice:
        'Phường Tân Sơn (chuyển đổi từ Phường 15 – quận Tân Bình cũ, 10.12 km²) nằm sát khu Công nghiệp Tân Bình và Trường Chinh, rất gần Hồ bơi Celadon Sports & Resort Club tại Số 2 đường D2, KĐT Celadon City.',
      notes: [
        { label: 'Kết nối qua Tây Thạnh – Tân Kỳ Tân Quý', value: 'Từ Phạm Văn Bạch – Trường Chinh đi qua KCN Tân Bình sang KĐT Celadon City chỉ mất khoảng 10 phút.' },
        { label: 'Lựa chọn công cộng gần hơn nữa', value: 'Ngay trên đường Chế Lan Viên (cửa ngõ KCN Tân Bình) có Hồ bơi Tây Thạnh (87 Chế Lan Viên) rất tiện nếu cần vé lượt bình dân.' },
        { label: 'Lưu ý kẹt xe Trường Chinh – Cộng Hòa', value: 'Nút giao Trường Chinh – Tây Thạnh thường đông giờ tan ca 17:00–18:30.' },
      ],
    },
    en: {
      advice:
        'Tan Son Ward (10.12 sq km, formerly Ward 15 Tan Binh) borders Tan Binh Industrial Park with straightforward access across Truong Chinh to Celadon Sports & Resort Club (2 D2 Street, Celadon City).',
      notes: [
        { label: '10-minute ride', value: 'Cut west through Tan Binh IP off Truong Chinh directly to Celadon City.' },
        { label: 'Budget public neighbor', value: 'Tay Thanh Pool (87 Che Lan Vien) just inside the industrial-park border offers quick pay-per-entry swimming.' },
        { label: 'Evening traffic', value: 'Truong Chinh – Tay Thanh junctions peak between 17:00 and 18:30.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-tao': {
    vi: {
      advice:
        'Phường Tân Tạo (hợp nhất Tân Kiên, Tân Tạo A, Tân Tạo, 14.71 km²) sở hữu ngay trên địa bàn Hồ bơi Tân Tạo trên đường Hồ Văn Long.',
      notes: [
        { label: 'Bể ngay trục Hồ Văn Long', value: 'Hồ bơi Tân Tạo thuận tiện cho con em công nhân KCN Tân Tạo và cư dân khu Tên Lửa – Tân Kiên tập bơi gần nhà.' },
        { label: 'Lưu ý xe tải trục Võ Trần Chí – QL1A', value: 'Đoạn Quốc lộ 1A qua Tân Tạo – Hương Lộ 2 có nhiều xe lớn; ưu tiên chọn khung sáng sớm cuối tuần cho trẻ nhỏ.' },
        { label: 'Trang bị đầy đủ', value: 'Kiểm tra trước giờ mở cửa theo ngày và chuẩn bị mũ, kính bơi.' },
      ],
    },
    en: {
      advice:
        'Tan Tao Ward (14.71 sq km uniting Tan Kien, Tan Tao A, and Tan Tao) directly hosts Tan Tao Pool along Ho Van Long Street.',
      notes: [
        { label: 'In-ward convenience', value: 'Tan Tao Pool on Ho Van Long serves local industrial-park families and neighboring Tan Kien residents.' },
        { label: 'QL1A road safety', value: 'Highway 1A carries heavy freight near Tan Tao; weekend mornings provide safer family rides.' },
        { label: 'Verify hours', value: 'Confirm daily public session times and pack goggles and a swim cap.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-thuan': {
    vi: {
      advice:
        'Phường Tân Thuận (hợp nhất Bình Thuận, Tân Thuận Đông, Tân Thuận Tây – Quận 7 cũ, 10.16 km²) sở hữu ngay hai điểm trong phường là Hồ bơi Khu chế xuất Tân Thuận (Đường số 7, KCX Tân Thuận) và Hồ bơi Chung cư Golden Star (58B Nguyễn Thị Thập).',
      notes: [
        { label: 'Lựa chọn tại Nguyễn Thị Thập & KCX', value: 'Golden Star (58B Nguyễn Thị Thập) thuận tiện cho cư dân khu Bình Thuận (cần hỏi quy định BQL cho khách ngoài); hồ KCX Tân Thuận tiện cho nhân sự làm việc trong khu.' },
        { label: 'Giao thông Huỳnh Tấn Phát – Nguyễn Văn Linh', value: 'Lưu ý khung giờ xe container lên xuống cầu Tân Thuận và khu cảng vào cuối chiều.' },
        { label: 'Cảnh giác ngập triều cường', value: 'Khu vực Trần Xuân Soạn – Huỳnh Tấn Phát có điểm ngập khi triều cường lớn; theo dõi thủy triều trước khi đi.' },
      ],
    },
    en: {
      advice:
        'Tan Thuan Ward (10.16 sq km uniting Binh Thuan, Tan Thuan Dong, and Tan Thuan Tay in former District 7) hosts Tan Thuan EPZ Pool (Road 7) and Golden Star Pool (58B Nguyen Thi Thap).',
      notes: [
        { label: 'Two in-ward venues', value: 'EPZ Pool fits industrial-zone schedules, while Golden Star serves Nguyen Thi Thap households (verify BQL guest access).' },
        { label: 'Port truck traffic', value: 'Watch container traffic around Tan Thuan Bridge and Nguyen Van Linh during late afternoons.' },
        { label: 'Tidal flooding', value: 'Check high-tide schedules along Tran Xuan Soan and Huynh Tan Phat before commuting.' },
      ],
    },
  },
  'hoc-boi-tphcm/tan-vinh-loc': {
    vi: {
      advice:
        'Xã Tân Vĩnh Lộc (hợp nhất Vĩnh Lộc B, Phạm Văn Hai và phần Tân Tạo, 34.05 km²) chạy dọc trục Tỉnh lộ 10 – Trần Văn Giàu, kết nối xuôi xuống Hồ bơi Tân Tạo trên đường Hồ Văn Long.',
      notes: [
        { label: 'Di chuyển qua Tỉnh lộ 10 – Hồ Văn Long', value: 'Từ Vĩnh Lộc B hay Phạm Văn Hai chạy dọc đường Võ Văn Vân / Tỉnh lộ 10 xuống Hồ Văn Long mất khoảng 15–20 phút.' },
        { label: 'Đường nhỏ đông xe', value: 'Tuyến Vĩnh Lộc – Phạm Văn Hai có nhiều xe giao hàng chạy qua khu dân cư đông đúc; hạn chế đi sát giờ tan ca 17:30.' },
        { label: 'An toàn kênh Xáng', value: 'Khu vực Phạm Văn Hai có nhiều kênh thủy lợi; nên cho trẻ học bơi sinh tồn từ 6 tuổi.' },
      ],
    },
    en: {
      advice:
        'Tan Vinh Loc Commune (34.05 sq km uniting Vinh Loc B, Pham Van Hai, and part of Tan Tao) connects south down Provincial Road 10 to Tan Tao Pool on Ho Van Long Street.',
      notes: [
        { label: '15–20 min south commute', value: 'Head down Vo Van Van and TL10 straight to Ho Van Long for public swim access.' },
        { label: 'Narrow street rush', value: 'Avoid crowded 17:30 factory-shift rush along Vinh Loc feeder roads.' },
        { label: 'Canal awareness', value: 'Prioritize survival floating for school-age youth living near local irrigation canals.' },
      ],
    },
  },
  'hoc-boi-tphcm/tay-thanh': {
    vi: {
      advice:
        'Phường Tây Thạnh (hợp nhất Tây Thạnh và Sơn Kỳ – Tân Phú cũ, 3.95 km²) là nơi tọa lạc trực tiếp của Hồ bơi Tây Thạnh tại Số 87 Chế Lan Viên (thông cổng 72 Dương Đức Hiền).',
      notes: [
        { label: 'Bể ngay khu Trường Chinh – AEON Tân Phú', value: 'Hồ bơi Tây Thạnh có hai lối tiếp cận thuận tiện từ Chế Lan Viên và Dương Đức Hiền, rất gần Trường ĐH Công Thương.' },
        { label: 'Thêm lựa chọn cao cấp kế bên', value: 'Nếu muốn không gian CLB thể thao rộng với gym và hồ lớn, Celadon Sports & Resort Club ngay khu Sơn Kỳ cũ cũng cách vài phút đi xe.' },
        { label: 'Khung giờ thoáng', value: 'Buổi chiều sau 17:00 có nhiều sinh viên và học sinh tập; ca sáng sớm rất thích hợp cho người mới học thở.' },
      ],
    },
    en: {
      advice:
        'Tay Thanh Ward (3.95 sq km uniting Tay Thanh and Son Ky in former Tan Phu) directly hosts Tay Thanh Pool at 87 Che Lan Vien (connecting through to 72 Duong Duc Hien).',
      notes: [
        { label: 'Dual-gate access', value: 'Accessible from both Che Lan Vien and Duong Duc Hien right near HCMC University of Industry and Trade.' },
        { label: 'Upscale neighbor', value: 'Celadon Sports & Resort Club in neighboring Son Ky offers a multi-sport club alternative minutes away.' },
        { label: 'Quieter practice', value: 'Early mornings provide calmer lanes before university students arrive after 17:00.' },
      ],
    },
  },
  'hoc-boi-tphcm/thanh-my-tay': {
    vi: {
      advice:
        'Phường Thạnh Mỹ Tây (hợp nhất Phường 19, 22, 25 – quận Bình Thạnh cũ, 4.4 km²) sở hữu ngay Hồ bơi Hải Quân (Trường Hải quân) tại Số 12 Nguyễn Hữu Cảnh (Phường 19 cũ).',
      notes: [
        { label: 'Bể ngay 12 Nguyễn Hữu Cảnh', value: 'Hồ bơi Hải Quân nằm ngay cửa ngõ Thảo Cầm Viên – cầu Thủ Thiêm, rất tiện cho cư dân Hàng Xanh, Nguyễn Văn Lạc và đường D2.' },
        { label: 'Kiểm tra nội quy gửi xe & giờ mở', value: 'Là cơ sở thuộc đơn vị quân sự, tuân thủ nghiêm quy định trang phục bơi, mũ bơi và xuất trình vé tại cổng 12 Nguyễn Hữu Cảnh.' },
        { label: 'Tránh kẹt xe cầu Thị Nghè – Xô Viết Nghệ Tĩnh', value: 'Trục Nguyễn Hữu Cảnh – Ngã tư Hàng Xanh thường đông vào khung 17:15–18:30.' },
      ],
    },
    en: {
      advice:
        'Thanh My Tay Ward (4.4 sq km uniting former Binh Thanh Wards 19, 22, and 25) directly houses Navy Pool (Truong Hai Quan) at 12 Nguyen Huu Canh.',
      notes: [
        { label: 'Prime inner gateway', value: 'Located at 12 Nguyen Huu Canh near Thu Thiem Bridge and Hang Xanh for quick central commutes.' },
        { label: 'Facility dress code', value: 'Follow strict military-facility swimwear and cap policies and gate check-in directions.' },
        { label: 'Hang Xanh rush', value: 'Dodge 17:15–18:30 bottlenecks along Xo Viet Nghe Tinh and Nguyen Huu Canh.' },
      ],
    },
  },
  'hoc-boi-tphcm/thong-tay-hoi': {
    vi: {
      advice:
        'Phường Thông Tây Hội (hợp nhất Phường 8, Phường 11 – quận Gò Vấp cũ, 3.24 km²) có ngay trong phường Hồ bơi Làng Hoa tại Số 57/1 đường Lê Văn Thọ (Phường 11 cũ).',
      notes: [
        { label: 'Bể ngay cạnh Công viên Làng Hoa', value: 'Hồ bơi Làng Hoa (57/1 Lê Văn Thọ) đi lại chỉ mất 3–5 phút từ đường Quang Trung, Cây Trâm và Thống Nhất.' },
        { label: 'Phương án bổ sung gần bên', value: 'Nếu khung giờ ở Làng Hoa đông học viên nhí, có thể chạy qua Hồ bơi Đạt Đức (410 Thống Nhất) cách khoảng 5 phút.' },
        { label: 'Ngập cục bộ đường Lê Văn Thọ', value: 'Đường Lê Văn Thọ – Cây Trâm hay ngập nhẹ khi mưa lớn đầu tối; kiểm tra thời tiết trước khi ra khỏi nhà.' },
      ],
    },
    en: {
      advice:
        'Thong Tay Hoi Ward (3.24 sq km uniting former Go Vap Wards 8 and 11) directly hosts Lang Hoa Pool at 57/1 Le Van Tho Street beside Lang Hoa Park.',
      notes: [
        { label: '3–5 min neighborhood reach', value: 'Easy access from Quang Trung, Cay Tram, and Thong Nhat streets.' },
        { label: 'Close backup', value: 'Dat Duc Pool (410 Thong Nhat) sits five minutes away if Lang Hoa lanes are crowded.' },
        { label: 'Rain check', value: 'Le Van Tho can pool water briefly during heavy tropical downpours; check the sky before afternoon rides.' },
      ],
    },
  },
  'hoc-boi-tphcm/thu-dau-mot': {
    vi: {
      advice:
        'Phường Thủ Dầu Một (hợp nhất Phú Cường, Phú Thọ, Chánh Nghĩa, Hiệp Thành, Chánh Mỹ, 15.68 km²) thuộc khu vực Thủ Dầu Một mở rộng vào TP.HCM; danh mục toàn thành phố gắn kết quả trùng tên Phú Thọ là Hồ bơi Phú Thọ (215A Lý Thường Kiệt, Quận 11 cũ).',
      notes: [
        { label: 'Phân biệt phường Phú Thọ Thủ Dầu Một & Quận 11', value: 'Hồ bơi Phú Thọ tại 215A Lý Thường Kiệt nằm ở Quận 11 cũ (cách trung tâm Thủ Dầu Một hơn 28 km theo Quốc lộ 13).' },
        { label: 'Điểm học gần tại chỗ cho cư dân Thủ Dầu Một', value: 'Với nhu cầu bơi hàng ngày, cư dân Thủ Dầu Một nên ưu tiên các bể ngay trục Chánh Nghĩa – Phú Cường – Phú Thọ (Thủ Dầu Một) hoặc chạy xuôi xuống cụm Lái Thiêu – Thuận Giao (~10–12 km).' },
        { label: 'An toàn sông Sài Gòn', value: 'Phường giáp bờ sông Sài Gòn (Chánh Mỹ – Phú Cường); rất cần phổ cập bơi an toàn cho học sinh từ tiểu học.' },
      ],
    },
    en: {
      advice:
        'Thu Dau Mot Ward (15.68 sq km uniting Phu Cuong, Phu Tho, Chanh Nghia, Hiep Thanh, and Chanh My) carries a name-matched city reference to Phu Tho Pool (District 11), while local options sit much closer.',
      notes: [
        { label: 'Phu Tho name distinction', value: '215A Ly Thuong Kiet sits 28+ km south in former District 11, separate from Thu Dau Mot’s Phu Tho neighborhood.' },
        { label: 'Practical weekday choice', value: 'Use local pools right in Chanh Nghia / Phu Cuong or drive 10–12 km south to Thuan Giao / Lai Thieu for daily training.' },
        { label: 'Riverbank priority', value: 'Ensure youth near Chanh My and the Saigon River master survival floating early.' },
      ],
    },
  },
  'hoc-boi-tphcm/thuan-giao': {
    vi: {
      advice:
        'Phường Thuận Giao (hợp nhất Thuận Giao và Bình Chuẩn, 16.81 km²) có sẵn ngay trên địa bàn Hồ bơi Minh Quân tại trục đường Bình Chuẩn 63.',
      notes: [
        { label: 'Hồ ngay đường Bình Chuẩn 63', value: 'Hồ bơi Minh Quân phục vụ trực tiếp cho cư dân và học sinh quanh ngã tư Miếu Ông Cù – Bình Chuẩn – Thuận Giao.' },
        { label: 'Lựa chọn mở rộng quanh Lái Thiêu', value: 'Ngoài Minh Quân, học viên dọc Đại lộ Bình Dương (QL13) có thể kết hợp qua Hồ bơi Tiên Phong (Thuận An) hoặc Duy Anh (Lái Thiêu).' },
        { label: 'Chú ý giao thông Mỹ Phước – Tân Vạn', value: 'Khu vực ngã tư Bình Chuẩn – Mỹ Phước Tân Vạn nhiều xe container; tránh đi sát giờ giao ca.' },
      ],
    },
    en: {
      advice:
        'Thuan Giao Ward (16.81 sq km uniting Thuan Giao and Binh Chuan) directly features Minh Quan Pool along Binh Chuan 63 Street.',
      notes: [
        { label: 'In-ward convenience', value: 'Minh Quan Pool serves Mieu Ong Cu, Binh Chuan, and Thuan Giao neighborhoods close to home.' },
        { label: 'Nearby QL13 options', value: 'Tien Phong (Thuan An) and Duy Anh (Lai Thieu) pools add nearby choices down Highway 13.' },
        { label: 'Freight road care', value: 'Watch container trucks near the Binh Chuan – My Phuoc Tan Van intersection during shift hours.' },
      ],
    },
  },
  'hoc-boi-tphcm/trung-my-tay': {
    vi: {
      advice:
        'Phường Trung Mỹ Tây (hợp nhất Tân Chánh Hiệp và Trung Mỹ Tây – Quận 12 cũ, 6.93 km²) sở hữu ngay trong phường điểm bơi quen thuộc là Hồ bơi Tô Ký tại Số 559 đường Tô Ký.',
      notes: [
        { label: 'Bể ngay 559 Tô Ký', value: 'Hồ bơi Tô Ký thuận tiện cho học sinh và sinh viên quanh Công viên Phần mềm Quang Trung, Nguyễn Ảnh Thủ và Tân Chánh Hiệp.' },
        { label: 'Giờ cao điểm nút giao Tô Ký – Nguyễn Ảnh Thủ', value: 'Đường Tô Ký vào lúc 17:00–18:30 thường đông xe máy sinh viên và công nhân; chọn ca sáng hoặc cuối tuần sẽ thoáng.' },
        { label: 'Lựa chọn dự phòng', value: 'Nếu muốn hồ yên tĩnh hơn hướng Gò Vấp, có thể đi qua Quang Trung sang Hồ bơi Làng Hoa (Lê Văn Thọ).' },
      ],
    },
    en: {
      advice:
        'Trung My Tay Ward (6.93 sq km uniting Tan Chanh Hiep and Trung My Tay in former District 12) directly hosts To Ky Pool at 559 To Ky Street.',
      notes: [
        { label: 'In-ward hub', value: '559 To Ky sits right beside Quang Trung Software City and Nguyen Anh Thu neighborhoods.' },
        { label: 'Evening rush', value: 'To Ky slows between 17:00 and 18:30; early morning or weekend trips avoid student rush.' },
        { label: 'Go Vap neighbor', value: 'Lang Hoa Pool in neighboring Go Vap provides a quick backup option.' },
      ],
    },
  },
  'hoc-boi-tphcm/vinh-tan': {
    vi: {
      advice:
        'Phường Vĩnh Tân (hợp nhất Vĩnh Tân và thị trấn Tân Bình – Bắc Tân Uyên, 61.35 km²) thuộc phía Bắc TP.HCM mới; danh mục kết nối theo từ khóa Tân Bình tới Hồ bơi Cộng Hòa và Triển lãm Tân Bình (Quận Tân Bình cũ).',
      notes: [
        { label: 'Phân biệt thị trấn Tân Bình & Q. Tân Bình', value: 'Hồ bơi Cộng Hòa và Triển lãm Tân Bình nằm ở nội thành TP.HCM cũ (cách Vĩnh Tân – Bắc Tân Uyên hơn 40 km).' },
        { label: 'Hướng học bơi gần thực tế', value: 'Cư dân Vĩnh Tân – Tân Bình nên chạy sang Hồ bơi Khách sạn Khánh Bình (443 Khánh Bình 28, Tân Hiệp, chỉ ~10–15 phút) hoặc về cụm Bến Cát / Thuận Giao.' },
        { label: 'Lưu ý đường ĐT742', value: 'Tuyến ĐT742 – Hội Nghĩa nhiều xe tải nặng chạy qua KCN VSIP 2; ưu tiên lịch cuối tuần cho trẻ nhỏ.' },
      ],
    },
    en: {
      advice:
        'Vinh Tan Ward (61.35 sq km uniting Vinh Tan and former Tan Binh Town in Bac Tan Uyen) links by name-match to inner-city Tan Binh pools, while Khanh Binh lies just minutes away.',
      notes: [
        { label: 'Name clarification', value: 'Cong Hoa and Tan Binh Exhibition pools sit 40+ km south in central HCMC, distinct from Bac Tan Uyen’s Tan Binh.' },
        { label: '10–15 min local choice', value: 'Head south to Khanh Binh Hotel Pool (443 Khanh Binh 28, Tan Hiep) or neighboring Ben Cat for weekly classes.' },
        { label: 'DT742 caution', value: 'Stay attentive to heavy VSIP 2 freight trucks along DT742.' },
      ],
    },
  },
  'hoc-boi-tphcm/xom-chieu': {
    vi: {
      advice:
        'Phường Xóm Chiếu (hợp nhất Phường 13, 15, 16, 18 – Quận 4 cũ, 1.94 km²) nằm sát bên trung tâm Quận 1 và Quận 5; danh mục hiện gắn kết quả liên vùng về Hồ bơi Đạt Đức (410 Thống Nhất, Gò Vấp).',
      notes: [
        { label: 'Các hồ sát vách Quận 4 gần hơn nhiều', value: 'Từ Xóm Chiếu đi sang Hồ bơi Đạt Đức (Gò Vấp) hơn 12 km kẹt xe; thực tế chỉ mất 5–10 phút qua cầu Nguyễn Văn Cừ hoặc cầu Ông Lãnh để tới Hồ bơi Lam Sơn (242 Trần Bình Trọng), Cung VHLĐ (55B Nguyễn Thị Minh Khai) hoặc Pullman (148 Trần Hưng Đạo).' },
        { label: 'Hồ nội quận gần khu Vân Đồn', value: 'Phụ huynh quanh Nguyễn Tất Thành – Đoàn Văn Bơ cũng có thể kiểm tra trực tiếp hồ bơi ngay trong Bến Vân Đồn / Quận 4 cũ (như Vân Đồn) để tiết kiệm thời gian qua cầu.' },
        { label: 'Triều cường & kênh Tẻ', value: 'Trẻ em sống ven rạch Bến Nghé – kênh Tẻ nên hoàn thành lớp bơi cơ bản sớm.' },
      ],
    },
    en: {
      advice:
        'Xom Chieu Ward (1.94 sq km uniting former District 4’s core wards) lists distant Dat Duc Pool (Go Vap) in the index, though central District 1 and 5 pools sit right across the canal bridges.',
      notes: [
        { label: '5–10 min downtown access', value: 'Skip the 12 km ride to Go Vap: cross Ong Lanh or Nguyen Van Cu bridge in 5–10 minutes to Lam Son Pool, Labor Culture Palace, or Pullman.' },
        { label: 'In-district check', value: 'Also check neighborhood pools along Ben Van Don for zero bridge crossing.' },
        { label: 'Canal-side priority', value: 'Early youth swim training is essential around Ben Nghe and Kenh Te channels.' },
      ],
    },
  },
  'hoc-boi-vinh-long/ben-tre': {
    vi: {
      advice:
        'Phường Bến Tre (hợp nhất Phường 7, Bình Phú, Thanh Tân, 31.99 km²) thuộc trung tâm Bến Tre mở rộng vào Vĩnh Long mới, tiếp cận nhanh hai hồ bơi nổi bật là Hồ bơi Muối Khoáng LPHOME Bến Tre (910/1 Võ Nguyên Giáp, Sơn Đông) và Hồ bơi Hoàng Lam Bến Tre (Đường Số 5, Phú Khương).',
      notes: [
        { label: 'Hai lựa chọn rõ ràng', value: 'LPHOME ở Sơn Đông ứng dụng công nghệ điện phân muối khoáng dịu nhẹ mắt và da; Hoàng Lam ở Phú Khương tiện lợi ngay trung tâm nội thị.' },
        { label: 'Kết nối qua cầu Mỹ Hóa / QL60', value: 'Cư dân Bình Phú, Thanh Tân di chuyển sang đường Võ Nguyên Giáp hoặc Phú Khương chỉ mất 5–10 phút.' },
        { label: 'An toàn sông Hàm Luông', value: 'Sông Hàm Luông và kênh rạch bao quanh Bến Tre; ưu tiên cho trẻ học kỹ năng tự nổi và bơi ếch dài hơi.' },
      ],
    },
    en: {
      advice:
        'Ben Tre Ward (31.99 sq km uniting Ward 7, Binh Phu, and Thanh Tan) connects quickly to LPHOME Mineral Salt Pool (910/1 Vo Nguyen Giap, Son Dong) and Hoang Lam Pool (Road 5, Phu Khuong).',
      notes: [
        { label: 'Saltwater vs. downtown', value: 'LPHOME offers gentle mineral-salt water, while Hoang Lam sits right inside central Phu Khuong.' },
        { label: '5–10 min commutes', value: 'Residents from Binh Phu and Thanh Tan cross quickly via QL60 and Vo Nguyen Giap.' },
        { label: 'Ham Luong River safety', value: 'Strong back-floating and endurance breaststroke protect children in river-crossed neighborhoods.' },
      ],
    },
  },
  'hoc-boi-vinh-long/cai-von': {
    vi: {
      advice:
        'Phường Cái Vồn (hợp nhất Mỹ Hòa, Ngãi Tứ, Thành Phước, Cái Vồn, 26.52 km²) tại Bình Minh sở hữu ngay trên địa bàn Hồ bơi Thành Phước Bình Minh (Tổ 1, Khóm 4, Thành Phước cũ).',
      notes: [
        { label: 'Hồ có mái che ngay Bình Minh', value: 'Hồ bơi Thành Phước có mái che mát, phân khu nông – sâu, cầu trượt thiếu nhi và thường xuyên mở lớp phòng chống đuối nước.' },
        { label: 'Tiện cho Mỹ Hòa – Ngãi Tứ', value: 'Từ bên kia sông Hậu hoặc Ngãi Tứ chạy về trung tâm Cái Vồn – Thành Phước chỉ khoảng 5–15 phút.' },
        { label: 'Lưu ý chân cầu Cần Thơ', value: 'Nút giao Quốc lộ 1A lên cầu Cần Thơ xe tải lớn đông; chú ý quan sát khi chở trẻ em đi tập.' },
      ],
    },
    en: {
      advice:
        'Cai Von Ward (26.52 sq km uniting My Hoa, Ngai Tu, Thanh Phuoc, and Cai Von in Binh Minh) directly hosts Thanh Phuoc Binh Minh Pool (Quarter 4, former Thanh Phuoc).',
      notes: [
        { label: 'Shaded neighborhood hub', value: 'Thanh Phuoc Pool features overhead shading, graduated depths, a kids’ slide, and anti-drowning classes.' },
        { label: 'Quick commute', value: 'Just 5–15 minutes from My Hoa and Ngai Tu along QL1A and QL54.' },
        { label: 'Bridge junction caution', value: 'Stay mindful of heavy truck traffic approaching Can Tho Bridge along QL1A.' },
      ],
    },
  },
  'hoc-boi-vinh-long/long-duc': {
    vi: {
      advice:
        'Phường Long Đức (hợp nhất Phường 4 – Trà Vinh và xã Long Đức, 40.62 km²) sở hữu ngay Hồ bơi Khu Du Lịch Sinh Thái Huỳnh Kha Trà Vinh trên đường Chu Văn An (Phường 4 cũ).',
      notes: [
        { label: 'Tổ hợp sinh thái ngay Phường 4 cũ', value: 'KDL Sinh thái Huỳnh Kha có hồ tiêu chuẩn lọc tuần hoàn, hồ tạo sóng và khu vui chơi dưới nước thiếu nhi.' },
        { label: 'Tách biệt giờ tập & giờ chơi', value: 'Khi cho trẻ học kỹ thuật bơi, nên đi vào sáng sớm hoặc ngày thường để tránh khu tạo sóng đông đúc cuối tuần.' },
        { label: 'An toàn sông Cổ Chiên', value: 'Khu vực Long Đức giáp sông Cổ Chiên nhiều kênh rạch; rèn kỹ năng bơi sinh tồn từ 6 tuổi là rất thiết thực.' },
      ],
    },
    en: {
      advice:
        'Long Duc Ward (40.62 sq km uniting former Tra Vinh Ward 4 and Long Duc) directly hosts Huynh Kha Eco-Tourism Pool on Chu Van An Street.',
      notes: [
        { label: 'In-ward resort complex', value: 'Huynh Kha features filtered standard lanes alongside a wave pool and kids’ splash area.' },
        { label: 'Split training & play', value: 'Book weekday or early-morning sessions for focused stroke practice away from weekend wave crowds.' },
        { label: 'Co Chien River safety', value: 'Teach basic survival strokes early for youth growing up along the Co Chien riverfront.' },
      ],
    },
  },
  'hoc-boi-vinh-long/nguyet-hoa': {
    vi: {
      advice:
        'Phường Nguyệt Hóa (hợp nhất Phường 7, Phường 8 – Trà Vinh và Nguyệt Hóa, 21.14 km²) sở hữu trực tiếp Hồ bơi Nhà Thi Đấu Trà Vinh (Ao Bà Om) ngay Phường 8, đồng thời danh mục tỉnh cũng liên kết tới Hồ bơi Minh Anh (Vĩnh Long).',
      notes: [
        { label: 'Điểm học ngay tại Ao Bà Om', value: 'Hồ bơi Nhà Thi Đấu Trà Vinh ngay khu vực Phường 8 (Ao Bà Om) rất thuận tiện cho học sinh Nguyệt Hóa – Phường 7 học bơi hàng ngày.' },
        { label: 'Phân biệt với cơ sở ở TP. Vĩnh Long', value: 'Hồ bơi Minh Anh (3Y Nguyễn Văn Đáng, Phường 8 TP. Vĩnh Long) nằm tại trung tâm Vĩnh Long (cách Trà Vinh khoảng 65 km), phù hợp khi di chuyển lên tỉnh lỵ.' },
        { label: 'Khung giờ tập hè', value: 'Ao Bà Om thoáng mát nhiều cây cổ thụ; ưu tiên ca sáng sớm hoặc sau 16:00.' },
      ],
    },
    en: {
      advice:
        'Nguyet Hoa Ward (21.14 sq km uniting former Tra Vinh Wards 7–8 and Nguyet Hoa) directly hosts Tra Vinh Stadium Pool at Ao Ba Om (while Minh Anh Pool sits in Vinh Long City’s Ward 8).',
      notes: [
        { label: 'Right beside Ao Ba Om', value: 'Tra Vinh Stadium Pool in former Ward 8 gives local families immediate weekday swim-safety access.' },
        { label: 'Separate Ward 8 note', value: 'Minh Anh Pool sits 65 km away in Vinh Long City’s Ward 8; stick to Ao Ba Om for local Tra Vinh routines.' },
        { label: 'Shaded hours', value: 'Morning and post-16:00 classes pair nicely with breezy Ao Ba Om grounds.' },
      ],
    },
  },
  'hoc-boi-vinh-long/son-dong': {
    vi: {
      advice:
        'Phường Sơn Đông (hợp nhất Phường 6, Sơn Đông, Tam Phước – Bến Tre, 23.48 km²) là nơi đặt trực tiếp Hồ bơi Muối Khoáng LPHOME Bến Tre tại Số 910/1 Võ Nguyên Giáp (xã Sơn Đông cũ).',
      notes: [
        { label: 'Hồ điện phân muối ngay tại phường', value: 'LPHOME (910/1 Võ Nguyên Giáp) sử dụng muối khoáng tự nhiên không clo công nghiệp, phù hợp cho trẻ em da nhạy cảm.' },
        { label: 'Kết nối thuận tiện', value: 'Từ Tam Phước hay Phường 6 cũ chạy dọc đường Võ Nguyên Giáp – Quốc lộ 60 chỉ mất 5 phút.' },
        { label: 'Xác nhận vé khách ngoài', value: 'Hỏi trước giờ mở cửa và điều kiện nhận học viên học kèm 1:1 tại quầy tiếp đón.' },
      ],
    },
    en: {
      advice:
        'Son Dong Ward (23.48 sq km uniting Ward 6, Son Dong, and Tam Phuoc) directly hosts LPHOME Mineral Salt Pool at 910/1 Vo Nguyen Giap.',
      notes: [
        { label: 'In-ward saltwater pool', value: 'LPHOME’s natural salt-electrolysis system protects sensitive skin and young eyes.' },
        { label: '5-minute commute', value: 'Quick rides along Vo Nguyen Giap and QL60 from Tam Phuoc and Ward 6.' },
        { label: 'Verify coaching rules', value: 'Ask front-desk staff about external day passes and 1-on-1 lesson policies.' },
      ],
    },
  },
  'hoc-boi-vinh-long/tam-binh': {
    vi: {
      advice:
        'Xã Tam Bình (hợp nhất Mỹ Thạnh Trung và thị trấn Tam Bình, 34.63 km²) có ngay cơ sở tại chỗ là Hồ bơi Phương Anh Tam Bình ngay khu vực trung tâm thị trấn Tam Bình cũ.',
      notes: [
        { label: 'Bể ngay trung tâm xã', value: 'Hồ bơi Phương Anh phục vụ trực tiếp học sinh và gia đình Tam Bình không phải đi lên TP. Vĩnh Long.' },
        { label: 'Phòng chống đuối nước miệt vườn', value: 'Xã vùng cây ăn trái nhiều mương vườn sâu và rạch Cái Ngang; rất cần hoàn tất kỹ năng nổi ngửa cho trẻ từ 6 tuổi.' },
        { label: 'Kiểm tra lịch mở cuối tuần', value: 'Hỏi trước khung giờ đông lớp học sinh vào thứ Bảy – Chủ nhật để chọn ca trống cho trẻ mới tập.' },
      ],
    },
    en: {
      advice:
        'Tam Binh Commune (34.63 sq km uniting My Thanh Trung and former Tam Binh Town) directly hosts Phuong Anh Tam Binh Pool right in the central town core.',
      notes: [
        { label: 'In-commune pool', value: 'Phuong Anh Pool lets families from My Thanh Trung and Tam Binh train locally without driving to Vinh Long.' },
        { label: 'Orchard-canal safety', value: 'Deep orchard ditches and Cai Ngang creeks make early back-floating skills critical for children.' },
        { label: 'Weekend timing', value: 'Confirm busy school-group slots ahead to pick quieter hours for nervous beginners.' },
      ],
    },
  },
  'hoc-boi-vinh-long/thanh-duc': {
    vi: {
      advice:
        'Phường Thanh Đức (hợp nhất Phường 5 – TP. Vĩnh Long và xã Thanh Đức – Long Hồ, 16.49 km²) sở hữu ngay Hồ bơi Công viên Nước Hoàng Hảo tại Số 71A Quốc lộ 57 (Thanh Đức cũ, cách trung tâm Vĩnh Long 2 km).',
      notes: [
        { label: 'Điểm học & giải trí trục QL57', value: 'Hoàng Hảo (71A Quốc lộ 57) rất tiện cho người dân qua cầu Thiềng Đức hoặc dọc Quốc lộ 57 về cù lao An Bình.' },
        { label: 'Lưu ý phân biệt tập bơi và khu trượt nước', value: 'Nên đưa trẻ học bơi kỹ thuật vào khung giờ sáng sớm để tránh ồn ào ở khu trò chơi nước.' },
        { label: 'An toàn qua phà – sông Tiền', value: 'Học sinh ven sông Cổ Chiên – Tiền Giang cần thành thạo bơi ếch và mặc áo phao khi đi đò.' },
      ],
    },
    en: {
      advice:
        'Thanh Duc Ward (16.49 sq km uniting former Vinh Long Ward 5 and Thanh Duc) directly hosts Hoang Hao Water Park Pool at 71A National Highway 57 (2 km from downtown).',
      notes: [
        { label: 'QL57 access', value: 'Reaching 71A QL57 via Thieng Duc Bridge takes just minutes from central Ward 5.' },
        { label: 'Focused lesson tip', value: 'Book early morning slots for quiet technique lessons away from splash-park crowds.' },
        { label: 'Ferry safety', value: 'Reinforce breaststroke stamina and life-jacket habits near the Co Chien river crossing.' },
      ],
    },
  },
  'hoc-boi-vinh-long/tra-con': {
    vi: {
      advice:
        'Xã Trà Côn (hợp nhất Nhơn Bình, Trà Côn, Tân Mỹ và phần Tam Bình, 59.37 km²) ở phía Nam Vĩnh Long kết nối qua ĐT905 / Quốc lộ 54 tới ngay Hồ bơi Phương Anh Tam Bình (khu thị trấn Tam Bình cũ).',
      notes: [
        { label: 'Điểm gần nhất khu vực', value: 'Hồ bơi Phương Anh Tam Bình chỉ cách khu Trà Côn – Nhơn Bình khoảng 10–15 phút chạy xe qua đường tỉnh.' },
        { label: 'Chủ động học dịp hè', value: 'Sắp xếp nhóm gia đình hoặc 2–3 bé đi chung giờ cuối tuần giúp phụ huynh tiết kiệm thời gian đưa đón.' },
        { label: 'Phòng đuối nước rạch sông Hậu', value: 'Khu vực Trà Ôn – Tam Bình nhiều kênh rạch lớn thủy triều lên xuống mạnh, ưu tiên kỹ năng đứng nước.' },
      ],
    },
    en: {
      advice:
        'Tra Con Commune (59.37 sq km uniting Nhon Binh, Tra Con, Tan My, and part of Tam Binh) connects north via DT905 to Phuong Anh Tam Binh Pool.',
      notes: [
        { label: 'Closest hub', value: '10–15 minutes north along provincial roads into former Tam Binh Town.' },
        { label: 'Carpooling convenience', value: 'Grouping weekend family sessions keeps commuting practical across rural roads.' },
        { label: 'Tidal creek care', value: 'Treading-water practice is vital where strong tidal currents run through Hau River tributaries.' },
      ],
    },
  },
  'hoc-boi-dong-thap/cai-lay': {
    vi: {
      advice:
        'Phường Cai Lậy (hợp nhất Phường 4, Phường 5 – TX Cai Lậy và Long Khánh, 25.5 km²) thuộc Đồng Tháp mở rộng; danh mục cấp tỉnh tham chiếu Hồ bơi Thành phố Mỹ Tho (145–243 Tết Mậu Thân, P.4, Mỹ Tho).',
      notes: [
        { label: 'Lưu ý trùng tên Phường 4 – Mỹ Tho', value: 'Hồ bơi TP. Mỹ Tho nằm ở Phường 4 (TP. Mỹ Tho, cách Cai Lậy khoảng 32 km dọc Quốc lộ 1A); khác với Phường 4 cũ tại Cai Lậy.' },
        { label: 'Kết hợp tuyến QL1A hoặc tìm bể tại Cai Lậy', value: 'Nếu học cuối tuần hoặc tập chuẩn bể lớn có thể chạy theo QL1A về Mỹ Tho; trong tuần, phụ huynh quanh Long Khánh – Cai Lậy nên hỏi thêm các hồ dịch vụ ngay trung tâm TX Cai Lậy cũ.' },
        { label: 'An toàn mùa nước nổi & kinh rạch', value: 'Vùng đồng bằng ngập lũ kinh Nguyễn Văn Tiếp nên dạy trẻ biết nổi ngửa sớm.' },
      ],
    },
    en: {
      advice:
        'Cai Lay Ward (25.5 sq km uniting former Cai Lay Town Wards 4–5 and Long Khanh) carries the provincial catalog reference to My Tho City Pool (located in former My Tho Ward 4).',
      notes: [
        { label: 'Ward 4 distinction', value: 'My Tho City Pool sits ~32 km east along QL1A in My Tho’s Ward 4, distinct from Cai Lay’s Ward 4.' },
        { label: 'Weekday vs. weekend', value: 'Check seasonal pools right inside Cai Lay for weekday lessons, reserving QL1A trips to My Tho for weekend lap training.' },
        { label: 'Flood-season focus', value: 'Master back-floating early around local irrigation canals.' },
      ],
    },
  },
  'hoc-boi-dong-thap/dao-thanh': {
    vi: {
      advice:
        'Phường Đạo Thạnh (hợp nhất Phường 4, Phường 5 – Mỹ Tho và xã Đạo Thạnh, 14.3 km²) nằm ngay trung tâm Mỹ Tho (Đồng Tháp mới), sở hữu trực tiếp Hồ bơi Thành phố Mỹ Tho trên trục đường Tết Mậu Thân (145–243 Tết Mậu Thân, P.4 cũ).',
      notes: [
        { label: 'Bể ngay trung tâm phường', value: 'Hồ bơi Thành phố Mỹ Tho rất tiện cho học sinh Phường 4, Phường 5 và Đạo Thạnh cũ đi lại trong bán kính 5–10 phút.' },
        { label: 'Tùy chọn sát bên khác', value: 'Ngoài trục Tết Mậu Thân, khu Mỹ Tho ngay cạnh còn có Hồ bơi Tỉnh Tiền Giang (Số 1 Phan Lương Trực) và THPT Nguyễn Đình Chiểu (8 bis Hùng Vương).' },
        { label: 'Chọn ca sáng hoặc chiều mát', value: 'Tránh khung 10:30–15:00 nắng gắt; ưu tiên ca sáng 06:00–08:00 hoặc sau 16:30.' },
      ],
    },
    en: {
      advice:
        'Dao Thanh Ward (14.3 sq km uniting former My Tho Wards 4–5 and Dao Thanh) directly hosts My Tho City Pool at 145–243 Tet Mau Than Street.',
      notes: [
        { label: 'In-ward convenience', value: '5–10 minutes from anywhere across former Wards 4, 5, and Dao Thanh.' },
        { label: 'Close alternatives', value: 'Provincial Pool (1 Phan Luong Truc) and Nguyen Dinh Chieu High School Pool (8 bis Hung Vuong) sit just minutes away.' },
        { label: 'Heat-smart slots', value: 'Target 06:00–08:00 mornings or post-16:30 afternoons.' },
      ],
    },
  },
  'hoc-boi-dong-thap/long-dinh': {
    vi: {
      advice:
        'Xã Long Định (hợp nhất Nhị Bình, Đông Hòa, Long Định – Châu Thành, 43.8 km²) nằm ngay kế bên cụm Hồ bơi Vĩnh Kim (Hồ bơi Đông Hòa) tại Ấp Đông Hòa, xã Vĩnh Kim.',
      notes: [
        { label: 'Bể ngay khu Đông Hòa – Vĩnh Kim', value: 'Từ xã Đông Hòa cũ chạy sang khu vực Ấp Đông Hòa (Vĩnh Kim) chỉ mất 5–10 phút theo đường tỉnh ĐT876 / QL1A.' },
        { label: 'Môi trường phù hợp trẻ em nông thôn', value: 'Thuận tiện cho học sinh Nhị Bình, Long Định tham gia các lớp phổ cập bơi hè không phải ra tận Mỹ Tho.' },
        { label: 'Giao thông ĐT876 – chợ trái cây', value: 'Các chợ trái cây dọc ĐT876 – Vĩnh Kim đông xe tải nhẹ vào sáng sớm; giữ tốc độ ổn định khi chở trẻ.' },
      ],
    },
    en: {
      advice:
        'Long Dinh Commune (43.8 sq km uniting Nhi Binh, Dong Hoa, and Long Dinh) lies right beside Vinh Kim (Dong Hoa) Pool along DT876.',
      notes: [
        { label: '5–10 min neighbor', value: 'Quick local access from former Dong Hoa and Nhi Binh without driving into My Tho.' },
        { label: 'Youth swim literacy', value: 'Ideal for affordable summer anti-drowning courses close to home.' },
        { label: 'Market road caution', value: 'Watch morning produce-truck traffic along DT876 through fruit-market hubs.' },
      ],
    },
  },
  'hoc-boi-dong-thap/long-phu-thuan': {
    vi: {
      advice:
        'Xã Long Phú Thuận (hợp nhất Long Thuận, Phú Thuận A, Phú Thuận B – Hồng Ngự, 56.6 km²) ở vùng cù lao đầu nguồn sông Tiền; danh mục toàn tỉnh Đồng Tháp hiện tham chiếu Hồ bơi Ánh Dương Gò Công (1255 Mạc Văn Thành, khu Long Thuận – Gò Công cũ).',
      notes: [
        { label: 'Lưu ý trùng tên xã Long Thuận', value: 'Hồ bơi Ánh Dương nằm tại khu Long Thuận ở TP. Gò Công cũ (cách cù lao Long Phú Thuận – Hồng Ngự hơn 150 km về phía Đông).' },
        { label: 'Phương án học thực tế tại Hồng Ngự – Cao Lãnh', value: 'Với cư dân cù lao Hồng Ngự, đi phà/cầu sang trung tâm phường Hồng Ngự hoặc xuôi xuống TP. Cao Lãnh (~40–50 km, nơi có TT Thanh Thiếu Nhi và Sunny Cao Lãnh) gần hơn nhiều so với Gò Công.' },
        { label: 'An toàn vùng đầu nguồn mùa nước nổi', value: 'Tuyệt đối chú trọng dạy trẻ kỹ năng bơi đứng nước và mặc áo phao đúng quy chuẩn khi qua phà sông Tiền.' },
      ],
    },
    en: {
      advice:
        'Long Phu Thuan Commune (56.6 sq km uniting Long Thuan and Phu Thuan A–B on the upper Mekong islands) carries a province-wide name match to Anh Duong Go Công Pool (~150 km east).',
      notes: [
        { label: 'Island geography note', value: 'Anh Duong sits 150+ km southeast in former Go Cong’s Long Thuan sector; treat it as a distant catalog match only.' },
        { label: 'Closer upstream choices', value: 'Check seasonal pools in nearby Hong Ngu or commute south ~45 km to Cao Lanh (Youth Center / Sunny Pool) rather than traveling east to Go Cong.' },
        { label: 'Flood-basin safety', value: 'High Mekong floodwaters make survival floating and ferry life-jacket habits essential.' },
      ],
    },
  },
  'hoc-boi-dong-thap/long-thuan': {
    vi: {
      advice:
        'Phường Long Thuận (hợp nhất Phường 2 – TP. Gò Công và Long Thuận, 8.3 km²) sở hữu ngay trong phường điểm bơi dịch vụ bình dân là Hồ bơi Ánh Dương Gò Công tại Số 1255 Mạc Văn Thành (ĐT871).',
      notes: [
        { label: 'Bể ngay trục ĐT871 đi Vàm Láng', value: 'Hồ bơi Ánh Dương phục vụ bơi giải nhiệt và tập cơ bản cho người dân Gò Công – Gò Công Đông; giá vé tham khảo 10.000–20.000đ/lượt.' },
        { label: 'Phân khu nông – sâu rõ ràng', value: 'Phù hợp trẻ nhỏ làm quen nước và thanh thiếu niên rèn sức khỏe mùa hè.' },
        { label: 'Chú ý gió biển Gò Công', value: 'Đường ĐT871 chiều nhiều gió; mang thêm khăn lau khô cho bé khi lên khỏi hồ.' },
      ],
    },
    en: {
      advice:
        'Long Thuan Ward (8.3 sq km uniting former Go Cong Ward 2 and Long Thuan) directly hosts Anh Duong Go Cong Pool at 1255 Mac Van Thanh (DT871).',
      notes: [
        { label: 'Budget local hub', value: 'Along DT871 toward Vam Lang, Anh Duong offers separate shallow/deep zones (reference tickets 10,000–20,000 VND).' },
        { label: 'Youth friendly', value: 'Accessible everyday swim training for Go Cong and Go Cong Dong families.' },
        { label: 'Coastal wind', value: 'Bring a warm towel for breezy afternoons along DT871.' },
      ],
    },
  },
  'hoc-boi-dong-thap/my-ngai': {
    vi: {
      advice:
        'Phường Mỹ Ngãi (hợp nhất Mỹ Ngãi, Mỹ Tân – Cao Lãnh, Tân Nghĩa, 49.05 km²) sở hữu ngay tại địa bàn khu Mỹ Tân là Hồ bơi Khu Du Lịch Sinh Thái Sunny Cao Lãnh tại Số 363 đường Ông Thợ.',
      notes: [
        { label: 'Hồ bơi ngay khu Mỹ Tân', value: 'Sunny Cao Lãnh (363 Ông Thợ) kết hợp hồ bơi trẻ em, máng trượt và cảnh quan miệt vườn thoáng mát.' },
        { label: 'Tùy chọn học kỹ thuật trung tâm', value: 'Nếu muốn cho bé tập bơi cơ bản theo lớp chuyên trách bài bản hơn, chạy qua cầu Cao Lãnh hoặc trục Điện Biên Phủ vào Hồ bơi TT Thanh Thiếu Nhi tỉnh Đồng Tháp (38 Điện Biên Phủ) chỉ mất 10 phút.' },
        { label: 'An toàn sông Tiền', value: 'Phường nằm cặp sông Tiền và kinh rạch lớn; khuyến khích trẻ học bơi từ sớm.' },
      ],
    },
    en: {
      advice:
        'My Ngai Ward (49.05 sq km uniting My Ngai, My Tan, and Tan Nghia) directly hosts Sunny Cao Lanh Eco Pool at 363 Ong Tho Street (former My Tan).',
      notes: [
        { label: 'In-ward eco pool', value: 'Sunny Cao Lanh features a kids’ pool and shaded orchard surroundings right off Ong Tho.' },
        { label: 'Structured alternative', value: 'For structured technique classes, Provincial Youth Activity Center Pool (38 Dien Bien Phu) is 10 minutes across downtown Cao Lanh.' },
        { label: 'Mekong riverfront caution', value: 'Encourage early swim safety around Tiền River banks and canals.' },
      ],
    },
  },
  'hoc-boi-dong-thap/my-phuoc-tay': {
    vi: {
      advice:
        'Phường Mỹ Phước Tây (hợp nhất Phường 1, Phường 3 – TX Cai Lậy, Mỹ Hạnh Trung, Mỹ Phước Tây) nằm tại trục trung tâm Cai Lậy; danh mục tỉnh hiện đối chiếu các điểm trùng tên Phường 1 tại Cao Lãnh (KS Cao Lãnh) và Mỹ Tho (THPT Nguyễn Đình Chiểu).',
      notes: [
        { label: 'Khoảng cách tới Mỹ Tho và Cao Lãnh', value: 'Từ Mỹ Phước Tây – Cai Lậy chạy xuôi Quốc lộ 1A về Mỹ Tho (THPT Nguyễn Đình Chiểu) mất khoảng 35 phút; lên Cao Lãnh khoảng 65 km.' },
        { label: 'Gợi ý học hàng ngày gần hơn', value: 'Với nhu cầu đưa đón trong tuần, phụ huynh nên ưu tiên hỏi thêm các hồ bơi trường học hoặc dịch vụ ngay khu vực Cai Lậy hoặc Châu Thành (~15 km như Hồ bơi Vĩnh Kim) cho đỡ vất vả.' },
        { label: 'Lưu ý nút giao Quốc lộ 1A – tuyến tránh', value: 'Xe tải liên tỉnh trên QL1A chạy nhanh; tuân thủ an toàn giao thông khi qua đường.' },
      ],
    },
    en: {
      advice:
        'My Phuoc Tay Ward (uniting former Cai Lay Wards 1 & 3, My Hanh Trung, and My Phuoc Tay) carries Ward-1 name matches to Cao Lanh and My Tho pools.',
      notes: [
        { label: 'Route perspective', value: 'My Tho (Nguyen Dinh Chieu HS) sits ~35 minutes east along QL1A, while Cao Lanh is 65 km west.' },
        { label: 'Closer daily routes', value: 'For regular weekday youth classes, check closer pools in Cai Lay or head ~15 km east to Vinh Kim Pool.' },
        { label: 'Highway safety', value: 'Watch fast QL1A bypass freight around Cai Lay junctions.' },
      ],
    },
  },
  'hoc-boi-dong-thap/my-thien': {
    vi: {
      advice:
        'Xã Mỹ Thiện (hợp nhất Mỹ Tân – Cái Bè, Mỹ Trung, Thiện Trung, 62.6 km²) thuộc vùng Cái Bè mở rộng; danh mục tỉnh liên kết theo tên Mỹ Tân tới Hồ bơi KDL Sinh Thái Sunny Cao Lãnh (363 Ông Thợ, Mỹ Tân, Cao Lãnh).',
      notes: [
        { label: 'Phân biệt Mỹ Tân Cái Bè & Cao Lãnh', value: 'Sunny Cao Lãnh nằm ở xã Mỹ Tân thuộc TP. Cao Lãnh cũ (cách vùng Mỹ Tân – Cái Bè khoảng 45 km về phía Tây Bắc).' },
        { label: 'Phương án học gần cho cư dân Cái Bè', value: 'Nếu học bơi đều đặn cho học sinh hàng tuần, gia đình quanh Mỹ Thiện có thể xem các bể quanh trung tâm Cái Bè cũ hoặc xuôi sang Vĩnh Long (~20 km qua cầu Mỹ Thuận) sẽ gần hơn lên Cao Lãnh.' },
        { label: 'An toàn kênh rạch mùa lũ', value: 'Vùng đồng bằng Tháp Mười nhiều kênh rạch sâu; trang bị kỹ năng tự nổi cho trẻ từ nhỏ.' },
      ],
    },
    en: {
      advice:
        'My Thien Commune (62.6 sq km uniting My Tan in former Cai Be, My Trung, and Thien Trung) carries a name-matched link to Sunny Cao Lanh Pool (in Cao Lanh’s My Tan).',
      notes: [
        { label: 'My Tan distinction', value: 'Sunny Cao Lanh sits ~45 km northwest in Cao Lanh; note the shared commune name.' },
        { label: 'Closer regional hub', value: 'For frequent weekly drop-offs, pools around Cai Be Town or ~20 km south across My Thuan Bridge into Vinh Long are closer.' },
        { label: 'Canal-country prep', value: 'Prioritize calm survival floating around Dong Thap Muoi waterways.' },
      ],
    },
  },
  'hoc-boi-dong-thap/tan-phuoc-3': {
    vi: {
      advice:
        'Xã Tân Phước 3 (hợp nhất Phước Lập, Tân Lập 1, Tân Lập 2, 80.2 km²) thuộc vùng phèn Đồng Tháp Mười gần KCN Long Giang; danh mục tỉnh tham chiếu các cơ sở ở Phường 1 Mỹ Tho (THPT Nguyễn Đình Chiểu) và Cao Lãnh.',
      notes: [
        { label: 'Hướng gần nhất về Mỹ Tho', value: 'Từ Tân Phước 3 chạy theo Đường tỉnh 867 / Quốc lộ 1A về cụm hồ bơi trung tâm Mỹ Tho (THPT Nguyễn Đình Chiểu, Hồ bơi TP. Mỹ Tho hoặc Hồ bơi Tỉnh Tiền Giang) mất khoảng 25–30 phút.' },
        { label: 'Kiểm tra lịch mở cửa trường học', value: 'Hồ bơi THPT Nguyễn Đình Chiểu thường nhận phổ cập cộng đồng vào khung hè và ngoài giờ học chính khóa; nên hỏi trước.' },
        { label: 'Đặc thù kênh thủy lợi Tân Phước', value: 'Địa bàn nhiều kênh rạch dọc vùng trũng; dạy trẻ kỹ năng bơi ếch dài hơi rất cần thiết.' },
      ],
    },
    en: {
      advice:
        'Tan Phuoc 3 Commune (80.2 sq km uniting Phuoc Lap, Tan Lap 1, and Tan Lap 2 near Long Giang IP) connects southeast to My Tho’s central Ward 1 and Ward 4–6 pools.',
      notes: [
        { label: 'Direct My Tho route', value: 'Expect a 25–30 minute ride down DT867 and QL1A into central My Tho pools (Nguyen Dinh Chieu HS or My Tho City Pool).' },
        { label: 'Check school schedule', value: 'Verify summer and after-school public opening hours at Nguyen Dinh Chieu High School beforehand.' },
        { label: 'Lowland canals', value: 'Teach strong breaststroke stamina across canal-crossed rural neighborhoods.' },
      ],
    },
  },
  'hoc-boi-dong-thap/thoi-son': {
    vi: {
      advice:
        'Phường Thới Sơn (hợp nhất Phường 6 – Mỹ Tho và xã cù lao Thới Sơn, 49.36 km²) sở hữu trực tiếp ngay trung tâm phường là Hồ bơi Tỉnh Tiền Giang tại Số 1 đường Phan Lương Trực (Phường 6 cũ).',
      notes: [
        { label: 'Bể quy mô lớn ngay Phường 6', value: 'Hồ bơi Tỉnh Tiền Giang (Số 1 Phan Lương Trực) tách riêng khu tập cho người mới và làn thi đấu, rất thuận tiện cho cả người lớn lẫn trẻ nhỏ.' },
        { label: 'Học viên từ cù lao Thới Sơn', value: 'Cư dân sinh sống trên cù lao Thới Sơn qua cầu Rạch Miễu hoặc bến đò sang trung tâm Phường 6 rất gần (5–10 phút).' },
        { label: 'An toàn sông Tiền quanh cù lao', value: 'Cuộc sống gắn liền với đò ngang và sông nước mênh mông; bắt buộc trang bị áo phao và học bơi sớm cho trẻ em trên cù lao.' },
      ],
    },
    en: {
      advice:
        'Thoi Son Ward (49.36 sq km uniting former My Tho Ward 6 and Thoi Son River Island) directly hosts Tien Giang Provincial Pool at 1 Phan Luong Truc.',
      notes: [
        { label: 'Flagship multi-zone pool', value: '1 Phan Luong Truc separates beginner learning pools from competition lanes cleanly.' },
        { label: 'Island commute', value: 'Residents from Thoi Son Island cross Rach Mieu Bridge in 5–10 minutes right into former Ward 6.' },
        { label: 'Mekong island priority', value: 'Constant exposure to wide river channels makes early swim safety and life-jacket discipline non-negotiable.' },
      ],
    },
  },
  'hoc-boi-dong-thap/vinh-kim': {
    vi: {
      advice:
        'Xã Vĩnh Kim (hợp nhất Phú Phong, Bàn Long, Vĩnh Kim, 25.6 km²) là nơi đặt trực tiếp Hồ bơi Vĩnh Kim (Hồ bơi Đông Hòa) tại Ấp Đông Hòa, rất thuận tiện cho cả vùng miệt vườn Châu Thành cũ.',
      notes: [
        { label: 'Hồ ngay tại xã Vĩnh Kim', value: 'Hồ bơi Vĩnh Kim đáp ứng kịp thời nhu cầu học bơi cho học sinh Phú Phong, Bàn Long, Vĩnh Kim mà không cần ra QL1A.' },
        { label: 'An toàn rạch Gầm – sông Tiền', value: 'Vùng nhiều kinh rạch miệt vườn và sát nhánh sông Tiền; ưu tiên phổ cập bơi ếch và đứng nước trước kỳ nghỉ hè.' },
        { label: 'Chú ý giờ chợ Vĩnh Kim', value: 'Trục đường qua chợ đầu mối trái cây Vĩnh Kim buổi sáng đông xe chở hàng; đưa trẻ đi tập chú ý lề đường.' },
      ],
    },
    en: {
      advice:
        'Vinh Kim Commune (25.6 sq km uniting Phu Phong, Ban Long, and Vinh Kim) directly hosts Vinh Kim (Dong Hoa) Pool in Dong Hoa Hamlet.',
      notes: [
        { label: 'In-commune convenience', value: 'Serves Phu Phong, Ban Long, and Vinh Kim youth without traveling out to Highway 1A.' },
        { label: 'Orchard-river safety', value: 'Complete basic breaststroke and treading-water courses before summer around local Tien River creeks.' },
        { label: 'Market hours', value: 'Stay cautious around busy morning wholesale fruit trucks near Vinh Kim Market.' },
      ],
    },
  },
  'hoc-boi-an-giang/binh-duc': {
    vi: {
      advice:
        'Phường Bình Đức (hợp nhất Bình Khánh, Bình Đức, Mỹ Khánh, 28.23 km²) nằm ngay tại TP. Long Xuyên cũ với cơ sở công lập trọng tâm là Hồ bơi Thành phố Long Xuyên trên đường Âu Cơ (Bình Khánh cũ).',
      notes: [
        { label: 'Bể ngay trục Âu Cơ', value: 'Hồ bơi Thành phố Long Xuyên có cả hồ lớn nhiều làn và hồ nhỏ nông cho trẻ em, rất gần khu Bình Đức và Bình Khánh.' },
        { label: 'Lựa chọn CLB gần bên', value: 'Học viên muốn theo lớp kèm kỹ thuật bài bản có thể đi thêm vài phút vào trung tâm Mỹ Bình tới Hồ bơi Yết Kiêu Long Xuyên (88 Nguyễn Xí).' },
        { label: 'An toàn sông Hậu', value: 'Dải dân cư dọc bờ Tây sông Hậu và rạch Long Xuyên cần trang bị sớm kỹ năng bơi sinh tồn cho học sinh.' },
      ],
    },
    en: {
      advice:
        'Binh Duc Ward (28.23 sq km uniting Binh Khanh, Binh Duc, and My Khanh) in Long Xuyen directly hosts Long Xuyen City Pool on Au Co Street (former Binh Khanh).',
      notes: [
        { label: 'In-ward civic hub', value: 'Long Xuyen City Pool separates multi-lane lap swimming from a shallow kids’ training pool.' },
        { label: 'Technique club nearby', value: 'Yet Kieu Long Xuyen Club (88 Nguyen Xi, My Binh) is minutes away for structured coaching.' },
        { label: 'Hau River safety', value: 'Early anti-drowning courses protect youth growing up along the Hau Riverfront.' },
      ],
    },
  },
  'hoc-boi-an-giang/binh-hoa': {
    vi: {
      advice:
        'Xã Bình Hòa (hợp nhất Bình Thạnh, An Hòa, Bình Hòa – Châu Thành, 48.63 km²) thuộc khu vực An Giang mới; danh mục tỉnh hiện đối chiếu theo tên phường An Hòa tới cụm hồ bơi tại Rạch Giá (Phú Cường Park, Khách sạn Sài Gòn Rạch Giá).',
      notes: [
        { label: 'Phân biệt An Hòa Châu Thành & Rạch Giá', value: 'Cụm Phú Cường Park và Sài Gòn Rạch Giá nằm ở phường An Hòa tại TP. Rạch Giá cũ (cách Bình Hòa – Châu Thành An Giang hơn 75 km).' },
        { label: 'Điểm học gần ngay sát bên (15 phút)', value: 'Thực tế từ Bình Hòa – KCN Bình Hòa chạy xuôi Quốc lộ 91 khoảng 15 phút là vào ngay trung tâm TP. Long Xuyên cũ (Hồ bơi Thành phố Long Xuyên trên đường Âu Cơ và Yết Kiêu Long Xuyên).' },
        { label: 'An toàn kênh Xáng Múc & sông Hậu', value: 'Vùng đồng bằng ngập lũ theo mùa cần ưu tiên cho trẻ em tập bơi càng sớm càng tốt.' },
      ],
    },
    en: {
      advice:
        'Binh Hoa Commune (48.63 sq km uniting Binh Thanh, An Hoa, and Binh Hoa in former Chau Thanh) carries a name-matched listing to Rach Gia’s An Hoa pools, while Long Xuyen lies just 15 minutes south.',
      notes: [
        { label: 'An Hoa name distinction', value: 'Phu Cuong Park and Saigon Rach Gia lie 75+ km southwest in Rach Gia’s An Hoa Ward.' },
        { label: '15-minute Long Xuyen hub', value: 'For weekday training, head 15 minutes southeast down Highway 91 to Long Xuyen City Pool (Au Co) or Yet Kieu Club.' },
        { label: 'Flood-season readiness', value: 'Annual Mekong high-water seasons make early child swim-safety lessons indispensable.' },
      ],
    },
  },
  'hoc-boi-an-giang/chau-phu': {
    vi: {
      advice:
        'Xã Châu Phú (hợp nhất thị trấn Cái Dầu, Bình Long, Bình Phú, 80.11 km²) dọc Quốc lộ 91 kết nối về trung tâm TP. Long Xuyên cũ với điểm đào tạo lâu năm là Hồ bơi Yết Kiêu Long Xuyên (88 Nguyễn Xí, Mỹ Bình).',
      notes: [
        { label: 'Di chuyển theo QL91 về Long Xuyên', value: 'Từ Cái Dầu – Châu Phú xuôi Quốc lộ 91 về Hồ bơi Thành phố Long Xuyên (Âu Cơ) hoặc Yết Kiêu (Nguyễn Xí) mất khoảng 30–35 phút.' },
        { label: 'Lớp bài bản tại Yết Kiêu', value: 'Yết Kiêu Long Xuyên phù hợp gom lịch cuối tuần cho học sinh từ Châu Phú lên học kỹ thuật chuẩn.' },
        { label: 'An toàn vùng đầu nguồn', value: 'Địa bàn nhiều kênh đào thoát lũ như kênh Vĩnh An – sông Hậu; trẻ em cần biết thả nổi trước mùa nước nổi tháng 8–10.' },
      ],
    },
    en: {
      advice:
        'Chau Phu Commune (80.11 sq km uniting former Cai Dau Town, Binh Long, and Binh Phu) links southeast along Highway 91 toward Long Xuyen’s Yet Kieu Pool (88 Nguyen Xi).',
      notes: [
        { label: 'QL91 commute', value: 'Allow 30–35 minutes southeast along Highway 91 into Long Xuyen for Yet Kieu or Au Co City Pool.' },
        { label: 'Weekend blocks', value: 'Yet Kieu’s structured progression works smoothly for weekend family schedules.' },
        { label: 'Floodwater prep', value: 'Prioritize calm floating skills before August–October high-water season.' },
      ],
    },
  },
  'hoc-boi-can-tho/long-tuyen': {
    vi: {
      advice:
        'Phường Long Tuyền (hợp nhất Long Hòa và Long Tuyền – Bình Thủy cũ, 28.48 km²) sở hữu ngay tại địa bàn Hồ bơi Rạch Súc trên Quốc lộ 91B (khu Long Hòa cũ).',
      notes: [
        { label: 'Hồ ngay trục QL91B', value: 'Hồ bơi Rạch Súc rất gần cho học sinh và sinh viên khu vực Long Hòa – Long Tuyền – Nguyễn Văn Cừ nối dài.' },
        { label: 'Lưu ý xe tải Quốc lộ 91B', value: 'Đại lộ Võ Văn Kiệt / QL91B xe cộ di chuyển nhanh; chú ý quan sát khi rẽ vào cổng hồ bơi.' },
        { label: 'An toàn rạch Bình Thủy', value: 'Phường nhiều vườn cây ăn trái đan xen kênh rạch nhỏ; khuyến khích trẻ học bơi từ tiểu học.' },
      ],
    },
    en: {
      advice:
        'Long Tuyen Ward (28.48 sq km uniting Long Hoa and Long Tuyen in former Binh Thuy) directly hosts Rach Suc Pool along National Highway 91B.',
      notes: [
        { label: 'In-ward QL91B venue', value: 'Rach Suc Pool sits minutes from former Long Hoa and extended Nguyen Van Cu neighborhoods.' },
        { label: 'Highway access', value: 'Watch fast-moving boulevard traffic when turning in from QL91B.' },
        { label: 'Canal awareness', value: 'Orchard creeks around Binh Thuy make primary-school swim lessons very valuable.' },
      ],
    },
  },
  'hoc-boi-can-tho/o-mon': {
    vi: {
      advice:
        'Phường Ô Môn (hợp nhất Châu Văn Liêm, Thới Hòa, Thới An, Thới Thạnh, 54.69 km²) có sẵn ngay cơ sở công lập trung tâm là Hồ bơi Trung tâm Văn hóa Thể thao Ô Môn trên đường 26 Tháng 3.',
      notes: [
        { label: 'Bể ngay đường 26 Tháng 3', value: 'Trung tâm VHTT Ô Môn thuận tiện đi lại cho học sinh quanh Châu Văn Liêm, Thới Hòa và các phường lân cận.' },
        { label: 'Mùa hè nắng gắt', value: 'Nên ưu tiên ca sáng sớm 06:00–08:00 hoặc sau 16:00 để học sinh tập thoải mái dưới hồ ngoài trời.' },
        { label: 'Phòng đuối nước sông Ô Môn – Hậu', value: 'Khu vực có sông Ô Môn và nhiều rạch lớn; tập trung kỹ năng bơi ếch và đứng nước bền.' },
      ],
    },
    en: {
      advice:
        'O Mon Ward (54.69 sq km uniting Chau Van Liem, Thoi Hoa, Thoi An, and Thoi Thanh) directly hosts O Mon Culture & Sports Center Pool on 26 Thang 3 Street.',
      notes: [
        { label: 'In-ward center', value: 'Serves Chau Van Liem and Thoi Hoa students cleanly without heading into Ninh Kieu.' },
        { label: 'Beat peak glare', value: 'Book 06:00–08:00 mornings or post-16:00 sessions for outdoor comfort.' },
        { label: 'Delta river safety', value: 'Build strong breaststroke and treading endurance beside the O Mon and Hau rivers.' },
      ],
    },
  },
  'hoc-boi-can-tho/phong-dien': {
    vi: {
      advice:
        'Phường Phong Điền (hợp nhất thị trấn Phong Điền, Tân Thới, Giai Xuân, 45.58 km²) nằm trên trục Lộ Vòng Cung du lịch sinh thái, sở hữu ngay Hồ bơi Làng Du Lịch Sinh Thái Mỹ Khánh tại Số 335 Lộ Vòng Cung.',
      notes: [
        { label: 'Hồ bơi trong KDL Mỹ Khánh', value: 'Nằm tại 335 Lộ Vòng Cung, thuận tiện kết hợp cho gia đình cuối tuần từ cả Phong Điền lẫn An Bình – Ninh Kiều.' },
        { label: 'Xác nhận vé hồ bơi riêng', value: 'Kiểm tra trước cổng KDL Mỹ Khánh mức phí vào cổng khu du lịch và vé bơi tách riêng nếu chỉ đưa trẻ vào tập.' },
        { label: 'An toàn sông Cần Thơ – Lộ Vòng Cung', value: 'Hệ thống rạch Phong Điền nước chảy theo con nước lớn ròng; nhắc trẻ không tắm sông tự phát.' },
      ],
    },
    en: {
      advice:
        'Phong Dien Ward (45.58 sq km uniting former Phong Dien Town, Tan Thoi, and Giai Xuan) directly hosts My Khanh Eco-Tourism Village Pool at 335 Lo Vong Cung.',
      notes: [
        { label: 'Lo Vong Cung hub', value: 'Located at 335 Lo Vong Cung, convenient for both Phong Dien and Ninh Kieu families.' },
        { label: 'Ticket check', value: 'Verify whether pool access requires general park admission at the My Khanh ticket gate.' },
        { label: 'Tidal creek caution', value: 'Strong tidal flows along Phong Dien creeks reinforce pool-only swimming discipline.' },
      ],
    },
  },
  'hoc-boi-can-tho/soc-trang': {
    vi: {
      advice:
        'Phường Sóc Trăng (hợp nhất Phường 5, 6, 7, 8 – TP. Sóc Trăng cũ, 41.67 km²) thuộc Cần Thơ mở rộng; danh mục cấp thành phố hiện tham chiếu Hồ bơi Bông Sen Vị Thanh (60 Trần Hưng Đạo, P.5 cũ, Vị Tân) theo mã Phường 5.',
      notes: [
        { label: 'Lưu ý trùng tên Phường 5', value: 'Hồ bơi Bông Sen Vị Thanh nằm ở khu Phường 5 Vị Thanh cũ (cách trung tâm Sóc Trăng khoảng 55 km theo QL61B).' },
        { label: 'Điểm học ngay tại khu vực Sóc Trăng', value: 'Ngay trên địa bàn Sóc Trăng (khu Phường 6 cũ), cư dân có sẵn Hồ bơi Nhà Thiếu Nhi Tỉnh Sóc Trăng (12 Hùng Vương) và Hồ bơi TANK CLUB Sóc Trăng (đường Nguyễn Chí Thanh) chỉ cách 5–10 phút!' },
        { label: 'Đăng ký lớp hè sớm', value: 'Nhà Thiếu Nhi (12 Hùng Vương) có hồ chính và hồ vầy mái che mát rất hút học sinh mỗi dịp hè.' },
      ],
    },
    en: {
      advice:
        'Soc Trang Ward (41.67 sq km uniting former Soc Trang Wards 5–8) carries a Ward-5 name match to Bong Sen Vi Thanh Pool, while two major Soc Trang pools sit just minutes away.',
      notes: [
        { label: 'Name clarification', value: 'Bong Sen Vi Thanh sits 55 km west in Vi Tan; skip the drive for local training.' },
        { label: 'Right inside Soc Trang', value: 'Soc Trang Youth House Pool (12 Hung Vuong) and TANK CLUB (Nguyen Chi Thanh) in neighboring former Ward 6 sit just 5–10 minutes away.' },
        { label: 'Early summer sign-up', value: 'The Youth House shaded pool fills fast for anti-drowning cohorts.' },
      ],
    },
  },
  'hoc-boi-can-tho/thot-not': {
    vi: {
      advice:
        'Phường Thốt Nốt (hợp nhất Thuận An, Thới Thuận và phần Thốt Nốt, 23.61 km²) có sẵn ngay điểm bơi trung tâm là Hồ bơi Trung tâm Thể thao Thốt Nốt trên đường Nguyễn Thái Học.',
      notes: [
        { label: 'Bể ngay trục Nguyễn Thái Học', value: 'Trung tâm Thể thao Thốt Nốt thuận tiện cho học sinh và gia đình từ Thới Thuận, Thuận An đến tập luyện hàng ngày.' },
        { label: 'Phòng đuối nước vùng sông Hậu', value: 'Thốt Nốt nằm sát sông Hậu và cù lao Tân Lộc; rất cần dạy trẻ biết nổi ngửa và bơi ếch chuẩn trước mùa nước lên.' },
        { label: 'Nắng miền Tây buổi trưa', value: 'Nên đi bơi vào ca sáng 06:00–08:00 hoặc sau 16:30 để trẻ thoải mái hơn.' },
      ],
    },
    en: {
      advice:
        'Thot Not Ward (23.61 sq km uniting Thuan An, Thoi Thuan, and former Thot Not) directly hosts Thot Not Sports Center Pool on Nguyen Thai Hoc Street.',
      notes: [
        { label: 'In-ward center', value: 'Nguyen Thai Hoc Street gives Thoi Thuan and Thuan An families close daily pool access.' },
        { label: 'Hau River safety', value: 'Proximity to the Hau River and Tan Loc Island makes early survival floating critical for local youth.' },
        { label: 'Heat tip', value: 'Target 06:00–08:00 mornings or post-16:30 afternoon classes.' },
      ],
    },
  },
  'hoc-boi-can-tho/thuan-hung': {
    vi: {
      advice:
        'Phường Thuận Hưng (hợp nhất Trung Kiên, Thuận Hưng, Thốt Nốt, 31.13 km²) tiếp giáp ngay trung tâm Thốt Nốt cũ, sử dụng trực tiếp Hồ bơi Trung tâm Thể thao Thốt Nốt trên đường Nguyễn Thái Học.',
      notes: [
        { label: 'Di chuyển vài phút sang Nguyễn Thái Học', value: 'Từ Trung Kiên hoặc Thuận Hưng chạy dọc Quốc lộ 91 lên Hồ bơi Trung tâm Thể thao Thốt Nốt chỉ mất 5–10 phút.' },
        { label: 'Cẩn thận Quốc lộ 91', value: 'Đường Quốc lộ 91 nhiều xe tải liên tỉnh hướng Long Xuyên – Cần Thơ; giữ khoảng cách an toàn khi đưa trẻ đi học.' },
        { label: 'Phổ cập bơi hè', value: 'Đăng ký khóa hè sớm để chọn ca sáng sớm mát mẻ cho học sinh.' },
      ],
    },
    en: {
      advice:
        'Thuan Hung Ward (31.13 sq km uniting Trung Kien, Thuan Hung, and part of Thot Not) borders Thot Not Sports Center Pool on Nguyen Thai Hoc Street.',
      notes: [
        { label: '5–10 min ride', value: 'Quick northern access along Highway 91 from Trung Kien directly to Nguyen Thai Hoc.' },
        { label: 'QL91 vigilance', value: 'Watch inter-provincial truck flow along Highway 91 during afternoon drop-offs.' },
        { label: 'Summer intake', value: 'Book early morning slots ahead of the summer school rush.' },
      ],
    },
  },
  'hoc-boi-can-tho/vi-tan': {
    vi: {
      advice:
        'Phường Vị Tân (hợp nhất Phường IV, Phường V – Vị Thanh và xã Vị Tân, 37.07 km²) là nơi đặt trực tiếp Hồ bơi Bông Sen Vị Thanh tại Số 60 Trần Hưng Đạo (Phường 5 cũ).',
      notes: [
        { label: 'Bể ngay khu Trần Hưng Đạo', value: 'Hồ bơi Bông Sen Vị Thanh nằm ngay bên dòng kênh xáng Xà No, tiện đi lại cho cả khu vực Phường IV, V và xã Vị Tân.' },
        { label: 'An toàn kênh Xà No', value: 'Kênh xáng Xà No rộng và nhiều tàu ghe qua lại; nhắc trẻ luôn tập bơi trong hồ có nhân viên cứu hộ.' },
        { label: 'Khung giờ tập hè', value: 'Ưu tiên ca sáng sớm hoặc cuối chiều sau 16:30 để tránh nắng miền Tây.' },
      ],
    },
    en: {
      advice:
        'Vi Tan Ward (37.07 sq km uniting former Vi Thanh Wards IV, V, and Vi Tan) directly hosts Bong Sen Vi Thanh Pool at 60 Tran Hung Dao.',
      notes: [
        { label: 'In-ward location', value: 'Situated at 60 Tran Hung Dao beside the Xa No Canal, minutes from former Wards IV and V.' },
        { label: 'Canal-side safety', value: 'Busy boat traffic along the Xa No Canal reinforces pool-only swim rules for children.' },
        { label: 'Optimal hours', value: 'Morning or post-16:30 afternoon sessions dodge harsh midday sun.' },
      ],
    },
  },
  'hoc-boi-can-tho/vi-thanh': {
    vi: {
      advice:
        'Phường Vị Thanh (hợp nhất Phường I, Phường III, Phường VII, 22.11 km²) nằm đối diện bên kia trung tâm Vị Thanh, đi qua cầu là tới ngay Hồ bơi Bông Sen Vị Thanh tại 60 Trần Hưng Đạo (Vị Tân).',
      notes: [
        { label: 'Di chuyển qua đường Trần Hưng Đạo', value: 'Từ Phường I và Phường III chạy dọc trục nội thị sang 60 Trần Hưng Đạo chỉ mất 5 phút.' },
        { label: 'Lớp kèm & bơi tự do', value: 'Hỏi trước lịch lớp dạy bơi hè cho thiếu nhi để lựa chọn khung giờ thoáng cho trẻ mới tập.' },
        { label: 'Vật dụng cần mang', value: 'Đem kính bơi vừa mắt, mũ bơi và nước uống riêng.' },
      ],
    },
    en: {
      advice:
        'Vi Thanh Ward (22.11 sq km uniting former Wards I, III, and VII) lies across the canal bridges, just five minutes from Bong Sen Vi Thanh Pool (60 Tran Hung Dao).',
      notes: [
        { label: '5-minute access', value: 'Straight urban ride from former Wards I and III over to 60 Tran Hung Dao.' },
        { label: 'Beginner scheduling', value: 'Check summer class schedules upfront to find quieter beginner lanes.' },
        { label: 'Essentials', value: 'Pack comfortable goggles, a swim cap, and hydration.' },
      ],
    },
  },
  'hoc-boi-can-tho/vi-thanh-1': {
    vi: {
      advice:
        'Xã Vị Thanh 1 (hợp nhất Vị Đông, Vị Bình, Vị Thanh, 71.12 km²) thuộc khu vực Vị Thủy mở rộng, kết nối theo Quốc lộ 61C / Quốc lộ 61 về trung tâm tới Hồ bơi Bông Sen Vị Thanh (60 Trần Hưng Đạo, Vị Tân).',
      notes: [
        { label: 'Đường QL61 về Vị Tân', value: 'Từ khu Vị Thanh – Vị Đông chạy về 60 Trần Hưng Đạo mất khoảng 15–20 phút qua tuyến đường bằng phẳng.' },
        { label: 'Phòng đuối nước vùng rạch Vị Thủy', value: 'Địa bàn nông thôn rộng 71 km² nhiều kinh thủy lợi; ưu tiên hoàn tất khóa bơi ếch và đứng nước cho học sinh tiểu học.' },
        { label: 'Gom lịch cuối tuần', value: 'Gia đình ở xa trung tâm có thể sắp xếp 2 buổi cuối tuần liên tiếp để trẻ giữ nhịp tập.' },
      ],
    },
    en: {
      advice:
        'Vi Thanh 1 Commune (71.12 sq km uniting Vi Dong, Vi Binh, and Vi Thanh) links smoothly along Highway 61 toward Bong Sen Vi Thanh Pool (60 Tran Hung Dao).',
      notes: [
        { label: '15–20 min QL61 trip', value: 'Smooth provincial highway commute from former Vi Dong and Vi Thanh.' },
        { label: 'Rural canal safety', value: 'Broad irrigation networks make early elementary swim-safety courses vital.' },
        { label: 'Consistent rhythm', value: 'Back-to-back weekend sessions help rural families keep training steady.' },
      ],
    },
  },
  'hoc-boi-ca-mau/gia-rai': {
    vi: {
      advice:
        'Phường Giá Rai (hợp nhất Phường 1 – TX Giá Rai, Hộ Phòng, Phong Thạnh, Phong Thạnh A, 11.76 km²) nằm trên Quốc lộ 1A giữa Cà Mau và Bạc Liêu; danh mục tỉnh hiện tham chiếu hai bể tại trung tâm tỉnh lỵ là Hồ bơi Thanh Thế – Nhà Thiếu Nhi Cà Mau và Hồ bơi Trường Đại Học Bạc Liêu (đều trên đường Lê Duẩn, P.1).',
      notes: [
        { label: 'Hướng gần nhất về Bạc Liêu hoặc Hòa Bình', value: 'Từ Giá Rai – Hộ Phòng chạy theo Quốc lộ 1A khoảng 25–30 phút là tới trung tâm Bạc Liêu cũ (ĐH Bạc Liêu, KS Công Tử Bạc Liêu), và chỉ ~15 phút là tới Hồ bơi Hòa Bình ngay trên QL1A.' },
        { label: 'Lựa chọn về Cà Mau', value: 'Phía Tây hướng về TP. Cà Mau (Thanh Thế – Nhà Thiếu Nhi) mất khoảng 40 phút dọc QL1A.' },
        { label: 'An toàn kênh xáng Bạc Liêu – Cà Mau', value: 'Vùng dọc kênh xáng Bạc Liêu – Cà Mau nước chảy theo triều; rất cần trang bị kỹ năng bơi cơ bản cho học sinh.' },
      ],
    },
    en: {
      advice:
        'Gia Rai Ward (11.76 sq km uniting former Gia Rai Ward 1, Ho Phong, and Phong Thanh) sits along Highway 1A midway between Bac Lieu (University Pool) and Ca Mau (Thanh The Youth Pool).',
      notes: [
        { label: 'Closest QL1A stops', value: 'Hoa Binh Pool sits just ~15 minutes east along QL1A, while central Bac Lieu (Bac Lieu University) is ~25–30 minutes east.' },
        { label: 'Ca Mau option', value: 'Thanh The Youth Pool in downtown Ca Mau lies roughly 40 minutes west along QL1A.' },
        { label: 'Canal-side safety', value: 'Tidal flows along the Bac Lieu – Ca Mau Canal demand solid youth survival swimming.' },
      ],
    },
  },
  'hoc-boi-ca-mau/phan-ngoc-hien': {
    vi: {
      advice:
        'Xã Phan Ngọc Hiển (hợp nhất thị trấn Rạch Gốc, Viên An Đông, Tân Ân, 237.7 km²) thuộc vùng Đất Mũi mở rộng; danh mục tỉnh hiện đối chiếu theo tên đường Phan Ngọc Hiển tới hai bể khách sạn ở trung tâm TP. Cà Mau (Mường Thanh Luxury và Phú Cường).',
      notes: [
        { label: 'Lưu ý khoảng cách từ Rạch Gốc lên TP. Cà Mau', value: 'Hai khách sạn Mường Thanh Luxury và Phú Cường nằm trên đường Phan Ngọc Hiển ở nội thành TP. Cà Mau (cách Rạch Gốc – Đất Mũi khoảng 85–90 km theo đường Hồ Chí Minh / QL1A).' },
        { label: 'Thực tế vùng rừng đước – sông rạch', value: 'Để học bơi hàng tuần cho trẻ em Rạch Gốc – Tân Ân, gia đình cần ưu tiên kiểm tra các lớp phổ cập hè hoặc bể di động tại trung tâm Năm Căn / Rạch Gốc, chỉ dùng bể khách sạn ở Cà Mau khi lên thành phố.' },
        { label: 'An toàn sông nước rừng ngập mặn', value: 'Địa hình chằng chịt sông rạch nước sâu và triều cường mạnh; tuyệt đối rèn cho trẻ mặc áo phao khi đi vỏ lãi, tàu đò và học kỹ năng nổi ngửa.' },
      ],
    },
    en: {
      advice:
        'Phan Ngoc Hien Commune (237.7 sq km uniting former Rach Goc Town, Vien An Dong, and Tan An) carries a name-matched listing to Phan Ngoc Hien Boulevard hotels in downtown Ca Mau.',
      notes: [
        { label: 'Highway distance note', value: 'Muong Thanh Luxury and Phu Cuong sit ~85–90 km north in downtown Ca Mau City—use them during city stays rather than weekly rides.' },
        { label: 'Local mangrove options', value: 'Look for seasonal school portable-pool programs inside Rach Goc or neighboring Nam Can for regular youth training.' },
        { label: 'Tidal channel safety', value: 'Across dense mangrove waterways, insist on boat life jackets and early pool-based back-floating training.' },
      ],
    },
  },
};


