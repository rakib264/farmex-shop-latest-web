import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
};

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.32em] text-primary before:h-3 before:w-0.5 before:rounded-full before:bg-primary before:content-['']",
        className,
      )}
    >
      {children}
    </p>
  );
}
