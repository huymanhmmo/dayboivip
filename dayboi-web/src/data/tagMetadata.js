/**
 * Rich editorial metadata for all /the/<tag>/ archive pages.
 * Follows dayboi-content-writer guidelines: direct answer lead, practical HLV insights,
 * curated internal links, and follow-up FAQs with zero generic filler.
 */

const topicDefaults = {
  hubHref: '/huong-dan-hoc-boi/',
  hubLabel: 'Hướng dẫn học bơi bài bản',
};

export const tagMetadata = {
  'lop-hoc-boi': {
    lead: 'Tổng hợp đầy đủ kinh nghiệm chọn lớp học bơi phù hợp theo độ tuổi, mục tiêu và quỹ thời gian tại Swim For Life. Bạn có thể so sánh hình thức kèm riêng 1:1 với lớp nhóm nhỏ, biết cách hỏi rõ học phí, vé vào bể và tiêu chí đánh giá giáo viên trước buổi học đầu.',
    insights: [
      'Trong thực tế giảng dạy của đội ngũ huấn luyện viên Swim For Life, 70% học viên bỏ dở giữa chừng không phải vì thiếu năng khiếu mà do chọn sai mô hình lớp ngay từ đầu: người sợ nước nhưng vào lớp đông 10–15 người, hoặc trẻ nhỏ học bể ngoài trời quá sâu vào giờ cao điểm.',
      'Trước khi đăng ký bất kỳ lớp học bơi nào, bạn nên kiểm tra 4 yếu tố thực tế: độ sâu khu vực tập đứng chân được, quy định tách riêng học phí và vé vào bể, số người tối đa trong một ca với 1 HLV và điều kiện bảo lưu khi ốm hoặc bận công tác.'
    ],
    quickLinks: [
      { label: 'Khóa học bơi 1 kèm 1', href: '/khoa-hoc-boi/1-kem-1/', note: 'Phù hợp người sợ nước hoặc cần chỉnh kỹ thuật nhanh' },
      { label: 'Lớp học bơi cho trẻ em', href: '/khoa-hoc-boi/tre-em/', note: 'Giáo án làm quen nước và sinh tồn theo từng lứa tuổi' },
      { label: 'Bảng giá học bơi tham khảo', href: '/bang-gia/', note: 'Cách tính học phí, vé hồ và các khoản cần hỏi rõ' }
    ],
    faqs: [
      { question: 'Nên chọn lớp học bơi 1 kèm 1 hay lớp nhóm nhỏ?', answer: 'Nếu bạn sợ nước, bận lịch làm việc thất thường hoặc muốn hoàn thiện động tác trong 8–12 buổi, lớp 1 kèm 1 giúp HLV điều chỉnh từng nhịp thở và tư thế ngay lập tức. Lớp nhóm nhỏ 3–5 học viên phù hợp người đã quen nước và muốn tối ưu chi phí.' },
      { question: 'Học phí lớp học bơi có bao gồm vé vào cổng bể bơi chưa?', answer: 'Phần lớn các trung tâm tách riêng học phí giáo viên và vé lượt/vé tháng vào bể của học viên (thường 25.000–100.000đ/lượt tùy bể công lập hay bể bốn mùa). Bạn cần hỏi rõ điều khoản này trước khi đóng tiền.' }
    ]
  },
  'huong-dan-hoc-boi': {
    lead: 'Cụm bài hướng dẫn học bơi từ cơ bản đến nâng cao giúp người mới làm chủ nhịp thở nước, thả nổi cân bằng và phối hợp tay chân đúng cơ học. Mọi lộ trình đều nhấn mạnh nguyên tắc an toàn, khởi động kỹ trên cạn và tiến bộ từng bước dưới nước.',
    insights: [
      'Lỗi phổ biến nhất của người mới tự tìm hiểu học bơi là vội vàng tập động tác tay chân khi chưa biết thở ra bằng mũi dưới nước và giữ thăng bằng thân ngang. Khi đầu ngẩng cao quá mức để lấy hơi, phần hông và chân lập tức chìm xuống tạo lực cản lớn.',
      'Giáo trình chuẩn tại Swim For Life luôn đi qua 3 chặng nền tảng: làm quen áp lực nước và thở bong bóng liên tục, thả nổi sấp – ngửa kết hợp lướt nước, sau đó mới ghép chân và tay theo đúng nhịp.'
    ],
    quickLinks: [
      { label: 'Lộ trình học bơi tổng hợp', href: '/huong-dan-hoc-boi/', note: 'Hệ thống các bước tập từ buổi đầu tiên' },
      { label: 'Kỹ thuật bơi ếch cơ bản', href: '/ky-thuat-boi/hoc-boi-ech/', note: 'Kiểu bơi nền tảng dễ giữ nhịp thở cho người mới' },
      { label: 'Danh bạ địa điểm học bơi', href: '/hoc-boi-o-dau/', note: 'Tra cứu bể bơi gần nhà theo 34 tỉnh/thành' }
    ],
    faqs: [
      { question: 'Người chưa từng xuống nước cần học theo thứ tự nào?', answer: 'Bắt đầu bằng làm quen nước ở mực nước ngang ngực, tập nín thở và thở ra đều bằng mũi dưới nước, tiếp theo là thả nổi sấp và đứng lại an toàn rồi mới học đạp chân ếch hoặc vẫy chân sải.' },
      { question: 'Bao lâu thì người mới có thể tự bơi qua chiều ngang bể 25m?', answer: 'Với lịch tập đều 2–3 buổi/tuần có HLV sửa lỗi trực tiếp, đa số người trưởng thành và trẻ từ 7 tuổi trở lên có thể bơi ổn định quãng 20–25m sau khoảng 8–12 buổi.' }
    ]
  },
  'hoc-boi-nguoi-lon': {
    lead: 'Chuyên mục dành riêng cho người trưởng thành muốn học bơi từ con số 0, người từng bị sặc nước ám ảnh hoặc dân văn phòng cần tập bơi ngoài giờ hành chính. Các bài viết giải quyết rõ tâm lý ngại ngùng, lịch học buổi tối/cuối tuần và cách chọn bể ít đông.',
    insights: [
      'Khác với trẻ em, người lớn thường có độ nổi thấp hơn ở phần chân do khối cơ nặng và thói quen gồng cứng cổ vai khi mất điểm tựa. Một ca học hiệu quả cho người lớn không thúc ép bơi ngay mà tập trung thả lỏng vai, ngửa mặt lấy hơi nhẹ và tự đứng lại từ tư thế nằm sấp.',
      'Với người đi làm, khung giờ từ 18h30–20h30 hoặc sáng sớm 05h30–07h30 tại các bể bốn mùa trong nhà giúp duy trì lịch tập liên tục cả mùa đông mà không phụ thuộc thời tiết.'
    ],
    quickLinks: [
      { label: 'Khóa học bơi người lớn', href: '/khoa-hoc-boi/nguoi-lon/', note: 'Lộ trình cho người mới, người bận rộn và người sợ nước' },
      { label: 'Khóa học cho người sợ nước', href: '/khoa-hoc-boi/nguoi-so-nuoc/', note: 'Phương pháp giải tỏa tâm lý từng bước' },
      { label: 'Lớp học bơi cuối tuần', href: '/cuoi-tuan/', note: 'Kinh nghiệm xếp lịch T7 & CN và chọn ca vắng' }
    ],
    faqs: [
      { question: '30–50 tuổi mới học bơi có muộn và khó nổi không?', answer: 'Hoàn toàn không muộn. Người lớn tiếp thu lý thuyết và điều chỉnh nhịp thở rất nhanh nếu chọn bể nước nông 1,2–1,4m để tập thăng bằng và có HLV theo sát trong 3–4 buổi đầu.' },
      { question: 'Người lớn nên học bơi ếch hay bơi sải trước?', answer: 'Phần lớn người mới bắt đầu từ bơi ếch vì dễ quan sát phía trước, nhịp thở ổn định và tiết kiệm sức. Nếu bạn có nền tảng thể lực tốt và muốn bơi thể thao giảm mỡ, có thể học nối tiếp bơi sải ngay sau khi vững kỹ năng nổi.' }
    ]
  },
  'an-toan-boi-loi': {
    lead: 'Tổng hợp quy chuẩn an toàn dưới nước, phòng tránh chuột rút, xử lý sặc nước, quy định cứu hộ tại bể bơi và hướng dẫn cho các nhóm đối tượng nhạy cảm như mẹ bầu, trẻ nhỏ hoặc người có bệnh lý nền.',
    insights: [
      'An toàn bơi lội bắt đầu từ trước khi xuống nước: khởi động kỹ khớp cổ chân, khớp vai và lưng 10 phút; không xuống bể khi vừa ăn quá no hoặc cơ thể đang mệt lả; luôn kiểm tra bảng báo độ sâu ở hai đầu bể.',
      'Tại các bể bơi đạt chuẩn, khu vực nước nông dành cho người mới phải có vạch phân cách rõ ràng với làn bơi sâu 1,8–2,0m và luôn có nhân viên cứu hộ túc trực trong suốt giờ mở cửa.'
    ],
    quickLinks: [
      { label: 'Kỹ năng đứng nước sinh tồn', href: '/ky-thuat-boi/ky-nang-dung-nuoc/', note: 'Kỹ thuật giữ đầu trên mặt nước tại chỗ khi ra vùng sâu' },
      { label: 'Chứng chỉ cứu hộ bể bơi', href: '/chung-chi-cuu-ho-be-boi/', note: 'Tiêu chuẩn an toàn và nghiệp vụ cứu đuối' },
      { label: 'An toàn bơi cho bà bầu', href: '/ba-bau/', note: 'Lưu ý tam cá nguyệt, nhiệt độ nước và động tác cần tránh' }
    ],
    faqs: [
      { question: 'Bị chuột rút bắp chân khi đang bơi cần làm gì ngay?', answer: 'Giữ bình tĩnh, thả lỏng thân người để chuyển sang tư thế nằm ngửa nổi tự nhiên hoặc bám vào phao/thành bể gần nhất, nhẹ nhàng kéo mũi bàn chân hướng về phía ống đồng để giãn cơ và báo ngay cho cứu hộ.' },
      { question: 'Trẻ em xuống bể có cần mặc áo phao suốt buổi tập không?', answer: 'Áo phao chỉ dùng để vui chơi hoặc di chuyển vùng sâu; khi học kỹ năng bơi và thả nổi cùng HLV, trẻ nên tập không phụ thuộc phao tay/áo phao ở khu nước nông để cảm nhận đúng lực nâng của nước.' }
    ]
  },
  'dia-diem-hoc-boi': {
    lead: 'Kho bài review thực tế hàng chục bể bơi tiêu biểu tại Hà Nội, TP.HCM, Đà Nẵng, Huế và các tỉnh thành. Mỗi bài đối chiếu địa chỉ mới – cũ, giá vé lượt, giờ mở cửa theo mùa, độ sâu mặt bể và danh sách lớp học kèm phù hợp.',
    insights: [
      'Một bể bơi tốt cho người đã biết bơi chưa chắc phù hợp với người mới học. Bể thể thao ngoài trời 50m có ưu thế giá vé rẻ nhưng thường sâu 1,4–2,0m và nghỉ mùa đông; ngược lại bể bốn mùa trong nhà giữ nước ấm 28–31°C giúp trẻ em và người sợ nước học xuyên suốt năm.',
      'Khi đọc review từng điểm bơi, bạn nên chú ý lịch đóng cửa vệ sinh thay nước (nhiều bể công lập nghỉ sáng hoặc cả ngày Thứ Hai), bãi gửi xe và quy định tiếp nhận giáo viên kèm riêng đối với hồ nội khu chung cư.'
    ],
    quickLinks: [
      { label: 'Danh bạ 34 tỉnh/thành phố', href: '/hoc-boi-o-dau/', note: 'Tra cứu địa chỉ bể bơi và liên hệ theo xã/phường' },
      { label: 'Danh bạ bể bơi Hà Nội', href: '/hoc-boi-ha-noi/', note: 'Phân nhóm 13 quận/huyện trọng điểm và bể bốn mùa' },
      { label: 'Danh bạ hồ bơi TP.HCM', href: '/hoc-boi-tphcm/', note: 'Cập nhật hồ công cộng, CLB và hồ chung cư theo khu vực' }
    ],
    faqs: [
      { question: 'Làm sao biết bể bơi đó có cho giáo viên ngoài vào dạy kèm không?', answer: 'Bể công cộng và nhiều bể khách sạn cho phép HLV hợp tác hoặc thu vé lượt như khách bình thường; riêng hồ nội khu chung cư thường yêu cầu thẻ cư dân hoặc đăng ký bảo lãnh tại BQL. Hãy kiểm tra mục điều kiện sử dụng trên từng bài review.' },
      { question: 'Giá vé bể bơi trong các bài viết được cập nhật như thế nào?', answer: 'Mức giá vé được tổng hợp từ công bố của đơn vị vận hành tại thời điểm biên tập và luôn ghi rõ là giá tham khảo; học viên nên gọi quầy vé hoặc kiểm tra thông báo theo mùa trước khi đến.' }
    ]
  },
  'hoc-boi-tphcm': {
    lead: 'Tổng hợp review chi tiết các hồ bơi công cộng, trung tâm TDTT, hồ trường đại học và hồ chung cư tại TP.HCM. Nội dung cập nhật địa bàn theo phân chia hành chính mới, giá vé bình dân từ 20.000–35.000đ đến hồ nước mặn cao cấp.',
    insights: [
      'Lợi thế lớn nhất khi học bơi ở TP.HCM là thời tiết ấm quanh năm nên hầu hết hồ bơi ngoài trời và hồ có mái che hoạt động liên tục 12 tháng. Tuy nhiên, khung giờ 16h30–18h30 các ngày trong tuần tại những hồ lớn như Yết Kiêu, Phú Thọ hay Rạch Miễu thường khá đông.',
      'Nếu muốn học kèm 1:1 yên tĩnh, người học có thể chọn ca sáng 06h00–08h00, ca trưa, hoặc lựa chọn các hồ CLB/khách sạn tại Quận 1, Quận 3, Tân Bình, Bình Thạnh, Gò Vấp và TP. Thủ Đức.'
    ],
    quickLinks: [
      { label: 'Danh bạ học bơi TP.HCM', href: '/hoc-boi-tphcm/', note: 'Xem toàn bộ hồ bơi theo từng phường/xã mới tại TP.HCM' },
      { label: 'Học bơi giá rẻ TP.HCM', href: '/hoc-boi-gia-re-tphcm/', note: 'Tổng hợp hồ vé mềm 20k–35k và lớp tiết kiệm chi phí' },
      { label: 'Học bơi người lớn TP.HCM', href: '/hoc-boi-nguoi-lon-tphcm/', note: 'Gợi ý khung giờ đi làm và lớp kèm riêng 1-1' }
    ],
    faqs: [
      { question: 'Hồ bơi nào ở TP.HCM có mức vé bình dân và mở cửa sớm?', answer: 'Các hồ thuộc Trung tâm TDTT như Yết Kiêu (Q.1), Lam Sơn (Q.5), Phú Thọ, Rạch Miễu, Tô Ký (Q.12) thường mở từ 05h30–06h00 với vé lượt khoảng 20.000–35.000đ, nhưng thường nghỉ một buổi đầu tuần để vệ sinh.' },
      { question: 'Ở chung cư TP.HCM có thể mời HLV tới dạy tại hồ nội khu không?', answer: 'Tùy quy định từng Ban quản lý tòa nhà: có nơi chỉ cho cư dân sử dụng miễn phí bằng thẻ từ và hạn chế khách ngoài hoặc HLV tự do. Cần xác nhận trước với BQL trước khi đặt lịch.' }
    ]
  },
  'hoc-boi-ha-noi': {
    lead: 'Hệ thống bài đánh giá bể bơi bốn mùa nước ấm, bể trường đại học và bể ngoài trời tại Hà Nội. Cập nhật chi tiết giá vé theo lượt/tháng, giờ mở cửa mùa hè – mùa đông và kinh nghiệm chọn bể theo từng quận.',
    insights: [
      'Khí hậu Hà Nội có mùa đông lạnh kéo dài từ tháng 11 đến tháng 3 nên việc chọn bể quyết định trực tiếp tiến độ học: nếu học vào mùa thu – đông, bạn bắt buộc ưu tiên bể bốn mùa trong nhà (gia nhiệt 28–31°C) như 73 Vạn Bảo, Hapulico, Số 7 Tôn Thất Thuyết, Đặng Tiến Đông hoặc Thanh Hà.',
      'Vào mùa hè (tháng 5–9), các bể ngoài trời như Đại học Bách khoa, ĐH Thủy Lợi, ĐH Sư phạm hay Quân khu Thủ đô là lựa chọn tiết kiệm vé nhưng cần tránh khung giờ nắng gắt và giờ cao điểm 17h00–18h30.'
    ],
    quickLinks: [
      { label: 'Danh bạ học bơi Hà Nội', href: '/hoc-boi-ha-noi/', note: 'Tra cứu đầy đủ bể bơi theo 126 xã/phường mới tại Hà Nội' },
      { label: 'Bể bơi bốn mùa Hà Nội', href: '/hoc-boi-be-bon-mua/', note: 'So sánh nhiệt độ nước, mái che và chi phí bể nước ấm' },
      { label: 'Học bơi trẻ em Hà Nội', href: '/hoc-boi-tre-em-ha-noi/', note: 'Chọn bể nông, nước sạch và HLV giàu kinh nghiệm cho bé' }
    ],
    faqs: [
      { question: 'Mùa đông ở Hà Nội có học bơi được không?', answer: 'Hoàn toàn được tại hệ thống bể bơi bốn mùa trong nhà có máy gia nhiệt giữ nước ấm quanh năm. Nhiệt độ nước ổn định giúp trẻ em và người lớn không bị sốc nhiệt khi tập.' },
      { question: 'Vé vào cửa các bể bốn mùa ở Hà Nội khoảng bao nhiêu?', answer: 'Vé lượt bể bốn mùa tại nội thành thường dao động khoảng 60.000–120.000đ/lượt cho trẻ em và 80.000–180.000đ/lượt cho người lớn tùy cơ sở; mua vé tháng 15–30 lượt giúp giảm đáng kể chi phí.' }
    ]
  },
  'hoc-boi-tre-em': {
    lead: 'Tài liệu hướng dẫn cha mẹ chọn độ tuổi, bể bơi an toàn và giáo án học bơi khoa học cho trẻ em từ mầm non đến tiểu học. Tập trung vào kỹ năng sinh tồn dưới nước, phòng chống đuối nước và tâm lý vui học tự nhiên.',
    insights: [
      'Ở lứa tuổi 4–10, điều quan trọng nhất trong 3 buổi đầu không phải ép con đạp chân thật nhanh mà là xây dựng sự thoải mái khi mặt chạm nước, biết nín thở có kiểm soát và tự xoay người đứng lên ở chỗ nông.',
      'Phụ huynh nên chọn bể có khu vực trẻ em sâu 0,6–0,9m, nước lọc tuần hoàn ít mùi clo và ưu tiên giáo viên kiên nhẫn không quát mắng hay dìm nước ép trẻ vượt qua nỗi sợ.'
    ],
    quickLinks: [
      { label: 'Khóa học bơi cho trẻ em', href: '/khoa-hoc-boi/tre-em/', note: 'Chương trình chuẩn cho bé 4–14 tuổi' },
      { label: 'Trẻ mấy tuổi nên học bơi?', href: '/tre-may-tuoi-hoc-boi/', note: 'Mốc phát triển thể chất và tâm lý từng độ tuổi' },
      { label: 'Phòng chống đuối nước trẻ em', href: '/phong-chong-duoi-nuoc-tre-em/', note: 'Những kỹ năng sinh tồn bắt buộc bé cần biết' }
    ],
    faqs: [
      { question: 'Bé 4–5 tuổi học bơi mất bao lâu để tự nổi và bơi ếch?', answer: 'Bé 4–5 tuổi thường cần khoảng 12–18 buổi để quen nước, tự nổi và phối hợp được vài nhịp bơi cơ bản, tùy thể trạng và sự hợp tác. Bé từ 6–7 tuổi trở lên tiếp thu động tác kỹ thuật nhanh hơn.' },
      { question: 'Có nên cho con học lớp bơi miễn phí đông người vào dịp hè?', answer: 'Các lớp phổ cập hè rất tốt để tạo phong trào, nhưng nếu bé nhát nước hoặc chưa biết thở nước, phụ huynh nên ưu tiên lớp nhóm nhỏ 3–4 bạn hoặc kèm riêng để HLV theo sát từng phút.' }
    ]
  },
  'hoc-boi-da-nang': {
    lead: 'Thông tin địa điểm học bơi, bể bơi công cộng, bể trường học và bể khách sạn tại Đà Nẵng. Bao gồm cập nhật các cơ sở quanh Hải Châu, Thanh Khê, Cẩm Lệ, Liên Chiểu – Hòa Khánh và khu vực Hội An, Điện Bàn sau sáp nhập.',
    insights: [
      'Tại Đà Nẵng, nhu cầu học bơi cho học sinh và người đi làm tăng rất mạnh từ tháng 3 đến tháng 9, đặc biệt gắn với yêu cầu trang bị kỹ năng bơi biển an toàn. Ngoài các bể truyền thống như ĐH TDTT Đà Nẵng hay ĐH Bách khoa, nhiều hồ khách sạn và khu thể thao mới tại Hòa Xuân, Hòa Khánh, Nam Phước đang mở rộng nhận lớp.',
      'Do gió biển và bức xạ nắng miền Trung khá cao vào buổi trưa, các ca học từ 05h30–08h00 hoặc 16h30–19h00 luôn dễ chịu và bảo vệ da tốt nhất cho trẻ nhỏ.'
    ],
    quickLinks: [
      { label: 'Danh bạ học bơi Đà Nẵng', href: '/hoc-boi-da-nang/', note: 'Xem toàn bộ các phường/xã và bể bơi tại Đà Nẵng' },
      { label: 'Bể bơi Hòa Khánh, Liên Chiểu', href: '/hoc-boi-da-nang/hoa-khanh/', note: 'Cụm bể ĐH Bách Khoa & Khách sạn Xanh' },
      { label: 'Khóa học bơi sinh tồn', href: '/ky-thuat-boi/ky-nang-dung-nuoc/', note: 'Kỹ năng xử lý khi bơi ở môi trường nước sâu' }
    ],
    faqs: [
      { question: 'Cung Thể thao Tiên Sơn Đà Nẵng có bể bơi mở cho khách lẻ không?', answer: 'Nhà thi đấu Cung Thể thao Tiên Sơn không vận hành bể bơi công cộng thường xuyên; người dân khu Hải Châu thường chuyển sang các bể trên trục 2/9, Duy Tân hoặc bể khu vực Thanh Khê – Cẩm Lệ.' },
      { question: 'Trẻ em ở Đà Nẵng nên học bơi từ tháng mấy là thuận lợi nhất?', answer: 'Từ tháng 3 đến tháng 8 thời tiết ấm áp phù hợp cả bể ngoài trời lẫn bể có mái che; mùa mưa cuối năm nên chọn bể trong nhà hoặc bể nước ấm.' }
    ]
  },
  'ky-thuat-boi': {
    lead: 'Phân tích chuyên sâu cơ chế chuyển động, lỗi sai thường gặp và bài tập sửa dáng cho 4 kiểu bơi tiêu chuẩn (ếch, sải, ngửa, bướm) cùng kỹ năng lặn, thả nổi và đeo kính bơi cận cho người học mọi trình độ.',
    insights: [
      'Khác với suy nghĩ phổ biến rằng bơi nhanh nhờ dùng sức tay thật mạnh, trong bơi lội hiện đại yếu tố quyết định tốc độ và sự nhẹ nhàng lại là giảm lực cản thân người (streamline) và giữ đầu thẳng trục cột sống.',
      'Mỗi bài kỹ thuật tại Swim For Life đều bóc tách từng nhóm động tác nhỏ (bài tập trên cạn, bài tập chân với ván, phối hợp 1 tay) để người học tự kiểm tra lỗi sai của mình trước khi ghép hoàn chỉnh.'
    ],
    quickLinks: [
      { label: 'Hub 5 kỹ thuật bơi chuẩn', href: '/ky-thuat-boi/', note: 'Ếch, Sải, Ngửa, Bướm và Đứng nước' },
      { label: 'Hướng dẫn kỹ thuật bơi ếch', href: '/ky-thuat-boi/hoc-boi-ech/', note: 'Đạp chân ếch đúng biên độ, không bị đau gối' },
      { label: 'Hướng dẫn kỹ thuật bơi sải', href: '/ky-thuat-boi/hoc-boi-sai/', note: 'Xoay vai lấy hơi mượt không bị sặc nước' }
    ],
    faqs: [
      { question: 'Tại sao bơi mãi không tiến lên phía trước dù đạp chân rất mệt?', answer: 'Nguyên nhân thường do cổ chân bị cứng (gập bàn chân vuông góc khi vẫy sải hoặc không bẻ bàn chân ra ngoài khi đạp ếch), hoặc thân người chìm xiên tạo lực cản lớn.' },
      { question: 'Người bị cận thị có nên đeo kính bơi có độ khi tập kỹ thuật không?', answer: 'Rất nên dùng kính bơi cận đúng hoặc thấp hơn 0,5 độ so với kính cận thường ngày để quan sát thành bể, vạch chia làn và động tác thị phạm của HLV mà không bị chóng mặt.' }
    ]
  },
  'ha-dong': {
    lead: 'Tổng hợp các bể bơi và lớp dạy bơi khu vực quận Hà Đông cũ (nay gồm các phường Hà Đông, Dương Nội, Yên Nghĩa, Kiến Hưng, Phú Lương) như Bể bơi C500, Học viện Mật mã, Quân y, The Pride, Rainbow Văn Quán và Xa La.',
    insights: [
      'Khu vực Hà Đông sở hữu mật độ bể bơi chung cư và bể bơi học viện – trường học thuộc nhóm đa dạng nhất phía Tây Nam Hà Nội. Người học có thể chọn bể bốn mùa trong nhà tại La Khê (The Pride), Văn Quán (Rainbow), Xa La (CT1A) hoặc bể tiêu chuẩn chi phí mềm ở cụm Học viện An ninh C500, Học viện Quân y.',
      'Lưu ý với các bể học viện: một số cơ sở có giờ dành riêng cho sinh viên/học viên trong trường nên khách ngoài cần hỏi kỹ khung giờ mở cửa trước khi đi.'
    ],
    quickLinks: [
      { label: 'Bể bơi An ninh nhân dân C500', href: '/dia-diem-hoc-boi/be-boi-hoc-vien-an-ninh-nhan-dan-c500-ha-noi/', note: 'Bể 50m rộng rãi, vé hợp lý tại Nguyễn Trãi – Trần Phú' },
      { label: 'Danh bạ Phường Hà Đông', href: '/hoc-boi-ha-noi/ha-dong/', note: 'Cập nhật đầy đủ bể bơi khu vực Hà Đông sau sáp nhập' },
      { label: 'Danh bạ Xã Đại Thanh (Thanh Hà)', href: '/hoc-boi-ha-noi/dai-thanh/', note: 'Bể bốn mùa Thanh Hà Cienco 5 nước ấm quanh năm' }
    ],
    faqs: [
      { question: 'Ở Hà Đông có bể bơi bốn mùa nào mở cửa cả mùa đông?', answer: 'Khu vực này có bể bơi bốn mùa The Pride (Tố Hữu), Rainbow (Văn Quán), CT1A Xa La và cụm bể Thanh Hà B – Cienco 5 đều trang bị mái che và gia nhiệt nước ấm.' },
      { question: 'Sinh viên hoặc trẻ em ở Hà Đông nên học bơi tại đâu để tiết kiệm chi phí?', answer: 'Các bể tại Học viện An ninh (C500), Học viện Kỹ thuật Mật mã hoặc Học viện Quân y thường có giá vé lượt bình dân hơn so với bể thương mại tại tòa nhà.' }
    ]
  },
  'cau-giay': {
    lead: 'Review và so sánh các bể bơi nổi bật tại khu vực Cầu Giấy (Hà Nội) gồm Bể bơi bốn mùa số 7 Tôn Thất Thuyết, Quan Hoa, Dịch Vọng B, Học viện Quốc phòng và Học viện Chính trị Quốc gia.',
    insights: [
      'Khu vực Cầu Giấy – Dịch Vọng – Nghĩa Tân tập trung rất đông dân văn phòng, sinh viên và gia đình trẻ nên nhu cầu học bơi khung giờ sáng sớm và sau 17h30 rất cao. Các bể nước ấm trong nhà như Số 7 Tôn Thất Thuyết hoặc Nghĩa Tân giữ ổn định lịch học cả năm.',
      'Nếu muốn dạy kèm trẻ em từ 3–6 tuổi với môi trường nước ấm ít clo và quy trình đón trả khép kín, phụ huynh khu vực này cũng thường cân nhắc thêm hệ thống Aqua-Tots Cầu Giấy.'
    ],
    quickLinks: [
      { label: 'Danh bạ Phường Cầu Giấy', href: '/hoc-boi-ha-noi/cau-giay/', note: 'Xem toàn bộ hồ sơ địa điểm và liên hệ HLV tại Cầu Giấy' },
      { label: 'Bể số 7 Tôn Thất Thuyết', href: '/dia-diem-hoc-boi/be-boi-bon-mua-so-7-ton-that-thuyet-ha-noi/', note: 'Bể bốn mùa mở 05h30–21h30, thuận tiện cho người đi làm' },
      { label: 'Bể bơi Nghĩa Tân', href: '/dia-diem-hoc-boi/be-boi-bon-mua-nghia-tan-ha-noi/', note: 'Điểm học quen thuộc của học sinh và cư dân Nghĩa Tân' }
    ],
    faqs: [
      { question: 'Khu Cầu Giấy có bể nào mở muộn tới 21h tối không?', answer: 'Bể bơi bốn mùa số 7 Tôn Thất Thuyết (Dịch Vọng Hậu) hoạt động tới khoảng 21h30, rất phù hợp cho người đi làm tan ca muộn.' },
      { question: 'Bể trường tiểu học Dịch Vọng B có nhận người lớn học bơi không?', answer: 'Bể Dịch Vọng B có khu vực nước nông an toàn cho trẻ em và nhận cả học viên người lớn vào các khung giờ mở cửa cho khách ngoài; nên liên hệ xác nhận giờ học cụ thể theo mùa.' }
    ]
  },
  'tay-ho': {
    lead: 'Tổng hợp thông tin các bể bơi tại khu vực Tây Hồ (Hà Nội) như Green Pool Thụy Khuê, Ciputra và Học viện Phụ nữ, giúp người học so sánh không gian yên tĩnh, chất lượng lọc nước và mức vé.',
    insights: [
      'So với các quận trung tâm khác, cụm bể bơi quanh Thụy Khuê – Võ Chí Công – Ciputra có lợi thế không gian thoáng, ít quá tải vào buổi sáng và cuối tuần. Bể bốn mùa Green Pool Thụy Khuê nằm ngay trung tâm quận là điểm quen thuộc của nhiều lớp kèm riêng.',
      'Với các hồ bơi trong khu đô thị lớn như Ciputra, người học ngoài khu cần hỏi rõ quyền vào cổng và chính sách khách đi kèm trước khi đăng ký lớp.'
    ],
    quickLinks: [
      { label: 'Danh bạ Phường Tây Hồ', href: '/hoc-boi-ha-noi/tay-ho/', note: 'Danh sách bể bơi và đầu mối dạy bơi quanh Hồ Tây' },
      { label: 'Bể bơi Green Pool Thụy Khuê', href: '/dia-diem-hoc-boi/green-pool-thuy-khue-ha-noi/', note: 'Review giờ mở cửa, không gian bốn mùa và giá vé' },
      { label: 'Khóa học bơi 1 kèm 1', href: '/khoa-hoc-boi/1-kem-1/', note: 'Linh hoạt giờ học sáng sớm hoặc buổi trưa tại Tây Hồ' }
    ],
    faqs: [
      { question: 'Green Pool Thụy Khuê có mở cửa vào mùa đông không?', answer: 'Có, đây là bể bơi bốn mùa có mái che và hệ thống làm ấm nước phục vụ bơi lội quanh năm.' },
      { question: 'Bể bơi Học viện Phụ nữ Việt Nam có mở cho khách bên ngoài?', answer: 'Cần kiểm tra từng đợt theo thông báo của ban quản lý bể; nhiều ca học buổi chiều mở cửa cho cư dân lân cận và học viên đăng ký lớp.' }
    ]
  },
  'hai-ba-trung': {
    lead: 'Đánh giá các bể bơi trung tâm tại khu vực Hai Bà Trưng (Hà Nội) gồm Bể bơi Tăng Bạt Hổ, Đại học Bách khoa, Đại học Kinh tế Quốc dân và Times City, phục vụ sinh viên cụm Bách – Kinh – Xây và hộ gia đình.',
    insights: [
      'Quận Hai Bà Trưng cũ có sự phân hóa rất rõ giữa bể ngoài trời mùa hè giá sinh viên (ĐH Bách khoa, ĐH KTQD) và bể bốn mùa nước ấm cao cấp hoạt động cả mùa đông (Tăng Bạt Hổ, Times City).',
      'Người mới hoàn toàn hoặc có chiều cao dưới 1,45m cần lưu ý độ sâu 1,2–2,0m ở bể 50m Bách khoa; nếu muốn học xuyên đông hoặc kèm trẻ nhỏ, bể bốn mùa Tăng Bạt Hổ ở số 3 Tăng Bạt Hổ là lựa chọn ổn định hơn.'
    ],
    quickLinks: [
      { label: 'Review Bể bơi Tăng Bạt Hổ', href: '/hoc-boi-tang-bat-ho/', note: 'Bể bốn mùa trung tâm Hai Bà Trưng mở quanh năm' },
      { label: 'Bể bơi ĐH Bách khoa Hà Nội', href: '/dia-diem-hoc-boi/be-boi-dai-hoc-bach-khoa-ha-noi-ha-noi/', note: 'Bể 50m ngoài trời, vé ưu đãi cho sinh viên' },
      { label: 'Danh bạ Phường Hai Bà Trưng', href: '/hoc-boi-ha-noi/hai-ba-trung/', note: 'Cập nhật toàn bộ cụm bể quanh Minh Khai – Bạch Mai – Phố Huế' }
    ],
    faqs: [
      { question: 'Sinh viên cụm Bách – Kinh – Xây học bơi ở đâu tiết kiệm nhất?', answer: 'Vào mùa nóng (tháng 4–10), bể bơi ĐH Bách khoa Hà Nội và ĐH KTQD có vé lượt ưu đãi khi xuất trình thẻ sinh viên.' },
      { question: 'Từ khu Bách Khoa muốn học bơi mùa đông thì sang bể nào gần nhất?', answer: 'Bạn có thể di chuyển chưa đầy 10 phút sang Bể bơi bốn mùa Tăng Bạt Hổ (Số 3 Tăng Bạt Hổ) hoặc cụm Times City (458 Minh Khai).' }
    ]
  },
  'goc-tu-van': {
    lead: 'Giải đáp thực tế các băn khoăn trước khi đăng ký học bơi: chọn giáo viên nam hay nữ, học theo buổi hay trọn gói, mua đồ bơi kháng clo ở đâu, đơn xin miễn môn bơi và cách tính tổng chi phí minh bạch.',
    insights: [
      'Rất nhiều học viên chỉ hỏi "một khóa bao nhiêu tiền" mà bỏ qua tổng chi phí thực tế gồm: học phí HLV + vé lượt vào bể trong 10–15 buổi + kính bơi, mũ bơi đạt chuẩn. Tổng hợp trước các khoản này giúp bạn không bị phát sinh bất ngờ.',
      'Chuyên mục Góc tư vấn tập hợp câu trả lời thẳng thắn từ kinh nghiệm vận hành lớp tại Swim For Life, tránh lời hứa phóng đại và giúp bạn chủ động chuẩn bị trước buổi đầu.'
    ],
    quickLinks: [
      { label: 'Học bơi theo buổi giá bao nhiêu?', href: '/theo-buoi/', note: 'So sánh hình thức đóng lẻ theo buổi và gói trọn khóa' },
      { label: 'Nên học HLV nữ hay nam?', href: '/gv-nam-nu/', note: '4 tiêu chí chọn giáo viên phù hợp tâm lý & mục tiêu' },
      { label: 'Liên hệ tư vấn tổ chức & cá nhân', href: '/lien-he/', note: 'Đặt lịch đào tạo cho trường học, doanh nghiệp hoặc gia đình' }
    ],
    faqs: [
      { question: 'Nên đóng học phí theo buổi hay theo gói cam kết biết bơi?', answer: 'Đóng theo buổi phù hợp người đã biết bơi cơ bản chỉ muốn chỉnh dáng 2–3 buổi. Người học từ đầu thường lợi hơn khi chọn gói 10–12 buổi hoặc gói kèm tới khi tự bơi được quãng 25m.' },
      { question: 'Chuẩn bị đồ đi học bơi buổi đầu cần những gì?', answer: 'Cần đồ bơi co giãn ôm gọn (tránh quần áo cotton nặng nước), kính bơi chống mờ phù hợp khuôn mặt, mũ bơi, khăn tắm và dép chống trượt đi quanh thành bể.' }
    ]
  },
  'hoc-boi-hue': {
    lead: 'Thông tin địa điểm học bơi, bể bơi thi đấu và hồ bơi trường học tại Thành phố Huế như Bể bơi Kình Ngư (Trung tâm Thể thao Dưới nước), Quốc Học Huế, An Cựu City và các cơ sở lân cận.',
    insights: [
      'Đặc thù thời tiết Huế có mùa mưa lạnh kéo dài từ tháng 10 đến tháng 1, do đó các bể có mái che hoặc gia nhiệt nước ấm như Star Fitness The Manor Crown hay bể trong nhà khu vực trung tâm luôn được ưu tiên vào cuối năm.',
      'Trong mùa hè, hệ thống bể thể thao tỉnh tại 01 Hà Huy Tập, Quốc Học Huế và các cụm bể ở An Cựu, Hương Thủy là điểm tổ chức phổ cập bơi sôi nổi cho học sinh toàn thành phố.'
    ],
    quickLinks: [
      { label: 'Danh bạ học bơi Huế', href: '/hoc-boi-hue/', note: 'Tra cứu bể bơi theo 40 xã/phường mới tại Huế' },
      { label: 'Bể bơi Kình Ngư Huế', href: '/dia-diem-hoc-boi/be-boi-kinh-ngu-trung-tam-the-thao-duoi-nuoc-hue/', note: 'Thông tin bể thể thao dưới nước trung tâm' },
      { label: 'Bể bơi Quốc Học Huế', href: '/be-boi-quoc-hoc-hue/', note: 'Kinh nghiệm học bơi và lịch sinh hoạt cho học sinh' }
    ],
    faqs: [
      { question: 'Mùa mưa lạnh ở Huế có lớp học bơi nào vẫn duy trì không?', answer: 'Có thể tham khảo các bể trong nhà hoặc bể nước ấm tại khu vực Xuân Phú (62 Tố Hữu) và kiểm tra lịch hoạt động từng tuần với ban quản lý trước khi đến.' },
      { question: 'Học sinh ở Huế thường đăng ký học bơi phổ cập ở đâu?', answer: 'Các điểm quen thuộc gồm Bể bơi Trung tâm Thể thao Tỉnh (01 Hà Huy Tập), bể Quốc Học Huế, cụm An Cựu và bể trường học tại các phường/xã.' }
    ]
  },
  'tan-phu': {
    lead: 'Cập nhật địa điểm bơi lội và lớp học kèm khu vực Quận Tân Phú (TP.HCM) như Hồ bơi Thiên Thai, Celadon Sports & Resort Club, Lý Thánh Tông và Tây Thạnh.',
    insights: [
      'Khu vực Tân Phú (gồm các phường Tân Sơn Nhì, Tây Thạnh, Phú Thọ Hòa, Tân Phú mới) có đầy đủ phân khúc từ hồ bơi dịch vụ bình dân (Thiên Thai, Tây Thạnh, Lý Thánh Tông) tới tổ hợp thể thao chuẩn resort (Celadon City).',
      'Người mới ở Tân Phú nên kiểm tra trước độ sâu từng hồ và khung giờ vắng (thường sáng sớm hoặc đầu giờ chiều) để tránh đông học sinh vào cuối tuần.'
    ],
    quickLinks: [
      { label: 'Danh bạ P. Tân Sơn Nhì (Tân Phú)', href: '/hoc-boi-tphcm/tan-son-nhi/', note: 'Cập nhật cụm hồ bơi Celadon City & lân cận' },
      { label: 'Hồ bơi Thiên Thai Tân Phú', href: '/ho-boi-thien-thai/', note: 'Review địa chỉ, vé bơi và khung giờ tập luyện' },
      { label: 'Danh bạ học bơi TP.HCM', href: '/hoc-boi-tphcm/', note: 'Mở rộng lựa chọn sang Tân Bình, Bình Tân lân cận' }
    ],
    faqs: [
      { question: 'Hồ bơi Celadon Tân Sơn Nhì có bán vé lẻ cho khách ngoài không?', answer: 'Celadon Sports & Resort Club chủ yếu phục vụ hội viên và cư dân; khách ngoài hoặc học viên cần liên hệ bộ phận tiếp tân để hỏi chính sách vé ngày hoặc gói tập kèm.' },
      { question: 'Ở Tân Phú có hồ bơi nào giá bình dân cho trẻ em tập hè?', answer: 'Hồ bơi Thiên Thai, Hồ bơi Tây Thạnh (87 Chế Lan Viên) và Hồ bơi Lý Thánh Tông là những điểm dịch vụ quen thuộc có mức vé phổ thông.' }
    ]
  },
  'go-vap': {
    lead: 'Tổng hợp review chi tiết các hồ bơi phổ biến tại khu vực Gò Vấp (TP.HCM) như Hồ bơi Làng Hoa (Công viên Làng Hoa), Hồ bơi K690 (Phan Văn Trị), Đạt Đức và các hồ CLB quanh Quang Trung – Nguyễn Văn Lượng.',
    insights: [
      'Gò Vấp là quận đông dân nên các hồ bơi công cộng như Làng Hoa, Đạt Đức hay K690 có lượng khách rất đông vào khung 16h30–19h00 và sáng Chủ nhật. Nếu cho trẻ nhỏ mới làm quen nước đi học, phụ huynh nên sắp xếp khung 07h00–09h00 hoặc 14h30–16h00.',
      'Khu vực K690 (Phan Văn Trị) có lợi thế tách thành 3 khu bể gồm cả bể lớn 50m và hồ nông cho trẻ em, rất thuận tiện cho gia đình nhiều độ tuổi cùng tập.'
    ],
    quickLinks: [
      { label: 'Review Hồ bơi K690 Gò Vấp', href: '/ho-boi-k690-go-vap/', note: 'Vé 40k–50k, 3 hồ bơi tới 50m tại Phan Văn Trị' },
      { label: 'Review Hồ bơi Làng Hoa', href: '/dia-diem-hoc-boi/ho-boi-lang-hoa-tphcm/', note: 'Điểm học quen thuộc của cư dân P. Thông Tây Hội – Gò Vấp' },
      { label: 'Danh bạ Phường Gò Vấp', href: '/hoc-boi-tphcm/go-vap/', note: 'Xem toàn bộ địa điểm và liên hệ HLV tại Gò Vấp' }
    ],
    faqs: [
      { question: 'Giá vé hồ bơi tại Gò Vấp hiện nay khoảng bao nhiêu?', answer: 'Các hồ dịch vụ công cộng như K690, Làng Hoa, Đạt Đức có giá vé tham khảo khoảng 30.000–50.000đ/lượt tùy trẻ em hay người lớn.' },
      { question: 'Hồ bơi nào ở Gò Vấp có làn bơi dài 50m để tập sải và thể lực?', answer: 'Hồ bơi K690 tại 1265/312/60A Phan Văn Trị sở hữu hồ lớn dài 50m phù hợp cho người luyện thể lực và bơi sải đường dài.' }
    ]
  },
  'cam-le': {
    lead: 'Thông tin điểm bơi và lớp học bơi khu vực Cẩm Lệ – Hòa Xuân (Đà Nẵng) gồm Hồ bơi Trường THCS Hiền Nhân, Trung tâm Thể thao Quận Cẩm Lệ, Caribe Hòa Xuân và Bệnh viện Y học Cổ truyền Đà Nẵng.',
    insights: [
      'Khu vực Cẩm Lệ và KĐT Hòa Xuân có hạ tầng đường rộng rãi, thuận tiện gửi xe và ít kẹt xe hơn khu trung tâm Hải Châu. Đặc biệt, cụm trường học và Trung tâm Thể thao Cẩm Lệ tập trung nhiều lớp phổ cập bơi học đường chất lượng.',
      'Học viên khu vực Hòa Xuân – Điện Bàn Bắc thường lựa chọn cụm bể quanh đường Đinh Gia Trinh hoặc Cách Mạng Tháng 8 để đi lại nhanh dưới 10 phút.'
    ],
    quickLinks: [
      { label: 'Hồ bơi THCS Hiền Nhân', href: '/ho-boi-truong-thcs-hien-nhan-da-nang/', note: 'Điểm học bơi quen thuộc cho học sinh Cẩm Lệ' },
      { label: 'Danh bạ Phường Cẩm Lệ', href: '/hoc-boi-da-nang/cam-le/', note: 'Xem đầy đủ hồ bơi và đầu mối học bơi tại Cẩm Lệ' },
      { label: 'Danh bạ học bơi Đà Nẵng', href: '/hoc-boi-da-nang/', note: 'Mở rộng tra cứu sang Hải Châu, Thanh Khê, Hòa Khánh' }
    ],
    faqs: [
      { question: 'Trẻ em ở Hòa Xuân – Cẩm Lệ học bơi ở đâu tiện nhất?', answer: 'Phụ huynh có thể tham khảo Hồ bơi Trung tâm Thể thao Quận Cẩm Lệ (CMT8), Caribe Hòa Xuân hoặc hồ trường THCS Hiền Nhân theo lịch nhận học viên hè.' },
      { question: 'Hồ bơi Bệnh viện Y học Cổ truyền Đà Nẵng có nhận khách học bơi không?', answer: 'Hồ nằm tại khu vực Hòa Xuân, người học cần liên hệ trực tiếp bộ phận quản lý hồ để hỏi lịch mở cửa theo ca và quy định nhận học viên ngoài.' }
    ]
  },
  'dong-da': {
    lead: 'Review chi tiết hệ thống bể bơi tại khu vực Đống Đa (Hà Nội) gồm Bể bơi bốn mùa Đặng Tiến Đông (Thái Thịnh), Học viện Ngân hàng, Trịnh Hoài Đức, Thái Hà và Đại học Thủy Lợi.',
    insights: [
      'Đống Đa là một trong những quận nội thành có đầy đủ cả bể bốn mùa nước ấm quanh năm (như Đặng Tiến Đông – Thái Thịnh) lẫn bể ngoài trời quy mô lớn phục vụ sinh viên và học sinh (ĐH Thủy Lợi, Trịnh Hoài Đức).',
      'Với bể ngoài trời ĐH Thủy Lợi hoặc Thái Hà, người học nên chọn khung 05h30–08h00 hoặc 17h00–19h30 mùa hè để tránh nắng và đỡ chói mắt; vào mùa đông chuyển sang bể Đặng Tiến Đông có gia nhiệt.'
    ],
    quickLinks: [
      { label: 'Bể bốn mùa Đặng Tiến Đông', href: '/dia-diem-hoc-boi/be-boi-bon-mua-dang-tien-dong-thai-thinh-ha-noi/', note: 'Bể nước ấm trung tâm Đống Đa mở cả mùa đông' },
      { label: 'Bể bơi ĐH Thủy Lợi', href: '/be-boi-dai-hoc-thuy-loi/', note: 'Bể ngoài trời rộng tại khu vực Tây Sơn – Chùa Bộc' },
      { label: 'Danh bạ Phường Đống Đa', href: '/hoc-boi-ha-noi/dong-da/', note: 'Toàn bộ địa điểm bơi và liên hệ tại Đống Đa' }
    ],
    faqs: [
      { question: 'Khu vực Chùa Bộc – Thái Hà có bể bơi bốn mùa nào gần nhất?', answer: 'Bể bơi bốn mùa Đặng Tiến Đông (sát ngõ Thái Thịnh – Hồ Hoàng Cầu) là lựa chọn nước ấm trong nhà gần nhất khu vực Chùa Bộc – Thái Hà.' },
      { question: 'Bể bơi Trịnh Hoài Đức có phù hợp cho người mới chưa biết bơi?', answer: 'Bể có khu vực tập luyện phù hợp cho cả học sinh và người mới, nhưng vì lượng khách khá đông vào mùa cao điểm nên người mới nhát nước nên đi cùng HLV kèm riêng.' }
    ]
  },
  'ben-cat': {
    lead: 'Thông tin hồ bơi và lớp học bơi khu vực Bến Cát (TP.HCM / Bình Dương cũ), trọng tâm tại Hồ bơi Trung tâm TDTT Thị xã Bến Cát trên đường 30 Tháng 4 cùng các hồ lân cận.',
    insights: [
      'Khu vực Bến Cát có tốc độ đô thị hóa nhanh quanh các KCN Mỹ Phước, nhưng số lượng bể bơi đạt chuẩn mở cửa công khai vẫn tập trung chủ yếu ở khu trung tâm đường 30 Tháng 4 và các khu đô thị lân cận.',
      'Khi đăng ký học cho trẻ nhỏ hoặc người lao động ngoài giờ làm việc, bạn nên xác nhận rõ giờ đóng cửa buổi tối và bãi gửi xe tại Trung tâm TDTT Bến Cát.'
    ],
    quickLinks: [
      { label: 'Hồ bơi TT TDTT Bến Cát', href: '/dia-diem-hoc-boi/ho-boi-trung-tam-tdtt-thi-xa-ben-cat-tphcm/', note: 'Review địa chỉ 30 Tháng 4, tiện ích và cách liên hệ' },
      { label: 'Danh bạ Phường Bến Cát', href: '/hoc-boi-tphcm/ben-cat/', note: 'Xem dữ liệu hồ bơi khu vực Bến Cát sau sáp nhập' },
      { label: 'Danh bạ TP.HCM mở rộng', href: '/hoc-boi-tphcm/', note: 'Tra cứu thêm khu vực Thủ Dầu Một, Tân Uyên, Thuận An' }
    ],
    faqs: [
      { question: 'Hồ bơi Trung tâm TDTT Bến Cát có dạy bơi cho trẻ em không?', answer: 'Có, đây là điểm sinh hoạt bơi lội chính của khu vực, thường tổ chức lớp cơ bản và phổ cập bơi cho thiếu nhi theo từng đợt.' },
      { question: 'Từ Mỹ Phước di chuyển tới hồ bơi Bến Cát mất bao lâu?', answer: 'Các khu vực Mỹ Phước di chuyển theo trục QL13 hoặc đường 30 Tháng 4 về trung tâm Bến Cát mất khoảng 10–15 phút.' }
    ]
  },
  'ba-dinh': {
    lead: 'Đánh giá chi tiết cụm bể bơi chất lượng cao tại khu vực Ba Đình (Hà Nội): Bể bốn mùa 73 Vạn Bảo, Bể 115 Quán Thánh, Khách sạn La Thành, Khăn Quàng Đỏ và Khách sạn Daewoo.',
    insights: [
      'Ba Đình là một trong số ít quận nội thành tập trung mật độ cao các bể bơi bốn mùa sử dụng công nghệ lọc ozone/muối khoáng ít kích ứng da như 73 Vạn Bảo và La Thành, rất thích hợp cho trẻ em da nhạy cảm và phụ nữ.',
      'Song song đó, Bể 115 Quán Thánh và Khăn Quàng Đỏ mang lại lựa chọn có chi phí mềm hơn với nhiều tổ HLV lâu năm cùng giảng dạy.'
    ],
    quickLinks: [
      { label: 'Bể bốn mùa 73 Vạn Bảo', href: '/dia-diem-hoc-boi/be-boi-bon-mua-73-van-bao-ha-noi/', note: 'Nước ấm lọc ozone, nhiều HLV kèm 1:1 uy tín' },
      { label: 'Bể bơi 115 Quán Thánh', href: '/dia-diem-hoc-boi/be-boi-115-quan-thanh-ha-noi/', note: 'Bể thể thao trung tâm Ba Đình gần Vườn hoa Hàng Đậu' },
      { label: 'Danh bạ Phường Ba Đình', href: '/hoc-boi-ha-noi/ba-dinh/', note: 'Tổng hợp toàn bộ địa điểm và SĐT BQL/HLV Ba Đình' }
    ],
    faqs: [
      { question: 'Bé dưới 5 tuổi tại Ba Đình nên chọn bể nào?', answer: 'Bể bốn mùa 73 Vạn Bảo và bể Khăn Quàng Đỏ có nước ấm ổn định quanh năm và khu vực nước nông giúp bé nhỏ không bị lạnh.' },
      { question: 'Có nhiều trung tâm cùng dạy tại bể 73 Vạn Bảo hay 115 Quán Thánh không?', answer: 'Có, tại mỗi bể thường có 2–3 đơn vị/HLV khác nhau cùng thuê làn giảng dạy; bạn có thể đối chiếu tên và SĐT từng thầy cô trong danh bạ Ba Đình.' }
    ]
  },
  'hoc-boi-quang-ngai': {
    lead: 'Thông tin hồ bơi và lớp học bơi khu vực Quảng Ngãi (bao gồm các cụm đô thị Quảng Ngãi – Phú Yên theo danh bạ hiện hành), tiêu biểu với Hồ bơi KDC 577, Khách sạn Central và Thuận Thảo.',
    insights: [
      'Tại khu vực duyên hải Nam Trung Bộ, nhu cầu học bơi sinh tồn cho học sinh tăng cao vào mùa nắng nóng từ tháng 4 đến tháng 8. Người học nên ưu tiên bể có mái che hoặc tập vào sáng sớm (05h30–08h00) và chiều muộn (16h30–18h30).',
      'Đối với các xã ngoại thành như Sơn Tịnh, Trà Giang, học viên thường kết hợp lịch di chuyển 10–15 phút về các bể trung tâm thành phố để có HLV chuyên trách kèm sát.'
    ],
    quickLinks: [
      { label: 'Danh bạ học bơi Quảng Ngãi', href: '/hoc-boi-quang-ngai/', note: 'Tra cứu địa điểm và xã/phường tại Quảng Ngãi' },
      { label: 'Review Hồ bơi Thuận Thảo', href: '/ho-boi-resort-thuan-thao-phu-yen/', note: 'Thông số hồ bơi resort và lớp học phù hợp' },
      { label: 'Kỹ năng bơi an toàn', href: '/an-toan-boi-loi/', note: 'Chuẩn bị kỹ năng xử lý chuột rút và giữ bình tĩnh' }
    ],
    faqs: [
      { question: 'Trẻ em ở khu vực Quảng Ngãi nên bắt đầu học bơi lúc nào?', answer: 'Thời điểm thuận lợi nhất cho bể ngoài trời là từ tháng 4 đến tháng 8 khi nhiệt độ nước ấm tự nhiên; nên đăng ký lớp kèm nhóm nhỏ để bé vững kỹ năng thở và đứng nước.' },
      { question: 'Cần xác nhận gì trước khi đến các hồ bơi khách sạn/resort?', answer: 'Hãy gọi quầy lễ tân hỏi rõ khung giờ mở cho khách không lưu trú, giá vé lượt và có cho phép giáo viên ngoài vào hướng dẫn hay không.' }
    ]
  },
  'tuy-hoa': {
    lead: 'Review địa điểm học bơi khu vực Tuy Hòa (Phú Yên cũ) nổi bật với Hồ bơi Khu du lịch Thuận Thảo cùng các lưu ý chọn hồ tập kỹ thuật cơ bản và bơi sinh tồn cho trẻ em.',
    insights: [
      'Với lợi thế không gian rộng rãi, nhiều cây xanh, các khu nghỉ dưỡng và trung tâm thể thao tại Tuy Hòa mang lại môi trường tập bơi thư giãn cho cả gia đình. Tuy nhiên, vào các khung giờ nắng cao điểm miền Trung, trẻ em cần trang bị kính bơi chống tia UV và kem chống nắng phù hợp.',
      'Phụ huynh nên trao đổi trước với HLV về độ sâu từng phân khu để đảm bảo bé tập ở khu nước nông trước khi sang hồ lớn.'
    ],
    quickLinks: [
      { label: 'Review Hồ bơi Thuận Thảo', href: '/ho-boi-resort-thuan-thao-phu-yen/', note: 'Thông tin vị trí, không gian bể và lớp học' },
      { label: 'Khóa học bơi trẻ em', href: '/khoa-hoc-boi/tre-em/', note: 'Chuẩn kỹ năng sinh tồn cho học sinh tiểu học' },
      { label: 'Danh bạ học bơi toàn quốc', href: '/hoc-boi-o-dau/', note: 'Tra cứu thêm các tỉnh/thành lân cận' }
    ],
    faqs: [
      { question: 'Hồ bơi Thuận Thảo Tuy Hòa có mở cho khách lẻ vào bơi tự do không?', answer: 'Khách không lưu trú thường có thể mua vé dịch vụ vào cửa tùy thời điểm vận hành; bạn nên gọi trước lễ tân khu du lịch để kiểm tra giờ mở cửa hiện hành.' },
      { question: 'Nên cho bé ở Tuy Hòa học bơi ếch hay kỹ năng đứng nước trước?', answer: 'Nên song song làm quen nước, tập thở, nổi ngửa sinh tồn và kỹ thuật bơi ếch vì đây là nền tảng an toàn nhất khi sống gần vùng biển.' }
    ]
  },
  'hoc-boi-hung-yen': {
    lead: 'Tổng hợp hồ bơi và lớp học bơi khu vực Hưng Yên (gồm Ecopark – Văn Giang, Mỹ Hào, Yên Mỹ và khu vực Thái Bình cũ), nổi bật với hệ thống bể resort Ecopark Westbay, Rừng Cọ, Vườn Tùng và Solforest.',
    insights: [
      'Khu đô thị Ecopark và các trục công nghiệp Mỹ Hào – Yên Mỹ có nhiều hồ bơi chất lượng cao, trong đó có cả bể bốn mùa Solforest phục vụ quanh năm. Tuy nhiên, phần lớn bể tại Ecopark là tiện ích nội khu phục vụ cư dân hoặc khách có thẻ bảo lãnh.',
      'Người học ngoài khu đô thị muốn tìm lớp mở cửa tự do có thể xem thêm các bể dịch vụ công cộng tại Mỹ Hào, Yên Mỹ và trung tâm Hưng Yên trong danh bạ tỉnh.'
    ],
    quickLinks: [
      { label: 'Hệ thống bể bơi Ecopark', href: '/dia-diem-hoc-boi/he-thong-be-boi-resort-ecopark-westbay-rung-co-vuon-tung-hung-yen/', note: 'Thông tin cụm Westbay, Rừng Cọ, Vườn Tùng' },
      { label: 'Danh bạ học bơi Hưng Yên', href: '/hoc-boi-hung-yen/', note: 'Xem toàn bộ bể bơi tại Ecopark, Mỹ Hào, Yên Mỹ, Thái Bình' },
      { label: 'Bể bốn mùa Solforest Ecopark', href: '/dia-diem-hoc-boi/be-boi-bon-mua-solforest-ecopark-hung-yen/', note: 'Lựa chọn bơi nước ấm bốn mùa tại Văn Giang' }
    ],
    faqs: [
      { question: 'Khách ngoài không phải cư dân Ecopark có vào bơi tại Westbay hoặc Rừng Cọ được không?', answer: 'Bể nội khu Ecopark áp dụng kiểm soát thẻ cư dân hoặc khách đi cùng có cư dân bảo lãnh theo quy định của BQL từng phân khu; bạn cần xác nhận trước khi đến.' },
      { question: 'Ở Hưng Yên có bể bơi bốn mùa nào học được vào mùa đông?', answer: 'Bể bơi bốn mùa Solforest Ecopark là lựa chọn nổi bật cho cư dân phía Bắc Hưng Yên; ngoài ra có thể kiểm tra lịch mùa đông tại các bể khách sạn trung tâm.' }
    ]
  },
  'bang-gia': {
    lead: 'Hướng dẫn minh bạch cách tính chi phí học bơi tại Việt Nam: phân tích sự khác nhau giữa học phí đóng theo buổi, khóa trọn gói 10–12 buổi, vé vào bể công cộng so với bể bốn mùa và những khoản phụ thu cần hỏi trước.',
    insights: [
      'Khi so sánh bảng giá giữa hai nơi, nhiều học viên dễ bị nhầm lẫn nếu chỉ nhìn vào con số học phí niêm yết mà không hỏi xem đã bao gồm vé bơi của học viên và vé của giáo viên hay chưa. Tại bể bốn mùa vé 100.000đ/lượt, 12 buổi tiền vé có thể tương đương thêm 1,2 triệu đồng.',
      'Swim For Life luôn khuyến khích người học tách bạch rõ 3 khoản trước khi chuyển khoản: học phí HLV, vé vào bể theo lượt/tháng và dụng cụ cá nhân (kính, mũ bơi).'
    ],
    quickLinks: [
      { label: 'Bảng giá khóa học tham khảo', href: '/bang-gia/', note: 'Khung chi phí lớp nhóm, kèm 1:1 và tổ chức' },
      { label: 'Học bơi theo buổi', href: '/theo-buoi/', note: 'Khi nào nên đóng lẻ theo từng buổi học' },
      { label: 'Học bơi giá rẻ Hà Nội', href: '/hoc-boi-gia-re-ha-noi/', note: 'Cách tối ưu chi phí cả học phí lẫn vé bể' }
    ],
    faqs: [
      { question: 'Học phí học bơi 1 kèm 1 trung bình hiện nay khoảng bao nhiêu?', answer: 'Thông thường dao động từ khoảng 2,5 đến 4,5 triệu đồng/khóa tùy khu vực, độ tuổi và thời lượng; chưa bao gồm vé vào cổng bể bơi của học viên nếu học tại bể dịch vụ.' },
      { question: 'Có nên chọn gói học phí quá rẻ chỉ vài trăm nghìn đồng?', answer: 'Cần kiểm tra kỹ sĩ số lớp (có thể rất đông 15–20 người/HLV) hoặc hỏi xem có phát sinh thêm phụ phí bắt buộc tại bể hay không.' }
    ]
  },
  'quan-1': {
    lead: 'Review cụm hồ bơi trung tâm Quận 1 (TP.HCM): Hồ bơi Yết Kiêu (Số 1 Nguyễn Thị Minh Khai), CLB Nguyễn Bỉnh Khiêm, Trường Trần Văn Ơn, Cung Văn hóa Lao động và giải đáp thực tế về Sân Hoa Lư.',
    insights: [
      'Quận 1 sở hữu những hồ bơi lâu đời và chuẩn mực nhất TP.HCM như Yết Kiêu (lịch sử đào tạo VĐV bơi lội) và Cung Văn hóa Lao động (55B Nguyễn Thị Minh Khai). Vị trí trung tâm giúp dân văn phòng dễ tranh thủ tập ca sáng 05h30 hoặc ca chiều tối.',
      'Lưu ý gửi xe: một số hồ trung tâm có cổng vào riêng cho người đi bơi (như cổng bên hông Nguyễn Thị Minh Khai hoặc Huyền Trân Công Chúa); bạn nên kiểm tra cổng mở cửa từng ca trước khi đi.'
    ],
    quickLinks: [
      { label: 'Review Hồ bơi Yết Kiêu Q.1', href: '/dia-diem-hoc-boi/ho-boi-yet-kieu-trung-tam-the-thao-duoi-nuoc-yet-kieu-tphcm/', note: 'Trung tâm thể thao dưới nước lâu đời tại Quận 1' },
      { label: 'Cung Văn hóa Lao động TP.HCM', href: '/dia-diem-hoc-boi/ho-boi-cung-van-hoa-lao-dong-tp-hcm-tphcm/', note: 'Hồ bơi trung tâm 55B Nguyễn Thị Minh Khai' },
      { label: 'Sự thật hồ bơi Hoa Lư Q.1', href: '/ho-boi-hoa-lu-quan-1/', note: 'Gợi ý 3 hồ bơi ngay kế bên SVĐ Hoa Lư' }
    ],
    faqs: [
      { question: 'Sân vận động Hoa Lư Quận 1 có hồ bơi công cộng không?', answer: 'Không, bên trong SVĐ Hoa Lư (Số 2 Đinh Tiên Hoàng) không có hồ bơi công cộng; người dân thường đi bộ hoặc chạy xe vài phút sang Hồ bơi Yết Kiêu hoặc Nguyễn Bỉnh Khiêm.' },
      { question: 'Hồ bơi Yết Kiêu có dạy bơi kèm riêng cho người lớn không?', answer: 'Có, tại hồ có nhiều CLB và huấn luyện viên nhận dạy kèm 1:1 và lớp nhóm cho cả trẻ em lẫn người lớn theo ca sáng/chiều.' }
    ]
  },
  'hoang-mai': {
    lead: 'Tổng hợp bể bơi và lớp học khu vực Hoàng Mai (Hà Nội) gồm Bể bơi 75 Tam Trinh, Đại học Thăng Long, khu Linh Đàm (Rainbow, Green Pool) và cụm Định Công.',
    insights: [
      'Khu vực Hoàng Mai trải dài từ trục Tam Trinh – Minh Khai đến bán đảo Linh Đàm – Định Công với nhu cầu học bơi cho trẻ em rất lớn tại các khu chung cư đông đúc. Bể bốn mùa như Rainbow Linh Đàm, Green Pool Hoàng Mai và cụm bể nước mặn Định Công giúp duy trì tập luyện suốt 4 mùa.',
      'Các bể trường đại học như ĐH Thăng Long phù hợp với sinh viên và cư dân quanh đường Nghiêm Xuân Yêm vào mùa nóng.'
    ],
    quickLinks: [
      { label: 'Bể bơi 75 Tam Trinh', href: '/be-boi-75-tam-trinh/', note: 'Điểm bơi thuận tiện cho cư dân Mai Động – Tam Trinh' },
      { label: 'Bể bơi khu vực Linh Đàm', href: '/hoc-boi-linh-dam/', note: 'Cập nhật hồ bốn mùa và lớp kèm tại bán đảo Linh Đàm' },
      { label: 'Danh bạ Phường Hoàng Mai', href: '/hoc-boi-ha-noi/hoang-mai/', note: 'Tra cứu đầy đủ bể bơi Hoàng Mai và liên hệ HLV' }
    ],
    faqs: [
      { question: 'Cư dân Linh Đàm có bể bơi bốn mùa nào gần nhà?', answer: 'Bể bơi bốn mùa Rainbow Linh Đàm và cụm bể nước mặn bốn mùa Định Công là hai lựa chọn hoạt động quanh năm ngay trong khu vực.' },
      { question: 'Đường Tam Trinh giờ cao điểm có bất tiện khi đi học bơi không?', answer: 'Khung 17h00–18h30 trục Tam Trinh thường đông xe; bạn nên ưu tiên ca sáng 06h00–07h30 hoặc ca tối sau 19h00 để di chuyển thoải mái.' }
    ]
  },
  'thu-duc': {
    lead: 'Review hồ bơi và địa điểm học bơi tại khu vực TP. Thủ Đức cũ (nay gồm các phường Thủ Đức, An Khánh, Thảo Điền, Linh Xuân, Tăng Nhơn Phú...) như Ánh Viên Swim Club, ĐH Thể dục Thể thao và ĐH Tài chính - Marketing.',
    insights: [
      'Khu vực Thủ Đức – Thảo Điền – Quận 9 cũ là điểm nóng về đào tạo bơi trẻ em và thể thao với hệ sinh thái đa dạng: từ các học viện bơi chuyên nghiệp như Ánh Viên Swim Club, Australia Swim School, Baby Fish đến hồ bơi chuẩn thể thao tại ĐH TDTT (Làng Đại học).',
      'Với khoảng cách địa lý rộng giữa khu Thảo Điền – An Phú và khu Linh Trung – Làng Đại học, người học nên chọn đúng cụm hồ trên cùng trục Xa lộ Hà Nội / Mai Chí Thọ để tiết kiệm thời gian đưa đón.'
    ],
    quickLinks: [
      { label: 'Review Ánh Viên Swim Club', href: '/dia-diem-hoc-boi/anh-vien-swim-club-tphcm/', note: 'Mô hình dạy bơi bài bản cho trẻ em và người mới' },
      { label: 'Hồ bơi ĐH TDTT TP.HCM', href: '/ho-boi-dai-hoc-the-duc-the-thao/', note: 'Bể tiêu chuẩn đào tạo chuyên môn khu Làng Đại học' },
      { label: 'Danh bạ Phường Thủ Đức', href: '/hoc-boi-tphcm/thu-duc/', note: 'Xem danh sách hồ bơi và liên hệ theo từng khu vực' }
    ],
    faqs: [
      { question: 'Ở khu Làng Đại học Thủ Đức nên học bơi tại bể nào?', answer: 'Hồ bơi Trường ĐH Thể dục Thể thao TP.HCM và các bể lân cận như Nhà khách ĐHQG là lựa chọn quen thuộc cho sinh viên và người dân Linh Trung.' },
      { question: 'Khu Thảo Điền có trung tâm dạy bơi cho bé dưới 5 tuổi không?', answer: 'Khu vực Thảo Điền tập trung nhiều trung tâm chuyên dạy trẻ nhỏ như Ánh Viên Swim Club, Baby Fish và Australia Swim School.' }
    ]
  },
  'thanh-xuan': {
    lead: 'Đánh giá các bể bơi chất lượng tại khu vực Thanh Xuân (Hà Nội), tiêu biểu là Bể bơi nước mặn Hapulico (Số 1 Nguyễn Huy Tưởng), Bể bơi Bộ Công An (479 Nguyễn Trãi) và cụm Việt Đức Complex.',
    insights: [
      'Thanh Xuân nổi tiếng với cụm bể bơi nước mặn bốn mùa trong nhà tại Hapulico và Việt Đức Complex — sử dụng công nghệ điện phân muối dịu nhẹ cho mắt và da, rất phù hợp cho trẻ nhỏ, mẹ bầu và người tập lâu năm.',
      'Ngoài ra, Bể bơi Bộ Công An (khu vực Nguyễn Trãi – Khuất Duy Tiến) là điểm bơi có chiều dài tốt, mức vé hợp lý cho người dân khu Thanh Xuân Bắc – Thượng Đình.'
    ],
    quickLinks: [
      { label: 'Review Bể bơi Hapulico', href: '/dia-diem-hoc-boi/hapu-swimming-pool-be-boi-nuoc-man-hapulico-ha-noi/', note: 'Bể nước mặn bốn mùa nổi tiếng tại Nguyễn Huy Tưởng' },
      { label: 'Review Bể bơi Bộ Công An', href: '/be-boi-bo-cong-an/', note: 'Thông tin địa chỉ, giờ mở và lớp học quanh Nguyễn Trãi' },
      { label: 'Danh bạ Phường Thanh Xuân', href: '/hoc-boi-ha-noi/thanh-xuan/', note: 'Tổng hợp bể bơi và HLV dạy kèm tại Thanh Xuân' }
    ],
    faqs: [
      { question: 'Bể bơi nước mặn Hapulico có khác gì bể clo thông thường?', answer: 'Hồ sử dụng hệ thống điện phân muối tạo chất khử trùng dịu hơn, giảm mùi hắc và hạn chế khô da, đỏ mắt cho trẻ em.' },
      { question: 'Hapulico Thanh Xuân có chỗ gửi ô tô cho khách ngoài đến học bơi không?', answer: 'Có tầng hầm gửi xe máy và ô tô tại tòa nhà Hapulico; bạn nên hỏi trước cổng xuống hầm gần khu bể bơi để đi lại nhanh nhất.' }
    ]
  },
  'hoc-boi-khanh-hoa': {
    lead: 'Thông tin hồ bơi và lớp học bơi tại Khánh Hòa (gồm Nha Trang, Cam Ranh, Ninh Hòa, Vạn Ninh và khu vực Phan Rang), từ bể truyền thống Yersin đến bể trường sĩ quan và các hồ nước ấm/suối khoáng.',
    insights: [
      'Tại tỉnh Khánh Hòa có bờ biển dài, phụ huynh cực kỳ chú trọng trang bị cho con em kỹ năng đứng nước, thả nổi ngửa và bơi ếch đường dài để tự bảo vệ mình khi đi biển.',
      'Ngoài các hồ trung tâm Nha Trang như Yersin (10–12 Yersin), Không Quân (75/1 Minh Khai) và Venus VCN Phước Hải, các huyện/thị xã như Cam Ranh, Vạn Ninh và khu vực Phan Rang cũng có các bể dịch vụ và khách sạn nhận kèm riêng.'
    ],
    quickLinks: [
      { label: 'Danh bạ học bơi Khánh Hòa', href: '/hoc-boi-khanh-hoa/', note: 'Tra cứu bể bơi toàn tỉnh Khánh Hòa sau sáp nhập' },
      { label: 'Bể Trường Sĩ quan Thông tin', href: '/ho-boi-truong-si-quan-thong-tin-nha-trang/', note: 'Review địa điểm tập bơi tiêu chuẩn tại Nha Trang' },
      { label: 'Danh bạ P. Nam Nha Trang', href: '/hoc-boi-khanh-hoa/nam-nha-trang/', note: 'Cụm bể bơi khu VCN Phước Hải – Nam Nha Trang' }
    ],
    faqs: [
      { question: 'Hồ bơi Yersin Nha Trang nằm ở đâu và phù hợp đối tượng nào?', answer: 'Nằm tại 10–12 Yersin (trung tâm Nha Trang), là hồ bơi công lập lâu năm có cả khu dạy bơi phổ thông cho học sinh và lớp kèm.' },
      { question: 'Người lớn mới học ở Nha Trang muốn bể trong nhà mát mẻ thì chọn đâu?', answer: 'Có thể tham khảo hồ bơi Venus Fitness VCN Phước Hải (tầng 4 CT2) hoặc các hồ bơi khách sạn lớn có mái che/không gian thoáng.' }
    ]
  },
  'nha-trang': {
    lead: 'Review cụ thể các điểm bơi và trung tâm dạy bơi tại TP. Nha Trang cũ (nay phân chia thành các phường Nha Trang, Bắc Nha Trang, Nam Nha Trang, Tây Nha Trang), nổi bật với Trường Sĩ quan Thông tin, Yersin và Venus VCN Phước Hải.',
    insights: [
      'Khi tìm kiếm bể bơi ở Nha Trang theo địa giới hành chính mới, nhiều người vẫn quen gọi tên cũ như Vạn Thạnh, Phước Hải, Vĩnh Hải hay Vĩnh Ngọc. Trên thực tế, cụm bể trung tâm quanh đường Yersin – Nguyễn Thị Minh Khai – Tố Hữu nằm cách nhau chỉ 5–10 phút xe máy.',
      'Nếu cho trẻ nhỏ hoặc người sợ nước tập, nên chọn các bể có độ sâu 1,0–1,4m hoặc đi ca sáng sớm trước khi gió biển lên mạnh.'
    ],
    quickLinks: [
      { label: 'Bể Trường Sĩ quan Thông tin', href: '/ho-boi-truong-si-quan-thong-tin-nha-trang/', note: 'Cơ sở tập luyện chuẩn thể thao quân đội tại Nha Trang' },
      { label: 'Danh bạ Phường Nha Trang', href: '/hoc-boi-khanh-hoa/nha-trang/', note: 'Cập nhật hồ bơi khu vực trung tâm Nha Trang' },
      { label: 'Danh bạ P. Tây Nha Trang', href: '/hoc-boi-khanh-hoa/tay-nha-trang/', note: 'Điểm bơi quanh Vĩnh Ngọc, Vĩnh Thạnh, Phương Sài' }
    ],
    faqs: [
      { question: 'Bể bơi Trường Sĩ quan Thông tin Nha Trang có cho người ngoài vào học không?', answer: 'Cần liên hệ kiểm tra lịch mở cửa cho khách dân sự theo từng thời kỳ hoặc đăng ký qua các lớp học bơi có liên kết hợp lệ tại trường.' },
      { question: 'Khu vực VCN Phước Hải (Nam Nha Trang) có bể bơi trong nhà không?', answer: 'Có hồ bơi Venus Fitness & Yoga tại tầng 4 tòa nhà CT2 VCN Phước Hải thuận tiện cho cư dân khu đô thị và các phường lân cận.' }
    ]
  },
  'bac-tu-liem': {
    lead: 'Review các bể bơi và địa điểm học bơi tại khu vực Bắc Từ Liêm (Hà Nội) gồm Bể bơi ĐH Công nghiệp Hà Nội (Nhổn), Học viện Cảnh sát Nhân dân, Học viện Tài chính và Học viện Kỹ thuật Quân sự.',
    insights: [
      'Bắc Từ Liêm là nơi tập trung nhiều trường đại học và học viện lớn nên hệ thống bể bơi 50m tại đây rất rộng, giá vé sinh viên – khách ngoài thuộc nhóm dễ tiếp cận nhất Hà Nội.',
      'Lưu ý với các bể học viện (Tài chính, Cảnh sát, KTQS): vì gắn với khuôn viên đào tạo, bạn cần mang theo CCCD/giấy tờ tùy thân nếu cổng bảo vệ yêu cầu và hỏi trước giờ mở cửa cho khách bên ngoài.'
    ],
    quickLinks: [
      { label: 'Bể bơi ĐH Công nghiệp Hà Nội', href: '/dia-diem-hoc-boi/be-boi-dh-cong-nghiep-ha-noi-ha-noi/', note: 'Bể rộng rãi khu vực Nhổn – Minh Khai' },
      { label: 'Bể Học viện KT Quân sự', href: '/be-boi-hoc-vien-ky-thuat-quan-su/', note: 'Điểm bơi quen thuộc khu vực Hoàng Quốc Việt – Cổ Nhuế' },
      { label: 'Bể Học viện Tài chính', href: '/be-boi-hoc-vien-tai-chinh/', note: 'Bể phục vụ sinh viên & cư dân khu Đức Thắng' }
    ],
    faqs: [
      { question: 'Cư dân khu Cổ Nhuế – Hoàng Quốc Việt nên học bơi tại đâu gần nhất?', answer: 'Bể bơi Học viện Kỹ thuật Quân sự (236 Hoàng Quốc Việt) và các bể bốn mùa lân cận khu Green Stars (Phạm Văn Đồng) là hai điểm di chuyển nhanh nhất.' },
      { question: 'Bể ĐH Công nghiệp Hà Nội có mở cửa cả mùa đông không?', answer: 'Cần xác nhận lịch vận hành từng mùa với ban quản lý khu thể thao ĐH Công nghiệp; bể ngoài trời thường mở mạnh vào mùa hè – thu.' }
    ]
  },
  'binh-thanh': {
    lead: 'Tổng hợp review các hồ bơi tại Quận Bình Thạnh cũ (TP.HCM): Hồ bơi Hải Quân, Đại Đồng, Văn Thánh, Lido và Trường ĐH Giao thông Vận tải — đáp ứng từ bơi tập thể lực đến kèm 1:1.',
    insights: [
      'Bình Thạnh có vị trí giáp Quận 1, Phú Nhuận và TP. Thủ Đức nên cụm hồ quanh đường Xô Viết Nghệ Tĩnh, Nơ Trang Long và Điện Biên Phủ luôn nhộn nhịp. Hồ Hải Quân (Nguyễn Hữu Cảnh) và Đại Đồng (Nơ Trang Long) là những địa điểm nổi bật với làn bơi rộng và nhiều HLV lâu năm.',
      'Hồ Lido và Văn Thánh có không gian gần gũi, thích hợp cho gia đình và các buổi tập làm quen nước cho trẻ nhỏ.'
    ],
    quickLinks: [
      { label: 'Hồ bơi Hải Quân Bình Thạnh', href: '/dia-diem-hoc-boi/ho-boi-hai-quan-truong-hai-quan-tphcm/', note: 'Hồ bơi tiêu chuẩn dài 50m tại Nguyễn Hữu Cảnh' },
      { label: 'Hồ bơi Đại Đồng', href: '/dia-diem-hoc-boi/ho-boi-dai-dong-trung-tam-tdtt-quan-binh-thanh-tphcm/', note: 'Trung tâm TDTT Bình Thạnh, vé bình dân' },
      { label: 'Hồ bơi Văn Thánh', href: '/ho-boi-van-thanh/', note: 'Không gian xanh mát ngay khu du lịch Văn Thánh' }
    ],
    faqs: [
      { question: 'Hồ bơi nào ở Bình Thạnh có chiều dài 50m chuẩn thi đấu?', answer: 'Hồ bơi Hải Quân (12B Nguyễn Hữu Cảnh) sở hữu làn bơi 50m rộng rãi cho người tập thể lực và lớp nâng cao.' },
      { question: 'Khu vực Nơ Trang Long – Phan Đăng Lưu có hồ bơi nào giá vé rẻ?', answer: 'Hồ bơi Đại Đồng (thuộc Trung tâm TDTT Bình Thạnh) và Hồ bơi Lido (290 Nơ Trang Long) có mức giá vé lượt phổ thông rất dễ tiếp cận.' }
    ]
  },
  'dong-thap': {
    lead: 'Thông tin địa điểm bơi lội và lớp học bơi tại Đồng Tháp (gồm TP. Cao Lãnh, Sa Đéc và khu vực Mỹ Tho – Gò Công – Châu Thành sau sáp nhập), tiêu biểu với Hồ bơi THPT Nguyễn Đình Chiểu, Khu Liên hợp TDTT và Thanh Thiếu Nhi.',
    insights: [
      'Tại vùng sông nước Đồng Tháp – Tiền Giang, trang bị kỹ năng bơi lội cho trẻ em từ bậc tiểu học là yêu cầu thiết yếu mỗi mùa nước nổi và kỳ nghỉ hè. Các bể trường học trọng điểm và khu liên hợp TDTT tỉnh là nơi duy trì nước sạch và cứu hộ chuẩn mực nhất.',
      'Đối với các xã ngoại thành như Mỹ An Hưng, Gò Công Đông, người học có thể lựa chọn di chuyển theo trục QL30/QL1A về Cao Lãnh hoặc Mỹ Tho để tham gia khóa kèm bài bản.'
    ],
    quickLinks: [
      { label: 'Hồ bơi THPT Nguyễn Đình Chiểu', href: '/dia-diem-hoc-boi/ho-boi-truong-thpt-nguyen-dinh-chieu-dong-thap/', note: 'Review địa điểm học bơi uy tín tại khu vực Mỹ Tho – Đồng Tháp' },
      { label: 'Danh bạ học bơi Đồng Tháp', href: '/hoc-boi-dong-thap/', note: 'Xem toàn bộ bể bơi tại Cao Lãnh, Mỹ Tho, Sa Đéc, Gò Công' },
      { label: 'Phòng chống đuối nước trẻ em', href: '/phong-chong-duoi-nuoc-tre-em/', note: 'Kỹ năng sinh tồn bắt buộc cho học sinh vùng sông nước' }
    ],
    faqs: [
      { question: 'Phụ huynh ở Cao Lãnh có thể đăng ký học bơi cho bé tại đâu?', answer: 'Khu Liên hợp TDTT Đồng Tháp (Số 2 Duy Tân) và Nhà Thiếu nhi tỉnh Đồng Tháp (38 Điện Biên Phủ) là hai địa chỉ thường xuyên tổ chức lớp bơi hè an toàn.' },
      { question: 'Hồ bơi THPT Nguyễn Đình Chiểu có mở cho học sinh trường khác vào học không?', answer: 'Vào dịp hè và các khung giờ ngoài giờ học chính khóa, hồ có tiếp nhận học sinh đăng ký học bơi; hãy xác nhận trực tiếp tại cổng bảo vệ/quầy vé.' }
    ]
  },
  'boi-loi-tre-em': {
    lead: 'Tập hợp bài viết về lợi ích thể chất của bơi lội đối với trẻ em: hỗ trợ phát triển chiều cao, tăng sức đề kháng hô hấp, nội quy an toàn tại bể bơi trường học và mẫu đơn đăng ký học bơi chuẩn.',
    insights: [
      'Bơi lội là môn vận động toàn thân giúp giải phóng áp lực lên đĩa đệm và kích thích phát triển chiều cao tự nhiên cho trẻ từ 5–15 tuổi. Tuy nhiên, hiệu quả phụ thuộc vào việc duy trì đều đặn 2–3 buổi/tuần kèm ngủ đủ và dinh dưỡng cân bằng.',
      'Ngoài kỹ thuật, cha mẹ cần dạy trẻ tuân thủ nội quy bể bơi trường học: không chạy nhảy quanh thành bể trơn trượt, không xô đẩy bạn xuống nước và luôn báo giáo viên khi thấy chóng mặt hay ớn lạnh.'
    ],
    quickLinks: [
      { label: 'Học bơi có tăng chiều cao không?', href: '/chieu-cao/', note: 'Góc nhìn khoa học về tác động của bơi lội với xương khớp trẻ' },
      { label: 'Nội quy bể bơi trường học', href: '/noi-quy-be-boi-truong-hoc/', note: 'Những quy tắc an toàn trẻ bắt buộc phải nhớ' },
      { label: 'Khóa học bơi cho trẻ em', href: '/khoa-hoc-boi/tre-em/', note: 'Đăng ký lớp nhóm nhỏ hoặc 1:1 cho bé' }
    ],
    faqs: [
      { question: 'Bơi lội giúp trẻ tăng chiều cao tốt nhất ở kiểu bơi nào?', answer: 'Bơi sải và bơi ếch đều giúp kéo giãn cột sống và các nhóm cơ chân – lưng toàn diện; quan trọng hơn kiểu bơi là tập đúng kỹ thuật vươn người và duy trì đều đặn.' },
      { question: 'Trẻ bị viêm mũi dị ứng hoặc hen nhẹ có đi bơi được không?', answer: 'Nên tham khảo ý kiến bác sĩ nhi khoa trước; nếu bác sĩ cho phép, ưu tiên chọn bể nước ấm lọc điện phân muối ít mùi clo và lau khô, nhỏ nước muối sinh lý ngay sau khi lên bờ.' }
    ]
  },
  'tan-binh': {
    lead: 'Đánh giá chi tiết cụm hồ bơi tại khu vực Quận Tân Bình cũ (TP.HCM): Hồ bơi Triển lãm Tân Bình (67 Xuân Hồng), Hồ bơi Cộng Hòa, Etown Cộng Hòa và Trường THPT Nguyễn Thượng Hiền.',
    insights: [
      'Tân Bình là khu vực có mật độ hồ bơi tập trung dọc trục Cộng Hòa – Hoàng Văn Thụ – Xuân Hồng, rất thuận tiện cho người đi làm khu sân bay Tân Sơn Nhất và học sinh nhiều trường lớn.',
      'Lưu ý quan trọng: Hồ bơi Triển lãm Tân Bình (67 Xuân Hồng) thường đóng cửa ngày Thứ Hai hàng tuần để tổng vệ sinh, còn Etown Cộng Hòa là hồ tiện ích cao cấp khu văn phòng có quy định vé riêng.'
    ],
    quickLinks: [
      { label: 'Cẩm nang Hồ bơi Tân Bình', href: '/hoc-boi-tphcm/tan-binh/', note: 'Tổng hợp Hồ bơi Triển lãm Tân Bình, Cộng Hòa & giá vé' },
      { label: 'Review Hồ bơi Etown Cộng Hòa', href: '/ho-boi-etown-cong-hoa/', note: 'Tiện ích hồ bơi khu văn phòng Tân Bình' },
      { label: 'Hồ bơi THPT Nguyễn Thượng Hiền', href: '/ho-boi-truong-nguyen-thuong-hien/', note: 'Điểm bơi giá mềm ngã tư Bảy Hiền' }
    ],
    faqs: [
      { question: 'Hồ bơi Triển lãm Tân Bình (67 Xuân Hồng) mở cửa mấy giờ?', answer: 'Hồ mở cửa tham khảo từ 05h30–20h00 (Thứ Ba đến Chủ nhật), nghỉ Thứ Hai để thay nước và vệ sinh.' },
      { question: 'Dân văn phòng làm ở khu Cộng Hòa muốn bơi buổi trưa hoặc tối chọn hồ nào?', answer: 'Có thể chọn Hồ bơi Cộng Hòa (20 Cộng Hòa), Triển lãm Tân Bình (67 Xuân Hồng) hoặc hỏi chính sách vé của Etown Cộng Hòa.' }
    ]
  },
  'nam-tu-liem': {
    lead: 'Review các bể bơi chuẩn thi đấu và bể bốn mùa cao cấp khu vực Nam Từ Liêm (Hà Nội): Cung Thể thao Dưới nước Mỹ Đình, Bể bơi Keangnam và cụm Green Pool 24 Nguyễn Cơ Thạch.',
    insights: [
      'Nam Từ Liêm sở hữu công trình bơi lội đẳng cấp quốc gia là Cung Thể thao Dưới nước Mỹ Đình (bể trong nhà và ngoài trời 50m) cùng các bể dịch vụ cao cấp tại Keangnam Landmark 72 và Mỹ Đình 2.',
      'Do bể thi đấu Mỹ Đình sâu đều khoảng 2,0m trở lên ở khu vực bể chính, người mới hoàn toàn chưa biết bơi cần kiểm tra khu bể tập phụ hoặc học kèm 1:1 tại các bể có độ sâu 1,2–1,4m như 24 Nguyễn Cơ Thạch trước khi sang bể lớn.'
    ],
    quickLinks: [
      { label: 'Cung Thể thao Dưới nước Mỹ Đình', href: '/dia-diem-hoc-boi/cung-the-thao-duoi-nuoc-my-dinh-ha-noi/', note: 'Review bể 50m chuẩn quốc gia tại Lê Đức Thọ' },
      { label: 'Review Bể bơi Keangnam', href: '/be-boi-keangnam/', note: 'Hồ bơi khu vực Phạm Hùng – Mễ Trì' },
      { label: 'Danh bạ Phường Nam Từ Liêm', href: '/hoc-boi-ha-noi/nam-tu-liem/', note: 'Toàn bộ bể bơi Mỹ Đình – Mễ Trì – Tây Mỗ' }
    ],
    faqs: [
      { question: 'Người chưa biết bơi có nên vào bể chính 50m ở Cung Mỹ Đình tập không?', answer: 'Bể thi đấu chính khá sâu và dài; người chưa biết bơi nên học ở bể phụ nông hơn hoặc chọn bể bốn mùa khu Nguyễn Cơ Thạch, Tôn Thất Thuyết để đảm bảo tâm lý an toàn.' },
      { question: 'Khu vực Mỹ Đình có bể bốn mùa nào mở cửa cả mùa đông?', answer: 'Cung Thể thao Dưới nước Mỹ Đình (bể trong nhà) và Green Pool 24 Nguyễn Cơ Thạch đều hoạt động xuyên mùa đông.' }
    ]
  },
  'quan-10': {
    lead: 'Tổng hợp 4 hồ bơi tiêu biểu tại Quận 10 cũ (TP.HCM): Hồ bơi Kỳ Hòa, Lan Anh, Nguyễn Tri Phương và Công viên Văn hóa Lê Thị Riêng — đa dạng từ hồ công cộng giá rẻ đến hồ CLB.',
    insights: [
      'Quận 10 cũ (nay thuộc các phường Diên Hồng, Hòa Hưng, Vườn Lài) rất thuận tiện cho người học ở trung tâm vì tập trung nhiều hồ bơi chỉ cách nhau 5–10 phút di chuyển. Hồ Nguyễn Tri Phương và Lê Thị Riêng có mức vé bình dân, đông học sinh vào chiều tối.',
      'Nếu muốn không gian thoáng hơn để tập trung sửa kỹ thuật 1:1, nhiều học viên người lớn chọn cụm hồ Lan Anh (Cách Mạng Tháng 8) hoặc Kỳ Hòa.'
    ],
    quickLinks: [
      { label: 'Hồ bơi Nguyễn Tri Phương', href: '/dia-diem-hoc-boi/ho-boi-nguyen-tri-phuong-tphcm/', note: 'Điểm học quen thuộc tại 27A Đồng Nai, Q.10' },
      { label: 'Hồ bơi Lê Thị Riêng', href: '/dia-diem-hoc-boi/ho-boi-cong-vien-van-hoa-le-thi-rieng-tphcm/', note: 'Hồ bơi trong khuôn viên công viên 875 CMT8' },
      { label: 'Danh bạ P. Hòa Hưng (Q.10)', href: '/hoc-boi-tphcm/hoa-hung/', note: 'Thông tin cụm hồ Nguyễn Tri Phương – Lê Thị Riêng' }
    ],
    faqs: [
      { question: 'Hồ bơi nào ở Quận 10 giữ vệ sinh sạch và thoáng cho người lớn tập tối?', answer: 'Hồ bơi CLB Lan Anh (291 CMT8) và Nguyễn Tri Phương là hai địa điểm được nhiều người đi làm lựa chọn; nên tránh khung 17h30–18h30 nếu ngại đông.' },
      { question: 'Hồ bơi Lê Thị Riêng có bãi giữ xe thuận tiện không?', answer: 'Có bãi giữ xe ngay trong khuôn viên Công viên Văn hóa Lê Thị Riêng, thuận tiện cho phụ huynh đưa đón trẻ.' }
    ]
  },
  'long-bien': {
    lead: 'Thông tin hồ bơi và lớp học bơi khu vực Long Biên (Hà Nội) như Bể bơi Mipec Long Biên, bể bốn mùa Mai Phúc và cụm bể Việt Hưng – Olympia.',
    insights: [
      'Cư dân Long Biên có lợi thế rất lớn với các bể bơi bốn mùa nằm ngay trong các khu đô thị lớn như Mipec Riverside (Ngọc Lâm), Việt Hưng và khu vực Mai Phúc – Sài Đồng. Không gian mới, sạch đẹp và hệ thống đỗ xe thuận tiện giúp việc đưa đón trẻ học bơi trở nên nhẹ nhàng.',
      'Các gia đình quanh cầu Chương Dương – Ngọc Lâm thường chọn bể Mipec Long Biên vì vị trí sát trung tâm và nước ấm ổn định quanh năm.'
    ],
    quickLinks: [
      { label: 'Review Bể bơi Mipec Long Biên', href: '/be-boi-mipec-long-bien/', note: 'Bể bốn mùa khu vực cầu Long Biên – Ngọc Lâm' },
      { label: 'Danh bạ Phường Long Biên', href: '/hoc-boi-ha-noi/long-bien/', note: 'Xem toàn bộ bể bơi khu vực Long Biên – Việt Hưng – Bồ Đề' },
      { label: 'Danh bạ học bơi Hà Nội', href: '/hoc-boi-ha-noi/', note: 'Tra cứu bể bơi tại các quận lân cận' }
    ],
    faqs: [
      { question: 'Bể bơi Mipec Long Biên có bán vé cho người không phải cư dân tòa nhà?', answer: 'Có, bể mở cửa dịch vụ cho khách ngoài với vé lượt hoặc vé tháng; nên liên hệ quầy lễ tân tầng tiện ích để cập nhật giá vé mới nhất.' },
      { question: 'Khu vực Việt Hưng – Long Biên có bể bơi bốn mùa nào cho trẻ em?', answer: 'Khu vực này có bể bơi bốn mùa Olympia Việt Hưng, Green House CT17 và bể Mai Phúc đáp ứng nhu cầu học bơi cả mùa đông.' }
    ]
  },
  'quan-4': {
    lead: 'Cập nhật thực tế các hồ bơi khu vực Quận 4 cũ (TP.HCM): Hồ bơi Vân Đồn (Trung tâm TDTT Quận 4) và Hồ bơi Khánh Hội 2 tại Công viên Khánh Hội.',
    insights: [
      'Hồ bơi Vân Đồn (120–122 Khánh Hội) từng là điểm bơi quen thuộc bậc nhất Quận 4 nhưng có những giai đoạn tạm đóng để nâng cấp, sửa chữa hạng mục. Do đó, trước khi di chuyển đến khu vực này, người học cần kiểm tra tình trạng hoạt động của Vân Đồn và phương án dự phòng là Hồ bơi Khánh Hội 2 (trong Công viên Khánh Hội).',
      'Với vị trí sát cầu Calmette và cầu Khánh Hội, người học ở Quận 4 cũng dễ dàng di chuyển sang Hồ bơi Yết Kiêu (Q.1) hoặc Lam Sơn (Q.5) chỉ trong 10 phút.'
    ],
    quickLinks: [
      { label: 'Review Hồ bơi Vân Đồn Q.4', href: '/dia-diem-hoc-boi/ho-boi-van-don-trung-tam-tdtt-quan-4-tphcm/', note: 'Thông tin cụm hồ Quận 4 & lưu ý kiểm tra bảo trì' },
      { label: 'Danh bạ khu vực Quận 4', href: '/hoc-boi-tphcm/quan-4/', note: 'Cập nhật hồ Khánh Hội 2, Vân Đồn và địa chỉ liên hệ' },
      { label: 'Hồ bơi Yết Kiêu Quận 1', href: '/dia-diem-hoc-boi/ho-boi-yet-kieu-trung-tam-the-thao-duoi-nuoc-yet-kieu-tphcm/', note: 'Lựa chọn thay thế cách cầu Khánh Hội 5 phút' }
    ],
    faqs: [
      { question: 'Hiện tại ở Quận 4 ngoài hồ Vân Đồn còn hồ bơi công cộng nào hoạt động?', answer: 'Hồ bơi Khánh Hội 2 nằm trong Công viên Khánh Hội là điểm bơi công cộng chính tại Quận 4; bạn nên gọi hoặc đến kiểm tra lịch mở cửa trực tiếp.' },
      { question: 'Từ Quận 4 muốn học kèm riêng 1:1 thì sang hồ nào lân cận tiện nhất?', answer: 'Hồ bơi Yết Kiêu (Q.1) và Hồ bơi Lam Sơn (Q.5) là hai hồ lớn ngay sát ranh giới Quận 4, có nhiều HLV kèm riêng.' }
    ]
  },
  'quan-5': {
    lead: 'Review cụm hồ bơi truyền thống nổi tiếng tại Quận 5 cũ (TP.HCM): Hồ bơi Lam Sơn (242 Trần Bình Trọng), Hồ bơi Tản Đà và Công viên nước Đại Thế Giới.',
    insights: [
      'Quận 5 là cái nôi của phong trào bơi lội TP.HCM với Hồ bơi Lam Sơn (sở hữu 3 hồ phân cấp rõ ràng: hồ 50m chuẩn thi đấu, hồ 25m tập luyện và hồ thiếu nhi nông an toàn) cùng Hồ bơi Tản Đà ngay trục đường sầm uất.',
      'Nhờ phân chia mực nước hợp lý, Lam Sơn phù hợp cho cả trẻ nhỏ lần đầu xuống nước lẫn người lớn luyện sức bền đường dài.'
    ],
    quickLinks: [
      { label: 'Review Hồ bơi Lam Sơn Q.5', href: '/dia-diem-hoc-boi/ho-boi-lam-son-clb-the-thao-duoi-nuoc-lam-son-tphcm/', note: 'Cụm 3 hồ bơi tiêu chuẩn tại 242 Trần Bình Trọng' },
      { label: 'Review Hồ bơi Tản Đà Q.5', href: '/dia-diem-hoc-boi/ho-boi-tan-da-tphcm/', note: 'Điểm học bơi quen thuộc gần đường Hồng Bàng' },
      { label: 'Danh bạ khu vực Quận 5', href: '/hoc-boi-tphcm/quan-5/', note: 'Xem đầy đủ hồ bơi và giáo viên tại Quận 5' }
    ],
    faqs: [
      { question: 'Hồ bơi Lam Sơn Quận 5 có khu nước nông cho trẻ em mới học không?', answer: 'Có, cụm hồ Lam Sơn thiết kế tách riêng khu hồ nhỏ cho trẻ em và người mới với độ sâu nông an toàn, cách biệt hoàn toàn với hồ thi đấu 50m.' },
      { question: 'Hồ bơi Đại Thế Giới Quận 5 có nhận dạy bơi cơ bản không?', answer: 'Có khu vực hồ nước và thường có lớp dạy bơi hè cho thiếu nhi; bạn cần xác nhận tình trạng vận hành theo từng mùa với ban quản lý.' }
    ]
  },
  'ba-ria': {
    lead: 'Thông tin hồ bơi và lớp học bơi tại khu vực Bà Rịa (TP.HCM mở rộng / Bà Rịa - Vũng Tàu cũ), trọng tâm là Hồ bơi Trung tâm Thể dục Thể thao Bà Rịa trên đường 27 Tháng 4.',
    insights: [
      'Với lợi thế đường sá thông thoáng, Hồ bơi Trung tâm TDTT Bà Rịa là điểm tập trung chính của cư dân phường Bà Rịa và các xã lân cận như Long Hải, Long Điền, Đất Đỏ.',
      'Người dân sống quanh khu vực biển Long Hải – Phước Hải nếu cần học kỹ thuật bài bản trong hồ nước ngọt có cứu hộ chuyên trách thường di chuyển khoảng 15 phút về Trung tâm TDTT Bà Rịa.'
    ],
    quickLinks: [
      { label: 'Hồ bơi TT TDTT Bà Rịa', href: '/dia-diem-hoc-boi/ho-boi-trung-tam-the-duc-the-thao-ba-ria-tphcm/', note: 'Thông tin địa chỉ đường 27 Tháng 4 và cách liên hệ' },
      { label: 'Danh bạ Phường Bà Rịa', href: '/hoc-boi-tphcm/ba-ria/', note: 'Xem thông tin bể bơi và đầu mối khu vực Bà Rịa' },
      { label: 'Danh bạ Xã Long Hải', href: '/hoc-boi-tphcm/long-hai/', note: 'Các hồ bơi resort & khu dã ngoại quanh Long Hải' }
    ],
    faqs: [
      { question: 'Hồ bơi Trung tâm TDTT Bà Rịa nằm ở đâu?', answer: 'Hồ nằm trên trục đường 27 Tháng 4, phường Bà Rịa, thuận tiện cho người dân trung tâm và khu vực Long Điền, Long Hải di chuyển tới tập luyện.' },
      { question: 'Ở Bà Rịa có lớp dạy bơi phòng chống đuối nước cho học sinh không?', answer: 'Vào dịp hè và trong năm học, cụm TDTT Bà Rịa thường có các lớp cơ bản và nâng cao do HLV tại địa phương phụ trách.' }
    ]
  },
  'hoc-boi-hai-phong': {
    lead: 'Tổng hợp thông tin bể bơi và lớp học bơi tại Hải Phòng: Bể bơi Đại học Hàng hải (Lạch Tray), Bể bơi Bến Bính, bể bốn mùa Paradise Pool và hệ thống Aqua-Tots Hải Phòng.',
    insights: [
      'Hải Phòng có đầy đủ lựa chọn từ bể bơi tiêu chuẩn đào tạo sinh viên hàng hải (ĐH Hàng hải – 484 Lạch Tray) đến bể bốn mùa nước ấm trong nhà (Paradise Pool – Lê Hồng Phong) và hệ thống dạy bơi trẻ em chuyên biệt.',
      'Với người dân các huyện ngoại thành như Tứ Kỳ, An Phú, Hà Bắc (sau sáp nhập), các bể trung tâm quận Ngô Quyền, Lê Chân, Hồng Bàng là điểm học uy tín khi cần bể bốn mùa hoặc HLV kèm 1:1.'
    ],
    quickLinks: [
      { label: 'Bể bơi ĐH Hàng hải Hải Phòng', href: '/be-boi-dai-hoc-hang-hai-hai-phong/', note: 'Review bể bơi nổi tiếng trên trục Lạch Tray' },
      { label: 'Danh bạ học bơi Hải Phòng', href: '/hoc-boi-hai-phong/', note: 'Tra cứu bể bơi theo từng xã/phường Hải Phòng mới' },
      { label: 'Khóa học bơi 1 kèm 1', href: '/khoa-hoc-boi/1-kem-1/', note: 'Hướng dẫn chọn giáo viên và hỏi rõ chi phí' }
    ],
    faqs: [
      { question: 'Mùa đông ở Hải Phòng học bơi ở bể nào có nước ấm?', answer: 'Bể bơi bốn mùa Paradise Pool (KĐT Ngã 5 – Lê Hồng Phong) và cơ sở Aqua-Tots Hải Phòng (Dương Kinh) có hệ thống gia nhiệt hoạt động cả mùa đông.' },
      { question: 'Bể bơi ĐH Hàng hải có mở cho người ngoài trường không?', answer: 'Trong mùa hoạt động, bể tiếp nhận sinh viên và khách bên ngoài theo quy định vé lượt của ban quản lý khu thể thao nhà trường.' }
    ]
  },
  'lach-tray': {
    lead: 'Thông tin điểm học bơi quanh trục đường Lạch Tray (Hải Phòng), trọng tâm là Bể bơi Trường Đại học Hàng hải Việt Nam cùng các lưu ý khung giờ, vé lượt và đối tượng phù hợp.',
    insights: [
      'Trục đường Lạch Tray – Cầu Rào tập trung nhiều trường đại học, trung học và khu dân cư đông đúc của Hải Phòng. Bể bơi ĐH Hàng hải là địa điểm gắn bó lâu năm với sinh viên và thanh thiếu niên khu vực này nhờ mặt bể rộng và phong trào bơi lội mạnh.',
      'Người mới học nên chủ động kiểm tra giờ mở cửa theo mùa (mùa hè hoạt động liên tục) và chuẩn bị sẵn kính, mũ bơi trước khi tới quầy vé.'
    ],
    quickLinks: [
      { label: 'Review Bể bơi ĐH Hàng hải', href: '/be-boi-dai-hoc-hang-hai-hai-phong/', note: 'Chi tiết vị trí Lạch Tray và lưu ý người mới' },
      { label: 'Danh bạ học bơi Hải Phòng', href: '/hoc-boi-hai-phong/', note: 'Xem thêm các bể bốn mùa tại Ngô Quyền & Dương Kinh' },
      { label: 'Hướng dẫn tự học bơi an toàn', href: '/tu-hoc-boi/', note: 'Các bước làm quen nước và thở bóng đúng cách' }
    ],
    faqs: [
      { question: 'Bể bơi khu vực Lạch Tray có dạy bơi cho người lớn chưa biết bơi không?', answer: 'Có, tại cụm bể ĐH Hàng hải và các bể lân cận trong quận Ngô Quyền đều có HLV nhận dạy bơi cơ bản cho người lớn và sinh viên.' },
      { question: 'Giờ nào bơi tại Lạch Tray đỡ đông sinh viên nhất?', answer: 'Khung giờ sáng sớm 05h30–07h30 hoặc đầu giờ chiều thường thoáng hơn so với khung 16h30–18h30.' }
    ]
  },
  'quan-8': {
    lead: 'Thông tin hồ bơi và lớp học bơi khu vực Quận 8 cũ (TP.HCM), trọng tâm là Hồ bơi Hòa Bình (Số 9 Phạm Hùng) và lưu ý ngày nghỉ thay nước hàng tuần.',
    insights: [
      'Hồ bơi Hòa Bình trên trục Phạm Hùng (gần cầu Chánh Hưng / cầu Nguyễn Tri Phương) là địa điểm học bơi quen thuộc nhất của cư dân Quận 8 và khu vực giáp ranh Bình Chánh, Quận 5.',
      'Một kinh nghiệm thực tế cực kỳ quan trọng khi đến đây: hồ thường đóng cửa ngày Thứ Hai hàng tuần để tổng vệ sinh và thay nước, vì vậy học viên cần xếp lịch học vào Thứ Ba – Chủ nhật để không bị đi nhầm ngày nghỉ.'
    ],
    quickLinks: [
      { label: 'Review Hồ bơi Hòa Bình Q.8', href: '/dia-diem-hoc-boi/ho-boi-hoa-binh-tphcm/', note: 'Thông tin 9 Phạm Hùng, giá vé và lịch bảo trì' },
      { label: 'Danh bạ P. Hòa Bình / Chánh Hưng', href: '/hoc-boi-tphcm/hoa-binh/', note: 'Cập nhật hồ bơi khu vực Quận 8 cũ sau sáp nhập' },
      { label: 'Hồ bơi Lam Sơn Quận 5', href: '/dia-diem-hoc-boi/ho-boi-lam-son-clb-the-thao-duoi-nuoc-lam-son-tphcm/', note: 'Lựa chọn thay thế cách cầu Nguyễn Tri Phương 5 phút' }
    ],
    faqs: [
      { question: 'Hồ bơi Hòa Bình (9 Phạm Hùng) có mở cửa Thứ Hai không?', answer: 'Thông thường hồ nghỉ ngày Thứ Hai để vệ sinh và xử lý nước; bạn nên gọi xác nhận hoặc sắp xếp đi từ Thứ Ba đến Chủ nhật.' },
      { question: 'Từ khu vực Quận 8 có thể sang hồ nào khác gần nhất?', answer: 'Qua cầu Nguyễn Tri Phương hoặc cầu Chữ Y là tới ngay Hồ bơi Lam Sơn (242 Trần Bình Trọng, Quận 5).' }
    ]
  },
  'boi-ech': {
    lead: 'Tài liệu kỹ thuật và kinh nghiệm học bơi ếch chuẩn từ cơ bản đến nâng cao: cách bẻ cổ chân đạp nước tạo lực đẩy, nhịp thở 1:1 nhẹ nhàng và so sánh bơi ếch với bơi sải cho người mới.',
    insights: [
      'Bơi ếch là kiểu bơi khởi đầu tối ưu cho 90% người mới và trẻ em vì mặt dễ nhô lên lấy hơi phía trước, tầm nhìn rõ ràng và tiêu tốn ít oxy hơn bơi sải hoặc bơi bướm. Nếu tập đúng kỹ thuật lướt nước (glide), bạn có thể bơi liên tục 500–1.000m mà không hụt hơi.',
      'Lỗi kỹ thuật hay gặp nhất ở người tự học bơi ếch là kéo tay quá sâu qua vai, đạp chân kiểu cắt kéo (lệch khớp gối) và không duỗi thẳng chân khép sát để tận dụng pha lướt nước sau mỗi nhịp đạp.'
    ],
    quickLinks: [
      { label: 'Hướng dẫn kỹ thuật bơi ếch', href: '/ky-thuat-boi/hoc-boi-ech/', note: 'Chi tiết 4 pha tay – thở – chân – lướt nước' },
      { label: 'Nên học bơi ếch hay bơi sải?', href: '/boi-ech-hay-boi-sai/', note: 'So sánh ưu nhược điểm cho người mới bắt đầu' },
      { label: 'Khóa học bơi cấp tốc', href: '/khoa-hoc-boi-cap-toc/', note: 'Làm chủ kỹ thuật bơi ếch trong 7–10 buổi' }
    ],
    faqs: [
      { question: 'Học bơi ếch bị đau khớp gối là do lỗi gì?', answer: 'Thường do gập đầu gối quá sát bụng hoặc xoắn trục gối thay vì xoay bẻ cổ chân ra ngoài (tạo chữ V bàn chân) khi thực hiện pha đạp.' },
      { question: 'Tại sao đạp chân ếch xong người vẫn đứng yên một chỗ?', answer: 'Nguyên nhân phổ biến là mũi bàn chân vẫn duỗi thẳng khi đạp nên nước bị trượt qua thay vì tì vào lòng bàn chân và mép trong cẳng chân.' }
    ]
  },
  'kien-thuc-boi-loi': {
    lead: 'Kho kiến thức nền tảng về bơi lội: từ tiêu chuẩn thiết kế bể bơi trường học, chứng chỉ huấn luyện viên – cứu hộ đến lợi ích sức khỏe, lộ trình thời gian biết bơi và kinh nghiệm chọn lớp cho từng độ tuổi.',
    insights: [
      'Hiểu đúng bản chất kỹ thuật, quy chuẩn an toàn hồ bơi và tiêu chuẩn đào tạo giúp cả phụ huynh lẫn người trực tiếp làm công tác giảng dạy đưa ra quyết định chính xác hơn thay vì chọn theo cảm tính.',
      'Chuyên mục tổng hợp các bài phân tích chuyên sâu có dẫn chiếu tiêu chuẩn thiết kế bể, yêu cầu pháp lý về cứu hộ và dữ liệu thực tiễn tại các trung tâm dạy bơi Việt Nam.'
    ],
    quickLinks: [
      { label: 'Lợi ích của việc học bơi', href: '/loi-ich-cua-viec-hoc-boi/', note: 'Phân tích tác động lên tim mạch, hô hấp và xương khớp' },
      { label: 'Học bơi mất bao lâu?', href: '/hoc-boi-mat-bao-lau/', note: 'Ước lượng số buổi thực tế theo độ tuổi và tâm lý' },
      { label: 'Chứng chỉ cứu hộ bể bơi', href: '/chung-chi-cuu-ho-be-boi/', note: 'Tiêu chuẩn an toàn vận hành cơ sở bơi lội' }
    ],
    faqs: [
      { question: 'Một bể bơi trường học đạt chuẩn cần những yếu tố an toàn gì?', answer: 'Cần có mực nước phù hợp độ tuổi (thường 0,6–1,2m cho tiểu học), hệ thống lọc tuần hoàn đảm bảo chất lượng nước, biển báo độ sâu, áo phao cứu hộ và nhân sự có chứng chỉ cứu đuối.' },
      { question: 'Mỗi tuần nên đi bơi bao nhiêu buổi để cải thiện thể lực tốt nhất?', answer: 'Duy trì 2–3 buổi/tuần, mỗi buổi 45–60 phút giúp tăng dung tích sống phổi và sức bền tim mạch mà không gây quá tải khớp vai.' }
    ]
  },
  'huan-luyen-vien-boi': {
    lead: 'Thông tin nghề nghiệp và tiêu chuẩn đánh giá huấn luyện viên bơi lội: điều kiện học chứng chỉ dạy bơi – cứu hộ, vai trò của HLV chuyên môn và cách chọn thầy/cô dạy phù hợp cho phụ nữ, mẹ bầu và trẻ em.',
    insights: [
      'Một người biết bơi giỏi chưa chắc đã là một giáo viên dạy bơi tốt. Kỹ năng sư phạm dưới nước đòi hỏi biết quan sát lỗi sai từ góc nhìn dưới mặt nước, chia nhỏ bài tập cho người nhát nước và nắm vững quy trình ứng phó khi học viên sặc nước hoặc hoảng loạn.',
      'Khi tìm huấn luyện viên tại bể, phụ huynh nên hỏi rõ chứng chỉ chuyên môn (cử nhân TDTT, chứng chỉ HLV/cứu hộ) và thống nhất cụ thể giáo viên có xuống nước trực tiếp hướng dẫn trong 3–5 buổi đầu hay không.'
    ],
    quickLinks: [
      { label: 'Đội ngũ HLV Swim For Life', href: '/doi-ngu-hlv/', note: 'Hồ sơ chuyên môn và kinh nghiệm giảng dạy của đội ngũ' },
      { label: 'Học chứng chỉ dạy bơi ở đâu?', href: '/hoc-chung-chi-day-boi/', note: 'Điều kiện, cơ quan cấp chứng chỉ và quy trình thi' },
      { label: 'Chọn HLV nữ hay nam?', href: '/gv-nam-nu/', note: '4 yếu tố giúp người học thoải mái và tiến bộ nhanh' }
    ],
    faqs: [
      { question: 'Để mở lớp dạy bơi hợp pháp cần những chứng chỉ gì?', answer: 'Theo quy định thể thao, người trực tiếp hướng dẫn cần có bằng cấp chuyên ngành TDTT hoặc giấy chứng nhận chuyên môn/chứng chỉ huấn luyện viên bơi lội và chứng chỉ cứu hộ bể bơi do cơ quan có thẩm quyền cấp.' },
      { question: 'Tại sao nhiều phụ huynh ưu tiên HLV xuống nước kèm trực tiếp?', answer: 'HLV đứng dưới nước có thể đỡ nâng trực tiếp ở vùng hông, giữ an toàn tâm lý ngay khi trẻ mất thăng bằng và chỉnh góc cổ chân/cánh tay chính xác hơn đứng trên bờ hô.' }
    ]
  },
  'quan-3': {
    lead: 'Thông tin hồ bơi và lớp học bơi khu vực Quận 3 cũ (TP.HCM), trọng tâm tại Hồ bơi Kỳ Đồng (40 Kỳ Đồng) cùng các lựa chọn liền kề như FOSCO (Bà Huyện Thanh Quan) và Victory (Võ Văn Tần).',
    insights: [
      'Khu vực Quận 3 cũ (nay thuộc phường Nhiêu Lộc, Xuân Hòa, Bàn Cờ) có Hồ bơi Kỳ Đồng với ưu điểm sạch sẽ, phân làn gọn và có mái che một phần nên rất được dân văn phòng và gia đình yêu thích.',
      'Các hồ khách sạn hoặc cơ quan như FOSCO (40 Bà Huyện Thanh Quan) mang lại không gian yên tĩnh hơn so với hồ công cộng đông người, thích hợp cho lớp kèm 1:1 người lớn và trẻ em.'
    ],
    quickLinks: [
      { label: 'Review Hồ bơi Kỳ Đồng Q.3', href: '/dia-diem-hoc-boi/ho-boi-ky-dong-tphcm/', note: 'Chi tiết 40 Kỳ Đồng, giờ mở cửa và lưu ý đặt lớp' },
      { label: 'Hồ bơi FOSCO Quận 3', href: '/dia-diem-hoc-boi/ho-boi-fosco-tphcm/', note: 'Hồ bơi yên tĩnh tại 40 Bà Huyện Thanh Quan' },
      { label: 'Danh bạ khu vực Quận 3', href: '/hoc-boi-tphcm/quan-3/', note: 'Xem toàn bộ địa điểm và liên hệ khu vực Quận 3' }
    ],
    faqs: [
      { question: 'Hồ bơi Kỳ Đồng có khu vực cho trẻ em chưa biết bơi không?', answer: 'Có khu vực mực nước vừa phải dành cho người mới và trẻ em học bơi; nên tránh các giờ cao điểm chiều tối hoặc hỏi lịch lớp nhóm nhỏ vào buổi sáng.' },
      { question: 'Hồ bơi FOSCO có mở cho người ngoài vào mua vé tập tự do?', answer: 'Cần liên hệ quầy quản lý hồ tại 40 Bà Huyện Thanh Quan để hỏi giờ tiếp nhận khách ngoài và lịch lớp kèm hiện có.' }
    ]
  },
  'quan-7': {
    lead: 'Tổng hợp hồ bơi và lớp học bơi khu vực Quận 7 cũ (TP.HCM): Bể bơi Trường ĐH Tôn Đức Thắng, cụm hồ Phú Mỹ Hưng (Maia Club nước mặn, Sky Garden 2), Hoàng Anh Gia Lai và Khu chế xuất Tân Thuận.',
    insights: [
      'Quận 7 cũ (nay gồm các phường Tân Hưng, Tân Mỹ, Tân Thuận, Phú Thuận) có hệ thống hồ bơi phân bố rõ giữa hồ trường đại học/công cộng (ĐH Tôn Đức Thắng, KCX Tân Thuận) và hồ nước mặn, hồ nội khu Phú Mỹ Hưng.',
      'Tại các hồ nội khu căn hộ như Sky Garden 2 hay Golden Star, người ngoài cần xác nhận quy định khách đi kèm và bảo lãnh huấn luyện viên trước khi đăng ký.'
    ],
    quickLinks: [
      { label: 'Hồ bơi ĐH Tôn Đức Thắng', href: '/ho-boi-dai-hoc-ton-duc-thang/', note: 'Hồ bơi tiêu chuẩn tại 19 Nguyễn Hữu Thọ, Tân Phong' },
      { label: 'Hồ nước mặn Maia Club', href: '/dia-diem-hoc-boi/ho-boi-nuoc-man-maia-club-phu-my-hung-tphcm/', note: 'Hồ nước mặn không gian thoáng tại Phú Mỹ Hưng' },
      { label: 'Danh bạ P. Tân Hưng (Q.7)', href: '/hoc-boi-tphcm/tan-hung/', note: 'Cập nhật cụm hồ bơi Tân Phong – Tân Quy – Tân Kiểng' }
    ],
    faqs: [
      { question: 'Sinh viên và người ngoài có vào được hồ bơi ĐH Tôn Đức Thắng không?', answer: 'Có thể liên hệ cổng quản lý nhà thi đấu & hồ bơi ĐH Tôn Đức Thắng để kiểm tra khung giờ nhận khách ngoài và giá vé lượt hiện hành.' },
      { question: 'Khu Phú Mỹ Hưng có hồ bơi nước mặn nào mở dịch vụ?', answer: 'Maia Club (19 Tôn Dật Tiên) là hồ bơi nước mặn nổi tiếng trong khu Phú Mỹ Hưng; hãy kiểm tra vé lượt hoặc gói hội viên trước khi đến.' }
    ]
  },
  'tu-hoc-boi': {
    lead: 'Hướng dẫn tự học bơi an toàn theo lộ trình từng bước: các bài tập trên cạn chuẩn hóa động tác trước khi xuống nước, cách tập thở bóng, thả nổi ngửa tự đứng lại và nguyên tắc kiểm soát rủi ro.',
    insights: [
      'Tự học bơi hoàn toàn khả thi nếu bạn biết cách tập từ cạn xuống nước và luôn chọn khu vực nước nông ngang ngực, có nhân viên cứu hộ quan sát. Tập động tác tay – chân trên cạn giúp não ghi nhớ biên độ chuyển động trước khi phải đối phó với áp lực nước.',
      'Tuy nhiên, tự học dễ bị kéo dài thời gian sửa lỗi hoặc sinh tâm lý sợ khi vô tình sặc nước. Nếu sau 4–5 buổi tự tập vẫn chưa thở nhịp nhàng được dưới nước, bạn nên đăng ký 2–3 buổi kèm HLV để mở khóa điểm nghẽn.'
    ],
    quickLinks: [
      { label: 'Hướng dẫn tự học bơi chi tiết', href: '/tu-hoc-boi/', note: 'Quy trình 5 bước tự tập ở hồ nông an toàn' },
      { label: 'Các bài tập bơi trên cạn', href: '/hoc-boi-tren-can/', note: 'Khởi động và mô phỏng tay ếch, chân sải tại nhà' },
      { label: 'Kỹ thuật học nổi cho người mới', href: '/hoc-noi/', note: 'Bí quyết thả lỏng cổ vai để tự nổi trên mặt nước' }
    ],
    faqs: [
      { question: 'Tự học bơi một mình có nguy hiểm không?', answer: 'Không bao giờ tự tập ở ao hồ tự nhiên hoặc bể không có người giám sát. Chỉ tự tập ở bể bơi công cộng có cứu hộ, đứng ở vùng nước ngang ngực và luôn có bạn đồng hành càng tốt.' },
      { question: 'Bước khó nhất khi tự học bơi là gì?', answer: 'Đa số người tự học vướng ở bước thở ra bằng mũi dưới nước và bình tĩnh đứng chân lại từ tư thế nằm sấp khi hết hơi.' }
    ]
  },
  'hoc-boi-co-ban': {
    lead: 'Tất cả thông tin nền tảng cho người bắt đầu học bơi và học sinh phổ thông: giáo trình bơi cơ bản, thủ tục xin chứng chỉ bơi học đường, mẫu đơn miễn môn khi có lý do sức khỏe và cách chọn khóa học đầu tiên.',
    insights: [
      'Bơi cơ bản không đòi hỏi thể lực vận động viên mà tập trung vào 3 năng lực cốt lõi: giữ nhịp thở ổn định không sặc, thả nổi/đứng nước tự cứu trong vài chục giây và di chuyển tiến tới bằng một kiểu bơi hoàn chỉnh (thường là bơi ếch).',
      'Với học sinh cần thi lấy chứng chỉ phổ cập hoặc kiểm tra thể chất ở trường, việc nắm chắc kỹ năng thở và bơi đúng cự ly quy định (25m–50m) giúp các em hoàn thành bài thi nhẹ nhàng.'
    ],
    quickLinks: [
      { label: 'Khóa học bơi cơ bản', href: '/khoa-hoc-boi/', note: 'Lựa chọn chương trình phù hợp cho trẻ em & người lớn' },
      { label: 'Chứng chỉ học bơi là gì?', href: '/chung-chi-hoc-boi/', note: 'Điều kiện thi cấp chứng chỉ bơi cho học sinh' },
      { label: 'Mẫu đơn xin miễn học bơi', href: '/don-xin-mien-hoc-boi/', note: 'Hướng dẫn thủ tục khi học sinh có bệnh lý không thể xuống nước' }
    ],
    faqs: [
      { question: 'Học bơi cơ bản gồm những nội dung nào?', answer: 'Bao gồm làm quen nước, nín – thở dưới nước, thả nổi sấp/ngửa, kỹ năng đứng lại an toàn, đứng nước cơ bản và 1 kiểu bơi hoàn chỉnh (thường là bơi ếch).' },
      { question: 'Chứng chỉ bơi học đường yêu cầu bơi tối thiểu bao nhiêu mét?', answer: 'Tùy quy định từng trường/địa phương, phổ biến yêu cầu bơi được tối thiểu 25m và biết kỹ năng tự nổi hoặc đứng nước 60–90 giây.' }
    ]
  },
  'dung-cu-boi': {
    lead: 'Cẩm nang chọn mua dụng cụ học bơi chuẩn kỹ thuật: cách phân biệt kính bơi chống mờ UV, mũ bơi silicone, đồ bơi kháng clo, phao lưng – ván tập và địa chỉ shop đồ bơi uy tín tại Hà Nội, TP.HCM.',
    insights: [
      'Đồ bơi cotton thông thường khi thấm nước sẽ nặng trĩu và chảy xệ, làm tăng lực cản và cản trở động tác đạp chân của học viên. Đầu tư một bộ đồ bơi polyester/PBT kháng clo và chiếc kính bơi hút khí tốt giúp buổi tập đầu tiên dễ chịu hơn rất nhiều.',
      'Lưu ý với phao tập: người mới nên dùng ván tay (kickboard) hoặc phao lưng hỗ trợ đúng bài tập kỹ thuật theo hướng dẫn HLV, hạn chế lạm dụng phao tròn hoặc phao tay dễ gây sai tư thế nổi.'
    ],
    quickLinks: [
      { label: 'Dụng cụ học bơi cần thiết', href: '/dung-cu-hoc-boi/', note: 'Checklist đồ cần mang theo từ buổi học đầu tiên' },
      { label: 'Mua đồ học bơi ở đâu?', href: '/mua-do-boi/', note: 'Địa chỉ shop uy tín Hà Nội, TP.HCM & mức giá chuẩn' },
      { label: 'Chọn kính bơi cận cho người học', href: '/kinh-can/', note: 'Cách chọn độ cận kính bơi chuẩn không gây choáng' }
    ],
    faqs: [
      { question: 'Kính bơi bị đọng hơi nước mờ mịt thì xử lý thế nào?', answer: 'Không lấy tay lau hoặc chà mặt trong tròng kính vì sẽ làm hỏng lớp phủ chống sương mù; chỉ nhúng nhẹ qua nước hồ trước khi đeo hoặc dùng dung dịch anti-fog chuyên dụng.' },
      { question: 'Trẻ em đi học bơi nên dùng mũ bơi vải hay mũ silicone?', answer: 'Mũ vải dễ đội không giật tóc cho bé mới tập, còn mũ silicone ôm sát giữ tóc khô và giảm lực cản tốt hơn cho bé có tóc dài hoặc tập nâng cao.' }
    ]
  },
  'kinh-nghiem-hoc-boi': {
    lead: 'Đúc kết kinh nghiệm thực chiến từ hàng nghìn học viên tại Swim For Life: cách vượt qua tâm lý sợ nước buổi đầu, mẹo chọn giờ đi bơi đỡ đông, chuẩn bị thể lực trước khi xuống hồ và tối ưu hiệu quả từng buổi tập.',
    insights: [
      'Kinh nghiệm quan trọng nhất để không bỏ cuộc khi học bơi là đi đều 2–3 buổi/tuần trong 3 tuần đầu tiên. Nếu học cách nhật quá xa (mỗi tuần chỉ 1 buổi), cảm giác nước mới hình thành sẽ bị mất đi và buổi sau phải tập lại từ đầu.',
      'Bên cạnh đó, ăn nhẹ trước khi xuống hồ khoảng 60–90 phút và khởi động kỹ trên cạn giúp bạn tránh hạ đường huyết hoặc chuột rút trong 30 phút tập cuối.'
    ],
    quickLinks: [
      { label: 'Những điều cần lưu ý khi học bơi', href: '/nhung-dieu-can-luu-y-khi-hoc-boi/', note: 'Checklist an toàn trước, trong và sau buổi tập' },
      { label: 'Học bơi có khó không?', href: '/hoc-boi-co-kho-khong/', note: 'Phá bỏ 5 lầm tưởng phổ biến của người mới' },
      { label: 'Kinh nghiệm học bơi nhanh nhất', href: '/cach-hoc-boi-nhanh-nhat/', note: '3 mẹo rút ngắn thời gian làm chủ mặt nước' }
    ],
    faqs: [
      { question: 'Nên ăn gì và ăn trước khi xuống bể bao lâu?', answer: 'Nên ăn nhẹ (chuối, bánh mì, sữa chua) trước khi bơi khoảng 60 phút; tránh để bụng quá đói dễ tụt đường huyết hoặc ăn quá no gây tức bụng khi nằm sấp.' },
      { question: 'Đi bơi xong bị ù tai hoặc nước vào tai làm sao cho ra?', answer: 'Nghiêng đầu về bên tai bị nước vào, kéo nhẹ vành tai lên trên và nhún nhẹ hoặc nhảy lò cò tại chỗ; không dùng tăm bông chọc sâu dễ trầy ống tai.' }
    ]
  },
  'boi-co-ban': {
    lead: 'Lộ trình bơi cơ bản dành cho người mới hoàn toàn: từ bài tập làm quen nước, giáo trình chi tiết từng buổi, video thị phạm đến cách ghép hoàn thiện kiểu bơi đầu tiên vững chắc và tiết kiệm sức.',
    insights: [
      'Người mới thường mắc sai lầm khi cố bơi nhanh ngay trong 3 buổi đầu. Trong bơi cơ bản, nhịp chậm – thở hết hơi dưới nước – thả lỏng khớp vai quan trọng gấp nhiều lần tốc độ tay chân.',
      'Hãy xem kỹ video minh họa trước khi ra bể, sau đó thực hành chậm theo từng phân đoạn 10–15m ở khu nước đứng chân được để xây dựng sự tự tin bền vững.'
    ],
    quickLinks: [
      { label: 'Giáo trình học bơi cơ bản', href: '/giao-trinh-hoc-boi/', note: 'Phân bổ nội dung từ buổi 1 đến buổi 12' },
      { label: 'Hướng dẫn cách học bơi chuẩn', href: '/cach-hoc-boi/', note: 'Hướng dẫn từng bước cho người mới' },
      { label: 'Lớp học bơi cho người lớn', href: '/lop-hoc-boi-cho-nguoi-lon/', note: 'Lộ trình thực tế cho người đi làm bận rộn' }
    ],
    faqs: [
      { question: 'Học bơi cơ bản mất bao nhiêu buổi là biết bơi?', answer: 'Thông thường khoảng 8–12 buổi đối với người lớn và trẻ từ 7 tuổi trở lên; người sợ nước nhiều năm hoặc trẻ 4–6 tuổi có thể cần 12–16 buổi.' },
      { question: 'Chưa biết thả nổi có học chân tay luôn được không?', answer: 'Không nên bỏ qua bước thả nổi, vì cảm giác cân bằng khi nằm ngang trên mặt nước là nền tảng giúp bạn không bị chìm hông khi ghép chân tay.' }
    ]
  },
  'chung-chi-boi': {
    lead: 'Thông tin đầy đủ về chứng chỉ học bơi cho học sinh, điều kiện kiểm tra thực hành (cự ly bơi & đứng nước), chứng chỉ cứu hộ bể bơi và chứng chỉ hành nghề giảng dạy bơi lội.',
    insights: [
      'Hiện nay nhiều trường học và phòng giáo dục tổ chức kiểm tra, cấp giấy chứng nhận hoàn thành chương trình bơi an toàn/phổ cập bơi cho học sinh tiểu học và THCS. Trong khi đó, giáo viên dạy bơi và nhân viên cứu hộ cần chứng chỉ nghiệp vụ do Sở VH-TT hoặc Hiệp hội Thể thao Dưới nước cấp.',
      'Chuẩn bị đúng yêu cầu bài thi giúp học viên tránh mất thời gian thi lại và đảm bảo giá trị pháp lý của văn bằng khi sử dụng cho học bạ hoặc hồ sơ nghề nghiệp.'
    ],
    quickLinks: [
      { label: 'Chứng chỉ học bơi cho học sinh', href: '/chung-chi-hoc-boi/', note: 'Quy trình thi, cự ly đánh giá và lưu ý chuẩn bị' },
      { label: 'Học chứng chỉ dạy bơi', href: '/hoc-chung-chi-day-boi/', note: 'Lộ trình đào tạo HLV chuyên môn hợp lệ' },
      { label: 'Chứng chỉ cứu hộ bể bơi', href: '/chung-chi-cuu-ho-be-boi/', note: 'Nghiệp vụ cứu đuối và sơ cấp cứu dưới nước' }
    ],
    faqs: [
      { question: 'Chứng chỉ bơi học sinh và chứng chỉ HLV dạy bơi có khác nhau không?', answer: 'Khác hoàn toàn: chứng chỉ học sinh chứng nhận đạt kỹ năng bơi phổ cập/an toàn cá nhân; còn chứng chỉ HLV/cứu hộ là điều kiện chuyên môn để hành nghề tại cơ sở thể thao.' },
      { question: 'Học xong khóa cơ bản ở Swim For Life có thi được chứng chỉ ở trường không?', answer: 'Khi hoàn thành khóa học bơi cơ bản và vững kỹ năng đứng nước, học viên đủ năng lực vượt qua bài kiểm tra bơi 25–50m tại trường.' }
    ]
  },
  'giao-trinh-boi': {
    lead: 'Cấu trúc giáo trình dạy bơi khoa học chia theo từng giai đoạn: từ bài tập trên cạn, kiểm soát hơi thở, thả nổi sấp – ngửa, kỹ thuật chân – tay đến ghép chu kỳ bơi hoàn chỉnh và lộ trình ôn luyện.',
    insights: [
      'Một giáo trình tốt không dồn tất cả động tác vào cùng một buổi mà tách thành các bài tập nhỏ (drills) có mục tiêu đo lường được. Ví dụ: buổi 1–2 thuần thục thở bong bóng 10 lần liên tiếp; buổi 3–4 lướt nước thẳng người chạm vạch 5m.',
      'Phụ huynh và người tự học có thể dùng bộ giáo trình trên trang để theo dõi tiến độ từng buổi của bản thân hoặc của con khi học cùng HLV.'
    ],
    quickLinks: [
      { label: 'Giáo trình học bơi chi tiết', href: '/giao-trinh-hoc-boi/', note: 'Khung giáo án theo từng buổi từ cơ bản' },
      { label: 'Lộ trình học bơi toàn diện', href: '/lo-trinh-hoc-boi/', note: 'Thứ tự học từ làm quen nước đến nâng cao 4 kiểu' },
      { label: 'Bài tập bơi trên cạn', href: '/hoc-boi-tren-can/', note: 'Tập động tác chuẩn ở nhà trước khi xuống hồ' }
    ],
    faqs: [
      { question: 'Giáo trình cho trẻ em 5 tuổi và người lớn 35 tuổi có giống nhau không?', answer: 'Nguyên lý kỹ thuật giống nhau nhưng nhịp độ giảng dạy khác nhau: trẻ 5 tuổi cần lồng ghép trò chơi làm quen nước nhiều hơn, còn người lớn tập trung giải tỏa gồng cơ và nắm rõ cơ học động tác.' },
      { question: 'Nếu nghỉ 2 tuần giữa khóa có bị gián đoạn giáo trình không?', answer: 'Nếu nghỉ giữa chừng, buổi quay lại nên dành 15 phút đầu ôn lại cảm giác thở và thả nổi trước khi học bài mới.' }
    ]
  },
  'an-toan-duoi-nuoc': {
    lead: 'Trang bị kỹ năng an toàn dưới nước toàn diện cho học sinh tiểu học, trẻ nhỏ và người mới: quy tắc trước khi xuống hồ, xử lý tình huống bất ngờ, chọn khu vực nước phù hợp và phòng tránh rủi ro đuối nước.',
    insights: [
      'Biết bơi theo kiểu là điều kiện cần, nhưng khả năng xử lý bình tĩnh khi bất ngờ rơi xuống nước, bị tụt kính hoặc vướng dòng nước mới là điều kiện đủ của an toàn dưới nước.',
      'Ngay từ những buổi đầu tiên, giáo viên cần hướng dẫn trẻ biết xoay người nằm ngửa lấy hơi, tự bơi vào bám thành bể gần nhất và tuyệt đối không nhảy ùm xuống cứu bạn bằng tay không.'
    ],
    quickLinks: [
      { label: 'Dạy bơi học sinh tiểu học', href: '/day-boi-hoc-sinh-tieu-hoc/', note: 'Phương pháp trang bị kỹ năng an toàn lứa tuổi 6–11' },
      { label: 'Trẻ mấy tuổi học bơi an toàn?', href: '/tre-may-tuoi-hoc-boi/', note: 'Đánh giá thời điểm phù hợp thể chất của bé' },
      { label: 'Kỹ năng đứng nước', href: '/ky-thuat-boi/ky-nang-dung-nuoc/', note: 'Kỹ thuật giữ thăng bằng sinh tồn khi ra chỗ sâu' }
    ],
    faqs: [
      { question: 'Đã biết bơi ếch 25m ở bể nông thì có an toàn ở bể sâu hoặc biển không?', answer: 'Chưa đủ nếu bạn chưa tập thả nổi ngửa, đứng nước liên tục ít nhất 60–90 giây và xử lý tình huống không có kính bơi.' },
      { question: 'Nguyên tắc an toàn quan trọng nhất cho trẻ em ở bể bơi là gì?', answer: 'Luôn có người lớn hoặc HLV giám sát bằng mắt liên tục, không chạy trên sàn ướt quanh bể và chỉ xuống khu vực đúng mực nước quy định.' }
    ]
  },
  'video-hoc-boi': {
    lead: 'Tổng hợp hệ thống video thị phạm trực quan từ HLV Swim For Life giúp người học quan sát rõ góc xoay cổ chân, nhịp thở bong bóng, động tác tay dưới nước và bài tập sửa lỗi dễ hiểu.',
    insights: [
      'Với môn vận động như bơi lội, việc xem video chuyển động chậm (slow-motion) giúp người học hình dung chính xác quỹ đạo quạt tay và góc bẻ bàn chân — những chi tiết rất khó mô tả chỉ bằng chữ viết.',
      'Bạn nên xem video kỹ trước khi ra bể, quay lại 10–15 giây dáng bơi của chính mình (nếu được phép) hoặc nhờ HLV quay và đối chiếu trực tiếp để sửa lỗi nhanh gấp đôi.'
    ],
    quickLinks: [
      { label: 'Kho video hướng dẫn học bơi', href: '/video-hoc-boi/', note: 'Xem video thị phạm từng bước cho người mới' },
      { label: 'Hướng dẫn cách học bơi', href: '/cach-hoc-boi/', note: 'Kết hợp lý thuyết chữ và động tác thị phạm' },
      { label: 'Tự học bơi hiệu quả', href: '/tu-hoc-boi/', note: 'Cách áp dụng video vào buổi tự tập ở bể nông' }
    ],
    faqs: [
      { question: 'Chỉ xem video học bơi trên mạng có thể tự biết bơi không?', answer: 'Video giúp bạn nắm đúng hình mẫu động tác nhanh hơn, nhưng bạn vẫn cần thực hành trực tiếp ở hồ nước nông có cứu hộ và lý tưởng nhất là có HLV chỉnh lỗi trong vài buổi đầu.' },
      { question: 'Nên xem video về nội dung gì đầu tiên?', answer: 'Hãy xem trước video hướng dẫn thở nước, thả nổi sấp – ngửa và đứng chân lại an toàn trước khi xem video bơi ếch hoặc bơi sải.' }
    ]
  },
  'phong-chong-duoi-nuoc': {
    lead: 'Kiến thức và giải pháp phòng chống đuối nước thực tế cho trẻ em và cộng đồng: 3 kỹ năng sinh tồn cốt lõi (thả nổi ngửa, đứng nước, di chuyển về thành/bờ), xử lý khi gặp vùng nước sâu và quy tắc cứu đuối an toàn.',
    insights: [
      'Phần lớn tai nạn đuối nước ở trẻ em xảy ra khi trẻ hoảng loạn vì mất điểm tựa chân, giơ hai tay lên cao vẫy vùng khiến đầu chìm xuống sâu hơn và hít phải nước. Do đó, bài học sinh tồn quan trọng nhất là giữ tay dưới nước, ngửa đầu hít thở và chuyển sang tư thế nằm ngửa nổi.',
      'Song song với việc cho trẻ đi học bơi bài bản, gia đình và nhà trường cần giáo dục nguyên tắc cứu đuối gián tiếp (hô hoán gọi người lớn, ném phao/sào dài) thay vì tự lao xuống cứu trực tiếp.'
    ],
    quickLinks: [
      { label: 'Cẩm nang phòng chống đuối nước', href: '/phong-chong-duoi-nuoc-tre-em/', note: 'Hướng dẫn chi tiết kỹ năng sinh tồn cho trẻ' },
      { label: 'Lớp học bơi miễn phí & phổ cập', href: '/lop-hoc-boi-mien-phi/', note: 'Thông tin các chương trình phổ cập bơi hè uy tín' },
      { label: 'Kỹ năng đứng nước sinh tồn', href: '/ky-thuat-boi/ky-nang-dung-nuoc/', note: 'Bài tập giữ đầu trên mặt nước khi không chạm đáy' }
    ],
    faqs: [
      { question: 'Trẻ em cần đạt tối thiểu những kỹ năng nào để phòng chống đuối nước?', answer: 'Cần thành thạo thở nước không hoảng loạn, tự thả nổi ngửa hoặc đứng nước tối thiểu 60–90 giây và tự bơi được quãng 25m vào bờ/thành bể gần nhất.' },
      { question: 'Mặc quần áo thường bị rơi xuống nước thì xử lý thế nào?', answer: 'Giữ bình tĩnh không cởi giật quần áo vội dưới nước sâu; dùng động tác đạp chân nhẹ giữ nổi ngửa, hít sâu và bơi chậm về nơi nông.' }
    ]
  },
  'boi-sinh-ton': {
    lead: 'Chuyên đề bơi sinh tồn tập trung vào khả năng tự cứu trong tình huống bất ngờ ngoài đời thực: thả nổi bảo toàn năng lượng, đứng nước không chạm đáy, tự xoay chuyển tư thế và giữ bình tĩnh khi bị sặc.',
    insights: [
      'Khác với bơi thể thao chú trọng tốc độ và đẹp mắt trong làn bể chuẩn, bơi sinh tồn đặt ưu tiên hàng đầu là tiết kiệm sức và giữ đường thở thông thoáng ngay cả khi mặc quần áo, bị sóng nhẹ hoặc mất kính bơi.',
      'Tại Swim For Life, mọi học viên dù học bơi ếch hay bơi sải đều được rèn song song kỹ năng thả nổi ngửa và đứng nước như một bài kiểm tra bắt buộc cuối khóa.'
    ],
    quickLinks: [
      { label: 'Phòng chống đuối nước trẻ em', href: '/phong-chong-duoi-nuoc-tre-em/', note: 'Trang bị kỹ năng sinh tồn cho bé từ nhỏ' },
      { label: 'Kỹ thuật đứng nước tại chỗ', href: '/ky-thuat-boi/ky-nang-dung-nuoc/', note: 'Cách đánh tay chân giữ đầu nổi nhẹ nhàng' },
      { label: 'Kỹ năng học nổi cơ bản', href: '/hoc-noi/', note: 'Bài tập thả lỏng phổi và hông để nổi tự nhiên' }
    ],
    faqs: [
      { question: 'Bơi sinh tồn khác gì so với khóa học bơi ếch thông thường?', answer: 'Bơi sinh tồn bổ sung thực hành tình huống mất kính bơi, xử lý sặc nước, lật ngửa nghỉ khi mệt và đứng nước lâu ở vùng sâu thay vì chỉ bơi 1 chiều từ đầu bể sang cuối bể.' },
      { question: 'Người lớn đã biết bơi ếch có cần học thêm đứng nước sinh tồn không?', answer: 'Rất cần thiết, vì khi ra hồ sâu hoặc đi biển/chèo SUP, kỹ năng đứng nước và thả nổi ngửa giúp bạn chờ hỗ trợ an toàn mà không bị kiệt sức.' }
    ]
  },
  'tre-em': {
    lead: 'Cẩm nang học bơi toàn diện dành cho phụ huynh có con từ 0–14 tuổi: mốc phát triển theo lứa tuổi (sơ sinh, 2–3 tuổi, 4–5 tuổi, tiểu học), chọn bể nước ấm sạch sẽ và đồng hành cùng con vượt sợ nước.',
    insights: [
      'Mỗi độ tuổi của trẻ có mục tiêu hoàn toàn khác nhau: bé 2–3 tuổi chủ yếu làm quen môi trường nước cùng bố mẹ và tạo phản xạ đóng miệng; bé 4–5 tuổi bắt đầu tập thở bong bóng và nổi ngửa; từ 6 tuổi trở lên hệ vận động đủ phối hợp để học hoàn chỉnh bơi ếch và bơi sải.',
      'Phụ huynh không nên so sánh tốc độ biết bơi giữa các bé vì tâm lý và thể trạng mỗi trẻ khác nhau; môi trường học vui vẻ, an toàn giúp con yêu thích vận động dưới nước suốt đời.'
    ],
    quickLinks: [
      { label: 'Lớp học bơi cho trẻ 2–3 tuổi', href: '/be-2-3-tuoi/', note: 'Làm quen nước an toàn và phản xạ cho bé mầm non' },
      { label: 'Lớp học bơi cho trẻ 4–5 tuổi', href: '/be-4-5-tuoi/', note: 'Chuyển giao từ làm quen nước sang kỹ thuật cơ bản' },
      { label: 'Khóa học bơi cho trẻ em', href: '/khoa-hoc-boi/tre-em/', note: 'Chương trình 1:1 hoặc nhóm nhỏ chuẩn hóa' }
    ],
    faqs: [
      { question: 'Bé dưới 3 tuổi học bơi có biết bơi tự lập luôn được không?', answer: 'Ở lứa tuổi 2–3 tuổi, mục tiêu là làm quen nước, vui chơi vận động và học phản xạ an toàn có giám sát sát sao của người lớn; độ tuổi học bơi độc lập hiệu quả nhất là từ 4–6 tuổi trở lên.' },
      { question: 'Bé từng bị sặc nước và khóc thét khi xuống hồ thì phải làm sao?', answer: 'Cần cho bé tập với HLV kiên nhẫn theo mô hình 1:1 tại bể nước ấm nông, bắt đầu từ việc ngồi thành bể té nước chơi trước khi ngâm mặt xuống nước.' }
    ]
  },
  'boi-sai': {
    lead: 'Phân tích kỹ thuật bơi sải (Front Crawl) chuẩn xác: nhịp tay kéo – đẩy nước hình chữ S/I, xoay vai nghiêng đầu lấy hơi mượt mà và vẫy chân sải liên tục từ khớp hông giúp bơi nhanh và lướt nhẹ.',
    insights: [
      'Bơi sải là kiểu bơi nhanh và đốt năng lượng hiệu quả nhất cho người muốn cải thiện vóc dáng, tim mạch và tập thể lực đường dài. Tuy nhiên, đây cũng là kiểu bơi dễ khiến người mới bị hụt hơi nhất nếu vung tay quá nhanh mà chưa nắm nhịp thở nghiêng đầu 1 bên.',
      'Bí quyết của HLV Swim For Life khi dạy bơi sải là tập thuần thục động tác chân sải thẳng gối (vẫy từ hông) kết hợp xoay trục vai 45 độ để miệng tự mở ngay trên rãnh sóng mà không cần nhấc đầu lên cao.'
    ],
    quickLinks: [
      { label: 'Kỹ thuật bơi sải chuẩn', href: '/ky-thuat-boi/hoc-boi-sai/', note: 'Hướng dẫn từng pha tay, chân và nhịp thở 2–3' },
      { label: 'So sánh bơi ếch và bơi sải', href: '/boi-ech-hay-boi-sai/', note: 'Chọn kiểu bơi khởi đầu phù hợp mục tiêu cá nhân' },
      { label: 'Khóa học bơi cho người lớn', href: '/khoa-hoc-boi/nguoi-lon/', note: 'Học bơi sải thể lực và chỉnh dáng chuẩn kỹ thuật' }
    ],
    faqs: [
      { question: 'Tại sao khi nghiêng đầu lấy hơi bơi sải rất hay bị nước tràn vào miệng?', answer: 'Thường do bạn ngẩng đầu hướng về phía trước trước khi xoay cổ, làm mặt nước dâng lên ngang miệng; hãy giữ một bên thái dương gối nhẹ lên mặt nước và xoay vai đồng thời khi tay cùng bên đang đẩy về sau.' },
      { question: 'Chưa biết bơi ếch có học thẳng lên bơi sải được không?', answer: 'Được, miễn là bạn hoàn thành tốt bước thở nước và nổi thân ngang; nhiều người lớn chọn học sải trước để tập thể lực và giảm mỡ hiệu quả.' }
    ]
  },
  'boi-cap-toc': {
    lead: 'Lộ trình học bơi cấp tốc 5–10 buổi cho người cần biết bơi gấp trước kỳ nghỉ biển, du học, thi tuyển hoặc lịch công tác bận rộn — tối ưu mật độ tập và chỉnh lỗi trực tiếp 1:1.',
    insights: [
      'Học bơi cấp tốc không phải là "đốt cháy giai đoạn an toàn", mà là tăng tần suất thực hành (4–5 buổi/tuần hoặc học 1 kèm 1 chuyên sâu) để cơ thể không bị quên cảm giác nước giữa các buổi.',
      'Để đạt hiệu quả tối đa trong 7–10 ngày, học viên cần chuẩn bị trước phần tập thở nước, giữ sức khỏe ổn định và thống nhất với HLV chỉ tập trung hoàn thiện 1 kiểu bơi nền tảng (thường là bơi ếch) kèm kỹ năng đứng nước.'
    ],
    quickLinks: [
      { label: 'Khóa học bơi cấp tốc', href: '/khoa-hoc-boi-cap-toc/', note: 'Thiết kế lịch tập dày 1:1 cho người cần biết bơi nhanh' },
      { label: 'Cách học bơi nhanh nhất', href: '/cach-hoc-boi-nhanh-nhat/', note: '3 yếu tố rút ngắn thời gian xuống còn một nửa' },
      { label: 'Lớp học bơi cuối tuần', href: '/cuoi-tuan/', note: 'Sắp xếp lịch học linh hoạt cho người bận rộn' }
    ],
    faqs: [
      { question: 'Khóa học bơi cấp tốc trong 1 tuần có kịp biết bơi trước khi đi du lịch biển không?', answer: 'Nếu tập đều 5–7 buổi liên tục theo hình thức 1 kèm 1 và bạn không quá sợ nước, hoàn toàn có thể nắm được kỹ thuật bơi ếch cơ bản và thả nổi an toàn trước chuyến đi.' },
      { question: 'Học bơi cấp tốc mỗi buổi nên kéo dài bao lâu?', answer: 'Khoảng 60 phút dưới nước mỗi buổi là hợp lý nhất để cơ bắp không bị mỏi quá mức gây sai kỹ thuật ở cuối buổi.' }
    ]
  }
};

