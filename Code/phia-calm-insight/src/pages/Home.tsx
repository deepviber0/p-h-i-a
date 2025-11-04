import { useEffect, useState } from "react";
import axios from "axios";
import { Activity, Moon, Footprints, Zap, Target } from "lucide-react";
import HealthCard from "@/components/HealthCard";
import GoalCard from "@/components/GoalCard";
import heroImage from "@/assets/hero-wellness.jpg";

const Home = () => {
  const [metrics, setMetrics] = useState<any[]>([]);

  // 🧠 Fetch metrics from FastAPI
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/metrics")
      .then((res) => setMetrics(res.data.metrics))
      .catch((err) => console.error("Error fetching metrics:", err));
  }, []);

  // 🕒 Greeting logic
  const currentHour = new Date().getHours();
  const getGreeting = () => {
    if (currentHour < 12) return "Good morning";
    if (currentHour < 18) return "Good afternoon";
    return "Good evening";
  };
  const getTimeEmoji = () => {
    if (currentHour < 12) return "🌅";
    if (currentHour < 18) return "☀️";
    return "🌙";
  };

  // 🎯 Helper to get metric by category
 

const getMetricValue = (name: string) => {
  if (!metrics || !Array.isArray(metrics)) return 0;
  const found = metrics.find((m) => m.name === name);
  return found ? found.value : 0;
};

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8">
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden shadow-glow">
        <img
          src={heroImage}
          alt="Wellness"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex items-end p-8">
          <div className="animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-semibold mb-2">
              {getGreeting()}, Umar {getTimeEmoji()}
            </h1>
            <p className="text-muted-foreground text-lg">
              Here's how your body feels today
            </p>
          </div>
        </div>
      </div>

      {/* Health Pulse Cards */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Your Health Pulse</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <HealthCard
            icon={Activity}
            title="Heartbeat"
            value={`${getMetricValue("Heartbeat")}`}
            unit="bpm"
            insight="Resting rate is optimal"
            trend="stable"
            delay={0}
          />
          <HealthCard
            icon={Moon}
            title="Sleep"
            value={`${getMetricValue("Sleep")}h`}
            insight="A little below average"
            trend="down"
            delay={100}
          />
          <HealthCard
            icon={Footprints}
            title="Steps Today"
            value={`${getMetricValue("Steps")} steps`}
            insight="You're on a good pace"
            trend="up"
            delay={200}
          />
          <HealthCard
            icon={Zap}
            title="Energy Level"
            value={`${getMetricValue("Energy")}%`}
            unit="%"
            insight="Feeling strong today"
            trend="up"
            delay={300}
          />
        </div>
      </section>

      {/* Daily Goals */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Today's Goals</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <GoalCard
            icon={Moon}
            title="Sleep Average"
            target="7 hours"
            current={getMetricValue("Sleep")}
            total={7}
            encouragement="You're almost there 🌱"
            delay={0}
          />
          <GoalCard
            icon={Footprints}
            title="Daily Steps"
            target="6,000 steps"
            current={getMetricValue("Steps")}
            total={6000}
            encouragement="Keep moving 💪"
            delay={100}
          />
          <GoalCard
            icon={Target}
            title="Hydration"
            target="2 liters"
            current={1.4}
            total={2}
            encouragement="Stay refreshed 💧"
            delay={200}
          />
        </div>
      </section>

      {/* Footer Quote */}
      <div className="text-center py-8">
        <p className="text-sm text-muted-foreground italic">
          "PHIA listens to your body, so you can listen to your life."
        </p>
      </div>
    </div>
  );
};

export default Home;
