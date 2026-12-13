/**
 * 导出表格交互套件（共享，2.0 参考样例范式）
 * 提供四个可独立接入的交互件，样式以 .etk- 前缀作用域注入，不影响页面既有样式：
 *
 * ExportTableKit.selection(opts)      跨页勾选 + 操作条（已选 N 条（支持跨页勾选）/清空选择/导出已选）
 * ExportTableKit.columnSettings(opts) 列设置(N) 按钮 + 浮层双列网格（全选/恢复默认/至少保留一个字段）
 * ExportTableKit.freezeStyle(opts)    三列冻结 CSS（勾选框/序号/主键列 sticky + 分隔阴影）
 * ExportTableKit.instantQuery(opts)   即时查询（下拉/日期 change 即查、文本 Enter 查）
 *
 * 接入示例见 modules/super-admin/ent-manage.html（试点页）。
 */
(function (global) {
  'use strict';

  var styleInjected = false;

  function injectStyle() {
    if (styleInjected) return;
    styleInjected = true;
    var css = [
      /* —— 操作条 —— */
      '.etk-sel-bar{display:none;align-items:center;gap:8px;height:38px;margin-bottom:12px;padding:0 14px;border:1px solid #d5e5ff;border-radius:6px;background:#eef5ff;color:#2b5bbf;font-size:12.5px}',
      '.etk-sel-bar.show{display:flex}',
      '.etk-sel-bar svg{width:15px;height:15px;flex:0 0 15px}',
      '.etk-sel-bar b{font-weight:700;color:#1677ff}',
      '.etk-sel-bar .etk-bar-actions{margin-left:auto;display:flex;align-items:center;gap:12px}',
      '.etk-link{color:#1677ff;cursor:pointer;font-size:12.5px;background:none;border:none;padding:0;font-family:inherit}',
      '.etk-link:hover{text-decoration:underline}',
      '.etk-btn-ghost{height:26px;padding:0 10px;background:#fff;border:1px solid #dfe6f2;color:#5a6478;border-radius:5px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:12px;font-family:inherit}',
      '.etk-btn-ghost:hover{border-color:#1677ff;color:#1677ff}',
      '.etk-btn-ghost svg{width:13px;height:13px}',
      /* —— 列设置浮层 —— */
      '.etk-cols-wrap{position:relative;display:inline-block}',
      '.etk-cols-pop{position:absolute;right:0;top:36px;width:400px;background:#fff;border:1px solid #e8edf6;border-radius:8px;box-shadow:0 10px 30px rgba(31,62,120,.16);padding:12px 14px;z-index:1300;display:none}',
      '.etk-cols-pop.show{display:block}',
      '.etk-cols-pop .etk-pop-top{display:flex;justify-content:space-between;align-items:center;padding-bottom:9px;border-bottom:1px solid #e8edf6;margin-bottom:9px;font-weight:600;font-size:13px;color:#26314a}',
      '.etk-cols-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:2px 10px;max-height:310px;overflow:auto}',
      '.etk-cols-grid label{display:flex;align-items:center;gap:7px;padding:5px 4px;border-radius:4px;cursor:pointer;color:#4d586c;font-size:12px}',
      '.etk-cols-grid label:hover{background:#f5f8ff}',
      '.etk-cols-grid input{accent-color:#1677ff;width:14px;height:14px;margin:0}',
      /* —— 勾选行高亮 —— */
      '.etk-row-picked td{background:#eaf3ff!important}',
      '.etk-row-picked:hover td{background:#e3eeff!important}',
      /* —— 三列冻结 —— */
      '.etk-freeze-wrap{position:relative}',
      '.etk-freeze-wrap table{border-collapse:separate;border-spacing:0}',
      '.etk-freeze-wrap th.etk-fix,.etk-freeze-wrap td.etk-fix{position:sticky;z-index:1;background:#fff}',
      '.etk-freeze-wrap thead th.etk-fix{z-index:3}',
      '.etk-freeze-wrap tbody tr:hover td.etk-fix{background:#f5f9ff}',
      '.etk-freeze-wrap tbody tr.etk-row-picked td.etk-fix{background:#eaf3ff}',
      '.etk-freeze-shadow{box-shadow:6px 0 8px -8px rgba(30,60,110,.35)!important}',
      /* —— toast（套件自带兜底，页面有 showToast 时优先用页面的） —— */
      '#etkToast{position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:2000;padding:10px 20px;background:rgba(0,0,0,.78);color:#fff;font-size:14px;border-radius:6px;opacity:0;transition:opacity .3s;pointer-events:none}',
      '#etkToast.show{opacity:1}'
    ].join('\n');
    var style = document.createElement('style');
    style.id = 'etkStyle';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function toast(msg) {
    if (typeof global.showToast === 'function') { global.showToast(msg); return; }
    var el = document.getElementById('etkToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'etkToast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.classList.remove('show'); }, 2000);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  var ICON_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3"/></svg>';

  /* ======================= 勾选跨页 + 操作条 ======================= */
  /**
   * opts:
   *   tableWrap    表格外层容器（事件委托根），表格内 .etk-row-chk[data-key] 为行勾选、#etk-chk-all 为表头全选
   *   barHost      操作条插入位置（元素或选择器），操作条插到其内部最前
   *   rowSelector  行选择器（默认 '#{tableId} tbody tr'）——用于渲染后同步勾选态
   *   getKey(rowEl) 从行元素取唯一键（默认读 .etk-row-chk 的 data-key）
   *   onExportSelected(keys)  点「导出已选」回调
   *   onChange(selectedCount) 勾选变化回调（用于 ExportCenter.setSelectedCount）
   */
  function selection(opts) {
    injectStyle();
    var state = { selected: {} }; /* 有序遍历用普通对象 + keys() */
    var root = typeof opts.tableWrap === 'string' ? document.querySelector(opts.tableWrap) : opts.tableWrap;
    var barHost = typeof opts.barHost === 'string' ? document.querySelector(opts.barHost) : opts.barHost;
    if (!root || !barHost) throw new Error('ExportTableKit.selection 需要 tableWrap 与 barHost');

    /* 注入操作条（插到锚元素之前——通常锚=表格容器，操作条紧贴列表上方） */
    var bar = document.createElement('div');
    bar.className = 'etk-sel-bar';
    bar.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>' +
      '<span>已选择 <b class="etk-sel-count">0</b> 条记录（支持跨页勾选）</span>' +
      '<div class="etk-bar-actions">' +
      '<button class="etk-link" type="button" data-etk-clear>清空选择</button>' +
      '<button class="etk-btn-ghost" type="button" data-etk-export-sel>' + ICON_DOWN + '导出已选</button>' +
      '</div>';
    barHost.parentNode.insertBefore(bar, barHost);

    function rowBoxes() {
      return root.querySelectorAll('.etk-row-chk');
    }

    function count() { return Object.keys(state.selected).length; }

    function syncRow(checkbox) {
      var key = checkbox.getAttribute('data-key');
      var tr = checkbox.closest('tr');
      checkbox.checked = !!state.selected[key];
      if (tr) tr.classList.toggle('etk-row-picked', !!state.selected[key]);
    }

    function syncAll() {
      var boxes = rowBoxes();
      var hit = 0;
      Array.prototype.forEach.call(boxes, function (b) {
        syncRow(b);
        if (state.selected[b.getAttribute('data-key')]) hit++;
      });
      var all = root.querySelector('#etk-chk-all');
      if (all) {
        all.checked = boxes.length > 0 && hit === boxes.length;
        all.indeterminate = hit > 0 && hit < boxes.length;
      }
      bar.querySelector('.etk-sel-count').textContent = String(count());
      bar.classList.toggle('show', count() > 0);
      if (opts.onChange) opts.onChange(count());
    }

    /* 全表渲染后调用：同步当前页行勾选态 */
    function refresh() { syncAll(); }

    /* 事件：行勾选 / 全选 / 清空 / 导出已选 */
    root.addEventListener('change', function (event) {
      var t = event.target;
      if (t.id === 'etk-chk-all') {
        var boxes = rowBoxes();
        Array.prototype.forEach.call(boxes, function (b) {
          var key = b.getAttribute('data-key');
          if (t.checked) state.selected[key] = true;
          else delete state.selected[key];
        });
        syncAll();
      } else if (t.classList && t.classList.contains('etk-row-chk')) {
        var key = t.getAttribute('data-key');
        if (t.checked) state.selected[key] = true;
        else delete state.selected[key];
        syncAll();
      }
    });
    bar.querySelector('[data-etk-clear]').addEventListener('click', function () { api.clear(); });
    bar.querySelector('[data-etk-export-sel]').addEventListener('click', function () {
      var keys = api.getSelectedKeys();
      if (!keys.length) { toast('请先勾选要导出的记录'); return; }
      if (opts.onExportSelected) opts.onExportSelected(keys);
    });

    var api = {
      getSelectedKeys: function () { return Object.keys(state.selected); },
      hasSelection: function () { return count() > 0; },
      count: count,
      clear: function () {
        state.selected = {};
        Array.prototype.forEach.call(rowBoxes(), function (b) {
          b.checked = false;
          var tr = b.closest('tr');
          if (tr) tr.classList.remove('etk-row-picked');
        });
        syncAll();
      },
      refresh: refresh,
      _state: state
    };
    return api;
  }

  /* ======================= 列设置(N) ======================= */
  /**
   * opts:
   *   host     按钮插入位置（元素或选择器）
   *   columns  [{key,title}] 全部可显隐业务列
   *   onChange(visibleMap) 显隐变化回调
   *   toastFn  可选自定义 toast
   */
  function columnSettings(opts) {
    injectStyle();
    var host = typeof opts.host === 'string' ? document.querySelector(opts.host) : opts.host;
    if (!host) throw new Error('ExportTableKit.columnSettings 需要 host');
    var visible = {};
    opts.columns.forEach(function (c) { visible[c.key] = true; });

    var wrap = document.createElement('span');
    wrap.className = 'etk-cols-wrap';
    wrap.innerHTML =
      '<button type="button" class="etk-btn-ghost etk-cols-btn" style="height:28px">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/></svg>' +
      '<span class="etk-cols-label">列设置</span></button>' +
      '<div class="etk-cols-pop">' +
      '<div class="etk-pop-top"><span>显示字段</span><span>' +
      '<button type="button" class="etk-link" data-etk-cols-all>全选</button> · ' +
      '<button type="button" class="etk-link" data-etk-cols-reset>恢复默认</button></span></div>' +
      '<div class="etk-cols-grid"></div></div>';
    host.appendChild(wrap);

    var pop = wrap.querySelector('.etk-cols-pop');
    var grid = wrap.querySelector('.etk-cols-grid');
    var label = wrap.querySelector('.etk-cols-label');

    function renderGrid() {
      grid.innerHTML = opts.columns.map(function (c) {
        return '<label><input type="checkbox" data-col="' + esc(c.key) + '"' + (visible[c.key] ? ' checked' : '') + '>' + esc(c.title) + '</label>';
      }).join('');
      var n = opts.columns.filter(function (c) { return visible[c.key]; }).length;
      label.textContent = '列设置 (' + n + ')';
    }

    function fireChange() {
      if (opts.onChange) opts.onChange(visible);
    }

    wrap.querySelector('.etk-cols-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      pop.classList.toggle('show');
    });
    pop.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () { pop.classList.remove('show'); });
    grid.addEventListener('change', function (e) {
      var key = e.target.getAttribute && e.target.getAttribute('data-col');
      if (!key) return;
      var left = opts.columns.filter(function (c) { return visible[c.key]; }).length;
      if (!e.target.checked && left === 1) {
        e.target.checked = true;
        (opts.toastFn || toast)('至少保留一个字段');
        return;
      }
      visible[key] = !!e.target.checked;
      renderGrid();
      fireChange();
    });
    wrap.querySelector('[data-etk-cols-all]').addEventListener('click', function () {
      opts.columns.forEach(function (c) { visible[c.key] = true; });
      renderGrid(); fireChange();
    });
    wrap.querySelector('[data-etk-cols-reset]').addEventListener('click', function () {
      opts.columns.forEach(function (c) { visible[c.key] = true; });
      renderGrid(); fireChange();
      (opts.toastFn || toast)('已恢复默认字段');
    });

    renderGrid();
    return {
      getVisible: function () {
        var v = {};
        opts.columns.forEach(function (c) { v[c.key] = visible[c.key]; });
        return v;
      }
    };
  }

  /* ======================= 三列冻结 ======================= */
  /**
   * opts: { wrap: 表格外层元素或选择器（需有 id）, cols: [{nth, left}] 从左到右的冻结列（nth=1 起的列序号，left=像素偏移） }
   * 按 nth-child 注入 CSS 规则（tbody 重绘后依然生效，无需逐元素加类）；最后一列带分隔阴影。
   */
  function freezeStyle(opts) {
    injectStyle();
    var wrap = typeof opts.wrap === 'string' ? document.querySelector(opts.wrap) : opts.wrap;
    if (!wrap) throw new Error('ExportTableKit.freezeStyle 需要 wrap');
    var scopeId = wrap.id || ('etk-fw-' + Math.floor(Math.random() * 100000));
    if (!wrap.id) wrap.id = scopeId;
    var rules = [];
    opts.cols.forEach(function (col, i) {
      var last = (i === opts.cols.length - 1) ? 'box-shadow:6px 0 8px -8px rgba(30,60,110,.35);' : '';
      rules.push('#' + scopeId + ' th:nth-child(' + col.nth + '),#' + scopeId + ' td:nth-child(' + col.nth + '){position:sticky;left:' + col.left + 'px;z-index:1;background:#fff;' + last + '}');
      rules.push('#' + scopeId + ' thead th:nth-child(' + col.nth + '){z-index:3}');
      rules.push('#' + scopeId + ' tbody tr:hover td:nth-child(' + col.nth + '){background:#f5f9ff}');
    });
    var style = document.createElement('style');
    style.id = 'etkFreeze_' + scopeId;
    style.textContent = rules.join('\n');
    document.head.appendChild(style);
  }

  /* ======================= 即时查询 ======================= */
  /**
   * opts: { selects:[id...], texts:[id...], onQuery }
   * 下拉/日期 change 即查；文本 Enter 查。
   */
  function instantQuery(opts) {
    (opts.selects || []).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', opts.onQuery);
    });
    (opts.texts || []).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('keydown', function (e) { if (e.key === 'Enter') opts.onQuery(); });
    });
  }

  global.ExportTableKit = {
    selection: selection,
    columnSettings: columnSettings,
    freezeStyle: freezeStyle,
    instantQuery: instantQuery
  };
})(window);
