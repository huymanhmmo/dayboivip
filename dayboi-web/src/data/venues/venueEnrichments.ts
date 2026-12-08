export interface VenueEnrichment {
  heroDescription?: string;
  suitability?: string;
  environmentNote?: string;
  checkInTip?: string;
  tuitionNote?: string;
  extraFaqs?: Array<{ question: string; answer: string }>;
}

export const venueEnrichments: Record<string, VenueEnrichment> = {
  'hoc-boi-can-tho:ho boi trung tam van hoa the thao o mon': {
    suitability: 'Phù hợp cho học sinh tiểu học, THCS tại Ô Môn – Thới Lai cần học bơi cơ bản và rèn kỹ năng phòng chống đuối nước vùng sông nước Hậu Giang.',
    environmentNote: 'Bể ngoài trời công lập theo khung giờ ban ngày; nên ưu tiên tập vào ca sáng sớm hoặc sau 16:00 để tránh nắng gắt miền Tây.',
    checkInTip: 'Vào cổng khu Trung tâm VHTT Ô Môn (đường 26 Tháng 3), kiểm tra giờ mở cửa theo mùa nắng và lịch lớp phổ cập của quận trước khi đến.',
  },
  'hoc-boi-lam-dong:ho boi nuoc man stillus boutique da lat': {
    suitability: 'Phù hợp cho trẻ em học đường và người lớn tại Đà Lạt muốn bơi nước ấm ít kích ứng da mắt trong không gian boutique kín gió.',
    environmentNote: 'Hồ nước mặn trong nhà có điều chỉnh nhiệt độ, hạn chế lạnh đột ngột đặc thù thời tiết cao nguyên Lâm Viên.',
    checkInTip: 'Liên hệ trước lễ tân trên đường Triệu Việt Vương để xác nhận khung giờ dành cho khách ngoài hoặc ca học liên kết trường học.',
  },
  'hoc-boi-can-tho:ho boi minh phuong cai rang': {
    suitability: 'Thân thiện với gia đình và trẻ nhỏ khu vực Thường Thạnh – Cái Răng muốn làm quen nước kết hợp khu hồ vầy có cầu trượt.',
    environmentNote: 'Hồ ngoài trời có phân khu mực nước nông riêng cho bé tập nổi, thở nước và bơi ếch căn bản.',
    checkInTip: 'Trục đường Trương Vĩnh Nguyên thuận tiện đi từ KĐT Hồng Loan – Tây Đô; hỏi trước giờ vắng khách cuối tuần nếu muốn kèm 1-1.',
  },
  'hoc-boi-ha-noi:be boi hoc vien an ninh nhan dan c500': {
    suitability: 'Rất hợp cho người lớn, học sinh – sinh viên khu vực Văn Quán, Hà Đông và Thanh Xuân luyện bơi ếch, bơi sải đường dài trên mặt hồ 50m.',
    environmentNote: 'Bể ngoài trời kích thước 50m mở theo mùa ấm (thường từ cuối xuân đến đầu thu); nước lọc tuần hoàn thoáng rộng.',
    checkInTip: 'Đi cổng đường 19/5 (Văn Quán), chuẩn bị giấy tờ hoặc tuân thủ nội quy kiểm soát ra vào khuôn viên Học viện.',
  },
  'hoc-boi-ha-noi:aqua tots cau giay': {
    suitability: 'Chuyên biệt cho trẻ từ mầm non đến thiếu nhi tại Cầu Giấy cần lớp sĩ số nhỏ theo giáo trình bơi sinh tồn – kỹ thuật chuẩn Mỹ.',
    environmentNote: 'Bể trong nhà giữ nhiệt độ nước 30–32°C quanh năm, xử lý UV & Ozone dịu nhẹ và sàn chống trượt an toàn cho trẻ nhỏ.',
    checkInTip: 'Nằm tại lô TH1 KĐT Dịch Vọng; phụ huynh cần đặt lịch đánh giá trình độ và giữ suất trước vì lớp xếp theo khung giờ cố định.',
  },
  'hoc-boi-lao-cai:be boi bon mua trung tam i fitness yoga yen bai': {
    suitability: 'Lựa chọn thuận tiện cho cư dân khu vực trung tâm Yên Bái cũ cần học bơi bốn mùa nước ấm kể cả mùa đông Tây Bắc.',
    environmentNote: 'Bể trong nhà sử dụng công nghệ lọc điện phân muối kết hợp gia nhiệt tự động, hạn chế cảm giác rét khi lên bờ.',
    checkInTip: 'Tại trục Nguyễn Thái Học, hỏi quầy dịch vụ về sự khác biệt giữa thẻ hội viên tháng và vé lượt kèm HLV.',
  },
  'hoc-boi-lao-cai:be boi bon mua i fitness yoga yen bai': {
    suitability: 'Phù hợp cho người đi làm và học sinh quanh phường Yên Ninh tìm không gian bơi nước ấm bốn mùa khép kín.',
    environmentNote: 'Bể trong nhà trần cao, lọc muối khoáng đi kèm khu tắm nóng lạnh và xông hơi tiện lợi.',
    checkInTip: 'Xác nhận giờ cao điểm buổi chiều trên đường Hoàng Hoa Thám (số 02) trước khi sắp xếp buổi học thử.',
  },
  'hoc-boi-lao-cai:be boi trung tam huan luyen tdtt tinh yen bai': {
    suitability: 'Phù hợp cho thanh thiếu niên tập bơi thể lực, sửa kỹ thuật 4 kiểu bơi và học sinh tham gia phổ cập bơi hè trên làn 50m.',
    environmentNote: 'Bể thi đấu ngoài trời 50m có phân làn rõ ràng; chủ yếu khai thác mạnh vào mùa nắng ấm.',
    checkInTip: 'Nằm trên trục Đinh Tiên Hoàng (phường Đồng Tâm cũ); kiểm tra lịch đội tuyển tập luyện để chọn khung giờ mở cho công chúng.',
  },
  'hoc-boi-vinh-long:ho boi cong vien nuoc hoang hao': {
    suitability: 'Rất thích hợp cho trẻ em mới làm quen nước và gia đình khu vực Long Hồ – TP. Vĩnh Long cũ muốn kết hợp tập bơi với vui chơi cuối tuần.',
    environmentNote: 'Tổ hợp ngoài trời có phân khu hồ nông cho trẻ nhỏ tách biệt với khu máng trượt nước.',
    checkInTip: 'Cách trung tâm TP. Vĩnh Long cũ khoảng 2 km theo QL57; buổi sáng thường đỡ nắng và vắng hơn chiều Chủ nhật.',
  },
  'hoc-boi-tphcm:ho boi fosco': {
    suitability: 'Phù hợp với người ưa thích không gian râm mát, yên tĩnh ngay trung tâm Quận 3 cũ để tập bơi ếch, bơi sải nhẹ nhàng.',
    environmentNote: 'Hồ ngoài trời dưới tán cây cổ thụ dọc đường Bà Huyện Thanh Quan giúp giảm nắng gắt buổi trưa chiều.',
    checkInTip: 'Cổng số 40 Bà Huyện Thanh Quan; hỏi trước khung giờ nhận khách ngoài và suất dạy kèm để chủ động gửi xe.',
  },
  'hoc-boi-vinh-long:ho boi hoang lam ben tre': {
    suitability: 'Phù hợp cho học sinh và người dân khu vực Phú Khương – trung tâm Bến Tre cũ muốn học bơi phổ thông với chi phí hợp lý.',
    environmentNote: 'Hồ ngoài trời thoáng mát trên đường Số 5, thường sôi động các lớp thiếu nhi vào dịp hè.',
    checkInTip: 'Kiểm tra lịch mở cửa buổi sáng và cuối tuần trực tiếp tại quầy vé khu Phú Khương.',
  },
  'hoc-boi-tphcm:ho boi cu toi hoc mon': {
    suitability: 'Thân thiện với các gia đình khu vực Bà Điểm – Hóc Môn tìm điểm học bơi cho trẻ em kết hợp vui chơi cuối tuần.',
    environmentNote: 'Hồ ngoài trời có che lưới lan giảm nắng, chia làn tập bơi và khu vui chơi máng trượt riêng.',
    checkInTip: 'Nằm trên đường Phan Văn Hớn (Bà Điểm); nên đi sớm vào cuối tuần để dễ gửi xe và chọn làn thoáng.',
  },
  'hoc-boi-tphcm:ho boi phu lam quan 6': {
    suitability: 'Điểm học bơi công lập quen thuộc cho cư dân Quận 6 cũ, Bình Tân và Quận 8 với đủ hồ lớn 25m và khu thiếu nhi.',
    environmentNote: 'Hồ ngoài trời nhiều cây xanh ven công viên Phú Lâm; nhiều hồ công lập TP.HCM có lịch vệ sinh định kỳ vào Thứ Hai.',
    checkInTip: 'Mặt tiền Kinh Dương Vương dễ đi lại; luôn kiểm tra trước ngày nghỉ thay nước trước khi di chuyển.',
  },
  'hoc-boi-tphcm:ho boi nha thieu nhi huyen hoc mon': {
    suitability: 'Ưu tiên cho thiếu nhi tiểu học – THCS tại Hóc Môn học bơi cơ bản và kỹ năng an toàn nước với mực nước vừa tầm.',
    environmentNote: 'Hồ trong khuôn viên Nhà Thiếu nhi huyện, độ sâu thiết kế phục vụ trẻ em tập luyện.',
    checkInTip: 'Địa chỉ 16 Đỗ Văn Dậy; liên hệ bộ phận ghi danh Nhà Thiếu nhi để hỏi lịch khai giảng khóa theo tháng.',
  },
  'hoc-boi-tphcm:ho boi sunrise riverside nha be': {
    suitability: 'Dành cho cư dân cụm căn hộ đường Nguyễn Hữu Thọ (Nhà Bè – Quận 7) muốn học kèm riêng 1-1 cho trẻ nhỏ hoặc bơi giữ dáng.',
    environmentNote: 'Hồ nội khu thiết kế rộng rãi ven sông, gió thoáng mát nhưng áp dụng quy định nội khu chung cư.',
    checkInTip: 'Xác nhận trước quyền bảo lãnh khách ngoài và quy định đón HLV tại sảnh bảo vệ/BQL dự án trước buổi đầu.',
  },
  'hoc-boi-dong-thap:ho boi khu lien hop tdtt dong thap': {
    suitability: 'Phù hợp với người lớn, học sinh cần học bơi bài bản trên làn bơi dài chuẩn thi đấu tại trung tâm Cao Lãnh.',
    environmentNote: 'Cơ sở thể thao công lập quy mô lớn, mực nước sâu chuẩn vận động viên và khu tập luyện tách biệt.',
    checkInTip: 'Số 2 Duy Tân (Mỹ Phú); kiểm tra giờ tập của đội tuyển tỉnh để tránh trùng khung giờ khóa làn.',
  },
  'hoc-boi-dong-thap:ho boi thanh pho my tho': {
    suitability: 'Phù hợp cho học sinh và người dân TP. Mỹ Tho cũ (nay thuộc Đồng Tháp) tìm địa điểm học bơi phong trào, mức vé bình dân.',
    environmentNote: 'Hồ ngoài trời truyền thống trên đường Tết Mậu Thân; đông vui vào buổi chiều mát và các khóa phổ cập hè.',
    checkInTip: 'Gửi xe ngay cổng sân vận động/khu thể thao Tết Mậu Thân và hỏi quầy vé lịch mở cửa theo ca.',
  },
  'hoc-boi-tphcm:ho boi phu tho trung tam tdtt phu tho': {
    suitability: 'Đáp ứng từ trẻ mới tập (hồ thiếu nhi có mái che chờ) đến người luyện sải – bơi thi đấu (hồ 25m và hồ 50m sâu 1,8–2,5m).',
    environmentNote: 'Tổ hợp 3 hồ công lập trọng điểm khu Quận 11 cũ; chú ý độ sâu lớn ở hồ 50m nếu chưa vững kỹ thuật đứng nước.',
    checkInTip: 'Cổng 215A Lý Thường Kiệt có bãi xe rộng; hỏi rõ quy định mũ bơi và lịch nghỉ thay nước định kỳ.',
  },
  'hoc-boi-tphcm:ho boi dat duc': {
    suitability: 'Thuận tiện cho cư dân Gò Vấp (quanh Thống Nhất – Phan Văn Trị) học bơi cơ bản và rèn thể lực hằng ngày.',
    environmentNote: 'Hồ ngoài trời có bóng cây xanh và phân khu riêng giữa hồ người lớn và hồ trẻ em.',
    checkInTip: 'Tại 410 Thống Nhất (Phường 16 cũ); ca sáng sớm từ 06:00–08:00 thường vắng và nước mát nhất.',
  },
  'hoc-boi-tay-ninh:ho boi mai anh tay ninh': {
    suitability: 'Phù hợp cho gia đình và trẻ em khu vực Phường 2 – trung tâm Tây Ninh cũ tìm hồ dịch vụ gần gũi, dễ tiếp cận.',
    environmentNote: 'Hồ ngoài trời có khu hồ vầy nông và điểm cho thuê kính bơi, phao tập cho người mới bắt đầu.',
    checkInTip: 'Địa chỉ 140A Phạm Văn Xuyên; hỏi quầy vé giờ mở cửa buổi chiều và điều kiện thuê giáo viên kèm.',
  },
  'hoc-boi-can-tho:clb boi loi quan khu 9 ho boi qk9': {
    suitability: 'Lý tưởng cho học viên muốn rèn kỹ thuật bơi chuẩn và sức bền dài tại hồ Olympic 50m hoặc lớp cơ bản ở hồ 25m.',
    environmentNote: 'Khu liên hợp thể thao quân khu có kỷ luật cứu hộ chặt chẽ, tách riêng hồ 50m thi đấu và hồ 25m.',
    checkInTip: 'Số 9 Nguyễn Đệ (Bình Thủy); tuân thủ đúng trang phục bơi thể thao (kính, mũ bơi theo quy định CLB).',
  },
  'hoc-boi-can-tho:ho boi cong an tp can tho': {
    suitability: 'Phù hợp cho thanh thiếu niên, người đi làm khu vực Cái Khế – Ninh Kiều cần mặt hồ rộng để tập bơi sải và rèn sức khỏe.',
    environmentNote: 'Nằm ven sông Hậu (54 Sông Hậu), không gian thoáng gió, có thể có giải phong trào theo từng đợt.',
    checkInTip: 'Kiểm tra lịch thi đấu hoặc hội thao nội bộ ngành trước khi tới bơi tự do cuối tuần.',
  },
  'hoc-boi-tay-ninh:ho boi cana tay ninh': {
    suitability: 'Thuận tiện cho phụ huynh và học viên khu vực Hòa Thành – Tây Ninh tìm hồ bơi sạch đẹp trong tổ hợp thương mại giải trí.',
    environmentNote: 'Hồ ngoài trời dùng hệ thống lọc cát tuần hoàn, không gian thoáng đãng ngay trung tâm Hòa Thành.',
    checkInTip: 'Số 22 Lý Thường Kiệt; cuối tuần lượng khách vui chơi đông hơn, nên đặt lịch học kèm vào ngày thường hoặc sáng sớm.',
  },
  'hoc-boi-tay-ninh:ho boi gia dinh thao my hoa thanh': {
    suitability: 'Hợp với trẻ nhỏ và người lớn nhát nước ở khu vực Hiệp Tân – Hòa Thành nhờ không gian gia đình thân thiện, mực nước vừa phải.',
    environmentNote: 'Có mái che một phần giảm nắng nóng buổi trưa chiều miền Đông.',
    checkInTip: 'Đường Huỳnh Thị Lựu (Hiệp Tân); gọi trước hoặc hỏi tại quầy về giờ đóng cửa nghỉ trưa và lịch dạy kèm.',
  },
  'hoc-boi-khanh-hoa:ho boi cam ranh ho boi dien phan muoi': {
    suitability: 'Ưu tiên cho trẻ nhỏ có làn da nhạy cảm hoặc người sợ mùi clo tại Cam Ranh nhờ công nghệ nước điện phân muối.',
    environmentNote: 'Hồ ngoài trời trang bị mái lưới che nắng phía trên, giúp giảm rát da khi tập luyện ban ngày.',
    checkInTip: 'Số 50/7 Phạm Văn Đồng (Cam Phú); hỏi rõ thời gian mở cửa sáng/chiều và ca nhận học viên mới.',
  },
  'hoc-boi-tphcm:ho boi clb the thao nguyen binh khiem': {
    suitability: 'Thuận tiện cho nhân viên văn phòng và gia đình quanh khu Đa Kao – Bến Nghé (Quận 1 cũ) học bơi hoặc bơi rèn sức khỏe 25m.',
    environmentNote: 'Hồ ngoài trời 25m phân làn tập luyện và khu hồ vầy trẻ em tách riêng.',
    checkInTip: 'Số 25 Nguyễn Bỉnh Khiêm; tránh khung giờ tan tầm 17:30 nếu muốn tập bơi sải không vướng làn đông.',
  },
  'hoc-boi-da-nang:ho boi almanity hoi an wellness resort': {
    suitability: 'Thích hợp cho du khách, chuyên gia nước ngoài hoặc học viên người lớn muốn tập 1-1 nhẹ nhàng trong hồ muối khoáng yên tĩnh tại Hội An.',
    environmentNote: 'Hồ ngoài trời rợp bóng cây xử lý điện phân muối khoáng dịu nhẹ; ưu tiên khách lưu trú tại resort.',
    checkInTip: 'Số 326 Lý Thường Kiệt (Hội An); bắt buộc hỏi lễ tân trước về gói vé ngày hoặc quyền đưa HLV bên ngoài vào.',
  },
  'hoc-boi-tphcm:ho boi bao van clb boi loi bao van': {
    suitability: 'Điểm tập quen thuộc cho học sinh tiểu học – THCS khu vực An Phú (Thuận An cũ) học bơi ếch và kỹ năng phòng đuối nước.',
    environmentNote: 'Hồ ngoài trời độ sâu phù hợp giảng dạy phong trào và tổ chức lớp theo nhóm học sinh.',
    checkInTip: 'Số 204/2 Lê Thị Trung (An Phú); vào mùa hè cao điểm nên hỏi trước giờ ca chiều để tránh kẹt giờ.',
  },
  'hoc-boi-da-nang:ho boi benh vien y hoc co truyen da nang': {
    suitability: 'Rất phù hợp cho người lớn sợ nước, trẻ nhút nhát hoặc người tập phục hồi vận động nhờ không gian trong nhà yên tĩnh.',
    environmentNote: 'Hồ có mái che kín đáo thuộc cơ sở y tế tại Hòa Xuân – Cẩm Lệ, ít ồn ào hơn các hồ giải trí.',
    checkInTip: 'Đường Đinh Gia Trinh (Hòa Xuân); xác nhận giờ tiếp nhận khách bên ngoài vì cơ sở gắn với lịch vận hành của bệnh viện.',
  },
  'hoc-boi-tay-ninh:ho boi hang giang tan an': {
    suitability: 'Phù hợp cho học sinh và gia đình quanh khu Hướng Thọ Phú – Tân An cũ rèn luyện kỹ năng bơi cơ bản trong không gian thoáng mát.',
    environmentNote: 'Hồ ngoài trời có phân khu cho thiếu nhi làm quen nước tách riêng khu sâu.',
    checkInTip: 'Ấp 2 xã Hướng Thọ Phú; kiểm tra giờ mở cửa buổi sáng và cuối tuần trước khi chạy xe ra ngoại ô.',
  },
  'hoc-boi-hung-yen:be boi huong duong my hao': {
    suitability: 'Điểm học bơi hè quen thuộc cho trẻ em và học sinh quanh Bần Yên Nhân – Mỹ Hào.',
    environmentNote: 'Bể ngoài trời hoạt động mạnh nhất vào giai đoạn nắng ấm tháng 5–9 tại miền Bắc.',
    checkInTip: 'Tại phường Bần Yên Nhân; xác nhận trước thời điểm mở/đóng mùa vụ nếu bạn dự định học vào đầu xuân hoặc cuối thu.',
  },
  'hoc-boi-hung-yen:be boi the thao minh hoang': {
    suitability: 'Thuận tiện cho con em công nhân viên quanh KCN Thăng Long II – Liêu Xá tập bơi cơ bản với khu vầy riêng.',
    environmentNote: 'Khuôn viên rộng tại Liêu Trung (Yên Mỹ), phân tách rõ khu tập trẻ em và người lớn.',
    checkInTip: 'Nằm gần trục giao thông KCN Thăng Long II; hỏi giờ mở cửa sau 17:00 cho người đi làm tan ca.',
  },
  'hoc-boi-hung-yen:be boi minh hoang yen my': {
    suitability: 'Phù hợp với học sinh và gia đình trung tâm Yên Mỹ muốn theo lớp bơi bài bản từ làm quen nước tới bơi sải.',
    environmentNote: 'Có mái che một phần giúp giảm bớt nắng gắt giữa ngày nhưng vẫn thông thoáng.',
    checkInTip: 'Khu vực Thị trấn Yên Mỹ cũ; liên hệ trước để xem lịch khai giảng lớp mới theo tuần.',
  },
  'hoc-boi-hung-yen:be boi bon mua solforest ecopark': {
    suitability: 'Lý tưởng cho cư dân Ecopark và vùng giáp ranh Gia Lâm muốn duy trì bơi nước ấm 28–30°C quanh năm, kể cả mùa đông rét.',
    environmentNote: 'Bể trong nhà dùng điện phân muối khoáng dịu nhẹ da bé và gia nhiệt tự động; áp dụng nội quy cư dân/hội viên Solforest.',
    checkInTip: 'Hỏi rõ BQL tòa tháp Solforest về quyền đưa khách ngoài hoặc HLV bên ngoài vào trước khi đặt lịch học.',
  },
  'hoc-boi-da-nang:be boi nuoc am melia vinpearl danang riverfront': {
    suitability: 'Phù hợp cho khách lưu trú, người lớn và trẻ em cần môi trường bể nước ấm cao cấp 5 sao ngay trung tâm sông Hàn.',
    environmentNote: 'Có cả bể nước ấm trong nhà và khu ngoài trời hướng cầu Rồng, thuận tiện tập luyện cả những ngày mưa lạnh Đà Nẵng.',
    checkInTip: 'Số 341 Trần Hưng Đạo (Sơn Trà); liên hệ lễ tân khách sạn kiểm tra gói day-use hoặc thẻ hội viên nếu không lưu trú.',
  },
  'hoc-boi-hung-yen:sunrise swimming pool khach san selegend thai binh': {
    suitability: 'Phù hợp cho học viên tại khu vực TP. Thái Bình cũ muốn bơi ở bể có mái che tầng cao, kết hợp tiện ích tắm tráng – xông hơi.',
    environmentNote: 'Nằm ở tầng 12 Khách sạn Selegend (36 Quang Trung), có mái che tránh nắng mưa thất thường.',
    checkInTip: 'Xác nhận tại quầy lễ tân khách sạn khung giờ mở bán vé bơi ngày cho khách ngoài không lưu trú.',
  },
  'hoc-boi-tay-ninh:ho boi bien dong tan an': {
    suitability: 'Thuận tiện cho cư dân nội ô Tân An cũ và vùng giáp ranh Tây Ninh (như Phước Chỉ) muốn tập bơi gần trung tâm.',
    environmentNote: 'Hồ ngoài trời quy mô vừa trên trục Nguyễn An Ninh, nước lọc tuần hoàn định kỳ.',
    checkInTip: 'Kiểm tra lịch mở cửa từng buổi và quy định đồ bơi trước khi mua vé vào cổng.',
  },
  'hoc-boi-an-giang:ho boi khach san sai gon rach gia': {
    suitability: 'Hợp với người lớn tập bơi 1-1 kín đáo hoặc khách công tác lưu trú tại khu An Hòa – Rạch Giá.',
    environmentNote: 'Hồ ngoài trời trong khuôn viên khách sạn 4 sao, ít đông đúc và ồn ào hơn các hồ công viên nước.',
    checkInTip: 'Số 844 Nguyễn Trung Trực; cần hỏi lễ tân khách sạn chính sách bán vé bơi lẻ cho khách ngoài theo ngày.',
  },
  'hoc-boi-an-giang:be boi tttm go rach gia': {
    suitability: 'Tiện lợi cho gia đình tại Rạch Giá kết hợp cho bé học bơi và mua sắm cuối tuần tại TTTM Go! đường 3 Tháng 2.',
    environmentNote: 'Có mái che giúp giảm nắng rát và kết hợp khu vui chơi nước cho trẻ làm quen môi trường nước.',
    checkInTip: 'Gửi xe ngay bãi xe TTTM Go! Rạch Giá; nên chọn khung giờ sáng hoặc chiều muộn các ngày trong tuần để làn tập thoáng hơn.',
  },
  'hoc-boi-an-giang:ho boi phu cuong park kdt lan bien': {
    suitability: 'Phù hợp với trẻ em và người lớn khu đô thị lấn biển Rạch Giá tìm mặt hồ rộng, lọc tuần hoàn sạch đẹp chuẩn khu đô thị.',
    environmentNote: 'Hồ ngoài trời hướng biển trong KĐT Phú Cường; gió biển buổi chiều mát nhưng có thể hơi lớn với bé mới tập.',
    checkInTip: 'Số 01 Nguyễn Thanh Nhàn (An Hòa); hỏi quầy vé giờ đóng cửa buổi tối và ca lớp dạy kèm trẻ em.',
  },
  'hoc-boi-dak-lak:to hop ho boi truong quoc te hoang viet': {
    suitability: 'Phù hợp cho học sinh mầm non – phổ thông tại Buôn Ma Thuột cần học bơi trong nhà có phân khu lứa tuổi rõ ràng.',
    environmentNote: 'Cụm 3 hồ trong nhà có mái che kiên cố, giảm ảnh hưởng gió mưa đặc trưng Tây Nguyên.',
    checkInTip: 'Số 42 Phạm Hùng (Tân An); kiểm tra lịch chiêu sinh dành cho học viên ngoài trường vào dịp hè hoặc cuối tuần.',
  },
  'hoc-boi-dak-lak:ho boi khach san muong thanh luxury buon ma thuot': {
    suitability: 'Lựa chọn thoáng đẹp cho người lớn học kèm 1-1 và khách lưu trú tại trung tâm TP. Buôn Ma Thuột.',
    environmentNote: 'Hồ ngoài trời khoảng 550m², không gian sạch sẽ chuẩn khách sạn 5 sao; lưu ý thời tiết gió se lạnh cao nguyên buổi tối.',
    checkInTip: 'Số 81 Nguyễn Tất Thành; liên hệ lễ tân hỏi giá vé bơi khách ngoài và khung giờ được phép có HLV hướng dẫn.',
  },
  'hoc-boi-dak-lak:he thong ho boi truong quoc te hoang viet': {
    suitability: 'Thiết kế chuyên biệt cho 3 bậc học (mầm non, tiểu học, trung học) tại Buôn Ma Thuột với mực nước chuẩn từng độ tuổi.',
    environmentNote: 'Hồ trong nhà có mái che cố định và lọc nước tuần hoàn hạn chế mùi clo.',
    checkInTip: 'Hỏi bộ phận thể thao của trường tại 42 Phạm Hùng về khung giờ mở cho phụ huynh ngoài đăng ký.',
  },
  'hoc-boi-dak-lak:ho boi dr thanh buon ma thuot': {
    suitability: 'Thân thiện với học viên có da mắt nhạy cảm tại Buôn Ma Thuột muốn hạn chế hóa chất clo gắt.',
    environmentNote: 'Hồ dịch vụ tư nhân ngoài trời tại 3/9 Đặng Nguyên Cẩn; nên tập lúc nắng ấm trên cao nguyên.',
    checkInTip: 'Hỏi trực tiếp quản lý hồ về giờ mở cửa theo mùa nắng/mưa ở Đắk Lắk và lịch HLV nhận kèm.',
  },
  'hoc-boi-dak-lak:ho boi nha van hoa thanh thieu nhi dak lak': {
    suitability: 'Địa chỉ phổ thông quen thuộc cho học sinh toàn TP. Buôn Ma Thuột học bơi cơ bản, rèn phòng chống đuối nước với chi phí vừa phải.',
    environmentNote: 'Hồ ngoài trời có mái lưới che nắng trong khuôn viên 04B Nguyễn Công Trứ.',
    checkInTip: 'Dịp nghỉ hè 16:00–17:30 rất đông học sinh; phụ huynh nên ưu tiên ca sáng nếu bé mới làm quen nước.',
  },
  'hoc-boi-dak-lak:be boi nuoc nong victory school': {
    suitability: 'Lựa chọn nổi bật ở Buôn Ma Thuột cho trẻ nhỏ và người sợ lạnh nhờ hệ thống nước ấm trong nhà quanh năm.',
    environmentNote: 'Khắc phục được cái lạnh gió cao nguyên vào mùa mưa và cuối năm tại Đắk Lắk.',
    checkInTip: 'Số 01 Lê Hồng Phong (Tân Tiến); hỏi trước lịch nhận học viên ngoài giờ hành chính và cuối tuần của trường.',
  },
  'hoc-boi-tphcm:australia swim school thao dien': {
    suitability: 'Phù hợp cho gia đình expat, trường quốc tế và phụ huynh Thảo Điền tìm phương pháp dạy chuẩn Úc chú trọng tâm lý trẻ nhỏ.',
    environmentNote: 'Bể nước ấm nằm trong khuôn viên La Petite Ecole (172 Nguyễn Văn Hưởng) với sĩ số lớp nhỏ.',
    checkInTip: 'Cần liên hệ đặt lịch kiểm tra xếp lớp trước vì bể trong trường quốc tế kiểm soát an ninh cổng rất chặt.',
  },
  'hoc-boi-tphcm:anh vien swim club': {
    suitability: 'Lý tưởng cho học viên khu Đông TP.HCM (Phước Long B – Thủ Đức) muốn học theo giáo trình bài bản từ cơ bản đến bơi sải 50m.',
    environmentNote: 'Mặt hồ dài 50m ngoài trời trong KDC Gia Hòa nhiều cây xanh, không gian thoáng đãng ít ồn.',
    checkInTip: 'Số 523A Đỗ Xuân Hợp; chuẩn bị đồ bơi thể thao gọn gàng và hỏi trước khung giờ nhận lớp mới.',
  },
  'hoc-boi-tphcm:ho boi khu can ho vista verde': {
    suitability: 'Phục vụ tốt cư dân Vista Verde (Thạnh Mỹ Lợi / Cát Lái) muốn tập sức bền trên hồ 50m chuẩn Olympic hoặc cho bé học tại hồ thiếu nhi.',
    environmentNote: 'Hồ tầng tiện ích trên cao nhiều mảng xanh yên tĩnh, hạn chế xe cộ khói bụi.',
    checkInTip: 'Xác nhận rõ quy định thẻ cư dân, số khách đi kèm tối đa và quyền vào dạy của HLV ngoài với BQL tòa nhà.',
  },
  'hoc-boi-tphcm:baby fish swim academy thao dien': {
    suitability: 'Chuyên sâu cho trẻ sơ sinh, trẻ nhỏ từ mẫu giáo tại khu Thảo Điền tập phản xạ sinh tồn và làm quen nước không áp lực.',
    environmentNote: 'Bể trong nhà kiểm soát nhiệt độ nước ấm và chất lượng lọc kỹ càng phù hợp thể trạng trẻ nhỏ.',
    checkInTip: 'Ngõ 76/10 Quốc Hương tương đối gọn; nên đặt trước khung giờ thử và kiểm tra chỗ đỗ xe nếu đi ô tô.',
  },
  'hoc-boi-tphcm:ho boi masteri an phu': {
    suitability: 'Hợp với cư dân cụm chung cư dọc Xa lộ Hà Nội – ga Metro An Phú tìm giáo viên dạy kèm riêng song ngữ Anh – Việt.',
    environmentNote: 'Hồ tràn bờ tầng 3 lọc điện phân muối êm dịu cho mắt và da, thoáng gió.',
    checkInTip: 'Vì là hồ tiện ích chung cư cao cấp, cần hỏi BQL về thẻ khách hoặc đăng ký qua cư dân bảo lãnh trước buổi học.',
  },
  'hoc-boi-an-giang:cong vien nuoc sao vang long xuyen': {
    suitability: 'Phù hợp cho trẻ em nhỏ sợ nước tại Long Xuyên làm quen môi trường nước qua cầu trượt và sông lười trước khi vào làn tập kỹ thuật.',
    environmentNote: 'Hồ ngoài trời mang tính giải trí cao, đông vui vào cuối tuần và dịp nghỉ lễ.',
    checkInTip: 'Số 108 Điện Biên Phủ (Mỹ Long); nếu muốn tập trung học kỹ thuật bơi, nên đi vào khung giờ vắng hoặc ngày thường.',
  },
  'hoc-boi-an-giang:ho boi phu cuong park rach gia': {
    suitability: 'Đáp ứng tốt cả gia đình và người học bơi cơ bản tại KĐT Phú Cường (Rạch Giá) nhờ chất lượng nước lọc tuần hoàn ổn định.',
    environmentNote: 'Hồ ngoài trời trong khuôn viên đô thị ven biển; nên mang thêm kem chống nắng và kính bơi chống chói nếu bơi ban ngày.',
    checkInTip: 'Đối chiếu cổng vào tại 01 Nguyễn Thanh Nhàn và hỏi trực tiếp quầy vé về gói học kèm cho trẻ em.',
  },
  'hoc-boi-ha-noi:be boi bon mua 73 van bao': {
    suitability: 'Thuận tiện cho trẻ em và dân văn phòng khu Ba Đình – Kim Mã cần bơi nước ấm quanh năm không mùi clo gắt.',
    environmentNote: 'Bể trong nhà dùng lọc ozone và gia nhiệt bốn mùa; phòng tắm nóng lạnh gọn sạch ngay khu ngoại giao đoàn.',
    checkInTip: 'Số 73 Vạn Bảo có diện tích mặt ngõ vừa phải; hỏi trước chỗ gửi xe ô tô và lịch lớp kèm buổi chiều để chọn giờ thoáng.',
  },
  'hoc-boi-ha-noi:be boi bon mua vinhomes times city': {
    suitability: 'Quy mô hàng đầu cho cư dân Times City (Minh Khai) với đủ bể người lớn, bể trẻ em và bể vầy nước ấm trong nhà.',
    environmentNote: 'Đặt tại tầng hầm B2 tòa T18 nên hoàn toàn không phụ thuộc thời tiết nắng mưa hay gió mùa Hà Nội.',
    checkInTip: 'Chú ý: bể ưu tiên cư dân Vinhomes; khách ngoài muốn vào bơi hoặc học kèm cần xác nhận rõ quy định bảo lãnh/vé đối tác.',
  },
  'hoc-boi-ha-noi:be boi dai hoc bach khoa ha noi': {
    suitability: 'Lựa chọn hàng đầu về chi phí và chiều dài làn 50m cho sinh viên, người đi làm khu Bách Khoa – Hai Bà Trưng rèn bơi sải, bơi ếch.',
    environmentNote: 'Bể ngoài trời 50m độ sâu 1,2–2,0m mở theo mùa ấm; khung 17:00–18:30 mùa hè thường rất đông người tập.',
    checkInTip: 'Vào ngõ 40 Tạ Quang Bửu gửi xe khu nhà thi đấu; nên đi ca sáng hoặc đầu chiều nếu cần tập trung sửa kỹ thuật.',
  },
  'hoc-boi-tphcm:zenna pool camp long hai': {
    suitability: 'Thích hợp cho học sinh và gia đình khu vực Long Hải – Phước Tỉnh tập làm quen nước ngọt và kỹ năng nổi cơ bản dịp cuối tuần.',
    environmentNote: 'Hồ bơi nước ngọt trong khu dã ngoại rừng dương sát biển; vé vào cổng kết hợp tiện ích cắm trại (tham khảo 50.000–80.000đ).',
    checkInTip: 'Khu vực ấp Tân Phước (Long Hải); hỏi trước phụ thu ngày lễ/cuối tuần và quy định mang đồ bơi.',
  },
  'hoc-boi-hai-phong:be boi bich dong tu ky': {
    suitability: 'Đáp ứng nhu cầu học bơi ếch, bơi sải và kỹ năng sinh tồn mùa hè cho trẻ em khu vực Tứ Kỳ (Hải Phòng) mà không phải đi xa.',
    environmentNote: 'Bể ngoài trời cấp địa phương; chủ yếu vận hành sôi động vào mùa nóng.',
    checkInTip: 'Thôn Bích Đồng (xã Tứ Kỳ); kiểm tra trực tiếp lịch khai giảng khóa học bơi hè và giờ mở cửa ngày thường.',
  },
  'hoc-boi-bac-ninh:be boi tuta fitness pool bac giang': {
    suitability: 'Phù hợp cho người đi làm, gia đình tại trung tâm Bắc Giang và phường Tân Tiến muốn học bơi bốn mùa nước ấm kết hợp gym.',
    environmentNote: 'Bể trong nhà có hệ thống gia nhiệt và phòng tắm nóng lạnh khép kín giúp giữ nhịp tập qua mùa lạnh miền Bắc.',
    checkInTip: 'Số 3 Hùng Vương; hỏi quầy lễ tân phân biệt vé bơi lẻ, gói hội viên và phí mời giáo viên kèm riêng.',
  },
  'hoc-boi-can-tho:ho boi bong sen vi thanh': {
    suitability: 'Điểm học bơi thuận tiện nhất cho học sinh, người dân khu Vị Tân – Vị Thanh – Vị Thủy dọc Quốc lộ 61.',
    environmentNote: 'Hồ ngoài trời gắn với Khách sạn Bông Sen (60 Trần Hưng Đạo), có khu nông/sâu để tập bơi cơ bản đến nâng cao.',
    checkInTip: 'Hỏi lễ tân khách sạn giờ đón khách ngoài và lịch các lớp dạy bơi đang liên kết giảng dạy.',
  },
  'hoc-boi-dong-thap:ho boi vinh kim ho boi dong hoa': {
    suitability: 'Phục vụ nhu cầu tập bơi gần nhà cho trẻ em và người dân vùng Vĩnh Kim – Châu Thành (Đồng Tháp).',
    environmentNote: 'Hồ ngoài trời tham khảo mở 07:00–19:00, vé lượt tham khảo 20.000–25.000đ.',
    checkInTip: 'Nằm tại ấp Đông Hòa (Vĩnh Kim); xác nhận lại lịch mở cửa theo mùa và giờ ít nắng buổi sáng/chiều muộn.',
  },
  'hoc-boi-tphcm:ho boi trung tam the thao ho xuan huong': {
    suitability: 'Rất hợp cho người đi làm khu Quận 3 cũ và người sợ nắng nhờ mái che di động ngay trung tâm.',
    environmentNote: 'Hồ 25m phân làn tập rõ ràng, có mái che giảm say nắng trong các khung giờ giữa ngày.',
    checkInTip: 'Số 2 Hồ Xuân Hương (phường Bàn Cờ); hỏi trước lịch nghỉ bảo trì định kỳ và suất bơi tự do buổi tối.',
  },
  'hoc-boi-tphcm:ho boi rach mieu trung tam tdtt rach mieu': {
    suitability: 'Tổ hợp công lập toàn diện tại Phú Nhuận với đủ hồ 50m 10 làn, hồ 25m, 2 làn riêng cho nữ và hồ bán nguyệt 0,6m cho trẻ nhỏ.',
    environmentNote: 'Khu trẻ em có lưới che nắng và khu ghế chờ mái che cho phụ huynh; nước xử lý tuần hoàn sạch sẽ.',
    checkInTip: 'Số 1 Hoa Phượng (khu Phan Xích Long); gửi xe ngay cổng khu thể thao và tránh cao điểm 17:30 nếu muốn bơi làn riêng.',
  },
  'hoc-boi-ha-noi:hapu swimming pool be boi nuoc man hapulico': {
    suitability: 'Rất phù hợp cho trẻ nhỏ, mẹ bầu và người dị ứng clo tại khu Thanh Xuân nhờ hệ thống nước mặn điện phân muối gia nhiệt 31°C.',
    environmentNote: 'Tổ hợp nước mặn bốn mùa quy mô 1.000m² tại tầng B1 tòa 21T2 Hapulico chia 3 bể theo độ tuổi.',
    checkInTip: 'Số 83 Vũ Trọng Phụng; hầm gửi xe rộng nhưng giờ 17:30–19:00 khá đông, nên đến sớm 15 phút để thay đồ.',
  },
};
