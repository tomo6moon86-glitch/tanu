const genzoLines = {
  intro: [
    "オレはゲンゾー。これから身だしなみをチェックする。",
    "先に言っとく。ここは甘くねぇ。",
    "“なんとなく大丈夫”って思ってるやつほど、足元すくわれるぞ。"
  ],
  rules: [
    "ルールはシンプルだ。",
    "このチェックは“減点方式”…じゃない。",
    "ひとつでも当てはまれば、その時点でアウトだ。",
    "身だしなみは“全部できて当たり前”だからだ。",
    "満点で、やっとスタートラインだ。"
  ],
  start: ["じゃあ始めるぞ。", "自分に甘くなるなよ。", "“現実”で答えろ。"],
  randomCheck: [
    "…それ、本気で大丈夫だと思ってるのか？",
    "見てる側は、ちゃんと気づいてるぞ",
    "“これくらい”が一番危ない",
    "細かいところほど、差が出る"
  ]
};

const pinoEnding = [
  "びっくりしちゃったよね…。でも、気づけたら前に進めるよ。",
  "結果がショックでも大丈夫。直せるところばかりだよ…！",
  "入倉結婚相談所では、専属カウンセラーが身だしなみ改善を一緒にサポートしてくれるんだよ…！",
  "パーソナルカラー診断や服装同行で、“似合う”が分かるようになるの♡",
  "ひとりで悩まなくていいから、安心して進めようね…！"
];

const checklist = [
  ["髪", "最後の美容院から3ヶ月以上経っている"],
  ["髪", "前髪が目にかかっている"],
  ["髪", "横の髪が耳にかかっている（短髪）"],
  ["髪", "寝ぐせがある状態で外出している"],
  ["髪", "スタイリング剤でベタついている"],

  ["ヒゲ・顔", "ヒゲの剃り残しがある"],
  ["ヒゲ・顔", "青ヒゲが目立つ（対策なし）"],
  ["ヒゲ・顔", "鼻毛が見えている"],
  ["ヒゲ・顔", "Tゾーンがテカっている"],
  ["ヒゲ・顔", "肌が乾燥して粉をふいている"],
  ["ヒゲ・顔", "目やにが残っている"],

  ["眉", "眉毛が目にかかっている"],
  ["眉", "眉下の産毛が未処理"],
  ["眉", "左右の形が大きく違う"],

  ["服装", "肩の位置が合っていない"],
  ["服装", "服がパツパツ"],
  ["服装", "シワが目立つ"],
  ["服装", "ヨレている"],
  ["服装", "襟元が黄ばんでいる"],
  ["服装", "シミがある"],
  ["服装", "毛玉がある"],

  ["靴", "つま先が汚れている"],
  ["靴", "白い靴が黒ずんでいる"],
  ["靴", "かかとを踏んでいる"],

  ["におい", "朝歯磨きをしていない"],
  ["におい", "外出前にケアしていない"],
  ["におい", "汗をかいた後そのまま"],
  ["におい", "制汗対策をしていない"],
  ["におい", "洗っていない服を着ている"],
  ["におい", "生乾き臭がする"],
  ["におい", "タバコ臭がする"],
  ["におい", "香水をつけすぎている"],

  ["細部", "爪が伸びている"],
  ["細部", "爪に汚れがある"],
  ["細部", "唇が荒れている"],
  ["細部", "財布がボロボロ"],
  ["細部", "カバンの中が散らかっている"]
];

const adviceMap = {
  "髪": ["美容院は1〜2ヶ月以内にカット", "前髪は目にかからない長さに", "寝ぐせは整えてから外出"],
  "ヒゲ・顔": ["ヒゲは剃り残しチェック", "鼻毛・目やには出発前に確認", "テカリ/乾燥はスキンケアで調整"],
  "眉": ["眉は目にかからない長さに整える", "眉下の産毛を処理", "左右バランスを合わせる"],
  "服装": ["サイズは肩幅基準で選ぶ", "シワはアイロン/スチーマー", "黄ばみ・シミ・毛玉の服は入れ替える"],
  "靴": ["つま先の汚れを落とす", "白靴の黒ずみをケア", "かかとを踏まない"],
  "におい": ["外出前に歯磨き or マウスウォッシュ", "制汗剤を使用", "洗濯済みの服を着る", "香水は控えめ"],
  "細部": ["爪を短く清潔に", "リップで唇の乾燥対策", "財布・カバンを整理整頓"]
};

