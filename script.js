// Selecting DOM Elements
const noteTextArea = document.getElementById('note-text');
const addNoteBtn = document.getElementById('add-note-btn');
const notesGrid = document.getElementById('notes-grid');

// 1. Initial Load: Retrieve notes from LocalStorage or default to empty array
let notesArray = JSON.parse(localStorage.getItem('myNotes')) || [];

// 2. Render Function: Displays notes on the screen
function displayNotes() {
    // Clear out current UI grid to avoid duplication
    notesGrid.innerHTML = "";

    // Loop through array and build HTML cards dynamically
    notesArray.forEach((noteText, index) => {
        const noteCard = document.createElement('div');
        noteCard.classList.add('note-card');

        noteCard.innerHTML = `
            <p>${noteText}</p>
            <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
        `;

        notesGrid.appendChild(noteCard);
    });
}

// 3. Add Note Function
function addNote() {
    const textValue = noteTextArea.value.trim();

    // Validation check: Don't add empty notes
    if (textValue === "") {
        alert("Please enter some text first!");
        return;
    }

    // Push note text into local array
    notesArray.push(textValue);

    // Synchronize to LocalStorage (Turn array into a string)
    localStorage.setItem('myNotes', JSON.stringify(notesArray));

    // Clear textarea input
    noteTextArea.value = "";

    // Refresh UI
    displayNotes();
}

// 4. Delete Note Function
window.deleteNote = function(index) {
    // Remove specific item from array using its index position
    notesArray.splice(index, 1);

    // Re-save updated array back to LocalStorage
    localStorage.setItem('myNotes', JSON.stringify(notesArray));

    // Refresh UI
    displayNotes();
}

// Event Listeners
addNoteBtn.addEventListener('click', addNote);

// Run display function immediately on page load
displayNotes();