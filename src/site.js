export const site = {
  name: 'Cahaya Selatan Kreasindo',
  tagline: 'Production Partner untuk Brand dan Bisnis',
  wa: '628888533488',
  waDisplay: '0888-8533-488',
  email: 'halo@cahayaselatankreasindo.my.id',
  ig: 'cahayaselatankreasindo',
  tiktok: 'cahayaselatankreasindo',
  address:
    'Jl. Doel Silem No. 45, Rawa Mekar Jaya, Serpong, Tangerang Selatan, Banten, Indonesia',
  street: 'Jl. Doel Silem No. 45, Rawa Mekar Jaya, Serpong',
  city: 'Tangerang Selatan',
  region: 'Banten',
  postalCode: '15310',
  country: 'ID',
  hours: [
    { days: 'Senin – Jumat', time: '08.00 – 17.00 WIB', schema: ['Mo', 'Tu', 'We', 'Th', 'Fr'], open: '08:00', close: '17:00' },
    { days: 'Sabtu', time: '08.00 – 15.00 WIB', schema: ['Sa'], open: '08:00', close: '15:00' },
  ],
};

export const areas = [
  {
    name: 'Tangerang Selatan',
    detail:
      'Workshop kami berada di Serpong. Kebutuhan display, signage, dan pekerjaan custom untuk Serpong, BSD, Pamulang, Ciputat, Bintaro, dan sekitarnya dapat dikonsultasikan. Survei lokasi serta pemasangan dijadwalkan setelah kebutuhan dan lokasi proyek dikonfirmasi.',
  },
  {
    name: 'Tangerang & Kabupaten Tangerang',
    detail:
      'Kebutuhan rak display, neon box, signage, dan branding outlet untuk Karawaci, Cikupa, Balaraja, dan sekitarnya dapat dikonsultasikan. Pengiriman dan pemasangan dibahas berdasarkan lokasi serta ruang lingkup proyek.',
  },
  {
    name: 'Jakarta',
    detail:
      'Kebutuhan booth pameran dan aktivasi brand di venue seperti JCC, JIExpo Kemayoran, dan ICE BSD, serta area komersial Jakarta Selatan dan Jakarta Pusat, dapat dikonsultasikan. Jadwal pemasangan dan pembongkaran mengikuti ketentuan venue serta kesepakatan proyek.',
  },
  {
    name: 'Depok, Bogor & Bekasi',
    detail:
      'Kebutuhan rak display ritel dan signage toko untuk Depok, Bogor, Bekasi, dan sekitarnya dapat dikonsultasikan. Pengiriman, pemasangan, dan biaya mobilisasi dikonfirmasi berdasarkan lokasi serta ruang lingkup proyek.',
  },
];

export const waLink = (msg = 'Halo, saya ingin konsultasi kebutuhan display & booth.') =>
  `https://wa.me/${site.wa}?text=${encodeURIComponent(msg)}`;

export const products = [
  { group: 'Event & Pameran', image: 'booth-pameran-custom-jakarta-jasa-tirta', imageAlt: 'Booth pameran Jasa Tirta II hasil produksi Cahaya Selatan Kreasindo', imageNote: 'Dokumentasi booth pameran custom yang pernah diproduksi CSK.', href: '/layanan/booth-pameran/', items: ['Booth pameran custom & modular', 'Booth aktivasi brand dan mall', 'Registration counter & mini counter', 'Backdrop & photo booth', 'Interactive photo point', 'Gate entrance / arch', 'Panggung display & podium', 'Display produk di dalam booth', 'Branding area dan venue graphics'] },
  { group: 'POSM & Display Promosi', image: 'floor-display-custom-evo-pet-food', imageAlt: 'Floor display EVO Pet Food untuk minimarket', imageNote: 'Contoh floor-standing display retail dari dokumentasi pekerjaan CSK.', href: '/layanan/posm-display/', items: ['Floor-standing display / FSDU', 'Countertop & tabletop display', 'Endcap display', 'Sidekick / clip-strip display', 'Dump bin & pallet display', 'Standee & character standee', 'Wobbler, shelf talker & shelf stopper', 'Shelf strip / price rail', 'Hanging mobile / dangler', 'Tent card & header panel'] },
  { group: 'Glorifier & Product Showcase', image: 'display-light-box-custom-kredivo', imageAlt: 'Display light box custom Kredivo sebagai contoh display produk berlampu', imageNote: 'Referensi display berlampu terkait. Foto ini bukan klaim proyek glorifier khusus.', href: '/layanan/glorifier-product-display/', items: ['Product glorifier (LED / non-LED)', 'Illuminated tabletop display', 'Backlit & multi-sided display', 'Product pedestal / plinth', 'Product riser & tiered riser', 'Launch podium / product launch display', 'Acrylic dome / protective showcase', 'Mannequin & product stage', 'Mini product showcase cabinet'] },
  { group: 'Acrylic Display & Counter Accessories', image: 'display-akrilik-custom-line-friends', imageAlt: 'Display akrilik custom Line Friends untuk aktivasi brand', imageNote: 'Dokumentasi display akrilik custom yang pernah dikerjakan CSK.', href: '/layanan/posm-display/', items: ['Acrylic product stand / riser', 'Brochure & leaflet holder', 'Menu holder & tent card', 'Name card holder', 'Take-one box / leaflet dispenser', 'Price tag & information holder', 'Acrylic box / cover display', 'Counter organizer & tray'] },
  { group: 'Rak Display & Gondola', image: 'gondola-supermarket-custom-potens', imageAlt: 'Rak gondola supermarket Potens hasil produksi dan pemasangan CSK', imageNote: 'Dokumentasi produksi dan pemasangan rak gondola supermarket.', href: '/layanan/rak-display-gondola/', items: ['Gondola supermarket single & double', 'Gondola branding & endcap', 'Rak display toko / product bay', 'Dress-up gondola & header panel', 'Shelf divider, pusher & stopper', 'Pegboard / slatwall accessories', 'Sidekick & clip-strip fixture', 'Ambalan akrilik, kaca & kayu'] },
  { group: 'Neon Box, Signage & Graphics', image: 'neon-box-custom-jnt-cargo-tangerang', imageAlt: 'Neon box J&T Cargo untuk kantor ekspedisi di Tangerang', imageNote: 'Contoh signage bercahaya dari dokumentasi proyek CSK.', href: '/layanan/neon-box-signage/', items: ['Neon box & light box', 'Huruf timbul LED', 'Papan nama & totem', 'Wayfinding & directional signage', 'Window graphics / etalase', 'Wall graphics / wall wrap', 'Floor graphics / floor decal', 'Branding panel & backlit graphics'] },
  { group: 'Digital Printing & Large-Format Graphics', image: 'standee-custom-potens-siap-kirim', imageAlt: 'Standee custom Potens yang siap dikirim', imageNote: 'Contoh aplikasi grafis cetak pada media standee; bukan foto proses mesin cetak.', href: '/layanan/neon-box-signage/', items: ['Stiker dan vinyl printing', 'Banner & poster', 'Backlit film / Duratrans', 'Window graphics / etalase', 'Wall graphics / wall wrap', 'Floor graphics / floor decal', 'Panel branding & event backdrop graphics', 'Cutting sticker / contour cut'] },
  { group: 'In-Store Branding & Campaign Kits', image: 'retail-display-hanasui-installed', imageAlt: 'Display promosi Hanasui di area kosmetik toko retail', imageNote: 'Dokumentasi display dan branding produk di area penjualan retail.', href: '/layanan/visual-merchandising/', items: ['Window display & retail display zone', 'Store build-up & brand zone', 'Dekorasi promosi dan musiman', 'Campaign kit per outlet', 'Packing dan labeling per lokasi', 'Distribusi serta instalasi sesuai lingkup proyek'] },
  { group: 'Material & Finishing Custom', image: 'promotional-display-custom-bioxine-detail', imageAlt: 'Detail finishing promotional display custom Bioxsine', imageNote: 'Contoh detail finishing display custom; spesifikasi material ditentukan sesuai fungsi dan beban.', href: '/layanan/posm-display/', items: ['Akrilik bening, susu & warna', 'PVC board & foamboard', 'Karton duplex & corrugated', 'Multipleks, MDF & HMR', 'Besi, hollow & metal finishing', 'Kombinasi akrilik, kayu, metal, grafis & LED'] },
  { group: 'Peralatan Event untuk Dijual', imageSrc: '/assets/tenda-event/a46ab99c-e267-48f4-be63-d2afa860ab72.webp', imageAlt: 'Tenda event sebagai contoh peralatan acara yang dapat dipesan', imageNote: 'Referensi visual dari kategori peralatan event CSK.', href: '/layanan/peralatan-event/', items: ['Kursi', 'Meja', 'Tenda', 'Stand booth'] },
];