const els = {
  speaker: document.getElementById("speaker"),
  line: document.getElementById("line"),
  startPanel: document.getElementById("startPanel"),
  quizPanel: document.getElementById("quizPanel"),
  resultPanel: document.getElementById("resultPanel"),
  progressText: document.getElementById("progressText"),
  progressBar: document.getElementById("progressBar"),
  questionCategory: document.getElementById("questionCategory"),
  questionText: document.getElementById("questionText"),
  resultBadge: document.getElementById("resultBadge"),
  resultComment: document.getElementById("resultComment"),
  adviceBlock: document.getElementById("adviceBlock"),
  fatalBlock: document.getElementById("fatalBlock"),
  pinoMessage: document.getElementById("pinoMessage")
};

let index = 0;
let ngItems = [];

function setDialogue(speaker, text) {
  els.speaker.textContent = speaker;
  els.line.textContent = text;
}

function updateQuestion() {
  const [cat, q] = checklist[index];
  els.questionCategory.textContent = `【${cat}】`;
  els.questionText.textContent = q;
  els.progressText.textContent = `${index + 1} / ${checklist.length}`;
  els.progressBar.value = ((index + 1) / checklist.length) * 100;

  if (index % 5 === 0 && index !== 0) {
    const random = genzoLines.randomCheck[Math.floor(Math.random() * genzoLines.randomCheck.length)];
    setDialogue("ゲンゾー", random);
  }
}

function answer(isYes) {
  const [cat, q] = checklist[index];
  if (isYes) {
    ngItems.push({ cat, q });
    setDialogue("ゲンゾー", "そこ、甘い。");
    setTimeout(() => setDialogue("ピノ", "でもね、ここ直せば大丈夫だよ…！"), 700);
  }
  index += 1;

  if (index >= checklist.length) {
    showResult();
    return;
  }
  updateQuestion();
}

function showResult() {
  els.quizPanel.classList.add("hidden");
  els.resultPanel.classList.remove("hidden");

  const ngCount = ngItems.length;
  const hasFatal = ngItems.some((i) => i.cat === "におい");

  const result = ngCount === 0 ? "クリア（スタートライン）" : "要改善";
  els.resultBadge.textContent = result;
  els.resultBadge.className = `result-badge ${ngCount === 0 ? "ok" : "ng"}`;

  if (ngCount === 0) {
    setDialogue("ゲンゾー", "……全部クリアか。だが勘違いするな。それでやっと普通だ。");
    els.resultComment.textContent = "マイナスがないだけで、プラスじゃない。ここから先で差がつきます。";
  } else if (hasFatal) {
    setDialogue("ゲンゾー", "…致命的にアウトなポイントがある。まずそこを直せ。",);
    els.resultComment.textContent = "におい項目は第一印象に直結します。最優先で改善してください。";
  } else if (ngCount <= 2) {
    setDialogue("ゲンゾー", "止まれ。いくつか見逃せないポイントがある。今すぐ潰せ。",);
    els.resultComment.textContent = "惜しい状態です。あと一歩で印象は大きく変わります。";
  } else {
    setDialogue("ゲンゾー", "この状態じゃ厳しい。だが、直せば一気に変わる。",);
    els.resultComment.textContent = "複数項目の改善が必要です。順番に対策していきましょう。";
  }

  els.fatalBlock.classList.toggle("hidden", !hasFatal);

  const cats = [...new Set(ngItems.map((i) => i.cat))];
  if (cats.length === 0) {
    els.adviceBlock.innerHTML = "<p>改善アドバイスはありません。現在の状態を維持しましょう。</p>";
  } else {
    els.adviceBlock.innerHTML = cats
      .map((cat) => {
        const tips = (adviceMap[cat] || []).map((t) => `<li>${t}</li>`).join("");
        return `<h4>【${cat}】</h4><ul>${tips}</ul>`;
      })
      .join("");
  }

  els.pinoMessage.textContent = pinoEnding.join(" ");
}

function startGame() {
  ngItems = [];
  index = 0;

  setDialogue("ゲンゾー", [...genzoLines.intro, ...genzoLines.rules, ...genzoLines.start].join(" "));
  els.startPanel.classList.add("hidden");
  els.resultPanel.classList.add("hidden");
  els.quizPanel.classList.remove("hidden");
  updateQuestion();
}

document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("yesBtn").addEventListener("click", () => answer(true));
document.getElementById("noBtn").addEventListener("click", () => answer(false));
document.getElementById("restartBtn").addEventListener("click", () => {
  els.startPanel.classList.remove("hidden");
  els.quizPanel.classList.add("hidden");
  els.resultPanel.classList.add("hidden");
  setDialogue("ゲンゾー", "最後にもう一回言う。身だしなみは、できて当たり前だ。整えてから出直してこい。…できたら、次に進め。");
});
