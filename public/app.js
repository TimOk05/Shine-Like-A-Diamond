const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu(returnFocus = false) {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  navigation.classList.remove('is-open');
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
matchMedia('(min-width: 651px)').addEventListener('change', () => closeMenu());

const slider = document.querySelector('.comparison input');
slider.addEventListener('input', () => {
  slider.closest('.comparison').style.setProperty('--position', `${slider.value}%`);
  slider.setAttribute('aria-valuetext', `${slider.value}% before image visible`);
});

document.querySelectorAll('[data-priority]').forEach(link => {
  link.addEventListener('click', () => { document.querySelector('#priority').value = link.dataset.priority; });
});

const form = document.querySelector('#enquiry-form');
const dialog = document.querySelector('#enquiry-dialog');
const preview = document.querySelector('#message-preview');
const status = document.querySelector('#copy-status');
const fields = [document.querySelector('#name'), document.querySelector('#area')];
function validateField(field) {
  const valid = field.value.trim().length > 0;
  const error = document.querySelector(`#${field.id}-error`);
  field.setAttribute('aria-invalid', String(!valid));
  if (!valid) {
    field.setAttribute('aria-describedby', error.id);
    error.textContent = field.id === 'name' ? 'Please tell us your first name.' : 'Please add your town or postcode.';
  } else {
    field.removeAttribute('aria-describedby');
    error.textContent = '';
  }
  return valid;
}
fields.forEach(field => field.addEventListener('input', () => {
  if (field.hasAttribute('aria-invalid')) validateField(field);
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const results = fields.map(validateField);
  if (results.includes(false)) {
    fields[results.indexOf(false)].focus();
    document.querySelector('#form-status').textContent = 'Please complete your name and location.';
    return;
  }
  const name = fields[0].value.trim();
  const area = fields[1].value.trim();
  const priority = document.querySelector('#priority').value;
  const details = document.querySelector('#details').value.trim();
  preview.value = `Hi Shine Like A Diamond! I’m ${name} and I’m looking for help with cleaning my home in ${area}.` +
    (priority ? `\n\nMy main priority is: ${priority.toLowerCase()}.` : '') +
    (details ? `\n\n${details}` : '') +
    '\n\nCould you let me know whether you cover my area, your availability and what you’d need to put a quote together? Thank you!';
  status.textContent = 'Copy your message, then paste it into a chat with the team.';
  document.querySelector('#copy-message').textContent = 'Copy message';
  dialog.showModal();
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
document.querySelector('#copy-message').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(preview.value);
    document.querySelector('#copy-message').textContent = 'Message copied';
    status.textContent = 'Copied. Open Instagram and paste your message into a chat with the team.';
  } catch {
    preview.focus();
    preview.select();
    status.textContent = 'Your browser couldn’t copy automatically. The message is selected — use your device’s Copy command.';
  }
});
