import { useEffect, useState } from "react";
import { fetchUsers, createUser, deleteUser } from "./services/userService";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadUsers() {
    try {
      setLoading(true);
      setError("");
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError("Failed to load users. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleAddUser(user) {
    try {
      setError("");
      const created = await createUser(user);
      setUsers((prev) => [created, ...prev]);
    } catch (err) {
      if (err.response?.status === 409) {
        setError("Email already exists.");
      } else {
        setError("Failed to add user.");
      }
    }
  }

  async function handleDeleteUser(id) {
    try {
      setError("");
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      setError("Failed to delete user.");
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>User Management</h1>
        <p>Simple MERN app: add, view and delete users.</p>
      </header>

      {error && <div className="alert">{error}</div>}

      <UserForm onAdd={handleAddUser} />

      {loading ? (
        <div className="card">Loading users...</div>
      ) : (
        <UserList users={users} onDelete={handleDeleteUser} />
      )}
    </div>
  );
}

export default App;

