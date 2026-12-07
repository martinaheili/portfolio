// ==========================
// RELOJ-CURSOR (página de contacto)
// Versión con <canvas> nativo: replica el comportamiento que tenía con p5.js
// (mismos tamaños, colores, retardos y animación) sin cargar la librería.
// ==========================
(() => {
  if (!document.body.classList.contains("contact-page")) return;

  const TWO_PI = Math.PI * 2;
  const HALF_PI = Math.PI / 2;
  const lerp = (a, b, t) => a + (b - a) * t;

  const FOLLOW_SPEED = 0.18;
  const SCALE_SPEED = 0.15;
  const HOVER_SCALE = 1.5;
  const NUMBER_LERP = 0.38;
  const HAND_LERP = 0.18;
  const HAND_COLOR = "rgb(255, 117, 24)";

  /* ---------- CANVAS (pantalla completa, por encima de todo, sin capturar clics) ---------- */
  const canvas = document.createElement("canvas");
  // pointer-events inline: el CSS lo usa para ocultar este canvas en móvil
  canvas.style.cssText =
    "pointer-events: none; position: absolute; left: 0px; top: 0px; z-index: 9999;";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;

  function getResponsiveRadius() {
    const w = window.innerWidth;
    if (w >= 2561 && w <= 3840) return 65; // 4K
    if (w >= 1921 && w <= 2560) return 55; // 2K / ultrawide
    return 40; // estándar
  }

  let radius = getResponsiveRadius();

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    radius = getResponsiveRadius();
  }

  resize();
  window.addEventListener("resize", resize);

  /* ---------- ESTADO ---------- */
  const targetPos = { x: width / 2, y: height / 2 };
  const currentPos = { x: width / 2, y: height / 2 };
  let targetScale = 1;
  let currentScale = 1;

  const numberStates = Array.from({ length: 12 }, () => ({ ...currentPos }));
  const handStates = Array.from({ length: 3 }, () => ({ ...currentPos }));

  /* ---------- RATÓN ---------- */
  // Igual que mouseMoved() de p5: solo se mueve sin botones pulsados
  window.addEventListener("mousemove", (e) => {
    if (e.buttons !== 0) return;
    targetPos.x = e.clientX;
    targetPos.y = e.clientY;
  });

  document.querySelectorAll("a, button, .nav-link, .project-link").forEach((el) => {
    el.addEventListener("mouseenter", () => { targetScale = HOVER_SCALE; });
    el.addEventListener("mouseleave", () => { targetScale = 1; });
  });

  /* ---------- DIBUJO ---------- */
  function strokeColor() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "rgb(255, 255, 255)"
      : "rgb(0, 0, 0)";
  }

  function drawHand(length, weight, x, y, angle) {
    ctx.strokeStyle = HAND_COLOR;
    ctx.lineWidth = weight;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    ctx.stroke();
  }

  function drawNumbers() {
    const slice = TWO_PI / 12;
    const offset = HALF_PI - (TWO_PI / 360) * 30;

    ctx.fillStyle = strokeColor();
    ctx.font = `${radius * 0.25}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < 12; i++) {
      const base = numberStates[i];
      ctx.fillText(
        String(i + 1),
        base.x + Math.cos(slice * i - offset) * radius,
        base.y + Math.sin(slice * i - offset) * radius
      );
    }
  }

  function drawHands() {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();

    const hourAngle = ((h % 12) + m / 60) / 12 * TWO_PI - HALF_PI;
    const minuteAngle = (m + s / 60) / 60 * TWO_PI - HALF_PI;
    const secondAngle = s / 60 * TWO_PI - HALF_PI;

    drawHand(radius * 0.5, 3, handStates[0].x, handStates[0].y, hourAngle);
    drawHand(radius * 0.7, 2, handStates[1].x, handStates[1].y, minuteAngle);
    drawHand(radius * 0.9, 1, handStates[2].x, handStates[2].y, secondAngle);
  }

  function frame() {
    currentPos.x = lerp(currentPos.x, targetPos.x, FOLLOW_SPEED);
    currentPos.y = lerp(currentPos.y, targetPos.y, FOLLOW_SPEED);
    currentScale = lerp(currentScale, targetScale, SCALE_SPEED);

    // Los números se persiguen en cadena; las agujas siguen al centro
    numberStates.forEach((n, i) => {
      const target = i === 0 ? currentPos : numberStates[i - 1];
      n.x = lerp(n.x, target.x, NUMBER_LERP);
      n.y = lerp(n.y, target.y, NUMBER_LERP);
    });
    handStates.forEach((hs) => {
      hs.x = lerp(hs.x, currentPos.x, HAND_LERP);
      hs.y = lerp(hs.y, currentPos.y, HAND_LERP);
    });

    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(currentPos.x, currentPos.y);
    ctx.scale(currentScale, currentScale);
    ctx.translate(-currentPos.x, -currentPos.y);

    drawNumbers();
    drawHands();

    ctx.fillStyle = HAND_COLOR;
    ctx.beginPath();
    ctx.arc(currentPos.x, currentPos.y, 4, 0, TWO_PI);
    ctx.fill();

    ctx.restore();
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
