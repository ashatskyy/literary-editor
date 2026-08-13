"use strict";

const editor = document.getElementById("editor");
const toggleBtn = document.getElementById("toggle-btn");
const mode = document.getElementById("mode-h1");

toggleBtn.addEventListener("click", function () {
  const isEditing = editor.isContentEditable;

  if (isEditing) {
    editor.contentEditable = "false";
    toggleBtn.textContent = "РЕДАКТ";
    mode.textContent = "ЧТЕНИЕ";
  } else {

    const currentScrollY = window.scrollY;

    editor.contentEditable = "true";
    
  
    editor.focus({ preventScroll: true }); 


    window.scrollTo(0, currentScrollY);

    toggleBtn.textContent = "ОТПР";
    mode.textContent = "РЕДАКТ";
  }
});