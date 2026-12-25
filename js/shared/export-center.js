/**
 * 全平台统一导出中心（共享）
 * - 导出模式（2.0 混合三层）：≤SYNC_LIMIT(1000) 条同步生成即下载并提示「已导出 N 条记录」；
 *   1001–EXPORT_LIMIT(10000) 条转异步任务（排队 → 打包 → 完成 / 失败），提示「已加入导出队列」；
 *   >EXPORT_LIMIT 条拦截，不创建任务
 * - 任务状态机：queued → packaging → completed / failed
 * - 任务中心按端隔离存储（localStorage key 由 init 的 storageKey 配置，默认 sa_gov_export_tasks）
 * - 支持下载 / 重试 / 全状态删除（二次确认）
 * - 文件名统一规则（2.0）：模块名 + YYYYMMDD + .xlsx（同天多次导出由浏览器自动编号）
 * - 由模块提供：列定义、取数函数、补充筛选、数据范围摘要
 *
 * 用法：
 * ExportCenter.init({
 *   moduleKey: 'gov-hazard-manage',
 *   moduleName: '隐患记录',
 *   exportTitle: '导出隐患记录',
 *   filePrefix: '隐患记录',          // 文件名前缀（=模块名）
 *   entryButtonId: 'btnEcEntry',
 *   storageKey: 'sa_gov_export_tasks', // 可选，按端隔离（超管 sa_super_export_tasks / 企业 sa_ent_export_tasks）
 *   filters: [{ id:'level', label:'隐患等级', options:['一般隐患','重大事故隐患'] }],
 *   scopeSummary: function(filters){ return '...'; },
 *   getData: function(filters, withPhotos){
 *     return { headers:[], values:[[]], photoSvgs:[[]] };
 *   },
 *   photoTip: '开启后内嵌隐患照片/整改照片列'
 * });
 */
