import React, { useState, useEffect } from 'react';
import './StudentForm.css';

const StudentForm = ({ fetchStudents, editingStudent, setEditingStudent }) => {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [qualification, setQualification] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setCourse(editingStudent.course);
      setQualification(editingStudent.qualification);
      setMobile(editingStudent.mobile);
      setEmail(editingStudent.email);
    } else {
      setName('');
      setCourse('');
      setQualification('');
      setMobile('');
      setEmail('');
    }
  }, [editingStudent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const student = { name, course, qualification, mobile, email };

    try {
      if (editingStudent) {
        await fetch(`http://localhost:8080/api/students/${editingStudent.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(student),
        });
      } else {
        await fetch('http://localhost:8080/api/students', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(student),
        });
      }

      fetchStudents();
      setEditingStudent(null);
      setName('');
      setCourse('');
      setQualification('');
      setMobile('');
      setEmail('');
    } catch (error) {
      console.error('Error saving student:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingStudent ? 'Edit Student' : 'Add Student'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Student Name"
          required
        />
        <input
          type="text"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          placeholder="Course"
          required
        />
        <input
          type="text"
          value={qualification}
          onChange={(e) => setQualification(e.target.value)}
          placeholder="Qualification"
          required
        />
        <input
          type="text"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Mobile Number"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <button type="submit">
          {editingStudent ? 'Update Student' : 'Add Student'}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
