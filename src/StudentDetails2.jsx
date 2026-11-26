import { Link, useParams } from "react-router-dom";
import Navbar from "./navbar2";

export default function StudentDetails() {
  const { id } = useParams();

  const students =
    JSON.parse(localStorage.getItem("students")) || [];
  const student = students.find(
    (item) => item.id === Number(id)
  );

  if (!student) {
    return (
      <>
        <Navbar />

        <div className="container">
          <h2>Étudiant introuvable.</h2>

          <Link to="/students" className="btn">
            Retour
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="details-card">
        <h1>Détails de l'étudiant</h1>

        <p>
          <strong>ID :</strong> {student.id}
        </p>

        <p>
          <strong>Nom :</strong> {student.nom}
        </p>

        <p>
          <strong>Prénom :</strong> {student.prenom}
        </p>

        <p>
          <strong>Email :</strong> {student.email}
        </p>

        <p>
          <strong>Téléphone :</strong> {student.telephone}
        </p>

        <p>
          <strong>Filière :</strong> {student.filiere}
        </p>

        <Link to={`/students/edit/${student.id}`} className="btn">
          Modifier
        </Link>

        <Link to="/students" className="btn secondary">
          Retour
        </Link>
      </div>
    </>
  );
}