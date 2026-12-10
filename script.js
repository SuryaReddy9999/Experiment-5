// (a) Array of objects

const enrollments = [
    { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },

    { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },

    { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },

    { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },

    { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Enrolled" }
];

const deptSelect = document.getElementById("deptSelect");
const courseSelect = document.getElementById("courseSelect");
const summary = document.getElementById("summary");
const tableBody = document.getElementById("tableBody");


// (b) Array methods

// filter(): students of a selected department

function getStudentsByDepartment(dept) {
    return enrollments.filter(e => e.department === dept);
}


// filter() + map(): student names in a particular course

function getCourseStudentNames(dept, course) {
    return getStudentsByDepartment(dept)
        .filter(e => e.courseName === course)
        .map(e => e.studentName);
}


// reduce(): count of students with status "Enrolled"

function countEnrolled(dept, course) {
    return getStudentsByDepartment(dept)
        .filter(e => e.courseName === course)
        .reduce((count, e) => e.status === "Enrolled" ? count + 1 : count, 0);
}


// Helper: unique values using map + filter

function unique(list) {
    return list.filter((v, i) => list.indexOf(v) === i);
}


// (c) Dynamic output

function fillDepartments() {
    const departments = unique(enrollments.map(e => e.department));

    deptSelect.innerHTML = departments
        .map(d => `<option value="${d}">${d}</option>`).join("");
}


function fillCourses() {
    const courses = unique(getStudentsByDepartment(deptSelect.value).map(e => e.courseName));

    courseSelect.innerHTML = courses
        .map(c => `<option value="${c}">${c}</option>`).join("");
}


function render() {
    const dept = deptSelect.value;
    const course = courseSelect.value;

    const students = getStudentsByDepartment(dept);

    const allNames = students.map(s => s.studentName);

    const courseNames = getCourseStudentNames(dept, course);


    summary.innerHTML = `
        <p><strong>Selected Department:</strong> ${dept}</p>

        <p><strong>Students:</strong> ${allNames.join(", ")}</p>

        <p><strong>${course} Students:</strong> ${courseNames.join(", ") || "None"}</p>

        <p><strong>Total Enrolled in ${course}:</strong> ${countEnrolled(dept, course)}</p>
    `;


    tableBody.innerHTML = students.length
        ? students.map(s => `
            <tr>
                <td>${s.rollNumber}</td>
                <td>${s.studentName}</td>
                <td>${s.courseName}</td>
                <td>${s.department}</td>
                <td class="${s.status}">${s.status}</td>
            </tr>
        `).join("")

        : `<tr><td colspan="5" class="empty">No students in this department.</td></tr>`;
}


// Event listeners

deptSelect.addEventListener("change", () => {
    fillCourses();
    render();
});

courseSelect.addEventListener("change", render);


// Initial execution

fillDepartments();
fillCourses();
render();