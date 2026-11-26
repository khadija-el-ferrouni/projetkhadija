import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <h2>Gestion Étudiants</h2>

      <div className="nav-links">
        <Link to="/">Accueil</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/students">Étudiants</Link>
        <Link to="/students/add">Ajouter</Link>

        <button onClick={logout}>Déconnexion</button>
      </div>
    </nav>
  );
}