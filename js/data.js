/* Format soal: [pertanyaan, jawaban benar, salah 1, salah 2, salah 3, penjelasan]. Urutan soal dan pilihan diacak saat dimainkan. */
const PASS_MARK=7;
const STAGES=[
{id:"gerbang",name:"Gerbang Sekolah",desc:"Kenali istilah dasar narkoba",qs:[
["Apa kepanjangan dari NAPZA?","Narkotika, Psikotropika, dan Zat Adiktif","Nutrisi Alami Penguat Tubuh","Nama Anti Penyakit","Narkoba Anti Zaman","NAPZA adalah Narkotika, Psikotropika, dan Zat Adiktif lainnya."],
["Lembaga yang memimpin pencegahan dan pemberantasan narkoba di Indonesia adalah...","BNN","BMKG","BPOM","BPJS","Badan Narkotika Nasional (BNN) bertugas mencegah dan memberantas narkoba."],
["Hari Anti Narkotika Internasional diperingati setiap tanggal...","26 Juni","17 Agustus","2 Mei","10 November","Hari Anti Narkotika Internasional (HANI) jatuh pada 26 Juni."],
["Narkoba adalah singkatan dari...","Narkotika dan obat/bahan berbahaya","Narasi kosakata bahasa","Nama karakter bangsa","Narasumber kebugaran olahraga","Narkoba berarti narkotika dan obat atau bahan berbahaya."],
["Zat dalam rokok yang menyebabkan kecanduan adalah...","Nikotin","Kalsium","Vitamin C","Oksigen murni","Nikotin adalah zat adiktif yang membuat perokok sulit berhenti."],
["Manakah yang BUKAN termasuk narkotika?","Air mineral","Heroin","Kokain","Ganja","Air mineral aman dikonsumsi, sedangkan ketiga lainnya adalah narkotika."],
["Minuman keras (alkohol) termasuk golongan...","Zat adiktif","Vitamin","Obat herbal","Makanan bergizi","Alkohol termasuk zat adiktif yang dapat menimbulkan ketergantungan."],
["Kondisi tubuh dan pikiran yang terus menuntut pemakaian narkoba disebut...","Ketergantungan","Kebugaran","Kekebalan","Kedewasaan","Ketergantungan membuat pengguna sulit berhenti memakai zat tersebut."],
["Istilah overdosis berarti...","Pemakaian melebihi batas yang bisa membahayakan nyawa","Pemakaian sesuai aturan dokter","Tidur terlalu lama","Olahraga berlebihan","Overdosis dapat menyebabkan kerusakan organ bahkan kematian."],
["Zat yang memengaruhi kerja otak, perasaan, dan perilaku disebut zat...","Psikoaktif","Antibodi","Mineral","Serat","Zat psikoaktif bekerja pada otak sehingga mengubah perasaan dan perilaku."]]},
{id:"kelas",name:"Ruang Kelas",desc:"Dampak narkoba bagi belajar dan masa depan",qs:[
["Dampak narkoba terhadap belajar adalah...","Konsentrasi dan daya ingat menurun","Otak jadi lebih cerdas","Nilai pasti naik","Tidak ada pengaruh","Zat adiktif mengganggu fungsi otak sehingga sulit fokus dan mengingat."],
["Dampak sosial penyalahgunaan narkoba adalah...","Dijauhi lingkungan dan renggang dengan keluarga","Dipercaya banyak teman","Disegani guru","Mendapat banyak penghargaan","Pengguna sering dikucilkan dan hubungan keluarga menjadi rusak."],
["Penyalahgunaan narkoba dapat berujung pada...","Sanksi pidana","Beasiswa","Penghargaan sekolah","Bebas dari masalah","Menyalahgunakan narkoba melanggar hukum dan dapat dipidana."],
["Pelajar yang terjerat narkoba berisiko...","Putus sekolah dan kehilangan masa depan","Lulus dengan nilai tertinggi","Mendapat banyak teman baru","Menjadi lebih disiplin","Narkoba merusak prestasi dan dapat membuat seseorang berhenti sekolah."],
["Narkoba berbahaya bagi kesehatan mental karena dapat menyebabkan...","Cemas, depresi, dan halusinasi","Ketenangan permanen","Kebahagiaan abadi","Daya ingat meningkat","Penyalahgunaan narkoba dapat memicu gangguan jiwa seperti cemas, depresi, dan halusinasi."],
["Uang jajan yang dipakai membeli narkoba menunjukkan dampak...","Pemborosan dan kerugian ekonomi","Penghematan","Investasi masa depan","Menabung untuk sekolah","Narkoba menguras uang dan membuat pengguna rela berbuat apa saja demi memperolehnya."],
["Cita-cita seorang pelajar akan terhambat jika ia...","Menyalahgunakan narkoba","Rajin belajar","Aktif berorganisasi","Rutin berolahraga","Narkoba merusak kesehatan dan prestasi sehingga menghambat cita-cita."],
["Teman yang baik akan...","Menjauhkan kita dari narkoba","Mengajak mencoba hal terlarang","Memaksa kita ikut-ikutan","Menyembunyikan masalah kita","Teman yang baik mengajak pada hal positif dan melindungi dari bahaya."],
["Perubahan sikap yang bisa muncul pada pengguna narkoba adalah...","Mudah marah dan menarik diri","Makin rajin beribadah","Makin ramah pada semua orang","Makin disiplin waktu","Pengguna narkoba sering berubah emosi dan menjauh dari keluarga serta teman."],
["Sikap yang tepat bagi pelajar terhadap narkoba adalah...","Menolak dan menjauhinya","Mencoba sedikit saja","Menerima agar diterima teman","Menyimpannya sementara","Menolak sejak awal adalah cara paling aman melindungi diri."]]},
{id:"perpustakaan",name:"Perpustakaan",desc:"Mengenal jenis dan bahayanya",qs:[
["Obat dari dokter sebaiknya digunakan...","Sesuai resep dan aturan dokter","Dosis ditambah agar cepat sembuh","Dibagi ke teman","Dicampur minuman apa saja","Obat harus dipakai sesuai resep agar tidak disalahgunakan."],
["Informasi tentang bahaya narkoba sebaiknya dicari dari...","Sumber resmi seperti BNN dan tenaga kesehatan","Gosip media sosial","Cerita teman yang tidak jelas","Iklan tak dikenal","Sumber resmi memberi informasi yang akurat dan terpercaya."],
["Penggunaan jarum suntik bergantian berisiko menularkan...","HIV dan hepatitis","Flu ringan","Sakit gigi","Alergi musiman","Jarum suntik bekas dapat menularkan HIV dan hepatitis."],
["Zat stimulan seperti sabu bekerja dengan cara...","Memacu kerja sistem saraf secara berlebihan","Menenangkan tubuh sepenuhnya","Menambah gizi","Menguatkan tulang","Stimulan memacu saraf berlebihan sehingga merusak jantung dan otak."],
["Narkoba golongan depresan cenderung membuat pemakainya...","Lemas dan kesadaran menurun","Sangat bertenaga","Makin cerdas","Makin tinggi","Depresan memperlambat kerja otak sehingga tubuh lemas dan kesadaran menurun."],
["Rokok elektrik (vape) sebaiknya dipahami sebagai...","Tetap berbahaya bagi kesehatan","Aman untuk pelajar","Obat penghilang stres","Pengganti vitamin","Vape tetap mengandung zat yang berbahaya bagi paru-paru dan dapat membuat kecanduan."],
["Obat penenang yang dipakai tanpa resep dokter dapat...","Menyebabkan ketergantungan","Menyembuhkan semua penyakit","Menambah daya ingat","Menurunkan berat badan","Obat penenang tanpa pengawasan dokter berisiko disalahgunakan dan menimbulkan ketergantungan."],
["Berita atau pesan yang mengajak mencoba narkoba \"hanya sekali\" sebaiknya...","Diabaikan dan dilaporkan","Dicoba agar penasaran hilang","Disebarkan ke teman","Dianggap tantangan seru","Satu kali mencoba bisa menjadi awal ketergantungan."],
["Salah satu bahaya merokok bagi orang di sekitar perokok adalah...","Menjadi perokok pasif","Tubuh menjadi bugar","Udara jadi lebih bersih","Daya tahan meningkat","Perokok pasif ikut menghirup asap dan berisiko terkena penyakit."],
["Tempat terbaik mencari informasi pencegahan narkoba di sekolah adalah...","Guru BK dan guru pembimbing","Orang asing di internet","Grup yang tidak jelas","Penjual di pinggir jalan","Guru BK siap membantu dan memberi informasi yang benar."]]},
{id:"kantin",name:"Kantin",desc:"Waspada ajakan dan tawaran",qs:[
["Temanmu menawarkan barang yang kamu curigai narkoba. Sikap terbaik?","Menolak tegas dan menjauh","Mencoba sedikit","Menerima agar tidak dibilang cupu","Menyimpannya dulu","Menolak tegas dan menjauh adalah langkah paling aman."],
["Makanan atau minuman dari orang yang tidak dikenal sebaiknya...","Tidak diterima dan tidak dikonsumsi","Langsung diminum","Dibagikan ke teman","Disimpan di tas","Jangan menerima makanan atau minuman dari orang asing."],
["Cara menolak ajakan yang baik adalah...","Berkata tegas, \"Tidak, terima kasih\"","Diam saja","Berbohong lalu ikut","Marah tanpa alasan","Penolakan yang tegas dan sopan menunjukkan prinsip yang kuat."],
["Jika ada yang menekan agar kamu mencoba narkoba, kamu sebaiknya...","Pergi dan cerita ke orang dewasa","Mengikuti agar tidak dijauhi","Menyembunyikannya sendiri","Membalas dengan kekerasan","Segera menjauh dan melapor pada orang dewasa yang dipercaya."],
["Ajakan \"semua teman juga pakai\" sebaiknya dijawab...","Aku punya pilihan sendiri dan menolak","Baiklah aku ikut","Nanti saja kucoba","Boleh asal tidak ketahuan","Tekanan teman tidak boleh mengalahkan prinsip kita."],
["Minuman yang ditawarkan di pesta dan terlihat mencurigakan sebaiknya...","Ditolak","Diminum sedikit","Dicampur ke minuman lain","Diterima agar sopan","Minuman mencurigakan bisa dicampur zat berbahaya, jadi tolak."],
["Orang yang menjual narkoba di sekitar sekolah sebaiknya dilaporkan kepada...","Guru atau pihak berwajib","Teman-teman saja","Tidak ada, dibiarkan saja","Penjual lain","Laporkan kepada guru, orang tua, atau pihak berwajib."],
["Saat ditawari rokok oleh teman, jawaban yang bijak adalah...","Tidak, aku tidak merokok","Satu batang saja","Nanti kuhisap diam-diam","Boleh asal di luar sekolah","Rokok adalah pintu masuk zat adiktif lain, jadi tolak sejak awal."],
["Memilih teman yang mendukung hal positif akan...","Menjauhkan kita dari pengaruh buruk","Membuat kita terasing","Menghambat pertemanan","Membuat nilai turun","Lingkungan positif membantu kita tetap di jalur yang benar."],
["Jika kamu merasa tertekan untuk ikut mencoba, hal pertama yang dilakukan adalah...","Berbicara dengan orang tua atau guru","Mencoba agar tenang","Menyendiri dan diam","Mengikuti kemauan teman","Bercerita pada orang yang dipercaya membantu mencari jalan keluar."]]},
{id:"lapangan",name:"Lapangan",desc:"Hidup sehat tanpa narkoba",qs:[
["Kegiatan positif untuk mengisi waktu luang adalah...","Olahraga dan ekstrakurikuler","Berkumpul tanpa tujuan sampai larut","Mencoba hal berisiko","Menyendiri terus-menerus","Kegiatan positif menjaga tubuh sehat dan menjauhkan dari pergaulan berisiko."],
["Jika temanmu terjerumus narkoba, sebaiknya kamu...","Mengajaknya bicara dan melapor ke orang dewasa","Mengejeknya","Ikut mencoba","Menjauhinya tanpa peduli","Dukungan dan bantuan orang dewasa atau tenaga profesional membantu pemulihan."],
["Pesan utama kampanye anti narkoba adalah...","Say No to Drugs","Coba dulu baru tahu","Sekali tidak apa-apa","Ikut tren teman","Tolak narkoba sejak awal demi masa depan yang sehat."],
["Layanan BNN yang bisa dihubungi untuk informasi dan pengaduan adalah...","Contact center 184","Nomor 110 saja","Nomor taksi","Nomor toko online","BNN menyediakan contact center 184 untuk informasi dan pengaduan."],
["Tempat pemulihan bagi pecandu narkoba disebut...","Rehabilitasi","Rekreasi","Reklamasi","Reservasi","Rehabilitasi membantu pecandu pulih secara medis dan sosial."],
["Peran keluarga bagi pencegahan narkoba adalah...","Memberi perhatian dan komunikasi terbuka","Membiarkan anak tanpa pengawasan","Marah tanpa mau mendengar","Tidak peduli pergaulan anak","Perhatian dan komunikasi yang hangat melindungi anak dari narkoba."],
["Olahraga rutin bermanfaat karena...","Menjaga kebugaran dan mengurangi stres","Membuat kecanduan","Menurunkan prestasi","Merusak otot","Olahraga menyehatkan tubuh dan membantu mengelola stres dengan cara sehat."],
["Pecandu yang ingin berhenti sebaiknya...","Mencari bantuan profesional","Berhenti sendiri tanpa bantuan","Mencoba zat lain","Menyembunyikan masalahnya","Pendampingan profesional membuat proses berhenti lebih aman dan berhasil."],
["Menjadi pelajar teladan anti narkoba berarti...","Menjadi contoh dan mengajak teman hidup sehat","Menyebarkan rumor","Menyembunyikan temuan","Menantang teman mencoba","Teladan yang baik menginspirasi teman untuk menjauhi narkoba."],
["Hal yang paling dirugikan dari narkoba adalah...","Masa depan dan kesehatan","Hanya uang saku","Hanya tampilan luar","Tidak ada yang rugi","Narkoba merugikan kesehatan, keluarga, dan masa depan sekaligus."]]}];
const MATERI=[
{t:"Apa itu narkoba?",b:"Narkoba adalah singkatan dari narkotika dan obat/bahan berbahaya. Istilah lain yang resmi adalah NAPZA: Narkotika, Psikotropika, dan Zat Adiktif. Zat ini memengaruhi kerja otak, perasaan, dan perilaku, serta dapat menimbulkan ketergantungan."},
{t:"Bahaya bagi kesehatan",b:"Penyalahgunaan narkoba merusak otak, jantung, hati, dan paru-paru. Gejalanya antara lain sulit tidur, mudah cemas, halusinasi, hingga risiko overdosis yang dapat berakibat fatal. Penggunaan jarum suntik bergantian juga meningkatkan risiko penularan penyakit."},
{t:"Dampak sosial dan hukum",b:"Pengguna narkoba sering kehilangan kepercayaan keluarga, teman, dan sekolah. Prestasi menurun, masa depan terganggu, dan pelakunya dapat dikenai sanksi pidana sesuai undang-undang yang berlaku."},
{t:"Cara menolak ajakan",b:"Gunakan tiga langkah: tolak dengan tegas, beri alasan singkat, lalu pergi dari situasi tersebut. Pilih teman yang positif, dan jangan ragu bercerita kepada orang tua atau guru jika ada yang menekanmu."},
{t:"Ke mana mencari bantuan",b:"Jika kamu atau temanmu membutuhkan bantuan, bicarakan dengan orang tua, guru BK, atau tenaga kesehatan. Layanan rehabilitasi tersedia melalui BNN (contact center 184) dan puskesmas atau rumah sakit terdekat."}];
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
