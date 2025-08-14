
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ResultsTable from "./components/results-table";
import ExportButton from "./components/export-button";
import { db } from '@/lib/firebase';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import type { ExamResult } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function ResultsPage() {
  const [results, setResults] = useState<ExamResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResults() {
      try {
        const q = query(collection(db, "results"), orderBy("date", "desc"));
        const querySnapshot = await getDocs(q);
        const resultsData: ExamResult[] = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as ExamResult));
        setResults(resultsData);
      } catch (error) {
        console.error("Error fetching results: ", error);
        // Handle error, maybe show a toast
      } finally {
        setLoading(false);
      }
    }

    fetchResults();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold font-headline">Student Results</h1>
            <p className="text-muted-foreground">Review and export student exam performance.</p>
        </div>
        <ExportButton data={results.map(r => ({ ...r, date: new Date(r.date).toISOString() }))} />
      </div>
      
      <Card>
        <CardContent className="pt-6">
            {loading ? (
                <div className="space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
            ) : (
                <ResultsTable data={results} />
            )}
        </CardContent>
      </Card>
    </div>
  );
}
