export const handymanData = {
    hero: {
        title: "YAŞAM ALANINIZI",
        highlight: "DÖNÜŞTÜRÜYORUZ",
        subtitle: "Profesyonel tadilat, peyzaj ve restorasyon hizmetleri. Biz sadece tamir etmiyoruz, değer katıyoruz.",
        cta: "Ücretsiz Keşif İste",
    },
    process: [
        { id: 1, title: "Ücretsiz Keşif", desc: "Yerinde inceleme ve ihtiyaç analizi yapıyoruz.", icon: "Search" },
        { id: 2, title: "Net Teklif", desc: "Gizli maliyet olmayan, şeffaf fiyatlandırma.", icon: "FileText" },
        { id: 3, title: "Usta İşçilik", desc: "Birinci sınıf malzeme ile uygulama.", icon: "Hammer" },
        { id: 4, title: "Teslimat", desc: "Temiz, kontrollü ve garantili teslim.", icon: "CheckCircle" },
    ],
    capabilities: [
        {
            id: "interior",
            title: "İç Mekan & Tadilat",
            description: "Evinizin kalbini yeniliyoruz. Fonksiyonel ve estetik yaşam alanları.",
            icon: "Paintbrush",
            items: ["Asma Tavan & Alçıpan", "Parke & Seramik Döşeme", "Boya & Duvar Kağıdı", "Akıllı Ev Sistemleri", "Mutfak & Banyo Yenileme"]
        },
        {
            id: "landscape",
            title: "Peyzaj & Dış Mekan",
            description: "Doğayı yaşam alanınıza entegre ediyoruz.",
            icon: "Shovel",
            items: ["Rulo Çim & Sulama", "Sert Zemin & Yürüyüş Yolu", "Bahçe Aydınlatma", "Pergola & Veranda", "Ateş Çukuru Yapımı"]
        },
        {
            id: "technical",
            title: "Teknik & Tesisat",
            description: "Görünmeyen kahramanlar. Güvenli ve uzun ömürlü altyapı.",
            icon: "Wrench",
            items: ["Elektrik Tesisatı", "Su & Doğalgaz Tesisatı", "İzolasyon & Yalıtım", "Çatı Tamiri", "Cephe Kaplama"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "Modern Mutfak Yenileme",
            category: "İç Mekan",
            location: "Beşiktaş, İstanbul",
            duration: "14 Gün",
            cost: "₺₺₺",
            description: "30 yıllık eski mutfağın, modern ankastre sistemler, gizli aydınlatma ve ada tezgah ile tam dönüşümü.",
            beforeImg: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?q=80&w=800&auto=format&fit=crop",
            afterImg: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: 2,
            title: "Villa Bahçe Düzenlemesi",
            category: "Peyzaj",
            location: "Kemerburgaz, İstanbul",
            duration: "10 Gün",
            cost: "₺₺",
            description: "Bakımsız arka bahçenin; doğal taş yollar, ateş çukuru ve otomatik sulama sistemi ile yaşayan bir bahçeye dönüşümü.",
            // GÜNCELLENMİŞ GÖRSELLER
            beforeImg: "https://images.unsplash.com/photo-1623625434462-e5e42318ae49?q=80&w=800&auto=format&fit=crop",
            afterImg: "https://images.unsplash.com/photo-1623625434462-e5e42318ae49?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: 3,
            title: "Ofis Loft Dönüşümü",
            category: "Ticari",
            location: "Maslak, İstanbul",
            duration: "25 Gün",
            cost: "₺₺₺₺",
            description: "Eski bir deponun, endüstriyel tasarıma sahip modern bir ofis alanına dönüştürülmesi.",
            beforeImg: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop",
            afterImg: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
        },
    ],
    testimonials: [
        { id: 1, name: "Ahmet Yılmaz", role: "Ev Sahibi", comment: "İşçilik kalitesi muazzam.", stars: 5 },
        { id: 2, name: "Selin Demir", role: "İşletmeci", comment: "Mekanımızın havası değişti.", stars: 5 },
    ],
    contact: {
        phone: "+90 555 000 00 00",
        email: "info@handymanshowcase.com",
        address: "İstanbul, Türkiye",
        whatsappLink: "https://wa.me/905550000000",
        whatsapp: "905550000000",
        whatsappMessage: "Merhaba, randevu ve fiyatlar hakkında bilgi almak istiyorum.",
    },
};