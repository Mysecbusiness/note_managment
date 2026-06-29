const token = localStorage.getItem("token");

async function loadNotes(){
const res = await fetch("/api/notes", {
  headers: { Authorization: token }
});

const notes = await res.json();

let html = "";
notes.forEach(note => {
  html += `
  <div class="card mb-2">
    <div class="card-body">
      <h5>${note.title}</h5>
      <p>${note.content}</p>
      <button class="btn btn-danger" onclick="deleteNote('${note._id}')">Delete</button>
    </div>
  </div>`;
});

document.getElementById("notes").innerHTML = html;
}

async function addNote(){
await fetch("/api/notes", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: token
  },
  body: JSON.stringify({
    title: document.getElementById("title").value,
    content: document.getElementById("content").value
  })
});

loadNotes();
}

async function deleteNote(id){
await fetch("/api/notes/" + id, {
  method: "DELETE",
  headers: { Authorization: token }
});

loadNotes();
}

loadNotes();
