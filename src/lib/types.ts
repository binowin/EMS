
export type UserRole = 'student' | 'instructor';

export interface User {
  uid: string;
  email: string | null;
  name: string | null;
  role: UserRole;
}

export type ExamSection = 'Script and Vocabulary' | 'Conversation and Expression' | 'Listening Comprehension' | 'Reading Comprehension' | 'General Knowledge';

export interface Question {
  id: string;
  section: ExamSection;
  questionText: string;
  choices: string[];
  correctAnswer: string;
  explanation?: string;
  audioUrl?: string;
  imageUrl?: string;
  // For Listening section rules
  allowReview: boolean;
  maxPlays: number;
}

export interface Exam {
  id: string;
  title: string;
  status: 'active' | 'archived';
  questions: Question[];
}

export interface Answer {
  questionId: string;
  selectedAnswer: string;
}

export interface ExamResult {
  id?: string; // Firestore document ID
  studentId: string;
  studentName: string;
  examId: string;
  examTitle: string;
  score: number;
  passed: boolean;
  date: number; // timestamp
}

export interface StudentExamSession {
  sessionId: string;
  userId: string;
  examId: string;
  startTime: number;
  endTime: number | null;
  answers: Answer[];
  score: number;
  sectionScores: Record<ExamSection, number>;
}
