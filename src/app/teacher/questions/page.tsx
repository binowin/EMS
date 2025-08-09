import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockExam } from "@/lib/mock-data";
import QuestionTable from "./components/question-table";

export default function QuestionsPage() {
  // In a real app, you would fetch questions from Firestore
  const questions = mockExam.questions;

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
            <QuestionTable data={questions} />
        </CardContent>
      </Card>
    </div>
  );
}
