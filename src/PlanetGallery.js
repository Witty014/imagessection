import { useEffect, useState } from "react";
import PlanetCard from "./PlanetCard";

export default function PlanetGallery() {
  const [planets, setPlanets] = useState([]);

  useEffect(() => {
    fetch("https://api.le-systeme-solaire.net/rest/bodies/")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.bodies.filter((b) => b.isPlanet);

        // Add Pluto manually
        filtered.push({
          id: "pluto",
          englishName: "Pluto",
          semimajorAxis: 5906000000,
        });

        setPlanets(filtered);
      })
      .catch((error) => {
        console.log("API failed, using fallback:", error);

        // fallback data (NO BREAKING)
        setPlanets([
          { id: 1, englishName: "Mercury", semimajorAxis: 57900000 },
          { id: 2, englishName: "Venus", semimajorAxis: 108200000 },
          { id: 3, englishName: "Earth", semimajorAxis: 149600000 },
          { id: 4, englishName: "Mars", semimajorAxis: 227900000 },
          { id: 5, englishName: "Jupiter", semimajorAxis: 778500000 },
          { id: 6, englishName: "Saturn", semimajorAxis: 1433000000 },
          { id: 7, englishName: "Uranus", semimajorAxis: 2871000000 },
          { id: 8, englishName: "Neptune", semimajorAxis: 4495000000 },
          { id: 9, englishName: "Pluto", semimajorAxis: 5906000000 },
        ]);
      });
  }, []);

  return (
    <div>
      <h2 className="title">Visualizing the Differences Between Planets</h2>

      <p className="subtitle">
        Each Planet in Our Solar System has unique physical characteristics.
        Visual comparisons help highlight how vastly different terrestrial
        planets are from gas giants and ice giants.
      </p>

      <div className="gallery">
        {planets.map((planet) => (
          <PlanetCard
            key={planet.id}
            name={planet.englishName}
            distance={planet.semimajorAxis}
          />
        ))}
      </div>
    </div>
  );
}
