import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./navbar2";

export default function AddStudent() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [filiere, setFiliere] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const students =
      JSON.parse(localStorage.getItem("students")) || [];

    const newStudent = {
      id: Date.now(),
      nom,
      prenom,
      email,
      telephone,
      filiere,
    };

    students.push(newStudent);

    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );

    alert("Étudiant ajouté avec succès !");

    navigate("/students");
  }

  return (
    <>
      <Navbar />

      <div className="form-container">
        <h1>Ajouter un étudiant</h1>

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
            Ajouter l'étudiant
          </button>
        </form>
      </div>
    </>
  );
}