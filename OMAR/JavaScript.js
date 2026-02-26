// تأثير تغيير الهيدر عند النزول
window.addEventListener('scroll', () => {
    const header = document.getElementById('mainHeader');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// نظام الأسئلة الشائعة (FAQ)
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
        const icon = item.querySelector('i');
        icon.classList.toggle('fa-plus');
        icon.classList.toggle('fa-minus');
    });
});

// تحريك العناصر عند ظهورها على الشاشة
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// --- Seamless partners marquee: duplicate once for infinite loop (no gaps) ---
document.addEventListener("DOMContentLoaded", () => {
  const marquee = document.querySelector(".marquee-content");
  if (!marquee) return;

  // Duplicate children once (keep original images untouched)
  if (!marquee.dataset.cloned) {
    marquee.innerHTML += marquee.innerHTML;
    marquee.dataset.cloned = "1";
  }
});
