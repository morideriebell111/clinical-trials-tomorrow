// 治験のミライ — script.js
// 今日のキーワード切り替え

(function () {
  "use strict";

  // --- 今日のキーワード ---
  // 用語集データ（glossary.js）を共有する。最新の実記事が keyword を
  // 持っていればその用語を優先し、なければ用語集から順に表示する。
  var terms = (typeof GLOSSARY_TERMS !== "undefined") ? GLOSSARY_TERMS : [];
  var termEl = document.getElementById("keyword-term");
  var fullEl = document.getElementById("keyword-full");
  var descEl = document.getElementById("keyword-desc");
  var sourceEl = document.getElementById("keyword-source");
  var button = document.getElementById("keyword-button");
  if (!terms.length || !termEl || !fullEl || !descEl) return;

  var index = 0, fromArticle = false;
  if (typeof ARTICLES !== "undefined") {
    var real = ARTICLES.filter(function (a) { return !a.sample && a.date && a.keyword; })
      .sort(function (a, b) { return b.date < a.date ? -1 : 1; });
    if (real.length) {
      for (var i = 0; i < terms.length; i++) {
        if (terms[i].term === real[0].keyword) { index = i; fromArticle = true; break; }
      }
    }
  }
  function show() {
    termEl.textContent = terms[index].term;
    fullEl.textContent = terms[index].full;
    descEl.textContent = terms[index].desc;
    if (sourceEl) sourceEl.textContent = fromArticle ? "最新記事から" : "用語集から";
  }
  show();
  if (button) {
    button.addEventListener("click", function () {
      index = (index + 1) % terms.length;
      fromArticle = false;
      show();
    });
  }
})();

// --- 最新の話題（トップ） ---
// articles.js が唯一の情報源。日付の新しい順に3件、サンプルは実記事の後ろ。
(function () {
  "use strict";
  var list = document.getElementById("latest-list");
  if (!list || typeof ARTICLES === "undefined") return;
  list.innerHTML = sortedArticles().slice(0, 3).map(articleCardHtml).join("");
})();

/* ヒーロー背景「Shift」
   Codrops「Ambient Canvas Backgrounds」(Sean Free) の Shift を統合・改変。
   ぬこ様の実験ページ（5デモ切り替え）の実装を参考にした:
   大きな円14個がゆっくり漂い、各円の色相が Simplex ノイズで移ろい、
   オフスクリーンに描いて「ぼかし＋原寸」の2重描画（発光合成）で重ねる。
   実験ページの値: 円半径110〜300px、速度±0.25px/frame、
   hsla(190+noise*70, 80%, 58%, 0.85)、地色 #11131f、ぼかし46px。
   改変点: 色相の振れを 188±52（ティール〜青緑〜青）に収め、明度を少し落として
   文字の可読性を保ち、地色を深いティール寄りにした。
   ライセンス: 統合・改変しての個人/商用利用は自由（そのままの販売・再配布は不可）。
   https://tympanus.net/codrops/2018/12/13/ambient-canvas-backgrounds/
   画面外・非表示タブでは停止 / prefers-reduced-motion では静止した1枚だけ描く。 */
