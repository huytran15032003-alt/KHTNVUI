import { SYSTEM_TEACHER_CONFIG } from '../config/teacherConfig';
import { GRADE7_QUESTION_BANK_QUIZZES } from './questionBankGrade7';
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

export const SYSTEM_TEACHER_USER: User = {
  id: SYSTEM_TEACHER_CONFIG.id,
  username: SYSTEM_TEACHER_CONFIG.username,
  fullName: SYSTEM_TEACHER_CONFIG.fullName,
  email: SYSTEM_TEACHER_CONFIG.email,
  password: SYSTEM_TEACHER_CONFIG.password,
  role: 'teacher',
  className: SYSTEM_TEACHER_CONFIG.className,
  avatarInitials: SYSTEM_TEACHER_CONFIG.avatarInitials,
  avatarUrl: 'preset:microscope',
  approvalStatus: 'approved',
  registeredAt: '2026-09-01',
};

/**
 * Danh sách học sinh khối 7 trong hệ thống (gồm các tài khoản đã duyệt và tài khoản mới đăng ký chờ duyệt).
 */
export const INITIAL_STUDENT_USERS: User[] = [
  {
    id: 'student-1',
    username: 'minhkhoa7a',
    fullName: 'Nguyễn Minh Khoa',
    email: 'minh.khoa@khtn.edu.vn',
    password: '123456',
    role: 'student',
    className: 'Lớp 7A',
    avatarInitials: 'NK',
    avatarUrl: 'preset:atom',
    approvalStatus: 'approved',
    registeredAt: '2026-09-05',
  },
  {
    id: 'student-2',
    username: 'thaomy7a',
    fullName: 'Trần Thảo My',
    email: 'thao.my@khtn.edu.vn',
    password: '123456',
    role: 'student',
    className: 'Lớp 7A',
    avatarInitials: 'TM',
    avatarUrl: 'preset:leaf',
    approvalStatus: 'approved',
    registeredAt: '2026-09-05',
  },
  {
    id: 'student-3',
    username: 'giahuy7a',
    fullName: 'Lê Gia Huy',
    email: 'gia.huy@khtn.edu.vn',
    password: '123456',
    role: 'student',
    className: 'Lớp 7A',
    avatarInitials: 'GH',
    avatarUrl: 'preset:flask',
    approvalStatus: 'approved',
    registeredAt: '2026-09-06',
  },
  {
    id: 'student-4',
    username: 'baongoc7a',
    fullName: 'Phạm Bảo Ngọc',
    email: 'bao.ngoc@khtn.edu.vn',
    password: '123456',
    role: 'student',
    className: 'Lớp 7A',
    avatarInitials: 'BN',
    avatarUrl: 'preset:planet',
    approvalStatus: 'approved',
    registeredAt: '2026-09-07',
  },
  {
    id: 'student-5',
    username: 'anhduy7b',
    fullName: 'Đỗ Anh Duy',
    email: 'anh.duy@khtn.edu.vn',
    password: '123456',
    role: 'student',
    className: 'Lớp 7B',
    avatarInitials: 'AD',
    avatarUrl: 'preset:compass',
    approvalStatus: 'approved',
    registeredAt: '2026-09-06',
  },
  {
    id: 'student-6',
    username: 'khanhvy7b',
    fullName: 'Võ Khánh Vy',
    email: 'khanh.vy@khtn.edu.vn',
    password: '123456',
    role: 'student',
    className: 'Lớp 7B',
    avatarInitials: 'KV',
    avatarUrl: 'preset:leaf',
    approvalStatus: 'approved',
    registeredAt: '2026-09-08',
  },
  {
    id: 'student-7',
    username: 'quocbao7c',
    fullName: 'Bùi Quốc Bảo',
    email: 'quoc.bao@khtn.edu.vn',
    password: '123456',
    role: 'student',
    className: 'Lớp 7C',
    avatarInitials: 'QB',
    avatarUrl: 'preset:microscope',
    approvalStatus: 'approved',
    registeredAt: '2026-09-08',
  },
  {
    id: 'student-8',
    username: 'ngocanh7c',
    fullName: 'Hoàng Ngọc Ánh',
    email: 'ngoc.anh@khtn.edu.vn',
    password: '123456',
    role: 'student',
    className: 'Lớp 7C',
    avatarInitials: 'NA',
    avatarUrl: 'preset:atom',
    approvalStatus: 'approved',
    registeredAt: '2026-09-09',
  },
  {
    id: 'student-pending-1',
    username: 'minhquan7b',
    fullName: 'Hoàng Minh Quân',
    password: '123456',
    role: 'student',
    className: 'Lớp 7B',
    avatarInitials: 'MQ',
    avatarUrl: 'preset:flask',
    approvalStatus: 'pending',
    registeredAt: '2026-11-27',
  },
  {
    id: 'student-pending-2',
    username: 'khanhlinh7c',
    fullName: 'Vũ Khánh Linh',
    password: '123456',
    role: 'student',
    className: 'Lớp 7C',
    avatarInitials: 'KL',
    avatarUrl: 'preset:planet',
    approvalStatus: 'pending',
    registeredAt: '2026-11-27',
  },
  {
    id: 'student-rejected-1',
    username: 'testkhach7d',
    fullName: 'Tài khoản trùng lớp 7D',
    password: '123456',
    role: 'student',
    className: 'Lớp 7D',
    avatarInitials: 'TK',
    avatarUrl: 'preset:compass',
    approvalStatus: 'rejected',
    registeredAt: '2026-11-25',
  },
];

