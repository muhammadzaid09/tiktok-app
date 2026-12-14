const photoInput = document.getElementById("photoInput");
const profileImg = document.getElementById("profileImg");
const copyBtns = document.querySelectorAll(".copy-btn");
const shareBtn = document.getElementById("shareBtn");
const installBtn = document.getElementById("installBtn");
const installModal = document.getElementById("installModal");
const closeModal = document.getElementById("closeModal");
const toast = document.getElementById("toast");

// Show Toast Helper
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// Load saved profile picture from LocalStorage
const savedAvatar = localStorage.getItem("zaid_profile_avatar");
if (savedAvatar) {
  profileImg.src = savedAvatar;
}

// Upload & Save Profile Picture
photoInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const imageData = e.target.result;
    profileImg.src = imageData;
    localStorage.setItem("zaid_profile_avatar", imageData);
    showToast("Profile photo updated!");
  };
  reader.readAsDataURL(file);
});

// Copy TikTok Username
copyBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const username = btn.getAttribute("data-username");
    navigator.clipboard.writeText(username).then(() => {
      showToast(`Copied ${username}`);
    });
  });
});

// Share Hub Link
shareBtn.addEventListener("click", async () => {
  const shareData = {
    title: "Zaid Malik | TikTok Creator Hub",
    text: "Follow Zaid Malik's 3 TikTok accounts!",
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (err) {
      // User cancelled share
    }
  } else {
    navigator.clipboard.writeText(window.location.href);
    showToast("Hub link copied!");
  }
});

// Install Modal Controls
installBtn.addEventListener("click", () => {
  installModal.classList.remove("hidden");
});

closeModal.addEventListener("click", () => {
  installModal.classList.add("hidden");
});

installModal.addEventListener("click", (e) => {
  if (e.target === installModal) {
    installModal.classList.add("hidden");
  }
});