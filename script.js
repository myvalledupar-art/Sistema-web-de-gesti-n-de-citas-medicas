// Simula almacenamiento de usuarios y citas
document.addEventListener("DOMContentLoaded", () => {
  const registroForm = document.getElementById("registroForm");
  const loginForm = document.getElementById("loginForm");
  const citaForm = document.getElementById("citaForm");

  if (registroForm) {
    registroForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Usuario registrado exitosamente ✅");
      window.location.href = "login.html";
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Inicio de sesión correcto ✅");
      window.location.href = "paciente.html";
    });
  }

  if (citaForm) {
    citaForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Cita agendada correctamente 📅");
      window.location.href = "paciente.html";
    });
  }

  // Ripple effect: crea un elemento .ripple-effect donde se hizo clic
  document.addEventListener('click', (e) => {
    const el = e.target.closest('.btn, button, input[type="button"], input[type="submit"]');
    if (!el) return;

    // Añadir clase de rebote (se elimina tras la animación)
    el.classList.remove('btn-bounce');
    // Forzar reflow para reiniciar la animación si el usuario hace clic rápidamente
    // eslint-disable-next-line no-unused-expressions
    void el.offsetWidth;
    el.classList.add('btn-bounce');
    setTimeout(() => el.classList.remove('btn-bounce'), 520);

    // Añadir estado presionado corto para el relieve
    el.classList.add('btn-pressed');
    setTimeout(() => el.classList.remove('btn-pressed'), 180);

    // Evitar crear ripples dentro de inputs que no estén visibles
    const rect = el.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';

    // tamaño basado en la mayor dimensión del botón
    const size = Math.max(rect.width, rect.height) * 1.6;
    ripple.style.width = ripple.style.height = size + 'px';

    // posición relativa al elemento
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';

    // Añadir y forzar la animación
    el.appendChild(ripple);
    // Forzar frame para que la transición pueda animar desde scale(0) a scale(1)
    requestAnimationFrame(() => {
      ripple.classList.add('ripple-active');
    });

    // Eliminar después de la animación
    setTimeout(() => {
      ripple.remove();
    }, 700);
  });
});
