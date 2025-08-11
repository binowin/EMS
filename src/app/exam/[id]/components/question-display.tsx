
"use client";

import { useState, useEffect } from 'react';
import type { Question } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Volume2, PlayCircle, AlertCircle } from 'lucide-react';

interface QuestionDisplayProps {
  question: Question;
  onAnswer: (questionId: string, selectedAnswer: string) => void;
  userAnswer?: string;
}

export default function QuestionDisplay({ question, onAnswer, userAnswer }: QuestionDisplayProps) {
  const [playCount, setPlayCount] = useState(0);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (question.audioUrl) {
      const audioInstance = new Audio(question.audioUrl);
      setAudio(audioInstance);
    }
    // Reset play count when question changes
    setPlayCount(0);

    // Cleanup audio element on component unmount
    return () => {
      if (audio) {
        audio.pause();
        setAudio(null);
      }
    };
  }, [question.id, question.audioUrl]);

  const handlePlayAudio = () => {
    if (audio && playCount < question.maxPlays) {
      audio.currentTime = 0;
      audio.play();
      setPlayCount(prev => prev + 1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-lg font-semibold">{question.questionText}</p>
        {question.imageUrl && (
          <div className="my-4">
            <img src={question.imageUrl} alt="Question visual aid" className="rounded-lg max-w-full h-auto mx-auto" />
          </div>
        )}
        {question.audioUrl && (
          <div className="flex items-center gap-4 my-4 p-4 bg-secondary rounded-lg">
            <Volume2 className="h-8 w-8 text-primary" />
            <div>
              <p className="font-medium">Listen to the audio.</p>
              <Button onClick={handlePlayAudio} disabled={playCount >= question.maxPlays} size="sm" className="mt-2">
                <PlayCircle className="mr-2 h-4 w-4" />
                Play ({question.maxPlays - playCount} left)
              </Button>
            </div>
          </div>
        )}
      </div>

      <RadioGroup
        value={userAnswer}
        onValueChange={(value) => onAnswer(question.id, value)}
        className="space-y-3"
      >
        {question.choices.map((choice, index) => (
          <Label
            key={index}
            htmlFor={`${question.id}-${index}`}
            className={`flex items-center space-x-3 border rounded-lg p-4 transition-all hover:bg-secondary/50 cursor-pointer ${userAnswer === choice ? 'border-primary bg-secondary' : ''}`}
          >
            <RadioGroupItem value={choice} id={`${question.id}-${index}`} />
            <span className="text-base">{choice}</span>
          </Label>
        ))}
      </RadioGroup>

      {!question.allowReview && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground p-3 bg-muted rounded-lg">
          <AlertCircle className="h-5 w-5" />
          <span>You cannot return to this question after moving to the next one.</span>
        </div>
      )}
    </div>
  );
}
