
"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { SECTIONS_ORDER } from "@/lib/mock-data";
import { Question } from "@/lib/types";
import { writeBatch, collection, doc } from "firebase/firestore";
import { Upload, Loader2 } from "lucide-react";
import Papa from "papaparse";
import React, { useState, useRef } from "react";

interface ImportQuestionsButtonProps {
    onSuccess: () => void;
}

export default function ImportQuestionsButton({ onSuccess }: ImportQuestionsButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isImporting, setIsImporting] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            setFile(event.target.files[0]);
        }
    };

    const handleImport = async () => {
        if (!file) {
            toast({
                variant: 'destructive',
                title: "No File Selected",
                description: "Please select a CSV file to import.",
            });
            return;
        }

        setIsImporting(true);

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: async (results) => {
                try {
                    const newQuestions: Omit<Question, 'id'>[] = results.data.map((row: any) => {
                        const choices = row.choices ? String(row.choices).split('|') : [];
                        const maxPlays = row.maxPlays ? parseInt(row.maxPlays, 10) : 0;
                        
                        if (!SECTIONS_ORDER.includes(row.section)) {
                            throw new Error(`Invalid section found: ${row.section}`);
                        }
                        if (!row.questionText || !row.correctAnswer || choices.length < 2) {
                           throw new Error(`Invalid data found for question: ${row.questionText || 'Unknown'}`);
                        }

                        return {
                            section: row.section,
                            questionText: row.questionText,
                            choices: choices,
                            correctAnswer: row.correctAnswer,
                            explanation: row.explanation || '',
                            audioUrl: row.audioUrl || '',
                            imageUrl: row.imageUrl || '',
                            allowReview: String(row.allowReview).toLowerCase() === 'true',
                            maxPlays: isNaN(maxPlays) ? 0 : maxPlays,
                        };
                    });

                    const batch = writeBatch(db);
                    const questionsCollection = collection(db, "questions");

                    newQuestions.forEach(question => {
                        const docRef = doc(questionsCollection);
                        batch.set(docRef, question);
                    });

                    await batch.commit();

                    toast({
                        title: "Import Successful",
                        description: `${newQuestions.length} questions have been added to the bank.`,
                    });
                    setIsOpen(false);
                    setFile(null);
                    if(fileInputRef.current) fileInputRef.current.value = "";
                    onSuccess();
                } catch (error: any) {
                    console.error("Import error:", error);
                    toast({
                        variant: 'destructive',
                        title: "Import Failed",
                        description: error.message || "An error occurred during the import process.",
                    });
                } finally {
                    setIsImporting(false);
                }
            },
            error: (error: any) => {
                 toast({
                    variant: 'destructive',
                    title: "Parsing Failed",
                    description: error.message,
                });
                setIsImporting(false);
            }
        });
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline">
                    <Upload className="mr-2 h-4 w-4" />
                    Import CSV
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Import Questions from CSV</DialogTitle>
                    <DialogDescription>
                        Select a CSV file to bulk-upload questions. The file must have columns: section, questionText, choices (pipe-separated), correctAnswer, explanation, audioUrl, imageUrl, allowReview, maxPlays.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid w-full max-w-sm items-center gap-1.5 py-4">
                    <Label htmlFor="csv-file">CSV File</Label>
                    <Input id="csv-file" type="file" accept=".csv" onChange={handleFileChange} ref={fileInputRef} />
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline" disabled={isImporting}>Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleImport} disabled={isImporting || !file}>
                        {isImporting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                        Import
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
