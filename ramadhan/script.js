// ===================
// BINTANG JATUH
// ===================
const starsContainer = document.querySelector(".stars");

if (starsContainer) {
    for (let i = 0; i < 20; i++) {
        const star = document.createElement("span");

        star.style.top = Math.random() * window.innerHeight + "px";
        star.style.left = Math.random() * window.innerWidth + "px";
        star.style.animationDelay = Math.random() * 5 + "s";

        starsContainer.appendChild(star);
    }
}

// ===================
// KALENDER RAMADHAN 2027
// ===================
const calendarBody = document.getElementById("calendar-body");

if (calendarBody) {
    const startDate = new Date("February 7, 2027");

    for (let i = 1; i <= 30; i++) {
        let row = document.createElement("tr");

        let date = new Date(startDate);
        date.setDate(startDate.getDate() + (i - 1));

        let tanggal = date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        let ket = "-";

        if (i >= 21 && i % 2 !== 0) {
            ket = "Lailatul Qadar";
        }

        if (i === 1) ket = "Awal Puasa";
        if (i === 30) ket = "Akhir Puasa";

        row.innerHTML = `
            <td>${i}</td>
            <td>${tanggal}</td>
            <td>${ket}</td>
        `;

        calendarBody.appendChild(row);
    }
}

// ===================
// COUNTDOWN RAMADHAN 2027
// ===================
const countdown = document.getElementById("countdown-timer");

if (countdown) {
    const ramadhan2027 = new Date("February 7, 2027");

    function updateCountdown() {
        let now = new Date();
        let diff = ramadhan2027 - now;

        if (diff <= 0) {
            countdown.innerHTML = "Ramadhan telah tiba!";
            return;
        }

        let d = Math.floor(diff / (1000 * 60 * 60 * 24));
        let h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        let m = Math.floor((diff / (1000 * 60)) % 60);
        let s = Math.floor((diff / 1000) % 60);

        countdown.innerHTML = `${d} hari ${h} jam ${m} menit ${s} detik`;
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();
}

// ===================
// AUDIO CONTROL
// ===================
function playAudio() {
    const audio = document.getElementById("takbir");
    if (audio) audio.play();
}

function pauseAudio() {
    const audio = document.getElementById("takbir");
    if (audio) audio.pause();
}

// ===================
// ANIMASI SCROLL (REVEAL)
// ===================
const elements = document.querySelectorAll("section");

function reveal() {
    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            el.style.opacity = 1;
            el.style.transform = "translateY(0)";
        }
    });
}

// SET AWAL
elements.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(50px)";
    el.style.transition = "0.8s";
});

window.addEventListener("scroll", reveal);
reveal(); // biar langsung muncul kalau sudah di viewport

// ===================
// SMOOTH SCROLL GLOBAL (FINAL)
// ===================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});