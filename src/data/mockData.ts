import type {
  Announcement,
  Lesson,
  Quiz,
  QuizSubmission,
  StudentRecord,
  User,
} from '../types/lms';

export const ILLUSTRATION_ASSETS = {
  heroLab: '/src/assets/images/hero_khtn_lab_1795845404282.jpg',
  biology: '/src/assets/images/lesson_biology_cell_1795845404359.jpg',
  chemistry: '/src/assets/images/lesson_chemistry_atom_1795845406453.jpg',
  physics: '/src/assets/images/lesson_physics_optics_1795845406802.jpg',
} as const;

export const INITIAL_USERS: User[] = [
  {
    id: 'student-1',
    fullName: 'Nguyễn Minh Khoa',
    email: 'minh.khoa@khtn.edu.vn',
    password: '123456',
    role: 'student',
    className: 'Lớp 7A',
    avatarInitials: 'NK',
  },
  {
    id: 'teacher-1',
    fullName: 'Cô Nguyễn Minh Anh',
    email: 'co.minhanh@khtn.edu.vn',
    password: '123456',
    role: 'teacher',
    className: 'Tổ KHTN THCS',
    avatarInitials: 'MA',
  },
];

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'lesson-bio-1',
    title: 'Tế bào – Đơn vị cơ bản của sự sống',
    subject: 'Sinh học',
    grade: 6,
    durationMinutes: 15,
    summary:
      'Khám phá cấu tạo ba thành phần chính của tế bào và điểm khác biệt thú vị giữa tế bào thực vật với tế bào động vật.',
    keyFormula: 'Tế bào thực vật = Màng tế bào + Tế bào chất + Nhân + Thành tế bào & Lục lạp',
    keyTakeaways: [
      'Mọi cơ thể sống từ vi khuẩn đến con người đều được cấu tạo từ tế bào.',
      'Tế bào thực vật có thành tế bào giúp giữ hình dạng cố định và lục lạp để quang hợp.',
      'Kính hiển vi quang học giúp quan sát tế bào biểu bì vảy hành rõ nét ở độ phóng đại 100x.',
    ],
    experimentNote:
      'Thực hành tuần này: Chuẩn bị tiêu bản vảy hành tây, nhỏ 1 giọt nước cất và đậy lá kính nghiêng 45 độ để tránh bọt khí.',
    illustrationKey: 'biology',
    authorName: 'Cô Nguyễn Minh Anh',
    updatedAt: '2026-11-24',
  },
  {
    id: 'lesson-chem-1',
    title: 'Nguyên tử và cấu tạo lớp vỏ electron',
    subject: 'Hóa học',
    grade: 7,
    durationMinutes: 20,
    summary:
      'Tìm hiểu kích thước siêu nhỏ của nguyên tử, hạt nhân mang điện tích dương và cách sắp xếp electron theo từng lớp.',
    keyFormula: 'Số proton (p) = Số electron (e)  |  Khối lượng nguyên tử ≈ m(p) + m(n)',
    keyTakeaways: [
      'Nguyên tử gồm hạt nhân ở tâm (chứa proton dương, neutron không mang điện) và vỏ electron mang điện âm.',
      'Nguyên tử luôn trung hòa về điện vì số hạt proton bằng số hạt electron.',
      'Lớp electron trong cùng (lớp 1) chứa tối đa 2 electron; lớp thứ 2 chứa tối đa 8 electron.',
    ],
    experimentNote:
      'Hoạt động nhóm: Dùng đất nặn màu xanh, đỏ và dây kẽm tạo mô hình nguyên tử Carbon (6p, 6n, 6e).',
    illustrationKey: 'chemistry',
    authorName: 'Cô Nguyễn Minh Anh',
    updatedAt: '2026-11-25',
  },
  {
    id: 'lesson-phys-1',
    title: 'Ánh sáng, sự phản xạ và tán sắc qua lăng kính',
    subject: 'Vật lí',
    grade: 7,
    durationMinutes: 18,
    summary:
      'Quan sát đường truyền thẳng của ánh sáng, định luật phản xạ trên gương phẳng và cách ánh sáng trắng tách thành 7 màu cầu vồng.',
    keyFormula: 'Góc phản xạ (i′) = Góc tới (i)',
    keyTakeaways: [
      'Trong môi trường trong suốt và đồng tính, ánh sáng truyền đi theo đường thẳng.',
      'Tia phản xạ nằm trong cùng mặt phẳng với tia tới và pháp tuyến tại điểm tới.',
      'Khi đi qua lăng kính thủy tinh, ánh sáng mặt trời tách thành dải màu liên tục từ đỏ đến tím.',
    ],
    experimentNote:
      'Thí nghiệm tại lớp: Chiếu chùm tia sáng hẹp từ đèn pin qua lăng kính lên màn trắng để quan sát quang phổ.',
    illustrationKey: 'physics',
    authorName: 'Cô Nguyễn Minh Anh',
    updatedAt: '2026-11-26',
  },
  {
    id: 'lesson-bio-2',
    title: 'Quang hợp ở thực vật xanh',
    subject: 'Sinh học',
    grade: 7,
    durationMinutes: 15,
    summary:
      'Lá cây đóng vai trò như một nhà máy xanh chuyển hóa năng lượng ánh sáng, nước và khí carbon dioxide thành chất hữu cơ.',
    keyFormula: 'Nước + Carbon dioxide —(Ánh sáng, Diệp lục)→ Glucose + Oxygen',
    keyTakeaways: [
      'Quang hợp diễn ra chủ yếu tại bào quan lục lạp trong các tế bào thịt lá.',
      'Khí khổng ở mặt dưới lá đóng mở nhịp nhàng giúp trao đổi khí CO₂ và O₂.',
      'Quá trình quang hợp cung cấp thức ăn cho sinh vật và duy trì lượng khí oxygen trong khí quyển.',
    ],
    experimentNote:
      'Gợi ý tự quan sát ở nhà: Đặt một cành rong đuôi chó trong cốc nước ngoài nắng và đếm bọt khí oxygen nổi lên.',
    illustrationKey: 'biology',
    authorName: 'Cô Nguyễn Minh Anh',
    updatedAt: '2026-11-26',
  },
  {
    id: 'lesson-chem-2',
    title: 'Phản ứng hóa học và bảo toàn khối lượng',
    subject: 'Hóa học',
    grade: 8,
    durationMinutes: 20,
    summary:
      'Nhận biết dấu hiệu xảy ra phản ứng hóa học như đổi màu, tạo kết tủa, tỏa nhiệt và vận dụng định luật bảo toàn khối lượng.',
    keyFormula: 'm(Chất tham gia) = m(Sản phẩm tạo thành)',
    keyTakeaways: [
      'Trong phản ứng hóa học, chỉ có liên kết giữa các nguyên tử thay đổi, số nguyên tử mỗi nguyên tố giữ nguyên.',
      'Tổng khối lượng các chất sản phẩm luôn bằng tổng khối lượng các chất tham gia phản ứng.',
      'Có thể nhận biết phản ứng qua sự sủi bọt khí, xuất hiện chất rắn không tan hoặc thay đổi nhiệt độ.',
    ],
    experimentNote:
      'Lưu ý an toàn: Luôn đeo kính bảo hộ khi làm thí nghiệm với dung dịch giấm ăn và bột baking soda.',
    illustrationKey: 'chemistry',
    authorName: 'Cô Nguyễn Minh Anh',
    updatedAt: '2026-11-27',
  },
  {
    id: 'lesson-phys-2',
    title: 'Nam châm, từ trường và la bàn định hướng',
    subject: 'Vật lí',
    grade: 7,
    durationMinutes: 15,
    summary:
      'Khám phá sự tương tác giữa hai cực nam châm, hình ảnh từ phổ từ mạt sắt và nguyên lí hoạt động của la bàn.',
    keyFormula: 'Cùng cực đẩy nhau (N–N, S–S)  |  Khác cực hút nhau (N–S)',
    keyTakeaways: [
      'Mọi thanh nam châm đều có hai cực: cực Bắc (N, sơn đỏ) và cực Nam (S, sơn xanh hoặc trắng).',
      'Xung quanh nam châm và dòng điện tồn tại từ trường tác dụng lực từ lên kim nam châm.',
      'Trái Đất là một nam châm khổng lồ giúp kim la bàn luôn định hướng Bắc – Nam địa lí.',
    ],
    experimentNote:
      'Thực hành: Rắc mạt sắt mịn lên tấm bìa trong đặt trên nam châm chữ U rồi gõ nhẹ để nhìn rõ đường sức từ.',
    illustrationKey: 'physics',
    authorName: 'Cô Nguyễn Minh Anh',
    updatedAt: '2026-11-27',
  },
];

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: 'quiz-bio-1',
    title: 'Trắc nghiệm nhanh: Tế bào & Quang hợp',
    subject: 'Sinh học',
    grade: 7,
    durationMinutes: 10,
    lessonId: 'lesson-bio-1',
    createdAt: '2026-11-24',
    questions: [
      {
        id: 'q-bio-1',
        prompt: 'Bào quan nào chỉ có ở tế bào thực vật giúp cây tự tổng hợp chất hữu cơ nhờ ánh sáng?',
        options: ['Màng tế bào', 'Lục lạp', 'Nhân tế bào', 'Tế bào chất'],
        correctIndex: 1,
        explanation: 'Lục lạp chứa sắc tố diệp lục giúp hấp thụ năng lượng ánh sáng cho quá trình quang hợp.',
      },
      {
        id: 'q-bio-2',
        prompt: 'Khi quang hợp ngoài ánh sáng mặt trời, lá cây hấp thụ khí nào và thải ra khí nào?',
        options: [
          'Hấp thụ Oxygen, thải ra Nitrogen',
          'Hấp thụ Carbon dioxide, thải ra Oxygen',
          'Hấp thụ hơi nước, thải ra Carbon dioxide',
          'Không trao đổi khí qua lá',
        ],
        correctIndex: 1,
        explanation: 'Trong quang hợp, lá cây lấy vào khí CO₂ qua khí khổng và giải phóng khí O₂ ra môi trường.',
      },
      {
        id: 'q-bio-3',
        prompt: 'Dụng cụ nào phù hợp nhất để quan sát hình dạng tế bào biểu bì vảy hành?',
        options: ['Kính lúp cầm tay', 'Ống nhòm', 'Kính hiển vi quang học', 'Nhiệt kế thủy ngân'],
        correctIndex: 2,
        explanation: 'Tế bào có kích thước hiển vi nên cần kính hiển vi quang học để quan sát rõ thành tế bào và nhân.',
      },
    ],
  },
  {
    id: 'quiz-chem-1',
    title: 'Ôn tập Cấu tạo nguyên tử',
    subject: 'Hóa học',
    grade: 7,
    durationMinutes: 10,
    lessonId: 'lesson-chem-1',
    createdAt: '2026-11-25',
    questions: [
      {
        id: 'q-chem-1',
        prompt: 'Hạt nhân của hầu hết các nguyên tử được cấu tạo từ những loại hạt nào?',
        options: [
          'Proton và electron',
          'Neutron và electron',
          'Proton và neutron',
          'Chỉ có electron',
        ],
        correctIndex: 2,
        explanation: 'Hạt nhân nằm ở trung tâm nguyên tử, gồm hạt proton mang điện dương và neutron không mang điện.',
      },
      {
        id: 'q-chem-2',
        prompt: 'Một nguyên tử Oxygen có 8 proton trong hạt nhân. Hỏi lớp vỏ của nguyên tử này có bao nhiêu electron?',
        options: ['4 electron', '6 electron', '8 electron', '16 electron'],
        correctIndex: 2,
        explanation: 'Vì nguyên tử trung hòa về điện nên số electron ở lớp vỏ luôn bằng số proton trong hạt nhân (8).',
      },
      {
        id: 'q-chem-3',
        prompt: 'Lớp electron trong cùng (gần hạt nhân nhất) chứa tối đa bao nhiêu electron?',
        options: ['2 electron', '4 electron', '8 electron', '18 electron'],
        correctIndex: 0,
        explanation: 'Theo mô hình Rutherford – Bohr, lớp electron thứ nhất chứa tối đa 2 electron.',
      },
    ],
  },
  {
    id: 'quiz-phys-1',
    title: 'Khám phá Ánh sáng & Từ trường',
    subject: 'Vật lí',
    grade: 7,
    durationMinutes: 10,
    lessonId: 'lesson-phys-1',
    createdAt: '2026-11-26',
    questions: [
      {
        id: 'q-phys-1',
        prompt: 'Nếu tia sáng tới hợp với pháp tuyến tại gương phẳng một góc 35° thì góc phản xạ bằng bao nhiêu?',
        options: ['35°', '55°', '70°', '90°'],
        correctIndex: 0,
        explanation: 'Theo định luật phản xạ ánh sáng, góc phản xạ luôn bằng góc tới (i′ = i = 35°).',
      },
      {
        id: 'q-phys-2',
        prompt: 'Khi đưa cực Bắc (N) của thanh nam châm thứ nhất lại gần cực Bắc (N) của thanh nam châm thứ hai, hiện tượng gì xảy ra?',
        options: ['Hút nhau mạnh', 'Đẩy nhau ra xa', 'Không tương tác', 'Mất từ tính'],
        correctIndex: 1,
        explanation: 'Hai cực cùng tên của nam châm (N–N hoặc S–S) luôn đẩy nhau.',
      },
      {
        id: 'q-phys-3',
        prompt: 'Chiếu một chùm ánh sáng mặt trời hẹp qua lăng kính thủy tinh, ta thu được hiện tượng nào?',
        options: [
          'Ánh sáng biến mất hoàn toàn',
          'Chỉ thu được tia màu xanh dương',
          'Dải màu cầu vồng từ đỏ đến tím',
          'Ánh sáng chuyển thành âm thanh',
        ],
        correctIndex: 2,
        explanation: 'Lăng kính tách ánh sáng trắng thành dải quang phổ liên tục gồm nhiều màu từ đỏ đến tím.',
      },
    ],
  },
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Chuẩn bị tiết thực hành Kính hiển vi thứ Năm',
    content:
      'Các em tổ 1 và tổ 2 mang theo 1 củ hành tây nhỏ và khăn giấy sạch. Phòng thí nghiệm KHTN mở cửa lúc 7h15 để các nhóm nhận kính hiển vi và lam kính.',
    category: 'Thực hành',
    priority: 'Quan trọng',
    authorName: 'Cô Nguyễn Minh Anh',
    createdAt: '2026-11-27',
  },
  {
    id: 'ann-2',
    title: 'Lịch ôn tập giữa học kì môn Khoa học tự nhiên 7',
    content:
      'Học sinh hoàn thành 2 bài trắc nghiệm nhanh về Cấu tạo nguyên tử và Ánh sáng trước Chủ nhật tuần này để cô tổng hợp câu hỏi cần giải đáp trên lớp.',
    category: 'Kiểm tra',
    priority: 'Quan trọng',
    authorName: 'Cô Nguyễn Minh Anh',
    createdAt: '2026-11-25',
  },
  {
    id: 'ann-3',
    title: 'Câu lạc bộ Khoa học vui chiều thứ Sáu',
    content:
      'Tuần này CLB sẽ thực hiện thí nghiệm chế tạo la bàn mini từ kim khâu và nút bần. Mời các bạn yêu thích Vật lí đăng ký tại phòng B203.',
    category: 'Lịch học',
    priority: 'Thường',
    authorName: 'Cô Nguyễn Minh Anh',
    createdAt: '2026-11-23',
  },
];

