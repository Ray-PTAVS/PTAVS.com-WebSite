// LED video wall hero: draws "PTAVS" as lit pixels on a cabinet grid.
(function () {
  var canvas = document.getElementById('led');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var GLYPHS = {
    P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
    T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
    A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
    S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110']
  };
  var WORD = 'PTAVS';
  var TEXT_W = WORD.length * 6 - 1; // 5 wide + 1 gap
  var TEXT_H = 7;
  var CAB = 12; // pixels per cabinet side

  var lit, cols, rows, pitch, offX, offY, w, h, dpr, start;

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    pitch = Math.max(4, Math.min((h * 0.56) / TEXT_H, (w * 0.86) / TEXT_W));
    cols = Math.ceil(w / pitch) + 1;
    rows = Math.ceil(h / pitch) + 1;
    offX = (w - cols * pitch) / 2;
    offY = (h - rows * pitch) / 2;

    var c0 = Math.floor((cols - TEXT_W) / 2);
    var r0 = Math.floor((rows - TEXT_H) / 2);
    lit = {};
    for (var i = 0; i < WORD.length; i++) {
      var g = GLYPHS[WORD[i]];
      for (var y = 0; y < TEXT_H; y++) for (var x = 0; x < 5; x++) {
        if (g[y][x] === '1') lit[(c0 + i * 6 + x) + ',' + (r0 + y)] = true;
      }
    }
  }

  function draw(progress) {
    ctx.fillStyle = '#0c1620';
    ctx.fillRect(0, 0, w, h);
    var r = pitch * 0.34;
    var revealCol = progress * (cols + 6);

    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var cx = offX + x * pitch + pitch / 2;
        var cy = offY + y * pitch + pitch / 2;
        var on = lit[x + ',' + y] && x < revealCol;
        if (on) {
          ctx.shadowColor = 'rgba(255, 211, 107, 0.85)';
          ctx.shadowBlur = pitch * 0.9;
          ctx.fillStyle = '#ffd36b';
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = (Math.abs(x - revealCol) < 1.5 && progress < 1) ? '#3a4f63' : '#16232f';
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.shadowBlur = 0;

    // Cabinet seams
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (var sx = 0; sx <= cols; sx += CAB) {
      var px = Math.round(offX + sx * pitch) + 0.5;
      ctx.moveTo(px, 0); ctx.lineTo(px, h);
    }
    for (var sy = 0; sy <= rows; sy += CAB) {
      var py = Math.round(offY + sy * pitch) + 0.5;
      ctx.moveTo(0, py); ctx.lineTo(w, py);
    }
    ctx.stroke();
  }

  function frame(t) {
    if (!start) start = t;
    var p = Math.min(1, (t - start) / 1400);
    draw(p);
    if (p < 1) requestAnimationFrame(frame);
  }

  layout();
  if (reduce) draw(1); else requestAnimationFrame(frame);

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { layout(); draw(1); }, 120);
  });
})();

// Quote form: GitHub Pages has no server, so this opens the visitor's email app with the request filled in.
(function () {
  var form = document.getElementById('quote');
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
  if (!form) return;
  var note = document.getElementById('q-note');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    if (!name || !email || email.indexOf('@') < 1) {
      note.textContent = 'Add your name and a valid email address so we can reply.';
      (name ? form.email : form.name).focus();
      return;
    }
    note.textContent = '';
    var subject = 'Quote request: ' + form.type.value;
    var body = 'Name: ' + name + '\nEmail: ' + email + '\nProject type: ' + form.type.value + '\n\n' + form.message.value;
    window.location.href = 'mailto:info@ptavs.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
