/* =========================================================
   更新用ファイル（ふだん触るのはこのファイルだけでOK）
   ---------------------------------------------------------
   ■ お知らせを追加するとき
     NEWS の一番上に、次の1行をコピーして書き足してください。
       { date: "2026.12.01", tag: "活動", text: "ここに本文", link: "" },
     ・tag は「活動」「受賞」「メディア」「イベント」「お知らせ」など自由
     ・link にURLを入れると「詳しく見る」リンクが付きます（不要なら "" のまま）

   ■ 模写作品を追加するとき
     画像を images フォルダに入れて、GALLERY に1行書き足してください。
       { file: "sketch-5.jpg", title: "作品タイトル" },

   ■ SNSを追加・変更するとき
     LINKS（ONモードのお問い合わせ欄）と LINKS_OFF（OFFモードの発信欄）に
       { label: "表示名", url: "https://..." },
     の形で書き足してください。url が "" のものは表示されません。
   ========================================================= */

const NEWS = [
  { date: "2026.12", tag: "お知らせ", text: "公式サイトを公開しました。", link: "" },
  { date: "2026.12", tag: "就任", text: "一般社団法人 探究共創基準協会（ICSA）の業務執行理事に就任しました。「認証」の領域を担当します。", link: "https://icsa.or.jp/" },
  { date: "2026.12", tag: "活動", text: "第79回自主法政祭（多摩祭）で広告協賛責任者を務め、目標を達成。2年間の実行委員活動に一区切りをつけました。", link: "" },
  { date: "2026.11", tag: "受賞", text: "「できタウン」が法政大学「たまらぼ」2026年度DEMO DAYで最優秀賞を受賞しました。システム開発責任者を務めています。", link: "https://www.hosei.ac.jp/info/article-20261130174944/" },
  { date: "2026.11", tag: "受賞", text: "「エコぴょん ものものコネクト」がKANDAI×CHUO×HOSEI SDGsアクションプランコンテスト2026でサポート企業賞（株式会社日本旅行）を受賞しました。", link: "" },
  { date: "2026.10", tag: "メディア", text: "小学館「Steenz」の「気になる10代名鑑」に掲載していただきました。", link: "https://steenz.jp/63257/" },
  { date: "2026.10", tag: "メディア", text: "母校・法政大学第二中・高等学校の2026年度学校パンフレットに掲載していただきました。", link: "https://hosei2.gakuran.jp/" },
  { date: "2026.10", tag: "イベント", text: "「いつものもしも」として、小田原市で防災イベントを開催しました。", link: "" },
  { date: "2026.09", tag: "イベント", text: "Glass Rock夏祭り2026を主催。念願だった盆踊りを実現しました。", link: "" },
  { date: "2026.05", tag: "イベント", text: "第43回スポーツフェスティバルを実行委員長として開催（約1,300名参加）。", link: "https://www.hosei.ac.jp/tama/info/article-20260602160141/" },
  { date: "2025.11", tag: "受賞", text: "「方舟の旅」が法政大学「たまらぼ」2025年度DEMO DAYで最優秀賞を受賞しました。", link: "https://www.hosei.ac.jp/sic/lab/info/article-20251107112743/" },
];

const GALLERY = [
  { file: "sketch-1.jpg", title: "模写作品 1" },
  { file: "sketch-2.jpg", title: "模写作品 2" },
  { file: "sketch-3.jpg", title: "模写作品 3" },
  { file: "sketch-4.jpg", title: "模写作品 4" },
];

/* お問い合わせ用のメールアドレス（決まったら "" の中に入れてください） */
const EMAIL = "";   // 例: "kotaro@example.com"

/* ONモード：お問い合わせ欄のSNS */
const LINKS = [
  { label: "Instagram", url: "https://www.instagram.com/kotarootsuki1029/" },
  { label: "Threads",   url: "https://www.threads.com/@kotarootsuki1029" },
  { label: "TikTok",    url: "https://www.tiktok.com/@torihoudai" },
  { label: "GitHub",    url: "" },
];

/* OFFモード：趣味の発信 */
const LINKS_OFF = [
  { label: "Instagram（日常アカウント）", url: "https://www.instagram.com/kotarootsuki_days/" },
  { label: "X",                           url: "https://x.com/mcd15oqqnk16b4g" },
  { label: "旅ブログ（note）",            url: "https://note.com/koukoutabi/portal" },
];
