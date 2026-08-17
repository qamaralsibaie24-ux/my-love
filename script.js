/* =========================
   OPEN GIFT
========================= */

const openGift = document.getElementById("openGift");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");
const backgroundMusic = document.getElementById("backgroundMusic");

openGift.addEventListener("click", function () {

    intro.classList.add("hide");

    setTimeout(() => {

        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 800);

    /*
       المتصفحات تسمح بتشغيل الموسيقى
       بعد ضغط المستخدم على زر.
    */

    backgroundMusic.volume = 0.35;

    backgroundMusic.play().catch(() => {
        console.log("Music could not autoplay.");
    });

});


/* =========================
   LOVE COUNTER
========================= */

/*
   غيّري السنة هنا إذا كان 1/9
   المقصود به سنة مختلفة.

   حالياً نستخدم:
   1 September 2025
*/

const loveStartDate = new Date("2025-09-01T00:00:00");


function updateCounter() {

    const now = new Date();

    const difference = now - loveStartDate;

    if (difference < 0) {
        return;
    }

    const totalSeconds = Math.floor(
        difference / 1000
    );

    const days = Math.floor(
        totalSeconds / 86400
    );

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds =
        totalSeconds % 60;


    document.getElementById("days").textContent =
        days.toLocaleString("en-US");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}


updateCounter();

setInterval(
    updateCounter,
    1000
);


/* =========================
   SURPRISE
========================= */

const surpriseButton =
    document.getElementById("surpriseButton");

const surpriseMessage =
    document.getElementById("surpriseMessage");


surpriseButton.addEventListener("click", function () {

    surpriseMessage.classList.toggle("show");

    if (surpriseMessage.classList.contains("show")) {

        surpriseButton.textContent =
            "♥ أحبك FOZY";

        createHearts();

    } else {

        surpriseButton.innerHTML =
            "اضغط هنا ♡";

    }

});


/* =========================
   FLOATING HEARTS
========================= */

function createHearts() {

    for (let i = 0; i < 20; i++) {

        const heart =
            document.createElement("div");

        heart.innerHTML =
            Math.random() > 0.5
            ? "♥"
            : "♡";

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom = "-30px";

        heart.style.fontSize =
            (15 + Math.random() * 25) + "px";

        heart.style.color =
            "#a51d32";

        heart.style.zIndex =
            "10000";

        heart.style.pointerEvents =
            "none";

        heart.style.transition =
            "transform 4s linear, opacity 4s linear";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.style.transform =
                'translateY(-${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)';

            heart.style.opacity = "0";

        }, 50);

        setTimeout(() => {

            heart.remove();

        }, 4200);
    }
}