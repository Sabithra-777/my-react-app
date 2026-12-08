import { useState } from 'react';

function Curd() {

    // Store all student records
    const [students, setStudents] = useState([]);

    // Store the name entered by the user
    const [name, setName] = useState("");

    // Store the ID of the student being edited
    const [editId, setEditId] = useState(null);


    // CREATE - Add a student
    function addStudent() {

        if (name.trim() === "") {
            alert("Please enter a student name");
            return;
        }

        if (editId !== null) {

            // UPDATE existing student
            const updatedStudents = students.map((student) => {
                if (student.id === editId) {
                    return { ...student, name: name };
                }
                return student;
            });

            setStudents(updatedStudents);
            setEditId(null);

        } else {

            // CREATE new student
            const newStudent = {
                id: Date.now(),
                name: name
            };

            setStudents([...students, newStudent]);
        }

        // Clear input field
        setName("");
    }


    // UPDATE - Select a student for editing
    function editStudent(student) {
        setName(student.name);
        setEditId(student.id);
    }


    // DELETE - Remove a student
    function deleteStudent(id) {

        const filteredStudents = students.filter((student) => {
            return student.id !== id;
        });

        setStudents(filteredStudents);
    }


    return (
        <div>

            <h2>Student Management</h2>

            {/* Input field */}
            <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            {/* Add or Update button */}
            <button onClick={addStudent}>
                {editId !== null ? "Update" : "Add"}
            </button>

            <br /><br />

            {/* Student table */}
            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {students.map((student) => (

                        <tr key={student.id}>

                            <td>{student.id}</td>

                            <td>{student.name}</td>

                            <td>
                                <button
                                    onClick={() => editStudent(student)}
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteStudent(student.id)}
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Curd;