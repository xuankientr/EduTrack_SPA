document.addEventListener('click', (e) => {
  if (e.target.dataset.cat) {
    Controller.load(e.target.dataset.cat);
  }
});

document.getElementById('loginBtn').onclick = () => Controller.login();
document.getElementById('analyticsBtn').onclick = () => Controller.analytics();

Controller.init();
