const STAGES=[
{id:"gerbang",name:"Gerbang Sekolah",desc:"Kenali istilah dasar narkoba",qs:[
{q:"Apa kepanjangan dari NAPZA?",o:["Narkotika, Psikotropika, dan Zat Adiktif","Nutrisi Alami Penguat Tubuh","Nama Anti Penyakit","Narkoba Anti Zaman"],a:0,e:"NAPZA adalah Narkotika, Psikotropika, dan Zat Adiktif lainnya."},
{q:"Badan negara yang bertugas mencegah dan memberantas narkoba di Indonesia adalah...",o:["BNN","BMKG","BPOM","BPJS"],a:0,e:"Badan Narkotika Nasional (BNN) memimpin pencegahan dan pemberantasan narkoba."},
{q:"Narkoba berbahaya karena dapat menyebabkan...",o:["Ketergantungan dan merusak kesehatan","Badan menjadi kuat","Nilai pelajaran naik","Tidur lebih nyenyak selamanya"],a:0,e:"Narkoba menimbulkan ketergantungan dan merusak organ tubuh serta mental."}]},
{id:"kelas",name:"Ruang Kelas",desc:"Dampak narkoba bagi belajar dan masa depan",qs:[
{q:"Dampak narkoba terhadap prestasi belajar adalah...",o:["Konsentrasi dan daya ingat menurun","Otak jadi lebih cerdas","Nilai pasti naik","Tidak ada pengaruh"],a:0,e:"Zat adiktif mengganggu fungsi otak sehingga sulit fokus dan mengingat."},
{q:"Apa dampak sosial dari penyalahgunaan narkoba?",o:["Dijauhi lingkungan dan renggang dengan keluarga","Punya lebih banyak teman baik","Dipercaya guru","Disegani masyarakat"],a:0,e:"Pengguna kerap dikucilkan dan hubungan dengan keluarga menjadi rusak."},
{q:"Penyalahgunaan narkoba dapat berujung pada...",o:["Sanksi hukum pidana","Penghargaan sekolah","Beasiswa","Bebas dari masalah"],a:0,e:"Penyalahgunaan narkoba melanggar hukum dan dapat dipidana."}]},
{id:"perpustakaan",name:"Perpustakaan",desc:"Mengenal jenis dan bahayanya",qs:[
{q:"Manakah yang termasuk zat adiktif yang sering dikonsumsi dan berbahaya?",o:["Rokok","Air mineral","Susu","Jus buah"],a:0,e:"Rokok mengandung nikotin, zat adiktif yang menimbulkan kecanduan."},
{q:"Obat dari dokter sebaiknya digunakan...",o:["Sesuai resep dan aturan dokter","Dosis ditambah agar cepat sembuh","Dibagi ke teman","Dicampur minuman apa saja"],a:0,e:"Obat harus dipakai sesuai resep agar tidak disalahgunakan."},
{q:"Informasi tentang bahaya narkoba sebaiknya dicari dari...",o:["Sumber resmi seperti BNN, guru, dan tenaga kesehatan","Gosip media sosial","Cerita teman yang tidak jelas","Iklan tak dikenal"],a:0,e:"Sumber resmi memberi informasi yang akurat dan dapat dipercaya."}]},
{id:"kantin",name:"Kantin",desc:"Waspada ajakan dan tawaran",qs:[
{q:"Ada teman menawarkan barang yang kamu curigai sebagai narkoba. Sikap terbaik?",o:["Menolak tegas dan menjauh","Mencoba sedikit","Menerima agar tidak dibilang cupu","Menyimpannya dulu"],a:0,e:"Menolak tegas dan segera menjauh adalah langkah paling aman."},
{q:"Makanan atau minuman dari orang tidak dikenal sebaiknya...",o:["Tidak diterima dan tidak dikonsumsi","Langsung diminum","Dibagikan ke teman","Disimpan di tas"],a:0,e:"Jangan menerima makanan atau minuman dari orang yang tidak dikenal."},
{q:"Cara menolak ajakan yang baik adalah...",o:["Berkata tegas, \"Tidak, terima kasih\"","Diam saja","Berbohong dan ikut","Marah-marah tanpa alasan"],a:0,e:"Penolakan yang tegas dan sopan menunjukkan prinsip yang kuat."}]},
{id:"lapangan",name:"Lapangan",desc:"Hidup sehat tanpa narkoba",qs:[
{q:"Kegiatan positif untuk mengisi waktu luang adalah...",o:["Olahraga dan ekstrakurikuler","Berkumpul tanpa tujuan hingga larut","Mencoba hal berisiko","Menyendiri terus-menerus"],a:0,e:"Kegiatan positif membuat tubuh sehat dan menjauhkan dari pergaulan berisiko."},
{q:"Jika temanmu terlihat terjerumus narkoba, sebaiknya kamu...",o:["Mengajaknya bicara dan melapor ke guru atau orang dewasa","Mengejeknya","Ikut mencoba","Menjauhinya tanpa peduli"],a:0,e:"Dukungan dan bantuan orang dewasa atau tenaga profesional membantu pemulihan."},
{q:"Pesan utama kampanye anti narkoba adalah...",o:["Say No to Drugs","Coba dulu baru tahu","Sekali tidak apa-apa","Ikut tren teman"],a:0,e:"Tolak narkoba sejak awal demi masa depan yang sehat."}]}];
const MATERI=[
{t:"Apa itu narkoba?",b:"Narkoba adalah singkatan dari narkotika dan obat/bahan berbahaya. Istilah lain yang resmi adalah NAPZA: Narkotika, Psikotropika, dan Zat Adiktif. Zat ini memengaruhi kerja otak, perasaan, dan perilaku, serta dapat menimbulkan ketergantungan."},
{t:"Bahaya bagi kesehatan",b:"Penyalahgunaan narkoba merusak otak, jantung, hati, dan paru-paru. Gejalanya antara lain sulit tidur, mudah cemas, halusinasi, hingga risiko overdosis yang dapat berakibat fatal. Penggunaan jarum suntik bergantian juga meningkatkan risiko penularan penyakit."},
{t:"Dampak sosial dan hukum",b:"Pengguna narkoba sering kehilangan kepercayaan keluarga, teman, dan sekolah. Prestasi menurun, masa depan terganggu, dan pelakunya dapat dikenai sanksi pidana sesuai undang-undang yang berlaku."},
{t:"Cara menolak ajakan",b:"Gunakan tiga langkah: tolak dengan tegas, beri alasan singkat, lalu pergi dari situasi tersebut. Pilih teman yang positif, dan jangan ragu bercerita kepada orang tua atau guru jika ada yang menekanmu."},
{t:"Ke mana mencari bantuan",b:"Jika kamu atau temanmu membutuhkan bantuan, bicarakan dengan orang tua, guru BK, atau tenaga kesehatan. Layanan rehabilitasi tersedia melalui BNN dan puskesmas atau rumah sakit terdekat."}];
const MISI=[
{id:"baca",t:"Baca 1 materi edukasi",need:1,key:"read",pts:10},
{id:"stage",t:"Selesaikan 1 tantangan di peta",need:1,key:"stages",pts:20},
{id:"benar",t:"Jawab benar 3 soal kuis",need:3,key:"correct",pts:15}];
const BADGES=[
{id:"pemula",n:"Pemula",d:"Selesaikan tantangan pertama"},
{id:"sempurna",n:"Sempurna",d:"Jawab benar semua soal dalam satu tantangan"},
{id:"rajin",n:"Pelajar Rajin",d:"Tuntaskan 3 misi harian dalam sehari"},
{id:"penjelajah",n:"Penjelajah",d:"Selesaikan 3 tantangan"},
{id:"juara",n:"Juara",d:"Selesaikan semua tantangan"},
{id:"pembaca",n:"Pembaca",d:"Baca semua materi edukasi"}];
