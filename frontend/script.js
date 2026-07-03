document.getElementById("loadButton").addEventListener("click", async () => {
  const response = await fetch("/api/students");
  const students = await response.json();
  const tbody = document.querySelector("#studentsTable tbody");
  tbody.innerHTML = "";
  students.forEach((student) => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${student.id}</td><td>${student.name}</td>`;
    tbody.appendChild(row);
  });
});
document.getElementById("loadButton").addEventListener("click", async () => {
  const response = await fetch("/api/students");
  const students = await response.json();
  const tbody = document.querySelector("#studentsTable tbody");
  tbody.innerHTML = "";
  students.forEach((student) => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${student.id}</td><td>${student.name}</td>`;
    tbody.appendChild(row);
  });
});

// --------------------
// SALUDO
// --------------------

document.getElementById("greetButton").addEventListener("click", async () => {
  const name = document.getElementById("nameInput").value;

  const response = await fetch(`/api/greet?name=${name}`);

  const data = await response.json();

  document.getElementById("greetMessage").textContent = data.message;
});

document.getElementById("addStudentButton").addEventListener("click", async () => {
  const name = document.getElementById("studentName").value;

  if (!name) {
    alert("Ingresá un nombre");
    return;
  }

  await fetch("/api/students", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  document.getElementById("studentName").value = "";

  document.getElementById("loadButton").click();
});