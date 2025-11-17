import React from 'react';
import './Destinations.css';

const Destinations = () => {
  const destinations = [
    {
      id: 1,
      name: "Santorini, Greece",
      continent: "Europe",
      attraction: "White-washed buildings & sunset views",
      why: "The stunning blue-domed churches against the white architecture and the breathtaking caldera views make this a photographer's paradise. I'm drawn to the rich history and the world-famous sunsets."
    },
    {
      id: 2,
      name: "Kyoto, Japan",
      continent: "Asia",
      attraction: "Ancient temples & cherry blossoms",
      why: "The perfect blend of traditional culture and natural beauty fascinates me. I want to experience the serene temples during cherry blossom season and participate in authentic tea ceremonies."
    },
    {
      id: 3,
      name: "Machu Picchu, Peru",
      continent: "South America",
      attraction: "Incan citadel in the Andes",
      why: "This ancient wonder represents incredible human achievement and engineering. The mystery surrounding its construction and the breathtaking mountain scenery make it a must-visit for any adventure seeker."
    },
    {
      id: 4,
      name: "Safari in Serengeti, Tanzania",
      continent: "Africa",
      attraction: "Wildlife migration & vast plains",
      why: "Witnessing the Great Migration and seeing Africa's Big Five in their natural habitat would be an unforgettable experience. The raw beauty of the African wilderness calls to my adventurous spirit."
    }
  ];

  return (
    <section className="destinations">
      <h2>My Dream Destinations</h2>
      <div className="destinations-grid">
        {destinations.map(destination => (
          <div key={destination.id} className="destination-card">
            <h3>{destination.name}</h3>
            <div className="destination-info">
              <p><strong>Continent:</strong> {destination.continent}</p>
              <p><strong>Main Attraction:</strong> {destination.attraction}</p>
              <p><strong>Why I Want to Visit:</strong> {destination.why}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Destinations;