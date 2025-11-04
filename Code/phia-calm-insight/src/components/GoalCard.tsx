import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface GoalCardProps {
  icon: LucideIcon;
  title: string;
  target: string;
  current: number;
  total: number;
  encouragement: string;
  delay?: number;
}

export default function GoalCard({
  icon: Icon,
  title,
  target,
  current,
  total,
  encouragement,
  delay = 0,
}: GoalCardProps) {
  const percentage = Math.min((current / total) * 100, 100);

  return (
    <Card
      className="p-5 shadow-soft hover:shadow-glow transition-smooth animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-secondary/20">
          <Icon className="w-5 h-5 text-secondary-foreground" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-medium">{title}</h3>
          <p className="text-xs text-muted-foreground">{target}</p>
        </div>
      </div>

      <Progress value={percentage} className="h-2 mb-3" />

      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-muted-foreground">
          {current} / {total}
        </span>
        <span className="text-xs font-medium text-secondary-foreground">
          {percentage.toFixed(0)}%
        </span>
      </div>

      <p className="text-xs text-muted-foreground italic">{encouragement}</p>
    </Card>
  );
}
