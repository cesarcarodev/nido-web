function goTo(id){document.getElementById(id).scrollIntoView({behavior:'smooth'});}
function toggleMenu(){
  document.getElementById('ham').classList.toggle('open');
  document.getElementById('mobile-menu').classList.toggle('open');
}
function enviarForm(){
  const n=document.getElementById('res-nombre').value;
  const t=document.getElementById('res-tel').value;
  if(!n||!t){alert('Completa nombre y teléfono.');return;}
  document.getElementById('success-msg').style.display='block';
  document.querySelector('.btn-submit').style.display='none';
}
