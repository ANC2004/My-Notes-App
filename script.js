document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("noteForm");
  const titleInput = document.getElementById("title");
  const contentInput = document.getElementById("content");
  const notesContainer = document.getElementById("notesContainer");
  const cancelBtn = document.getElementById("cancelEdit");

  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
  }

  function render() {
    notesContainer.innerHTML = "";

    notes.forEach((note, index) => {
      const noteDiv = document.createElement("div");
      noteDiv.className = "note";

      noteDiv.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.content}</p>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      `;

      noteDiv.querySelector(".edit-btn").addEventListener("click", () => {
        titleInput.value = note.title;
        contentInput.value = note.content;
        notes.splice(index, 1); // Remove old note
        saveNotes();
        render();
      });

      noteDiv.querySelector(".delete-btn").addEventListener("click", () => {
        notes.splice(index, 1);
        saveNotes();
        render();
      });

      notesContainer.appendChild(noteDiv);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    if (!title || !content) return;

    notes.push({ title, content });
    saveNotes();
    form.reset();
    render();
  });

  cancelBtn.addEventListener("click", () => {
    form.reset();
  });

  render();
});
