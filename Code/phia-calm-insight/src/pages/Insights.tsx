import { useEffect, useState } from "react";
import InsightCard from "@/components/InsightCard";
import { Sparkles } from "lucide-react";

const Insights = () => {
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/insights", {
          headers: {
            "Content-Type": "application/json",
          },
        });
        // Handle non-200 responses
        if (!res.ok) {
          console.error("Failed to fetch insights:", res.statusText);
          return;
        }

        const data = await res.json();

        // ✅ Ensure correct structure
        if (data && Array.isArray(data.insights)) {
          setInsights(data.insights);
        } else {
          console.warn("Invalid data structure:", data);
          setInsights([]);
        }
      } catch (err) {
        console.error("Error fetching insights:", err);
      }
    };

    fetchInsights();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 space-y-6">
      {/* Header */}
      <div className="text-center mb-8 animate-fade-in-up">
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-accent/20 mb-4">
          <Sparkles className="w-8 h-8 text-accent-foreground" />
        </div>
        <h1 className="text-3xl font-semibold mb-2">Your Insights</h1>
        <p className="text-muted-foreground">
          Understanding your health, in plain words
        </p>
      </div>

      {/* Insight Stream */}
      <div className="space-y-4">
        {insights.length > 0 ? (
          insights.map((insight, index) => (
            <InsightCard
              key={index}
              category={insight.category}
              message={insight.message}
              delay={index * 100}
            />
          ))
        ) : (
          <p className="text-center text-muted-foreground">
            No insights available yet.
          </p>
        )}
      </div>

      {/* Empty State Message */}
      <div
        className="text-center py-12 animate-fade-in-up"
        style={{ animationDelay: "500ms" }}
      >
        <p className="text-sm text-muted-foreground">
          More insights appear as PHIA learns about you
        </p>
      </div>
    </div>
  );
};

export default Insights;
