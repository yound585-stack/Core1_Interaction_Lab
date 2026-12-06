var notes = 
["C",
"D",
"E",
"F",
"G",
"A",
"B",
"C2",
]

// Selecting HTML Element
var mainContent = document.querySelector("main")

// For Loop
for (let i = 0; i < notes.length; i++) {

  // Creating HTML Element dynamically
  let noteElement = document.createElement("span");
  // Add ID and Class to the HTML Element
  noteElement.id = notes[i];
  noteElement.classList.add("name");
  noteElement.textContent = notes[i]

// Start Audio 

// Get the file name of the audio file based on the note and create a new Audio object
  let fileName = (i === notes.length - 1) ? "c2" : notes[i].toLowerCase();
let audio = new Audio("audio/" + fileName + ".mp3");
  

// Mouse Enter and Mouse Leave Event Listeners
    noteElement.addEventListener("mouseenter", function() {
    audio.play();
    });
    
  noteElement.addEventListener("mouseleave", function() {
    audio.pause();
    audio.currentTime = 0;
  });

  // End Audio

  // Appending HTML Element to the HTML Document
  document.body.appendChild(noteElement);

}