export const productDetails = [
 {slug:'floor-standing-display-fsdu',title:'Floor-Standing Display (FSDU)',category:'POSM & Display Promosi',serviceSlug:'posm-display',short:'Display berdiri di lantai untuk menempatkan produk dan komunikasi promosi pada area retail.',description:'FSDU merupakan unit display mandiri di area penjualan. Ukuran, jumlah tingkat, kapasitas beban, dan bentuk header mengikuti produk serta ruang outlet.',metaDescription:'FSDU custom untuk area retail dan promosi di Jabodetabek. Sesuaikan ukuran, jumlah tingkat, kapasitas beban, dan header dengan produk.',function:'Membuat produk lebih terlihat di lorong, area promosi, atau titik dengan traffic pengunjung tinggi.',bestFor:['Minimarket dan supermarket','Area promosi musiman','Peluncuran produk dan sampling'],materials:['Karton duplex atau corrugated','PVC board dan foamboard','Akrilik','MDF / HMR atau plywood','Rangka besi sesuai kebutuhan beban'],finishings:['Cetak grafis full color','Laminasi doff atau glossy','Cat dan stiker branding','Header panel dan LED bila diperlukan'],image:'floor-display-custom-evo-pet-food',visualType:'Dokumentasi proyek CSK',imageAlt:'Floor display EVO Pet Food untuk minimarket dari portofolio CSK'},
 {slug:'countertop-display',title:'Countertop & Tabletop Display',category:'POSM & Display Promosi',serviceSlug:'posm-display',short:'Display meja atau counter untuk produk berukuran kecil hingga menengah.',description:'Countertop display ditempatkan di meja kasir, meja layanan, atau area demonstrasi. Bentuknya dapat berupa kompartemen, rak bertingkat, tray, atau holder dengan area branding.',metaDescription:'Countertop display custom untuk meja kasir, layanan, dan demo produk di Jabodetabek. Pilih kompartemen, tray, rak, dan area branding.',function:'Memanfaatkan area meja dan counter untuk menampilkan produk yang perlu mudah dijangkau atau diperhatikan.',bestFor:['Meja kasir retail','Counter kosmetik dan aksesoris','Area demo dan sampling'],materials:['Akrilik bening, susu, atau warna','PVC board','MDF / HMR','Kayu lapis','Metal ringan'],finishings:['Grafis stiker atau UV print','Poles tepi akrilik','Cat duco','Laminasi HPL'],image:'mini-counter-booth-custom-beco',visualType:'Dokumentasi proyek terkait',imageAlt:'Mini counter custom Beco sebagai referensi display meja dan counter'},
 {slug:'endcap-display',title:'Endcap Display',category:'POSM & Display Promosi',serviceSlug:'posm-display',short:'Display promosi pada ujung gondola atau ujung lorong rak retail.',description:'Endcap memanfaatkan sisi ujung gondola untuk membentuk area promosi yang menonjol. Unit dapat menggunakan panel branding, ambalan, stopper, dan pencahayaan sesuai kebutuhan.',metaDescription:'Endcap display custom untuk ujung gondola supermarket di Jabodetabek. Pilih panel branding, ambalan, stopper, dan pencahayaan sesuai produk.',function:'Memberi visibilitas tambahan pada produk atau kampanye di ujung lorong toko.',bestFor:['Supermarket dan minimarket','Promosi bundling atau seasonal','Produk baru dan program trade marketing'],materials:['Rangka besi','MDF / HMR','Akrilik','PVC board','Panel grafis cetak'],finishings:['Powder coating','HPL atau cat','Stiker branding','Header dan side panel'],image:'gondola-supermarket-custom-potens',visualType:'Dokumentasi proyek terkait',imageAlt:'Rak gondola supermarket Potens sebagai referensi konstruksi retail display'},
 {slug:'sidekick-clip-strip-display',title:'Sidekick & Clip-Strip Display',category:'POSM & Display Promosi',serviceSlug:'posm-display',short:'Display tambahan yang dipasang di sisi rak atau digantung pada fixture retail.',description:'Sidekick dan clip-strip menambah titik pajang di sisi gondola, rak, atau area kasir. Bentuk kait, slot, dan jarak antarproduk mengikuti kemasan serta berat produk.',metaDescription:'Sidekick dan clip-strip custom untuk sisi gondola atau rak retail di Jabodetabek. Sesuaikan kait, slot, jarak produk, dan kapasitas beban.',function:'Menambah titik penempatan produk tanpa memakai satu unit rak lantai tersendiri.',bestFor:['Produk kemasan ringan','Cross-selling di sisi gondola','Program promosi di lorong retail'],materials:['PVC dan plastik lembaran','Akrilik','Metal hook atau bracket','Karton display'],finishings:['Cetak grafis','Stiker branding','Die-cut atau laser cut','Hook dan clip sesuai kemasan'],image:'rak-mini-display-meja-custom-happy-cat',visualType:'Dokumentasi display terkait',imageAlt:'Rak mini display Happy Cat sebagai referensi display retail ringkas'},
 {slug:'dump-bin-pallet-display',title:'Dump Bin & Pallet Display',category:'POSM & Display Promosi',serviceSlug:'posm-display',short:'Wadah display kapasitas besar untuk produk promo atau barang dalam kemasan.',description:'Dump bin dan pallet display dirancang untuk menampung produk dalam jumlah banyak. Konstruksi mempertimbangkan beban total, akses pengisian ulang, stabilitas, dan cara pemindahan.',metaDescription:'Dump bin dan pallet display custom untuk promosi volume besar di Jabodetabek. Konstruksi mengikuti berat, stabilitas, dan akses isi ulang.',function:'Membuat titik promosi massal yang mudah diakses pelanggan dan diisi ulang staf toko.',bestFor:['Promo volume besar','Area ujung lorong atau island display','Produk kemasan sesuai kapasitas konstruksi'],materials:['Corrugated board berlapis','PVC board','MDF / plywood','Rangka metal untuk beban lebih tinggi'],finishings:['Cetak full color','Laminasi pelindung','Cat atau stiker','Header dan panel branding'],image:'floor-display-custom-kilau-nipis',visualType:'Dokumentasi display terkait',imageAlt:'Display promosi Kilau Nipis di area retail sebagai referensi POSM'},
 {slug:'standee-promosi',title:'Standee & Character Standee',category:'POSM & Display Promosi',serviceSlug:'posm-display',short:'Media komunikasi promosi berdiri dengan bentuk panel datar atau karakter custom.',description:'Standee merupakan media visual berdiri untuk pesan kampanye, informasi produk, atau karakter brand. Bentuk, ukuran, kaki penyangga, dan metode pemasangan mengikuti lokasi serta durasi pemakaian.',metaDescription:'Standee promosi custom untuk kampanye dan identitas brand di Jabodetabek. Tentukan bentuk, ukuran, kaki penyangga, dan metode pemasangan.',function:'Menyampaikan pesan promosi pada jalur pengunjung atau area aktivasi.',bestFor:['Retail dan pusat perbelanjaan','Event dan pameran','Area informasi dan promosi'],materials:['PVC board','Foamboard','Karton corrugated','Akrilik','Rangka penyangga'],finishings:['Cetak UV atau digital print','Laminasi doff / glossy','Contour cut','Kaki penyangga custom'],image:'standee-custom-potens-siap-kirim',visualType:'Dokumentasi proyek CSK',imageAlt:'Standee custom Potens dari dokumentasi produksi CSK'},
 {slug:'wobbler-shelf-talker',title:'Wobbler & Shelf Talker',category:'POSM & Display Promosi',serviceSlug:'posm-display',short:'Materi komunikasi kecil pada rak untuk menonjolkan harga, promo, atau keunggulan produk.',description:'Wobbler dan shelf talker dipasang pada area rak agar pesan promosi terlihat dari sudut pandang pengunjung. Ukuran, bentuk die-cut, bahan, dan perekat mengikuti fixture toko.',metaDescription:'Wobbler dan shelf talker custom untuk promo dan produk baru di rak retail Jabodetabek. Sesuaikan ukuran, die-cut, bahan, dan perekat.',function:'Menarik perhatian ke produk tertentu tanpa mengubah keseluruhan susunan rak.',bestFor:['Promo harga','Informasi produk baru','Pesan singkat di rak retail'],materials:['Art carton','PVC sheet tipis','Akrilik tipis','Bahan cetak fleksibel'],finishings:['Cetak full color','Laminasi','Die-cut bentuk custom','Perekat atau holder'],image:'promotional-display-custom-bioxine-detail',visualType:'Dokumentasi detail display terkait',imageAlt:'Detail finishing promotional display Bioxsine sebagai referensi grafis POSM'},
 {slug:'shelf-stopper-shelf-strip',title:'Shelf Stopper & Shelf Strip',category:'POSM & Display Promosi',serviceSlug:'posm-display',short:'Aksesori komunikasi rak untuk membatasi area produk dan memperjelas identitas brand.',description:'Shelf stopper menonjol dari bidang rak untuk menarik perhatian, sedangkan shelf strip dipasang memanjang pada bibir rak sebagai media identitas atau informasi.',metaDescription:'Shelf stopper dan shelf strip custom untuk rak retail di Jabodetabek. Sesuaikan bentuk, panjang, bahan, dan pesan brand.',function:'Membantu mengelompokkan produk, menonjolkan brand, dan menyampaikan informasi di sepanjang rak.',bestFor:['Rak supermarket dan minimarket','Rak kosmetik atau farmasi','Program branding outlet'],materials:['PVC sheet','Akrilik','Karton laminasi','PET atau material lembaran'],finishings:['Cetak grafis','Laminasi','Die-cut','Perekat atau clip fixture'],image:'dress-up-gondola-supermarket-gentle-gen',visualType:'Dokumentasi proyek terkait',imageAlt:'Dress-up gondola supermarket Gentle Gen sebagai referensi branding rak'},
 {slug:'product-glorifier-led',title:'Product Glorifier LED',category:'Glorifier & Product Showcase',serviceSlug:'glorifier-product-display',short:'Display produk dengan pencahayaan untuk menjadikan satu produk sebagai fokus utama.',description:'Product glorifier LED menggabungkan pedestal atau platform display dengan pencahayaan dan elemen branding. Rancangan memperhatikan dimensi serta berat produk, arah cahaya, akses kabel, power supply, ventilasi, dan keamanan instalasi.',metaDescription:'Product glorifier LED custom untuk toko dan showroom di Jabodetabek. Sesuaikan pedestal, pencahayaan, branding, kabel, dan dimensi produk.',function:'Menonjolkan produk unggulan melalui bentuk, elevasi, dan pencahayaan.',bestFor:['Product launch','Showroom dan counter premium','Area promosi brand'],materials:['Akrilik','MDF / HMR atau plywood','Besi dan hollow','Panel grafis'],finishings:['LED strip atau modul sesuai rancangan','Backlit panel','Cat duco atau HPL','Stiker dan grafis brand'],imageSrc:'/assets/product-concepts/tabletop-glorifier-led.svg',visualType:'Ilustrasi konsep',imageAlt:'Ilustrasi konsep product glorifier LED'},
 {slug:'tabletop-glorifier',title:'Tabletop Product Glorifier',category:'Glorifier & Product Showcase',serviceSlug:'glorifier-product-display',short:'Glorifier ukuran meja untuk satu produk atau rangkaian produk unggulan.',description:'Tabletop glorifier menempatkan produk pada platform atau panggung kecil di atas meja atau counter. Bentuk dapat dilengkapi panel belakang, holder informasi, dan pencahayaan.',metaDescription:'Tabletop glorifier custom untuk meja dan counter retail di Jabodetabek. Tambahkan panel belakang, holder informasi, atau pencahayaan.',function:'Memberi elevasi dan area khusus agar produk tampil lebih menonjol di meja penjualan.',bestFor:['Counter retail','Meja resepsionis atau showroom','Display produk premium'],materials:['Akrilik','MDF / HMR','Plywood','PVC board','Metal ringan'],finishings:['Poles akrilik','Cat atau HPL','Grafis cetak','LED opsional sesuai desain'],imageSrc:'/assets/product-concepts/tabletop-glorifier-led.svg',visualType:'Ilustrasi konsep',imageAlt:'Ilustrasi konsep tabletop product glorifier'},
 {slug:'acrylic-dome-showcase',title:'Acrylic Dome Showcase',category:'Glorifier & Product Showcase',serviceSlug:'glorifier-product-display',short:'Showcase dengan cover transparan untuk melindungi sekaligus menonjolkan produk.',description:'Acrylic dome showcase menggunakan penutup transparan yang dibentuk mengikuti dimensi produk. Ketebalan, sambungan, ventilasi, akses buka-tutup, dan alas display ditentukan dari kebutuhan perlindungan.',metaDescription:'Acrylic dome showcase custom untuk melindungi produk dari debu di Jabodetabek. Sesuaikan bentuk, ventilasi, akses buka, dan alas display.',function:'Melindungi produk dari sentuhan atau debu sekaligus menjaga visibilitas dari berbagai sisi.',bestFor:['Produk koleksi dan edisi khusus','Showroom dan display counter','Miniatur atau produk yang perlu perlindungan'],materials:['Akrilik bening','Akrilik warna atau susu untuk alas','MDF / HMR','Plywood'],finishings:['Poles tepi akrilik','Sambungan transparan','Alas HPL atau cat','Grafis logo pada base'],imageSrc:'/assets/product-concepts/acrylic-dome-showcase.svg',visualType:'Ilustrasi konsep',imageAlt:'Ilustrasi konsep acrylic dome showcase dengan cover transparan'},
 {slug:'product-pedestal-riser',title:'Product Pedestal & Riser',category:'Glorifier & Product Showcase',serviceSlug:'glorifier-product-display',short:'Podium atau dudukan bertingkat untuk mengatur elevasi dan komposisi produk.',description:'Pedestal dan riser mengangkat produk dari bidang meja atau lantai agar tampil lebih jelas. Tinggi, luas bidang, jumlah tingkat, dan kekuatan konstruksi mengikuti dimensi serta berat produk.',metaDescription:'Pedestal dan product riser custom untuk display di Jabodetabek. Pilih tinggi, luas bidang, jumlah tingkat, dan kekuatan konstruksi.',function:'Mengatur hierarki visual dan membuat produk utama lebih mudah terlihat.',bestFor:['Showroom dan product launch','Display kosmetik atau elektronik','Pameran dan meja promosi'],materials:['Akrilik','MDF / HMR','Plywood','Besi atau hollow'],finishings:['Cat duco','HPL','Poles akrilik','Panel grafis dan LED opsional'],imageSrc:'/assets/product-concepts/product-pedestal-riser.svg',visualType:'Ilustrasi konsep',imageAlt:'Ilustrasi konsep product pedestal dan riser bertingkat'},
 {slug:'multi-tier-backlit-display',title:'Multi-Tier Backlit Display',category:'Glorifier & Product Showcase',serviceSlug:'glorifier-product-display',short:'Display bertingkat dengan panel pencahayaan untuk menampilkan beberapa produk.',description:'Multi-tier backlit display menggabungkan beberapa level ambalan dengan panel grafis bercahaya. Rancangan mempertimbangkan distribusi beban, jarak pandang, akses listrik, dan kemudahan penggantian materi visual.',metaDescription:'Multi-tier backlit display custom untuk showroom dan retail di Jabodetabek. Rancang ambalan, kapasitas beban, arah cahaya, dan akses listrik.',function:'Menampilkan beberapa SKU dalam satu komposisi dengan fokus visual pada panel atau area produk.',bestFor:['Showroom brand','Counter kosmetik dan retail','Product launch dan activation'],materials:['Akrilik','MDF / HMR atau plywood','Rangka metal','Panel backlit'],finishings:['LED dan diffuser','Backlit graphic','Cat atau HPL','Stiker dan logo brand'],imageSrc:'/assets/product-concepts/multi-tier-backlit-display.svg',visualType:'Ilustrasi konsep',imageAlt:'Ilustrasi konsep multi-tier backlit display'},
 {slug:'acrylic-brochure-holder',title:'Acrylic Brochure & Leaflet Holder',category:'Acrylic Display & Counter Accessories',serviceSlug:'posm-display',short:'Holder akrilik untuk brosur, leaflet, katalog, dan materi informasi.',description:'Brochure holder menjaga materi cetak tersusun dan mudah diambil. Model dapat berupa satu kompartemen, beberapa slot, model dinding, atau model meja.',metaDescription:'Acrylic brochure holder custom untuk brosur dan katalog di Jabodetabek. Pilih model meja atau dinding, jumlah slot, ukuran, dan ketebalan.',function:'Menyediakan materi informasi secara rapi pada counter, meja layanan, atau area tunggu.',bestFor:['Resepsionis dan front desk','Showroom dan toko','Pameran dan event'],materials:['Akrilik bening','Akrilik susu atau warna','PVC sheet'],finishings:['Poles tepi','Bending akrilik','Cetak UV logo','Slot ukuran A4, A5, atau DL'],image:'display-akrilik-custom-line-friends',visualType:'Dokumentasi display akrilik CSK',imageAlt:'Display akrilik custom Line Friends dari portofolio CSK'},
 {slug:'acrylic-take-one-dispenser',title:'Acrylic Take-One Box & Dispenser',category:'Acrylic Display & Counter Accessories',serviceSlug:'posm-display',short:'Kotak atau dispenser akrilik untuk leaflet, kartu, brosur, atau sampel.',description:'Take-one box dirancang agar materi promosi dapat diambil mandiri. Bentuk bukaan, kapasitas, ketebalan akrilik, dan metode pengisian ulang mengikuti jenis materi.',metaDescription:'Acrylic take-one dispenser custom untuk brosur dan materi promosi di Jabodetabek. Tentukan kapasitas, bukaan, ketebalan, dan isi ulang.',function:'Memudahkan pengunjung mengambil materi promosi tanpa bantuan staf.',bestFor:['Counter layanan','Booth pameran','Area informasi dan sampling'],materials:['Akrilik bening','Akrilik warna','PVC sheet'],finishings:['Poles tepi','Bending atau sambungan akrilik','Cetak UV logo','Partisi internal bila diperlukan'],image:'display-akrilik-custom-line-friends',visualType:'Dokumentasi display akrilik terkait',imageAlt:'Display akrilik custom Line Friends sebagai referensi pengerjaan akrilik'},
 {slug:'acrylic-product-riser',title:'Acrylic Product Stand & Riser',category:'Acrylic Display & Counter Accessories',serviceSlug:'posm-display',short:'Dudukan produk dari akrilik untuk menata barang pada meja atau rak.',description:'Acrylic product stand dan riser dapat berupa dudukan satu tingkat, bertingkat, miring, atau berbentuk khusus. Dimensi dan ketebalan ditentukan berdasarkan ukuran, berat, dan titik tumpu produk.',metaDescription:'Acrylic product riser custom untuk display retail di Jabodetabek. Pilih bentuk satu tingkat, bertingkat, atau miring sesuai ukuran produk.',function:'Membuat produk tertata, terangkat, dan terlihat lebih rapi pada area display.',bestFor:['Display kosmetik','Aksesoris dan merchandise','Counter dan showroom'],materials:['Akrilik bening','Akrilik susu','Akrilik warna'],finishings:['Poles tepi','Laser cut','Bending','Cetak UV atau grafis logo'],image:'display-akrilik-custom-line-friends',visualType:'Dokumentasi display akrilik CSK',imageAlt:'Display akrilik custom Line Friends sebagai referensi acrylic product display'},
 {slug:'acrylic-menu-price-holder',title:'Acrylic Menu, Price & Information Holder',category:'Acrylic Display & Counter Accessories',serviceSlug:'posm-display',short:'Holder untuk menu, label harga, nomor meja, dan informasi produk.',description:'Holder akrilik digunakan untuk menampilkan informasi yang perlu dibaca cepat. Model dapat berupa L-shape, T-shape, tent card, holder nomor meja, atau dudukan label harga.',metaDescription:'Acrylic menu dan price holder custom untuk cafe, kasir, dan rak retail di Jabodetabek. Pilih model L, T, tent card, atau label harga.',function:'Menjaga informasi produk, harga, dan menu tetap terbaca serta mudah diganti.',bestFor:['Cafe dan restoran','Retail dan showroom','Meja layanan dan event'],materials:['Akrilik bening','Akrilik warna','PVC sheet'],finishings:['Poles tepi','Bending','Cetak UV','Ukuran custom mengikuti artwork'],image:'nomor-meja-akrilik-custom-teh-pucuk',visualType:'Dokumentasi proyek CSK',imageAlt:'Nomor meja akrilik custom Teh Pucuk dari portofolio CSK'}
];

