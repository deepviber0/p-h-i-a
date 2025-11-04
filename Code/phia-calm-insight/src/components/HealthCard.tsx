import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface HealthCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  unit?: string;
  insight?: string;
  trend?: "up" | "down" | "stable";
  delay?: number;
}

export default function HealthCard({
  icon: Icon,
  title,
  value,
  unit,
  insight,
  trend,
  delay = 0,
}: HealthCardProps) {
  const trendColors = {
    up: "text-secondary",
    down: "text-destructive",
    stable: "text-muted-foreground",
  };

  return (
    <Card
      className="p-6 shadow-soft hover:shadow-glow transition-smooth animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-2xl bg-primary/20">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        {trend && (
          <div className={`text-xs font-medium ${trendColors[trend]}`}>
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}
          </div>
        )}
      </div>
      
      <h3 className="text-sm text-muted-foreground mb-2">{title}</h3>
      
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-3xl font-semibold">{value}</span>
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </div>
      
      {insight && (
        <p className="text-xs text-muted-foreground leading-relaxed">{insight}</p>
      )}
    </Card>
  );
}
