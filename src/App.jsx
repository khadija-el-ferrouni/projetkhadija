/*import { useState, useEffect } from "react";


const emptyUser = {
  name: "",
  street: "",
  city: "",
  latitude: "",
  longitude: "",
};

function App() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState(emptyUser);
  const [searchText, setSearchText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);

  function handleSearchSubmit(event) {
    event.preventDefault();
    setSearchTerm(searchText.trim().toLowerCase());
  }

  function handleNewUserChange(event) {
    const { name, value } = event.target;
    setNewUser((currentUser) => ({ ...currentUser, [name]: value }));
  }

  function handleSaveUser(event) {
    event.preventDefault();

    const updatedUser = {
      name: newUser.name.trim(),
      address: {
        street: newUser.street.trim(),
        city: newUser.city.trim(),
        geo: {
          lat: newUser.latitude,
          lng: newUser.longitude,
        },
      },
    };

    if (editingUserId !== null) {
      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === editingUserId ? { ...user, ...updatedUser } : user,
        ),
      );
    } else {
      const id =
        Math.max(0, ...users.map((user) => Number(user.id) || 0)) + 1;
      setUsers((currentUsers) => [
        ...currentUsers,
        { id, ...updatedUser },
      ]);
    }

    setNewUser(emptyUser);
    setEditingUserId(null);
    setIsAddFormOpen(false);
  }

  function handleEditUser(user) {
    setNewUser({
      name: user.name,
      street: user.address.street,
      city: user.address.city,
      latitude: String(user.address.geo.lat),
      longitude: String(user.address.geo.lng),
    });
    setEditingUserId(user.id);
    setIsAddFormOpen(true);
  }

  function handleCancelForm() {
    setNewUser(emptyUser);
    setEditingUserId(null);
    setIsAddFormOpen(false);
  }

  function handleDeleteUser(userId) {
    setUsers((currentUsers) =>
      currentUsers.filter((user) => user.id !== userId),
    );
  }

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((users) => setUsers(users));
  }, []);

  const matchingUsers = users.filter((user) => {
    const userValues = [
      user.id,
      user.name,
      user.address.street,
      user.address.city,
      user.address.geo.lat,
      user.address.geo.lng,
    ];

    return userValues.some((value) =>
      String(value).toLowerCase().includes(searchTerm),
    );
  });

  return (
    <>
      <form className="search-form" onSubmit={handleSearchSubmit}>
        <header>
          <input
            type="text"
            size={30}
            placeholder="Rechercher un utilisateur"
            value={searchText}
            onChange={(event) => {
              const value = event.target.value;
              const term = value.trim().toLowerCase();
              setSearchText(value);
              setSearchTerm(term.length >= 3 ? term : "");
            }}
          />
          <button type="submit">Rechercher</button>
          <button
            type="button"
            aria-label="Ajouter un utilisateur"
            aria-expanded={isAddFormOpen}
            onClick={() => {
              if (isAddFormOpen) {
                handleCancelForm();
              } else {
                handleCancelForm();
                setIsAddFormOpen(true);
              }
            }}
          >
            +
          </button>
        </header>
      </form>

      {isAddFormOpen && (
        <section className="add-user">
          <h2>{editingUserId !== null ? "Modifier un utilisateur" : "Ajouter un utilisateur"}</h2>
          <form className="add-user-form" onSubmit={handleSaveUser}>
            <label>
              Nom
              <input
                name="name"
                onChange={handleNewUserChange}
                required
                value={newUser.name}
              />
            </label>
            <label>
              Street
              <input
                name="street"
                onChange={handleNewUserChange}
                required
                value={newUser.street}
              />
            </label>
            <label>
              City
              <input
                name="city"
                onChange={handleNewUserChange}
                required
                value={newUser.city}
              />
            </label>
            <label>
              Latitude
              <input
                name="latitude"
                onChange={handleNewUserChange}
                required
                step="any"
                value={newUser.latitude}
              />
            </label>
            <label>
              Longitude
              <input
                name="longitude"
                onChange={handleNewUserChange}
                required
                step="any"
                value={newUser.longitude}
              />
            </label>
            <button type="submit">
              {editingUserId !== null ? "Enregistrer" : "Ajouter"}
            </button>
            {editingUserId !== null && (
              <button type="button" onClick={handleCancelForm}>
                Annuler
              </button>
            )}
          </form>
        </section>
      )}

      <main>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Street</th>
              <th>City</th>
              <th>Latitude</th>
              <th>Longitude</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {matchingUsers.length > 0 ? (
              matchingUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.address.street}</td>
                  <td>{user.address.city}</td>
                  <td>{user.address.geo.lat}</td>
                  <td>{user.address.geo.lng}</td>
                  <td>
                    <button type="button" onClick={() => handleEditUser(user)}>
                      Modifier
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : searchTerm ? (
              <tr>
                <td colSpan="7">Aucun utilisateur trouvé.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </main>
    </>
  );
}

export default App;*/