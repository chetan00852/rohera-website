document.getElementById('y').textContent = new Date().getFullYear();
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('open')));
// Opens the visitor's email app with the inquiry filled in (no server needed).
document.getElementById('inquiry').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `Name: ${f.get('name')}
Phone: ${f.get('phone')}
Email: ${f.get('email')}

${f.get('message')}`;
  location.href = 'mailto:mrchetansonkusale@gmail.com?subject=' + encodeURIComponent('Website Inquiry') + '&body=' + encodeURIComponent(body);
});
