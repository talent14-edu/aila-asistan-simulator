// Tamamen kurgusal sınıf kayıtları; bütün işlemler tarayıcı belleğinde kalır.
const classroomIds={'6-A':'demo-6a','7-B':'demo-7b'};
const firstNames='Ada Can Ece Deniz Ege Nil Aslı Bora Duru Emir İpek Ozan Ela Sarp Defne Arda Ceren Doruk Melis Ekin Tuna Selin'.split(' ');
for(const [name,count] of [['6-A',22],['7-B',19]]){
  for(let i=0;i<count;i++){
    const done=2+(i%7);
    people.push({type:'student',name:firstNames[i]+' '+(name==='6-A'?'Bulut':'Güneş'),detail:name,campus:teacherClasses[name],
      current:[done,8,8-done,0,'dün 16.10'],previous:[Math.min(done,6),6,Math.max(0,6-done),0,'ayın 27’si 14.00']});
  }
}
const classActions={
  'O3.2':'Öğrenci listesi ve durumları','O3.3':'Desteğe ihtiyaç duyanlar',
  'O4.1':'Ödev ata','O4.2':'Ödev teslimleri','O4.3':'Değerlendirme bekleyen görevler','O7.1':'Velilere özet hazırla'
};
const studentEndpoint='GET /api/admin/reports/platforms/{platform}/users/Student';
const endpoints={
  'O2.1':['MCP','list_my_productions'],'O2.2':['MCP','get_generation_document'],
  'O3.1':['Uyarlama','GET /api/admin/reports/platforms/{platform}/classrooms'],
  'O3.2':['Uyarlama',studentEndpoint],'O3.3':['Uyarlama',studentEndpoint],
  'O4.1':['Yeni uç','POST /api/assignments'],'O4.2':['Uyarlama','GET /api/assignments/{id}/status'],
  'O4.3':['Yeni uç','GET /api/teacher/student-tasks?status=teacher_pending'],
  'O4.4':['Yeni uç','POST /api/student-tasks/{id}/review'],'O7.1':['Yeni uç','POST /api/parents/messages']
};
let activeClass=null, classInput=null, classPicker=false, classRecords={};
function showEndpoint(id,detail=''){
  const route=role==='O'&&endpoints[id];
  $('endpoint').hidden=!route;
  if(route){
    $('endpointStatus').textContent=route[0]+' · Simülasyon';
    $('endpointRoute').textContent=route[1];
    const scope=id.startsWith('O2.')?'Kapsam: öğretmenin kendi üretimleri':activeClass?'Sınıf: '+activeClass+' ('+classroomIds[activeClass]+')':'Kapsam: öğretmenin kendi sınıfları';
    $('endpointScope').textContent=[scope,detail].filter(Boolean).join('\n');
  }
}
function classPath(id,detail=''){
  leaf=flat.find(l=>l.id===id);branch=leaf.group;personSession=null;pending=null;classInput=null;
  path('Sınıflarım',activeClass,leaf.ad);showEndpoint(id,detail);
}
function roster(name){return people.filter(p=>p.type==='student' && p.detail===name && p.campus===teacherClasses[name])}
function classList(action=null,production=null){
  clearClass();personSession=null;pending=null;leaf=null;branch=null;classPicker=true;
  path('Sınıflarım');showEndpoint('O3.1','Filtre: öğretmenin classroom_ids alanı');
  say('Hangi sınıfınızla çalışmak istersiniz?');
  const choose=name=>{activeClass=name;classPicker=false;classInput=null;if(production){classPath('O4.1');assignProduction(production)}else if(action)runClass(action);else classHome()};
  choices(Object.keys(teacherClasses).map(name=>[name+' · '+roster(name).length+' öğrenci',()=>choose(name)]));
  classInput=(raw,q)=>{const name=Object.keys(teacherClasses).find(n=>normalize(n).replace(/ /g,'')===q.replace(/ /g,''));if(name)choose(name);else classList(action,production)};
}
function clearClass(){activeClass=null;classPicker=false;classInput=null}
function classHome(){
  classPath('O3.1');path('Sınıflarım',activeClass);
  say(activeClass+' · '+teacherClasses[activeClass]+'\n'+roster(activeClass).length+' öğrenciniz var. Hangi işlemi yapalım?');
  choices([...Object.entries(classActions).map(([id,label])=>[label,()=>runClass(id)]),['Sınıf değiştir',()=>classList()]]);
}
function classEnd(){classInput=null;choices([['Sınıf işlemleri',classHome],['Sınıf değiştir',()=>classList()]])}
function records(){
  if(!classRecords[activeClass]){
    const names=roster(activeClass).map(p=>p.name);
    const titles=activeClass==='6-A'?['Fotosentez posteri','Bitki gözlemi']:['Kuvvet ve Enerji','Sürtünme deneyi'];
    classRecords[activeClass]={
      tasks:titles.map((title,i)=>({id:classroomIds[activeClass]+'-'+(i+1),title,targets:names,waiting:names.slice(0,2+i),late:i+1})),
      reviews:names.slice(0,2).map((name,i)=>({id:classroomIds[activeClass]+'-r'+(i+1),name,title:titles[i],score:82+5*i})),
      reviewed:[]
    };
  }return classRecords[activeClass];
}
function runClass(id){
  if(!activeClass)return classList(id);
  classPath(id);
  if(id==='O3.2')return rosterPage();
  if(id==='O3.3'){
    const low=roster(activeClass).filter(p=>p.current[0]/p.current[1]<.5).sort((a,b)=>a.current[0]-b.current[0]).slice(0,10);
    say(activeClass+' · Son 30 gün\nGörevlerinin yarısından azını tamamlayan öğrenciler:\n'+low.map(p=>p.name+' · '+p.current[0]+'/'+p.current[1]).join('\n'));
    choices([...low.map(p=>[p.name,()=>startPerson('student',normalize(p.name))]),['Sınıf işlemleri',classHome]]);return;
  }
  if(id==='O4.1')return assignContent();
  if(id==='O4.2')return taskList();
  if(id==='O4.3'||id==='O4.4')return reviewList();
  if(id==='O7.1')return handlePerson(normalize(activeClass+' velilerine özet'),null);
}
function rosterPage(offset=0){
  classPath('O3.2','Filtre: classroom_ids · Öğrenci seçimi');
  const list=roster(activeClass);
  say(activeClass+' öğrencileri · '+(offset+1)+'–'+Math.min(offset+8,list.length)+' / '+list.length+'\nİsim yazabilir veya listeden seçebilirsiniz.');
  const rows=list.slice(offset,offset+8).map(p=>[p.name,()=>startPerson('student',normalize(p.name))]);
  if(offset+8<list.length)rows.push(['Sonraki öğrenciler',()=>rosterPage(offset+8)]);
  if(offset)rows.push(['Önceki öğrenciler',()=>rosterPage(offset-8)]);
  choices([...rows,['Sınıf işlemleri',classHome]]);
}
function taskList(){
  classPath('O4.2');say(activeClass+' · Hangi ödevin teslimlerini görmek istiyorsunuz?');
  choices([...records().tasks.map(t=>[t.title,()=>{
    classPath('O4.2','id = '+t.id);
    say(activeClass+' · '+t.title+'\n'+(t.targets.length-t.waiting.length)+'/'+t.targets.length+' teslim · '+t.late+' geç teslim\nBekleyen: '+(t.waiting.join(', ')||'Yok'));classEnd();
  }]),['Sınıf işlemleri',classHome]]);
}
function assignContent(){
  say(activeClass+' için koleksiyonunuzdan bir içerik seçin.');
  choices(productions.map(p=>[p.title,()=>assignProduction(p)]));
}
function assignProduction({title,id}){
    say(title+' kimlere atansın?');
    const list=roster(activeClass).map(p=>p.name);
    const duration=targets=>{
      say('Tahmini çalışma süresini dakika olarak yazın (1–240).');
      classInput=(raw,q)=>{
        const minutes=Number(raw);if(!Number.isInteger(minutes)||minutes<1||minutes>240){say('1–240 arasında tam dakika yazın.');return}
        classPath('O4.1','generation_id = '+id+' · classroom_id = '+classroomIds[activeClass]+' · minutes = '+minutes+' · hedef = '+targets.length+' öğrenci');
        say(activeClass+' · '+title+'\nAlıcı: '+(targets.length===list.length?'Tüm sınıf ('+list.length+' öğrenci)':targets.join(', '))+'\nSüre: '+minutes+' dakika. Ödev atansın mı?');
        confirmClass(()=>{
          const tasks=records().tasks;
          tasks.push({id:classroomIds[activeClass]+'-'+(tasks.length+1),title:title+' (#'+(tasks.length+1)+')',targets,waiting:targets.slice(),late:0});
          say('Ödev '+targets.length+' öğrenciye atandı. Teslimleri bu sınıfın ödev listesinden izleyebilirsiniz.');
        });
      };
      choices([15,30,45].map(n=>[n+' dakika',()=>classInput(String(n),String(n))]));
    };
    choices([['Tüm sınıf',()=>duration(list)],['Öğrenci seç',()=>{
      say('Bir veya daha fazla öğrencinin adını virgülle ayırarak yazın.');
      classInput=raw=>{
        const names=raw.split(',').map(v=>personMatches(normalize(v),roster(activeClass)));
        if(names.some(m=>m.length!==1)){say('Her öğrenci için bu sınıftaki ad ve soyadı yazın.');return}
        classInput=null;duration([...new Set(names.map(m=>m[0].name))]);
      };
      choices(list.map(name=>[name,()=>duration([name])]));
    }]]);
}
function confirmClass(apply){
  const decide=yes=>{classInput=null;if(yes)apply();else say('İşlem iptal edildi.');classEnd()};
  classInput=(raw,q)=>{if(q==='evet')decide(true);else if(['hayir','iptal','vazgec'].includes(q))decide(false);else say('Onay için EVET, iptal için Vazgeç yazın.')};
  choices([['EVET',()=>decide(true)],['Vazgeç',()=>decide(false)]]);
}
function reviewList(){
  classPath('O4.3');const reviews=records().reviews;
  say(activeClass+' · '+reviews.length+' görev değerlendirmenizi bekliyor.');
  choices([...reviews.map(r=>[r.name+' · '+r.title,()=>{
    classPath('O4.4','id = '+r.id);
    say(r.name+' · '+r.title+'\nÖrnek yapay zekâ puanı: '+r.score+'/100. Kararınız nedir?');
    const review=approve=>{
      say('0–100 arasında değerlendirme puanınızı yazın.');
      classInput=raw=>{
        if(!/^\d{1,3}$/.test(raw)||Number(raw)>100){say('0–100 arasında tam puan yazın.');return}
        const score=Number(raw);say('Öğrenciye iletilecek kısa notu yazın.');
        classInput=note=>{
          classPath('O4.4','id = '+r.id+' · karar = '+(approve?'approve':'revision')+' · puan = '+score+' · not = '+note);
          say(r.name+' · '+r.title+'\n'+(approve?'Onay':'Revizyon')+' · '+score+'/100\n'+note+'\nKararı kaydedeyim mi?');
          confirmClass(()=>{
            records().reviewed.push({...r,decision:approve?'Onay':'Revizyon',points:score,note});
            reviews.splice(reviews.indexOf(r),1);say('Değerlendirme kaydedildi. Görev bekleyenler listesinden çıkarıldı.');
          });
        };
      };
    };
    choices([['Onayla',()=>review(true)],['Revizyon iste',()=>review(false)],['Sınıf işlemleri',classHome]]);
  }]),...(records().reviewed.length?[['Bu oturumdaki kararlar',()=>{
    showEndpoint('O4.4','Bu sınıf için oturumda onaylanmış kararlar');
    say(records().reviewed.map(r=>r.name+' · '+r.title+'\n'+r.decision+' · '+r.points+'/100 · '+r.note).join('\n\n'));classEnd();
  }]]:[]),['Sınıf işlemleri',classHome]]);
}
function classMessage(raw,q,buttons){
  if(role!=='O')return false;
  if(['menu','ana menu'].includes(q)){menu();return true}
  if(['siniflarim','sinif degistir','siniflari listele','siniflarimi listele'].includes(q)){classList();return true}
  if(activeClass && q==='sinif islemleri'){classHome();return true}
  if(!activeClass&&!classPicker)return false;
  const button=buttons.find(b=>normalize(b.textContent)===q);
  if(button){button.choose();return true}
  if(classInput){classInput(raw,q);return true}
  if(activeClass && !pending){
    if(/velisine|velilerine|velilere/.test(q))return false;
    const namedClass=q.match(/\b(\d+)\s*([a-z])\b/);
    if(namedClass && namedClass[1]+'-'+namedClass[2].toUpperCase()!==activeClass){
      say('Şu anda '+activeClass+' sınıfındasınız. Diğer sınıf için “Sınıf değiştir” seçeneğini kullanın.');classEnd();return true;
    }
    const intents=[
      ['O3.3',/geride|destege ihtiyac/],['O3.2',/ogrencileri listele|ogrenci listesi|ogrencilerim/],
      ['O4.3',/onayimi bekleyen|degerlendirme bekleyen/],['O4.1',/odev ata|sinavi .*ata/],
      ['O4.2',/kim teslim etti|odevlerin durumu|odev durumu|odevlerim|teslimler/]
    ];
    const intent=intents.find(([,pattern])=>pattern.test(q));
    if(intent){runClass(intent[0]);return true}
  }
  return false;
}
