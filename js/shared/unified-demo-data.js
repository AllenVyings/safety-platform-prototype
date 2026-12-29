/**
 * 全平台统一演示数据 — 单一数据源（第一层：企业/项目主体）
 *
 * 方案 B：所有端（超管端/政府端/企业端-基础模式/企业端-项目模式/
 * 移动端-企业端/移动端-政府端）统一从本文件读取示例数据，
 * 彻底消除各端本地内联数据导致的跨端数据漂移。
 *
 * 命名空间：window.UNIFIED_DEMO_DATA
 * 访问方式：getUnifiedEnterprise() / getUnifiedProject()
 *
 * 逐层推进（见 agent/memory/2026-12-04-全平台数据统一改造-最终方案.md）：
 *   第一层 企业/项目主体（本文件 Phase 1 已完成）
 *   第二层 场所/危险源     （Phase 2 补 UNIFIED_PLACES / UNIFIED_HAZARDS）
 *   第三层 人员/组织       （Phase 3 补 UNIFIED_USERS / UNIFIED_ORG）
 *   第四层 检查/隐患记录   （Phase 4 补 UNIFIED_CHECK_RECORDS / UNIFIED_HAZARD_RECORDS）
 *
 * 数据主体：深圳市天道医药有限公司（企业码-基础模式）
 *         + 南山科技园二期建设项目（项目码-项目模式，2026-12-06 评审统一）
 */

// 注意：本文件故意不使用 'use strict'，以确保在 <script> 标签加载时
// 函数能自动暴露为全局（与 enterprise-data.js / project-data.js /
// checklist-data.js / hazard-lib-data.js 等其他 shared 文件一致）。

/* ========== 第一层 · 企业码（基础模式） ========== */

/* ==========================================================================
 * 第一层 · 企业码（基础模式）
 * ========================================================================*/

/**
 * 统一企业主体 — 深圳市天道医药有限公司
 *
 * 字段口径（以原型实测 + PRD 数据模型为准）：
 *   domainId    企业领域小类，schema 为单值（非数组）；医药化工正确 ID 为 CHEM_002
 *               （COMM_001 是电动自行车充电场所/special 模式，非医药化工）
 *   gridId      共享源用「区划码_社区名」下划线格式：440305006_麻岭社区
 *               （粤海街道编码 440305006）；超管端 ent-manage 内联用斜杠格式，
 *               消费时按端转换，本源统一存下划线格式
 *   status      启用/停用（PRD user_status，部门状态另用「正常/停用」，勿混淆）
 *   codeColor   企业码色：由异常占比计算（>20% 黄 / >40% 红），
 *               初始 2/7≈28.6% → yellow
 */
var UNIFIED_ENTERPRISE = {
  id: 'ent_tiandao',
  name: '深圳市天道医药有限公司',
  code: '91440300MA5EXTD01',
  domain: '医药化工',
  domainId: 'CHEM_002',
  status: '启用',
  leader: '李锂',
  phone: '13900000000',
  regAddress: '南山区粤海街道麻岭社区深圳市天道医药有限公司',
  bizAddress: '南山区粤海街道麻岭社区深圳市天道医药有限公司',
  grid: '南山区-粤海街道-麻岭社区',
  gridId: '440305006_麻岭社区',
  industryDept: '南山区工业和信息化局',
  professionalDept: '南山区应急管理局',
  localDept: '粤海街道办',
  account: 'tiandao_admin',
  hasUsers: true,
  codeColor: 'yellow',
  createTime: '2024-01-15 10:00',
  // 标记：各端列表用于识别统一数据主体（可选）
  _isTiandao: true
};

/* ==========================================================================
 * 第一层 · 项目码（项目模式）
 * ========================================================================*/

/**
 * 统一项目主体 — 南山科技园二期建设项目
 * （2026-12-06 评审定稿：项目模式线与统一主体统一为南山科技园二期，
 *   建设单位仍为天道医药，与企业线主体保持关联）
 *
 * 字段口径（已确认 C9/Q5/Q6）：
 *   projectCategory  '1'=建设项目 / '2'=运营项目
 *   projectStatus    '1'=未开工 / '2'=在建 / '3'=停工 / '4'=竣工
 *   parties[].partyType  1=建设 / 2=施工 / 3=监理 / 4=分包 / 5=运营
 *   区划编码          与企业保持一致：粤海街道 440305006、麻岭社区 ...012
 */
var UNIFIED_PROJECT = {
  id: 'proj_nsii',
  projectNo: 'XM2024001',
  projectName: '南山科技园二期建设项目',
  projectCategory: '1',
  domainId: 'd1',
  domainCode: 'CONS-BUILD',
  domainName: '房屋建设工程',
  projectType: '二次装修',
  projectStatus: '2',
  streetCode: '440305006',
  streetName: '粤海街道',
  communityCode: '440305006012',
  communityName: '麻岭社区',
  gridCode: '440305006012001',
  gridName: '麻岭01',
  regionCode: '440305',
  regionName: '南山区',
  address: '深圳市南山区南山科技园',
  supervisionGroupId: '1',
  supervisionGroupName: '第一执法监督组',
  description: '车间改造、设备升级、消防系统更新',
  parties: [
    {
      partyType: 1,
      partyTypeName: '建设单位',
      partyName: '深圳市天道医药有限公司',
      creditCode: '91440300MA5EXTD01',
      contactName: '李锂',
      contactPhone: '13900000000'
    },
    {
      partyType: 2,
      partyTypeName: '施工单位',
      partyName: 'XX建筑工程有限公司',
      creditCode: '91440300MA5EX02',
      contactName: '施工张三',
      contactPhone: '13900139001'
    },
    {
      partyType: 3,
      partyTypeName: '监理单位',
      partyName: 'XX监理咨询有限公司',
      creditCode: '91440300MA5EX03',
      contactName: '监理李四',
      contactPhone: '13900139002'
    }
  ],
  loginAccount: 'project_tiandao',
  safetyCode: 'P202401TD01',
  codeColor: 'green',
  createTime: '2024-01-15',
  _isTiandao: true
};

/* ==========================================================================
 * 第二层 · 场所/危险源（基础模式）
 *
 * 核心字段入源策略（2026-12-04 确认）：
 *   本源只存跨端共享的【核心字段】（name/type/status/owner/phone/codeColor/
 *   上级场所），各消费端保留端专属【展示字段】（统计卡 stats、责任人进度
 *   dutyPersons、扫码行 scanPersons、快捷按钮 quickActions）并从本源取核心。
 *   这样既消除核心数据漂移，又不让展示逻辑污染数据源。
 *
 * 码色口径（与企业端/移动端一致）：
 *   场所：1号生产车间红（下属电动车充电区红）、材料仓库黄、其余绿
 *   危险源：电动车充电区红、危化品存储柜绿
 *   危险源码色直接硬编码 codeColor（PRD 未定义 riskLevel 字段，C6 移除）
 * ========================================================================*/

/**
 * 基础模式场所（5 个）
 *
 * reviewers / scans 是场所实体业务字段（企业端读写、移动端扫码责任行展示），
 * 一并入源。codeColor / owner / phone 等核心字段各端从本源取。
 */
var UNIFIED_PLACES = [
  {
    id: 'place-1',
    name: '1号生产车间',
    type: '生产车间', // PRD 已补充「生产车间」枚举（C1-PRD，2026-12-06）
    status: '启用',
    owner: '王五',
    phone: '139****9002',
    codeColor: 'red', // 下属危险源「电动车充电区」红码
    reviewers: [
      { name: '李四', phone: '139****9001' },
      { name: '王五', phone: '139****9002' }
    ],
    scans: [
      { type: '安全生产部', person: '王五、李四', freq: '每1周检查1次', name: '日常安全检查表', holiday: '否' },
      { type: '技术质量部', person: '李四', freq: '每1月检查1次', name: '消防安全检查表', holiday: '是' },
      { type: '安全生产部', person: '王五', freq: '每1日检查1次', name: '设备巡检表', holiday: '否' }
    ],
    images: []
  },
  {
    id: 'place-2',
    name: '2号生产车间',
    type: '生产车间',
    status: '启用',
    owner: '李四',
    phone: '139****9001',
    codeColor: 'green',
    reviewers: [{ name: '王五', phone: '139****9002' }],
    scans: [
      { type: '技术质量部', person: '李四、王五', freq: '每1周检查1次', name: '2号车间日常安全检查表', holiday: '是' },
      { type: '安全生产部', person: '王五', freq: '每1日检查1次', name: '2号车间设备巡检表', holiday: '否' }
    ],
    images: []
  },
  {
    id: 'place-3',
    name: '材料仓库',
    type: '仓储区',
    status: '启用',
    owner: '王五',
    phone: '139****9002',
    codeColor: 'yellow',
    reviewers: [{ name: '李四', phone: '139****9001' }],
    scans: [
      { type: '安全生产部', person: '王五', freq: '每1周检查1次', name: '仓库安全检查表', holiday: '否' }
    ],
    images: []
  },
  {
    id: 'place-4',
    name: '办公楼',
    type: '办公区',
    status: '启用',
    owner: '李四',
    phone: '139****9001',
    codeColor: 'green',
    reviewers: [{ name: '王五', phone: '139****9002' }],
    scans: [
      { type: '技术质量部', person: '李四', freq: '每1月检查1次', name: '办公区安全检查表', holiday: '是' }
    ],
    images: []
  },
  {
    id: 'place-5',
    name: '配电室',
    type: '其他',
    status: '启用',
    owner: '王五',
    phone: '139****9002',
    codeColor: 'green',
    reviewers: [{ name: '李四', phone: '139****9001' }],
    scans: [
      { type: '安全生产部', person: '王五', freq: '每1日检查1次', name: '配电室巡检表', holiday: '否' }
    ],
    images: []
  }
];

