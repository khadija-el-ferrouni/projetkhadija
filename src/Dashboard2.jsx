import { Link } from "react-router-dom";
import Navbar from "./navbar2";

export default function Dashboard() {
  const students = JSON.parse(localStorage.getItem("students")) || [];

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>Tableau de bord</h1>

        <div className="cards">
          <div className="card">
            <h2>{students.length}</h2>
            <p>Total étudiants</p>
          </div>

          <div className="card">
            <h2>1</h2>
            <p>Administrateur</p>
          </div>

          <div className="card">
            <h2>Gestion</h2>
            <p>Étudiants</p>
          </div>
        </div>

        <div className="dashboard-buttons">
          <Link to="/students" className="btn">
            Liste des étudiants
          </Link>

          <Link to="/students/add" className="btn">
            Ajouter un étudiant
          </Link>
        </div>
      </div>
    </>
  );
}