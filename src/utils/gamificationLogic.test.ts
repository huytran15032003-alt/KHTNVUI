import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTER7_LESSONS } from '../data/chapter7Data.js';
import {
  INITIAL_CLASS_ROSTER,
  INITIAL_QUIZZES,
  INITIAL_STUDENT_USERS,
  SYSTEM_TEACHER_USER,
} from '../data/mockData';
import { GRADE7_QUESTION_BANK_QUIZZES } from '../data/questionBankGrade7';
import type { Chapter7Lesson, User } from '../types/lms';
import {
  buildGrade7Leaderboard,
  buildGrade7QuestionBank,
  computeNextStreak,
  gradeDailyQuizSession,
  isGrade7Class,
  normalizeGrade7Class,
  selectDailyQuizQuestions,
} from './gamificationLogic';

test('GRADE7_QUESTION_BANK_QUIZZES adds 48 valid KHTN 7 questions across 4 strands and 4 cognitive levels', () => {
  const allNewQuestions = GRADE7_QUESTION_BANK_QUIZZES.flatMap((q) => q.questions);
  assert.equal(allNewQuestions.length, 48);

  const strandCounts: Record<string, number> = {};
  const levelCounts: Record<string, number> = {};

  for (const q of allNewQuestions) {
    assert.ok(q.id);
    assert.equal(q.options.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    assert.ok(q.explanation.length >= 10);
    assert.ok(q.strand);
    assert.ok(q.difficulty);
    strandCounts[q.strand!] = (strandCounts[q.strand!] ?? 0) + 1;
    levelCounts[q.difficulty!] = (levelCounts[q.difficulty!] ?? 0) + 1;
  }

  assert.equal(strandCounts['Vật sống'], 16);
  assert.equal(strandCounts['Chất và sự biến đổi của chất'], 12);
  assert.equal(strandCounts['Năng lượng và sự biến đổi'], 12);
  assert.equal(strandCounts['Trái Đất và bầu trời'], 8);

  assert.equal(levelCounts['Nhận biết'], 14);
  assert.equal(levelCounts['Thông hiểu'], 15);
  assert.equal(levelCounts['Vận dụng'], 12);
  assert.equal(levelCounts['Vận dụng cao'], 7);
});

test('selectDailyQuizQuestions deterministically picks 5 unique Grade 7 questions per date', () => {
  const bank = buildGrade7QuestionBank(
    CHAPTER7_LESSONS as Chapter7Lesson[],
    INITIAL_QUIZZES,
  );
  // 60 Chapter 7 + 9 original quizzes + 48 new bank = 117 questions
  assert.equal(bank.length, 117);

  const day1A = selectDailyQuizQuestions(bank, '2026-11-27', 5);
  const day1B = selectDailyQuizQuestions(bank, '2026-11-27', 5);
  const day2 = selectDailyQuizQuestions(bank, '2026-11-28', 5);

  assert.equal(day1A.length, 5);
  assert.equal(new Set(day1A.map((q) => q.id)).size, 5);
  assert.deepEqual(
    day1A.map((q) => q.id),
    day1B.map((q) => q.id),
  );
  assert.notDeepEqual(
    day1A.map((q) => q.id),
    day2.map((q) => q.id),
  );
});

test('gradeDailyQuizSession calculates correctCount and XP accurately', () => {
  const bank = buildGrade7QuestionBank(
    CHAPTER7_LESSONS as Chapter7Lesson[],
    INITIAL_QUIZZES,
  );
  const set = selectDailyQuizQuestions(bank, '2026-11-27', 5);

  const answers: Record<string, number> = {
    [set[0].id]: set[0].correctIndex,
    [set[1].id]: set[1].correctIndex,
    [set[2].id]: set[2].correctIndex,
    [set[3].id]: (set[3].correctIndex + 1) % 4,
    [set[4].id]: set[4].correctIndex,
  };

  const graded = gradeDailyQuizSession(set, answers);
  assert.equal(graded.correctCount, 4);
  assert.equal(graded.totalQuestions, 5);
  assert.equal(graded.earnedXp, 40);
});

test('computeNextStreak prevents same-day double counting and increments on consecutive days', () => {
  const sameDay = computeNextStreak(4, '2026-11-27', '2026-11-27');
  assert.equal(sameDay.streak, 4);
  assert.equal(sameDay.incremented, false);

  const nextDay = computeNextStreak(4, '2026-11-26', '2026-11-27');
  assert.equal(nextDay.streak, 5);
  assert.equal(nextDay.incremented, true);

  const brokenStreak = computeNextStreak(8, '2026-11-20', '2026-11-27');
  assert.equal(brokenStreak.streak, 1);
  assert.equal(brokenStreak.incremented, true);
});

test('buildGrade7Leaderboard includes only approved Grade 7 students and sorts accurately', () => {
  const nonGrade7Student: User = {
    id: 'student-grade8',
    username: 'grade8test',
    fullName: 'Học sinh Lớp 8',
    role: 'student',
    className: 'Lớp 8A',
    avatarInitials: 'H8',
    approvalStatus: 'approved',
    registeredAt: '2026-10-01',
  };

  const accounts: User[] = [
    SYSTEM_TEACHER_USER,
    ...INITIAL_STUDENT_USERS,
    nonGrade7Student,
  ];

  const xpMap = Object.fromEntries(
    INITIAL_CLASS_ROSTER.map((r) => [r.id, r.trainingPoints]),
  );
  const streakMap = Object.fromEntries(
    INITIAL_CLASS_ROSTER.map((r) => [r.id, r.streak]),
  );
  const completedMap = Object.fromEntries(
    INITIAL_CLASS_ROSTER.map((r) => [r.id, r.completedLessonIds]),
  );

  const allGrade7 = buildGrade7Leaderboard({
    accounts,
    roster: INITIAL_CLASS_ROSTER,
    xpByStudent: xpMap,
    streakByStudent: streakMap,
    completedByStudent: completedMap,
    scope: 'all-grade-7',
    metric: 'xp',
    currentUserId: 'student-1',
  });

  // 8 approved Grade 7 students (excludes teacher, pending, rejected, and grade 8)
  assert.equal(allGrade7.length, 8);
  assert.equal(allGrade7[0].studentId, 'student-2'); // 340 XP
  assert.equal(allGrade7[0].rank, 1);
  assert.equal(allGrade7[1].studentId, 'student-5'); // 310 XP
  assert.ok(allGrade7.some((e) => e.studentId === 'student-1' && e.isCurrentUser));

  const class7AOnly = buildGrade7Leaderboard({
    accounts,
    roster: INITIAL_CLASS_ROSTER,
    xpByStudent: xpMap,
    streakByStudent: streakMap,
    completedByStudent: completedMap,
    scope: 'my-class',
    metric: 'streak',
    filterClassName: 'Lớp 7A',
    currentUserId: 'student-1',
  });

  assert.equal(class7AOnly.length, 4);
  assert.ok(class7AOnly.every((e) => e.className === 'Lớp 7A'));
  assert.equal(class7AOnly[0].studentId, 'student-2'); // 9 days
  assert.equal(class7AOnly[1].studentId, 'student-3'); // 5 days
  assert.equal(class7AOnly[2].studentId, 'student-1'); // 4 days
});

test('isGrade7Class and normalizeGrade7Class enforce Grade 7 class naming', () => {
  assert.equal(isGrade7Class('Lớp 7A'), true);
  assert.equal(isGrade7Class('7C'), true);
  assert.equal(isGrade7Class('Lớp 8A'), false);
  assert.equal(isGrade7Class('Lớp 6B'), false);
  assert.equal(normalizeGrade7Class('7b'), 'Lớp 7B');
});
