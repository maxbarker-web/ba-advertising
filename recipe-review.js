import {renderFolderRecipe} from './folder-recipe-page.js?v=10';
import {liveRecipes} from './recipe-data.js?v=12';
const $=s=>document.querySelector(s),screen=$('#screen'),chrome=$('#chrome'),layers=$('#layers');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=n=>'<img class="icon" src="assets/'+n+'.svg" alt="">';
const act=(action,label,inner,extra='')=>'<button data-action="'+action+'" aria-label="'+esc(label)+'" '+extra+'>'+inner+'</button>';
const photo=n=>'assets/'+n;
const bookmark=(isSaved=false)=>icon(isSaved?'saved-imgBookmark2':'recipe-imgBookmark1');
const params=new URLSearchParams(location.search);
let variant=['1','2'].includes(params.get('variant'))?params.get('variant'):'1';
let layout=params.get('layout')==='proposed'?'proposed':'current';
let active=liveRecipes.find(r=>r.id===params.get('recipe'))?.id||liveRecipes[0].id;
const rcp=()=>liveRecipes.find(r=>r.id===active);
let toastTimer,saved=new Set(),checks=new Map(),ratings=new Map(),comments=new Map(),modalOpen=false;
const variants=[{id:'1',title:'Footer ad below comments',subtitle:'Bottom ad before Similar Recipes',preferred:true},{id:'2',title:'Footer ad above comments',subtitle:'Bottom ad before ratings & comments'}];
function ad(id){return '<section id="'+id+'" data-anchor="'+id+'" class="ad-unit" aria-label="Advertisement"><span class="ad-label">Advertisement</span><div class="ad-creative">300 × 250</div></section>';}
function jump(id){const node=document.getElementById(id);if(!node)return;const s=Number(getComputedStyle(document.documentElement).getPropertyValue('--device-scale'))||1;screen.scrollTo({top:screen.scrollTop+(node.getBoundingClientRect().top-screen.getBoundingClientRect().top)/s-100,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
function anchor(){const s=Number(getComputedStyle(document.documentElement).getPropertyValue('--device-scale'))||1;return [...screen.querySelectorAll('[data-anchor]')].map(n=>({id:n.id,delta:(n.getBoundingClientRect().top-screen.getBoundingClientRect().top)/s})).filter(n=>n.delta<=160).at(-1);}
function notify(text){clearTimeout(toastTimer);$('#toast').textContent=text;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,2300);}
function controls(){
 const note=layout==='current'?'<strong>Current:</strong> top ad before Ingredients, with no ads between steps.':'<strong>Proposed:</strong> top ad between Ingredients and Method.<br><strong>9+ steps:</strong> additional ads after steps 4, 8, 12… (never after the final step).';
 $('#review-controls').innerHTML='<nav class="approach-list" aria-label="Ad approach"><button data-layout="current" aria-pressed="'+(layout==='current')+'">Current</button><button data-layout="proposed" aria-pressed="'+(layout==='proposed')+'">Moved ad + step ads</button></nav><nav class="version-list" aria-label="Footer ad placement">'+variants.map(v=>'<button data-variant="'+v.id+'" aria-pressed="'+(variant===v.id)+'">'+v.title+'</button>').join('')+'</nav><div class="recipe-picker"><label class="visually-hidden" for="recipe-select">Live recipe example</label><select id="recipe-select">'+liveRecipes.map(x=>'<option value="'+x.id+'" '+(active===x.id?'selected':'')+'>'+x.steps.length+' steps · '+esc(x.title)+'</option>').join('')+'</select></div><div class="step-lengths" aria-label="Recipe lengths">'+liveRecipes.map(x=>'<button data-recipe="'+x.id+'" aria-pressed="'+(active===x.id)+'" title="'+esc(x.title)+'">'+x.steps.length+'<span>steps</span></button>').join('')+'</div><p class="ad-logic-note">'+note+'<br><strong>Footer ad:</strong> above or below comments, as selected.</p>';
 $('#recipe-select').onchange=e=>changeRecipe(e.target.value);fit();
}

function render(preserveAnchor=false){const old=preserveAnchor?anchor():null,r=rcp(),rating=ratings.get(active)||0;modalOpen=false;screen.inert=false;chrome.inert=false;layers.innerHTML='';
 const qs=new URLSearchParams({layout,variant,recipe:active});history.replaceState(null,'',location.pathname+'?'+qs);
 controls();screen.dataset.layout=layout;screen.dataset.variant=variant;screen.dataset.recipe=active;
 const adapt=x=>({...x,name:x.title,description:x.intro,image:x.image.replace('assets/',''),time:x.time||'',dateLabel:new Date(x.date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}).toUpperCase(),avatar:x.id==='stone-fruit-and-salami-panzanella'?'recipe-imgBylineImage.webp':null});
 renderFolderRecipe({screen,chrome,active,recipe:id=>adapt(liveRecipes.find(x=>x.id===id)),act,esc,photo,icon,bookmark,isSaved:id=>saved.has(id),checked:checks.get(active)||new Set(),state:{ratings:Object.fromEntries(ratings)},testIngredients:r.ingredients,testSteps:r.steps,similarIds:liveRecipes.filter(x=>x.id!==active).slice(0,3).map(x=>x.id)});
 screen.querySelector('.recipe-content>h1').id='recipe-top';
 const headers=screen.querySelectorAll('.recipe-section-heading');headers[0].id='ingredients';headers[1].id='method-heading';
 screen.querySelectorAll('.method>section').forEach((n,i)=>{n.id='step-'+(i+1);n.dataset.step=i+1;});
 const steps=[...screen.querySelectorAll('.method>section[data-step]')];
 steps.forEach((node,i)=>{const title=r.sections[i];if(title&&title!==r.sections[i-1]){const heading=document.createElement('p');heading.className='eyebrow';heading.textContent=title;node.before(heading);}});
 if(layout==='proposed'&&r.steps.length>8)steps.forEach((node,i)=>{const n=i+1;if(n%4===0&&n<steps.length)node.insertAdjacentHTML('afterend',ad('step-ad-'+n));});
 const recirc=screen.querySelector('.recipe-content>.home-carousel');recirc.id='similar-recipes';
 screen.querySelectorAll('[id]').forEach(n=>n.dataset.anchor=n.id);
 if(layout==='proposed')screen.querySelector('#method-heading').insertAdjacentHTML('beforebegin',ad('top-ad'));
 else screen.querySelector('.description').insertAdjacentHTML('afterend',ad('top-ad'));
 screen.querySelector('#rating-unit').insertAdjacentHTML(variant==='2'?'beforebegin':'afterend',ad('bottom-ad'));
 if(!r.time)screen.querySelector('.facts>div:last-child').remove();
 if(old){const target=document.getElementById(old.id)||document.getElementById(old.id.replace('step-ad-','step-'));if(target){const s=Number(getComputedStyle(document.documentElement).getPropertyValue('--device-scale'))||1;screen.scrollTop+=(target.getBoundingClientRect().top-screen.getBoundingClientRect().top)/s-old.delta;}}else screen.scrollTop=0;
}
function changeRecipe(id){if(!liveRecipes.some(r=>r.id===id))return;active=id;render();}
function closeModal(){modalOpen=false;screen.inert=false;chrome.inert=false;layers.innerHTML='';}
function openComments(){modalOpen=true;screen.inert=true;chrome.inert=true;const items=comments.get(active)||[];layers.innerHTML='<button class="shade" data-action="close" aria-label="Close comments"></button><section class="sheet comment-sheet" role="dialog" aria-modal="true" aria-label="Comments"><button class="handle" data-action="close" aria-label="Close comments"></button><h2 class="sheet-title">Comments</h2><div class="demo-comments"><p class="prototype-note">Review prototype · comments added here stay in this session.</p>'+items.map(t=>'<article><span class="eyebrow">You · Just now</span><p>'+esc(t)+'</p></article>').join('')+'</div><form class="comment-form"><textarea aria-label="Your comment" placeholder="Add a comment" required></textarea><button class="primary">Post comment</button></form></section>';layers.querySelector('.handle').focus();layers.querySelector('form').onsubmit=e=>{e.preventDefault();const t=layers.querySelector('textarea').value.trim();if(t){comments.set(active,[...items,t]);openComments();}};}
document.addEventListener('click',async e=>{
 const approach=e.target.closest('button[data-layout]');if(approach){layout=approach.dataset.layout;render(true);return;}
 const v=e.target.closest('button[data-variant]');if(v){variant=v.dataset.variant;render(true);return;}
 const r=e.target.closest('button[data-recipe],button[data-open-recipe]');if(r){changeRecipe(r.dataset.recipe||r.dataset.openRecipe);return;}
 const j=e.target.closest('[data-jump]');if(j){jump(j.dataset.jump);return;}
 const rate=e.target.closest('[data-rate]');if(rate){ratings.set(active,Number(rate.dataset.rate));render(true);notify('Rating saved in this preview');return;}
 const a=e.target.closest('[data-action]')?.dataset.action;
 if(a==='comments')openComments();if(a==='close')closeModal();
 if(a==='description'){const d=screen.querySelector('.description');d.classList.toggle('expanded');e.target.closest('button').textContent=d.classList.contains('expanded')?'Less':'More';return;}
 if(a==='jump-rating'){jump('rating-unit');return;}
 if(a==='back'){screen.scrollTo({top:0,behavior:'smooth'});return;}
 if(a==='open-recipe'){changeRecipe(e.target.closest('[data-id]').dataset.id);return;}
 if(a==='rate'){ratings.set(active,Number(e.target.closest('[data-value]').dataset.value));render(true);notify('Rating saved in this preview');return;}
 if(a==='card-save'){const id=e.target.closest('[data-id]').dataset.id;saved.has(id)?saved.delete(id):saved.add(id);render(true);notify(saved.has(id)?'Recipe saved in this preview':'Recipe unsaved');return;}
 if(a==='save'){saved.has(active)?saved.delete(active):saved.add(active);render(true);notify(saved.has(active)?'Recipe saved in this preview':'Recipe unsaved');}
 if(a==='share'||a==='copy'){try{await navigator.clipboard.writeText(a==='share'?location.href:rcp().ingredients.join('\n'));notify(a==='share'?'Version link copied':'Ingredients copied');}catch{notify('Use your browser to copy this page link');}}
});
document.addEventListener('change',e=>{if(e.target.matches('[data-ingredient]')){const set=checks.get(active)||new Set(),i=Number(e.target.dataset.ingredient);e.target.checked?set.add(i):set.delete(i);checks.set(active,set);}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();if(e.key==='Tab'&&modalOpen){const a=[...layers.querySelectorAll('button,textarea')],first=a[0],last=a.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
$('#reset').onclick=()=>{layout='current';variant='1';active=liveRecipes[0].id;saved.clear();checks.clear();ratings.clear();comments.clear();$('#toast').hidden=true;render();};
function fit(){const desktop=innerWidth>=1000;const top=desktop?0:Math.ceil($('#review-controls').getBoundingClientRect().height)+20;document.documentElement.style.setProperty('--review-top-space',top+'px');const w=desktop?innerWidth-400:innerWidth-26;const h=innerHeight-(desktop?56:top+16);const s=Math.max(.27,Math.min(1,w/415,h/874));document.documentElement.style.setProperty('--device-scale',s);$('.device-wrap').style.width=415*s+'px';$('.device-wrap').style.height=874*s+'px';}
addEventListener('resize',fit);fit();render();
