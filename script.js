// NAVBAR MOBILE
const navbar = document.querySelector(".header .navbar");
const menuBtn = document.querySelector("#menu-btn");
const navClose = document.querySelector("#nav-close");
const header = document.querySelector(".header");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.add("active");
    });
}

if (navClose && navbar) {
    navClose.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
}

// HEADER ACTIVE SAAT SCROLL
function updateHeader() {
    if (!header) return;
    header.classList.toggle("active", window.scrollY > 0);
}

window.addEventListener("scroll", updateHeader);
window.addEventListener("load", updateHeader);


// HERO SLIDER GAMBAR + TEKS
const heroImg = document.getElementById("hero-img");
const heroTitle = document.querySelector(".hero-title");
const heroSubtitle = document.querySelector(".hero-subtitle");
const heroDesc = document.querySelector(".hero-desc");

const slides = [
    {
        image: "images/1.jpg",
        line1: "Mahakarya",
        line2: "Keindahan Lampung",
        subtitle: "Pulau Wayang • Pahawang • Sebesi • Way Kambas",
        desc: "Open Trip & Private Trip untuk kamu yang ingin menikmati laut, sunset, snorkeling, dan momen perjalanan tak terlupakan."
    },
    {
        image: "images/2.jpg",
        line1: "Explore Surga",
        line2: "Bahari Lampung",
        subtitle: "Snorkeling • Island Hopping • Healing",
        desc: "Nikmati pengalaman wisata laut terbaik bersama Funtrip Lampung dengan dokumentasi premium."
    },
    {
        image: "images/3.jpg",
        line1: "Liburan Seru",
        line2: "Bareng Teman",
        subtitle: "Open Trip • Private Trip • Gathering",
        desc: "Ciptakan momen seru bersama pasangan, keluarga, sahabat, maupun komunitasmu."
    }
];

let currentSlide = 0;

function showSlide(slideIndex) {
    if (!heroImg || !heroTitle || !heroSubtitle || !heroDesc) return;

    const slide = slides[slideIndex];

    heroImg.style.opacity = "0";
    heroTitle.style.opacity = "0";
    heroSubtitle.style.opacity = "0";
    heroDesc.style.opacity = "0";

    setTimeout(() => {
        heroImg.src = slide.image;
        heroTitle.innerHTML = `
            <span>${slide.line1}</span>
            <span>${slide.line2}</span>
        `;
        heroSubtitle.textContent = slide.subtitle;
        heroDesc.textContent = slide.desc;

        heroImg.style.opacity = "1";
        heroTitle.style.opacity = "1";
        heroSubtitle.style.opacity = "1";
        heroDesc.style.opacity = "1";
    }, 400);
}

if (heroImg && heroTitle && heroSubtitle && heroDesc) {
    showSlide(currentSlide);

    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
}


// SEARCH TRIP
function searchTrip() {
    const input = document.getElementById("tripSearch");
    if (!input) return;

    const keyword = input.value.trim().toLowerCase();

    if (keyword === "") {
        alert("Masukkan kata kunci pencarian dulu.");
        return;
    }

    if (
        keyword.includes("pahawang") ||
        keyword.includes("snorkeling") ||
        keyword.includes("open trip")
    ) {
        window.location.href = "#shop";
    } else if (
        keyword.includes("wayang") ||
        keyword.includes("sebesi") ||
        keyword.includes("way kambas")
    ) {
        window.location.href = "#destinasi";
    } else if (
        keyword.includes("watersport") ||
        keyword.includes("kano") ||
        keyword.includes("jetski")
    ) {
        window.location.href = "#watersport";
    } else {
        window.location.href = "#shop";
    }
}

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});

function openVideo(videoSrc) {
    const popup = document.getElementById("videoPopup");
    const video = document.getElementById("popupVideo");

    popup.classList.add("active");
    video.src = videoSrc;
    video.play();
}

function closeVideo() {
    const popup = document.getElementById("videoPopup");
    const video = document.getElementById("popupVideo");

    video.pause();
    video.currentTime = 0;
    video.src = "";

    popup.classList.remove("active");
}

