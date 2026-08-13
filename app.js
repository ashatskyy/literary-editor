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

// Проверка наличия данных
function checkCredentials() {
  if (!GIST_ID || !GITHUB_TOKEN) {
    authDialog.showModal(); // Открываем окно с 2 полями
  } else {
    loadFromGist();
  }
}

// Обработка единственной кнопки "ОТПРАВИТЬ"
authForm.addEventListener("submit", function () {
  GIST_ID = gistInput.value.trim();
  GITHUB_TOKEN = tokenInput.value.trim();

  localStorage.setItem("GIST_ID", GIST_ID);
  localStorage.setItem("GITHUB_TOKEN", GITHUB_TOKEN);

  loadFromGist();
});

// Функция сброса при ошибках (401, 403, 404)
function resetCredentials() {
  localStorage.removeItem("GIST_ID");
  localStorage.removeItem("GITHUB_TOKEN");
  GIST_ID = "";
  GITHUB_TOKEN = "";
  alert("Данные авторизации недействительны! Введите новые данные.");
  authDialog.showModal(); // Снова показываем окно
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
    editor.innerText = data.files[FILE_NAME]?.content || "";
  } catch (err) {
    console.error("Error:", err);
  }
}

// Старт программы
checkCredentials();

toggleBtn.addEventListener("click", async function () {
  const isEditing = editor.isContentEditable;

  if (isEditing) {
    const newContent = editor.innerText;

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

      editor.contentEditable = "false";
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

    editor.contentEditable = "true";
    editor.focus({ preventScroll: true }); 
    window.scrollTo(0, currentScrollY);

    toggleBtn.textContent = "ОТПР";
    mode.textContent = "РЕДАКТ";
  }
});