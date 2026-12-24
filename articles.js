// 治験のミライ — articles.js
// 記事データが唯一の情報源。一覧（articles.html）はここから描画する。
// 読了時間は chars から自動計算（ceil(chars/500)分、最小1）。手書きしない。
var ARTICLES = [
  {
    cat: "kisei",
    catLabel: "規制・ガイダンス",
    slug: "imdrf-gmlp-2025",
    title: "IMDRFのGMLP最終文書。生成AIの基盤モデルは「出所が自社でない」こと自体がリスク",
    summary: "IMDRFのGMLP最終文書（2025年1月27日付）は、生成AIが使う基盤モデルについて、製造業者の管理下にないことが固有のリスクを生みうると明記しています。",
    date: "2026-12-25",
    chars: 1352,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "基盤モデル",
    sample: false
  },
  {
    cat: "jitsumu",
    catLabel: "実務で役立つネタ",
    slug: "fda-elsa-2025",
    title: "FDA、生成AIツールElsaを全庁展開。プロトコル審査の加速に使う",
    summary: "FDAは2025年6月2日、生成AIツールElsaを全庁展開しました。臨床プロトコル審査の加速などに使うとされ、規制対象企業の提出データでは学習しない設計です。",
    date: "2026-12-25",
    chars: 1139,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "Elsa",
    sample: false
  },
  {
    cat: "kisei",
    catLabel: "規制・ガイダンス",
    slug: "health-canada-decentralized-ai",
    title: "カナダ保健省、分散型治験ガイダンスでAIを名指し。検証だけでなく試験中の性能監視まで",
    summary: "Health Canadaの分散型治験ガイダンスは、AIの意図した用途の検証と、治験期間を通じた性能監視を求めています。対象範囲と実務への示唆を一次情報で確認します。",
    date: "2026-12-16",
    chars: 1302,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "アルゴリズムドリフト",
    sample: false
  },
  {
    cat: "kisei",
    catLabel: "規制・ガイダンス",
    slug: "fda-ai-draft-guidance-2025",
    title: "FDA初のAIドラフトガイダンス。使用文脈ごとに信頼性を確かめる7ステップ",
    summary: "FDAのAIドラフトガイダンス（2025年1月）は、規制判断を支えるAIについて、使用文脈（COU）ごとのリスクベース信頼性評価を求めています。",
    date: "2026-12-16",
    chars: 1355,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "使用文脈（COU）",
    sample: false
  },
  {
    cat: "kisei",
    catLabel: "規制・ガイダンス",
    slug: "ich-e6r3-annex2",
    title: "ICH E6(R3) Annex 2が確定。まず確認したい3つのこと",
    summary: "Annex 2は2026年6月3日に採択され、Principles・Annex 1と統合されました。単体で読まないこと、対象範囲、単独版の提供期限を一次情報で確認します。",
    date: "2026-12-13",
    chars: 1600,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "ICH E6(R3)",
    sample: false
  },
  {
    cat: "jitsumu",
    catLabel: "実務で役立つネタ",
    slug: null,
    title: "サンプル：議事メモの下書きをAIに任せるときの線引き",
    summary: "任せていい作業と、人が確かめる作業を分ける考え方のサンプルカードです。",
    date: "2026-12-13",
    chars: 3000,
    level: "実務者向け",
    point: "対比図あり",
    sample: true
  },
  {
    cat: "shippai",
    catLabel: "失敗・注意事例",
    slug: null,
    title: "サンプル：もっともらしい出力に引っかからないために",
    summary: "出典を確認する習慣を、日常の作業にどう組み込むかのサンプルカードです。",
    date: "2026-12-13",
    chars: 2500,
    level: "実務者向け",
    point: "チェックリストあり",
    sample: true
  }
];

function articleReadMinutes(article) {
  return Math.max(1, Math.ceil((article.chars || 0) / 500));
}
// 記載日は全記事必須（2026-12-16、なみちゃん指示）。サンプルも記載日を入れる。
function articleDateLabel(article) {
  if (!article.date) return "記載日：未設定";
  var p = article.date.split("-");
  var label = "記載日：" + p[0] + "年" + Number(p[1]) + "月" + Number(p[2]) + "日";
  return article.sample ? label + "（サンプル）" : label;
}

function escapeArticleHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
// カード描画はトップと記事一覧で共有する。手書きカードを作らないこと。
function articleCardHtml(a) {
  var inner =
    '<p class="card-cat">' + escapeArticleHtml(a.catLabel) + "</p>" +
    '<p class="card-date">' + escapeArticleHtml(articleDateLabel(a)) + "</p>" +
    "<h3>" + escapeArticleHtml(a.title) + "</h3>" +
    '<ul class="chips">' +
    '<li class="chip chip-time">' + articleReadMinutes(a) + "分で読める</li>" +
    '<li class="chip chip-level">' + escapeArticleHtml(a.level) + "</li>" +
    '<li class="chip chip-point">' + escapeArticleHtml(a.point) + "</li></ul>" +
    "<p>" + escapeArticleHtml(a.summary) + "</p>";
  if (a.slug) {
    return '<article class="card"><a class="card-link" href="articles/' +
      encodeURIComponent(a.slug) + '.html">' + inner + "</a></article>";
  }
  return '<article class="card">' + inner + "</article>";
}
// 並び順: 記載日の新しい順（2026-12-16、なみちゃん確認済み）。
function sortedArticles() {
  return ARTICLES.slice().sort(function (a, b) {
    if (a.date === b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return b.date < a.date ? -1 : 1;
  });
}
