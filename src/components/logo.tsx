import type { SVGProps } from "react";
import { BookOpen } from 'lucide-react';

export default function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <BookOpen {...props} />
  );
}