/** 基础模式危险源（2 个） */
var UNIFIED_HAZARDS = [
  {
    id: 'hazard-1',
    name: '电动车充电区',
    type: '临时用电',
    status: '启用',
    linkPlace: true,
    placeId: 'place-1',
    placeName: '1号生产车间',
    owner: '王五',
    phone: '139****9002',
    codeColor: 'red', // 硬编码码色，移除 riskLevel（C6）
    reviewers: [{ name: '李四', phone: '139****9001' }],
    scans: [
      { type: '安全生产部', person: '王五', freq: '每1周检查1次', name: '充电设施安全巡检表', holiday: '否' }
    ],
    images: []
  },
  {
    id: 'hazard-2',
    name: '危化品存储柜',
    type: '其他',
    status: '启用',
    linkPlace: false,
    placeId: '',
    placeName: '',
    owner: '李四',
    phone: '139****9001',
    codeColor: 'green', // 硬编码码色，移除 riskLevel（C6）
    reviewers: [{ name: '王五', phone: '139****9002' }],
    scans: [
      { type: '技术质量部', person: '李四', freq: '每1周检查1次', name: '危化品存储安全检查表', holiday: '是' }
    ],
    images: []
  }
];

/* ==========================================================================
 * 第二层 · 场所/危险源（项目模式）
 *
 * 数据统一改造（Phase 2.4，2026-12-06 补齐）：
 *   企业端-项目模式（safety-control-object.html、check-records.html 项目页签）
 *   演示主体为「南山科技园二期建设项目」。对象清单与其内联 mock 一致（5 场所
 *   + 2 危险源，含区域/项目级挂载），核心字段（name/owner/phone/status/
 *   reviewers）以本源为准，端专属展示字段（checklist、scanConfigs、人员池等）
 *   保留在各消费端。
 * ========================================================================*/