export function getTagMetadata(tagSlug, tagName, postCount = 1) {
  if (tagMetadata[tagSlug]) return tagMetadata[tagSlug];

  // Deterministic, topic-grounded metadata fallback if any new tag is ever added
  return {
    lead: `Tổng hợp ${postCount} bài viết chuyên sâu về chủ đề ${tagName} được biên tập bởi đội ngũ huấn luyện viên Swim For Life Việt Nam, giúp bạn tra cứu đúng thông tin bể bơi, lộ trình tập và lưu ý thực tế trước khi đăng ký.`,
    insights: [
      `Khi tìm hiểu về ${tagName}, người học nên đối chiếu đồng thời 3 yếu tố thực tế: điều kiện cơ sở vật chất tại điểm bơi gần nhất, trình độ và tâm lý hiện tại của học viên, cũng như chi phí tách bạch giữa học phí giáo viên và vé vào cổng.`,
      `Đội ngũ Swim For Life thường xuyên cập nhật thông tin địa điểm, lịch mở cửa theo mùa và hướng dẫn kỹ thuật chuẩn an toàn để bạn dễ dàng lựa chọn giải pháp phù hợp.`
    ],
    quickLinks: [
      { label: topicDefaults.hubLabel, href: topicDefaults.hubHref, note: 'Xem lộ trình học bơi cho người mới bắt đầu' },
      { label: 'Danh bạ 34 tỉnh/thành phố', href: '/hoc-boi-o-dau/', note: 'Tra cứu địa chỉ bể bơi và liên hệ tại địa phương' },
      { label: 'Các khóa học bơi 1 kèm 1', href: '/khoa-hoc-boi/1-kem-1/', note: 'Lịch linh hoạt theo nhu cầu học viên' }
    ],
    faqs: [
      { question: `Làm sao chọn được lớp hoặc địa điểm phù hợp với nhu cầu ${tagName}?`, answer: 'Bạn nên xác định rõ độ tuổi, khả năng làm quen nước hiện tại và khoảng cách di chuyển thuận tiện nhất, sau đó đối chiếu thông tin chi tiết trong các bài viết bên trên hoặc danh bạ khu vực.' },
      { question: 'Cần hỏi những thông tin gì trước khi đăng ký học bơi?', answer: 'Hãy xác nhận rõ sĩ số lớp, số buổi dự kiến, mức học phí đã bao gồm vé vào hồ hay chưa và chính sách bảo lưu khi bận hoặc ốm.' }
    ]
  };
}
