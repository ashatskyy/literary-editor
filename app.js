
"use strict";

const authDialog = document.getElementById("auth-dialog");
const authForm = document.getElementById("auth-form");
const gistInput = document.getElementById("gist-input");
const tokenInput = document.getElementById("token-input");

let GIST_ID = localStorage.getItem("GIST_ID") || "";
let GITHUB_TOKEN = localStorage.getItem("GITHUB_TOKEN") || "";

const FILE_NAME = "text.txt";

const editor = document.getElementById("editor");
const toggleBtn = document.getElementById("toggle-btn");
const mode = document.getElementById("mode-h1");

function showAuthModal() {
  authDialog.classList.remove("hidden");
}

function hideAuthModal() {
  authDialog.classList.add("hidden");
}

function checkCredentials() {
  if (!GIST_ID || !GITHUB_TOKEN) {
    showAuthModal();
  } else {
    hideAuthModal();
    loadFromGist();
  }
}

authForm.addEventListener("submit", function (e) {
  e.preventDefault(); 

  GIST_ID = gistInput.value.trim();
  GITHUB_TOKEN = tokenInput.value.trim();

  localStorage.setItem("GIST_ID", GIST_ID);
  localStorage.setItem("GITHUB_TOKEN", GITHUB_TOKEN);

  hideAuthModal();
  loadFromGist();
});

function resetCredentials() {
  localStorage.removeItem("GIST_ID");
  localStorage.removeItem("GITHUB_TOKEN");
  GIST_ID = "";
  GITHUB_TOKEN = "";
  alert("Данные авторизации недействительны! Введите новые данные.");
  showAuthModal();
}

async function loadFromGist() {
  try {
    const res = await fetch(`https://api.github.com/gists/${GIST_ID}?t=${Date.now()}`, {
      cache: "no-store",
      headers: {
        "Authorization": `Bearer ${GITHUB_TOKEN}`, 
        "Accept": "application/vnd.github+json"
      }
    });

    if (!res.ok) {
      if (res.status === 401 || res.status === 403 || res.status === 404) {
        resetCredentials();
        return;
      }
      throw new Error(`Ошибка сервера: ${res.status}`);
    }
    
    const data = await res.json();
   
    editor.textContent = data.files[FILE_NAME]?.content || "";
  } catch (err) {
    console.error("Error:", err);
  }
}

checkCredentials();

toggleBtn.addEventListener("click", async function () {
  const isEditing = editor.isContentEditable;

  if (isEditing) {
   
    const newContent = editor.textContent;

    toggleBtn.textContent = "СОХР...";
    toggleBtn.disabled = true;

    try {
      const res = await fetch(`https://api.github.com/gists/${GIST_ID}`, {
        method: "PATCH",
        headers: {
          "Authorization": `Bearer ${GITHUB_TOKEN}`,
          "Accept": "application/vnd.github+json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          files: {
            [FILE_NAME]: { content: newContent }
          }
        })
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403 || res.status === 404) {
          resetCredentials();
          return;
        }
        throw new Error(`Ошибка сервера: ${res.status}`);
      }

      editor.setAttribute("contenteditable", "false");
      toggleBtn.textContent = "РЕДАКТ";
      mode.textContent = "ЧТЕНИЕ";

    } catch (err) {
      console.error(err);
      toggleBtn.textContent = "ОТПР";
    } finally {
      toggleBtn.disabled = false;
    }

  } else {
    const currentScrollY = window.scrollY;

    editor.setAttribute("contenteditable", "true");
    editor.style.webkitUserSelect = "text"; 
    editor.style.userSelect = "text";

    editor.focus({ preventScroll: true }); 

    window.scrollTo(0, currentScrollY);

    toggleBtn.textContent = "ОТПР";
    mode.textContent = "РЕДАКТ";
  }
});