import React, { useState } from "react";

// sample data
const EMPLOYEES = [
  { id: 1, name: "Alice", salary: 50000, rating: 4 },
  { id: 2, name: "Bob",   salary: 60000, rating: 5 },
  { id: 3, name: "Carol", salary: 45000, rating: 3 },
  { id: 4, name: "Dave",  salary: 70000, rating: 2 },
  // add more if you like
];

export default function EmployeeSearch() {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  // 🔥 UNOPTIMIZED DERIVED DATA
  const filtered = EMPLOYEES.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => b.rating - a.rating);

  const avgSalary =
    sorted.reduce((sum, emp) => sum + emp.salary, 0) / sorted.length || 0;

  const topPerformer = sorted[0]?.name ?? "N/A";

  return (
    <div>
      <input
        type="text"
        placeholder="Search names..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={{ margin: "1rem 0" }}>
        <strong>Top Performer:</strong> {topPerformer}
      </div>
      <div>
        <strong>Average Salary:</strong> {Math.round(avgSalary)}
      </div>

      <ul>
        {sorted.map((emp) => (
          <li
            key={emp.id}
            style={{
              cursor: "pointer",
              fontWeight: selectedId === emp.id ? "bold" : "normal",
            }}
            onClick={() => setSelectedId(emp.id)}
          >
            {emp.name} — Rating: {emp.rating}
          </li>
        ))}
      </ul>
    </div>
  );
}
