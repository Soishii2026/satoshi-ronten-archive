/* ============================================================
   論点アーカイブ  レンダラ
   entries.json を単一の正本として、トップと各分類の一覧を描く。
   エントリを足す = entries.json に1レコード＋HTMLを1枚置く、だけ。
   外部作成の資料は origin ラベルと attachments（files/配下の実ファイル）で扱う。
   ============================================================ */
(function () {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function byDateDesc(a, b) {
    if (a.date < b.date) return 1;
    if (a.date > b.date) return -1;
    return 0;
  }

  function catStyleVar(slug) {
    var map = {
      "kokunai-seiji": "var(--c-kokunai)",
      "gaiko": "var(--c-gaiko)",
      "anzen-hosho": "var(--c-anzen)",
      "hoshu-shiso": "var(--c-hoshu)"
    };
    return map[slug] || "var(--accent)";
  }

  function originChip(origin) {
    if (!origin) return "";
    // data-origin で色分け（style.css の [data-origin=...]）。既知外の値も素通しで表示。
    return '<span class="origin" data-origin="' + esc(origin) + '">' + esc(origin) + "</span>";
  }

  function attachChip(atts) {
    if (!atts || !atts.length) return "";
    return '<span class="attach">📎 資料' + atts.length + "点</span>";
  }

  function entryHTML(e, base, cats) {
    var cat = cats[e.category] || { name: e.category };
    var accent = catStyleVar(e.category);
    var tags = (e.tags || []).map(function (t) {
      return '<span class="tag">#' + esc(t) + "</span>";
    }).join("");
    return (
      '<li>' +
      '<a class="entry-item" style="--catc:' + accent + '" href="' + esc(base + e.path) + '">' +
      '<div class="row1">' +
      '<span class="badge">' + esc(cat.name) + "</span>" +
      originChip(e.origin) +
      (e.status ? '<span class="status">' + esc(e.status) + "</span>" : "") +
      attachChip(e.attachments) +
      '<span class="date">' + esc(e.date) + "</span>" +
      "</div>" +
      '<p class="title">' + esc(e.title) + "</p>" +
      (e.summary ? '<p class="summary">' + esc(e.summary) + "</p>" : "") +
      (tags ? '<div class="tags">' + tags + "</div>" : "") +
      "</a></li>"
    );
  }

  function loadData(base) {
    return fetch(base + "entries.json", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("entries.json load failed: " + r.status);
      return r.json();
    });
  }

  /* トップページ: 大分類カードの件数 ＋ 新着一覧 */
  window.renderTop = function (opts) {
    opts = opts || {};
    var base = opts.base || "";
    var limit = opts.limit || 20;
    loadData(base).then(function (data) {
      var cats = data.categories || {};
      var entries = (data.entries || []).slice().sort(byDateDesc);

      Object.keys(cats).forEach(function (slug) {
        var el = document.querySelector('[data-count="' + slug + '"]');
        if (el) {
          var n = entries.filter(function (e) { return e.category === slug; }).length;
          el.innerHTML = "<b>" + n + "</b> 本";
        }
      });

      var list = document.getElementById("recent");
      if (!list) return;
      if (!entries.length) {
        list.innerHTML =
          '<div class="empty">まだエントリはありません。<br>' +
          '<b>TEMPLATE.html</b>（外部ファイルを包むなら <b>TEMPLATE-material.html</b>）を複製して各分類フォルダに置き、' +
          '<b>entries.json</b> に1レコード追記すると、ここに並びます。</div>';
        return;
      }
      list.innerHTML = entries.slice(0, limit).map(function (e) {
        return entryHTML(e, base, cats);
      }).join("");
    }).catch(function (err) {
      var list = document.getElementById("recent");
      if (list) list.innerHTML = '<div class="empty">読み込みに失敗しました（' + esc(err.message) + "）。</div>";
    });
  };

  /* 分類ページ: 当該カテゴリのみ一覧 */
  window.renderCategory = function (opts) {
    opts = opts || {};
    var base = opts.base || "../";
    var slug = opts.category;
    loadData(base).then(function (data) {
      var cats = data.categories || {};
      var entries = (data.entries || [])
        .filter(function (e) { return e.category === slug; })
        .sort(byDateDesc);

      var countEl = document.getElementById("cat-count");
      if (countEl) countEl.textContent = entries.length + " 本";

      var list = document.getElementById("recent");
      if (!list) return;
      if (!entries.length) {
        list.innerHTML = '<div class="empty">この分類にはまだエントリがありません。</div>';
        return;
      }
      list.innerHTML = entries.map(function (e) {
        return entryHTML(e, base, cats);
      }).join("");
    }).catch(function (err) {
      var list = document.getElementById("recent");
      if (list) list.innerHTML = '<div class="empty">読み込みに失敗しました（' + esc(err.message) + "）。</div>";
    });
  };
})();
