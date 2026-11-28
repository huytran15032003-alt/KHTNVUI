/**
 * Chương VII (KHTN 7 - Kết nối tri thức với cuộc sống)
 * Phần 2: 5 bài học cuối (Bài 28 -> Bài 32)
 */

export const chapter7Part2 = [
  {
    id: 'ch7-bai-28',
    lessonNumber: 28,
    title: 'Bài 28: Trao đổi khí ở sinh vật',
    shortTopic: 'Trao đổi khí',
    category: 'Trao đổi khí & Nước',
    durationMinutes: 18,
    youtubeId: '1W282JXX4Kc',
    youtubeNote: 'Video KHTN 7 KNTT Bài 28 (Thầy Liêm - có thể đổi ID trong TeacherDashboard).',
    objectives: [
      'Nêu được khái niệm trao đổi khí và cơ chế khuếch tán khí giữa cơ thể sinh vật với môi trường.',
      'Mô tả được cấu tạo khí khổng và cơ chế đóng mở khí khổng ở thực vật.',
      'Phân biệt được 4 cơ quan trao đổi khí chủ yếu ở động vật: da, hệ thống ống khí, mang và phổi.',
    ],
    summaryPoints: [
      {
        heading: 'Cơ chế khuếch tán khí',
        detail:
          'Các phân tử khí (O₂, CO₂) luôn di chuyển từ nơi có nồng độ cao sang nơi có nồng độ thấp qua bề mặt trao đổi khí mỏng và ẩm ướt.',
      },
      {
        heading: 'Trao đổi khí ở thực vật qua khí khổng',
        detail:
          'Mỗi khí khổng gồm 2 tế bào hình hạt đậu có thành trong dày, thành ngoài mỏng. Khi tế bào no nước, khí khổng mở cho khí CO₂, O₂ và hơi nước đi qua; khi thiếu nước, khí khổng khép lại.',
      },
      {
        heading: '4 hình thức trao đổi khí ở động vật',
        detail:
          'Qua da (giun đất, ếch); qua hệ thống ống khí (côn trùng như châu chấu); qua mang (cá, tôm, cua); qua phổi (chim, thú và con người).',
      },
      {
        heading: 'Đường đi của khí ở người',
        detail:
          'Không khí đi theo đường dẫn khí: Khoang mũi → Hầu → Thanh quản → Khí quản → Phế quản → Phế nang trong phổi, nơi O₂ vào máu và CO₂ thải ra ngoài.',
      },
    ],
    processDiagram: {
      title: 'Cơ quan trao đổi khí tiêu biểu ở sinh vật',
      steps: [
        { label: 'Thực vật', detail: 'Khí khổng trên biểu bì lá (mở khi no nước)', tone: 'emerald' },
        { label: 'Động vật dưới nước & côn trùng', detail: 'Mang (cá, tôm) · Hệ ống khí (châu chấu) · Da ẩm (giun đất)', tone: 'sky' },
        { label: 'Động vật trên cạn bậc cao', detail: 'Phổi giàu phế nang & mao mạch (chim, thú, người)', tone: 'amber' },
      ],
    },
    images: [
      {
        id: 'img-28-1',
        title: 'Cấu tạo khí khổng ở lá và 4 cơ quan trao đổi khí ở động vật',
        caption:
          'Khí khổng đóng mở linh hoạt ở lá cây; động vật tiến hóa các cơ quan trao đổi khí thích nghi với môi trường nước và cạn.',
        diagramKey: 'gas-exchange-organs',
      },
    ],
    experimentModel: {
      title: 'Mô hình quan sát: Cấu tạo khí khổng ở mặt dưới lá cây dưới kính hiển vi',
      preparation: [
        'Một chiếc lá thài lài tía (hoặc lá hành tươi).',
        'Kim mũi mác, nhíp nhỏ, lam kính, lamen, nước cất và kính hiển vi.',
      ],
      steps: [
        'Bước 1: Bẻ gập nhẹ lá thài lài tía và dùng nhíp bóc một mảnh biểu bì thật mỏng ở mặt dưới lá.',
        'Bước 2: Đặt mảnh biểu bì lên giọt nước trên lam kính, đậy lamen cẩn thận.',
        'Bước 3: Đưa lên kính hiển vi, quan sát ở vật kính 10x rồi phóng đại 40x để tìm cặp tế bào hình hạt đậu.',
      ],
      phenomenon:
        'Giữa các tế bào biểu bì trong suốt xuất hiện rất nhiều khí khổng gồm 2 tế bào hình hạt đậu úp vào nhau, có chứa hạt lục lạp màu xanh và khe hở ở giữa.',
      conclusion:
        'Mặt dưới lá tập trung nhiều khí khổng giúp thực vật trao đổi khí O₂, CO₂ và thoát hơi nước hiệu quả mà vẫn hạn chế mất nước quá mức do nắng gắt.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Cơ quan trao đổi khí chủ yếu của cá và tôm sống dưới nước là gì?',
        options: ['Phổi', 'Hệ thống ống khí', 'Mang', 'Khí khổng'],
        correctAnswer: 2,
        explanation: 'Cá và tôm trao đổi khí oxygen hòa tan trong nước nhờ các cung mang giàu mao mạch máu.',
      },
      {
        level: 'Nhận biết',
        question: 'Châu chấu và các loài côn trùng thực hiện trao đổi khí nhờ cơ quan nào?',
        options: ['Hệ thống ống khí', 'Mang cá', 'Phổi có phế nang', 'Khí khổng'],
        correctAnswer: 0,
        explanation: 'Côn trùng có hệ thống ống khí phân nhánh nhỏ dẫn khí trực tiếp tới từng tế bào qua các lỗ thở ở bụng.',
      },
      {
        level: 'Thông hiểu',
        question: 'Khí khổng trên lá cây mở rộng nhất trong điều kiện nào sau đây?',
        options: [
          'Khi tế bào khí khổng mất hết nước',
          'Khi tế bào khí khổng trương no nước',
          'Khi lá đã rụng khô hoàn toàn',
          'Khi phủ kín sáp nến lên hai mặt lá',
        ],
        correctAnswer: 1,
        explanation: 'Khi no nước, thành ngoài mỏng căng ra kéo theo thành trong cong lại làm khe khí khổng mở rộng.',
      },
      {
        level: 'Thông hiểu',
        question: 'Ở người, sự trao đổi khí O₂ và CO₂ trực tiếp giữa không khí với máu diễn ra tại bộ phận nào?',
        options: ['Khoang mũi', 'Khí quản', 'Các phế nang ở phổi', 'Thanh quản'],
        correctAnswer: 2,
        explanation: 'Phế nang có thành rất mỏng và mạng lưới mao mạch dày đặc giúp khí O₂ và CO₂ khuếch tán nhanh.',
      },
      {
        level: 'Vận dụng',
        question: 'Vì sao khi bắt giun đất lên mặt đường nhựa khô nóng một thời gian ngắn, giun đất sẽ bị chết?',
        options: [
          'Vì giun đất chỉ sống được trong nước sâu',
          'Vì giun đất trao đổi khí qua da ẩm; da bị khô làm khí O₂ không khuếch tán được vào máu',
          'Vì giun đất không có miệng để thở',
          'Vì ánh nắng làm giun đất ngừng di chuyển',
        ],
        correctAnswer: 1,
        explanation: 'Da giun đất phải luôn ẩm ướt để hòa tan O₂ khuếch tán vào mao mạch dưới da.',
      },
    ],
  },
  {
    id: 'ch7-bai-29',
    lessonNumber: 29,
    title: 'Bài 29: Vai trò của nước và chất dinh dưỡng đối với sinh vật',
    shortTopic: 'Nước & Dinh dưỡng',
    category: 'Trao đổi khí & Nước',
    durationMinutes: 15,
    youtubeId: 'St8xV_zgAxQ',
    youtubeNote: 'Video KHTN 7 KNTT Bài 29 (Thầy Quang - có thể đổi ID trong TeacherDashboard).',
    objectives: [
      'Nêu được thành phần hóa học, cấu trúc phân cực của nước và vai trò của nước đối với cơ thể sống.',
      'Trình bày được vai trò của 4 nhóm chất dinh dưỡng chính ở người và các chất khoáng thiết yếu ở cây.',
      'Biết cách uống đủ nước và xây dựng khẩu phần ăn cân đối cho lứa tuổi học sinh lớp 7.',
    ],
    summaryPoints: [
      {
        heading: 'Cấu tạo & tính chất của nước',
        detail:
          'Phân tử nước (H₂O) gồm 1 nguyên tử Oxygen liên kết với 2 nguyên tử Hydrogen, có tính phân cực nên là dung môi hòa tan tuyệt vời cho nhiều chất.',
      },
      {
        heading: 'Vai trò của nước đối với sinh vật',
        detail:
          'Chiếm 70% – 90% khối lượng cơ thể; là thành phần cấu tạo tế bào, môi trường hòa tan và vận chuyển chất, nguyên liệu quang hợp và giúp điều hòa thân nhiệt.',
      },
      {
        heading: 'Vai trò của chất dinh dưỡng ở động vật & người',
        detail:
          'Gồm Carbohydrate (cung cấp năng lượng chính), Protein (xây dựng tế bào, cơ bắp), Lipid (dự trữ năng lượng, chống lạnh), Vitamin & Chất khoáng (tăng sức đề kháng, chắc xương).',
      },
      {
        heading: 'Chất khoáng ở thực vật',
        detail:
          'Cây cần đạm (N) giúp phát triển thân lá, lân (P) giúp phát triển rễ và ra hoa, kali (K) giúp chắc hạt và tăng sức chống chịu.',
      },
    ],
    processDiagram: {
      title: 'Cân bằng Nước & 4 nhóm dưỡng chất thiết yếu',
      steps: [
        { label: 'Nước (H₂O)', detail: '70% cơ thể · Dung môi, vận chuyển & điều hòa nhiệt', tone: 'sky' },
        { label: 'Sinh năng lượng', detail: 'Tinh bột (Carbohydrate) & Chất béo (Lipid)', tone: 'amber' },
        { label: 'Xây dựng & Bảo vệ', detail: 'Chất đạm (Protein), Vitamin & Muối khoáng', tone: 'emerald' },
      ],
    },
    images: [
      {
        id: 'img-29-1',
        title: 'Phân tử nước phân cực (H₂O) và tháp vai trò nước – dinh dưỡng',
        caption:
          'Tính phân cực giúp phân tử nước hòa tan muối khoáng và chất dinh dưỡng để vận chuyển khắp cơ thể.',
        diagramKey: 'water-nutrients-role',
      },
    ],
    experimentModel: {
      title: 'Hoạt động thực tế: Kiểm tra tính dung môi của nước và tính nhu cầu nước hằng ngày',
      preparation: [
        '2 cốc nước ấm, 1 thìa muối ăn (chất khoáng), 1 thìa dầu ăn, đũa khuấy.',
        'Sổ tay ghi cân nặng bản thân để ước tính lượng nước cần uống mỗi ngày (~40 ml/kg cân nặng).',
      ],
      steps: [
        'Bước 1: Cho muối ăn vào Cốc 1, dầu ăn vào Cốc 2 rồi khuấy đều trong 30 giây.',
        'Bước 2: Quan sát khả năng hòa tan của từng chất trong nước.',
        'Bước 3: Tính lượng nước khuyến nghị mỗi ngày cho học sinh nặng 45kg (45 × 40 ml = 1.800 ml ≈ 1,8 lít).',
      ],
      phenomenon:
        'Muối ăn tan hoàn toàn trong nước tạo dung dịch trong suốt; dầu ăn (lipid) không tan mà nổi thành lớp phía trên.',
      conclusion:
        'Nước là dung môi hòa tan hiệu quả các chất phân cực và muối khoáng, giúp vận chuyển dinh dưỡng trong máu và mạch dẫn của cây.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Công thức hóa học và tính chất quan trọng giúp nước hòa tan nhiều muối khoáng là gì?',
        options: [
          'CO₂, không phân cực',
          'H₂O, có tính phân cực',
          'O₂, ở thể khí',
          'NaCl, có vị mặn',
        ],
        correctAnswer: 1,
        explanation: 'Phân tử nước (H₂O) có đầu O mang điện tích âm nhẹ và 2 đầu H dương nhẹ nên dễ hòa tan các chất phân cực.',
      },
      {
        level: 'Nhận biết',
        question: 'Nhóm chất dinh dưỡng nào đóng vai trò chủ yếu trong việc xây dựng tế bào và phát triển cơ bắp ở lứa tuổi dậy thì?',
        options: ['Protein (chất đạm)', 'Chất xơ', 'Nước tinh khiết', 'Khí oxygen'],
        correctAnswer: 0,
        explanation: 'Protein cấu tạo nên hầu hết các bào quan, mô cơ và enzyme quan trọng trong cơ thể.',
      },
      {
        level: 'Thông hiểu',
        question: 'Khi cây trồng bị thiếu nguyên tố khoáng nào thì lá thường chuyển màu vàng và cây còi cọc, chậm ra lá mới?',
        options: ['Thiếu Nitrogen (đạm)', 'Thừa khí oxygen', 'Thừa ánh sáng mặt trời', 'Thiếu chất béo'],
        correctAnswer: 0,
        explanation: 'Nitrogen (N) là thành phần cấu tạo diệp lục và protein; thiếu N làm lá vàng úa và cây kém phát triển.',
      },
      {
        level: 'Vận dụng',
        question: 'Một học sinh lớp 7 bị sốt cao và tiêu chảy cần được chăm sóc ngay bằng biện pháp nào trước tiên?',
        options: [
          'Hạn chế uống nước để đỡ đi vệ sinh',
          'Bù đủ nước và chất điện giải (dung dịch oresol) theo hướng dẫn',
          'Chỉ ăn thật nhiều đồ chiên rán nhiều dầu mỡ',
          'Tập chạy bộ để ra mồ hôi',
        ],
        correctAnswer: 1,
        explanation: 'Tiêu chảy và sốt làm cơ thể mất nước cùng muối khoáng rất nhanh, cần bù nước và điện giải kịp thời.',
      },
      {
        level: 'Vận dụng',
        question: 'Vì sao bữa ăn hằng ngày của học sinh THCS nên đa dạng thực phẩm thay vì chỉ ăn một món yêu thích?',
        options: [
          'Vì mỗi loại thực phẩm chỉ cung cấp thế mạnh về một số chất dinh dưỡng nhất định',
          'Vì ăn nhiều món giúp không cần uống nước',
          'Vì tinh bột có thể thay thế hoàn toàn vitamin và protein',
          'Để giảm hoàn toàn năng lượng nạp vào',
        ],
        correctAnswer: 0,
        explanation: 'Kết hợp đa dạng nhóm thực phẩm giúp cơ thể đủ năng lượng, protein, vitamin và khoáng chất để lớn khỏe.',
      },
    ],
  },
  {
    id: 'ch7-bai-30',
    lessonNumber: 30,
    title: 'Bài 30: Trao đổi nước và chất dinh dưỡng ở thực vật',
    shortTopic: 'Vận chuyển ở thực vật',
    category: 'Trao đổi khí & Nước',
    durationMinutes: 18,
    youtubeId: 'b4XSzki7c3A',
    youtubeNote: 'Video KHTN 7 KNTT Bài 30 (có thể thay đổi ID trong TeacherDashboard).',
    objectives: [
      'Mô tả được con đường hấp thụ nước và muối khoáng từ đất vào rễ qua tế bào lông hút.',
      'Phân biệt được cấu tạo và chiều vận chuyển của dòng mạch gỗ với dòng mạch rây trong thân cây.',
      'Trình bày được vai trò của quá trình thoát hơi nước ở lá và ứng dụng trong tưới tiêu, bón phân.',
    ],
    summaryPoints: [
      {
        heading: 'Hấp thụ nước & khoáng ở rễ',
        detail:
          'Rễ cây hút nước và muối khoáng hòa tan nhờ các tế bào lông hút: Đất → Lông hút → Biểu bì & vỏ rễ → Mạch gỗ của rễ.',
      },
      {
        heading: 'Dòng mạch gỗ (đi lên)',
        detail:
          'Vận chuyển nước và muối khoáng theo một chiều từ rễ lên thân và lá nhờ lực đẩy của rễ, lực liên kết giữa các phân tử nước và lực kéo của thoát hơi nước ở lá.',
      },
      {
        heading: 'Dòng mạch rây (đi xuống & phân phối)',
        detail:
          'Vận chuyển chất hữu cơ (đường) tổng hợp từ lá đi xuống nuôi thân, rễ, củ, quả và các cơ quan dự trữ.',
      },
      {
        heading: 'Vai trò của thoát hơi nước qua lá',
        detail:
          'Tạo động lực đầu trên kéo nước từ rễ lên đỉnh cây cao, hạ nhiệt độ bề mặt lá dưới nắng gắt và giúp khí khổng mở lấy CO₂ quang hợp.',
      },
    ],
    processDiagram: {
      title: 'Hai dòng vận chuyển song song trong thân cây',
      steps: [
        { label: 'Lông hút ở rễ', detail: 'Hấp thụ nước + muối khoáng từ đất', tone: 'sky' },
        { label: 'Mạch gỗ (Rễ → Thân → Lá)', detail: 'Dẫn nước & khoáng lên cao nhờ lực kéo thoát hơi nước', tone: 'emerald' },
        { label: 'Mạch rây (Lá → Thân, Rễ, Quả)', detail: 'Phân phối chất hữu cơ nuôi toàn bộ cây', tone: 'amber' },
      ],
    },
    images: [
      {
        id: 'img-30-1',
        title: 'Con đường hấp thụ nước ở rễ và hai dòng mạch gỗ – mạch rây',
        caption:
          'Mạch gỗ đưa nước và muối khoáng từ rễ lên lá; mạch rây đưa chất hữu cơ từ lá về thân, rễ và quả.',
        diagramKey: 'plant-xylem-phloem',
      },
    ],
    experimentModel: {
      title: 'Mô hình phân tích: Cấu tạo miền hút của rễ và hệ thống hai mạch dẫn',
      preparation: [
        'Cây cải con (hoặc giá đỗ) còn nguyên bộ rễ trắng mịn.',
        'Kính lúp cầm tay, đĩa đựng nước và sơ đồ cắt ngang thân cây.',
      ],
      steps: [
        'Bước 1: Rửa nhẹ đất bám quanh rễ cây non bằng nước sạch để không làm đứt đầu rễ.',
        'Bước 2: Dùng kính lúp quan sát vùng có rất nhiều sợi tơ trắng mịn gần chóp rễ (miền hút chứa tế bào lông hút).',
        'Bước 3: Đối chiếu với sơ đồ lát cắt thân để xác định vị trí mạch gỗ (phía trong) và mạch rây (phía ngoài).',
      ],
      phenomenon:
        'Gần chóp rễ có hàng nghìn tế bào lông hút mảnh li ti bám dày đặc giúp tăng diện tích tiếp xúc với đất lên hàng chục lần.',
      conclusion:
        'Hệ thống lông hút và hai dòng mạch gỗ – mạch rây đảm bảo cung cấp đầy đủ nước, khoáng và chất hữu cơ cho mọi bộ phận của cây.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Bộ phận nào của rễ cây trực tiếp thực hiện chức năng hút nước và muối khoáng từ đất?',
        options: ['Chóp rễ', 'Tế bào lông hút', 'Vỏ cây hóa gỗ', 'Khí khổng'],
        correctAnswer: 1,
        explanation: 'Tế bào lông hút có thành mỏng và không bào lớn giúp hấp thụ nước, muối khoáng hiệu quả.',
      },
      {
        level: 'Nhận biết',
        question: 'Dòng mạch gỗ trong thân cây vận chuyển những chất nào và theo chiều nào?',
        options: [
          'Chất hữu cơ từ lá xuống rễ',
          'Nước và muối khoáng từ rễ lên thân và lá',
          'Khí CO₂ từ rễ lên ngọn',
          'Tinh bột từ quả lên lá',
        ],
        correctAnswer: 1,
        explanation: 'Mạch gỗ vận chuyển dòng đi lên gồm nước và các ion khoáng hòa tan từ rễ lên lá.',
      },
      {
        level: 'Thông hiểu',
        question: 'Động lực đầu trên quan trọng nhất giúp kéo cột nước từ rễ lên tận ngọn các cây cổ thụ cao hàng chục mét là gì?',
        options: [
          'Sức gió thổi vào thân cây',
          'Lực hút do quá trình thoát hơi nước ở lá',
          'Trọng lực của Trái Đất',
          'Dòng mạch rây chảy ngược',
        ],
        correctAnswer: 1,
        explanation: 'Thoát hơi nước qua khí khổng ở lá tạo lực kéo mạnh hút liên tục cột nước trong mạch gỗ đi lên.',
      },
      {
        level: 'Thông hiểu',
        question: 'Dòng mạch rây có vai trò chính là gì đối với thực vật?',
        options: [
          'Hút nước mưa qua thân cây',
          'Vận chuyển chất hữu cơ tổng hợp từ lá đến các cơ quan khác như thân, rễ, hoa, quả',
          'Thải khí oxygen ra không khí',
          'Bảo vệ thân khỏi sâu bệnh',
        ],
        correctAnswer: 1,
        explanation: 'Mạch rây dẫn các sản phẩm quang hợp (đường glucose/sucrose) đi nuôi các cơ quan và dự trữ trong củ, quả.',
      },
      {
        level: 'Vận dụng',
        question: 'Vì sao khi đánh bầu chuyển cây lớn sang trồng ở nơi khác, người làm vườn thường cắt tỉa bớt cành lá?',
        options: [
          'Để cây đẹp hơn ngay lập tức',
          'Để giảm lượng hơi nước thoát qua lá khi bộ rễ vừa bị tổn thương chưa hút nước ổn định',
          'Để cây ngừng hô hấp tế bào',
          'Để thân cây mọc cao nhanh hơn trong 1 ngày',
        ],
        correctAnswer: 1,
        explanation: 'Cắt bớt lá giúp giảm thoát hơi nước, tránh tình trạng cây mất nước bị héo chết trong lúc rễ đang hồi phục.',
      },
    ],
  },
  {
    id: 'ch7-bai-31',
    lessonNumber: 31,
    title: 'Bài 31: Trao đổi nước và chất dinh dưỡng ở động vật',
    shortTopic: 'Tiêu hóa & Tuần hoàn',
    category: 'Trao đổi khí & Nước',
    durationMinutes: 18,
    youtubeId: 'KgmNzAv08BQ',
    youtubeNote: 'Video KHTN 7 KNTT Bài 31 (Thầy Quang - có thể đổi ID trong TeacherDashboard).',
    objectives: [
      'Trình bày được con đường thu nhận, tiêu hóa và hấp thụ thức ăn qua các cơ quan của ống tiêu hóa ở người.',
      'Mô tả được con đường vận chuyển nước, chất dinh dưỡng và khí trong hệ tuần hoàn máu.',
      'Giải thích được cơ chế điều hòa cân bằng nước và ý nghĩa của việc giữ vệ sinh an toàn thực phẩm.',
    ],
    summaryPoints: [
      {
        heading: 'Con đường tiêu hóa thức ăn ở người',
        detail:
          'Thức ăn đi qua ống tiêu hóa: Miệng → Thực quản → Dạ dày → Ruột non → Ruột già → Hậu môn, biến đổi thành chất dinh dưỡng đơn giản nhờ dịch tiêu hóa.',
      },
      {
        heading: 'Hấp thụ chất dinh dưỡng chủ yếu tại ruột non',
        detail:
          'Ruột non rất dài, mặt trong có nhiều nếp gấp và lông ruột giàu mao mạch máu giúp hấp thụ phần lớn chất dinh dưỡng và nước vào máu.',
      },
      {
        heading: 'Vận chuyển nhờ hệ tuần hoàn',
        detail:
          'Tim co bóp đẩy máu chảy qua hệ mạch (động mạch → mao mạch → tĩnh mạch) theo 2 vòng tuần hoàn (vòng nhỏ qua phổi, vòng lớn đi khắp cơ thể) để đưa O₂ và dinh dưỡng đến từng tế bào.',
      },
      {
        heading: 'Bài tiết & cân bằng nước',
        detail:
          'Nước và chất thải dư thừa được đào thải qua hệ bài tiết (nước tiểu ở thận), tuyến mồ hôi ở da và hơi thở để giữ cân bằng cơ thể.',
      },
    ],
    processDiagram: {
      title: 'Hành trình dinh dưỡng: Hệ tiêu hóa → Hệ tuần hoàn → Tế bào',
      steps: [
        { label: '1. Tiêu hóa thức ăn', detail: 'Miệng → Dạ dày → Ruột non biến đổi thức ăn thành chất đơn giản', tone: 'amber' },
        { label: '2. Hấp thụ vào máu', detail: 'Lông ruột non hấp thụ dinh dưỡng & nước vào mao mạch', tone: 'sky' },
        { label: '3. Tuần hoàn nuôi cơ thể', detail: 'Tim bơm máu mang dinh dưỡng + O₂ đến mọi tế bào; thải chất cặn qua thận', tone: 'emerald' },
      ],
    },
    images: [
      {
        id: 'img-31-1',
        title: 'Sơ đồ hệ tiêu hóa và hai vòng tuần hoàn máu ở người',
        caption:
          'Hệ tiêu hóa hấp thụ dinh dưỡng tại ruột non; hệ tuần hoàn với 2 vòng tuần hoàn đưa máu giàu O₂ và dinh dưỡng đi khắp cơ thể.',
        diagramKey: 'animal-digestion-circulation',
      },
    ],
    experimentModel: {
      title: 'Mô hình thực hành: Đo nhịp tim (bắt mạch cổ tay) trước và sau khi vận động nhẹ',
      preparation: [
        'Đồng hồ bấm giờ có kim giây và giấy ghi chép.',
        'Thực hiện theo cặp đôi học sinh ngồi thoải mái tại bàn học.',
      ],
      steps: [
        'Bước 1: Đặt nhẹ 2 đầu ngón trỏ và ngón giữa lên mặt trong cổ tay (phía ngón cái) để cảm nhận nhịp mạch đập.',
        'Bước 2: Đếm số nhịp mạch đập trong 1 phút khi đang ngồi nghỉ ngơi.',
        'Bước 3: Đứng lên ngồi xuống 20 lần rồi lập tức đo lại nhịp mạch trong 1 phút.',
      ],
      phenomenon:
        'Nhịp mạch lúc nghỉ thường ở khoảng 70 – 85 lần/phút; sau khi vận động nhịp mạch tăng lên rõ rệt (khoảng 100 – 120 lần/phút).',
      conclusion:
        'Khi cơ bắp hoạt động nhiều, tim đập nhanh hơn để tăng tốc độ tuần hoàn máu, kịp thời cung cấp thêm O₂ và chất dinh dưỡng cho tế bào.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Quá trình hấp thụ phần lớn chất dinh dưỡng vào máu ở người diễn ra tại cơ quan nào?',
        options: ['Thực quản', 'Dạ dày', 'Ruột non', 'Khí quản'],
        correctAnswer: 2,
        explanation: 'Ruột non có diện tích bề mặt hấp thụ cực lớn nhờ các nếp gấp và hệ thống lông ruột dày đặc.',
      },
      {
        level: 'Nhận biết',
        question: 'Trong hệ tuần hoàn người, cơ quan nào đóng vai trò như “chiếc bơm” đẩy máu lưu thông liên tục trong mạch?',
        options: ['Phổi', 'Tim', 'Gan', 'Thận'],
        correctAnswer: 1,
        explanation: 'Tim có thành cơ khỏe, co bóp nhịp nhàng tạo áp lực đẩy máu đi nuôi toàn bộ cơ thể.',
      },
      {
        level: 'Thông hiểu',
        question: 'Vai trò chính của vòng tuần hoàn nhỏ (vòng tuần hoàn phổi) ở người là gì?',
        options: [
          'Đưa máu giàu CO₂ lên phổi để thải CO₂ và nhận O₂ trở thành máu giàu O₂',
          'Đưa thức ăn từ miệng xuống dạ dày',
          'Lọc nước tiểu tại thận',
          'Chuyển nước ra tuyến mồ hôi',
        ],
        correctAnswer: 0,
        explanation: 'Vòng tuần hoàn nhỏ dẫn máu từ tâm thất phải lên phổi thực hiện trao đổi khí rồi đưa máu giàu O₂ về tâm nhĩ trái.',
      },
      {
        level: 'Thông hiểu',
        question: 'Cơ quan nào của ống tiêu hóa thực hiện hấp thụ lại phần nước còn dư và tạo phân thải ra ngoài?',
        options: ['Khoang miệng', 'Thực quản', 'Ruột già', 'Tuyến nước bọt'],
        correctAnswer: 2,
        explanation: 'Ruột già hấp thụ lại nước và một số muối khoáng trước khi đào thải chất bã ra ngoài.',
      },
      {
        level: 'Vận dụng',
        question: 'Thói quen nào sau đây giúp bảo vệ tốt cho cả hệ tiêu hóa và hệ tuần hoàn ở lứa tuổi học sinh?',
        options: [
          'Vừa ăn vừa chạy nhảy mạnh ngay sau bữa trưa',
          'Ăn chín uống sôi, nhai kỹ, uống đủ nước và tập thể dục đều đặn',
          'Thường xuyên nhịn ăn sáng và uống nước ngọt có gas thay nước lọc',
          'Ăn thật mặn và ít rau xanh',
        ],
        correctAnswer: 1,
        explanation: 'Ăn uống vệ sinh, nhai kỹ giúp dạ dày và ruột hoạt động nhẹ nhàng; vận động hợp lý giúp tim mạch khỏe mạnh.',
      },
    ],
  },
  {
    id: 'ch7-bai-32',
    lessonNumber: 32,
    title: 'Bài 32: Thực hành: Chứng minh thân vận chuyển nước và lá thoát hơi nước',
    shortTopic: 'Thực hành vận chuyển nước',
    category: 'Thực hành',
    durationMinutes: 25,
    youtubeId: 'z13rcdMQq-Y',
    youtubeNote: 'Video KHTN 7 KNTT Bài 32 (Bùi Loan KHTN - có thể thay đổi ID trong TeacherDashboard).',
    objectives: [
      'Tiến hành được thí nghiệm cắm cành hoa trắng vào nước pha màu thực phẩm để chứng minh thân vận chuyển nước theo mạch gỗ.',
      'Tiến hành được thí nghiệm dùng túi nilon trong trùm lá và giấy tẩm Cobalt chloride (CoCl₂) để chứng minh lá thoát hơi nước.',
      'Giải thích được vì sao mặt dưới lá thường thoát hơi nước nhanh hơn mặt trên lá.',
    ],
    summaryPoints: [
      {
        heading: 'Thí nghiệm 1: Thân vận chuyển nước',
        detail:
          'Cắm cành hoa trắng (hoa cúc trắng, hoa hồng trắng hoặc cần tây) vào cốc nước pha màu thực phẩm đỏ/xanh; sau 1–2 giờ cánh hoa đổi màu và lát cắt ngang thân hiện rõ chấm màu tại các bó mạch gỗ.',
      },
      {
        heading: 'Thí nghiệm 2A: Túi nilon trùm lá chứng minh thoát hơi nước',
        detail:
          'Trùm túi nilon trong suốt lên chậu cây còn nguyên lá (Lô A) và chậu cây đã ngắt hết lá (Lô B). Túi ở Lô A đọng nhiều giọt hơi nước li ti, chứng tỏ lá là cơ quan thoát hơi nước chính.',
      },
      {
        heading: 'Thí nghiệm 2B: Giấy tẩm Cobalt chloride (CoCl₂)',
        detail:
          'Giấy thấm tẩm dung dịch CoCl₂ sấy khô có màu xanh lam; khi gặp hơi nước chuyển sang màu hồng nhạt. Miếng giấy áp ở mặt dưới lá chuyển hồng nhanh hơn mặt trên.',
      },
      {
        heading: 'Kết luận khoa học',
        detail:
          'Thân vận chuyển nước lên lá và hoa qua mạch gỗ; lá thoát hơi nước chủ yếu qua khí khổng (tập trung nhiều ở mặt dưới lá).',
      },
    ],
    processDiagram: {
      title: 'Hai thí nghiệm trọng tâm của Bài 32',
      steps: [
        { label: 'TN 1: Hoa trắng + Nước màu', detail: 'Nước màu theo mạch gỗ lên thân → Cánh hoa trắng nhuộm màu', tone: 'amber' },
        { label: 'TN 2A: Túi nilon trùm lá', detail: 'Chậu còn lá có giọt nước đọng · Chậu ngắt lá khô ráo', tone: 'sky' },
        { label: 'TN 2B: Giấy CoCl₂ khô', detail: 'Xanh lam → Chuyển hồng nhanh hơn ở mặt dưới lá (nhiều khí khổng)', tone: 'emerald' },
      ],
    },
    images: [
      {
        id: 'img-32-1',
        title: 'Thí nghiệm 1: Cắm cành hoa trắng vào nước pha màu thực phẩm',
        caption:
          'Nước màu đi theo các ống mạch gỗ trong thân lên nhuộm màu cánh hoa trắng; lát cắt thân cho thấy bó mạch gỗ bắt màu rõ rệt.',
        diagramKey: 'experiment-colored-flower',
      },
      {
        id: 'img-32-2',
        title: 'Thí nghiệm 2: Túi nilon trùm lá & Giấy tẩm Cobalt chloride (CoCl₂)',
        caption:
          'Túi nilon đọng hơi nước ở chậu còn lá; giấy CoCl₂ khô (xanh lam) chuyển hồng nhanh ở mặt dưới lá do mật độ khí khổng lớn.',
        diagramKey: 'experiment-transpiration',
      },
    ],
    experimentModel: {
      title: 'Thí nghiệm 1: Chứng minh thân vận chuyển nước bằng cành hoa trắng và màu thực phẩm',
      preparation: [
        '2 cành hoa hồng trắng hoặc hoa cúc trắng tươi (cắt chéo gốc trong nước).',
        '2 cốc thủy tinh chứa nước sạch, phẩm màu thực phẩm đỏ hoặc xanh dương.',
        'Dao nhỏ (có giáo viên giám sát) và kính lúp để quan sát lát cắt ngang thân.',
      ],
      steps: [
        'Bước 1: Pha 5–6 giọt màu thực phẩm đỏ vào Cốc A; giữ Cốc B là nước lọc trong suốt (đối chứng).',
        'Bước 2: Cắm mỗi cành hoa trắng vào một cốc và đặt ở nơi thoáng mát có ánh sáng nhẹ trong 1 – 2 giờ.',
        'Bước 3: Quan sát sự thay đổi màu sắc trên các gân cánh hoa trắng.',
        'Bước 4: Cắt một lát ngang mỏng ở giữa cuống hoa Cốc A và soi dưới kính lúp.',
      ],
      phenomenon:
        'Các gân và mép cánh hoa trắng ở Cốc A dần nhuộm màu đỏ rõ rệt; lát cắt ngang thân xuất hiện các chấm tròn màu đỏ phân bố thành vòng (bó mạch gỗ). Cành hoa Cốc B giữ nguyên màu trắng.',
      conclusion:
        'Nước và chất hòa tan đã được thân cây vận chuyển đi lên tới lá và cánh hoa thông qua hệ thống mạch gỗ.',
    },
    secondaryExperimentModel: {
      title: 'Thí nghiệm 2: Chứng minh lá thoát hơi nước (Túi nilon trùm lá & Giấy tẩm Cobalt chloride)',
      preparation: [
        '2 chậu cây nhỏ cùng loại (Chậu 1 giữ nguyên lá; Chậu 2 ngắt bỏ hết lá) và 2 túi nilon trắng trong suốt có dây buộc.',
        'Giấy thấm tẩm dung dịch Cobalt chloride (CoCl₂ 5%) đã sấy khô có màu xanh lam, 2 kẹp giấy và 2 lam kính.',
      ],
      steps: [
        'Bước 1 (Cách A - Túi nilon): Trùm kín túi nilon lên phần thân lá của Chậu 1 và phần thân không lá của Chậu 2, buộc kín gốc, đặt ngoài sáng 1 – 2 giờ.',
        'Bước 2 (Cách B - Giấy CoCl₂): Đặt 2 miếng giấy CoCl₂ khô màu xanh lam áp sát vào mặt trên và mặt dưới của cùng một chiếc lá tươi, dùng 2 lam kính kẹp cố định bằng kẹp giấy.',
        'Bước 3: Bấm giờ theo dõi tốc độ chuyển màu của hai miếng giấy CoCl₂ và quan sát thành trong của hai túi nilon.',
      ],
      phenomenon:
        'Túi nilon ở Chậu 1 (còn lá) mờ đục và đọng nhiều giọt nước nhỏ, trong khi túi ở Chậu 2 gần như khô ráo. Miếng giấy CoCl₂ áp mặt dưới lá chuyển từ màu xanh lam sang màu hồng nhanh hơn hẳn miếng giấy ở mặt trên.',
      conclusion:
        'Lá cây là cơ quan thực hiện thoát hơi nước chủ yếu, và quá trình thoát hơi nước qua mặt dưới lá diễn ra mạnh hơn do tập trung nhiều khí khổng.',
    },
    reviewQuestions: [
      {
        level: 'Nhận biết',
        question: 'Trong thí nghiệm cắm cành hoa trắng vào cốc nước pha màu đỏ, bộ phận nào bên trong lát cắt ngang thân bắt màu đỏ rõ nhất?',
        options: ['Lớp biểu bì ngoài cùng', 'Các bó mạch gỗ', 'Lông hút', 'Khí khổng'],
        correctAnswer: 1,
        explanation: 'Nước màu di chuyển theo dòng mạch gỗ từ gốc lên cánh hoa nên các chấm mạch gỗ nhuộm màu đỏ đậm.',
      },
      {
        level: 'Nhận biết',
        question: 'Giấy thấm tẩm dung dịch Cobalt chloride (CoCl₂) khô chuyển từ màu gì sang màu gì khi gặp hơi nước từ lá thoát ra?',
        options: [
          'Từ trắng sang đen',
          'Từ xanh lam sang hồng nhạt',
          'Từ vàng sang tím đậm',
          'Từ đỏ sang xanh lục',
        ],
        correctAnswer: 1,
        explanation: 'CoCl₂ khan có màu xanh lam; khi hấp thụ phân tử nước tạo tinh thể ngậm nước màu hồng.',
      },
      {
        level: 'Thông hiểu',
        question: 'Trong thí nghiệm trùm túi nilon lên 2 chậu cây, vì sao cần có Chậu 2 đã ngắt bỏ toàn bộ lá?',
        options: [
          'Để làm mẫu đối chứng, chứng tỏ hơi nước đọng trong túi chủ yếu thoát ra từ lá chứ không phải từ thân',
          'Để cây ở Chậu 2 lớn nhanh hơn',
          'Để so sánh màu sắc của túi nilon',
          'Để nước trong đất bay hơi nhanh hơn',
        ],
        correctAnswer: 0,
        explanation: 'Chậu ngắt hết lá gần như không có hơi nước đọng, khẳng định lá là cơ quan thoát hơi nước chính.',
      },
      {
        level: 'Thông hiểu',
        question: 'Vì sao miếng giấy tẩm CoCl₂ đặt ở mặt dưới lá thường đổi sang màu hồng nhanh hơn mặt trên lá?',
        options: [
          'Vì mặt dưới lá có màu xanh đậm hơn',
          'Vì mặt dưới lá thường có số lượng khí khổng nhiều hơn mặt trên',
          'Vì mặt dưới lá nhận nhiều ánh nắng trực tiếp hơn',
          'Vì trọng lực kéo màu hồng xuống mặt dưới',
        ],
        correctAnswer: 1,
        explanation: 'Ở đa số cây hai lá mầm, khí khổng phân bố dày hơn ở biểu bì mặt dưới nên tốc độ thoát hơi nước nhanh hơn.',
      },
      {
        level: 'Vận dụng',
        question: 'Nếu chẻ đôi phần dưới cuống một cành hoa cúc trắng rồi cắm một nửa vào cốc nước màu xanh, một nửa vào cốc nước màu đỏ, hiện tượng thú vị gì sẽ xảy ra?',
        options: [
          'Cành hoa chuyển hết sang màu đen',
          'Nửa bông hoa nhuộm màu xanh và nửa còn lại nhuộm màu đỏ theo từng bó mạch gỗ riêng biệt',
          'Bông hoa hoàn toàn không đổi màu',
          'Hai màu trộn lẫn ngay trong thân tạo màu trắng',
        ],
        correctAnswer: 1,
        explanation: 'Các bó mạch gỗ chạy dọc độc lập dẫn từng dòng nước màu lên phía cánh hoa tương ứng.',
      },
    ],
  },
];
