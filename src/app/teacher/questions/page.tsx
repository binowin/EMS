
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import QuestionTable from "./components/question-table";
import { useEffect, useState, useCallback } from "react";
import type { Question } from "@/lib/types";
import { collection, onSnapshot, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Skeleton } from "@/components/ui/skeleton";

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchQuestions = useCallback(() => {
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
  }, [])

  useEffect(() => {
    const unsubscribe = fetchQuestions();
    return () => unsubscribe();
  }, [fetchQuestions]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2 font-headline">Question Bank</h1>
      <p className="text-muted-foreground mb-6">
        Manage all questions for your exams here.
      </p>
      
      <Card>
        <CardHeader>
            <CardTitle>All Questions</CardTitle>
            <CardDescription>View, create, edit, or delete questions.</CardDescription>
        </CardHeader>
        <CardContent>
            {loading ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : (
              <QuestionTable data={questions} onSuccess={fetchQuestions} />
            )}
        </CardContent>
      </Card>
    </div>
  );
}
