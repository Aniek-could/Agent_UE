window.UE_AGENT_DATA = {
  researchDate: "2026-11-18",
  projectPath: "E:\\Game(UE)\\Online-game",
  projectUrl: "file:///E:/Game%28UE%29/Online-game/",
  companies: [
    {
      name: "腾讯 IEG",
      role: "游戏客户端开发 · 2027 应届",
      sourceType: "岗位原文",
      url: "https://join.qq.com/post.html?pid=1&post=107",
      summary: "职责直接覆盖编辑器、检查机制、性能优化、可测试支持、网络与构建发布；加分项明确提到 AI Agent 流程、Coding Agent、AI 提效工具与玩法结合。",
      tags: ["算法 / 数据结构", "Editor", "性能与测试", "构建发布", "AI Agent"]
    },
    {
      name: "完美世界",
      role: "UE5 客户端 / Gameplay",
      sourceType: "UE5 岗位原文",
      url: "https://www.zhaopin.com/jobdetail/CC203694480J40559121514.htm",
      portalUrl: "https://jobs.games.wanmei.com/school.html",
      summary: "公开 UE5 岗位强调 GAS、Gameplay、C++、工具链、TCP/UDP、多线程与 Linux 调试；适合用来校准底层与工具能力。",
      tags: ["UE5", "GAS", "C++", "TCP/UDP", "工具链"]
    },
    {
      name: "网易游戏",
      role: "游戏研发 / 客户端",
      sourceType: "校招入口",
      url: "https://game.campus.163.com/",
      summary: "岗位方向长期重视 C++、算法、数据结构、操作系统、网络、引擎与工程实现，适合作为基础能力底线。",
      tags: ["C++", "算法", "操作系统", "网络", "引擎"]
    },
    {
      name: "米哈游",
      role: "UE / Unity 客户端与 Gameplay",
      sourceType: "校招入口",
      url: "https://campus.mihoyo.com/",
      summary: "客户端方向重视 C++、Gameplay 系统、引擎使用、性能意识、代码质量与跨职能协作，成品表达能力也很重要。",
      tags: ["C++", "Gameplay", "Unreal", "性能", "协作"]
    },
    {
      name: "字节跳动",
      role: "游戏客户端 / AI Agent",
      sourceType: "校招入口",
      url: "https://jobs.bytedance.com/campus",
      summary: "岗位池同时包含游戏客户端与 AI Agent 方向，交叉点适合做工具调用、自动化、评测、日志与平台化能力。",
      tags: ["游戏客户端", "AI Agent", "工具调用", "平台化"]
    },
    {
      name: "莉莉丝",
      role: "客户端 / 服务器工程",
      sourceType: "招聘入口",
      url: "https://jobs.lilith.com/",
      summary: "工程岗位重视 C/C++、算法、TCP/IP、多线程、设计模式与线上问题能力，适合补齐联机系统的工程基本功。",
      tags: ["C++", "TCP/IP", "多线程", "线上问题"]
    },
    {
      name: "鹰角网络",
      role: "UE 客户端 / Gameplay",
      sourceType: "校招入口",
      url: "https://campus.hypergryph.com/campus_apply/hypergryph/26326/",
      summary: "方向聚焦 UE、客户端架构、玩法实现与工程质量，适合展示完整可运行项目而不是零散知识点。",
      tags: ["Unreal", "Gameplay", "客户端架构", "工程质量"]
    },
    {
      name: "叠纸游戏",
      role: "UE5 Gameplay / 客户端",
      sourceType: "校招入口",
      url: "http://jobs.papegames.cn/campus_apply/papegames/99986#/",
      summary: "UE5 客户端方向强调玩法开发、动画与工具协作；适合通过可运行 FPS 模块证明落地能力。",
      tags: ["UE5", "Gameplay", "动画", "工具协作"]
    }
  ],
  priorities: [
    {
      level: "P0",
      title: "岗位硬门槛",
      description: "C++、算法、数据结构、操作系统、TCP/UDP 与调试。所有游戏客户端岗位的面试底座。",
      modules: ["foundation"],
      evidence: "腾讯、网易、完美世界、莉莉丝共同要求"
    },
    {
      level: "P0",
      title: "先把现有 LAN FPS 跑稳",
      description: "看懂 LANGameInstance 的 Host / Join / Travel，理解服务器权威与 Property Replication。",
      modules: ["lan-baseline", "replication"],
      evidence: "直接对应当前 Online-game 与关卡 MultiplayerShooting"
    },
    {
      level: "P0",
      title: "做出 Bridge 最小闭环",
      description: "建立 AgentBridge 插件和只读工具，再增加预览、确认、审计和回滚。",
      modules: ["bridge-readonly", "bridge-write"],
      evidence: "腾讯岗位已明确 AI Agent 流程与 AI 提效工具"
    },
    {
      level: "P1",
      title: "形成大厂可信的项目证据",
      description: "Editor 工具链、自动联机测试、性能指标、日志和可重复报告，补足普通课程项目没有的工程深度。",
      modules: ["toolchain", "automation", "hardening"],
      evidence: "腾讯岗位职责明确提到编辑器、检查机制、性能、测试与构建发布"
    },
    {
      level: "P2",
      title: "把项目讲成作品",
      description: "架构图、README、2–3 分钟演示和面试问答，把代码能力映射到具体校招岗位。",
      modules: ["portfolio"],
      evidence: "所有客户端/AI Agent 岗位都会追问项目贡献与技术取舍"
    }
  ],
  modules: [
    {
      id: "foundation",
      index: "00",
      label: "P0 · FOUNDATION",
      priority: "P0",
      icon: "CS",
      accent: "#ff9f52",
      title: "C++ / 算法 / 网络底座",
      description: "先补齐岗位笔试与面试共同要求的底层能力，并把结果落到 Online-game 的网络诊断代码里。",
      tags: ["C++", "算法", "TCP/UDP", "OS"],
      goals: [
        "能解释指针、所有权、RAII、线程与事件循环",
        "能分析常见数据结构的复杂度和适用场景",
        "理解 TCP/UDP 差异、可靠传输与 FPS 状态同步",
        "能在 Online-game 输出一份服务器/客户端诊断快照"
      ],
      project: "在现有 FPS 中新增只读网络诊断能力：记录 NetMode、本机玩家、服务器时间和关键帧率/延迟数据，为后续 Agent 读取比赛状态打基础。",
      paths: [
        "Source/Local_AdventureGame/AgentBridge/",
        "Source/Local_AdventureGame/Build.cs",
        "Config/DefaultEngine.ini"
      ],
      steps: [
        "先不写 HTTP。创建一个空的 AgentBridge Runtime 模块和 FGameNetworkSnapshot 数据结构。",
        "加入 UAgentTelemetrySubsystem，定时收集 NetMode、MatchId、PlayerId、Timestamp、FPS。",
        "增加控制台命令 Agent.PrintSnapshot，在 Host 与 Client 各打印一次结果。",
        "故意断开客户端，确认子系统能捕获断线原因，不产生悬空指针。",
        "把输出整理成 JSON 字符串，但暂时只写日志，不开放任何写操作。"
      ],
      acceptance: [
        "Host 与 Client 的 NetMode 判断正确",
        "断线后无崩溃、无野指针",
        "控制台能输出结构稳定的 JSON 快照"
      ],
      groups: [
        {
          title: "语言与计算机基础",
          description: "优先覆盖笔试、面试和 UE C++ 长期会重复使用的部分。",
          lessons: [
            { id: "cpp-ownership", title: "C++ 指针、所有权与 RAII", minutes: 90, description: "对象生命周期、引用、智能指针与 UE UObject 所有权边界。", links: [{ label: "Microsoft C++ 文档", url: "https://learn.microsoft.com/zh-cn/cpp/cpp/" }, { label: "UE UObject", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-uobject" }] },
            { id: "algorithms-core", title: "数组、哈希表、树与复杂度", minutes: 120, description: "先覆盖游戏客户端最高频的数据结构与算法问题。", links: [{ label: "Hello 算法", url: "https://www.hello-algo.com/" }, { label: "VisuAlgo 可视化", url: "https://visualgo.net/zh" }] },
            { id: "os-thread", title: "线程、锁与 Game Thread", minutes: 90, description: "理解线程安全、任务队列和 UE 主线程约束。", links: [{ label: "UE Async API", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Core/Async/Async" }] },
            { id: "network-protocol", title: "TCP / UDP 与 FPS 同步", minutes: 100, description: "理解可靠传输、丢包、延迟和服务端权威。", links: [{ label: "Gaffer: Networked Physics", url: "https://gafferongames.com/post/networked_physics_2004/" }, { label: "UE Networking", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine" }] }
          ]
        }
      ]
    },
    {
      id: "lan-baseline",
      index: "01",
      label: "P0 · LAN BASELINE",
      priority: "P0",
      icon: "LAN",
      accent: "#5fd3df",
      title: "现有局域网联机基线",
      description: "以 Online-game 已完成的 Host / Join / ClientTravel 为基础，先把联机状态、异常和证据做清楚。",
      tags: ["Listen Server", "ClientTravel", "NetMode"],
      goals: [
        "读懂 LANGameInstance 与 ULANMenuWidget 的调用链",
        "区分 Host、Client、Standalone 和 Dedicated Server",
        "能稳定启动一台主机和多个客户端",
        "能量化记录加入、断线、失败和重连状态"
      ],
      project: "审计并加固现有 LAN 流程，增加房间状态机与联机测试快照。目标是让任意一条失败路径都有明确错误码和日志。",
      paths: [
        "Source/Local_AdventureGame/UI/LANGameInstance.h/.cpp",
        "Source/Local_AdventureGame/UI/ULANMenuWidget.h/.cpp",
        "Content/LP_FPSLite_JC/Maps/MultiplayerShooting.umap"
      ],
      steps: [
        "画出 HostLANGame、JoinLANGame、LeaveLANGame 的调用顺序与所在进程。",
        "把 bLANActive 扩展为 Idle、Hosting、Connecting、Connected、Failed 状态机。",
        "在 MultiplayerShooting 中分别以 Listen Server 和两个 Client 启动，记录每个端 NetMode。",
        "为 IP 错误、端口不可达、主机退出增加结构化错误码。",
        "让 Agent.PrintSnapshot 在四个端输出一致匹配的 MatchId 和 PlayerId。"
      ],
      acceptance: [
        "PIE 或独立进程中 1 Host + 2 Clients 可稳定进入",
        "客户端退出后 Host 不崩溃",
        "联机成功/失败都能从日志与状态接口读取"
      ],
      groups: [
        {
          title: "读懂当前实现",
          description: "先理解自己已经写出来的 LAN 代码，再扩展。",
          lessons: [
            { id: "lan-read-code", title: "拆解 LANGameInstance 的 Host / Join 流程", minutes: 60, description: "串起 ServerTravel、ClientTravel、Port 与地图路径。", links: [{ label: "UE Networking", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine" }] },
            { id: "lan-netmode", title: "NetMode、Authority 与 PlayerController", minutes: 70, description: "确认哪些代码只在服务器执行，哪些需要复制到客户端。", links: [{ label: "UE Networking Overview", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine" }] },
            { id: "lan-test-matrix", title: "建立 LAN 启动与异常测试矩阵", minutes: 75, description: "覆盖正常、错误 IP、端口占用、主机退出与客户端断线。", links: [{ label: "UE Automation Test", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine" }] },
            { id: "lan-snapshot", title: "生成第一份联机快照", minutes: 80, description: "输出 server/client 的玩家、地图、时间与连接状态。", links: [] },
            { id: "lan-errors", title: "联机失败处理与结构化日志", minutes: 60, description: "把 TravelFailure、NetworkFailure 映射成可查询错误。", links: [{ label: "UE Travel Failure Docs", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/ETravelFailure__Type" }] }
          ]
        }
      ]
    },
    {
      id: "replication",
      index: "02",
      label: "P1 · GAMEPLAY NET",
      priority: "P1",
      icon: "NET",
      accent: "#91d59f",
      title: "Gameplay 与网络复制",
      description: "把当前射击、武器、拾取与投射物从“能联机”推进到“服务器权威且状态一致”。",
      tags: ["Replication", "RPC", "Authority"],
      goals: [
        "理解 Actor / PlayerState / GameState 的责任边界",
        "掌握 Replicated Property、RepNotify 与 RPC",
        "能验证武器射击、拾取和投射物在客户端一致",
        "能识别并解释延迟、预测和服务器纠偏"
      ],
      project: "选择当前项目中的武器开火或拾取流程，修正为非客户端直接改权威状态，并增加可在 Host/Client 对照的验证数据。",
      paths: [
        "Source/Local_AdventureGame/Variant_Shooter/Weapons/",
        "Source/Local_AdventureGame/PickUp/",
        "Source/Local_AdventureGame/Variant_Shooter/ShooterCharacter.cpp"
      ],
      steps: [
        "先画武器开火从输入到命中、扣弹、UI 更新的完整时序图。",
        "把所有权威状态修改放到 Server RPC 或服务器函数内，并校验弹药与所有权。",
        "给弹药、当前武器和命中结果添加 Replicated / RepNotify。",
        "在 Host 与 Client 同时显示相同状态，使用两个客户端对照。",
        "最后记录 RTT 与状态差异，写成一条可复现的自动化验收步骤。"
      ],
      acceptance: [
        "Client 不能伪造弹药与命中结果",
        "两个客户端的武器和弹药显示一致",
        "延迟下仍然遵守服务器权威"
      ],
      groups: [
        {
          title: "复制与权威",
          description: "这是游戏客户端岗位最容易被深挖的部分。",
          lessons: [
            { id: "rep-actors", title: "Actor / PlayerState / GameState 职责", minutes: 75, description: "区分短期 Actor 状态与跨重生玩家状态。", links: [{ label: "Gameplay Framework", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine" }] },
            { id: "rep-properties", title: "Replicated Property 与 RepNotify", minutes: 90, description: "用 UI 或表现层证明属性复制成功。", links: [{ label: "UE Networking", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine" }] },
            { id: "rep-weapon", title: "武器开火的 Server RPC", minutes: 90, description: "服务器验证命中、弹药和状态，再复制结果。", links: [{ label: "UE Multiplayer Programming", url: "https://dev.epicgames.com/community/learning/courses/pE2/unreal-engine-multiplayer-programming/3vKX/unreal-engine-multiplayer-programming-basic-replication" }] },
            { id: "rep-pickup", title: "拾取与武器切换的网络一致性", minutes: 75, description: "处理所有权、占用竞争和拾取失败。", links: [{ label: "UE Networking Resources", url: "https://dev.epicgames.com/community/learning/courses/pE2/unreal-engine-multiplayer-programming" }] },
            { id: "rep-projectile", title: "投射物与伤害的权威验证", minutes: 75, description: "避免客户端直接提交伤害结果。", links: [{ label: "UE Networking", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine" }] },
            { id: "rep-latency", title: "延迟、预测与网络调试", minutes: 60, description: "观察 ping、丢包和状态纠偏。", links: [{ label: "UE Network Emulation", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/network-emulation-in-unreal-engine" }] }
          ]
        }
      ]
    },
    {
      id: "toolchain",
      index: "03",
      label: "P1 · TOOLCHAIN",
      priority: "P1",
      icon: "ED",
      accent: "#ff9f52",
      title: "Editor 工具链与自动化",
      description: "把编辑器操作、资产检查与自动化测试做成可复用工具，直接对应大厂客户端岗位中的编辑器职责。",
      tags: ["Editor Plugin", "Subsystem", "Automation"],
      goals: [
        "理解 Runtime 与 Editor 模块的边界",
        "能创建 Editor Plugin、Subsystem 和工具注册表",
        "能实现只读检查、预览与可撤销编辑",
        "能为工具运行自动化测试"
      ],
      project: "在 Online-game 内创建真正的 AgentBridge 插件，先提供地图检查、Actor 查询和资源审计三类 Editor 工具。",
      paths: [
        "Plugins/AgentBridge/AgentBridge.uplugin",
        "Plugins/AgentBridge/Source/AgentBridgeRuntime/",
        "Plugins/AgentBridge/Source/AgentBridgeEditor/"
      ],
      steps: [
        "创建 AgentBridge 插件，并拆成 Runtime 与 Editor 两个模块。",
        "Runtime 只保留跨环境协议和只读快照；Editor 负责资产与场景操作。",
        "实现 CheckMap 工具：检查出生点、武器刷新点、空引用和重复 Actor。",
        "为修改类工具加入 DryRun 与 FScopedTransaction。",
        "为 CheckMap 写一条 Unreal Automation Test，并让输出成为 JSON。"
      ],
      acceptance: [
        "插件可独立编译并在 Editor 启动日志出现",
        "CheckMap 能发现至少一种真实场景问题",
        "写操作可预览、可撤销"
      ],
      groups: [
        {
          title: "插件架构",
          description: "先把模块边界和生命周期搭正确。",
          lessons: [
            { id: "tool-plugin", title: "创建 Runtime + Editor 双模块插件", minutes: 75, description: "配置 uplugin、Build.cs、模块依赖与加载阶段。", links: [{ label: "UE Plugins", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/plugins-in-unreal-engine" }] },
            { id: "tool-subsystem", title: "用 Subsystem 承载工具注册表", minutes: 90, description: "统一工具名称、参数 Schema、风险等级和处理函数。", links: [{ label: "UE Subsystems", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-subsystems-in-unreal-engine" }] },
            { id: "tool-transaction", title: "DryRun、FScopedTransaction 与 Undo", minutes: 75, description: "编辑器修改先预览，再执行并可撤销。", links: [{ label: "FScopedTransaction", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Core/FScopedTransaction" }] }
          ]
        },
        {
          title: "检查与测试",
          description: "让工具结果可以被自动化验证。",
          lessons: [
            { id: "tool-map-check", title: "地图出生点与刷新点检查器", minutes: 75, description: "查询 World、Actor、碰撞和标签并返回结构化结果。", links: [{ label: "UE Editor Scripting", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/scripting-the-unreal-editor-using-python" }] },
            { id: "tool-automation", title: "给 Editor 工具写自动化测试", minutes: 75, description: "覆盖参数校验、空场景与问题地图。", links: [{ label: "UE Automation Testing", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine" }] }
          ]
        }
      ]
    },
    {
      id: "bridge-readonly",
      index: "04",
      label: "P0 · BRIDGE READONLY",
      priority: "P0",
      icon: "API",
      accent: "#b8a3ff",
      title: "Agent Bridge 只读闭环",
      description: "让外部 Agent 能安全读取 Online-game 的服务器、比赛、日志和网络状态，不开放任何写入能力。",
      tags: ["HTTP", "JSON", "Telemetry", "Auth"],
      goals: [
        "能设计稳定的工具 Schema 与统一响应结构",
        "区分只读、低风险写入和高风险操作",
        "实现令牌校验、超时、请求 ID 与日志",
        "让 Python/Agent 成功读取实际 FPS 状态"
      ],
      project: "在 AgentBridge 插件中实现只读工具服务和 Python 客户端，Agent 能回答“当前谁在线、在哪张地图、网络状态如何”。",
      paths: [
        "Plugins/AgentBridge/Source/AgentBridgeRuntime/Tools/",
        "Plugins/AgentBridge/Protocol/tools.json",
        "Tools/agent_client.py"
      ],
      steps: [
        "定义 tools.json：工具名、版本、参数、返回字段、风险等级与超时。",
        "实现 get_server_status 与 get_match_snapshot，只读取服务器权威数据。",
        "加入 Authorization Token、request_id、时间戳与统一错误对象。",
        "实现 collect_logs 和 query_network_metrics，限制文件范围与返回数量。",
        "用 Python 连续调用 3 个工具，形成一条可重复的诊断流程。"
      ],
      acceptance: [
        "Agent 可以读取 LAN Host 与 Client 状态",
        "错误参数和错误令牌都被明确拒绝",
        "同一 request_id 能贯穿调用日志与返回结果"
      ],
      groups: [
        {
          title: "协议与安全边界",
          description: "先定义契约，再写接口。",
          lessons: [
            { id: "bridge-contract", title: "工具 Schema、版本与统一响应", minutes: 60, description: "学习 JSON Schema、错误码和兼容升级。", links: [{ label: "JSON Schema", url: "https://json-schema.org/learn/getting-started-step-by-step" }, { label: "MCP Tools", url: "https://modelcontextprotocol.io/docs/concepts/tools" }] },
            { id: "bridge-auth", title: "令牌、局域网绑定与参数白名单", minutes: 75, description: "只允许受信调用源和有限工具参数。", links: [{ label: "OWASP API Security", url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/" }] }
          ]
        },
        {
          title: "FPS 只读工具",
          description: "让 Agent 看到真实的 UE 联机状态。",
          lessons: [
            { id: "bridge-status", title: "get_server_status", minutes: 75, description: "返回地图、模式、在线玩家、运行时长和 NetMode。", links: [] },
            { id: "bridge-match", title: "get_match_snapshot", minutes: 75, description: "读取 PlayerState、GameState 与武器状态摘要。", links: [{ label: "Gameplay Framework", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine" }] },
            { id: "bridge-observe", title: "collect_logs 与网络指标查询", minutes: 80, description: "控制日志范围、数量与敏感信息。", links: [{ label: "UE Logging", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/logging-in-unreal-engine" }] },
            { id: "bridge-python", title: "Python Agent 调用真实 LAN 状态", minutes: 75, description: "实现超时、重试、结果校验与诊断报告。", links: [{ label: "Python HTTP Client", url: "https://docs.python.org/3/library/http.client.html" }] }
          ]
        }
      ]
    },
    {
      id: "bridge-write",
      index: "05",
      label: "P0 · SAFE WRITE",
      priority: "P0",
      icon: "MCP",
      accent: "#91d59f",
      title: "受控写入与 MCP",
      description: "从只读工具扩展到受控执行：预览、确认、审计、幂等和回滚，最终封装成 MCP 工具。",
      tags: ["MCP", "Preview", "Audit", "Rollback"],
      goals: [
        "能对工具调用进行风险分级和人工确认",
        "能实现 DryRun、idempotency_key 与审计日志",
        "能对失败和部分成功执行补偿或回滚",
        "能把 Bridge 暴露成 MCP 工具"
      ],
      project: "实现三条真实工具：调整比赛参数、生成测试机器人、启动 LAN 测试。所有写操作都必须先预览并可回滚。",
      paths: [
        "Plugins/AgentBridge/Source/AgentBridgeRuntime/Tools/Write/",
        "Plugins/AgentBridge/Config/policy.json",
        "Tools/mcp_server/",
        "Saved/AgentBridge/Audit/"
      ],
      steps: [
        "定义风险等级 ReadOnly、LowRisk、NeedsConfirm、Dangerous。",
        "为 apply_match_config 实现 DryRun，先返回旧值、新值与影响对象数。",
        "加入 idempotency_key，重复请求不能重复生成 Bot 或重复修改。",
        "把每次调用写入保存前后值、确认人、结果与耗时的审计日志。",
        "最后封装 MCP server，并验证 Agent 能连续调用查询、预览、执行三个工具。"
      ],
      acceptance: [
        "任何写工具先预览后执行",
        "重复请求不会产生重复对象",
        "失败后能恢复配置并生成审计记录"
      ],
      groups: [
        {
          title: "风险与确认",
          description: "Agent 的能力来自工具，风险也来自工具。",
          lessons: [
            { id: "write-policy", title: "工具风险等级与批准流程", minutes: 70, description: "只读、低风险、需确认和高危操作分权。", links: [{ label: "MCP Security", url: "https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices" }] },
            { id: "write-dryrun", title: "apply_match_config 的 DryRun 与前后值", minutes: 75, description: "先展示影响，再等待批准执行。", links: [{ label: "JSON Patch", url: "https://jsonpatch.com/" }] },
            { id: "write-idempotent", title: "幂等键与重复调用保护", minutes: 80, description: "避免 Agent 重试造成重复 Bot 和重复修改。", links: [{ label: "OWASP API Security", url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/" }] }
          ]
        },
        {
          title: "执行闭环与 MCP",
          description: "让写入可见、可追踪、可撤回。",
          lessons: [
            { id: "write-audit", title: "审计日志与失败恢复", minutes: 80, description: "记录 request_id、工具、旧值、新值、确认与补偿结果。", links: [{ label: "OpenTelemetry", url: "https://opentelemetry.io/docs/" }] },
            { id: "write-mcp", title: "封装 MCP 工具服务", minutes: 120, description: "把三个 Bridge 工具注册为可发现、可调用的 MCP 工具。", links: [{ label: "Build an MCP Server", url: "https://modelcontextprotocol.io/docs/develop/build-server" }] }
          ]
        }
      ]
    },
    {
      id: "automation",
      index: "06",
      label: "P1 · LAN AUTOMATION",
      priority: "P1",
      icon: "TEST",
      accent: "#5fd3df",
      title: "LAN FPS 自动联机测试",
      description: "把“启动服务器、连接客户端、检查状态、截图、报告”做成一条可重复的自动化链路。",
      tags: ["Unreal Automation", "Gauntlet", "Reports"],
      goals: [
        "能通过命令行启动 Server 与客户端",
        "能断言加入、出生、武器和基础复制状态",
        "能保存日志、截图、网络指标与失败阶段",
        "能一键重跑并对比上一轮结果"
      ],
      project: "在 Online-game 中增加 LAN Smoke Test：1 个 Host、2 个 Client、固定地图和 5 分钟快速回归。",
      paths: [
        "Scripts/StartLANTest.ps1",
        "Saved/AgentBridge/TestRuns/",
        "Plugins/AgentBridge/Source/AgentBridgeRuntime/TestRunner/"
      ],
      steps: [
        "固定启动参数：server、client、map、port、log 与证据输出目录。",
        "让 Agent 等待 Host 就绪，再依次启动 2 个 Client。",
        "用 get_match_snapshot 断言玩家数、地图名、NetMode 与武器状态。",
        "失败时保存服务器日志、客户端日志、最后一张截图和 request_id。",
        "把 report.json 写入 TestRuns，下一次运行时对比玩家数、延迟和失败项。"
      ],
      acceptance: [
        "一条命令完成 Server + Client 的启动与停止",
        "报告可以定位具体失败阶段",
        "同一版本重复运行结果稳定"
      ],
      groups: [
        {
          title: "启动与断言",
          description: "先保证测试可启动，再保证断言有意义。",
          lessons: [
            { id: "auto-launch", title: "命令行启动 Dedicated Server 与客户端", minutes: 90, description: "掌握 map、port、log、window 和超时参数。", links: [{ label: "UE Command-Line Arguments", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/command-line-arguments-in-unreal-engine" }] },
            { id: "auto-assert", title: "加入、出生与复制状态断言", minutes: 75, description: "把 UI 上能看到的正确状态变成可编程断言。", links: [{ label: "UE Automation Test", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine" }] }
          ]
        },
        {
          title: "证据与回归",
          description: "测试失败时必须能解释为什么失败。",
          lessons: [
            { id: "auto-evidence", title: "日志、截图与网络指标归档", minutes: 60, description: "按 run_id 统一保存所有证据。", links: [{ label: "Gauntlet Automation", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/gauntlet-automation-framework-in-unreal-engine" }] },
            { id: "auto-report", title: "生成 report.json 并显示在网站", minutes: 75, description: "把成功、失败、帧率和延迟变成可视化结果。", links: [{ label: "JSON Schema", url: "https://json-schema.org/learn/getting-started-step-by-step" }] },
            { id: "auto-regression", title: "一键重跑与结果对比", minutes: 60, description: "对比本次和上次测试，突出退化项。", links: [] }
          ]
        }
      ]
    },
    {
      id: "hardening",
      index: "07",
      label: "P1 · HARDENING",
      priority: "P1",
      icon: "QA",
      accent: "#b8a3ff",
      title: "性能、安全与稳定性",
      description: "让 Bridge 和 FPS 自动化不只是能跑，还能承受超时、断线、并发、内存和权限问题。",
      tags: ["Performance", "Security", "Observability"],
      goals: [
        "能定位 Game Thread、生命周期和竞态问题",
        "能使用 stat net、Insights 等工具观察性能",
        "能实现超时、取消、幂等和失败恢复",
        "能说明 LAN 管理接口的安全边界"
      ],
      project: "对 AgentBridge 执行中型 LAN 场景压测：2 个客户端、多个 Bot、连续查询和断线重连，并输出瓶颈报告。",
      paths: [
        "Plugins/AgentBridge/Source/AgentBridgeRuntime/Core/",
        "Saved/AgentBridge/Profiles/",
        "Config/DefaultGame.ini"
      ],
      steps: [
        "审计模块卸载、World 切换和异步回调中的生命周期。",
        "使用 stat net 与 Insights 记录 Bridge 查询期间的主线程与网络开销。",
        "模拟 Agent 超时、重复请求和客户端断线，检查是否留下半完成状态。",
        "为每个工具建立日志字段和错误码字典。",
        "写一份性能与故障报告，列出瓶颈、复测方法和剩余风险。"
      ],
      acceptance: [
        "Agent 查询不造成明显帧率抖动",
        "超时与断线不会导致崩溃或重复操作",
        "每个错误都能通过 request_id 追到完整链路"
      ],
      groups: [
        {
          title: "性能与生命周期",
          description: "UE 工程问题经常出在线程和对象生命周期。",
          lessons: [
            { id: "hard-thread", title: "Game Thread、异步回调与对象失效", minutes: 75, description: "防止在错误线程或已销毁 World 上访问对象。", links: [{ label: "UE Async API", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Core/Async/Async" }] },
            { id: "hard-profile", title: "stat net 与 Insights 性能剖析", minutes: 75, description: "量化网络与主线程开销，而不只看任务管理器。", links: [{ label: "UE Insights", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/insights-profiler-in-unreal-engine" }, { label: "Network Profiler", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/network-profiling-in-unreal-engine" }] }
          ]
        },
        {
          title: "可靠性",
          description: "把失败当成正常路径设计。",
          lessons: [
            { id: "hard-idempotent", title: "超时、取消、重试与幂等", minutes: 60, description: "避免重复开局、重复 Bot 和重复配置。", links: [{ label: "OWASP API Security", url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/" }] },
            { id: "hard-observability", title: "结构化日志与请求追踪", minutes: 60, description: "串起 request_id、match_id、工具名与耗时。", links: [{ label: "OpenTelemetry", url: "https://opentelemetry.io/docs/" }] },
            { id: "hard-stress", title: "中型场景与断线压测", minutes: 120, description: "验证 2 Clients、多个 Bot、连续工具调用和恢复。", links: [{ label: "UE Network Emulation", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/network-emulation-in-unreal-engine" }] }
          ]
        }
      ]
    },
    {
      id: "portfolio",
      index: "08",
      label: "P2 · PORTFOLIO",
      priority: "P2",
      icon: "CV",
      accent: "#91d59f",
      title: "作品集与岗位映射",
      description: "把 Online-game 的 LAN、工具链、Agent Bridge 与自动测试整理成可验证、可讲解的项目证据。",
      tags: ["README", "Demo", "Interview"],
      goals: [
        "能用一张图讲清楚 UE、Bridge、Agent 与 FPS 的关系",
        "能用数字说明测试、性能和效率改进",
        "能准备 30 秒、2 分钟和深挖版讲解",
        "能把项目映射到腾讯、网易、米哈游等具体岗位"
      ],
      project: "输出 README、架构图、演示视频和一页岗位映射，确保面试官能快速看到你的核心技术贡献。",
      paths: [
        "README.md",
        "Docs/architecture.md",
        "Docs/demo.mp4",
        "Saved/AgentBridge/TestRuns/"
      ],
      steps: [
        "画出 Agent → MCP → Bridge → Online-game → FPS 的完整调用链。",
        "README 写清安装、启动、工具列表、安全边界、测试命令和真实截图。",
        "录制一条 2–3 分钟演示：查询状态、预览修改、执行、验证、回滚。",
        "准备三个数字：联机测试耗时、重复率下降、平均或峰值性能变化。",
        "按岗位拆三版口径：UE 客户端、工具链工程、AI Agent 应用。"
      ],
      acceptance: [
        "面试官无需你口头补充就能看懂架构",
        "演示包含成功和失败两条路径",
        "简历里每条描述都有代码或报告证据"
      ],
      groups: [
        {
          title: "项目材料",
          description: "用工程证据替代“我学习过”。",
          lessons: [
            { id: "portfolio-architecture", title: "架构图与调用链", minutes: 60, description: "展示 Editor、Server、Agent 和 FPS 的边界。", links: [{ label: "Mermaid", url: "https://mermaid.js.org/intro/" }] },
            { id: "portfolio-readme", title: "README 与快速启动", minutes: 90, description: "安装、运行、工具、安全、测试、截图一页说清。", links: [{ label: "GitHub README", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes" }] },
            { id: "portfolio-demo", title: "2–3 分钟可撤销演示", minutes: 120, description: "从自然语言请求到验证与回滚，完整展示。", links: [{ label: "MCP Introduction", url: "https://modelcontextprotocol.io/docs/getting-started/intro" }] },
            { id: "portfolio-interview", title: "三版简历与面试讲解", minutes: 60, description: "分别映射 UE 客户端、工具链、Agent 平台岗位。", links: [] }
          ]
        }
      ]
    }
  ]
};
