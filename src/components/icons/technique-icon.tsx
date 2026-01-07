import { cn } from "@/lib/utils"

export function TechniqueIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0-0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(className)}
    >
      <path d="M14.5 4h-5L7 7l-4 1v2l3 1v3l-1 2h3l1-2v-3l3-1V8l-2-1Z" />
      <path d="M19 5h-1" />
      <path d="M22 8h-1" />
      <path d="M19 11h-1" />
      <path d="M17 19v-4" />
      <path d="m14 17-3 3" />
      <path d="m20 17-3 3" />
    </svg>
  )
}
