
"use client";

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Question } from '@/lib/types';
import { SECTIONS_ORDER } from '@/lib/mock-data';
import { Loader2, Trash2 } from 'lucide-react';
import React, { useEffect } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { addDoc, collection, doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const questionFormSchema = z.object({
  questionText: z.string().min(10, 'Question text must be at least 10 characters.'),
  section: z.enum(SECTIONS_ORDER),
  choices: z.array(z.object({ value: z.string().min(1, 'Choice cannot be empty.') })).min(2, 'Must have at least 2 choices.'),
  correctAnswer: z.string().min(1, 'Please set a correct answer.'),
  explanation: z.string().optional(),
  audioUrl: z.string().url().optional().or(z.literal('')),
  imageUrl: z.string().url().optional().or(z.literal('')),
  allowReview: z.boolean().default(true),
  maxPlays: z.number().min(0).default(0),
});

type QuestionFormValues = z.infer<typeof questionFormSchema>;

interface QuestionFormProps {
  question?: Question;
  trigger: React.ReactNode;
  onSuccess?: () => void;
}

const defaultValues: QuestionFormValues = {
    questionText: '',
    section: 'Script and Vocabulary',
    choices: [{ value: '' }, { value: '' }],
    correctAnswer: '',
    explanation: '',
    audioUrl: '',
    imageUrl: '',
    allowReview: true,
    maxPlays: 0,
};

export default function QuestionForm({ question, trigger, onSuccess }: QuestionFormProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<QuestionFormValues>({
    resolver: zodResolver(questionFormSchema),
    defaultValues,
    reValidateMode: "onChange",
  });
  
  useEffect(() => {
    if (isOpen) {
        form.reset(question ? {
            ...question,
            choices: question.choices.map(c => ({value: c}))
        } : defaultValues)
    }
  }, [isOpen, question, form])

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "choices"
  });

  async function onSubmit(data: QuestionFormValues) {
    setIsLoading(true);
    try {
      const questionData: Omit<Question, 'id'> = {
        questionText: data.questionText,
        section: data.section,
        choices: data.choices.map(c => c.value),
        correctAnswer: data.correctAnswer,
        allowReview: data.allowReview,
        maxPlays: data.maxPlays,
        explanation: data.explanation || '',
        audioUrl: data.audioUrl || '',
        imageUrl: data.imageUrl || '',
      };
      
      // Clean up empty optional fields so they are not saved in Firestore
      if (!questionData.explanation) delete (questionData as Partial<typeof questionData>).explanation;
      if (!questionData.audioUrl) delete (questionData as Partial<typeof questionData>).audioUrl;
      if (!questionData.imageUrl) delete (questionData as Partial<typeof questionData>).imageUrl;

      if (question) {
        const questionRef = doc(db, "questions", question.id);
        await setDoc(questionRef, questionData);
        toast({
          title: 'Success!',
          description: 'Question has been updated.',
        });
      } else {
        await addDoc(collection(db, "questions"), questionData);
        toast({
          title: 'Success!',
          description: 'New question has been added.',
        });
      }
      setIsOpen(false);
      onSuccess?.();
    } catch (error) {
      console.error("Error saving question: ", error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Could not save the question. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const section = form.watch('section');

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{question ? 'Edit Question' : 'Add New Question'}</DialogTitle>
          <DialogDescription>
            Fill in the details for the exam question. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pr-4">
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
                      {SECTIONS_ORDER.map(section => (
                        <SelectItem key={section} value={section}>{section}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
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
                  <Select onValueChange={field.onChange} value={field.value}>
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

            <FormField
              control={form.control}
              name="explanation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Explanation (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Explain why the correct answer is right." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {section === 'Listening Comprehension' && (
              <div className="p-4 border rounded-md space-y-4">
                <h4 className="font-medium">Listening Section Options</h4>
                <FormField
                  control={form.control}
                  name="audioUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Audio URL</FormLabel>
                      <FormControl>
                        <Input placeholder="https://example.com/audio.mp3" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="maxPlays"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Max Plays</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10))}/>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="allowReview"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          Allow Review
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
              </div>
            )}
             
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/image.png" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />


            <DialogFooter>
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
