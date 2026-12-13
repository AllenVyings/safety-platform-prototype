/**
 * 二维码卡片拼装引擎（共享）— 官方头部切图 + 真实码点，逐对象出图，多图打包 zip
 * 版式（画布 686×1066，与官方头部切图 686×367 同宽零失真）：
 *   A. 头部区（官方切图整幅：南山 logo /「一码赋安全」/「微信扫码/码上排查」双胶囊，
 *      按码类型分色：企业=青绿 场所=橙 危险源=黄 重点场所=绿 监管=蓝 项目=红）
 *      + 动态叠加「南山区{类型}码」大标题（切图空白带，样例版式位置）
 *   B. 码区：白色圆角卡内真实二维码（qrcode-generator，码点含对象唯一 URL）
 *   C. 底部名称区：对象名称黑字居中（超长自动缩字号）
 * 模板：enterprise 企业码 / place 场所码 / hazard 危险源码 / keyplace 重点场所码
 *       / supervise 监管码 / project 项目码
 * 依赖：js/vendor/qrcode.min.js（码点）、js/vendor/jszip.min.js（打包）
 * 素材：images/qr-heads/head-<type>.png（官方头部切图，686×367）
 *
 * 用法：
 *   QrcodeCardKit.buildCardBlob({ objectType:'enterprise', objectName:'深圳市天道医药有限公司', url:'https://…' })
 *     → Promise<Blob>          // 单张 PNG
 *   QrcodeCardKit.buildZip([{ name, objectType, url }, …]) → Promise<Blob>   // 多图 zip
 */
