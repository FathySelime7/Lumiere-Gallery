
// =================================
// 01. SELECT ELEMENTS
// =================================

const images = Array.from(document.querySelectorAll(".item img"));

const lightContainer = document.querySelector(".light-container");
const lightboxImage = document.getElementById("lightboxImage");

const close = document.getElementById("demo");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");

const imageCounter = document.getElementById("imageCounter");

const themeToggle = document.getElementById("themeToggle");

let index = 0;


// =================================
// 02. SHOW IMAGE
// =================================

function showImage() {

    lightboxImage.src = images[index].src;
    lightboxImage.alt = images[index].alt;

    imageCounter.textContent =
        `${String(index + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

}


// =================================
// 03. OPEN LIGHTBOX
// =================================

function openLightbox(i) {

    index = i;

    showImage();

    lightContainer.classList.add("active");

    document.body.style.overflow = "hidden";

}


// =================================
// 04. CLOSE LIGHTBOX
// =================================

function closeLightbox() {

    lightContainer.classList.remove("active");

    document.body.style.overflow = "";

}


// =================================
// 05. NEXT IMAGE
// =================================

function nextImage() {

    index++;

    if (index >= images.length) {
        index = 0;
    }

    showImage();

}


// =================================
// 06. PREVIOUS IMAGE
// =================================

function prevImage() {

    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    showImage();

}


// =================================
// 07. GALLERY EVENTS
// =================================

images.forEach(function (image, i) {

    image.addEventListener("click", function () {

        openLightbox(i);

    });

});


// =================================
// 08. BUTTON EVENTS
// =================================

close.addEventListener("click", closeLightbox);

btnNext.addEventListener("click", nextImage);

btnPrev.addEventListener("click", prevImage);


// Close when clicking outside the image

lightContainer.addEventListener("click", function (e) {

    if (e.target === lightContainer) {
        closeLightbox();
    }

});


// =================================
// 09. KEYBOARD CONTROLS
// =================================

document.addEventListener("keydown", function (e) {

    if (!lightContainer.classList.contains("active")) {
        return;
    }

    if (e.key === "ArrowRight") {
        nextImage();
    }

    else if (e.key === "ArrowLeft") {
        prevImage();
    }

    else if (e.key === "Escape") {
        closeLightbox();
    }

});


// =================================
// 10. DARK / LIGHT MODE
// =================================

function setTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("galleryTheme", theme);

    if (theme === "dark") {

        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';

    } else {

        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';

    }

}


// Load Saved Theme

const savedTheme = localStorage.getItem("galleryTheme") || "dark";

setTheme(savedTheme);


// Toggle Theme

themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    setTheme(newTheme);

});
