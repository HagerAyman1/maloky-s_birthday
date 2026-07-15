const openBtn = document.getElementById("openBtn");
const giftBox = document.querySelector(".gift-box");

const welcomePage = document.getElementById("welcomePage");
const memoryPage = document.getElementById("memoryPage");

const photoSection = document.getElementById("photoSection");
const letterSection = document.getElementById("letterSection");

const typing = document.getElementById("typing");

const message = `Dear Maloky,

    Happy Birthday! 🎂

    I made this little surprise because I wanted to make you smile today.

I hope this year brings you happiness, success and beautiful memories.

Never stop smiling.

Happy Birthday 🤍`;

openBtn.onclick = () => {

    giftBox.classList.add("open");

    openBtn.disabled = true;

    openBtn.innerHTML = "Opening... 🎀";

    setTimeout(() => {

        welcomePage.style.display = "none";

        memoryPage.style.display = "flex";

        setTimeout(() => {

            photoSection.style.display = "none";

            letterSection.style.display = "block";

            typeMessage();

        }, 4000);

    }, 1200);

};

function typeMessage() {

    let i = 0;

    function write() {

        if (i < message.length) {

            typing.innerHTML += message.charAt(i);

            i++;

            setTimeout(write, 45);

        }

    }

    write();

}