// Behaviour only. To change text or videos, edit content.js instead.
const $ = id => document.getElementById(id);
const make = (tag, cls, text) => {const e=document.createElement(tag); if(cls)e.className=cls; if(text!==undefined)e.textContent=text; return e;};
const dialog=$('video-dialog'), player=$('player');
let previousFocus=null;
// Accept a standard YouTube URL, Shorts URL, embed URL or the 11-character video ID.
function videoId(value){
  if(!value)return null;
  if(/^[\w-]{11}$/.test(value.trim()))return value.trim();
  try{const u=new URL(value);const host=u.hostname.toLowerCase();let id;
    if(host==='youtu.be')id=u.pathname.split('/')[1];
    else if(['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(host))id=u.searchParams.get('v')||(/^\/(shorts|embed|live)\//.test(u.pathname)?u.pathname.split('/')[2]:null);
    return /^[\w-]{11}$/.test(id||'')?id:null;
  }catch{return null;}
}
function openVideo(project){
  previousFocus=document.activeElement;
  $('video-title').textContent=project.title;
  $('video-role').textContent=[project.category,project.role].filter(Boolean).join(' · ');
  $('video-description').textContent=project.description;
  player.replaceChildren();
  const id=videoId(project.youtube), link=$('youtube-link');
  link.hidden=!id;
  if(id){
    const frame=make('iframe');frame.title=project.title;frame.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;frame.referrerPolicy='strict-origin-when-cross-origin';frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;player.append(frame);link.href=`https://www.youtube.com/watch?v=${id}`;
  }else{player.append(make('p','','Preview only — add your YouTube link in content.js to enable playback.'));link.removeAttribute('href');}
  dialog.showModal();$('close-video').focus();
}
$('close-video').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{player.replaceChildren();previousFocus?.focus();});
function thumbnail(project){const b=make('button','media-button');b.type='button';b.setAttribute('aria-label',`Play ${project.title}`);const img=make('img');img.src=project.thumbnail;img.alt='';img.loading='lazy';const play=make('span','play');play.setAttribute('aria-hidden','true');b.append(img,play);b.addEventListener('click',()=>openVideo(project));return b;}
const reel=make('div','reel');const caption=make('div','reel-caption');const label=make('div');label.append(make('strong','',portfolio.showreel.title),make('span','meta',portfolio.showreel.category));caption.append(label,make('span','duration',portfolio.showreel.duration));reel.append(thumbnail(portfolio.showreel),caption);$('showreel').append(reel);
const categories=['All',...new Set(portfolio.projects.map(p=>p.category))];
function render(category){const list=portfolio.projects.filter(p=>category==='All'||p.category===category);$('projects').replaceChildren();$('count').textContent=`${String(list.length).padStart(2,'0')} / Projects`;for(const p of list){const card=make('article','project');card.append(thumbnail(p),make('h3','',p.title),make('p','meta',`${p.category} · ${p.role}`));$('projects').append(card);}for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b.textContent===category));}
for(const c of categories){const b=make('button','',c);b.type='button';b.addEventListener('click',()=>render(c));$('filters').append(b);}render('All');
$('brand').replaceChildren(document.createTextNode(portfolio.name.toUpperCase()),make('span','','.'));document.title=`${portfolio.name} — Senior Video Editor`;$('bio').textContent=portfolio.bio;for(const s of portfolio.skills)$('skills').append(make('span','',s));
if(portfolio.resume){$('resume').href=portfolio.resume;$('resume').download='';$('resume').hidden=false;}
function contact(label,url,external=false){if(!url)return;const a=make('a','',label);a.href=url;if(external){a.target='_blank';a.rel='noopener noreferrer';}$('contact-links').append(a);}
if(portfolio.email)contact(portfolio.email+' ↗','mailto:'+portfolio.email);contact('LinkedIn ↗',portfolio.linkedin,true);contact('Instagram ↗',portfolio.instagram,true);if(!$('contact-links').children.length)$('contact-links').append(make('span','meta','Contact details will appear here after you add them in content.js.'));
$('copyright').textContent=`© ${new Date().getFullYear()} ${portfolio.name}. All rights reserved.`;
