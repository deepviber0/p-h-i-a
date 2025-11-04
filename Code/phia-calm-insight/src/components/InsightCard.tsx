import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

interface InsightCardProps {
  message: string;
  category?: string;
  delay?: number;
}

export default function InsightCard({ message, category, delay = 0 }: InsightCardProps) {
  return (
    <Card
      className="p-5 shadow-soft hover:shadow-glow transition-smooth animate-fade-in-up border-l-4 border-l-accent"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <div className="p-2 rounded-xl bg-accent/20">
            <Sparkles className="w-5 h-5 text-accent-foreground" />
          </div>
        </div>

        <div className="flex-1">
          {category && (
            <span className="text-xs font-medium text-accent-foreground uppercase tracking-wide mb-2 block">
              {category}
            </span>
          )}
          <p className="text-sm leading-relaxed text-foreground">{message}</p>
        </div>
      </div>
    </Card>
  );
}
