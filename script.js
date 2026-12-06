document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelector(".nav-links");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Tutup menu saat link diklik di tampilan mobile
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });

  // 2. Animasi Angka Statistik saat di-scroll
  const statNumbers = document.querySelectorAll(".stat-number");
  let statsAnimated = false;

  const animateStats = () => {
    statNumbers.forEach((stat) => {
      const target = +stat.getAttribute("data-target");
      let current = 0;
      const increment = Math.ceil(target / 40);

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          stat.textContent = `${current}%`;
          requestAnimationFrame(updateCounter);
        } else {
          stat.textContent = `${target}%`;
        }
      };
      updateCounter();
    });
  };

  const statsSection = document.getElementById("statistik");
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !statsAnimated) {
        animateStats();
        statsAnimated = true;
      }
    },
    { threshold: 0.3 }
  );

  if (statsSection) {
    observer.observe(statsSection);
  }

  // 3. Filter Kategori Rekomendasi Buku
  const filterButtons = document.querySelectorAll(".filter-btn");
  const bookCards = document.querySelectorAll(".book-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Ubah tombol aktif
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      bookCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
});
