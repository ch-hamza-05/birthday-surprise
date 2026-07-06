const btn = document.getElementById("surpriseBtn");
const message = document.getElementById("message");

btn.addEventListener("click", () => {
    message.innerHTML = `
    <h2>💖 Happy Birthday Madam Jii 💖</h2>
    <p>
    Wishing you endless happiness, success, good health,
    and countless beautiful smiles. 🤍✨<br><br>
    May Allah always protect you and bless every step of your life. 🤲🌸
    </p>
    `;
});
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

btn.addEventListener("click", () => {

    for(let i=0;i<150;i++){

        ctx.fillStyle=`hsl(${Math.random()*360},100%,50%)`;

        ctx.beginPath();

        ctx.arc(
            Math.random()*canvas.width,
            Math.random()*canvas.height,
            3,
            0,
            Math.PI*2
        );

        ctx.fill();
    }

});
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});
const gift = document.getElementById("gift");

gift.addEventListener("click", () => {
    gift.innerHTML = "💝";
    gift.style.transform = "scale(1.3)";
    setTimeout(() => {
        gift.innerHTML = "✨ Surprise! ✨";
        gift.style.fontSize = "40px";
    }, 600);
});
