import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCompletionRate,
  calculateQuizResult,
  classifyStudentPerformance,
  extractYouTubeId,
  filterChapter7Lessons,
  filterLessons,
  getInitials,
  gradeChapter7Review,
  isReservedAdminUsername,
  validateAdminPasswordChange,
  validateAnnouncementInput,
  validateAuthInput,
  validateChapter7QuestionInput,
  validateLessonInput,
} from './lmsLogic';
import { CHAPTER7_LESSONS } from '../data/chapter7Data.js';
import type { Lesson, Quiz } from '../types/lms';

const sampleLessons: Lesson[] = [
  {
    id: 'l-1',
    title: 'Tế bào – Đơn vị cơ bản của sự sống',
    subject: 'Sinh học',
    grade: 7,
    durationMinutes: 15,
    summary: 'Tìm hiểu cấu tạo tế bào thực vật và động vật.',
    keyTakeaways: ['Mọi cơ thể sống đều cấu tạo từ tế bào'],
    experimentNote: 'Quan sát tế bào biểu bì hành tây dưới kính hiển vi.',
    illustrationKey: 'biology',
    authorName: 'Cô Minh Anh',
    updatedAt: '2026-11-20',
  },
  {
    id: 'l-2',
    title: 'Nguyên tử và lớp vỏ electron',
    subject: 'Hóa học',
    grade: 7,
    durationMinutes: 20,
    summary: 'Cấu tạo hạt nhân gồm proton và neutron.',
    keyTakeaways: ['Proton mang điện tích dương'],
    experimentNote: 'Lắp mô hình nguyên tử Oxygen.',
    illustrationKey: 'chemistry',
    authorName: 'Cô Minh Anh',
    updatedAt: '2026-11-22',
  },
];

const sampleQuiz: Quiz = {
  id: 'q-1',
  title: 'Kiểm tra nhanh Nguyên tử',
  subject: 'Hóa học',
  grade: 7,
  durationMinutes: 10,
  createdAt: '2026-11-22',
  questions: [
    {
      id: 'qq-1',
      prompt: 'Hạt nào mang điện tích âm?',
      options: ['Proton', 'Neutron', 'Electron', 'Hạt nhân'],
      correctIndex: 2,
      explanation: 'Electron chuyển động quanh hạt nhân và mang điện tích âm.',
    },
    {
      id: 'qq-2',
      prompt: 'Hạt nào nằm trong hạt nhân và mang điện dương?',
      options: ['Proton', 'Electron', 'Ion âm', 'Lớp vỏ'],
      correctIndex: 0,
      explanation: 'Proton nằm trong hạt nhân và mang điện tích dương.',
    },
    {
      id: 'qq-3',
      prompt: 'Trong nguyên tử trung hòa về điện, số proton bằng gì?',
      options: ['Số lớp vỏ', 'Số electron', 'Gấp đôi neutron', 'Bằng 0'],
      correctIndex: 1,
      explanation: 'Số proton luôn bằng số electron trong nguyên tử trung hòa.',
    },
  ],
};

test('filterLessons filters by subject, grade, and Vietnamese search term', () => {
  const bioOnly = filterLessons(sampleLessons, {
    subject: 'Sinh học',
    grade: 'Tất cả',
    search: '',
  });
  assert.equal(bioOnly.length, 1);
  assert.equal(bioOnly[0].id, 'l-1');

  const grade7Search = filterLessons(sampleLessons, {
    subject: 'Tất cả',
    grade: 7,
    search: 'electron',
  });
  assert.equal(grade7Search.length, 1);
  assert.equal(grade7Search[0].id, 'l-2');
});

test('calculateQuizResult computes score10, percentage, and pass threshold accurately', () => {
  const fullScore = calculateQuizResult(sampleQuiz, {
    'qq-1': 2,
    'qq-2': 0,
    'qq-3': 1,
  });
  assert.equal(fullScore.correctCount, 3);
  assert.equal(fullScore.score10, 10);
  assert.equal(fullScore.percentage, 100);
  assert.equal(fullScore.passed, true);

  const partialScore = calculateQuizResult(sampleQuiz, {
    'qq-1': 2,
    'qq-2': 1,
    'qq-3': 1,
  });
  assert.equal(partialScore.correctCount, 2);
  assert.equal(partialScore.score10, 6.7);
  assert.equal(partialScore.passed, true);

  const failScore = calculateQuizResult(sampleQuiz, {
    'qq-1': 0,
    'qq-2': 1,
    'qq-3': 0,
  });
  assert.equal(failScore.score10, 0);
  assert.equal(failScore.passed, false);
});

