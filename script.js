// ==============================
// PEMBUKA WEBSITE
// ==============================

const introScreen = document.getElementById("introScreen");
const enterButton = document.getElementById("enterButton");

if (introScreen && enterButton) {
    enterButton.addEventListener("click", () => {
        introScreen.classList.add("hidden");
    });
}

// ==============================
// NAVIGASI HP
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

function closeNavigation() {
    if (!navigation || !menuToggle) return;

    navigation.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-label", "Buka navigasi");
}

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        const isActive = navigation.classList.toggle("active");

        menuToggle.textContent = isActive ? "×" : "☰";
        menuToggle.setAttribute(
            "aria-label",
            isActive ? "Tutup navigasi" : "Buka navigasi"
        );
    });

    document.querySelectorAll(".navigation a").forEach(link => {
        link.addEventListener("click", closeNavigation);
    });
}

// ==============================
// PENCARIAN DAN FILTER BERITA
// ==============================

const newsSearch = document.getElementById("newsSearch");
const newsFilter = document.getElementById("newsFilter");
const newsCards = document.querySelectorAll(".news-card");
const emptyMessage = document.getElementById("emptyMessage");

function filterNews() {
    if (!newsSearch || !newsFilter || !emptyMessage) return;

    const keyword = newsSearch.value.toLowerCase().trim();
    const category = newsFilter.value;
    let visibleCount = 0;

    newsCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category || "";

        const matchesKeyword = text.includes(keyword);
        const matchesCategory = category === "semua" || cardCategory === category;

        if (matchesKeyword && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    emptyMessage.style.display = visibleCount === 0 ? "block" : "none";
}

if (newsSearch && newsFilter) {
    newsSearch.addEventListener("input", filterNews);
    newsFilter.addEventListener("change", filterNews);
}

// ==============================
// MODAL BERITA DAN PENGUMUMAN
// ==============================

const newsModal = document.getElementById("newsModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalImage = document.getElementById("modalImage");
const closeNewsModal = document.getElementById("closeNewsModal");

function openInformation(title, description, image = "") {
    if (!newsModal || !modalTitle || !modalDescription) return;

    modalTitle.textContent = title || "Informasi";
    modalDescription.textContent = description || "";

    if (modalImage) {
        if (image) {
            modalImage.src = image;
            modalImage.alt = title || "Gambar informasi";
            modalImage.classList.remove("hidden");
        } else {
            modalImage.src = "";
            modalImage.classList.add("hidden");
        }
    }

    newsModal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeNews() {
    if (!newsModal) return;

    newsModal.classList.remove("show");

    if (modalImage) {
        modalImage.src = "";
        modalImage.classList.add("hidden");
    }

    if (!imageModal || !imageModal.classList.contains("show")) {
        document.body.style.overflow = "";
    }
}

if (closeNewsModal) {
    closeNewsModal.addEventListener("click", closeNews);
}

if (newsModal) {
    newsModal.addEventListener("click", event => {
        if (event.target === newsModal) {
            closeNews();
        }
    });
}

// Tombol Baca Selengkapnya pada berita
document.querySelectorAll(".read-more").forEach(button => {
    button.addEventListener("click", () => {
        openInformation(
            button.dataset.title,
            button.dataset.description,
            button.dataset.image || ""
        );
    });
});

// Pengumuman dan program kerja
document.querySelectorAll("[data-title][data-description]").forEach(item => {
    if (item.classList.contains("read-more")) return;

    item.addEventListener("click", () => {
        openInformation(
            item.dataset.title,
            item.dataset.description,
            item.dataset.image || ""
        );
    });
});

// ==============================
// GALERI FOTO
// ==============================

const galleryItems = document.querySelectorAll(".gallery-item");
const imageModal = document.getElementById("imageModal");
const expandedImage = document.getElementById("expandedImage");
const closeImageModal = document.getElementById("closeImageModal");

function closeImage() {
    if (!imageModal) return;

    imageModal.classList.remove("show");

    if (expandedImage) {
        expandedImage.src = "";
    }

    if (!newsModal || !newsModal.classList.contains("show")) {
        document.body.style.overflow = "";
    }
}

galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        const imageSource = item.dataset.image || item.querySelector("img")?.src || "";

        if (!imageSource || !imageModal || !expandedImage) return;

        expandedImage.src = imageSource;
        imageModal.classList.add("show");
        document.body.style.overflow = "hidden";
    });
});

if (closeImageModal) {
    closeImageModal.addEventListener("click", closeImage);
}

if (imageModal) {
    imageModal.addEventListener("click", event => {
        if (event.target === imageModal) {
            closeImage();
        }
    });
}

// ==============================
// VIDEO DIPERBESAR
// ==============================

const videoButton = document.getElementById("videoButton");
const videoModal = document.getElementById("videoModal");
const expandedVideo = document.getElementById("expandedVideo");
const closeVideoModal = document.getElementById("closeVideoModal");

function closeVideo() {
    if (!videoModal) return;

    videoModal.classList.remove("show");

    if (expandedVideo) {
        expandedVideo.pause();
    }

    document.body.style.overflow = "";
}

if (videoButton && videoModal && expandedVideo) {
    videoButton.addEventListener("click", () => {
        videoModal.classList.add("show");
        document.body.style.overflow = "hidden";
        expandedVideo.play().catch(() => {});
    });
}

if (closeVideoModal) {
    closeVideoModal.addEventListener("click", closeVideo);
}

if (videoModal) {
    videoModal.addEventListener("click", event => {
        if (event.target === videoModal) {
            closeVideo();
        }
    });
}

// ==============================
// TUTUP MODAL DENGAN ESCAPE
// ==============================

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    if (newsModal && newsModal.classList.contains("show")) {
        closeNews();
    }

    if (imageModal && imageModal.classList.contains("show")) {
        closeImage();
    }

    if (videoModal && videoModal.classList.contains("show")) {
        closeVideo();
    }
});

// ==============================
// GAMBAR CADANGAN
// ==============================

document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
        img.style.visibility = "hidden";

        if (img.parentElement) {
            img.parentElement.classList.add("image-unavailable");
        }
    });
});