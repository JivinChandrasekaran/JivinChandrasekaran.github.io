const root = document.documentElement;
const theme = document.getElementById('theme');
root.dataset.theme = localStorage.getItem('jivin-portfolio-theme') || 'dark';
theme.textContent = root.dataset.theme === 'dark' ? '☼' : '☾';
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  theme.textContent = root.dataset.theme === 'dark' ? '☼' : '☾';
  localStorage.setItem('jivin-portfolio-theme', root.dataset.theme);
});
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.querySelectorAll('a').forEach(item => item.classList.toggle('active', item === link));
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
const projects = {
  portal: ['Online Course Portal System', 'Developed a Flask and HTML course management platform with a normalized MySQL database. The system supports enrollment and attendance tracking through academic workflows. Tools included Python, Flask, MySQL, SQL, HTML and Bootstrap.'],
  iot: ['Energy Aware Healthcare IoT', 'Explored priority based scheduling for reliable, low latency healthcare communication in beyond 5G and 6G networks. The research used Python, Monte Carlo simulation and a Tkinter dashboard to examine latency, reliability and energy use.']
};
const dialog = document.getElementById('projectDialog');
document.querySelectorAll('.project-detail').forEach(button => button.addEventListener('click', () => {
  const [title, text] = projects[button.dataset.project];
  document.getElementById('dialogTitle').textContent = title;
  document.getElementById('dialogText').textContent = text;
  dialog.showModal();
}));
document.getElementById('closeDialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