export const INITIAL_USERS: User[] = [SYSTEM_TEACHER_USER, ...INITIAL_STUDENT_USERS];

export const INITIAL_LESSONS: Lesson[] = [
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
    authorName: SYSTEM_TEACHER_CONFIG.fullName,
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
    authorName: SYSTEM_TEACHER_CONFIG.fullName,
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
    authorName: SYSTEM_TEACHER_CONFIG.fullName,
    updatedAt: '2026-11-26',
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
    authorName: SYSTEM_TEACHER_CONFIG.fullName,
    updatedAt: '2026-11-27',
  },
  {
    id: 'lesson-chem-2',
    title: 'Bảng tuần hoàn các nguyên tố hóa học (KHTN 7)',
    subject: 'Hóa học',
    grade: 7,
    durationMinutes: 20,
    summary:
      'Làm quen với nguyên tắc sắp xếp các nguyên tố theo chiều tăng dần điện tích hạt nhân, chu kì và nhóm trong bảng tuần hoàn.',
    keyFormula: 'Số hiệu nguyên tử = Số proton = Số electron  |  Số lớp e = Số thứ tự chu kì',
    keyTakeaways: [
      'Bảng tuần hoàn gồm các ô nguyên tố, 7 chu kì (hàng ngang) và các nhóm (cột dọc).',
      'Các nguyên tố kim loại chiếm phần lớn bảng tuần hoàn, nằm ở phía trái và giữa.',
      'Nhóm VIIIA gồm các khí hiếm có lớp electron ngoài cùng bền vững.',
    ],
    experimentNote:
      'Hoạt động lớp 7: Tra cứu nhanh 20 nguyên tố đầu tiên để xác định kim loại, phi kim và khí hiếm.',
    illustrationKey: 'chemistry',
    authorName: SYSTEM_TEACHER_CONFIG.fullName,
    updatedAt: '2026-11-27',
  },
  {
    id: 'lesson-bio-1',
    title: 'Tốc độ chuyển động và đồ thị quãng đường – thời gian',
    subject: 'Vật lí',
    grade: 7,
    durationMinutes: 18,
    summary:
      'Cách xác định tốc độ chuyển động bằng công thức v = s/t, đổi đơn vị m/s sang km/h và đọc đồ thị quãng đường theo thời gian.',
    keyFormula: 'v = s / t   |   1 m/s = 3,6 km/h',
    keyTakeaways: [
      'Tốc độ cho biết mức độ nhanh hay chậm của chuyển động, đo bằng quãng đường đi được trong một đơn vị thời gian.',
      'Đơn vị đo tốc độ phổ biến là m/s và km/h.',
      'Đồ thị quãng đường – thời gian của chuyển động đều là một đường thẳng xiên góc đi qua gốc tọa độ.',
    ],
    experimentNote:
      'Thực hành đo tốc độ: Dùng đồng hồ bấm giây và thước dây đo tốc độ chạy quãng đường 30 m tại sân trường.',
    illustrationKey: 'physics',
    authorName: SYSTEM_TEACHER_CONFIG.fullName,
    updatedAt: '2026-11-24',
  },
];

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: 'quiz-bio-1',
    title: 'Trắc nghiệm nhanh: Quang hợp & Trao đổi chất 7',
    subject: 'Sinh học',
    grade: 7,
    durationMinutes: 10,
    lessonId: 'lesson-bio-2',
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
        prompt: 'Khí khổng tập trung nhiều nhất ở bộ phận nào của đa số các loài cây trên cạn?',
        options: ['Mặt dưới của lá', 'Vỏ thân gỗ già', 'Chóp rễ chính', 'Cánh hoa'],
        correctIndex: 0,
        explanation: 'Khí khổng tập trung chủ yếu ở mặt dưới lá giúp hạn chế mất nước quá mức khi nắng gắt.',
      },
    ],
  },
  {
    id: 'quiz-chem-1',
    title: 'Ôn tập Cấu tạo nguyên tử (KHTN 7)',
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
    title: 'Khám phá Ánh sáng & Từ trường (KHTN 7)',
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
  ...GRADE7_QUESTION_BANK_QUIZZES,
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Chuẩn bị tiết thực hành Bài 32 khối 7 thứ Năm',
    content:
      'Các lớp 7A, 7B, 7C mang theo 2 cành hoa hồng trắng và túi nilon trong suốt. Phòng thí nghiệm KHTN 7 mở cửa lúc 7h15 để các nhóm nhận cốc thủy tinh và mực màu.',
    category: 'Thực hành',
    priority: 'Quan trọng',
    authorName: SYSTEM_TEACHER_CONFIG.fullName,
    createdAt: '2026-11-27',
  },
  {
    id: 'ann-2',
    title: 'Lịch ôn tập Chương VII môn Khoa học tự nhiên 7',
    content:
      'Học sinh khối 7 hoàn thành Thử thách KHTN mỗi ngày và các câu ôn tập nhanh trong Chương VII trước Chủ nhật để tích lũy XP và củng cố kiến thức kiểm tra giữa kì.',
    category: 'Kiểm tra',
    priority: 'Quan trọng',
    authorName: SYSTEM_TEACHER_CONFIG.fullName,
    createdAt: '2026-11-25',
  },
  {
    id: 'ann-3',
    title: 'Câu lạc bộ Khoa học vui khối 7 chiều thứ Sáu',
    content:
      'Tuần này CLB KHTN 7 sẽ thực hiện thí nghiệm chế tạo la bàn mini từ kim khâu và nút bần. Mời các bạn khối 7 đăng ký tại phòng B203.',
    category: 'Lịch học',
    priority: 'Thường',
    authorName: SYSTEM_TEACHER_CONFIG.fullName,
    createdAt: '2026-11-23',
  },
];

