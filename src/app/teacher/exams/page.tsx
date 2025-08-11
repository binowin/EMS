
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Exam } from "@/lib/types";
import { MoreHorizontal, PlusCircle, Archive, FileUp, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useState, useEffect, useCallback } from "react";
import { collection, query, onSnapshot, doc, updateDoc, deleteDoc, getCountFromServer, writeBatch } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Skeleton } from "@/components/ui/skeleton";
import ExamForm from "./components/exam-form";
import { useToast } from "@/hooks/use-toast";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { sampleExamsForSeeding } from "@/lib/mock-data";
import { useAuth } from "@/hooks/use-auth";

export default function ExamsPage() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { user } = useAuth();

  const fetchExams = useCallback(() => {
    // This function is defined to be used as a callback on success operations.
  }, []);

  useEffect(() => {
    if (!user) {
        // Wait for user to be authenticated
        setLoading(false);
        return;
    }
    
    setLoading(true);
    
    const examsCollection = collection(db, "exams");
    
    const seedAndFetch = async () => {
        try {
            const snapshot = await getCountFromServer(examsCollection);
            
            if (snapshot.data().count === 0) {
                toast({ title: "No exams found.", description: "Seeding sample exams..." });
                const batch = writeBatch(db);
                sampleExamsForSeeding.forEach((exam) => {
                    const docRef = doc(collection(db, "exams"));
                    batch.set(docRef, exam);
                });
                await batch.commit();
                toast({ title: "Sample exams added successfully!" });
            }
        } catch (error) {
            console.error("Error seeding exams: ", error);
            toast({
                variant: "destructive",
                title: "Error seeding data",
                description: "Could not seed sample exams. Check Firestore permissions.",
            });
        }

        const q = query(examsCollection);
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const examsData: Exam[] = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
            } as Exam));
            setExams(examsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching exams:", error);
            setLoading(false);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to fetch exams from the database."
            });
        });

        return unsubscribe;
    };

    let unsubscribe: (() => void) | undefined;
    seedAndFetch().then(unsub => {
        if (unsub) {
            unsubscribe = unsub;
        }
    });

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [user, toast]);

  const handleToggleArchive = async (exam: Exam) => {
    const newStatus = exam.status === 'active' ? 'archived' : 'active';
    try {
      const examRef = doc(db, 'exams', exam.id);
      await updateDoc(examRef, { status: newStatus });
      toast({
        title: 'Success',
        description: `Exam has been ${newStatus === 'active' ? 'published' : 'archived'}.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update exam status.',
      });
    }
  };

  const handleDelete = async (examId: string) => {
    try {
      await deleteDoc(doc(db, "exams", examId));
      toast({
        title: "Exam Deleted",
        description: "The exam has been successfully deleted.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete the exam.",
      });
    }
  };


  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
            <h1 className="text-3xl font-bold mb-2 font-headline">Exam Management</h1>
            <p className="text-muted-foreground">
                Create, publish, and archive exams.
            </p>
        </div>
        <ExamForm 
          trigger={
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Exam
            </Button>
          }
          onSuccess={fetchExams}
        />
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>All Exams</CardTitle>
            <CardDescription>A list of all exams in the system.</CardDescription>
        </CardHeader>
        <CardContent>
           {loading ? (
             <div className="space-y-4">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
           ) : (
             <div className="rounded-md border">
              {exams.length > 0 ? exams.map((exam) => (
                  <div key={exam.id} className="flex items-center justify-between p-4 border-b">
                      <div>
                          <p className="font-semibold">{exam.title}</p>
                          <p className="text-sm text-muted-foreground">
                              {exam.questions.length} questions - Status: <span className={`capitalize font-medium ${exam.status === 'active' ? 'text-accent' : 'text-muted-foreground'}`}>{exam.status}</span>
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
                              <ExamForm 
                                exam={exam}
                                trigger={
                                  <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                      Edit
                                  </DropdownMenuItem>
                                }
                                onSuccess={fetchExams}
                              />
                              <DropdownMenuItem onClick={() => handleToggleArchive(exam)}>
                                {exam.status === 'active' ? <Archive className="mr-2 h-4 w-4" /> : <FileUp className="mr-2 h-4 w-4" />}
                                {exam.status === 'active' ? 'Archive' : 'Publish'}
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-destructive" onSelect={(e) => e.preventDefault()}>
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the exam.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(exam.id)} className="bg-destructive hover:bg-destructive/90">
                                        Delete
                                    </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                               </AlertDialog>
                          </DropdownMenuContent>
                      </DropdownMenu>
                  </div>
              )) : (
                <div className="text-center p-8 text-muted-foreground">No exams found.</div>
              )}
             </div>
           )}
        </CardContent>
      </Card>
    </div>
  );
}
