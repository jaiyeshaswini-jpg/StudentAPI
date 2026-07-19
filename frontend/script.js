const API = "http://127.0.0.1:8000/students";

async function loadStudents(){

document.getElementById("message").innerText="Loading...";

try{

const response=await fetch(API);

const students=await response.json();

let rows="";

students.forEach(student=>{

rows+=`
<tr>

<td>${student.id}</td>
<td>${student.name}</td>
<td>${student.age}</td>
<td>${student.course}</td>

<td>

<button onclick="editStudent(${student.id},'${student.name}',${student.age},'${student.course}')">Edit</button>

<button onclick="deleteStudent(${student.id})">Delete</button>

</td>

</tr>
`;

});

document.getElementById("studentTable").innerHTML=rows;

document.getElementById("message").innerText="";

}

catch{

document.getElementById("message").innerText="Failed to load students";

}

}

async function addStudent(){

const name=document.getElementById("name").value;
const age=parseInt(document.getElementById("age").value);
const course=document.getElementById("course").value;

await fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name,
age,
course
})
});

document.getElementById("name").value="";
document.getElementById("age").value="";
document.getElementById("course").value="";

loadStudents();

}

async function deleteStudent(id){

await fetch(API+"/"+id,{
method:"DELETE"
});

loadStudents();

}

async function editStudent(id,name,age,course){

const newName=prompt("Name",name);

const newAge=prompt("Age",age);

const newCourse=prompt("Course",course);

await fetch(API+"/"+id,{
method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

name:newName,
age:Number(newAge),
course:newCourse

})

});

loadStudents();

}

loadStudents();