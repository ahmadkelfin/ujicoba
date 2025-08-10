document.addEventListener("DOMContentLoaded", () => {
  // kode pencarian sudah ada di sini

  // Modal event untuk agenda
  const modal = document.getElementById("agendaModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalContent = document.getElementById("modalContent");
  const closeModalBtn = document.getElementById("closeModal");

  document.querySelectorAll(".agenda-item").forEach(item => {
    item.addEventListener("click", () => {
      const title = item.getAttribute("data-title");
      const content = item.getAttribute("data-content");

      modalTitle.textContent = title;
      modalContent.textContent = content;

      modal.classList.remove("hidden");
    });
  });

  closeModalBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  // Tutup modal kalau klik di luar konten
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
    }
  });
});
