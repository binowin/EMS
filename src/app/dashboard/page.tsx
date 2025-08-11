
"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, PlusCircle, BarChart2, ArrowRight, BookOpen, Clock, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import type { Exam, UserRole } from "@/lib/types";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Skeleton } from "@/components/ui/skeleton";

function StudentDashboard() {
  const [activeExams, setActiveExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchActiveExams() {
      try {
        const q = query(collection(db, "exams"), where("status", "==", "active"));
        const querySnapshot = await getDocs(q);
        const examsData: Exam[] = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Exam));
        setActiveExams(examsData);
      } catch (error) {
        console.error("Error fetching active exams: ", error);
      } finally {
        setLoading(false);
      }
    }
    fetchActiveExams();
  }, []);

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-4 font-headline">Welcome, Student!</h1>
      <p className="text-muted-foreground mb-8">Prepare for your exams. When you're ready, start a simulation below.</p>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="text-primary" />
            About The Exam
          </CardTitle>
          <CardDescription>This exam assesses your skills across multiple sections.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>The exam is computer-based and covers four sections:</p>
           <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-inside">
                <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-accent" /> Script and Vocabulary</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-accent" /> Conversation and Expression</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-accent" /> Listening Comprehension</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-accent" /> Reading Comprehension</li>
            </ul>
            <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-5 w-5" />
                <span>Total time is 60 minutes for about 60 questions.</span>
            </div>
             <p>Results are given on a scaled score. A passing score must be achieved.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Available Exams</CardTitle>
          <CardDescription>Select a practice exam to start.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          ) : activeExams.length > 0 ? (
             <div className="space-y-4">
                {activeExams.map(exam => (
                  <div key={exam.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <FileText className="w-8 h-8 text-primary" />
                      <div>
                        <h3 className="font-semibold">{exam.title}</h3>
                        <p className="text-sm text-muted-foreground">{exam.questions.length} Questions, ~60 Minutes</p>
                      </div>
                    </div>
                    <Button asChild>
                      <Link href={`/exam/${exam.id}`}>
                        Start Exam <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No active exams are available at this time.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function TeacherDashboard() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-4 font-headline">Teacher Dashboard</h1>
      <p className="text-muted-foreground mb-8">Manage your exams, questions, and view student results.</p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Manage Questions</CardTitle>
            <PlusCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Question Bank</div>
            <p className="text-xs text-muted-foreground">
              Create, edit, and organize questions for all exam sections.
            </p>
            <Button variant="outline" size="sm" className="mt-4" asChild>
                <Link href="/teacher/questions">Go to Questions</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">View Results</CardTitle>
            <BarChart2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Student Analytics</div>
            <p className="text-xs text-muted-foreground">
              Review student performance and export results.
            </p>
             <Button variant="outline" size="sm" className="mt-4" asChild>
                <Link href="/teacher/results">View Results</Link>
            </Button>
          </CardContent>
        </Card>
         <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Exam Management</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Publish Exams</div>
            <p className="text-xs text-muted-foreground">
              Manage and publish simulation exams for students.
            </p>
             <Button variant="outline" size="sm" className="mt-4" asChild>
                <Link href="/teacher/exams">Manage Exams</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function DashboardPage() {
    const { user, role } = useAuth();

  if (!user) {
    return (
        <div className="flex items-center justify-center h-[calc(100vh-57px)]">
            <div className="text-center">
                <p className="text-lg">Loading user data...</p>
                <p className="text-sm text-muted-foreground">Please log in to continue.</p>
            </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      {role === 'student' ? <StudentDashboard /> : <TeacherDashboard />}
    </div>
  );
}
