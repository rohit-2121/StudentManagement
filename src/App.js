import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import "./App.css";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", email: "rahul@gmail.com", age: 21 },
    { id: 2, name: "Priya", email: "priya@gmail.com", age: 22 }
  ]);

  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  // Add Student
  const addStudent = (student) => {

    setLoading(true);

    setTimeout(() => {

      student.id = Date.now();

      setStudents([...students, student]);

      setLoading(false);

    }, 1000);
  };

  // Update Student
  const updateStudent = (student) => {

    setLoading(true);

    setTimeout(() => {

      setStudents(
        students.map((s) =>
          s.id === student.id ? student : s
        )
      );

      setEditingStudent(null);

      setLoading(false);

    }, 1000);
  };

  // Delete Student
  const deleteStudent = (id) => {

    if (!window.confirm("Delete student?")) return;

    setLoading(true);

    setTimeout(() => {

      setStudents(students.filter((s) => s.id !== id));

      setLoading(false);

    }, 1000);
  };

  // Excel Download
  const downloadExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const data = new Blob([excelBuffer]);

    saveAs(data, "students.xlsx");
  };

  return (

    <div className="container">

      <h2>Students Management</h2>

      {loading && <p className="loading">Processing...</p>}

      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editingStudent={editingStudent}
      />

      <button onClick={downloadExcel}>
        Download Excel
      </button>

      <StudentTable
        students={students}
        setEditingStudent={setEditingStudent}
        deleteStudent={deleteStudent}
      />

    </div>
  );
}

export default App;