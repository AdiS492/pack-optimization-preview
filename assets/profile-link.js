(function () {
  document.querySelectorAll('.account-dropdown').forEach(function (menu) {
    var link = document.createElement('a');
    link.className = 'account-menu-item';
    link.setAttribute('role', 'menuitem');
    link.href = 'profile.html';
    link.textContent = 'Switch profile';
    link.style.cssText = 'display:block;text-decoration:none;padding:12px 16px;color:inherit';
    menu.prepend(link);
  });
}());
