const typing = document.getElementById("typing");
const surpriseBtn = document.getElementById("surpriseBtn");
const surprisePage = document.getElementById("surprisePage");
const backBtn = document.getElementById("backBtn");
const container = document.querySelector(".container");
const giftBox = document.getElementById("giftBox");

// Open Surprise
surpriseBtn.addEventListener("click", () => {

    const countdown = document.getElementById("countdown");
    const countNumber = document.getElementById("countNumber");

    countdown.classList.remove("hidden");

    let count = 3;

    countNumber.innerHTML = count;

    const timer = setInterval(() => {

        count--;

        if(count > 0){
            countNumber.innerHTML = count;
        }else{

            clearInterval(timer);

            countdown.classList.add("hidden");

            container.style.display = "none";
            surprisePage.classList.remove("hidden");
            surprisePage.classList.add("fade-in");

            celebrate();
            typeMessage();
        }

    },1000);

});

// Back Button
backBtn.addEventListener("click", () => {
    surprisePage.classList.add("hidden");
    container.style.display = "block";
});

// Gift Click
giftBox.addEventListener("click", () => {
    giftBox.innerHTML = "💖";
    alert("🎉 Surprise! Happy Birthday Madam Ji! ❤️🎂");
});

// =================== Floating Hearts ===================
function createHeart() {
    const hearts = document.getElementById("hearts");
    if (!hearts) return;

    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 500);

// =================== Confetti ===================
const confetti = document.getElementById("confetti");
let ctx = null;

if (confetti) {
    ctx = confetti.getContext("2d");
    confetti.width = window.innerWidth;
    confetti.height = window.innerHeight;
}

function celebrate() {
    if (!ctx) return;

    for (let i = 0; i < 150; i++) {
        ctx.fillStyle = `hsl(${Math.random() * 360},100%,50%)`;
        ctx.beginPath();
        ctx.arc(
            Math.random() * confetti.width,
            Math.random() * confetti.height,
            3,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }

    setTimeout(() => {
        ctx.clearRect(0, 0, confetti.width, confetti.height);
    }, 2000);
}

// =================== Typing Effect ===================
const message =
"Happy Birthday Madam Ji! ❤️🎂 May Allah bless you with endless happiness, success, good health and beautiful moments. Thank you for being such a wonderful person. Stay happy and keep smiling always. 🌹✨";

function typeMessage() {
    if (!typing) return;

    typing.innerHTML = "";
    let i = 0;

    const timer = setInterval(() => {
        typing.innerHTML += message.charAt(i);
        i++;

        if (i >= message.length) {
            clearInterval(timer);
        }
    }, 45);
}

console.log("Script Loaded");
function createBalloon() {
    const balloons = document.getElementById("balloons");
    if (!balloons) return;

    const balloon = document.createElement("div");
    balloon.className = "balloon";

    const colors = [
        "#ff4d6d",
        "#4dabf7",
        "#ffd43b",
        "#69db7c",
        "#b197fc",
        "#ff922b"
    ];

    balloon.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    balloon.style.left = Math.random() * 100 + "vw";

    balloons.appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    }, 8000);
}

setInterval(createBalloon, 1200);function createStar() {
    const stars = document.getElementById("stars");
    if (!stars) return;

    const star = document.createElement("div");
    star.className = "star";
    star.innerHTML = "✨";

    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";

    stars.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 2000);
}

setInterval(createStar, 300);
const cake = document.querySelector(".cake");

if (cake) {
    cake.addEventListener("click", () => {
        cake.innerHTML = "🎉";
        alert("🎂 Happy Birthday Madam Ji! May Allah always keep you smiling. ❤️");
    });
}
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");

        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 1000);

    }, 2500);
});
function createRose() {
    const roses = document.getElementById("roses");
    if (!roses) return;

    const rose = document.createElement("div");
    rose.className = "rose";
    rose.innerHTML = "🌹";

    rose.style.left = Math.random() * 100 + "vw";
    rose.style.animationDuration = (6 + Math.random() * 4) + "s";

    roses.appendChild(rose);

    setTimeout(() => {
        rose.remove();
    }, 10000);
}

setInterval(createRose, 1200);
const letterBtn = document.getElementById("letterBtn");
const letter = document.getElementById("letter");
const galleryBtn = document.getElementById("galleryBtn");
if(letterBtn && letter){

    letterBtn.addEventListener("click",()=>{

        letter.classList.toggle("hidden");

        if(letter.classList.contains("hidden")){
            letterBtn.innerHTML="✉️";
        }else{
            letterBtn.innerHTML="💌";
        }

    });

}
const quotes = [
    "🌹 You have the most beautiful smile.",
    "✨ Stay blessed forever.",
    "❤️ You are truly a wonderful person.",
    "🌸 May Allah always keep you happy.",
    "🎂 Happy Birthday Madam Ji!"
];

const quoteBox = document.getElementById("quotes");

let quoteIndex = 0;

if (quoteBox) {
    quoteBox.innerHTML = quotes[0];

    setInterval(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        quoteBox.innerHTML = quotes[quoteIndex];
    }, 3000);
}
// ================= Memory Gallery =================

const gallery = document.getElementById("gallery");
const galleryImage = document.getElementById("galleryImage");
const closeGallery = document.getElementById("closeGallery");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const images = [
    "photo.jpg",
    "photo1.jpg",
    "photo2.jpg"
];

let currentImage = 0;

if (galleryBtn && gallery) {

    galleryBtn.addEventListener("click", () => {
        gallery.classList.remove("hidden");
        galleryImage.src = images[currentImage];
    });

}

if (closeGallery) {

    closeGallery.addEventListener("click", () => {
        gallery.classList.add("hidden");
    });

}

if (nextBtn) {

    nextBtn.addEventListener("click", () => {
        currentImage = (currentImage + 1) % images.length;
        galleryImage.src = images[currentImage];
    });

}

if (prevBtn) {

    prevBtn.addEventListener("click", () => {
        currentImage =
            (currentImage - 1 + images.length) % images.length;
        galleryImage.src = images[currentImage];
    });

}
// ========= Auto Slideshow =========

let slideInterval;

function startSlideshow() {

    slideInterval = setInterval(() => {

        currentImage = (currentImage + 1) % images.length;

        galleryImage.src = images[currentImage];

    }, 3000);

}

function stopSlideshow() {

    clearInterval(slideInterval);

}

if (galleryBtn && gallery) {

    galleryBtn.addEventListener("click", () => {

        gallery.classList.remove("hidden");

        galleryImage.src = images[currentImage];

        startSlideshow();

    });

}

if (closeGallery) {

    closeGallery.addEventListener("click", () => {

        gallery.classList.add("hidden");

        stopSlideshow();

    });

}
// ========= Cursor Sparkle =========

document.addEventListener("mousemove",(e)=>{

    const sparkle=document.createElement("div");

    sparkle.className="sparkle";

    sparkle.innerHTML="✨";

    sparkle.style.left=e.clientX+"px";
    sparkle.style.top=e.clientY+"px";

    document.body.appendChild(sparkle);

    setTimeout(()=>{
        sparkle.remove();
    },800);

});