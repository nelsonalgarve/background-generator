const names={graphite:'Graphite & Champagne',plum:'Ivoire & Prune',slate:'Sable & Bleu Ardoise',sage:'Noir Doux & Sauge'};
const body=document.body;
const toast=document.getElementById('toast');
const modal=document.getElementById('pack-modal');

function setTheme(theme){
  if(!names[theme]) theme='graphite';
  body.classList.remove('theme-graphite','theme-plum','theme-slate','theme-sage');
  body.classList.add(`theme-${theme}`);
  document.querySelectorAll('[data-theme]').forEach(button=>button.classList.toggle('active',button.dataset.theme===theme));
  document.getElementById('theme-name').textContent=names[theme];
  const url=new URL(window.location.href);
  url.searchParams.set('theme',theme);
  history.replaceState({},'',url);
}

function setView(view){
  if(!['home','client','admin'].includes(view)) view='home';
  document.querySelectorAll('.view').forEach(section=>section.classList.toggle('active',section.id===`view-${view}`));
  document.querySelectorAll('[data-view]').forEach(button=>button.classList.toggle('active',button.dataset.view===view));
  const url=new URL(window.location.href);
  url.searchParams.set('view',view);
  history.replaceState({},'',url);
  window.scrollTo({top:0,behavior:'smooth'});
}

function showToast(message='Fonction simulée dans la démonstration.'){
  toast.textContent=message;
  toast.classList.add('show');
  clearTimeout(window.elanToastTimer);
  window.elanToastTimer=setTimeout(()=>toast.classList.remove('show'),3000);
}

document.addEventListener('click',event=>{
  const themeButton=event.target.closest('[data-theme]');
  if(themeButton) setTheme(themeButton.dataset.theme);

  const viewButton=event.target.closest('[data-view]');
  if(viewButton){event.preventDefault();setView(viewButton.dataset.view);}

  if(event.target.closest('.pack-open')){
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
  }

  if(event.target.closest('.demo-action')) showToast('Fonction simulée : aucun formulaire, paiement ou compte réel.');
});

document.getElementById('modal-close').addEventListener('click',()=>{
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
});
modal.addEventListener('click',event=>{
  if(event.target===modal){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}
});

document.getElementById('play-button').addEventListener('click',event=>{
  event.currentTarget.textContent=event.currentTarget.textContent==='▶'?'❚❚':'▶';
  showToast('Lecteur vidéo de démonstration — aucune vidéo commerciale n’est diffusée.');
});

document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}
});

const params=new URLSearchParams(window.location.search);
setTheme(params.get('theme')||'graphite');
setView(params.get('view')||'home');
