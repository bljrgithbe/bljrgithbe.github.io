function sendMsg(e){
  e.preventDefault();
  const name = document.getElementById('name').value;
  alert(Makasih ${name}! Pesan kamu sudah terkirim.);
  e.target.reset();
}

// Animasi scroll halus untuk navbar
document.querySelectorAll('nav a').forEach(link=>{
  link.addEventListener('click',e=>{
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior:'smooth'
    });
  });
});