export const portfolio = [
  { img: 'booth-512-slow-move-bazaar', title: 'Booth Custom Channel 512 di Slow Move Bazaar', cat: 'Booth & Pameran', featured: true },
  { img: 'slow-move-bazaar-booth-detail', title: 'Detail Booth Channel 512 & Area Display di Slow Move Bazaar', cat: 'Booth & Pameran' },
  { img: 'slow-move-bazaar-event-activity', title: 'Aktivitas Pengunjung di Booth Channel 512 — Slow Move Bazaar', cat: 'Booth & Pameran' },
  { img: 'slow-move-bazaar-installation', title: 'Proses Instalasi Booth Channel 512 di Slow Move Bazaar', cat: 'Booth & Pameran' },
  { img: 'slow-move-bazaar-setup', title: 'Persiapan Booth Channel 512 Sebelum Slow Move Bazaar', cat: 'Booth & Pameran' },
  { img: 'slow-move-bazaar-signage', title: 'Detail Signage 512 pada Booth Slow Move Bazaar', cat: 'Booth & Pameran' },
  { img: 'booth-pameran-custom-jakarta-jasa-tirta', title: 'Booth Pameran Jasa Tirta II di Pameran KIP 2025 — Hotel Bidakara, Jakarta', cat: 'Booth & Pameran' },
  { img: 'detail-booth-pameran-jasa-tirta', title: 'Detail Booth Pameran Jasa Tirta II — Pameran KIP 2025, Hotel Bidakara', cat: 'Booth & Pameran' },
  { img: 'mini-counter-booth-custom-beco', title: 'Mini Counter Beco untuk Event Pameran di Jakarta', cat: 'Booth & Pameran', featured: true },
  { img: 'display-akrilik-custom-line-friends', title: 'Display Akrilik Koleksi Line Friends untuk Aktivasi Brand di Jakarta', cat: 'Booth & Pameran' },

  { img: 'gondola-supermarket-custom-potens', title: 'Produksi & Pemasangan Rak Gondola Supermarket Potens di Tangerang', cat: 'Rak Display', featured: true },
  { img: 'rak-display-custom-nutricell-pet-care', title: 'Rak Display Nutricell Pet Care untuk Supermarket di Jabodetabek', cat: 'Rak Display' },
  { img: 'rak-display-custom-bioxsine', title: 'Rak Display Bioxsine Custom untuk Retail di Tangerang Selatan', cat: 'Rak Display' },
  { img: 'floor-display-custom-evo-pet-food', title: 'Floor Display Evo Pet Food untuk Minimarket di Tangerang Selatan', cat: 'Rak Display', featured: true },
  { img: 'rak-display-custom-halowell', title: 'Rak Display Halowell untuk Toko Kecantikan di Jakarta', cat: 'Rak Display' },

  { img: 'neon-box-custom-jnt-cargo-tangerang', title: 'Neon Box J&T Cargo untuk Kantor Ekspedisi di Tangerang', cat: 'Neon Box & Signage' },
  { img: 'huruf-timbul-akrilik-gorisa', title: 'Huruf Timbul Akrilik & Signage Gorisa untuk Toko di Tangerang Selatan', cat: 'Neon Box & Signage', featured: true },
  { img: 'papan-nama-custom-sarwaga-yoga', title: 'Papan Nama Custom Sarwaga Yoga untuk Studio di Serpong', cat: 'Neon Box & Signage' },
  { img: 'signage-toko-custom-zakku', title: 'Signage Area Toko Zakku untuk Cafe di Jabodetabek', cat: 'Neon Box & Signage', featured: true },

  { img: 'finishing-rak-display-workshop-serpong', title: 'Finishing Rak Display di Workshop CSK Serpong', cat: 'Proses Produksi', featured: true },
  { img: 'quality-check-rak-display-custom', title: 'Quality Check Rak Display Sebelum Kirim ke Klien', cat: 'Proses Produksi', featured: true },
  { img: 'standee-custom-potens-siap-kirim', title: 'Standee Custom Potens Siap Kirim ke Tangerang', cat: 'Proses Produksi', featured: true },

  { img: 'booth-pameran-custom-perfetto-jakarta', title: 'Booth Pameran Custom Perfetto untuk Event di Jakarta', cat: 'Booth & Pameran' },
  { img: 'booth-pameran-custom-sosrait', title: 'Booth Pameran Custom Sosrait untuk Event di Jakarta', cat: 'Booth & Pameran' },
  { img: 'booth-aktivasi-mall-tema-golden-farm-jakarta', title: 'Booth Aktivasi Mall Golden Farm di Jakarta', cat: 'Booth & Pameran' },
  { img: 'gate-entrance-custom-le-minerale', title: 'Gate Entrance Custom Le Minerale untuk Aktivasi Brand', cat: 'Booth & Pameran' },

  { img: 'nomor-meja-akrilik-custom-teh-pucuk', title: 'Nomor Meja Akrilik Custom Teh Pucuk untuk Cafe di Tangerang', cat: 'POSM' },
  { img: 'display-light-box-custom-kredivo', title: 'Display Light Box Custom Kredivo untuk activation di Jakarta', cat: 'POSM' },

  { img: 'dress-up-gondola-supermarket-gentle-gen', title: 'Dress-up Gondola Supermarket Gentle Gen di Jabodetabek', cat: 'Rak Display' },
  { img: 'floor-display-custom-kilau-nipis', title: 'Floor Display Custom Kilau Nipis untuk Supermarket di Tangerang', cat: 'Rak Display' },
  { img: 'promotional-display-custom-bioxine', title: 'Promotional Display Custom Bioxsine untuk Retail di Jakarta', cat: 'Rak Display' },
  { img: 'promotional-display-custom-bioxine-before', title: 'Promotional Display Bioxsine — Sebelum Pemasangan', cat: 'Rak Display' },
  { img: 'promotional-display-custom-bioxine-detail', title: 'Promotional Display Bioxsine — Detail Finishing', cat: 'Rak Display' },
  { img: 'mockup-dummy-custom-bioxine', title: 'Mockup Dummy Custom Bioxsine untuk Presentasi Klien', cat: 'Rak Display' },
  { img: 'rak-display-custom-chistotel', title: 'Rak Display Custom Chistotel untuk Spa & Salon di Tangerang', cat: 'Rak Display' },
  { img: 'rak-display-custom-chistotel-detail', title: 'Rak Display Chistotel — Detail Produksi', cat: 'Rak Display' },
  { img: 'rak-display-custom-grivy', title: 'Rak Display Custom Grivy untuk Retail di BSD City', cat: 'Rak Display' },
  { img: 'rak-asongan-custom-garuda', title: 'Rak Asongan Custom Garuda untuk Bengkel di Tangerang', cat: 'Rak Display' },
  { img: 'rak-mini-display-meja-custom-happy-cat', title: 'Rak Mini Display Meja Custom Happy Cat untuk Pet Shop', cat: 'Rak Display' },
  { img: 'rak-mini-display-custom-well-better-sleep', title: 'Rak Mini Display Well Better Sleep untuk Promo di Jakarta', cat: 'Rak Display' },
  { img: 'rak-display-activation-custom-healthcare', title: 'Rak Display Activation Custom Healthcare untuk Event di JCC Jakarta', cat: 'Rak Display' },

  { img: 'neon-box-bulat-custom-jnt-sarwaga-yoga', title: 'Neon Box Bulat Custom JNT Sarwaga Yoga untuk Studio di Tangerang', cat: 'Neon Box & Signage' },
  { img: 'neon-box-custom-relis', title: 'Neon Box Custom Relis untuk Clinic di Jakarta', cat: 'Neon Box & Signage' },
  { img: 'huruf-timbul-custom-kavo-house-instalasi', title: 'Huruf Timbul Kavo House — Proses Instalasi di Tangerang', cat: 'Neon Box & Signage' },
  { img: 'huruf-timbul-custom-kavo-house-terpasang', title: 'Huruf Timbul Kavo House — Hasil Terpasang di Tangerang', cat: 'Neon Box & Signage' },
];

