/**
 * gov 管控对象聚合 — 共享数据模块
 * control-list.html（主列表：行业大类→领域小类）与 domain-objects.html（领域小类对象列表）共用
 * 2026-12-16 三级化改造从 control-list.html 内联抽出（单一聚合口径，避免双写漂移）
 * 依赖加载顺序：domain-data.js / shared/enterprise-data.js / shared/project-data.js /
 *   key-place-data.js / mobile-page-config.js / mobile-session.js 之后、页面初始化脚本之前
 */
'use strict';

/* 行业大类固定顺序（对齐真实系统分组顺序；演示字典现有 5 类，2026-12-16 拍板现有字典聚合） */
var GOV_INDUSTRY_ORDER = ['CHEM', 'COMM', 'CONS', 'OTH', 'TRANS'];

var GOV_TYPE_LABELS = { ent: '企业', project: '项目', keyplace: '重点场所' };

var GOV_QR_SVG = '<svg class="qrcode-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><line x1="14" y1="14" x2="14" y2="14"/><line x1="21" y1="14" x2="21" y2="14"/><line x1="14" y1="21" x2="14" y2="21"/><line x1="21" y1="21" x2="21" y2="21"/><line x1="17" y1="14" x2="17" y2="17"/><line x1="14" y1="17" x2="17" y2="17"/><line x1="17" y1="20" x2="20" y2="20"/><line x1="20" y1="17" x2="20" y2="20"/></svg>';
var GOV_ENT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/><path d="M9 21v-4h6v4"/><path d="M9 7h2"/><path d="M9 11h2"/><path d="M15 7h2"/><path d="M15 11h2"/></svg>';
var GOV_PROJ_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 16v-5"/><path d="M12 16V8"/><path d="M16 16v-3"/></svg>';
var GOV_KEYPLACE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

/* HTML 属性转义（onclick 内嵌名称用——领域小类名含英文双引号如「"三小"场所」，
   不转义会提前终止 HTML 属性导致解析错乱） */
