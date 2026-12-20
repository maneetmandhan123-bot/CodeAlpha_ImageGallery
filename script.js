
const items = Array.from(document.querySelectorAll(".image"));
const filterButtons = document.querySelectorAll(".filter");

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCaption = document.getElementById("lb-caption");

const closeBtn = document.querySelector(".lb-close");
const nextBtn = document.querySelector(".lb-next");
const prevBtn = document.querySelector(".lb-prev");

let current = 0;
let previousFocus = null;
let imageTimer;

function visibleItems() {
    return items.filter((item) => !item.classList.contains("hidden"));
}

// Filter Images

filterButtons.forEach((btn) => {

    btn.addEventListener("click", () => {

        filterButtons.forEach((b) => {
            b.classList.remove("active");
            b.setAttribute("aria-pressed", "false");
        });

        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        const category = btn.dataset.filter;

        items.forEach((item) => {

            const show = category === "all" ||
                item.dataset.category === category;

            item.classList.toggle("hidden", !show);

        });

    });

});

// Show Selected Image

function showImage(index) {

    const list = visibleItems();

    if (list.length === 0) return;

    current = (index + list.length) % list.length;

    const img = list[current].querySelector("img");

    clearTimeout(imageTimer);

    lbImg.classList.add("fading");

    imageTimer = setTimeout(() => {

        lbImg.src = img.src.replace("w=600", "w=1600");
        lbImg.alt = img.alt;

        lbCaption.textContent =
            `${img.alt} (${current + 1} / ${list.length})`;

        lbImg.classList.remove("fading");

    }, 150);

}

// Open Lightbox

function openLightbox(item) {

    previousFocus = item;

    current = visibleItems().indexOf(item);

    if (current === -1) return;

    lightbox.inert = false;

    lightbox.classList.add("open");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    showImage(current);

    closeBtn.focus();

}

// Close Lightbox

function closeLightbox() {

    clearTimeout(imageTimer);

    lightbox.classList.remove("open");

    lightbox.setAttribute("aria-hidden", "true");

    lightbox.inert = true;

    document.body.style.overflow = "";

    lbImg.src = "";

    if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus();
    }

}

// Open Image on Click

items.forEach((item) => {

    item.addEventListener("click", () => {
        openLightbox(item);
    });

});

// Next and Previous Buttons

nextBtn.addEventListener("click", () => {
    showImage(current + 1);
});

prevBtn.addEventListener("click", () => {
    showImage(current - 1);
});

// Close Button

closeBtn.addEventListener("click", closeLightbox);

// Close When Clicking Outside Image

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
        closeLightbox();
    }

});

// Keyboard Controls

document.addEventListener("keydown", (e) => {

    if (!lightbox.classList.contains("open")) return;

    if (e.key === "ArrowRight") {
        showImage(current + 1);
    }

    if (e.key === "ArrowLeft") {
        showImage(current - 1);
    }

    if (e.key === "Escape") {
        closeLightbox();
    }

    if (e.key === "Tab") {

        const buttons = [
            closeBtn,
            prevBtn,
            nextBtn
        ];

        const first = buttons[0];
        const last = buttons[buttons.length - 1];

        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        }

        else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }

    }

});