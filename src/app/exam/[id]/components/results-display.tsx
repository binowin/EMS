"use client";

import type { Exam, Answer, ExamSection } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle, XCircle, Award, Target } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface ResultsDisplayProps {
  exam: Exam;
  answers: Answer[];
}

const PASSING_SCORE = 200;
const SECTIONS_ORDER: ExamSection[] = [
  'Script and Vocabulary',
  'Conversation and Expression',
  'Listening Comprehension',
  'Reading Comprehension',
];

export default function ResultsDisplay({ exam, answers }: ResultsDisplayProps) {
  const correctAnswers = answers.filter(answer => {
    const question = exam.questions.find(q => q.id === answer.questionId);
    return question && question.correctAnswer === answer.selectedAnswer;
  }).length;

  const totalQuestions = exam.questions.length;
  const percentageCorrect = totalQuestions > 0 ? (correctAnswers / totalQuestions) : 0;
  
  // Scaled score from 10 to 250
  const scaledScore = Math.round(10 + (percentageCorrect * 240));
  const passed = scaledScore >= PASSING_SCORE;

  const sectionScores = SECTIONS_ORDER.reduce((acc, sectionName) => {
    const sectionQuestions = exam.questions.filter(q => q.section === sectionName);
    const correctSectionAnswers = answers.filter(answer => {
        const question = sectionQuestions.find(q => q.id === answer.questionId);
        return question && question.correctAnswer === answer.selectedAnswer;
    }).length;

    acc[sectionName] = {
      correct: correctSectionAnswers,
      total: sectionQuestions.length,
      percentage: sectionQuestions.length > 0 ? (correctSectionAnswers / sectionQuestions.length) * 100 : 0
    };
    return acc;
  }, {} as Record<ExamSection, { correct: number; total: number; percentage: number }>);

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-lg animate-in fade-in-50">
      <CardHeader className="text-center">
        <Award className={`w-16 h-16 mx-auto ${passed ? 'text-accent' : 'text-destructive'}`} />
        <CardTitle className="text-3xl font-headline mt-4">
          {passed ? "Congratulations, You Passed!" : "Attempt Unsuccessful"}
        </CardTitle>
        <CardDescription>Here is a summary of your performance.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium text-muted-foreground">Your Scaled Score</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-6xl font-bold ${passed ? 'text-accent' : 'text-destructive'}`}>
                {scaledScore}
              </p>
              <p className="text-sm text-muted-foreground">out of 250</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium text-muted-foreground">Passing Score</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-6xl font-bold text-primary">
                {PASSING_SCORE}
              </p>
               <p className="text-sm text-muted-foreground">minimum required to pass</p>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4 text-center">Section Breakdown</h3>
          <div className="space-y-4">
            {SECTIONS_ORDER.map(sectionName => {
              const score = sectionScores[sectionName];
              if (!score || score.total === 0) return null;
              return (
                <div key={sectionName}>
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-medium">{sectionName}</p>
                    <p className="text-sm text-muted-foreground">{score.correct} / {score.total} correct</p>
                  </div>
                  <Progress value={score.percentage} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center pt-4">
          <Button asChild>
            <Link href="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
