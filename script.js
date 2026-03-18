let students = JSON.parse(localStorage.getItem("students")) || [];

function saveData(){
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(){
    let list = document.getElementById("studentList");
    if(!list) return;

    list.innerHTML = "";

    students.forEach((s, index)=>{
        list.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.course}</td>
            <td><button onclick="deleteStudent(${index})">Delete</button></td>
        </tr>`;
    });
}

function addStudent(){
    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    if(name=="" || course==""){
        alert("Enter details");
        return;
    }

    students.push({name, course});
    saveData();
    displayStudents();

    document.getElementById("name").value="";
    document.getElementById("course").value="";
}

function deleteStudent(index){
    students.splice(index,1);
    saveData();
    displayStudents();
}

function logout(){
    localStorage.removeItem("login");
    window.location.href="login.html";
}

displayStudents();