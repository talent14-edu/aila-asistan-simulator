const roles = {Y:'Yönetici',O:'Öğretmen',S:'Öğrenci',V:'Veli'};
const hello = {Y:'Demo Okullarının kullanımını, katılımını ve görevlerini birlikte inceleyebiliriz.',O:'Sınıflarınız, içerikleriniz ve görevleriniz için buradayım.',S:'Görevlerine birlikte bakabilir veya takıldığın bir konuyu konuşabiliriz.',V:'Elif’in görevlerine ve öğretmeninden gelen notlara birlikte bakabiliriz.'};
const $ = id => document.getElementById(id);
const chat = $('chat');
const normalize = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,' ').trim();
const now = () => new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Istanbul'});
const permitted = g => g.id.startsWith(role) || g.id==='C';
const flat = groups.flatMap(g=>g.items.map(l=>({...l,group:g})));
let role, branch, leaf, pending, failures, period;
function path(...parts){showEndpoint(leaf?.id);if(activeClass&&!parts.includes(activeClass))parts.unshift(activeClass);$('path').textContent=[roles[role],...parts].join(' › ')}
function element(tag,cls,text){const e=document.createElement(tag);e.className=cls;e.textContent=text;return e}
function clearChoices(){chat.querySelector('.choices')?.remove()}
function say(text,sent=false){clearChoices();const b=element('div','bubble'+(sent?' sent':''),text);b.append(element('time','',now()+(sent?'  ✓✓':'')));chat.append(b);chat.scrollTop=chat.scrollHeight}
function choices(rows){clearChoices();const box=element('div','choices','');for(const [label,fn] of rows){const b=element('button','',label);b.choose=fn;b.onclick=()=>{say(label,true);fn()};box.append(b)}chat.append(box);box.scrollIntoView({block:'nearest',container:'nearest'});if(box.offsetHeight>chat.clientHeight*.55)chat.scrollTop=box.offsetTop-chat.offsetTop-85}
function menu(greeting=false){clearClass();personSession=null;branch=leaf=pending=null;path('Ana menü');say(greeting?'Merhaba! '+hello[role]:'Hangi konuda yardımcı olayım?');choices(groups.filter(permitted).map(g=>[g.ad,()=>openBranch(g)]))}
function openBranch(g){if(role==='O'&&g.id==='O2')return collectionHome();if(role==='O'&&g.id==='O3')return classList();clearClass();personSession=null;pending=leaf=null;branch=g;path(g.ad);say(g.ad+' hakkında ne öğrenmek istersiniz?');choices(g.items.map(l=>[l.ad,()=>select(l,g)]))}
function next(){if(activeClass)return classEnd();choices([['Bu konudaki seçenekler',()=>openBranch(branch)],['Ana menü',()=>menu()]])}
function select(l,g){if(!permitted(g))return;
personSession=null;
if(role==='O'&&g.id==='O2')return collectionList('',l.id==='O2.2');
if(role==='O'&&l.id==='O3.1')return classList();
if(role==='O'&&(l.id.startsWith('O4.')||l.id==='O3.3'))return runClass(l.id);
if(l.id==='O3.2'||l.id==='O7.1')return startPerson('student','','Son 30 gün',l.id==='O7.1');
if(l.id===personLeaf.student)return startPerson('student');
if(l.id===personLeaf.teacher)return startPerson('teacher');
branch=g;leaf=l;pending=null;failures=0;path(g.ad,l.ad);
if(l.id==='C1')return menu();if(l.id==='C7')return unknown();if(l.id==='C2'){pending='code';say('Bağlantıyı denemek için örnek kod 123456’yı yazın.');return}
if(l.onay||previews[l.id]){pending='confirm';say(previews[l.id]||('“'+l.ad+'” için örnek içerik hazırlamak 2 demo kredi harcayacak. Hazırlayayım mı?'));choices([['EVET',finish],['Vazgeç',cancel]]);return}finish()}
function cancel(){pending=null;say('İşlemi iptal ettim.');next()}
function finish(){pending=null;const dated=/^(Y[2356]|Y4\.1|O5|V1\.4)/.test(leaf.id);say((dated?period+' · Demo verisi\n':'')+answers[leaf.id]);next()}
function unknown(){failures++;say('Tam anlayamadım. '+(failures>1?'İsterseniz destek talebi açabiliriz.':'Bir konu seçerek ilerleyebiliriz.'));choices([['Konuları göster',()=>menu()],...(failures>1?[['Destek talebi',()=>{const l=flat.find(x=>x.id==='C6');select(l,l.group)}]]:[])])}
function score(q,s){const a=normalize(s);if(q===a)return 2;const u=new Set(q.split(' ')),v=new Set(a.split(' '));let n=0;for(const w of u)if(v.has(w))n++;return 2*n/(u.size+v.size)}
function send(raw){const q=normalize(raw);if(!q)return;const buttons=[...chat.querySelectorAll('.choices button')];say(raw,true);
if(classMessage(raw,q,buttons))return;
if(role==='O'&&branch?.id==='O2'){
  const match=buttons.find(b=>normalize(b.textContent)===q || normalize(b.textContent.split(' · ')[0])===q);
  if(match){match.choose();return}
}
if(pending==='parent'){
  if(q==='evet')parentDecision(true);
  else if(['hayir','iptal','vazgec'].includes(q))parentDecision(false);
  else if(['menu','ana menu'].includes(q))menu();
  else say('Gönderimi simüle etmek için EVET, iptal etmek için Vazgeç yazın.');
  return;
}
if(pending==='code'){if(q==='123456')finish();else if(q==='vazgec'||q==='menu')menu();else say('Örnek bağlantı kodu 123456. Tekrar deneyebilirsiniz.');return}
if(pending==='confirm'){if(q==='evet')finish();else if(['hayir','iptal','vazgec'].includes(q))cancel();else if(q==='menu')menu();else{say('Devam etmem için EVET yazın veya işlemi iptal edin.');choices([['EVET',finish],['Vazgeç',cancel]])}return}
if(['merhaba','menu','ana menu','selam','ne yapabilirsin'].includes(q))return menu();
const dates={'gecen ay':'Geçen ay','bu ay':'Bu ay','gecen hafta':'Geçen hafta','bu hafta':'Bu hafta','bugun':'Bugün','dun':'Dün','son 30 gun':'Son 30 gün'};
const d=Object.keys(dates).find(k=>q.includes(k));if(handlePerson(q,dates[d]))return;
if(d){period=dates[d];if(leaf&&!pending&&!leaf.onay&&/^(peki )?(gecen ay|bu ay|gecen hafta|bu hafta|bugun|dun|son 30 gun)$/.test(q)&&/^(Y[2356]|Y4\.1|O5|V1\.4)/.test(leaf.id))return finish()}
const local=groups.filter(permitted);const exactBranch=local.find(g=>normalize(g.ad)===q);const ranked=flat.map(l=>({l,s:Math.max(...[l.ad,...l.ornekler].map(t=>score(q,t)))})).sort((a,b)=>b.s-a.s||Number(permitted(b.l.group))-Number(permitted(a.l.group)));
if(exactBranch&&ranked[0].s<2)return openBranch(exactBranch);
const hit=ranked[0];if(hit.s>=.74){if(!permitted(hit.l.group)){say('Bu bilgiye bu profille erişiminiz yok.');choices([['Ana menü',()=>menu()]]);return}return select(hit.l,hit.l.group)}
const near=ranked.filter(x=>permitted(x.l.group)&&x.s>=.43).slice(0,3);if(near.length){say('Şunu mu demek istediniz?');choices(near.map(({l})=>[l.ad,()=>select(l,l.group)]));return}unknown()}
function reset(r){classRecords={};role=r;period='Son 30 gün';failures=0;chat.replaceChildren(element('span','day','Bugün'));$('msg').value='';for(const b of $('roles').children)b.setAttribute('aria-pressed',String(b.dataset.role===r));say('Merhaba',true);menu(true)}
for(const [key,label] of Object.entries(roles)){const b=element('button','',label);b.dataset.role=key;b.onclick=()=>reset(key);$('roles').append(b)}
$('reset').onclick=()=>reset(role);$('menu').onclick=()=>menu();document.querySelector('form').onsubmit=e=>{e.preventDefault();const v=$('msg').value.trim();if(v){$('msg').value='';send(v)}};$('clock').textContent=now();setInterval(()=>$('clock').textContent=now(),30000);reset('Y');
