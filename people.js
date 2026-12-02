// İki kurgusal kampüs, yönetici demosunun kurum kapsamını oluşturur.
const managerCampuses = ['Çınar Kampüsü', 'Mavi Kampüs'];
const people = [
  {type:'student', name:'Mert Demir', detail:'8-A', campus:'Çınar Kampüsü', current:[5,8,1,2,'dün 18.10'], previous:[4,7,2,1,'ayın 28’i 16.40']},
  {type:'student', name:'Mert Kaya', detail:'7-B', campus:'Mavi Kampüs', current:[7,8,1,0,'bugün 08.45'], previous:[5,8,2,1,'ayın 27’si 14.10']},
  {type:'student', name:'Elif Kaya', detail:'6-A', campus:'Çınar Kampüsü', current:[6,8,1,1,'dün 20.14'], previous:[4,6,2,0,'ayın 29’u 17.20']},
  {type:'student', name:'Mert Aras', detail:'6-A', campus:'Çınar Kampüsü', current:[5,8,1,2,'dün 17.30'], previous:[3,6,2,1,'ayın 27’si 15.20']},
  {type:'teacher', name:'Ayşe Yılmaz', detail:'Fen Bilimleri', campus:'Çınar Kampüsü', current:[8,3,95,'bugün 09.10'], previous:[5,2,60,'ayın 28’i 09.30']},
  {type:'teacher', name:'Ayşe Aydın', detail:'Türkçe', campus:'Mavi Kampüs', current:[6,4,72,'dün 14.35'], previous:[3,1,38,'ayın 27’si 14.20']},
  {type:'teacher', name:'Ali Deniz', detail:'Matematik', campus:'Çınar Kampüsü', current:[5,2,65,'dün 11.05'], previous:[4,1,48,'ayın 28’i 10.15']}
];
const personLeaf = {student:'Y5.4', teacher:'Y5.1'};
const teacherClasses = {'6-A':'Çınar Kampüsü','7-B':'Mavi Kampüs'};
function visiblePeople(type){
  return people.filter(p=>p.type===type && (role==='O'
    ? type==='student' && teacherClasses[p.detail]===p.campus && (!activeClass||p.detail===activeClass)
    : role==='Y' && managerCampuses.includes(p.campus)));
}
const personPeriods = ['Son 30 gün','Geçen ay'];
let personSession = null;

function wordsForPerson(q) {
  return q.replace(/\b(\d+)\s*([a-z])\b/g,'$1$2')
    .split(' ').filter(w => w && !/^(nin|nun|in|un|nın|dan|den|daki|deki|da|de|ya|ye|yi|i|bir|ve|peki|bu|bana|icin|ne|kadar|mi|mu|var|kac|kim|hangi|bey|hanim|hoca|son|30|gun|gecen|ay|hafta|bugun|dun|lutfen|hakkinda|bilgi|ver|goster|sorgula|ozet|yapiyor|yapti|yapmis|tamamladi|etti|neydi|raporu|nedir)$/.test(w)
    && !/^(ogrenci|ogretmen|gorev|odev|durum|kullani|kulland|nasil|sinif|kampus|incele|bakabilir|ilerleme|tamamlan|aktivite|arac)/.test(w));
}

function personMatches(q, list) {
  const terms = wordsForPerson(q);
  if (!terms.length) return [];
  return list.filter(p => {
    const labels = wordsForPerson(normalize([p.name,p.detail,p.campus].join(' ')));
    return terms.every(w => labels.some(label => w===label || ['in','nin','un','nun','dan','den'].some(s=>w===label+s)));
  });
}

