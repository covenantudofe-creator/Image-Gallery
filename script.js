const buttons = document.querySelectorAll(".filter-buttons button");
const items = document.querySelectorAll(".gallery-item");

buttons.forEach(button => {
  button.addEventListener("click", () => {

    // remove active class from all buttons
    buttons.forEach(btn => btn.classList.remove("active"));

    // add active to clicked button
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    items.forEach(item => {
      if (filter === "all") {
        item.style.display = "block";
      } 
      else if (item.classList.contains(filter)) {
        item.style.display = "block";
      } 
      else {
        item.style.display = "none";
      }
    });

  });
});
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");

const images = document.querySelectorAll(".gallery-item img");
let currentIndex = 0;

// open lightbox
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    currentIndex = index;
  });
});

// close lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// close when clicking outside image
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

function updateLightbox(index) {
  lightboxImg.src = images[index].src;
}

// next image
nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  currentIndex = (currentIndex + 1) % images.length;
  updateLightbox(currentIndex);
});

// previous image
prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateLightbox(currentIndex);
});