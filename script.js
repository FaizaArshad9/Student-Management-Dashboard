// Student array
let students = [];

// Constructor Function
function Student(name, age, course) {
  this.name = name;
  this.age = age;
  this.course = course;

  // Object Method 1
  this.introduce = function () {
    return `Hi, I'm ${this.name} and I'm studying ${this.course}.`;
  };

  // Object Method 2
  this.getDetails = function () {
    return `Name: ${this.name} | Age: ${this.age} | Course: ${this.course}`;
  };
}

// Add Student
function addStudent() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let course = document.getElementById("course").value;

  if (!name || !age || !course) {
    alert("Please fill all fields!");
    return;
  }

  let student = new Student(name, age, course);
  students.push(student);

  renderStudents();
  updateCounter();

  // clear inputs
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("course").value = "";
}

// Render Students
function renderStudents() {
  let output = document.getElementById("output");
  output.innerHTML = "";

  students.forEach((student, index) => {
    output.innerHTML += `
      <div class="student-card">
        <p><strong>${index + 1}. ${student.getDetails()}</strong></p>
        <p>${student.introduce()}</p>
      </div>
    `;
  });
}

// Update Counter
function updateCounter() {
  document.getElementById("studentCount").innerText = students.length;
}

// Digital Clock (setInterval)
function startClock() {
  setInterval(() => {
    let now = new Date();
    let time = now.toLocaleTimeString();
    document.getElementById("clock").innerText = time;
  }, 1000);
}

startClock();