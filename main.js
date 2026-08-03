document.getElementById("y").textContent = new Date().getFullYear();

document.addEventListener("DOMContentLoaded", () => {
  if (!window.particlesJS) return;
  particlesJS("particles-js", {
    particles: {
      number: { value: 55, density: { enable: true, value_area: 900 } },
      color: { value: "#39b54a" },
      shape: { type: "circle" },
      opacity: { value: 0.35, random: true },
      size: { value: 2.5, random: true },
      line_linked: {
        enable: true,
        distance: 140,
        color: "#39b54a",
        opacity: 0.16,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1.4,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out",
        bounce: false,
      },
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "grab" },
        onclick: { enable: true, mode: "push" },
        resize: true,
      },
      modes: {
        grab: { distance: 130, line_linked: { opacity: 0.45 } },
        push: { particles_nb: 3 },
      },
    },
    retina_detect: true,
  });
});
