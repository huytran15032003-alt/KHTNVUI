import { chapter7Part1 } from './chapter7Part1.js';
import { chapter7Part2 } from './chapter7Part2.js';

/**
 * Schema chuẩn của mỗi bài học trong Chương VII (KHTN 7 - Kết nối tri thức):
 * {
 *   id: string,                        // Mã định danh duy nhất (vd: 'ch7-bai-22')
 *   lessonNumber: number,              // Số thứ tự bài (21 -> 32)
 *   title: string,                     // Tên bài học chuẩn SGK KHTN 7 KNTT
 *   shortTopic: string,                // Chủ đề rút gọn hiển thị trên thẻ
 *   category: string,                  // Nhóm lọc ('Cơ sở chung' | 'Quang hợp' | 'Hô hấp' | 'Trao đổi khí & Nước' | 'Thực hành')
 *   durationMinutes: number,           // Thời lượng học gợi ý (phút)
 *   youtubeId: string,                 // Mã ID video YouTube 11 ký tự để nhúng iframe 16:9
 *   youtubeNote?: string,              // Ghi chú nguồn video cho giáo viên
 *   objectives: string[],              // Mục tiêu bài học (hiển thị dưới video ở Tab 1)
 *   summaryPoints: Array<{             // 3-4 ý kiến thức trọng tâm (hiển thị dạng Card ở Tab 2)
 *     heading: string,
 *     detail: string
 *   }>,
 *   processDiagram?: {                 // Sơ đồ quy trình / phương trình nổi bật ở Tab 2
 *     title: string,
 *     steps: Array<{ label: string, detail: string, tone: 'sky' | 'emerald' | 'amber' }>
 *   },
 *   images: Array<{                    // Danh sách hình ảnh / sơ đồ khoa học có phóng to ở Tab 3
 *     id: string,
 *     title: string,
 *     caption: string,
 *     diagramKey: string,
 *     url?: string
 *   }>,
 *   experimentModel: {                 // Mô hình thí nghiệm 4 mục chuẩn ở Tab 3
 *     title: string,
 *     preparation: string[],           // Chuẩn bị (Dụng cụ)
 *     steps: string[],                 // Các bước tiến hành
 *     phenomenon: string,              // Hiện tượng quan sát
 *     conclusion: string               // Kết luận
 *   },
 *   secondaryExperimentModel?: {       // Mô hình thí nghiệm thứ 2 (dùng cho Bài 32)
 *     title: string,
 *     preparation: string[],
 *     steps: string[],
 *     phenomenon: string,
 *     conclusion: string
 *   },
 *   reviewQuestions: Array<{           // Tối thiểu 5 câu hỏi trắc nghiệm ôn tập ở Tab 4
 *     level: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng',
 *     question: string,
 *     options: string[],
 *     correctAnswer: number,           // Chỉ số đáp án đúng (0..3)
 *     explanation: string              // Giải thích ngắn gọn 1-2 dòng
 *   }>
 * }
 */

export const CHAPTER7_META = {
  chapterCode: 'Chương VII',
  chapterTitle: 'Trao đổi chất và chuyển hóa năng lượng ở sinh vật',
  textbook: 'KHTN 7 · Kết nối tri thức với cuộc sống',
  lessonRange: 'Bài 21 – Bài 32',
  pointsPerCorrectAnswer: 10,
};

export const CHAPTER7_LESSONS = [...chapter7Part1, ...chapter7Part2];
