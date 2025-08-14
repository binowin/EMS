
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import QuestionTable from "./components/question-table";
import { useEffect, useState, useCallback } from "react";
import type { Question } from "@/lib/types";
import { collection, onSnapshot, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Skeleton } from "@/components/ui/skeleton";
import DownloadQuestionsButton from "./components/download-questions-button";
import ImportQuestionsButton from "./components/import-questions-button";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import QuestionForm from "@/app/instructor/questions/components/question-form";
import { Input } from "@/components/ui/input";

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  const fetchQuestions = useCallback(() => {
    // This is used as a callback, but onSnapshot handles live updates.
    // We can still trigger loading state if needed.
  }, []);

  useEffect(() => {
    setLoading(true);
    const q = query(collection(db, "questions"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const questionsData: Question[] = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Question));
      setQuestions(questionsData);
      setLoading(false);
    }, (error) => {
        console.error("Error fetching questions: ", error);
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredQuestions = questions.filter(question => 
    question.questionText.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2 font-headline">Question Bank</h1>
      <p className="text-muted-foreground mb-6">
        Manage all questions for your exams here.
      </p>
      
      <Card>
        <CardHeader>
            <CardTitle>All Questions</CardTitle>
            <CardDescription>View, create, edit, or delete questions. You can also import and export questions using CSV files.</CardDescription>
        </CardHeader>
        <CardContent>
             <div className="flex flex-wrap items-center justify-between gap-2 py-4">
                <Input
                placeholder="Filter questions..."
                value={filter}
                onChange={(event) =>
                    setFilter(event.target.value)
                }
                className="max-w-sm"
                />
                <div className="flex flex-wrap gap-2">
                    <DownloadQuestionsButton questions={questions} disabled={loading} />
                    <ImportQuestionsButton onSuccess={fetchQuestions} />
                    <QuestionForm trigger={
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Question
                        </Button>
                    } onSuccess={fetchQuestions} />
                </div>
            </div>
            {loading ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : (
              <QuestionTable data={filteredQuestions} onSuccess={fetchQuestions} />
            )}
        </CardContent>
      </Card>
    </div>
  );
}
