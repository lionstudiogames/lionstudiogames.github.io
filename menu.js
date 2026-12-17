const toggle=document.getElementById('menu');
const links=document.querySelector('nav');
function openMenu(open){
  toggle.setAttribute('aria-expanded',String(open));
  links.classList.toggle('open',open);
}
toggle.onclick=()=>openMenu(!links.classList.contains('open'));
links.onclick=()=>openMenu(false);
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && links.classList.contains('open')) {openMenu(false);toggle.focus();}
});
document.addEventListener('click',e=>{if(!e.target.closest('header')) openMenu(false);});
