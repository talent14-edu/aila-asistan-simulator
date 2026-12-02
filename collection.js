const productions = [
  {
    "id": "demo-gen-1",
    "category": "Sınavlar ve sorular",
    "title": "Kuvvet ve Enerji sınavı",
    "subject": "7. sınıf · Fen Bilimleri",
    "date": "2026-12-02",
    "body": "1. Pürüzlü bir yüzeyde sürtünme nasıl değişir?\n2. Aynı oyuncağın iki yüzeyde aldığı yolu karşılaştıracak bir deney tasarlayın."
  },
  {
    "id": "demo-gen-2",
    "category": "Ödevler ve değerlendirme",
    "title": "Bitki gözlemi projesi",
    "subject": "6. sınıf · Fen Bilimleri",
    "date": "2026-12-01",
    "body": "Bir bitkiyi beş gün gözlemleyin. Her gün aynı saatte boyunu ölçerek tabloya kaydedin. Son gün gözlemlerinizden bir sonuç çıkarın."
  },
  {
    "id": "demo-gen-3",
    "category": "Ders planları",
    "title": "Sürtünme kuvveti ders planı",
    "subject": "7. sınıf · Fen Bilimleri",
    "date": "2026-12-01",
    "body": "Giriş (5 dk): Günlük yaşamdan örnekler toplayın.\nDeney (25 dk): Aynı cismi üç yüzeyde hareket ettirip mesafeleri ölçün.\nKapanış (10 dk): Sonuçları tabloya yazıp yorumlayın."
  },
  {
    "id": "demo-gen-4",
    "category": "Etkinlikler",
    "title": "Fotosentez kartları",
    "subject": "6. sınıf · Fen Bilimleri",
    "date": "2026-11-30",
    "body": "Işık, su, karbondioksit, besin ve oksijen kartları hazırlayın. Kartları bir yaprak çiziminin etrafına yerleştirip girdi ve ürünleri oklarla gösterin."
  },
  {
    "id": "demo-gen-5",
    "category": "Ödevler ve değerlendirme",
    "title": "Poster değerlendirme rubriği",
    "subject": "6. sınıf · Fen Bilimleri",
    "date": "2026-11-29",
    "body": "Bilimsel doğruluk, görsel anlatım ve kaynak kullanımı için 1–3 puan verin. Her ölçüt için çalışmadan bir kanıt ve bir geliştirme önerisi yazın."
  },
  {
    "id": "demo-gen-6",
    "category": "Ders planları",
    "title": "Bitkilerde büyüme ders planı",
    "subject": "6. sınıf · Fen Bilimleri",
    "date": "2026-11-28",
    "body": "Önce öğrencilerin büyüme için gereken koşulları tahmin etmelerini isteyin. İki bitki gözlemini karşılaştırın. Ders sonunda bir sonraki gözlem için bir araştırma sorusu yazdırın."
  }
];
const collectionSections=['Ders planları','Sınavlar ve sorular','Etkinlikler','Ödevler ve değerlendirme'];
function collectionPath(id,...trail){
  clearClass();personSession=null;pending=null;
  leaf=flat.find(l=>l.id===id);branch=leaf.group;
  path(branch.ad,...trail);
}
function collectionHome(){
  collectionPath('O2.1');
  say('Koleksiyonunuzda '+productions.length+' içerik var. Bir başlık seçebilir veya son üretimlerinizi listeleyebilirsiniz. İçeriği açınca önizleyebilir, PDF olarak sohbete alabilir ya da sınıfınıza ödev atayabilirsiniz.');
  choices([...collectionSections.map(c=>[c,()=>collectionList(c)]),['Son üretimlerim',()=>collectionList()],['Ana menü',()=>menu()]]);
}
function collectionList(category='',resend=false){
  const label=category||'Son üretimlerim';
  collectionPath('O2.1',label);
  const sorted=productions.slice().sort((a,b)=>b.date.localeCompare(a.date));
  const items=category?sorted.filter(p=>p.category===category):sorted.slice(0,5);
  say(resend?'Hangi içeriği PDF olarak tekrar göndereyim?':label+' · '+items.length+' içerik\nİşlem yapmak istediğiniz içeriği seçin.');
  choices([...items.map(p=>[p.title+' · '+p.date.split('-').reverse().join('.'),()=>collectionItem(p,resend?'pdf':'menu')]),['Koleksiyon başlıkları',collectionHome]]);
}
function collectionItem(p,action){
  collectionPath(action==='menu'?'O2.1':'O2.2',p.category,p.title);
  showEndpoint(leaf.id,'generation_id = '+p.id);
  const intro=p.title+'\n'+p.subject;
  say(action==='preview'?intro+'\n\n'+p.body:action==='pdf'?intro+'\nPDF belgeniz hazır.':intro+'\nBu içerikle hangi işlemi yapmak istersiniz?');
  if(action==='pdf'){
    const link=element('a','document','PDF belgesini indir');
    link.href='documents/'+p.id+'.pdf';link.download=p.title+'.pdf';
    chat.lastElementChild.insertBefore(link,chat.lastElementChild.lastElementChild);
  }
  choices([['İçeriği önizle',()=>collectionItem(p,'preview')],['PDF olarak tekrar gönder',()=>collectionItem(p,'pdf')],['Sınıfa ödev ata',()=>classList('O4.1',p)],['Başlığa dön',()=>collectionList(p.category)],['Koleksiyon başlıkları',collectionHome]]);
}

