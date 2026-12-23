/**
 * MobilePageConfig — 移动端页面差异化配置
 * 版本：V1.4（2026-12-23 gov 会话「一键巡查」映射扩展：标签+nav 之外同步替换入口图标
 *        img=quick-gov-inspect.png〔盾牌+对勾专属图标，用户提供的真实系统图标〕——
 *        消费端 workbench / place-code / hazard-code 快捷入口渲染 img 优先自动生效）
 *
 * 职责：
 * 1. 为各页面提供根据 portalType / mode / activeDomainId 渲染所需的配置数据
 * 2. 集中管理模拟数据（原型阶段无后端）
 * 3. 供 enterprise-code.html / control-list.html / profile.html / workbench.html 等页面使用
 *
 * 使用方式：
 *   var config = MobilePageConfig.getHomeConfig();
 *   var listConfig = MobilePageConfig.getListConfig();
 */

'use strict';

var MobilePageConfig = (function() {

  /* ========== 工具方法 ========== */

  /**
   * 获取当前会话信息（封装 MobileSession API）
   * @returns {object} { portalType, mode, identity, session }
   */
  function _getContext() {
    var session = (typeof MobileSession !== 'undefined') ? MobileSession.get() : null;
    if (!session) {
      return { portalType: null, mode: null, identity: null, session: null };
    }
    var portalType = session.portalType;
    var identity = null;
    var mode = null;
    if (portalType === 'ent') {
      identity = MobileSession.getActiveIdentity ? MobileSession.getActiveIdentity() : null;
      mode = identity ? identity.mode : null;
    } else if (portalType === 'gov') {
      mode = 'gov';
    }
    return { portalType: portalType, mode: mode, identity: identity, session: session };
  }

  /**
   * 会话级快捷动作标签映射（2026-12-23）：政府（gov）会话下，企业自查语义的
   * 「码上排查」按政府巡查语义展示为「一键巡查」，链路不变（check-list → check-execute）。
   * 企业（ent/proj）会话原样返回；共享常量不被修改（命中项返回新对象）。
   * 覆盖面：首页 quickActions（含 gov 列表下钻对象码页）/ 工作台常用功能 / 场所码 / 危险源码。
   */
  var SESSION_QUICK_LABEL_MAP = {
    gov: { '码上排查': { label: '一键巡查', nav: 'gov-inspect', img: '../../安全码小程序/quick-gov-inspect.png' } }
  };

  function applySessionQuickLabels(actions) {
    var portalType = _getContext().portalType;
    var map = portalType ? SESSION_QUICK_LABEL_MAP[portalType] : null;
    if (!map || !Array.isArray(actions)) return actions;
    return actions.map(function (a) {
      if (!a || !map[a.label]) return a;
      var hit = map[a.label];
      var out = Object.assign({}, a, { label: hit.label });
      if (hit.nav) out.nav = hit.nav; /* 渲染型入口（place/hazard/workbench）同步换 nav → gov-inspect */
      if (hit.img) out.img = hit.img; /* V1.4 图标同步替换：渲染端 img 优先于 icon emoji，自动生效 */
      return out;
    });
  }

  /**
   * 根据领域 ID 查找领域数据
   * @param {string} domainId
   * @returns {object|null}
   */
  function _findDomain(domainId) {
    if (typeof DOMAIN_TABLE_DATA === 'undefined') return null;
    return DOMAIN_TABLE_DATA.find(function(d) { return d.id === domainId; }) || null;
  }

  /* ========== 首页(enterprise-code.html)配置 ========== */

  /**
   * 码类型标签映射
   */
  var CODE_TYPE_LABELS = {
    gov: '监管码',
    basic: '企业码',
    project: '项目码',
    special: '场所码',
    other: '管理码'
  };

  /**
   * 码类型边框颜色映射
   */
  var CODE_BORDER_COLORS = {
    gov: 'var(--wc-code-border-green)',
    basic: 'var(--wc-code-border-green)',
    project: 'var(--wc-code-border-green)',
    special: 'var(--wc-code-border-orange, #fa8c16)',
    other: 'var(--wc-code-border-green)'
  };

  /**
   * 页面背景渐变配色
   */
  var PAGE_GRADIENTS = {
    gov: 'linear-gradient(180deg, #1068ff 0%, #3d86ff 30%, #5a9aff 50%, #70a4fd 70%, #b8d4fe 85%, var(--wc-page-bg) 100%)',
    ent_basic: 'linear-gradient(180deg, #1068ff 0%, #3d86ff 30%, #5a9aff 50%, #70a4fd 70%, #b8d4fe 85%, var(--wc-page-bg) 100%)',
    ent_project: 'linear-gradient(180deg, #1068ff 0%, #3d86ff 30%, #5a9aff 50%, #70a4fd 70%, #b8d4fe 85%, var(--wc-page-bg) 100%)',
    ent_special: 'linear-gradient(180deg, #fa8c16 0%, #ffa940 30%, #ffc069 50%, #ffd591 70%, #fff7e6 85%, var(--wc-page-bg) 100%)',
    ent_other: 'linear-gradient(180deg, #13c2c2 0%, #36cfc9 30%, #5cdbd3 50%, #87e8de 70%, #e6fffb 85%, var(--wc-page-bg) 100%)'
  };

  /**
   * 首页统计数据（模拟）
   */
  var HOME_STATS = {
    gov: {
      title: '辖区监管概况',
      total: 156, green: 120, yellow: 24, red: 12,
      greenPct: '77%'
    },
    basic: {
      title: '安全管控',
      total: 7, green: 5, yellow: 1, red: 1,
      greenPct: '71%'
    },
    project: {
      title: '项目安全管控',
      total: 12, green: 9, yellow: 2, red: 1,
      greenPct: '75%'
    },
    special: {
      title: '场所安全管控',
      total: 3, green: 2, yellow: 1, red: 0,
      greenPct: '67%'
    },
    other: {
      title: '管控概况',
      total: 5, green: 4, yellow: 1, red: 0,
      greenPct: '80%'
    }
  };

  /**
   * 首页快捷入口（按 mode 差异化）
   */
  var HOME_QUICK_ACTIONS = {
    gov: [
      { icon: '📊', label: '监管统计', color: 'blue' },
      { icon: '🔎', label: '码上排查', color: 'orange', nav: 'check-list' },
      { icon: '⚠️', label: '隐患记录', color: 'green', nav: 'hazard-stats' },
      { icon: '📄', label: '检查记录', color: 'purple', nav: 'inspection-stats' }
    ],
    basic: [
      { icon: '📊', label: '基本信息', color: 'blue' },
      { icon: '🔎', label: '码上排查', color: 'orange', nav: 'check-list' },
      { icon: '⚠️', label: '隐患记录', color: 'green', nav: 'hazard-stats' },
      { icon: '📄', label: '检查记录', color: 'purple', nav: 'inspection-stats' }
    ],
    project: [
      { icon: '📊', label: '基本信息', color: 'blue' },
      { icon: '🔎', label: '码上排查', color: 'orange', nav: 'check-list' },
      { icon: '⚠️', label: '隐患记录', color: 'green', nav: 'hazard-stats' },
      { icon: '📄', label: '检查记录', color: 'purple', nav: 'inspection-stats' }
    ],
    special: [
      { icon: '📊', label: '场所信息', color: 'blue' },
      { icon: '🔎', label: '码上排查', color: 'orange', nav: 'check-list' },
      { icon: '⚠️', label: '隐患记录', color: 'green', nav: 'hazard-stats' },
      { icon: '📄', label: '检查记录', color: 'purple', nav: 'inspection-stats' }
    ],
    other: [
      { icon: '📊', label: '基本信息', color: 'blue' },
      { icon: '🔎', label: '巡查记录', color: 'orange', nav: 'check-list' },
      { icon: '⚠️', label: '问题记录', color: 'green', nav: 'hazard-stats' },
      { icon: '📄', label: '劝导记录', color: 'purple', nav: 'inspection-stats' }
    ]
  };

  /**
   * 获取首页完整配置
   * @returns {object}
   */
  function getHomeConfig() {
    var ctx = _getContext();
    var mode = ctx.mode || 'basic';
    var config = homeConfigForMode(mode);

    // 主体名称
    var entityName = '';
    if (ctx.portalType === 'gov') {
      entityName = ctx.session ? (ctx.session.govOrgName || '监管单位') : '监管单位';
    } else if (ctx.identity) {
      entityName = ctx.identity.entName || ctx.identity.name || '管控对象';
    } else {
      entityName = '管控对象';
    }

    config.portalType = ctx.portalType;
    config.entityName = entityName;
    return config;
  }

  /**
   * 按指定模式取首页配置（不读会话）：码页下钻选中对象（gov 列表下钻企业/项目）时
   * 按选中对象的模式渲染品牌（2026-12-08）
   * @param {string} mode basic/project/special/other/gov
   * @returns {object}
   */
  function getHomeConfigForMode(mode) {
    return homeConfigForMode(mode || 'basic');
  }

  function homeConfigForMode(mode) {
    mode = mode || 'basic';
    var statsKey = mode === 'gov' ? 'gov' : mode;
    var stats = HOME_STATS[statsKey] || HOME_STATS.basic;
    var quickActions = HOME_QUICK_ACTIONS[statsKey] || HOME_QUICK_ACTIONS.basic;

    // 码类型标签
    var codeTypeLabel = CODE_TYPE_LABELS[mode] || '安全码';

    // 背景渐变
    var gradientKey = mode === 'gov' ? 'gov' : ('ent_' + mode);
    var gradient = PAGE_GRADIENTS[gradientKey] || PAGE_GRADIENTS.ent_basic;

    // 边框颜色
    var borderColor = CODE_BORDER_COLORS[mode] || CODE_BORDER_COLORS.basic;

    // 主Tab面板标题（按模式区分）
    var mainTabLabels = {
      gov: ['安全管控', '人员履职', '隐患统计'],
      basic: ['安全管控', '人员履职', '隐患统计'],
      project: ['项目管控', '人员履职', '隐患统计'],
      special: ['场所管控', '人员履职', '隐患统计'],
      other: ['管控概况', '人员履职', '问题统计']
    };

    return {
      mode: mode,
      codeTypeLabel: codeTypeLabel,
      gradient: gradient,
      borderColor: borderColor,
      stats: stats,
      quickActions: applySessionQuickLabels(quickActions),
      mainTabLabels: mainTabLabels[mode] || mainTabLabels.basic
    };
  }

  /* ========== 列表页(control-list.html)配置 ========== */

  /**
   * 获取列表页完整配置
   * @returns {object}
   */
  function getListConfig() {
    var ctx = _getContext();
    var mode = ctx.mode || 'basic';

    // 搜索占位符
    var searchPlaceholders = {
      gov: '搜索监管对象名称',
      basic: '搜索安全管控对象名称',
      project: '搜索项目管控对象名称',
      special: '搜索场所管控对象名称',
      other: '搜索管控对象名称'
    };

    // 根节点（第一层）
    var rootName = '';
    var rootTypeLabel = '';
    var rootTypeClass = '';

    if (ctx.portalType === 'gov') {
      rootName = ctx.session ? (ctx.session.govOrgName || '监管辖区') : '监管辖区';
      rootTypeLabel = '监管码';
      rootTypeClass = 'ent';
    } else if (ctx.identity) {
      rootName = ctx.identity.entName || ctx.identity.name || '管控对象';
      if (mode === 'basic') {
        rootTypeLabel = '企业码';
        rootTypeClass = 'ent';
      } else if (mode === 'project') {
        rootTypeLabel = '项目码';
        rootTypeClass = 'ent';
      } else if (mode === 'special') {
        rootTypeLabel = '场所码';
        rootTypeClass = 'place';
      } else {
        rootTypeLabel = '管理码';
        rootTypeClass = 'ent';
      }
    }

    // 筛选项动态计数（按 mode 差异化）
    var filterCountsData = {
      gov:     { place: { all: 156, red: 12, yellow: 24, green: 120 }, hazard: { all: 89, red: 5, yellow: 15, green: 69 } },
      basic:   { place: { all: 1145, red: 5, yellow: 153, green: 987 }, hazard: { all: 465, red: 20, yellow: 88, green: 357 } },
      project: { place: { all: 328, red: 8, yellow: 42, green: 278 }, hazard: { all: 156, red: 12, yellow: 28, green: 116 } },
      special: { place: { all: 45, red: 2, yellow: 8, green: 35 }, hazard: { all: 22, red: 3, yellow: 5, green: 14 } },
      other:   { place: { all: 78, red: 3, yellow: 10, green: 65 }, hazard: { all: 31, red: 1, yellow: 6, green: 24 } }
    };
    var filterCounts = filterCountsData[mode] || filterCountsData.basic;

    return {
      portalType: ctx.portalType,
      mode: mode,
      searchPlaceholder: searchPlaceholders[mode] || searchPlaceholders.basic,
      rootName: rootName,
      rootTypeLabel: rootTypeLabel,
      rootTypeClass: rootTypeClass,
      filterCounts: filterCounts
    };
  }

  /* ========== 我的页(profile.html)配置 ========== */

  /**
   * 获取我的页完整配置
   * @returns {object}
   */
  function getProfileConfig() {
    var ctx = _getContext();

    // 所属单位
    var unitName = '';
    if (ctx.portalType === 'gov') {
      unitName = ctx.session ? (ctx.session.govOrgName || '监管单位') : '监管单位';
    } else if (ctx.identity) {
      unitName = ctx.identity.entName || ctx.identity.name || '';
    }

    // 角色标签
    var roleTag = '';
    if (ctx.portalType === 'gov') {
      roleTag = '监管人员';
    } else {
      roleTag = '安全主管';
    }

    return {
      portalType: ctx.portalType,
      mode: ctx.mode,
      unitName: unitName,
      roleTag: roleTag
    };
  }

  /* ========== 工作台(workbench.html)配置 ========== */

  /**
   * 获取工作台完整配置
   * @returns {object}
   */
  function getWorkbenchConfig() {
    var ctx = _getContext();
    var mode = ctx.mode || 'basic';

    // 常用功能（按 portalType + mode 差异化）
    var sampleFunctions = [
      { icon: '🔎', img: '../../安全码小程序/quick-check.png', label: '码上排查', color: 'blue', nav: 'check-list' },
      { icon: '📄', img: '../../安全码小程序/wb-work.png', label: '码上作业', color: 'orange' },
      { icon: '⚠️', img: '../../安全码小程序/quick-hazard.png', label: '隐患整改', color: 'orange', nav: 'my-hazards' },
      { icon: '📊', img: '../../安全码小程序/quick-inspect.png', label: '检查记录', color: 'blue', nav: 'inspection-stats' },
      { icon: '🏷️', img: '../../安全码小程序/wb-code.png', label: '动态赋码', color: 'red' },
      { icon: '⚠️', img: '../../安全码小程序/wb-my-hazard.png', label: '我的隐患', color: 'orange', nav: 'my-hazards' },
      { icon: '🔍', img: '../../安全码小程序/wb-my-check.png', label: '我的检查', color: 'blue', nav: 'my-inspections' }
    ];
    var commonFunctions = {
      gov: sampleFunctions,
      basic: sampleFunctions,
      project: sampleFunctions,
      special: sampleFunctions,
      other: [
        { icon: '🔎', label: '巡查记录', color: 'blue', nav: 'check-list' },
        { icon: '⚠️', label: '问题上报', color: 'green', nav: 'my-hazards' },
        { icon: '📋', label: '任务管理', color: 'orange', nav: 'task-list' },
        { icon: '🚦', label: '劝导记录', color: 'purple', nav: 'inspection-stats' }
      ]
    };

    // 安全档案 section — 政府端/企业端标题不同
    var archiveSectionTitle = ctx.portalType === 'gov' ? '监管档案' : '安全档案';

    // other 模式下不显示安全知识库和监测预警
    var showKnowledgeBase = (mode !== 'other');
    var showMonitoring = (mode !== 'other');

    return {
      portalType: ctx.portalType,
      mode: mode,
      commonFunctions: applySessionQuickLabels(commonFunctions[mode] || commonFunctions.basic),
      archiveSectionTitle: archiveSectionTitle,
      showKnowledgeBase: showKnowledgeBase,
      showMonitoring: showMonitoring
    };
  }

  /* ========== 场所码 / 危险源码快捷入口图标（与首页、工作台同一套） ========== */

  var CODE_QUICK_IMG = {
    info: '../../安全码小程序/quick-info.png',
    check: '../../安全码小程序/quick-check.png',
    hazard: '../../安全码小程序/quick-hazard.png',
    inspect: '../../安全码小程序/quick-inspect.png'
  };

  var QUICK_PLACE = [
    { img: CODE_QUICK_IMG.info, label: '基本信息' },
    { img: CODE_QUICK_IMG.check, label: '码上排查', nav: 'check-list' },
    { img: CODE_QUICK_IMG.hazard, label: '隐患记录', nav: 'hazard-stats' },
    { img: CODE_QUICK_IMG.inspect, label: '检查记录', nav: 'inspection-stats' }
  ];

  var QUICK_PLACE_INFO = [
    { img: CODE_QUICK_IMG.info, label: '场所信息' },
    { img: CODE_QUICK_IMG.check, label: '码上排查', nav: 'check-list' },
    { img: CODE_QUICK_IMG.hazard, label: '隐患记录', nav: 'hazard-stats' },
    { img: CODE_QUICK_IMG.inspect, label: '检查记录', nav: 'inspection-stats' }
  ];

  var QUICK_HAZARD = [
    { img: CODE_QUICK_IMG.info, label: '基本信息' },
    { img: CODE_QUICK_IMG.check, label: '码上排查', nav: 'check-list' },
    { img: CODE_QUICK_IMG.hazard, label: '隐患整改', nav: 'hazard-stats' },
    { img: CODE_QUICK_IMG.inspect, label: '检查记录', nav: 'inspection-stats' }
  ];

  /* ========== 场所码(place-code.html)配置 ========== */

  /**
   * 用统一数据源覆盖场所/危险源的核心字段（name/owner/phone/codeColor）。
   *
   * 移动端 ID 体系（PLACE_NNN / HAZ_NNN）与企业端（place-N / hazard-N）不同，
   * 且各端展示字段（stats / dutyPersons / quickActions / scanPersons）是端专属的，
   * 不入统一源。因此这里按【名称】把统一源的核心字段合并到移动端本地数据上，
   * 保证核心字段跨端一致，同时不破坏移动端 ID 与展示字段。
   *
   * @param {Array<object>} list 本地展示数据（含 id/stats 等）
   * @param {Array<object>} unified 统一源（getUnifiedPlaces / getUnifiedHazards）
   * @returns {Array<object>} 核心字段已同步的新数组（不可变）
   */
  function _mergeCore(list, unified) {
    var map = {};
    unified.forEach(function (u) { map[u.name] = u; });
    return list.map(function (item) {
      var u = map[item.name];
      if (!u) return item;
      var merged = Object.assign({}, item);
      ['name', 'owner', 'phone', 'codeColor'].forEach(function (k) {
        if (u[k] !== undefined) merged[k] = u[k];
      });
      return merged;
    });
  }

  /** 按 mode 生成模拟场所数据 */
  function _getMockPlaces(mode, identity) {
    var entName = (identity && identity.entName) || '管控对象';
    if (mode === 'special') {
      // special 模式：identity 本身就是场所
      return [{
        id: 'PLACE_001', name: identity ? identity.name : '重点场所',
        parentName: null, qrTime: '2025-01-15 08:00',
        quickActions: QUICK_PLACE_INFO,
        stats: { total: 3, green: 2, yellow: 1, red: 0 },
        hazardStats: { total: 3, pending: 1, fixing: 1, done: 1 },
        dutyPersons: [
          { name: '李安全', pos: '区域责任人', dept: '安全管理部', progress: '2/3', progressPct: 67 },
          { name: '赵巡检', pos: '扫码责任人', dept: '安全管理部', progress: '2/2', progressPct: 100 }
        ]
      }];
    }
    if (mode === 'project') {
      return [
        { id: 'PLACE_P01', name: '1号基坑', parentName: entName, qrTime: '2025-01-15 08:00',
          quickActions: QUICK_PLACE_INFO,
          stats: { total: 2, green: 1, yellow: 1, red: 0 },
          hazardStats: { total: 2, pending: 1, fixing: 0, done: 1 },
          dutyPersons: [
            { name: '王施工', pos: '区域责任人', dept: '施工管理部', progress: '1/2', progressPct: 50 },
            { name: '张巡检', pos: '扫码责任人', dept: '安全管理部', progress: '2/2', progressPct: 100 }
          ]
        },
        { id: 'PLACE_P02', name: '2号塔吊', parentName: entName, qrTime: '2025-01-15 09:00',
          quickActions: QUICK_PLACE_INFO,
          stats: { total: 1, green: 1, yellow: 0, red: 0 },
          hazardStats: { total: 1, pending: 0, fixing: 0, done: 1 },
          dutyPersons: [
            { name: '刘机长', pos: '区域责任人', dept: '设备管理部', progress: '3/3', progressPct: 100 }
          ]
        }
      ];
    }
    // basic / other：核心字段（name/owner/phone/codeColor）从统一数据源
    // unified-demo-data.js 读取并合并到本地展示数据，保证跨端一致。
    // 本地保留端专属展示字段（stats/hazardStats/scanPersons/dutyPersons/quickActions）
    // 与移动端 ID 体系（PLACE_NNN），仅作统一源覆盖前的 fallback。
    var basicPlaces = [
      { id: 'PLACE_001', name: '1号生产车间', parentName: entName, qrTime: '2025-01-15 08:00',
        codeColor: 'red', owner: '王五', phone: '139****9002',
        quickActions: QUICK_PLACE,
        stats: { total: 1, green: 0, yellow: 0, red: 1 },
        hazardStats: { total: 2, pending: 0, fixing: 1, done: 1 },
        scanPersons: [
          { dept: '安全生产部', name: '王五、李四', freq: '每1周检查1次', done: true },
          { dept: '技术质量部', name: '李四', freq: '每1月检查1次', done: false },
          { dept: '安全生产部', name: '王五', freq: '每1日检查1次', done: true }
        ],
        dutyPersons: [
          { name: '王五', pos: '区域责任人', dept: '安全生产部', progress: '2/3', progressPct: 67 },
          { name: '李四', pos: '扫码责任人', dept: '技术质量部', progress: '1/1', progressPct: 100 }
        ]
      },
      { id: 'PLACE_002', name: '2号生产车间', parentName: entName, qrTime: '2025-01-15 09:00',
        codeColor: 'green', owner: '李四', phone: '139****9001',
        quickActions: QUICK_PLACE,
        stats: { total: 0, green: 0, yellow: 0, red: 0 },
        hazardStats: { total: 0, pending: 0, fixing: 0, done: 0 },
        scanPersons: [
          { dept: '技术质量部', name: '李四、王五', freq: '每1周检查1次', done: true },
          { dept: '安全生产部', name: '王五', freq: '每1日检查1次', done: true }
        ],
        dutyPersons: [
          { name: '李四', pos: '区域责任人', dept: '技术质量部', progress: '1/1', progressPct: 100 }
        ]
      },
      { id: 'PLACE_003', name: '材料仓库', parentName: entName, qrTime: '2025-01-15 09:00',
        codeColor: 'yellow', owner: '王五', phone: '139****9002',
        quickActions: QUICK_PLACE,
        stats: { total: 0, green: 0, yellow: 0, red: 0 },
        hazardStats: { total: 1, pending: 1, fixing: 0, done: 0 },
        scanPersons: [
          { dept: '安全生产部', name: '王五', freq: '每1周检查1次', done: false }
        ],
        dutyPersons: [
          { name: '王五', pos: '区域责任人', dept: '安全生产部', progress: '0/1', progressPct: 0 }
        ]
      },
      { id: 'PLACE_004', name: '办公楼', parentName: entName, qrTime: '2025-01-15 09:00',
        codeColor: 'green', owner: '李四', phone: '139****9001',
        quickActions: QUICK_PLACE,
        stats: { total: 0, green: 0, yellow: 0, red: 0 },
        hazardStats: { total: 0, pending: 0, fixing: 0, done: 0 },
        scanPersons: [
          { dept: '技术质量部', name: '李四', freq: '每1月检查1次', done: true }
        ],
        dutyPersons: [
          { name: '李四', pos: '区域责任人', dept: '技术质量部', progress: '1/1', progressPct: 100 }
        ]
      },
      { id: 'PLACE_005', name: '配电室', parentName: entName, qrTime: '2025-01-15 09:00',
        codeColor: 'green', owner: '王五', phone: '139****9002',
        quickActions: QUICK_PLACE,
        stats: { total: 0, green: 0, yellow: 0, red: 0 },
        hazardStats: { total: 1, pending: 1, fixing: 0, done: 0 },
        scanPersons: [
          { dept: '安全生产部', name: '王五', freq: '每1日检查1次', done: false }
        ],
        dutyPersons: [
          { name: '王五', pos: '区域责任人', dept: '安全生产部', progress: '0/1', progressPct: 0 }
        ]
      }
    ];
    // 核心字段（name/owner/phone/codeColor）从统一数据源覆盖，端专属展示字段保留
    return _mergeCore(basicPlaces, getUnifiedPlaces());
  }

  /**
   * 获取场所码页完整配置
   * @param {string} [placeId] — 指定场所 ID，不传则取第一个
   * @returns {object|null}
   */
  function getPlaceCodeConfig(placeId) {
    var ctx = _getContext();
    var mode = ctx.mode || 'basic';
    var places = _getMockPlaces(mode, ctx.identity);
    var place = null;
    if (placeId) {
      place = places.find(function(p) { return p.id === placeId; }) || null;
    }
    if (!place && places.length > 0) place = places[0];
    if (!place) return null;

    // 码页=对象维度页面：头部固定平台标准蓝渐变，不随会话模式变（2026-12-08 用户确认「系统统一规范色」）
    var gradient = PAGE_GRADIENTS.ent_basic;
    var borderColor = CODE_BORDER_COLORS.special || CODE_BORDER_COLORS.basic;

    return {
      portalType: ctx.portalType,
      mode: mode,
      place: Object.assign({}, place, { quickActions: applySessionQuickLabels(place.quickActions) }),
      gradient: gradient,
      borderColor: borderColor,
      codeTypeLabel: '场所码'
    };
  }

  /* ========== 危险源码(hazard-code.html)配置 ========== */

  /** 按 mode 生成模拟危险源数据 */
  function _getMockHazards(mode) {
    if (mode === 'project') {
      return [
        { id: 'HAZ_P01', name: '深基坑坍塌风险', level: '重大', levelColor: 'red', rValue: 25,
          dept: '施工管理部', qrTime: '2025-01-15 08:00',
          quickActions: QUICK_HAZARD,
          hazardStats: { total: 5, pending: 2, fixing: 1, done: 2 },
          dutyPersons: [
            { name: '王操作', pos: '区域责任人', dept: '施工管理部', progress: '1/3', progressPct: 33 },
            { name: '赵巡检', pos: '扫码责任人', dept: '安全管理部', freq: '每日1次', status: '未完成', statusColor: 'var(--code-yellow)', progress: '1/2', progressPct: 50 }
          ]
        },
        { id: 'HAZ_P02', name: '塔吊倾覆风险', level: '较大', levelColor: 'yellow', rValue: 16,
          dept: '设备管理部', qrTime: '2025-01-15 09:00',
          quickActions: QUICK_HAZARD,
          hazardStats: { total: 3, pending: 0, fixing: 1, done: 2 },
          dutyPersons: [
            { name: '刘机长', pos: '区域责任人', dept: '设备管理部', progress: '2/2', progressPct: 100 }
          ]
        }
      ];
    }
    if (mode === 'special') {
      return [
        { id: 'HAZ_S01', name: '充电桩过热风险', level: '较大', levelColor: 'yellow', rValue: 12,
          dept: '设施管理部', qrTime: '2025-01-15 08:00',
          quickActions: QUICK_HAZARD,
          hazardStats: { total: 2, pending: 0, fixing: 1, done: 1 },
          dutyPersons: [
            { name: '孙电工', pos: '区域责任人', dept: '设施管理部', progress: '1/1', progressPct: 100 }
          ]
        }
      ];
    }
    // basic / other：核心字段（name/owner/phone/codeColor）从统一数据源读取并合并；
    // 端专属展示字段（level/levelColor/rValue/dept/hazardStats/scanPersons/dutyPersons）
    // 与移动端 ID（HAZ_NNN）保留本地作 fallback。
    var basicHazards = [
      { id: 'HAZ_001', name: '电动车充电区', level: '重大', levelColor: 'red', rValue: 25,
        dept: '安全生产部', parentName: '1号生产车间', qrTime: '2025-01-15 08:00',
        owner: '王五', phone: '139****9002',
        quickActions: QUICK_HAZARD,
        hazardStats: { total: 2, pending: 0, fixing: 1, done: 1 },
        scanPersons: [
          { dept: '安全生产部', name: '王五', freq: '每1周检查1次', done: false }
        ],
        dutyPersons: [
          { name: '王五', pos: '区域责任人', dept: '安全生产部', freq: '每1周检查1次', status: '未完成', statusColor: 'var(--code-yellow)', progress: '1/2', progressPct: 50 }
        ]
      },
      { id: 'HAZ_002', name: '危化品存储柜', level: '一般', levelColor: 'green', rValue: 4,
        dept: '技术质量部', parentName: null, qrTime: '2025-01-15 09:00',
        owner: '李四', phone: '139****9001',
        quickActions: QUICK_HAZARD,
        hazardStats: { total: 0, pending: 0, fixing: 0, done: 0 },
        scanPersons: [
          { dept: '技术质量部', name: '李四', freq: '每1周检查1次', done: true }
        ],
        dutyPersons: [
          { name: '李四', pos: '区域责任人', dept: '技术质量部', progress: '1/1', progressPct: 100 }
        ]
      }
    ];
    return _mergeCore(basicHazards, getUnifiedHazards());
  }

  /**
   * 获取危险源码页完整配置
   * @param {string} [hazardId] — 指定危险源 ID，不传则取第一个
   * @returns {object|null}
   */
  function getHazardCodeConfig(hazardId) {
    var ctx = _getContext();
    var mode = ctx.mode || 'basic';
    var hazards = _getMockHazards(mode);
    var hazard = null;
    if (hazardId) {
      hazard = hazards.find(function(h) { return h.id === hazardId; }) || null;
    }
    if (!hazard && hazards.length > 0) hazard = hazards[0];
    if (!hazard) return null;

    // 危险源码页使用场所码的上层渐变（special 橙色 / basic 蓝色 / project 紫色）
    // 码页=对象维度页面：头部固定平台标准蓝渐变，不随会话模式变（2026-12-08 用户确认「系统统一规范色」）
    var gradient = PAGE_GRADIENTS.ent_basic;
    var borderColor = CODE_BORDER_COLORS[mode] || CODE_BORDER_COLORS.basic;

    return {
      portalType: ctx.portalType,
      mode: mode,
      hazard: Object.assign({}, hazard, { quickActions: applySessionQuickLabels(hazard.quickActions) }),
      gradient: gradient,
      borderColor: borderColor,
      codeTypeLabel: '危险源码'
    };
  }

  /* ========== 公开 API ========== */

  return {
    getHomeConfig: getHomeConfig,
    getHomeConfigForMode: getHomeConfigForMode,
    getListConfig: getListConfig,
    getProfileConfig: getProfileConfig,
    getWorkbenchConfig: getWorkbenchConfig,
    getPlaceCodeConfig: getPlaceCodeConfig,
    getHazardCodeConfig: getHazardCodeConfig,
    // 暴露内部工具供页面特殊需要
    getContext: _getContext,
    findDomain: _findDomain
  };
})();
