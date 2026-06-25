import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
};

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center border-l-2 border-leaf pl-3 font-display text-[10px] uppercase tracking-[0.4em] text-data",
        className,
      )}
    >
      {children}
    </p>
  );
}
