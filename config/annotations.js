/**
 * 安全码综合管理平台 V5.0 - 标注数据配置
 * key 为模块 ID（对应 data-module 属性和 menus.js 中的 id）
 */
var ANNOTATIONS_CONFIG = {

  // ========== 项目端 - 安全管控对象管理 ==========
  'enterprise/safety-control-object': [
    // ---- 左侧面板 & 树（始终可见）----
    {
      id: 'ent-sco-001',
      selector: '.panel-header',
      position: 'top-right',
      title: '左侧面板与管控对象树',
      category: '交互说明',
      categoryColor: 'info',
      description: '左树右表布局。左侧面板固定400px宽度，顶部统计卡片实时计算（项目码/区域/场所码/危险源数量），搜索框支持按名称模糊搜索，树支持展开/折叠。树节点操作按钮：+区域、+场所、+危险源。',
      prdRef: '6.4.4.4.3.5 页面布局规范'
    },
    {
      id: 'ent-sco-002',
      selector: '.tree-item[data-id="1"]',
      position: 'top-right',
      title: '新增区域/场所/危险源',
      category: '业务规则',
      categoryColor: 'warning',
      description: '区域可挂在项目码下或其他区域下，编码自动生成（{区域码}-R{序号}）。场所和危险源挂在区域或项目码下。保存场所/危险源时自动为所有有固定检查频次职务的人员生成扫码配置。',
      prdRef: '6.4.4.4.3.5 保存时自动化规则'
    },

    // ---- 项目码详情视图 ----
    {
      id: 'ent-sco-003',
      selector: '#view-project .card-header',
      position: 'top-right',
      title: '项目基本信息与四方责任体',
      category: '交互说明',
      categoryColor: 'info',
      description: '点击项目码节点显示项目基本信息、四方责任体、监管单位信息。项目码区域含二维码可下载/打印。四方责任体信息从项目信息管理模块同步，本模块只读展示。',
      prdRef: '6.4.4.4.2 数据模型'
    },
    {
      id: 'ent-sco-004',
      selector: '#view-project .party-table',
      position: 'top-right',
      title: '四方责任体自动注册',
      category: '业务规则',
      categoryColor: 'warning',
      description: '选择四方责任体时自动为负责人创建用户账号（is_auto_registered=1），自动注册账号权限受限，仅可查看本人信息。手动创建账号按角色分配权限。',
      prdRef: '6.4.3.6 业务规则 BR-12-02'
    },
    {
      id: 'ent-sco-005',
      selector: '#view-project .info-card:last-child .card-header',
      position: 'top-right',
      title: '监管单位信息',
      category: '交互说明',
      categoryColor: 'info',
      description: '监管单位信息从项目信息管理模块同步，本模块只读展示。包含行业监管、专业监管、属地监管三类。',
      prdRef: '6.4.4.4.2 数据模型'
    },

    // ---- 区域详情视图 ----
    {
      id: 'ent-sco-006',
      selector: '#view-region .card-header',
      position: 'top-right',
      title: '区域详情与对象列表',
      category: '交互说明',
      categoryColor: 'info',
      description: '点击区域节点显示区域基本信息和下级对象列表（场所/危险源）。区域编码自动生成，格式为{项目码}-R{序号}。可编辑、删除区域。',
      prdRef: '6.4.4.4.3.5 区域管理'
    },

    // ---- 场所详情视图 ----
    {
      id: 'ent-sco-007',
      selector: '#view-place .card-header',
      position: 'top-right',
      title: '场所详情与二维码',
      category: '交互说明',
      categoryColor: 'info',
      description: '点击场所节点显示场所详情，包含基础信息、二维码（可下载/打印）、专属检查表、扫码配置。场所编码格式为{区域码}-P{序号}。整改责任人和复核人为必填项。',
      prdRef: '6.4.4.4.3.5 场所管理'
    },
    {
      id: 'ent-sco-008',
      selector: '#placeScanConfigBody',
      position: 'top-right',
      title: '场所扫码配置表',
      category: '业务规则',
      categoryColor: 'warning',
      description: '保存场所时自动为所有有固定检查频次职务的人员生成扫码配置。有固定检查频次的职务对项目下所有管控对象均有检查职责。也可手动新增检查表配置。每条配置含责任单位、检查表名称、扫码责任人、检查频次、是否跳过节假日、完成规则。',
      prdRef: '6.4.4.4.3.5 保存时自动化规则'
    },

    // ---- 危险源详情视图 ----
    {
      id: 'ent-sco-009',
      selector: '#view-hazard .card-header',
      position: 'top-right',
      title: '危险源详情与二维码',
      category: '交互说明',
      categoryColor: 'info',
      description: '点击危险源节点显示危险源详情，包含基础信息、二维码（可下载/打印）、专属检查表、扫码配置。危险源编码格式为{区域码}-H{序号}。整改责任人和复核人为必填项。',
      prdRef: '6.4.4.4.3.5 危险源管理'
    },
    {
      id: 'ent-sco-010',
      selector: '#hazardScanConfigBody',
      position: 'top-right',
      title: '危险源扫码配置表',
      category: '业务规则',
      categoryColor: 'warning',
      description: '保存危险源时自动为所有有固定检查频次职务的人员生成扫码配置。有固定检查频次的职务对项目下所有管控对象均有检查职责。也可手动新增检查表配置。',
      prdRef: '6.4.4.4.3.5 保存时自动化规则'
    },

    // ---- 新增场所视图 ----
    {
      id: 'ent-sco-011',
      selector: '#view-add-place .card-header',
      position: 'top-right',
      title: '新增场所表单',
      category: '交互说明',
      categoryColor: 'info',
      description: '新增场所需填写基础信息（场所类型、名称、所属区域、状态、图片、整改责任人、复核人）和扫码配置。整改责任人和复核人通过级联选择器从项目用户中选择，联系电话自动带出。',
      prdRef: '6.4.4.4.3.5 场所新增'
    },
    {
      id: 'ent-sco-012',
      selector: '#exclusiveChecklistContent',
      position: 'top-right',
      title: '专属检查表（新增场所）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '场所必须配置专属检查表。保存后系统自动为所有有固定检查频次职务的人员针对该场所生成扫码配置，检查表来源为专属检查表。专属检查表为必填项。',
      prdRef: '6.4.4.4.3.5 保存时自动化规则'
    },

    // ---- 新增危险源视图 ----
    {
      id: 'ent-sco-013',
      selector: '#view-add-hazard .card-header',
      position: 'top-right',
      title: '新增危险源表单',
      category: '交互说明',
      categoryColor: 'info',
      description: '新增危险源需填写基础信息（危险源类型、名称、所属区域、状态、图片、整改责任人、复核人）和扫码配置。危险源类型包括高处作业、临时用电、有限空间、起重吊装、动火作业、深基坑等。',
      prdRef: '6.4.4.4.3.5 危险源新增'
    },
    {
      id: 'ent-sco-014',
      selector: '#hazardChecklistContent',
      position: 'top-right',
      title: '专属检查表（新增危险源）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '危险源必须配置专属检查表。保存后系统自动为所有有固定检查频次职务的人员针对该危险源生成扫码配置，检查表来源为专属检查表。专属检查表为必填项。',
      prdRef: '6.4.4.4.3.5 保存时自动化规则'
    },

    // ---- 新增场所/危险源视图 - 扫码配置区按钮 ----
    {
      id: 'ent-sco-015',
      selector: '#scanConfigTableBody',
      position: 'top-right',
      title: '扫码配置表格与新增按钮',
      category: '业务规则',
      categoryColor: 'warning',
      description: '"+新增检查表"按钮手动添加扫码配置。保存场所/危险源时，系统自动为所有有固定检查频次的职务生成扫码配置行（检查表来源为专属检查表），自动生成的配置也可手动编辑或删除。',
      prdRef: '6.4.4.4.3.5 保存时自动化规则'
    },

    // ---- 扫码配置弹窗（modal-scanConfig）----
    {
      id: 'ent-sco-016',
      selector: '#modal-scanConfig .modal-title',
      position: 'top-right',
      title: '扫码配置弹窗 - 责任配置',
      category: '交互说明',
      categoryColor: 'info',
      description: '政府侧配置的责任人（企业主要负责人、调度分拨员、隐患复核责任人）在项目端只读，不可修改。联系电话自动带出。下方检查表配置区域可新增/删除检查表，每条含检查表名称、检查频次、跳过节假日等。',
      prdRef: '6.4.4.4.3.5 扫码配置'
    },
    {
      id: 'ent-sco-017',
      selector: '#scanConfigChecklistList',
      position: 'top-right',
      title: '检查表配置区',
      category: '业务规则',
      categoryColor: 'warning',
      description: '每条检查表含检查表名称、检查频次、是否跳过节假日、完成规则。可删除已有检查表，点击"+新增检查表"打开新增检查表弹窗。检查频次支持日/周/月/季，完成规则分为"所有人都要完成"和"任意一人完成"。',
      prdRef: '6.4.4.4.3.5 检查表配置'
    },

    // ---- 删除区域弹窗（modal-deleteRegion）----
    {
      id: 'ent-sco-018',
      selector: '#modal-deleteRegion .alert-warning',
      position: 'top-right',
      title: '删除区域 - 对象迁移',
      category: '业务规则',
      categoryColor: 'danger',
      description: '删除区域前必须将区域下的场所和危险源迁移至其他区域或项目直属。迁移后对象编码保持不变，仅 parent_id 更新。若区域下无对象则可直接删除。删除操作不可恢复。',
      prdRef: '6.4.4.4.3.5 删除约束'
    },

    // ---- 专属检查表弹窗（modal-exclusiveChecklist）----
    {
      id: 'ent-sco-019',
      selector: '#modal-exclusiveChecklist .modal-title',
      position: 'top-right',
      title: '配置专属检查表弹窗',
      category: '交互说明',
      categoryColor: 'info',
      description: '配置管控对象的专属检查表，含基础信息（检查表名称、是否跳过节假日）和检查内容。检查内容可通过"检查库引用"从标准库导入，也可"+新增检查项"手动添加。专属检查表保存后，系统自动为其生成扫码配置。',
      prdRef: '6.4.4.4.3.5 专属检查表'
    },
    {
      id: 'ent-sco-020',
      selector: '#exclusiveCheckItemEmpty',
      position: 'top-right',
      title: '检查内容 - 检查库引用与新增',
      category: '业务规则',
      categoryColor: 'warning',
      description: '"检查库引用"按钮打开检查库选择弹窗，行业大类和领域小类根据项目配置自动带出，不可修改。引用后检查项自动填入，可继续手动调整。"+新增检查项"支持手动添加自定义检查项。',
      prdRef: '6.4.4.4.3.5 检查库引用'
    },

    // ---- 新增检查表弹窗（modal-addScanConfig）----
    {
      id: 'ent-sco-021',
      selector: '#scanConfigModalTitle',
      position: 'top-right',
      title: '新增检查表弹窗',
      category: '交互说明',
      categoryColor: 'info',
      description: '手动新增扫码配置检查表。需填写检查表名称、扫码责任人（通过级联选择器选择）、检查频次（每N日/周/月/季检查M次）、是否跳过节假日、完成规则。下方检查内容区域与专属检查表弹窗结构一致。',
      prdRef: '6.4.4.4.3.5 新增检查表'
    },
    {
      id: 'ent-sco-022',
      selector: '#scanResponsibleCascader',
      position: 'top-right',
      title: '扫码责任人级联选择器',
      category: '交互说明',
      categoryColor: 'info',
      description: '左侧为组织架构树（按四方责任体分组），右侧为用户列表。选择左侧节点后右侧显示该单位下的人员，支持多选。已选人员以标签形式展示在底部。扫码责任人必填，至少选择一人。',
      prdRef: '6.4.4.4.3.5 责任人选择'
    },

    // ---- 检查库引用弹窗（modal-scanCheckLib）----
    {
      id: 'ent-sco-023',
      selector: '#scanLibListContainer',
      position: 'top-right',
      title: '检查库引用弹窗',
      category: '业务规则',
      categoryColor: 'warning',
      description: '行业大类和领域小类根据项目信息自动带出，只读不可修改。检查库列表展示符合条件的标准检查表，勾选后点击"确定引用"导入到当前检查表中。引用后的检查项可编辑和删除。',
      prdRef: '6.4.4.4.3.5 检查库引用规则'
    },

    // ---- 新增/编辑场所视图 - 保存按钮 ----
    {
      id: 'ent-sco-024',
      selector: '#view-add-place .btn-primary[onclick="savePlace()"]',
      position: 'top-left',
      title: '保存场所按钮',
      category: '业务规则',
      categoryColor: 'warning',
      description: '点击保存后校验必填项（场所类型、名称、所属区域、整改责任人、复核人、专属检查表），校验通过后保存。保存时自动为所有有固定检查频次的职务生成扫码配置。新增场所编码自动生成。',
      prdRef: '6.4.4.4.3.5 保存逻辑'
    },

    // ---- 新增/编辑危险源视图 - 保存按钮 ----
    {
      id: 'ent-sco-025',
      selector: '#view-add-hazard .btn-primary[onclick="saveHazard()"]',
      position: 'top-left',
      title: '保存危险源按钮',
      category: '业务规则',
      categoryColor: 'warning',
      description: '点击保存后校验必填项（危险源类型、名称、所属区域、整改责任人、复核人、专属检查表），校验通过后保存。保存时自动为所有有固定检查频次的职务生成扫码配置。新增危险源编码自动生成。',
      prdRef: '6.4.4.4.3.5 保存逻辑'
    },

    // ---- 区域详情 - 编辑区域弹窗 ----
    {
      id: 'ent-sco-026',
      selector: '#modal-region .modal-title',
      position: 'top-right',
      title: '编辑区域弹窗',
      category: '交互说明',
      categoryColor: 'info',
      description: '编辑区域名称、排序号和状态。区域编码不可修改。状态改为停用后，该区域下的场所和危险源不影响已有扫码配置，但新增扫码配置时不会自动包含停用区域下的对象。',
      prdRef: '6.4.4.4.3.5 区域编辑'
    }
  ],

  // ========== 企业端 - 安全管控对象管理（基础模式） ==========
  'enterprise/hazard-list': [
    {
      id: 'ent-hl-001',
      selector: '.tree-stats',
      position: 'top-right',
      title: '统计卡：企业码 / 场所码 / 危险源码',
      category: '交互说明',
      categoryColor: 'info',
      description: '基础模式只放 3 张统计卡：企业码、场所码、危险源码。没有项目码，也没有区域。当前示例数量为 1 / 5 / 2，与对象树节点数量一致。',
      prdRef: '6.3.5.3.1 对象树'
    },
    {
      id: 'ent-hl-002',
      selector: '.tree-body',
      position: 'top-right',
      title: '对象树：企业码为根，重点场所按领域小类分组',
      category: '业务规则',
      categoryColor: 'warning',
      description: '根节点是企业码。场所码、危险源码挂在企业码下；只有场所可以下挂危险源，从企业码新增的危险源与场所平级。重点场所先按领域小类分组，分组节点和重点场所都用星标。默认只展开一级。搜索命中子节点时展开父级。',
      prdRef: '6.3.5.3.1 / BR-ENT-OBJ-15 / BR-ENT-OBJ-17'
    },
    {
      id: 'ent-hl-003',
      selector: '#view-enterprise',
      position: 'top-right',
      title: '企业码详情只读，由左树驱动',
      category: '交互说明',
      categoryColor: 'info',
      description: '打开页面默认选中企业码。基础信息和监管单位只读，读取企业基本信息里的同一份数据，企业基本信息保存后这里一并更新。本模块不编辑企业主数据。右侧没有标题栏，也没有视图切换按钮，选中哪个树节点就显示哪一块详情。',
      prdRef: '6.3.5.3.4.1 / BR-ENT-OBJ-09 / BR-ENT-OBJ-10 / BR-ENT-OBJ-11'
    },
    {
      id: 'ent-hl-004',
      selector: '#enterpriseScanCard',
      position: 'top-right',
      title: '企业码扫码配置可编辑',
      category: '交互说明',
      categoryColor: 'info',
      description: '右上角蓝色「编辑」进入整张卡片的编辑态。企业主要负责人、调度分拨员、隐患复核责任人用下拉选择，电话随人员带出且只读。企业主要负责人和隐患复核责任人的电话必填。隐患复核责任人每一行都有删除，最后一行旁边还有新增。未选人的新行也可以删，只剩一行时不能再删。新增检查表和编辑检查表打开「自定义配置」。扫码责任人用两栏选人面板：左栏读企业组织架构管理的全量组织架构，整选部门（含下级）全员承担、不推送个人任务，勾个人则任务推送到移动端任务列表，部门和个人不能混选。检查项的添加会在该项下增加检查内容。确定后先写入本次编辑。检查表可删除。确认后写回只读态，关闭则放弃。',
      prdRef: '6.3.5.3.4.1 企业码扫码配置'
    },
    {
      id: 'ent-hl-005',
      selector: '#view-place',
      position: 'top-right',
      title: '场所码详情随节点变化',
      category: '示例数据',
      categoryColor: 'info',
      description: '点击不同场所，右侧名称、类型、场所码、整改责任人、电话、复核人、扫码配置跟着变。当前 5 个场所是示例数据。详情页只读；检查表来源在新增/编辑场所的右侧表单「扫码配置」卡，通过「+ 新增检查表」复用「自定义配置」弹窗添加。',
      prdRef: '6.3.5.3.4.2 场所码'
    },
    {
      id: 'ent-hl-006',
      selector: '#view-hazard',
      position: 'top-right',
      title: '危险源码详情随节点变化',
      category: '示例数据',
      categoryColor: 'info',
      description: '点击不同危险源，右侧名称、类型、危险源码、责任人、扫码配置跟着变。电动车充电区与危化品存储柜各自一套示例。检查表的编辑、删除可点。详情页只读；检查表来源在新增/编辑危险源的右侧表单「扫码配置」卡，通过「+ 新增检查表」复用「自定义配置」弹窗添加。',
      prdRef: '6.3.5.3.4.3 危险源码'
    },
    {
      id: 'ent-hl-007',
      selector: '#view-keyplace',
      position: 'top-right',
      title: '重点场所：基本信息只读，检查表按来源分权限',
      category: '业务规则',
      categoryColor: 'warning',
      description: '重点场所的基本信息和二维码只读。政府配置的检查表不提供编辑和删除。企业自己的检查表可以新增、编辑、删除，新增/编辑复用与企业码相同的「自定义配置」弹窗（检查表名称、扫码责任人、检查频次、完成条件、过滤节假日、检查项），确定后写入本页扫码表，不写入企业码扫码配置。',
      prdRef: '6.3.5.3.4.4 / BR-ENT-OBJ-05'
    }
  ],

  // ========== 企业端 - 检查记录管理 ==========
  'enterprise/check-records': [
    {
      id: 'ent-cr-002',
      selector: '.filter-card',
      position: 'top-right',
      title: '筛选条件',
      category: '示例数据',
      categoryColor: 'info',
      description: '检查表名称、管控对象名称、管控对象类型、检查类型、检查人、是否有隐患、开始时间至结束时间，点查询后同时生效。管控对象名称按包含匹配。空条件不限制。重置清空条件。基础模式的管控对象类型为企业、场所、危险源、重点场所；项目模式为项目、场所、危险源、重点场所。检查分类为企业自查、政府巡查。筛的是示例记录，尚未接真实检查数据。',
      prdRef: '6.3.6.3.2 筛选栏'
    },
    {
      id: 'ent-cr-004',
      selector: '#recordTable',
      position: 'top-right',
      title: '检查记录列表（示例数据）',
      category: '示例数据',
      categoryColor: 'info',
      description: '一行是一次已提交检查。同一检查表可以有多条，按检查时间从新到旧。序号是当前页序号。表头和数据行高 48px。管控对象名称列为冻结主键列（240px，超长截断悬浮全文）。右上角为「下载清单 + 导出」双按钮，导出当前筛选结果的全部记录，走全异步导出任务。管控对象类型：企业蓝色、项目橙色，与领域监管一致；场所 #2EC9AD、危险源 #27D5E0，与统计卡同色；重点场所绿色。隐患总数为 0 时显示无隐患（绿色标签），否则显示有隐患（红色标签），已完成/隐患总数写 0/0。操作只有查看。本期没有新增自查，也没有整改跳转。',
      prdRef: '6.3.6.3.3 检查记录列表'
    },
    {
      id: 'ent-cr-005',
      selector: '#modal-check-detail .modal-dialog',
      position: 'top-right',
      title: '检查详情（检查项待接入）',
      category: '未接通功能',
      categoryColor: 'warning',
      description: '基础信息是左标签右内容。检查项明细为示例：序号、检查项、检查内容、结果、隐患类型、隐患描述、隐患等级。结果按该记录的隐患条数示意，有隐患为红色标签，无隐患为绿色标签。真实检查项尚未接入。',
      prdRef: '6.3.6.3.4 检查记录详情弹窗'
    }
  ],

  // ========== 企业端 - 隐患整改管理 ==========
  'enterprise/hazard-fix': [
    {
      id: 'ent-hf-001',
      selector: '.stats-row',
      position: 'top-right',
      title: '统计卡片区（示例数据）',
      category: '示例数据',
      categoryColor: 'info',
      description: '顶部横排 4 卡：隐患总数(12)=蓝色、待整改(3)=黄色、已整改(8)=绿色、已逾期(1)=红色。数值为静态硬编码示例，未接真实数据源。按 PRD §6.3.7.3.1 规格，待整改含待整改+整改中状态。',
      prdRef: '6.3.7.3.1 统计卡片区'
    },
    {
      id: 'ent-hf-002',
      selector: '.filter-card',
      position: 'top-right',
      title: '筛选栏（未接通功能）',
      category: '未接通功能',
      categoryColor: 'warning',
      description: '3 个筛选字段（整改状态/隐患等级/关键词）+ 查询/重置按钮 + 右上「+ 上报隐患」按钮。筛选逻辑已实现（getFilteredData），但查询/重置按钮仅 toast 提示未接通，上报隐患弹窗未接真实提交。',
      prdRef: '6.3.7.3.2 筛选栏'
    },
    {
      id: 'ent-hf-003',
      selector: '.table-wrap table',
      position: 'top-right',
      title: '隐患列表 8 列（示例数据）',
      category: '示例数据',
      categoryColor: 'info',
      description: '8 列表格：隐患编号(HD+日期+序号)、隐患描述、隐患等级(一般=橙/重大=红)、发现来源、整改期限、整改进度(4步时间轴)、状态、操作。12 条硬编码示例数据，包含待整改/整改中/待验收/已整改/已逾期各状态，未接后端。',
      prdRef: '6.3.7.3.3 隐患列表'
    },
    {
      id: 'ent-hf-004',
      selector: '.timeline',
      position: 'top-right',
      title: '整改进度时间轴（4 步）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '行内 4 步时间轴：发现 → 整改 → 验收 → 闭环。已完成步骤 .done(绿色背景)，当前步骤 .current(蓝色背景)，未到步骤灰色。按 PRD §6.3.7.3.4 逻辑：待整改/整改中=整改 current，待验收=验收 current，已整改=全部 done，已逾期=整改 current 红色。',
      prdRef: '6.3.7.3.4 整改进度时间轴'
    },
    {
      id: 'ent-hf-005',
      selector: 'tbody .action-col',
      position: 'top-right',
      title: '操作按钮按状态动态显示',
      category: '业务规则',
      categoryColor: 'warning',
      description: '操作列按状态动态显示：整改中=填写整改/详情，待验收=申请验收/详情，已整改=查看详情，已逾期=立即整改(红色高亮)/详情。按钮已按规范渲染，但点击仅打开弹窗/toast，未接真实提交逻辑。',
      prdRef: '6.3.7.3.5 操作按钮逻辑'
    },
    {
      id: 'ent-hf-006',
      selector: '#modal-rectify .modal-dialog',
      position: 'top-right',
      title: '填写整改弹窗（未接通功能）',
      category: '未接通功能',
      categoryColor: 'warning',
      description: '600px 弹窗，7 个字段：整改措施*(必填)、整改结果*(必填)、整改完成日期*(必填)、整改责任人、整改投入(万元)、整改照片(最多5张)、备注。表单结构完整但提交按钮仅 toast 提示，未接后端。按 BR-ENT-HF-03 提交后应流转为「待验收」状态。',
      prdRef: '6.3.7.3.6 填写整改弹窗'
    },
    {
      id: 'ent-hf-007',
      selector: '#modal-recheck .modal-dialog',
      position: 'top-right',
      title: '申请验收弹窗（未接通功能）',
      category: '未接通功能',
      categoryColor: 'warning',
      description: '600px 弹窗，4 个字段：验收申请说明*(必填)、期望验收日期、联系方式、整改完成照片(最多5张)。表单结构完整但提交按钮仅 toast 提示。按 BR-ENT-HF-04 提交后应等待复核人验收。',
      prdRef: '6.3.7.3.7 申请验收弹窗'
    },
    {
      id: 'ent-hf-008',
      selector: '#modal-hazard-detail .modal-dialog',
      position: 'top-right',
      title: '隐患详情弹窗（示例数据）',
      category: '示例数据',
      categoryColor: 'info',
      description: '600px 弹窗，2 区域：①隐患信息(2列网格显示编号/等级/描述/来源/发现时间/整改期限)，②整改进度(纵向时间轴，圆点+文字+时间，4 节点：发现隐患/整改中/验收/闭环)。当前仅显示固定示例内容，未接 HD 编号动态回显。',
      prdRef: '6.3.7.3.8 隐患详情弹窗'
    },
    {
      id: 'ent-hf-009',
      selector: '#modal-report .modal-dialog',
      position: 'top-right',
      title: '上报隐患弹窗（未接通功能）',
      category: '未接通功能',
      categoryColor: 'warning',
      description: '600px 弹窗，5 个字段：隐患描述*(必填)、隐患等级*(必填，一般/重大)、发现来源*(必填，日常自查/政府检查/专项检查)、整改期限*(必填)、隐患照片(选填，最多5张)、备注。表单结构完整但提交按钮仅 toast 提示。按 BR-ENT-HF-07 用于企业自查发现的隐患主动上报。',
      prdRef: '6.3.7.4 BR-ENT-HF-07'
    }
  ],

  // ========== 企业端 - 隐患整改管理（V7.0.193 PC 查看+任务流转，整改在移动端） ==========
  'enterprise/hazard-reform': [
    {
      id: 'ent-hr-001',
      selector: '.stats-row',
      position: 'top-right',
      title: '统计卡片区',
      category: '交互说明',
      categoryColor: 'info',
      description: '横排 4 卡（隐患总数/已完成/未完成/整改率）随当前树节点与筛选实时变化。已完成=已整改；总数 0 时整改率显示 0%。PRD §6.3.7.3.1。',
      prdRef: '6.3.7.3.1 统计卡片区'
    },
    {
      id: 'ent-hr-002',
      selector: '.filter-card',
      position: 'top-right',
      title: '筛选栏',
      category: '交互说明',
      categoryColor: 'info',
      description: '4 个筛选：隐患描述（包含）、整改状态（全部/待整改/整改中/待验收/已整改/已逾期）、是否超期、发现时间区间。查询/重置均生效。隐患由移动端检查提交生成，本页无「上报隐患」入口。PRD §6.3.7.3.2。',
      prdRef: '6.3.7.3.2 筛选栏'
    },
    {
      id: 'ent-hr-003',
      selector: '#recordTable table',
      position: 'top-right',
      title: '隐患列表',
      category: '交互说明',
      categoryColor: 'info',
      description: '8 列（序号/描述/类型/等级/方式/责任人/状态/操作），行高 48px，按状态标签着色。管控对象树全量同源，点树节点后仅展示其范围内隐患。PRD §6.3.7.3.3。',
      prdRef: '6.3.7.3.3 隐患列表'
    },
    {
      id: 'ent-hr-004',
      selector: '.operation-col',
      position: 'top-right',
      title: '操作列（查看 + 流转）',
      category: '业务逻辑',
      categoryColor: 'success',
      description: '未闭环记录（待整改/整改中/待验收/已逾期）显示「查看｜流转」，已整改仅「查看」。流转=将当前节点任务转交其他处理人，状态不变；不提供填写整改/申请验收，整改在移动端完成（§6.5.11）。PRD §6.3.7.3.5 / V7.0.193。',
      prdRef: '6.3.7.3.5 操作按钮逻辑'
    },
    {
      id: 'ent-hr-008',
      selector: '#modal-hazard-transfer',
      position: 'top-right',
      title: '任务流转弹窗',
      category: '业务逻辑',
      categoryColor: 'success',
      description: '640px。隐患描述/当前节点/当前处理人只读；转交给用安全管控对象同款选人组件（触发框+双栏面板：左组织树搜索/停用部门隐藏/人数统计/部门名单行省略，右启用用户单选含手机号，组织数据与组织架构管理同源），面板在弹窗内原位展开、不遮挡下方流转原因；当前处理人置灰不可选，选中标签回显可×清除；流转原因必填≤200字。待整改/整改中/已逾期→隐患整改节点（改整改责任人），待验收→整改复核节点（改复核人）。提交后状态不变、列表即时刷新、详情流程当前节点追加流转留痕。PRD §6.3.7.3.10 / BR-ENT-HF-11。',
      prdRef: '6.3.7.3.10 任务流转弹窗'
    },
    {
      id: 'ent-hr-007',
      selector: '#modal-hazard-detail',
      position: 'top-right',
      title: '隐患详情弹窗',
      category: '交互说明',
      categoryColor: 'info',
      description: '1100px 只读。左三区（隐患信息/隐患整改/整改复核）始终展示，未到字段为「-」；右侧流程按实际流转追加节点（审批退回可多于四步），节点色板蓝/红/橙/绿，复核固定橙色。发生任务流转后当前节点卡片追加「流转记录」（时间 原→新：原因）。PRD §6.3.7.3.8。',
      prdRef: '6.3.7.3.8 隐患详情弹窗'
    },
    {
      id: 'ent-hr-009',
      selector: '#btnExport',
      position: 'top-right',
      title: '批量导出隐患记录',
      category: '业务逻辑',
      categoryColor: 'success',
      description: '「批量导出」内嵌于导出记录弹窗顶部工具条（标题行仅留导出记录入口），点击打开 600px 导出设置二级弹窗。三段排版：数据范围浅底信息条（计数主色加粗）+「补充筛选」蓝竖条小节（隐患等级/整改方式/整改人/复核人/检查分类两列）+照片开关独立整行（默认否，是=内嵌图片）。导出统一生成后台打包任务（不同步下载）：点「提交导出任务」建任务、二级弹窗关闭、导出记录列表即时新增行。xlsx 26 列按《安全码2.0系统导出模板设计文档》企业侧隐患记录模板（字典映射/政府人员单位后缀/表外检查内容「—」）。0 条置灰不创建。PRD §6.3.7.3.11 / BR-ENT-HF-12。',
      prdRef: '6.3.7.3.11 批量导出隐患记录'
    },
    {
      id: 'ent-hr-010',
      selector: '#btnTaskList',
      position: 'top-right',
      title: '导出记录（任务中心）',
      category: '业务逻辑',
      categoryColor: 'success',
      description: '列表标题行唯一导出入口，带未下载完成项红点计数（>99 显示 99+）。打开 760px 任务中心：顶部工具条（「批量导出」主按钮右对齐，开二级条件弹窗）+任务列表（文件名/范围单行省略悬停全称、条数、提交时间、状态、操作，固定列宽不换行，倒序）。状态机 排队中→打包中(进度)→已完成/失败；已完成可重复下载、失败可重试；全状态可删除（二次确认，进行中删除取消打包，已完成删除不影响已下载文件）；下载/删除后红点同步。任务 localStorage 持久化，刷新保留、未完成续跑。原型定时器模拟后台打包约 5s。PRD §6.3.7.3.12 / BR-ENT-HF-13。',
      prdRef: '6.3.7.3.12 导出记录'
    }
  ],

  // ========== 超管端 - 区域管理 ==========
  'super-admin/area-manage': [
    {
      id: 'sa-am-001',
      selector: '.page-container',
      position: 'top-right',
      title: '区域管理页面布局',
      category: '交互说明',
      categoryColor: 'info',
      description: '左右分栏布局：左侧区划树（280px）+ 右侧列表区。页面容器 padding 20px 四周统一。区划树 4 级结构（区→街道→社区→网格），默认展开到街道。',
      prdRef: '超管端/区域管理-PRD §3.1（V1.2）'
    },
    {
      id: 'sa-am-002',
      selector: '.tree-body',
      position: 'top-right',
      title: '区划树与数据共享',
      category: '数据约束',
      categoryColor: 'success',
      description: '区划树数据从 district-data.js 的 STREETS 构建（南山区→9街道→111社区→网格）。层级标签彩色区分：区=蓝色、街道=绿色、社区=橙色、网格=紫色。支持搜索、展开/折叠、懒渲染（折叠级不建 DOM）。',
      prdRef: '超管端/区域管理-PRD §3.2（V1.2）'
    },
    {
      id: 'sa-am-003',
      selector: '.table-wrap',
      position: 'top-right',
      title: '区划列表表格',
      category: '交互说明',
      categoryColor: 'info',
      description: '8 列表格：序号/区划编码/区划名称/层级（四色标签）/全路径/排序/状态/操作。表头和单元格左对齐（覆盖 framework.css 默认 center）。操作列：编辑/删除。列表边界=灰画布+1px 边框+灰表头（12-13 全平台列表标准）。',
      prdRef: '超管端/区域管理-PRD §3.3（V1.2）'
    },
    {
      id: 'sa-am-004',
      selector: '#areaModal .modal-dialog',
      position: 'top-right',
      title: '新增/编辑区划弹窗',
      category: '业务规则',
      categoryColor: 'warning',
      description: '弹窗宽度 520px。6 个字段：上级区划（只读）、区划名称（必填）、编码（自动生成）、层级（下拉）、排序号、备注。编码规则：区=REGION_ROOT.code+序号，街道=区code+序号，社区=街道code+序号，网格=社区code+序号。',
      prdRef: '超管端/区域管理-PRD §3.6（V1.2）'
    },
    {
      id: 'sa-am-005',
      selector: '.tree-panel',
      position: 'top-right',
      title: '右键菜单动态文案',
      category: '业务规则',
      categoryColor: 'warning',
      description: '右键菜单根据层级动态显示：区/街道/社区级显示"新增子节点"，网格级显示"新增同级"（网格无子级）。菜单项：新增子节点/新增同级、编辑、停用/启用、删除。',
      prdRef: '超管端/区域管理-PRD §3.4（V1.2）'
    }
  ],

  // ========== 超管端 - 企业用户管理 ==========
  'super-admin/ent-user': [
    {
      id: 'sa-eu-001',
      selector: '#orgTree',
      position: 'top-right',
      title: '区划树与数据共享',
      category: '数据约束',
      categoryColor: 'success',
      description: '区划树从 district-data.js 的 STREETS 构建（南山区→9街道→111社区→企业）。默认展开到街道级别（level 0=区, level 1=街道）。节点用户数从 allUsers 动态递归统计（computeNodeCounts）。',
      prdRef: '§6.1.3 企业用户管理'
    },
    {
      id: 'sa-eu-002',
      selector: '.stat-cards',
      position: 'top-right',
      title: '统计卡区',
      category: '验收标准',
      categoryColor: 'danger',
      description: '展示用户总数、启用、停用、待审批等关键指标。统计口径仅当前用户权限范围内的企业用户。',
      prdRef: '§6.1.3.3 统计卡'
    },
    {
      id: 'sa-eu-003',
      selector: '.filter-card',
      position: 'top-right',
      title: '筛选区',
      category: '交互说明',
      categoryColor: 'info',
      description: '按关键字、所属企业、角色、状态筛选。查询控件宽度 240px、高度 32px。默认提供查询+重置按钮。',
      prdRef: '§6.1.3.3 筛选区'
    },
    {
      id: 'sa-eu-004',
      selector: '#editModal',
      position: 'top-right',
      title: '新增/编辑用户弹窗',
      category: '业务规则',
      categoryColor: 'warning',
      description: '弹窗宽度 600px。字段：姓名、手机号、所属企业（下拉）、角色（主要负责人/安全管理人员/从业人员）、状态。手机号唯一性校验。',
      prdRef: '§6.1.3.4 新增/编辑'
    },
    {
      id: 'sa-eu-005',
      selector: '.table-wrap',
      position: 'top-right',
      title: '用户列表',
      category: '交互说明',
      categoryColor: 'info',
      description: '列：序号/姓名/手机号/所属企业/角色/状态/创建时间/操作。操作：编辑/详情/重置密码/停用/启用/删除。删除前校验用户是否有待办任务。',
      prdRef: '§6.1.3.3 列表'
    }
  ],

  // ========== 超管端 - 重点场所管理 ==========
  'super-admin/key-place': [
    {
      id: 'sa-kp-001',
      selector: '#placeModal .modal-header',
      position: 'top-right',
      title: '新增/编辑重点场所弹窗',
      category: '交互说明',
      categoryColor: 'info',
      description: '弹窗宽度 1100px，按基础信息、责任主体配置、扫码配置、扩展信息分区。各业务区块使用蓝灰层级底与页面背景区分，表格和输入内容保持白底以保证可读性。',
      prdRef: '§6.1.4.3 新增/编辑场所弹窗'
    },
    {
      id: 'sa-kp-002',
      selector: '#fRegionTrigger',
      position: 'top-right',
      title: '四级级联区划选择器',
      category: '业务规则',
      categoryColor: 'warning',
      description: '区划选择器支持 4 级级联（区→街道→社区→网格）。选社区后弹窗不关闭，显示网格列；选网格后弹窗关闭，标签显示完整路径（如"南山区 / 南山街道 / 北头社区 / 北头01"）。数据从 district-data.js 共享。',
      prdRef: '§6.1.4.3.7.2 区划选择'
    },
    {
      id: 'sa-kp-003',
      selector: '#placeResponsibilitySection',
      position: 'top-right',
      title: '责任主体配置（分支式设计）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '分支式统一配置（V7.0.60+）：顶部分段选择器（企业方/政府方）始终可自由切换，与关联企业解耦。企业方：不设整改人下拉（显示引导文案），表格第三列=radio 单选隐患整改责任方，责任落到企业维度，具体人员由企业端安全管控对象管理配置。政府方：保留整改人下拉，取数源=当前登录单位（V7.0.62+，复用领域监管视角默认应急局），联动其「隐患责任配置」粒度——配到科室级默认"科室名（全员）"+全科可改选，配到人员级仅列已配置人员默认第一个，未配置默认为空不回退；关联企业表格无第三列（扫码权限为关联企业固有属性〔关联即拥有〕，非页面配置项，2026-12-28 起政府方分支不再展示）。保存时校验企业方须关联≥1家企业且仅1家责任方（BR-DOM-KP-34）。',
      prdRef: '§6.1.4.3.3.4 责任主体配置'
    },
    {
      id: 'sa-kp-004',
      selector: '#placeBasicSection',
      position: 'top-right',
      title: '基础信息区块层级',
      category: '验收标准',
      categoryColor: 'danger',
      description: '基础信息区为弹窗首个区块，场所名称为首项；区块不得使用与弹窗背景冲突的纯白底，需通过浅蓝灰底、边框和标题色条体现层级。',
      prdRef: '§6.1.4.3.3.1 区域一：基础信息'
    },
    {
      id: 'gov-kp-exp-01',
      selector: '#btnEcEntry',
      position: 'bottom-left',
      title: '重点场所清单导出',
      category: '交互说明',
      categoryColor: 'info',
      description: '卡片视图页头「导出记录」打开全政府端统一任务中心；「批量导出」打开二级条件弹窗，支持领域/区域/场所名称/状态/码色/现实与极端风险筛选。导出 16 列按 c.docx 重点场所模板，异步打包完成后下载。',
      prdRef: '6.2.4.9 数据导出'
    },
    {
      id: 'gov-kp-exp-02',
      selector: '#btnEcEntryDrill',
      position: 'bottom-left',
      title: '下钻范围导出',
      category: '业务规则',
      categoryColor: 'warning',
      description: '下钻到某领域后，导出范围为当前领域 + 区划树选中街道/社区 + 页面筛选；返回卡片视图后恢复为全部重点场所领域。',
      prdRef: '6.2.4.9 数据导出'
    }
  ],

  // ========== 政府端 - 重点场所管理 ==========
  'government/key-place': [
    {
      id: 'gov-kp-001',
      selector: '#placeModal .modal-header',
      position: 'top-right',
      title: '新增/编辑重点场所弹窗',
      category: '交互说明',
      categoryColor: 'info',
      description: '政府端继承超管端重点场所新增/编辑交互。弹窗业务区块使用蓝灰层级底与页面背景区分，表格和输入内容保持白底以保证可读性。',
      prdRef: '§6.2.4.3 / §6.1.4.3 重点场所新增/编辑'
    },
    {
      id: 'gov-kp-002',
      selector: '#fRegionTrigger',
      position: 'top-right',
      title: '四级级联区划选择器',
      category: '业务规则',
      categoryColor: 'warning',
      description: '区划选择器支持 4 级级联（区→街道→社区→网格）。选社区后弹窗不关闭，显示网格列；选网格后弹窗关闭。数据从 district-data.js 共享，与超管端一致。',
      prdRef: '§6.2.4.3.7.2 区划选择'
    },
    {
      id: 'gov-kp-003',
      selector: '#placeResponsibilitySection',
      position: 'top-right',
      title: '责任主体配置（分支式设计）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '分支式统一配置（V7.0.60+）：顶部类型选择器（企业方/政府方）可自由切换，与关联企业解耦。企业方整改不设整改人下拉（显示引导文案），从关联企业中单选责任方，责任落到企业维度，具体整改人员由企业端安全管控对象管理配置。政府方整改保留整改人下拉，取数源=当前登录单位（V7.0.62+，复用领域监管视角默认应急局），联动其「隐患责任配置」粒度——配到科室级默认"科室名（全员）"+全科可改选，配到人员级仅列已配置人员默认第一个，未配置默认为空不回退。保存时校验企业方须关联≥1家企业且仅1家责任方（BR-DOM-KP-34）。',
      prdRef: '§6.2.4.3.3.4 责任主体配置'
    },
    {
      id: 'gov-kp-004',
      selector: '#placeBasicSection',
      position: 'top-right',
      title: '基础信息区块层级',
      category: '验收标准',
      categoryColor: 'danger',
      description: '基础信息区为弹窗首个区块，场所名称为首项；区块不得使用与弹窗背景冲突的纯白底，需通过浅蓝灰底、边框和标题色条体现层级。',
      prdRef: '§6.1.4.3.3.1 区域一：基础信息'
    }
  ],

  // ========== 超管端 - 企业基本信息管理 ==========
  'super-admin/ent-manage': [
    {
      id: 'sa-ent-001',
      selector: '.page-container',
      position: 'top-right',
      title: '页面布局（形态基线）',
      category: '交互说明',
      categoryColor: 'info',
      description: '单列布局（2026-12-13 形态基线：左侧导航树与统计卡片已移除），自上而下为筛选卡 → 列表卡；区划/领域筛选进查询条件（归属网格四级级联、安全场景标签二级级联），列表总数由分页条承接。',
      prdRef: '超管端/企业信息管理-PRD §3.1（V1.5 形态基线）'
    },
    {
      id: 'sa-ent-003',
      selector: '.filter-card',
      position: 'top-right',
      title: '筛选区（六项）',
      category: '交互说明',
      categoryColor: 'info',
      description: '六项筛选：企业名称、统一社会信用代码（文本）、码色状态、启用状态（下拉）、安全场景标签（二级级联多选带面板搜索）、归属网格（四级区划级联带面板搜索）。字段名+全角冒号+控件 240×32；下拉变更立即查询、文本 Enter 查询；查询主按钮、重置次按钮（重置清空全部条件）。',
      prdRef: '超管端/企业信息管理-PRD §3.1 筛选条件（V1.5 六项）'
    },
    {
      id: 'sa-ent-004',
      selector: '.list-panel',
      position: 'top-right',
      title: '企业列表（18 列宽表）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '18 列宽表（2026-12-13 列序定案）：勾选 / 序号 / 企业名称三列冻结（左），统一社会信用代码、码色状态、安全场景标签（多标签全展示）、启用状态（toggle 即切）、归属网格、经营详细地址、法定代表人、联系电话、场所/危险源/检查表数量三列（读统一演示源真实数据）、行业/专业/属地监管单位三列（保存值优先+跨身份去重）、操作。单元格截断悬浮显示全文。',
      prdRef: '超管端/企业信息管理-PRD §3.1 列表字段（V1.4 列序定案）'
    },
    {
      id: 'sa-ent-008',
      selector: '.list-actions',
      position: 'top-right',
      title: '标题行按钮组（2.0 导出范式）',
      category: '交互说明',
      categoryColor: 'info',
      description: '标题下一行右对齐按钮组：「+ 新增企业」主按钮、「审批列表」（角标=待审批数）、「批量导入」、「下载清单」（带后台打包角标，打开导出任务中心）、「导出」（发起导出弹窗：企业清单 xlsx / 企业二维码 zip 双选项卡）、「列设置(15)」（业务列显隐，勾选/序号/操作恒显）。',
      prdRef: '超管端/企业信息管理-PRD §3.1 操作栏 + 通用导出规则 §3.1/§3.2'
    },
    {
      id: 'sa-ent-005',
      selector: '#addModal',
      position: 'top-right',
      title: '新增企业弹窗',
      category: '交互说明',
      categoryColor: 'info',
      description: '弹窗宽度 800px，单页表单布局，以分区标题分隔 3 区：基本信息、领域与监管、账号信息。modal-body 区域独立滚动。关联领域小类多选，第一个选择的领域小类默认作为主领域小类；监管单位由归属网格和领域小类配置自动计算，只读展示。',
      prdRef: '6.1.3.3.2 新增/编辑'
    },
    {
      id: 'sa-ent-006',
      selector: '#editModal',
      position: 'top-right',
      title: '编辑企业弹窗',
      category: '业务规则',
      categoryColor: 'warning',
      description: '编辑弹窗 2 区（基本信息、领域与监管），无账号信息区。统一社会信用代码不可修改（disabled）；归属网格不可修改（disabled），变更归属网格需走停用+新建流程。',
      prdRef: '6.1.3.3.2 新增与编辑差异'
    },
    {
      id: 'sa-ent-007',
      selector: '#auditModal',
      position: 'top-right',
      title: '审批单列表弹窗',
      category: '业务规则',
      categoryColor: 'warning',
      description: '标题显示当前待审批数量，如「审批单列表（3条待审批）」。列：企业名称、统一社会信用代码、申请类型（注册/企业名称变更/停用）、审批单状态（待审批/已通过/已驳回）、申请时间、操作（通过/驳回）。仅待审批状态可操作，驳回需填写原因。',
      prdRef: '6.1.3.3.4 审核流程'
    }
  ],

  // ========== 超管端 - 政府端组织架构管理 ==========
  'super-admin/gov-org': [
    {
      id: 'sa-go-001',
      selector: '#breadcrumb',
      position: 'top-right',
      title: '页面布局',
      category: '交互说明',
      categoryColor: 'info',
      description: '左树右表双栏布局。左侧组织树展示区→单位→科室 3 级（科室为末级，不可再下挂），右侧展示统计卡、单位/科室详情和操作区。组织树仅保留展开/收起全部按钮且右对齐。',
      prdRef: '6.1.1.3 页面设计'
    },
    {
      id: 'sa-go-002',
      selector: '.stat-cards',
      position: 'top-right',
      title: '统计卡区',
      category: '验收标准',
      categoryColor: 'danger',
      description: '展示单位数、科室数、账号数等关键指标。模拟数据仅保留南山区及指定单位，区级节点新增组织时锁定所属区划并隐藏上级组织字段。',
      prdRef: '6.1.1.3 统计卡'
    },
    {
      id: 'sa-go-003',
      selector: '#detailBody',
      position: 'top-right',
      title: '单位/科室详情',
      category: '交互说明',
      categoryColor: 'info',
      description: '详情区按选中节点类型动态切换字段。区节点新增组织时锁定所属区划；区级节点隐藏编辑、删除按钮。删除前强校验组织下是否有用户账号。',
      prdRef: '6.1.1.3 详情 / 6.1.1.4 业务规则'
    },
    {
      id: 'sa-go-004',
      selector: '#detailActions',
      position: 'top-right',
      title: '操作按钮',
      category: '业务规则',
      categoryColor: 'warning',
      description: '操作按钮按节点类型和权限互斥显示：新增下级、编辑、删除。删除需二次确认，且强校验组织下用户账号，存在账号时阻断并列举待办项。',
      prdRef: '6.1.1.4 业务规则 / 6.1.1.5 权限控制'
    }
  ],

  // ========== 超管端 - 人员账号管理 ==========
  'super-admin/gov-user': [
    {
      id: 'sa-gu-001',
      selector: '#breadcrumb',
      position: 'top-right',
      title: '页面布局',
      category: '交互说明',
      categoryColor: 'info',
      description: '左树右表双栏布局。左侧组织树同源 §6.1.1，右侧展示统计卡、筛选区、列表。支持新增/编辑/删除/详情/重置密码；审批列表 badge 显示待审批数，支持批量导入。',
      prdRef: '6.1.2.3 页面设计'
    },
    {
      id: 'sa-gu-002',
      selector: '.stat-cards',
      position: 'top-right',
      title: '统计卡区',
      category: '验收标准',
      categoryColor: 'danger',
      description: '展示人员总数、启用、停用、待审批等关键指标。统计卡样式与超管端企业基本信息一致：色条指示器、无 emoji、数字突出。',
      prdRef: '6.1.2.3 统计卡'
    },
    {
      id: 'sa-gu-003',
      selector: '.filter-card, .filter-bar',
      position: 'top-right',
      title: '筛选区',
      category: '交互说明',
      categoryColor: 'info',
      description: '按关键字、所属单位/科室、角色、状态等筛选。查询控件宽度高度统一，默认提供查询+重置按钮。',
      prdRef: '6.1.2.3 筛选区 / 通用查询字段规范'
    },
    {
      id: 'sa-gu-004',
      selector: '#editModal',
      position: 'top-right',
      title: '新增/编辑弹窗',
      category: '业务规则',
      categoryColor: 'warning',
      description: 'leaderId 在 openEditModal 回填，saveUser 双分支持久化。BR-GOV-10 onDeptChange 科室选择时管理部门默认勾选；BR-GOV-12 批量删除待办校验，blockedUsers 阻断并列举待办项。',
      prdRef: '6.1.2.4 业务规则 BR-GOV-10/12'
    },
    {
      id: 'sa-gu-005',
      selector: '#deleteModal',
      position: 'top-right',
      title: '删除二次确认',
      category: '业务规则',
      categoryColor: 'warning',
      description: '删除前强校验用户是否有待办任务（检查记录、隐患复核、审批单等），存在待办时阻断删除并列举待办项，避免账号删除导致业务数据孤立。',
      prdRef: '6.1.2.4 BR-GOV-12 批量删除待办校验'
    }
  ],

  // ========== 超管端 - 领域小类管理 ==========
  'super-admin/domain-manage': [
    {
      id: 'sa-dm-001',
      selector: '#breadcrumb',
      position: 'top-right',
      title: '页面布局',
      category: '交互说明',
      categoryColor: 'info',
      description: '领域小类管理按行业大类（工业制造、城市运行、建设工程、危险化学品、交通运输、公共场所、其他）组织，每个行业大类下挂载领域小类。支持业态模式（基础/项目/特殊/其他）配置。',
      prdRef: '6.1.5 功能概述'
    },
    {
      id: 'sa-dm-002',
      selector: '.domain-list, .domain-card',
      position: 'top-right',
      title: '领域小类列表',
      category: '业务规则',
      categoryColor: 'warning',
      description: '领域小类为政府端领域监管、企业端安全管控对象、检查库管理的上游数据源。业态模式=基础模式的领域小类用于企业基本信息关联；项目/特殊/其他模式对应不同管控对象类型。',
      prdRef: '6.1.5.2 业态模式与对象类型映射'
    },
    {
      id: 'sa-dm-003',
      selector: '#checklistModal',
      position: 'top-right',
      title: '检查表配置弹窗',
      category: '交互说明',
      categoryColor: 'info',
      description: '为领域小类配置检查表模板、检查周期（日/周/月/季度）、适用范围、责任人、责任科室。一个领域可配置多套检查表，默认频次对该领域全部管控对象生效，可单独覆盖。',
      prdRef: '6.1.5.x 检查表配置 / 6.2.2.3 Tab2 检查表配置'
    },
    {
      id: 'sa-dm-004',
      selector: '#checklistLibModal',
      position: 'top-right',
      title: '检查库管理',
      category: '业务规则',
      categoryColor: 'warning',
      description: '检查库为检查表模板的上游，支持动态表单配置（§6.1.5.9）。检查项支持单选/多选/文本/数值/图片等题型，检查表模板从检查库引用生成。',
      prdRef: '6.1.5.9 动态表单配置'
    },
    {
      id: 'sa-dm-005',
      selector: '#checkitemList',
      position: 'top-right',
      title: '检查项列表',
      category: '验收标准',
      categoryColor: 'danger',
      description: '检查项按分组组织，支持排序、启停、必填标记。检查项变更影响下游所有引用该模板的检查表配置和已生成的检查任务。',
      prdRef: '6.1.5.9 检查项管理'
    }
  ],

  // ========== 政府端 - 企业基本信息 ==========
  'government/ent-manage': [
    {
      id: 'gov-ent-001',
      selector: '#breadcrumb',
      position: 'top-right',
      title: '页面布局',
      category: '交互说明',
      categoryColor: 'info',
      description: '政府端企业基本信息用于管理本单位有权限的企业基础信息、经营信息、监管关系、安全码状态与风险等级。支持多维筛选、详情查看、新增企业、编辑企业、停用/逻辑删除、批量导入/导出、行业统计、高级查询。',
      prdRef: '6.2.7 功能概述'
    },
    {
      id: 'gov-ent-002',
      selector: '.stat-cards',
      position: 'top-right',
      title: '统计卡区',
      category: '验收标准',
      categoryColor: 'danger',
      description: '展示辖区企业总数、启用、待审批、停用等指标，仅统计本单位权限范围内的企业。统计卡样式与超管端一致。',
      prdRef: '6.2.7.3 统计卡'
    },
    {
      id: 'gov-ent-003',
      selector: '.filter-card, .filter-bar',
      position: 'top-right',
      title: '筛选区与高级查询',
      category: '交互说明',
      categoryColor: 'info',
      description: '基础筛选按企业名称、信用代码、归属网格、领域小类、状态等；高级查询支持按经营信息、监管关系、安全码色、风险等级等多维度组合查询。',
      prdRef: '6.2.7.3 筛选 / 高级查询'
    },
    {
      id: 'gov-ent-004',
      selector: '#addModal',
      position: 'top-right',
      title: '新增企业弹窗',
      category: '业务规则',
      categoryColor: 'warning',
      description: '政府端新增企业仅录入本单位权限范围内企业。弹窗分区与超管端一致（基本信息/领域与监管/账号信息），但监管单位按本单位职责范围自动计算。',
      prdRef: '6.2.7.3 新增/编辑'
    },
    {
      id: 'gov-ent-005',
      selector: '#auditModal',
      position: 'top-right',
      title: '审批单列表',
      category: '业务规则',
      categoryColor: 'warning',
      description: '政府端处理本单位权限范围内的审批单（注册、企业名称变更、停用）。审批通过/驳回与停用/逻辑删除文案对齐 §6.0 企业基本信息统一规则。',
      prdRef: '6.2.7.3 审核流程 / 6.0 统一规则'
    },
    {
      id: 'gov-ent-006',
      selector: '#archiveModal',
      position: 'top-right',
      title: '企业档案',
      category: '交互说明',
      categoryColor: 'info',
      description: '企业档案聚合展示企业基础信息、经营信息、关联领域小类、监管信息、账号信息、安全码档案、检查/隐患历史记录。政府端仅查看本辖区企业档案。',
      prdRef: '6.2.7.3 企业档案'
    },
    {
      id: 'gov-ent-exp-01',
      selector: '#btnEcEntry',
      position: 'bottom-left',
      title: '企业清单导出',
      category: '交互说明',
      categoryColor: 'info',
      description: '企业列表工具栏「导出记录」→ 统一任务中心 → 批量导出二级条件弹窗。导出 18 列：企业基础信息、区划、场所/危险源/检查表数量、三类监管单位、码色状态；补充筛选单位名称/信用代码/街道/状态/码色/安全场景标签。',
      prdRef: '6.2.2.9 数据导出'
    }
  ],

  // ========== 政府端 - 组织架构管理 ==========
  'government/gov-org': [
    {
      id: 'gov-go-001',
      selector: '#breadcrumb',
      position: 'top-right',
      title: '页面布局',
      category: '交互说明',
      categoryColor: 'info',
      description: '政府端组织架构管理仅展示本单位及下级单位/科室，不可跨单位管理。左树右表布局，组织树同源超管端 §6.1.1 但按本单位权限过滤。',
      prdRef: '6.2.8.3 组织架构管理（政府端）'
    },
    {
      id: 'gov-go-002',
      selector: '.stat-cards',
      position: 'top-right',
      title: '统计卡区',
      category: '验收标准',
      categoryColor: 'danger',
      description: '展示本单位下级单位数、科室数、账号数。统计口径仅本单位权限范围内。',
      prdRef: '6.2.8.3 统计卡'
    },
    {
      id: 'gov-go-003',
      selector: '#detailBody',
      position: 'top-right',
      title: '单位/科室详情',
      category: '交互说明',
      categoryColor: 'info',
      description: '详情区按选中节点类型动态切换。政府端可编辑本单位及下级组织信息，但不可修改上级组织。删除前强校验组织下用户账号。',
      prdRef: '6.2.8.3 详情 / 6.2.8.4 业务规则'
    },
    {
      id: 'gov-go-004',
      selector: '#confirmModal',
      position: 'top-right',
      title: '删除二次确认',
      category: '业务规则',
      categoryColor: 'warning',
      description: '删除组织需二次确认，强校验组织下用户账号和业务数据。政府端仅可删除本单位下级空组织。',
      prdRef: '6.2.8.4 业务规则 / 6.0.6 删除规则'
    }
  ],

  // ========== 政府端 - 人员账号管理 ==========
  'government/gov-user': [
    {
      id: 'gov-gu-001',
      selector: '#breadcrumb',
      position: 'top-right',
      title: '页面布局',
      category: '交互说明',
      categoryColor: 'info',
      description: '政府端人员账号管理复用 §6.1.2 交互，4 分布局（组织树+统计卡+筛选+列表）。仅管理本单位及下级组织内的人员账号，支持新增/编辑/删除/详情/重置密码；审批列表 badge 显示待审批数，支持批量导入。',
      prdRef: '6.2.8.4 人员账号管理（政府端）'
    },
    {
      id: 'gov-gu-002',
      selector: '.stat-cards',
      position: 'top-right',
      title: '统计卡区',
      category: '验收标准',
      categoryColor: 'danger',
      description: '展示本单位人员总数、启用、停用、待审批。统计口径仅本单位权限范围内，组织树展示下级单位（含 toggleSubUnit 展开）。',
      prdRef: '6.2.8.4 统计卡'
    },
    {
      id: 'gov-gu-003',
      selector: '#editModal',
      position: 'top-right',
      title: '新增/编辑弹窗',
      category: '业务规则',
      categoryColor: 'warning',
      description: 'BR-GOV-USER-03 saveUser 用 ownOrg.name 兼容下级单位；GOV_ORG 扩展 subUnits（龙华/民治街道办事处含 3 科室），所属单位下拉补下级单位，_updateStats/renderTable 识别 sub-unit id 聚合用户。',
      prdRef: '6.2.8.4 BR-GOV-USER-03'
    },
    {
      id: 'gov-gu-004',
      selector: '#approvalModal',
      position: 'top-right',
      title: '审批列表',
      category: '业务规则',
      categoryColor: 'warning',
      description: '政府端审批列表处理本单位人员账号注册、变更、停用审批单。审批通过后账号生效，驳回需填写原因。',
      prdRef: '6.2.8.4 审核流程'
    },
    {
      id: 'gov-gu-005',
      selector: '#deleteModal',
      position: 'top-right',
      title: '删除二次确认',
      category: '业务规则',
      categoryColor: 'warning',
      description: '删除前强校验用户是否有待办任务（检查记录、隐患复核、审批单等），存在待办时阻断删除并列举待办项。政府端仅可删除本单位及下级组织内的人员账号。',
      prdRef: '6.2.8.4 BR-GOV-USER 删除校验'
    }
  ],

  // ========== 移动端 ==========
  'mobile/login': [
    {
      id: 'm-login-001',
      selector: '.login-tabs',
      position: 'top-right',
      title: '端类型切换',
      category: '交互说明',
      categoryColor: 'info',
      description: '登录页顶部 Tab 切换政府端/企业端。两端数据域完全隔离，切换需退出重登（不在设置页提供快捷切换）。政府端填写手机号+密码+验证码；企业端填写手机号+密码+验证码。',
      prdRef: '6.5.2 登录与注册'
    },
    {
      id: 'm-login-002',
      selector: '.login-card',
      position: 'top-right',
      title: '登录表单',
      category: '业务规则',
      categoryColor: 'warning',
      description: '登录卡片包含：账号/手机号输入框、密码输入框（带眼睛切换）、验证码输入框+图形验证码、登录按钮。登录按钮在三个字段都填写后激活（深蓝）。',
      prdRef: '6.5.2 登录与注册'
    },
    {
      id: 'm-login-003',
      selector: '#view-first-login',
      position: 'top-right',
      title: '首次登录改密',
      category: '业务规则',
      categoryColor: 'warning',
      description: '首次登录强制修改初始密码，需输入原密码+新密码+确认新密码，新密码不少于8位含数字字母组合。改密成功后跳转工作台。',
      prdRef: '6.5.2 BR-MOB-LOGIN-02 首次改密'
    }
  ],

  'mobile/workbench': [
    {
      id: 'm-wb-001',
      selector: '.wb-body',
      position: 'top-right',
      title: '工作台首页',
      category: '交互说明',
      categoryColor: 'info',
      description: '登录后的功能入口页。自上而下三个卡片：常用功能（7 项）、安全知识库（6 项）、监测预警（3 项）。不再显示企业名称、角色和今日待办统计。',
      prdRef: '6.5.7 工作台'
    },
    {
      id: 'm-wb-002',
      selector: '.wb-card',
      position: 'top-right',
      title: '功能卡片',
      category: '业务规则',
      categoryColor: 'warning',
      description: '三个卡片模块：常用功能、安全知识库、监测预警。原「安全档案」卡片已去掉；知识库和监测预警在 other 模式下隐藏。',
      prdRef: '6.5.7 工作台'
    },
    {
      id: 'm-wb-003',
      selector: '.wb-grid',
      position: 'top-right',
      title: '常用功能',
      category: '业务规则',
      categoryColor: 'warning',
      description: '常用功能 7 个入口：码上排查、码上作业、隐患整改、检查记录、动态赋码、我的隐患、我的检查。码上排查进检查表；隐患整改、我的隐患进我的隐患；检查记录进检查记录页；我的检查进我的检查；码上作业、动态赋码暂无页面，点击不跳转。图标为样例图片 48px 圆角方块。知识库 6 项与监测预警 3 项同样暂不跳转。',
      prdRef: '6.5.7 工作台'
    },
    {
      id: 'm-wb-004',
      selector: '#wbCommonGrid',
      position: 'top-right',
      title: 'Session 驱动常用功能（V1.2 新增）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '常用功能网格由 MobilePageConfig.getWorkbenchConfig() 按 portalType+mode 重绘：政府端与企业端 basic/project/special 使用上述 7 项样例图标；other 模式为巡查记录、问题上报、任务管理、劝导记录 4 项（无样例图标，回退为表情图标）。页面 HTML 中的 7 项是 basic 默认。配置中的 archiveSectionTitle 因页面已无安全档案标题元素而不再生效。',
      prdRef: '6.5.7 工作台 / 重构方案 §3.5 other 模式'
    }
  ],

  'mobile/scan': [
    {
      id: 'm-scan-001',
      selector: '.scan-frame',
      position: 'top-right',
      title: '扫码识别',
      category: '交互说明',
      categoryColor: 'info',
      description: '调起摄像头扫描安全码（企业码/场所码/危险源码/重点场所码）。识别成功后加载对应检查表，进入码上排查流程。',
      prdRef: '6.3.3 BR-INS-01 扫码触发检查'
    }
  ],

  'mobile/check-list': [
    {
      id: 'm-cl-001',
      selector: '.cl-info-card',
      position: 'top-right',
      title: '检查信息',
      category: '交互说明',
      categoryColor: 'info',
      description: '显示当前管控对象（安全管控对象名称、位置信息）、检查时间（自动填充当前时间）、检查人。从来源码页面自动带入对象信息。',
      prdRef: '6.3.4 检查信息'
    },
    {
      id: 'm-cl-002',
      selector: '.cl-card',
      position: 'top-right',
      title: '检查表选择',
      category: '业务规则',
      categoryColor: 'warning',
      description: '列出该管控对象适用的检查表。系统推荐项标记"系统推荐"蓝色徽章。状态分待排查（yellow）/已排查（green，左侧绿色竖条）。点击卡片进入 check-execute 执行排查。',
      prdRef: '6.3.4 检查表推荐 BR-INS-02'
    }
  ],

  'mobile/check-detail': [
    {
      id: 'm-cd-001',
      selector: '.cd-card',
      position: 'top-right',
      title: '检查记录详情',
      category: '交互说明',
      categoryColor: 'info',
      description: '查看历史检查记录详情：检查表名称、检查人、检查时间、各检查项结果（合格/不合格/不适用）、附件照片、备注。',
      prdRef: '6.3.6 检查记录详情'
    }
  ],

  'mobile/my-hazards': [
    {
      id: 'm-mh-001',
      selector: '.mh-bar',
      position: 'top-right',
      title: '隐患统计条',
      category: '交互说明',
      categoryColor: 'info',
      description: '顶部统计条显示我排查的隐患分布：待整改（red）、整改中（yellow）、已整改（green）。下方为隐患卡片列表。',
      prdRef: '6.3.7 隐患统计'
    },
    {
      id: 'm-mh-002',
      selector: '.mh-filter-chip',
      position: 'top-right',
      title: '状态筛选',
      category: '业务规则',
      categoryColor: 'warning',
      description: '状态筛选标签：待整改/整改中/已整改。点击切换显示对应状态隐患。待整改为 red（红色），整改中为 orange（橙色），已整改为 green（绿色）。',
      prdRef: '6.3.7 状态术语 BR-HAZ-01'
    },
    {
      id: 'm-mh-003',
      selector: '.mh-card',
      position: 'top-right',
      title: '隐患卡片',
      category: '业务规则',
      categoryColor: 'warning',
      description: '卡片显示隐患类型、安全管控对象、整改状态、整改期限。点击进入隐患详情。状态颜色与统计条一致。',
      prdRef: '6.3.7 隐患列表'
    }
  ],

  'mobile/hazard-detail': [
    {
      id: 'm-hd-001',
      selector: '#hazardInfoCard',
      position: 'top-right',
      title: '隐患基本信息',
      category: '交互说明',
      categoryColor: 'info',
      description: '隐患编号、隐患类型、隐患等级、发现时间、整改期限、整改责任人、隐患描述、隐患图片。PRD §6.5.11。',
      prdRef: '6.5.11 隐患详情与填写整改'
    },
    {
      id: 'm-hd-002',
      selector: '#hazardTimeline',
      position: 'top-right',
      title: '处理时间线',
      category: '业务规则',
      categoryColor: 'warning',
      description: '隐患发现→整改分配→整改中→整改完成→复核确认。已完成=绿点、当前=蓝点、未到=灰点；提交整改后「整改中」转完成、「整改完成」转当前。PRD §6.5.11。',
      prdRef: '6.5.11 隐患详情与填写整改'
    },
    {
      id: 'm-hd-003',
      selector: '#rectifyCard',
      position: 'top-right',
      title: '整改入口（移动端）',
      category: '业务逻辑',
      categoryColor: 'success',
      description: '移动端承接整改操作：整改状态标签 + 「填写整改」按钮。PC 端不提供整改入口。提交成功后状态变待验收，按钮区替换为已提交提示。PRD §6.5.11 / BR-ENT-HF-03。',
      prdRef: '6.5.11 隐患详情与填写整改'
    },
    {
      id: 'm-hd-004',
      selector: '#rectifyDrawer',
      position: 'top-right',
      title: '填写整改抽屉',
      category: '业务逻辑',
      categoryColor: 'success',
      description: '底部抽屉：整改措施、整改结果、整改完成日期（默认当天）必填；整改照片最多 5 张(JPG/PNG/WEBP，单张≤5MB)；备注选填。校验不通过字段红框提示；提交后状态→待验收、清除逾期。PRD §6.5.11 / BR-ENT-HF-03/06。',
      prdRef: '6.5.11 隐患详情与填写整改'
    }
  ],

  'mobile/hazard-stats': [
    {
      id: 'm-hs-001',
      selector: '.hs-summary',
      position: 'top-right',
      title: '隐患统计',
      category: '交互说明',
      categoryColor: 'info',
      description: '数据接统一隐患池（现场检查上报隐患自动进入统计）。统计范围按码层级：企业码/项目码/重点场所码=主体全量（自查+政府巡查+专项），场所码/危险源码=仅当前对象。总数等于一般隐患与重大隐患之和。每张等级卡的已整改加未整改等于该等级总数，进度等于已整改除以该等级总数；已整改=状态为已完成的记录。',
      prdRef: '6.5.3.2 隐患统计（首页企业码-PRD V1.7 §3.10）'
    },
    {
      id: 'm-hs-002',
      selector: '.hs-rank',
      position: 'top-right',
      title: '分布排名',
      category: '业务规则',
      categoryColor: 'warning',
      description: '主体级视图按场所分布、按危险源分布切换；挂主体自身（不挂场所/危险源）的记录在两个分布中单列「企业主体/项目主体」行（行名随入口）。场所码/危险源码入口为对象级视图，固定按检查来源分布（日常自查/政府巡查/专项检查）。隐患数、整改数、整改率切换排序和右侧数字。',
      prdRef: '6.5.3.2 隐患统计（首页企业码-PRD V1.7 §3.10）'
    }
  ],

  'mobile/task-list': [
    {
      id: 'm-tl-001',
      selector: '.tl-stat-row',
      position: 'top-right',
      title: '任务统计',
      category: '交互说明',
      categoryColor: 'info',
      description: '统计卡展示任务总数、待执行、执行中、已完成、已逾期；点击可快速筛选对应状态任务，已逾期统计卡红色高亮。',
      prdRef: '§6.2.4.9 移动端任务列表（执行端）'
    },
    {
      id: 'm-tl-002',
      selector: '.tl-card',
      position: 'top-right',
      title: '任务卡片',
      category: '业务规则',
      categoryColor: 'warning',
      description: '卡片显示任务标题、类型标签（履职任务/隐患整改/专项任务）、来源、管控对象、相对截止时间（今天/N天后/超期N天）、操作按钮；已逾期卡片红底背景强调。',
      prdRef: '§6.2.4.9 移动端任务列表（执行端）'
    }
  ],

  'mobile/enterprise-code': [
    {
      id: 'm-ec-001',
      selector: '.ec-code-card',
      position: 'top-right',
      title: '企业码详情',
      category: '交互说明',
      categoryColor: 'info',
      description: '显示企业基本信息：企业名称、统一社会信用代码、所属领域、审批单位、码色（green/yellow/red）。码色实时反映企业安全状况。',
      prdRef: '6.3.11 企业码'
    },
    {
      id: 'm-ec-002',
      selector: '#panel0',
      position: 'top-right',
      title: '安全管控统计',
      category: '业务规则',
      categoryColor: 'warning',
      description: '企业码下挂载场所码和危险源码。管控对象按码色统计（绿色/黄色/红色），码色按上下级关联计算（异常占比>20%码色变黄）。',
      prdRef: '6.3.11 BR-CODE-01 上下关联'
    },
    {
      id: 'm-ec-003',
      selector: '#homeEntityName',
      position: 'top-right',
      title: 'Session 驱动差异化（V1.2 新增）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '首页企业名固定按样例「深圳市天道医药有限公司」展示，不被登录会话身份覆盖。其余按 MobileSession 的 portalType 和 activeDomainId 动态渲染：政府端显示监管码+监管单位名称，企业端根据 mode（basic/project/special/other）显示企业码/项目码/场所码/管理码。码边框颜色、统计数据、快捷入口均按模式差异化。由 js/mobile-page-config.js 提供配置数据。',
      prdRef: '重构方案 §3.3 页面差异化策略'
    },
    {
      id: 'm-ec-004',
      selector: '#ecCalendar',
      hideInGov: true,
      position: 'top-right',
      title: '码色日历（仅企业模式）',
      category: '交互说明',
      categoryColor: 'info',
      description: '按月展示企业每日码色（绿/黄/红方块），未来日期置灰，可前后翻月（不可翻到未来月）。今天不默认选中。点击任一有码色的日期，直接下钻至「异常记录」页并显示所点那天的数据（携带企业名称+所点日期，写入 codeChangeViewDate）；点二维码进入则默认显示当天。',
      prdRef: '6.5.12 异常记录'
    }
  ],

  'mobile/place-code': [
    {
      id: 'm-pc-001',
      selector: '.pc-info',
      position: 'top-right',
      title: '场所码详情',
      category: '交互说明',
      categoryColor: 'info',
      description: '显示场所信息：场所名称、所属企业、位置、负责人、码色。顶部显示"上级：企业名称（企业码）"可点击返回上级。',
      prdRef: '6.3.12 场所码'
    },
    {
      id: 'm-pc-002',
      selector: '.pc-hazard-stats',
      position: 'top-right',
      title: '隐患统计',
      category: '业务规则',
      categoryColor: 'warning',
      description: '统计该场所下的隐患：待整改/整改中/已整改。状态术语统一使用"待整改"（非"未整改"）。点击查看隐患列表。',
      prdRef: '6.3.12 BR-HAZ-01 状态术语'
    }
  ],

  'mobile/hazard-code': [
    {
      id: 'm-hc-001',
      selector: '.hc-info',
      position: 'top-right',
      title: '危险源码详情',
      category: '交互说明',
      categoryColor: 'info',
      description: '显示危险源信息：名称、等级（重大/较大/一般）、R值、责任部门、所属场所、码色。不显示上级场所。',
      prdRef: '6.3.13 危险源码'
    },
    {
      id: 'm-hc-002',
      selector: '.hc-meta',
      position: 'top-right',
      title: '危险源元数据',
      category: '业务规则',
      categoryColor: 'warning',
      description: '危险源等级标签：重大（red红色）、较大（orange）、一般（yellow）。R值反映风险分级。状态术语统一使用"待整改"。',
      prdRef: '6.3.13 BR-HAZ 等级配色'
    }
  ],

  'mobile/code-change': [
    {
      id: 'm-cc-001',
      selector: '.stats-section',
      position: 'top-right',
      title: '六维状态环形图',
      category: '交互说明',
      categoryColor: 'info',
      description: '六段环形图对应六个影响维度：履职检查、隐患整改、上下关联、调度处置、主动赋码、监测预警。每段颜色表示该维度状态（绿=正常/黄/红=异常）。点击扇区切换下方明细。环中心显示选中维度名+状态（仅"正常/异常"两种文案，颜色随最高异常码色）。左上角为码色二维码图标+管控对象名称，图标颜色=汇总码色（六维取最高）。码色采用官方设计稿色值：绿#12C16E/黄#FFD838/红#FF071B。环形图与轮播之间显示更新时间：当天带时分，历史日期仅年月日。',
      prdRef: '6.5.12 异常记录'
    },
    {
      id: 'm-cc-003',
      selector: '.stats-header-cal',
      position: 'bottom-right',
      title: '码色日历抽屉',
      category: '交互说明',
      categoryColor: 'info',
      description: '点击右上角日历图标，底部抽屉弹出码色日历（与首页企业码日历一致，每日码色方块）。支持左右翻月、点击年月标题展开年/月选择面板。选择日期后整页切换为该日数据：绿码日六维全部正常、明细全部空态。记住上次所选日期；从企业码/场所码/危险源码二维码或首页日历进入时默认显示当天。',
      prdRef: '6.5.12 异常记录'
    },
    {
      id: 'm-cc-002',
      selector: '.carousel',
      position: 'top-right',
      title: '维度轮播切换',
      category: '业务规则',
      categoryColor: 'warning',
      description: '固定3槽轮播：左=前一维度、中=选中维度、右=后一维度。点左/右卡片循环切换，选中居中高亮。无数据维度显示"暂无数据"空态。',
      prdRef: '6.5.12 异常记录'
    },
    {
      id: 'm-cc-004',
      selector: '.threshold-tip',
      position: 'top-right',
      title: '上下关联分组',
      category: '业务规则',
      categoryColor: 'warning',
      description: '对象视角（企业码/场所码/危险源码进入）：分「下属场所异常码」「下属危险源异常码」两组，阈值=场所+危险源异常占比（示例 3/7≈43%>40%）。个人码视角（「我的」个人码二维码进入，携带 codeChangePerspective=personal）：分「下属人员异常码」「负责区域异常码」两组——下属人员取企业用户表员工层（当前赵六·红），负责区域取本人负责的场所/危险源（王五：1号生产车间红、材料仓库黄、电动车充电区红），阈值提示并列两组占比（1/1 100%、3/4 75%）。两组只列非绿对象，维度状态=组内最高异常码色（BR-CC-01）；对象入口进入时清除个人码视角标记。',
      prdRef: '6.5.12 异常记录'
    }
  ],

  'mobile/control-list': [
    {
      id: 'm-ctrl-001',
      selector: '.cl-header-tabs',
      position: 'top-right',
      title: '管控列表页签',
      category: '交互说明',
      categoryColor: 'info',
      description: '顶部两个页签，白底固定在顶部，文案按会话分流：gov 会话=「管控对象 / 单位人员」；企业会话=「风险列表 / 企业人员」。gov 管控对象按「行业大类→领域小类→管控对象」三级呈现（2026-12-16 三级化）：行业大类白卡折叠（默认展开第一个、其余收起）、领域小类行带领域管控状态标识（二维码形态图标，码色=异常占比汇总：>20% 黄/>40% 红，对齐公共规范 §5.2.1 企业码口径）与下钻箭头、点行进对象列表下钻页；企业视角按场所/危险源分组展示卡片：场所卡可展开危险源子卡，另有独立危险源卡和不可展开的独立场所卡，每张卡显示名称、责任人和跟随码色的二维码图标。单位人员按角色分层展示人员卡。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.1（V1.7）'
    },
    {
      id: 'm-ctrl-002',
      selector: '.cl-sub-tab',
      position: 'top-right',
      title: '人员角色分层',
      category: '业务规则',
      categoryColor: 'warning',
      description: '单位人员页签下三层角色切换：主要负责人、安全管理人员、从业人员，选中态为蓝色文字加下划线。人员卡显示姓名、岗位 · 角色和码色徽标，点击进入「我的」页。切换角色只显示该层人员。人员取企业端同套数据：主要负责人=企业档案法定代表人李锂（绿）；安全管理人员=用户表管理层李四（技术经理·绿）、王五（安全主管·黄）；从业人员=用户表员工层赵六（工程师·红），不另编样例人名。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.1（V1.7）'
    },
    {
      id: 'm-ctrl-003',
      selector: '#filterAreaRisk',
      position: 'top-right',
      title: '码色筛选（双视角分流）',
      category: '业务规则',
      categoryColor: 'warning',
      description: 'gov 会话（2026-12-16 三级化）：单行码色筛选「全部 (n) / 红码 / 黄码 / 绿码」，全部带计数对齐真实系统；计数=全量对象统计（与行业大类计数口径一致，BR-GOV-CL-03），筛选仅控显隐不改计数——无匹配码色对象的领域小类行隐藏、无可显小类的大类整组隐藏；筛选状态写入 clColorFilter，下钻页 domain-objects.html 继承共享。企业视角为两组筛选标签：场所 (5) 与危险源 (2)，各自后跟红码/黄码/绿码数量，数量由当前列表卡片实时统计（syncRiskCounts）：场所 5 = 红 1（1号生产车间）+ 黄 1（材料仓库）+ 绿 3；危险源 2 = 红 1（电动车充电区）+ 绿 1（危化品存储柜）；选中类型再加码色后只显示该类型下这些码色的卡片。企业人员页签的筛选（全部 4 / 红 1 / 黄 1 / 绿 2）只切换选中态，不过滤下方人员卡片。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.1/BR-GOV-CL-03（V1.7）'
    },
    {
      id: 'm-ctrl-004',
      selector: '#listSearchInput',
      position: 'top-right',
      title: 'Session 驱动搜索占位（V1.2 新增）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '搜索框占位按 session 模式变化：政府端「搜索监管对象名称」；企业端 basic/project/special/other 分别为「搜索安全管控对象名称 / 项目管控对象名称 / 场所管控对象名称 / 管控对象名称」。切到企业人员页签时显示「请输入姓名」。由 MobilePageConfig.getListConfig().searchPlaceholder 提供，页面原占位「请输入场所码或危险源」仅在未加载配置时兜底。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.1（V1.7）'
    }
  ],

  'mobile/domain-objects': [
    {
      id: 'm-do-001',
      selector: '#doFilter',
      position: 'top-right',
      title: '搜索即筛 + 码色筛选（继承主列表）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '搜索框即输即筛：按对象名/负责人 contains 匹配（本页做实，主列表搜索框为摆设），与码色筛选叠加过滤、仅控显隐不改计数；无匹配时空态=插画图例（对齐异常记录 empty-state 形态，复用 images/empty-data.png）。码色筛选初始化继承主列表 control-list 的选择（localStorage clColorFilter 共享读写）：主列表选「红码」后下钻进来直接只显红码对象；本页变更筛选写回同一键，返回主列表分组显隐跟随（BR-GOV-CL-12）。计数=该领域小类对象全量统计（与主列表口径一致）。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.1/§3.2（V1.8）'
    },
    {
      id: 'm-do-002',
      selector: '#doBody',
      position: 'top-right',
      title: '管控对象卡（组头领域类型+码色QR左置）',
      category: '交互说明',
      categoryColor: 'info',
      description: '对象卡外套「小类名 (n) + 领域类型标签」折叠组头（默认展开可折叠；组内全部被筛选隐藏时组卡隐藏）。领域类型标签=领域小类 mode 映射码类型：企业码（蓝）/项目码（橙）/场所码（绿）/管理码（紫）——2026-12-16 拍板「不给每个对象标类型，给领域标类型」：对象卡不带类型标签，类型归属领域层。对象卡形态对齐实际系统截图：码色二维码大图（左）+对象名称+负责人行（下）+下钻箭头（右）；点击跳转类型由对象自身类型决定（企业/项目→企业码页、重点场所→重点场所码页，selectedCodeObject 读取即消费）。聚合/监管过滤口径与主列表同源（js/shared/gov-objects.js 单一实现，防双写漂移）。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.1/§3.2（V1.8）'
    },
    {
      id: 'm-do-003',
      selector: '.do-nav',
      position: 'top-right',
      title: '下钻传参（读取即消费）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '双入口：①主列表行业大类展开→领域小类行点击（点行/箭头下钻本页，来源标记 doFromSource=list）；②监管码首页领域小类统计行点击（视觉强化 20px 名称+38px 蓝数字，来源标记 home）——两入口进同一本页，只显该领域小类对象列表。点领域管控状态标识图标与点行同效进本页（领域码非实体码无展示页，2026-12-17 G5 定案）。传参 selectedDomainSubcat 进入即清除不残留（BR-GOV-CL-12）。**返回按来源分流**：首页进→返回回首页，列表进→返回回列表（外壳返回键走导航栈天然分流；页内自绘返回键按 doFromSource 一次性读取）。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.2/BR-GOV-CL-12（V1.8）'
    },
    {
      id: 'm-do-004',
      selector: '#doTabs',
      position: 'top-right',
      title: '双 Tab：统计看板（默认）| 对象列表',
      category: '交互说明',
      categoryColor: 'info',
      description: '白底圆角分段器，默认选中「统计看板」（看板在左——2026-12-17 对标实际系统「领域小类看板」截图拍板）。本页=政府端通用看板模块：菜单「领域看板」独立分组四入口（企业看板/项目看板/重点场所看板/劝导路口看板，2026-12-17 用户拍板）直达，domainDashboardMode seed 读取即消费→载入该模式候选第一个领域小类（企业=医药化工/项目=房屋建设工程/重点场所=电动自行车充电场所/劝导路口=劝导路口），页面内无模式切换按钮。mode 分流：basic=基础模式（企业）看板 7 区块做实；project/special/other=对应看板占位骨架（区块构成待实际系统截图对标，PRD §8 G6）。看板 7 区块同套数据真实投影：基础底数（企业总数+红黄绿四格）/场所与危险源底数（UNIFIED_PLACES/Hazards）/检查情况（企业检查|政府检查切换+时间档三档+履职完成率，UNIFIED_CHECK_RECORDS checkType 过滤）/隐患情况（donut 整改完成率+一般/重大/合计+未整改已整改，UNIFIED_HAZARD_RECORDS）/人员履职（领导/管理/员工三层+比例条，UNIFIED_USERS）/街道安全码专题统计（govStreetGroups 区划字典投影，行箭头下钻 domain-area-stats）/任务配置（ⓘ指标解释+两均值+管控对象数|配置率切换+TOP5 确定性投影）。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.1（V1.13）'
    }
  ],

  'mobile/domain-area-stats': [
    {
      id: 'm-da-001',
      selector: '#daBody .da-card',
      position: 'top-right',
      title: '社区统计卡',
      category: '业务规则',
      categoryColor: 'primary',
      description: '街道安全码统计下钻轻页（对标实际系统街道页）：白卡「社区统计」+ 社区行（名+红黄绿计数+比例条+箭头）。社区列表=区划字典 STREETS 该街道全量社区 ∪ 对象实际社区（演示映射的字典外社区如光华/南科大补列）；社区计数=该社区企业对象真实分组（对象=govSubcatObjects 单一口径）。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.1（V1.11）'
    },
    {
      id: 'm-da-002',
      selector: '#daSheet',
      position: 'top-right',
      title: '网格统计底部弹层',
      category: '交互说明',
      categoryColor: 'info',
      description: '点社区行弹出（对标实际系统第 4 图：遮罩上半透出社区卡、标题仍为街道办名）。网格行=区划字典该社区网格全量，网格计数=社区对象按网格序轮转均摊（演示投影）；字典外社区无网格字典→「全社区（未划分网格）」单行兜底。网格行点击 toast——网格级对象清单联动待真实系统确认（PRD §8 待补）。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.2（V1.11）'
    },
    {
      id: 'm-da-003',
      selector: '.da-nav',
      position: 'top-right',
      title: '导航与返回',
      category: '交互说明',
      categoryColor: 'info',
      description: '外壳内标题由入口 setMobileNavTitle(街道办名) 联动（pageMap section=管控列表（政府端）-PRD，navTitle=街道统计兜底）；独立打开渲染自绘返回键逐级回退。传参 domainAreaDrill 读取即消费不残留。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD §3.2（V1.11）'
    }
  ],

  'mobile/profile': [
    {
      id: 'm-pf-001',
      selector: '.pf-header',
      position: 'top-right',
      title: '个人信息',
      category: '交互说明',
      categoryColor: 'info',
      description: '显示用户头像、姓名、角色标签（如"安全管理人员 · 创安电子科技"）、所属企业。角色按 PRD 术语：主要负责人/安全管理人员/从业人员。',
      prdRef: '6.3.16 个人中心'
    },
    {
      id: 'm-pf-002',
      selector: '.pf-safety-legend',
      position: 'top-right',
      title: '安全管控图例',
      category: '业务规则',
      categoryColor: 'warning',
      description: '安全管控对象统计图例：绿色/黄色/红色数量展示。',
      prdRef: '6.3.16 BR-HAZ-01 状态术语'
    },
    {
      id: 'm-pf-003',
      selector: '#profileRoleTag',
      position: 'top-right',
      title: 'Session 驱动所属单位（V1.2 新增）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '"我的"页面角色标签根据 session 动态渲染：政府端显示"监管人员 · 区应急管理局"，企业端显示"安全管理人员 · 企业名称"。由 MobilePageConfig.getProfileConfig() 提供数据。',
      prdRef: '重构方案 §3.3 页面差异化策略'
    }
  ],

  'mobile/settings': [
    {
      id: 'm-st-001',
      selector: '.st-version',
      position: 'top-right',
      title: '版本信息',
      category: '交互说明',
      categoryColor: 'info',
      description: '显示当前系统版本："安全码管理平台 V7.0"。版本号与 PRD V7.0 保持一致。',
      prdRef: '6.3.17 版本信息'
    },
    {
      id: 'm-st-002',
      selector: '#accountSwitchItem',
      position: 'top-right',
      title: '账号切换（V1.2 新增）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '企业端用户可绑定多个业务身份（领域小类）。点击后弹出底部弹窗展示身份列表，以领域小类名称为主体（如"商业综合体"），模式类型（企业/项目/其他）作为副标签。basic/project/other 平级互切，special 不在列表中。单身份用户自动隐藏此入口。切换前弹出确认弹窗防误操作。',
      prdRef: '重构方案 §2.4 账号切换机制'
    },
    {
      id: 'm-st-003',
      selector: '.st-list',
      position: 'top-right',
      title: '设置项',
      category: '业务规则',
      categoryColor: 'warning',
      description: '设置项：扫码、码变更记录、密码修改、账号切换、清除缓存、关于我们、退出登录。退出登录清除 session 并跳转登录页。',
      prdRef: '6.3.17 设置项'
    }
  ],

  'mobile/my-inspections': [
    {
      id: 'm-mi-001',
      selector: '.mi-list',
      position: 'top-right',
      title: '我的检查记录',
      category: '交互说明',
      categoryColor: 'info',
      description: '列出当前用户的检查记录：检查表名称、检查对象、检查时间、结果（合格/不合格）。点击查看检查详情。',
      prdRef: '6.3.18 我的检查'
    }
  ],

  'mobile/inspection-stats': [
    {
      id: 'm-is-001',
      selector: '.ir-chart',
      position: 'top-right',
      title: '检查记录',
      category: '交互说明',
      categoryColor: 'info',
      description: '首页检查统计进入本页。页签分政府巡查、企业自查。环图中心等于该页签检查次数合计。政府侧按行业、属地、专业监管拆单位；企业侧按企业、场所、危险源拆。当前为示例数据，筛选和明细未接入。',
      prdRef: '6.3.19 检查统计'
    }
  ],

  'mobile/ai-analysis': [
    {
      id: 'm-ai-001',
      selector: '.ai-card',
      position: 'top-right',
      title: 'AI 智能分析',
      category: '交互说明',
      categoryColor: 'info',
      description: 'AI 分析安全隐患趋势：高发隐患类型、高发场所、整改效率。提供风险预警和建议。基于历史检查+隐患数据建模。',
      prdRef: '6.3.20 AI分析'
    }
  ],

  'mobile/qr-preview': [
    {
      id: 'm-qr-001',
      selector: '.qr-card',
      position: 'top-right',
      title: '二维码预览',
      category: '交互说明',
      categoryColor: 'info',
      description: '预览安全码二维码：码类型（企业码/场所码/危险源码/重点场所码）、码色（green/yellow/red）、对象名称、扫码次数。支持下载/打印。',
      prdRef: '6.3.21 二维码预览'
    }
  ],

  // ========== 政府端 - 检查记录管理 ==========
  'government/check-task': [
    {
      id: 'gov-cr-001',
      selector: '.filter-card',
      position: 'bottom-left',
      title: '检查记录筛选区',
      category: '交互说明',
      categoryColor: 'info',
      description: '检查分类（政府巡查/企业自查）、领域小类（左右两栏选择器：左栏行业大类、右栏该大类下领域小类，数据读取领域小类管理公共数据源 domain-data.js；选大类按领域大类过滤、选小类精确过滤）、检查时间范围、关键词；查询/重置按钮。控件宽 240×32，日期控件 150×32。',
      prdRef: '6.2.8.3.2 筛选区'
    },
    {
      id: 'gov-cr-002',
      selector: '.cr-list-card',
      position: 'top-right',
      title: '检查记录列表',
      category: '验收标准',
      categoryColor: 'danger',
      description: '一行一次已完成检查，8 列：检查时间/企业名称/管控对象/检查表名称/检查人/检查分类/隐患数/操作。不设统计卡，行高 48、表头吸顶。',
      prdRef: '6.2.8.3.3 列表字段'
    },
    {
      id: 'gov-cr-003',
      selector: '#view-detail',
      position: 'bottom-left',
      title: '检查记录整页详情',
      category: '交互说明',
      categoryColor: 'info',
      description: '检查信息（含信用代码、码色、隐患数）+ 检查照片 + 隐患分块（描述/类型/等级/状态/整改/复核/照片）；无隐患提示。只读，返回列表。',
      prdRef: '6.2.8.3.4 检查记录详情'
    },
    {
      id: 'gov-cr-004',
      selector: '#btnEcEntry',
      position: 'bottom-left',
      title: '检查记录导出（23 列）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '每条隐患一行，检查信息重复；无隐患检查单独一行。开启照片 23 列、关闭 21 列。检查分类统一政府巡查/企业自查，异步任务中心统一管理。',
      prdRef: '6.2.8.3.5 数据导出'
    }
  ],

  // ========== 政府端 - 领域监管（双线检查模型 V7.0.253~258 + 检查表弹窗重设计 V7.0.259~261）==========
  'government/domain-supervise': [
    {
      id: 'gov-ds-001',
      selector: '#tabNav',
      position: 'bottom-left',
      title: '三个 Tab 与双线检查模型',
      category: '业务规则',
      categoryColor: 'warning',
      description: '选中领域小类后按顺序显示三个 Tab：监管配置（Tab1，政府自身检查线，生成码上排查任务派发政府人员）/ 责任配置（Tab2，政府→企业要求线，生成企业自查任务推送企业移动端）/ 进度监督（Tab3，两条线并列统计）。V7.0.256 把责任配置前移到第二位，编号随位置重编（原 Tab2=进度监督、Tab3=责任配置）。两条线数据独立存储、互不替代。非领域节点（单位/行业大类）隐藏 Tab 导航，直接展示汇总总览。V7.0.257 起界面不再渲染 TabN 来源说明与口径说明块，两条线由蓝/绿色点与图例小计辨识。V7.0.258 起进度监督用「责任类型」（全部/企业/政府）统一筛选两条线，明细表合并为一张「责任明细表」。',
      prdRef: '6.2.5.1.1b 双线检查模型'
    },
    {
      id: 'gov-ds-002',
      selector: '.perspective-switcher',
      position: 'bottom-left',
      title: '视角切换与管控对象过滤',
      category: '业务规则',
      categoryColor: 'warning',
      description: '安委办视角看全区全部管控对象；其他监管单位视角只看 supervisors 包含本单位的对象。基础/项目/其他模式的对象自身不带 supervisors，需从领域层 DOMAIN_TABLE_DATA.supervisors 回退补齐后再过滤（否则默认视角下任务全空）。',
      prdRef: '6.2.5.4 BR-GOV-DS-26'
    },
    {
      id: 'gov-ds-003',
      selector: '#tab-config',
      position: 'top-right',
      title: '监管配置（Tab1）',
      category: '交互说明',
      categoryColor: 'info',
      description: '原「任务配置」已更名「监管配置」。含责任科室配置、扫码责任配置、检查表配置（[系统] 超管预分配自动带入 + [自定义] 政府端自建）、隐患责任配置。所有变更先存草稿，底部「取消/保存配置」统一提交。',
      prdRef: '6.2.5.1 监管配置（Tab1）'
    },
    {
      id: 'gov-ds-004',
      selector: '#progressRespType',
      position: 'bottom-left',
      title: '责任类型筛选（全部 / 企业 / 政府）',
      category: '交互说明',
      categoryColor: 'info',
      description: 'V7.0.258 取代原二态检查线切换。字段名「责任类型」，字典 全部/企业/政府，默认全部；样式与右侧责任科室筛选器完全一致（同宽同高同边框圆角）。全部=政府检查任务+企业自查任务合并统计，矩阵单元格与明细表、任务清单三处同源。选企业时隐藏责任科室筛选（企业自查无政府责任科室）。模块名「检查进度矩阵」独立成卡片标题，不再充当筛选器 label。',
      prdRef: '6.2.5.4 责任类型筛选（进度监督统一口径）'
    },
    {
      id: 'gov-ds-005',
      selector: '#modal-task-list .tl-summary',
      position: 'bottom-left',
      title: '任务清单汇总与两线小计',
      category: '交互说明',
      categoryColor: 'info',
      description: '指标块形式：明细表入口=应检/已完成/未完成三个指标；矩阵入口只有未完成任务，故只显示「待处理任务」单个指标，数字即行数，不再用文字复述口径（V7.0.257 删除统计口径文字块）。右侧并列政府 X 条 / 企业 Y 条，为未施加执行方筛选前的口径，切换筛选后小计不变。',
      prdRef: '6.2.5.4 统一清单与执行方标识'
    },
    {
      id: 'gov-ds-006',
      selector: '#taskListExecFilter',
      position: 'bottom-left',
      title: '执行方筛选（政府 / 企业）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '全部（政府+企业）/ 仅政府检查任务 / 仅企业自查任务，选项文案自带语义，不再另加「执行方」label（V7.0.257）。切换只过滤展示行，不改变入口口径（频次、主体、科室筛选、矩阵入口仅未完成均保持）。默认值跟随当前责任类型（V7.0.258：全部→全部、企业→仅企业、政府→仅政府），保证条数与所点矩阵单元格同源。',
      prdRef: '6.2.5.4 BR-GOV-DS-36'
    },
    {
      id: 'gov-ds-007',
      selector: '#modal-task-list .tl-table',
      position: 'top-right',
      title: '统一清单单表结构',
      category: '验收标准',
      categoryColor: 'danger',
      description: '政府任务与企业自查任务在同一张表内，表头只渲染一次，分组用表内分隔行（多主体按主体、单主体按频次），组内政府在前企业在后。分组行只留主体/频次标题，不再重复政府/企业小计与已完成比（V7.0.257，避免与顶部汇总及状态列重复）。蓝/绿只表达执行方；来源列纯文字、状态列圆点+文字，全程禁用 emoji。',
      prdRef: '6.2.5.4 BR-GOV-DS-38/39/40'
    },
    {
      id: 'gov-ds-008',
      selector: '#tab-responsibility',
      position: 'top-right',
      title: '责任配置（Tab2）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '给领域下管控对象企业配置自查检查表，保存后按频次生成企业自查任务。只指定到企业、企业下全员可完成；系统表强制全量企业分配不可删；候选企业按业态取主体（重点场所=关联企业的企业，无关联企业不进候选）。以上规则由 PRD 与标注承载，界面不再显示 BR 编号与长段说明（V7.0.257）。企业选择弹窗不再放顶部红字提示和「全选/清空」（V7.0.267）；左侧始终保留全量企业，已选行置灰，右侧移除后恢复可勾选（V7.0.268）。系统表不可减少仍由移除时的 Toast 与保存拦截保证。',
      prdRef: '6.2.5.1 责任配置（Tab2）BR-GOV-DS-31~35'
    },
    {
      id: 'gov-ds-009',
      selector: '#modal-checklist .modal-body',
      position: 'top-right',
      title: '检查表弹窗三板块层次（V7.0.260）',
      category: '交互说明',
      categoryColor: 'info',
      description: '两个新增/编辑检查表弹窗（政府侧 modal-checklist、企业侧 modal-ent-checklist）统一为三个白底卡片板块：基础信息 / 责任配置 / 检查内容。卡片 1px 细边框 + 8px 圆角 + 轻微投影，板块间距 20px；弹窗体用浅灰底（--bg-section-alt）托白卡，否则白卡落白底边界不可辨。板块级操作按钮统一在卡片右上角，行级操作（编辑/删除）保留行内。弹窗头尾固定、中间滚动，总高不超过 90vh。',
      prdRef: '6.2.5.1 检查表配置弹窗'
    },
    {
      id: 'gov-ds-010',
      selector: '#clAssignResult',
      position: 'bottom-left',
      title: '责任配置单行汇总（已配置 96px / 空态 150px 插画+按钮）',
      category: '交互说明',
      categoryColor: 'info',
      description: '责任配置区不再逐条铺开。已配置态为固定表头 + 单行汇总，容器恒高 96px（38 表头 + 56 表体 + 2 边框），配置量再大也不撑高弹窗。政府侧列为 责任科室 / 责任人 / 管控对象 / 操作；责任人科室级显示「本科室全员」（安委办视角为「全部监管单位」）+ 人数入口，按人分配显示前 3 人标签。名称一律前 3 个标签 + 「+N」，点击开只读明细弹窗看全量。表头跟随全站基准 13px/600/主文字色/居中（V7.0.261 修回），标签流内容左对齐。未配置态为插画空态 + 框内引导按钮，无说明文案（V7.0.266，推翻 V7.0.265 的「180px / 插画→文案→按钮三层」）：不再渲染表格（表头一并隐藏），整块为独立 150px 虚线框，框内两层纵向居中 = 移动端「暂无数据」同款蓝色开箱插画（宽 120px，独立文件 images/empty-data.png）+ 标准主按钮「配置责任分配」（.btn.btn-primary，本页规格实测高 31px，与弹窗底部主按钮同级，不用 24px 的 btn-sm）。高度精算 101.11 + 8 + 31 + 2 = 142.11，取整 150px（上下留白各约 3.95，对称）。原「暂无责任配置」灰字已删除——按钮文字本身已表达下一步动作，不再重复一行说明；.as-void-text 样式规则同步移除。卡片右上角的「配置责任分配」入口已彻底删除（V7.0.265 起，任何状态都不再出现）：未配置态唯一入口是框内按钮，已配置态唯一入口是汇总行内「编辑」（viewAssignDetail 回填原配置后重开同一配置弹窗，可改非只读），两者天然互斥、无需显隐逻辑。已配置态表格规格与检查内容区（政府侧 V7.0.263 140px 插画 + 文案，文案保留）均不动。',
      prdRef: '6.2.5.1 检查表配置弹窗 - 责任配置'
    },
    {
      id: 'gov-ds-011',
      selector: '#entClAssignResult',
      position: 'bottom-left',
      title: '企业侧只配责任企业',
      category: '业务规则',
      categoryColor: 'warning',
      description: '企业自查线只需指定到企业，不选管控对象、不选责任人（企业下全员可完成），故已配置态汇总只有 责任企业 / 操作 两列，同样恒高 96px、企业名标签前 3 + 「+N」。行级「移除」已收进「选择责任企业」弹窗，汇总行只留「编辑」。此前该容器用 .table-scroll 只有横向滚动、无纵向限高，每家企业一行会无限撑长弹窗，V7.0.260 已收敛。未配置态与政府侧同步改为插画空态 + 框内引导按钮、无说明文案（V7.0.266，推翻 V7.0.265 的 180px 三层）：不渲染表格（表头一并隐藏），整块独立 150px 虚线框 = 插画 120px（images/empty-data.png）+ 标准主按钮「选择责任企业」（实测高 31px），两层纵向居中。原「暂无责任企业」灰字已删除。右上角入口已彻底删除（V7.0.265 起）：未配置态唯一入口为框内按钮（openEntAssignModal），已配置态唯一入口为汇总行内「编辑」（同样重开该弹窗，可改）。注意本侧检查内容区未随之改动，仍为 96px 双按钮空态 + 空态隐藏右上角（V7.0.261），其「暂无检查内容」文案保留，与政府侧检查内容（V7.0.263 插画 + 文案）存在有意差异。',
      prdRef: '6.2.5.1 责任配置（Tab2）BR-GOV-DS-31~35'
    },
    {
      id: 'gov-ds-012',
      selector: '#checkitemEmpty',
      position: 'top-right',
      title: '检查内容空态插画图例与右上角入口（V7.0.263）',
      category: '交互说明',
      categoryColor: 'info',
      description: '检查内容区固定上限 320px 内滚，列头放在滚动容器之外天然常驻。政府侧空态恒高 140px 虚线框，框内只留移动端「暂无数据」同款蓝色开箱插画（宽 120px，独立文件 images/empty-data.png）+ 文案「暂无检查内容」，不再放引导按钮；「+ 新增检查项」「从检查库引用」两按钮移到卡片右上角且空态时也始终显示（推翻 V7.0.261「空态隐藏右上角」规则——框内已无按钮，不存在重复入口）。右上角显隐仍由新增/编辑模式控制：编辑态隐藏「检查库引用」，系统检查表只读态两按钮都隐藏。企业侧 modal-ent-checklist 未改，仍为 96px 双按钮空态 + 空态隐藏右上角（V7.0.261）。列头「序号」在 13px 字号下需防折行，与行内 24px 序号徽标保持同中心。',
      prdRef: '6.2.5.1 检查表配置弹窗 - 检查内容'
    }
  ],

  // ========== 政府端 - 任务管理 ==========
  'government/task-manage': [
    {
      id: 'gov-tm-001',
      selector: '#filterType',
      position: 'bottom-left',
      title: '任务类型四类',
      category: '交互说明',
      categoryColor: 'info',
      description: '码上排查（监管配置 Tab1 自动生成）/ 企业自查（责任配置 Tab2 自动生成）/ 专项调度 / 交叉检查（后两类手动新增）。标签色：蓝/绿/紫/黄。',
      prdRef: '6.2.6.2 任务类型'
    },
    {
      id: 'gov-tm-002',
      selector: '#filterExec',
      position: 'bottom-left',
      title: '执行方筛选（政府 / 企业）',
      category: '业务规则',
      categoryColor: 'warning',
      description: 'exec_side 由 assignee_type 派生：person/unit→政府，enterprise→企业，不独立录入。与其他筛选 AND 关系；「任务类型=企业自查」与「执行方=企业」条数必须一致；活跃筛选标签可关闭，重置一并清空。',
      prdRef: '6.2.6.4 BR-TM-06'
    },
    {
      id: 'gov-tm-003',
      selector: '#tableBody',
      position: 'top-right',
      title: '执行方列与企业自查责任人',
      category: '验收标准',
      categoryColor: 'danger',
      description: '「任务类型」列后为「执行方」列（政府=蓝 / 企业=绿标签）。企业自查任务责任人显示「{企业名称}（全员可完成）」，任务名带「（自查）」后缀，同周期多任务加 (第N次)。',
      prdRef: '6.2.6.3.4 任务列表 / AC-TM-08'
    },
    {
      id: 'gov-tm-004',
      selector: '#modal-task-detail .detail-info-table',
      position: 'top-right',
      title: '详情执行方与生成来源',
      category: '交互说明',
      categoryColor: 'info',
      description: '基础信息 12 字段，含「执行方」（企业=绿标签+企业下全员可完成；政府=蓝标签+由政府人员执行）与「生成来源」（企业=领域监管·责任配置 Tab2；政府=领域监管·监管配置 Tab1），便于追溯任务由哪个配置生成。',
      prdRef: '6.2.6.3.6 任务详情弹窗 / AC-TM-10'
    }
  ],

  // ========== 政府端 - 隐患记录管理 ==========
  'government/hazard-manage': [
    {
      id: 'gov-hz-001',
      selector: '.hz-stats',
      position: 'bottom-left',
      title: '隐患统计卡',
      category: '交互说明',
      categoryColor: 'info',
      description: '5 卡：隐患总数/待整改/待复核/已整改/已超期；白底阴影+左侧色条，点击联动状态筛选。统计口径为左侧树 + 页面筛选（忽略导出补充条件）。',
      prdRef: '6.2.9.3.2 统计卡'
    },
    {
      id: 'gov-hz-002',
      selector: '.hz-list-card',
      position: 'top-right',
      title: '隐患记录列表',
      category: '验收标准',
      categoryColor: 'danger',
      description: '9 列：隐患编号/管控对象/隐患描述/隐患等级/隐患来源/发现日期/整改期限/状态/操作。行高 48、表头吸顶；待整改/已超期→督办，待复核→催办+复核，已整改→查看。',
      prdRef: '6.2.9.3.4 列表字段'
    },
    {
      id: 'gov-hz-003',
      selector: '#view-detail',
      position: 'bottom-left',
      title: '隐患整页详情',
      category: '交互说明',
      categoryColor: 'info',
      description: '基础信息（25 列模板字段）+ 隐患/整改/复核信息 + 照片 + 4 节点处理时间线；待复核记录可在详情发起复核（同意/不同意 + 意见必填）。',
      prdRef: '6.2.9.3.6 详情页'
    },
    {
      id: 'gov-hz-004',
      selector: '#btnEcEntry',
      position: 'bottom-left',
      title: '隐患记录导出（28 列）',
      category: '业务规则',
      categoryColor: 'warning',
      description: '26 模板列 + 状态 + 整改是否超期。状态列仅待整改/待复核/已整改；超期单列已超期/未超期。照片开关默认否，开启内嵌隐患/整改照片；全政府端统一异步任务中心。',
      prdRef: '6.2.9.9 数据导出'
    }
  ],

  // ========== 政府端 - 项目信息管理 ==========
  'government/project-manage': [
    {
      id: 'gov-prj-001',
      selector: '#btnEcEntry',
      position: 'bottom-left',
      title: '项目清单导出（31 列）',
      category: '交互说明',
      categoryColor: 'info',
      description: '项目列表标题行「导出记录」→ 统一任务中心 → 批量导出条件弹窗。31 列含项目基础、四方责任体各 4 字段、三类监管单位；运营项目全部导出并保留运营状态。',
      prdRef: '6.2.3.9 数据导出'
    },
    {
      id: 'gov-prj-002',
      selector: '.list-head',
      position: 'top-right',
      title: '导出与列表范围',
      category: '业务规则',
      categoryColor: 'warning',
      description: '导出范围 = 左侧区划/领域树 + 页面项目类型/状态/领域/关键词 + 补充条件；补充条件含领域大类/小类、街道、项目名称/编码、7 种项目状态、码色、执法监督组、注册时间。',
      prdRef: '6.2.3.9 数据导出'
    }
  ],

  /* ===== 南山门户（攻坚行动移动门户，2026-12-10 标注层；PRD V1.6a） ===== */
  'mobile/gov-portal': [
    {
      id: 'mp-001', selector: '.portal-hero', position: 'top-right',
      title: '头部形象区', category: '交互说明', categoryColor: 'info',
      description: '南山实景照片+蓝色渐变叠加（照片 308px/垂直偏移 -50px：塔尖完整、顶部留天空、楼群居中）；口号胶囊「一码统管 码上安全」（2026-12-21 拍板更新）右对齐位于水面带，避开外壳小程序胶囊按钮区。外壳 transparentNav 白字叠加。',
      prdRef: 'AC-MP-05 南山门户-PRD V1.14'
    },
    {
      id: 'mp-002', selector: '.seg-tabs', position: 'top-right',
      title: '三段维度 Tab', category: '交互说明', categoryColor: 'info',
      description: '重要时期（6 大时期）/ 重点领域（12）/ 攻坚专题（17），与行动"61217"格局同构。凸起式白块选中态（底部外圆弧）；切换时清单区滚动重置回顶。',
      prdRef: 'AC-MP-02 / AC-MP-09'
    },
    {
      id: 'mp-004', selector: '#panel-period', position: 'top-right',
      title: '重要时期：轮播 6 卡+两块联动', category: '业务规则', categoryColor: 'warning',
      description: '当前时期提示行 + Banner 轮播 6 卡（横滑/点击切换+圆点指示器；卡=序号水印+时期名+阶段+状态徽章+起止时间）；下方「专项行动总体进度/重要节点安全防范」两块随选中时期局部重绘联动。旧六大时期时间轴已移除（V1.9）。演示口径拨第 2 期。',
      prdRef: 'AC-MP-10 / PRD V1.14 §3.1'
    },
    {
      id: 'mp-005', selector: '#panel-domain', position: 'top-right',
      title: '重点领域三列宫格', category: '交互说明', categoryColor: 'info',
      description: '12 个领域（区级真实清单）三列宫格排布，一格 = 图标+领域短名+牵头单位短名（大型群众活动留空）。点击格打开领域详情页内覆盖层（五个全面五编号卡）。旧「图标+领域名+统计副行」形态已废止（V1.9）。',
      prdRef: 'PRD V1.14 §3.1 清单列表行 / §4.2'
    },
    {
      id: 'mp-006', selector: '#panel-topic', position: 'top-right',
      title: '攻坚专题清单', category: '交互说明', categoryColor: 'info',
      description: '17 个专题按方案序号 1-17 排列；plain-card 卡 = 编号+专题名+状态标签三态（已完成绿/进行中蓝/未开始灰，V1.10 口径）+牵头单位副行（无进度条无隐患数）。点击卡进入专题详情页（独立页双子页）。',
      prdRef: 'PRD V1.14 §3.1 清单列表行 / §4.3'
    },
    {
      id: 'mp-007', selector: '#bottomBar', position: 'top-right',
      title: '底部导航栏（三入口）', category: '交互说明', categoryColor: 'info',
      description: '设计稿三入口底栏（68px 固定于清单区下方）：左「61217专题看板」看板视图标识（on 态，点击切回看板）/ 中「监管码」凸起圆钮（62px 凸出底栏 20px，点击经外壳跳转既有监管码页——门户⇄监管码互跳机制不变）/ 右「应急管理基层基础」（V1.13 页内切换视图：Tab 区隐藏、门户头部/底栏恒在、on 态互斥转移；V1.12 独立页方案废止——外壳 navTitle 与页内大标题同名重复+双下钻双返回）。原右下监管码浮钮已随底栏退役。',
      prdRef: 'PRD V1.14 §3.5 底部导航栏 / AC-MP-06'
    },
    {
      id: 'mp-008', selector: '.portal-body', position: 'top-right',
      title: '滚动模型', category: '交互说明', categoryColor: 'info',
      description: '头部固定（照片+Tab 恒定可见），仅清单区滚动（唯一滚动容器，隐藏滚动条）。底部导航栏（68px）固定于清单区下方不入滚动；领域详情覆盖层（z-index 80）盖过底栏（z-index 22）；基层基础详情覆盖层（z-index 80）同款。',
      prdRef: 'AC-MP-03 / BR-MP-06'
    },
    {
      id: 'mp-009', selector: '.portal-hero', position: 'top-right',
      title: '基层基础视图（底栏右项切换）', category: '交互说明', categoryColor: 'info',
      description: '底栏右项「应急管理基层基础」页内切换的第二视图（V1.13）：Tab 区隐藏；头部照片区承载基层基础内容（V1.13b——照片背景不变，标题+副题+事项类别/下钻事项/覆盖街道三格概要叠加显示〔V1.17 口径 8/16/8 现算〕，区名/平台名/口号替换隐藏；切回看板恢复）+ 8 类清单（V1.17 真实台账，带子类行内展开）。on 态底栏互斥转移（右项亮左项灭）。V1.12 独立页方案废止（页名重复+双下钻双返回）。',
      prdRef: 'PRD V1.17 §3.3 / §3.5'
    },
    {
      id: 'mp-010', selector: '.gr-list', position: 'top-right',
      title: '8 类台账清单与子类下钻', category: '业务规则', categoryColor: 'warning',
      description: '8 类真实台账行（浅蓝底方块图标+类别名）分两种交互（V1.17 用户拍板+参考图）：带子类的 4 类（法规标准库/应急预案体系/应急救援队伍/应急避难场所）行尾 chevron 点击=行内展开/收起子类行（V1.17b 分组卡形态——白色分组卡包住子类行，子类行浅灰底无图标 › 下转子类详情，分组头不显示数量）；无子类的 4 类 › 直达类别详情。详情覆盖层（z-index 80 盖过底栏：ad-head 头部〔裸箭头返回+类型名「应急管理基层基础」居中+顶栏标题=选中台账名（动态）+照片区描述文本，复用看板领域详情 v3FieldHead 同套类〕+3 格统计+基本信息 kv+明细条目+状态标签；子类详情基本信息首行加「所属台账」行）。覆盖层顶部「‹ 返回」为唯一返回出口（回清单，无外壳栈参与——单级下钻单返回）。数据=2026-12-29 用户真实清单（G7 已销项，数量拟真）。',
      prdRef: 'BR-MP-05 / AC-MP-06 / PRD V1.17 §3.5'
    }
  ],

  /* ===== 攻坚行动下钻详情页（三类型共用页，2026-12-10 标注层） ===== */
  'mobile/action-detail': [
    {
      id: 'ad-001', selector: '.ad-head', position: 'top-right',
      title: '头部与固定栏机制', category: '交互说明', categoryColor: 'info',
      description: '门户同款南山实景照片+渐变叠加。外壳内：类型名称（重要时期/重点领域/攻坚专题）显示在固定导航栏标题位（动态接口 17px/600 随类型切换，导航离开自动复原），页面标题 22px/700；返回由外壳导航键承担。独立打开：自绘返回键+类型字兜底显示。',
      prdRef: 'AC-MP-08 / PRD V1.6a §3.4'
    },
    {
      id: 'ad-002', selector: '#adBody', position: 'top-right',
      title: '三类型单文件架构', category: '业务规则', categoryColor: 'warning',
      description: '单文件三类型（localStorage 种子传参读取即消费）：时期五块 / 领域四板块 / 专题五板块（见各类型标注）。长文板块（标准规范/智能监管/风险总结/组织架构）与完整统计图表不上移动端，留 PC 看板。跨类跳转（时期→专题、领域→专题）为页内重渲染。',
      prdRef: 'BR-MP-08 / AC-MP-11'
    },
    {
      id: 'ad-003', selector: '.ad-fold-toggle', position: 'top-right',
      title: '①工作责任（领域型）', category: '交互说明', categoryColor: 'info',
      description: '牵头单位一行直显；部门分工明细（6-7 行）默认折叠、点击展开。所属「领域详情页」四板块之一。',
      prdRef: 'PRD §3.4 领域板块'
    },
    {
      id: 'ad-004', selector: '.ad-steps', position: 'top-right',
      title: '②执行阶段（专题型）', category: '业务规则', categoryColor: 'warning',
      description: 'PC 横轴 → 移动端竖向步骤条（阶段名+时间+状态点 done 绿/doing 蓝）。点击阶段弹底部抽屉查看佐证材料（文件/照片/会议记录三类，占位样式）——「真查真改」的领导验查入口。所属「专题详情页」。',
      prdRef: 'PRD §3.4 专题板块 / 佐证材料保留定案'
    },
    {
      id: 'ad-005', selector: '.ad-kpis.three', position: 'top-right',
      title: '⑤数据统计（专题型）', category: '业务规则', categoryColor: 'warning',
      description: 'KPI 数字卡六格（出动人次/应检/巡查企业场所/发现隐患/平均隐患数/整改率），带筛选时按系数缩放。不出图——8 张统计图表（出动/隐患等级/高频隐患/整改期限/整改情况/企业分析等）留 PC 看板。所属「专题详情页」末块。',
      prdRef: 'D11 定案 / AC-MP-11'
    },
    {
      id: 'ad-006', selector: '.ad-chart', position: 'top-right',
      title: '③隐患闭环管控（领域型）', category: '交互说明', categoryColor: 'info',
      description: '继承门户筛选（头部筛选态标签）+ KPI 四格（出动人次/巡查企业场所/发现隐患/整改率）+ 隐患等级构成 donut 一张（一般橙/重大红，SVG stroke-dasharray 同监管码手法）。街道分布图、隐患类型图留 PC。所属「领域详情页」。',
      prdRef: 'D10 定案 / PRD §3.4 领域板块'
    }
  ],

  // ========== 超管端 - 系统配置 6 页（2026-12-16 标注层欠账销项） ==========
  'super-admin/menu-manage': [
    {
      id: 'sa-mn-001', selector: '.filter-card', position: 'top-right',
      title: '查询区（菜单名称+状态）', category: '交互说明', categoryColor: 'info',
      description: '菜单名称（contains 过滤树节点，父命中子全显）+ 状态（正常/停用）双条件查询，搜索/重置按钮。对齐查询区终态（白底无框无影）。2026-12-18 对标实际系统重构：原左树内搜索框上移查询区（V1.3）。',
      prdRef: '超管端/菜单管理-PRD §3.2（V1.3）'
    },
    {
      id: 'sa-mn-002', selector: '.toolbar', position: 'top-right',
      title: '工具栏（新增/展开折叠/重置演示数据）', category: '交互说明', categoryColor: 'info',
      description: '「+ 新增」=端根级新增菜单；「展开全部/折叠全部」切换树形态；右侧圆形刷新钮=重置演示数据——清空菜单管理产生的全部演示变更（停用/改名/新增/删除），恢复原始菜单并联动外壳侧栏（二次确认）。',
      prdRef: '超管端/菜单管理-PRD §3.2（V1.3）'
    },
    {
      id: 'sa-mn-003', selector: '.tree-card', position: 'top-right',
      title: '树表格（端根节点+8 列）', category: '业务规则', categoryColor: 'warning',
      description: '以端为根节点（超管端/政府端/企业端/项目端灰色强调行），各端下挂端内菜单（目录→页面→按钮缩进 22px）——用户拍板对标实际系统，原「左树+右详情卡」分栏废止。8 列=名称/图标/排序/权限标识/组件路径/状态/创建时间/操作（修改/+新增/删除）。权限标识：菜单行演示投影「端:功能:view」、目录行留空；状态正常蓝 tag/停用红 tag（名称删除线）。数据=menus.js 外壳菜单同源；操作写 sa_menu_overrides 实时联动外壳侧栏（停用=外壳不显示，BR-MENU-07 隐藏/停用语义分立）。系统内置菜单不可删除（BR-MENU-03）仅名称+状态可改（路由/类型锁定）；行级「+新增」预置上级菜单。',
      prdRef: '超管端/菜单管理-PRD §3.3（V1.3）'
    },
    {
      id: 'sa-mn-004', selector: '#menuModal .modal-header', position: 'top-right',
      title: '新增/编辑菜单弹窗', category: '业务规则', categoryColor: 'warning',
      description: '520px。上级菜单树形下拉编辑时锁定（排除自身子树防自挂环）；类型三选（目录/菜单/按钮）联动字段显隐——MENU 必填权限标识+组件路径、BUTTON 必填权限标识；权限标识三段式格式校验（BR-MENU-01）；图标预设 10 个线性图标。内置节点仅名称+状态可改（类型/标识/路径/图标/排序锁定，BR-MENU-03）；隐藏=导航不显示但路由可达、停用=导航不显示且路由不可达（BR-MENU-07）。',
      prdRef: '超管端/菜单管理-PRD §3.4 + §4（V1.3）'
    },
    {
      id: 'sa-mn-005', selector: '#confirmModal .modal-header', position: 'top-right',
      title: '确认弹窗（删除级联/重置演示）', category: '业务规则', categoryColor: 'warning',
      description: '删除含子节点的目录二次确认后级联删除（BR-MENU-02）；重置演示数据同走此确认弹窗（清空 sa_menu_overrides 恢复原始菜单）。菜单管理保存/删除后 postMessage 通知外壳侧栏实时重渲（BR-MENU-04 原型口径=外壳真联动）。',
      prdRef: '超管端/菜单管理-PRD §7 + §4（V1.3）'
    }
  ],

  'super-admin/dict-manage': [
    {
      id: 'sa-dc-001', selector: '.dict-tree-head', position: 'top-right',
      title: '字典分类树（业务域分组）', category: '交互说明', categoryColor: 'info',
      description: '左树 280px，按业务域 4 组分组（系统/安全/项目/企业管理，BR-DICT-07），分组带图标。分类节点=名称+字典项计数徽标+状态点（停用灰点）。搜索按分类名称/编码过滤；头部「+ 新增分类」。',
      prdRef: '超管端/字典管理-PRD §3.2（V1.2）'
    },
    {
      id: 'sa-dc-002', selector: '.right-content', position: 'top-right',
      title: '当前分类头与字典项列表', category: '交互说明', categoryColor: 'info',
      description: '顶部当前分类头：名称+状态标签+编码（等宽）+备注，操作组=编辑分类/停用启用/删除分类/+新增字典项。列表 8 列：标签/值（等宽）/样式（css_class 彩色 tag 预览）/排序（点击单元格行内编辑）/状态/备注/操作（编辑/停用启用/删除），按排序号升序。被业务引用的字典项删除拦截「已被 N 条数据引用」（BR-DICT-04）。',
      prdRef: '超管端/字典管理-PRD §3.3（V1.2）'
    },
    {
      id: 'sa-dc-003', selector: '#typeModal .modal-title', position: 'top-right',
      title: '新增/编辑分类弹窗', category: '业务规则', categoryColor: 'warning',
      description: '520px。分类编码创建后不可修改（BR-DICT-01，格式 domain_biz_name 全局唯一）；名称最长 100；业务域下拉 4 组预设。删除拦截：系统内置分类不可删（BR-DICT-03）、有字典项的分类不可删（BR-DICT-02）；停用二次确认——停用后引用该字典的表单降级显示「未知」（BR-DICT-05）。',
      prdRef: '超管端/字典管理-PRD §3.4 + §4（V1.2）'
    },
    {
      id: 'sa-dc-004', selector: '#itemModal .modal-title', position: 'top-right',
      title: '新增/编辑字典项弹窗', category: '数据约束', categoryColor: 'success',
      description: '520px。标签（显示文本）+值（存储值）必填，同分类内值唯一（BR-DICT-06）；样式标识下拉 tag 颜色 class（绿/灰/红/黄/橙/蓝）；排序号默认 0；备注最长 200。',
      prdRef: '超管端/字典管理-PRD §3.5 + §4（V1.2）'
    }
  ],

  'super-admin/param-setting': [
    {
      id: 'sa-cf-001', selector: '.param-tree-head', position: 'top-right',
      title: '参数分组树', category: '交互说明', categoryColor: 'info',
      description: '左树 260px，4 个预设分组：系统管理（SYSTEM）/安全管理（SECURITY）/业务配置（BUSINESS）/界面配置（UI），每组带参数计数徽标；点击分组切换右侧列表。与字典管理统一交互范式。',
      prdRef: '超管端/参数设置-PRD §3.2（V1.2）'
    },
    {
      id: 'sa-cf-002', selector: '.filter-card', position: 'top-right',
      title: '查询区与批量保存', category: '交互说明', categoryColor: 'info',
      description: '关键词按参数名称/参数键过滤（输入即筛，查询/重置）。右侧「批量保存」按钮：有待保存修改时高亮并显示数量徽标，无修改置灰；「+ 新增参数」打开新增弹窗。',
      prdRef: '超管端/参数设置-PRD §3.3 + §3.5（V1.2）'
    },
    {
      id: 'sa-cf-003', selector: '.params-card', position: 'top-right',
      title: '参数列表（按值类型渲染控件）', category: '数据约束', categoryColor: 'success',
      description: '列：参数名称/参数键（等宽）/参数值/描述/操作。参数值列按 value_type 渲染：NUMBER/STRING=文本、BOOLEAN=开关（点击切换）、JSON=代码编辑器。点击值区域行内编辑→黄底 dirty 标记待批量保存，校验失败红底高亮；保存实时生效清缓存（BR-CFG-04）。行操作=编辑/重置默认值/删除——内置参数无删除按钮（BR-CFG-02）。演示数据含真实消费键 sa_dashboard_fix_rate_target 等。',
      prdRef: '超管端/参数设置-PRD §3.3 + §4（V1.2）'
    },
    {
      id: 'sa-cf-004', selector: '#paramModal .modal-title', position: 'top-right',
      title: '新增/编辑参数弹窗', category: '业务规则', categoryColor: 'warning',
      description: '520px。参数键创建后不可修改（BR-CFG-01，格式 group.module.param 全局唯一）；值类型四选联动参数值控件（BR-CFG-03 兼容校验）；保存后实时生效并清缓存（BR-CFG-04）；密码相关参数加密存储（BR-CFG-05，演示按原文展示）。',
      prdRef: '超管端/参数设置-PRD §3.4 + §4（V1.2）'
    }
  ],

  'super-admin/calendar-manage': [
    {
      id: 'sa-cl-001', selector: '.cal-toolbar', position: 'top-right',
      title: '年份工具行与方案操作', category: '交互说明', categoryColor: 'info',
      description: '◀/▶ 切换年度加载对应方案（一年一方案 BR-CAL-01；新年度自动生成草稿、周末默认 BR-CAL-02）；方案状态标签（已发布·只读 / 草稿·可编辑）。按钮组：复制上年方案（按月日映射星期自动对齐 BR-CAL-04，当前年已有自定义数据二次确认覆盖，闰年 2/29 跳过）/导出（12 个月 sheet+日期类型+节假日标注）/发布（已发布后隐藏，发布前校验全部日期已标注 BR-CAL-06）。',
      prdRef: '超管端/日历管理-PRD §3.2/§3.4/§3.6（V1.2）'
    },
    {
      id: 'sa-cl-002', selector: '.stats-row', position: 'top-right',
      title: '统计卡（四项）', category: '交互说明', categoryColor: 'info',
      description: '全年工作日数/全年节假日数/调休工作日数/方案状态（草稿/已发布）四卡，随年份切换与日期标注实时重算。',
      prdRef: '超管端/日历管理-PRD §3.5（V1.2）'
    },
    {
      id: 'sa-cl-003', selector: '#yearGrid', position: 'top-right',
      title: '年历视图（12 月网格）', category: '交互说明', categoryColor: 'info',
      description: '12 个月卡 4×3 网格，日格四类型着色：工作日无底色/周末浅灰/节假日红底白字/调休工作日蓝底白字；月卡头「休 N / 班 N」计数；今天黄框标识。点击日期弹编辑面板；已过去日期带锁定角点不可修改（BR-CAL-05）。',
      prdRef: '超管端/日历管理-PRD §3.3/§3.7（V1.2）'
    },
    {
      id: 'sa-cl-004', selector: '.legend-bar', position: 'top-right',
      title: '图例与下游消费说明', category: '交互说明', categoryColor: 'info',
      description: '四类型图例+已过去日期锁定标识。方案供任务管理、扫码配置「跳过节假日」等模块按年度引用——历史数据引用具体年份方案，不因后续调整而失效。',
      prdRef: '超管端/日历管理-PRD §1/§2.2（V1.2）'
    },
    {
      id: 'sa-cl-005', selector: '#dateModal .modal-title', position: 'top-right',
      title: '日期类型编辑弹窗', category: '业务规则', categoryColor: 'warning',
      description: '420px。日期只读回显（含星期与当前类型）；类型四选（工作日/周末/节假日/调休工作日）；类型=节假日时名称必填（如「春节」）；备注最长 200。已发布方案点击日期拦截「不可修改」（BR-CAL-03），已过去日期拦截（BR-CAL-05）。',
      prdRef: '超管端/日历管理-PRD §3.8 + §4（V1.2）'
    }
  ],

  'super-admin/operation-log': [
    {
      id: 'sa-ol-001', selector: '.filter-card', position: 'top-right',
      title: '筛选区（五条件）', category: '交互说明', categoryColor: 'info',
      description: '操作模块（下拉取自数据）/操作类型 6 类（新增/编辑/删除/导入/导出/审核）/操作人模糊匹配/操作状态/日期范围（默认近 7 天）+查询/重置。导出单次上限 10000 条，超量拦截提示（BR-LOG-05）。页头注记：日志保留 3 年·异步写入·不可修改删除（BR-LOG-01/03/04）。',
      prdRef: '超管端/操作日志-PRD §3.2 + §4（V1.2）'
    },
    {
      id: 'sa-ol-002', selector: '.list-card', position: 'top-right',
      title: '摘要列表', category: '交互说明', categoryColor: 'info',
      description: '11 列：日志摘要（超长截断悬浮全文）/操作模块/操作类型标签（CREATE 绿/UPDATE 蓝/DELETE 红/IMPORT·EXPORT 紫/AUDIT 橙）/操作人/操作端四色/IP/操作时间/耗时（>1000ms 警告色）/状态（成功绿失败红）；分页 10 条/页。行操作仅「详情」——不提供编辑删除入口（BR-LOG-01）。',
      prdRef: '超管端/操作日志-PRD §3.3（V1.2）'
    },
    {
      id: 'sa-ol-003', selector: '#detailModal .modal-title', position: 'top-right',
      title: '详情弹窗（三分区）', category: '业务规则', categoryColor: 'warning',
      description: '680px 三分区：基本信息（操作人/模块/类型/时间/IP/状态）/请求信息（URL+方式+参数 JSON 格式化，密码 token 脱敏灰块 BR-LOG-02，超 10KB 截断注记 BR-LOG-06）/响应信息（响应码/耗时/写入方式=异步注记）；FAIL 记录追加红框错误信息。',
      prdRef: '超管端/操作日志-PRD §3.4 + §4（V1.2）'
    }
  ],

  'super-admin/login-log': [
    {
      id: 'sa-ll-001', selector: '.tab-nav', position: 'top-right',
      title: '双 Tab 结构', category: '交互说明', categoryColor: 'info',
      description: 'Tab① 登录日志 + Tab② 在线用户（计数徽标）。两个 Tab 独立维护各自筛选条件与分页状态，切换不重置数据。',
      prdRef: '超管端/登录日志-PRD §3.1（V1.2）'
    },
    {
      id: 'sa-ll-002', selector: '#tabLog .filter-card', position: 'top-right',
      title: 'Tab① 登录日志筛选（五条件）', category: '交互说明', categoryColor: 'info',
      description: '用户名模糊/登录状态/登录方式（密码/短信/令牌）/登录类型（登录/登出）/日期范围（默认近 7 天）+查询/重置。注记：含失败尝试·连续 5 次失败锁定 30 分钟（BR-SESS-01/03）。',
      prdRef: '超管端/登录日志-PRD §3.2 + §4（V1.2）'
    },
    {
      id: 'sa-ll-003', selector: '#tabLog .list-card', position: 'top-right',
      title: 'Tab① 登录日志列表', category: '数据约束', categoryColor: 'success',
      description: '10 列：用户名/登录类型（LOGIN 蓝/LOGOUT 灰）/登录方式/IP/地理位置（IP 解析，无法解析显示「未知」BR-SESS-02）/浏览器+系统/状态（成功绿失败红）/失败原因（仅 FAIL 显示，含账号锁定文案）/登录时间；分页 10 条/页。日志保留 3 年（BR-SESS-07）。',
      prdRef: '超管端/登录日志-PRD §3.2（V1.2）'
    },
    {
      id: 'sa-ll-004', selector: '#tabOnline .filter-card', position: 'top-right',
      title: 'Tab② 在线用户筛选（四条件）', category: '交互说明', categoryColor: 'info',
      description: '用户名/所属端（超管/政府/企业/项目）/登录时间范围/关键词（搜用户名与 IP）+查询/重置。注记：同端单会话（后登录踢出先登录）·会话超时读参数设置（BR-SESS-04/06）。',
      prdRef: '超管端/登录日志-PRD §3.3 + §4（V1.2）'
    },
    {
      id: 'sa-ll-005', selector: '#tabOnline .list-card', position: 'top-right',
      title: 'Tab② 在线用户列表', category: '交互说明', categoryColor: 'info',
      description: '8 列：用户名/所属端四色标签/IP/登录时间/最后活跃（相对时间）/会话有效期（≤30 分钟临期警告色）/操作=强制下线（超管独占）。会话过期自动移除。',
      prdRef: '超管端/登录日志-PRD §3.3 + §6（V1.2）'
    },
    {
      id: 'sa-ll-006', selector: '#kickModal .modal-title', position: 'top-right',
      title: '强制下线确认弹窗', category: '业务规则', categoryColor: 'warning',
      description: '420px：提示+用户信息卡（用户名/所属端/IP/登录时间）；强退原因管理员账号必填拦截、普通用户选填；红色确定按钮。下线立即销毁会话（BR-SESS-05），强退原因写入操作日志。',
      prdRef: '超管端/登录日志-PRD §3.4 + §4（V1.2）'
    }
  ],

  // ========== 移动端 - 项目详情/企业详情下钻页（2026-12-16 G4 对标落地） ==========
  'mobile/project-info': [
    {
      id: 'm-pi-001', selector: '#piBody', position: 'top-right',
      title: '项目详情页结构', category: '交互说明', categoryColor: 'info',
      description: '项目码（project 会话）快捷入口「基本信息」下钻页。对标实际系统政务详情风格：白底导航直进内容，无品牌头部/无码色元素。四卡结构：项目基础信息→安全场景标签→四方责任体→监管单位。数据=UNIFIED_PROJECT（南山科技园二期）+领域小类配置 domain-data.js。',
      prdRef: '移动端-企业端/项目码模式-PRD §8 G4（V1.3）'
    },
    {
      id: 'm-pi-002', selector: '.pi-card h3', position: 'top-right',
      title: '项目基础信息（卡1）', category: '交互说明', categoryColor: 'info',
      description: '9 行：项目编号/名称/项目类型/项目状态（在建四态·运营三态按 projectCategory 分流）/领域小类/所属区划/详细地址/所属督导组/项目描述（并入，空显示「-」）。项目类型+领域小类双字段保留为用户拍板口径（实际系统单字段视为展示简化）。',
      prdRef: '移动端-企业端/项目码模式-PRD §8 G4（V1.3）'
    },
    {
      id: 'm-pi-003', selector: '.pi-scene-tag', position: 'top-right',
      title: '安全场景标签（卡2）', category: '交互说明', categoryColor: 'info',
      description: '蓝描边胶囊「{大类} - {小类}」（如「建设工程类 - 房屋建设工程」），全页唯一强调色。读领域小类配置 industryName 按领域名匹配。',
      prdRef: '移动端-企业端/项目码模式-PRD §8 G4（V1.3）'
    },
    {
      id: 'm-pi-004', selector: '.pi-table', position: 'top-right',
      title: '四方责任体（卡3）', category: '数据约束', categoryColor: 'success',
      description: '四列细线表格：责任方类型/单位名称/主要负责人/联系电话。parties 数据驱动渲染（演示 3 方：建设/施工/监理），分包 partyType=4 类型预留。',
      prdRef: '移动端-企业端/项目码模式-PRD §8 G4（V1.3）'
    },
    {
      id: 'm-pi-005', selector: '.pi-sup', position: 'top-right',
      title: '监管单位（卡4）', category: '数据约束', categoryColor: 'success',
      description: '三行：行业/专业监管单位=领域小类 supervisors 配置；属地监管单位=项目所在街道+「办事处」（随项目属地推，与实际系统口径一致）。',
      prdRef: '移动端-企业端/项目码模式-PRD §8 G4（V1.3）'
    }
  ],

  'mobile/enterprise-info': [
    {
      id: 'm-ei-001', selector: '#eiBody', position: 'top-right',
      title: '企业详情页结构', category: '交互说明', categoryColor: 'info',
      description: '企业码（basic 会话）快捷入口「基本信息」下钻页，与项目详情页同构（对称落地）。白底导航直进内容，三卡结构：企业基础信息→安全场景标签→监管单位（企业无四方责任体概念）。数据=UNIFIED_ENTERPRISE（统一演示主体天道医药）。',
      prdRef: '移动端-企业端/首页（企业码）-PRD §3.5（V1.4）'
    },
    {
      id: 'm-ei-002', selector: '.ei-card h3', position: 'top-right',
      title: '企业基础信息（卡1）', category: '交互说明', categoryColor: 'info',
      description: '8 行：企业名称/统一社会信用代码/经营状态/领域小类/所属区划/详细地址/主要负责人/联系电话。label 列 118px（信用代码 8 字标签适配，与项目详情页 76px 各自适配不共用）。',
      prdRef: '移动端-企业端/首页（企业码）-PRD §3.5（V1.4）'
    },
    {
      id: 'm-ei-003', selector: '.ei-scene-tag', position: 'top-right',
      title: '安全场景标签（卡2）', category: '交互说明', categoryColor: 'info',
      description: '蓝描边胶囊「危险化学品类 - 医药化工」，读领域小类配置 industryName 按企业领域匹配，与项目详情页同款全页唯一强调色。',
      prdRef: '移动端-企业端/首页（企业码）-PRD §3.5（V1.4）'
    },
    {
      id: 'm-ei-004', selector: '.ei-card:last-of-type', position: 'top-right',
      title: '监管单位（卡3）', category: '数据约束', categoryColor: 'success',
      description: '三行：行业/专业/属地监管单位——企业档案自带字段直取（industryDept/professionalDept/localDept，企业维度事实优先于领域配置默认）。',
      prdRef: '移动端-企业端/首页（企业码）-PRD §3.5（V1.4）'
    }
  ],

  'mobile/place-hazard-list': [
    {
      id: 'm-phl-001', selector: '.cl-search-area', position: 'top-right',
      title: '搜索框', category: '交互说明', categoryColor: 'info',
      description: '「搜索管控对象名称」即输即筛（phlFilter），放大镜线性图标——管控列表 cl-search 同款复用。页面整页白背景（无蓝渐变头部，2026-12-29 拍板）。',
      prdRef: '移动端-企业端/首页（企业码）-PRD §3.8（V1.5a）'
    },
    {
      id: 'm-phl-002', selector: '#phlFilterArea', position: 'top-right',
      title: '筛选 chip 双行', category: '交互说明', categoryColor: 'info',
      description: '类型 chip 单选+码色 chip 多选（管控列表风险列表区同款）。默认态按列表主体分流（V1.5b）：场所码列表只「场所」选中、「危险源」未选中（连带子卡/独立危险源卡默认隐藏，点亮恢复）；危险源码列表只「危险源」选中且场所行隐藏（该列表无场所卡）。计数实时：场所行=分组卡数（含 keyplace 关联分组卡），危险源行=独立危险源卡+危险源子卡（keyplace 子卡不计入）。',
      prdRef: '移动端-企业端/首页（企业码）-PRD §3.8（V1.5b）'
    },
    {
      id: 'm-phl-003', selector: '#phlList', position: 'top-right',
      title: '对象卡三形态', category: '数据约束', categoryColor: 'success',
      description: '分组卡=浅蓝渐变+类型图标+名称(子级数)+负责人+码色 QR+展开 chevron，展开后下属危险源子卡=白卡+树线（管控列表 toggleGroup 同款，整卡点击=展开/收起不导航）；独立场所卡=无子级平铺；独立危险源卡=无所属场所的危险源。点卡名/QR/子卡→写 selectedCodeObject 种子进对应码页；重点场所子卡（星形图标，主体关联过滤——basic=2 组 4 点位/project 按项目匹配）→charge-place。',
      prdRef: '移动端-企业端/首页（企业码）-PRD §3.8（V1.6c）'
    },
    {
      id: 'm-phl-004', selector: '.m-page', position: 'top-right',
      title: '数据口径与空态', category: '业务规则', categoryColor: 'warning',
      description: '按会话模式取统一源：basic/other=企业池 UNIFIED_PLACES/HAZARDS，project=项目池按当前激活身份项目名过滤（取法=MobileSession.getActiveIdentity()，直读 session.identity 在真实外壳恒 undefined）。重点场所并入=主体关联过滤（enterprises[].ent_name 纯全等，supersede 全量口径；project 无关联即空态不借演示主体）。筛选/搜索无匹配显示空态文案。独立打开（非外壳）跳回企业码。',
      prdRef: '移动端-企业端/首页（企业码）-PRD §3.8（V1.6b/c）'
    }
  ],

  'mobile/gov-inspect': [
    {
      id: 'm-gi-001', selector: '#giFab', position: 'top-right',
      title: '现场检查悬浮按钮', category: '交互说明', categoryColor: 'info',
      description: '右下角 FAB 常显（含无对象空态页——空态可发起，提交对象走统一源兜底）。点击写显式种子 checkExecuteMode=free 进入检查执行 free 模式（非检查表检查：无检查项 Tab，隐患录入/拍照签名/AI 分析与表单模式一致）。gov 会话一键巡查语义下的非检查表检查入口。',
      prdRef: '移动端-政府端/码上排查执行-PRD §3.2（V1.5）'
    }
  ],

  'mobile/check-list': [
    {
      id: 'm-cl-003', selector: '#clFab', position: 'top-right',
      title: '现场检查悬浮按钮', category: '交互说明', categoryColor: 'info',
      description: '右下角 FAB 常显（含无对象空态页——空态可发起，提交对象走统一源兜底）。点击写显式种子 checkExecuteMode=free 进入检查执行 free 模式（非检查表检查）。企业码上排查语义下的现场检查入口，与 gov-inspect FAB 同构。',
      prdRef: '移动端-企业端/码上排查-PRD §3.2（V1.5）'
    }
  ],

  'mobile/domain-hazard-stats': [
    {
      id: 'm-dh-001', selector: '#dhBody', position: 'top-right',
      title: '四段结构与合计口径', category: '交互说明', categoryColor: 'info',
      description: '企业看板④「隐患情况」下钻页（合计口径，页内不按等级过滤）。四段：①隐患数据（总数块+一般/重大双卡整改进度条）②隐患类型分析③排名（标题随模式：企业/项目/场所排名）④区域统计。数字与看板④同口径一致（按领域小类过滤+时间档继承看板当前档，页内无时间档 UI）。无传参独立打开=插画空态。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD（V1.16 新增）'
    },
    {
      id: 'm-dh-002', selector: '#dhBody .st-card:first-of-type', position: 'top-right',
      title: '双指标切换', category: '交互说明', categoryColor: 'info',
      description: '②③④三段各有「隐患数|整改率」双指标切换（dashSeg 点击重渲染），默认隐患数（2026-12-18 拍板：参考图整改率选中态废止）。隐患数=右值/条长按总数占比；整改率=右值百分比/条长按率值，明细行随切换换算。排名行=领域内主体对象全量占行（隐患归属=主体投影，同看板口径可溯源），无数据行 0 占行。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD（V1.16）'
    },
    {
      id: 'm-dh-003', selector: '#dhNav', position: 'top-right',
      title: '模式分叉与返回', category: '业务规则', categoryColor: 'warning',
      description: 'mode 随看板入口：basic=企业排名/project=项目排名/special=场所排名（实拍确认）；主体锚点=领域内该类型对象首条动态落定。返回=回看板保持状态：小类经 selectedDomainSubcat 写回恢复、时间档经 doHzRange 持久镜像恢复、Tab=统计看板为默认态天然保持；外壳内走 mobileBack（返回弹回下钻直接来源）。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD AC-GOV-CL-18/19（V1.20）'
    },
    {
      id: 'm-dh-004', selector: '#dhBody', position: 'top-right',
      title: '空态', category: '验收标准', categoryColor: 'danger',
      description: '无 domainHazardDrill 传参（种子读取即消费，独立打开）→ 插画空态「未获取到领域小类上下文/请从企业看板「隐患情况」进入」+自绘返回头。必须从看板④入口进入才有数据。',
      prdRef: '移动端-政府端/管控列表（政府端）-PRD AC-GOV-CL-18'
    }
  ]
};
