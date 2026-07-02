import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TagListProps = {
  labels: string[];
  className?: string;
};

export function TagList({ labels, className }: TagListProps) {
  if (labels.length === 0) return null;
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {labels.map((label) => (
        <Badge
          key={label}
          variant="outline"
          className="rounded-full border-border/80 bg-muted/40 px-2.5 py-0.5 text-xs font-normal text-muted-foreground"
        >
          {label}
        </Badge>
      ))}
    </div>
  );
}