(function (global) {
  'use strict';

  var DEFAULT_STORAGE_KEY = 'sa_gov_export_tasks';
  var SYNC_LIMIT = 1000;    // 2.0 定案：≤1000 条同步导出（可按真实数据量校准）
  var EXPORT_LIMIT = 10000; // 单次导出硬上限（沿用 1.0）
  var TICK_MS = 500;

  var storageKey = DEFAULT_STORAGE_KEY;
  var config = null;
  var timer = null;
  var pendingDeleteId = null;
  var styleInjected = false;
  var domInjected = false;
  var tasksWasOpen = false;

  /* ======================= 工具 ======================= */

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function timeText(ts) {
    var d = new Date(ts);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) +
      ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function dateStamp(ts) {
    var d = new Date(ts);
    return '' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate());
  }

  /* 2.0 文件名规则：模块名 + YYYYMMDD + .xlsx */
  function exportFileName(ts) {
    return (config.filePrefix || config.moduleName) + dateStamp(ts) + '.xlsx';
  }

  function makeId() {
    return 'EX' + Date.now() + '_' + String(Math.floor(Math.random() * 10000));
  }

  function loadTasks() {
    try {
      var raw = localStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) || []) : [];
    } catch (err) {
      return [];
    }
  }

  function saveTasks(tasks) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch (err) {
      /* 容量不足时忽略：演示环境可接受 */
    }
  }

  /* 任务清单按模块过滤（2026-12-13 定案：项目页只见项目任务、企业页只见企业任务）。
     同端 storageKey 共享存储——存储层保持全量（跨页下载不丢数据），UI 层（列表/角标/清空）按 moduleKey 过滤 */
  function visibleTasks() {
    return loadTasks().filter(function (task) { return task.moduleKey === config.moduleKey; });
  }

  /* 兼容保留：旧状态字段判定（进度现按时间推导，见 taskRunning/progressOf） */
  function taskActive(task) {
    return task.status === 'queued' || task.status === 'packaging' || task.status === 'running';
  }

  function toast(message) {
    if (typeof global.showToast === 'function') {
      global.showToast(message);
      return;
    }
    var el = document.getElementById('ecToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ecToast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  /* ======================= 样式与 DOM ======================= */

  function injectStyle() {
    if (styleInjected) return;
    styleInjected = true;
    var css = [
      '.ec-mask{position:fixed;top:0;right:0;bottom:0;left:0;z-index:1300;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.45)}',
      '.ec-mask.show{display:flex}',
      '#ecExportMask{z-index:1350}',
      '#ecDeleteMask{z-index:1400}',
      '.ec-dialog{background:#fff;border-radius:8px;box-shadow:0 8px 28px rgba(0,0,0,.18);width:640px;max-width:calc(100vw - 48px);max-height:86vh;display:flex;flex-direction:column;overflow:hidden}',
      '.ec-dialog-tasks{width:960px;height:800px;max-height:92vh}',
      '.ec-dialog-tasks .ec-body{display:flex;flex-direction:column;overflow:hidden;padding-bottom:12px}',
      '.ec-task-scroll{flex:1;min-height:0;overflow:auto}',
      '.ec-tasks-pager{flex:none;padding-top:12px}',
      '.ec-dialog-confirm{width:400px}',
      '.ec-head{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-bottom:1px solid #f0f0f0;flex-shrink:0}',
      '.ec-head-title{font-size:16px;font-weight:600;color:#1f2329}',
      '.ec-head-close{background:none;border:none;font-size:22px;line-height:1;color:#8f959e;cursor:pointer;padding:0 4px}',
      '.ec-body{padding:18px 22px;overflow:auto;flex:1;min-height:0}',
      '.ec-foot{flex-shrink:0;padding:12px 22px;border-top:1px solid #f0f0f0;display:flex;justify-content:flex-end;gap:12px}',
      '.ec-scope{background:#f5f8fc;border:1px solid #e5e9f0;border-radius:6px;padding:12px 16px;margin-bottom:16px}',
      '.ec-scope-label{font-size:12px;color:#8f959e;margin-bottom:4px}',
      '.ec-scope-value{font-size:13px;color:#1f2329;line-height:1.6;word-break:break-word}',
      '.ec-scope-count{font-size:13px;color:#646a73;margin-top:6px}',
      '.ec-scope-count b{color:#1677ff;font-size:18px;font-weight:700;padding:0 2px}',
      '.ec-section-title{font-size:13px;font-weight:600;color:#1f2329;padding-left:10px;border-left:3px solid #1677ff;line-height:1.4;margin:0 0 12px}',
      '.ec-grid{display:grid;grid-template-columns:1fr 1fr;column-gap:20px;row-gap:12px}',
      '.ec-field{display:flex;flex-direction:column;gap:6px}',
      '.ec-field label{font-size:13px;color:#646a73}',
      '.ec-field select,.ec-field input{width:100%;height:32px;padding:0 10px;border:1px solid #dee0e3;border-radius:6px;font-size:13px;box-sizing:border-box;background:#fff;outline:none}',
      '.ec-field select:focus,.ec-field input:focus{border-color:#1677ff}',
      '.ec-date-range{display:flex;align-items:center;gap:6px}',
      '.ec-date-range span{color:#8f959e;font-size:12px}',
      '.ec-photo-row{display:flex;align-items:center;gap:12px;border-top:1px solid #f0f0f0;margin-top:16px;padding-top:14px}',
      '.ec-photo-label{font-size:13px;color:#1f2329;font-weight:500}',
      '.ec-switch{display:inline-flex;align-items:center;gap:8px;cursor:pointer;height:28px}',
      '.ec-switch input{display:none}',
      '.ec-slider{width:36px;height:20px;border-radius:10px;background:#d9d9d9;position:relative;transition:background .2s;flex-shrink:0}',
      '.ec-slider::after{content:"";position:absolute;left:2px;top:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .2s}',
      '.ec-switch input:checked + .ec-slider{background:#1677ff}',
      '.ec-switch input:checked + .ec-slider::after{left:18px}',
      '.ec-switch-text{font-size:13px;color:#646a73}',
      '.ec-photo-tip{margin-left:auto;font-size:12px;color:#8f959e}',
      '.ec-toolbar{display:flex;justify-content:flex-end;align-items:center;gap:12px;margin-bottom:14px}',
      /* min-width:0 counter 页面裸选择器 table{min-width:1100px} 串扰（弹窗表格被强撑宽→横向滚动） */
      '.ec-table{width:100%;border-collapse:collapse;font-size:13px;table-layout:fixed;min-width:0}',
      '.ec-table th{background:#f5f7fa;text-align:left;padding:10px 12px;font-weight:600;color:#1f2329;white-space:nowrap}',
      '.ec-table td{padding:7px 12px;border-bottom:1px solid #f0f0f0;vertical-align:middle;color:#1f2329}',
      /* 列宽与内容对齐（弹窗 960px 定宽）：文件记录列自适应（≥318px，完整文件名+范围摘要不截断）；
         时间列需完整显示 YYYY-MM-DD HH:mm（~139px）；进度=百分比+mini条唯一承载列；状态列只放标签。
         作用域限定 .ec-dialog-tasks 且逐列 counter max-width:none——挂 body 下的弹窗表格会被页面自有
         「thead th:nth-child(N)」width+max-width 列宽规则串扰（2026-12-13 修复：各页列宽错乱+横向滚动） */
      '.ec-dialog-tasks .ec-table th:nth-child(1),.ec-dialog-tasks .ec-table td:nth-child(1){width:104px;max-width:none}',
      '.ec-dialog-tasks .ec-table th:nth-child(2),.ec-dialog-tasks .ec-table td:nth-child(2){width:auto;max-width:none}',
      '.ec-dialog-tasks .ec-table th:nth-child(3),.ec-dialog-tasks .ec-table td:nth-child(3){width:52px;max-width:none}',
      '.ec-dialog-tasks .ec-table th:nth-child(4),.ec-dialog-tasks .ec-table td:nth-child(4){width:118px;max-width:none}',
      '.ec-dialog-tasks .ec-table th:nth-child(5),.ec-dialog-tasks .ec-table td:nth-child(5){width:140px;max-width:none}',
      '.ec-dialog-tasks .ec-table th:nth-child(6),.ec-dialog-tasks .ec-table td:nth-child(6){width:88px;max-width:none}',
      '.ec-dialog-tasks .ec-table th:nth-child(7),.ec-dialog-tasks .ec-table td:nth-child(7){width:96px;max-width:none}',
      '.ec-table td:nth-child(n+3){white-space:nowrap}',
      '.ec-task-name{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.ec-task-scope{color:#8f959e;font-size:12px;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.ec-task-actions{display:flex;gap:12px;white-space:nowrap}',
      '.ec-link{padding:2px 0;border:none;background:none;color:#1677ff;cursor:pointer;font-size:13px}',
      '.ec-link:hover{text-decoration:underline}',
      '.ec-link.danger{color:#f53f3f}',
      '.ec-tag{display:inline-block;padding:2px 8px;border-radius:4px;font-size:12px;white-space:nowrap}',
      '.ec-tag-queue{background:#f2f3f5;color:#646a73}',
      '.ec-tag-doing{background:#fff3e8;color:#ff7d00}',
      '.ec-tag-done{background:#e8ffea;color:#00b42a}',
      '.ec-tag-fail{background:#ffece8;color:#f53f3f}',
      '.ec-progress{color:#8f959e;font-size:12px;margin-left:4px}',
      '.ec-empty{display:flex;align-items:center;justify-content:center;min-height:240px;text-align:center;color:#8f959e;padding:0 16px;box-sizing:border-box}',
      '.ec-confirm-text{font-size:13px;color:#1f2329;line-height:1.8;word-break:break-word}',
      '.ec-badge{display:none;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#f53f3f;color:#fff;font-size:11px;line-height:16px;text-align:center;box-sizing:border-box;margin-left:4px;vertical-align:1px}',
      '.ec-badge.show{display:inline-block}',
      '#ecToast{position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:2000;padding:10px 20px;background:rgba(0,0,0,.78);color:#fff;font-size:14px;border-radius:6px;opacity:0;transition:opacity .3s;pointer-events:none}',
      '#ecToast.show{opacity:1}',
      /* —— 2.0 参考样例形态：照片二选一卡片 / 说明条 / mini 进度条 / 渐变头 —— */
      '.ec-photo-cards{display:flex;flex-direction:column;gap:10px;border-top:1px solid #f0f0f0;margin-top:16px;padding-top:14px}',
      '.ec-opt-card{display:flex;align-items:center;gap:13px;width:100%;text-align:left;padding:13px 14px;border:1px solid #e5ebf4;border-radius:9px;background:#fff;cursor:pointer;transition:border-color .15s,background .15s,box-shadow .15s;font-family:inherit}',
      '.ec-opt-card:hover{border-color:#a9c6ff;background:#fafcff}',
      '.ec-opt-card.selected{border-color:#1677ff;background:#f5f9ff;box-shadow:0 0 0 3px rgba(22,102,245,.08)}',
      '.ec-opt-ico{width:38px;height:38px;flex:0 0 38px;border-radius:9px;background:#eaf2ff;color:#1677ff;display:flex;align-items:center;justify-content:center}',
      '.ec-opt-ico svg{width:20px;height:20px}',
      '.ec-opt-text{flex:1;min-width:0}',
      '.ec-opt-name{font-size:14px;font-weight:600;color:#253147;margin-bottom:4px;display:block}',
      '.ec-opt-desc{font-size:12px;color:#8b96aa;line-height:1.4;display:block}',
      '.ec-opt-radio{width:17px;height:17px;flex:0 0 17px;border-radius:50%;border:1.5px solid #c8d2e2;display:flex;align-items:center;justify-content:center}',
      '.ec-opt-card.selected .ec-opt-radio{border-color:#1677ff}',
      '.ec-opt-card.selected .ec-opt-radio::after{content:"";width:9px;height:9px;border-radius:50%;background:#1677ff}',
      '.ec-note-bar{display:flex;align-items:flex-start;gap:8px;padding:10px 14px;background:#f7faff;border-bottom:1px solid #e9eef6;font-size:12px;color:#68778f;line-height:1.6;flex-shrink:0}',
      '.ec-note-bar svg{width:14px;height:14px;flex:0 0 14px;color:#1677ff;margin-top:3px}',
      '.ec-note-bar b{color:#2b5fbf}',
      '.ec-note-bar .ec-clear-link{margin-left:auto;color:#1677ff;font-size:12px;white-space:nowrap;background:none;border:none;cursor:pointer;flex:0 0 auto}',
      '.ec-note-bar .ec-clear-link:hover{text-decoration:underline}',
      '.ec-head.tasks-head{background:linear-gradient(100deg,#3b86ff,#1666f5);border-bottom:none}',
      '.ec-head.tasks-head .ec-head-title{color:#fff}',
      '.ec-head.tasks-head .ec-head-close{color:#fff;opacity:.9}',
      '.ec-head.tasks-head .ec-head-close:hover{background:rgba(255,255,255,.18);opacity:1}',
      '.ec-mini-bar{display:inline-block;vertical-align:middle;width:52px;height:5px;border-radius:4px;background:#e9eef6;overflow:hidden;margin-left:7px}',
      '.ec-tag-run{background:#fff7ed;color:#e08a1e}',
      /* —— 2.0 参考文件形态：480 窄弹窗 + 范围条 + 选项卡片 + 后台打包提示 + 底部下载清单链接 —— */
      '.ec-dialog-narrow{width:480px;max-width:calc(100vw - 48px)}',
      '.ec-sub{font-size:13px;color:#8b96aa;padding:0 24px;margin:0 0 16px}',
      '.ec-scope-bar{margin:0 24px 16px;padding:10px 12px;border-radius:7px;background:#f5f9ff;font-size:12px;color:#6a7891;display:flex;align-items:center;gap:7px;line-height:1.5}',
      '.ec-scope-bar svg{width:14px;height:14px;flex:0 0 14px;color:#1677ff}',
      '.ec-scope-bar b{color:#2b5fbf;font-weight:600}',
      '.ec-options{padding:0 24px;display:flex;flex-direction:column;gap:10px}',
      '.ec-bg-tip{margin:14px 24px 0;padding:10px 12px;border-radius:7px;background:#f0f7ff;border:1px solid #dceaff;display:flex;align-items:flex-start;gap:8px;font-size:12px;color:#5a6b85;line-height:1.6}',
      '.ec-bg-tip svg{width:15px;height:15px;flex:0 0 15px;color:#1677ff;margin-top:2px}',
      '.ec-bg-tip b{color:#2b5fbf;font-weight:600}',
      '.ec-foot-narrow{display:flex;align-items:center;justify-content:flex-end;gap:10px;padding:20px 24px 22px}',
      '.ec-foot-narrow .ec-link-btn{margin-right:auto;font-size:13px;color:#1677ff;display:inline-flex;align-items:center;gap:5px;background:none;border:none;cursor:pointer;padding:0;font-family:inherit}',
      '.ec-foot-narrow .ec-link-btn:hover{text-decoration:underline}',
      '.ec-foot-narrow .ec-link-btn svg{width:14px;height:14px}',
      '.ec-btn-ghost-narrow{height:34px;padding:0 18px;border-radius:6px;border:1px solid #dfe6f0;color:#5b6579;font-size:13px;background:#fff;cursor:pointer;font-family:inherit}',
      '.ec-btn-ghost-narrow:hover{background:#f6f8fc}',
      '.ec-btn-primary-narrow{height:34px;padding:0 20px;border-radius:6px;background:#1677ff;color:#fff;font-size:13px;font-weight:500;border:none;cursor:pointer;font-family:inherit}',
      '.ec-btn-primary-narrow:hover:not(:disabled){background:#0e42d2}',
      '.ec-btn-primary-narrow:disabled{background:#c9d5e8;cursor:not-allowed}'
    ].join('\n');
    var style = document.createElement('style');
    style.id = 'ecStyle';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function injectDom() {
    if (domInjected) return;
    domInjected = true;
    /* 任务清单内嵌「批量导出」按钮：单一导出入口页（列表上方无「导出」按钮，如政府端 check-task）默认显示；
       双按钮页（列表上方已有「导出」，如试点页企业基本信息）配 batchExportInTasks:false 隐藏（2026-12-12 定案：导出统一走列表上方按钮） */
    var tasksToolbarHtml = config.batchExportInTasks === false ? '' :
      '<div class="ec-toolbar"><button class="btn btn-primary" type="button" id="ecBatchBtn">批量导出</button></div>';
    var html = '' +
      '<div class="ec-mask" id="ecExportMask">' +
        '<div class="ec-dialog ec-dialog-narrow">' +
          '<div class="ec-head"><span class="ec-head-title" id="ecExportTitle">导出</span>' +
          '<button class="ec-head-close" type="button" data-ec-close="export">&times;</button></div>' +
          '<div class="ec-sub" id="ecExportSub">请选择需要导出的内容</div>' +
          '<div class="ec-scope-bar">' +
            '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 6.2v.2" stroke-linecap="round"/></svg>' +
            '<span id="ecScopeValue"></span>' +
          '</div>' +
          '<div class="ec-options" id="ecOptions"></div>' +
          '<div class="ec-bg-tip">' +
            '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 6.2v.2" stroke-linecap="round"/></svg>' +
            '<span><b>提交后由系统后台打包</b>：导出过程中关闭页面或浏览器不会影响任务执行，生成完成后可随时在「下载清单」中点击下载。</span>' +
          '</div>' +
          '<div class="ec-foot-narrow">' +
            '<button class="ec-link-btn" type="button" id="ecOpenTasksLink">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h12M8 12h12M8 18h12M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>' +
              '下载清单</button>' +
            '<button class="ec-btn-ghost-narrow" type="button" data-ec-close="export">取消</button>' +
            '<button class="ec-btn-primary-narrow" type="button" id="ecSubmit" disabled>确认导出</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="ec-mask" id="ecTasksMask">' +
        '<div class="ec-dialog ec-dialog-tasks">' +
          '<div class="ec-head tasks-head"><span class="ec-head-title">导出清单下载</span>' +
          '<button class="ec-head-close" type="button" data-ec-close="tasks">&times;</button></div>' +
          '<div class="ec-note-bar">' +
            '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 6.2v.2" stroke-linecap="round"/></svg>' +
            '<span><b>打包任务由服务端在后台执行</b>：指令一旦提交，即使关闭页面或浏览器，系统仍会继续生成文件；完成后回到此处点击「下载」即可。</span>' +
            '<button class="ec-clear-link" type="button" id="ecClearAll">清空记录</button>' +
          '</div>' +
          '<div class="ec-body">' +
            tasksToolbarHtml +
            '<div class="ec-task-scroll"><div id="ecTaskListBody"></div></div>' +
            '<div class="pagination ec-tasks-pager" id="ecTasksPager"></div>' +
          '</div>' +
          '<div class="ec-foot"><button class="btn btn-primary" type="button" data-ec-close="tasks">关闭</button></div>' +
        '</div>' +
      '</div>' +
      '<div class="ec-mask" id="ecDeleteMask">' +
        '<div class="ec-dialog ec-dialog-confirm">' +
          '<div class="ec-head"><span class="ec-head-title">删除导出任务</span>' +
          '<button class="ec-head-close" type="button" data-ec-close="delete">&times;</button></div>' +
          '<div class="ec-body"><div class="ec-confirm-text" id="ecDeleteText"></div></div>' +
          '<div class="ec-foot">' +
            '<button class="btn btn-default" type="button" data-ec-close="delete">取消</button>' +
            '<button class="btn btn-danger" type="button" id="ecConfirmDelete">删除</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    var holder = document.createElement('div');
    holder.id = 'ecRoot';
    holder.innerHTML = html;
    document.body.appendChild(holder);
  }

  function showMask(id) {
    var el = document.getElementById(id);
    if (el) el.classList.add('show');
  }

  function hideMask(id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove('show');
  }

  /* ======================= 任务状态（2.0：进度按 createdAt+duration 时间推导，关页重开自动补齐） ======================= */

  function taskDuration(task) {
    return task.duration || 6500;
  }

  /* 进行中 = 尚未到达 duration（兼容旧数据 queued/packaging：统一按时间推导判定） */
  function progressOf(task) {
    var p = Math.floor((Date.now() - task.createdAt) / taskDuration(task) * 100);
    return Math.max(0, Math.min(100, p));
  }

  function taskRunning(task) {
    return progressOf(task) < 100;
  }

  function ensureTimer() {
    if (!timer) timer = setInterval(tickTasks, TICK_MS);
  }

  function stopTimerIfIdle(tasks) {
    var running = tasks.some(taskRunning);
    if (!running && timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function tickTasks() {
    var tasks = loadTasks();
    var mine = visibleTasks();
    var running = mine.some(taskRunning);
    var justFinished = lastRunningCount > 0 && !running;
    /* 有进行中任务时持续重绘进度；刚全部完成的那一帧也要重绘（避免停在 9x%） */
    if (running || justFinished) {
      renderBadge();
      if (isShown('ecTasksMask')) renderTaskList();
    }
    lastRunningCount = running ? mine.filter(taskRunning).length : 0;
    stopTimerIfIdle(tasks);
  }

  var lastRunningCount = 0;

  function isShown(id) {
    var el = document.getElementById(id);
    return !!(el && el.classList.contains('show'));
  }

  /* ======================= 徽标 ======================= */

  function renderBadge() {
    /* 2.0 样例语义：badge = 进行中（导出中）任务数（仅当前模块，跨模块任务不计入） */
    var count = visibleTasks().filter(taskRunning).length;
    var badges = document.querySelectorAll('.ec-badge');
    for (var i = 0; i < badges.length; i++) {
      badges[i].textContent = count > 99 ? '99+' : String(count);
      badges[i].classList.toggle('show', count > 0);
    }
  }

  /* ======================= 导出设置（2.0 参考文件形态：选项卡片，无补充筛选——导出范围=列表当前查询条件） ======================= */

  function readFilters() {
    /* 补充筛选已去除：导出范围=列表当前查询条件（由各页 getData 直接取列表筛选结果） */
    var values = {};
    values.photos = config.showPhotoSwitch === false ? false : optionChoice === 'photos_yes';
    return values;
  }

  function currentData() {
    var filters = readFilters();
    var data = config.getData(filters, filters.photos) || { headers: [], values: [], photoSvgs: [] };
    return { filters: filters, data: data };
  }

  /* 选项卡片：showPhotoSwitch!==false 自动注入照片二选一双卡；否则用 config.exportOptions（默认单卡「导出xx清单」） */
  var optionChoice = '';

  function renderOptionCards() {
    var host = document.getElementById('ecOptions');
    if (!host) return;
    var opts;
    if (config.showPhotoSwitch === false) {
      opts = (config.exportOptions && config.exportOptions.length) ? config.exportOptions :
        [{ value: 'list', name: '导出' + (config.moduleName || ''), desc: '按当前列设置导出全部字段' }];
    } else {
      opts = [
        { value: 'no', name: '否，仅导出清单', desc: config.photoTip || '按当前列设置导出清单（不含照片，生成更快）' },
        { value: 'photos_yes', name: '是，同时导出照片', desc: '照片列内嵌图片缩略图' }
      ];
    }
    var ICONS = {
      list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11M13 13h5M13 16.5h5" stroke-linecap="round"/></svg>',
      photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.6"/><path d="M3 17l5-4 4 3 3-2 6 5"/></svg>',
      qrcode: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2M14 19h3M19 19h2M19 17v2" stroke-linecap="round"/></svg>'
    };
    optionChoice = opts[0].value; /* 默认选中第一张（照片卡默认「否」，与 PRD 默认否一致） */
    host.innerHTML = opts.map(function (opt, i) {
      var ico = ICONS[opt.ico] || ICONS.list;
      return '<button class="ec-opt-card' + (i === 0 ? ' selected' : '') + '" type="button" data-ec-option="' + esc(opt.value) + '">' +
        '<span class="ec-opt-ico">' + ico + '</span>' +
        '<span class="ec-opt-text"><span class="ec-opt-name">' + esc(opt.name) + '</span>' +
        '<span class="ec-opt-desc">' + esc(opt.desc || '') + '</span></span>' +
        '<span class="ec-opt-radio"></span></button>';
    }).join('');
  }

  function currentOptionValue() {
    return optionChoice;
  }

  var photoChoice = 'no';
  var pendingSelectedCount = 0;

  function updateCount() {
    var result = currentData();
    var count = result.data.values.length;
    document.getElementById('ecSubmit').disabled = count === 0;
    /* 范围条 2.0 文案（参考文件形态）：导出范围：{scope}（共 N 条）＋勾选提示。
       recordCount()：记录数口径（如「按隐患展开」页——列表 1 条检查记录导出可能展开多行，条数按记录计防误解） */
    var shown = config.recordCount ? config.recordCount() : count;
    var scopeEl = document.getElementById('ecScopeValue');
    if (scopeEl) {
      var base = config.scopeSummary ? config.scopeSummary({}) : '当前筛选范围';
      var sel = Math.min(pendingSelectedCount, shown);
      scopeEl.innerHTML = '导出范围：' + esc(base) + '（共 <b>' + shown + '</b> 条）' +
        (shown && sel > 0 ? '，已勾选 <b>' + sel + '</b> 条，按勾选项导出' : '');
    }
  }

  function openExportDialog() {
    if (!config) return;
    document.getElementById('ecExportTitle').textContent = config.exportTitle || ('导出' + config.moduleName);
    renderOptionCards();
    updateCount();
    tasksWasOpen = isShown('ecTasksMask');
    if (tasksWasOpen) hideMask('ecTasksMask');
    showMask('ecExportMask');
  }

  /* 页面在打开弹窗前注入勾选数（2.0 范围条「已勾选 K 条，按勾选项导出」） */
  function setSelectedCount(n) {
    pendingSelectedCount = Math.max(0, n | 0);
  }

  function closeExportDialog() {
    hideMask('ecExportMask');
    if (tasksWasOpen) {
      tasksWasOpen = false;
      showMask('ecTasksMask');
      renderTaskList();
    }
  }

  function submitExport() {
    var result = currentData();
    var data = result.data;
    if (!data.values.length) {
      toast('当前范围暂无可导出记录');
      return;
    }
    var count = data.values.length;
    var now = Date.now();
    /* 二维码任务条数=实际图片数（区域等无码型对象不产图，清单条数≠产物数——PRD 定案「任务条数与产物一致」） */
    var isQrcodeEarly = optionChoice === 'qrcode' && !!config.getQrcodeObjects;
    if (isQrcodeEarly) {
      count = (config.getQrcodeObjects() || []).length;
      if (!count) {
        toast('暂无可导出的二维码对象');
        return;
      }
    } else if (config.recordCount) {
      /* 记录数口径：xlsx 按隐患展开多行，任务条数与范围条按检查记录计（用户拍板 2026-12-25） */
      count = config.recordCount();
    }
    var fileName = exportFileName(now);
    var scope = config.scopeSummary ? config.scopeSummary(result.filters) : '';

    /* >10000 条：拦截 */
    if (count > EXPORT_LIMIT) {
      toast('单次最多导出 ' + EXPORT_LIMIT + ' 条，请缩小筛选范围');
      return;
    }

    /* 2.0 参考文件语义：确认导出统一生成打包任务（排队→打包中→导出完成），完成后在「下载清单」点击下载 */
    /* 二维码产物：文件名 {模块名}二维码YYYYMMDD.zip（每管控对象一张卡片图，QrcodeCardKit 打包） */
    var task = {
      id: makeId(),
      moduleKey: config.moduleKey,
      moduleName: config.moduleName,
      fileName: isQrcodeEarly
        ? (config.filePrefix || config.moduleName) + '二维码' + dateStamp(now) + '.zip'
        : fileName,
      scope: scope,
      count: count,
      withPhotos: result.filters.photos,
      headers: data.headers,
      values: data.values,
      photoSvgs: data.photoSvgs || [],
      qrcode: isQrcodeEarly,
      status: 'running',
      duration: 6500,
      createdAt: now,
      createdAtText: timeText(now),
      downloaded: false
    };
    var tasks = loadTasks();
    tasks.unshift(task);
    saveTasks(tasks);
    ensureTimer();
    renderBadge();
    closeExportDialog();
    renderTaskList();
    openTaskCenter();
    toast('打包指令已提交，系统正在后台生成「' + fileName + '」，可关闭页面；完成后在「下载清单」中点击下载');
  }

  /* ======================= 任务中心（2.0 形态：导出清单下载） ======================= */

  function statusTag(task) {
    if (task.status === 'failed') return '<span class="ec-tag ec-tag-fail">失败</span>';
    var p = progressOf(task);
    if (p >= 100) return '<span class="ec-tag ec-tag-done">导出完成</span>';
    /* 进行中只放标签：百分比+mini 进度条由「导出进度」列唯一承载，避免两列重复 */
    return '<span class="ec-tag ec-tag-run">导出中</span>';
  }

  var TASKS_PAGE_SIZE = 10;
  var taskPager = null;
  var taskPage = 1;

  function ensureTaskPager() {
    if (!taskPager) {
      taskPager = new Pagination('ecTasksPager', {
        total: 0,
        size: TASKS_PAGE_SIZE,
        onChange: function (page) { taskPage = page; renderTaskList(); }
      });
    }
    return taskPager;
  }

  function renderTaskList() {
    var tasks = visibleTasks();
    var box = document.getElementById('ecTaskListBody');
    if (!box) return;
    var pager = ensureTaskPager();
    var total = tasks.length;
    var maxPage = Math.ceil(total / pager.size) || 1;
    if (taskPage > maxPage) taskPage = maxPage;
    if (taskPage < 1) taskPage = 1;
    var pageTasks = tasks.slice((taskPage - 1) * pager.size, taskPage * pager.size);
    /* 总数变化才重绘分页栏（500ms 进度 tick 不打断翻页控件） */
    if (pager.total !== total) {
      pager.page = taskPage;
      pager.setTotal(total);
    }
    var html = '<table class="ec-table"><thead><tr><th>导出类型</th><th>导出文件记录</th><th>条数</th><th>导出进度</th><th>导出时间</th><th>状态</th><th>操作</th></tr></thead><tbody>';
    if (!pageTasks.length) {
      html += '<tr><td colspan="7"><div class="ec-empty">暂无导出任务，点击页面中的「导出」提交打包指令</div></td></tr></tbody></table>';
      box.innerHTML = html;
      return;
    }
    pageTasks.forEach(function (task) {
      var p = progressOf(task);
      var done = p >= 100 && task.status !== 'failed';
      var actions = '';
      if (task.status === 'failed') {
        actions += '<button class="ec-link" type="button" data-ec-retry="' + esc(task.id) + '">重试</button>';
      } else if (done) {
        actions += '<button class="ec-link" type="button" data-ec-download="' + esc(task.id) + '">下载</button>';
      } else {
        actions += '<span style="color:#aab4c3;font-size:12px">生成中</span>';
      }
      actions += '<button class="ec-link danger" type="button" data-ec-delete="' + esc(task.id) + '">删除</button>';
      html += '<tr>' +
        '<td>' + esc(task.moduleName || '—') + '</td>' +
        '<td><div class="ec-task-name" title="' + esc(task.fileName) + '">' + esc(task.fileName) + '</div>' +
        '<div class="ec-task-scope" title="' + esc(task.scope || '') + '">' + esc(task.scope || '') + '</div></td>' +
        '<td>' + task.count + '</td>' +
        '<td>' + (done ? '100%' : p + '%<span class="ec-mini-bar"><i style="width:' + p + '%"></i></span>') + '</td>' +
        '<td>' + esc(task.createdAtText) + '</td>' +
        '<td>' + statusTag(task) + '</td>' +
        '<td><div class="ec-task-actions">' + actions + '</div></td>' +
      '</tr>';
    });
    html += '</tbody></table>';
    box.innerHTML = html;
  }

  function openTaskCenter() {
    taskPage = 1;
    renderTaskList();
    showMask('ecTasksMask');
  }

  function closeTaskCenter() {
    hideMask('ecTasksMask');
  }

  /* ======================= 删除 / 重试 ======================= */

  function askDelete(id) {
    var task = loadTasks().filter(function (item) { return item.id === id; })[0];
    if (!task) return;
    pendingDeleteId = id;
    var tip = taskRunning(task)
      ? '该任务正在生成中，删除将取消打包。'
      : '删除后该任务记录将移除，已下载的文件不受影响。';
    document.getElementById('ecDeleteText').textContent = '确定删除导出任务「' + task.fileName + '」？' + tip;
    showMask('ecDeleteMask');
  }

  /* 清空记录（2.0 形态）：二次确认后移除当前模块全部任务（其他模块任务不受影响） */
  function askClearAll() {
    var tasks = visibleTasks();
    if (!tasks.length) return;
    var running = tasks.some(taskRunning);
    pendingDeleteId = '__ALL__';
    document.getElementById('ecDeleteText').textContent = running
      ? '确定清空本页面的全部导出记录吗？正在生成的任务将被取消打包（' + tasks.length + ' 条）。'
      : '确定清空本页面的全部导出记录吗？共 ' + tasks.length + ' 条，已下载的文件不受影响。';
    showMask('ecDeleteMask');
  }

  function confirmDelete() {
    if (!pendingDeleteId) return;
    var tasks = pendingDeleteId === '__ALL__'
      ? loadTasks().filter(function (item) { return item.moduleKey !== config.moduleKey; })
      : loadTasks().filter(function (item) { return item.id !== pendingDeleteId; });
    saveTasks(tasks);
    pendingDeleteId = null;
    hideMask('ecDeleteMask');
    renderBadge();
    renderTaskList();
    toast('已删除导出任务');
  }

  function retryTask(id) {
    var tasks = loadTasks();
    var task = tasks.filter(function (item) { return item.id === id; })[0];
    if (!task || task.status !== 'failed') return;
    task.status = 'queued';
    task.progress = 0;
    task.createdAt = Date.now();
    task.createdAtText = timeText(task.createdAt);
    delete task.error;
    saveTasks(tasks);
    ensureTimer();
    renderTaskList();
    toast('已重新提交打包任务');
  }

  /* ======================= xlsx 构建 / 下载 ======================= */

  function rasterizeSvg(svg) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        try {
          var canvas = document.createElement('canvas');
          canvas.width = 96;
          canvas.height = 96;
          canvas.getContext('2d').drawImage(img, 0, 0, 96, 96);
          resolve(canvas.toDataURL('image/png'));
        } catch (err) {
          resolve(null);
        }
      };
      img.onerror = function () { resolve(null); };
      img.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
    });
  }

  var LONG_HEADERS = ['隐患描述', '检查内容', '整改反馈', '复核意见', '检查表名称', '管控对象', '企业名称', '项目名称', '场所名称'];

  function buildWorkbook(task) {
    var headerStyle = { bold: true, color: { argb: 'FF1F2329' } };
    var headerFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE6F4FF' } };
    var workbook = new global.ExcelJS.Workbook();
    var sheetName = String(task.moduleName || '导出数据').slice(0, 28) || '导出数据';
    var sheet = workbook.addWorksheet(sheetName);
    sheet.views = [{ state: 'frozen', ySplit: 1 }];
    var headerRow = sheet.addRow(task.headers);
    headerRow.font = headerStyle;
    headerRow.fill = headerFill;
    headerRow.alignment = { vertical: 'middle' };
    sheet.columns.forEach(function (col, index) {
      var header = task.headers[index] || '';
      col.width = header.indexOf('照片') >= 0 ? 14 : (LONG_HEADERS.indexOf(header) >= 0 ? 38 : 16);
    });
    var photoColIndexes = [];
    task.headers.forEach(function (header, index) {
      if (header.indexOf('照片') >= 0) photoColIndexes.push(index);
    });
    var pending = [];
    task.values.forEach(function (values, rowIndex) {
      var row = sheet.addRow(values);
      row.alignment = { vertical: 'middle', wrapText: true };
      if (!task.withPhotos || !photoColIndexes.length) return;
      var svgs = (task.photoSvgs && task.photoSvgs[rowIndex]) || [];
      var hasPhoto = false;
      photoColIndexes.forEach(function (colIndex) {
        var svg = svgs[colIndex];
        if (!svg) return;
        hasPhoto = true;
        pending.push(rasterizeSvg(svg).then(function (png) {
          if (!png) return;
          sheet.addImage(workbook.addImage({ base64: png, extension: 'png' }), {
            tl: { col: colIndex, row: rowIndex + 1 },
            ext: { width: 72, height: 72 }
          });
        }));
      });
      if (hasPhoto) row.height = 72;
    });
    return Promise.all(pending).then(function () {
      return workbook.xlsx.writeBuffer();
    });
  }

  function triggerDownload(buffer, fileName) {
    var blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* 文本内容直接下载（非 xlsx 的文本产物） */
  function downloadBlob(content, fileName, mime) {
    var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    downloadBlobFile(blob, fileName);
  }

  /* Blob 二进制文件下载（zip 等产物） */
  function downloadBlobFile(blob, fileName) {
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function downloadTask(id) {
    var tasks = loadTasks();
    var task = tasks.filter(function (item) { return item.id === id; })[0];
    /* 2.0 时间推导状态机：完成态由 progressOf 判定（status 停留 'running'），
       失败任务走重试不下载，进行中任务不可下载 */
    if (!task || task.status === 'failed' || progressOf(task) < 100) return;
    /* 二维码任务：下载时按样例版式逐对象出图（真实码点）→ JSZip 打包 .zip
       页回调 getQrcodeObjects() 提供 [{name, objectType, url}]（QrcodeCardKit 四类模板拼装） */
    if (task.qrcode) {
      if (!global.QrcodeCardKit || !global.JSZip) {
        toast('二维码组件未加载，无法生成文件');
        return;
      }
      var objects = config && config.getQrcodeObjects ? config.getQrcodeObjects(task) : [];
      if (!objects.length) {
        toast('暂无可导出的二维码对象');
        return;
      }
      toast('正在生成 ' + objects.length + ' 张二维码图片并打包，请稍候…');
      global.QrcodeCardKit.buildZip(objects).then(function (blob) {
        downloadBlobFile(blob, task.fileName);
        task.downloaded = true;
        saveTasks(tasks);
        renderBadge();
        renderTaskList();
        toast('已开始下载');
      }).catch(function () {
        toast('下载失败，请重试');
      });
      return;
    }
    if (!global.ExcelJS) {
      toast('导出组件未加载，无法生成文件');
      return;
    }
    buildWorkbook(task).then(function (buffer) {
      triggerDownload(buffer, task.fileName);
      task.downloaded = true;
      saveTasks(tasks);
      renderBadge();
      renderTaskList();
      toast('已开始下载');
    }).catch(function () {
      toast('下载失败，请重试');
    });
  }

  /* ======================= 事件绑定 ======================= */

  function bindEvents() {
    document.addEventListener('click', function (event) {
      var closeBtn = event.target.closest('[data-ec-close]');
      if (closeBtn) {
        var target = closeBtn.getAttribute('data-ec-close');
        if (target === 'export') closeExportDialog();
        else if (target === 'tasks') closeTaskCenter();
        else if (target === 'delete') { pendingDeleteId = null; hideMask('ecDeleteMask'); }
        return;
      }
      var downloadBtn = event.target.closest('[data-ec-download]');
      if (downloadBtn) { downloadTask(downloadBtn.getAttribute('data-ec-download')); return; }
      var retryBtn = event.target.closest('[data-ec-retry]');
      if (retryBtn) { retryTask(retryBtn.getAttribute('data-ec-retry')); return; }
      var deleteBtn = event.target.closest('[data-ec-delete]');
      if (deleteBtn) { askDelete(deleteBtn.getAttribute('data-ec-delete')); }
    });

    document.getElementById('ecSubmit').addEventListener('click', submitExport);
    var batchBtn = document.getElementById('ecBatchBtn');
    if (batchBtn) batchBtn.addEventListener('click', openExportDialog);
    /* 2.0 选项卡片（照片二选一/清单+二维码，由页配置） */
    document.getElementById('ecOptions').addEventListener('click', function (event) {
      var card = event.target.closest('[data-ec-option]');
      if (!card) return;
      optionChoice = card.getAttribute('data-ec-option');
      var cards = document.querySelectorAll('#ecOptions .ec-opt-card');
      for (var i = 0; i < cards.length; i++) {
        cards[i].classList.toggle('selected', cards[i].getAttribute('data-ec-option') === optionChoice);
      }
    });
    /* 弹窗内「下载清单」链接：直达任务中心 */
    document.getElementById('ecOpenTasksLink').addEventListener('click', function () {
      closeExportDialog();
      openTaskCenter();
    });
    /* 清空记录（二次确认复用删除弹窗） */
    document.getElementById('ecClearAll').addEventListener('click', askClearAll);
    document.getElementById('ecConfirmDelete').addEventListener('click', confirmDelete);
  }

  /* ======================= 对外 API ======================= */

  function init(options) {
    if (!options || !options.moduleKey) {
      throw new Error('ExportCenter.init 需要 moduleKey');
    }
    config = options;
    storageKey = options.storageKey || DEFAULT_STORAGE_KEY;
    injectStyle();
    injectDom();
    bindEvents();

    var entry = document.getElementById(options.entryButtonId);
    if (entry) {
      if (!entry.querySelector('.ec-badge')) {
        var badge = document.createElement('span');
        badge.className = 'ec-badge';
        entry.appendChild(badge);
      }
      entry.addEventListener('click', function (event) {
        event.preventDefault();
        openTaskCenter();
      });
    }

    var tasks = loadTasks();
    if (tasks.some(taskRunning)) ensureTimer();
    renderBadge();
  }

  global.ExportCenter = {
    init: init,
    openTaskCenter: openTaskCenter,
    openExportDialog: openExportDialog,
    renderBadge: renderBadge,
    setSelectedCount: setSelectedCount,
    SYNC_LIMIT: SYNC_LIMIT,
    EXPORT_LIMIT: EXPORT_LIMIT,
    get storageKey() { return storageKey; }
  };
})(window);