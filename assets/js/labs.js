(function () {
  "use strict";

  // Generated figures for articles: the same seed always draws the same picture.
  var root = document.documentElement;

  function css(name) {
    return getComputedStyle(document.body).getPropertyValue(name).trim();
  }

  function fitCanvas(canvas) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return null;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function rng(seed) {
    var a = seed;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function harmonograph(ctx, w, h, rand, ink, accent) {
    var f = [2, 3, 3, 4][Math.floor(rand() * 4)];
    var f1 = f + (rand() - 0.5) * 0.04, f2 = f + 1 + (rand() - 0.5) * 0.04;
    var f3 = f + (rand() - 0.5) * 0.04, f4 = f - 0.99 + (rand() - 0.5) * 0.04;
    var p = [rand() * 6.28, rand() * 6.28, rand() * 6.28, rand() * 6.28];
    var d = 0.002 + rand() * 0.002;
    var R = Math.min(w, h) * 0.22;
    ctx.lineWidth = 0.6;
    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    for (var t = 0; t < 480; t += 0.035) {
      var e = Math.exp(-d * t);
      var X = w / 2 + R * e * (Math.sin(f1 * t + p[0]) + Math.sin(f2 * t + p[1]));
      var Y = h / 2 + R * e * (Math.sin(f3 * t + p[2]) + Math.sin(f4 * t + p[3]));
      if (t === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  function interference(ctx, w, h, rand, ink, accent) {
    var gap = 11;
    var s1 = { x: w * (0.3 + rand() * 0.15), y: h * (0.35 + rand() * 0.3) };
    var s2 = { x: w * (0.55 + rand() * 0.15), y: h * (0.35 + rand() * 0.3) };
    var k = 0.09 + rand() * 0.06;
    ctx.fillStyle = ink;
    for (var y = gap / 2; y < h; y += gap) {
      for (var x = gap / 2; x < w; x += gap) {
        var v = (Math.sin(Math.hypot(x - s1.x, y - s1.y) * k) + Math.sin(Math.hypot(x - s2.x, y - s2.y) * k)) / 2;
        var r = Math.max(0, v) * 2.3;
        if (r > 0.25) {
          ctx.globalAlpha = 0.2 + v * 0.5;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = accent;
    [s1, s2].forEach(function (s) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function flow(ctx, w, h, rand, ink, accent) {
    var fa = 1.5 + rand() * 2.5, fb = 1.5 + rand() * 2.5, ph = rand() * 6.28;
    for (var i = 0; i < 140; i++) {
      var x = rand() * w, y = rand() * h;
      var special = i % 35 === 0;
      ctx.strokeStyle = special ? accent : ink;
      ctx.globalAlpha = special ? 0.9 : 0.4;
      ctx.lineWidth = special ? 1.4 : 0.7;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (var s = 0; s < 90; s++) {
        var a = Math.sin((x / w) * fa * Math.PI + ph) * 1.6 + Math.cos((y / h) * fb * Math.PI) * 1.6;
        x += Math.cos(a) * 2.2;
        y += Math.sin(a) * 2.2;
        if (x < 0 || y < 0 || x > w || y > h) break;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  var families = { harmonograph: harmonograph, interference: interference, flow: flow };
  var names = Object.keys(families);
  var plates = Array.prototype.slice.call(document.querySelectorAll("canvas[data-plate]"));

  function drawAll() {
    var ink = css("--text"), accent = css("--accent");
    plates.forEach(function (canvas) {
      var fit = fitCanvas(canvas);
      if (!fit) return;
      var seed = hash(canvas.getAttribute("data-plate") || "kween");
      var fn = families[canvas.getAttribute("data-family")] || families[names[seed % names.length]];
      fit.ctx.clearRect(0, 0, fit.w, fit.h);
      fn(fit.ctx, fit.w, fit.h, rng(seed), ink, accent);
    });
  }

  if (!plates.length) return;
  drawAll();
  new MutationObserver(drawAll).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  var timer;
  window.addEventListener("resize", function () {
    clearTimeout(timer);
    timer = setTimeout(drawAll, 150);
  });
})();
