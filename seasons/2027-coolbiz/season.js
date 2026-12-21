/* =====================================================================
   シーズン設定：2027 チーバくん COOL BIZ（見本）
   ---------------------------------------------------------------------
   ※ これは配色と切り替えを確かめるための見本です。
     商品・価格・期間は仮の内容です。カタログが確定したら書き換えてください。
   写真は seasons/2027-coolbiz/images/ に置きます（無い間は商品イラストを表示）。
   ===================================================================== */
window.SEASON = {
  id: '2027-coolbiz',

  // ---------- 表示する文言 ----------
  title:    '2027 チーバくん COOL BIZ',
  shortName:'チーバくん COOL BIZ',
  subtitle: 'Spring & Summer',
  catch:    'この夏も涼しく快適に！ 職場で着られるチーバくんビジネスウェア',
  badges:   ['期間限定','数量限定'],
  mailItems:'ポロシャツ・Tシャツ等のチーバくんウェア',

  // ---------- 番号の付け方 ----------
  orderPrefix: 'C27',
  codeYear:    '27',

  // ---------- 配色（COOL BIZ：ネイビー×アクアブルー×ミント） ----------
  theme: {
    brand:  '#1a4f8b',
    accent: '#0a8fd0',
    accent2:'#33c2ae',
    bg:     '#f2f8fc',
    soft:   '#e2f0f9',
    tint:   '#eef7fc',
    tint2:  '#dbeaf5',
    ink:    '#1d2f44',
    sub:    '#5a6d80',
    line:   '#d3e3ef',
    dark:   '#163352',
    sched:  '#2f78b5',   // 受付期間の帯の色
    deco1:  '#bfe3f5',   // トップ下の飾りの丸
    deco2:  '#cdeee6',
    deco3:  '#9cc9e6',
  },

  // ---------- 商品の表（スプレッドシート） ----------
  // 商品・色はこの表から読み込みます（表が読めない時は下の products / colors を使います）。
  // Googleスプレッドシート「チーバくん注文アプリ 商品表」の「2027商品」「2027色」シートを読み込みます。
  // Google が読めない時は、うしろに書いた CSV ファイルを予備として使います。
  productSheet: ['https://docs.google.com/spreadsheets/d/e/2PACX-1vTqZ6nDVFypC9zYhqsTfvBwI0SijPHJB8anUEpJnz4e7aFhijmvQANE-q6r9uH6AMQ1LSMDy5it2Fv4/pub?gid=1825722382&single=true&output=csv', 'seasons/2027-coolbiz/products.csv'],
  colorSheet:   ['https://docs.google.com/spreadsheets/d/e/2PACX-1vTqZ6nDVFypC9zYhqsTfvBwI0SijPHJB8anUEpJnz4e7aFhijmvQANE-q6r9uH6AMQ1LSMDy5it2Fv4/pub?gid=137742821&single=true&output=csv', 'seasons/2027-coolbiz/colors.csv'],
  sheetEditUrl: 'https://docs.google.com/spreadsheets/d/1bGD8ETz7iBtnKwEKfmyyXMaAZ7LOjkiA3Nsn6jvUCBs/edit#gid=1825722382',   // 受注管理画面の「表を開いて編集する」リンク

  // ---------- 写真 ----------
  imageDir: 'seasons/2027-coolbiz/images/',
  ext: 'jpg',
  topImage: 'top-photo.jpg',             // トップの着用イメージ写真（AI生成の仮写真）
  topImageNote: '※イメージ（AI生成・仮）',
  topImageAlt: 'オフィスでポロシャツを着て仕事をする男女（着用イメージ）',
  topWearPid: 'c1',
  topWearLabel: '①ドライポロシャツ',
  topWearColors: 'サックス／ホワイト',
  heroImage: 'top-photo.jpg',

  // ---------- 受付期間・送料（仮） ----------
  demoToday: '2027-03-10T10:00:00+09:00',
  periods: [
    {id:1, name:'第1回受付', from:'2027-03-01', to:'2027-03-31', deliver:'2027-04-30'},
    {id:2, name:'第2回受付', from:'2027-04-01', to:'2027-04-30', deliver:'2027-05-31'},
    {id:3, name:'最終受付',  from:'2027-05-01', to:'2027-05-31', deliver:'2027-06-30'},
  ],
  shipping: { free: 28000, fee: 700 },

  // ---------- 色の見本 ----------
  colors: {
    'ホワイト':'#f7f7f7','サックス':'#9cc7e6','ミント':'#a8dcc8','ネイビー':'#25304d','ライトイエロー':'#f3e58a',
    'ターコイズ':'#2bb3c0','ライトグレー':'#d5d8db','コーラル':'#f28b74','コバルトブルー':'#2d5fb8',
  },

  // ---------- 商品（見本：カタログ確定後に差し替え） ----------
  products: [
    {id:'c1',no:'①',name:'ドライポロシャツ',shape:'polo',price:2310,price3L:2530,designs:['横向き刺繍','おてふり刺繍','プリント'],
      colors:['ホワイト','サックス','ミント','ネイビー','ライトイエロー'],newColor:'ミント',sizes:['SS','S','M','L','LL','3L'],
      spec:'【見本】男女兼用／ポリエステル100% メッシュ／吸汗速乾・UVカット・左胸ポケット',
      chart:{'身丈':[62,65,68,71,74,77],'身巾':[44,47,50,53,56,60],'肩巾':[42,44,46,48,50,53],'袖丈':[19,20,21,22,23,25]},
      images:{main:'c1.jpg',photos:[]}},
    {id:'c2',no:'②',name:'ドライTシャツ',shape:'tee',price:1650,price3L:1870,designs:['プリント（CHIBA）'],
      colors:['ホワイト','ターコイズ','ライトグレー','ネイビー','コーラル'],sizes:['SS','S','M','L','LL','3L'],
      spec:'【見本】男女兼用／ポリエステル100%／吸汗速乾・UVカット',
      chart:{'身丈':[62,65,68,71,74,77],'身巾':[44,47,50,53,56,60],'肩巾':[40,42,44,46,48,51],'袖丈':[17,18,19,20,21,22]},
      images:{main:'c2.jpg',photos:[]}},
    {id:'c3',no:'③',name:'ボタンダウンポロシャツ',shape:'polo',price:2750,designs:['横向き刺繍','おてふり刺繍'],
      colors:['ホワイト','サックス','ネイビー','コバルトブルー'],sizes:['S','M','L','LL','3L'],
      spec:'【見本】男女兼用／ポリエステル100% 鹿の子／吸汗速乾・ボタンダウン衿',
      chart:{'身丈':[66,69,72,75,78],'身巾':[48,51,54,57,61],'肩巾':[43,45,47,49,52],'袖丈':[20,21,22,23,25]},
      images:{main:'c3.jpg',photos:[]}},
    {id:'c4',no:'④',name:'UVカット長袖Tシャツ',shape:'long',price:2200,price3L:2420,designs:['左袖プリント'],
      colors:['ホワイト','ライトグレー','ネイビー'],sizes:['SS','S','M','L','LL','3L'],
      spec:'【見本】男女兼用／ポリエステル100%／吸汗速乾・UVカット（冷房対策にも）',
      chart:{'身丈':[62,65,68,71,74,77],'身巾':[42,45,48,51,54,58],'肩巾':[39,41,43,45,47,50],'袖丈':[58,60,61,62,63,64]},
      images:{main:'c4.jpg',photos:[]}},
  ],
  // demoOrders を書かない場合は、上の商品からデモ用の注文が自動で作られます
};
