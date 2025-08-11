
import ExamClient from './components/exam-client';

export default function ExamPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto py-8">
      <ExamClient examId={params.id} />
    </div>
  );
}