export const INITIAL_COMPLETED_LESSONS: string[] = [
  'lesson-bio-1',
  'lesson-phys-1',
  'ch7-bai-21',
];

export const INITIAL_SUBMISSIONS: QuizSubmission[] = [
  {
    id: 'sub-init-1',
    quizId: 'quiz-phys-1',
    studentId: 'student-1',
    studentName: 'Nguyễn Minh Khoa',
    selectedAnswers: { 'q-phys-1': 0, 'q-phys-2': 1, 'q-phys-3': 2 },
    correctCount: 3,
    totalQuestions: 3,
    score10: 10,
    passed: true,
    submittedAt: '2026-11-26',
  },
];

export const INITIAL_CLASS_ROSTER: StudentRecord[] = [
  {
    id: 'student-1',
    fullName: 'Nguyễn Minh Khoa',
    className: 'Lớp 7A',
    completedLessonIds: ['lesson-bio-1', 'lesson-phys-1', 'ch7-bai-21'],
    averageScore10: 10,
    trainingPoints: 50,
    lastActive: 'Hôm nay',
  },
  {
    id: 'student-2',
    fullName: 'Trần Thảo My',
    className: 'Lớp 7A',
    completedLessonIds: [
      'lesson-bio-1',
      'lesson-chem-1',
      'lesson-phys-1',
      'lesson-bio-2',
      'ch7-bai-21',
      'ch7-bai-22',
      'ch7-bai-23',
    ],
    averageScore10: 9.2,
    trainingPoints: 140,
    lastActive: 'Hôm nay',
  },
  {
    id: 'student-3',
    fullName: 'Lê Gia Huy',
    className: 'Lớp 7A',
    completedLessonIds: ['lesson-bio-1', 'lesson-chem-1', 'ch7-bai-21'],
    averageScore10: 7.3,
    trainingPoints: 80,
    lastActive: 'Hôm qua',
  },
  {
    id: 'student-4',
    fullName: 'Phạm Bảo Ngọc',
    className: 'Lớp 7A',
    completedLessonIds: ['lesson-bio-1'],
    averageScore10: 4.5,
    trainingPoints: 30,
    lastActive: '2 ngày trước',
  },
];
