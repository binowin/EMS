import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ResultsTable from "./components/results-table";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import ExportButton from "./components/export-button";

// Mock data, in a real app this would be fetched from Firestore
const mockResults = [
  { id: "res1", studentName: "Taro Student", studentId: "student123", examTitle: "JFT-Basic Practice Exam", score: 225, passed: true, date: new Date("2023-10-26T10:00:00Z")},
  { id: "res2", studentName: "Hana Learner", studentId: "student456", examTitle: "JFT-Basic Practice Exam", score: 195, passed: false, date: new Date("2023-10-26T11:30:00Z")},
  { id: "res3", studentName: "Kenji Study", studentId: "student789", examTitle: "JFT-Basic Practice Exam", score: 250, passed: true, date: new Date("2023-10-27T09:00:00Z")},
];


export default function ResultsPage() {

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold font-headline">Student Results</h1>
            <p className="text-muted-foreground">Review and export student exam performance.</p>
        </div>
        <ExportButton data={mockResults} />
      </div>
      
      <Card>
        <CardContent className="pt-6">
            <ResultsTable data={mockResults} />
        </CardContent>
      </Card>
    </div>
  );
}
