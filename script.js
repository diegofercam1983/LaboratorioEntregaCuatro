// scripts.js

// Cerrar automáticamente el menú hamburguesa al hacer clic en un enlace
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('.navbar-nav .nav-link, .dropdown-item').forEach(function (link) {
    link.addEventListener('click', function () {
      var nav = document.getElementById('navbarNavDropdown');
      if (nav && nav.classList.contains('show')) {
        var collapse = bootstrap.Collapse.getOrCreateInstance(nav);
        collapse.hide();
      }
    });
  });
});

    document.querySelectorAll('.navbar-nav .nav-link, .dropdown-item').forEach(function (link) {
      link.addEventListener('click', function () {
        var nav = document.getElementById('navbarNavDropdown');
        if (nav && nav.classList.contains('show')) {
          var collapse = bootstrap.Collapse.getOrCreateInstance(nav);
          collapse.hide();
        }
      });
    });