var UNIFIED_PROJECT_PLACES = [
  { id: 'proj-place-1', projectId: 'proj_nsii', projectName: '南山科技园二期建设项目', name: '办公室', type: '办公区', region: '办公生活区', status: '启用', owner: '张三', phone: '13800138000', codeColor: 'green', reviewers: [{ name: '李四' }, { name: '王五' }] , scans: [{"type": "项目安全部", "person": "张三", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}] },
  { id: 'proj-place-2', projectId: 'proj_nsii', projectName: '南山科技园二期建设项目', name: '宿舍', type: '生活区', region: '办公生活区', status: '启用', owner: '李四', phone: '13900139000', codeColor: 'green', reviewers: [{ name: '张三' }] , scans: [{"type": "项目安全部", "person": "张三", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}, {"type": "项目安全部", "person": "李四", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}] },
  { id: 'proj-place-3', projectId: 'proj_nsii', projectName: '南山科技园二期建设项目', name: '1号施工区域', type: '施工区', region: '施工区域', status: '启用', owner: '王五', phone: '13700137000', codeColor: 'green', reviewers: [{ name: '赵六' }] , scans: [{"type": "项目安全部", "person": "张三", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}] },
  { id: 'proj-place-4', projectId: 'proj_nsii', projectName: '南山科技园二期建设项目', name: '材料堆放区', type: '材料堆放区', region: '施工区域', status: '启用', owner: '赵六', phone: '13800138010', codeColor: 'green', reviewers: [{ name: '王五' }, { name: '张三' }] , scans: [{"type": "项目安全部", "person": "张三", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}, {"type": "项目安全部", "person": "李四", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}] },
  { id: 'proj-place-5', projectId: 'proj_nsii', projectName: '南山科技园二期建设项目', name: '项目总指挥部', type: '办公区', region: 'project:南山科技园二期建设项目', status: '启用', owner: '张三', phone: '13800138000', codeColor: 'green', reviewers: [{ name: '李四' }] , scans: [{"type": "项目安全部", "person": "张三", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}] },

  { id: 'proj-place-101', projectId: 'proj_nsi', projectName: '南山科技园一期改造项目', name: '材料堆放区', type: '材料堆放区', region: '办公生活区', status: '启用', owner: '李四', phone: '13810000101', codeColor: 'green', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}] },
  { id: 'proj-place-102', projectId: 'proj_nsi', projectName: '南山科技园一期改造项目', name: '仓库', type: '仓库', region: '办公生活区', status: '启用', owner: '王五', phone: '13810000102', codeColor: 'yellow', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}, {"type": "项目安全部", "person": "王五", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}] },
  { id: 'proj-place-103', projectId: 'proj_nsi', projectName: '南山科技园一期改造项目', name: '配电房', type: '配电房', region: '办公生活区', status: '启用', owner: '赵六', phone: '13810000103', codeColor: 'green', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}] },
  { id: 'proj-place-106', projectId: 'proj_xxbuilding', projectName: 'XX大厦建设工程', name: '基坑作业区', type: '基坑作业区', region: '施工区域', status: '启用', owner: '王五', phone: '13810000106', codeColor: 'yellow', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}] },
  { id: 'proj-place-107', projectId: 'proj_xxbuilding', projectName: 'XX大厦建设工程', name: '加工棚', type: '加工棚', region: '施工区域', status: '启用', owner: '赵六', phone: '13810000107', codeColor: 'green', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}, {"type": "项目安全部", "person": "赵六", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}] },
  { id: 'proj-place-108', projectId: 'proj_xxbuilding', projectName: 'XX大厦建设工程', name: '施工区', type: '施工区', region: '施工区域', status: '启用', owner: '张三', phone: '13810000108', codeColor: 'red', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}] },
  { id: 'proj-place-109', projectId: 'proj_xxbuilding', projectName: 'XX大厦建设工程', name: '办公区', type: '办公区', region: '办公生活区', status: '启用', owner: '李四', phone: '13810000109', codeColor: 'green', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}, {"type": "项目安全部", "person": "赵六", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}] },
  { id: 'proj-place-111', projectId: 'proj_metro', projectName: 'XX地铁站改造工程', name: '办公区', type: '办公区', region: '办公生活区', status: '启用', owner: '赵六', phone: '13810000111', codeColor: 'green', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}] },
  { id: 'proj-place-112', projectId: 'proj_metro', projectName: 'XX地铁站改造工程', name: '生活区', type: '生活区', region: '办公生活区', status: '启用', owner: '张三', phone: '13810000112', codeColor: 'red', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}, {"type": "项目安全部", "person": "张三", "freq": "每1月检查1次", "name": "有限空间作业检查表", "holiday": "否"}] },
  { id: 'proj-place-115', projectId: 'proj_road', projectName: 'XX高速公路扩建段', name: '仓库', type: '仓库', region: '办公生活区', status: '启用', owner: '张三', phone: '13810000115', codeColor: 'red', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "张三", "freq": "每1月检查1次", "name": "有限空间作业检查表", "holiday": "否"}] },
  { id: 'proj-place-116', projectId: 'proj_road', projectName: 'XX高速公路扩建段', name: '配电房', type: '配电房', region: '办公生活区', status: '启用', owner: '李四', phone: '13810000116', codeColor: 'green', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "张三", "freq": "每1月检查1次", "name": "有限空间作业检查表", "holiday": "否"}, {"type": "项目安全部", "person": "李四", "freq": "每2周检查1次", "name": "机械设备检查表", "holiday": "否"}] },
  { id: 'proj-place-117', projectId: 'proj_road', projectName: 'XX高速公路扩建段', name: '基坑作业区', type: '基坑作业区', region: '施工区域', status: '启用', owner: '王五', phone: '13810000117', codeColor: 'green', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "张三", "freq": "每1月检查1次", "name": "有限空间作业检查表", "holiday": "否"}] },
  { id: 'proj-place-119', projectId: 'proj_reservoir', projectName: 'XX水库除险加固工程', name: '加工棚', type: '加工棚', region: '施工区域', status: '启用', owner: '李四', phone: '13810000119', codeColor: 'green', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每2周检查1次", "name": "机械设备检查表", "holiday": "否"}] },
  { id: 'proj-place-120', projectId: 'proj_reservoir', projectName: 'XX水库除险加固工程', name: '施工区', type: '施工区', region: '施工区域', status: '启用', owner: '王五', phone: '13810000120', codeColor: 'green', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每2周检查1次", "name": "机械设备检查表", "holiday": "否"}, {"type": "项目安全部", "person": "王五", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}] },
  { id: 'proj-place-121', projectId: 'proj_reservoir', projectName: 'XX水库除险加固工程', name: '办公区', type: '办公区', region: '办公生活区', status: '启用', owner: '赵六', phone: '13810000121', codeColor: 'yellow', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每2周检查1次", "name": "机械设备检查表", "holiday": "否"}] },
  { id: 'proj-place-122', projectId: 'proj_reservoir', projectName: 'XX水库除险加固工程', name: '生活区', type: '生活区', region: '办公生活区', status: '启用', owner: '张三', phone: '13810000122', codeColor: 'green', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每2周检查1次", "name": "机械设备检查表", "holiday": "否"}, {"type": "项目安全部", "person": "王五", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}] },
  { id: 'proj-place-125', projectId: 'proj_mall', projectName: 'XX商业广场装修工程', name: '生活区', type: '生活区', region: '办公生活区', status: '启用', owner: '王五', phone: '13810000125', codeColor: 'green', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}] },
  { id: 'proj-place-126', projectId: 'proj_mall', projectName: 'XX商业广场装修工程', name: '材料堆放区', type: '材料堆放区', region: '办公生活区', status: '启用', owner: '赵六', phone: '13810000126', codeColor: 'yellow', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}, {"type": "项目安全部", "person": "赵六", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}] },
  { id: 'proj-place-128', projectId: 'proj_roadnew', projectName: 'XX市政道路新建工程', name: '配电房', type: '配电房', region: '办公生活区', status: '启用', owner: '赵六', phone: '13810000128', codeColor: 'yellow', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}] },
  { id: 'proj-place-129', projectId: 'proj_roadnew', projectName: 'XX市政道路新建工程', name: '基坑作业区', type: '基坑作业区', region: '施工区域', status: '启用', owner: '张三', phone: '13810000129', codeColor: 'green', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}, {"type": "项目安全部", "person": "张三", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}] },
  { id: 'proj-place-130', projectId: 'proj_roadnew', projectName: 'XX市政道路新建工程', name: '加工棚', type: '加工棚', region: '施工区域', status: '启用', owner: '李四', phone: '13810000130', codeColor: 'red', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}] },
  { id: 'proj-place-133', projectId: 'proj_bridge', projectName: 'XX桥梁加固维修工程', name: '施工区', type: '施工区', region: '施工区域', status: '启用', owner: '张三', phone: '13810000133', codeColor: 'green', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "张三", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}] },
  { id: 'proj-place-134', projectId: 'proj_bridge', projectName: 'XX桥梁加固维修工程', name: '办公区', type: '办公区', region: '办公生活区', status: '启用', owner: '李四', phone: '13810000134', codeColor: 'red', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "张三", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}, {"type": "项目安全部", "person": "李四", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}] },
  { id: 'proj-place-135', projectId: 'proj_bridge', projectName: 'XX桥梁加固维修工程', name: '生活区', type: '生活区', region: '办公生活区', status: '启用', owner: '王五', phone: '13810000135', codeColor: 'green', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "张三", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}] },
  { id: 'proj-place-136', projectId: 'proj_bridge', projectName: 'XX桥梁加固维修工程', name: '材料堆放区', type: '材料堆放区', region: '办公生活区', status: '启用', owner: '赵六', phone: '13810000136', codeColor: 'green', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "张三", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}, {"type": "项目安全部", "person": "李四", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}] },
  { id: 'proj-place-138', projectId: 'proj_community', projectName: 'XX住宅小区建设项目', name: '材料堆放区', type: '材料堆放区', region: '办公生活区', status: '启用', owner: '李四', phone: '13810000138', codeColor: 'red', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}] },
  { id: 'proj-place-139', projectId: 'proj_community', projectName: 'XX住宅小区建设项目', name: '仓库', type: '仓库', region: '办公生活区', status: '启用', owner: '王五', phone: '13810000139', codeColor: 'green', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}, {"type": "项目安全部", "person": "王五", "freq": "每1月检查1次", "name": "有限空间作业检查表", "holiday": "否"}] },
  { id: 'proj-place-142', projectId: 'proj_river', projectName: 'XX河道整治工程', name: '基坑作业区', type: '基坑作业区', region: '施工区域', status: '启用', owner: '王五', phone: '13810000142', codeColor: 'green', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每1月检查1次", "name": "有限空间作业检查表", "holiday": "否"}] },
  { id: 'proj-place-143', projectId: 'proj_river', projectName: 'XX河道整治工程', name: '加工棚', type: '加工棚', region: '施工区域', status: '启用', owner: '赵六', phone: '13810000143', codeColor: 'green', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每1月检查1次", "name": "有限空间作业检查表", "holiday": "否"}, {"type": "项目安全部", "person": "赵六", "freq": "每2周检查1次", "name": "机械设备检查表", "holiday": "否"}] },
  { id: 'proj-place-144', projectId: 'proj_river', projectName: 'XX河道整治工程', name: '施工区', type: '施工区', region: '施工区域', status: '启用', owner: '张三', phone: '13810000144', codeColor: 'yellow', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每1月检查1次", "name": "有限空间作业检查表", "holiday": "否"}] },
  { id: 'proj-place-146', projectId: 'proj_hub', projectName: 'XX交通枢纽配套工程', name: '办公区', type: '办公区', region: '办公生活区', status: '启用', owner: '赵六', phone: '13810000146', codeColor: 'green', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每2周检查1次", "name": "机械设备检查表", "holiday": "否"}] },
  { id: 'proj-place-147', projectId: 'proj_hub', projectName: 'XX交通枢纽配套工程', name: '生活区', type: '生活区', region: '办公生活区', status: '启用', owner: '张三', phone: '13810000147', codeColor: 'yellow', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每2周检查1次", "name": "机械设备检查表", "holiday": "否"}, {"type": "项目安全部", "person": "张三", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}] },
  { id: 'proj-place-148', projectId: 'proj_hub', projectName: 'XX交通枢纽配套工程', name: '材料堆放区', type: '材料堆放区', region: '办公生活区', status: '启用', owner: '李四', phone: '13810000148', codeColor: 'green', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每2周检查1次", "name": "机械设备检查表", "holiday": "否"}] },
  { id: 'proj-place-149', projectId: 'proj_hub', projectName: 'XX交通枢纽配套工程', name: '仓库', type: '仓库', region: '办公生活区', status: '启用', owner: '王五', phone: '13810000149', codeColor: 'red', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每2周检查1次", "name": "机械设备检查表", "holiday": "否"}, {"type": "项目安全部", "person": "张三", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}] },
  { id: 'proj-place-152', projectId: 'proj_school', projectName: 'XX学校改扩建工程', name: '仓库', type: '仓库', region: '办公生活区', status: '启用', owner: '张三', phone: '13810000152', codeColor: 'yellow', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "张三", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}] },
  { id: 'proj-place-153', projectId: 'proj_school', projectName: 'XX学校改扩建工程', name: '配电房', type: '配电房', region: '办公生活区', status: '启用', owner: '李四', phone: '13810000153', codeColor: 'green', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "张三", "freq": "每1周检查1次", "name": "施工安全检查表", "holiday": "否"}, {"type": "项目安全部", "person": "李四", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}] },
  { id: 'proj-place-155', projectId: 'proj_hospital', projectName: 'XX医院新建大楼工程', name: '加工棚', type: '加工棚', region: '施工区域', status: '启用', owner: '李四', phone: '13810000155', codeColor: 'green', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}] },
  { id: 'proj-place-156', projectId: 'proj_hospital', projectName: 'XX医院新建大楼工程', name: '施工区', type: '施工区', region: '施工区域', status: '启用', owner: '王五', phone: '13810000156', codeColor: 'red', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}, {"type": "项目安全部", "person": "王五", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}] },
  { id: 'proj-place-157', projectId: 'proj_hospital', projectName: 'XX医院新建大楼工程', name: '办公区', type: '办公区', region: '办公生活区', status: '启用', owner: '赵六', phone: '13810000157', codeColor: 'green', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "李四", "freq": "每1月检查1次", "name": "临时用电检查表", "holiday": "否"}] },
  { id: 'proj-place-160', projectId: 'proj_shopping', projectName: 'XX购物中心运营项目', name: '生活区', type: '生活区', region: '办公生活区', status: '启用', owner: '王五', phone: '13810000160', codeColor: 'red', reviewers: [{ name: '赵六' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}] },
  { id: 'proj-place-161', projectId: 'proj_shopping', projectName: 'XX购物中心运营项目', name: '材料堆放区', type: '材料堆放区', region: '办公生活区', status: '启用', owner: '赵六', phone: '13810000161', codeColor: 'green', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}, {"type": "项目安全部", "person": "赵六", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}] },
  { id: 'proj-place-162', projectId: 'proj_shopping', projectName: 'XX购物中心运营项目', name: '仓库', type: '仓库', region: '办公生活区', status: '启用', owner: '张三', phone: '13810000162', codeColor: 'green', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}] },
  { id: 'proj-place-163', projectId: 'proj_shopping', projectName: 'XX购物中心运营项目', name: '配电房', type: '配电房', region: '办公生活区', status: '启用', owner: '李四', phone: '13810000163', codeColor: 'yellow', reviewers: [{ name: '王五' }], scans: [{"type": "项目安全部", "person": "王五", "freq": "每2周检查1次", "name": "消防安全检查表", "holiday": "否"}, {"type": "项目安全部", "person": "赵六", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}] },
  { id: 'proj-place-165', projectId: 'proj_park', projectName: 'XX工业园区运营项目', name: '配电房', type: '配电房', region: '办公生活区', status: '启用', owner: '赵六', phone: '13810000165', codeColor: 'green', reviewers: [{ name: '张三' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}] },
  { id: 'proj-place-166', projectId: 'proj_park', projectName: 'XX工业园区运营项目', name: '基坑作业区', type: '基坑作业区', region: '施工区域', status: '启用', owner: '张三', phone: '13810000166', codeColor: 'green', reviewers: [{ name: '李四' }], scans: [{"type": "项目安全部", "person": "赵六", "freq": "每1周检查1次", "name": "高处作业检查表", "holiday": "否"}, {"type": "项目安全部", "person": "张三", "freq": "每1月检查1次", "name": "有限空间作业检查表", "holiday": "否"}] },
];

