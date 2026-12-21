let saved=[]
try{saved=JSON.parse(localStorage.getItem('brew-list')||'[]')}catch{}
let category='All'
function refresh(){
 let count=0
 document.querySelectorAll('[data-save]').forEach(b=>{b.textContent=saved.includes(b.dataset.save)?'Saved ✓':'+ Save';b.setAttribute('aria-pressed',saved.includes(b.dataset.save))})
 document.querySelectorAll('.card').forEach(c=>{
 const show=(category==='All'||category===c.dataset.type||(category==='Saved'&&saved.includes(c.id)))&&c.dataset.search.includes(document.querySelector('input').value.trim().toLowerCase())
 c.style.display=show?'flex':'none';if(show)count++
 })
 let s=document.querySelector('#status');if(s)s.textContent=count?count+' of 6 guides':'No matches. Clear your search or choose All.'
}
document.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>{let k=b.dataset.save;saved=saved.includes(k)?saved.filter(i=>i!==k):[...saved,k];try{localStorage.setItem('brew-list',JSON.stringify(saved))}catch{}refresh()})
document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{category=b.dataset.cat;document.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('active',x===b));refresh()})
let input=document.querySelector('input');if(input)input.oninput=refresh;refresh()
