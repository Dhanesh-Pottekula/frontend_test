import React, { useEffect, useState } from "react";

export default function BuggyNotifications() {
  const [count, setCount] = useState(0);

  const [notifications, setNotifications] = useState([
    { id: 1, title: "Welcome", read: false },
    { id: 2, title: "New Message", read: false },
    { id: 3, title: "System Update", read: false },
  ]);

  const markAsRead = (id) => {

    const n = notifications.find((n) => n.id === id);
    if (n) {
      n.read = true;
    }
    setNotifications(notifications);
  };

  return (
    <div style={{ padding: "1rem", maxWidth: 400 }}>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "0.5rem" }}>Decrement</button>

      <ul>
        {notifications.map((n, index) => (
          <li
            key={n.id}
            style={{
              padding: "0.5rem",
              marginBottom: "0.5rem",
              background: n.read ? "green" : "red",
              cursor: "pointer",
            }}
            onClick={() => markAsRead(n.id)}
          >
            {n.title} — {n.read ? "Read" : "Unread"}
          </li>
        ))}
      </ul>
    </div>
  );
}
