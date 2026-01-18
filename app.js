// Data Soal
const questionsData = [
  { q: "Berdasarkan Kitab Kejadian 1:26-27, manusia diciptakan menurut...", a: ["Kehendak malaikat", "Gambar dan rupa Allah", "Keinginan alam semesta", "Garis keturunan leluhur", "Budaya masyarakat sekitar"], c: 1 },
  { q: "Istilah yang digunakan dalam Kejadian 2:18 untuk menggambarkan peran perempuan bagi laki-laki adalah...", a: ["Pelayan yang setia", "Penguasa yang adil", "Penolong yang sepadan", "Bawahan yang taat", "Pemimpin yang tangguh"], c: 2 },
  { q: "Apa yang dimaksud dengan 'kesetaraan gender' menurut materi yang dipelajari?", a: ["Laki-laki dan perempuan harus menjadi sama persis", "Perempuan harus mengambil alih tugas laki-laki", "Hak, tanggung jawab, dan kesempatan tidak dibatasi gender", "Penghapusan perbedaan biologis", "Kekuasaan penuh pada satu pihak"], c: 2 },
  { q: "Budaya yang menempatkan laki-laki sebagai pemegang kekuasaan utama disebut...", a: ["Matriarki", "Sosialis", "Patriarki", "Monarki", "Demokrasi"], c: 2 },
  { q: "Kutipan dari puisi Maudy Ayunda 'Menghapus Katanya' adalah...", a: ["Perempuan adalah pelengkap hiasan dunia", "Laki-laki adalah satu-satunya pemimpin", "Perempuan tidak harus terperangkap definisi yang menyempitkan", "Kesetaraan adalah tentang kekuatan fisik", "Dunia tempat laki-laki berkuasa"], c: 2 },
  { q: "Menurut Katekismus Gereja Katolik (KGK) 371-373, manusia diciptakan untuk...", a: ["Hidup sendiri-sendiri", "Bersaing satu sama lain", "Persekutuan pribadi", "Menguasai sesama", "Mencari kekayaan materi"], c: 2 },
  { q: "Simbol yang menunjukkan perempuan memiliki martabat yang sama dengan laki-laki adalah...", a: ["Debu tanah berbeda", "Tulang rusuk pria", "Hari berbeda", "Melayani fisik pria", "Penguasa atas laki-laki"], c: 1 },
  { q: "Wujud syukur atas penciptaan diri sebagai laki-laki atau perempuan adalah...", a: ["Mengikuti tren", "Merasa lebih hebat", "Menerima diri sebagai anugerah", "Mengubah identitas", "Membatasi pergaulan"], c: 2 },
  { q: "Mengapa perbedaan biologis disebut bersifat 'komplementer'?", a: ["Memisahkan tugas secara kaku", "Laki-laki lebih kuat", "Dirancang saling melengkapi", "Perempuan butuh bantuan", "Derajat tidak sama"], c: 2 },
  { q: "Tindakan mencerminkan penghormatan martabat sesama adalah...", a: ["Pekerjaan hanya untuk laki-laki", "Kesempatan sama tanpa stereotip", "Urusan domestik hanya perempuan", "Menuntut hak tanpa tanggung jawab", "Membeda-bedakan upah"], c: 1 },
  { q: "Dunia mengecewakan perempuan merujuk pada fenomena...", a: ["Kurang populasi", "Keberhasilan politik", "Banyak diskriminasi dan kekerasan", "Keputusan tidak bekerja", "Kesetaraan sudah tercapai"], c: 2 },
  { q: "Pandangan Gereja terhadap peran domestik adalah...", a: ["Kewajiban mutlak perempuan", "Tidak penting", "Tugas bersama melalui kemitraan sejati", "Hanya dilakukan laki-laki", "Beban iman"], c: 2 },
  { q: "Sikap terhadap perempuan yang kritis menurut ajaran Kristiani adalah...", a: ["Ancaman", "Penggunaan akal budi anugerah Tuhan", "Diminta diam", "Dijauhi", "Diberi sanksi"], c: 1 },
  { q: "Arti 'tulang dari tulangku dan daging dari dagingku' (Kej 2:23)...", a: ["Harta milik laki-laki", "Hakikat kemanusiaan yang sama", "Tanggung jawab fisik", "Perlindungan laki-laki", "Kesatuan darah"], c: 1 },
  { q: "Tugas manusia sebagai 'Mitra Karya Pencipta' (KGK) adalah...", a: ["Menguasai alam untuk pribadi", "Mengelola dunia dan meneruskan kehidupan", "Membiarkan dunia berkembang sendiri", "Menggantikan Tuhan", "Aturan kelompok tertentu"], c: 1 },
  { q: "Dampak negatif budaya patriarki adalah...", a: ["Kesejahteraan merata", "Peluang karir luas", "Ketidakadilan dan pembatasan potensi perempuan", "Rasa persaudaraan kuat", "Hilang perbedaan gender"], c: 2 },
  { q: "Tindakan nyata kesetaraan gender di sekolah adalah...", a: ["Ketua kelas harus laki-laki", "Ejek teman sensitif", "Bekerja sama tanpa membedakan tugas gender", "Perempuan menyapu saja", "Geng satu gender"], c: 2 },
  { q: "Mengapa 'Citra Allah' menjadi dasar kesetaraan?", a: ["Allah suka yang setara", "Martabat berasal dari Pencipta", "Hanya ada pada laki-laki", "Boleh melakukan apa saja", "Fisik identik"], c: 1 },
  { q: "Langkah mematahkan stereotip 'Emosional = tidak logis'...", a: ["Tidak boleh emosi", "Emosi dan logika bagian kemanusiaan setiap orang", "Laki-laki lebih logis", "Abaikan pendapat perempuan", "Cara pikir sama"], c: 1 },
  { q: "Tujuan utama pemberdayaan perempuan adalah...", a: ["Lebih kuasa dari laki-laki", "Hilangkan peran laki-laki", "Tingkatkan kualitas hidup untuk kontribusi maksimal", "Persaingan tidak sehat", "Ubah kodrat"], c: 2 },
  { q: "Solusi Karir vs Keluarga dalam kemitraan sejati adalah...", a: ["Korbankan karir", "Berbagi tanggung jawab domestik dan dukungan karir", "Serahkan anak ke pengasuh", "Laki-laki mutlak memutuskan", "Hapus institusi keluarga"], c: 1 },
  { q: "Konsep 'Penolong yang Sepadan' (Kej 2:18) bermakna setara karena...", a: ["Asosiasi asisten", "Senioritas laki-laki", "Bagian tubuh pria", "Kata 'Ezer' juga digunakan untuk Allah", "Tugas yang lemah"], c: 3 },
  { q: "Saran untuk laki-laki yang ragu masuk tata boga karena stereotip...", a: ["Masuk teknik", "Dukung karena bebas kembangkan potensi", "Pikir kembali", "Hobi bukan profesi", "Sembunyi-sembunyi"], c: 1 },
  { q: "Prinsip 'Satu Daging' menentang KDRT karena...", a: ["KDRT mendidik", "Melukai pasangan sama dengan melukai diri dan citra Allah", "Urusan pribadi", "Bumbu hubungan", "Hak laki-laki"], c: 1 },
  { q: "Implementasi 'Kesetaraan untuk Kemajuan Bersama' membantu keadilan melalui...", a: ["Prioritas perempuan", "Akses sumber daya tanpa diskriminasi", "Jumlah karyawan sama persis", "Hapus adat", "Bantuan materi ke perempuan"], c: 1 }
];

