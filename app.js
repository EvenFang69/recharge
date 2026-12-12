(()=>{
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const search=$('#search-dialog'),input=$('#search-input'),results=$('#search-results');
 const openSearch=()=>{if(!search.open)search.showModal();input.focus();};
 $$('.search-open').forEach(b=>b.addEventListener('click',openSearch));$('.close-search').addEventListener('click',()=>search.close());
 function populate(){const query=input.value.trim().toLocaleLowerCase();results.replaceChildren();if(!query){$('.search-count').textContent='输入关键词，搜索全部 4 篇教程';return;}
  const matches=(window.SEARCH_DATA||[]).filter(x=>(x.page+' '+x.title).toLocaleLowerCase().includes(query));$('.search-count').textContent=matches.length?`找到 ${matches.length} 条相关内容`:'没有找到相关内容，试试“备用码”或“2FA”。';
  matches.forEach(item=>{const a=document.createElement('a');a.href=item.href;a.className='search-result';const small=document.createElement('small'),p=document.createElement('span');small.textContent=item.page;p.textContent=item.title;a.append(small,p);a.addEventListener('click',()=>{search.close();setTimeout(revealHash,0);});results.append(a);});
 }
 input.addEventListener('input',populate);input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();results.querySelector('a')?.focus();}if(e.key==='Enter')results.querySelector('a')?.click();});
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}});
 const image=$('#image-dialog');$$('.zoom-image').forEach(button=>button.addEventListener('click',()=>{image.querySelector('img').src=button.dataset.image;image.querySelector('img').alt=button.querySelector('img').alt;image.querySelector('a').href=button.dataset.image;image.showModal();}));$('.close-image').addEventListener('click',()=>image.close());
 [search,image].forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
 function revealHash(){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(!target)return;const details=target.closest('details');if(details)details.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}
 window.addEventListener('hashchange',revealHash);if(location.hash)revealHash();
 const top=$('.back-top');function onScroll(){top.classList.toggle('visible',scrollY>500);}window.addEventListener('scroll',onScroll,{passive:true});onScroll();top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

 const toast=document.createElement('div');toast.className='copy-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');document.body.append(toast);
 let toastTimer=0;
 function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);}
 async function copyText(text){
  if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(text);return true;}catch{}}
  const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;left:-9999px;opacity:0';document.body.append(ta);ta.select();
  let ok=false;try{ok=document.execCommand('copy');}catch{}ta.remove();return ok;
 }
 $$('[data-copy]').forEach(btn=>{
  const origText=btn.dataset.label||btn.textContent;
  btn.addEventListener('click',async()=>{
   const text=btn.dataset.copy||'';if(!text)return;
   await copyText(text);
   showToast(btn.dataset.toast||`已复制：${text}`);
   if(btn.classList.contains('copy-id'))return;
   btn.textContent='已复制 ✓';clearTimeout(btn._t);btn._t=setTimeout(()=>{btn.textContent=origText;},1800);
  });
 });
})();
