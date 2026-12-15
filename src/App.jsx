import { useState } from "react";
import "./App.css";

function App() {

  // State variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [gender, setGender] = useState("");

  // Store multiple students
  const [students, setStudents] = useState([]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const studentData = {
      id: Date.now(),
      name: name,
      email: email,
      age: age,
      course: course,
      gender: gender
    };

    // Add new student
    setStudents([...students, studentData]);

    // Clear form
    setName("");
    setEmail("");
    setAge("");
    setCourse("");
    setGender("");
  };

  // Delete student
  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="container">

      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>

        <label>Student Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Age</label>
        <input
          type="number"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
          min="1"
        />

        <label>Course</label>
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        >
          <option value="">Select Course</option>
          <option value="MERN">MERN</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
        </select>

        <label>Gender</label>

        <div className="gender-options">

          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={gender === "Male"}
              onChange={(e) => setGender(e.target.value)}
              required
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={gender === "Female"}
              onChange={(e) => setGender(e.target.value)}
            />
            Female
          </label>

        </div>

        <button type="submit">Register Student</button>

      </form>

      {/* Display registered students */}

      <div className="students-container">

        <h2>Registered Students ({students.length})</h2>

        {students.length === 0 ? (
          <p className="empty-message">No students registered yet.</p>
        ) : (

          students.map((student) => (

            <div className="student-card" key={student.id}>

              <h3>{student.name}</h3>

              <p><strong>Email:</strong> {student.email}</p>
              <p><strong>Age:</strong> {student.age}</p>
              <p><strong>Course:</strong> {student.course}</p>
              <p><strong>Gender:</strong> {student.gender}</p>

              <button
                className="delete-btn"
                onClick={() => handleDelete(student.id)}
              >
                Delete
              </button>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default App;