// State Management
let questions = [];
let current = 0;
let userAnswers = {};
let timerSec = 2700; // 45 menit
let isActive = false;
let student = "";
let cheatStatus = "Aman/Jujur";
let timerInterval = null;

// Login Handler
function handleLogin() {
  const u = document.getElementById('username').value.trim();
  const p = document.getElementById('password').value;
  
  if(u && p === "1234") {
    student = u;
    document.getElementById('studentName').innerText = u;
    document.getElementById('loginPage').classList.add('d-none');
    document.getElementById('instructionPage').classList.remove('d-none');
  } else { 
    alert("Login gagal! Pastikan nama terisi dan password benar (1234)."); 
  }
}

// Start Exam
function startExam() {
  // Acak soal
  questions = [...questionsData].sort(() => Math.random() - 0.5);
  isActive = true;
  
  document.getElementById('instructionPage').classList.add('d-none');
  document.getElementById('examPage').classList.remove('d-none');
  
  renderQuestion();
  startTimer();
  initSecurity();
}

// Render Question
function renderQuestion() {
  const q = questions[current];
  let html = `<p class="text-muted small">Soal No. ${current + 1} dari ${questions.length}</p>`;
  html += `<h5 class="fw-bold mb-4">${q.q}</h5>`;
  
  q.a.forEach((opt, i) => {
    const active = userAnswers[current] === i ? 'selected' : '';
    html += `<div class="option-item ${active}" onclick="selectOpt(${i})">
              <span class="me-3 fw-bold">${String.fromCharCode(65+i)}.</span> ${opt}
             </div>`;
  });
  
  document.getElementById('qArea').innerHTML = html;
  document.getElementById('btnPrev').style.visibility = current === 0 ? 'hidden' : 'visible';
  document.getElementById('btnNext').innerText = current === questions.length - 1 ? "SELESAI" : "BERIKUTNYA";
}