var UNIFIED_PROJECT_HAZARDS = [
  { id: 'proj-hazard-1', projectId: 'proj_nsii', projectName: '南山科技园二期建设项目', name: '塔吊作业区', type: '起重吊装', region: '施工区域', status: '启用', owner: '王五', phone: '13700137000', codeColor: 'green', reviewers: [{ name: '赵六' }] },
  { id: 'proj-hazard-2', projectId: 'proj_nsii', projectName: '南山科技园二期建设项目', name: '项目整体危险源', type: '其他', region: 'project:南山科技园二期建设项目', status: '启用', owner: '张三', phone: '13800138000', codeColor: 'green', reviewers: [{ name: '李四' }, { name: '王五' }]  },

  { id: 'proj-hazard-104', projectId: 'proj_nsi', projectName: '南山科技园一期改造项目', name: '临时用电重点区域', type: '临时用电', region: '施工区域', status: '启用', owner: '李四', phone: '13720000104', codeColor: 'yellow', reviewers: [{ name: '李四' }] },
  { id: 'proj-hazard-105', projectId: 'proj_nsi', projectName: '南山科技园一期改造项目', name: '基坑边坡重点区域', type: '基坑边坡', region: '施工区域', status: '启用', owner: '王五', phone: '13720000105', codeColor: 'green', reviewers: [{ name: '王五' }] },
  { id: 'proj-hazard-110', projectId: 'proj_xxbuilding', projectName: 'XX大厦建设工程', name: '基坑边坡重点区域', type: '基坑边坡', region: '施工区域', status: '启用', owner: '王五', phone: '13720000110', codeColor: 'green', reviewers: [{ name: '王五' }] },
  { id: 'proj-hazard-113', projectId: 'proj_metro', projectName: 'XX地铁站改造工程', name: '高处作业重点区域', type: '高处作业', region: '施工区域', status: '启用', owner: '赵六', phone: '13720000113', codeColor: 'red', reviewers: [{ name: '赵六' }] },
  { id: 'proj-hazard-114', projectId: 'proj_metro', projectName: 'XX地铁站改造工程', name: '有限空间重点区域', type: '有限空间', region: '施工区域', status: '启用', owner: '张三', phone: '13720000114', codeColor: 'green', reviewers: [{ name: '张三' }] },
  { id: 'proj-hazard-118', projectId: 'proj_road', projectName: 'XX高速公路扩建段', name: '有限空间重点区域', type: '有限空间', region: '施工区域', status: '启用', owner: '张三', phone: '13720000118', codeColor: 'green', reviewers: [{ name: '张三' }] },
  { id: 'proj-hazard-123', projectId: 'proj_reservoir', projectName: 'XX水库除险加固工程', name: '机械设备重点区域', type: '机械设备', region: '施工区域', status: '启用', owner: '李四', phone: '13720000123', codeColor: 'green', reviewers: [{ name: '李四' }] },
  { id: 'proj-hazard-124', projectId: 'proj_reservoir', projectName: 'XX水库除险加固工程', name: '消防重点部位重点区域', type: '消防重点部位', region: '施工区域', status: '启用', owner: '王五', phone: '13720000124', codeColor: 'yellow', reviewers: [{ name: '王五' }] },
  { id: 'proj-hazard-127', projectId: 'proj_mall', projectName: 'XX商业广场装修工程', name: '消防重点部位重点区域', type: '消防重点部位', region: '施工区域', status: '启用', owner: '王五', phone: '13720000127', codeColor: 'yellow', reviewers: [{ name: '王五' }] },
  { id: 'proj-hazard-131', projectId: 'proj_roadnew', projectName: 'XX市政道路新建工程', name: '起重吊装重点区域', type: '起重吊装', region: '施工区域', status: '启用', owner: '赵六', phone: '13720000131', codeColor: 'green', reviewers: [{ name: '赵六' }] },
  { id: 'proj-hazard-132', projectId: 'proj_roadnew', projectName: 'XX市政道路新建工程', name: '临时用电重点区域', type: '临时用电', region: '施工区域', status: '启用', owner: '张三', phone: '13720000132', codeColor: 'red', reviewers: [{ name: '张三' }] },
  { id: 'proj-hazard-137', projectId: 'proj_bridge', projectName: 'XX桥梁加固维修工程', name: '临时用电重点区域', type: '临时用电', region: '施工区域', status: '启用', owner: '张三', phone: '13720000137', codeColor: 'red', reviewers: [{ name: '张三' }] },
  { id: 'proj-hazard-140', projectId: 'proj_community', projectName: 'XX住宅小区建设项目', name: '基坑边坡重点区域', type: '基坑边坡', region: '施工区域', status: '启用', owner: '李四', phone: '13720000140', codeColor: 'green', reviewers: [{ name: '李四' }] },
  { id: 'proj-hazard-141', projectId: 'proj_community', projectName: 'XX住宅小区建设项目', name: '高处作业重点区域', type: '高处作业', region: '施工区域', status: '启用', owner: '王五', phone: '13720000141', codeColor: 'green', reviewers: [{ name: '王五' }] },
  { id: 'proj-hazard-145', projectId: 'proj_river', projectName: 'XX河道整治工程', name: '高处作业重点区域', type: '高处作业', region: '施工区域', status: '启用', owner: '王五', phone: '13720000145', codeColor: 'green', reviewers: [{ name: '王五' }] },
  { id: 'proj-hazard-150', projectId: 'proj_hub', projectName: 'XX交通枢纽配套工程', name: '有限空间重点区域', type: '有限空间', region: '施工区域', status: '启用', owner: '赵六', phone: '13720000150', codeColor: 'yellow', reviewers: [{ name: '赵六' }] },
  { id: 'proj-hazard-151', projectId: 'proj_hub', projectName: 'XX交通枢纽配套工程', name: '机械设备重点区域', type: '机械设备', region: '施工区域', status: '启用', owner: '张三', phone: '13720000151', codeColor: 'green', reviewers: [{ name: '张三' }] },
  { id: 'proj-hazard-154', projectId: 'proj_school', projectName: 'XX学校改扩建工程', name: '机械设备重点区域', type: '机械设备', region: '施工区域', status: '启用', owner: '张三', phone: '13720000154', codeColor: 'green', reviewers: [{ name: '张三' }] },
  { id: 'proj-hazard-158', projectId: 'proj_hospital', projectName: 'XX医院新建大楼工程', name: '消防重点部位重点区域', type: '消防重点部位', region: '施工区域', status: '启用', owner: '李四', phone: '13720000158', codeColor: 'red', reviewers: [{ name: '李四' }] },
  { id: 'proj-hazard-159', projectId: 'proj_hospital', projectName: 'XX医院新建大楼工程', name: '起重吊装重点区域', type: '起重吊装', region: '施工区域', status: '启用', owner: '王五', phone: '13720000159', codeColor: 'green', reviewers: [{ name: '王五' }] },
  { id: 'proj-hazard-164', projectId: 'proj_shopping', projectName: 'XX购物中心运营项目', name: '起重吊装重点区域', type: '起重吊装', region: '施工区域', status: '启用', owner: '王五', phone: '13720000164', codeColor: 'green', reviewers: [{ name: '王五' }] },
  { id: 'proj-hazard-167', projectId: 'proj_park', projectName: 'XX工业园区运营项目', name: '临时用电重点区域', type: '临时用电', region: '施工区域', status: '启用', owner: '赵六', phone: '13720000167', codeColor: 'green', reviewers: [{ name: '赵六' }] },
  { id: 'proj-hazard-168', projectId: 'proj_park', projectName: 'XX工业园区运营项目', name: '基坑边坡重点区域', type: '基坑边坡', region: '施工区域', status: '启用', owner: '张三', phone: '13720000168', codeColor: 'yellow', reviewers: [{ name: '张三' }] },
];

/* ==========================================================================
 * 统一访问入口
 * ========================================================================*/

/**
 * 获取统一企业主体。
 * 返回浅拷贝，避免消费方误改本源（不可变原则）。
 * @returns {object} UNIFIED_ENTERPRISE 的浅拷贝
 */
function getUnifiedEnterprise() {
  return Object.assign({}, UNIFIED_ENTERPRISE);
}

/**
 * 获取统一项目主体。
 * parties 数组做一层拷贝，避免消费方误改本源。
 * @returns {object} UNIFIED_PROJECT 的拷贝
 */
function getUnifiedProject() {
  var copy = Object.assign({}, UNIFIED_PROJECT);
  copy.parties = UNIFIED_PROJECT.parties.map(function (p) {
    return Object.assign({}, p);
  });
  return copy;
}

/**
 * 基础模式场所列表（核心字段）。
 * @returns {Array<object>} UNIFIED_PLACES 深拷贝
 */
function getUnifiedPlaces() {
  return UNIFIED_PLACES.map(function (p) {
    return Object.assign({}, p, { images: (p.images || []).slice() });
  });
}

/**
 * 基础模式危险源列表（核心字段）。
 * @returns {Array<object>} UNIFIED_HAZARDS 深拷贝
 */
function getUnifiedHazards() {
  return UNIFIED_HAZARDS.map(function (h) {
    return Object.assign({}, h, { images: (h.images || []).slice() });
  });
}

