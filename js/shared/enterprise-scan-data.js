/**
 * 企业码扫码配置共享数据（2026-12-25 检查表来源口径改造）
 *
 * 口径：企业码发起检查（移动端码上排查 check-list）的检查表来源 =
 *   企业端 PC「安全管控对象管理」企业码根节点扫码配置卡配置的检查表（本文件）。
 *   消费方：modules/enterprise/hazard-list.html（配置侧读写）、modules/mobile/check-list.html（企业码取表）。
 *
 * 模式：JS 种子 + localStorage 覆盖（对齐 js/enterprise-org.js / sa_enterprise_org；
 *       key-place-data.js / sa_key_place_data 同族）。
 * 读取：getEnterpriseScanConfig() —— localStorage 有则返回持久化值，否则返回种子深拷贝。
 * 写入：saveEnterpriseScanConfig(state) —— hazard-list 企业码扫码配置「保存」时落盘。
 */
(function (global) {
  var STORAGE_KEY = 'sa_enterprise_scan';

  var DEFAULT_SCAN = {
    owner: { name: '王五', phone: '139****9002' },
    dispatcher: { name: '李四', phone: '139****9001' },
    reviewers: [
      { name: '李四', phone: '139****9001' },
      { name: '王五', phone: '139****9002' }
    ],
    checks: [
      { type: '安全生产部', person: '王五', freq: '每1月检查1次', name: '日常安全检查表', holiday: '是', complete: '任意一人完成', items: [{ name: '消防通道是否畅通' }, { name: '灭火器是否在有效期' }] },
      { type: '安全生产部、技术质量部', person: '王五、李四', freq: '每1季检查1次', name: '消防安全专项检查表', holiday: '是', complete: '所有人都要完成', items: [{ name: '消火栓是否完好' }, { name: '应急照明是否正常' }] }
    ]
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getEnterpriseScanConfig() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.checks)) return parsed;
      }
    } catch (err) {}
    return deepClone(DEFAULT_SCAN);
  }

  function saveEnterpriseScanConfig(state) {
    var next = state && Array.isArray(state.checks) ? state : deepClone(DEFAULT_SCAN);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (err) {}
    return next;
  }

  global.getEnterpriseScanConfig = getEnterpriseScanConfig;
  global.saveEnterpriseScanConfig = saveEnterpriseScanConfig;
})(window);
