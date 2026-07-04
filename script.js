const text = "💖 Happy Birthday Madam Jii! 💖\n\nMay Allah always keep you smiling, protect you from every sadness, bless you with endless happiness, success, peace and lots of beautiful moments. Ameen. 🤲🌸";

document.getElementById("surpriseBtn").addEventListener("click", function () {

    let i = 0;
    const message = document.getElementById("message");
    message.innerHTML = "";

    const typing = setInterval(() => {

        if (i < text.length) {

            message.innerHTML += text.charAt(i);

            i++;

        } else {

            clearInterval(typing);

        }

    }, 40);

});