/**
 * 基础模式场所 → 字典（key 为 id）。供企业端 hazard-list.html PLACE_DETAIL 用。
 * @returns {object} { 'place-1': {...}, ... }
 */
function getUnifiedPlaceDict() {
  var dict = {};
  getUnifiedPlaces().forEach(function (p) {
    dict[p.id] = p;
  });
  return dict;
}

/**
 * 基础模式危险源 → 字典（key 为 id）。供企业端 hazard-list.html HAZARD_DETAIL 用。
 * @returns {object} { 'hazard-1': {...}, ... }
 */
function getUnifiedHazardDict() {
  var dict = {};
  getUnifiedHazards().forEach(function (h) {
    dict[h.id] = h;
  });
  return dict;
}

/**
 * 按 gridId 转换为指定端的展示格式。
 * 各端 gridId 分隔符不一致：共享源下划线「440305006_麻岭社区」、
 * 超管端内联斜杠「南山区/粤海街道/麻岭社区」。消费方按需调用。
 * @param {'shared'|'super'} format 目标格式
 * @returns {string} 转换后的 gridId
 */
function getEnterpriseGridId(format) {
  if (format === 'super') {
    return '南山区/粤海街道/麻岭社区';
  }
  return UNIFIED_ENTERPRISE.gridId;
}

/**
 * 项目模式场所列表（核心字段，5 个）。
 * @returns {Array<object>} UNIFIED_PROJECT_PLACES 深拷贝
 */
function getUnifiedProjectPlaces() {
  return UNIFIED_PROJECT_PLACES.map(function (p) {
    return Object.assign({}, p, { reviewers: (p.reviewers || []).map(function (r) { return Object.assign({}, r); }) });
  });
}

/**
 * 项目模式危险源列表（核心字段，2 个）。
 * @returns {Array<object>} UNIFIED_PROJECT_HAZARDS 深拷贝
 */
function getUnifiedProjectHazards() {
  return UNIFIED_PROJECT_HAZARDS.map(function (h) {
    return Object.assign({}, h, { reviewers: (h.reviewers || []).map(function (r) { return Object.assign({}, r); }) });
  });
}

/* ==========================================================================
 * 第四层 · 人员/组织
 * ========================================================================*/

/**
 * 人员列表（4人）。核心字段：name/account/role/position/dept/phone/safetyCode/codeColor/status/isLeader
 * 与场所/危险源 owner 字段建立关联。
 */
var UNIFIED_USERS = [
  {
    id: 'user-1',
    name: '李锂',
    account: 'lilithium',
    role: '总经理',
    position: '主要负责人',
    dept: '管理层',
    deptId: 'dept-0',
    phone: '139****0000',
    safetyCode: 'UC202401001',
    codeColor: 'green',
    status: '启用',
    isLeader: true
  },
  {
    id: 'user-2',
    name: '李四',
    account: 'lisi',
    role: '技术经理',
    position: '技术负责人',
    dept: '技术质量部',
    deptId: 'dept-1',
    phone: '139****9001',
    safetyCode: 'UC202401002',
    codeColor: 'green',
    status: '启用',
    responsiblePlaces: ['place-2', 'place-4'],
    responsibleHazards: ['hazard-2']
  },
  {
    id: 'user-3',
    name: '王五',
    account: 'wangwu',
    role: '安全主管',
    position: '安全负责人',
    dept: '安全生产部',
    deptId: 'dept-2',
    phone: '139****9002',
    safetyCode: 'UC202401003',
    codeColor: 'yellow',
    status: '启用',
    responsiblePlaces: ['place-1', 'place-3', 'place-5'],
    responsibleHazards: ['hazard-1']
  },
  {
    id: 'user-4',
    name: '赵六',
    account: 'zhaoliu',
    role: '工程师',
    position: '技术员',
    dept: '工程技术组',
    deptId: 'dept-1-1',
    phone: '139****9003',
    safetyCode: 'UC202401004',
    codeColor: 'red',
    status: '启用',
    responsiblePlaces: [],
    responsibleHazards: []
  }
];

/**
 * 组织架构树。与 enterprise-org.js DEFAULT_ORG 一致。
 * 根节点为企业，二级为部门（unit），三级为科室（dept）。
 */
var UNIFIED_ORG = [
  {
    id: 'root',
    name: '深圳市天道医药有限公司',
    type: 'company',
    parent_id: null,
    status: 1,
    sort_order: 0,
    expanded: true,
    children: [
      {
        id: 'unit-1',
        name: '安全生产部',
        type: 'unit',
        parent_id: 'root',
        status: 1,
        sort_order: 1,
        expanded: false,
        children: [
          {
            id: 'dept-1',
            name: '安全管理一组',
            type: 'dept',
            parent_id: 'unit-1',
            status: 1,
            sort_order: 1,
            expanded: false,
            children: [
              {
                id: 'dept-1-1',
                name: '安全巡查小组',
                type: 'dept',
                parent_id: 'dept-1',
                status: 1,
                sort_order: 1,
                expanded: false,
                children: [
                  {
                    id: 'dept-1-1-1',
                    name: '日间巡查组',
                    type: 'dept',
                    parent_id: 'dept-1-1',
                    status: 1,
                    sort_order: 1,
                    expanded: false,
                    children: []
                  }
                ]
              },
              {
                id: 'dept-1-2',
                name: '隐患整改小组',
                type: 'dept',
                parent_id: 'dept-1',
                status: 1,
                sort_order: 2,
                expanded: false,
                children: []
              }
            ]
          },
          {
            id: 'dept-2',
            name: '安全管理二组',
            type: 'dept',
            parent_id: 'unit-1',
            status: 1,
            sort_order: 2,
            expanded: false,
            children: []
          }
        ]
      },
      {
        id: 'unit-2',
        name: '技术质量部',
        type: 'unit',
        parent_id: 'root',
        status: 1,
        sort_order: 2,
        expanded: false,
        children: [
          {
            id: 'dept-3',
            name: '工程技术组',
            type: 'dept',
            parent_id: 'unit-2',
            status: 1,
            sort_order: 1,
            expanded: false,
            children: []
          },
          {
            id: 'dept-4',
            name: '质量检测组',
            type: 'dept',
            parent_id: 'unit-2',
            status: 2,
            sort_order: 2,
            expanded: false,
            children: []
          }
        ]
      },
      {
        id: 'dept-5',
        name: '综合管理部',
        type: 'dept',
        parent_id: 'root',
        status: 1,
        sort_order: 3,
        expanded: false,
        children: [
          {
            id: 'dept-5-1',
            name: '行政管理组',
            type: 'dept',
            parent_id: 'dept-5',
            status: 1,
            sort_order: 1,
            expanded: false,
            children: []
          },
          {
            id: 'dept-5-2',
            name: '后勤保障组',
            type: 'dept',
            parent_id: 'dept-5',
            status: 2,
            sort_order: 2,
            expanded: false,
            children: []
          }
        ]
      },
      {
        id: 'dept-6',
        name: '财务部',
        type: 'dept',
        parent_id: 'root',
        status: 1,
        sort_order: 4,
        expanded: false,
        children: []
      }
    ]
  }
];

/**
 * 人员列表（深拷贝）。消费端不应修改。
 * @returns {Array<object>} UNIFIED_USERS 深拷贝
 */
function getUnifiedUsers() {
  return UNIFIED_USERS.map(function (u) {
    return Object.assign({}, u, {
      responsiblePlaces: (u.responsiblePlaces || []).slice(),
      responsibleHazards: (u.responsibleHazards || []).slice()
    });
  });
}

/**
 * 人员 → 字典（key 为 name）。便于按姓名快速查询（owner 字段）。
 * @returns {object} { '李锂': {...}, '李四': {...}, ... }
 */
function getUnifiedUserDict() {
  var dict = {};
  getUnifiedUsers().forEach(function (u) {
    dict[u.name] = u;
  });
  return dict;
}

/**
 * 组织架构树（深拷贝）。消费端可修改（会保存到 localStorage）。
 * @returns {Array<object>} UNIFIED_ORG 深拷贝
 */
function getUnifiedOrg() {
  return JSON.parse(JSON.stringify(UNIFIED_ORG));
}

/* ==========================================================================
 * 第五层 · 检查/隐患记录（基础模式）
 *
 * 字段口径与企业端 check-records.html / hazard-reform.html 保持一致，
 * 供企业端基础模式列表页直接读取，消除本地内联数据漂移。
 *
 * 范围说明：
 *   - 只入【基础模式】数据（11条检查 + 10条隐患）
 *   - 项目模式数据保留在各端本地（projectRecords/projectHazards，独立场景）
 *   - 政府端保持独立（看全区企业，非天道医药专属场景）
 *   - 移动端推迟改造（表单页/详情页，改造复杂度高收益低）
 * ========================================================================*/

/**
 * 检查记录（基础模式，11 条）。
 * 字段：id/objectId/objectType/objectName/formName/checkType/checker/time/hazardTotal/hazardFixed
 */
