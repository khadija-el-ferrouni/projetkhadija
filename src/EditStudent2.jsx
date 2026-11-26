import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "./navbar2";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialStudent] = useState(() => {
    const students =
      JSON.parse(localStorage.getItem("students")) || [];

    return students.find(
      (student) => student.id === Number(id)
    );
  });

  const [nom, setNom] = useState(initialStudent?.nom ?? "");
  const [prenom, setPrenom] = useState(initialStudent?.prenom ?? "");
  const [email, setEmail] = useState(initialStudent?.email ?? "");
  const [telephone, setTelephone] = useState(initialStudent?.telephone ?? "");
  const [filiere, setFiliere] = useState(initialStudent?.filiere ?? "");

  function handleSubmit(e) {
    e.preventDefault();

    const students =
      JSON.parse(localStorage.getItem("students")) || [];

    const updatedStudents = students.map((student) => {
      if (student.id === Number(id)) {
        return {
          ...student,
          nom,
          prenom,
          email,
          telephone,
          filiere,
        };
      }

      return student;
    });

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    alert("Étudiant modifié avec succès !");

    navigate("/students");
  }

  return (
    <>
      <Navbar />

      <div className="form-container">
        <h1>Modifier un étudiant</h1>

        <form onSubmit={handleSubmit}>
          <label>Nom</label>

          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />

          <label>Prénom</label>

          <input
            type="text"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            required
          />

          <label>Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Téléphone</label>

          <input
            type="text"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            required
          />

          <label>Filière</label>

          <select
            value={filiere}
            onChange={(e) => setFiliere(e.target.value)}
            required
          >
            <option value="">Choisir une filière</option>

            <option value="Développement Digital">
              Développement Digital
            </option>

            <option value="Cybersécurité">
              Cybersécurité
            </option>

            <option value="Réseaux">
              Réseaux
            </option>

            <option value="Gestion">
              Gestion
            </option>
          </select>

          <button type="submit">
            Enregistrer les modifications
          </button>
        </form>
      </div>
    </>
  );
}