function _escAttr(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/'/g, '&#39;').replace(/"/g, '&quot;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* HTML 文本转义（内层 HTML 显示用） */
function _escHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* 三类管控对象按领域小类 id 归组：企业（SHARED_ENTERPRISE_DATA 启用台账，domainId 直挂）/
   项目（SHARED_PROJECT_DATA，domainName 匹配）/ 重点场所（key-place-data special 小类）。
   码色演示口径：企业=索引确定性分布（数据源无 codeColor）、项目=字段缺省 green、场所=code_state */
function govCollectObjects() {
  var byDomain = {};
  if (typeof SHARED_ENTERPRISE_DATA !== 'undefined') {
    var _entColors = ['green', 'green', 'yellow', 'green', 'red'];
    SHARED_ENTERPRISE_DATA.forEach(function(ent, i) {
      if (!ent.name || !ent.domainId || String(ent.status) !== '启用') return;
      (byDomain[ent.domainId] = byDomain[ent.domainId] || []).push({
        type: 'ent', name: ent.name, person: ent.leader || '', color: ent.codeColor || _entColors[i % 5],
        supervisionOrgIds: ent.supervisionOrgIds || null
      });
    });
  }
  if (typeof SHARED_PROJECT_DATA !== 'undefined' && typeof DOMAIN_TABLE_DATA !== 'undefined') {
    SHARED_PROJECT_DATA.forEach(function(p) {
      if (!p.projectName) return;
      var d = DOMAIN_TABLE_DATA.filter(function(x) { return x.name === p.domainName && String(x.status) === '1'; })[0];
      if (!d) return;
      (byDomain[d.id] = byDomain[d.id] || []).push({
        type: 'project', name: p.projectName, person: '', color: p.codeColor || 'green',
        supervisionOrgIds: p.supervisionOrgIds || null,
        streetName: p.streetName || '', supervisionGroupName: p.supervisionGroupName || ''
      });
    });
  }
  if (typeof loadKeyPlaceData === 'function' && typeof DOMAIN_TABLE_DATA !== 'undefined') {
    var store = loadKeyPlaceData(DOMAIN_TABLE_DATA);
    Object.keys(store || {}).forEach(function(did) {
      (store[did] || []).forEach(function(pt) {
        if (String(pt.status) !== '1') return;
        (byDomain[did] = byDomain[did] || []).push({
          type: 'keyplace', name: pt.place_name, person: pt.hazard_handler_name || '', color: pt.code_state || 'green',
          supervisionOrgIds: pt.supervisionOrgIds || null,
          street: pt.street || ''
        });
      });
    });
  }
  return byDomain;
}

/* 码色聚合（领域管控状态标识规则，2026-12-17 用户拍板）：按异常占比汇总——
   异常占比=非绿码对象数÷对象总数（对齐公共规范 §5.2.1 企业码异常占比口径）：
   >40% 红 / >20% 黄 / ≤20% 绿（取代 12-16 拍板的「有红=红/无红有黄=黄/全绿=绿」presence 规则）。
   ⚠ 入参 colors=逐对象色数组（可含重复），传去重色集会算错占比 */
function govAggregateColor(colors) {
  if (!colors || !colors.length) return 'green';
  var nonGreen = 0;
  for (var i = 0; i < colors.length; i++) {
    if (colors[i] !== 'green') nonGreen++;
  }
  var ratio = nonGreen / colors.length;
  if (ratio > 0.4) return 'red';
  if (ratio > 0.2) return 'yellow';
  return 'green';
}

/* 监管职责过滤（BR-GOV-CL-08/09）：账号无上下文或对象未配置时不过滤 */
function govSupervisionFilter() {
  var _sess = (typeof MobileSession !== 'undefined') ? MobileSession.get() : null;
  var govOrgId = (_sess && _sess.govOrgId) || '';
  return function(supOrgIds) {
    if (!govOrgId || !supOrgIds || !supOrgIds.length) return true;
    return supOrgIds.indexOf(govOrgId) >= 0;
  };
}

/* gov 会话候选领域小类：status=1 + supervisors 三级挂名过滤 + sortOrder 排序 */
function govCandidateSubcats() {
  if (typeof DOMAIN_TABLE_DATA === 'undefined') return [];
  var underSupervision = govSupervisionFilter();
  return DOMAIN_TABLE_DATA.filter(function(d) {
    return String(d.status) === '1'
      && underSupervision((d.supervisors || []).map(function(sup) { return sup.orgId; }));
  }).sort(function(a, b) { return (a.sortOrder || 0) - (b.sortOrder || 0); });
}

/* 领域小类可见对象（对象级 supervisionOrgIds 过滤，缺省继承已由聚合侧保证） */
function govSubcatObjects(subcatId, byDomain) {
  var underSupervision = govSupervisionFilter();
  return (byDomain[subcatId] || []).filter(function(o) { return underSupervision(o.supervisionOrgIds); });
}

/* ========== 街道归属投影（2026-12-17 统计看板「街道安全码专题统计」，对标实际系统） ==========
   企业街道=企业档案社区字段（gridId「网格码_社区名」）反查区划字典 STREETS；
   字典外社区按演示设定映射（真实地理口径：沙河/侨城西→沙河街道〔华侨城片区〕、
   光华/南科大→桃源街道〔南方科技大学〕）；均未命中返回 ''（不计入街道统计）。
   ⚠ 演示投影口径——真实系统按企业档案行政区划字段取数 */
var GOV_DEMO_STREET_MAP = {
  '沙河社区': '沙河街道', '侨城西社区': '沙河街道',
  '光华社区': '桃源街道', '南科大社区': '桃源街道'
};
function govEntStreet(entName) {
  if (typeof SHARED_ENTERPRISE_DATA === 'undefined') return '';
  var ent = SHARED_ENTERPRISE_DATA.filter(function(e) { return e.name === entName; })[0];
  var com = ent ? String(ent.gridId || '').split('_')[1] : '';
  if (!com) return '';
  if (typeof STREETS !== 'undefined') {
    for (var i = 0; i < STREETS.length; i++) {
      var hit = (STREETS[i].communities || []).filter(function(c) { return c.name === com; })[0];
      if (hit) return STREETS[i].name;
    }
  }
  return GOV_DEMO_STREET_MAP[com] || '';
}

/* 对象集按街道分组：[{ street, objs }]，**8 街道**（2026-12-19 T-007 拍板②：排除前海合作区——
   重点场所模式参考图佐证真实系统 8 街道办，修订 V1.14 全量 9 项口径；
   无对象街道也占行——红0 黄0 绿0+空色条，可点击下钻空态社区层），按区划字典 STREETS 顺序；
   社区/网格层由下钻页基于 STREETS 字典展开。
   街道投影三分支（2026-12-19 T-007）：企业=社区反查 govEntStreet；项目=档案 streetName 真实字段；
   重点场所=档案 street 真实字段——无街道归属不计入（不虚构）。 */
var GOV_STREET_EXCLUDE = { '前海合作区': true };
function govStreetGroups(objs) {
  var map = {};
  (objs || []).forEach(function(o) {
    var st = '';
    if (o.type === 'ent') st = govEntStreet(o.name);
    else if (o.type === 'project') st = o.streetName || '';
    else if (o.type === 'keyplace') st = o.street || '';
    if (!st || GOV_STREET_EXCLUDE[st]) return;
    (map[st] = map[st] || []).push(o);
  });
  var order = (typeof STREETS !== 'undefined') ? STREETS.filter(function(s) { return !GOV_STREET_EXCLUDE[s.name]; }).map(function(s) { return s.name; }) : Object.keys(map);
  return order.map(function(st) { return { street: st, objs: map[st] || [] }; });
}

/* 项目对象按执法监督组分组（T-007 项目模式看板⑥「监督组安全码统计」）：[{ group, objs }]——
   组名=档案 supervisionGroupName 真实字段，按数据首次出现序；无监督组归属不计入 */
function govSupGroups(objs) {
  var order = [], map = {};
  (objs || []).forEach(function(o) {
    if (o.type !== 'project') return;
    var g = o.supervisionGroupName || '';
    if (!g) return;
    if (!map[g]) { map[g] = []; order.push(g); }
    map[g].push(o);
  });
  return order.map(function(g) { return { group: g, objs: map[g] }; });
}
