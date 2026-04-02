let students = [];

// FETCH JSON
fetch("students.json")
  .then(res => res.json())
  .then(data => {
    students = data;
    render(students);
  });

// RENDER FUNCTION
function render(data) {
  document.getElementById("genderTables").innerHTML = "";
  document.getElementById("mainTable").style.display = "table";

  let tbody = document.getElementById("tbody");
  tbody.innerHTML = "";

  data.forEach(s => {
    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${s.id}</td>
      <td class="name-cell">
        <img src="${s.img_src}" />
        ${s.first_name} ${s.last_name}
      </td>
      <td>${s.gender}</td>
      <td>${s.class}</td>
      <td>${s.marks}</td>
      <td>${s.passing ? "Passing" : "Failed"}</td>
      <td>${s.email}</td>
    `;

    tbody.appendChild(row);
  });
}

// SEARCH
document.getElementById("search").addEventListener("input", function () {
  let value = this.value.toLowerCase();

  let filtered = students.filter(s =>
    s.first_name.toLowerCase().includes(value) ||
    s.last_name.toLowerCase().includes(value) ||
    s.email.toLowerCase().includes(value)
  );

  render(filtered);
});

// SORT A-Z
function sortAZ() {
  let sorted = [...students].sort((a, b) =>
    (a.first_name + a.last_name).localeCompare(b.first_name + b.last_name)
  );
  render(sorted);
}

// SORT Z-A
function sortZA() {
  let sorted = [...students].sort((a, b) =>
    (b.first_name + b.last_name).localeCompare(a.first_name + a.last_name)
  );
  render(sorted);
}

// SORT MARKS
function sortMarks() {
  let sorted = [...students].sort((a, b) => a.marks - b.marks);
  render(sorted);
}

// FILTER PASSING
function filterPassing() {
  let filtered = students.filter(s => s.passing);
  render(filtered);
}

// SORT CLASS
function sortClass() {
  let sorted = [...students].sort((a, b) => a.class - b.class);
  render(sorted);
}

// SORT GENDER (2 TABLES)
function sortGender() {
  let males = students.filter(s => s.gender === "Male");
  let females = students.filter(s => s.gender === "Female");

  document.getElementById("mainTable").style.display = "none";

  let container = document.getElementById("genderTables");

  container.innerHTML = `
    <div class="gender-section">
      <h2>Female Students</h2>
      <table>
        <tbody id="femaleTable"></tbody>
      </table>
    </div>

    <div class="gender-section">
      <h2>Male Students</h2>
      <table>
        <tbody id="maleTable"></tbody>
      </table>
    </div>
  `;

  fillTable("femaleTable", females);
  fillTable("maleTable", males);
}

function fillTable(id, data) {
  let tbody = document.getElementById(id);

  data.forEach(s => {
    tbody.innerHTML += `
      <tr>
        <td>${s.id}</td>
        <td>${s.first_name} ${s.last_name}</td>
        <td>${s.gender}</td>
        <td>${s.class}</td>
        <td>${s.marks}</td>
        <td>${s.passing ? "Passing" : "Failed"}</td>
        <td>${s.email}</td>
      </tr>
    `;
  });
}