var UNIFIED_CHECK_RECORDS = [
  { id: 'r1', objectId: 'enterprise', objectType: 'enterprise', objectName: '', formName: '企业综合安全检查表', checkType: '企业自查', checker: '王五', time: '2026-10-28 09:20:00', hazardTotal: 0, hazardFixed: 0 },
  { id: 'r2', objectId: 'enterprise', objectType: 'enterprise', objectName: '', formName: '企业综合安全检查表（含消防、用电、危化品暂存）', checkType: '政府巡查', checker: '李四', time: '2026-10-08 14:10:00', hazardTotal: 2, hazardFixed: 1 },
  { id: 'r3', objectId: 'enterprise', objectType: 'enterprise', objectName: '', formName: '生产车间安全巡查表', checkType: '政府巡查', checker: 'caos', time: '2026-10-13 10:00:00', hazardTotal: 0, hazardFixed: 0 },
  { id: 'r4', objectId: 'enterprise', objectType: 'enterprise', objectName: '', formName: '生产车间安全巡查表', checkType: '政府巡查', checker: 'caos', time: '2026-09-22 09:30:00', hazardTotal: 0, hazardFixed: 0 },
  { id: 'r5', objectId: 'place-1', objectType: 'place', objectName: '1号生产车间', formName: '生产车间安全巡查表', checkType: '企业自查', checker: '王五', time: '2026-10-20 16:00:00', hazardTotal: 2, hazardFixed: 1 },
  { id: 'r6', objectId: 'hazard-1', objectType: 'hazard', objectName: '电动车充电区', formName: '充电区安全检查表', checkType: '企业自查', checker: '李四', time: '2026-10-18 11:00:00', hazardTotal: 1, hazardFixed: 0 },
  { id: 'r7', objectId: 'place-3', objectType: 'place', objectName: '材料仓库', formName: '仓库专项检查表', checkType: '企业自查', checker: '王五', time: '2026-10-11 15:20:00', hazardTotal: 3, hazardFixed: 3 },
  { id: 'r8', objectId: 'enterprise', objectType: 'enterprise', objectName: '', formName: '危化品存储检查表', checkType: '政府巡查', checker: '李四', time: '2026-10-06 09:40:00', hazardTotal: 1, hazardFixed: 0 },
  { id: 'r9', objectId: 'place-5', objectType: 'place', objectName: '配电室', formName: '配电室日常巡查表', checkType: '企业自查', checker: '王五', time: '2026-09-30 08:50:00', hazardTotal: 0, hazardFixed: 0 },
  { id: 'r10', objectId: 'place-2', objectType: 'place', objectName: '2号生产车间', formName: '2号车间安全巡查表', checkType: '企业自查', checker: '李四', time: '2026-10-15 13:10:00', hazardTotal: 0, hazardFixed: 0 },
  { id: 'r11', objectId: 'place-4', objectType: 'place', objectName: '办公楼', formName: '办公楼消防检查表', checkType: '企业自查', checker: '王五', time: '2026-10-02 10:30:00', hazardTotal: 1, hazardFixed: 1 }
];

/**
 * 隐患记录（基础模式，10 条）。
 * 字段：id/objectId/objectName/desc/hazardType/level/method/person/status/overdue/foundAt/deadline/source
 *       + 可选整改/复核字段（reviewRejected/reformTime/reformDesc/reviewer/reviewTime/reviewResult）
 */
var UNIFIED_HAZARD_RECORDS = [
  { id: 'h1', subcatId: 'CHEM_002', objectId: 'enterprise', objectName: '', desc: '厂区消防通道堆放杂物，影响疏散', hazardType: '现场环境', level: '一般隐患', method: '立即整改', person: '李四', status: '待整改', overdue: false, foundAt: '2026-10-28', deadline: '2026-11-05', source: '日常自查', reviewRejected: true, reformTime: '2026-10-29 14:24:32', reformDesc: '通道杂物已初步清理，但灭火器点位未恢复', reviewer: '王五', reviewTime: '2026-10-29 16:25:16', reviewResult: '现场仍有部分堆放物，灭火器被遮挡，退回重新整改' },
  { id: 'h2', subcatId: 'CHEM_002', objectId: 'place-1', objectName: '1号生产车间', desc: '车间配电箱缺少绝缘胶垫', hazardType: '设备设施', level: '一般隐患', method: '限期整改', person: '王五', status: '整改中', overdue: false, foundAt: '2026-10-20', deadline: '2026-11-10', source: '日常自查' },
  { id: 'h3', subcatId: 'CHEM_002', objectId: 'hazard-1', objectName: '电动车充电区', desc: '充电区灭火器压力不足', hazardType: '设备设施', level: '一般隐患', method: '立即整改', person: '李四', status: '待验收', overdue: false, foundAt: '2026-10-18', deadline: '2026-10-30', source: '日常自查' },
  { id: 'h4', subcatId: 'CHEM_002', objectId: 'place-3', objectName: '材料仓库', desc: '危化品标识脱落', hazardType: '现场环境', level: '重大事故隐患', method: '立即整改', person: '王五', status: '已完成', overdue: false, foundAt: '2026-10-11', deadline: '2026-10-20', source: '政府巡查' },
  { id: 'h5', subcatId: 'CHEM_002', objectId: 'place-5', objectName: '配电室', desc: '应急照明灯不亮', hazardType: '设备设施', level: '一般隐患', method: '限期整改', person: '王五', status: '已逾期', overdue: true, foundAt: '2026-09-20', deadline: '2026-10-05', source: '专项检查' },
  { id: 'h6', subcatId: 'CHEM_002', objectId: 'place-2', objectName: '2号生产车间', desc: '作业人员未佩戴防护眼镜', hazardType: '人员行为', level: '一般隐患', method: '立即整改', person: '李四', status: '已完成', overdue: false, foundAt: '2026-10-15', deadline: '2026-10-18', source: '日常自查' },
  { id: 'h7', subcatId: 'CHEM_002', objectId: 'place-4', objectName: '办公楼', desc: '疏散指示灯方向错误', hazardType: '现场环境', level: '一般隐患', method: '限期整改', person: '王五', status: '待整改', overdue: false, foundAt: '2026-10-25', deadline: '2026-11-08', source: '日常自查' },
  { id: 'h8', subcatId: 'CHEM_002', objectId: 'hazard-2', objectName: '危化品存储柜', desc: '柜门密封条老化', hazardType: '设备设施', level: '重大事故隐患', method: '立即整改', person: '赵六', status: '整改中', overdue: false, foundAt: '2026-10-22', deadline: '2026-11-01', source: '政府巡查' },
  { id: 'h10', subcatId: 'CHEM_002', objectId: 'place-1', objectName: '1号生产车间', desc: '气瓶未固定', hazardType: '设备设施', level: '重大事故隐患', method: '立即整改', person: '王五', status: '已完成', overdue: false, foundAt: '2026-09-28', deadline: '2026-10-05', source: '专项检查' },
  { id: 'h11', subcatId: 'CHEM_002', objectId: 'enterprise', objectName: '', desc: '厂区大门应急通道被车辆占用', hazardType: '现场环境', level: '一般隐患', method: '限期整改', person: '李四', status: '已逾期', overdue: true, foundAt: '2026-09-15', deadline: '2026-09-30', source: '政府巡查' }
];

/**
 * 检查记录列表（基础模式，深拷贝）。企业端 check-records.html 使用。
 * @returns {Array<object>} UNIFIED_CHECK_RECORDS 深拷贝
 */
function getUnifiedCheckRecords() {
  return JSON.parse(JSON.stringify(UNIFIED_CHECK_RECORDS));
}

/**
 * 隐患记录列表（基础模式，深拷贝）。企业端 hazard-reform.html 使用。
 * @returns {Array<object>} UNIFIED_HAZARD_RECORDS 深拷贝
 */
/* 项目/场所线隐患记录池（2026-12-20 领域小类过滤拍板-A：每条挂 subcatId，政府看板④/隐患下钻页按当前领域小类过滤；
   企业端全量消费方（hazard-reform 等）不消费本池，口径零影响。objectName=各模式主体对象（排名行主体挂载匹配）；
   无对象领域小类（COMM_005 文明施工无项目档案 / OTH_001/OTH_002 危险边坡无场所）自然 0 条不虚构 */
