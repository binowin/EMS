"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, PlusCircle, BarChart2, ArrowRight, BookOpen, Clock, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import type { UserRole } from "@/lib/types";

function StudentDashboard() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-4 font-headline">Welcome, Student!</h1>
      <p className="text-muted-foreground mb-8">Prepare for the JFT-Basic exam. When you're ready, start the simulation below.</p>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="text-primary" />
            About the JFT-Basic Exam
          </CardTitle>
          <CardDescription>The Japan Foundation Test for Basic Japanese (JFT-Basic) assesses the Japanese language skills needed for daily life communication.</CardDescription>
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
             <p>Results are given as a scaled score from 10 to 250. A score of 200 or more is required for passing.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Available Exams</CardTitle>
          <CardDescription>Select a practice exam to start.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-4">
              <FileText className="w-8 h-8 text-primary" />
              <div>
                <h3 className="font-semibold">JFT-Basic Practice Exam</h3>
                <p className="text-sm text-muted-foreground">~60 Questions, 60 Minutes</p>
              </div>
            </div>
            <Button asChild>
              <Link href="/exam/jft-basic-01">
                Start Exam <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function TeacherDashboard() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-4 font-headline">Teacher Dashboard</h1>
      <p className="text-muted-foreground mb-8">Manage your exams, questions, and view student results for the JFT-Basic.</p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Manage Questions</CardTitle>
            <PlusCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Question Bank</div>
            <p className="text-xs text-muted-foreground">
              Create, edit, and organize questions for all 4 sections of the JFT-Basic.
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
              Review performance (scaled score 10-250) and export results.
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
              Manage and publish JFT-Basic simulation exams for students.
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
