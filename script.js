const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
function closeNav(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open){closeNav()}else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');nav.classList.add('open')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
const filters=document.querySelectorAll('.filter'),cards=document.querySelectorAll('.credential');
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(f=>{f.classList.toggle('active',f===button);f.setAttribute('aria-pressed',String(f===button))});cards.forEach(c=>{c.hidden=button.dataset.filter!=='all'&&c.dataset.category!==button.dataset.filter})}));
const status=document.querySelector('#copy-status');document.querySelector('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('Evandro.luiz@protonmail.com');status.textContent='Email copied to clipboard.'}catch{status.textContent='Please select and copy the email address above.'}});
document.querySelector('#year').textContent=new Date().getFullYear();
