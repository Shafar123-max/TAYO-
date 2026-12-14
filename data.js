/* ===========================================================
   TAYO – Basis pengetahuan (edit file ini untuk menambah isi)
   Foto tempat: letakkan di assets/places/<id>.jpg
   =========================================================== */

window.TAYO_CONTACT = {
  wa: "6283861719422",
  waLabel: "+62 838-6171-9422",
  ig: "https://www.instagram.com/frshaf_/",
  igLabel: "@frshaf_"
};

window.PLACES = [
  {
    id: "malioboro",
    name: "Kawasan Wisata Malioboro",
    tag: "Belanja & Jalan Kota",
    address: "Jl. Malioboro, Sosromenduran, Gedong Tengen, Kota Yogyakarta",
    aliases: ["malioboro", "maliboro"],
     image : "./assets/places/malioboro.jpg",
    desc: "Malioboro adalah jalan paling ikonik di Yogyakarta. Jalur ini berada di sumbu lurus antara Tugu Yogyakarta dan Keraton, dan menjadi pusat belanja, kuliner, dan jalan-jalan santai wisatawan.",
    highlights: [
      "Belanja batik, kaos, blangkon, dan aneka suvenir khas Yogyakarta",
      "Pedestrian yang lebar dengan bangku dan spot foto",
      "Transportasi tradisional seperti becak dan andong",
      "Angkringan, lesehan, dan kedai kuliner malam hari"
    ],
    tips: "Datang sore sampai malam agar lebih sejuk dan suasananya hidup. Bandingkan harga sebelum membeli dan tawar dengan sopan di pedagang kaki lima.",
    nearby: ["nol", "vredeburg", "keraton"]
  },
  {
    id: "nol",
    name: "Titik Nol Kilometer Yogyakarta",
    tag: "Landmark Kota",
    address: "Jl. Pangurakan No. 1, Ngupasan, Gondomanan, Kota Yogyakarta",
    aliases: ["titik nol", "nol km", "nol kilometer", "0 km", "titik 0"],
     image: ".assets/places/titik nol.jpg",
    desc: "Titik Nol Kilometer berada di persimpangan ujung selatan Malioboro. Di sekitarnya berdiri bangunan bersejarah seperti Benteng Vredeburg, Gedung Agung, Kantor Pos Besar, dan Bank Indonesia, sehingga area ini menjadi pusat kegiatan kota.",
    highlights: [
      "Dikelilingi bangunan kolonial yang ikonik",
      "Ruang publik yang sering dipakai untuk pentas seni dan musik jalanan",
      "Titik awal berjalan kaki ke Malioboro, Keraton, dan Taman Pintar",
      "Suasana malam dengan lampu kota yang ramai"
    ],
    tips: "Sore hingga malam adalah waktu terbaik untuk berfoto. Karena berada di persimpangan ramai, perhatikan lalu lintas saat menyeberang.",
    nearby: ["vredeburg", "tamanpintar", "malioboro"]
  },
  {
    id: "tamansari",
    name: "Kampung Wisata Taman Sari",
    tag: "Sejarah & Budaya",
    address: "Patehan, Kraton, Kota Yogyakarta",
    aliases: ["taman sari", "tamansari", "water castle", "sumur gumuling", "pasiraman"],
     image: ".assets/places/taman sari.jpg",
    desc: "Taman Sari adalah bekas taman dan tempat peristirahatan keluarga Keraton yang dibangun pada masa Sultan Hamengkubuwono I pada abad ke-18. Kompleksnya mencakup kolam pemandian, lorong, dan bangunan bertingkat, dan kini dikelilingi permukiman warga yang menjadi kampung wisata.",
    highlights: [
      "Kolam pemandian (Umbul Binangun) dengan arsitektur klasik",
      "Sumur Gumuling, bangunan melingkar dengan tangga yang terkenal",
      "Lorong-lorong kampung dengan mural dan kerajinan batik",
      "Pemandu lokal dari warga kampung"
    ],
    tips: "Datang pagi hari agar tidak panas dan tidak terlalu ramai. Pakai alas kaki yang nyaman karena banyak berjalan dan menaiki tangga.",
    nearby: ["keraton", "alkid", "vredeburg"]
  },
  {
    id: "keraton",
    name: "Keraton Ngayogyakarta Hadiningrat",
    tag: "Istana & Budaya",
    address: "Jl. Rotowijayan Blok No. 1, Panembahan, Kraton, Kota Yogyakarta",
    aliases: ["keraton", "kraton", "istana yogyakarta", "ngayogyakarta hadiningrat"],
    desc: "Keraton Ngayogyakarta Hadiningrat adalah istana Sultan Yogyakarta yang berdiri setelah Perjanjian Giyanti pada 1755. Keraton masih menjadi pusat pemerintahan adat dan budaya Jawa, sekaligus tempat tinggal Sultan.",
    highlights: [
      "Bangsal dan pendopo dengan arsitektur Jawa yang khas",
      "Museum yang menyimpan pusaka, kereta, dan benda bersejarah kerajaan",
      "Pertunjukan budaya seperti gamelan, tari, dan wayang pada jadwal tertentu",
      "Abdi dalem berpakaian tradisional yang siap menjelaskan sejarah"
    ],
    tips: "Gunakan pakaian sopan. Jam buka dan jadwal pertunjukan bisa berubah dan ada hari tutup untuk upacara adat, jadi cek informasi resmi sebelum datang.",
    nearby: ["tamansari", "alkid", "malioboro"]
  },
  {
    id: "vredeburg",
    name: "Museum Benteng Vredeburg",
    tag: "Museum & Sejarah",
    address: "Jl. Margo Mulyo No. 6, Ngupasan, Gondomanan, Kota Yogyakarta",
    aliases: ["vredeburg", "benteng vredeburg", "benteng"],
    desc: "Benteng Vredeburg adalah benteng peninggalan Belanda yang dibangun pada abad ke-18 di dekat Keraton. Kini bangunannya dipakai sebagai museum yang menampilkan perjalanan sejarah perjuangan bangsa Indonesia lewat diorama dan koleksi.",
    highlights: [
      "Diorama peristiwa sejarah perjuangan kemerdekaan",
      "Bangunan benteng dengan halaman dalam yang luas",
      "Lokasinya persis di ujung Malioboro dan dekat Titik Nol",
      "Sering menjadi tempat pameran dan acara komunitas"
    ],
    tips: "Cocok dijadikan tempat singgah teduh di sela berjalan kaki di Malioboro. Sediakan waktu sekitar satu sampai dua jam.",
    nearby: ["nol", "tamanpintar", "malioboro"]
  },
  {
    id: "tamanpintar",
    name: "Taman Pintar Yogyakarta",
    tag: "Edukasi & Keluarga",
    address: "Jl. Panembahan Senopati No. 1-3, Ngupasan, Gondomanan, Kota Yogyakarta",
    aliases: ["taman pintar", "tamanpintar"],
    desc: "Taman Pintar adalah wahana wisata edukasi sains yang cocok untuk anak-anak dan keluarga. Pengunjung belajar lewat alat peraga interaktif, bukan sekadar membaca.",
    highlights: [
      "Gedung dengan alat peraga fisika dan sains yang bisa dicoba langsung",
      "Area bermain dan edukasi untuk anak usia dini",
      "Planetarium dan pertunjukan edukatif pada waktu tertentu",
      "Berlokasi dekat Benteng Vredeburg dan Titik Nol"
    ],
    tips: "Akhir pekan dan musim liburan sangat ramai. Datang saat jam buka untuk menghindari antrean wahana.",
    nearby: ["vredeburg", "nol", "malioboro"]
  },
  {
    id: "gembiraloka",
    name: "Gembira Loka Zoo",
    tag: "Kebun Binatang",
    address: "Jl. Kebun Raya No. 2, Rejowinangun, Kotagede, Kota Yogyakarta",
    aliases: ["gembira loka", "gembiraloka", "kebun binatang", "zoo", "gl zoo"],
    desc: "Gembira Loka Zoo adalah kebun binatang di tengah kota Yogyakarta yang menampung beragam satwa dari berbagai wilayah. Suasananya rindang dan cocok untuk wisata keluarga.",
    highlights: [
      "Koleksi satwa mamalia, burung, dan reptil",
      "Area taman yang luas dan teduh untuk berjalan santai",
      "Wahana dan atraksi edukasi untuk anak-anak",
      "Fasilitas keluarga seperti tempat makan dan musala"
    ],
    tips: "Datang pagi saat satwa lebih aktif dan cuaca belum terlalu panas. Bawa topi, air minum, dan sepatu yang nyaman.",
    nearby: ["alkid", "keraton"]
  },
  {
    id: "alkid",
    name: "Alun-Alun Kidul Yogyakarta",
    tag: "Ruang Publik & Kuliner",
    address: "Patehan, Kraton, Kota Yogyakarta",
    aliases: ["alun-alun kidul", "alun alun kidul", "alkid", "masangin", "alun2 kidul"],
    desc: "Alun-Alun Kidul adalah lapangan di sisi selatan Keraton yang ramai pada malam hari. Tempat ini terkenal dengan tradisi masangin dan wahana sepeda hias berlampu.",
    highlights: [
      "Masangin: berjalan dengan mata tertutup melewati dua pohon beringin kembar",
      "Sewa sepeda hias atau becak lampu berkeliling lapangan",
      "Wedang ronde, jagung bakar, dan jajanan kaki lima",
      "Suasana santai untuk berkumpul bersama teman dan keluarga"
    ],
    tips: "Waktu terbaik adalah selepas magrib hingga malam. Tanyakan tarif sewa sepeda sebelum mulai dan jaga barang bawaan.",
    nearby: ["keraton", "tamansari"]
  },
  {
    id: "breksi",
    name: "Tebing Breksi",
    tag: "Alam & Foto",
    address: "Jl. Desa Lengkong, Gn. Sari, Sambirejo, Prambanan, Kabupaten Sleman",
    aliases: ["breksi", "tebing breksi", "tebing"],
    desc: "Tebing Breksi adalah bekas tambang batu kapur yang disulap menjadi destinasi wisata. Dinding tebingnya dipahat dengan relief dan ornamen sehingga tampak seperti karya seni raksasa, dengan pemandangan luas ke arah Prambanan.",
    highlights: [
      "Dinding tebing berukir dengan ornamen bernuansa Jawa",
      "Amfiteater untuk pertunjukan seni",
      "Pemandangan matahari terbenam yang populer",
      "Dekat dengan Candi Prambanan"
    ],
    tips: "Datang sekitar sore untuk menikmati senja. Jalur menuju tebing cukup menanjak, jadi pakai alas kaki yang nyaman.",
    nearby: []
  },
  {
    id: "parangtritis",
    name: "Pantai Parangtritis",
    tag: "Pantai",
    address: "Jl. Pantai Parangkusumo, Pantai, Parangtritis, Kretek, Kabupaten Bantul",
    aliases: ["parangtritis", "parang tritis", "parangkusumo", "pantai parangtritis", "pantai"],
    desc: "Parangtritis adalah pantai selatan Yogyakarta yang paling terkenal. Pantainya luas, berpasir gelap, dan berdekatan dengan kawasan gumuk pasir. Pantai ini juga lekat dengan cerita rakyat tentang Nyi Roro Kidul dan tradisi Labuhan.",
    highlights: [
      "Hamparan pantai luas dengan ombak besar",
      "Kawasan gumuk pasir yang unik di dekatnya",
      "Matahari terbenam yang indah",
      "Naik delman atau ATV menyusuri pantai"
    ],
    tips: "Ombak dan arus pantai selatan kuat. Jangan berenang terlalu jauh dan ikuti arahan petugas serta tanda larangan, terutama saat air pasang.",
    nearby: ["alkid"]
  }
];

