import type { SVGProps } from "react";

export default function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12 2L1 9l11 7 9-4.5V17h2V9L12 2zm0 8.5L5.5 7 12 4l6.5 3L12 10.5zM2 18h11v2H2v-2z"></path>
    </svg>
  );
}
