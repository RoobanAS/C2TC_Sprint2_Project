import React from 'react';
import './StudentList.css';

const StudentList = ({ students, fetchStudents, setEditingStudent }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/students/${id}`, { method: 'DELETE' });
      fetchStudents();
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  return (
    <div className="student-list-container">
      <h2>📋 Student Records</h2>
      {students.length === 0 ? (
        <p className="no-data">No students available.</p>
      ) : (
        <div className="student-grid">
          {students.map((student) => (
            <div key={student.id} className="student-card">
              <div className="student-details">
                <h3>{student.name}</h3>
                <p><strong>Course:</strong> {student.course}</p>
                <p><strong>Qualification:</strong> {student.qualification}</p>
                <p><strong>Mobile:</strong> {student.mobile}</p>
                <p><strong>Email:</strong> {student.email}</p>
              </div>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingStudent(student)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(student.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentList;