// Select Option
function selectOpt(i) { 
  userAnswers[current] = i; 
  renderQuestion(); 
}

// Navigation
function move(dir) {
  if(dir === 1 && current === questions.length - 1) { 
    if(confirm("Apakah Anda yakin ingin menyelesaikan ujian?")) {
      finishExam();
    }
  } else {
    current += dir;
    if(current < 0) current = 0;
    if(current >= questions.length) current = questions.length - 1;
    renderQuestion();
  }
}

// Timer
function startTimer() {
  timerInterval = setInterval(() => {
    if(!isActive) {
      clearInterval(timerInterval);
      return;
    }
    
    let m = Math.floor(timerSec / 60);
    let s = timerSec % 60;
    document.getElementById('timer').innerText = `${m}:${s < 10 ? '0'+s : s}`;
    
    if(timerSec <= 0) { 
      clearInterval(timerInterval); 
      cheatStatus = "Waktu Habis";
      finishExam(); 
    }
    timerSec--;
  }, 1000);
}

// Security Features
function initSecurity() {
  // Deteksi Pindah Tab / Minimize
  window.onblur = function() {
    if(isActive) {
      cheatStatus = "CURANG: Pindah Tab/Aplikasi";
      finishExam();
    }
  };

  // Deteksi Split Screen (Resizing mendadak)
  window.onresize = function() {
    if(isActive && (window.innerWidth < 450 || window.innerHeight < 450)) {
      cheatStatus = "CURANG: Deteksi Layar Terbelah/Resize";
      finishExam();
    }
  };

  // Disable right click
  document.addEventListener('contextmenu', function(e) {
    if(isActive) e.preventDefault();
  });

  // Disable F12, Ctrl+Shift+I, dll
  document.addEventListener('keydown', function(e) {
    if(isActive) {
      if(e.key === 'F12' || 
         (e.ctrlKey && e.shiftKey && e.key === 'I') ||
         (e.ctrlKey && e.shiftKey && e.key === 'J') ||
         (e.ctrlKey && e.key === 'U')) {
        e.preventDefault();
        cheatStatus = "CURANG: Mencoba Buka DevTools";
        finishExam();
      }
    }
  });
}

// Finish Exam
function finishExam() {
  if(!isActive) return;
  isActive = false;
  
  if(timerInterval) {
    clearInterval(timerInterval);
  }
  
  let correct = 0;
  questions.forEach((q, i) => {
    if(userAnswers[i] === q.c) correct++;
  });

  const score = ((correct / questions.length) * 100).toFixed(2);
  
  // Simpan hasil ke localStorage
  const result = {
    nama: student,
    skorBenar: correct,
    totalSoal: questions.length,
    nilai: score,
    statusCurang: cheatStatus,
    timestamp: new Date().toISOString()
  };
  
  // Simpan ke localStorage
  let results = JSON.parse(localStorage.getItem('examResults') || '[]');
  results.push(result);
  localStorage.setItem('examResults', JSON.stringify(results));
  
  // Tampilkan hasil
  document.getElementById('examPage').classList.add('d-none');
  document.getElementById('resultPage').classList.remove('d-none');
  document.getElementById('finalScore').innerText = score;
  
  if(cheatStatus !== "Aman/Jujur") {
    document.getElementById('cheatAlert').innerText = cheatStatus;
  }
  
  console.log('Hasil Ujian:', result);
}

// Allow Enter key for login
document.addEventListener('DOMContentLoaded', function() {
  const passwordInput = document.getElementById('password');
  if(passwordInput) {
    passwordInput.addEventListener('keypress', function(e) {
      if(e.key === 'Enter') {
        handleLogin();
      }
    });
  }
});