function personLabel(p){return [p.name,p.detail,p.campus].join(' · ')}
function askPerson(query=''){
  const s=personSession;
  const roster=visiblePeople(s.type);
  const matches=personMatches(query,s.candidates.length?s.candidates:roster);
  if(matches.length===1)return personReport(matches[0]);
  s.candidates=matches;
  const noun=s.type==='student'?'öğrenciyi':'öğretmeni';
  const hint=s.type==='student'?'adını ve sınıfını':'adını ve branşını';
  if(matches.length)say('Birden fazla kişi buldum. Hangisini kastediyorsunuz?');
  else if(query)say('Bu bilgilerle eşleşen bir kayıt bulamadım. Lütfen kişinin '+hint+' yazın veya aşağıdan seçin.');
  else say('Hangi '+noun+' inceleyelim? Kişinin '+hint+' yazabilir veya aşağıdan seçebilirsiniz.');
  const options=matches.length?matches:roster;
  const rows=options.slice(0,8).map(p=>[personLabel(p),()=>personReport(p)]);
  if(activeClass)rows.push(['Sınıf işlemleri',classHome]);
  choices(rows);
}

function personReport(p){
  const s=personSession;
  s.person=p;s.candidates=[];
  if(role==='O' && !s.draft){leaf=flat.find(x=>x.id==='O3.2');branch=leaf.group}
  path(branch.ad,leaf.ad,p.name);
  if(!personPeriods.includes(s.period)){
    say('Bu örnek kayıtta iki dönem bulunuyor. Hangisini inceleyelim?');
    choices(personPeriods.map(d=>[d,()=>{s.period=d;personReport(p)}]));return;
  }
  if(s.draft)return parentDraft(p);
  const values=s.period==='Geçen ay'?p.previous:p.current;
  let summary;
  if(p.type==='student'){
    const [done,total,pendingCount,expired,login]=values;
    summary=done+'/'+total+' görev tamamlandı.\nBekleyen: '+pendingCount+' · Süresi dolan: '+expired+'\nSon giriş: '+login;
  }else{
    const [tools,tasks,minutes,login]=values;
    summary=tools+' araç kullandı ve '+tasks+' görev verdi.\nTahmini zaman kazancı: '+minutes+' dakika\nSon giriş: '+login;
  }
  say(s.period+' · Demo verisi\n'+personLabel(p)+'\n'+summary);
  const other=personPeriods.find(d=>d!==s.period);
  const actions=[[other,()=>{s.period=other;personReport(p)}],['Başka kişi sorgula',()=>select(leaf,branch)]];
  if(activeClass)actions[1]=['Sınıf işlemleri',classHome];
  if(role==='O')actions.push(['Velisine özet hazırla',()=>parentDraft(p)]);
  else actions.push(['Ana menü',()=>menu()]);
  choices(actions);
}

function startPerson(type,q='',date='Son 30 gün',draft=false){
  const id=role==='O'?(draft?'O7.1':'O3.2'):personLeaf[type];
  const l=flat.find(x=>x.id===id);
  branch=l.group;leaf=l;pending=null;failures=0;
  personSession={type,period:date,person:null,candidates:[],draft};
  path(branch.ad,leaf.ad);askPerson(q);
}

