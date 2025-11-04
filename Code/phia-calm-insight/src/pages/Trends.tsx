import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Moon, Activity, Footprints } from "lucide-react";

const Trends = () => {
  const [viewMode, setViewMode] = useState<"data" | "insight">("data");
  const [metrics, setMetrics] = useState<any[]>([]);

  // 🧠 Fetch metrics from FastAPI
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/metrics")
      .then((res) => {
        setMetrics(res.data.metrics || []);
      })
      .catch((err) => console.error("Error fetching metrics:", err));
  }, []);

  // 🔍 Helper function to get value from metrics by name
  const getMetricValue = (name: string) => {
    const metric = metrics.find((m) => m.name === name);
    return metric ? metric.value : 0;
  };

  // 💤 Sleep Chart Data
  const sleepValue = getMetricValue("Sleep");
  const sleepData = [
    { day: "Mon", hours: sleepValue - 0.3 },
    { day: "Tue", hours: sleepValue },
    { day: "Wed", hours: sleepValue + 0.2 },
    { day: "Thu", hours: sleepValue - 0.1 },
    { day: "Fri", hours: sleepValue },
    { day: "Sat", hours: sleepValue + 0.4 },
    { day: "Sun", hours: sleepValue - 0.2 },
  ];

  // ❤️ Heart Rate Chart Data
  const heartValue = getMetricValue("Heartbeat");
  const heartRateData = [
    { day: "Mon", bpm: heartValue - 2 },
    { day: "Tue", bpm: heartValue },
    { day: "Wed", bpm: heartValue + 3 },
    { day: "Thu", bpm: heartValue - 1 },
    { day: "Fri", bpm: heartValue },
    { day: "Sat", bpm: heartValue + 2 },
    { day: "Sun", bpm: heartValue - 1 },
  ];

  // 👣 Steps Chart Data
  const stepsValue = getMetricValue("Steps");
  const stepsData = [
    { day: "Mon", steps: stepsValue - 200 },
    { day: "Tue", steps: stepsValue },
    { day: "Wed", steps: stepsValue - 500 },
    { day: "Thu", steps: stepsValue + 800 },
    { day: "Fri", steps: stepsValue - 100 },
    { day: "Sat", steps: stepsValue + 600 },
    { day: "Sun", steps: stepsValue - 400 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 animate-fade-in-up">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Your Trends</h1>
          <p className="text-muted-foreground">
            Track your health journey over time
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "data" ? "default" : "outline"}
            onClick={() => setViewMode("data")}
            className="rounded-2xl"
          >
            Data View
          </Button>
          <Button
            variant={viewMode === "insight" ? "default" : "outline"}
            onClick={() => setViewMode("insight")}
            className="rounded-2xl"
          >
            Insight View
          </Button>
        </div>
      </div>

      {/* Sleep Trend */}
      <Card className="p-6 shadow-soft animate-fade-in-up" style={{ animationDelay: "100ms" }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl bg-primary/20">
            <Moon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Sleep Patterns</h3>
            {viewMode === "insight" && (
              <p className="text-sm text-muted-foreground">
                Your sleep improved by 12% this week 🌙
              </p>
            )}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={sleepData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "0.75rem",
              }}
            />
            <Bar
              dataKey="hours"
              fill="hsl(var(--primary))"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Heart Rate Trend */}
      <Card className="p-6 shadow-soft animate-fade-in-up" style={{ animationDelay: "200ms" }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl bg-secondary/20">
            <Activity className="w-6 h-6 text-secondary-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Heart Rate</h3>
            {viewMode === "insight" && (
              <p className="text-sm text-muted-foreground">
                Resting heart rate is steady and healthy ❤️
              </p>
            )}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={heartRateData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "0.75rem",
              }}
            />
            <Line
              type="monotone"
              dataKey="bpm"
              stroke="hsl(var(--secondary))"
              strokeWidth={3}
              dot={{ fill: "hsl(var(--secondary))", r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Steps Trend */}
      <Card className="p-6 shadow-soft animate-fade-in-up" style={{ animationDelay: "300ms" }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl bg-accent/20">
            <Footprints className="w-6 h-6 text-accent-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Daily Steps</h3>
            {viewMode === "insight" && (
              <p className="text-sm text-muted-foreground">
                You're 15% more active than last week 💪
              </p>
            )}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={stepsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "0.75rem",
              }}
            />
            <Bar
              dataKey="steps"
              fill="hsl(var(--accent))"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default Trends;
