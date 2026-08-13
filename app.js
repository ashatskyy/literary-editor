"use strict";

const s = document.getElementById("screen");
const inf = document.getElementById("inflow");
const form = document.getElementById("myForm");
const submitBtn = document.getElementById("submit");
const mode = document.getElementById("mode-h1");


form.addEventListener("submit", function (event) {
  event.preventDefault();

  const currentScroll = window.scrollY;

	if (inf.value.trim() !== "") {
		const formattedText = inf.value.replace(/\n/g, "<br>");

		s.innerHTML = formattedText;
	} else { 
		s.innerHTML = '';
	}

  inf.classList.toggle("hidden");

  s.classList.toggle("hidden");

  submitBtn.textContent = inf.classList.contains("hidden") ? "РЕДАКТ" : "ОТПР";

  mode.textContent = inf.classList.contains("hidden") ? "ЧТЕНИЕ" : "РЕДАКТ";

  window.scrollTo(0, currentScroll);
});


inf.addEventListener("input", function () {
  const currentScroll = window.scrollY;

  this.style.height = "auto";

  this.style.height = this.scrollHeight + "px";

  window.scrollTo(0, currentScroll);
});
