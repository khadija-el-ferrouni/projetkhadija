import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <h1>Gestion des Étudiants</h1>

      <p>
        Bienvenue dans notre application de gestion des étudiants.
      </p>

      <div className="home-buttons">
        <Link to="/login" className="btn">
          Se connecter
        </Link>

        <Link to="/students" className="btn">
          Voir les étudiants
        </Link>
      </div>
    </div>
  );
}