/* ---------- Topik umum ---------- */
window.TOPICS = [
  {
    id: "profil",
    keywords: ["profil", "tentang yogyakarta", "apa itu yogyakarta", "diy", "daerah istimewa", "kabupaten", "ibu kota", "ibukota", "gubernur", "sultan hamengkubuwono", "sultan hb"],
    html: `
      <p><strong>Daerah Istimewa Yogyakarta (DIY)</strong> adalah provinsi di bagian selatan Pulau Jawa. Ibu kotanya adalah Kota Yogyakarta. Statusnya sebagai daerah istimewa berkaitan dengan peran sejarah Keraton Yogyakarta dan Kadipaten Pakualaman dalam kemerdekaan Indonesia, dan Sultan Hamengkubuwono X menjabat sebagai Gubernur.</p>
      <h4>Pembagian wilayah</h4>
      <ul>
        <li>Kota Yogyakarta</li>
        <li>Kabupaten Sleman (Prambanan, Merapi, Tebing Breksi)</li>
        <li>Kabupaten Bantul (Parangtritis, Kotagede, Imogiri)</li>
        <li>Kabupaten Kulon Progo (Bandara YIA, Waduk Sermo)</li>
        <li>Kabupaten Gunungkidul (pantai dan gua karst)</li>
      </ul>
      <p>Yogyakarta dikenal sebagai Kota Pelajar, Kota Budaya, dan Kota Wisata.</p>`,
    chips: ["Sejarah Yogyakarta", "Budaya dan tradisi Yogyakarta", "Tempat wisata terkenal di Yogyakarta"]
  },
  {
    id: "sejarah",
    keywords: ["sejarah yogyakarta", "sejarah", "giyanti", "kesultanan", "pakualaman", "kemerdekaan", "ibu kota republik", "ibukota republik"],
    html: `
      <p>Kesultanan Yogyakarta lahir dari <strong>Perjanjian Giyanti (1755)</strong>, yang membagi Kerajaan Mataram. Pangeran Mangkubumi bertakhta sebagai Sultan Hamengkubuwono I dan mendirikan Keraton Yogyakarta.</p>
      <h4>Beberapa tonggak penting</h4>
      <ul>
        <li><strong>1755:</strong> Berdirinya Kesultanan Ngayogyakarta Hadiningrat.</li>
        <li><strong>1945:</strong> Sultan Hamengkubuwono IX dan Paku Alam VIII menyatakan bergabung dengan Republik Indonesia.</li>
        <li><strong>1946 sampai 1949:</strong> Yogyakarta menjadi ibu kota Republik Indonesia pada masa revolusi.</li>
        <li><strong>1949:</strong> Peristiwa Serangan Umum 1 Maret menunjukkan bahwa Republik Indonesia masih berdiri.</li>
      </ul>
      <p>Warisan sejarah ini bisa dilihat langsung di Keraton, Benteng Vredeburg, dan banyak museum di kota.</p>`,
    chips: ["Keraton Ngayogyakarta", "Museum Benteng Vredeburg", "Sejarah Tugu Yogyakarta"]
  },
  {
    id: "tugu",
    keywords: ["tugu", "sejarah tugu", "golong gilig", "sumbu filosofis", "garis imajiner", "sumbu imajiner", "unesco", "tugu jogja"],
    html: `
      <p><strong>Tugu Yogyakarta</strong> adalah penanda kota yang berdiri di perempatan Jalan Mangkubumi, Jalan Sudirman, dan Jalan A.M. Sangaji. Tugu ini dibangun pada masa Sultan Hamengkubuwono I dengan nama <em>Tugu Golong Gilig</em>, berbentuk tiang silinder dengan bola di puncaknya sebagai lambang persatuan antara raja dan rakyat.</p>
      <p>Tugu yang lama roboh akibat gempa pada 1867. Pemerintah kolonial membangunnya kembali pada 1889 dengan bentuk seperti yang kita lihat sekarang, yaitu bentuk runcing dengan tinggi lebih rendah dari aslinya.</p>
      <h4>Sumbu filosofis</h4>
      <p>Tugu berada dalam satu garis lurus dengan Keraton dan Panggung Krapyak. Garis ini disebut <strong>Sumbu Filosofis</strong>, yang menggambarkan perjalanan hidup manusia dan hubungan antara manusia, alam, dan Sang Pencipta. Kawasan ini ditetapkan UNESCO sebagai Warisan Dunia pada 2023.</p>
      <p>Tugu ramai dikunjungi untuk berfoto, terutama pada malam hari ketika diterangi lampu.</p>`,
    chips: ["Kawasan Wisata Malioboro", "Keraton Ngayogyakarta", "Sejarah Yogyakarta"]
  },
  {
    id: "budaya",
    keywords: ["budaya", "tradisi", "adat", "batik", "gamelan", "wayang", "sekaten", "grebeg", "labuhan", "tari", "bahasa jawa", "kesenian", "upacara", "jamasan", "ngayogyakarta"],
    html: `
      <p>Yogyakarta adalah salah satu pusat budaya Jawa yang masih hidup. Tradisi keraton berjalan berdampingan dengan seni rakyat dan kehidupan sehari-hari.</p>
      <h4>Yang khas dari budaya Yogyakarta</h4>
      <ul>
        <li><strong>Batik:</strong> motif klasik seperti parang dan kawung punya makna dan aturan pemakaian. Belajar membatik bisa dicoba di kampung batik.</li>
        <li><strong>Gamelan dan wayang:</strong> pertunjukan wayang kulit dan gamelan sering digelar di keraton dan sanggar.</li>
        <li><strong>Sekaten:</strong> perayaan menyambut Maulid Nabi yang disertai pasar malam dan tradisi gamelan.</li>
        <li><strong>Grebeg:</strong> arak-arakan gunungan hasil bumi dari keraton yang dibagikan kepada masyarakat.</li>
        <li><strong>Labuhan:</strong> upacara persembahan keraton, salah satunya di Pantai Parangkusumo.</li>
        <li><strong>Bahasa Jawa:</strong> memiliki tingkatan tutur yang menunjukkan rasa hormat.</li>
      </ul>`,
    chips: ["Keraton Ngayogyakarta", "Kampung Wisata Taman Sari", "Kuliner khas Yogyakarta"]
  },
  {
    id: "kuliner",
    keywords: ["kuliner", "makanan", "makan", "oleh-oleh", "oleh oleh", "gudeg", "bakpia", "sate klathak", "angkringan", "kopi joss", "wedang", "geplak", "yangko", "minuman", "jajanan", "nasi kucing", "bakmi jawa", "mie jawa"],
    html: `
      <p>Yogyakarta terkenal dengan cita rasa manis dan harga yang ramah di kantong.</p>
      <h4>Makanan</h4>
      <ul>
        <li><strong>Gudeg:</strong> nangka muda yang dimasak lama dengan santan dan gula jawa, disajikan dengan telur, ayam, dan sambal krecek.</li>
        <li><strong>Sate klathak:</strong> sate kambing dengan tusuk jeruji besi dan bumbu garam sederhana.</li>
        <li><strong>Bakmi Jawa:</strong> mi yang dimasak dengan arang dan bumbu gurih.</li>
        <li><strong>Angkringan:</strong> nasi kucing, gorengan, dan sate-satean yang dinikmati lesehan.</li>
      </ul>
      <h4>Minuman dan camilan</h4>
      <ul>
        <li><strong>Kopi joss:</strong> kopi yang dicelupi arang membara.</li>
        <li><strong>Wedang ronde:</strong> minuman jahe hangat dengan bola ketan isi kacang.</li>
        <li><strong>Bakpia, geplak, dan yangko:</strong> cocok untuk oleh-oleh.</li>
      </ul>
      <p>Kawasan Malioboro dan Alun-Alun Kidul adalah tempat yang mudah untuk mencoba banyak jajanan sekaligus.</p>`,
    chips: ["Kawasan Wisata Malioboro", "Alun-Alun Kidul", "Tempat wisata terkenal di Yogyakarta"]
  },
  {
    id: "transport",
    keywords: ["transportasi", "naik apa", "bandara", "stasiun", "kereta", "trans jogja", "transjogja", "bus", "becak", "andong", "ojek", "sewa motor", "sewa mobil", "angkutan", "cara ke", "yia", "adisucipto", "jarak"],
    html: `
      <h4>Menuju Yogyakarta</h4>
      <ul>
        <li><strong>Kereta api:</strong> Stasiun Yogyakarta (Tugu) dan Stasiun Lempuyangan melayani banyak rute dari berbagai kota di Jawa. Stasiun Tugu hanya sekitar 1 km dari Malioboro.</li>
        <li><strong>Pesawat:</strong> Yogyakarta International Airport (YIA) di Kulon Progo adalah bandara utama saat ini. Dari bandara tersedia kereta bandara dan bus menuju kota.</li>
      </ul>
      <h4>Berkeliling di kota</h4>
      <ul>
        <li><strong>Trans Jogja:</strong> bus kota dengan rute ke banyak destinasi wisata.</li>
        <li><strong>Ojek dan taksi online:</strong> praktis untuk jarak menengah.</li>
        <li><strong>Becak dan andong:</strong> cocok untuk berkeliling kawasan Malioboro dan Keraton. Sepakati tarif di awal.</li>
        <li><strong>Sewa motor atau mobil:</strong> memudahkan menuju Tebing Breksi atau Parangtritis.</li>
        <li><strong>Jalan kaki:</strong> kawasan Tugu, Malioboro, Titik Nol, dan Vredeburg bisa dijangkau dengan berjalan kaki.</li>
      </ul>
      <p>Jadwal dan tarif sering berubah, jadi cek di aplikasi atau situs resmi operator.</p>`,
    chips: ["Buatkan itinerary 1 hari", "Tips berkunjung ke Yogyakarta", "Kawasan Wisata Malioboro"]
  },
  {
    id: "itinerary",
    keywords: ["itinerary", "rencana perjalanan", "jadwal wisata", "1 hari", "satu hari", "sehari", "2 hari", "dua hari", "rute wisata", "liburan"],
    html: `
      <h4>Itinerary 1 hari (area kota)</h4>
      <ul>
        <li><strong>Pagi:</strong> Kampung Wisata Taman Sari lalu Keraton Ngayogyakarta Hadiningrat.</li>
        <li><strong>Siang:</strong> makan gudeg, lalu menuju Titik Nol Kilometer dan Museum Benteng Vredeburg.</li>
        <li><strong>Sore:</strong> berjalan kaki menyusuri Malioboro untuk belanja batik dan oleh-oleh.</li>
        <li><strong>Malam:</strong> Alun-Alun Kidul untuk masangin, sepeda lampu, dan wedang ronde.</li>
      </ul>
      <h4>Tambahan untuk hari kedua</h4>
      <ul>
        <li><strong>Pagi:</strong> Taman Pintar atau Gembira Loka Zoo bila bepergian bersama anak.</li>
        <li><strong>Sore:</strong> Tebing Breksi untuk melihat matahari terbenam.</li>
        <li><strong>Alternatif:</strong> Pantai Parangtritis untuk senja di pantai selatan.</li>
      </ul>
      <p>Susun rute berdasarkan kedekatan lokasi agar tidak banyak waktu terbuang di jalan.</p>`,
    chips: ["Tips berkunjung ke Yogyakarta", "Transportasi di Yogyakarta", "Kuliner khas Yogyakarta"]
  },
  {
    id: "tips",
    keywords: ["tips", "saran", "kapan waktu terbaik", "waktu terbaik", "musim", "cuaca", "pakaian", "etika", "biaya", "budget", "hemat", "aman", "penginapan", "hotel"],
    html: `
      <h4>Tips berkunjung</h4>
      <ul>
        <li><strong>Waktu terbaik:</strong> musim kemarau (kira-kira Mei sampai Oktober) cenderung lebih cerah. Hindari akhir pekan panjang dan libur sekolah bila tidak ingin ramai.</li>
        <li><strong>Pakaian:</strong> gunakan pakaian sopan saat ke Keraton. Bawa topi dan tabir surya untuk wisata luar ruangan.</li>
        <li><strong>Etika:</strong> hormati abdi dalem, area sakral, dan aturan foto di tempat bersejarah.</li>
        <li><strong>Tawar menawar:</strong> wajar di pasar dan kaki lima. Untuk becak dan andong, sepakati tarif di awal.</li>
        <li><strong>Penginapan:</strong> kawasan sekitar Malioboro dan stasiun praktis untuk berjalan kaki.</li>
        <li><strong>Keselamatan di pantai:</strong> ombak selatan kuat, patuhi petugas dan tanda larangan.</li>
        <li><strong>Cek ulang:</strong> jam buka dan tarif tiket bisa berubah, tanyakan ke pengelola.</li>
      </ul>`,
    chips: ["Buatkan itinerary 1 hari", "Transportasi di Yogyakarta", "Tempat wisata terkenal di Yogyakarta"]
  }
];
