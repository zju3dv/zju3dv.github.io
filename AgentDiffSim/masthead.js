(() => {
  const canvas = document.getElementById('masthead-motion');
  const context = canvas.getContext('2d');
  if (!context) return;

  const title = document.createRange();
  title.selectNodeContents(document.getElementById('paper-title'));
  const details = document.querySelector('.hero-details');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wideMasthead = window.matchMedia('(min-width: 80rem)');
  const palette = getComputedStyle(canvas);
  const guide = palette.getPropertyValue('--line').trim();
  const observation = palette.getPropertyValue('--blue-30').trim();
  const simulation = palette.getPropertyValue('--blue-60').trim();
  const tileFront = palette.getPropertyValue('--blue-10').trim();
  const tileSide = palette.getPropertyValue('--blue-20').trim();
  const tileTop = palette.getPropertyValue('--paper').trim();
  const tileInk = palette.getPropertyValue('--blue-90').trim();
  const displayFont = palette.getPropertyValue('--display').trim();
  const turn = Math.PI * 2;
  const dominoTitle = Array.from(details.querySelector('.project-name').textContent);
  const dominoThickness = .2;
  const dominoHeight = 1.65;
  const dominoHalfWidth = .51;
  const dominoCorners = [
    [-dominoThickness, -dominoHalfWidth, 0], [0, -dominoHalfWidth, 0],
    [0, dominoHalfWidth, 0], [-dominoThickness, dominoHalfWidth, 0],
    [-dominoThickness, -dominoHalfWidth, dominoHeight], [0, -dominoHalfWidth, dominoHeight],
    [0, dominoHalfWidth, dominoHeight], [-dominoThickness, dominoHalfWidth, dominoHeight]
  ];
  const dominoFaces = [
    { corners: [0, 4, 7, 3], color: tileFront, lettered: true },
    { corners: [0, 1, 5, 4], color: tileSide },
    { corners: [3, 7, 6, 2], color: tileSide },
    { corners: [1, 2, 6, 5], color: tileFront },
    { corners: [4, 5, 6, 7], color: tileTop },
    { corners: [0, 3, 2, 1], color: tileSide }
  ];

  let width = 0;
  let height = 0;
  let artRight;
  let cradleSpan;
  let cradleY;
  let dominoSpan;
  let elapsed = 0;
  let previousTime;
  let frame;
  let inView = false;

  function line(x1, y1, x2, y2, color) {
    context.strokeStyle = color;
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
  }

  function dot(x, y, radius, color) {
    context.fillStyle = color;
    context.beginPath();
    context.arc(x, y, radius, 0, turn);
    context.fill();
  }

  function cradleLength(span) {
    return Math.min(93, span * .355);
  }

  function drawCradle(phase, observed, simulated, x, pivotY, span) {
    const radius = Math.min(11.25, span * .04);
    const pitch = 2 * radius + .5;
    const left = x + span * .29;
    const right = left + pitch * 4;
    const length = cradleLength(span);
    const halfTurn = Math.PI / 2;

    line(left - radius * 1.6, pivotY, right + radius * 1.6, pivotY, guide);
    context.strokeStyle = guide;
    context.beginPath();
    context.arc(left, pivotY, length, halfTurn, halfTurn + .72);
    context.moveTo(right + length * Math.sin(.72), pivotY + length * Math.cos(.72));
    context.arc(right, pivotY, length, halfTurn - .72, halfTurn);
    context.stroke();

    // Successive silhouettes trace the swing of whichever end ball was moving.
    for (let step = 5; step > 0; step -= 1) {
      const preceding = .72 * Math.sin(phase - step * .17);
      const pivotX = preceding > 0 ? left : right;
      const angle = -preceding;
      context.globalAlpha = .55 - step * .075;
      dot(pivotX + length * Math.sin(angle), pivotY + length * Math.cos(angle), radius * .8, observation);
    }
    context.globalAlpha = 1;

    const angles = [-Math.max(0, observed), 0, 0, 0, Math.max(0, -observed)];
    angles.forEach((angle, index) => {
      const pivotX = left + index * pitch;
      const x = pivotX + length * Math.sin(angle);
      const y = pivotY + length * Math.cos(angle);
      line(pivotX, pivotY, x, y, observation);
      dot(pivotX, pivotY, 2, observation);
      dot(x, y, radius, observation);
    });

    const contact = (phase % Math.PI) / .48;
    if (contact < 1) {
      const step = Math.floor(contact * 5);
      const direction = Math.sin(phase) > 0 ? -1 : 1;
      const ball = direction < 0 ? 4 - step : step;
      const impactX = left + pitch * ball;
      const arrowY = pivotY + length + 1.85 * radius;
      const arrowX = left + pitch * 4 * (direction < 0 ? 1 - contact : contact);
      context.strokeStyle = simulation;
      context.globalAlpha = .72 * (1 - contact);
      context.beginPath();
      context.arc(impactX, pivotY + length, radius + 3, 0, turn);
      context.stroke();
      line(arrowX - 1.6 * radius * direction, arrowY, arrowX, arrowY, simulation);
      context.beginPath();
      context.moveTo(arrowX - .55 * radius * direction, arrowY - .4 * radius);
      context.lineTo(arrowX, arrowY);
      context.lineTo(arrowX - .55 * radius * direction, arrowY + .4 * radius);
      context.stroke();
      context.globalAlpha = 1;
    }

    context.setLineDash([4, 4]);
    for (const [pivotX, angle] of [
      [left, -Math.max(0, simulated)],
      [right, Math.max(0, -simulated)]
    ]) {
      const x = pivotX + length * Math.sin(angle);
      const y = pivotY + length * Math.cos(angle);
      line(pivotX, pivotY, x, y, simulation);
      context.beginPath();
      context.arc(x, y, radius, 0, turn);
      context.stroke();
    }
    context.setLineDash([]);
  }

  function drawDominoes(time, left, baseline, span) {
    const count = dominoTitle.length;
    const step = span / (count - 1);
    const cycle = 3500;
    const sequence = (time + 280) % cycle;
    const fade = Math.min(1, sequence / 220, (cycle - sequence) / 240);

    // The row recedes upwards and to the right, with each tile viewed from the front-right.
    function project(x, y, z) {
      const perspective = 1 / (1 + .024 * x - .015 * y);
      return {
        x: left + step * (.91 * x + .64 * y) * perspective,
        y: baseline + step * (-.34 * x + .33 * y - .92 * z) * perspective
      };
    }

    const groundStart = project(-.5, dominoHalfWidth, 0);
    const groundEnd = project(count + .65, dominoHalfWidth, 0);
    line(groundStart.x, groundStart.y, groundEnd.x, groundEnd.y, guide);

    context.globalAlpha = fade;
    // Draw the far tiles first so nearer faces cover them as the row falls.
    let nextTilt = 0;
    for (let index = count - 1; index >= 0; index -= 1) {
      const fall = Math.max(0, Math.min(1, (sequence - 1070 - 138 * index) / 325));
      const freeTilt = Math.pow(fall, 1.35) * 1.42;
      // The upper edge stops where it meets the next tile's rear face.
      const contactLimit = nextTilt + Math.asin((Math.cos(nextTilt) - dominoThickness) / dominoHeight);
      const tilt = index === count - 1 ? freeTilt : Math.min(freeTilt, contactLimit);
      nextTilt = tilt;
      const cosine = Math.cos(tilt);
      const sine = Math.sin(tilt);
      const position = (x, y, z) => project(index + x * cosine + z * sine, y, -x * sine + z * cosine);
      const vertices = dominoCorners.map(([x, y, z]) => position(x, y, z));

      for (const { corners, color, lettered } of dominoFaces) {
        const [a, b, c, d] = corners.map(corner => vertices[corner]);
        const facing = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
        if (facing <= 0) continue;

        context.fillStyle = color;
        context.strokeStyle = observation;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.lineTo(c.x, c.y);
        context.lineTo(d.x, d.y);
        context.closePath();
        context.fill();
        context.stroke();
        if (lettered) {
          context.save();
          context.clip();
          context.transform((c.x - b.x) / 32, (c.y - b.y) / 32, (a.x - b.x) / 48, (a.y - b.y) / 48, b.x, b.y);
          const glyph = dominoTitle[index];
          context.fillStyle = glyph === '∇' ? simulation : tileInk;
          context.font = `600 26px ${displayFont}`;
          context.textAlign = 'center';
          context.textBaseline = 'middle';
          context.fillText(glyph, 16, 24);
          context.restore();
        }
      }

      if (index > 0 && fall > 0 && fall < .4) {
        context.globalAlpha = fade * .72 * (1 - fall / .4);
        line(vertices[4].x, vertices[4].y, vertices[7].x, vertices[7].y, simulation);
        context.globalAlpha = fade;
      }
    }
    context.globalAlpha = 1;
  }

  function drawScene() {
    context.clearRect(0, 0, width, height);
    context.lineWidth = 1;
    const time = reducedMotion.matches ? 430 : elapsed;
    const phase = time * turn / 2550 + .65;
    const residual = .5 + .5 * Math.cos(time * turn / 6100);
    const observed = .72 * Math.sin(phase);
    const simulated = (.72 - .19 * residual) * Math.sin(phase - .88 * residual);
    drawCradle(phase, observed, simulated, artRight - cradleSpan, cradleY, cradleSpan);
    drawDominoes(time, artRight - dominoSpan, height - 15, dominoSpan);
  }

  function tick(now) {
    if (previousTime !== undefined) elapsed += now - previousTime;
    previousTime = now;
    drawScene();
    frame = requestAnimationFrame(tick);
  }

  function syncPlayback() {
    if (!reducedMotion.matches && inView && !document.hidden) {
      frame ??= requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      frame = undefined;
      previousTime = undefined;
    }
  }

  function fitScene() {
    const bounds = canvas.getBoundingClientRect();
    const text = details.getBoundingClientRect();
    ({ width, height } = bounds);
    if (wideMasthead.matches) {
      const subtitle = title.getBoundingClientRect();
      artRight = Math.min(width - 18, text.right - bounds.left + 126);
      cradleSpan = Math.min(255, artRight - (subtitle.right - bounds.left) - 12);
      cradleY = subtitle.top - bounds.top - cradleLength(cradleSpan) / 2 - 12;
      dominoSpan = Math.min(375, width * .29);
    } else {
      artRight = text.right - bounds.left;
      dominoSpan = Math.min(285, text.width * .83);
      cradleSpan = Math.min(178, dominoSpan * .66);
      cradleY = text.bottom - bounds.top + 9;
    }
    const density = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    drawScene();
  }

  const observer = new ResizeObserver(fitScene);
  observer.observe(canvas);
  observer.observe(details);
  document.fonts.ready.then(fitScene);

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }).observe(canvas);

  reducedMotion.addEventListener('change', () => {
    drawScene();
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
})();
