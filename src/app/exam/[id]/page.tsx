import { getExamById } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import ExamClient from './components/exam-client';

export default function ExamPage({ params }: { params: { id: string } }) {
  const exam = getExamById(params.id);

  if (!exam) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8">
      <ExamClient exam={exam} />
    </div>
  );
}