test('calculateCompletionRate ignores stale IDs and handles empty lesson lists', () => {
  assert.equal(calculateCompletionRate(['l-1', 'deleted-id'], ['l-1', 'l-2']), 50);
  assert.equal(calculateCompletionRate(['l-1', 'l-1'], ['l-1', 'l-2']), 50);
  assert.equal(calculateCompletionRate([], []), 0);
});

test('classifyStudentPerformance returns accessible Vietnamese labels', () => {
  assert.equal(classifyStudentPerformance(null).label, 'Chưa có điểm');
  assert.equal(classifyStudentPerformance(8.5).label, 'Tốt');
  assert.equal(classifyStudentPerformance(6.5).label, 'Đạt');
  assert.equal(classifyStudentPerformance(4.0).label, 'Cần hỗ trợ');
});

test('validation helpers catch missing/invalid inputs without silently falling back', () => {
  const badAuth = validateAuthInput({ username: '', password: '123' }, 'login');
  assert.equal(badAuth.valid, false);
  assert.ok(badAuth.errors.username);
  assert.ok(badAuth.errors.password);

  const badGradeRegister = validateAuthInput(
    {
      username: 'hocsinh8a',
      password: 'password123',
      fullName: 'Nguyễn Minh Khoa',
      className: 'Lớp 8A',
    },
    'register',
  );
  assert.equal(badGradeRegister.valid, false);
  assert.ok(badGradeRegister.errors.className);

  const goodRegister = validateAuthInput(
    {
      username: 'minhkhoa7a',
      password: 'password123',
      fullName: 'Nguyễn Minh Khoa',
      className: 'Lớp 7A',
    },
    'register',
  );
  assert.equal(goodRegister.valid, true);

  const badLesson = validateLessonInput({
    title: 'A',
    summary: 'Ngắn',
    durationMinutes: 2,
    takeawaysText: '   ',
  });
  assert.equal(badLesson.valid, false);
  assert.equal(Object.keys(badLesson.errors).length, 4);

  const badAnn = validateAnnouncementInput({ title: '', content: '' });
  assert.equal(badAnn.valid, false);
  assert.equal(getInitials('Nguyễn Minh Khoa'), 'NK');
});

test('CHAPTER7_LESSONS contains all 12 lessons (Bài 21-32) with 5 review questions each', () => {
  assert.equal(CHAPTER7_LESSONS.length, 12);
  assert.equal(CHAPTER7_LESSONS[0].lessonNumber, 21);
  assert.equal(CHAPTER7_LESSONS[11].lessonNumber, 32);

  let totalQuestions = 0;
  for (const lesson of CHAPTER7_LESSONS) {
    assert.ok(lesson.id);
    assert.ok(lesson.youtubeId && lesson.youtubeId.length === 11);
    assert.ok(lesson.summaryPoints.length >= 3);
    assert.ok(lesson.images.length >= 1);
    assert.ok(lesson.experimentModel.preparation.length >= 1);
    assert.ok(lesson.experimentModel.steps.length >= 3);
    assert.equal(lesson.reviewQuestions.length, 5);
    totalQuestions += lesson.reviewQuestions.length;
  }
  assert.equal(totalQuestions, 60);
  const lesson32 = CHAPTER7_LESSONS[11] as { secondaryExperimentModel?: unknown };
  assert.ok(lesson32.secondaryExperimentModel);
});

test('extractYouTubeId parses raw IDs and full YouTube URLs', () => {
  assert.equal(extractYouTubeId('rqd6Rp-noL0'), 'rqd6Rp-noL0');
  assert.equal(
    extractYouTubeId('https://www.youtube.com/watch?v=z13rcdMQq-Y&t=42s'),
    'z13rcdMQq-Y',
  );
  assert.equal(extractYouTubeId('https://youtu.be/b4XSzki7c3A'), 'b4XSzki7c3A');
  assert.equal(
    extractYouTubeId('https://www.youtube.com/embed/vv3TKOCc1Hc'),
    'vv3TKOCc1Hc',
  );
  assert.equal(extractYouTubeId('not-a-valid-url'), null);
});