export const INITIAL_COMPLETED_LESSONS: string[] = [
  'lesson-phys-1',
  'lesson-bio-2',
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

function getRelativeDateKey(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const TODAY_DATE_KEY = getRelativeDateKey(0);
const YESTERDAY_DATE_KEY = getRelativeDateKey(-1);
const TWO_DAYS_AGO_DATE_KEY = getRelativeDateKey(-2);

/**
 * Hồ sơ học tập, XP và chuỗi ngày học (Streak) của các học sinh khối 7 đã duyệt.
 */
export const INITIAL_CLASS_ROSTER: StudentRecord[] = [
  {
    id: 'student-1',
    fullName: 'Nguyễn Minh Khoa',
    className: 'Lớp 7A',
    avatarInitials: 'NK',
    avatarUrl: 'preset:atom',
    completedLessonIds: ['lesson-phys-1', 'lesson-bio-2', 'ch7-bai-21'],
    averageScore10: 9.2,
    trainingPoints: 210,
    streak: 4,
    lastStreakDate: YESTERDAY_DATE_KEY,
    lastActive: 'Hôm qua',
  },
  {
    id: 'student-2',
    fullName: 'Trần Thảo My',
    className: 'Lớp 7A',
    avatarInitials: 'TM',
    avatarUrl: 'preset:leaf',
    completedLessonIds: [
      'lesson-chem-1',
      'lesson-phys-1',
      'lesson-bio-2',
      'ch7-bai-21',
      'ch7-bai-22',
      'ch7-bai-23',
      'ch7-bai-25',
    ],
    averageScore10: 9.6,
    trainingPoints: 340,
    streak: 9,
    lastStreakDate: TODAY_DATE_KEY,
    lastActive: 'Hôm nay',
  },
  {
    id: 'student-3',
    fullName: 'Lê Gia Huy',
    className: 'Lớp 7A',
    avatarInitials: 'GH',
    avatarUrl: 'preset:flask',
    completedLessonIds: ['lesson-chem-1', 'ch7-bai-21', 'ch7-bai-22'],
    averageScore10: 7.8,
    trainingPoints: 230,
    streak: 5,
    lastStreakDate: YESTERDAY_DATE_KEY,
    lastActive: 'Hôm qua',
  },
  {
    id: 'student-4',
    fullName: 'Phạm Bảo Ngọc',
    className: 'Lớp 7A',
    avatarInitials: 'BN',
    avatarUrl: 'preset:planet',
    completedLessonIds: ['ch7-bai-21'],
    averageScore10: 6.5,
    trainingPoints: 130,
    streak: 2,
    lastStreakDate: TWO_DAYS_AGO_DATE_KEY,
    lastActive: '2 ngày trước',
  },
  {
    id: 'student-5',
    fullName: 'Đỗ Anh Duy',
    className: 'Lớp 7B',
    avatarInitials: 'AD',
    avatarUrl: 'preset:compass',
    completedLessonIds: [
      'lesson-chem-1',
      'lesson-phys-1',
      'ch7-bai-21',
      'ch7-bai-22',
      'ch7-bai-24',
      'ch7-bai-25',
    ],
    averageScore10: 9.4,
    trainingPoints: 310,
    streak: 7,
    lastStreakDate: TODAY_DATE_KEY,
    lastActive: 'Hôm nay',
  },
  {
    id: 'student-6',
    fullName: 'Võ Khánh Vy',
    className: 'Lớp 7B',
    avatarInitials: 'KV',
    avatarUrl: 'preset:leaf',
    completedLessonIds: ['lesson-bio-2', 'ch7-bai-21', 'ch7-bai-22', 'ch7-bai-28'],
    averageScore10: 8.5,
    trainingPoints: 245,
    streak: 6,
    lastStreakDate: TODAY_DATE_KEY,
    lastActive: 'Hôm nay',
  },
  {
    id: 'student-7',
    fullName: 'Bùi Quốc Bảo',
    className: 'Lớp 7C',
    avatarInitials: 'QB',
    avatarUrl: 'preset:microscope',
    completedLessonIds: [
      'lesson-chem-1',
      'lesson-phys-1',
      'ch7-bai-21',
      'ch7-bai-22',
      'ch7-bai-23',
      'ch7-bai-28',
    ],
    averageScore10: 9.0,
    trainingPoints: 285,
    streak: 8,
    lastStreakDate: TODAY_DATE_KEY,
    lastActive: 'Hôm nay',
  },
  {
    id: 'student-8',
    fullName: 'Hoàng Ngọc Ánh',
    className: 'Lớp 7C',
    avatarInitials: 'NA',
    avatarUrl: 'preset:atom',
    completedLessonIds: ['ch7-bai-21', 'ch7-bai-22'],
    averageScore10: 7.4,
    trainingPoints: 175,
    streak: 3,
    lastStreakDate: YESTERDAY_DATE_KEY,
    lastActive: 'Hôm qua',
  },
];
