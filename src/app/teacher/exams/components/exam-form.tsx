
"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Exam, Question } from '@/lib/types';
import { Loader2, Trash2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { addDoc, collection, doc, setDoc, getDocs, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';

const examFormSchema = z.object({
  title: z.string().min(5, 'Exam title must be at least 5 characters.'),
  status: z.enum(['active', 'archived']),
  questionIds: z.array(z.string()).min(1, 'Please select at least one question.'),
});

type ExamFormValues = z.infer<typeof examFormSchema>;

interface ExamFormProps {
  exam?: Exam;
  trigger: React.ReactNode;
  onSuccess: () => void;
}

export default function ExamForm({ exam, trigger, onSuccess }: ExamFormProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);

  const form = useForm<ExamFormValues>({
    resolver: zodResolver(examFormSchema),
    defaultValues: {
      title: '',
      status: 'archived',
      questionIds: [],
    },
    reValidateMode: "onChange",
  });

  useEffect(() => {
    async function fetchQuestions() {
      if (!isOpen) return;
      setIsLoading(true);
      try {
        const q = query(collection(db, "questions"));
        const querySnapshot = await getDocs(q);
        const questionsData: Question[] = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Question));
        setAllQuestions(questionsData);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error fetching questions',
          description: 'Could not load questions from the bank.'
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchQuestions();
  }, [isOpen, toast]);
  
  useEffect(() => {
    if (isOpen && exam) {
      form.reset({
        title: exam.title,
        status: exam.status,
        questionIds: exam.questions.map(q => q.id),
      });
    } else if (isOpen) {
       form.reset({
          title: '',
          status: 'archived',
          questionIds: [],
        });
    }
  }, [exam, form, isOpen]);

  async function onSubmit(data: ExamFormValues) {
    setIsLoading(true);
    try {
        const selectedQuestions = allQuestions.filter(q => data.questionIds.includes(q.id));
      
        const examData = {
            title: data.title,
            status: data.status,
            questions: selectedQuestions,
        };

        if (exam) {
            const examRef = doc(db, "exams", exam.id);
            await setDoc(examRef, examData);
            toast({
            title: 'Success!',
            description: 'Exam has been updated.',
            });
        } else {
            await addDoc(collection(db, "exams"), examData);
            toast({
            title: 'Success!',
            description: 'New exam has been created.',
            });
        }
        setIsOpen(false);
        onSuccess();
    } catch (error) {
      console.error("Error saving exam: ", error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Could not save the exam. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{exam ? 'Edit Exam' : 'Create New Exam'}</DialogTitle>
          <DialogDescription>
            Fill in the details for the exam. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 overflow-hidden flex-grow flex flex-col">
            <div className="space-y-4 pr-4 overflow-y-auto">
                <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Exam Title</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., JFT-Basic Practice Exam 1" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select exam status" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="active">Active (Published)</SelectItem>
                            <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                    control={form.control}
                    name="questionIds"
                    render={() => (
                        <FormItem>
                        <div className="mb-4">
                            <FormLabel className="text-base">Question Bank</FormLabel>
                            <p className="text-sm text-muted-foreground">
                            Select the questions to include in this exam.
                            </p>
                        </div>
                        <ScrollArea className="h-72 w-full rounded-md border">
                             <div className="p-4">
                                {isLoading ? <p>Loading questions...</p> : allQuestions.map((question) => (
                                    <FormField
                                    key={question.id}
                                    control={form.control}
                                    name="questionIds"
                                    render={({ field }) => {
                                        return (
                                        <FormItem
                                            key={question.id}
                                            className="flex flex-row items-start space-x-3 space-y-0"
                                        >
                                            <FormControl>
                                            <Checkbox
                                                checked={field.value?.includes(question.id)}
                                                onCheckedChange={(checked) => {
                                                return checked
                                                    ? field.onChange([...(field.value || []), question.id])
                                                    : field.onChange(
                                                        field.value?.filter(
                                                        (value) => value !== question.id
                                                        )
                                                    )
                                                }}
                                            />
                                            </FormControl>
                                            <FormLabel className="font-normal w-full">
                                                <div className="flex justify-between items-center">
                                                   <span className="truncate pr-4" title={question.questionText}>{question.questionText}</span>
                                                   <span className="text-xs text-muted-foreground whitespace-nowrap">{question.section}</span>
                                                </div>
                                            </FormLabel>
                                        </FormItem>
                                        )
                                    }}
                                    />
                                ))}
                            </div>
                        </ScrollArea>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
            </div>

            <DialogFooter className="mt-auto pt-4 border-t">
               <DialogClose asChild>
                <Button type="button" variant="secondary" disabled={isLoading}>
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save changes
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
