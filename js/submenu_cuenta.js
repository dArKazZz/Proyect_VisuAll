document.addEventListener('DOMContentLoaded', function () {
    var subMenu = document.querySelector('.submenu');
    var subMenuIdio = document.querySelector('.submenu-idio');
    var openSubMenu = document.querySelector('.abrir_submenu');
    var openSubMenuIdio = document.querySelector('.abrir_submenu-idio');



    openSubMenu.addEventListener('click', function () {
        subMenu.classList.toggle('show');
    });

    document.addEventListener('click', function (e) {
        if (subMenu.classList.contains('show') &&
            !subMenu.contains(e.target) &&
            !openSubMenu.contains(e.target)) {
            subMenu.classList.remove('show');
        }
    });

    ///

    openSubMenuIdio.addEventListener('click', function () {
        subMenuIdio.classList.toggle('show');
    });

    document.addEventListener('click', function (e) {
        if (subMenuIdio.classList.contains('show') &&
            !ssubMenuIdio.contains(e.target) &&
            !openSubMenuIdio.contains(e.target)) {
            subMenuIdiou.classList.remove('show');
        }
    });
});

