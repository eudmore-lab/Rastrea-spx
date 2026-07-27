const q=s=>document.querySelector(s), KEY='rastrea-spx-v2';
const input=q('#tracking'), result=q('#result'), hist=q('#history');
const sample='BR2614252802216';
function data(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}}
function save(code){let a=data().filter(x=>x.code!==code);a.unshift({code,date:new Date().toLocaleString('pt-BR')});localStorage.setItem(KEY,JSON.stringify(a.slice(0,50)));render()}
function render(){let a=data();hist.innerHTML=a.length?a.map(x=>`<div class="row"><b>${x.code}</b><small>${x.date}</small></div>`).join(''):'<div class="empty">Nenhuma consulta salva.</div>';[...hist.querySelectorAll('.row')].forEach((r,i)=>r.onclick=()=>{input.value=a[i].code;track()})}
function track(){const code=input.value.trim().toUpperCase().replace(/\s/g,'');if(!code)return alert('Digite o código.');save(code);q('#codeView').textContent=code;if(code===sample){result.classList.remove('hidden');result.scrollIntoView({behavior:'smooth'})}else{result.classList.add('hidden');alert('Ainda não temos integração automática para este código. Use “Abrir rastreamento oficial SPX”.')}}
q('#track').onclick=track;
q('#official').onclick=()=>window.open('https://spx.com.br/br/','_blank','noopener');
q('#paste').onclick=async()=>{try{input.value=(await navigator.clipboard.readText()).trim().toUpperCase()}catch{input.focus()}};
q('#clear').onclick=()=>{localStorage.removeItem(KEY);render()};
render();
