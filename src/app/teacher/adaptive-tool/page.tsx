'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { adjustQuestionCount, AdjustQuestionCountOutput } from '@/ai/flows/adaptive-question-count';
import { Loader2, Wand2 } from 'lucide-react';

const formSchema = z.object({
  totalQuestions: z.number().min(20).max(100),
  scriptAndVocabTarget: z.number().min(5).max(40),
  conversationAndExpressionWeight: z.number().min(1).max(10),
  listeningComprehensionWeight: z.number().min(1).max(10),
  readingComprehensionWeight: z.number().min(1).max(10),
});

type FormValues = z.infer<typeof formSchema>;

export default function AdaptiveQuestionToolPage() {
  const { toast } = useToast();
  const [result, setResult] = useState<AdjustQuestionCountOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      totalQuestions: 60,
      scriptAndVocabTarget: 15,
      conversationAndExpressionWeight: 5,
      listeningComprehensionWeight: 5,
      readingComprehensionWeight: 5,
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await adjustQuestionCount(values);
      setResult(output);
      toast({
        title: 'Success!',
        description: 'Question counts have been adjusted.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Could not adjust question counts. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-headline flex items-center gap-2">
            <Wand2 className="w-6 h-6 text-primary" />
            Adaptive Question Count Tool
          </CardTitle>
          <CardDescription>
            Use AI to dynamically adjust the number of questions per section based on JFT-Basic guidelines. Set your targets and let the AI balance the exam structure.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="totalQuestions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Total Questions: {field.value}</FormLabel>
                    <FormControl>
                      <Slider
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                        min={20}
                        max={100}
                        step={1}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="scriptAndVocabTarget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Script & Vocabulary Target: {field.value}</FormLabel>
                    <FormControl>
                      <Slider
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                        min={5}
                        max={40}
                        step={1}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <p className="text-sm font-medium text-muted-foreground pt-4">Section Weights</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                        control={form.control}
                        name="conversationAndExpressionWeight"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Conversation: {field.value}</FormLabel>
                            <FormControl>
                            <Slider value={[field.value]} onValueChange={(vals) => field.onChange(vals[0])} min={1} max={10} step={1} />
                            </FormControl>
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="listeningComprehensionWeight"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Listening: {field.value}</FormLabel>
                            <FormControl>
                            <Slider value={[field.value]} onValueChange={(vals) => field.onChange(vals[0])} min={1} max={10} step={1} />
                            </FormControl>
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="readingComprehensionWeight"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Reading: {field.value}</FormLabel>
                            <FormControl>
                            <Slider value={[field.value]} onValueChange={(vals) => field.onChange(vals[0])} min={1} max={10} step={1} />
                            </FormControl>
                        </FormItem>
                        )}
                    />
                </div>

              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Adjust Counts
              </Button>
            </form>
          </Form>

          {result && (
            <div className="mt-10">
              <h3 className="text-xl font-semibold mb-4 font-headline">Adjusted Question Distribution</h3>
              <Card>
                <CardContent className="pt-6">
                   <ul className="space-y-3">
                        <li className="flex justify-between"><span>Script and Vocabulary:</span> <span className="font-bold">{result.scriptAndVocabulary}</span></li>
                        <li className="flex justify-between"><span>Conversation and Expression:</span> <span className="font-bold">{result.conversationAndExpression}</span></li>
                        <li className="flex justify-between"><span>Listening Comprehension:</span> <span className="font-bold">{result.listeningComprehension}</span></li>
                        <li className="flex justify-between"><span>Reading Comprehension:</span> <span className="font-bold">{result.readingComprehension}</span></li>
                         <li className="flex justify-between border-t pt-3 mt-3 font-bold"><span>Total:</span> <span>{Object.values(result).reduce((a,b) => a + b, 0)}</span></li>
                   </ul>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
