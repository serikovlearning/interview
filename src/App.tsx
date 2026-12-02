import { useEffect, useState } from "react";
import { searchUsers } from "./api";
import type { User } from "./api";

export default function App() {
  const [users, setUsers] = useState<User[] | "error">();

  useEffect(() => {
    let active = true;

    searchUsers("").then(
      (users) => {
        if (active) setUsers(users);
      },
      () => {
        if (active) setUsers("error");
      },
    );

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="directory">
      <h1>Users</h1>
      {users === undefined ? (
        <p role="status">Loading users…</p>
      ) : users === "error" ? (
        <p role="alert">Could not load users.</p>
      ) : users.length === 0 ? (
        <p role="status">No users found.</p>
      ) : (
        <ul className="user-list" role="list">
          {users.map((user) => (
            <li className="user-item" key={user.id}>
              <span className="user-name">{user.name}</span>
              <span className="user-email">{user.email}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
