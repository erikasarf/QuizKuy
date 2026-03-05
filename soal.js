const soalList = [
    { kategori: "Geografi", soal: "Ibu kota Indonesia?", jawab: "jakarta" },
    { kategori: "Geografi", soal: "Ibu kota Jepang?", jawab: "tokyo" },
    { kategori: "Geografi", soal: "Gunung tertinggi di dunia?", jawab: "everest" },
    { kategori: "Sains", soal: "Planet terbesar?", jawab: "jupiter" },
    { kategori: "Sains", soal: "Limbah pembakaran sampah rumah tangga menyebabkan pencemaran?", jawab: "Udara" },
    { kategori: "Matematika", soal: "10 x 10 = ?", jawab: "100" },
    { kategori: "Matematika", soal: "Akar dari 81?", jawab: "9" },
    { kategori: "Teknologi", soal: "Bahasa styling web?", jawab: "css" },
    { kategori: "Teknologi", soal: "Singkatan HTML?", jawab: "hypertext markup language" },
    { kategori: "Umum", soal: "Hari dalam seminggu?", jawab: "7" }
];

let skor = 0;
let level = 1;
let waktu = 20;
let timer;
let isPaused = false;

function randomSoal() {
    return soalList[Math.floor(Math.random() * soalList.length)];
}

let currentSoal = randomSoal();

function tampilSoal() {
    currentSoal = randomSoal();

    document.getElementById("kategori").innerText =
        "Kategori: " + currentSoal.kategori;

    document.getElementById("soal").innerText =
        currentSoal.soal;

    document.getElementById("jawaban").value = "";

    waktu = 20;
    document.getElementById("timer").innerText = waktu;

    startTimer();
}

function cekJawaban() {
    if (isPaused) return;

    const input = document.getElementById("jawaban").value.toLowerCase();

    if (input === currentSoal.jawab) {
        skor++;
        document.getElementById("skor").innerText = skor;

        if (skor % 3 === 0) {
            level++;
            document.getElementById("level").innerText = level;
        }

        updateProgress();
        tampilSoal();
    } else {
        alert("Jawaban salah!");
    }
}

function startTimer() {
    clearInterval(timer);

    timer = setInterval(() => {
        if (!isPaused) {
            waktu--;
            document.getElementById("timer").innerText = waktu;

            if (waktu <= 0) {
                tampilSoal();
            }
        }
    }, 1000);
}

function updateProgress() {
    const progress = (skor % 3) / 3 * 100;
    document.getElementById("progress").style.width = progress + "%";
}

function toggleCatalog() {
    const catalog = document.getElementById("catalog");

    if (catalog.style.display === "none" || catalog.style.display === "") {
        catalog.style.display = "block";
        clearInterval(timer);
        isPaused = true;
    } else {
        catalog.style.display = "none";
        isPaused = false;
        startTimer();
    }
}

tampilSoal();