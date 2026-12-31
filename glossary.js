// 治験のミライ — glossary.js
// 用語データが唯一の情報源。用語集ページ（glossary.html）と
// トップの「今日のキーワード」（index.html）で共有する。
// 記事を書いたら、その記事のキーワードはストックせず、ここへ即登録する。
// 追加時の注意: 末尾要素の }, にさらにカンマを足すと },, になり描画が壊れる。
// 追加後は必ず検証する（全要素が有効か、件数、関連リンクの参照先が実在するか）。
var GLOSSARY_TERMS = [
  {
    term: "ICH E6(R3)",
    reading: "あいしーえいち いーろくあーるすりー",
    full: "ICH Guideline for Good Clinical Practice E6(R3)",
    desc: "治験の実施基準GCPの国際ガイドライン。Principles、Annex 1、Annex 2を統合した単一のガイドラインとして公開されています。AIに要約を任せるときは、統合版を渡すのが基本です。",
    related: [
      { t: "Annex 2", rel: "構成要素" },
      { t: "GCP", rel: "基準そのもの" },
      { t: "一次情報", rel: "確認先" }
    ]
  },
  {
    term: "Annex 1",
    reading: "あねっくすわん",
    full: "ICH E6(R3) Annex 1",
    desc: "ICH E6(R3)の付属文書の1つ。Principlesとともに2025年1月6日に採択されました。Annex 2はこの土台の上に立つため、単体で読むことを意図していません。",
    related: [
      { t: "ICH E6(R3)", rel: "統合版" },
      { t: "Annex 2", rel: "次の付属文書" }
    ]
  },
  {
    term: "Annex 2",
    reading: "あねっくすつー",
    full: "ICH E6(R3) Annex 2",
    desc: "変わりゆく治験の形に合わせた追加のGCPの考慮事項。2026年6月3日に採択され、単独版の提供は2026年末までの暫定措置です。リンクは統合版へ張るのが基本です。",
    related: [
      { t: "ICH E6(R3)", rel: "統合版" },
      { t: "分散型の要素", rel: "扱う範囲" },
      { t: "リアルワールドデータ", rel: "扱う範囲" }
    ]
  },
  {
    term: "一次情報",
    reading: "いちじじょうほう",
    full: "primary source",
    desc: "当局や公的機関が直接出した文書やページのこと。規制の記事では、まずここで日付と文書の状態（案／確定／実施）を確認します。AIの要約は一次情報の代わりになりません。",
    related: [
      { t: "生成AIの検証", rel: "照らす先" },
      { t: "ガイダンス", rel: "確認する文書" }
    ]
  },
  {
    term: "ガイダンス",
    reading: "がいだんす",
    full: "guidance",
    desc: "当局やICHなどが示す考え方や手順の文書。読むときは、案なのか確定なのか、採択日はいつか、どの版が正本かを分けて確認します。",
    related: [
      { t: "一次情報", rel: "確認先" },
      { t: "ICH E6(R3)", rel: "例" }
    ]
  },
  {
    term: "GCP",
    reading: "じーしーぴー",
    full: "Good Clinical Practice",
    desc: "治験を倫理的・科学的に適正に行うための実施基準。ICH E6はその国際ガイドラインです。生成AIの使い方そのものを定めた文書ではない点に注意します。",
    related: [
      { t: "ICH E6(R3)", rel: "国際ガイドライン" }
    ]
  },
  {
    term: "生成AIの検証",
    reading: "せいせいえーあいのけんしょう",
    full: "verification of AI output",
    desc: "AIの出力をそのまま使わず、出典や一次情報と照らして確かめる作業のこと。日付、文書番号、状態（案／確定／実施）は特に混同しやすいので、元の文書で裏を取ります。",
    related: [
      { t: "一次情報", rel: "照らす先" },
      { t: "ハルシネーション", rel: "防ぎたい失敗" }
    ]
  },
  {
    term: "討論の記録",
    reading: "とうろんのきろく",
    full: "record of discussion",
    desc: "判断に至る話し合いの経緯を残す記録。後から「なぜそう決めたか」を示せるようにします。AIに下書きを任せても、判断の経緯は人が残す部分です。",
    related: [
      { t: "生成AIの検証", rel: "あわせて残す" }
    ]
  },
  {
    term: "ハルシネーション",
    reading: "はるしねーしょん",
    full: "hallucination",
    desc: "生成AIが、もっともらしいが事実と違う内容を出力すること。存在しない出典や、古い案の文章を確定したもののように出す形が現場では危険です。出典をたどって確かめる習慣で防ぎます。",
    related: [
      { t: "生成AIの検証", rel: "対策" },
      { t: "一次情報", rel: "確認先" }
    ]
  },
  {
    term: "Principles",
    reading: "ぷりんしぷるず",
    full: "ICH E6(R3) Principles",
    desc: "ICH E6(R3)の原則部分。Annex 1とともに2025年1月6日に採択されました。Annex 2だけを抜き出して読むと、この原則とのつながりが落ちやすくなります。",
    related: [
      { t: "ICH E6(R3)", rel: "統合版" },
      { t: "Annex 1", rel: "同時に採択" }
    ]
  },
  {
    term: "プラグマティックな要素",
    reading: "ぷらぐまてぃっくなようそ",
    full: "pragmatic elements",
    desc: "実臨床に近い形で治験を行う要素のこと。ICH E6(R3) Annex 2が扱う範囲の1つとして挙げられています。",
    related: [
      { t: "Annex 2", rel: "扱う文書" },
      { t: "分散型の要素", rel: "並ぶ概念" }
    ]
  },
  {
    term: "分散型の要素",
    reading: "ぶんさんがたのようそ",
    full: "decentralised elements",
    desc: "来院に頼らず、遠隔や在宅など分散した形で治験を行う要素のこと。ICH E6(R3) Annex 2が扱う範囲の1つとして挙げられています。",
    related: [
      { t: "Annex 2", rel: "扱う文書" },
      { t: "プラグマティックな要素", rel: "並ぶ概念" }
    ]
  },
  {
    term: "リアルワールドデータ",
    reading: "りあるわーるどでーた",
    full: "real-world data",
    desc: "日常の診療など、治験の外の実世界で得られるデータのこと。ICH E6(R3) Annex 2では、その利用も扱う範囲に挙げられています。",
    related: [
      { t: "Annex 2", rel: "扱う文書" }
    ]
  },
  {
    term: "アルゴリズムドリフト",
    reading: "あるごりずむどりふと",
    full: "algorithm drift",
    desc: "AIモデルの性能が、時間の経過や入力データの変化によって少しずつずれていくこと。Health Canadaの分散型治験ガイダンスでは、治験期間を通じた性能監視で考慮すべき点として挙げられています。",
    related: [
      { t: "生成AIの検証", rel: "確かめる作業" },
      { t: "分散型の要素", rel: "文脈" }
    ]
  },
  {
    term: "使用文脈（COU）",
    reading: "しようぶんみゃく",
    full: "Context of Use (COU)",
    desc: "AIモデルを何のために、どう使うかという具体的な文脈のこと。FDAのAIドラフトガイダンスでは、モデルの信頼性は一般論ではなく、この使用文脈ごとに評価するとされています。",
    related: [
      { t: "生成AIの検証", rel: "確かめる作業" },
      { t: "ガイダンス", rel: "出典の文書" }
    ]
  },
  {
    term: "基盤モデル",
    reading: "きばんもでる",
    full: "foundation model",
    desc: "大量のデータで事前学習され、さまざまな用途に転用される大規模なAIモデルのこと。IMDRFのGMLP最終文書では、製造業者の管理下にない基盤モデルを使うことが固有のリスクを生みうると指摘されています。",
    related: [
      { t: "生成AIの検証", rel: "確かめる作業" },
      { t: "ガイダンス", rel: "指摘の文書" }
    ]
  },
  {
    term: "Elsa",
    reading: "えるさ",
    full: "Elsa (FDA generative AI tool)",
    desc: "FDAが2025年6月2日に全庁展開した生成AIツール。臨床プロトコル審査の加速などに使われ、高セキュリティ環境内で動き、規制対象企業が提出したデータでは学習しません。",
    related: [
      { t: "生成AIの検証", rel: "あわせて考える" },
      { t: "一次情報", rel: "確認先" }
    ]
  },
  {
    term: "存在しない文献",
    reading: "そんざいしないぶんけん",
    full: "nonexistent reference",
    desc: "題名や著者名はもっともらしくても、実在しない引用文献のこと。PubMed IDを生成AIで文献リストへ変換した際に生じ、論文が撤回された事例があります。整形後も題名・DOI・PubMed IDの実在を全件確認します。",
    related: [
      { t: "ハルシネーション", rel: "起き方" },
      { t: "生成AIの検証", rel: "対策" }
    ]
  },
  {
    term: "品質部門（QU）",
    reading: "ひんしつぶもん",
    full: "Quality Unit (QU)",
    desc: "製造や文書が基準に適合しているかを確認・承認する責任部門のこと。FDAの警告書では、AIエージェントの出力や推奨は品質部門の権限ある人が確認・承認しなければならないと明記されました。",
    related: [
      { t: "生成AIの検証", rel: "確認する作業" },
      { t: "一次情報", rel: "照らす先" }
    ]
  }  ,
  {
    term: "カスタムGPT",
    reading: "かすたむじーぴーてぃー",
    full: "customized generative pretrained transformer (GPT)",
    desc: "特定の試験や業務に合わせて調整したGPTのこと。大規模ランダム化試験Sleep SMARTでは、実施施設の手順質問に答えるために使われ、中央チームが質問と回答を監視しました。誤解を招く回答もあったため、監視と人へのエスカレーションが前提になります。",
    related: [
      { t: "生成AIの検証", rel: "監視する作業" },
      { t: "ハルシネーション", rel: "注意したい失敗" }
    ]
  },
  {
    term: "規制サンドボックス",
    reading: "きせいさんどぼっくす",
    full: "regulatory sandbox",
    desc: "現行ルールでは開発できない革新的な医薬品について、当局の直接の監督のもと、期間を限って調整した要件を試す枠組みのこと。EU医薬品法制パッケージで導入され、2026年12月から適用される規定に含まれます。承認手続きの代替や近道ではありません。",
    related: [
      { t: "ガイダンス", rel: "あわせて読む文書" },
      { t: "一次情報", rel: "確認先" }
    ]
  },
  {
    term: "PCCP（事前変更管理計画）",
    reading: "ぴーしーしーぴー",
    full: "Predetermined Change Control Plan (PCCP)",
    desc: "AI搭載医療機器について、予定する変更、開発・検証・実装の方法、影響評価を事前に書いておく計画のこと。FDAの最終ガイダンスでは、販売申請の一部として審査され、計画に記載された変更ごとに新たな販売申請を出す必要がなくなります。",
    related: [
      { t: "生成AIの検証", rel: "確かめる作業" },
      { t: "ガイダンス", rel: "示した文書" }
    ]
  },
  {
    term: "高リスクAI",
    reading: "こうりすくえーあい",
    full: "high-risk AI system",
    desc: "EU AI法で、健康・安全・基本権への影響が大きいとして重い義務が課されるAIのこと。附属書IIIの用途に当たる形と、附属書Iの規制対象製品に組み込まれた形があり、義務の適用日が異なります。治験で使うAIが自動的に当たるわけではありません。",
    related: [
      { t: "ガイダンス", rel: "あわせて読む文書" },
      { t: "一次情報", rel: "確認先" }
    ]
  }
  ,
  {
    term: "データリーケージ",
    reading: "でーたりーけーじ",
    full: "data leakage",
    desc: "AIの評価で、本来分けておくべき情報が学習や前処理の過程に入り込み、性能が実際より良く見えてしまうこと。論文の記述では分からず、コードの点検で判明して論文が撤回された事例があります。",
    related: [
      { t: "生成AIの検証", rel: "確かめる作業" },
      { t: "一次情報", rel: "確認先" }
    ]
  },
  {
    term: "ドラッグ・ロス",
    reading: "どらっぐろす",
    full: "drug loss",
    desc: "海外で使える新薬が日本に入ってこない状態を指す言葉。経済産業省の2027年度予算案の事業では、その解消が目的の一つとして書かれています。",
    related: [
      { t: "一次情報", rel: "確認先" },
      { t: "ガイダンス", rel: "あわせて読む文書" }
    ]
  },
  {
    term: "先駆加算",
    reading: "せんくかさん",
    full: "先駆加算",
    desc: "革新的な新薬の薬価に上乗せされる加算の一つ。現行は10〜20％で、2027年度薬価改定の骨子（案）では引き上げが示されています。正式決定は未確認です。",
    related: [
      { t: "ドラッグ・ロス", rel: "あわせて読む" },
      { t: "一次情報", rel: "確認先" }
    ]
  }  ,
  {
    term: "計画的行動理論",
    reading: "けいかくてきこうどうりろん",
    full: "Theory of Planned Behavior (TPB)",
    desc: "態度、周囲の規範、行動を自分で統制できるという感覚が、行動の意図を形作るという理論。治験FAQをGPT-4oで書き換えた調査では、この枠組みで態度と参加意向の変化が測られました。",
    related: [
      { t: "一次情報", rel: "確認先" },
      { t: "生成AIの検証", rel: "確かめる作業" }
    ]
  },
  {
    term: "TrialGPT",
    reading: "とらいあるじーぴーてぃー",
    full: "TrialGPT",
    desc: "大規模言語モデルで患者と治験を照合する枠組み。候補治験の検索、選択基準ごとの適格性予測、治験ごとのスコア付けを3段階で行い、基準ごとの説明と根拠文も示します。人の担当者を外す仕組みではありません。",
    related: [
      { t: "生成AIの検証", rel: "確かめる作業" },
      { t: "一次情報", rel: "確認先" }
    ]
  }
  ,
  {
    term: "モデルリスク",
    reading: "もでるりすく",
    full: "model risk",
    desc: "モデル成果が判断に持つ重みと、誤った判断の帰結を組み合わせたもの。ICH M15では、モデル評価に必要な水準を決める鍵とされています。",
    related: [
      { t: "ガイダンス", rel: "示した文書" },
      { t: "一次情報", rel: "確認先" }
    ]
  },
  {
    term: "NDSGワークプラン",
    reading: "えぬでぃーえすじーわーくぷらん",
    full: "NDSG workplan (Network Data Steering Group workplan)",
    desc: "EMAとEU各国当局（HMA）の合同グループNDSGが採択した、データとAIに関する2025年から2028年までの活動計画。毎年更新され、AIは6つのワークストリームの1つです。",
    related: [
      { t: "ガイダンス", rel: "あわせて読む文書" },
      { t: "一次情報", rel: "確認先" }
    ]
  }

];

