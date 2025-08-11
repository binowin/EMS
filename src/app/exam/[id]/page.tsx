
import { notFound } from 'next/navigation';
import ExamClient from './components/exam-client';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Exam } from '@/lib/types';


// This function can be uncommented if you need to use server-side rendering with dynamic data.
// For now, we fetch client-side in ExamClient, but this is a good pattern for SSR.
// export async function generateStaticParams() {
//   const examsCol = collection(db, 'exams');
//   const examsSnapshot = await getDocs(examsCol);
//   const exams = examsSnapshot.docs.map(doc => ({ id: doc.id }));
//   return exams;
// }

async function getExamFromFirestore(id: string): Promise<Exam | null> {
    try {
        const docRef = doc(db, "exams", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Exam;
        } else {
            console.log("No such document!");
            return null;
        }
    } catch (error) {
        console.error("Error getting document:", error);
        return null;
    }
}


export default async function ExamPage({ params }: { params: { id: string } }) {
  const exam = await getExamFromFirestore(params.id);

  if (!exam) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8">
      <ExamClient exam={exam} />
    </div>
  );
}
