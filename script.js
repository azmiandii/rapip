const audio = document.getElementById('bg-music');
const piringan = document.getElementById('piringan-hitam');

let sandiInputan = "";
let totalSalah = 0;

const petunjukJahil = [
    "Wwkwk salah! Coba ingat-ingat lagi, masa lupa sih pin? 😜",
    "Masih salah boooo! Fokus dong main ketuaaa 🤣",
    "Eh salah lagi? Tenang, kodenya gampang kok. Coba lagi! 🔥",
    "Clue: Password buat buka HP aku kok! 🧩",
    "Tetep salah! Kayaknya harus traktir photobooth dulu biar bener hha 🫣",
    "Pencet sembarang aja terus sampai jebol hha 🧸",
    "Satu kali lagi salah, kodenya aku kasih tau deh hha 😂"
];

window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const loadPage = document.getElementById('loading-page');
        loadPage.style.opacity = '0';
        setTimeout(() => {
            loadPage.style.display = 'none';
            document.getElementById('page-intro').classList.add('active');
            document.getElementById('page-intro').style.opacity = '1';
        }, 500);
    }, 2000);
});

function tekanAngka(angka) {
    if (sandiInputan.length < 6) {
        sandiInputan += angka;
        updateTitikIndikator();
    }
}

function hapusAngka() {
    sandiInputan = sandiInputan.slice(0, -1);
    updateTitikIndikator();
}

function updateTitikIndikator() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index < sandiInputan.length) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function submitSandi() {
    const teksPetunjuk = document.getElementById('petunjuk-sandi');
    const labelCounter = document.getElementById('hitung-salah');
    const avatarBeruang = document.getElementById('avatar-beruang');

    if (sandiInputan.length < 6) {
        alert("Ketik 6 digit HP aku dulu ya kk pina! 🥰");
        return;
    }

    if (sandiInputan === "120908") {
        teksPetunjuk.innerHTML = "Yeayyy benar! Membuka gerbang... ✨🌻";
        avatarBeruang.classList.add('happy');
        
        setTimeout(() => {
            gantiHalaman('page-intro', 'page-slide1');
            audio.play().then(() => piringan.classList.add('playing')).catch(() => {});
            setInterval(buatHatiHujan, 350);
        }, 1100);

    } else {
        totalSalah++;
        sandiInputan = "";
        updateTitikIndikator();

        avatarBeruang.classList.add('shake');
        setTimeout(() => avatarBeruang.classList.remove('shake'), 400);

        labelCounter.innerText = `Kesempatan salah: ${totalSalah}/8`;

        if (totalSalah >= 8) {
            teksPetunjuk.innerHTML = "Hahaha udah 8x salah! Kodenya: <br><b>Ketik angka 120908 ya pina!</b> 🔐🤍";
        } else {
            teksPetunjuk.innerHTML = petunjukJahil[totalSalah - 1];
        }
    }
}

function gantiHalaman(idHalamanSekarang, idHalamanBaru) {
    const halSekarang = document.getElementById(idHalamanSekarang);
    const halBaru = document.getElementById(idHalamanBaru);

    halSekarang.style.opacity = '0';
    setTimeout(() => {
        halSekarang.classList.remove('active');
        halBaru.classList.add('active');
        setTimeout(() => { halBaru.style.opacity = '1'; }, 50);
    }, 550);
}

function pindahKePenutup() {
    gantiHalaman('page-gallery', 'page-penutup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function hindariTombol() {
    const btnGak = document.getElementById('btn-gak-mau');
    const xAcak = Math.floor(Math.random() * 160) - 80;
    const yAcak = Math.floor(Math.random() * 80) - 40;
    
    btnGak.style.transform = `translate(${xAcak}px, ${yAcak}px)`;
    
    const teksGeli = ["Gak bisa klik wleee 😜", "Eits gabisaaa 😋", "Harus diakui! 🤣", "Gak boleh menolak! 🤪"];
    btnGak.innerText = teksGeli[Math.floor(Math.random() * teksGeli.length)];
}

function klikMauPeluk() {
    document.getElementById('emoji-penutup').innerText = "🍓✨🌻";
    // Diubah total menjadi murni kalimat doa yang kamu minta
    document.getElementById('teks-penutup-interaktif').innerHTML = "<span style='font-family:\"Caveat\"; font-size:32px; color:#cc9600; display:block; margin-top:15px;'>Semogaa hubungan kita baik teruss ya pina🍓🍓</span>";
    document.querySelector('.button-prank-wrapper').style.display = "none";
    document.getElementById('btn-reset-momen').style.display = "inline-flex";

    for(let i = 0; i < 35; i++) { setTimeout(buatHatiHujan, i * 60); }
}

function ulangMomen() {
    sandiInputan = ""; totalSalah = 0;
    updateTitikIndikator();
    document.getElementById('emoji-penutup').innerText = "🧸❓";
    // Teks reset disesuaikan dengan pertanyaan halaman penutup di HTML kamu
    document.getElementById('teks-penutup-interaktif').innerText = "Apip ganteng banget engga?? 👉👈";
    document.querySelector('.button-prank-wrapper').style.display = "flex";
    
    const btnGak = document.getElementById('btn-gak-mau');
    btnGak.style.transform = "translate(0, 0)";
    btnGak.innerText = "Engga 😜";
    
    document.getElementById('btn-reset-momen').style.display = "none";
    gantiHalaman('page-penutup', 'page-intro');
}

function kontrolMusik() {
    if (audio.paused) { audio.play(); piringan.classList.add('playing'); } 
    else { audio.pause(); piringan.classList.remove('playing'); }
}

function buatHatiHujan() {
    const heart = document.createElement('div');
    heart.classList.add('heart-fall');
    const tipeHati = ['🌻', '🍃', '✨', '💡', '🧸', '✨', '🤍', '⭐', '🍓'];
    heart.innerText = tipeHati[Math.floor(Math.random() * tipeHati.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 18 + 14 + "px";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}

function efekKlikHati() {
    for(let i=0; i<10; i++) { setTimeout(buatHatiHujan, i * 70); }
}