// "use strict";

// const s = document.getElementById('screen');
// const inf = document.getElementById('inflow'); 
// const form = document.getElementById('myForm');
// const submitBtn = document.getElementById('submit');

// form.addEventListener('submit', function (event) {
//   event.preventDefault();

//   if (inf.value.trim() !== '') {
//     const formattedText = inf.value.replace(/\n/g, '<br>');
//     s.innerHTML = formattedText;
//   }

//   inf.classList.toggle('hidden');
//   s.classList.toggle('hidden');

//   submitBtn.textContent = inf.classList.contains('hidden') ? 'РЕДАКТИРОВАТЬ' : 'ОТПРАВИТЬ';
// });

// 
// inf.addEventListener('input', function () {
//   this.style.height = 'auto';
//   this.style.height = this.scrollHeight + 'px';
// });
// 


// inf.addEventListener('input', function () {
 
//   const currentScroll = window.scrollY;


//   this.style.height = 'auto';
//   this.style.height = this.scrollHeight + 'px';


//   window.scrollTo(0, currentScroll);
// });

"use strict";

const s = document.getElementById('screen');
const inf = document.getElementById('inflow'); 
const form = document.getElementById('myForm');
const submitBtn = document.getElementById('submit');

form.addEventListener('submit', function (event) {
  event.preventDefault();


  const currentScroll = window.scrollY;

  if (inf.value.trim() !== '') {
    const formattedText = inf.value.replace(/\n/g, '<br>');
    s.innerHTML = formattedText;
  }


  inf.classList.toggle('hidden');
  s.classList.toggle('hidden');


  submitBtn.textContent = inf.classList.contains('hidden') ? 'РЕДАКТИРОВАТЬ' : 'ОТПРАВИТЬ';

 
  window.scrollTo(0, currentScroll);
});


inf.addEventListener('input', function () {
  const currentScroll = window.scrollY;

  this.style.height = 'auto';
  this.style.height = this.scrollHeight + 'px';

  window.scrollTo(0, currentScroll);
});