(function () {
  "use strict";
  var canvas = document.getElementById("hero-shift");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var off = document.createElement("canvas");
  var octx = off.getContext("2d");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TAU = Math.PI * 2;
  var W = 0, H = 0, tick = 0, circles = [], raf = null, running = false, visible = true;

  /* Simplex noise 2D（ぬこ様の実験ページと同じ Gustavson 方式の自前実装） */
  var Simplex = (function () {
    var grad = [[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
    var p = new Uint8Array(256), i, j, seed = 1337;
    for (i = 0; i < 256; i++) p[i] = i;
    function rand() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (i = 255; i > 0; i--) { j = (rand() * (i + 1)) | 0; var t = p[i]; p[i] = p[j]; p[j] = t; }
    var perm = new Uint8Array(512);
    for (i = 0; i < 512; i++) perm[i] = p[i & 255];
    var F2 = 0.5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6;
    return function (xin, yin) {
      var n0 = 0, n1 = 0, n2 = 0;
      var s = (xin + yin) * F2, ii = Math.floor(xin + s), jj = Math.floor(yin + s);
      var t = (ii + jj) * G2, x0 = xin - (ii - t), y0 = yin - (jj - t);
      var i1 = x0 > y0 ? 1 : 0, j1 = x0 > y0 ? 0 : 1;
      var x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2;
      var a = ii & 255, b = jj & 255, t0, t1, t2, g;
      t0 = 0.5 - x0 * x0 - y0 * y0;
      if (t0 >= 0) { g = grad[perm[a + perm[b]] & 7]; t0 *= t0; n0 = t0 * t0 * (g[0] * x0 + g[1] * y0); }
      t1 = 0.5 - x1 * x1 - y1 * y1;
      if (t1 >= 0) { g = grad[perm[a + i1 + perm[b + j1]] & 7]; t1 *= t1; n1 = t1 * t1 * (g[0] * x1 + g[1] * y1); }
      t2 = 0.5 - x2 * x2 - y2 * y2;
      if (t2 >= 0) { g = grad[perm[a + 1 + perm[b + 1]] & 7]; t2 *= t2; n2 = t2 * t2 * (g[0] * x2 + g[1] * y2); }
      return 70 * (n0 + n1 + n2);
    };
  })();

  function makeCircles() {
    circles = [];
    for (var i = 0; i < 14; i++) {
      circles.push({
        x: Math.random() * W, y: Math.random() * H,
        r: 110 + Math.random() * 190,
        vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
        ph: Math.random() * 1000
      });
    }
  }
  function resize() {
    var hero = canvas.parentElement;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = hero.clientWidth, h = hero.clientHeight;
    if (!w || !h) return;
    var oldW = W, oldH = H;
    W = w; H = h;
    canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
    off.width = canvas.width; off.height = canvas.height;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!circles.length) makeCircles();
    else if (oldW && oldH && (oldW !== W || oldH !== H)) {
      for (var i = 0; i < circles.length; i++) {
        circles[i].x *= W / oldW; circles[i].y *= H / oldH;
      }
    }
    draw();
  }
  function draw() {
    octx.clearRect(0, 0, W, H);
    var t = tick * 0.0028;
    for (var i = 0; i < circles.length; i++) {
      var c = circles[i];
      var hue = 188 + Simplex(c.ph, t) * 52;
      octx.fillStyle = "hsla(" + hue + ", 78%, 50%, 0.82)";
      octx.beginPath(); octx.arc(c.x, c.y, c.r, 0, TAU); octx.fill();
    }
    ctx.fillStyle = "#0a1e26";
    ctx.fillRect(0, 0, W, H);
    /* 発光合成: ぼかしたもの＋原寸を重ねる（実験ページと同じ） */
    try { ctx.filter = "blur(46px)"; } catch (e) {}
    ctx.drawImage(off, 0, 0, W, H);
    try { ctx.filter = "none"; } catch (e) {}
    ctx.drawImage(off, 0, 0, W, H);
  }
  function step() {
    if (!running) return;
    tick++;
    for (var i = 0; i < circles.length; i++) {
      var c = circles[i];
      c.x += c.vx; c.y += c.vy;
      if (c.x < -c.r) c.x = W + c.r; if (c.x > W + c.r) c.x = -c.r;
      if (c.y < -c.r) c.y = H + c.r; if (c.y > H + c.r) c.y = -c.r;
    }
    draw();
    raf = requestAnimationFrame(step);
  }
  function start() {
    if (reduceMotion || running || !visible || document.hidden) return;
    running = true; raf = requestAnimationFrame(step);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
  }
  resize();
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }).observe(canvas.parentElement);
  }
  start();
})();
