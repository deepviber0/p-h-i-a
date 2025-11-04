import React, { useEffect, useState } from "react";

function Goals() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/goals")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.goals) {
          setGoals(data.goals);
        } else {
          console.error("No 'goals' found in response:", data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching goals:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading your goals...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Goals</h2>
      <ul>
        {goals.length > 0 ? (
          goals.map((goal) => <li key={goal.id}>{goal.goal}</li>)
        ) : (
          <li>No goals found.</li>
        )}
      </ul>
    </div>
  );
}

export default Goals;
