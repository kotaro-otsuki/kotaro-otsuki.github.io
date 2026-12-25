// サイトの動き（ふだんは触らなくてOK。更新は data.js で）
(function () {
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---- ON / OFF 切り替え ----
  function setMode(mode) {
    document.body.classList.toggle("mode-on", mode === "on");
    document.body.classList.toggle("mode-off", mode === "off");
    document.querySelectorAll(".switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.mode === mode ? "true" : "false");
    });
    try {
      history.replaceState(null, "", mode === "off" ? "#off" : location.pathname + location.search);
    } catch (e) {}
  }
  document.querySelectorAll("[data-mode]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      setMode(el.dataset.mode);
      if (el.tagName === "A") { e.preventDefault(); window.scrollTo(0, 0); }
    });
  });
  // URLの末尾が #off ならOFFで開く（例：https://〇〇.github.io/#off）
  var start = location.hash === "#off" ? "off" : "on";
  setMode(start);

  // ---- お知らせ ----
  var newsEl = document.getElementById("news-list");
  if (newsEl && typeof NEWS !== "undefined") {
    newsEl.innerHTML = NEWS.map(function (n) {
      var link = n.link ? ' <a href="' + esc(n.link) + '" target="_blank" rel="noopener">詳しく見る</a>' : "";
      return '<li><span class="news-date">' + esc(n.date) + '</span>' +
        (n.tag ? '<span class="news-tag">' + esc(n.tag) + '</span>' : "") +
        '<span class="news-text">' + esc(n.text) + link + '</span></li>';
    }).join("");
  }

  // ---- 模写ギャラリー ----
  var galEl = document.getElementById("gallery-list");
  if (galEl && typeof GALLERY !== "undefined") {
    galEl.innerHTML = GALLERY.map(function (g) {
      return '<figure class="item"><div class="ph ph-sketch" data-label="' + esc(g.title) + '（images/' + esc(g.file) + '）">' +
        '<img src="images/' + esc(g.file) + '" alt="' + esc(g.title) + '" loading="lazy" onerror="this.parentNode.classList.add(\'missing\')"></div>' +
        '<figcaption>' + esc(g.title) + '</figcaption></figure>';
    }).join("");
  }

  // 作品がまだ無いときは、ギャラリー欄とそこへのリンクを隠す
  if (typeof GALLERY === "undefined" || !GALLERY.length) document.body.classList.add("no-gallery");

  // ---- 連絡先・SNS ----
  function linkButtons(list) {
    return (list || [])
      .filter(function (l) { return l && l.url; })
      .map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>'; })
      .join("");
  }

  var cEl = document.getElementById("contact-links");
  if (cEl) {
    var html = "";
    if (typeof EMAIL !== "undefined" && EMAIL) html += '<a class="contact-mail" href="mailto:' + esc(EMAIL) + '"><span>メールで問い合わせる</span><span class="contact-addr">' + esc(EMAIL) + '</span></a>';
    var sns = linkButtons(typeof LINKS !== "undefined" ? LINKS : []);
    if (sns) html += '<div class="contact-sns">' + sns + '</div>';
    if (!html) html = '<p class="contact-note">連絡先・SNSは準備中です。</p>';
    else if (!(typeof EMAIL !== "undefined" && EMAIL)) html += '<p class="contact-note">ご相談はSNSのDMからお気軽にどうぞ。</p>';
    cEl.innerHTML = html;
  }

  // ---- OFFモードの発信リンク ----
  var oEl = document.getElementById("off-links");
  if (oEl) {
    var off = linkButtons(typeof LINKS_OFF !== "undefined" ? LINKS_OFF : []);
    if (off) oEl.innerHTML = off;
    else oEl.parentNode.parentNode.style.display = "none";
  }
})();