(function (global) {
  'use strict';

  /* ======================= 模板与版式常量 ======================= */

  var TITLE_MAP = {
    enterprise: '南山区企业码',
    place: '南山区场所码',
    hazard: '南山区危险源码',
    keyplace: '南山区重点场所码',
    supervise: '南山区监管码',
    project: '南山区项目码'
  };

  /* 官方头部切图（686×367），按码类型分色；路径相对模块页（modules/<端>/ 两层） */
  var HEAD_BASE = '../../images/qr-heads/head-';
  var HEAD_W = 686;
  var HEAD_H = 367;

  var SCALE = 1;                 /* 素材原生 1x，头部零失真 */
  var W = HEAD_W * SCALE;        /* 画布宽 686 */
  var H = 1066;                  /* 单行名称画布高（样例 543×844 等比放大 1.263） */
  var H_TWO_LINE = 1163;         /* 两行名称画布高（场所/危险源样例 543×921 等比） */
  var INK = '#1f2329';           /* 底部名称黑 */
  var FONT = '"PingFang SC","Microsoft YaHei","Helvetica Neue",Arial,sans-serif';

  /* 两行名称（场所/危险源挂企业）：第二行对象名按码类型头部色 */
  var NAME_TWO_LINE = { place: true, hazard: true };
  var NAME_COLOR = {
    place: '#f5883c',            /* 场所码头部橙 */
    hazard: '#f0b32e'            /* 危险源码头部黄 */
  };

  var headCache = {};            /* objectType → Image 预加载缓存 */

  /* ======================= 基础工具 ======================= */

  function roundRectPath(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function fitFontSize(ctx, text, maxWidth, startSize, weight) {
    var size = startSize;
    for (; size > 12; size -= 1) {
      ctx.font = weight + ' ' + size + 'px ' + FONT;
      if (ctx.measureText(text).width <= maxWidth) break;
    }
    return size;
  }

  function canvasToBlob(canvas) {
    return new Promise(function (resolve, reject) {
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          blob ? resolve(blob) : reject(new Error('toBlob 返回空'));
        }, 'image/png');
        return;
      }
      /* 兼容兜底：dataURL → Blob */
      try {
        var parts = atob(canvas.toDataURL('image/png').split(',')[1]).split('');
        var bytes = new Uint8Array(parts.length);
        for (var i = 0; i < parts.length; i++) bytes[i] = parts[i].charCodeAt(0);
        resolve(new Blob([bytes], { type: 'image/png' }));
      } catch (err) { reject(err); }
    });
  }

  function sanitizeFileName(name) {
    return String(name || '未命名').replace(/[\\/:*?"<>|\r\n]/g, '_').replace(/\s+/g, '');
  }

  /* ======================= 头部区（官方切图 + 动态标题） ======================= */

  function loadHead(objectType) {
    if (headCache[objectType]) {
      return headCache[objectType].complete ? Promise.resolve(headCache[objectType]) : Promise.reject(new Error('头部图加载中/失败'));
    }
    var img = new Image();
    headCache[objectType] = img;
    return new Promise(function (resolve, reject) {
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('头部切图加载失败：' + objectType)); };
      img.src = HEAD_BASE + objectType + '.png';
    });
  }

  function preloadHead(objectType) {
    return loadHead(objectType);
  }

  function drawHead(ctx, headImg, title) {
    /* 官方切图整幅铺底（logo/标语/纹理/双胶囊全部为官方素材） */
    ctx.drawImage(headImg, 0, 0, W, HEAD_H);
    /* 动态大标题「南山区{类型}码」：叠加在切图空白带（logo 行与胶囊行之间），居中白色 */
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '800 ' + 56 * SCALE + 'px ' + FONT;
    ctx.fillText(title, W / 2, 232 * SCALE);
    ctx.textAlign = 'left';
  }

  /* ======================= 二维码 ======================= */

  /* 真实码点：qrcode-generator 自动型号 / M 纠错；返回含 quiet zone 的独立 canvas */
  function makeQrCanvas(text, size) {
    var qr = global.qrcode(0, 'M');
    qr.addData(String(text));
    qr.make();
    var count = qr.getModuleCount();
    var quiet = 2;                                    /* 2 模块白边 */
    var px = Math.max(2, Math.floor(size / (count + quiet * 2)));
    var real = px * (count + quiet * 2);
    var cv = document.createElement('canvas');
    cv.width = real;
    cv.height = real;
    var ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, real, real);
    ctx.fillStyle = '#000';
    for (var row = 0; row < count; row++) {
      for (var col = 0; col < count; col++) {
        if (qr.isDark(row, col)) {
          ctx.fillRect((col + quiet) * px, (row + quiet) * px, px, px);
        }
      }
    }
    return cv;
  }

  function drawQrCard(ctx, url) {
    /* 白色圆角码卡（带浅边框）：样例 543 基准 (56,310,430,436) 等比 → 686 基准 */
    var cardW = 543 * SCALE, cardH = 550 * SCALE;
    var cardX = (W - cardW) / 2, cardY = 391 * SCALE;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 18 * SCALE);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#e8eef2';
    ctx.lineWidth = 1.5 * SCALE;
    ctx.stroke();

    /* 码点居中嵌入（卡内留白 ~47） */
    var qrSize = cardW - 94 * SCALE;
    var qrCv = makeQrCanvas(url, qrSize);
    var qx = cardX + (cardW - qrCv.width) / 2;
    var qy = cardY + (cardH - qrCv.height) / 2;
    ctx.drawImage(qrCv, qx, qy);
  }

  /* ======================= 底部名称 ======================= */

  /* 单行：对象名称黑字居中。
     两行（场所/危险源且带 parentName）：第一行所属企业黑字 + 第二行对象名按码类型头部色 */
  function drawName(ctx, name, parentName, objectType) {
    var maxW = W - 60 * SCALE;
    ctx.textAlign = 'center';
    if (parentName && NAME_TWO_LINE[objectType]) {
      /* 第一行：所属企业名称（黑） */
      var pSize = fitFontSize(ctx, String(parentName), maxW, 33 * SCALE, '400');
      ctx.fillStyle = INK;
      ctx.font = '400 ' + pSize + 'px ' + FONT;
      ctx.fillText(String(parentName), W / 2, 1010 * SCALE, maxW);
      /* 第二行：对象名称（按码类型头部色，字号略小） */
      var oSize = fitFontSize(ctx, String(name || ''), maxW, 30 * SCALE, '400');
      ctx.fillStyle = NAME_COLOR[objectType] || INK;
      ctx.font = '400 ' + oSize + 'px ' + FONT;
      ctx.fillText(String(name || ''), W / 2, 1092 * SCALE, maxW);
    } else {
      var size = fitFontSize(ctx, String(name || ''), maxW, 33 * SCALE, '400');
      ctx.fillStyle = INK;
      ctx.font = '400 ' + size + 'px ' + FONT;
      ctx.fillText(String(name || ''), W / 2, 1010 * SCALE, maxW);
    }
    ctx.textAlign = 'left';
  }

  /* ======================= 单卡 / 打包 ======================= */

  /**
   * 单张卡片 PNG Blob
   * @param {Object} opts { objectType, objectName, url, parentName? }
   *   parentName：所属企业名称——场所/危险源（NAME_TWO_LINE）传入时画两行名称（画布加高至 1163），其余类型忽略
   */
  function buildCardBlob(opts) {
    if (!opts || !TITLE_MAP[opts.objectType]) {
      return Promise.reject(new Error('未知码类型：' + (opts && opts.objectType)));
    }
    var twoLine = !!(opts.parentName && NAME_TWO_LINE[opts.objectType]);
    return preloadHead(opts.objectType).then(function (headImg) {
      var canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = twoLine ? H_TWO_LINE : H;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, W, canvas.height);
      drawHead(ctx, headImg, TITLE_MAP[opts.objectType]);
      drawQrCard(ctx, opts.url);
      drawName(ctx, opts.objectName, opts.parentName, opts.objectType);
      return canvasToBlob(canvas);
    });
  }

  /**
   * 多对象打包 zip（PNG 已压缩，STORE 存储最快）
   * @param {Array<{name:string, objectType:string, url:string}>} objects
   * @param {Function} [onProgress] (done, total) 进度回调
   */
  function buildZip(objects, onProgress) {
    var list = (objects || []).filter(function (o) { return o && o.name; });
    if (!list.length) return Promise.reject(new Error('无可导出的二维码对象'));
    var zip = new global.JSZip();
    var usedNames = {};
    var done = 0;
    return list.reduce(function (chain, obj) {
      return chain.then(function () {
        return buildCardBlob({ objectType: obj.objectType, objectName: obj.name, url: obj.url, parentName: obj.parentName });
      }).then(function (blob) {
        var base = sanitizeFileName(obj.name);
        var fileName = usedNames[base] ? base + '(' + (usedNames[base] + 1) + ')' : base;
        usedNames[base] = (usedNames[base] || 0) + 1;
        zip.file(fileName + '.png', blob);
        done += 1;
        if (typeof onProgress === 'function') onProgress(done, list.length);
      });
    }, Promise.resolve()).then(function () {
      return zip.generateAsync({ type: 'blob', compression: 'STORE' });
    });
  }

  /* ======================= 对外 API ======================= */

  global.QrcodeCardKit = {
    buildCardBlob: buildCardBlob,
    buildZip: buildZip,
    setHeadBase: function (base) { HEAD_BASE = base; headCache = {}; },
    TITLE_MAP: TITLE_MAP,
    sanitizeFileName: sanitizeFileName
  };
})(window);
