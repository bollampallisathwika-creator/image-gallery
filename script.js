// Select all gallery images
const images =
document.querySelectorAll(".gallery img");

// Current image index
let currentIndex = 0;

/* Open Lightbox */
function openLightbox(index) {

  currentIndex = index;

  document
    .getElementById("lightbox")
    .style.display = "flex";

  showImage();
}

/* Close Lightbox */
function closeLightbox() {

  document
    .getElementById("lightbox")
    .style.display = "none";
}

/* Show Current Image */
function showImage() {

  const imgSrc =
  images[currentIndex].src;

  document
    .getElementById("lightbox-img")
    .src = imgSrc;
}

/* Next / Previous */
function changeSlide(step) {

  currentIndex += step;

  // If less than first image
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  // If greater than last image
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  showImage();
}

/* Filter Images */
function filterImages(category) {

  images.forEach(img => {

    if (
      category === "all" ||
      img.classList.contains(category)
    ) {

      img.style.display = "block";

    } else {

      img.style.display = "none";
    }

  });

}