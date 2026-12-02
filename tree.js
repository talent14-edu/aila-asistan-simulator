const groups = [
  {
    "id": "Y1",
    "ad": "Genel durum",
    "items": [
      {
        "id": "Y1.1",
        "ad": "Özet",
        "ornekler": [
          "okulun genel durumu ne",
          "kaç öğretmen kaç öğrenci var",
          "özet ver"
        ]
      },
      {
        "id": "Y1.2",
        "ad": "Kurumlar",
        "ornekler": [
          "hangi okullar var",
          "kurumları listele",
          "en kalabalık kurum hangisi"
        ]
      },
      {
        "id": "Y1.3",
        "ad": "Sınıflar",
        "ornekler": [
          "sınıfları göster",
          "5-B'de kaç öğrenci var",
          "7. sınıflar"
        ]
      },
      {
        "id": "Y1.4",
        "ad": "Lisans modeli",
        "ornekler": [
          "kredili miyiz lisanslı mı",
          "ticari model ne"
        ]
      }
    ]
  },
  {
    "id": "Y2",
    "ad": "Kullanım",
    "items": [
      {
        "id": "Y2.1",
        "ad": "Bu dönem kullanım",
        "ornekler": [
          "bu ay ne kadar kullanıldı",
          "yapay zekâ kullanımı nasıl",
          "kaç araç kullanıldı"
        ]
      },
      {
        "id": "Y2.2",
        "ad": "Kredi harcaması",
        "ornekler": [
          "ne kadar kredi harcadık",
          "kredi tüketimi"
        ]
      },
      {
        "id": "Y2.3",
        "ad": "Kazanılan zaman",
        "ornekler": [
          "öğretmenlere ne kadar zaman kazandırdık",
          "zaman tasarrufu"
        ]
      },
      {
        "id": "Y2.4",
        "ad": "Aylık trend",
        "ornekler": [
          "son 6 ayın kullanımı",
          "aylara göre kullanım"
        ]
      },
      {
        "id": "Y2.5",
        "ad": "En çok kullanılan araçlar",
        "ornekler": [
          "hangi araç en çok kullanılıyor",
          "popüler araçlar"
        ]
      }
    ]
  },
  {
    "id": "Y3",
    "ad": "Katılım ve risk",
    "items": [
      {
        "id": "Y3.1",
        "ad": "Aktiflik oranı",
        "ornekler": [
          "öğretmenlerin yüzde kaçı aktif",
          "katılım nasıl",
          "öğrenciler kullanıyor mu"
        ]
      },
      {
        "id": "Y3.2",
        "ad": "Hiç kullanmayan öğretmenler",
        "ornekler": [
          "hangi öğretmenler hiç kullanmadı",
          "pasif öğretmenler"
        ]
      },
      {
        "id": "Y3.3",
        "ad": "Uzun süredir girmeyenler",
        "ornekler": [
          "2 haftadır girmeyen öğrenciler",
          "kim uzun süredir girmedi"
        ]
      },
      {
        "id": "Y3.4",
        "ad": "Risk altındaki sınıflar",
        "ornekler": [
          "hangi sınıflar geride",
          "riskli sınıflar"
        ]
      },
      {
        "id": "Y3.5",
        "ad": "Haftalık özet (otomatik)",
        "ornekler": [
          "her pazartesi bana özet gönder",
          "haftalık raporu aç"
        ],
        "onay": true
      }
    ]
  },
  {
    "id": "Y4",
    "ad": "Görevler",
    "items": [
      {
        "id": "Y4.1",
        "ad": "Görev tamamlanma",
        "ornekler": [
          "görevler ne durumda",
          "ödevlerin yüzde kaçı tamamlandı"
        ]
      },
      {
        "id": "Y4.2",
        "ad": "Süresi dolan görevler",
        "ornekler": [
          "süresi geçen görev var mı",
          "teslim edilmeyenler"
        ]
      },
      {
        "id": "Y4.3",
        "ad": "Öğretmen onayı bekleyenler",
        "ornekler": [
          "öğretmenlerin onaylamadığı görevler",
          "bekleyen değerlendirmeler"
        ]
      },
      {
        "id": "Y4.4",
        "ad": "Görev vermeyen öğretmen / sınıf",
        "ornekler": [
          "2 haftadır görev atanmayan sınıflar",
          "hangi öğretmen görev vermiyor"
        ]
      }
    ]
  },
  {
    "id": "Y5",
    "ad": "Kişi ve sınıf sorgusu",
    "items": [
      {
        "id": "Y5.1",
        "ad": "Bir öğretmenin durumu",
        "ornekler": [
          "Ayşe Yılmaz ne kadar kullanıyor",
          "matematik öğretmeni Ali Bey"
        ]
      },
      {
        "id": "Y5.2",
        "ad": "En aktif / en az aktif öğretmenler",
        "ornekler": [
          "en çok kullanan 5 öğretmen",
          "en az kullananlar"
        ]
      },
      {
        "id": "Y5.3",
        "ad": "Branşa göre",
        "ornekler": [
          "fen öğretmenleri ne kadar kullanıyor",
          "branşlara göre kullanım"
        ]
      },
      {
        "id": "Y5.4",
        "ad": "Bir öğrencinin durumu",
        "ornekler": [
          "Elif Kaya'nın görevleri",
          "8-A'dan Mert"
        ]
      },
      {
        "id": "Y5.5",
        "ad": "Görevde geride kalan öğrenciler",
        "ornekler": [
          "görevlerini yapmayan öğrenciler",
          "7-B'de kim geride"
        ]
      }
    ]
  },
  {
    "id": "Y6",
    "ad": "Karşılaştırma",
    "items": [
      {
        "id": "Y6.1",
        "ad": "Geçen döneme göre",
        "ornekler": [
          "geçen aya göre arttı mı",
          "kullanım düştü mü"
        ]
      },
      {
        "id": "Y6.2",
        "ad": "Kurumlar arası",
        "ornekler": [
          "hangi okul daha çok kullanıyor",
          "kurumları karşılaştır"
        ]
      }
    ]
  },
  {
    "id": "Y7",
    "ad": "Yönetim işlemleri",
    "items": [
      {
        "id": "Y7.1",
        "ad": "Rapor dosyası gönder",
        "ornekler": [
          "bu ayın raporunu PDF at",
          "Excel olarak gönder"
        ]
      },
      {
        "id": "Y7.2",
        "ad": "Kullanıcı ekle",
        "ornekler": [
          "yeni öğretmen ekle",
          "öğrenci kaydı aç"
        ],
        "onay": true
      },
      {
        "id": "Y7.3",
        "ad": "Sınıfa ata",
        "ornekler": [
          "Ayşe Hoca'yı 6-A'ya ekle",
          "öğrenciyi 5-B'ye taşı"
        ],
        "onay": true
      },
      {
        "id": "Y7.4",
        "ad": "Duyuru gönder",
        "ornekler": [
          "tüm öğretmenlere duyuru at",
          "8. sınıf velilerine mesaj gönder"
        ],
        "onay": true
      }
    ]
  },
  {
    "id": "O1",
    "ad": "İçerik üret",
    "items": [
      {
        "id": "O1.1",
        "ad": "Ders planı",
        "ornekler": [
          "7. sınıf fen için ders planı hazırla",
          "yarınki matematik dersime plan"
        ],
        "onay": true
      },
      {
        "id": "O1.2",
        "ad": "Sınav / soru",
        "ornekler": [
          "10 soruluk karışık sınav",
          "kesirler konusunda test yap"
        ],
        "onay": true
      },
      {
        "id": "O1.3",
        "ad": "Etkinlik ve anlatım",
        "ornekler": [
          "deneyle anlatabileceğim bir etkinlik",
          "konuyu hikâyeleştir",
          "günlük hayattan örnek"
        ],
        "onay": true
      },
      {
        "id": "O1.4",
        "ad": "Ödev ve değerlendirme",
        "ornekler": [
          "proje ödevi hazırla",
          "öğrenme kanıtı örnekleri",
          "derse hazırbulunuşluk soruları"
        ],
        "onay": true
      },
      {
        "id": "O1.5",
        "ad": "Bilişim ders planı",
        "ornekler": [
          "CSTA'ya uygun bilişim planı",
          "algoritma dersi planı"
        ],
        "onay": true
      },
      {
        "id": "O1.6",
        "ad": "Tahta fotoğrafından",
        "ornekler": [
          "(tahta fotoğrafı) bunu özetle",
          "bu tahtadan quiz yap",
          "bunu görsele çevir"
        ],
        "onay": true
      },
      {
        "id": "O1.7",
        "ad": "Belgeden rapor",
        "ornekler": [
          "(PDF) veli toplantısı raporu çıkar",
          "(PDF) deneme sınavını analiz et",
          "performans özeti"
        ],
        "onay": true
      },
      {
        "id": "O1.8",
        "ad": "Kuruma özel araçlar",
        "ornekler": [
          "okulumuzun aracını kullan",
          "kurum araçları neler"
        ],
        "onay": true
      }
    ]
  },
  {
    "id": "O2",
    "ad": "Koleksiyonum",
    "items": [
      {
        "id": "O2.1",
        "ad": "Son üretimlerim",
        "ornekler": [
          "son ürettiklerim",
          "geçen hafta hazırladığım sınav"
        ]
      },
      {
        "id": "O2.2",
        "ad": "Tekrar gönder",
        "ornekler": [
          "o sınavı tekrar at",
          "dünkü ders planını gönder"
        ]
      }
    ]
  },
  {
    "id": "O3",
    "ad": "Sınıflarım",
    "items": [
      {
        "id": "O3.1",
        "ad": "Sınıflarım ve mevcutları",
        "ornekler": [
          "sınıflarım",
          "6-A kaç kişi"
        ]
      },
      {
        "id": "O3.2",
        "ad": "Bir öğrencim",
        "ornekler": [
          "Mert görevlerini yapıyor mu",
          "Elif'in durumu"
        ]
      },
      {
        "id": "O3.3",
        "ad": "Geride kalanlar",
        "ornekler": [
          "görev yapmayan öğrencilerim",
          "7-B'de kim geride"
        ]
      }
    ]
  },
  {
    "id": "O4",
    "ad": "Görev ver ve izle",
    "items": [
      {
        "id": "O4.1",
        "ad": "Ödev ata",
        "ornekler": [
          "bu sınavı 6-A'ya ata",
          "dünkü testi tüm sınıfa ver"
        ],
        "onay": true
      },
      {
        "id": "O4.2",
        "ad": "Ödev durumu",
        "ornekler": [
          "kim teslim etti",
          "dünkü ödevi kaç kişi yaptı"
        ]
      },
      {
        "id": "O4.3",
        "ad": "Onayımı bekleyen TYMM görevleri",
        "ornekler": [
          "incelemem gereken görevler",
          "bekleyen TYMM"
        ]
      },
      {
        "id": "O4.4",
        "ad": "Onayla / revizyon iste",
        "ornekler": [
          "Elif'in görevini onayla",
          "Mert'ten düzeltme iste: görsel eksik"
        ],
        "onay": true
      }
    ]
  },
  {
    "id": "O5",
    "ad": "Benim kullanımım",
    "items": [
      {
        "id": "O5.1",
        "ad": "Bu ay ne yaptım",
        "ornekler": [
          "bu ay kaç araç kullandım",
          "ne kadar zaman kazandım"
        ]
      }
    ]
  },
  {
    "id": "O6",
    "ad": "Müfredat",
    "items": [
      {
        "id": "O6.1",
        "ad": "Ünite ve dersler",
        "ornekler": [
          "5. sınıf fen üniteleri",
          "8. sınıfta hangi dersler var"
        ]
      }
    ]
  },
  {
    "id": "O7",
    "ad": "Veli iletişimi",
    "items": [
      {
        "id": "O7.1",
        "ad": "Veliye özet gönder",
        "ornekler": [
          "Mert'in velisine durumunu gönder",
          "6-A velilerine haftalık özet"
        ],
        "onay": true
      }
    ]
  },
  {
    "id": "S1",
    "ad": "Görevlerim",
    "items": [
      {
        "id": "S1.1",
        "ad": "Bekleyen görevlerim",
        "ornekler": [
          "ödevim var mı",
          "bu hafta ne yapmam lazım"
        ]
      },
      {
        "id": "S1.2",
        "ad": "Görevin talimatı",
        "ornekler": [
          "fotosentez görevinde ne istiyor",
          "kriterler neler"
        ]
      },
      {
        "id": "S1.3",
        "ad": "Sonucum ve geri bildirim",
        "ornekler": [
          "görevim onaylandı mı",
          "öğretmen ne dedi"
        ]
      }
    ]
  },
  {
    "id": "S2",
    "ad": "Teslim",
    "items": [
      {
        "id": "S2.1",
        "ad": "Görevi gönder",
        "ornekler": [
          "(fotoğraf + metin) bunu görevime gönder"
        ],
        "onay": true
      },
      {
        "id": "S2.2",
        "ad": "Öğretmene gönder",
        "ornekler": [
          "öğretmene gönder",
          "tamam hazır"
        ],
        "onay": true
      }
    ]
  },
  {
    "id": "S3",
    "ad": "Öğrenme yardımı",
    "items": [
      {
        "id": "S3.1",
        "ad": "Konu sor",
        "ornekler": [
          "fotosentezi anlatır mısın",
          "kesirleri anlamadım"
        ]
      },
      {
        "id": "S3.2",
        "ad": "Takıldım",
        "ornekler": [
          "görevde takıldım",
          "ipucu ver"
        ]
      }
    ]
  },
  {
    "id": "S4",
    "ad": "İlerlemem",
    "items": [
      {
        "id": "S4.1",
        "ad": "Ne kadar yaptım",
        "ornekler": [
          "kaç görev bitirdim",
          "ilerlemem nasıl"
        ]
      }
    ]
  },
  {
    "id": "V1",
    "ad": "Çocuğumun durumu",
    "items": [
      {
        "id": "V1.1",
        "ad": "Genel durum",
        "ornekler": [
          "oğlum ödevlerini yapıyor mu",
          "kızımın durumu nasıl"
        ]
      },
      {
        "id": "V1.2",
        "ad": "Geciken / süresi dolan",
        "ornekler": [
          "teslim etmediği ödev var mı",
          "geç kalan görevi var mı"
        ]
      },
      {
        "id": "V1.3",
        "ad": "Öğretmen geri bildirimleri",
        "ornekler": [
          "öğretmeni ne yorum yazdı",
          "revizyon istenmiş mi"
        ]
      },
      {
        "id": "V1.4",
        "ad": "Yapay zekâyı nasıl kullanıyor",
        "ornekler": [
          "yapay zekâyı ne için kullanıyor",
          "çok mu kullanıyor"
        ]
      }
    ]
  },
  {
    "id": "V2",
    "ad": "Bildirim ve iletişim",
    "items": [
      {
        "id": "V2.1",
        "ad": "Haftalık özet (otomatik)",
        "ornekler": [
          "her hafta bana özet gönder"
        ],
        "onay": true
      },
      {
        "id": "V2.2",
        "ad": "Son tarih hatırlatma (otomatik)",
        "ornekler": [
          "(sistem) son tarihe 24 saat kala"
        ]
      },
      {
        "id": "V2.3",
        "ad": "Öğretmene mesaj / görüşme",
        "ornekler": [
          "öğretmenle görüşmek istiyorum",
          "veli toplantısı ne zaman"
        ]
      }
    ]
  },
  {
    "id": "C",
    "ad": "Hesap ve destek",
    "items": [
      {
        "id": "C1",
        "ad": "Karşılama ve menü",
        "ornekler": [
          "merhaba",
          "menü",
          "ne yapabilirsin"
        ]
      },
      {
        "id": "C2",
        "ad": "Numara bağlama (ilk mesaj)",
        "ornekler": [
          "(tanınmayan numaradan ilk mesaj)"
        ]
      },
      {
        "id": "C3",
        "ad": "Giriş ve şifre",
        "ornekler": [
          "şifremi unuttum",
          "giriş yapamıyorum"
        ]
      },
      {
        "id": "C4",
        "ad": "Kredi bakiyem",
        "ornekler": [
          "kaç kredim kaldı",
          "kredim bitti mi"
        ]
      },
      {
        "id": "C5",
        "ad": "Uygulamaya git",
        "ornekler": [
          "linki at",
          "siteye nasıl girerim"
        ]
      },
      {
        "id": "C6",
        "ad": "İnsana aktar",
        "ornekler": [
          "yetkiliyle görüşmek istiyorum",
          "şikayet"
        ]
      },
      {
        "id": "C7",
        "ad": "Anlaşılamadı",
        "ornekler": [
          "(eşleşme < 0.45)"
        ]
      }
    ]
  }
];