var UNIFIED_DOMAIN_HAZARD_RECORDS = [
  /* CONS_001 房屋建设工程（主体=南山科技园二期建设项目） */
  { id: 'dh-d1-1', subcatId: 'CONS_001', objectId: 'proj-nsii', objectName: '南山科技园二期建设项目', desc: '3号楼外架作业人员安全带挂点缺失', hazardType: '高处作业', level: '一般隐患', method: '限期整改', person: '王五', status: '已完成', overdue: false, foundAt: '2026-11-05', deadline: '2026-11-20', source: '政府巡查' },
  { id: 'dh-d1-2', subcatId: 'CONS_001', objectId: 'proj-nsii', objectName: '南山科技园二期建设项目', desc: '施工层临电箱未上锁管理', hazardType: '临时用电', level: '一般隐患', method: '立即整改', person: '李四', status: '整改中', overdue: false, foundAt: '2026-11-18', deadline: '2026-12-02', source: '日常自查' },
  { id: 'dh-d1-3', subcatId: 'CONS_001', objectId: 'proj-nsii', objectName: '南山科技园二期建设项目', desc: '基坑东侧支护变形超预警值', hazardType: '基坑边坡', level: '重大事故隐患', method: '立即整改', person: '王五', status: '整改中', overdue: false, foundAt: '2026-11-25', deadline: '2026-12-15', source: '专项检查' },
  { id: 'dh-d1-4', subcatId: 'CONS_001', objectId: 'proj-nsii', objectName: '南山科技园二期建设项目', desc: '附着式升降脚手架防坠装置失效', hazardType: '脚手架工程', level: '一般隐患', method: '立即整改', person: '李四', status: '已完成', overdue: false, foundAt: '2026-12-02', deadline: '2026-12-10', source: '日常自查' },
  { id: 'dh-d1-5', subcatId: 'CONS_001', objectId: 'proj-nsii', objectName: '南山科技园二期建设项目', desc: '楼层消防立管未随施工同步', hazardType: '消防设施', level: '一般隐患', method: '限期整改', person: '赵六', status: '待整改', overdue: false, foundAt: '2026-12-08', deadline: '2026-12-25', source: '政府巡查' },
  { id: 'dh-d1-6', subcatId: 'CONS_001', objectId: 'proj-nsii', objectName: '南山科技园二期建设项目', desc: '塔吊吊装区域警戒隔离不足', hazardType: '起重吊装', level: '重大事故隐患', method: '立即整改', person: '王五', status: '待整改', overdue: false, foundAt: '2026-12-12', deadline: '2026-12-20', source: '政府巡查' },
  /* CONS_002 市政工程（主体=XX地铁站改造工程） */
  { id: 'dh-d2-1', subcatId: 'CONS_002', objectId: 'proj-metro', objectName: 'XX地铁站改造工程', desc: '临时用电线路私拉乱接', hazardType: '临时用电', level: '一般隐患', method: '立即整改', person: '李四', status: '已完成', overdue: false, foundAt: '2026-11-10', deadline: '2026-11-18', source: '日常自查' },
  { id: 'dh-d2-2', subcatId: 'CONS_002', objectId: 'proj-metro', objectName: 'XX地铁站改造工程', desc: '有限空间作业未执行审批', hazardType: '有限空间', level: '重大事故隐患', method: '立即整改', person: '王五', status: '整改中', overdue: false, foundAt: '2026-11-28', deadline: '2026-12-12', source: '专项检查' },
  { id: 'dh-d2-3', subcatId: 'CONS_002', objectId: 'proj-metro', objectName: 'XX地铁站改造工程', desc: '洞口防护栏杆缺失', hazardType: '现场环境', level: '一般隐患', method: '立即整改', person: '赵六', status: '待验收', overdue: false, foundAt: '2026-12-05', deadline: '2026-12-12', source: '政府巡查' },
  /* CONS_003 公路工程（主体=XX高速公路扩建段） */
  { id: 'dh-d3-1', subcatId: 'CONS_003', objectId: 'proj-road', objectName: 'XX高速公路扩建段', desc: '摊铺设备倒车雷达失效', hazardType: '机械设备', level: '一般隐患', method: '限期整改', person: '李四', status: '已完成', overdue: false, foundAt: '2026-11-12', deadline: '2026-11-22', source: '日常自查' },
  { id: 'dh-d3-2', subcatId: 'CONS_003', objectId: 'proj-road', objectName: 'XX高速公路扩建段', desc: '交通导改段锥桶间距超标', hazardType: '交通导改', level: '一般隐患', method: '立即整改', person: '王五', status: '整改中', overdue: false, foundAt: '2026-11-30', deadline: '2026-12-08', source: '政府巡查' },
  { id: 'dh-d3-3', subcatId: 'CONS_003', objectId: 'proj-road', objectName: 'XX高速公路扩建段', desc: '跨线桥作业临边防护缺失', hazardType: '高处作业', level: '重大事故隐患', method: '立即整改', person: '赵六', status: '待整改', overdue: false, foundAt: '2026-12-10', deadline: '2026-12-18', source: '专项检查' },
  /* CONS_004 水务工程（主体=XX水库除险加固工程） */
  { id: 'dh-d4-1', subcatId: 'CONS_004', objectId: 'proj-reservoir', objectName: 'XX水库除险加固工程', desc: '水泵电缆绝缘破损', hazardType: '临时用电', level: '一般隐患', method: '立即整改', person: '李四', status: '已完成', overdue: false, foundAt: '2026-11-15', deadline: '2026-11-25', source: '日常自查' },
  { id: 'dh-d4-2', subcatId: 'CONS_004', objectId: 'proj-reservoir', objectName: 'XX水库除险加固工程', desc: '坝坡开挖放坡系数不足', hazardType: '基坑边坡', level: '一般隐患', method: '限期整改', person: '王五', status: '待整改', overdue: false, foundAt: '2026-12-01', deadline: '2026-12-16', source: '政府巡查' },
  { id: 'dh-d4-3', subcatId: 'CONS_004', objectId: 'proj-reservoir', objectName: 'XX水库除险加固工程', desc: '汛期导流围堰渗漏', hazardType: '汛期防范', level: '重大事故隐患', method: '立即整改', person: '赵六', status: '整改中', overdue: false, foundAt: '2026-12-09', deadline: '2026-12-19', source: '专项检查' },
  /* COMM_001 电动自行车充电场所（主体=领域首场所，场所档案生成名） */
  { id: 'dh-c1-1', subcatId: 'COMM_001', objectId: 'kp-c1-1', objectName: '电动自行车充电场所·南山1号', desc: '充电桩散热风扇停转', hazardType: '充电设施', level: '一般隐患', method: '限期整改', person: '李四', status: '已完成', overdue: false, foundAt: '2026-11-08', deadline: '2026-11-18', source: '日常自查' },
  { id: 'dh-c1-2', subcatId: 'COMM_001', objectId: 'kp-c1-2', objectName: '电动自行车充电场所·南山1号', desc: '充电区线缆绝缘层老化开裂', hazardType: '电气线路', level: '一般隐患', method: '限期整改', person: '王五', status: '整改中', overdue: false, foundAt: '2026-11-20', deadline: '2026-12-05', source: '政府巡查' },
  { id: 'dh-c1-3', subcatId: 'COMM_001', objectId: 'kp-c1-3', objectName: '电动自行车充电场所·南山1号', desc: '灭火器压力不足待换充', hazardType: '消防器材', level: '一般隐患', method: '立即整改', person: '李四', status: '已完成', overdue: false, foundAt: '2026-12-03', deadline: '2026-12-08', source: '日常自查' },
  { id: 'dh-c1-4', subcatId: 'COMM_001', objectId: 'kp-c1-4', objectName: '电动自行车充电场所·南山1号', desc: '充电区疏散通道被车辆占用', hazardType: '占用通道', level: '重大事故隐患', method: '立即整改', person: '赵六', status: '待整改', overdue: false, foundAt: '2026-12-11', deadline: '2026-12-18', source: '政府巡查' },
  { id: 'dh-c1-5', subcatId: 'COMM_001', objectId: 'kp-c1-5', objectName: '电动自行车充电场所·南山1号', desc: '飞线充电未整改回潮', hazardType: '充电设施', level: '一般隐患', method: '限期整改', person: '王五', status: '已逾期', overdue: true, foundAt: '2026-10-20', deadline: '2026-11-05', source: '日常自查' },
  /* COMM_004 超高层建筑（主体=领域首场所） */
  { id: 'dh-c4-1', subcatId: 'COMM_004', objectId: 'kp-c4-1', objectName: '超高层建筑·南山1号', desc: '避难层堆放杂物', hazardType: '消防设施', level: '一般隐患', method: '立即整改', person: '李四', status: '已完成', overdue: false, foundAt: '2026-11-14', deadline: '2026-11-22', source: '日常自查' },
  { id: 'dh-c4-2', subcatId: 'COMM_004', objectId: 'kp-c4-2', objectName: '超高层建筑·南山1号', desc: '电缆井封堵不严', hazardType: '电气线路', level: '一般隐患', method: '限期整改', person: '王五', status: '待整改', overdue: false, foundAt: '2026-12-04', deadline: '2026-12-18', source: '政府巡查' },
  { id: 'dh-c4-3', subcatId: 'COMM_004', objectId: 'kp-c4-3', objectName: '超高层建筑·南山1号', desc: '幕墙玻璃连接件锈蚀', hazardType: '幕墙检查', level: '重大事故隐患', method: '限期整改', person: '赵六', status: '整改中', overdue: false, foundAt: '2026-12-13', deadline: '2026-12-28', source: '专项检查' }
];

function getUnifiedHazardRecords() {
  return JSON.parse(JSON.stringify(UNIFIED_HAZARD_RECORDS));
}

/**
 * 领域小类隐患记录（政府看板④/隐患下钻页专用，2026-12-20 拍板-A）：
 * 企业线（UNIFIED_HAZARD_RECORDS，subcatId 缺省 CHEM_002 兼容旧记录）∪ 项目/场所线（UNIFIED_DOMAIN_HAZARD_RECORDS）
 * 按 subcatId 过滤——切领域小类数字不同。全量消费方（企业端等）不使用本函数，口径零影响。
 * @param {string} subcatId 领域小类 id
 * @returns {Array<object>} 该小类隐患记录深拷贝
 */
function getUnifiedHazardRecordsBySubcat(subcatId) {
  var sid = subcatId || '';
  var basic = UNIFIED_HAZARD_RECORDS.filter(function(h) { return (h.subcatId || 'CHEM_002') === sid; });
  var domain = (typeof UNIFIED_DOMAIN_HAZARD_RECORDS !== 'undefined') ? UNIFIED_DOMAIN_HAZARD_RECORDS.filter(function(h) { return h.subcatId === sid; }) : [];
  return JSON.parse(JSON.stringify(basic.concat(domain)));
}

