import { useState, useEffect } from "react";

const URL_PROGRAMME = "https://api.can2025.ma/programme";

function ProgrammeCan() {
  const [matchs, setMatchs] = useState([]);
  const [recherche, setRecherche] = useState("");

  useEffect(() => {
    fetch(URL_PROGRAMME)
      .then((response) => {
        if (!response.ok) {
          throw new Error("API indisponible");
        }
        return response.json();
      })
      .catch(() => fetch("/programme.json").then((response) => response.json()))
      .then((data) => setMatchs(data));
  }, []);

  const matchsFiltres = matchs.filter((match) =>
    match.equipe1.toLowerCase().includes(recherche.toLowerCase()) ||
    match.equipe2.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <main>
      <h1>Programme des matchs – CAN Maroc 2025</h1>

      <label htmlFor="recherche">
        Rechercher le programme d'une équipe (ex : Maroc)
      </label>
      <input
        id="recherche"
        type="text"
        value={recherche}
        onChange={(event) => setRecherche(event.target.value)}
      />

      {matchsFiltres.map(match => (
        <div className="match" key={match.id}>
          <h2>{match.equipe1} vs {match.equipe2}</h2>
          <p>{match.date} à {match.heure}</p>
          <p>{match.stade} – {match.ville}</p>
        </div>
      ))}
    </main>
  );
}

export default ProgrammeCan;