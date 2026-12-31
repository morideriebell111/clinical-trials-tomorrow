// 治験のミライ — articles.js
// 記事データが唯一の情報源。一覧（articles.html）はここから描画する。
// 読了時間は chars から自動計算（ceil(chars/500)分、最小1）。手書きしない。
var ARTICLES = [
  {
    cat: "kisei",
    catLabel: "規制・ガイダンス",
    slug: "ich-m15-midd-2026",
    title: "ICH M15が確定。AIモデルも「判断への重み」と「誤った場合の影響」で評価する",
    summary: "ICH M15は2026年1月29日にStep 4で採択され、AI/MLも対象手法の例に挙げられています。モデルリスクは、判断への重みと誤った判断の帰結を組み合わせて評価します。",
    date: "2026-12-31",
    chars: 1190,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "モデルリスク",
    sample: false
  },
  {
    cat: "kisei",
    catLabel: "規制・ガイダンス",
    slug: "ema-hma-ndsg-workplan-2025-2028",
    title: "EMA・HMAのデータとAIワークプラン2025–2028。臨床開発AIのガイダンス起草が計画に",
    summary: "NDSGワークプラン2025–2028は2025年3月に採択され、AIは6つのワークストリームの1つです。臨床開発におけるAIのガイダンス起草が計画に書かれています。",
    date: "2026-12-31",
    chars: 1074,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "NDSGワークプラン",
    sample: false
  },
  {
    cat: "jitsumu",
    catLabel: "実務で役立つネタ",
    slug: "jmir-ai-faq-gpt4o-2026",
    title: "治験FAQをGPT-4oで書き換えたら態度は変わるか。全体では有意差なし、65歳以上では差",
    summary: "JMIR AIの比較調査では、GPT-4oで書き換えた治験FAQと元のFAQで、態度などの変化に全体として有意な差はありませんでした。65歳以上では態度の変化に差が見られました。",
    date: "2026-12-30",
    chars: 1337,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "計画的行動理論",
    sample: false
  },
  {
    cat: "jitsumu",
    catLabel: "実務で役立つネタ",
    slug: "trialgpt-patient-matching-2024",
    title: "患者に合う治験を探すTrialGPT。候補を絞り、基準ごとに根拠を示して順位付け",
    summary: "TrialGPTは、候補治験の検索、選択基準ごとの適格性判定、治験ごとの順位付けを3段階で行います。スクリーニング時間は42.6％減りましたが、合成患者などでの評価です。",
    date: "2026-12-30",
    chars: 1110,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "TrialGPT",
    sample: false
  },
  {
    cat: "mirai",
    catLabel: "医薬品開発のミライ",
    slug: "yakka-kaitei-kasan-2027",
    title: "革新的新薬の加算率引き上げ方向。骨子（案）では10％・5％引き上げ、正式決定は未確認",
    summary: "2027年度の薬価改定で、革新的な新薬に対する加算率を引き上げる方向が示されています。骨子（案）の段階で、数字は正式決定前です。",
    date: "2026-12-29",
    chars: 1263,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "先駆加算",
    sample: false
  },
  {
    cat: "shippai",
    catLabel: "失敗・注意事例",
    slug: "eclinicalmedicine-data-leakage-retraction-2026",
    title: "論文の記述では見えないデータリーケージ。コード点検で判明し、AI診断論文が撤回",
    summary: "eClinicalMedicineのAI診断論文は、評価過程のデータリーケージが論文の記述では分からず、Pythonコードの点検で判明しました。再解析で性能と重要脳領域が大きく変わり、撤回されました。",
    date: "2026-12-29",
    chars: 1115,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "データリーケージ",
    sample: false
  },
  {
    cat: "mirai",
    catLabel: "医薬品開発のミライ",
    slug: "meti-innovative-medicines-subsidy-2027",
    title: "国内上市を前提に拠点と技術移管を補助。経産省の2027年度予算案に総額1,000億円",
    summary: "経済産業省の2027年度予算案の事業別資料に、革新的医薬品の国内開発と上市環境を支援する事業が載りました。国庫債務負担行為を含めた総額は1,000億円、2027年度予算案額は160億円です。",
    date: "2026-12-29",
    chars: 1024,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "ドラッグ・ロス",
    sample: false
  },
  {
    cat: "kisei",
    catLabel: "規制・ガイダンス",
    slug: "fda-pccp-ai-device-2025",
    title: "AIモデルの更新を事前に約束しておく。FDAのPCCP最終ガイダンス",
    summary: "FDAのPCCP最終ガイダンス（2025年8月版が最終版）は、AI搭載医療機器の予定変更、開発・検証・実装の方法、影響評価を事前に書き、販売申請の一部として審査を受ける形を示しています。",
    date: "2026-12-28",
    chars: 1055,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "PCCP（事前変更管理計画）",
    sample: false
  },
  {
    cat: "kisei",
    catLabel: "規制・ガイダンス",
    slug: "eu-ai-act-high-risk-postponed-2026",
    title: "EU AI法の高リスク義務は後ろ倒し。でも「全部延期」ではない",
    summary: "Digital Omnibus on AI（規則（EU）2026/1744）は2026年7月27日に施行され、高リスクAI義務は附属書IIIで2027年12月2日、附属書Iで2028年8月2日からに後ろ倒しされました。",
    date: "2026-12-28",
    chars: 1154,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "高リスクAI",
    sample: false
  },
  {
    cat: "jitsumu",
    catLabel: "実務で役立つネタ",
    slug: "custom-gpt-site-questions-sleep-smart-2025",
    title: "実施施設の「手順どうだっけ？」に即答するカスタムGPT。10か月で785件、75％に回答",
    summary: "大規模ランダム化試験Sleep SMARTで、実施施設の手順質問に答えるカスタムGPTを10か月運用したところ、785件の75％に回答し、誤解を招く回答は1％でした。中央チームの監視が前提です。",
    date: "2026-12-27",
    chars: 1229,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "カスタムGPT",
    sample: false
  },
  {
    cat: "kisei",
    catLabel: "規制・ガイダンス",
    slug: "eu-pharma-legislation-2026",
    title: "EU医薬品法制パッケージが施行。全面適用は2028年12月24日、規制サンドボックスは先行",
    summary: "EU医薬品法制パッケージ（規則（EU）2026/2648・指令（EU）2026/2649）は2026年12月23日に施行されました。全面適用は2028年12月24日で、規制サンドボックスなど一部は先行適用されます。",
    date: "2026-12-27",
    chars: 1475,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "規制サンドボックス",
    sample: false
  },
  {
    cat: "shippai",
    catLabel: "失敗・注意事例",
    slug: "icu-ai-letter-retraction-2025",
    title: "「整形だけ」のはずが存在しない文献が15件中10件。ICUのAIレターが撤回",
    summary: "Intensive Care Medicine誌のAIレターは、文献15件中10件が実在を確認できず撤回されました。PubMed IDを生成AIで文献リストへ変換したことが原因と説明されています。",
    date: "2026-12-26",
    chars: 1340,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "存在しない文献",
    sample: false
  },
  {
    cat: "shippai",
    catLabel: "失敗・注意事例",
    slug: "fda-purolea-ai-warning-letter-2026",
    title: "AIに文書作成を丸投げしたらFDA警告書。「AIが教えてくれなかった」は通じない",
    summary: "FDAは2026年4月2日、AIエージェントに規格書や手順書を作らせて人の確認なしに使っていた製造所へ警告書を出しました。未確認は21 CFR 211.22(c)違反と明記されています。",
    date: "2026-12-26",
    chars: 1121,
    level: "実務者向け",
    point: "一次情報リンク付き",
    keyword: "品質部門（QU）",
    sample: false
  },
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
  }
];

function articleReadMinutes(article) {
  return Math.max(1, Math.ceil((article.chars || 0) / 500));
}
// 記載日は全記事必須（2026-12-16、なみちゃん指示）。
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
