// Fake login wall for QA testing. The credentials are deliberately public and protect nothing.
const USERNAME = 'qa-tester';
const PASSWORD = 'letmein-qa';
const COOKIE = 'qa_session=1';

function loggedIn() {
  return document.cookie.split('; ').includes(COOKIE);
}

// Gated content lives in a <template> until login, so a logged-out visitor's DOM holds only the
// form, the way a real server-side gate behaves. Experiment selectors match only once logged in.
function render() {
  const login = document.getElementById('login');
  const app = document.getElementById('app');
  if (loggedIn()) {
    if (!app.firstElementChild) {
      app.appendChild(document.getElementById('app-template').content.cloneNode(true));
    }
    login.hidden = true;
    app.hidden = false;
  } else {
    app.replaceChildren();
    app.hidden = true;
    login.hidden = false;
  }
}

document.getElementById('login-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const error = document.getElementById('login-error');
  if (form.username.value.trim() === USERNAME && form.password.value === PASSWORD) {
    document.cookie = `${COOKIE}; path=/; SameSite=Lax`;
    error.hidden = true;
    form.reset();
    render();
  } else {
    error.hidden = false;
    form.password.value = '';
    form.password.focus();
  }
});

// Delegated: the Log out button is stamped from the template, so it doesn't exist at load.
document.addEventListener('click', (event) => {
  if (event.target.closest('#logout')) {
    document.cookie = 'qa_session=; path=/; SameSite=Lax; Max-Age=0';
    render();
  }
});

render();
