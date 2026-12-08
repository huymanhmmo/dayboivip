import { venueEnrichmentsProvincial } from './venueEnrichmentsProvincial';

export interface VenueEnrichment {
  heroDescription?: string;
  suitability?: string;
  environmentNote?: string;
  checkInTip?: string;
  tuitionNote?: string;
  extraFaqs?: Array<{ question: string; answer: string }>;
}

export const venueEnrichments: Record<string, VenueEnrichment> = {
  ...venueEnrichmentsProvincial,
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
  'hoc-boi-ha-noi:be boi bon mua khach san la thanh': {
    suitability: 'Phù hợp cho người đi làm, gia đình quanh khu Vạn Phúc – Đội Cấn muốn không gian bơi bốn mùa yên tĩnh, ít ồn ào.',
    environmentNote: 'Bể trong nhà có mái che kín gió và hệ thống nước ấm duy trì ổn định qua mùa đông Hà Nội.',
    checkInTip: 'Có thể vào từ 226 Vạn Phúc hoặc cổng phụ 218 Đội Cấn; sân gửi xe rộng hơn so với nhiều bể phố trung tâm.',
  },
  'hoc-boi-ha-noi:be boi 115 quan thanh': {
    suitability: 'Phù hợp cho cả người bơi sải đường dài 50m và trẻ em học làm quen nước nhờ bể vầy nông 0,8–1m tách riêng.',
    environmentNote: 'Bể quy chuẩn 50m x 20m sâu 1,25–2m có mái che trong nhà, phục vụ đông học viên quận Ba Đình cũ.',
    checkInTip: 'Số 115 Quán Thánh; giờ 17:00–18:30 thường nhiều lớp học sinh, nên hỏi trước suất bơi sáng nếu muốn làn thoáng.',
  },
  'hoc-boi-ha-noi:be boi bon mua khan quang do': {
    suitability: 'Thân thiện với trẻ em và phụ huynh quanh khu Hoàng Hoa Thám – Văn Cao nhờ khu bơi riêng cho bé và nước ấm quanh năm.',
    environmentNote: 'Bể bốn mùa có mái che kín trong ngõ yên tĩnh, hạn chế gió lùa mùa thu đông.',
    checkInTip: 'Đi từ ngõ 267 Hoàng Hoa Thám hoặc ngõ 97 Văn Cao; kiểm tra trước lối đỗ ô tô nếu đưa bé đi học vào cuối tuần.',
  },
  'hoc-boi-ha-noi:aqua tots hoang cau': {
    suitability: 'Chuyên biệt cho trẻ nhỏ khu Đống Đa cần lớp sĩ số ít theo giáo trình tương tác và kỹ năng sinh tồn chuẩn Mỹ.',
    environmentNote: 'Nằm tại tầng M chung cư Hoàng Cầu Skyline với nước ấm 30–32°C quanh năm và lọc tia UV & Ozone.',
    checkInTip: 'Số 36 Hoàng Cầu; cần đặt lịch đánh giá trình độ ban đầu trước khi xếp lớp cố định cho bé.',
  },
  'hoc-boi-ha-noi:be boi bon mua khach san bao son': {
    suitability: 'Lựa chọn gọn sạch cho người lớn học kèm 1-1 và dân văn phòng dọc trục Nguyễn Chí Thanh – Láng Hạ.',
    environmentNote: 'Bể nước ấm trong nhà có mái che kín gió thuộc khách sạn 4 sao, chia khu riêng cho trẻ em.',
    checkInTip: 'Số 50 Nguyễn Chí Thanh; hỏi lễ tân khách sạn về gói vé lẻ, vé tháng và suất mời HLV dạy kèm.',
  },
  'hoc-boi-ha-noi:be boi bon mua dang tien dong thai thinh': {
    suitability: 'Thuận tiện cho học sinh và người đi làm quanh Đặng Tiến Đông – Thái Thịnh rèn bơi cơ bản 25m với mức chi phí hợp lý.',
    environmentNote: 'Bể 25m bốn mùa có gia nhiệt mùa đông và phân làn rõ ràng giữa người bơi tự do với người học.',
    checkInTip: 'Số 14 Đặng Tiến Đông (ngõ 172 Thái Thịnh cũ); hỏi trước chỗ gửi xe ô tô và ca học chiều tối.',
  },
  'hoc-boi-ha-noi:be boi bon mua viet duc complex': {
    suitability: 'Phù hợp cho gia đình và cư dân quanh Nguyễn Tuân – Lê Văn Lương muốn bơi bốn mùa trong nhà nhiều ánh sáng tự nhiên.',
    environmentNote: 'Thiết kế mái vòm kính đón sáng nhưng chắn gió lạnh mùa đông, nước ấm tuần hoàn liên tục.',
    checkInTip: 'Địa chỉ 187 Nguyễn Tuân (thông hướng 39 Lê Văn Lương); kiểm tra lối xuống hầm và giờ cao điểm ngõ 187 trước khi qua.',
  },
  'hoc-boi-ha-noi:be boi bon mua so 7 ton that thuyet': {
    suitability: 'Tiện lợi cho nhân viên văn phòng cụm Duy Tân – Cầu Giấy bơi sáng sớm hoặc tan làm và trẻ em tập ở khu nước nông.',
    environmentNote: 'Bể trong nhà gia nhiệt bốn mùa, có tách khu tập riêng cho người lớn và trẻ em.',
    checkInTip: 'Số 7 Tôn Thất Thuyết; gần khu văn phòng nên khung 17:30–19:00 khá nhộn nhịp.',
  },
  'hoc-boi-ha-noi:green pool 24 nguyen co thach': {
    suitability: 'Hợp với cư dân Mỹ Đình – Hàm Nghi tìm bể bốn mùa lọc ozone ít mùi clo kèm tiện ích xông hơi.',
    environmentNote: 'Đặt tại tầng 3 tòa Golden Field, nước ấm quanh năm không phụ thuộc thời tiết ngoài trời.',
    checkInTip: 'Số 24 Nguyễn Cơ Thạch; gửi xe dưới hầm tòa nhà và hỏi quầy vé giờ mở cửa buổi sáng sớm.',
  },
  'hoc-boi-ha-noi:cung the thao duoi nuoc my dinh': {
    suitability: 'Lý tưởng cho người tập nâng cao, chuẩn bị thi bơi 50m hoặc học sinh cần môi trường thể thao bài bản đạt chuẩn Olympic.',
    environmentNote: 'Tổ hợp quốc gia có cả bể 50m trong nhà bốn mùa và bể ngoài trời với công suất lọc lớn.',
    checkInTip: 'Đường Lê Đức Thọ; bắt buộc kiểm tra lịch giải đấu hoặc đội tuyển quốc gia tập huấn để tránh ngày tạm đóng cho khách ngoài.',
  },
  'hoc-boi-ha-noi:be boi khach san thang loi': {
    suitability: 'Phù hợp cho người lớn thích bơi ngoài trời thoáng mát ven Hồ Tây, tập luyện nhẹ nhàng vào buổi sáng hoặc chiều mát.',
    environmentNote: 'Bể ngoài trời mở cửa theo mùa thời tiết ấm tại khuôn viên khách sạn 4 sao.',
    checkInTip: 'Số 200 Yên Phụ; xác nhận trước với lễ tân giờ bán vé cho khách không lưu trú.',
  },
  'hoc-boi-ha-noi:green pool thuy khue': {
    suitability: 'Thuận tiện cho cư dân ven Hồ Tây – Thụy Khuê và người nước ngoài cần bể nước ấm trong nhà quanh năm.',
    environmentNote: 'Nằm tại tầng 3 Trung tâm Phụ nữ và Phát triển với tầm nhìn hướng Hồ Tây và phòng tắm nóng lạnh.',
    checkInTip: 'Số 20 Thụy Khuê; hỏi bảo vệ cổng vị trí gửi xe và thẻ thang máy lên tầng 3.',
  },
  'hoc-boi-ha-noi:aqua tots tay ho': {
    suitability: 'Lựa chọn chuyên biệt cho trẻ mầm non và thiếu nhi khu Starlake – Xuân Tảo – Tây Hồ Tây học theo lộ trình sĩ số nhỏ.',
    environmentNote: 'Bể trong nhà kiểm soát nhiệt độ 30–32°C quanh năm theo chuẩn đồng bộ quốc tế.',
    checkInTip: 'Lô H3-LC KĐT Starlake; đặt lịch trải nghiệm trước để được xếp đúng nhóm độ tuổi.',
  },
  'hoc-boi-ha-noi:be boi bon mua tu liem duc dien': {
    suitability: 'Điểm học bơi công lập bốn mùa dễ tiếp cận cho học sinh và gia đình khu Phú Diễn – Cầu Diễn.',
    environmentNote: 'Có mái che kiên cố, phân làn bơi người lớn và khu bể vầy nông riêng cho trẻ nhỏ.',
    checkInTip: 'Số 2 Đức Diễn; bãi xe ngoài cổng rộng rãi, kiểm tra ca đóng/mở trưa trước khi qua.',
  },
  'hoc-boi-ha-noi:green pool hoang mai': {
    suitability: 'Phù hợp cho cư dân bán đảo Linh Đàm – Hoàng Liệt học bơi bốn mùa quanh năm cho cả trẻ em và người lớn.',
    environmentNote: 'Bể trong nhà nước ấm ổn định, chia làn tập và khu an toàn cho trẻ nhỏ kèm xông hơi thảo dược.',
    checkInTip: 'Số 5 Linh Đường; xác nhận suất lớp kèm buổi chiều tối để tránh giờ cao điểm.',
  },
  'hoc-boi-ha-noi:be boi nuoc man bon mua dinh cong': {
    suitability: 'Hợp với trẻ em da nhạy cảm và người mới sợ cay mắt tại KĐT Định Công – Hoàng Mai.',
    environmentNote: 'Bể điện phân muối khoáng nước ấm quanh năm kết hợp mái vòm kính đón sáng tự nhiên.',
    checkInTip: 'Đường Trần Điền KĐT Định Công; hỏi quầy vé giá vé lượt, vé tháng và lịch thay nước bảo trì.',
  },
  'hoc-boi-tphcm:ho boi yet kieu trung tam the thao duoi nuoc yet kieu': {
    suitability: 'Đáp ứng đa dạng từ trẻ mới tập ở hồ có mái che đến người tập bơi thể lực đường dài 50m ngay trung tâm Quận 1 cũ.',
    environmentNote: 'Có đủ 3 cấp hồ gồm hồ 50m Olympic, hồ khởi động 25m và hồ trẻ em có mái che.',
    checkInTip: 'Số 1 Nguyễn Thị Minh Khai; hồ bán vé theo suất cố định trong ngày nên kiểm tra giờ mở cửa suất tiếp theo trước khi đến.',
  },
  'hoc-boi-tphcm:ho boi ky dong': {
    suitability: 'Điểm tập quen thuộc cho người lớn tập bơi 25m và trẻ nhỏ học làm quen nước tại hồ vầy 0,6m khu Quận 3 cũ.',
    environmentNote: 'Hồ lớn 25m x 15m sâu 1,2–1,8m phân làn rõ và tách riêng hồ thiếu nhi.',
    checkInTip: 'Số 40 Kỳ Đồng; buổi sáng sớm từ 06:00–08:00 thường thoáng hơn nhiều so với khung 17:00 chiều.',
  },
  'hoc-boi-tphcm:ho boi lam son clb the thao duoi nuoc lam son': {
    suitability: 'Tổ hợp công lập quy mô lớn khu Quận 5 cũ cho học viên từ cơ bản (hồ trẻ em, hồ 25m) tới tập bơi cự ly (hồ 50m).',
    environmentNote: 'Có 3 hồ riêng biệt cùng khu khán đài có mái che cho phụ huynh ngồi theo dõi.',
    checkInTip: 'Số 242 Trần Bình Trọng; kiểm tra lịch nghỉ bảo trì nước đầu tuần và mang đầy đủ nón bơi theo quy định.',
  },
  'hoc-boi-tphcm:ho boi tan da': {
    suitability: 'Phù hợp cho trẻ em và người ngại nắng đen da tại khu Chợ Lớn nhờ mái che lớn và độ sâu vừa phải 1,0–1,6m.',
    environmentNote: 'Không gian khép kín có mái che hạn chế nắng gắt và mưa rào Sài Gòn.',
    checkInTip: 'Số 69 Tản Đà; ngõ/đoạn đường hay đông giờ tan học, gửi xe đúng bãi của hồ trước khi lên mua vé.',
  },
  'hoc-boi-tphcm:ho boi nuoc man khach san equatorial': {
    suitability: 'Phù hợp cho người lớn và trẻ em cần môi trường nước mặn êm dịu ít mùi clo trong không gian khách sạn yên tĩnh.',
    environmentNote: 'Đặt tại tầng 4 ngoài trời, xử lý muối-clo dịu nhẹ và có khu nước nông riêng cho bé.',
    checkInTip: 'Số 242 Trần Bình Trọng; liên hệ lễ tân khách sạn kiểm tra vé bơi ngày cho khách ngoài trước khi đi.',
  },
  'hoc-boi-tphcm:ho boi nguyen tri phuong': {
    suitability: 'Thuận tiện cho học sinh và người đi làm khu Bắc Hải – Quận 10 cũ rèn luyện sức khỏe trên hồ 25m.',
    environmentNote: 'Hồ ngoài trời 25m tiêu chuẩn có khu vực khán đài chờ cho phụ huynh.',
    checkInTip: 'Số 27A Đồng Nai (Cư xá Bắc Hải); hỏi trước lịch mở bơi tự do tránh trùng giờ câu lạc bộ năng khiếu.',
  },
  'hoc-boi-tphcm:ho boi cong vien van hoa le thi rieng': {
    suitability: 'Thân thiện với gia đình khu Cách Mạng Tháng 8 có trẻ nhỏ cần vừa học bơi vừa làm quen nước tại khu thiếu nhi.',
    environmentNote: 'Nằm trong khuôn viên công viên nhiều cây xanh, có hồ lớn 25m tách khỏi khu vui chơi nước trẻ em.',
    checkInTip: 'Cổng 875 Cách Mạng Tháng 8; giờ cuối tuần khá đông gia đình vui chơi, học kỹ thuật nên ưu tiên ngày thường.',
  },
  'hoc-boi-tphcm:ho boi trung tam tdtt quan khu 7': {
    suitability: 'Rất phù hợp cho người cần bơi buổi trưa/đầu chiều hoặc học lâu ngoài giờ nắng nhờ mái vòm thép lớn che kín mặt hồ 50m.',
    environmentNote: 'Mái che cao thoáng chắn nắng mưa tốt, độ sâu phân chia hợp lý.',
    checkInTip: 'Số 202 Hoàng Văn Thụ; gửi xe khu vực cổng sân vận động và hỏi quy định suất bơi tại quầy vé.',
  },
  'hoc-boi-tphcm:ho boi trien lam tan binh trung tam vhtt quan tan binh': {
    suitability: 'Phục vụ toàn diện từ người mới (bể 0,6–1,2m) đến người bơi sải 50m sâu 1,4–2,5m quanh khu Bảy Hiền – Hoàng Văn Thụ.',
    environmentNote: 'Tổ hợp công lập ngoài trời thoáng rộng tách rõ bể 50m và bể tập luyện nhỏ.',
    checkInTip: 'Lối vào từ 67 Xuân Hồng hoặc 446–448 Hoàng Văn Thụ; xác nhận ngày vệ sinh hồ trước khi đi.',
  },
  'hoc-boi-tphcm:ho boi tay thanh': {
    suitability: 'Phù hợp cho sinh viên, người đi làm và trẻ nhỏ khu Tân Phú cần phân cấp mực nước rõ ràng với mức vé tiết kiệm.',
    environmentNote: 'Khuôn viên chữ L chia 3 hồ riêng biệt: hồ trẻ em 0,5m, hồ tập 1–1,6m và hồ lớn rèn sức bền.',
    checkInTip: 'Thông hai mặt đường 87 Chế Lan Viên và 72 Dương Đức Hiền; gửi xe dễ hơn ở cổng đường rộng giờ chiều.',
  },
  'hoc-boi-tphcm:ho boi hai quan truong hai quan': {
    suitability: 'Lý tưởng cho người học bơi sải đường dài muốn tận hưởng gió sông Sài Gòn thoáng mát tại cụm Bình Thạnh – Vinhomes.',
    environmentNote: 'Có cả hồ 50m ngoài trời và hồ phụ 25m có mái che, cứu hộ giám sát kỷ luật.',
    checkInTip: 'Số 12 Nguyễn Hữu Cảnh; tuân thủ nội quy cổng cơ sở quốc phòng và mang mũ bơi khi xuống hồ 50m.',
  },
  'hoc-boi-tphcm:ho boi dai dong trung tam tdtt quan binh thanh': {
    suitability: 'Điểm học bơi công lập trọng điểm cho cư dân Bình Thạnh từ trẻ mới tập đến học viên bơi thi đấu 50m.',
    environmentNote: 'Quy tụ bể 50m, bể 25m và hồ vầy thiếu nhi ngoài trời trong khuôn viên thoáng rộng.',
    checkInTip: 'Số 25A Nơ Trang Long; kiểm tra trước giờ mở cửa theo ca và quy định trang phục bơi tại quầy.',
  },
  'hoc-boi-tphcm:ho boi hoa binh': {
    suitability: 'Phù hợp cho trẻ em (hồ 0,6–0,8m) và người lớn tập bơi 25m tại Quận 8 cũ không ngại nắng gắt nhờ có mái che.',
    environmentNote: 'Gồm cụm bể 25m sâu 1,4–2m và bể trẻ em riêng với hệ thống lọc tuần hoàn.',
    checkInTip: 'Số 9 Phạm Hùng (gần cầu Chánh Hưng); buổi sáng và đầu giờ chiều ít đông hơn sau 17:30.',
  },
  'hoc-boi-tphcm:ho boi the imperial hotel vung tau': {
    suitability: 'Phù hợp cho người lớn, khách lưu trú hoặc học viên muốn tập kỹ năng nổi và kiểm soát nhịp thở trước khi ra biển Bãi Sau.',
    environmentNote: 'Hồ ngoài trời sát biển trong khuôn viên khách sạn 5 sao đường Thùy Vân.',
    checkInTip: 'Số 159 Thùy Vân (Vũng Tàu); hỏi trước lễ tân về điều kiện vé bơi trong ngày cho khách không lưu trú.',
  },
  'hoc-boi-da-nang:be boi bon mua 30 4': {
    suitability: 'Lựa chọn thuận tiện hàng đầu cho người học bơi quanh năm ở Hải Châu, nhất là giai đoạn mùa mưa lạnh tại Đà Nẵng.',
    environmentNote: 'Bể trong nhà có mái che kín gió, nước ấm gia nhiệt tự động và phân làn tập rõ.',
    checkInTip: 'Số 39 đường 30 Tháng 4; xác nhận suất học kèm buổi chiều tối để tránh giờ lớp thiếu nhi đông.',
  },
  'hoc-boi-da-nang:be boi quan khu 5': {
    suitability: 'Rất thích hợp cho học viên tập bơi cự ly 50m và học sinh muốn rèn kỹ thuật bơi chuẩn trong môi trường thể thao quân đội.',
    environmentNote: 'Bể ngoài trời 50m trong khu liên hợp số 7 Duy Tân, kiểm soát nước và cứu hộ chặt chẽ.',
    checkInTip: 'Kiểm tra lịch thi đấu hoặc hội thao nội bộ ngành trước khi đến tập tự do.',
  },
  'hoc-boi-da-nang:fuji swimming club fhome': {
    suitability: 'Phù hợp cho người đi làm khu trung tâm Thạch Thang tìm hồ trong nhà nước ấm kèm xông hơi sau khi tập.',
    environmentNote: 'Tầng 5 tòa FHOME (16 Lý Thường Kiệt), chắn mưa nắng và gió lạnh rất tốt.',
    checkInTip: 'Hỏi quầy lễ tân tầng 5 về gói vé lẻ cho khách ngoài so với thẻ hội viên tháng.',
  },
  'hoc-boi-da-nang:ho boi caribe hoa xuan': {
    suitability: 'Hợp với phụ huynh tại Cẩm Lệ – Hòa Xuân – Điện Bàn Bắc muốn đưa bé tới hồ thoáng mát có cầu trượt tách riêng khu người lớn.',
    environmentNote: 'Hồ ngoài trời có khu vầy thiếu nhi và không gian nghỉ chờ cho gia đình.',
    checkInTip: 'Ngã tư Diên Hồng – Vũ Đình Liên; vào chiều cuối tuần khá đông trẻ em vui chơi, học kèm nên ưu tiên sáng.',
  },
  'hoc-boi-can-tho:ho boi hung quan': {
    suitability: 'Điểm học bơi chuyên sâu cho trẻ từ 4 tuổi và người lớn ở Ninh Kiều – An Bình nhờ nhiều tầng độ sâu linh hoạt.',
    environmentNote: 'Hồ ngoài trời sạch sẽ với lộ trình đào tạo từ làm quen nước đến kỹ thuật nâng cao.',
    checkInTip: 'Số 122 Hoàng Quốc Việt; hỏi lịch khai giảng khóa theo tháng hoặc ca kèm 1-1 cho người lớn.',
  },
  'hoc-boi-can-tho:ho boi dh nam can tho dnc pool': {
    suitability: 'Phù hợp cho sinh viên, người đi làm và học sinh khu Cái Răng cần hồ dài tiêu chuẩn quốc gia rộng trên 1.200m².',
    environmentNote: 'Có khu thi đấu người lớn và hồ cạn trẻ em cùng phần khán đài có mái che.',
    checkInTip: 'Số 168 Nguyễn Văn Cừ nối dài; kiểm tra khung giờ dành cho sinh viên trường để tránh ca đông.',
  },
  'hoc-boi-can-tho:ho boi khach san muong thanh luxury can tho': {
    suitability: 'Thích hợp cho gia đình và người lớn học kèm riêng tại khu Cồn Cái Khế với hồ chính 2m, Jacuzzi và hồ trẻ em 0,5m.',
    environmentNote: 'Hồ ngoài trời ~700m² view sông thoáng mát trong khuôn viên khách sạn 5 sao.',
    checkInTip: 'Xác nhận trực tiếp lễ tân khách sạn gói vé bơi ngày cho khách ngoài và điều kiện đi cùng HLV.',
  },
  'hoc-boi-hai-phong:be boi ben binh trung tam dua thuyen boi lan hai phong': {
    suitability: 'Phù hợp cho học viên tập bơi kỹ thuật chuẩn và bơi đường dài tại bể 50m tiêu chuẩn quốc gia giữa trung tâm Hồng Bàng.',
    environmentNote: 'Cụm bể 50m có cả khu trong nhà và ngoài trời với mực nước sâu 1,4–2,2m.',
    checkInTip: 'Số 1 Nguyễn Thượng Hiền; hỏi trước khung giờ mở cửa cho công chúng ngoài giờ tập đội tuyển thành phố.',
  },
  'hoc-boi-hai-phong:be boi bon mua aqua dreams vinhomes imperia': {
    suitability: 'Ưu tiên cho trẻ em da nhạy cảm và cư dân Hồng Bàng muốn bơi bốn mùa nước ấm khử trùng điện phân muối + UV.',
    environmentNote: 'Nằm tại tầng 3 Clubhouse phân khu Paris (Vinhomes Imperia), không mùi clo nồng.',
    checkInTip: 'Xác nhận rõ quy định thẻ cư dân, khách đi kèm hoặc điều kiện đăng ký khóa qua đơn vị liên kết.',
  },
  'hoc-boi-hai-phong:be boi bon mua paradise pool': {
    suitability: 'Đáp ứng tốt cả trẻ mầm non (0,4–0,6m), thiếu nhi (0,8–1,1m) và người lớn (1,4–1,6m) quanh khu Ngã 5 Lê Hồng Phong.',
    environmentNote: 'Bể bốn mùa trong nhà ứng dụng điện phân muối dịu nhẹ cho da và duy trì nước ấm quanh năm.',
    checkInTip: 'Số 2 Lô 1A KĐT Ngã 5 – Lê Hồng Phong; kiểm tra vé lượt hoặc gói khóa học trực tiếp tại quầy.',
  },
  'hoc-boi-hai-phong:be boi bon mua ho sen trung tam the thao ho sen': {
    suitability: 'Rất thân thiện với người mới tập và người còn sợ nước sâu tại Lê Chân nhờ đáy bể thoai thoải chỉ từ 0,8–1,4m.',
    environmentNote: 'Bể bốn mùa trong nhà có gia nhiệt tự động, giữ nhiệt ổn định mùa đông Hải Phòng.',
    checkInTip: 'Số 10 Hồ Sen; khu phố này hơi hẹp vào giờ tan tầm, nên đi sớm 10–15 phút nếu đi ô tô.',
  },
  'hoc-boi-hue:be boi trung tam the thao tinh 01 ha huy tap': {
    suitability: 'Địa điểm học bơi phổ thông quy mô lớn nhất TP. Huế cho cả trẻ nhỏ (khu nước nông) lẫn người tập bơi sải theo làn.',
    environmentNote: 'Bể ngoài trời công lập mở rộng mạnh vào mùa nắng, có làn bơi phân chia rõ.',
    checkInTip: 'Số 01 Hà Huy Tập (Thuận Hóa); hỏi lịch bảo trì và lưu ý Huế thường mưa lạnh kéo dài từ tháng 10–1.',
  },
  'hoc-boi-hue:be boi nuoc am star fitness the manor crown': {
    suitability: 'Giải pháp học bơi quanh năm cho cư dân và trẻ em Huế vào mùa mưa rét nhờ gia nhiệt Heatpump và lọc muối biển.',
    environmentNote: 'Đặt tại tầng 5–6 tháp The Manor Crown (62 Tố Hữu), kín gió và dịu nhẹ với mắt bé.',
    checkInTip: 'Hỏi quầy Star Fitness về chính sách vé trải nghiệm lẻ vs thẻ hội viên trước khi đặt lịch HLV.',
  },
  'hoc-boi-khanh-hoa:ho boi yersin trung tam vhtt the thao nha trang': {
    suitability: 'Lựa chọn truyền thống ngay trung tâm Nha Trang cho học sinh và người lớn tập bơi kỹ thuật trước khi bơi biển.',
    environmentNote: 'Hồ ngoài trời công cộng trên trục Yersin, thuận tiện ghé tập vào ca sáng sớm mát mẻ.',
    checkInTip: 'Số 10–12 Yersin; kiểm tra giờ nghỉ trưa và ngày vệ sinh nước định kỳ tại phòng vé.',
  },
  'hoc-boi-lam-dong:ho boi nuoc am phu dong da lat': {
    suitability: 'Điểm học bơi nước ấm lâu năm tại Đà Lạt cho học sinh và người lớn cần nhiệt độ ổn định 28–32°C giữa khí hậu cao nguyên.',
    environmentNote: 'Bể trong nhà có mái che kiên cố, tách khu người lớn và trẻ nhỏ riêng.',
    checkInTip: 'Số 02 Trần Nhân Tông; mang sẵn khăn choàng giữ ấm để thay ngay sau khi lên khỏi hồ.',
  },
  'hoc-boi-lam-dong:ho boi nuoc am dalat wonder': {
    suitability: 'Phù hợp cho trẻ nhỏ và người nhạy cảm với mùi clo tại trung tâm Đà Lạt nhờ lọc hiện đại và nước ấm 28–31°C.',
    environmentNote: 'Bể trong nhà giữ nhiệt đều giúp học viên thoải mái tập luyện cả buổi chiều tối lạnh.',
    checkInTip: 'Số 111 Nguyễn Văn Trỗi; liên hệ trước để xem khung giờ nhận lớp kèm riêng tránh ca đông.',
  },
  'hoc-boi-ha-noi:be boi tang bat ho': {
    suitability: 'Thuận tiện cho cư dân và dân văn phòng khu Hai Bà Trưng – Hoàn Kiếm tập bơi bốn mùa hoặc học kèm buổi sáng sớm.',
    environmentNote: 'Bể trong nhà gia nhiệt tự động kết hợp xử lý nước ozone giảm mùi clo, mái che kín gió.',
    checkInTip: 'Số 3 Tăng Bạt Hổ; ca 17:00–18:30 có nhiều lớp thiếu nhi, người bơi tự do nên chọn buổi sáng hoặc sau 19:00.',
  },
  'hoc-boi-ha-noi:be boi dai hoc thuy loi': {
    suitability: 'Lựa chọn hàng đầu cho sinh viên, người tập bơi cự ly 50m có mái che khung thép tại Đống Đa với khu trẻ em sâu ~1,0m tách riêng.',
    environmentNote: 'Lòng bể chính 50m x 25m chia 6 làn sâu 1,4–2,0m, có khán đài bậc thang và bãi gửi xe rộng.',
    checkInTip: 'Ngõ 95 Chùa Bộc; xác nhận thời điểm khai mở mùa hè và quy định mũ bơi khi xuống làn 50m.',
  },
  'hoc-boi-ha-noi:be boi bon mua green stars': {
    suitability: 'Hợp với gia đình cư dân trục Phạm Văn Đồng – Cổ Nhuế tìm bể trong nhà nước ấm có khu nước nông cho trẻ em.',
    environmentNote: 'Đặt tại tầng hầm B1 tòa nhà KĐT Green Stars, duy trì nhiệt độ ổn định qua mùa lạnh.',
    checkInTip: 'Số 234 Phạm Văn Đồng; hỏi trước bảo vệ/quầy vé vị trí thang máy xuống hầm B1 và chính sách vé khách ngoài.',
  },
  'hoc-boi-ha-noi:be boi hoc vien ky thuat quan su': {
    suitability: 'Rất phù hợp cho người bơi thể lực trên bể 50m 9 làn và học sinh khu Nghĩa Đô – Hoàng Quốc Việt học bơi mùa hè.',
    environmentNote: 'Bể ngoài trời 50m x 25m sâu 1,3–2,0m có khán đài mái che một bên.',
    checkInTip: 'Số 236 Hoàng Quốc Việt; gửi xe trong khuôn viên học viện và hỏi lịch mở cửa theo mùa nắng ấm.',
  },
  'hoc-boi-ha-noi:be boi hoc vien tai chinh': {
    suitability: 'Thuận tiện cho sinh viên Bắc Từ Liêm – Đông Ngạc tập luyện trên 9 làn bơi dưới mái vòm kính che nắng mưa.',
    environmentNote: 'Mặt bằng gần 1.000m² có cầu thang 4 góc và bục xuất phát, chủ yếu mở cửa theo mùa nóng.',
    checkInTip: 'Số 58 Lê Văn Hiến; kiểm tra lịch học giáo dục thể chất sinh viên để chọn ca mở cho khách ngoài.',
  },
  'hoc-boi-ha-noi:be boi bon mua rainbow linh dam': {
    suitability: 'Phù hợp cho cư dân bán đảo Linh Đàm ưa thích bơi nước ấm trên tầng cao ngắm toàn cảnh hồ.',
    environmentNote: 'Tọa lạc tại tầng 22 tòa A2-CT2 KĐT Tây Nam Linh Đàm, không gian kín gió.',
    checkInTip: 'Kiểm tra quy định thẻ thang máy lên tầng 22 và chính sách bảo lãnh khách ngoài tại quầy dịch vụ tòa nhà.',
  },
  'hoc-boi-ha-noi:green pool thanh tri': {
    suitability: 'Phù hợp cho trẻ em khu Thanh Trì – Ngọc Hồi – Linh Nam theo học giáo viên có chứng chỉ sư phạm thể thao.',
    environmentNote: 'Bể bốn mùa nước ấm nằm trong khuôn viên Trung tâm VHTT Thanh Trì.',
    checkInTip: 'Ngõ 673 Ngọc Hồi; sân gửi xe trung tâm thể thao rộng rãi, dễ đón trả vào giờ tan tầm.',
  },
  'hoc-boi-ha-noi:be boi bon mua housinco tan trieu': {
    suitability: 'Hợp với cư dân cụm Kim Giang – Nguyễn Xiển tìm bể vòm kính nước ấm có chứng nhận hoạt động đầy đủ.',
    environmentNote: 'Tầng 5 Housinco Grand Tower đón sáng tự nhiên qua mái vòm kính và có cứu hộ trực.',
    checkInTip: 'Ô CT5 KĐT Tây Nam Kim Giang I; hỏi quầy quản lý bể giờ nhận khách ngoài và vé tháng.',
  },
  'hoc-boi-ha-noi:be boi ho guom plaza': {
    suitability: 'Thuận tiện cho dân văn phòng và gia đình khu Trần Phú – Mộ Lao (Hà Đông) bơi bốn mùa lọc ozone ngay trung tâm.',
    environmentNote: 'Đặt tại tầng 5 tòa Hồ Gươm Plaza, phòng thay đồ và tắm tráng nóng lạnh sạch sẽ.',
    checkInTip: 'Số 102 Trần Phú (Hà Đông); dễ kết hợp di chuyển bằng tuyến tàu điện Cát Linh – Hà Đông.',
  },
  'hoc-boi-ha-noi:be boi bon mua thanh ha kdt thanh ha cienco 5': {
    suitability: 'Đáp ứng tốt nhu cầu học bơi của hàng nghìn hộ dân KĐT Thanh Hà – Kiến Hưng nhờ diện tích mặt nước lớn 1.250m².',
    environmentNote: 'Bể trong nhà có mái che kiên cố, cấp nhiệt bốn mùa và phân khu người lớn – trẻ em rõ ràng.',
    checkInTip: 'Khu liên hợp thể thao Thanh Hà B – Cienco 5; hỏi lịch lớp kèm 1-1 buổi chiều cuối tuần.',
  },
  'hoc-boi-ha-noi:be boi bon mua mai phuc long bien': {
    suitability: 'Điểm bơi nước ấm dịch vụ quen thuộc cho học sinh và gia đình khu Phúc Đồng – Bồ Đề – Long Biên.',
    environmentNote: 'Bể trong nhà mái che kín gió, gia nhiệt ổn định suốt mùa thu đông.',
    checkInTip: 'Số 190 Mai Phúc; đường trước cổng thoáng, thuận tiện dừng xe đưa đón.',
  },
  'hoc-boi-ha-noi:be boi bon mua olympia viet hung': {
    suitability: 'Hợp với trẻ em và người lớn KĐT Việt Hưng muốn tập tại bể nước nóng bốn mùa với công nghệ lọc Nhật Bản.',
    environmentNote: 'Lô TH05 KĐT mới Việt Hưng, tách rõ khu tập trẻ em và làn bơi thể thao người lớn.',
    checkInTip: 'Kiểm tra lịch mở cửa buổi sáng sớm và giờ khóa học sinh buổi chiều để chọn ca phù hợp.',
  },
  'hoc-boi-ha-noi:be boi bon mua green house ct17 viet hung': {
    suitability: 'Phù hợp cho cư dân cụm chung cư Việt Hưng ưa thích bể bốn mùa nước ấm yên tĩnh nhiều cây xanh.',
    environmentNote: 'Tầng 2 tòa GH6 CT17 Việt Hưng, môi trường gia đình gọn gàng.',
    checkInTip: 'Xác nhận quy định thẻ cư dân hoặc vé khách ngoài tại quầy quản lý tầng 2.',
  },
  'hoc-boi-ha-noi:be boi bon mua renaissance aeon mall long bien': {
    suitability: 'Lý tưởng cho gia đình, người đi làm và khách Nhật/expat cần tiêu chuẩn câu lạc bộ bơi & fitness chuẩn Nhật ngay trong TTTM.',
    environmentNote: 'Bể trong nhà nước ấm ~30°C quanh năm chia 6–7 làn bơi, có làn đi bộ dưới nước, khu trẻ em và khu tắm onsen.',
    checkInTip: 'Tầng 1–2 AEON Mall Long Biên (27 Cổ Linh); gửi xe tại bãi TTTM và kiểm tra chính sách gói hội viên vs vé trải nghiệm.',
  },
  'hoc-boi-ha-noi:aqua tots gia lam vinhomes ocean park': {
    suitability: 'Chuyên biệt cho trẻ nhỏ từ mầm non khu Vinhomes Ocean Park – Gia Lâm theo giáo trình chuẩn Mỹ sĩ số ít.',
    environmentNote: 'Nằm tại PT-01, duy trì nước ấm 30–32°C quanh năm và thiết bị đồng bộ nhập khẩu.',
    checkInTip: 'Cần liên hệ đặt lịch đánh giá trình độ trước khi chọn ca học cố định trong tuần.',
  },
  'hoc-boi-ha-noi:be boi bon mua mai kinh sapphire 2 vinhomes ocean park 1': {
    suitability: 'Phục vụ cư dân Vinhomes Ocean Park bơi bốn mùa trên mặt bể quy mô 1.000m² dưới mái kính toàn cảnh.',
    environmentNote: 'Tầng 6 nhà để xe nổi phân khu Sapphire 2, cấp nhiệt nước ấm quanh năm.',
    checkInTip: 'Cần xuất trình thẻ/vân tay cư dân Vinhomes Ocean Park hoặc đi cùng cư dân bảo lãnh theo quy định BQL.',
  },
  'hoc-boi-ha-noi:be boi bon mua khu do thi dang xa gia lam': {
    suitability: 'Lựa chọn chi phí bình dân cho gia đình và học sinh quanh Đặng Xá – Trâu Quỳ tập bơi bốn mùa có mái che.',
    environmentNote: 'Tòa nhà Dịch vụ Thể thao KĐT Đặng Xá, nguồn nước xử lý định kỳ quanh năm.',
    checkInTip: 'Xác nhận tại quầy giờ mở cửa sáng/chiều và lịch giáo viên dạy kèm riêng.',
  },
  'hoc-boi-ha-noi:be boi bon mua sapphire vinhomes smart city': {
    suitability: 'Dành cho cư dân phân khu Sapphire – Vinhomes Smart City muốn bơi làn 25m và khu bể vầy trẻ em trong nhà.',
    environmentNote: 'Gia nhiệt nước ấm tự động và lọc ozone kèm phòng tắm tráng nóng lạnh.',
    checkInTip: 'Kiểm tra kỹ điều kiện đăng ký cư dân/khách đi kèm tại ban quản lý phân khu Sapphire.',
  },
  'hoc-boi-ha-noi:be boi bon mua an hung duong noi': {
    suitability: 'Phù hợp cho học sinh và người lớn dọc trục Tố Hữu – Dương Nội tìm bể bốn mùa lọc ozone có cứu hộ trực 100%.',
    environmentNote: 'Tòa CT7 KĐT An Hưng, duy trì làn riêng cho học viên tập luyện.',
    checkInTip: 'Nút giao Tố Hữu hay đông lúc 17:30; ưu tiên đi bằng đường nội khu hoặc ca sau 19:00.',
  },
  'hoc-boi-ha-noi:be boi bon mua 33c pham ngu lao': {
    suitability: 'Tiện cho người đi làm khu Hoàn Kiếm – Phan Chu Trinh tập bơi nước ấm và học kèm riêng ngay trung tâm phố cổ.',
    environmentNote: 'Bể trong nhà gia nhiệt bốn mùa, bố trí làn riêng cho lớp học kèm.',
    checkInTip: 'Số 33C Phạm Ngũ Lão; phố trung tâm chỗ đỗ ô tô hạn chế, thuận tiện nhất bằng xe máy.',
  },
  'hoc-boi-ha-noi:be boi cung thieu nhi dong anh': {
    suitability: 'Điểm học bơi hè quen thuộc cho thiếu nhi Đông Anh với bể nông an toàn, phao phân làn và khán đài chờ.',
    environmentNote: 'Đường Cao Lỗ, bể ngoài trời có mái che nắng hoạt động mạnh mùa hè.',
    checkInTip: 'Kiểm tra lịch tuyển sinh khóa thiếu nhi dịp tháng 5–8 tại Cung Thiếu nhi.',
  },
  'hoc-boi-ha-noi:be boi bon mua hinode royal park': {
    suitability: 'Phục vụ cư dân KĐT Hinode Royal Park – Hoài Đức bơi bốn mùa điện phân muối kết hợp xông hơi.',
    environmentNote: 'Bể trong nhà giữ ấm mùa đông và làn bơi tiêu chuẩn tập luyện.',
    checkInTip: 'Xác nhận quy định thẻ cư dân hoặc vé khách ngoài tại ban quản lý KĐT Di Trạch.',
  },
  'hoc-boi-ha-noi:be boi kdt tan tay do': {
    suitability: 'Phù hợp cho trẻ em khu Đan Phượng nhờ bể nông 0,8m riêng biệt bên cạnh khu 25m cho người lớn.',
    environmentNote: 'Có mái che và xử lý nước ít mùi clo gắt.',
    checkInTip: 'KĐT Tân Tây Đô (Tân Lập); hỏi lịch giờ học buổi chiều ít nắng.',
  },
  'hoc-boi-ha-noi:be boi the thao dh fpt hoa lac': {
    suitability: 'Phục vụ sinh viên và học viên khu Công nghệ cao Hòa Lạc rèn bơi sải 6 làn và kỹ năng bơi sinh tồn.',
    environmentNote: 'Bể ngoài trời 6 làn trang bị phao cứu sinh tại xã Thạch Hòa.',
    checkInTip: 'Hỏi trước cổng kiểm soát ra vào khu campus Hòa Lạc nếu là học viên ngoài trường.',
  },
  'hoc-boi-ha-noi:be boi bon mua nghia tan': {
    suitability: 'Rất thuận tiện cho học sinh và phụ huynh khu Nghĩa Đô – Tô Hiệu học bơi bốn mùa nước ấm lọc ozone.',
    environmentNote: 'Nằm tại Trường THCS Nghĩa Tân (14 Tô Hiệu), mở dịch vụ bốn mùa quanh năm.',
    checkInTip: 'Gửi xe ngay cổng phụ khu thể thao; tránh ca 16:30–18:00 lúc học sinh tan trường rất đông.',
  },
  'hoc-boi-ha-noi:be boi vuon nhat zen park smart city': {
    suitability: 'Hợp với cư dân Smart City thích tập bơi ngoài trời cảnh quan vườn Nhật cùng khu bể trẻ em tách biệt.',
    environmentNote: 'KĐT Vinhomes Smart City (Tây Mỗ); chủ yếu vận hành vào mùa nắng ấm.',
    checkInTip: 'Bắt buộc tuân thủ quy định cư dân/người bảo lãnh của Vinhomes Smart City.',
  },
  'hoc-boi-ha-noi:be boi kdt flc premier parc dai mo': {
    suitability: 'Thuận tiện cho cư dân và khách khu Đại Mỗ – Xuân Phương bơi nước ấm bốn mùa kèm xông hơi khô và tủ đồ thông minh.',
    environmentNote: 'Bể trong nhà điều nhiệt trên trục Lê Quang Đạo kéo dài.',
    checkInTip: 'Liên hệ trước lễ tân dự án kiểm tra giá vé bơi lẻ và suất nhận dạy kèm 1-1.',
  },
  'hoc-boi-ha-noi:be boi dh cong nghiep ha noi': {
    suitability: 'Điểm bơi 50m nhiều làn giá vé sinh viên hợp lý cho thanh niên, học sinh quanh Cầu Diễn – Phú Diễn.',
    environmentNote: 'Số 298 Cầu Diễn; bể ngoài trời mở theo mùa ấm và thay lọc nước hằng ngày.',
    checkInTip: 'Thuận tiện đi tàu điện Nhổn – Ga Hà Nội thẳng tới cổng trường; kiểm tra giờ mở cho khách ngoài.',
  },
  'hoc-boi-ha-noi:be boi bon mua ecohome': {
    suitability: 'Phù hợp cho gia đình khu Đông Ngạc – Bắc Từ Liêm bơi nước ấm khử trùng muối khoáng an toàn quanh năm.',
    environmentNote: 'KĐT Ecohome 3 (đường Tân Xuân), gia nhiệt điện toán và khu tắm tráng rộng rãi.',
    checkInTip: 'Hỏi quầy dịch vụ về sự khác biệt vé lượt cư dân vs khách ngoài trước khi vào.',
  },
  'hoc-boi-tphcm:ho boi khach san victory': {
    suitability: 'Hợp với người lớn tìm không gian yên tĩnh ngay Quận 3 cũ để học kèm 1-1 nhẹ nhàng tránh ồn ào.',
    environmentNote: 'Số 14 Võ Văn Tần; hồ trên cao có mái che một phần giảm nắng trưa.',
    checkInTip: 'Xác nhận tại lễ tân khách sạn khung giờ cho phép khách không lưu trú mua vé bơi.',
  },
  'hoc-boi-tphcm:ho boi nha thieu nhi quan 6 ho boi vinh hao': {
    suitability: 'Địa chỉ thân thuộc cho thiếu nhi Quận 6 – Bình Phú học bơi cơ bản ở bể nhỏ 0,8–1,6m trước khi sang bể lớn.',
    environmentNote: 'Số 212 Nguyễn Văn Luông; khuôn viên rộng tách biệt hai hồ rõ ràng.',
    checkInTip: 'Hỏi trước lịch khai giảng lớp hè của Nhà Thiếu nhi để giữ chỗ buổi chiều.',
  },
  'hoc-boi-tphcm:ho boi phu lam': {
    suitability: 'Điểm tập 25m (1,2–1,8m) và khu nông trẻ em quen thuộc ven công viên Phú Lâm với chi phí công lập dễ tiếp cận.',
    environmentNote: 'Số 157 Kinh Dương Vương nhiều cây xanh; hồ có lịch nghỉ Thứ Hai hằng tuần để thay nước.',
    checkInTip: 'Luôn tránh đến vào Thứ Hai bảo trì; ca sáng 06:00–08:00 nước mát và ít đông nhất.',
  },
  'hoc-boi-tphcm:ho boi the western capital': {
    suitability: 'Thân thiện với gia đình có trẻ nhỏ tại Bình Phú muốn hồ chung cư mới sạch, có cầu trượt và ít đông hơn hồ công cộng.',
    environmentNote: 'Số 116 Lý Chiêu Hoàng; hồ ngoài trời mở đón khách ngoài tùy khung giờ.',
    checkInTip: 'Kiểm tra tại cổng bảo vệ/quầy vé quy định đăng ký khách ngoài và phí gửi xe tầng hầm.',
  },
  'hoc-boi-tphcm:ho boi noi khu chung cu res 11': {
    suitability: 'Phù hợp cho cư dân Res 11 (205 Lạc Long Quân) cần tập luyện riêng tư trong không gian kiểm soát an ninh.',
    environmentNote: 'Hồ ngoài trời trên tầng tiện ích cao tầng.',
    checkInTip: 'Chắc chắn có thẻ cư dân hoặc sự chấp thuận của BQL chung cư trước khi hẹn giáo viên ngoài vào dạy.',
  },
  'hoc-boi-tphcm:ho boi cong vien nuoc dam sen': {
    suitability: 'Phù hợp cho trẻ nhỏ còn sợ nước vui chơi làm quen hồ tạo sóng cùng gia đình vào dịp cuối tuần.',
    environmentNote: 'Số 3 Hòa Bình; tổ hợp giải trí ngoài trời quy mô lớn, không chuyên làn bơi tốc độ.',
    checkInTip: 'Nếu mục tiêu là tập kỹ thuật bơi ếch/sải bài bản, ưu tiên các hồ thể thao 25m–50m lân cận.',
  },
  'hoc-boi-tphcm:ho boi cong hoa trung tam trien lam tan binh': {
    suitability: 'Thuận tiện cho người đi làm trục Cộng Hòa – sân bay Tân Sơn Nhất cần bể 50m bình dân để tập sau giờ làm.',
    environmentNote: 'Số 20 Cộng Hòa; hồ ngoài trời kèm khu bể thiếu nhi.',
    checkInTip: 'Nên đi trước 17:00 hoặc sau 19:00 để tránh đoạn kẹt xe mặt tiền Cộng Hòa.',
  },
  'hoc-boi-tphcm:ho boi ly thanh tong': {
    suitability: 'Phù hợp cho học viên khu Tân Phú cần mặt hồ 25m rộng 1.300m² có tách riêng hồ trẻ em và một phần mái che.',
    environmentNote: 'Số 180/22 Lý Thánh Tông; mái che một phần giúp giảm bớt nắng gắt buổi chiều.',
    checkInTip: 'Vào hẻm 180 Lý Thánh Tông; kiểm tra giờ mở suất chiều và ngày bảo trì tại quầy.',
  },
  'hoc-boi-tphcm:ho boi celadon sports resort club': {
    suitability: 'Lựa chọn cao cấp cạnh AEON Mall Tân Phú cho gia đình muốn làn bơi chuẩn quốc tế kèm hồ trẻ em, Jacuzzi và xông hơi.',
    environmentNote: 'Số 2 đường D2 KĐT Celadon City; không gian resort rộng thoáng.',
    checkInTip: 'Hỏi trước quầy thành viên Celadon về gói vé ngày/khóa học hoặc điều kiện đi kèm hội viên.',
  },
  'hoc-boi-tphcm:ho boi lang hoa': {
    suitability: 'Ưu tiên cho trẻ nhỏ và học viên khu Gò Vấp nhạy cảm clo nhờ công nghệ lọc ozone hạn chế mùi hóa chất.',
    environmentNote: 'Số 57/1 Lê Văn Thọ; hồ lớn sâu 1,6m phân làn tách riêng khỏi hồ vầy trẻ em.',
    checkInTip: 'Cuối tuần khá đông gia đình; nên hẹn ca kèm 1-1 vào sáng các ngày trong tuần.',
  },
  'hoc-boi-tphcm:ho boi trung tam the duc the thao quan 9': {
    suitability: 'Phù hợp cho sinh viên Thủ Đức – Khu Công nghệ cao tập bơi với vé công lập tiết kiệm ngay mặt tiền Lê Văn Việt.',
    environmentNote: 'Số 343 Lê Văn Việt (Hiệp Phú); tách rõ hồ lớn người lớn và khu tập trẻ em.',
    checkInTip: 'Kiểm tra khung giờ mở bơi tự do tránh giờ huấn luyện năng khiếu địa phương.',
  },
  'hoc-boi-tphcm:ho boi anh vien kdc gia hoa': {
    suitability: 'Phù hợp cho học viên phường Phước Long B – Thủ Đức cần mặt nước sạch, phòng tắm tráng mới để học kèm theo giáo án bài bản.',
    environmentNote: 'Số 523A Đỗ Xuân Hợp KDC Gia Hòa, thoáng mát tách riêng khu trẻ em.',
    checkInTip: 'Đặt lịch trước với quản lý CLB để nắm giờ khai giảng và chi phí vé lượt.',
  },
  'hoc-boi-tphcm:ho boi vinhomes grand park': {
    suitability: 'Phục vụ cư dân đại đô thị Vinhomes Grand Park (Long Thạnh Mỹ) bơi giải trí và dạy kèm cho trẻ trong nội khu.',
    environmentNote: 'Đường Nguyễn Xiển; gồm cụm hồ nhiệt đới, hồ muối khoáng và hồ thiếu nhi theo từng phân khu.',
    checkInTip: 'Hồ nội khu chỉ phục vụ cư dân có thẻ/vân tay hợp lệ; người ngoài cần nắm rõ quy định bảo lãnh.',
  },
  'hoc-boi-tphcm:ho boi van don trung tam tdtt quan 4': {
    suitability: 'Thuận tiện cho học viên Quận 4 cũ tập bơi theo làn có cứu hộ trực thường xuyên tại trục Khánh Hội.',
    environmentNote: 'Số 120–122 Khánh Hội; hồ ngoài trời có khán đài và phân chia làn rõ.',
    checkInTip: 'Hỏi quầy vé về suất bơi theo ca sáng/chiều và ngày nghỉ bảo trì định kỳ.',
  },
  'hoc-boi-tphcm:ho boi khanh hoi ho boi van don 2': {
    suitability: 'Thân thiện với gia đình khu Vĩnh Hội – Quận 4 cần hồ 25m và hồ nhỏ trẻ em ngay sát công viên cây xanh.',
    environmentNote: 'Số 1A Vĩnh Hội; không gian công viên thoáng mát giúp giảm oi bức.',
    checkInTip: 'Gửi xe ngay cạnh cổng hồ công viên Khánh Hội và kiểm tra lịch vệ sinh đầu tuần.',
  },
  'hoc-boi-tphcm:ho boi sky garden 2 phu my hung': {
    suitability: 'Rất hợp cho gia đình tại Phú Mỹ Hưng muốn hồ 25m tách riêng hồ bán nguyệt nông cho trẻ kèm xông hơi, máy sấy tóc.',
    environmentNote: 'Số 2 Phạm Văn Nghị; có mở vé khách ngoài trong khuôn viên nhiều cây xanh.',
    checkInTip: 'Hỏi quầy kiểm soát sảnh Sky Garden 2 giá vé khách ngoài và chỗ gửi xe hầm.',
  },
  'hoc-boi-tphcm:ho boi nuoc man maia club phu my hung': {
    suitability: 'Rất thân thiện với trẻ nhỏ sợ nước hoặc da nhạy cảm tại Quận 7 nhờ nước mặn êm dịu và bãi cát trắng đáy hồ.',
    environmentNote: 'Số 19 Tôn Dật Tiên (gần Hồ Bán Nguyệt); sâu 1,4–1,6m cộng hồ trẻ em tách riêng.',
    checkInTip: 'Kiểm tra lịch mở cửa cuối tuần và mang kính bơi chống chói nắng khi bơi ban ngày.',
  },
  'hoc-boi-tphcm:ho boi hoang anh gia lai quan 7': {
    suitability: 'Phù hợp cho người học tại khu Tân Quy – Lê Văn Lương muốn bơi thoải mái mà không bị thúc hết suất giờ.',
    environmentNote: 'Số 357 Lê Văn Lương; hồ chung cư bán vé khách ngoài với nhiều bóng cây xanh.',
    checkInTip: 'Tiện cho người đi làm muốn bơi chậm thư giãn sau giờ hành chính; hỏi quy định đồ bơi tại bảo vệ.',
  },
  'hoc-boi-tphcm:ho boi chanh hung': {
    suitability: 'Phù hợp cho học viên khu Phạm Hùng – Chánh Hưng luyện bơi sải đường dài 50m ngoài trời chi phí tiết kiệm.',
    environmentNote: 'Số 306/1 Phạm Hùng; mặt hồ rộng 50m thoáng đãng.',
    checkInTip: 'Vào hẻm 306 Phạm Hùng; nên tập sáng sớm hoặc chiều muộn sau 16:00 để đỡ nắng.',
  },
  'hoc-boi-tphcm:ho boi samland giai viet': {
    suitability: 'Rất thuận tiện cho người đi làm quanh Tạ Quang Bửu cần lịch học bơi buổi tối sau 18:00.',
    environmentNote: 'Số 854 Tạ Quang Bửu; gồm hồ lớn 25m x 12m (sâu ~1,4m) và hồ nhỏ trẻ em 0,6m, mở bán vé khách ngoài.',
    checkInTip: 'Hỏi quầy tiếp nhận giờ đóng cửa buổi tối chính xác và lối gửi xe khách vãng lai.',
  },
  'hoc-boi-tphcm:ho boi to ky': {
    suitability: 'Lựa chọn công cộng bình dân cho học sinh và người lao động khu Trung Mỹ Tây – Quận 12.',
    environmentNote: 'Số 559 Tô Ký; phân làn bơi thể thao với độ sâu chia hợp lý.',
    checkInTip: 'Đoạn đường Tô Ký gần Công viên Phần mềm Quang Trung đông xe giờ tan tầm; nên đi sớm 15 phút.',
  },
  'hoc-boi-tphcm:ho boi su doan 317': {
    suitability: 'Phù hợp cho người học tại Hóc Môn tìm mặt hồ 25m yên tĩnh, kỷ luật cao trong khuôn viên đơn vị quân đội.',
    environmentNote: 'Số 139 Lê Lợi (Tân Hiệp); không gian thoáng đãng nhiều cây xanh và thay lọc thường xuyên.',
    checkInTip: 'Tuân thủ kiểm soát cổng đơn vị và hỏi trước lịch mở cửa phục vụ dân sinh hằng ngày.',
  },
  'hoc-boi-tphcm:ho boi hoang hung trung tam hanh chinh di an': {
    suitability: 'Lựa chọn trọng điểm tại Dĩ An cho cả trẻ em lẫn người đi làm nhờ khung giờ mở cửa dài 05:30–20:00.',
    environmentNote: 'Số 7/79 Đường số 10 Khu TTHC Dĩ An; tách rõ khu người lớn và khu nước nông cho bé.',
    checkInTip: 'Khu vực TTHC đường rộng dễ đỗ ô tô và xe máy ngay trước cổng hồ.',
  },
  'hoc-boi-tphcm:ho boi nha khach dhqg tp hcm lang dai hoc': {
    suitability: 'Thuận tiện cho sinh viên Làng Đại học Thủ Đức và cư dân Dĩ An – Đông Hòa luyện bơi chuẩn 25m 6 làn.',
    environmentNote: 'Khu Nhà Công vụ ĐHQG TP.HCM; ngoài hồ chính 25m có thêm hồ trẻ em riêng.',
    checkInTip: 'Kiểm tra lịch mở cửa cuối tuần và giờ cao điểm sinh viên buổi 16:30–18:00.',
  },
  'hoc-boi-tphcm:ho boi binh nguyen sat lang dai hoc': {
    suitability: 'Rất hợp cho sinh viên KTX Khu B và cư dân Đông Hòa tìm mức vé lượt tiết kiệm (tham khảo 15.000–20.000đ) ngay sát QL1K.',
    environmentNote: 'Đường A1 KĐT Bình Nguyên; không gian khu dân cư yên tĩnh.',
    checkInTip: 'Xác nhận giờ mở cửa theo mùa nắng/mưa và mang đầy đủ kính, mũ bơi cá nhân.',
  },
  'hoc-boi-ha-noi:be boi trung tam van hoa the thao chuong my': {
    suitability: 'Phù hợp cho học sinh và người dân Chương Mỹ rèn kỹ thuật bơi ếch, bơi sải trên mặt bể 50m có cứu hộ trực.',
    environmentNote: 'Khu Tân Bình, thị trấn Chúc Sơn; bể ngoài trời mở mạnh vào mùa nắng ấm.',
    checkInTip: 'Xác nhận lịch mở cửa sáng/chiều theo mùa tại quầy vé khu trung tâm thể thao.',
  },
  'hoc-boi-ha-noi:be boi bon mua me linh plaza': {
    suitability: 'Thuận tiện cho cư dân Mê Linh – Đông Anh – Phúc Yên cần bể bốn mùa nước ấm trong nhà kèm tiện ích gym.',
    environmentNote: 'Trong TTTM Mê Linh Plaza (Tiền Phong), điều hòa nhiệt độ nước quanh năm.',
    checkInTip: 'Gửi xe ngay bãi TTTM rộng rãi và hỏi lễ tân chính sách vé ngày vs thẻ hội viên.',
  },
  'hoc-boi-ha-noi:be boi bon mua kdt thanh ha': {
    suitability: 'Phục vụ gia đình KĐT Thanh Hà – Cự Khê – Thanh Oai với bể người lớn và trẻ em tách biệt có nhận kèm 1-1.',
    environmentNote: 'Trong nhà giữ ấm mùa đông và thông thoáng mùa hè.',
    checkInTip: 'Hỏi quầy vé về giờ mở cửa buổi tối và điều kiện gửi đồ tủ cá nhân.',
  },
  'hoc-boi-ha-noi:be boi trung tam tdtt soc son': {
    suitability: 'Điểm tập 25m ngoài trời quen thuộc cho thiếu nhi Sóc Sơn học bơi cấp tốc hè và kỹ năng đứng nước.',
    environmentNote: 'Đường Núi Đôi, thị trấn Sóc Sơn; sử dụng nước máy khử trùng định kỳ.',
    checkInTip: 'Đăng ký ca sáng sớm hoặc sau 16:30 vào mùa hè để tránh nắng gắt.',
  },
  'hoc-boi-ha-noi:be boi bon mua sinh thai bat trang': {
    suitability: 'Phù hợp cho gia đình và trẻ em vùng Bát Tràng – Đa Tốn – Gia Lâm muốn bơi bốn mùa ven sông Hồng trong không gian sinh thái.',
    environmentNote: 'Thôn 1 Làng cổ Bát Tràng; bể trong nhà nước ấm lọc tuần hoàn kín gió.',
    checkInTip: 'Cuối tuần khu làng gốm hay đông khách tham quan; nên hẹn lịch lớp từ trước.',
  },
  'hoc-boi-ha-noi:be boi the thao thi xa son tay': {
    suitability: 'Đáp ứng nhu cầu rèn bơi ếch – bơi sải 50m cho học sinh và người lớn khu vực Sơn Tây với bục xuất phát chuẩn.',
    environmentNote: 'Phường Lê Lợi, Sơn Tây; bể ngoài trời vận hành chủ yếu mùa nóng.',
    checkInTip: 'Hỏi trước khung giờ đội tuyển trẻ tập luyện để có làn bơi thông thoáng.',
  },
  'hoc-boi-ha-noi:be boi trung tam the thao quoc oai': {
    suitability: 'Phục vụ học sinh Quốc Oai phổ cập phòng chống đuối nước và tập bơi ếch – bơi sải căn bản với đầy đủ phao kính.',
    environmentNote: 'Thị trấn Quốc Oai; bể ngoài trời dùng hệ thống lọc cát thạch anh.',
    checkInTip: 'Kiểm tra lịch mở cửa dịp hè và khung giờ lớp thiếu nhi buổi chiều.',
  },
  'hoc-boi-ha-noi:be boi nha thi dau thach that': {
    suitability: 'Phù hợp cho trẻ em Thạch Thất – Liên Quan học kèm 1-1 trong không gian có mái che kích thước 25m x 12m.',
    environmentNote: 'Thị trấn Liên Quan; mái che giúp hạn chế nắng gắt và mưa rào mùa hè.',
    checkInTip: 'Hỏi quầy quản lý Nhà Thi đấu giờ mở cửa đón khách tự do và lớp kèm.',
  },
  'hoc-boi-ha-noi:be boi trung tam tdtt thuong tin': {
    suitability: 'Điểm bơi 25m ngoài trời có làn ngăn sóng quen thuộc cho thanh thiếu nhi Thường Tín.',
    environmentNote: 'Thị trấn Thường Tín; tách phòng thay đồ nam nữ và có cứu hộ trực.',
    checkInTip: 'Ưu tiên ca sáng hoặc chiều muộn và xác nhận ngày bảo trì nước.',
  },
  'hoc-boi-ha-noi:be boi trung tam the thao phu xuyen': {
    suitability: 'Hợp với học sinh Phú Xuyên học kỹ năng an toàn dưới nước theo nhóm nhỏ hoặc kèm riêng dịp hè.',
    environmentNote: 'Tiểu khu Mỹ Lâm; bể ngoài trời mở rộng vào các tháng nắng nóng.',
    checkInTip: 'Liên hệ trước ban quản lý để nắm giờ mở cửa buổi chiều.',
  },
  'hoc-boi-ha-noi:be boi bon mua van dinh': {
    suitability: 'Lựa chọn bốn mùa nước ấm hiếm có ở phía Nam Hà Nội (Ứng Hòa) cho trẻ em và người lớn học không ngại rét.',
    environmentNote: 'Đường Trần Đăng Ninh, Vân Đình; bể trong nhà nước ấm mùa lạnh.',
    checkInTip: 'Xác nhận lịch lớp kèm cuối tuần và giờ mở cửa mùa thu đông.',
  },
  'hoc-boi-ha-noi:be boi trung tam tdtt my duc': {
    suitability: 'Phù hợp cho thiếu nhi Mỹ Đức – Đại Nghĩa rèn kỹ năng bơi sinh tồn và đứng nước 3–5 phút.',
    environmentNote: 'Thị trấn Đại Nghĩa; bể ngoài trời lọc tuần hoàn có cứu hộ giám sát.',
    checkInTip: 'Nên hỏi trước khung giờ ít đông vào ngày thường trong dịp nghỉ hè.',
  },
  'hoc-boi-ha-noi:be boi bon mua quang oai': {
    suitability: 'Phục vụ gia đình vùng Ba Vì – Tây Đằng học bơi cơ bản và kỹ năng thoát hiểm dưới mái che tiện lợi.',
    environmentNote: 'Thị trấn Tây Đằng; bể có mái che sử dụng nguồn nước giếng ngầm xử lý sạch.',
    checkInTip: 'Kiểm tra trực tiếp lịch hoạt động theo mùa nắng ấm hoặc cuối tuần.',
  },
  'hoc-boi-ha-noi:be boi trung tam tdtt phuc tho': {
    suitability: 'Thuận tiện cho học sinh và người lớn Phúc Thọ học bơi ếch, bơi sải trên làn bơi rộng ngoài trời.',
    environmentNote: 'Thị trấn Phúc Thọ; trang bị phao cứu hộ và mở cửa chính vào mùa hè.',
    checkInTip: 'Liên hệ trước để xếp ca buổi chiều sau giờ làm cho người lớn.',
  },
  'hoc-boi-tphcm:ho boi khu che xuat tan thuan': {
    suitability: 'Hợp với công nhân viên KCX Tân Thuận và học viên Quận 7 cần hồ 25m sâu tới 2m để tập đứng nước sâu với chi phí tiết kiệm.',
    environmentNote: 'Đường số 7 KCX Tân Thuận; có tách khu riêng cho trẻ em.',
    checkInTip: 'Tránh khung 17:00 giờ tan ca khu chế xuất dễ ùn xe ở cổng đường Nguyễn Văn Linh.',
  },
  'hoc-boi-tphcm:ho boi jamona city': {
    suitability: 'Dành cho cư dân KĐT Jamona City (Đào Trí, Quận 7) muốn bơi thư giãn và học kèm riêng trong khuôn viên yên tĩnh.',
    environmentNote: 'Hồ ngoài trời phong cách nghỉ dưỡng giữa khu biệt thự và căn hộ ven sông.',
    checkInTip: 'Xác nhận quy định thẻ cư dân và việc đưa giáo viên ngoài vào khu nội khu với BQL.',
  },
  'hoc-boi-tphcm:ho boi chung cu golden star': {
    suitability: 'Phục vụ cư dân Golden Star (58B Nguyễn Thị Thập) bơi trên cao trong không gian riêng tư có che chắn gió tốt.',
    environmentNote: 'Hồ tràn viền tầng tiện ích trên cao.',
    checkInTip: 'Kiểm tra quy định đăng ký khách và thẻ từ cư dân trước buổi học.',
  },
  'hoc-boi-tphcm:ho boi terra mia': {
    suitability: 'Phù hợp cho cư dân cụm chung cư dọc Phạm Hùng nối dài (Bình Hưng – giáp Quận 8) muốn kèm 1-1 kín đáo.',
    environmentNote: 'KDC 6B Intresco; hồ trên cao thoáng gió và an ninh khép kín.',
    checkInTip: 'Bắt buộc xác nhận điều kiện cho giáo viên bên ngoài vào dạy từ bảo vệ/BQL dự án.',
  },
  'hoc-boi-tphcm:ho boi khu du lich ben xua': {
    suitability: 'Hợp với gia đình ở Thạnh Lộc – Quận 12 muốn kết hợp dã ngoại cuối tuần và tập bơi trong khuôn viên xanh.',
    environmentNote: 'Số 39A Hà Huy Giáp; hồ ngoài trời nhiều cây xanh kèm khu bàn nghỉ cho phụ huynh.',
    checkInTip: 'Cuối tuần lượng khách ăn uống tham quan đông hơn; học bơi nên đi vào buổi sáng.',
  },
  'hoc-boi-tphcm:ho boi lam vien linh trung gan lang dai hoc': {
    suitability: 'Rất tiện cho sinh viên Làng Đại học và người lao động KCX Linh Trung nhờ giờ mở 06:00–19:00 và vé tham khảo 20.000–30.000đ.',
    environmentNote: 'Số 155 đường Linh Trung; hồ ngoài trời gửi xe thuận tiện.',
    checkInTip: 'Từ ngã tư Thủ Đức vào đường Linh Trung rất gần; tránh giờ tan ca công nhân KCX.',
  },
  'hoc-boi-tphcm:ho boi maxim vung tau': {
    suitability: 'Điểm học bơi phổ thông quen thuộc cho thiếu nhi tại khu vực Phường 7 Vũng Tàu cũ.',
    environmentNote: 'Hồ ngoài trời thoáng rộng với cứu hộ giàu kinh nghiệm trực liên tục.',
    checkInTip: 'Hỏi quầy vé lịch mở các lớp phổ cập hè và giờ mở cửa buổi sáng.',
  },
  'hoc-boi-tphcm:ho boi chung cu gateway chi linh luxury pool': {
    suitability: 'Ưu tiên cho gia đình tại KĐT Chí Linh (Vũng Tàu) và khách ngoài thích hồ nước điện phân muối không cay mắt.',
    environmentNote: 'Tầng 3 TTTM tòa Gateway; hồ tràn viền ngoài trời hướng hồ Phụng Hoàng.',
    checkInTip: 'Xác nhận quầy lễ tân tầng 3 mức vé ngày cho khách ngoài và giờ gió lớn buổi tối.',
  },
  'hoc-boi-tphcm:ho boi cung van hoa lao dong tp hcm': {
    suitability: 'Lựa chọn trung tâm Quận 1 quen thuộc cho cả người bơi cự ly 50m lẫn người mới học ở hồ nhỏ tách riêng.',
    environmentNote: 'Số 55B Nguyễn Thị Minh Khai; rợp bóng cây xanh giữa nội thành.',
    checkInTip: 'Kiểm tra suất bơi trong ngày và quy định mang nón bơi khi xuống hồ lớn 50m.',
  },
  'hoc-boi-tphcm:ho boi trung tam tdtt quan 5': {
    suitability: 'Phù hợp cho học sinh và gia đình Quận 5 cũ tìm hồ 25m và khu trẻ em công lập sôi động.',
    environmentNote: 'Số 100 Tản Đà; hồ ngoài trời tiêu chuẩn thể thao.',
    checkInTip: 'Nằm gần hồ có mái che 69 Tản Đà; lưu ý kiểm tra ngày vệ sinh thay nước hàng tuần.',
  },
  'hoc-boi-tphcm:ho boi chung cu le thanh': {
    suitability: 'Thuận tiện cho cư dân và trẻ em khu Mã Lò – Bình Tân muốn bơi nước ít mùi clo gắt và học kèm 1-1.',
    environmentNote: 'KDC Lê Thành (An Lạc); hồ nội khu có nhận khách dịch vụ tùy quy định từng đợt.',
    checkInTip: 'Hỏi trước bảo vệ và ban quản lý về vé khách ngoài và chỗ gửi xe.',
  },
  'hoc-boi-tphcm:ho boi tan tao': {
    suitability: 'Phù hợp cho người lao động và con em gia đình quanh KCN Tân Tạo học bơi với mức phí ưu đãi.',
    environmentNote: 'Đường Hồ Văn Long; hồ công cộng ngoài trời có phao ngăn làn.',
    checkInTip: 'Chọn khung sáng sớm hoặc cuối tuần để đường Hồ Văn Long ít xe tải nặng.',
  },
  'hoc-boi-tphcm:ho boi trung tam van hoa the thao quan 6': {
    suitability: 'Điểm học bơi công lập quen thuộc trên đường Hậu Giang (Bình Tiên) cho trẻ em và người lớn Quận 6 cũ.',
    environmentNote: 'Hồ ngoài trời thiết kế tiêu chuẩn, gần ngay công viên và khu dân cư.',
    checkInTip: 'Xác nhận ngày bảo trì định kỳ đầu tuần và suất lớp chiều cho trẻ.',
  },
  'hoc-boi-tphcm:ho boi khu phuc hop canary ehome': {
    suitability: 'Phù hợp cho chuyên gia và cư dân khu phức hợp Canary – VSIP 1 (Bình Hòa) bơi rèn thể lực và kèm riêng.',
    environmentNote: 'Đại lộ Hữu Nghị; an ninh nội khu nghiêm ngặt, lọc nước tuần hoàn.',
    checkInTip: 'Cần thẻ cư dân hoặc sự xác nhận của BQL nếu học viên ngoài muốn theo HLV tại đây.',
  },
  'hoc-boi-tphcm:ho boi trung tam tdtt thi xa ben cat': {
    suitability: 'Điểm tập 25m ngoài trời trọng tâm cho học sinh khu vực Bến Cát – Trừ Văn Thố học bơi phòng đuối nước.',
    environmentNote: 'Đường 30 Tháng 4 (Bến Cát); không gian công lập thoáng rộng.',
    checkInTip: 'Kiểm tra lịch mở cửa mùa nắng và các ca lớp buổi chiều cuối tuần.',
  },
  'hoc-boi-tphcm:ho boi trung tam van hoa the thao tan uyen': {
    suitability: 'Phục vụ nhu cầu tập bơi hằng ngày và lớp học bơi hè cho cư dân Uyên Hưng – Tân Uyên.',
    environmentNote: 'Khu vực Uyên Hưng; hồ ngoài trời có khu vực cho thiếu nhi làm quen nước.',
    checkInTip: 'Hỏi trực tiếp quầy vé giờ mở cửa buổi tối hoặc ngày nghỉ cuối tuần.',
  },
  'hoc-boi-tphcm:ho boi trung tam van hoa the thao cu chi': {
    suitability: 'Phù hợp cho học sinh và thanh thiếu niên Củ Chi luyện bơi trên hồ 50m nước giếng khoáng lọc sạch.',
    environmentNote: 'Tỉnh lộ 8 (xã Củ Chi); hồ công lập quy mô lớn nhất khu vực Tây Bắc.',
    checkInTip: 'Sân gửi xe rộng rãi; nên đặt ca sáng trước khi nắng trưa lên cao.',
  },
  'hoc-boi-tphcm:ho boi trung tam tdtt can gio': {
    suitability: 'Điểm phổ cập bơi sinh tồn vùng duyên hải cho học sinh Cần Giờ làm quen mặt nước ngọt an toàn.',
    environmentNote: 'Đường Duyên Hải; nước ngọt lọc tuần hoàn có cứu hộ túc trực.',
    checkInTip: 'Kiểm tra giờ mở cửa theo ca và ưu tiên buổi sáng tránh gió biển chiều mạnh.',
  },
  'hoc-boi-tphcm:ho boi trung tam the duc the thao ba ria': {
    suitability: 'Lựa chọn hàng đầu khu Bà Rịa cho học viên cần hồ 50m 8 làn chuẩn thi đấu để rèn bơi sải, bơi ếch bài bản.',
    environmentNote: 'Đường 27 Tháng 4; không gian thoáng rộng, nước lọc liên tục.',
    checkInTip: 'Hỏi trước khung giờ mở cửa cho công chúng và lịch tập của đội tuyển.',
  },
  'hoc-boi-tphcm:ho boi trung tam the thao thi xa phu my': {
    suitability: 'Thuận tiện cho học sinh và người đi làm khu Phú Mỹ – Cái Mép học kèm 10 buổi kỹ năng nổi ngửa và thở nước.',
    environmentNote: 'Đường Độc Lập; hồ công lập trang bị đầy đủ phao cứu hộ.',
    checkInTip: 'Kiểm tra trực tiếp giờ mở cửa buổi chiều tối tại quầy vé.',
  },
  'hoc-boi-tphcm:ho boi dau tieng': {
    suitability: 'Điểm bơi lội gần gũi ngay trung tâm Dầu Tiếng cho cư dân khu phố 2 và xã Trừ Văn Thố lân cận.',
    environmentNote: 'Đường Yết Kiêu; hồ ngoài trời phục vụ bơi tự do và học cơ bản.',
    checkInTip: 'Xác nhận trực tiếp tại hồ khung giờ mở cửa từng buổi và giá vé lượt hiện hành.',
  },
  'hoc-boi-da-nang:be boi thanh tich cao da nang': {
    suitability: 'Phù hợp cho vận động viên trẻ và học viên tập kỹ thuật chuyên sâu trong nhà có mái che đạt chuẩn thi đấu.',
    environmentNote: 'Đường 2 Tháng 9 (Hòa Cường Bắc); trang bị làn bơi tiêu chuẩn quốc tế.',
    checkInTip: 'Bắt buộc hỏi trước ban quản lý về khung giờ mở cửa công cộng ngoài lịch tập đội tuyển.',
  },
  'hoc-boi-da-nang:ho boi truong dai hoc the duc the thao da nang': {
    suitability: 'Môi trường đào tạo chuẩn sư phạm cho sinh viên và người học bơi tại Thanh Khê.',
    environmentNote: 'Số 44 Dũng Sĩ Thanh Khê; bể ngoài trời độ sâu chuẩn kỹ thuật.',
    checkInTip: 'Kiểm tra lịch học chính khóa của sinh viên trường trước khi đến đăng ký ca ngoài.',
  },
  'hoc-boi-da-nang:ho boi thanh khe': {
    suitability: 'Điểm bơi dân sinh giá vé bình dân có mái che một phần rất tiện cho trẻ em quanh An Khê – Thanh Khê.',
    environmentNote: 'Đường Nguyễn Phước Thái; mái che giúp tập buổi trưa chiều đỡ gắt.',
    checkInTip: 'Hỏi quầy vé lịch mở cửa theo mùa và các lớp dạy bơi hè cho thiếu nhi.',
  },
  'hoc-boi-da-nang:be boi cen skills khach san muong thanh grand': {
    suitability: 'Hợp với học viên bên Sơn Trà – Ngũ Hành Sơn cần hồ nước ấm bốn mùa trong nhà chuẩn khách sạn 4 sao.',
    environmentNote: 'Tầng 4 Khách sạn Mường Thanh Grand (962 Ngô Quyền); không ngại mưa lạnh cuối năm.',
    checkInTip: 'Liên hệ trước quầy lễ tân hoặc trung tâm Cen Skills để đặt suất trải nghiệm cho khách ngoài.',
  },
  'hoc-boi-da-nang:ho boi trung tam the thao tinh quang nam': {
    suitability: 'Phù hợp cho học sinh và người bơi cự ly 50m tại khu vực Tam Kỳ.',
    environmentNote: 'Đường Trần Quý Cáp (Tam Kỳ); bể 50m có khán đài và bục xuất phát.',
    checkInTip: 'Xác nhận khung giờ mở bơi tự do tránh trùng giải phong trào cấp tỉnh.',
  },
  'hoc-boi-da-nang:ho boi trung tam van hoa the thao dien ban': {
    suitability: 'Điểm học bơi cấp tốc ếch – sải quen thuộc cho trẻ em khu vực Vĩnh Điện – Điện Bàn.',
    environmentNote: 'Phường Vĩnh Điện (Điện Bàn); bể ngoài trời lọc tuần hoàn.',
    checkInTip: 'Kiểm tra lịch mở cửa dịp hè và khung giờ vắng buổi sáng.',
  },
  'hoc-boi-da-nang:ho boi trung tam the thao hoa vang': {
    suitability: 'Rất thiết thực cho học sinh vùng Hòa Vang và Sông Kôn – Đông Giang học phổ cập sinh tồn mùa hè.',
    environmentNote: 'Khu Hành chính Túy Loan (Hòa Vang); không gian thoáng đãng.',
    checkInTip: 'Đặt lịch trước nếu đi từ các xã miền núi xuôi đường QL14G xuống tập.',
  },
  'hoc-boi-da-nang:ho boi trung tam the thao quan cam le': {
    suitability: 'Phù hợp cho người sợ nước và trẻ em quanh Cẩm Lệ – Điện Bàn Bắc cần lớp kèm 1-1 trên bể 25m.',
    environmentNote: 'Đường Cách Mạng Tháng 8; nhiều làn bơi tiêu chuẩn.',
    checkInTip: 'Hỏi quầy vé ngày vệ sinh thay nước định kỳ và suất học buổi tối.',
  },
  'hoc-boi-da-nang:ho boi truong dai hoc bach khoa da nang': {
    suitability: 'Thuận tiện cho sinh viên Liên Chiểu – Hòa Khánh và người học từ Tây Bắc Đà Nẵng học bơi với chi phí hợp lý.',
    environmentNote: 'Số 54 Nguyễn Lương Bằng; bể ngoài trời tiêu chuẩn thể thao.',
    checkInTip: 'Hỏi trước cổng kiểm soát khuôn viên trường giờ mở cửa phục vụ công chúng.',
  },
  'hoc-boi-da-nang:ho boi khach san xanh green hotel': {
    suitability: 'Hợp với cư dân khu Hòa Khánh cần hồ khách sạn rộng có khu cho người mới với mức vé tham khảo ~60.000đ/lượt.',
    environmentNote: 'Số 64 Hoàng Văn Thái; hồ ngoài trời hình cánh bướm thoáng mát.',
    checkInTip: 'Liên hệ lễ tân khách sạn xác nhận giờ mở cửa và điều kiện thuê giáo viên kèm.',
  },
  'hoc-boi-da-nang:ho boi xuyen tay nam phuoc': {
    suitability: 'Lựa chọn nổi bật tại vùng Nam Phước – Duy Xuyên nhờ nước ấm quanh năm và bài tập kỹ năng sinh tồn.',
    environmentNote: 'Đường Nguyễn Văn Trỗi (Nam Phước); phù hợp cả trẻ em lẫn người lớn tập trái mùa.',
    checkInTip: 'Kiểm tra lịch chiêu sinh khóa mới và giờ mở cửa mùa mưa tại địa điểm.',
  },
  'hoc-boi-hai-phong:be boi ha ly': {
    suitability: 'Phù hợp cho cư dân Hồng Bàng tìm bể trong nhà có mái vòm chắn nắng mưa với mức vé bình dân và khu trẻ em riêng.',
    environmentNote: 'KCC 80 Hạ Lý; phân khu người lớn và trẻ em rõ ràng.',
    checkInTip: 'Kiểm tra khung giờ mở cửa buổi sáng và chỗ gửi xe khu chung cư 80 Hạ Lý.',
  },
  'hoc-boi-hai-phong:be boi cung van hoa lao dong huu nghi viet tiep': {
    suitability: 'Điểm bơi 50m ngoài trời truyền thống ngay trung tâm Ngô Quyền – Lê Chân với bể vầy thiếu nhi tách riêng.',
    environmentNote: 'Số 53 Lạch Tray; khuôn viên rợp bóng cây xanh và có cứu hộ trực.',
    checkInTip: 'Mùa hè buổi 17:00 khá đông học viên; người bơi cự ly nên đi ca sáng sớm.',
  },
  'hoc-boi-hai-phong:ct pool hoang huy commerce': {
    suitability: 'Hợp với cư dân và gia đình trục Võ Nguyên Giáp – Lê Chân tìm bể bốn mùa trong nhà điện phân muối kèm gym, yoga.',
    environmentNote: 'Tầng 3 Hoàng Huy Commerce; nước ấm lọc muối tự nhiên dịu nhẹ.',
    checkInTip: 'Xác nhận tại quầy lễ tân mức phí dành cho khách ngoài so với cư dân tòa nhà.',
  },
  'hoc-boi-hai-phong:be boi nuoc man cuu vien': {
    suitability: 'Rất thân thiện với trẻ em Kiến An và người dị ứng clo nhờ công nghệ nước mặn 3 độ sâu 0,4m – 0,8m – 1,2m.',
    environmentNote: 'TT VHTT Cựu Viên (Bắc Sơn); có mái che bốn mùa và bồn sục Jacuzzi.',
    checkInTip: 'Mức sâu tối đa 1,2m rất phù hợp người mới làm quen nước nhưng cần hỏi rõ nếu tập lặn sâu.',
  },
  'hoc-boi-hai-phong:be boi bon mua hai long': {
    suitability: 'Phù hợp cho học sinh và gia đình khu Lãm Hà – Quán Trữ duy trì lịch học bốn mùa kín gió qua mùa đông.',
    environmentNote: 'Số 91 Quán Trữ; bể trong nhà gia nhiệt tự động.',
    checkInTip: 'Hỏi trước khung giờ cao điểm khóa thiếu nhi buổi chiều để chọn ca thoáng.',
  },
  'hoc-boi-hai-phong:aqua tots swim schools hai phong': {
    suitability: 'Chuyên biệt cho trẻ nhỏ vùng Dương Kinh – Đồ Sơn – An Phú cần mô hình trường bơi quốc tế nước ấm 30–32°C.',
    environmentNote: 'Đường 11 KĐT Sao Đỏ (Anh Dũng 2); phòng thay đồ gia đình tiện nghi.',
    checkInTip: 'Cần đặt lịch đánh giá trình độ ban đầu trước khi vào lớp nhóm nhỏ cố định.',
  },
  'hoc-boi-hai-phong:be boi bon mua hali pool trung tam boi lan ha linh': {
    suitability: 'Hợp với học viên tại Anh Dũng – Dương Kinh muốn kết hợp bể bốn mùa điện phân muối + UV với phòng gym.',
    environmentNote: 'Đường số 6 KĐT Anh Dũng 2; nước ấm quanh năm không mùi clo nồng.',
    checkInTip: 'Đường KĐT rộng thoáng dễ đỗ ô tô; hỏi quầy gói vé lượt vs gói kèm HLV.',
  },
  'hoc-boi-hai-phong:trung tam boi lan bien dong': {
    suitability: 'Thuận tiện cho học viên An Dương tìm bể có mái che dùng công nghệ lọc Tây Ban Nha ít mùi hóa chất.',
    environmentNote: 'Thôn Quỳnh Hoàng (Nam Sơn, An Dương); chia khu người lớn và trẻ em rõ.',
    checkInTip: 'Kiểm tra lịch lớp buổi chiều và tránh tuyến đường xe container quốc lộ 5 giờ cao điểm.',
  },
  'hoc-boi-tphcm:ho boi khach san pullman saigon centre': {
    suitability: 'Phù hợp cho người lớn và khách lưu trú tại Quận 1 muốn học kèm 1-1 riêng tư trên tầng cao.',
    environmentNote: 'Số 148 Trần Hưng Đạo; hồ vô cực ngoài trời chuẩn khách sạn 5 sao.',
    checkInTip: 'Liên hệ trước lễ tân khách sạn kiểm tra gói day-pass cho khách ngoài trước khi hẹn HLV.',
  },
  'hoc-boi-tphcm:ho boi phuong linh': {
    suitability: 'Phục vụ nhu cầu tập bơi cơ bản đến nâng cao cho trẻ em và người lớn quanh Uyên Hưng – Tân Uyên.',
    environmentNote: 'Khu vực Uyên Hưng; tách khu vực trẻ nhỏ và người lớn ngoài trời.',
    checkInTip: 'Hỏi quầy vé giờ mở cửa buổi tối và các suất lớp nhóm vào dịp cuối tuần.',
  },
  'hoc-boi-tphcm:ho boi khach san khanh binh': {
    suitability: 'Hợp với người dân khu Tân Hiệp – Khánh Bình muốn bơi thư giãn cuối tuần trong không gian ít ồn ào.',
    environmentNote: 'Số 443 Khánh Bình 28; khuôn viên gọn gàng lọc nước định kỳ.',
    checkInTip: 'Xác nhận tại lễ tân giờ tiếp nhận khách không lưu trú.',
  },
  'hoc-boi-tphcm:ho boi thoi an riverside': {
    suitability: 'Điểm học bơi công cộng dễ tiếp cận cho gia đình quanh Thới An – Quận 12 với vé tham khảo 25.000–35.000đ.',
    environmentNote: 'Số 161/9 Đường TA 13; giờ mở tham khảo 06:00–20:00, có khu trẻ em và người lớn.',
    checkInTip: 'Hỏi quầy vé lịch nghỉ vệ sinh định kỳ đầu tuần trước khi tới.',
  },
  'hoc-boi-tphcm:ho boi long hai beach resort': {
    suitability: 'Phù hợp cho khách lưu trú khu nghỉ dưỡng tại trung tâm Long Hải dọc trục QL44 muốn tập bơi nước ngọt cạnh biển.',
    environmentNote: 'Quốc lộ 44; hồ ngoài trời lớn kèm hồ sục.',
    checkInTip: 'Bắt buộc hỏi lễ tân resort về chính sách bán vé trong ngày theo công suất phòng nếu không lưu trú.',
  },
  'hoc-boi-hai-phong:be boi muoi khoang trang quan': {
    suitability: 'Hợp với học sinh và gia đình khu An Đồng – An Dương cần hồ muối khoáng dịu mắt với mức chi phí bình dân.',
    environmentNote: 'Ngõ 54 số 12 Chùa Nghèo; hồ ngoài trời phân làn người mới và khu sâu.',
    checkInTip: 'Vào ngõ đường Chùa Nghèo gửi xe ngay tại bãi của hồ và hỏi khung giờ ít nắng buổi sáng.',
  },
  'hoc-boi-hai-phong:be boi bon mua kdt bac song cam thuy nguyen': {
    suitability: 'Thuận tiện cho cư dân Thủy Nguyên – Bắc Sông Cấm muốn bơi 25m bốn mùa và cho bé tập tại bể vầy nước ấm.',
    environmentNote: 'KĐT Bắc Sông Cấm; bể trong nhà điều nhiệt thông minh lọc ozone.',
    checkInTip: 'Đi qua cầu Hoàng Văn Thụ rất gần trung tâm; hỏi trước quầy quản lý về vé lượt.',
  },
  'hoc-boi-hai-phong:be boi trung tam van hoa the thao an duong': {
    suitability: 'Phục vụ thiếu nhi từ 5 tuổi và người lớn quanh thị trấn An Dương cũ học kèm 1-1 bài bản.',
    environmentNote: 'Thị trấn An Dương; bể ngoài trời có phao phân làn tiêu chuẩn.',
    checkInTip: 'Kiểm tra lịch mở cửa mùa hè và giờ lớp buổi chiều.',
  },
  'hoc-boi-hai-phong:be boi quoc te doi rong dragon ocean': {
    suitability: 'Phù hợp cho gia đình kết hợp nghỉ dưỡng tại Đồ Sơn và trẻ em học kỹ năng sinh tồn môi trường biển.',
    environmentNote: 'KDL Quốc tế Đồi Rồng (Đồ Sơn); hồ rộng hướng vịnh biển.',
    checkInTip: 'Xác nhận giá vé khu công viên nước và giờ đón khách ngoài tại quầy cổng.',
  },
  'hoc-boi-hai-phong:be boi flamingo cat ba beach resort': {
    suitability: 'Hợp với khách nghỉ dưỡng tại đảo Cát Bà muốn trải nghiệm hồ vô cực nước ấm bốn mùa ngắm vịnh Lan Hạ.',
    environmentNote: 'Bãi Cát Cò 1–2 (Cát Hải); có dịch vụ xông hơi onsen Nhật sau bơi.',
    checkInTip: 'Liên hệ trước lễ tân resort kiểm tra quyền sử dụng hồ đối với khách không đặt phòng.',
  },
  'hoc-boi-hai-phong:be boi truong dai hoc hai phong': {
    suitability: 'Lựa chọn chi phí hợp lý tại Kiến An cho sinh viên và học viên tập luyện trên bể 50m có giảng viên TDTT.',
    environmentNote: 'Số 171 Phan Đăng Lưu; bể ngoài trời chuẩn giáo dục thể chất.',
    checkInTip: 'Hỏi trước khung giờ mở cho công chúng ngoài giờ học chính khóa.',
  },
  'hoc-boi-hai-phong:be boi trung tam tdtt tien lang': {
    suitability: 'Điểm học bơi chống đuối nước trọng tâm cho học sinh vùng sông nước Tiên Lãng.',
    environmentNote: 'Thị trấn Tiên Lãng; bể công lập ngoài trời có cứu hộ trực.',
    checkInTip: 'Đăng ký ca sáng sớm hoặc cuối tuần trong dịp hè tháng 6–8.',
  },
  'hoc-boi-hai-phong:be boi trung tam the thao vinh bao': {
    suitability: 'Phục vụ thanh thiếu nhi Vĩnh Bảo học bơi theo nhóm nhỏ kết hợp rèn kỹ năng đứng nước và xử lý sự cố.',
    environmentNote: 'Thị trấn Vĩnh Bảo; không gian thoáng mát mở mạnh vào mùa hè.',
    checkInTip: 'Kiểm tra lịch mở cửa và ngày vệ sinh nước tại ban quản lý sân.',
  },
  'hoc-boi-hue:be boi kinh ngu trung tam the thao duoi nuoc': {
    suitability: 'Phù hợp cho học viên tập kỹ thuật chuẩn và bơi đường dài tại cơ sở chuyên môn trọng điểm giữa trung tâm Huế.',
    environmentNote: 'Số 2 Lê Quý Đôn (Thuận Hóa); bể ngoài trời có khán đài tiêu chuẩn thi đấu.',
    checkInTip: 'Kiểm tra khung giờ mở cửa tự do tránh giờ tập của đội tuyển bơi lặn tỉnh.',
  },
  'hoc-boi-hue:be boi san van dong tu do hue': {
    suitability: 'Địa điểm bơi truyền thống 50m 8 làn ngay khu Phú Nhuận cho học sinh và người lớn rèn sức bền tại Huế.',
    environmentNote: 'Đường Nguyễn Thái Học; bể ngoài trời rộng thoáng có khán đài.',
    checkInTip: 'Xác nhận lịch mở cửa theo mùa nắng và quy định trang phục bơi tại cổng.',
  },
  'hoc-boi-hue:be boi trung tam hoat dong thanh thieu nhi thua thien hue': {
    suitability: 'Rất phù hợp cho thiếu nhi Vỹ Dạ – Huế học bơi sinh tồn nhờ có bể 5 làn thanh thiếu niên tách khỏi bể nhỏ nhi đồng.',
    environmentNote: 'Số 57 Lâm Hoằng (Vỹ Dạ); bể ngoài trời phục vụ đông đảo học sinh dịp hè.',
    checkInTip: 'Nên ghi danh sớm trước tháng 6 để chọn được ca học sáng ít nắng.',
  },
  'hoc-boi-hue:be boi thanh thieu nhi co so truong gia mo': {
    suitability: 'Hợp với trẻ nhỏ khu Vỹ Dạ tìm mặt hồ rợp bóng cây với mực nước an toàn thiết kế riêng cho thiếu nhi.',
    environmentNote: 'Số 91A Trương Gia Mô; lọc tuần hoàn khép kín có cứu hộ giám sát.',
    checkInTip: 'Kiểm tra khung giờ lớp kèm buổi chiều tại quầy tiếp nhận cơ sở.',
  },
  'hoc-boi-hue:be boi khach san park view': {
    suitability: 'Phù hợp cho học viên đăng ký các lớp của Trung tâm Kình Ngư trong khuôn viên khách sạn trung tâm Vĩnh Ninh.',
    environmentNote: 'Số 09 Ngô Quyền; hồ ngoài trời thoáng mát chia độ sâu rõ ràng.',
    checkInTip: 'Hỏi trước lễ tân hoặc giáo viên Kình Ngư về giờ nhận lớp khách ngoài.',
  },
  'hoc-boi-hue:be boi khach san huong giang resort spa': {
    suitability: 'Hợp với người lớn tập bơi 1-1 hoặc bơi tự do thư giãn ngắm sông Hương ngay trục Lê Lợi.',
    environmentNote: 'Số 51 Lê Lợi; độ sâu 1,2–2,2m, có bán vé cho khách ngoài.',
    checkInTip: 'Xác nhận giờ vắng khách tại quầy lễ tân khách sạn trước khi đến.',
  },
  'hoc-boi-hue:be boi quoc hoc hue': {
    suitability: 'Rất tiện cho học sinh và người dân khu Lê Lợi – Nguyễn Trường Tộ nhờ có mái che UV và 3 mực nước 1,3m – 1,5m – 1,8m.',
    environmentNote: 'Số 1 Nguyễn Trường Tộ (cổng 12 Lê Lợi); yêu cầu tắm tráng kỹ trước khi xuống bể.',
    checkInTip: 'Kiểm tra lịch mở cửa mùa hè cho cộng đồng ngoài giờ giáo dục thể chất của trường.',
  },
  'hoc-boi-hue:to hop be boi khu do thi an cuu city': {
    suitability: 'Thuận tiện cho cư dân phía Nam Huế (An Cựu – Hoàng Quốc Việt) bơi trong tổ hợp thông minh hơn 1.300m².',
    environmentNote: 'KĐT An Cựu City; hồ ngoài trời ứng dụng lọc nước châu Âu có bán vé cho khách ngoài.',
    checkInTip: 'Kiểm tra khung giờ mở cửa tối và mức vé lượt dành cho khách ngoài KĐT.',
  },
  'hoc-boi-hue:be boi dolphin an cuu trung tam day boi an cuu': {
    suitability: 'Ưu tiên cho trẻ nhỏ và học viên sợ lạnh hoặc nhạy cảm clo tại Huế nhờ mái che và công nghệ muối khoáng ấm.',
    environmentNote: 'Số 67 Tôn Thất Dương Kỵ / 45 Hồ Đắc Di; giảm kích ứng da và tai mũi họng.',
    checkInTip: 'Đặt lịch trước vì lớp có mái che tại An Cựu thường kín suất vào mùa mưa lạnh.',
  },
  'hoc-boi-hue:be boi thien nhien blue thuy xuan': {
    suitability: 'Phù hợp cho trẻ nhỏ ở Thủy Xuân làm quen nước trong không gian sinh thái thoáng mát gần gũi thiên nhiên.',
    environmentNote: 'Kiệt 129 Trần Thái Tông; hồ ngoài trời gắn cảnh quan vườn cây.',
    checkInTip: 'Liên hệ trước để hỏi lối rẽ kiệt 129 và lịch mở cửa theo thời tiết.',
  },
  'hoc-boi-hue:be boi sinh thai lang hanh huong pilgrimage village pool': {
    suitability: 'Lựa chọn yên tĩnh cao cấp tại Thủy Xuân cho người lớn và khách du lịch muốn học kèm 1-1 không gian vườn thiền.',
    environmentNote: 'Số 130 Minh Mạng; nước lọc tuần hoàn ít mùi clo nồng.',
    checkInTip: 'Hỏi trước lễ tân Pilgrimage Village về gói vé bơi ngày cho khách không lưu trú.',
  },
  'hoc-boi-hue:be boi trung tam the thao thua thien hue': {
    suitability: 'Đáp ứng nhu cầu rèn bơi thể thao trên hồ 50m đạt chuẩn thi đấu ngay trung tâm Thuận Hóa.',
    environmentNote: 'Số 1 Hà Huy Tập; có phao chống sóng, khán đài và đội ngũ giáo viên chuyên môn TDTT.',
    checkInTip: 'Cổng chính dễ gửi xe; kiểm tra giờ đóng nghỉ trưa và mùa mưa rét.',
  },
  'hoc-boi-hue:be boi cung an dinh': {
    suitability: 'Phù hợp cho học viên khu Phú Xuân bên dòng sông An Cựu muốn học kèm 1-1 trong không gian nhiều cây cổ thụ.',
    environmentNote: 'Đường Phan Đình Phùng; hồ ngoài trời yên tĩnh mát mẻ.',
    checkInTip: 'Hỏi trực tiếp quản lý hồ giờ mở cửa cho khách ngoài và ca giáo viên nhận dạy.',
  },
  'hoc-boi-hue:be boi trung tam tdtt thi xa huong thuy': {
    suitability: 'Phục vụ học sinh tiểu học và THCS Hương Thủy học bơi phòng chống đuối nước dịp hè.',
    environmentNote: 'Phường Phú Bài; hồ ngoài trời trang bị đầy đủ phao cứu hộ.',
    checkInTip: 'Kiểm tra lịch mở cửa mùa nắng tại khu văn hóa thể thao Phú Bài.',
  },
  'hoc-boi-hue:be boi trung tam the thao huong tra': {
    suitability: 'Điểm học bơi công cộng cho cư dân Tứ Hạ – Hương Trà rèn bơi ếch, bơi sải và thả nổi đứng nước.',
    environmentNote: 'Phường Tứ Hạ; có nhân viên cứu hộ thường trực.',
    checkInTip: 'Hỏi trước khung giờ mở cửa sáng/chiều cho người dân địa phương.',
  },
  'hoc-boi-hue:be boi bai bien thuan an': {
    suitability: 'Hữu ích cho thiếu nhi vùng đầm phá Tam Giang – Thuận An tập kỹ năng an toàn dưới nước tại bể nước ngọt trước khi ra biển.',
    environmentNote: 'Đường Kinh Dương Vương (Thuận An); lọc tuần hoàn gần biển thoáng mát.',
    checkInTip: 'Ưu tiên tập vào buổi sáng khi gió biển chưa lên mạnh.',
  },
  'hoc-boi-hue:be boi truong tieu hoc so 1 thi tran sia': {
    suitability: 'Địa điểm học đường trọng tâm giúp học sinh Quảng Điền học phổ cập bơi ngay tại thị trấn Sịa cũ.',
    environmentNote: 'Bể bơi trường học phục vụ chủ yếu các khóa học sinh theo mùa hè.',
    checkInTip: 'Kiểm tra lịch chiêu sinh của trường vào đầu kỳ nghỉ hè trước khi qua.',
  },
  'hoc-boi-hue:be boi trung tam tdtt huong thuy': {
    suitability: 'Thuận tiện cho cư dân Thanh Thủy – Thủy Dương tập bơi thể dục gần nhà tại khu sân vận động Hương Thủy.',
    environmentNote: 'Khu vực Sân vận động Hương Thủy; hồ ngoài trời phục vụ phong trào địa phương.',
    checkInTip: 'Xác nhận giờ mở cửa theo ca sáng/chiều trực tiếp tại sân vận động.',
  },
  'hoc-boi-can-tho:ho boi vinpearl hotel can tho': {
    suitability: 'Hợp với người lớn và khách công tác tại Ninh Kiều tìm bể tầng cao yên tĩnh để bơi thư giãn hoặc học 1-1.',
    environmentNote: 'Tầng 6 số 209 Đường 30/4; tầm nhìn thoáng ra sông Cần Thơ.',
    checkInTip: 'Liên hệ trước quầy lễ tân khách sạn kiểm tra vé bơi ngày cho khách ngoài.',
  },
  'hoc-boi-can-tho:ho boi rach suc': {
    suitability: 'Điểm học bơi hè giá hợp lý cho học sinh và phụ huynh dọc tuyến QL91B – Bình Thủy.',
    environmentNote: 'Quốc lộ 91B (Long Hòa); khuôn viên ngoài trời thoáng mát.',
    checkInTip: 'Tránh khung giờ xe tải cao điểm trên QL91B khi đưa đón bé đi học.',
  },
  'hoc-boi-can-tho:ho boi nam long 2 central lake': {
    suitability: 'Dành cho cư dân đại dự án Nam Long 2 Central Lake (Hưng Thạnh, Cái Răng) bơi lội trong khuôn viên an ninh 24/7.',
    environmentNote: 'Hồ bơi sinh thái nội khu cảnh quan hồ.',
    checkInTip: 'Kiểm tra quy định thẻ cư dân hoặc vé khách mời của BQL KĐT trước buổi học.',
  },
  'hoc-boi-can-tho:ho boi kdt nam long cai rang': {
    suitability: 'Phù hợp cho gia đình và trẻ nhỏ khu Cái Răng muốn tập bơi ở bể vầy trẻ em và làn người lớn sạch sẽ.',
    environmentNote: 'Đường 1B KĐT Nam Long; hệ thống lọc tuần hoàn hiện đại.',
    checkInTip: 'Hỏi quầy quản lý bể điều kiện cho khách ngoài KĐT vào học kèm.',
  },
  'hoc-boi-can-tho:ho boi trung tam the thao quan khu 9': {
    suitability: 'Lý tưởng cho học viên nâng cao thể lực và học bơi cứu hộ chuẩn quân sự trên mặt hồ 50m tại Bình Thủy.',
    environmentNote: 'Đường Cách Mạng Tháng 8; kỷ luật cứu hộ và chất lượng nước nghiêm ngặt.',
    checkInTip: 'Chuẩn bị đúng trang phục bơi thể thao và hỏi trước khung giờ đón công chúng.',
  },
  'hoc-boi-can-tho:ho boi trung tam the thao thot not': {
    suitability: 'Điểm tập bơi công cộng trọng tâm cho học sinh Thốt Nốt rèn bơi ếch, bơi sải và chống đuối nước sông Hậu.',
    environmentNote: 'Đường Nguyễn Thái Học (Thốt Nốt); làn bơi rộng ngoài trời.',
    checkInTip: 'Kiểm tra lịch mở cửa mùa nắng và ca lớp buổi chiều tại phòng vé.',
  },
  'hoc-boi-can-tho:ho boi lang du lich sinh thai my khanh': {
    suitability: 'Hợp với gia đình ở Phong Điền – An Bình kết hợp dã ngoại cuối tuần và tập bơi nhẹ trong vườn cây mát mẻ.',
    environmentNote: 'Số 335 Lộ Vòng Cung (Phong Điền); nước ngọt xử lý sạch giữa khuôn viên miệt vườn.',
    checkInTip: 'Xác nhận giá vé vào cổng KDL kèm sử dụng hồ bơi trước khi đi.',
  },
  'hoc-boi-dong-nai:ho boi song pho bien hoa': {
    suitability: 'Cơ sở quy mô lớn hàng đầu Đồng Nai cho cả học viên mới lẫn người tập nâng cao trên làn tiêu chuẩn thi đấu.',
    environmentNote: 'Số 05 Nguyễn Ái Quốc (Tân Phong, Biên Hòa); tách hồ thi đấu và hồ tập luyện.',
    checkInTip: 'Hỏi trước giờ luyện tập của đội tuyển tỉnh để chọn suất bơi thoáng làn.',
  },
  'hoc-boi-dong-nai:ho boi babylon trang dai': {
    suitability: 'Rất được phụ huynh Trảng Dài – Biên Hòa ưa chuộng nhờ nguồn nước ít mùi clo nồng và phân khu trẻ em rõ.',
    environmentNote: 'KDC Phú Gia 1 (Trảng Dài); hồ ngoài trời sạch sẽ.',
    checkInTip: 'Khu vực ngã tư Tân Phong – Trảng Dài hay đông chiều tối, nên đi sớm 15 phút.',
  },
  'hoc-boi-dong-nai:ho boi thao linh long binh': {
    suitability: 'Phù hợp cho trẻ em quanh khu Long Bình – gần THCS Hoàng Văn Thụ học bơi theo lộ trình từ cơ bản đến nâng cao.',
    environmentNote: 'KP 2A phường Long Bình; được đánh giá tốt về chất lượng nước.',
    checkInTip: 'Hỏi trực tiếp lịch khai giảng khóa học sinh buổi chiều và cuối tuần.',
  },
  'hoc-boi-dong-nai:ho boi cat tuong tan hiep': {
    suitability: 'Thuận tiện cho cư dân Tân Hiệp (Biên Hòa) bơi rèn sức khỏe hoặc đăng ký lớp 1-1 cho trẻ em và người lớn.',
    environmentNote: 'Số 02 Lê Quý Đôn (Tân Hiệp); hồ dịch vụ ngoài trời trung tâm.',
    checkInTip: 'Kiểm tra khung giờ mở buổi sáng sớm và chỗ gửi xe mặt đường Lê Quý Đôn.',
  },
  'hoc-boi-dong-nai:ho boi thuy tien long khanh': {
    suitability: 'Điểm học bơi phổ cập hè quen thuộc cho học sinh TP. Long Khánh và vùng Xuân Lộc – Thống Nhất.',
    environmentNote: 'Số 175 Nguyễn Văn Cừ (Xuân An); hồ ngoài trời thoáng mát.',
    checkInTip: 'Nằm ngay trục đường lớn Long Khánh; hỏi quầy vé ca học chiều ít nắng.',
  },
  'hoc-boi-dong-nai:ho boi nang quen bao vinh': {
    suitability: 'Thân thiện với người mới tập ở Bảo Vinh – Long Khánh nhờ trang bị áo phao và nhân viên hỗ trợ trực tiếp.',
    environmentNote: 'Ấp Ruộng Lớn (Bảo Vinh); hồ sinh thái ngoài trời thoáng đãng.',
    checkInTip: 'Kiểm tra đường vào ấp Ruộng Lớn trên bản đồ và xác nhận giờ mở cửa cuối tuần.',
  },
  'hoc-boi-dong-nai:ho boi terra flora nhon trach': {
    suitability: 'Thuận tiện cho cư dân KĐT Terra Flora và các gia đình quanh trung tâm Nhơn Trạch học bơi gần nhà.',
    environmentNote: 'KĐT Terra Flora (Nhơn Trạch); hồ ngoài trời cảnh quan đẹp.',
    checkInTip: 'Hỏi ban quản lý tòa nhà chính sách vé khách ngoài và lịch lớp thiếu nhi.',
  },
  'hoc-boi-dong-nai:ho boi thanh dat kcn nhon trach': {
    suitability: 'Phù hợp cho người lao động KCN Nhơn Trạch bơi sau ca làm việc và học sinh địa phương học bơi hè.',
    environmentNote: 'Đường số 12 KCN Nhơn Trạch 1; cơ sở thể thao tư nhân ngoài trời.',
    checkInTip: 'Xác nhận giờ mở cửa buổi tối và khung giờ lớp hè cho thiếu nhi.',
  },
  'hoc-boi-dong-nai:ho boi dong thuc tan phu': {
    suitability: 'Lựa chọn bình dân trên trục Quốc lộ 20 cho học sinh Tân Phú – Định Quán học bơi cơ bản gần nhà.',
    environmentNote: 'Số 110 đường Tà Lài (Tân Phú); hồ ngoài trời phục vụ cộng đồng.',
    checkInTip: 'Kiểm tra giờ mở cửa theo ngày và lịch lớp bơi hè trực tiếp tại hồ.',
  },
  'hoc-boi-quang-ninh:nha thi dau the thao duoi nuoc khu lien hop the thao quang ninh': {
    suitability: 'Tổ hợp trong nhà chuẩn Olympic SEA Games dành cho người tập kỹ thuật bài bản và rèn thể lực chuyên sâu tại Hạ Long.',
    environmentNote: 'Phường Đại Yên (Tuần Châu mới); cơ sở vật chất hiện đại bậc nhất miền Bắc.',
    checkInTip: 'Kiểm tra lịch thi đấu quốc gia/tỉnh và suất mở phục vụ dân sinh trước khi đi.',
  },
  'hoc-boi-quang-ninh:be boi bon mua le thanh tong': {
    suitability: 'Điểm dạy bơi bốn mùa trọng điểm khu Hòn Gai giúp trẻ em và người lớn học ấm áp ở 30–31°C suốt mùa đông.',
    environmentNote: 'Số 1 Điện Biên Phủ (gần Licogi 18.1, Hồng Hà); phân làn trong nhà khoa học.',
    checkInTip: 'Hỏi quầy vé khung giờ các CLB dạy kèm buổi chiều để chọn làn bơi tự do thoáng.',
  },
  'hoc-boi-quang-ninh:be boi bon mua ifit sapphire ha long': {
    suitability: 'Hợp với cư dân The Sapphire Bến Đoan và học viên Hạ Long ưu tiên nước muối khoáng bốn mùa không clo nặng.',
    environmentNote: 'Tầng 2 số 1 Bến Đoan (Hồng Gai); hồ trong nhà view vịnh.',
    checkInTip: 'Xác nhận trước tại quầy lễ tân mức phí dành cho học viên ngoài tòa nhà.',
  },
  'hoc-boi-quang-ninh:be boi central luxury ha long': {
    suitability: 'Phù hợp cho khách lưu trú và người lớn học kèm 1-1 kín đáo vào sáng sớm hoặc chiều mát trên tầng thượng.',
    environmentNote: 'Tầng 22 đường Hoàng Quốc Việt (Hùng Thắng); hồ vô cực ngắm Vịnh Hạ Long.',
    checkInTip: 'Hỏi lễ tân khách sạn chính sách vé bơi trong ngày và điều kiện đưa HLV vào dạy.',
  },
  'hoc-boi-quang-ninh:be boi khoang nong trung tam dieu duong dia chat cam pha': {
    suitability: 'Rất tốt cho người lớn tuổi, trẻ sợ lạnh và người tập dưỡng sinh nhờ nguồn nước khoáng mặn nóng tự nhiên quanh năm.',
    environmentNote: 'Phường Cẩm Thạch (Cẩm Phả); có mái che giúp bơi thoải mái cả ngày đông giá rét.',
    checkInTip: 'Hỏi trước lịch thay xả khoáng và giờ mở cửa phục vụ khách ngoài khu điều dưỡng.',
  },
  'hoc-boi-quang-ninh:be boi green green yoga fitness cam pha': {
    suitability: 'Phù hợp cho người đi làm và học sinh Cẩm Bình – Cẩm Phả học theo lớp cơ bản – nâng cao trong tổ hợp có mái che.',
    environmentNote: 'Đường Thanh Niên (Cẩm Bình); kết hợp phòng tập và CLB bơi phong trào.',
    checkInTip: 'Kiểm tra lịch sinh hoạt CLB và vé tháng trực tiếp tại quầy.',
  },
  'hoc-boi-quang-ninh:hot swimming uong bi': {
    suitability: 'Chuyên đào tạo học sinh tiểu học – THCS tại Uông Bí với lộ trình tập trung theo khóa 10–12 buổi.',
    environmentNote: 'Ngõ 2 Trần Quang Khải (Quang Trung); có mái che một phần.',
    checkInTip: 'Đặt lịch trước vào đầu hè vì lớp học sinh khu vực Quang Trung khá đông.',
  },
  'hoc-boi-quang-ninh:khu sinh thai be boi suoi ngoc uong bi': {
    suitability: 'Phù hợp cho học sinh và gia đình tại Uông Bí học kỹ năng sinh tồn kết hợp dã ngoại cuối tuần.',
    environmentNote: 'Phường Nam Khê (Uông Bí); hồ rộng giữa cảnh quan sinh thái.',
    checkInTip: 'Kiểm tra thời tiết và giờ mở cửa theo mùa trước khi di chuyển.',
  },
  'hoc-boi-quang-ninh:be boi cung quy hoach hoi cho trien lam quang ninh': {
    suitability: 'Hợp với người tập bơi cự ly 50m Olympic cần nước ấm bốn mùa và xông hơi hiện đại ven vịnh Hạ Long.',
    environmentNote: 'Đường Trần Quốc Nghiễn; kiến trúc trong nhà sưởi nhiệt mùa đông.',
    checkInTip: 'Kiểm tra lịch triển lãm/sự kiện lớn quanh Cung quy hoạch để chủ động gửi xe.',
  },
  'hoc-boi-quang-ninh:be boi trung tam the thao than cam pha': {
    suitability: 'Phù hợp cho gia đình ngành than và học sinh Cẩm Phả rèn sức bền trên làn bơi 50m tiêu chuẩn.',
    environmentNote: 'Đường Trần Phú (Cẩm Phả); bể ngoài trời có khán đài rộng.',
    checkInTip: 'Xác nhận giờ mở cửa mùa nắng và lịch lớp kèm vào buổi chiều.',
  },
  'hoc-boi-quang-ninh:be boi bon mua than nam mau uong bi': {
    suitability: 'Giúp học viên Uông Bí duy trì bơi nước ấm quanh năm không gián đoạn vào mùa đông.',
    environmentNote: 'Phường Quang Trung (Uông Bí); bể trong nhà lọc tự động kèm phòng thay đồ nước nóng.',
    checkInTip: 'Hỏi rõ giờ mở cửa cho công chúng bên ngoài ngành.',
  },
  'hoc-boi-quang-ninh:be boi sonasea van don harbor city': {
    suitability: 'Thích hợp cho khách nghỉ dưỡng và gia đình tại Vân Đồn muốn bơi tràn viền ngắm vịnh Bái Tử Long.',
    environmentNote: 'KĐT Sonasea Vân Đồn; sử dụng nước biển lọc sạch.',
    checkInTip: 'Xác nhận lễ tân khu nghỉ dưỡng quyền vào hồ cho khách không lưu trú.',
  },
  'hoc-boi-quang-ninh:be boi trung tam tdtt thi xa quang yen': {
    suitability: 'Điểm học bơi chống đuối nước thiết thực cho học sinh vùng ven sông Bạch Đằng – Quảng Yên.',
    environmentNote: 'Đường Ngô Quyền (Quảng Yên); bể ngoài trời thoáng đãng.',
    checkInTip: 'Hỏi ban quản lý lịch lớp hè cho thiếu nhi từ 6 tuổi.',
  },
  'hoc-boi-quang-ninh:be boi trung tam the thao thi xa dong trieu': {
    suitability: 'Phục vụ học sinh và người lớn Đông Triều học bơi ếch – bơi sải cơ bản trên làn 25m có cứu hộ trực.',
    environmentNote: 'Phường Đức Chính (Đông Triều); bể công cộng tiêu chuẩn thể thao.',
    checkInTip: 'Kiểm tra giờ mở cửa theo mùa tại quầy vé.',
  },
  'hoc-boi-quang-ninh:be boi ben du thuyen tuan chau': {
    suitability: 'Hợp với du khách và học viên muốn rèn kỹ năng bơi vùng nước mở trong khuôn viên nghỉ dưỡng đảo Tuần Châu.',
    environmentNote: 'Đảo Tuần Châu; hồ ven vịnh thoáng mát.',
    checkInTip: 'Hỏi trước lễ tân điều kiện sử dụng hồ và vé ngày trước khi qua đảo.',
  },
};
