/**
 * チーバくん注文アプリ 商品表 ― 商品写真の自動反映
 *
 * 使い方：商品シートの「画像：メイン」「画像：着用1」「画像：着用2」の列のセルに
 *   挿入 → 画像 → セル内に画像を挿入 で写真を入れるだけ。
 * 自動でドライブの「チーバくん注文アプリ 商品写真」フォルダに保存し、
 * 公開用のアドレスを「メイン写真」「着用写真」の列に書き込みます（アプリはそのアドレスを読みます）。
 * 大きさ・縦横比が決まりに合わない写真は反映せず、セルを赤くしてメモとお知らせで知らせます。
 *
 * 最初の1回だけ：メニュー「商品写真 → 自動反映をはじめる」を押して、アクセスを許可してください。
 */
const PHOTO_FOLDER = 'チーバくん注文アプリ 商品写真';
const PHOTO_COLS = ['画像：メイン', '画像：着用1', '画像：着用2'];

// 写真の大きさのきまり   minW：横幅の最小（px）  minR〜maxR：横÷縦 の範囲
const PHOTO_RULES = [
  {minW: 800, minR: 0.9, maxR: 1.35, label: '横800px以上・ほぼ正方形（横:縦 = 1:1 〜 4:3）／例：1000×900px'},
  {minW: 600, minR: 1.3, maxR: 1.8,  label: '横600px以上・横長（横:縦 = 3:2 前後）／例：900×600px'},
  {minW: 600, minR: 1.3, maxR: 1.8,  label: '横600px以上・横長（横:縦 = 3:2 前後）／例：900×600px'},
];
const BAD_COLOR = '#f8c9c4';

function onOpen() {
  SpreadsheetApp.getUi().createMenu('商品写真')
    .addItem('写真をいますぐアプリに反映', 'syncPhotosNow')
    .addItem('自動反映をはじめる（最初の1回）', 'setupPhotoSync')
    .addToUi();
}

// 表が変わるたびに syncPhotos が動くようにする
function setupPhotoSync() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('syncPhotos').forSpreadsheet(SpreadsheetApp.getActive()).onChange().create();
  syncPhotosNow();
}

// メニューから動かした時：結果を確認画面（OK で閉じる）で知らせる
function syncPhotosNow() {
  const r = syncPhotos();
  const ui = SpreadsheetApp.getUi();
  if (r.bad.length) {
    ui.alert('サイズが合わない写真があります',
      r.bad.map(b => '・' + b.where + '：' + b.size + '\n　→ ' + b.rule).join('\n\n') +
      '\n\n写真の大きさを合わせて、入れ直してください（赤いセル）。', ui.ButtonSet.OK);
  } else {
    ui.alert('商品写真', r.added ? r.added + ' 枚の写真をアプリに反映しました。（アプリへの表示まで数分かかります）' : '新しく反映する写真はありませんでした。', ui.ButtonSet.OK);
  }
}

function photoFolder_() {
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER);
}

// 写真を入れた時に自動で動く（確認画面は出せないので、赤いセル・メモ・右下のお知らせで知らせる）
function syncPhotos() {
  const result = {added: 0, bad: []};
  const lock = LockService.getDocumentLock();
  if (!lock.tryLock(20000)) return result;
  try {
    const ss = SpreadsheetApp.getActive();
    const props = PropertiesService.getDocumentProperties();
    ss.getSheets().forEach(sh => {
      const lastCol = sh.getLastColumn(), lastRow = sh.getLastRow();
      if (lastCol < 1 || lastRow < 2) return;
      const head = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(v => String(v).trim());
      const cId = head.indexOf('商品番号'), cName = head.indexOf('商品名'), cMain = head.indexOf('メイン写真'), cWear = head.indexOf('着用写真');
      const cImg = PHOTO_COLS.map(h => head.indexOf(h));
      if (cId < 0 || cMain < 0 || cImg[0] < 0) return;            // 商品シート以外は何もしない
      cImg.forEach((c, k) => { if (c >= 0) sh.getRange(1, c + 1).setNote('ここに「挿入 → 画像 → セル内に画像を挿入」で写真を入れます。\n大きさ：' + PHOTO_RULES[k].label); });
      const values = sh.getRange(2, 1, lastRow - 1, lastCol).getValues();
      values.forEach((row, i) => {
        const id = String(row[cId]).trim(), r = i + 2;
        if (!id) return;
        const urls = cImg.map((c, k) => {
          if (c < 0) return null;
          const cell = sh.getRange(r, c + 1), img = row[c];
          if (!img || typeof img.getContentUrl !== 'function') {         // 画像が無い・消した
            if (cell.getBackground() === BAD_COLOR) cell.setBackground(null).setNote('');
            return null;
          }
          const s = saveImage_(img, id + (k ? '_photo' + k : ''), sh.getSheetId() + ':' + id + ':' + k, props, PHOTO_RULES[k]);
          if (s.bad) {
            cell.setBackground(BAD_COLOR).setNote('⚠ この写真はアプリに反映していません\n今の大きさ：' + s.size + '\n必要な大きさ：' + PHOTO_RULES[k].label);
            result.bad.push({where: sh.getName() + ' ' + r + '行目「' + (row[cName] || id) + '」の' + PHOTO_COLS[k], size: s.size, rule: PHOTO_RULES[k].label});
            return null;
          }
          if (cell.getBackground() === BAD_COLOR) cell.setBackground(null);
          if (cell.getNote()) cell.setNote('');
          if (s.isNew) result.added++;
          return s.url;
        });
        if (urls[0] && row[cMain] !== urls[0]) sh.getRange(r, cMain + 1).setValue(urls[0]);
        // 着用写真：反映できた写真だけ入れ替え、反映できなかった枠は今の写真をそのまま残す
        if (cWear >= 0 && urls.slice(1).some(Boolean)) {
          const old = String(row[cWear] || '').split(/[、,，]/).map(s => s.trim());
          const wear = urls.slice(1).map((u, k) => u || old[k] || '').filter(Boolean).join('、');
          if (row[cWear] !== wear) sh.getRange(r, cWear + 1).setValue(wear);
        }
      });
    });
    if (result.bad.length) ss.toast(result.bad.length + ' 枚の写真はサイズが合わないため反映していません（赤いセルのメモを見てください）', '⚠ 商品写真', 15);
    else if (result.added) ss.toast(result.added + ' 枚の写真をアプリに反映しました', '商品写真', 5);
  } finally {
    lock.releaseLock();
  }
  return result;
}

