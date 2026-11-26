import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./navbar2";

export default function Students() {
  const [students, setStudents] = useState(
    () => JSON.parse(localStorage.getItem("students")) || []
  );
  const [search, setSearch] = useState("");

  function deleteStudent(id) {
    const confirmDelete = window.confirm(
      "Voulez-vous vraiment supprimer cet étudiant ?"
    );

    if (confirmDelete) {
      const newStudents = students.filter(
        (student) => student.id !== id
      );

      setStudents(newStudents);

      localStorage.setItem(
        "students",
        JSON.stringify(newStudents)
      );
    }
  }

  const filteredStudents = students.filter((student) => {
    const text =
      `${student.nom} ${student.prenom} ${student.email} ${student.filiere}`
        .toLowerCase();

    return text.includes(search.toLowerCase());
  });

  return (
    <>
      <Navbar />

      <div className="students-container">
        <h1>Liste des étudiants</h1>

        <div className="search-section">
          <input
            type="text"
            placeholder="Rechercher un étudiant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Link to="/students/add" className="btn">
            + Ajouter
          </Link>
        </div>

        {filteredStudents.length === 0 ? (
          <p>Aucun étudiant trouvé.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Filière</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.nom}</td>
                  <td>{student.prenom}</td>
                  <td>{student.email}</td>
                  <td>{student.telephone}</td>
                  <td>{student.filiere}</td>

                  <td>
                    <Link
                      to={`/students/${student.id}`}
                      className="action details"
                    >
                      Détails
                    </Link>

                    <Link
                      to={`/students/edit/${student.id}`}
                      className="action edit"
                    >
                      Modifier
                    </Link>

                    <button
                      className="action delete"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}