export const caseStudies = [
  {
    slug: 'booth-jasa-tirta-ii-kip-2025',
    title: 'Booth Pameran Jasa Tirta II — Pameran KIP 2025',
    client: 'Jasa Tirta II',
    eventName: 'Pameran KIP 2025',
    category: 'Booth & Pameran',
    location: 'Hotel Bidakara, Jakarta',
    description: 'Dokumentasi booth pameran Jasa Tirta II untuk Pameran KIP 2025 di Hotel Bidakara, Jakarta. Galeri menampilkan tampilan booth dan detail pengerjaannya.',
    projectContext: 'Halaman ini mendokumentasikan booth Jasa Tirta II yang ditampilkan pada Pameran KIP 2025 di Hotel Bidakara, Jakarta. Foto memperlihatkan tampilan keseluruhan booth dan detail pengerjaan yang tersedia dalam galeri. Informasi ukuran, material, dan spesifikasi teknis tidak dicantumkan sebagai data proyek, sehingga kebutuhan proyek baru tetap perlu ditinjau dari brief dan kondisi venue.',
    planningPoints: ["Ukuran area, batas ketinggian, dan ketentuan teknis dari penyelenggara venue","Alur pengunjung, titik informasi, area display, dan kebutuhan penyimpanan","Penempatan logo, panel informasi, grafis, serta materi presentasi brand","Kebutuhan listrik dan pencahayaan apabila desain menggunakan perangkat berlampu","Jadwal loading-in, instalasi, operasional acara, dan pembongkaran"],
    deliverables: ['Booth pameran', 'Detail booth pameran'],
    images: ['booth-pameran-custom-jakarta-jasa-tirta', 'detail-booth-pameran-jasa-tirta'],
    serviceHref: '/layanan/booth-pameran/',
    serviceLabel: 'Booth pameran custom',
    relatedGuide: { href: '/blog/checklist-brief-booth-pameran-custom/', label: 'Checklist brief booth pameran custom' },
    waMessage: 'Halo CSK, saya melihat project booth Jasa Tirta II di portofolio. Saya ingin konsultasi kebutuhan booth pameran.'
  },
  {
    slug: 'mini-counter-beco',
    title: 'Mini Counter Beco untuk Event Pameran di Jakarta',
    client: 'Beco',
    category: 'Booth & Pameran',
    location: 'Jakarta',
    description: 'Dokumentasi mini counter Beco untuk kebutuhan event pameran di Jakarta. Halaman ini menampilkan referensi visual unit mini counter yang tercatat dalam portofolio CSK.',
    projectContext: 'Galeri ini menampilkan unit mini counter Beco sebagai referensi kebutuhan event pameran di Jakarta. Dokumentasi membantu calon pemesan melihat bentuk counter untuk aktivitas brand di area acara. Dimensi, material, jumlah unit, dan detail finishing tidak dinyatakan pada halaman ini; spesifikasi tersebut perlu disesuaikan dengan fungsi counter dan lokasi penggunaan.',
    planningPoints: ["Dimensi meja kerja yang nyaman untuk staf serta ruang untuk produk atau materi promosi","Ukuran dan posisi panel branding agar identitas brand terlihat dari arah pengunjung","Kebutuhan rak penyimpanan, laci, atau ruang perangkat jika diperlukan","Material dan finishing berdasarkan intensitas pemakaian serta cara perawatan","Sistem bongkar-pasang, packing, akses kendaraan, dan ketentuan venue"],
    metaDescription: 'Mini counter Beco custom untuk event pameran di Jakarta. Lihat dokumentasi unit dan referensi desain untuk kebutuhan brand.',
    deliverables: ['Mini counter custom', 'Dokumentasi tampilan unit'],
    images: ['mini-counter-booth-custom-beco'],
    serviceHref: '/layanan/peralatan-event/',
    serviceLabel: 'Peralatan event custom',
    relatedGuide: { href: '/blog/mini-counter-untuk-bazar/', label: 'Panduan menentukan ukuran mini counter' },
    waMessage: 'Halo CSK, saya melihat mini counter Beco di portofolio. Saya ingin konsultasi pembuatan mini counter untuk event.'
  },
  {
    slug: 'gondola-supermarket-potens',
    title: 'Rak Gondola Supermarket Potens',
    client: 'Potens',
    category: 'Rak Display',
    location: 'Tangerang',
    description: 'Dokumentasi produksi dan pemasangan rak gondola supermarket Potens di Tangerang.',
    projectContext: 'Proyek ini tercatat sebagai pekerjaan produksi dan pemasangan rak gondola supermarket Potens di Tangerang. Galeri menjadi referensi visual untuk kebutuhan rak display retail. Ukuran, jumlah unit, kapasitas beban, dan konfigurasi rak tidak dirinci pada halaman ini, sehingga tidak dapat dijadikan spesifikasi baku untuk toko lain.',
    planningPoints: ["Denah toko, lebar lorong, posisi rak, dan alur pergerakan pelanggan","Ukuran serta berat produk untuk menentukan dimensi ambalan dan kapasitas beban","Konfigurasi gondola satu sisi atau dua sisi, endcap, dan panel header","Material, finishing, warna, serta elemen branding yang sesuai dengan konsep toko","Akses pengiriman, kondisi lantai, metode pemasangan, dan jadwal pekerjaan"],
    deliverables: ['Rak gondola supermarket', 'Produksi dan pemasangan'],
    images: ['gondola-supermarket-custom-potens'],
    serviceHref: '/layanan/rak-display-gondola/',
    serviceLabel: 'Rak display dan gondola',
    relatedGuide: { href: '/blog/memilih-rak-display-custom-gondola-toko/', label: 'Panduan memilih rak display custom dan gondola toko' },
    waMessage: 'Halo CSK, saya melihat project rak gondola Potens di portofolio. Saya ingin konsultasi kebutuhan rak display.'
  },
  {
    slug: 'display-promosi-bioxsine',
    title: 'Promotional Display Bioxsine',
    client: 'Bioxsine',
    category: 'Retail Display',
    location: 'Jakarta',
    description: 'Dokumentasi promotional display Bioxsine untuk kebutuhan retail, termasuk tampilan display, detail finishing, dan mockup yang tercatat dalam galeri proyek.',
    projectContext: 'Halaman ini menggabungkan dokumentasi promotional display Bioxsine, mockup, dan detail finishing yang tersedia di galeri. Referensi tersebut memperlihatkan beberapa materi visual yang berkaitan dengan pengembangan display promosi untuk retail. Spesifikasi teknis final tidak dicantumkan di sini dan perlu ditetapkan berdasarkan ukuran produk, lokasi penempatan, jumlah outlet, serta persetujuan desain.',
    planningPoints: ["Dimensi dan berat produk, jumlah varian, serta susunan produk pada display","Hierarki logo, nama produk, informasi promosi, dan elemen visual brand","Posisi display di rak, counter, atau area promosi dengan ruang yang tersedia","Pemeriksaan mockup atau prototipe sebelum produksi dalam jumlah banyak","Pilihan material dan finishing berdasarkan tampilan, ketahanan, dan perawatan"],
    deliverables: ['Promotional display retail', 'Mockup display', 'Detail finishing'],
    images: ['rak-display-custom-bioxsine', 'promotional-display-custom-bioxine', 'promotional-display-custom-bioxine-before', 'promotional-display-custom-bioxine-detail', 'mockup-dummy-custom-bioxine'],
    serviceHref: '/layanan/rak-display-gondola/',
    serviceLabel: 'Retail display custom',
    relatedGuide: { href: '/blog/rak-display-kecantikan-minimarket/', label: 'Panduan rak display untuk produk kecantikan' },
    waMessage: 'Halo CSK, saya melihat project promotional display Bioxsine di portofolio. Saya ingin konsultasi kebutuhan retail display.'
  },
  {
    slug: 'huruf-timbul-kavo-house',
    title: 'Huruf Timbul Kavo House',
    client: 'Kavo House',
    category: 'Neon Box & Signage',
    location: 'Tangerang',
    description: 'Dokumentasi huruf timbul Kavo House yang menampilkan proses instalasi dan hasil terpasang di lokasi.',
    projectContext: 'Galeri menampilkan huruf timbul Kavo House, termasuk dokumentasi instalasi dan hasil akhir yang terpasang di lokasi Tangerang. Contoh ini relevan untuk kebutuhan identitas visual pada fasad maupun interior. Ukuran huruf, material, pencahayaan, dan metode pemasangan tidak dirinci pada halaman ini; kebutuhan tersebut harus disesuaikan dengan bidang pemasangan dan kondisi lokasi proyek baru.',
    planningPoints: ["Ukuran bidang pemasangan, kondisi permukaan dinding, dan posisi signage","Tinggi huruf serta jarak pandang agar nama brand mudah dibaca","Kebutuhan visibilitas siang dan malam serta opsi pencahayaan jika diperlukan","Jalur kabel dan akses listrik apabila menggunakan huruf timbul berlampu","Metode pemasangan, akses kerja, keselamatan, dan jadwal instalasi di lokasi"],
    deliverables: ['Huruf timbul', 'Instalasi signage'],
    images: ['huruf-timbul-custom-kavo-house-instalasi', 'huruf-timbul-custom-kavo-house-terpasang'],
    serviceHref: '/layanan/neon-box-signage/',
    serviceLabel: 'Neon box dan signage',
    relatedGuide: { href: '/blog/panduan-neon-box-vs-huruf-timbul/', label: 'Panduan neon box dan huruf timbul' },
    waMessage: 'Halo CSK, saya melihat project huruf timbul Kavo House di portofolio. Saya ingin konsultasi kebutuhan signage.'
  }
];


