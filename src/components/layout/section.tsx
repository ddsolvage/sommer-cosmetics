import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

type SectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  className?: string;
};

export function Section({ children, className, ...props }: SectionProps) {
  return (
    <section className={cn("py-12 md:py-20 lg:py-24", className)} {...props}>
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
