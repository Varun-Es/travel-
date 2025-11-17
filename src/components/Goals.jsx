import React from 'react';
import './Goals.css';

const Goals = () => {
  const goals = [
    "Visit all 7 continents (4 down, 3 to go!)",
    "Try authentic local cuisine in at least 20 different countries",
    "Learn basic phrases in 5 different languages",
    "Document my travels through photography and journaling",
    "Travel sustainably and respect local cultures and environments"
  ];

  return (
    <section className="goals">
      <h2>My Travel Goals</h2>
      <div className="goals-list">
        {goals.map((goal, index) => (
          <div key={index} className="goal-item">
            <span className="goal-number">{index + 1}</span>
            <span className="goal-text">{goal}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Goals;