export const portfolioCats = [...new Set(portfolio.map((p) => p.cat))];

// Halaman anak /layanan/<slug>. Satu entri = satu halaman = satu kata kunci utama.
export const serviceDetails = [
  {
    slug: 'posm-display',
    icon: 'rak',
    nav: 'POSM & Display Promosi',
    title: 'Jasa Pembuatan POSM & Display Promosi',
    metaTitle: 'Jasa Pembuatan POSM (Point of Sale Material)',
    seoTitle: 'Jasa POSM & Display Promosi Custom untuk Brand | CSK',
    seoDescription: 'POSM & POP display custom di Tangerang Selatan: floor display, counter display, glorifier, standee, materi rak, dan acrylic display untuk retail dan event.',
    description:
      'Produksi POSM dan POP display custom di Tangerang Selatan: floor display, counter display, product glorifier, display LED, standee, materi rak, dan acrylic display. Desain serta fabrikasi mengikuti spesifikasi produk dan kebutuhan outlet; pengiriman dan instalasi dibahas per proyek.',
    lead:
      'CSK mengembangkan POSM dan POP display untuk area rak, meja kasir, zona promosi, serta peluncuran produk—mulai dari counter display dan floor display sampai product glorifier, display berlampu, dan materi komunikasi rak.',
    intro: [
      'Lingkup POSM mencakup display meja dan lantai, product glorifier, display berlampu, materi komunikasi rak, standee, serta grafis kampanye. Bentuk dan material dipilih berdasarkan ukuran produk, lokasi penempatan, beban, serta durasi pemakaian.',
      'Untuk kebutuhan beberapa outlet, spesifikasi dan finishing dapat dijadikan satu acuan produksi. Packing per lokasi, distribusi, dan instalasi dibahas sesuai jumlah cabang serta lingkup proyek.',
    ],
    visualsTitle: 'Contoh jenis POSM dan display promosi',
    visualsIntro: 'Lihat beberapa bentuk display dan materi promosi yang pernah dikerjakan CSK. Foto pada bagian ini merupakan dokumentasi pekerjaan yang relevan dengan kategori masing-masing.',
    visuals: [
      { title: 'Floor-standing display / FSDU', type: 'Dokumentasi proyek CSK', image: 'floor-display-custom-evo-pet-food', alt: 'Floor display EVO Pet Food untuk minimarket', note: 'Display lantai untuk menempatkan produk dan komunikasi brand di area retail.' },
      { title: 'Countertop & acrylic display', type: 'Dokumentasi proyek CSK', image: 'display-akrilik-custom-line-friends', alt: 'Display akrilik custom Line Friends', note: 'Display akrilik untuk aktivasi dan penataan produk di area penjualan.' },
      { title: 'Retail promotional display', type: 'Dokumentasi proyek CSK', image: 'promotional-display-custom-bioxine', alt: 'Promotional display custom Bioxsine untuk retail', note: 'Display promosi custom untuk meningkatkan visibilitas produk di toko.' },
      { title: 'Light box & illuminated display', type: 'Dokumentasi proyek terkait', image: 'display-light-box-custom-kredivo', alt: 'Display light box custom Kredivo', note: 'Contoh display berlampu dari portofolio CSK; foto ini bukan klaim proyek glorifier khusus.' },
      { title: 'Shelf display & gondola branding', type: 'Dokumentasi proyek CSK', image: 'dress-up-gondola-supermarket-gentle-gen', alt: 'Dress-up gondola supermarket Gentle Gen', note: 'Branding rak dan gondola untuk memperkuat tampilan produk pada area retail.' },
      { title: 'Standee promosi', type: 'Dokumentasi proyek CSK', image: 'standee-custom-potens-siap-kirim', alt: 'Standee custom Potens siap dikirim', note: 'Standee custom sebagai media komunikasi promosi di titik penjualan atau event.' },
      { title: 'Mini tabletop retail display', type: 'Dokumentasi proyek CSK', image: 'rak-mini-display-meja-custom-happy-cat', alt: 'Rak mini display meja custom Happy Cat', note: 'Display berukuran ringkas untuk penempatan di meja atau counter.' },
      { title: 'Retail activation display', type: 'Dokumentasi proyek CSK', image: 'rak-display-activation-custom-healthcare', alt: 'Rak display activation custom healthcare', note: 'Display untuk aktivasi dan kebutuhan promosi produk di area retail atau event.' },
    ],
    items: {
      title: 'Jenis POSM yang kami produksi',
      groups: [
        { name: 'Counter, Floor & Retail Display', list: ['Countertop / tabletop display', 'Floor-standing display / FSDU', 'Endcap display', 'Mini counter', 'Sidekick / clip-strip display', 'Dump bin & pallet display', 'Tier display bertingkat'] },
        { name: 'Product Glorifier & Launch Display', list: ['Product glorifier LED atau non-LED', 'Illuminated tabletop display', 'Backlit display', 'Product pedestal / plinth', 'Product riser bertingkat', 'Launch podium', 'Acrylic dome / cover showcase', 'Display multi-sisi'] },
        { name: 'Materi Komunikasi Rak', list: ['Wobbler', 'Shelf talker', 'Shelf stopper', 'Shelf strip / price rail', 'Hanging mobile / dangler', 'Header panel rak', 'Divider & pusher rak'] },
        { name: 'Acrylic Display & Sales Accessories', list: ['Acrylic product stand / riser', 'Brochure & leaflet holder', 'Take-one box', 'Menu holder & tent card', 'Name card holder', 'Price tag holder', 'Acrylic box / cover display'] },
        { name: 'Graphics & Campaign Kit', list: ['Standee & character standee', 'Window graphics', 'Wall graphics', 'Floor graphics / decal', 'Panel branding promosi', 'Campaign kit dan packing per outlet'] },
        { name: 'Material & Finishing', list: ['Akrilik bening, susu & warna', 'Karton duplex & corrugated', 'PVC board & foamboard', 'Multipleks, MDF / HMR', 'Besi & hollow', 'Grafis cetak, LED & kombinasi material'] },
      ],
    },
    faq: [
      { q: 'Apa bedanya POSM dengan POP display?', a: 'Dua istilah ini dipakai bergantian di lapangan. POP (Point of Purchase) menekankan titik pembelian, POSM (Point of Sale Material) menekankan materialnya. Untuk pemesanan, keduanya kami perlakukan sama — yang menentukan harga adalah material, ukuran, dan jumlahnya.' },
      { q: 'Berapa jumlah minimum pemesanan POSM?', a: 'Tidak ada minimum baku. Satu unit display akrilik untuk satu outlet bisa kami kerjakan, begitu juga ratusan unit untuk roll-out nasional. Harga per unit tentu lebih ringan pada jumlah besar karena biaya setup dan cetakan terbagi.' },
      { q: 'Bisakah POSM dikirim ke luar Jabodetabek?', a: 'Bisa. Produksi tetap di workshop kami, pengiriman menggunakan ekspedisi dengan packing kayu atau karton berlapis sesuai jenis barang. Kebutuhan pengiriman dan pemasangan dibahas berdasarkan lokasi, akses, serta ruang lingkup penawaran.' },
      { q: 'Apakah bisa sekalian dibuatkan desainnya?', a: 'Bisa. Kirim logo, panduan warna brand, dan foto produk — kami buatkan gambar kerja lengkap dengan ukuran untuk Anda setujui sebelum produksi berjalan.' },
    ],
    scope: [
      'Diskusi kebutuhan POSM dan channel placement (supermarket, minimarket, toko).',
      'Desain menyesuaikan brand guideline atau buat dari nol.',
      'Produksi display meja/lantai, glorifier, acrylic display, materi rak, dan grafis kampanye sesuai spesifikasi yang disetujui.',
      'Pemeriksaan ukuran, konstruksi, finishing, fungsi pencahayaan bila ada, dan kelengkapan unit.',
      'Packing, pelabelan per lokasi, pengiriman, serta instalasi sesuai ruang lingkup penawaran.',
    ],
    areas: [
      { name: 'Jakarta', detail: 'Distribusi POSM ke supermarket, minimarket, dan toko retail wilayah Jakarta.' },
      { name: 'Tangerang Selatan', detail: 'Workshop CSK berada di Serpong. Spesifikasi, jadwal, dan pengiriman dibahas sesuai kebutuhan proyek.' },
      { name: 'Jabodetabek', detail: 'Bogor, Depok, Bekasi, Tangerang. Biaya kirim per proyek.' },
    ],
    proof: {
      stat: 'Dokumentasi Proyek',
      text: 'Produksi POSM custom untuk brand FMCG, kosmetik, dan retail di Indonesia. Klien kami termasuk Nutricell, Hanasui, dan lainnya.',
    },
    cat: 'POSM',
    waMsg: 'Halo CSK, saya ingin minta penawaran POSM / POP display.\n\nBrand: \nJenis display (counter / floor / glorifier / graphics): \nUkuran produk dan display: \nJumlah unit / outlet: \nKebutuhan LED atau cover: \nLokasi pengiriman / instalasi: \nTarget waktu: ',
    images: ['floor-display-custom-kilau-nipis', 'display-akrilik-custom-line-friends', 'nomor-meja-akrilik-custom-teh-pucuk', 'display-light-box-custom-kredivo'],
    cardImageSrc: '/assets/posm-hanasui/whatsapp-image-2023-10-01-at-6.24.43-pm.webp',
    cardImageAlt: 'POSM display Hanasui yang terpasang di area retail',
    heroImageSrc: '/assets/posm-hanasui/whatsapp-image-2023-10-01-at-6.24.43-pm.webp',
    heroAlt: 'POSM display Hanasui yang terpasang di area retail',
    assetImage: '/assets/posm-hanasui/whatsapp-image-2023-10-01-at-6.24.43-pm.webp',
  },
  {
    slug: 'glorifier-product-display',
    icon: 'rak',
    nav: 'Glorifier & Product Display',
    title: 'Jasa Pembuatan Product Glorifier & Display Produk Custom',
    metaTitle: 'Jasa Product Glorifier & Display Produk Custom | CSK',
    seoTitle: 'Jasa Product Glorifier & Display Produk Custom | CSK',
    seoDescription: 'Pembuatan product glorifier, tabletop display, pedestal, acrylic showcase, dan display LED di Tangerang Selatan untuk kebutuhan retail, showroom, dan event.',
    description:
      'Jasa pembuatan product glorifier dan display produk custom di Tangerang Selatan. Pilihan tabletop display, product pedestal, acrylic showcase, display LED atau non-LED, dan backlit display sesuai spesifikasi produk serta kebutuhan retail.',
    lead:
      'Product glorifier menempatkan satu produk unggulan sebagai pusat perhatian. CSK mengembangkan display meja, pedestal, showcase, dan display berlampu berdasarkan ukuran produk, identitas brand, serta lokasi penempatannya.',
    intro: [
      'Glorifier dapat dibuat sebagai display meja, podium produk, pedestal, atau showcase dengan elemen akrilik, panel grafis, dan pencahayaan. Bentuk akhirnya mengikuti karakter produk serta cara pelanggan melihatnya di toko atau area promosi.',
      'Sebelum produksi, ukuran dan berat produk, titik penempatan, kebutuhan akses listrik, durasi pemakaian, serta metode pengiriman perlu ditinjau. Integrasi LED, cover, dan konstruksi khusus mengikuti kelayakan teknis dan persetujuan gambar kerja.',
    ],
    visualsTitle: 'Pilihan bentuk product glorifier',
    visualsIntro: 'Empat gambar berikut adalah ilustrasi konsep untuk membantu membayangkan opsi bentuk display. Gambar konsep bukan foto proyek atau bukti bahwa desain tersebut sudah pernah diproduksi CSK. Foto referensi proyek terkait ditampilkan terpisah.',
    visuals: [
      { title: 'Tabletop LED Glorifier', type: 'Ilustrasi konsep', imageSrc: '/assets/product-concepts/tabletop-glorifier-led.svg', alt: 'Ilustrasi konsep tabletop LED glorifier dengan panel belakang dan pencahayaan LED', note: 'Display meja dengan pencahayaan untuk menonjolkan satu produk utama.' },
      { title: 'Acrylic Dome Showcase', type: 'Ilustrasi konsep', imageSrc: '/assets/product-concepts/acrylic-dome-showcase.svg', alt: 'Ilustrasi konsep acrylic dome showcase dengan cover transparan', note: 'Showcase dengan cover transparan untuk melindungi dan menonjolkan produk.' },
      { title: 'Product Pedestal & Riser', type: 'Ilustrasi konsep', imageSrc: '/assets/product-concepts/product-pedestal-riser.svg', alt: 'Ilustrasi konsep product pedestal dan riser bertingkat', note: 'Pedestal dan riser bertingkat untuk mengatur tinggi serta fokus tampilan produk.' },
      { title: 'Multi-tier Backlit Display', type: 'Ilustrasi konsep', imageSrc: '/assets/product-concepts/multi-tier-backlit-display.svg', alt: 'Ilustrasi konsep multi-tier backlit display dengan panel bercahaya', note: 'Display bertingkat dengan panel belakang dan pencahayaan sebagai aksen visual.' },
      { title: 'Light box display', type: 'Dokumentasi proyek terkait', image: 'display-light-box-custom-kredivo', alt: 'Display light box custom Kredivo dari portofolio CSK', note: 'Dokumentasi light box yang pernah dikerjakan CSK; bukan studi kasus glorifier khusus.' },
    ],
    heroAlt: 'Display produk akrilik Systane sebagai contoh pekerjaan product display CSK',
    samplesTitle: 'Contoh display produk terkait',
    sampleNote:
      'Foto berikut adalah dokumentasi light box, floor display, promotional display, dan mini counter yang pernah dikerjakan CSK. Foto-foto ini merupakan contoh pekerjaan display terkait, bukan studi kasus product glorifier khusus.',
    items: {
      title: 'Jenis Glorifier & Product Display',
      groups: [
        { name: 'Product Glorifier & Launch Display', list: ['Product glorifier LED atau non-LED', 'Tabletop glorifier', 'Illuminated product display', 'Backlit display', 'Product launch podium', 'Display multi-sisi'] },
        { name: 'Pedestal & Product Showcase', list: ['Product pedestal / plinth', 'Acrylic product riser', 'Tiered product riser', 'Acrylic dome / cover showcase', 'Mini product showcase cabinet', 'Mannequin & product stage'] },
        { name: 'Countertop Display', list: ['Countertop / tabletop display', 'Display meja kasir', 'Acrylic product stand', 'Display box dan tray produk', 'Product information holder', 'Display kombinasi material'] },
        { name: 'Material & Detail', list: ['Akrilik bening, susu & warna', 'MDF / HMR dan plywood', 'Besi, hollow & metal finishing', 'Panel grafis dan branding', 'LED dan backlit sesuai desain', 'Kombinasi akrilik, kayu, metal & grafis'] },
      ],
    },
    faq: [
      { q: 'Apa itu product glorifier?', a: 'Product glorifier adalah display yang dirancang untuk menonjolkan satu produk atau lini produk unggulan. Bentuknya dapat berupa pedestal, display meja, showcase, atau unit dengan pencahayaan dan panel branding.' },
      { q: 'Apakah glorifier bisa menggunakan LED?', a: 'Bisa dirancang dengan LED atau tanpa pencahayaan. Penempatan lampu, power supply, jalur kabel, ventilasi, dan akses listrik perlu disesuaikan dengan bentuk display serta kondisi lokasi.' },
      { q: 'Apakah display dapat dibuat dari akrilik, kayu, dan metal sekaligus?', a: 'Kombinasi material dapat dipertimbangkan jika mendukung fungsi dan tampilan. Pemilihan material akhir mengikuti ukuran, berat produk, bentang konstruksi, finishing, dan durasi pemakaian.' },
      { q: 'Apa yang perlu disiapkan untuk meminta penawaran?', a: 'Siapkan foto dan dimensi produk, berat produk, ukuran area penempatan, referensi bentuk, jumlah unit, lokasi, kebutuhan LED atau cover, serta target waktu. Artwork atau brand guideline akan membantu proses desain.' },
      { q: 'Apakah CSK menerima pesanan satu unit atau banyak outlet?', a: 'Jumlah dan metode produksi ditinjau berdasarkan desain, material, kebutuhan prototipe, serta biaya setup. Untuk beberapa outlet, packing dan distribusi per lokasi dapat dibahas dalam satu lingkup proyek.' },
    ],
    scope: [
      'Diskusi fungsi display, ukuran dan berat produk, serta titik penempatan.',
      'Pengembangan konsep, gambar kerja, dan sampel/prototipe bila disepakati.',
      'Pemilihan material, finishing, grafis, dan sistem LED bila diperlukan.',
      'Fabrikasi serta pemeriksaan dimensi, stabilitas, finishing, dan fungsi.',
      'Packing, pengiriman, dan instalasi sesuai lokasi serta ruang lingkup penawaran.',
    ],
    areas: [
      { name: 'Jakarta', detail: 'Konsultasi produksi dan kebutuhan display produk untuk toko, showroom, mall, serta area promosi di Jakarta.' },
      { name: 'Tangerang Selatan', detail: 'Workshop CSK berada di Serpong, Tangerang Selatan; pembahasan spesifikasi dan jadwal produksi dilakukan melalui tim CSK.' },
      { name: 'Jabodetabek', detail: 'Pengiriman dan instalasi dapat direncanakan untuk Bogor, Depok, Bekasi, dan Tangerang sesuai lingkup proyek.' },
    ],
    cat: 'POSM & Product Display',
    waMsg: 'Halo CSK, saya ingin konsultasi product glorifier / display produk.\n\nBrand dan jenis produk: \nDimensi serta berat produk: \nJenis display (glorifier / pedestal / tabletop / LED): \nUkuran area penempatan: \nJumlah unit / outlet: \nLokasi pengiriman / instalasi: \nTarget waktu: \nReferensi desain: ',
    images: ['display-light-box-custom-kredivo', 'floor-display-custom-evo-pet-food', 'promotional-display-custom-bioxine', 'mini-counter-booth-custom-beco'],
    cardImageSrc: '/assets/display-akrilik-custom/rak-display-produk-cosmetic-akrilik.webp',
    cardImageAlt: 'Display produk akrilik Systane untuk area retail',
    heroImageSrc: '/assets/display-akrilik-custom/rak-display-produk-cosmetic-akrilik.webp',
    assetImage: '/assets/display-akrilik-custom/rak-display-produk-cosmetic-akrilik.webp',
  },
  {
    slug: 'rak-display-gondola',
    icon: 'rak',
    nav: 'Rak Display & Gondola',
    title: 'Rak Display Custom & Gondola Supermarket',
    metaTitle: 'Jasa Pembuatan Rak Display Custom & Gondola',
    seoTitle: 'Rak Display & Gondola Custom Tangerang | CSK',
    seoDescription: 'Pembuatan rak display custom dan gondola supermarket di Tangerang Selatan. Ukuran, material, finishing, serta rencana pengiriman dan perakitan disesuaikan dengan kebutuhan proyek.',
    description:
      'Produksi rak display custom dan gondola supermarket untuk kebutuhan retail di Jakarta dan Tangerang Selatan. Ukuran, material, finishing, serta rencana pengiriman dan perakitan mengikuti spesifikasi proyek.',
    lead:
      'Kami membuat rak display dan gondola berdasarkan ukuran ruang, jenis produk, serta kebutuhan branding toko atau supermarket.',
    intro: [
      'Pengerjaan mencakup rak toko, gondola supermarket, gondola branding, dan rak khusus produk untuk area retail.',
      'Rak dirakit dan diperiksa di workshop sebelum dikirim. Pengiriman dan perakitan di lokasi dibahas sesuai akses serta ruang lingkup penawaran.',
    ],
    items: {
      title: 'Yang biasa dipesan',
      groups: [
        { name: 'Jenis rak', list: ['Gondola supermarket single & double', 'Gondola branding ber-logo', 'Rak display toko', 'Floor display produk', 'Counter display kasir', 'Endcap ujung lorong'] },
        { name: 'Kelengkapan', list: ['Header logo & panel branding', 'Stiker body rak', 'Backwall pegboard atau polos', 'Ambalan kaca / akrilik / kayu', 'Lampu LED rak', 'Roda atau kaki adjustable'] },
        { name: 'Material', list: ['Besi & hollow finishing powder coating', 'Multipleks HPL', 'Duco', 'Akrilik', 'Kaca temper', 'Karton untuk display musiman'] },
      ],
    },
    faq: [
      { q: 'Berapa harga rak display custom?', a: 'Harga ditentukan ukuran, material, jumlah tingkat, dan finishing. Rak karton promosi jelas berbeda jauh dari gondola besi ber-branding. Kirim ukuran area dan foto lokasi agar spesifikasi serta estimasi biaya dapat kami tinjau.' },
      { q: 'Apakah menerima pesanan satu unit?', a: 'Menerima. Banyak pesanan kami justru satu atau dua unit untuk satu toko. Tidak ada minimum jumlah.' },
      { q: 'Bisa mencontoh rak yang sudah ada?', a: 'Bisa. Kirim fotonya beserta ukuran kasar, kami buatkan gambar kerjanya. Untuk desain milik pihak lain, penyesuaian bentuk kami sarankan agar tidak menyalin persis.' },
      { q: 'Sudah termasuk pemasangan?', a: 'Pengiriman dan perakitan dapat dicantumkan dalam penawaran sesuai lokasi, akses, dan ruang lingkup proyek.' },
    ],
    scope: [
      'Konsultasi kebutuhan display dan ukuran produk yang akan dipajang.',
      'Desain custom atau penyesuaian dari desain brand guideline Anda.',
      'Produksi rangka besi, akrilik, dan finishing di workshop Serpong.',
      'Quality check sebelum kirim — pastikan kokoh dan rapi.',
      'Pengiriman dan instalasi di toko, supermarket, atau gudang Anda.',
    ],
    areas: [
      { name: 'Jakarta', detail: 'Kebutuhan rak display untuk supermarket, minimarket, dan toko retail di Jakarta dapat dikonsultasikan. Pengiriman dan perakitan dibahas sesuai lokasi serta akses.' },
      { name: 'Tangerang Selatan', detail: 'Workshop CSK berada di Serpong. Jadwal pengiriman dan perakitan dibahas setelah lokasi serta kebutuhan proyek dikonfirmasi.' },
      { name: 'Jabodetabek', detail: 'Bogor, Depok, Bekasi, dan Tangerang. Biaya kirim dihitung per proyek sesuai lokasi dan volume.' },
    ],
    proof: {
      stat: 'Dokumentasi Proyek',
      text: 'Produksi rak display custom untuk Potens, Nutricell Pet Care, Bioxsine, Halowell, dan brand FMCG lainnya di Indonesia.',
    },
    cat: 'Retail & Merchandising',
    waMsg: 'Halo CSK, saya ingin minta penawaran rak display / gondola.\n\nProduk yang dipajang: \nUkuran area/rak: \nJumlah unit/outlet: \nLokasi pemasangan: \nTarget waktu: ',
    images: ['gondola-supermarket-custom-potens', 'rak-display-custom-nutricell-pet-care',
      'dress-up-gondola-supermarket-gentle-gen', 'floor-display-custom-kilau-nipis',
      'promotional-display-custom-bioxine', 'promotional-display-custom-bioxine-before', 'promotional-display-custom-bioxine-detail', 'mockup-dummy-custom-bioxine',
      'rak-display-custom-chistotel', 'rak-display-custom-chistotel-detail', 'rak-display-custom-grivy',
      'rak-asongan-custom-garuda', 'rak-mini-display-meja-custom-happy-cat', 'rak-mini-display-custom-well-better-sleep',
      'rak-display-activation-custom-healthcare'],
    assetImage: '/assets/display-akrilik-custom/gondola-supermarket-neon-sign-led.webp',
  },
  {
    slug: 'booth-pameran',
    icon: 'papan',
    nav: 'Booth Pameran & Event',
    title: 'Jasa Pembuatan Booth Pameran & Stand Event',
    metaTitle: 'Jasa Pembuatan Booth Pameran & Stand Event',
    seoTitle: 'Jasa Pembuatan Booth Pameran & Stand Event di Jakarta | CSK',
    seoDescription: 'Jasa pembuatan booth pameran custom untuk JCC, JIExpo, ICE BSD, dan aktivasi mall. Desain, produksi, serta rencana instalasi dan pembongkaran disesuaikan dengan kebutuhan acara dan ketentuan venue.',
    description:
      'Fabrikasi booth pameran custom untuk JCC, JIExpo, ICE BSD, dan aktivasi mall. Lingkup desain, produksi, pemasangan, serta pembongkaran disepakati berdasarkan kebutuhan acara dan ketentuan venue.',
    lead:
      'Kami mengerjakan booth pameran dan stand event custom, dari gambar kerja dan produksi sampai pemasangan serta pembongkaran setelah acara.',
    intro: [
      'Jenis pekerjaan meliputi booth pameran industri, aktivasi brand di atrium mall, dan mini counter untuk kegiatan penjualan langsung.',
      'Kami menyesuaikan gambar kerja dan jadwal produksi dengan ketentuan venue, jadwal loading, serta tanggal acara yang disepakati.',
    ],
    items: {
      title: 'Lingkup pengerjaan',
      groups: [
        { name: 'Jenis booth', list: ['Booth pameran custom', 'Booth aktivasi mall', 'Mini counter penjualan', 'Backdrop & photo booth', 'Panggung kecil & podium', 'Booth modular untuk dipakai ulang'] },
        { name: 'Kelengkapan', list: ['Meja & kabinet display', 'Rak produk dalam booth', 'Instalasi listrik & pencahayaan', 'Branding dinding & lantai', 'Neon box & huruf timbul booth', 'Bracket TV dan dudukan layar'] },
        { name: 'Layanan', list: ['Desain 3D sebelum produksi', 'Produksi di workshop sendiri', 'Loading & instalasi di lokasi sesuai kesepakatan', 'Standby teknisi selama acara bila tercantum dalam penawaran', 'Bongkar setelah acara sesuai ruang lingkup proyek', 'Opsi penyimpanan untuk pemakaian berikutnya bila disepakati'] },
      ],
    },
    faq: [
      { q: 'Berapa lama pengerjaan booth pameran?', a: 'Bergantung ukuran dan tingkat kerumitan. Sebagai gambaran umum, booth berukuran sedang perlu waktu beberapa minggu sejak desain disetujui. Sampaikan tanggal acara sejak percakapan pertama agar kami bisa memastikan sanggup atau tidak.' },
      { q: 'Apakah mengurus izin gedung pameran?', a: 'Pengurusan izin, ketentuan ketinggian, dan jadwal loading umumnya melekat pada penyelenggara atau peserta pameran. Kami siapkan gambar kerja dan data teknis yang dibutuhkan untuk pengajuan tersebut, serta menyesuaikan konstruksi dengan aturan gedungnya.' },
      { q: 'Bisakah booth dipakai lagi di pameran berikutnya?', a: 'Bisa, kalau sejak awal dirancang modular. Sampaikan rencana ini di depan — konstruksi knock down memang sedikit lebih mahal, tapi jauh lebih murah daripada membangun ulang tiap acara.' },
      { q: 'Bagaimana penyesuaian jadwal loading dan instalasi venue?', a: 'Jadwal loading, instalasi, dan pembongkaran mengikuti ketentuan venue serta kesepakatan proyek. Sampaikan panduan teknis venue dan tanggal acara sejak awal agar lingkup dan jadwal dapat ditinjau.' },
    ],
    scope: [
      'Survei lokasi dan diskusi kebutuhan booth bersama tim Anda.',
      'Desain 3D dan gambar kerja lengkap sebelum produksi dimulai.',
      'Produksi di workshop Serpong dengan quality check sebelum kirim.',
      'Loading, instalasi, dan standby teknisi selama acara berlangsung.',
      'Bongkar setelah acara dan opsi penyimpanan untuk pemakaian berikutnya.',
    ],
    areas: [
      { name: 'Jakarta', detail: 'Kebutuhan booth di venue seperti JCC, JIExpo Kemayoran, ICE BSD, dan aktivasi mall di Jakarta dapat dikonsultasikan. Jadwal loading dan instalasi mengikuti ketentuan venue serta kesepakatan proyek.' },
      { name: 'Tangerang Selatan', detail: 'Workshop CSK berada di Serpong. Survei dan pemasangan direncanakan setelah kebutuhan, lokasi, serta jadwal proyek dikonfirmasi.' },
      { name: 'Jabodetabek', detail: 'Bogor, Depok, Bekasi, dan Tangerang. Biaya kirim dihitung per proyek sesuai lokasi dan akses.' },
    ],
    proof: {
      stat: 'Dokumentasi Proyek',
      text: 'Mengerjakan booth pameran untuk Jasa Tirta II, aktivasi mall, dan kampanye brand di atrium mall Jabodetabek.',
    },
    cat: 'Booth & Custom Build',
    waMsg: 'Halo CSK, saya ingin minta penawaran booth pameran.\n\nJenis booth/kebutuhan: \nUkuran (jika sudah ada): \nLokasi/venue: \nTanggal acara: \n\nSaya ingin konsultasi dan mendapatkan estimasi.',
    images: ['booth-512-slow-move-bazaar', 'slow-move-bazaar-booth-detail',
      'slow-move-bazaar-event-activity', 'slow-move-bazaar-installation',
      'slow-move-bazaar-setup', 'slow-move-bazaar-signage',
      'booth-pameran-custom-jakarta-jasa-tirta', 'booth-pameran-custom-perfetto-jakarta',
      'booth-pameran-custom-sosrait', 'booth-aktivasi-mall-tema-golden-farm-jakarta',
      'gate-entrance-custom-le-minerale'],
    assetImage: '/assets/booth-exhibition/0452bbb6-c756-4e37-9c10-91a6274065b0.webp',
  },
  {
    slug: 'neon-box-signage',
    icon: 'neon',
    nav: 'Neon Box & Signage',
    title: 'Jasa Pembuatan Neon Box, Huruf Timbul & Papan Nama',
    metaTitle: 'Jasa Neon Box, Signage & Digital Printing | CSK',
    seoTitle: 'Jasa Neon Box, Huruf Timbul & Signage di Jakarta | CSK',
    seoDescription: 'Produksi neon box, huruf timbul LED, dan papan nama di Jakarta & Tangerang. Material, kelistrikan, dan instalasi oleh tim CSK.',
    description:
      'Produksi signage, neon box, digital printing, dan large-format graphics di Tangerang Selatan: huruf timbul, light box, stiker, banner, serta grafis window, wall, dan floor. Material, finishing, dan pemasangan disesuaikan dengan media serta kondisi lokasi.',
    lead:
      'Kami mengerjakan neon box, huruf timbul, papan nama, serta grafis cetak skala besar untuk toko, kantor, retail, dan event—mulai dari stiker, banner, backlit graphic, sampai aplikasi pada kaca, dinding, dan lantai.',
    intro: [
      'Kami mengukur bidang dan kondisi lokasi sebelum menentukan ukuran, material, rangka, serta sistem pencahayaan yang diperlukan.',
      'Produksi dilakukan di workshop, kemudian dikirim dan dipasang oleh tim sesuai akses lokasi dan jadwal pekerjaan.',
    ],
    items: {
      title: 'Jenis signage',
      groups: [
        { name: 'Bercahaya', list: ['Neon box akrilik', 'Neon box kain frontlite', 'Huruf timbul LED front lit', 'Huruf timbul back lit (halo)', 'Neon flex custom', 'Light box menu & panel'] },
        { name: 'Tanpa cahaya', list: ['Huruf timbul akrilik / stainless', 'Papan nama toko & kantor', 'Signage arah dan penanda ruang', 'Plang berdiri & totem', 'Stiker kaca & branding etalase', 'Papan nama akrilik meja'] },
        { name: 'Digital Printing & Large-Format Graphics', list: ['Stiker dan vinyl printing', 'Banner & poster', 'Backlit film / Duratrans', 'Window graphics / etalase', 'Wall graphics / wall wrap', 'Floor graphics / floor decal', 'Panel branding & event backdrop', 'Cutting sticker / contour cut'] },
        { name: 'Material', list: ['Akrilik susu & bening', 'Stainless hairline & mirror', 'Galvanil finishing duco', 'Modul LED bergaransi', 'Rangka hollow galvanis', 'Frontlite untuk bidang lebar'] },
      ],
    },
    faq: [
      { q: 'Berapa harga neon box?', a: 'Harga dihitung per meter persegi bidang tampak, ditambah rangka, jenis modul LED, dan tingkat kesulitan pemasangan. Kirim ukuran bidang serta foto tampak depan bangunan, kami hitung estimasinya.' },
      { q: 'Berapa lama neon box bertahan?', a: 'Rangka dan panel dapat bertahan bertahun-tahun bila materialnya sesuai lokasi. Yang lebih dulu menua adalah komponen elektriknya — modul LED dan power supply — dan itu memang bagian yang dirancang untuk bisa diganti.' },
      { q: 'Apakah bisa memperbaiki neon box yang sudah ada?', a: 'Bisa, sepanjang rangkanya masih layak. Perbaikan umum berupa penggantian modul LED yang mati, power supply, atau panel akrilik yang menguning.' },
      { q: 'Apakah mengurus izin pemasangan reklame?', a: 'Papan nama yang menempel di bangunan usaha sendiri umumnya berbeda perlakuan dengan reklame komersial di ruang publik. Kami siapkan gambar teknis untuk keperluan pengajuan, sedangkan perizinannya diurus oleh pemilik usaha sesuai ketentuan daerah setempat.' },
      { q: 'Apakah menerima digital printing saja tanpa pemasangan signage?', a: 'Kebutuhan cetak stiker, vinyl, banner, poster, dan grafis bidang besar dapat dibahas terpisah. Penawaran mengikuti jenis media, ukuran, jumlah, finishing, file artwork, serta kebutuhan aplikasi di lokasi.' },
    ],
    scope: [
      'Survei lokasi dan ukur area pemasangan signage.',
      'Desain menyesuaikan brand guideline atau buat dari nol.',
      'Produksi huruf timbul, neon box LED, atau signage sesuai jenis.',
      'Cetak large-format graphics, finishing, dan aplikasi pada media atau lokasi sesuai brief.',
      'Quality check sebelum kirim — pastikan cahaya merata, huruf rapi.',
      'Instalasi di lokasi, termasuk kabel dan kelistrikan, sesuai spesifikasi serta ruang lingkup penawaran.',
    ],
    areas: [
      { name: 'Jakarta', detail: 'Instalasi neon box dan signage di toko, cafe, resto, dan kantor wilayah Jakarta.' },
      { name: 'Tangerang Selatan', detail: 'Workshop CSK berada di Serpong. Pengukuran dan pemasangan dibahas sesuai kondisi lokasi serta jadwal proyek.' },
      { name: 'Jabodetabek', detail: 'Bogor, Depok, Bekasi, Tangerang. Biaya kirim dan instalasi dihitung per proyek.' },
    ],
    proof: {
      stat: 'Dokumentasi Proyek',
      text: 'Dokumentasi pekerjaan neon box dan signage untuk J&T Cargo, Gorisa, Zakku, Sarwaga Yoga, dan bisnis lainnya di Jabodetabek.',
    },
    cat: 'Signage & Branding',
    waMsg: 'Halo CSK, saya ingin minta penawaran neon box / signage.\n\nJenis signage: \nUkuran bidang: \nJumlah unit: \nLokasi dan tinggi pemasangan: \nKebutuhan lampu: \nTarget waktu: ',
    images: ['neon-box-custom-jnt-cargo-tangerang', 'huruf-timbul-akrilik-gorisa', 'papan-nama-custom-sarwaga-yoga',
      'neon-box-bulat-custom-jnt-sarwaga-yoga', 'neon-box-custom-relis',
      'huruf-timbul-custom-kavo-house-instalasi', 'huruf-timbul-custom-kavo-house-terpasang'],
    assetImage: '/assets/neon-box/neon-box-custom-relis-studio.webp',
  },
  {
    slug: 'visual-merchandising',
    icon: 'konsultasi',
    nav: 'Visual Merchandising',
    title: 'Visual Merchandising & In-Store Branding',
    metaTitle: 'Jasa Visual Merchandising & In-Store Branding',
    seoTitle: 'Visual Merchandising Jakarta | In-Store Branding | CSK',
    seoDescription: 'Fit out dan branding retail di Jabodetabek: penataan display, window display, store build-up, dan penyeragaman tampilan outlet oleh tim CSK.',
    description:
      'Fit out contractor Jakarta untuk visual merchandising dan in-store branding: penataan display, window display, store build-up, dan branding outlet retail di Jabodetabek.',
    lead:
      'Kami menata dan memproduksi elemen visual untuk area retail, termasuk display produk, window display, store build-up, dan branding outlet.',
    intro: [
      'Lingkupnya dapat mencakup survei, konsep, gambar kerja, produksi rak atau panel di workshop, dan instalasi di lokasi.',
      'Pekerjaan ini sesuai untuk pembukaan outlet, penyegaran area toko, penyeragaman tampilan cabang, dan kampanye musiman.',
    ],
    items: {
      title: 'Lingkup pekerjaan',
      groups: [
        { name: 'Penataan', list: ['Perencanaan alur pengunjung', 'Tata letak rak dan zona produk', 'Window display etalase', 'Penataan area kasir', 'Focal point produk unggulan', 'Panduan display antar cabang'] },
        { name: 'Store build-up', list: ['Branding dinding & partisi', 'Panel dan backdrop area promo', 'Meja dan kabinet display', 'Signage dalam toko', 'Dekorasi musiman', 'Penyeragaman tampilan cabang'] },
        { name: 'Cara kerja', list: ['Survei lokasi', 'Konsep dan gambar kerja', 'Produksi di workshop', 'Instalasi di lokasi', 'Koordinasi jadwal pengerjaan sesuai jam operasional lokasi', 'Perawatan dan penggantian berkala bila disepakati'] },
      ],
    },
    faq: [
      { q: 'Apakah menerima pekerjaan penataan saja tanpa produksi?', a: 'Bisa, tetapi kekuatan kami memang pada rangkaian penuh: konsep, produksi, sampai pemasangan. Bila Anda hanya membutuhkan penataan barang di rak yang sudah ada, sampaikan agar ruang lingkupnya kami sesuaikan sejak penawaran.' },
      { q: 'Apakah bisa mengerjakan banyak cabang sekaligus?', a: 'Bisa. Untuk pekerjaan antar cabang, kami buat satu acuan display lalu produksi dilakukan dalam batch supaya tampilannya seragam. Jadwal pemasangan disusun per lokasi.' },
      { q: 'Apakah toko harus tutup selama pengerjaan?', a: 'Jadwal pemasangan dibahas berdasarkan jam operasional lokasi, akses, serta ketentuan pengelola. Sampaikan informasi tersebut saat konsultasi agar dapat dimasukkan ke rencana pekerjaan.' },
      { q: 'Berapa lama satu toko dikerjakan?', a: 'Bergantung luas dan lingkupnya. Penyegaran satu area promo bisa selesai dalam hitungan hari, sedangkan build-up outlet baru menyeluruh perlu beberapa minggu termasuk produksi.' },
    ],
    scope: [
      'Audit visual toko atau area retail bersama tim Anda.',
      'Konsep display dan layout sesuai brand guideline.',
      'Produksi rak, display, signage, dan material visual.',
      'Instalasi di toko atau lokasi retail.',
      'Evaluasi hasil dan opsi perawatan berkala.',
    ],
    areas: [
      { name: 'Jakarta', detail: 'Visual merchandising untuk toko, mall, dan brand retail di seluruh Jakarta.' },
      { name: 'Tangerang Selatan', detail: 'Workshop CSK berada di Serpong. Kebutuhan instalasi dan perawatan dibahas sesuai kondisi lokasi serta ruang lingkup proyek.' },
      { name: 'Jabodetabek', detail: 'Bogor, Depok, Bekasi, Tangerang. Biaya kirim dan instalasi per proyek.' },
    ],
    proof: {
      stat: 'Dokumentasi Proyek',
      text: 'Visual merchandising untuk brand FMCG, kosmetik, dan retail di Jabodetabek. Klien kami termasuk Nutricell, Beco, dan lainnya.',
    },
    cat: 'Visual Merchandising',
    waMsg: 'Halo CSK, saya ingin konsultasi visual merchandising dan branding toko.\n\nBrand/toko: \nJenis kebutuhan: \nLokasi outlet: \nTarget pemasangan: ',
    images: ['dress-up-gondola-supermarket-gentle-gen', 'floor-display-custom-kilau-nipis'],
    assetImage: '/assets/branding-store/20bd3285-1272-4623-b861-3504face4dcd.webp',
  },
  {
    slug: 'peralatan-event',
    icon: 'papan',
    nav: 'Peralatan Event & Pameran',
    title: 'Jual Peralatan Event & Pameran Custom',
    metaTitle: 'Jual Peralatan Event Custom | Tenda, Meja, Kursi & Stand Booth',
    seoTitle: 'Jual Peralatan Event & Stand Booth Custom | CSK',
    seoDescription: 'Penjualan stand booth, tenda event, meja, kursi, dan backdrop custom untuk bazar, pameran, dan aktivasi brand di Jabodetabek oleh CSK.',
    description:
      'Penjualan peralatan event dan pameran: stand booth, tenda, meja, kursi, backdrop, serta mini counter. Pemesanan custom untuk kebutuhan bazar dan perusahaan di Jabodetabek.',
    lead:
      'Kami menyediakan peralatan event untuk dibeli, meliputi stand booth, tenda, meja, kursi, backdrop, dan mini counter sesuai kebutuhan acara atau promosi.',
    intro: [
      'CSK melayani penjualan dan pemesanan peralatan event untuk brand, penyelenggara acara, perusahaan, dan komunitas. Barang yang dipesan menjadi milik pelanggan setelah transaksi selesai.',
      'Kebutuhan ukuran, jumlah, material, warna, dan branding dapat dibahas sebelum penawaran. Pengiriman dan pemasangan dapat direncanakan sesuai jenis produk serta lokasi proyek.',
    ],
    items: {
      title: 'Pilihan peralatan event yang dapat dipesan',
      groups: [
        { name: 'Produk', list: ['Stand booth dan mini counter', 'Tenda event', 'Meja event', 'Kursi event', 'Backdrop dan perlengkapan display'] },
        { name: 'Penyesuaian', list: ['Ukuran dan kuantitas sesuai kebutuhan', 'Pilihan material dan finishing', 'Warna dan identitas brand', 'Konstruksi custom sesuai spesifikasi'] },
        { name: 'Kebutuhan acara', list: ['Bazar dan pameran', 'Aktivasi brand', 'Acara perusahaan', 'Kegiatan sekolah dan komunitas', 'Pembukaan toko'] },
      ],
    },
    faq: [
      { q: 'Apakah peralatan event ini dijual atau disewakan?', a: 'CSK hanya menjual peralatan event. Barang yang dipesan adalah untuk pembelian, bukan penyewaan.' },
      { q: 'Apakah ukuran dan desain bisa dibuat custom?', a: 'Bisa disesuaikan menurut jenis peralatan, material, jumlah, dan kebutuhan branding. Kirim referensi atau spesifikasi untuk kami tinjau.' },
      { q: 'Bagaimana cara mendapatkan harga?', a: 'Sampaikan jenis barang, ukuran, jumlah, lokasi, dan target waktu. Kami menyiapkan estimasi atau penawaran sesuai spesifikasi yang disepakati.' },
      { q: 'Apakah bisa dikirim dan dipasang di lokasi acara?', a: 'Pengiriman dan pemasangan dapat dibahas sesuai jenis barang serta lokasi. Cakupan dan biayanya akan dicantumkan pada penawaran.' },
    ],
    scope: [
      'Konsultasi jenis dan jumlah peralatan event yang diperlukan.',
      'Penentuan ukuran, material, desain, dan branding sesuai kebutuhan.',
      'Pengadaan atau produksi barang berdasarkan spesifikasi yang disetujui.',
      'Pemeriksaan hasil dan persiapan serah terima.',
      'Pengiriman dan pemasangan jika tercantum dalam penawaran.',
    ],
    areas: [
      { name: 'Jakarta', detail: 'Pemesanan peralatan event untuk kegiatan perusahaan, bazar, dan pameran di Jakarta.' },
      { name: 'Tangerang Selatan', detail: 'Konsultasi dan pemesanan melalui workshop CSK di Serpong, Tangerang Selatan.' },
      { name: 'Jabodetabek', detail: 'Melayani kebutuhan di Bogor, Depok, Bekasi, dan Tangerang. Pengiriman dihitung berdasarkan lokasi dan pesanan.' },
    ],
    proof: {
      stat: 'Dokumentasi Proyek',
      text: 'CSK menangani kebutuhan produksi dan perlengkapan event untuk brand, perusahaan, serta kegiatan promosi di Jabodetabek.',
    },
    cat: 'Event & Support',
    waMsg: 'Halo CSK, saya ingin membeli peralatan event.\n\nJenis barang: \nUkuran/spesifikasi: \nJumlah: \nLokasi pengiriman: \nTarget selesai: ',
    images: ['mini-counter-booth-custom-beco'],
    assetImage: '/assets/tenda-event/a46ab99c-e267-48f4-be63-d2afa860ab72.webp',
  },
];
