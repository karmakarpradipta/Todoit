function changeTheme() {
  document.body.classList.toggle('dark-theme')
  const span = document.querySelector('#theme-toggle-btn span');
  document.body.classList.contains('dark-theme')?
    span.textContent='light_mode':span.textContent='dark_mode'
}

document.addEventListener("DOMContentLoaded", () => {
  const headerMenuBtn = document.getElementById("header-menu-btn");
  const headerMenu = document.getElementById("header-option-menu");

  document.getElementById('theme-toggle-btn').addEventListener('click',changeTheme)
  headerMenuBtn.addEventListener("click", () => {
    headerMenu.classList.toggle("open");
  });
  document.addEventListener("click", (e) => {
    if (!headerMenuBtn.contains(e.target) && !headerMenu.contains(e.target)) {
      headerMenu.classList.remove("open");
    }
  });
});
