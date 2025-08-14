
"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Question } from "@/lib/types";
import { Download } from "lucide-react";
import Papa from "papaparse";

interface DownloadQuestionsButtonProps {
    questions: Question[];
    disabled: boolean;
}

export default function DownloadQuestionsButton({ questions, disabled }: DownloadQuestionsButtonProps) {
    const { toast } = useToast();

    const handleDownload = () => {
        if (questions.length === 0) {
            toast({
                variant: 'destructive',
                title: "No Questions",
                description: "There are no questions to download.",
            });
            return;
        }

        const dataToExport = questions.map(q => ({
            section: q.section,
            questionText: q.questionText,
            choices: q.choices.join('|'), // Pipe-separated choices
            correctAnswer: q.correctAnswer,
            explanation: q.explanation || '',
            audioUrl: q.audioUrl || '',
            imageUrl: q.imageUrl || '',
            allowReview: q.allowReview,
            maxPlays: q.maxPlays,
        }));

        const csv = Papa.unparse(dataToExport);
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "question_bank.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    return (
        <Button onClick={handleDownload} disabled={disabled || questions.length === 0} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download CSV
        </Button>
    )
}
