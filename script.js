const $ = s => document.querySelector(s);
const c = SALAO;
for (const [k, v] of Object.entries(c.cores)) document.documentElement.style.setProperty('--' + k, v);
document.title = c.nome + ', Espaço de Beleza';
document.querySelectorAll('[data-nome]').forEach(e => e.textContent = c.nome);
if (c.fotoCapa) $('#capa').style.backgroundImage = `url("${c.fotoCapa}")`;

$('#listaServicos').innerHTML = c.servicos.map(([n, d, p]) => `<li><h3>${n}</h3><p>${d}</p><strong>${p}</strong></li>`).join('');
$('[name=servico]').innerHTML = '<option value="">Escolha</option>' + c.servicos.map(s => `<option>${s[0]}</option>`).join('');
$('#time').innerHTML = c.equipe.map(([n, f]) => `<div><div class="inicial">${n[0]}</div><h3>${n}</h3><p>${f}</p></div>`).join('');
$('#depo').innerHTML = c.depoimentos.map(([t, a]) => `<div><blockquote>“${t}”</blockquote><p>${a}</p></div>`).join('');
$('#horarios').innerHTML = c.horarios.map(h => `<li>${h}</li>`).join('');
$('#endereco').textContent = c.endereco;
$('#mapa').href = c.mapa;
$('#insta').href = c.instagram;

c.galeria.forEach(([nome, foto]) => {
  const b = document.createElement('button');
  b.textContent = nome;
  if (foto) b.style.backgroundImage = `url("${foto}")`;
  b.onclick = () => {
    $('#zoom div').style.backgroundImage = b.style.backgroundImage;
    $('#zoom p').textContent = nome;
    $('#zoom').showModal();
  };
  $('#fotos').append(b);
});
$('#zoom button').onclick = () => $('#zoom').close();

const menu = $('#menu'), menuBtn = $('#menuBtn');
menuBtn.onclick = () => menuBtn.setAttribute('aria-expanded', menu.classList.toggle('aberto'));
menu.onclick = e => { if (e.target.tagName === 'A') { menu.classList.remove('aberto'); menuBtn.setAttribute('aria-expanded', false); } };

const link = msg => `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(msg)}`;
$('#zap').href = link(`Olá, ${c.nome}! Gostaria de informações.`);

const hoje = new Date();
$('[name=data]').min = new Date(hoje - hoje.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$('#form').onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const data = d.data.split('-').reverse().join('/');
  window.open(link(`Olá! Sou ${d.nome} e gostaria de agendar ${d.servico} no dia ${data}, período: ${d.periodo}.`), '_blank');
};
