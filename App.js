import { useState } from "react";

function App() {
  const [searchText, setSearchText] = useState("");

  const students = [
    { roll: 101, name: "Rahul" },
    { roll: 102, name: "Prady" },
    { roll: 103, name: "Ayesha" },
    { roll: 104, name: "Karan" },
    { roll: 105, name: "Sneha" }
  ];

  const filteredStudents = students.filter(student =>
    `${student.roll} ${student.name}`.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h3>Live Search Filter</h3>

      <input
        type="text"
        placeholder="Search by name or roll number..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ padding: "8px", width: "300px", marginBottom: "15px" }}
      />

      <ul style={{ listStyle: "none", paddingLeft: 0 }}>
        {filteredStudents.map((student) => (
          <li key={student.roll} style={{ padding: "6px", borderBottom: "1px solid #ccc" }}>
            {student.roll} - {student.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
