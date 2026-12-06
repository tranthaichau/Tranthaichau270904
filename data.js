// ============================================================
// TỆP CẤU HÌNH NỘI DUNG THIỆP MỜI
// Chỉ cần sửa tệp này để thay đổi nội dung. Các đường dẫn ảnh,
// phim và âm thanh là đường dẫn tương đối trong thư mục media.
// ============================================================
const GRADUATION_DATA = {

  // Địa chỉ Ứng dụng Web của Google Apps Script (để trống nếu chưa triển khai).
  // Khi để trống, trang vẫn hiển thị đầy đủ nội dung từ tệp này.
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbx3AkqFFkgfZf55hxn9CpwSSTiaZlYAM0UUasj2ecIvtCgugXX1WR99lNGj725s7J7f/exec",

  // Thông tin cá nhân
  profile: {
    fullName: "Trần Thái Châu",
    degree: "Cử nhân Ngành Luật Kinh tế",
    className: "Đại học Luật Kinh tế 18B",
    faculty: "Khoa Luật và Khoa học chính trị",
    university: "Trường Đại học Công nghiệp Thành phố Hồ Chí Minh",
    hometown: "Khánh Hòa",
    currentCity: "Thành phố Hồ Chí Minh",
    period: "2022 - 2026",
    phone: "0338913740",
    zaloUrl: "https://zalo.me/0338913740",
    messengerUrl: "",           // Dán đường dẫn Messenger cá nhân tại đây
    facebookUrl: "",
    portraitUrl: "media/images/avatar-tot-nghiep.jpg",
    audioUrl: "media/audio/song-nhu-nhung-doa-hoa.mp3",
    backgroundVolume: 35        // Âm lượng mặc định (phần trăm)
  },

  // Thông tin buổi lễ
  // Để trống isoDate nếu chưa có lịch chính thức. Khi đó đồng hồ hiển thị thông báo đang cập nhật.
  ceremony: {
    isoDate: "",                // Ví dụ: "2026-11-15"
    startTime: "08:00",
    endTime: "11:30",
    dateText: "Thời gian tổ chức Lễ Tốt nghiệp đang được cập nhật",
    timeText: "Đón khách và chụp ảnh kỷ niệm từ 08 giờ 00 đến 11 giờ 30",
    venueName: "Hội trường E4 (Tầng 4, Tòa nhà E)",
    venueAddress: "Trường Đại học Công nghiệp Thành phố Hồ Chí Minh, Số 12 Nguyễn Văn Bảo, Phường Hạnh Thông, Thành phố Hồ Chí Minh",
    mapUrl: "https://www.google.com/maps/dir/?api=1&destination=10.8221589,106.6868454",
    dressCode: "Trang phục lịch sự, trang nhã. Ưu tiên tông màu trắng, kem, be, xanh navy đậm hoặc sắc màu trung tính hài hòa cùng lễ phục tốt nghiệp.",
    parkingText: "Gửi xe máy tại Hầm xe Trung tâm, nằm giữa Cổng 1 và Cổng 2 (phí gửi xe 4.000 đồng). Số lượng xe thường rất đông, quý khách có thể gửi tại các điểm bên ngoài trường rồi đi bộ vào.",
    mapImageUrl: "media/images/so-do-hoi-truong-e4.jpg",
    coordinatorName: "",        // Tên người hỗ trợ đón tiếp tại sảnh (để trống nếu chưa có)
    coordinatorPhone: "",       // Số điện thoại người hỗ trợ đón tiếp
    liveTicker: "",             // Bảng tin trực tiếp ngày lễ, để trống để ẩn
    autoApproveWishes: false,
    postCeremonyMode: false,    // Bật sau ngày lễ để chuyển sang chế độ kỷ yếu
    closingMessage: "MỘT HÀNH TRÌNH KHÉP LẠI, MỘT KHÁT VỌNG MỞ RA"
  },

  // Lời nhắn riêng theo nhóm khách mời
  invitations: {
    giadinh: {
      tabLabel: "Gia đình và Người thân",
      salutation: "Kính gửi Gia đình thân yêu,",
      paragraphs: [
        "Bốn năm học tập và rèn luyện tại giảng đường Trường Đại học Công nghiệp Thành phố Hồ Chí Minh đã khép lại với thật nhiều dấu ấn tự hào. Thành quả hôm nay của con luôn có tình yêu thương, sự hy sinh thầm lặng và điểm tựa vững chắc từ gia đình.",
        "Con trân trọng kính mời gia đình sắp xếp thời gian đến chung vui, chứng kiến khoảnh khắc con chính thức nhận bằng Cử nhân Ngành Luật Kinh tế tại Hội trường E4."
      ],
      relation: "Gia đình và Người thân",
      wishPreset: "Tự hào về hành trình bốn năm thanh xuân rực rỡ của con tại giảng đường đại học. Chúc Tân Cử nhân Luật Kinh tế Trần Thái Châu luôn vững vàng, bản lĩnh và gặt hái thật nhiều thành công trên chặng đường phía trước.",
      replyPreset: "Con xin chân thành cảm ơn tình cảm yêu thương, sự đồng hành và những lời chúc tốt đẹp của cả nhà. Cột mốc trưởng thành hôm nay của con luôn có bóng dáng và sự nâng đỡ của gia đình thân yêu."
    },
    thayco: {
      tabLabel: "Quý Thầy Cô",
      salutation: "Kính gửi Quý Thầy Cô,",
      paragraphs: [
        "Trong suốt bốn năm học tập dưới mái trường Đại học Công nghiệp Thành phố Hồ Chí Minh, em luôn trân trọng từng bài giảng tâm huyết, sự tận tình dìu dắt và những định hướng quý báu từ Quý Thầy Cô Khoa Luật và Khoa học chính trị.",
        "Em trân trọng kính mời Quý Thầy Cô đến tham dự và chia sẻ niềm vui cùng em trong buổi Lễ Tốt nghiệp và trao bằng Cử nhân Ngành Luật Kinh tế."
      ],
      relation: "Quý Thầy Cô",
      wishPreset: "Chúc mừng Tân Cử nhân Luật Kinh tế Trần Thái Châu chính thức tốt nghiệp. Chúc em luôn giữ vững ngọn lửa đam mê nghiên cứu khoa học, sự chính trực của người làm luật và đóng góp nhiều giá trị tốt đẹp cho cộng đồng.",
      replyPreset: "Em xin trân trọng cảm ơn Quý Thầy Cô đã luôn tận tâm dìu dắt, truyền đạt tri thức và gửi lời động viên quý báu đến em trong ngày lễ tốt nghiệp đầy ý nghĩa này."
    },
    banbe: {
      tabLabel: "Bạn bè và Đồng đội",
      salutation: "Thân gửi những người bạn và đồng đội thân mến,",
      paragraphs: [
        "Hành trình thanh xuân bốn năm tại Thành phố Hồ Chí Minh trở nên rực rỡ và ý nghĩa hơn bao giờ hết nhờ có sự đồng hành của các bạn trên giảng đường, trong những đêm chuẩn bị cuộc thi học thuật và những chuyến đi tình nguyện.",
        "Mình trân trọng mời bạn đến chung vui, cùng nhau lưu giữ những khung hình kỷ niệm thật đẹp trong ngày Lễ Tốt nghiệp của mình."
      ],
      relation: "Bạn bè và Người quen",
      wishPreset: "Chúc mừng cột mốc tốt nghiệp thật rực rỡ của Trần Thái Châu! Cảm ơn những kỷ niệm thanh xuân tuyệt vời đã cùng nhau trải qua, chúc bạn luôn tỏa sáng và thành công trên con đường sự nghiệp sắp tới.",
      replyPreset: "Cảm ơn bạn thật nhiều vì đã dành tình cảm và lời chúc tuyệt vời cho Châu. Chúc chúng ta sẽ luôn giữ mãi nhiệt huyết thanh xuân và gặt hái thật nhiều thành công trên chặng đường phía trước nhé!"
    }
  },

  // Bộ khung giờ chụp ảnh (có thể chỉnh sửa trong Bảng Quản trị)
  slots: [
    { id: "slot-1", label: "08 giờ 00 đến 08 giờ 30", location: "Sảnh Hội trường E4", full: false },
    { id: "slot-2", label: "08 giờ 30 đến 09 giờ 00", location: "Sảnh Hội trường E4", full: false },
    { id: "slot-3", label: "09 giờ 00 đến 09 giờ 30", location: "Sảnh Hội trường E4", full: false },
    { id: "slot-4", label: "09 giờ 30 đến 10 giờ 00", location: "Sảnh Hội trường E4", full: false },
    { id: "slot-5", label: "10 giờ 00 đến 10 giờ 30", location: "Sảnh Hội trường E4", full: false },
    { id: "slot-6", label: "10 giờ 30 đến 11 giờ 00", location: "Sảnh Hội trường E4", full: false },
    { id: "slot-7", label: "11 giờ 00 đến 11 giờ 30", location: "Sảnh Hội trường E4", full: false }
  ],

  // 17 dấu ấn và thành tựu, đánh số lại từ 1 đến 17
  // pinned: true cho 6 thành tựu tiêu biểu hiển thị mặc định
  achievements: [
    { no: 1, time: "Tháng 07 năm 2023", title: "Giấy khen “Đạt thành tích xuất sắc trong Chiến dịch Mùa hè xanh năm 2023 tại Mặt trận xã Phước Hiệp”", org: "Chủ tịch UBND xã Phước Hiệp", category: "Tình nguyện", pinned: false },
    { no: 2, time: "Tháng 07 năm 2023", title: "Giấy khen đạt thành tích Top 15 vòng Chung kết bảng cá nhân cuộc thi “Tầm nhìn xuyên thế kỷ”", org: "Thành Đoàn Thành phố Hồ Chí Minh", category: "Học thuật", pinned: true },
    { no: 3, time: "Tháng 11 năm 2023", title: "Giấy chứng nhận “Thanh niên tiên tiến làm theo lời Bác năm học 2022 - 2023”", org: "Ban Chấp hành Đoàn Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Đoàn Hội", pinned: false },
    { no: 4, time: "Tháng 01 năm 2024", title: "Danh hiệu “Sinh viên tích cực năm học 2022 - 2023”", org: "Ban Chấp hành Đoàn Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Danh hiệu", pinned: false },
    { no: 5, time: "Tháng 03 năm 2024", title: "Thành viên Đội Quý quân Hội thi “Khởi nghiệp cùng hợp tác xã” năm 2024", org: "Trường Đại học Văn Lang", category: "Khởi nghiệp", pinned: false },
    { no: 6, time: "Tháng 05 năm 2024", title: "Giấy khen “Đã có thành tích xuất sắc trong Tháng Thanh niên năm 2024”", org: "Ban Chấp hành Đoàn Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Đoàn Hội", pinned: false },
    { no: 7, time: "Tháng 11 năm 2024", title: "Giấy chứng nhận “Thanh niên tiên tiến làm theo lời Bác năm học 2023 - 2024”", org: "Ban Chấp hành Đoàn Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Đoàn Hội", pinned: false },
    { no: 8, time: "Tháng 01 năm 2025", title: "Danh hiệu “Sinh viên tích cực năm học 2023 - 2024”", org: "Ban Chấp hành Đoàn Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Danh hiệu", pinned: false },
    { no: 9, time: "Tháng 05 năm 2025", title: "Giấy khen có thành tích xuất sắc trong “Tháng Thanh niên” năm 2025", org: "Ban Chấp hành Đoàn Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Đoàn Hội", pinned: false },
    { no: 10, time: "Tháng 05 năm 2025", title: "Giải Nhì cuộc thi “Tìm hiểu về phương thức kinh doanh đa cấp” năm 2025", org: "Trường Đại học Công Thương Thành phố Hồ Chí Minh, phối hợp với Ủy ban Cạnh tranh Quốc gia và Vụ Pháp chế, Bộ Công Thương", category: "Học thuật", pinned: true },
    { no: 11, time: "Tháng 05 năm 2025", title: "Quán quân cuộc thi “Ngược dòng thời gian” lần thứ XVI", org: "Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Học thuật", pinned: true },
    { no: 12, time: "Tháng 06 năm 2025", title: "Đội trưởng Đội Á quân cuộc thi “Con đường Pháp luật - Legal Paths” lần thứ VII", org: "Trường Đại học Ngân hàng Thành phố Hồ Chí Minh", category: "Học thuật", pinned: true },
    { no: 13, time: "Tháng 07 năm 2025", title: "Giấy khen của Hiệu trưởng vì “Đã đạt thành tích cao trong nghiên cứu khoa học và đổi mới sáng tạo”", org: "Hiệu trưởng Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Học thuật", pinned: true },
    { no: 14, time: "Tháng 10 năm 2025", title: "Giấy khen “Đã có thành tích xuất sắc trong công tác Đoàn và phong trào thanh niên” năm học 2024 - 2025", org: "Hiệu trưởng Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Đoàn Hội", pinned: false },
    { no: 15, time: "Tháng 11 năm 2025", title: "Giấy chứng nhận “Thanh niên tiên tiến làm theo lời Bác năm học 2024 - 2025”", org: "Ban Chấp hành Đoàn Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Đoàn Hội", pinned: false },
    { no: 16, time: "Tháng 01 năm 2026", title: "Danh hiệu “Sinh viên 5 tốt” cấp Trường", org: "Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", category: "Danh hiệu", pinned: true },
    { no: 17, time: "Tháng 07 năm 2026", title: "Thành viên Đội Law Lắng, đạt giải Khuyến khích cuộc thi “Olympic Pháp luật lần thứ IX”", org: "Khoa Luật, Trường Đại học Công nghệ Thành phố Hồ Chí Minh", category: "Học thuật", pinned: false }
  ],

  // Công trình nghiên cứu khoa học và khóa luận
  researchWorks: [
    {
      tag: "Khóa luận tốt nghiệp • Năm 2026",
      title: "GIẢI QUYẾT TRANH CHẤP KINH DOANH THƯƠNG MẠI BẰNG TRỌNG TÀI THƯƠNG MẠI THEO PHÁP LUẬT VIỆT NAM, THỰC TIỄN THỰC HIỆN TẠI CÁC TRUNG TÂM TRỌNG TÀI THƯƠNG MẠI Ở THÀNH PHỐ HỒ CHÍ MINH",
      venue: "Khoa Luật và Khoa học chính trị, Trường Đại học Công nghiệp Thành phố Hồ Chí Minh",
      summary: "Nghiên cứu khung pháp luật về giải quyết tranh chấp kinh doanh thương mại bằng trọng tài và đối chiếu với thực tiễn tại các trung tâm trọng tài thương mại ở Thành phố Hồ Chí Minh."
    },
    {
      tag: "Tham luận hội thảo khoa học • Tháng 06 năm 2026",
      title: "PHÁP LUẬT VỀ TRÁCH NHIỆM TÁI CHẾ CỦA NHÀ SẢN XUẤT TRONG NỀN KINH TẾ TUẦN HOÀN TẠI VIỆT NAM",
      venue: "Hội thảo “Hoàn thiện pháp luật Việt Nam nhằm thực hiện các mục tiêu phát triển bền vững”, Khoa Luật, Trường Đại học Văn Lang",
      summary: "Hệ thống hóa cơ sở lý luận về trách nhiệm tái chế của nhà sản xuất và kiến nghị hoàn thiện cơ chế nhằm thúc đẩy kinh tế tuần hoàn."
    }
  ],

  // Hành trình bốn năm. Để trống images, video hoặc audio nếu chưa có tư liệu.
  // Mỗi chặng có thể có nhiều cột mốc. Năm chưa có cột mốc sẽ hiển thị thông báo trang nhã.
  timeline: [
    { chapter: "Năm Nhất", range: "2022 - 2023", milestones: [] },
    { chapter: "Năm Hai", range: "2023 - 2024", milestones: [] },
    { chapter: "Năm Ba", range: "2024 - 2025", milestones: [] },
    { chapter: "Năm Tư", range: "2025 - 2026", milestones: [] }
    // Mẫu một cột mốc:
    // { chapter: "Năm Nhất", range: "2022 - 2023", milestones: [
    //   { topic: "Học tập và Nghiên cứu khoa học", title: "Tiêu đề", time: "Tháng 09 năm 2022",
    //     place: "Trường Đại học Công nghiệp Thành phố Hồ Chí Minh", story: "Câu chuyện kỷ niệm.",
    //     images: ["media/images/ten-anh.jpg"], video: "media/videos/ten-phim.mp4", audio: "media/audio/ten-ghi-am.mp3" } ] }
  ],

  // Lưu ý: Hai chủ đề "Dấu ấn và Giải thưởng" và "Hoạt động Đoàn Hội và Câu lạc bộ" đã được dùng trong bộ lọc
  topics: ["Học tập và Nghiên cứu khoa học", "Hoạt động Đoàn Hội và Câu lạc bộ", "Bạn bè và Những chuyến đi", "Dấu ấn và Giải thưởng"],

  // Khu vực tri ân những người đồng hành (ảnh để trống nếu chưa có, khi đó khung ảnh tự ẩn)
  gratitudeGroups: [
    { title: "Gia đình thân yêu", imageUrl: "", message: "Con xin cảm ơn Ba Mẹ và gia đình đã luôn là điểm tựa bình yên nhất, chắt chiu từng yêu thương và niềm tin để con vững bước trên con đường học vấn suốt bốn năm xa nhà." },
    { title: "Quý Thầy Cô Khoa Luật và Khoa học chính trị", imageUrl: "", message: "Em xin gửi lời tri ân sâu sắc đến Quý Thầy Cô Trường Đại học Công nghiệp Thành phố Hồ Chí Minh đã tận tâm truyền đạt tri thức, rèn giũa tư duy pháp lý và đạo đức nghề nghiệp cho em." },
    { title: "Tập thể lớp Đại học Luật Kinh tế 18B", imageUrl: "", message: "Cảm ơn những người bạn cùng lớp đã sát cánh bên nhau qua từng học phần, từng buổi thuyết trình và tạo nên những kỷ niệm giảng đường không thể nào quên." },
    { title: "Câu lạc bộ Lý luận trẻ và Đoàn Hội", imageUrl: "", message: "Cảm ơn ngôi nhà chung Câu lạc bộ Lý luận trẻ và các đồng đội Đoàn Hội đã cho Châu một thanh xuân sôi nổi, bản lĩnh và đầy ắp tình đồng chí, đồng đội." }
  ],

  // Lời bài hát đồng bộ theo phần trăm thời lượng bài nhạc nền
  syncedLyrics: [
    { atPercent: 0, text: "Sống như những đóa hoa • Tạ Quang Thắng" },
    { atPercent: 12, text: "Tôi từng mong đời trôi thật nhanh để cho lòng tôi chẳng vương sầu đau..." },
    { atPercent: 25, text: "Ngỡ như trên đời thiếu những nụ cười, muộn phiền giăng lối khắp nơi..." },
    { atPercent: 38, text: "Và tôi nhận ra những khó khăn này càng làm tôi thêm yêu cuộc đời..." },
    { atPercent: 52, text: "Sống như những đóa hoa tỏa ngát hương thơm cho đời..." },
    { atPercent: 68, text: "Sống với nỗi khát khao được hiến dâng cho cuộc đời hôm nay..." },
    { atPercent: 84, text: "Dẫu có lúc yếu mềm, vẫn giữ trọn niềm tin thanh xuân rực rỡ..." }
  ],

  // Trích dẫn và lời chúc mẫu
  quotes: {
    heroQuote: "“Không có việc gì khó, chỉ sợ lòng không bền, đào núi và lấp biển, quyết chí ắt làm nên.”",
    heroQuoteSource: "Chủ tịch Hồ Chí Minh, thơ gửi thanh niên xung phong, năm 1950",
    endingQuote: "“Thanh niên là người chủ tương lai của nước nhà. Thật vậy, nước nhà thịnh hay suy, yếu hay mạnh, một phần lớn là do thanh niên.”",
    endingQuoteSource: "Chủ tịch Hồ Chí Minh, Hồ Chí Minh Toàn tập, tập 5, NXB Chính trị quốc gia Sự thật, 2011",
    cardFooter: "Hẹn gặp bạn tại cột mốc rực rỡ của thanh xuân",
    footerMotto: "“Đời người chỉ sống có một lần. Phải sống sao cho khỏi xót xa ân hận vì những năm tháng đã sống hoài, sống phí...”"
  },

  // Đường dẫn chỉ đường từ bến xe và sân bay
  transit: [
    { label: "Từ Sân bay Quốc tế Tân Sơn Nhất", text: "Di chuyển theo hướng đường Bạch Đằng hoặc Hồng Hà qua Công viên Gia Định, rẽ vào đường Nguyễn Thái Sơn, đi thẳng đến ngã tư Nguyễn Văn Bảo và rẽ trái khoảng 200 mét tới cổng chính nhà trường (thời gian khoảng 10 đến 15 phút)." },
    { label: "Từ Bến xe Miền Đông cũ hoặc khu vực Bình Thạnh", text: "Đi theo trục đường Phan Văn Trị hoặc Lê Quang Định nối dài sang Nguyễn Thái Sơn, rẽ vào đường Nguyễn Văn Bảo (thời gian khoảng 10 phút)." },
    { label: "Từ Bến xe Miền Đông mới hoặc Thành phố Thủ Đức", text: "Đi tuyến xe buýt kết nối trực tiếp hoặc di chuyển theo trục Phạm Văn Đồng hướng về Gò Vấp, rẽ vào đường Lê Quang Định hoặc Nguyễn Thái Sơn để đến đường Nguyễn Văn Bảo." }
  ],

  // Các bước "Tôi đã đến trường"
  arrivalSteps: [
    "Bước một: Gửi xe tại Hầm xe Trung tâm giữa Cổng 1 và Cổng 2, hoặc tại điểm gửi xe bên ngoài đường Nguyễn Văn Bảo.",
    "Bước hai: Đi thẳng vào sân trung tâm, hướng về Tòa nhà E nằm phía bên phải theo bảng chỉ dẫn khuôn viên.",
    "Bước ba: Sử dụng thang máy hoặc cầu thang bộ lên Tầng 4 để vào sảnh Hội trường E4. Người đón tiếp sẵn sàng chờ quý khách tại sảnh."
  ]
};
