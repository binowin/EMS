"use client";

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Question } from '@/lib/types';
import { SECTIONS_ORDER } from '@/lib/mock-data'; // This should be a shared config
import { Trash2 } from 'lucide-react';
import React from 'react';

const questionFormSchema = z.object({
  questionText: z.string().min(10, 'Question text must be at least 10 characters.'),
  section: z.enum(['Script and Vocabulary', 'Conversation and Expression', 'Listening Comprehension', 'Reading Comprehension']),
  choices: z.array(z.object({ value: z.string().min(1, 'Choice cannot be empty.') })).min(2, 'Must have at least 2 choices.'),
  correctAnswer: z.string().min(1, 'Please set a correct answer.'),
  explanation: z.string().optional(),
  audioUrl: z.string().url().optional().or(z.literal('')),
  imageUrl: z.string().url().optional().or(z.literal('')),
});

type QuestionFormValues = z.infer<typeof questionFormSchema>;

interface QuestionFormProps {
  question?: Question;
  trigger: React.ReactNode;
}

export default function QuestionForm({ question, trigger }: QuestionFormProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const defaultValues: Partial<QuestionFormValues> = question
    ? {
        ...question,
        choices: question.choices.map(c => ({ value: c })),
      }
    : {
        questionText: '',
        section: 'Script and Vocabulary',
        choices: [{ value: '' }, { value: '' }],
        correctAnswer: '',
      };

  const form = useForm<QuestionFormValues>({
    resolver: zodResolver(questionFormSchema),
    defaultValues,
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "choices"
  });

  function onSubmit(data: QuestionFormValues) {
    // In a real app, this would be a server action
    console.log('Form submitted:', data);
    setIsOpen(false);
    form.reset();
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>{question ? 'Edit Question' : 'Add New Question'}</DialogTitle>
          <DialogDescription>
            Fill in the details for the exam question. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="questionText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Question Text</FormLabel>
                  <FormControl>
                    <Textarea placeholder="E.g., 「山」の正しい読み方はどれですか。" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="section"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Section</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a section" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {['Script and Vocabulary', 'Conversation and Expression', 'Listening Comprehension', 'Reading Comprehension'].map(section => (
                        <SelectItem key={section} value={section}>{section}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <div>
                <Label>Choices</Label>
                <div className="space-y-2 mt-2">
                {fields.map((field, index) => (
                    <FormField
                    key={field.id}
                    control={form.control}
                    name={`choices.${index}.value`}
                    render={({ field }) => (
                        <FormItem>
                            <div className="flex items-center gap-2">
                                <FormControl>
                                    <Input {...field} placeholder={`Choice ${index + 1}`} />
                                </FormControl>
                                <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 2}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                ))}
                </div>
                <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => append({ value: "" })}>
                    Add Choice
                </Button>
            </div>
            
             <FormField
              control={form.control}
              name="correctAnswer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correct Answer</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select the correct answer" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {form.watch('choices').map((choice, index) => (
                         choice.value && <SelectItem key={index} value={choice.value}>{choice.value}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
               <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