/* ==========================================================================
 * 跨端写回（原型级持久化）
 *
 * 数据统一改造（Phase 4.4/4.5 补齐，2026-12-06）：
 *   静态原型无后端，移动端「提交检查 / 提交整改」以 localStorage 增量承载；
 *   企业端与政府端展示时与本源合并，实现「移动端提交 → 企业端/政府端可见」。
 *   Key：unified_check_delta（追加的检查记录）/ unified_hazard_overrides（隐患状态覆盖）
 * ========================================================================*/

var UNIFIED_LS_CHECK_DELTA = 'unified_check_delta';
var UNIFIED_LS_HAZARD_OVERRIDES = 'unified_hazard_overrides';
var UNIFIED_LS_HAZARD_DELTA = 'unified_hazard_delta';

function _uniLsRead(key, fallback) {
  try {
    var raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
}

function _uniLsWrite(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}

/**
 * 追加一条移动端提交的检查记录（Phase 4.4）。
 * 字段与 UNIFIED_CHECK_RECORDS 同构：objectType/objectName/formName/checkType/
 * checker/time/hazardTotal/hazardFixed。
 * @param {object} rec 新检查记录
 */
function pushUnifiedCheckRecord(rec) {
  var delta = _uniLsRead(UNIFIED_LS_CHECK_DELTA, []);
  delta.push(Object.assign(
    { id: 'm-' + Date.now(), objectType: 'place', objectName: '', formName: '', checkType: '企业自查', checker: '王五', time: '', hazardTotal: 0, hazardFixed: 0 },
    rec
  ));
  _uniLsWrite(UNIFIED_LS_CHECK_DELTA, delta);
}

/**
 * 统一检查记录 + 移动端增量（企业端 check-records / 政府端 check-task 共用）。
 * @returns {Array<object>}
 */
function getUnifiedCheckRecordsWithDelta() {
  return getUnifiedCheckRecords().concat(_uniLsRead(UNIFIED_LS_CHECK_DELTA, []));
}

/**
 * 追加一条移动端上报的隐患（非检查表检查/检查执行提交共用，2026-12-25）。
 * 字段与 UNIFIED_HAZARD_RECORDS 同构：subcatId/objectId/objectName/desc/
 * hazardType/level/method/person/status/overdue/foundAt/deadline/source。
 * id 带序号后缀，防同毫秒多条 push 撞车（hazard-detail ?id= 与 override 按 id 匹配）。
 * @param {object} rec 新隐患记录
 */
function pushUnifiedHazardRecord(rec) {
  var delta = _uniLsRead(UNIFIED_LS_HAZARD_DELTA, []);
  delta.push(Object.assign({
    id: 'm-hz-' + Date.now() + '-' + (delta.length + 1),
    subcatId: 'CHEM_002', objectId: 'enterprise', objectName: '',
    desc: '', hazardType: '现场环境', level: '一般隐患', method: '立即整改',
    person: '', status: '待整改', overdue: false,
    foundAt: (function () {
      var n = new Date(); var pad = function (x) { return String(x).padStart(2, '0'); };
      return n.getFullYear() + '-' + pad(n.getMonth() + 1) + '-' + pad(n.getDate());
    })(),
    deadline: '', source: '日常自查'
  }, rec));
  _uniLsWrite(UNIFIED_LS_HAZARD_DELTA, delta);
}

/**
 * 写入隐患状态覆盖（Phase 4.5：移动端提交整改 → 待验收）。
 * @param {string} id 统一隐患记录 id（如 'h2'）
 * @param {object} patch 覆盖字段（status/reformTime/reformDesc 等）
 */
function setUnifiedHazardOverride(id, patch) {
  var overrides = _uniLsRead(UNIFIED_LS_HAZARD_OVERRIDES, {});
  overrides[id] = Object.assign({}, overrides[id] || {}, patch);
  _uniLsWrite(UNIFIED_LS_HAZARD_OVERRIDES, overrides);
}

/**
 * 读取全部隐患状态覆盖。
 * @returns {object} { 'h2': { status: '待验收', ... }, ... }
 */
function getUnifiedHazardOverrides() {
  return _uniLsRead(UNIFIED_LS_HAZARD_OVERRIDES, {});
}

/**
 * 统一隐患记录 + 移动端上报增量 + 状态覆盖（企业端 hazard-reform / 政府端
 * hazard-manage / 移动端 hazard-detail / check-task 关联段共用）。
 * delta 记录同样受 setUnifiedHazardOverride 按 id 覆盖（上报后整改闭环免费获得）。
 * @returns {Array<object>}
 */
function getUnifiedHazardRecordsWithOverrides() {
  var overrides = getUnifiedHazardOverrides();
  var all = getUnifiedHazardRecords().concat(_uniLsRead(UNIFIED_LS_HAZARD_DELTA, []));
  return all.map(function (h) {
    return overrides[h.id] ? Object.assign(h, overrides[h.id]) : h;
  });
}

/**
 * 全量隐患池（基础池+delta+覆盖 ∪ 项目/场所线领域池，同批应用覆盖）。
 * 2026-12-29 hazard-stats 接池提炼——WithOverrides 不含 UNIFIED_DOMAIN_HAZARD_RECORDS
 * （2026-12-20 T-008 口径），码页内嵌统计区与统计页共用本函数保证同口径。
 * @returns {Array<object>}
 */
function getUnifiedHazardRecordsAll() {
  var all = getUnifiedHazardRecordsWithOverrides();
  if (typeof UNIFIED_DOMAIN_HAZARD_RECORDS !== 'undefined') {
    var overrides = getUnifiedHazardOverrides();
    UNIFIED_DOMAIN_HAZARD_RECORDS.forEach(function (h) {
      var copy = JSON.parse(JSON.stringify(h));
      all.push(overrides[copy.id] ? Object.assign(copy, overrides[copy.id]) : copy);
    });
  }
  return all;
}

/**
 * 码页内嵌隐患统计区口径（2026-12-29 与 hazard-stats 下钻页同源）：
 * 待整改/整改中/已完成三态计数（已完成=仅 status「已完成」，与 PC 端 isDone 同口径）。
 * @param {Array<object>} recs 过滤后的隐患记录数组
 * @returns {{total: number, pending: number, fixing: number, done: number}}
 */
function getUnifiedHazardStatusTally(recs) {
  var t = { total: recs.length, pending: 0, fixing: 0, done: 0 };
  recs.forEach(function (h) {
    var s = h.status || '';
    if (s === '已完成') t.done++;
    else if (s === '整改中' || s === '待验收') t.fixing++;
    else t.pending++;
  });
  return t;
}

/* ==========================================================================
 * 命名空间挂载
 * 供各端 <script src=".../unified-demo-data.js"> 引入后统一访问，
 * 同时保留全局函数便于存量代码渐进迁移。
 * ========================================================================*/
window.UNIFIED_DEMO_DATA = window.UNIFIED_DEMO_DATA || {};
window.UNIFIED_DEMO_DATA.enterprise = UNIFIED_ENTERPRISE;
window.UNIFIED_DEMO_DATA.project = UNIFIED_PROJECT;
window.UNIFIED_DEMO_DATA.places = UNIFIED_PLACES;
window.UNIFIED_DEMO_DATA.hazards = UNIFIED_HAZARDS;
window.UNIFIED_DEMO_DATA.users = UNIFIED_USERS;
window.UNIFIED_DEMO_DATA.org = UNIFIED_ORG;
window.UNIFIED_DEMO_DATA.getEnterprise = getUnifiedEnterprise;
window.UNIFIED_DEMO_DATA.getProject = getUnifiedProject;
window.UNIFIED_DEMO_DATA.getPlaces = getUnifiedPlaces;
window.UNIFIED_DEMO_DATA.getHazards = getUnifiedHazards;
window.UNIFIED_DEMO_DATA.getUsers = getUnifiedUsers;
window.UNIFIED_DEMO_DATA.getOrg = getUnifiedOrg;
window.UNIFIED_DEMO_DATA.checkRecords = UNIFIED_CHECK_RECORDS;
window.UNIFIED_DEMO_DATA.hazardRecords = UNIFIED_HAZARD_RECORDS;
window.UNIFIED_DEMO_DATA.getCheckRecords = getUnifiedCheckRecords;
window.UNIFIED_DEMO_DATA.getHazardRecords = getUnifiedHazardRecords;
window.UNIFIED_DEMO_DATA.projectPlaces = UNIFIED_PROJECT_PLACES;
window.UNIFIED_DEMO_DATA.projectHazards = UNIFIED_PROJECT_HAZARDS;
window.UNIFIED_DEMO_DATA.getProjectPlaces = getUnifiedProjectPlaces;
window.UNIFIED_DEMO_DATA.getProjectHazards = getUnifiedProjectHazards;
window.UNIFIED_DEMO_DATA.getCheckRecordsWithDelta = getUnifiedCheckRecordsWithDelta;
window.UNIFIED_DEMO_DATA.getHazardRecordsWithOverrides = getUnifiedHazardRecordsWithOverrides;
window.UNIFIED_DEMO_DATA.getHazardRecordsAll = getUnifiedHazardRecordsAll;
window.UNIFIED_DEMO_DATA.getHazardStatusTally = getUnifiedHazardStatusTally;
window.UNIFIED_DEMO_DATA.pushCheckRecord = pushUnifiedCheckRecord;
window.UNIFIED_DEMO_DATA.pushHazardRecord = pushUnifiedHazardRecord;
window.UNIFIED_DEMO_DATA.setHazardOverride = setUnifiedHazardOverride;
window.UNIFIED_DEMO_DATA.getHazardOverrides = getUnifiedHazardOverrides;