test('gradeChapter7Review awards incremental training points without double counting', () => {
  const questions = CHAPTER7_LESSONS[1].reviewQuestions;
  const firstTry = gradeChapter7Review(
    questions,
    {
      0: questions[0].correctAnswer,
      1: questions[1].correctAnswer,
      2: questions[2].correctAnswer,
      3: (questions[3].correctAnswer + 1) % 4,
      4: (questions[4].correctAnswer + 1) % 4,
    },
    0,
    10,
  );
  assert.equal(firstTry.correctCount, 3);
  assert.equal(firstTry.score10, 6);
  assert.equal(firstTry.deltaPoints, 30);

  const retryImproved = gradeChapter7Review(
    questions,
    {
      0: questions[0].correctAnswer,
      1: questions[1].correctAnswer,
      2: questions[2].correctAnswer,
      3: questions[3].correctAnswer,
      4: questions[4].correctAnswer,
    },
    3,
    10,
  );
  assert.equal(retryImproved.correctCount, 5);
  assert.equal(retryImproved.score10, 10);
  assert.equal(retryImproved.deltaPoints, 20);
});

test('filterChapter7Lessons and validateChapter7QuestionInput work accurately', () => {
  const labLessons = filterChapter7Lessons(CHAPTER7_LESSONS, {
    category: 'Thực hành',
    search: '',
  });
  assert.equal(labLessons.length, 3);

  const search32 = filterChapter7Lessons(CHAPTER7_LESSONS, {
    category: 'Tất cả',
    search: 'thoát hơi nước',
  });
  assert.equal(search32.length, 1);
  assert.equal(search32[0].lessonNumber, 32);

  const badQ = validateChapter7QuestionInput({
    question: 'Ngắn',
    options: ['A', '', 'C', 'D'],
    correctAnswer: 0,
    explanation: 'OK',
  });
  assert.equal(badQ.valid, false);
  assert.ok(badQ.errors.question);
  assert.ok(badQ.errors.options);
  assert.ok(badQ.errors.explanation);
});

test('isReservedAdminUsername blocks admin username and reserved management names', () => {
  assert.equal(isReservedAdminUsername('gv_khtn7', 'gv_khtn7'), true);
  assert.equal(isReservedAdminUsername('  GV_KHTN7  ', 'gv_khtn7'), true);
  assert.equal(isReservedAdminUsername('admin', 'gv_khtn7'), true);
  assert.equal(isReservedAdminUsername('giaovien_toan', 'gv_khtn7'), true);
  assert.equal(isReservedAdminUsername('minhduc7a', 'gv_khtn7'), false);
});

test('validateAdminPasswordChange verifies current password, strength, difference, and confirmation', () => {
  const wrongCurrent = validateAdminPasswordChange({
    currentPassword: 'wrong',
    expectedCurrentPassword: 'Khtn7@2026',
    newPassword: 'NewPassword@2027',
    confirmPassword: 'NewPassword@2027',
  });
  assert.equal(wrongCurrent.valid, false);
  assert.ok(wrongCurrent.errors.currentPassword);

  const sameAsOld = validateAdminPasswordChange({
    currentPassword: 'Khtn7@2026',
    expectedCurrentPassword: 'Khtn7@2026',
    newPassword: 'Khtn7@2026',
    confirmPassword: 'Khtn7@2026',
  });
  assert.equal(sameAsOld.valid, false);
  assert.ok(sameAsOld.errors.newPassword);

  const mismatch = validateAdminPasswordChange({
    currentPassword: 'Khtn7@2026',
    expectedCurrentPassword: 'Khtn7@2026',
    newPassword: 'NewPassword@2027',
    confirmPassword: 'OtherPassword@2027',
  });
  assert.equal(mismatch.valid, false);
  assert.ok(mismatch.errors.confirmPassword);

  const valid = validateAdminPasswordChange({
    currentPassword: 'Khtn7@2026',
    expectedCurrentPassword: 'Khtn7@2026',
    newPassword: 'NewPassword@2027',
    confirmPassword: 'NewPassword@2027',
  });
  assert.equal(valid.valid, true);
});