// セル内の画像を調べ、決まりに合えばドライブに保存して公開用のアドレスを返す
function saveImage_(img, name, key, props, rule) {
  let blob;
  try {
    blob = UrlFetchApp.fetch(img.getContentUrl()).getBlob();
  } catch (e) {
    blob = UrlFetchApp.fetch(img.getContentUrl(), {headers: {Authorization: 'Bearer ' + ScriptApp.getOAuthToken()}}).getBlob();
  }
  const bytes = blob.getBytes();
  const dim = imageSize_(bytes);
  const size = dim ? dim.w + '×' + dim.h + 'px' : '大きさを読み取れませんでした（JPG か PNG にしてください）';
  if (!dim || dim.w < rule.minW || dim.w / dim.h < rule.minR || dim.w / dim.h > rule.maxR) return {bad: true, size: size};
  const md5 = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, bytes));
  const prev = JSON.parse(props.getProperty(key) || 'null');
  if (prev && prev.md5 === md5) return {url: prev.url, size: size};
  const ext = dim.type === 'png' ? '.png' : '.jpg';
  const file = photoFolder_().createFile(blob.setName(name + ext));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  if (prev && prev.fileId) { try { DriveApp.getFileById(prev.fileId).setTrashed(true); } catch (e) {} }
  const url = 'https://lh3.googleusercontent.com/d/' + file.getId() + '=w1200';
  props.setProperty(key, JSON.stringify({md5: md5, url: url, fileId: file.getId()}));
  return {url: url, size: size, isNew: true};
}

// JPG・PNG のファイルの頭から、横・縦の大きさを読む
function imageSize_(b) {
  const u = i => b[i] & 255;
  if (u(0) === 0x89 && u(1) === 0x50) {                         // PNG
    return {type: 'png', w: (u(16) << 24) + (u(17) << 16) + (u(18) << 8) + u(19), h: (u(20) << 24) + (u(21) << 16) + (u(22) << 8) + u(23)};
  }
  if (u(0) === 0xFF && u(1) === 0xD8) {                         // JPG
    let i = 2, orient = 1, w = 0, h = 0;
    while (i < b.length - 9) {
      if (u(i) !== 0xFF) { i++; continue; }
      const m = u(i + 1), len = (u(i + 2) << 8) + u(i + 3);
      if (m === 0xE1 && orient === 1) orient = exifOrientation_(b, i + 4, len - 2);
      if ((m >= 0xC0 && m <= 0xC3) || (m >= 0xC5 && m <= 0xC7) || (m >= 0xC9 && m <= 0xCB) || (m >= 0xCD && m <= 0xCF)) {
        h = (u(i + 5) << 8) + u(i + 6); w = (u(i + 7) << 8) + u(i + 8);
        break;
      }
      i += 2 + len;
    }
    if (!w) return null;
    return orient >= 5 ? {type: 'jpg', w: h, h: w} : {type: 'jpg', w: w, h: h};   // スマホ写真の縦向き情報を反映
  }
  return null;
}
function exifOrientation_(b, s, len) {
  const u = i => b[i] & 255;
  if (String.fromCharCode(u(s), u(s + 1), u(s + 2), u(s + 3)) !== 'Exif') return 1;
  const t = s + 6, le = u(t) === 0x49;
  const r16 = i => le ? u(i) + (u(i + 1) << 8) : (u(i) << 8) + u(i + 1);
  const r32 = i => le ? u(i) + (u(i + 1) << 8) + (u(i + 2) << 16) + (u(i + 3) << 24) : (u(i) << 24) + (u(i + 1) << 16) + (u(i + 2) << 8) + u(i + 3);
  const ifd = t + r32(t + 4), n = r16(ifd);
  for (let k = 0; k < n; k++) { const e = ifd + 2 + k * 12; if (r16(e) === 0x0112) return r16(e + 8); }
  return 1;
}