// 用語が出てくる記事（slug）。記事追加時にここも更新する。
var TERM_ARTICLES = {
  "ICH E6(R3)": [
    "ich-e6r3-annex2"
  ],
  "Annex 1": [
    "ich-e6r3-annex2"
  ],
  "Annex 2": [
    "ich-e6r3-annex2"
  ],
  "ガイダンス": [
    "ich-m15-midd-2026",
    "ema-hma-ndsg-workplan-2025-2028",
    "fda-pccp-ai-device-2025",
    "eu-ai-act-high-risk-postponed-2026",
    "eu-pharma-legislation-2026",
    "imdrf-gmlp-2025",
    "health-canada-decentralized-ai",
    "fda-ai-draft-guidance-2025",
    "ich-e6r3-annex2"
  ],
  "GCP": [
    "fda-purolea-ai-warning-letter-2026",
    "ich-e6r3-annex2"
  ],
  "Principles": [
    "imdrf-gmlp-2025",
    "ich-e6r3-annex2"
  ],
  "分散型の要素": [
    "ich-e6r3-annex2"
  ],
  "リアルワールドデータ": [
    "ich-e6r3-annex2"
  ],
  "アルゴリズムドリフト": [
    "health-canada-decentralized-ai"
  ],
  "使用文脈（COU）": [
    "fda-ai-draft-guidance-2025"
  ],
  "基盤モデル": [
    "imdrf-gmlp-2025"
  ],
  "Elsa": [
    "fda-elsa-2025"
  ],
  "存在しない文献": [
    "icu-ai-letter-retraction-2025"
  ],
  "品質部門（QU）": [
    "fda-purolea-ai-warning-letter-2026"
  ],
  "カスタムGPT": [
    "custom-gpt-site-questions-sleep-smart-2025"
  ],
  "規制サンドボックス": [
    "eu-pharma-legislation-2026"
  ],
  "PCCP（事前変更管理計画）": [
    "fda-pccp-ai-device-2025"
  ],
  "高リスクAI": [
    "eu-ai-act-high-risk-postponed-2026"
  ],
  "データリーケージ": [
    "eclinicalmedicine-data-leakage-retraction-2026"
  ],
  "ドラッグ・ロス": [
    "meti-innovative-medicines-subsidy-2027",
    "yakka-kaitei-kasan-2027"
  ],
  "先駆加算": [
    "yakka-kaitei-kasan-2027"
  ],
  "計画的行動理論": [
    "jmir-ai-faq-gpt4o-2026"
  ],
  "TrialGPT": [
    "trialgpt-patient-matching-2024"
  ],
  "モデルリスク": [
    "ich-m15-midd-2026"
  ],
  "NDSGワークプラン": [
    "ema-hma-ndsg-workplan-2025-2028"
  ],
  "一次情報": [
    "ich-m15-midd-2026",
    "ema-hma-ndsg-workplan-2025-2028",
    "ich-e6r3-annex2",
    "health-canada-decentralized-ai",
    "fda-ai-draft-guidance-2025",
    "imdrf-gmlp-2025",
    "fda-elsa-2025",
    "icu-ai-letter-retraction-2025",
    "fda-purolea-ai-warning-letter-2026",
    "custom-gpt-site-questions-sleep-smart-2025",
    "eu-pharma-legislation-2026",
    "fda-pccp-ai-device-2025",
    "eu-ai-act-high-risk-postponed-2026",
    "eclinicalmedicine-data-leakage-retraction-2026",
    "meti-innovative-medicines-subsidy-2027",
    "yakka-kaitei-kasan-2027",
    "jmir-ai-faq-gpt4o-2026",
    "trialgpt-patient-matching-2024"
  ]
};

// 本文に用語が出てこない用語の関連記事（slug）。検索リンクは残す。
var TERM_RELATED_ARTICLES = {
  "生成AIの検証": ["fda-ai-draft-guidance-2025"],
  "討論の記録": ["ich-e6r3-annex2"],
  "ハルシネーション": ["icu-ai-letter-retraction-2025"],
  "プラグマティックな要素": ["ich-e6r3-annex2"]
};
