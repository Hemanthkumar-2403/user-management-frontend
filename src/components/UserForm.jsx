import { useState } from "react";

function UserForm({ onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    await onAdd({ name: name.trim(), email: email.trim() });
    setName("");
    setEmail("");
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Add User</h2>
      <div className="field-row">
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
          />
        </label>
      </div>
      <button type="submit">Save</button>
    </form>
  );
}

export default UserForm;
