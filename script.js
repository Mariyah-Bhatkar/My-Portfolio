document.getElementById('year').textContent=new Date().getFullYear();
const menu=document.getElementById('menu');
const navLinks=document.getElementById('navLinks');
menu.addEventListener('click',()=>navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>navLinks.classList.remove('open')));