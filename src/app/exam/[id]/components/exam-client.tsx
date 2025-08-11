
"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Exam, Question, Answer, ExamSection } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { AlertTriangle, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import QuestionDisplay from './question-display';
import ResultsDisplay from './results-display';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

const EXAM_DURATION = 60 * 60; // 60 minutes in seconds

const SECTIONS_ORDER: ExamSection[] = [
  'Script and Vocabulary',
  'Conversation and Expression',
  'Listening Comprehension',
  'Reading Comprehension',
];

export default function ExamClient({ exam }: { exam: Exam }) {
  const { user } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
  const [examFinished, setExamFinished] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sections = useMemo(() => {
    return SECTIONS_ORDER.map(sectionName => ({
      name: sectionName,
      questions: exam.questions.filter(q => q.section === sectionName)
    }));
  }, [exam.questions]);

  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);

  const currentSection = sections[currentSectionIndex];
  const questionsInCurrentSection = currentSection.questions;
  const currentQuestionInSectionIndex = useMemo(() => {
    let cumulativeQuestions = 0;
    for (let i = 0; i < currentSectionIndex; i++) {
      cumulativeQuestions += sections[i].questions.length;
    }
    return currentQuestionIndex - cumulativeQuestions;
  }, [currentQuestionIndex, currentSectionIndex, sections]);

  const currentQuestion = exam.questions[currentQuestionIndex];

  useEffect(() => {
    if (examFinished || isSubmitting) return;

    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timer);
          finishExam();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [examFinished, isSubmitting]);

  const handleAnswer = (questionId: string, selectedAnswer: string) => {
    setAnswers(prev => {
      const existingAnswerIndex = prev.findIndex(a => a.questionId === questionId);
      if (existingAnswerIndex > -1) {
        const newAnswers = [...prev];
        newAnswers[existingAnswerIndex] = { questionId, selectedAnswer };
        return newAnswers;
      }
      return [...prev, { questionId, selectedAnswer }];
    });
  };
  
  const finishExam = useCallback(async () => {
    if (isSubmitting || examFinished) return;
    setIsSubmitting(true);

    const correctAnswers = answers.filter(answer => {
      const question = exam.questions.find(q => q.id === answer.questionId);
      return question && question.correctAnswer === answer.selectedAnswer;
    }).length;
    
    const totalQuestions = exam.questions.length;
    const percentageCorrect = totalQuestions > 0 ? (correctAnswers / totalQuestions) : 0;
    const scaledScore = Math.round(10 + (percentageCorrect * 240));
    const passed = scaledScore >= 200;

    if (user) {
      try {
        await addDoc(collection(db, "results"), {
          studentId: user.uid,
          studentName: user?.name || "Anonymous",
          examId: exam.id,
          examTitle: exam.title,
          score: scaledScore,
          passed: passed,
          date: Date.now(),
        });
      } catch (error) {
        console.error("Error saving results: ", error);
        // Optionally show an error to the user
      }
    }

    setExamFinished(true);
    setIsSubmitting(false);
  }, [answers, exam, user, isSubmitting, examFinished]);

  const goToNextQuestion = () => {
    if (currentQuestionIndex < exam.questions.length - 1) {
      const nextQuestionIndex = currentQuestionIndex + 1;
      const nextQuestion = exam.questions[nextQuestionIndex];

      if (nextQuestion.section !== currentQuestion.section) {
        setCurrentSectionIndex(prev => prev + 1);
      }
      setCurrentQuestionIndex(nextQuestionIndex);
    } else {
      finishExam();
    }
  };

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      const prevQuestionIndex = currentQuestionIndex - 1;
      const prevQuestion = exam.questions[prevQuestionIndex];
      
      if(prevQuestion.section !== currentQuestion.section) {
         setCurrentSectionIndex(prev => prev - 1);
      }
      setCurrentQuestionIndex(prevQuestionIndex);
    }
  };
  
  const progress = (currentQuestionIndex / exam.questions.length) * 100;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  if (examFinished) {
    return <ResultsDisplay exam={exam} answers={answers} />;
  }

  const isFirstQuestionOfSection = currentQuestionInSectionIndex === 0;
  const isReviewAllowed = currentQuestion.allowReview;
  const isFirstQuestionOfExam = currentQuestionIndex === 0;

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-2xl font-headline">{exam.title}</CardTitle>
            <p className="text-muted-foreground">{currentSection.name}</p>
          </div>
          <div className="flex items-center gap-4 text-lg font-medium bg-secondary text-secondary-foreground rounded-lg px-4 py-2">
            <Clock className="h-6 w-6" />
            <span>{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
          </div>
        </div>
        <Progress value={progress} className="mt-4" />
        <p className="text-right text-sm text-muted-foreground mt-1">Question {currentQuestionIndex + 1} of {exam.questions.length}</p>
      </CardHeader>
      <CardContent>
        <QuestionDisplay
          question={currentQuestion}
          onAnswer={handleAnswer}
          userAnswer={answers.find(a => a.questionId === currentQuestion.id)?.selectedAnswer}
        />
        
        <div className="mt-8 flex justify-between items-center">
          <Button 
            onClick={goToPreviousQuestion} 
            disabled={isFirstQuestionOfSection || !isReviewAllowed || isFirstQuestionOfExam}
            variant="outline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous
          </Button>
          
          <div className="flex items-center gap-4">
             {currentQuestionIndex === exam.questions.length - 1 ? (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button size="lg" className="bg-accent hover:bg-accent/90" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting...' : 'Finish Exam'}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure you want to finish the exam?</AlertDialogTitle>
                      <AlertDialogDescription>
                        You cannot go back once you submit. Please review your answers before finishing.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                       <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={finishExam} className="bg-accent hover:bg-accent/90" disabled={isSubmitting}>
                         {isSubmitting ? 'Submitting...' : 'Yes, finish exam'}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
             ) : (
                <Button onClick={goToNextQuestion} size="lg">
                  Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
             )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
