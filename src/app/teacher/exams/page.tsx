import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockExam } from "@/lib/mock-data";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function ExamsPage() {
  // In a real app, you would fetch exams from Firestore
  const exams = [mockExam];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
            <h1 className="text-3xl font-bold mb-2 font-headline">Exam Management</h1>
            <p className="text-muted-foreground">
                Create, publish, and archive exams.
            </p>
        </div>
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Exam
        </Button>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Published Exams</CardTitle>
            <CardDescription>A list of exams currently available to students.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="rounded-md border">
            {exams.map((exam) => (
                <div key={exam.id} className="flex items-center justify-between p-4 border-b">
                    <div>
                        <p className="font-semibold">{exam.title}</p>
                        <p className="text-sm text-muted-foreground">
                            {exam.questions.length} questions - Status: <span className="capitalize text-accent">{exam.status}</span>
                        </p>
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Archive</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            ))}
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
