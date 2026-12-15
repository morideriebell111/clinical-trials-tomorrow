// 治験のミライ — articles.js
// 記事データが唯一の情報源。一覧（articles.html）はここから描画する。
// 読了時間は chars から自動計算（ceil(chars/500)分、最小1）。手書きしない。
var ARTICLES = [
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
    date: null,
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
    date: null,
    chars: 2500,
    level: "実務者向け",
    point: "チェックリストあり",
    sample: true
  }
];

function articleReadMinutes(article) {
  return Math.max(1, Math.ceil((article.chars || 0) / 500));
}
function articleDateLabel(article) {
  if (!article.date) return "サンプル";
  var p = article.date.split("-");
  return p[0] + "年" + Number(p[1]) + "月" + Number(p[2]) + "日";
}
