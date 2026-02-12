// Mobil menü toggle
document.querySelector('.menu-toggle').addEventListener('click', function () {
  document.querySelector('.nav-links').classList.toggle('active');
});

// Menü bezárása linkre kattintáskor
document.querySelectorAll('.nav-links a').forEach(function (link) {
  link.addEventListener('click', function () {
    document.querySelector('.nav-links').classList.remove('active');
  });
});

// Kapcsolati form kezelése
function handleSubmit(e) {
  e.preventDefault();
  alert('Köszönjük üzenetét! Hamarosan felvesszük Önnel a kapcsolatot.');
  e.target.reset();
}
