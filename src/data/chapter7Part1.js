/**
 * Chương VII (KHTN 7 - Kết nối tri thức với cuộc sống)
 * Phần 1: 7 bài học đầu tiên (Bài 21 -> Bài 27)
 * Lưu ý: Giáo viên có thể thay đổi `youtubeId` trực tiếp trong TeacherDashboard
 * bằng cách dán mã ID 11 ký tự hoặc đường dẫn YouTube đầy đủ.
 */

export const chapter7Part1 = [
  {
    id: 'ch7-bai-21',
    lessonNumber: 21,
    title: 'Bài 21: Khái quát về trao đổi chất và chuyển hóa năng lượng',
    shortTopic: 'Trao đổi chất',
    category: 'Cơ sở chung',
    durationMinutes: 15,
    youtubeId: 'rqd6Rp-noL0',
    youtubeNote: 'Video KHTN 7 KNTT Bài 21 (có thể thay đổi ID trong trang Giáo viên).',
    objectives: [
      'Phát biểu được khái niệm trao đổi chất và chuyển hóa năng lượng ở sinh vật.',
      'Nêu được vai trò sống còn của trao đổi chất và chuyển hóa năng lượng đối với cơ thể.',
      'Lấy được ví dụ về sự chuyển hóa giữa các dạng năng lượng trong cơ thể sống.',
    ],
    summaryPoints: [
      {
        heading: 'Khái niệm trao đổi chất',
        detail:
          'Là quá trình cơ thể sinh vật lấy các chất cần thiết từ môi trường (nước, oxygen, chất dinh dưỡng), biến đổi chúng thành chất của cơ thể và thải các chất không cần thiết ra ngoài.',
      },
      {
        heading: 'Chuyển hóa năng lượng',
        detail:
          'Là sự biến đổi năng lượng từ dạng này sang dạng khác trong tế bào (ví dụ: quang năng chuyển thành hóa năng khi quang hợp; hóa năng chuyển thành nhiệt năng và động năng khi vận động).',
      },
      {
        heading: 'Mối quan hệ chặt chẽ',
        detail:
          'Trao đổi chất và chuyển hóa năng lượng luôn diễn ra đồng thời, gắn bó mật thiết với nhau ở mọi cơ thể sống.',
      },
      {
        heading: 'Vai trò đối với sinh vật',
        detail:
          'Cung cấp nguyên liệu xây dựng tế bào, tạo năng lượng cho mọi hoạt động sống (lớn lên, vận động, cảm ứng, sinh sản). Nếu ngừng lại, sinh vật sẽ chết.',
      },
    ],
    processDiagram: {
      title: 'Sơ đồ khái quát trao đổi chất & chuyển hóa năng lượng',
      steps: [
        { label: 'Lấy vào từ môi trường', detail: 'Nước, O₂, CO₂, chất dinh dưỡng', tone: 'sky' },
        { label: 'Biến đổi trong tế bào', detail: 'Tổng hợp & phân giải · Chuyển hóa năng lượng', tone: 'emerald' },
        { label: 'Thải ra môi trường', detail: 'CO₂, hơi nước, chất thải, nhiệt năng', tone: 'amber' },
      ],
    },
    images: [
      {
        id: 'img-21-1',
        title: 'Sơ đồ trao đổi chất giữa cơ thể sinh vật và môi trường',
        caption:
          'Thực vật và động vật liên tục lấy chất từ môi trường và thải chất cặn bã để duy trì sự sống.',
        diagramKey: 'metabolism-overview',
      },
    ],
    experimentModel: {
      title: 'Mô hình quan sát: Dấu hiệu trao đổi chất ở cơ thể người khi vận động',
      preparation: [
        'Đồng hồ bấm giờ và sổ ghi chép.',
        'Một học sinh thực hiện hoạt động chạy tại chỗ trong 2 phút.',
        'Nhiệt kế đo trán (nếu có) và một cốc nước sạch.',
      ],
      steps: [
        'Bước 1: Đếm nhịp thở và cảm nhận thân nhiệt của học sinh ở trạng thái nghỉ ngơi.',
        'Bước 2: Cho học sinh chạy tại chỗ đều nhịp trong 2 phút.',
        'Bước 3: Quan sát nhịp thở, lượng mồ hôi trên trán và cảm giác khát nước ngay sau khi chạy.',
      ],
      phenomenon:
        'Nhịp thở tăng nhanh và sâu hơn, cơ thể nóng lên, toát mồ hôi và xuất hiện cảm giác khát nước.',
      conclusion:
        'Khi vận động mạnh, tốc độ trao đổi chất và chuyển hóa năng lượng (hóa năng → động năng + nhiệt năng) tăng cao để đáp ứng nhu cầu của cơ thể.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Quá trình cơ thể lấy các chất từ môi trường, biến đổi chúng và thải chất thừa ra ngoài gọi là gì?',
        options: ['Cảm ứng ở sinh vật', 'Trao đổi chất', 'Sinh trưởng', 'Cân bằng nhiệt'],
        correctAnswer: 1,
        explanation: 'Trao đổi chất là quá trình thu nhận, biến đổi các chất và đào thải chất không cần thiết ra môi trường.',
      },
      {
        level: 'Nhận biết',
        question: 'Trong quá trình quang hợp ở cây xanh, năng lượng đã chuyển hóa theo chiều nào?',
        options: [
          'Hóa năng → Quang năng',
          'Động năng → Nhiệt năng',
          'Quang năng → Hóa năng',
          'Điện năng → Hóa năng',
        ],
        correctAnswer: 2,
        explanation: 'Cây xanh hấp thụ năng lượng ánh sáng mặt trời (quang năng) để tích lũy trong chất hữu cơ (hóa năng).',
      },
      {
        level: 'Thông hiểu',
        question: 'Khi em chạy bộ nhanh, hóa năng trong thức ăn được chuyển hóa chủ yếu thành dạng năng lượng nào?',
        options: [
          'Quang năng và điện năng',
          'Động năng và nhiệt năng',
          'Chỉ có quang năng',
          'Năng lượng âm thanh',
        ],
        correctAnswer: 1,
        explanation: 'Hóa năng chuyển thành động năng giúp cơ co duỗi vận động và nhiệt năng làm cơ thể ấm lên.',
      },
      {
        level: 'Thông hiểu',
        question: 'Điều gì sẽ xảy ra nếu một cơ thể sinh vật ngừng hoàn toàn quá trình trao đổi chất?',
        options: [
          'Cơ thể lớn nhanh hơn',
          'Cơ thể ngủ đông vô thời hạn',
          'Cơ thể không còn năng lượng và sẽ chết',
          'Chỉ ảnh hưởng đến khả năng di chuyển',
        ],
        correctAnswer: 2,
        explanation: 'Trao đổi chất là điều kiện tiên quyết để duy trì sự sống; ngừng trao đổi chất sinh vật sẽ chết.',
      },
      {
        level: 'Vận dụng',
        question: 'Vì sao sau giờ học Thể dục vận động mạnh, học sinh thường thở gấp và thấy khát nước?',
        options: [
          'Do cơ thể ngừng chuyển hóa năng lượng',
          'Do cơ thể cần lấy thêm oxygen và bù lại lượng nước mất qua mồ hôi',
          'Do phổi thu nhỏ lại khi chạy',
          'Do không khí thiếu khí carbon dioxide',
        ],
        correctAnswer: 1,
        explanation: 'Vận động mạnh làm tăng nhu cầu O₂ cho hô hấp tạo năng lượng và tăng thoát mồ hôi để tỏa nhiệt.',
      },
    ],
  },
  {
    id: 'ch7-bai-22',
    lessonNumber: 22,
    title: 'Bài 22: Quang hợp ở thực vật',
    shortTopic: 'Quang hợp',
    category: 'Quang hợp',
    durationMinutes: 18,
    youtubeId: '5TZfAgwdY9I',
    youtubeNote: 'Video tham khảo KHTN 7 KNTT (giáo viên có thể cập nhật link Bài 22 riêng bất kỳ lúc nào).',
    objectives: [
      'Trình bày được khái niệm, nguyên liệu, sản phẩm và viết phương trình quang hợp dạng chữ.',
      'Giải thích được cấu tạo của lá cây phù hợp với chức năng quang hợp.',
      'Nêu được vai trò của quang hợp đối với tự nhiên và đời sống con người.',
    ],
    summaryPoints: [
      {
        heading: 'Khái niệm quang hợp',
        detail:
          'Là quá trình tế bào thực vật (có lục lạp) sử dụng năng lượng ánh sáng mặt trời để tổng hợp chất hữu cơ (glucose) từ nước và khí carbon dioxide, đồng thời giải phóng khí oxygen.',
      },
      {
        heading: 'Nguyên liệu & Sản phẩm',
        detail:
          'Nguyên liệu: Nước (rễ hút từ đất) và Carbon dioxide (lấy qua khí khổng). Sản phẩm: Chất hữu cơ (glucose/tinh bột) và khí Oxygen.',
      },
      {
        heading: 'Cấu tạo lá thích nghi với quang hợp',
        detail:
          'Phiến lá dạng bản mỏng, diện tích lớn giúp thu nhận nhiều ánh sáng; tế bào thịt lá giàu lục lạp; hệ gân lá dẫn nước và chất hữu cơ; khí khổng giúp trao đổi khí.',
      },
      {
        heading: 'Ý nghĩa sinh thái',
        detail:
          'Cung cấp thức ăn cho hầu hết sinh vật trên Trái Đất, cân bằng tỉ lệ khí O₂ và CO₂ trong khí quyển.',
      },
    ],
    processDiagram: {
      title: 'Phương trình tổng quát của quang hợp',
      steps: [
        { label: 'Nguyên liệu', detail: 'Nước + Carbon dioxide (CO₂)', tone: 'sky' },
        { label: 'Điều kiện tại lục lạp', detail: 'Ánh sáng mặt trời + Chất diệp lục', tone: 'amber' },
        { label: 'Sản phẩm tạo thành', detail: 'Glucose (chất hữu cơ) + Oxygen (O₂)', tone: 'emerald' },
      ],
    },
    images: [
      {
        id: 'img-22-1',
        title: 'Cấu tạo lá cây, lục lạp và sơ đồ quang hợp',
        caption:
          'Lá hấp thụ ánh sáng và khí CO₂ qua khí khổng, kết hợp nước từ mạch gỗ tại lục lạp để tạo glucose và thải O₂.',
        diagramKey: 'photosynthesis-leaf',
      },
    ],
    experimentModel: {
      title: 'Mô hình quan sát: Lục lạp và cấu tạo giải phẫu phiến lá xanh',
      preparation: [
        'Một lá cây rong đuôi chó hoặc lá thài lài tía tươi.',
        'Kính hiển vi quang học, lam kính, lamen và ống nhỏ giọt nước cất.',
      ],
      steps: [
        'Bước 1: Đặt 1 lá rong đuôi chó mỏng lên lam kính đã nhỏ sẵn giọt nước cất.',
        'Bước 2: Đậy nhẹ lamen nghiêng góc 45° để không tạo bọt khí.',
        'Bước 3: Quan sát dưới kính hiển vi ở vật kính 10x rồi chuyển sang 40x.',
      ],
      phenomenon:
        'Thấy rõ các tế bào hình chữ nhật xếp sát nhau, bên trong có rất nhiều hạt nhỏ màu xanh lục (lục lạp) phân bố sát vách tế bào.',
      conclusion:
        'Lá cây chứa mật độ lục lạp dày đặc có sắc tố diệp lục giúp hấp thụ năng lượng ánh sáng cho quá trình quang hợp.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Bào quan nào trong tế bào thực vật trực tiếp thực hiện quá trình quang hợp?',
        options: ['Ti thể', 'Lục lạp', 'Không bào', 'Nhân tế bào'],
        correctAnswer: 1,
        explanation: 'Lục lạp chứa sắc tố diệp lục có khả năng hấp thụ năng lượng ánh sáng để tổng hợp chất hữu cơ.',
      },
      {
        level: 'Nhận biết',
        question: 'Nguyên liệu trực tiếp của quá trình quang hợp ở cây xanh gồm những chất nào?',
        options: [
          'Glucose và Oxygen',
          'Nước và Carbon dioxide',
          'Tinh bột và Nitrogen',
          'Oxygen và hơi nước',
        ],
        correctAnswer: 1,
        explanation: 'Cây xanh sử dụng nước và khí CO₂ dưới tác dụng của ánh sáng để tạo glucose và khí O₂.',
      },
      {
        level: 'Thông hiểu',
        question: 'Đặc điểm nào của phiến lá giúp cây thu nhận được nhiều ánh sáng nhất?',
        options: [
          'Cuống lá rất cứng và ngắn',
          'Phiến lá có dạng bản dẹt, bề mặt rộng',
          'Lá chỉ có màu nâu sẫm',
          'Lá không có mạch dẫn',
        ],
        correctAnswer: 1,
        explanation: 'Phiến lá bản rộng và mỏng giúp tăng diện tích tiếp xúc với ánh sáng mặt trời.',
      },
      {
        level: 'Thông hiểu',
        question: 'Khí carbon dioxide từ không khí đi vào bên trong lá chủ yếu thông qua bộ phận nào?',
        options: ['Mạch gỗ ở rễ', 'Lông hút ở rễ', 'Khí khổng trên biểu bì lá', 'Vỏ thân cây'],
        correctAnswer: 2,
        explanation: 'Khí khổng mở ra giúp khí CO₂ khuếch tán từ không khí vào khoang trống bên trong lá.',
      },
      {
        level: 'Vận dụng',
        question: 'Vì sao trồng nhiều cây xanh xung quanh trường học và khu dân cư giúp không khí trong lành, mát mẻ hơn?',
        options: [
          'Cây xanh thải ra khí CO₂ vào ban ngày',
          'Cây xanh hấp thụ CO₂, thải ra O₂ khi quang hợp và tỏa bóng mát',
          'Cây xanh chỉ hút bụi mà không trao đổi khí',
          'Cây xanh tạo ra khí nitrogen cho người hít thở',
        ],
        correctAnswer: 1,
        explanation: 'Quá trình quang hợp hấp thụ khí CO₂ và giải phóng O₂ giúp điều hòa không khí trong lành.',
      },
    ],
  },
  {
    id: 'ch7-bai-23',
    lessonNumber: 23,
    title: 'Bài 23: Một số yếu tố ảnh hưởng đến quang hợp',
    shortTopic: 'Yếu tố quang hợp',
    category: 'Quang hợp',
    durationMinutes: 15,
    youtubeId: 'ZZgetEdGyIs',
    youtubeNote: 'Video tham khảo KHTN 7 KNTT (giáo viên có thể cập nhật link Bài 23 riêng trong TeacherDashboard).',
    objectives: [
      'Nêu được 4 yếu tố chủ yếu ảnh hưởng đến quang hợp: ánh sáng, nước, khí CO₂ và nhiệt độ.',
      'Phân biệt được nhóm cây ưa sáng và nhóm cây ưa bóng.',
      'Vận dụng kiến thức để trồng và chăm sóc cây xanh đạt năng suất cao.',
    ],
    summaryPoints: [
      {
        heading: 'Ánh sáng',
        detail:
          'Là điều kiện bắt buộc để quang hợp diễn ra. Cường độ ánh sáng tăng giúp quang hợp tăng đến mức tối ưu. Cây chia thành nhóm ưa sáng (lúa, bàng, phượng) và ưa bóng (trầu bà, dương xỉ, lá lốt).',
      },
      {
        heading: 'Nước',
        detail:
          'Vừa là nguyên liệu trực tiếp của quang hợp, vừa tham gia điều tiết độ mở của khí khổng. Thiếu nước làm khí khổng đóng, cường độ quang hợp giảm mạnh.',
      },
      {
        heading: 'Hàm lượng khí Carbon dioxide (CO₂)',
        detail:
          'Trong không khí, CO₂ chiếm khoảng 0,03%. Khi nồng độ CO₂ tăng nhẹ, cường độ quang hợp tăng; nếu quá cao (trên 0,2%) có thể gây ngộ độc cho cây.',
      },
      {
        heading: 'Nhiệt độ',
        detail:
          'Nhiệt độ thích hợp nhất cho phần lớn cây trồng ở Việt Nam nằm trong khoảng 25°C – 35°C. Nhiệt độ quá thấp (< 0°C) hoặc quá cao (> 40°C) làm ngưng trệ quang hợp.',
      },
    ],
    processDiagram: {
      title: '4 yếu tố quyết định hiệu quả quang hợp',
      steps: [
        { label: 'Ánh sáng & Nhiệt độ', detail: 'Đủ sáng đúng nhóm cây · Tối ưu 25–35°C', tone: 'amber' },
        { label: 'Nước & Khí CO₂', detail: 'Tưới đủ ẩm · Không khí lưu thông tốt', tone: 'sky' },
        { label: 'Kết quả trồng trọt', detail: 'Cây xanh tốt · Năng suất nông sản cao', tone: 'emerald' },
      ],
    },
    images: [
      {
        id: 'img-23-1',
        title: 'Ảnh hưởng của ánh sáng, nước, CO₂ và nhiệt độ đến quang hợp',
        caption:
          'Cường độ quang hợp đạt cực đại khi 4 yếu tố môi trường phối hợp ở mức tối ưu.',
        diagramKey: 'photosynthesis-factors',
      },
    ],
    experimentModel: {
      title: 'Mô hình thí nghiệm: Ảnh hưởng của cường độ ánh sáng đến tốc độ thải bọt khí ở rong đuôi chó',
      preparation: [
        '2 cốc thủy tinh chứa nước sạch bằng nhau và 2 cành rong đuôi chó tươi cùng kích thước.',
        '2 phễu thủy tinh úp ngược và 2 ống nghiệm chứa đầy nước úp lên cuống phễu.',
        'Đèn học chiếu sáng (hoặc đặt 1 cốc ngoài nắng sáng, 1 cốc trong chỗ râm mát).',
      ],
      steps: [
        'Bước 1: Lắp 2 bộ dụng cụ giống hệt nhau với cành rong đuôi chó ngập hoàn toàn trong nước.',
        'Bước 2: Đặt bộ A ở nơi có ánh sáng mạnh (hoặc gần đèn), đặt bộ B ở nơi ánh sáng yếu.',
        'Bước 3: Đếm số bọt khí nổi lên trong ống nghiệm ở mỗi bộ trong thời gian 3 phút.',
      ],
      phenomenon:
        'Ở bộ A (đủ ánh sáng mạnh), bọt khí nổi lên liên tục và nhiều gấp nhiều lần so với bộ B (ánh sáng yếu).',
      conclusion:
        'Cường độ ánh sáng càng phù hợp và đầy đủ thì tốc độ quang hợp thải khí oxygen của cây xanh diễn ra càng mạnh.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Khoảng nhiệt độ thuận lợi nhất cho quá trình quang hợp ở phần lớn thực vật là bao nhiêu?',
        options: ['0°C – 10°C', '10°C – 15°C', '25°C – 35°C', '45°C – 55°C'],
        correctAnswer: 2,
        explanation: 'Nhiệt độ 25°C – 35°C là khoảng tối ưu giúp các enzyme quang hợp hoạt động hiệu quả nhất.',
      },
      {
        level: 'Nhận biết',
        question: 'Loài cây nào sau đây thuộc nhóm cây ưa bóng, có thể trồng làm cảnh trong nhà?',
        options: ['Cây lúa', 'Cây phượng vĩ', 'Cây trầu bà (hoặc lá lốt)', 'Cây ngô'],
        correctAnswer: 2,
        explanation: 'Trầu bà, lá lốt, dương xỉ là cây ưa bóng, quang hợp tốt ở cường độ ánh sáng yếu.',
      },
      {
        level: 'Thông hiểu',
        question: 'Vì sao khi cây bị thiếu nước nghiêm trọng, quá trình quang hợp gần như bị đình trệ?',
        options: [
          'Do lá chuyển thành màu xanh đậm hơn',
          'Do thiếu nguyên liệu nước và khí khổng đóng lại làm CO₂ không vào được lá',
          'Do ánh sáng không chiếu tới lá',
          'Do nhiệt độ không khí giảm đột ngột',
        ],
        correctAnswer: 1,
        explanation: 'Thiếu nước khiến khí khổng đóng để chống héo, đồng thời làm cạn nguyên liệu cho quang hợp.',
      },
      {
        level: 'Vận dụng',
        question: 'Biện pháp trồng xen cây ưa bóng dưới tán cây ưa sáng (như trồng lá lốt dưới tán cây ăn quả) mang lại lợi ích gì?',
        options: [
          'Làm giảm lượng oxygen trong vườn',
          'Tận dụng hiệu quả ánh sáng và diện tích đất trồng',
          'Ngăn không cho cây ăn quả quang hợp',
          'Giảm lượng nước mưa thấm xuống đất',
        ],
        correctAnswer: 1,
        explanation: 'Trồng xen giúp tận dụng tầng ánh sáng lọc qua tán cây lớn, tăng tổng năng suất trên cùng diện tích.',
      },
      {
        level: 'Vận dụng',
        question: 'Vì sao trong nhà kính trồng rau công nghệ cao, người ta đôi khi bổ sung đèn LED chiếu sáng vào ngày trời âm u?',
        options: [
          'Để làm khô đất nhanh hơn',
          'Để duy trì đủ cường độ ánh sáng cho rau quang hợp và lớn đều',
          'Để tiêu diệt toàn bộ vi sinh vật đất',
          'Để làm giảm nồng độ khí oxygen',
        ],
        correctAnswer: 1,
        explanation: 'Bổ sung ánh sáng nhân tạo giúp cây tiếp tục quang hợp ổn định ngay cả khi thiếu nắng tự nhiên.',
      },
    ],
  },
  {
    id: 'ch7-bai-24',
    lessonNumber: 24,
    title: 'Bài 24: Thực hành: Chứng minh quang hợp ở cây xanh',
    shortTopic: 'Thực hành quang hợp',
    category: 'Thực hành',
    durationMinutes: 20,
    youtubeId: 'u2ydVAREzQY',
    youtubeNote: 'Video hướng dẫn thực hành KHTN 7 KNTT (có thể thay link Bài 24 trong TeacherDashboard).',
    objectives: [
      'Thực hiện được thí nghiệm chứng minh tinh bột được tạo thành trong quang hợp bằng băng giấy đen và dung dịch iodine.',
      'Giải thích được vai trò của từng thao tác: để cây trong tối, đun cách thủy trong cồn 90° và nhỏ iodine.',
      'Chứng minh được cây xanh giải phóng khí oxygen trong quang hợp (thí nghiệm que đóm tàn đỏ).',
    ],
    summaryPoints: [
      {
        heading: 'Mục đích đặt cây trong tối 2 ngày trước thí nghiệm',
        detail:
          'Giúp cây tiêu thụ và vận chuyển hết lượng tinh bột cũ dự trữ sẵn trong lá, đảm bảo tinh bột phát hiện sau này là do quang hợp mới tạo ra.',
      },
      {
        heading: 'Mục đích che một phần lá bằng băng giấy đen',
        detail:
          'Tạo vùng đối chứng không nhận được ánh sáng ngay trên cùng một chiếc lá để so sánh trực tiếp với phần lá được chiếu sáng.',
      },
      {
        heading: 'Đun cách thủy lá trong cồn 90°',
        detail:
          'Tẩy sạch chất diệp lục màu xanh của lá để dễ quan sát màu xanh tím khi nhỏ thuốc thử iodine (luôn đun cách thủy vì cồn rất dễ bắt lửa).',
      },
      {
        heading: 'Thuốc thử nhận biết tinh bột và khí O₂',
        detail:
          'Dung dịch iodine chuyển màu xanh tím khi gặp tinh bột. Que đóm còn tàn đỏ bùng cháy mạnh khi đưa vào ống nghiệm chứa khí O₂ do rong đuôi chó thải ra.',
      },
    ],
    processDiagram: {
      title: 'Quy trình 4 bước thử tinh bột ở lá cây',
      steps: [
        { label: '1. Để tối & Bịt băng đen', detail: '2 ngày trong tối → Che 1 phần lá → Phơi nắng 4–6h', tone: 'sky' },
        { label: '2. Luộc & Tẩy diệp lục', detail: 'Đun sôi 1 phút → Đun cách thủy trong cồn 90°', tone: 'amber' },
        { label: '3. Nhỏ dung dịch Iodine', detail: 'Phần chiếu sáng hóa xanh tím · Phần bị che không đổi màu', tone: 'emerald' },
      ],
    },
    images: [
      {
        id: 'img-24-1',
        title: 'Mô hình thí nghiệm băng giấy đen che lá và thử tinh bột bằng dung dịch Iodine',
        caption:
          'Chỉ phần lá tiếp xúc ánh sáng mới tổng hợp được tinh bột và bắt màu xanh tím với dung dịch iodine.',
        diagramKey: 'experiment-starch-iodine',
      },
    ],
    experimentModel: {
      title: 'Thí nghiệm: Chứng minh tinh bột được tạo thành khi lá quang hợp',
      preparation: [
        'Chậu cây khoai lang (hoặc cây xanh lá mỏng), băng giấy đen, kẹp giấy.',
        'Cốc thủy tinh, ống nghiệm chứa cồn 90°, đèn cồn, giá đun, kẹp gỗ.',
        'Đĩa petri, ống nhỏ giọt và dung dịch iodine loãng.',
      ],
      steps: [
        'Bước 1: Đặt chậu cây trong chỗ tối 2 ngày. Dùng băng giấy đen bịt kín hai mặt một phần của chiếc lá rồi đem ra nắng 4 – 6 giờ.',
        'Bước 2: Ngắt lá, tháo băng giấy đen, nhúng lá vào nước sôi khoảng 1 phút cho mềm.',
        'Bước 3: Cho lá vào ống nghiệm đựng cồn 90° và đun cách thủy đến khi lá mất hết màu xanh lục, rửa lại bằng nước ấm.',
        'Bước 4: Trải phẳng lá lên đĩa petri và nhỏ vài giọt dung dịch iodine lên toàn bộ bề mặt lá.',
      ],
      phenomenon:
        'Phần lá không bị che (nhận ánh sáng) chuyển sang màu xanh tím đậm; phần lá bị băng giấy đen che kín chỉ có màu nâu vàng nhạt của iodine.',
      conclusion:
        'Lá cây chỉ chế tạo được tinh bột khi có ánh sáng chiếu vào. Tinh bột là sản phẩm của quá trình quang hợp.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Trong thí nghiệm chứng minh quang hợp tạo tinh bột, ta dùng hóa chất nào làm thuốc thử?',
        options: ['Nước vôi trong', 'Dung dịch iodine', 'Nước muối sinh lí', 'Giấm ăn'],
        correctAnswer: 1,
        explanation: 'Dung dịch iodine phản ứng đặc trưng với tinh bột tạo ra màu xanh tím dễ quan sát.',
      },
      {
        level: 'Thông hiểu',
        question: 'Vì sao trước khi che băng giấy đen, ta cần đặt chậu cây thí nghiệm trong tối khoảng 2 ngày?',
        options: [
          'Để lá rụng bớt nước',
          'Để tiêu hết tinh bột có sẵn trong lá trước khi làm thí nghiệm',
          'Để diệt sâu bọ trên lá',
          'Để tăng lượng diệp lục trong lá',
        ],
        correctAnswer: 1,
        explanation: 'Để tối giúp tiêu thụ hết tinh bột cũ, bảo đảm kết quả thử iodine phản ánh đúng tinh bột mới tạo ra.',
      },
      {
        level: 'Thông hiểu',
        question: 'Tại sao phải đun cách thủy lá trong ống nghiệm chứa cồn 90° thay vì đun trực tiếp trên ngọn lửa?',
        options: [
          'Vì cồn rất dễ bay hơi và bén lửa gây nguy hiểm cháy nổ',
          'Vì đun trực tiếp làm lá xanh hơn',
          'Vì cồn không nóng lên khi đun trực tiếp',
          'Để tiết kiệm thời gian đun',
        ],
        correctAnswer: 0,
        explanation: 'Cồn 90° rất dễ cháy nên đun cách thủy vừa tẩy sạch diệp lục vừa đảm bảo an toàn phòng thí nghiệm.',
      },
      {
        level: 'Thông hiểu',
        question: 'Sau khi nhỏ dung dịch iodine lên chiếc lá đã tẩy diệp lục, phần lá bị che băng giấy đen có hiện tượng gì?',
        options: [
          'Chuyển sang màu xanh tím đậm',
          'Không chuyển màu xanh tím (chỉ có màu nâu nhạt của iodine)',
          'Sủi bọt khí mạnh',
          'Tan hết trong dung dịch',
        ],
        correctAnswer: 1,
        explanation: 'Phần bị che không nhận được ánh sáng nên không quang hợp tạo tinh bột, do đó không bắt màu xanh tím.',
      },
      {
        level: 'Vận dụng',
        question: 'Khi đưa que đóm còn tàn đỏ vào miệng ống nghiệm thu khí từ cành rong đuôi chó đặt ngoài nắng, ta thấy hiện tượng gì?',
        options: [
          'Que đóm tắt ngay lập tức',
          'Que đóm bùng cháy sáng trở lại',
          'Ống nghiệm xuất hiện kết tủa trắng',
          'Không có hiện tượng gì xảy ra',
        ],
        correctAnswer: 1,
        explanation: 'Cành rong quang hợp giải phóng khí oxygen duy trì sự cháy mạnh nên làm que đóm tàn đỏ bùng cháy.',
      },
    ],
  },
  {
    id: 'ch7-bai-25',
    lessonNumber: 25,
    title: 'Bài 25: Hô hấp tế bào',
    shortTopic: 'Hô hấp tế bào',
    category: 'Hô hấp',
    durationMinutes: 18,
    youtubeId: 'vv3TKOCc1Hc',
    youtubeNote: 'Video KHTN 7 KNTT Bài 25 (VietJack - có thể đổi ID trong TeacherDashboard).',
    objectives: [
      'Mô tả được quá trình hô hấp tế bào, vị trí diễn ra (ti thể) và viết phương trình dạng chữ.',
      'Phân tích được mối quan hệ hai chiều giữa tổng hợp (quang hợp) và phân giải (hô hấp tế bào).',
      'Giải thích được vì sao hô hấp tế bào diễn ra cả ngày lẫn đêm ở mọi tế bào sống.',
    ],
    summaryPoints: [
      {
        heading: 'Khái niệm hô hấp tế bào',
        detail:
          'Là quá trình tế bào phân giải chất hữu cơ (chủ yếu là glucose) với sự tham gia của oxygen để tạo ra năng lượng cung cấp cho các hoạt động sống, đồng thời thải ra khí CO₂ và nước.',
      },
      {
        heading: 'Nơi diễn ra',
        detail:
          'Diễn ra liên tục cả ngày lẫn đêm trong bào quan ti thể của mọi tế bào sống (cả thực vật, động vật và con người).',
      },
      {
        heading: 'Chuyển hóa năng lượng',
        detail:
          'Hóa năng tích lũy trong phân tử glucose được giải phóng thành dạng năng lượng dễ sử dụng (ATP) và một phần tỏa ra dưới dạng nhiệt năng.',
      },
      {
        heading: 'Mối quan hệ với quang hợp',
        detail:
          'Quang hợp và hô hấp tế bào là hai quá trình ngược chiều nhưng bổ trợ cho nhau: sản phẩm của quang hợp (glucose, O₂) là nguyên liệu của hô hấp và ngược lại.',
      },
    ],
    processDiagram: {
      title: 'Phương trình tổng quát của hô hấp tế bào tại ti thể',
      steps: [
        { label: 'Nguyên liệu', detail: 'Glucose (chất hữu cơ) + Oxygen (O₂)', tone: 'sky' },
        { label: 'Phân giải tại ti thể', detail: 'Diễn ra liên tục cả ngày & đêm', tone: 'amber' },
        { label: 'Sản phẩm & Năng lượng', detail: 'Carbon dioxide (CO₂) + Nước + Năng lượng (ATP, nhiệt)', tone: 'emerald' },
      ],
    },
    images: [
      {
        id: 'img-25-1',
        title: 'Sơ đồ hô hấp tế bào trong ti thể và chu trình gắn kết với quang hợp',
        caption:
          'Ti thể ví như “nhà máy năng lượng” phân giải glucose nhờ O₂ để giải phóng năng lượng, CO₂ và nước.',
        diagramKey: 'cellular-respiration',
      },
    ],
    experimentModel: {
      title: 'Mô hình so sánh: Sự tương phản và bổ trợ giữa Quang hợp và Hô hấp tế bào',
      preparation: [
        'Bảng thẻ 2 màu: Thẻ xanh (Quang hợp) và Thẻ cam (Hô hấp tế bào).',
        'Các thẻ chất: Glucose, O₂, CO₂, Nước, Ánh sáng, Năng lượng (ATP + Nhiệt).',
      ],
      steps: [
        'Bước 1: Xếp phương trình Quang hợp diễn ra tại Lục lạp vào ban ngày.',
        'Bước 2: Đảo chiều mũi tên để xây dựng phương trình Hô hấp tế bào diễn ra tại Ti thể cả ngày lẫn đêm.',
        'Bước 3: Đối chiếu nguyên liệu và sản phẩm giữa hai quá trình để thấy vòng tuần hoàn vật chất khép kín.',
      ],
      phenomenon:
        'Sản phẩm đầu ra của Quang hợp (Glucose + O₂) trùng khớp hoàn toàn với nguyên liệu đầu vào của Hô hấp tế bào.',
      conclusion:
        'Quang hợp tích lũy năng lượng và tạo chất hữu cơ; hô hấp tế bào phân giải chất hữu cơ để giải phóng năng lượng nuôi sống tế bào.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Quá trình hô hấp tế bào ở sinh vật nhân thực diễn ra chủ yếu tại bào quan nào?',
        options: ['Lục lạp', 'Ti thể', 'Thành tế bào', 'Không bào'],
        correctAnswer: 1,
        explanation: 'Ti thể là bào quan chuyên trách phân giải chất hữu cơ để tạo năng lượng cho tế bào.',
      },
      {
        level: 'Nhận biết',
        question: 'Sản phẩm tạo thành của quá trình hô hấp tế bào là gì?',
        options: [
          'Glucose và Oxygen',
          'Tinh bột và Carbon dioxide',
          'Carbon dioxide, nước và năng lượng',
          'Chỉ có khí Oxygen và nhiệt năng',
        ],
        correctAnswer: 2,
        explanation: 'Hô hấp tế bào phân giải glucose với O₂ tạo ra khí CO₂, nước và giải phóng năng lượng.',
      },
      {
        level: 'Thông hiểu',
        question: 'Phát biểu nào sau đây ĐÚNG về thời điểm diễn ra hô hấp tế bào ở cây xanh?',
        options: [
          'Chỉ diễn ra vào ban đêm khi không có ánh sáng',
          'Chỉ diễn ra vào ban ngày cùng lúc với quang hợp',
          'Diễn ra liên tục cả ngày lẫn đêm ở mọi tế bào sống',
          'Chỉ diễn ra khi cây ra hoa kết quả',
        ],
        correctAnswer: 2,
        explanation: 'Tế bào sống luôn cần năng lượng cho mọi hoạt động sống nên hô hấp diễn ra suốt 24/24 giờ.',
      },
      {
        level: 'Thông hiểu',
        question: 'Mối quan hệ giữa quang hợp và hô hấp tế bào được mô tả chính xác nhất là gì?',
        options: [
          'Hoàn toàn độc lập, không liên quan đến nhau',
          'Sản phẩm của quá trình này là nguyên liệu của quá trình kia',
          'Cả hai đều chỉ xảy ra ở tế bào động vật',
          'Cả hai đều hấp thụ khí oxygen từ môi trường',
        ],
        correctAnswer: 1,
        explanation: 'Quang hợp tạo glucose và O₂ cho hô hấp; hô hấp tạo CO₂ và nước cho quang hợp.',
      },
      {
        level: 'Vận dụng',
        question: 'Vì sao không nên để quá nhiều chậu cây xanh trong phòng ngủ đóng kín cửa vào ban đêm?',
        options: [
          'Vì ban đêm cây quang hợp quá mạnh tạo nhiều O₂',
          'Vì ban đêm cây không quang hợp nhưng vẫn hô hấp hút O₂ và thải CO₂, dễ gây ngạt khí',
          'Vì ban đêm cây hút toàn bộ khí CO₂ trong phòng',
          'Vì cây xanh tỏa ra ánh sáng gây khó ngủ',
        ],
        correctAnswer: 1,
        explanation: 'Trong bóng tối, cây ngừng quang hợp nhưng vẫn hô hấp tế bào lấy O₂ và thải CO₂ vào phòng kín.',
      },
    ],
  },
  {
    id: 'ch7-bai-26',
    lessonNumber: 26,
    title: 'Bài 26: Một số yếu tố ảnh hưởng đến hô hấp tế bào',
    shortTopic: 'Yếu tố hô hấp',
    category: 'Hô hấp',
    durationMinutes: 15,
    youtubeId: 'ujQOWCxL6Ok',
    youtubeNote: 'Video tham khảo KHTN 7 KNTT (giáo viên có thể cập nhật link Bài 26 trong TeacherDashboard).',
    objectives: [
      'Nêu được 4 yếu tố chính ảnh hưởng đến hô hấp tế bào: nhiệt độ, độ ẩm (nước), nồng độ O₂ và nồng độ CO₂.',
      'Vận dụng giải thích các biện pháp bảo quản lương thực, thực phẩm (phơi khô, bảo quản lạnh, hút chân không).',
      'Nêu được biện pháp giữ gìn sức khỏe hô hấp cho bản thân.',
    ],
    summaryPoints: [
      {
        heading: 'Nhiệt độ',
        detail:
          'Nhiệt độ thích hợp cho hô hấp tế bào khoảng 30°C – 35°C. Nhiệt độ thấp làm giảm cường độ hô hấp (ứng dụng bảo quản rau quả trong tủ lạnh).',
      },
      {
        heading: 'Hàm lượng nước (độ ẩm)',
        detail:
          'Nước là môi trường cho các phản ứng hô hấp. Hạt phơi khô có độ ẩm thấp nên hô hấp giảm xuống mức tối thiểu, giúp bảo quản lâu mà không bị nảy mầm hay mốc.',
      },
      {
        heading: 'Nồng độ Oxygen (O₂)',
        detail:
          'O₂ là nguyên liệu của hô hấp tế bào. Nếu nồng độ O₂ giảm xuống dưới 5%, cường độ hô hấp giảm mạnh.',
      },
      {
        heading: 'Nồng độ Carbon dioxide (CO₂)',
        detail:
          'Khi nồng độ CO₂ trong môi trường tăng cao (trên 40%), hô hấp tế bào bị ức chế. Bơm khí CO₂ hoặc hút chân không giúp giữ nông sản tươi lâu hơn.',
      },
    ],
    processDiagram: {
      title: 'Ứng dụng kiểm soát hô hấp trong bảo quản nông sản',
      steps: [
        { label: 'Bảo quản khô', detail: 'Phơi/sấy hạt lúa, đậu → Giảm độ ẩm', tone: 'amber' },
        { label: 'Bảo quản lạnh', detail: 'Kho lạnh, tủ mát → Hạ nhiệt độ làm chậm hô hấp', tone: 'sky' },
        { label: 'Kiểm soát khí quyển', detail: 'Hút chân không / tăng CO₂ → Hạn chế tiêu hao dinh dưỡng', tone: 'emerald' },
      ],
    },
    images: [
      {
        id: 'img-26-1',
        title: 'Các yếu tố ảnh hưởng đến hô hấp tế bào và 3 cách bảo quản nông sản',
        caption:
          'Giảm độ ẩm, hạ nhiệt độ hoặc giảm nồng độ O₂ giúp làm chậm quá trình hô hấp, giữ nông sản tươi lâu.',
        diagramKey: 'respiration-storage',
      },
    ],
    experimentModel: {
      title: 'Mô hình đối chứng: So sánh tốc độ bảo quản hạt đậu khô và hạt đậu ẩm',
      preparation: [
        '2 lọ thủy tinh sạch có nắp đậy: Lọ 1 chứa 50g hạt đậu xanh phơi khô; Lọ 2 chứa 50g hạt đậu xanh đã ngâm ẩm.',
        'Nhãn dán ghi ngày bắt đầu và nhiệt kế nhỏ.',
      ],
      steps: [
        'Bước 1: Cho hạt đậu khô vào Lọ 1 và hạt đậu ẩm vào Lọ 2, đặt cả hai ở nhiệt độ phòng.',
        'Bước 2: Quan sát sự thay đổi của hạt, mùi và độ ẩm thành lọ sau 3 ngày.',
        'Bước 3: Đưa tay cảm nhận nhiệt độ thành ngoài của hai lọ.',
      ],
      phenomenon:
        'Lọ 1 (hạt khô) vẫn nguyên vẹn, không nảy mầm, thành lọ khô ráo. Lọ 2 (hạt ẩm) nảy mầm nhanh, có hơi nước đọng, ấm lên và dễ xuất hiện nấm mốc nếu đậy kín lâu.',
      conclusion:
        'Độ ẩm cao kích thích hô hấp tế bào mạnh mẽ; phơi khô hạt làm giảm hàm lượng nước giúp ức chế hô hấp để bảo quản dài ngày.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Biện pháp nào sau đây KHÔNG dùng để làm giảm cường độ hô hấp khi bảo quản nông sản?',
        options: [
          'Phơi khô thóc, ngô, đậu trước khi cất vào kho',
          'Bảo quản rau củ trong ngăn mát tủ lạnh',
          'Tưới thêm nước ấm lên hạt giống đang cất giữ',
          'Đóng gói hút chân không thực phẩm khô',
        ],
        correctAnswer: 2,
        explanation: 'Tưới nước ấm làm tăng độ ẩm và nhiệt độ, kích thích hạt hô hấp mạnh và nhanh hỏng.',
      },
      {
        level: 'Thông hiểu',
        question: 'Vì sao rau xanh bảo quản trong ngăn mát tủ lạnh (khoảng 4°C) giữ được độ tươi lâu hơn để ngoài trời nắng?',
        options: [
          'Vì trong tủ lạnh rau quang hợp mạnh hơn',
          'Vì nhiệt độ thấp làm giảm cường độ hô hấp tế bào, hạn chế tiêu hao chất hữu cơ',
          'Vì trong tủ lạnh không có khí oxygen',
          'Vì nước trong rau đóng băng hoàn toàn ở 4°C',
        ],
        correctAnswer: 1,
        explanation: 'Nhiệt độ mát ức chế hoạt động của enzyme hô hấp nên rau ít bị héo và giữ dinh dưỡng lâu hơn.',
      },
      {
        level: 'Thông hiểu',
        question: 'Tại sao nông dân thường xới đất tơi xốp quanh gốc cây trồng sau những trận mưa lớn?',
        options: [
          'Để đất giữ càng ít không khí càng tốt',
          'Để đất thoáng khí, cung cấp đủ oxygen cho rễ cây hô hấp',
          'Để làm giảm nhiệt độ của rễ xuống 0°C',
          'Để rễ cây quang hợp dưới lòng đất',
        ],
        correctAnswer: 1,
        explanation: 'Rễ cây cần oxygen trong kẽ đất để hô hấp tế bào; đất bí ngập úng dễ làm rễ bị ngạt và thối.',
      },
      {
        level: 'Vận dụng',
        question: 'Vì sao không nên để rau tươi vào ngăn đá tủ lạnh (-18°C) để bảo quản?',
        options: [
          'Vì ngăn đá làm rau hô hấp nhanh hơn',
          'Vì nước trong tế bào đóng băng làm vỡ màng tế bào, khi rã đông rau bị dập nát',
          'Vì ngăn đá có quá nhiều ánh sáng',
          'Vì ngăn đá thiếu khí carbon dioxide',
        ],
        correctAnswer: 1,
        explanation: 'Ở nhiệt độ âm sâu, tinh thể nước đá phá vỡ cấu trúc tế bào thực vật khiến rau hư hỏng khi rã đông.',
      },
      {
        level: 'Vận dụng',
        question: 'Việc đóng gói hạt điều hoặc cà phê rang trong túi hút chân không dựa trên cơ sở khoa học nào?',
        options: [
          'Loại bỏ phần lớn khí oxygen giúp giảm hô hấp và hạn chế quá trình oxy hóa',
          'Tăng lượng hơi nước bên trong túi',
          'Tăng nhiệt độ bên trong gói hạt',
          'Bổ sung thêm ánh sáng cho hạt',
        ],
        correctAnswer: 0,
        explanation: 'Giảm nồng độ O₂ giúp ức chế hô hấp tế bào và ngăn vi sinh vật hiếu khí phát triển.',
      },
    ],
  },
  {
    id: 'ch7-bai-27',
    lessonNumber: 27,
    title: 'Bài 27: Thực hành: Hô hấp ở thực vật',
    shortTopic: 'Thực hành hô hấp',
    category: 'Thực hành',
    durationMinutes: 20,
    youtubeId: 'gaTTRn4FgQU',
    youtubeNote: 'Video hướng dẫn thực hành KHTN 7 KNTT (có thể thay đổi ID Bài 27 trong TeacherDashboard).',
    objectives: [
      'Thiết kế và tiến hành được thí nghiệm chứng minh hạt nảy mầm thải ra khí CO₂ (làm đục nước vôi trong).',
      'Chứng minh được hạt nảy mầm hấp thụ khí O₂ và tỏa nhiệt trong quá trình hô hấp.',
      'Giải thích được vai trò của lô đối chứng (hạt luộc chín) trong thí nghiệm khoa học.',
    ],
    summaryPoints: [
      {
        heading: 'Đối tượng thí nghiệm lý tưởng',
        detail:
          'Sử dụng hạt đậu xanh hoặc hạt thóc mới nhú mầm vì hạt đang nảy mầm có tốc độ hô hấp rất mạnh mà chưa có lá xanh quang hợp làm sai lệch kết quả.',
      },
      {
        heading: 'Dấu hiệu thải khí Carbon dioxide (CO₂)',
        detail:
          'Khí CO₂ từ bình chứa hạt nảy mầm khi tiếp xúc với cốc nước vôi trong (Ca(OH)₂) sẽ tạo lớp váng trắng đục trên bề mặt.',
      },
      {
        heading: 'Dấu hiệu hấp thụ Oxygen & tỏa nhiệt',
        detail:
          'Đưa que đóm đang cháy vào bình chứa hạt nảy mầm đậy kín sau 2 giờ, que đóm tắt ngay do O₂ đã bị tiêu thụ; nhiệt kế cắm trong hạt cho thấy nhiệt độ tăng lên.',
      },
      {
        heading: 'Ý nghĩa của bình đối chứng (hạt luộc chín)',
        detail:
          'Hạt đã luộc chín bị chết tế bào nên không hô hấp, giúp khẳng định chắc chắn khí CO₂ sinh ra là do sự sống của hạt nảy mầm.',
      },
    ],
    processDiagram: {
      title: 'Sơ đồ thí nghiệm hạt nảy mầm thải CO₂ làm đục nước vôi trong',
      steps: [
        { label: 'Bình A: Hạt nảy mầm', detail: 'Hô hấp mạnh → Thải nhiều khí CO₂', tone: 'emerald' },
        { label: 'Cốc nước vôi trong', detail: 'CO₂ + Ca(OH)₂ → Xuất hiện váng trắng đục', tone: 'sky' },
        { label: 'Bình B: Hạt luộc chín', detail: 'Không hô hấp → Nước vôi vẫn trong suốt (đối chứng)', tone: 'amber' },
      ],
    },
    images: [
      {
        id: 'img-27-1',
        title: 'Mô hình thí nghiệm hạt nảy mầm thải khí CO₂ làm đục nước vôi trong',
        caption:
          'So sánh bình chứa hạt nảy mầm (nước vôi hóa đục trắng) với bình chứa hạt luộc chín (nước vôi giữ nguyên trong suốt).',
        diagramKey: 'experiment-limewater-co2',
      },
    ],
    experimentModel: {
      title: 'Thí nghiệm: Chứng minh hô hấp ở hạt nảy mầm thải ra khí CO₂',
      preparation: [
        '200g hạt đậu xanh ngâm nước ấm cho nhú mầm (chia 2 phần: 100g sống và 100g đem luộc chín để nguội).',
        '2 chuông thủy tinh kín (hoặc 2 bình thủy tinh miệng rộng có nắp đậy kín).',
        '2 cốc nhỏ đựng nước vôi trong mới pha và bông gòn ẩm.',
      ],
      steps: [
        'Bước 1: Đặt đĩa chứa 100g hạt đậu nảy mầm cùng 1 cốc nước vôi trong vào Bình A, đậy kín nắp.',
        'Bước 2: Đặt đĩa chứa 100g hạt đậu đã luộc chín cùng 1 cốc nước vôi trong vào Bình B (đối chứng), đậy kín nắp.',
        'Bước 3: Để cả hai bình ở nơi thoáng mát, tránh nắng trực tiếp trong khoảng 2 – 3 giờ.',
        'Bước 4: Quan sát bề mặt nước vôi trong ở cả hai cốc.',
      ],
      phenomenon:
        'Trên mặt cốc nước vôi trong ở Bình A (hạt nảy mầm) xuất hiện lớp váng trắng đục rõ rệt. Ở Bình B (hạt luộc chín), nước vôi vẫn trong suốt.',
      conclusion:
        'Trong quá trình hô hấp, hạt đang nảy mầm đã thải ra khí carbon dioxide (CO₂) phản ứng làm đục nước vôi trong.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Thuốc thử nào dùng để nhận biết khí carbon dioxide (CO₂) sinh ra trong thí nghiệm hô hấp ở hạt nảy mầm?',
        options: ['Dung dịch iodine', 'Nước vôi trong', 'Cồn 90°', 'Nước đường'],
        correctAnswer: 1,
        explanation: 'Khí CO₂ tác dụng với nước vôi trong tạo kết tủa calcium carbonate màu trắng đục.',
      },
      {
        level: 'Thông hiểu',
        question: 'Vì sao trong thí nghiệm chứng minh hô hấp ở thực vật người ta thường chọn hạt đang nảy mầm thay vì cành cây nhiều lá xanh?',
        options: [
          'Vì hạt nảy mầm hô hấp rất mạnh và chưa có diệp lục quang hợp hấp thụ lại CO₂',
          'Vì lá xanh không thực hiện quá trình hô hấp',
          'Vì hạt nảy mầm không cần khí oxygen',
          'Vì hạt nảy mầm rẻ hơn lá cây',
        ],
        correctAnswer: 0,
        explanation: 'Hạt nảy mầm có cường độ hô hấp cực mạnh và không quang hợp nên hiện tượng thải CO₂ rất rõ ràng.',
      },
      {
        level: 'Thông hiểu',
        question: 'Mục đích đặt thêm Bình B chứa hạt đã luộc chín trong thí nghiệm là gì?',
        options: [
          'Để làm tăng nhiệt độ cho Bình A',
          'Làm mẫu đối chứng, chứng tỏ khí CO₂ chỉ sinh ra từ tế bào sống đang hô hấp',
          'Để cung cấp thức ăn cho Bình A',
          'Để kiểm tra độ kín của cốc nước vôi',
        ],
        correctAnswer: 1,
        explanation: 'Hạt luộc chín đã chết tế bào nên không hô hấp; mẫu đối chứng giúp kết luận thí nghiệm thuyết phục hơn.',
      },
      {
        level: 'Thông hiểu',
        question: 'Khi đưa que đóm đang cháy vào bình thủy tinh chứa hạt nảy mầm đã đậy kín 2 giờ, que đóm bị tắt ngay. Điều này chứng tỏ điều gì?',
        options: [
          'Hạt nảy mầm đã thải ra rất nhiều khí oxygen',
          'Hạt nảy mầm đã hấp thụ phần lớn khí oxygen trong bình để hô hấp',
          'Bình chứa nhiều hơi nước làm ướt que đóm',
          'Hạt nảy mầm tỏa ra khí làm lạnh bình',
        ],
        correctAnswer: 1,
        explanation: 'Quá trình hô hấp của hạt đã tiêu thụ hết O₂ và tăng lượng CO₂ trong bình kín khiến ngọn lửa tắt ngay.',
      },
      {
        level: 'Vận dụng',
        question: 'Nếu cắm nhiệt kế vào bình giữ nhiệt chứa đầy hạt thóc đang nảy mầm, sau vài giờ nhiệt độ sẽ thay đổi thế nào?',
        options: [
          'Giảm xuống thấp hơn nhiệt độ phòng',
          'Giữ nguyên không đổi',
          'Tăng lên cao hơn nhiệt độ phòng do hô hấp tỏa nhiệt',
          'Tăng rồi giảm ngay về 0°C',
        ],
        correctAnswer: 2,
        explanation: 'Hô hấp tế bào phân giải chất hữu cơ giải phóng một phần năng lượng dưới dạng nhiệt năng làm ấm khối hạt.',
      },
    ],
  },
];
