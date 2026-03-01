let students = JSON.parse(localStorage.getItem("students")) || [];


function saveToLocalStorage() {
    localStorage.setItem("students", JSON.stringify(students));
}


function addStudent() {
    let id = document.getElementById("studentId").value.trim();
    let name = document.getElementById("fullName").value.trim();
    let course = document.getElementById("course").value;
    let year = document.getElementById("yearLevel").value;
    let age = document.getElementById("age").value.trim();

    if (!id || !name || !course || !year) {
        alert("Please fill in all required fields.");
        return;
    }

    if (students.some(s => s.id === id)) {
        alert("Student ID already exists!");
        return;
    }

    students.push({ id, name, course, year, age });
    saveToLocalStorage();
    displayStudents();
    clearFields();
}


function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    document.getElementById("studentCount").innerText = students.length;

    if (students.length === 0) {
        table.innerHTML = `<tr><td colspan="6">No students found</td></tr>`;
        return;
    }

    students.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.course}</td>
                <td>${student.year}</td>
                <td>${student.age}</td>
                <td>
                    <button onclick="updateStudent(${index})">Update</button>
                    <button onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}


function searchStudent() {
    let search = document.getElementById("searchInput").value.toLowerCase().trim();
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    let filtered = students.filter(student =>
        student.id.toLowerCase().includes(search) ||
        student.name.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        table.innerHTML = `<tr><td colspan="6">No matching students found</td></tr>`;
        return;
    }

    filtered.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.course}</td>
                <td>${student.year}</td>
                <td>${student.age}</td>
                <td>
                    <button onclick="updateStudent(${index})">Update</button>
                    <button onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}


function updateStudent(index) {
    let student = students[index];

    let newCourse = prompt("Enter new course:", student.course);
    let newYear = prompt("Enter new year level:", student.year);
    let newAge = prompt("Enter new age:", student.age);

    if (newCourse !== null) student.course = newCourse.trim();
    if (newYear !== null) student.year = newYear.trim();
    if (newAge !== null) student.age = newAge.trim();

    saveToLocalStorage();
    displayStudents();
}


function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        saveToLocalStorage();
        displayStudents();
    }
}


function clearFields() {
    document.getElementById("studentId").value = "";
    document.getElementById("fullName").value = "";
    document.getElementById("course").value = "";
    document.getElementById("yearLevel").value = "";
    document.getElementById("age").value = "";
}


document.addEventListener("DOMContentLoaded", displayStudents);
