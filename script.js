/* ========================= */
/* PASSWORD */
/* ========================= */
const unlockButton =
    document.getElementById("unlockButton");
const passwordInput =
    document.getElementById("passwordInput");
const wrongPassword =
    document.getElementById("wrongPassword");
unlockButton.addEventListener("click", function () {
    const password =
        passwordInput.value;
    if (password === "بحبك") {
        document.getElementById(
            "passwordScreen"
        ).style.display = "none";
    } else {
        wrongPassword.textContent =
            "Wrong password 💗";
        passwordInput.value = "";
    }
});
/* ENTER KEY */
passwordInput.addEventListener(
    "keydown",
    function(event) {
        if (event.key === "Enter") {
            unlockButton.click();
        }
    }
);
/* ========================= */
/* SURPRISE BUTTON */
/* ========================= */
const startButton =
    document.getElementById("startButton");
const surprise =
    document.getElementById("surprise");
startButton.addEventListener(
    "click",
    function() {
        surprise.classList.remove("hidden");
        startButton.style.display =
            "none";
        surprise.scrollIntoView({
            behavior: "smooth"
        });
    }
);
/* ========================= */
/* FLOATING HEARTS */
/* ========================= */
function createHeart() {
    const heart =
        document.createElement("div");
    heart.classList.add(
        "floating-heart"
    );
    heart.innerHTML = "♥";
    heart.style.left =
        Math.random() * 100 + "vw";
    heart.style.animationDuration =
        (4 + Math.random() * 5) + "s";
    heart.style.fontSize =
        (12 + Math.random() * 20) + "px";
    document.body.appendChild(heart);
    setTimeout(
        function() {
            heart.remove();
        },
        9000
    );
}
setInterval(
    createHeart,
    500
);