// ===== 1. Animação fade-in =====
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));
});

// ===== 2. Enviar Formulário =====
const scriptURL = "COLE_AQUI_A_URL_DO_APPS_SCRIPT";
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const formData = {
      nome: form.nome.value,
      email: form.email.value,
      mensagem: form.mensagem.value
    };
    if (statusEl) statusEl.textContent = "Enviando...";

    fetch(scriptURL, {
      method: "POST",
      body: JSON.stringify(formData)
    })
      .then(r => {
        if (r.ok) {
          if (statusEl) statusEl.textContent = "✅ Mensagem enviada com sucesso!";
          form.reset();
        } else {
          if (statusEl) statusEl.textContent = "❌ Erro ao enviar, tente novamente.";
        }
      })
      .catch(() => {
        if (statusEl) statusEl.textContent = "❌ Erro de conexão.";
      });
  });
}

// ===== 3. Carrossel de Depoimentos =====
document.addEventListener("DOMContentLoaded", function() {
  const testimonials = document.querySelectorAll(".testimonial-card");
  let currentIndex = 0;

  function showTestimonial(index) {
    testimonials.forEach((card, i) => {
      card.classList.toggle("active", i === index);
    });
  }

  showTestimonial(currentIndex);

  setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  }, 3000);
});

// ===== 4. VIDEOS =====
const videoCards = document.querySelectorAll('.video-card');
const overlay = document.getElementById('video-overlay');
const player = document.getElementById('video-player');
const closeBtn = document.querySelector('.close-btn');

// Ao clicar no card, abre overlay com vídeo
videoCards.forEach(card => {
  card.addEventListener('click', () => {
    const videoSrc = card.getAttribute('data-video');
    player.src = videoSrc;
    overlay.style.display = 'flex';
    player.play();
  });
});

// Fechar overlay
closeBtn.addEventListener('click', () => {
  overlay.style.display = 'none';
  player.pause();
  player.src = '';
});

// Fechar clicando fora do vídeo
overlay.addEventListener('click', e => {
  if(e.target === overlay){
    overlay.style.display = 'none';
    player.pause();
    player.src = '';
  }
});


// ===== 5. Rolagem suave para links internos =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute("href"));
    if (destino) {
      const offsetTop = destino.offsetTop; // posição do destino

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth" // garante a animação suave
      });
    }
  });
});
