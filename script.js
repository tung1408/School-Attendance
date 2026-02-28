let students = JSON.parse(localStorage.getItem("students")) || [];

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    let name = document.getElementById("nameInput").value.trim();
    let dob = document.getElementById("dobInput").value;

    if (name === "" || dob === "") {
        alert("Vui lòng nhập đầy đủ thông tin");
        return;
    }

    students.push({
        name: name,
        dob: dob,
        absent: 0
    });

    document.getElementById("nameInput").value = "";
    document.getElementById("dobInput").value = "";

    saveData();
    render();
}

function markAbsent(index) {
    students[index].absent++;
    saveData();
    render();
}

function deleteStudent(index) {
    students.splice(index, 1);
    saveData();
    render();
}

function render() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.dob}</td>
                <td>${student.absent}</td>
                <td>
                    <button onclick="markAbsent(${index})">❌ Vắng</button>
                    <button onclick="deleteStudent(${index})">🗑 Xóa</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("total").innerText = students.length;

    let totalAbsent = students.reduce((sum, s) => sum + s.absent, 0);
    document.getElementById("totalAbsent").innerText = totalAbsent;
}

render();