function parentDraft(p){
  if(!visiblePeople('student').includes(p)||role!=='O')return;
  const s=personSession;
  const l=flat.find(x=>x.id==='O7.1');
  branch=l.group;leaf=l;path(branch.ad,leaf.ad,p.name);
  const [done,total,waiting,expired]=s.period==='Geçen ay'?p.previous:p.current;
  say('Alıcı: '+p.name+' adlı öğrencinin velisi · '+p.detail+'\nDönem: '+s.period+'\n\n“Merhaba, '+p.name+' bu dönemde '+total+' görevden '+done+' tanesini tamamladı. Bekleyen görev sayısı '+waiting+', süresi dolan görev sayısı '+expired+'.”\n\nBu özeti demo sohbetinde göndereyim mi?');
  pending='parent';
  choices([['EVET',()=>parentDecision(true)],['Vazgeç',()=>parentDecision(false)]]);
}
function parentDecision(approved){
  if(personSession.className){
    const name=personSession.className;
    pending=null;personSession=null;
    say(approved?name+' için ayrı veli özetlerinin gönderimi simüle edildi.':'Sınıf özetlerinin gönderimini iptal ettim.');
    next();return;
  }
  const p=personSession.person;
  pending=null;personSession.draft=false;
  say(approved?p.name+' için veliye gönderim simüle edildi.':'Veliye gönderimi iptal ettim.');
  choices([['Öğrenci özetine dön',()=>startPerson('student',normalize(p.name),personSession.period)],['Ana menü',()=>menu()]]);
}
function handlePerson(q,date){
  if(role!=='Y' && role!=='O')return false;
  const s=personSession;
  if(role==='O' && /velilerine|velilere/.test(q) && /ozet|gonder/.test(q)){
    const classroom=q.match(/\b(\d+)\s*([a-z])\b/);
    const name=classroom && classroom[1]+'-'+classroom[2].toUpperCase();
    if(activeClass&&name&&name!==activeClass){say('Bu görüşmede '+activeClass+' seçili. Diğer sınıfla çalışmak için sınıf değiştirin.');classEnd();return true}
    if(!Object.hasOwn(teacherClasses,name)){
      say('Hangi sınıfınız için veli özeti hazırlayayım?');
      choices((activeClass?[activeClass]:Object.keys(teacherClasses)).map(c=>[c,()=>handlePerson(normalize(c+' velilerine özet'),date)]));return true;
    }
    const l=flat.find(x=>x.id==='O7.1');branch=l.group;leaf=l;path(branch.ad,leaf.ad,name);
    const rows=visiblePeople('student').filter(p=>p.detail===name);
    personSession={className:name};pending='parent';
    say(name+' · '+rows.length+' veli · Demo kayıtları · Son 30 gün\nHer veliye yalnız kendi öğrencisinin özeti iletilecek.\n\n'+rows.slice(0,3).map(p=>p.name+' velisine: “'+p.current[1]+' görevin '+p.current[0]+' tanesi tamamlandı.”').join('\n')+(rows.length>3?'\n… ve '+(rows.length-3)+' kişiye kendi özeti':'')+'\n\nBu gönderimleri simüle edeyim mi?');
    choices([['EVET',()=>parentDecision(true)],['Vazgeç',()=>parentDecision(false)]]);return true;
  }
  if(role==='O' && /\bveli(sine|ye)?\b/.test(q) && /ozet|durum|gonder/.test(q)){
    const subject=q.split(/\bveli(?:sine|ye)?\b/)[0].trim();
    if(!subject && s?.person && personPeriods.includes(date||s.period)){
      if(date)s.period=date;
      parentDraft(s.person);
    }else startPerson('student',subject,date||s?.period||'Son 30 gün',true);
    return true;
  }
  if(s?.person && date && /^(peki )?(gecen ay|bu ay|gecen hafta|bu hafta|bugun|dun|son 30 gun)$/.test(q)){
    s.period=date;personReport(s.person);return true;
  }
  if(s && !s.person){if(date)s.period=date;askPerson(q);return true}
  if(role==='O'){
    if(/onayla|duzeltme|revizyon|\bata\b|velileri|ogrenciler|geride/.test(q))return false;
    const match=personMatches(q,visiblePeople('student'));
    if(match.length || /\bdurumu\b|\bgorevlerini yapiyor mu\b/.test(q) && !/odev durumu|sinifin durumu|ogretmen/.test(q)){
      startPerson('student',q,date||'Son 30 gün');return true;
    }
    return false;
  }
  // Toplu raporlar ve yazma işlemleri kendi dallarında kalır.
  if(/\b(ekle|ata|gonder|aktif|hangi|listele|kimler|ogretmenler|ogrenciler|siniflar)\b/.test(q))return false;
  const named=people.filter(p=>normalize(p.name).split(' ').some(n=>q.split(' ').some(w=>w===n||w===n+'in'||w===n+'nin')));
  let type;
  if(/\bogretmen(i|in|inin)?\b|\bhoca\b/.test(q))type='teacher';
  else if(/\bogrenci(si|nin)?\b/.test(q))type='student';
  else if(named.length && named.every(p=>p.type===named[0].type))type=named[0].type;
  else if(/\bgorevleri|\bodevleri|\b\d+\s*[a-z]\b/.test(q) && /\bdurum|\bgorevleri|\bodevleri/.test(q))type='student';
  if(!type || (!named.length && !/\bdurum|\bgorevleri|\bodevleri|\bsorgula/.test(q)))return false;
  startPerson(type,wordsForPerson(q).length?q:'',date||'Son 30 gün');return true;
}
