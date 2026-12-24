
const images = document.querySelectorAll(".gallery img");

let currentIndex = 0;
let visibleImages = [];

function filterImages(category) {

    images.forEach(img => {

        if (category === "all" ||
            img.dataset.category === category) {

            img.style.display = "block";

        } else {

            img.style.display = "none";
        }
    });

    document.querySelectorAll(".filters button").forEach(button => {
        const isActive = button.textContent.trim().toLowerCase() === category;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    updateImages();
}

function updateImages() {

    visibleImages = Array.from(images).filter(
        img => img.style.display !== "none"
    );
}

images.forEach(img => {

    img.addEventListener("click", function() {

        updateImages();

        currentIndex = visibleImages.indexOf(img);

        showImage();
    });
});

function showImage() {

    if (visibleImages.length === 0) return;

    document.getElementById("largeImage").src =
        visibleImages[currentIndex].src;

    document.getElementById("lightbox")
        .classList.add("show");
}

function changeImage(direction) {

    updateImages();

    currentIndex =
        (currentIndex + direction + visibleImages.length)
        % visibleImages.length;

    showImage();
}

function closeLightbox() {

    document.getElementById("lightbox")
        .classList.remove("show");
}

updateImages();