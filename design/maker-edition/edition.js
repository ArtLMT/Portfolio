const items = [
  ['room', 'Room of Memories'],
  ['flower', 'FlowerPlus'],
  ['three', 'Project three'],
  ['four', 'A longer project title'],
  ['five', 'Project five'],
  ['six', 'Project six']
];
const picker = document.querySelector('.picker');
const gallery = document.querySelector('.gallery');
items.forEach(([id, title], index) => {
  if (index > 1) {
    const sample = document.createElement('div');
    sample.className = 'spread test';
    sample.id = id;
    sample.hidden = true;
    sample.innerHTML = '<div class="folio" aria-hidden="true">0' + (index + 1) + '</div><div><small>Layout sample</small><h3>' + title + '</h3><p>Reserved for a future project.</p></div>';
    gallery.append(sample);
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = title;
  button.setAttribute('aria-controls', id);
  button.addEventListener('click', () => show(id));
  picker.append(button);
});
function show(id) {
  const index = items.findIndex(([key]) => key === id);
  if (index < 0) return;
  items.forEach(([key], i) => {
    document.getElementById(key).hidden = i !== index;
    picker.children[i].setAttribute('aria-pressed', String(i === index));
  });
  document.getElementById('position').textContent = (index + 1) + ' of 6';
}
function followProject(id) {
  show(id);
  document.getElementById(id).scrollIntoView({block:'start'});
}
document.querySelectorAll('.letter a').forEach(link => {
  link.addEventListener('click', () => show(link.hash.slice(1)));
});
show('room');
const target = location.hash.slice(1);
if (items.some(([id]) => id === target)) followProject(target);
window.addEventListener('hashchange', () => {
  const id = location.hash.slice(1);
  if (items.some(([key]) => key === id)) followProject(id);
});
