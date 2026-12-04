const form = document.getElementById("studentForm");
const body = document.getElementById("studentsBody");
const message = document.getElementById("message");
const count = document.getElementById("studentCount");
const status = document.getElementById("dbStatus");

async function loadStudents() {
  try {
    const response = await fetch("/api/students");
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load students.");
    status.textContent = "Connected";
    count.textContent = result.length;
    body.innerHTML = "";
    if (!result.length) {
      body.innerHTML = '<tr><td colspan="4" class="empty">No students yet. Add your first student above.</td></tr>';
      return;
    }
    result.forEach(student => {
      const row = document.createElement("tr");
      [student.name, student.email, student.phone || "—"].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const action = document.createElement("td");
      const remove = document.createElement("button");
      remove.className = "delete";
      remove.textContent = "Delete";
      remove.addEventListener("click", () => deleteStudent(student.id));
      action.appendChild(remove);
      row.appendChild(action);
      body.appendChild(row);
    });
  } catch (error) {
    status.textContent = "Not connected";
    body.innerHTML = `<tr><td colspan="4" class="empty">${escapeHtml(error.message)}</td></tr>`;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (data.course_id) data.course_id = Number(data.course_id);
  else delete data.course_id;
  try {
    const response = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not add student.");
    form.reset();
    message.textContent = "Student added successfully.";
    await loadStudents();
  } catch (error) {
    message.textContent = error.message;
  }
});

async function deleteStudent(id) {
  if (!confirm("Delete this student record?")) return;
  try {
    const response = await fetch(`/api/students/${id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not delete student.");
    message.textContent = "Student deleted.";
    await loadStudents();
  } catch (error) {
    message.textContent = error.message;
  }
}

document.getElementById("refreshBtn").addEventListener("click", loadStudents);
loadStudents();
