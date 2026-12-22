(() => {
  const canvas = document.querySelector("#machine-canvas");
  const button = document.querySelector("#reveal-button");
  const note = document.querySelector("#challenge-note");
  const context = canvas?.getContext("2d");

  if (!canvas || !context || !button || !note) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let animationFrame = 0;
  let startTime = 0;

  const colors = {
    line: "#849575",
    brightLine: "#c4e478",
    muted: "#758171",
    ink: "#dce6d0",
    ball: "#d5a750",
    ballLight: "#ffe5a0",
    bg: "#142018",
  };

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    drawScene(0);
  }

  function drawScene(timestamp) {
    if (!width || !height) return;

    const ctx = context;
    const scale = Math.min(width / 500, height / 350);
    const offsetX = (width - 500 * scale) / 2;
    const offsetY = (height - 350 * scale) / 2;
    const elapsed = timestamp ? (timestamp - startTime) / 1000 : 0;
    const progress = reducedMotion.matches ? 0.55 : (elapsed % 8) / 8;

    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    drawGuides(ctx);
    drawMachine(ctx);
    drawLabels(ctx);
    drawBall(ctx, progress);

    ctx.restore();

    if (!reducedMotion.matches) {
      animationFrame = window.requestAnimationFrame(drawScene);
    }
  }

  function drawGuides(ctx) {
    ctx.save();
    ctx.setLineDash([2, 7]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(196, 228, 120, 0.12)";
    ctx.beginPath();
    ctx.moveTo(46, 300);
    ctx.lineTo(454, 300);
    ctx.moveTo(46, 70);
    ctx.lineTo(46, 300);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "rgba(196, 228, 120, 0.38)";
    for (let x = 46; x <= 454; x += 34) {
      ctx.fillRect(x - 1, 299, 2, 2);
    }
  }

  function drawMachine(ctx) {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Silo
    ctx.fillStyle = "rgba(196, 228, 120, 0.04)";
    ctx.strokeStyle = colors.line;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(65, 50);
    ctx.lineTo(145, 50);
    ctx.lineTo(145, 120);
    ctx.lineTo(124, 147);
    ctx.lineTo(124, 169);
    ctx.lineTo(86, 169);
    ctx.lineTo(86, 147);
    ctx.lineTo(65, 120);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(196, 228, 120, 0.28)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(74, 59);
    ctx.lineTo(136, 59);
    ctx.stroke();

    // Chute path and support frame
    ctx.strokeStyle = "rgba(132, 149, 117, 0.36)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(105, 169);
    ctx.lineTo(105, 211);
    ctx.lineTo(238, 211);
    ctx.lineTo(238, 258);
    ctx.lineTo(365, 258);
    ctx.lineTo(365, 205);
    ctx.stroke();

    ctx.strokeStyle = colors.line;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(124, 169);
    ctx.lineTo(124, 202);
    ctx.lineTo(251, 202);
    ctx.lineTo(251, 247);
    ctx.lineTo(378, 247);
    ctx.stroke();
    ctx.strokeStyle = "rgba(196, 228, 120, 0.58)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(124, 166);
    ctx.lineTo(124, 198);
    ctx.lineTo(251, 198);
    ctx.lineTo(251, 243);
    ctx.lineTo(378, 243);
    ctx.stroke();

    // Supports
    ctx.strokeStyle = "rgba(132, 149, 117, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(155, 202);
    ctx.lineTo(155, 274);
    ctx.moveTo(139, 274);
    ctx.lineTo(171, 274);
    ctx.moveTo(316, 247);
    ctx.lineTo(316, 274);
    ctx.moveTo(300, 274);
    ctx.lineTo(332, 274);
    ctx.stroke();

    // Target
    ctx.fillStyle = "rgba(196, 228, 120, 0.09)";
    ctx.strokeStyle = colors.brightLine;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(403, 211);
    ctx.lineTo(453, 211);
    ctx.lineTo(453, 281);
    ctx.quadraticCurveTo(453, 292, 442, 292);
    ctx.lineTo(414, 292);
    ctx.quadraticCurveTo(403, 292, 403, 281);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(196, 228, 120, 0.34)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(406, 220);
    ctx.lineTo(450, 220);
    ctx.stroke();

    // Small pivot on the second chute
    ctx.fillStyle = colors.bg;
    ctx.strokeStyle = colors.brightLine;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(251, 243, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function drawLabels(ctx) {
    ctx.font = "10px 'DM Mono', monospace";
    ctx.fillStyle = colors.muted;
    ctx.fillText("SILO 01", 65, 36);
    ctx.fillText("TRANSFER CHUTE", 180, 184);
    ctx.fillText("TARGET", 403, 203);

    ctx.strokeStyle = "rgba(196, 228, 120, 0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(103, 39);
    ctx.lineTo(103, 47);
    ctx.moveTo(425, 205);
    ctx.lineTo(425, 211);
    ctx.stroke();

    ctx.fillStyle = "rgba(196, 228, 120, 0.55)";
    ctx.font = "9px 'DM Mono', monospace";
    ctx.fillText("G", 84, 189);
    ctx.beginPath();
    ctx.moveTo(90, 187);
    ctx.lineTo(90, 202);
    ctx.moveTo(87, 198);
    ctx.lineTo(90, 202);
    ctx.lineTo(93, 198);
    ctx.stroke();
  }

  function drawBall(ctx, progress) {
    const points = [
      [105, 95],
      [105, 165],
      [124, 198],
      [251, 198],
      [251, 243],
      [378, 243],
      [411, 253],
      [428, 258],
    ];
    const lengths = [];
    let totalLength = 0;

    for (let index = 0; index < points.length - 1; index += 1) {
      const dx = points[index + 1][0] - points[index][0];
      const dy = points[index + 1][1] - points[index][1];
      const length = Math.hypot(dx, dy);
      lengths.push(length);
      totalLength += length;
    }

    let remaining = progress * totalLength;
    let ballX = points[0][0];
    let ballY = points[0][1];

    for (let index = 0; index < lengths.length; index += 1) {
      const segmentLength = lengths[index];
      if (remaining <= segmentLength) {
        const ratio = segmentLength === 0 ? 0 : remaining / segmentLength;
        ballX = points[index][0] + (points[index + 1][0] - points[index][0]) * ratio;
        ballY = points[index][1] + (points[index + 1][1] - points[index][1]) * ratio;
        break;
      }
      remaining -= segmentLength;
      ballX = points[index + 1][0];
      ballY = points[index + 1][1];
    }

    const glow = ctx.createRadialGradient(ballX, ballY, 2, ballX, ballY, 24);
    glow.addColorStop(0, "rgba(255, 220, 139, 0.30)");
    glow.addColorStop(1, "rgba(255, 220, 139, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(ballX, ballY, 24, 0, Math.PI * 2);
    ctx.fill();

    const gradient = ctx.createRadialGradient(ballX - 4, ballY - 5, 1, ballX, ballY, 10);
    gradient.addColorStop(0, colors.ballLight);
    gradient.addColorStop(0.42, colors.ball);
    gradient.addColorStop(1, "#805a27");
    ctx.fillStyle = gradient;
    ctx.strokeStyle = "#f4d184";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(ballX, ballY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 250, 225, 0.8)";
    ctx.beginPath();
    ctx.arc(ballX - 2.5, ballY - 3, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    note.hidden = isExpanded;
    button.querySelector("span:first-child").textContent = isExpanded
      ? "Meet the challenge"
      : "Hide the challenge";
  });

  window.addEventListener("resize", resizeCanvas);
  reducedMotion.addEventListener?.("change", () => {
    window.cancelAnimationFrame(animationFrame);
    startTime = performance.now();
    drawScene(0);
  });

  startTime = performance.now();
  resizeCanvas();
})();
