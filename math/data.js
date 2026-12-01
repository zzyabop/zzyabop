window.MATH_DATA = {
  version: 1,
  chapters: [
    { id: "limit", course: "calculus", volume: "上册", name: "第一章 · 函数与极限", short: "极限", description: "极限计算、连续性、等价无穷小与泰勒思想" },
    { id: "derivative", course: "calculus", volume: "上册", name: "第二章 · 微积分的基本概念（微分）", short: "导数", description: "求导法则、隐函数、参数方程与高阶导数" },
    { id: "indefinite", course: "calculus", volume: "上册", name: "第三章 · 积分的计算及应用（不定积分）", short: "不定积分", description: "换元、分部积分与有理函数积分" },
    { id: "definite", course: "calculus", volume: "上册 / 下册", name: "定积分、反常积分及其应用", short: "定积分", description: "定积分计算、面积、体积与反常积分" },
    { id: "applications", course: "calculus", volume: "上册", name: "第四章 · 微分中值定理与泰勒公式", short: "导数应用", description: "单调性、极值、不等式、渐近线与最优化" },
    { id: "geometry", course: "calculus", volume: "上册", name: "第五章 · 向量代数与空间解析几何", short: "空间几何", description: "向量运算、直线平面、距离与位置关系" },
    { id: "multivar", course: "calculus", volume: "上册", name: "第六章 · 多元函数微分学", short: "多元微分", description: "重极限、偏导数、切平面与多元极值" },
    { id: "multiple", course: "calculus", volume: "下册", name: "第七章 · 重积分", short: "重积分", description: "积分次序、极坐标、二重与三重积分" },
    { id: "line", course: "calculus", volume: "下册", name: "第八章 · 曲线积分与曲面积分", short: "线面积分", description: "Green 公式、Gauss 公式与路径无关" },
    { id: "ode", course: "calculus", volume: "下册", name: "第九章 · 常微分方程", short: "微分方程", description: "可分离方程、一阶线性方程与二阶常系数方程" },
    { id: "series", course: "calculus", volume: "下册", name: "第十章 · 无穷级数与 Fourier 级数", short: "级数", description: "敛散性、幂级数、Taylor 级数与 Fourier 级数" },
    { id: "analysis-seq", course: "analysis", volume: "拓展", name: "数列极限与完备性", short: "数列极限", description: "单调有界、夹逼、Stolz 公式与确界思想" },
    { id: "analysis-cont", course: "analysis", volume: "拓展", name: "连续与一致连续", short: "连续性", description: "连续性的 ε–δ 语言、一致连续与闭区间性质" },
    { id: "analysis-diff", course: "analysis", volume: "拓展", name: "微分学的严格化", short: "分析微分", description: "中值定理、Darboux 性质与严格证明" },
    { id: "analysis-int", course: "analysis", volume: "拓展", name: "积分学与可积性", short: "分析积分", description: "Riemann 可积、积分中值定理与估计" },
    { id: "analysis-series", course: "analysis", volume: "拓展", name: "函数项级数", short: "一致收敛", description: "一致收敛、逐项积分与逐项求导" }
  ],
  errorPoints: [
    { id: "concept", name: "概念不清", hint: "定义、定理条件或适用边界没有分清", color: "#7c6ee6" },
    { id: "formula", name: "公式记错", hint: "公式符号、系数或成立条件记错", color: "#d97706" },
    { id: "calculation", name: "计算失误", hint: "代数变形、符号、代入或算术出错", color: "#dc6b55" },
    { id: "method", name: "方法没想到", hint: "尚未建立题型与解题方法之间的联系", color: "#167c73" },
    { id: "condition", name: "条件漏看", hint: "忽略定义域、端点、方向或收敛条件", color: "#3478b9" },
    { id: "review", name: "小测答错", hint: "由小测结果自动加入，可重新选择错因", color: "#8b5e4a" }
  ],
  questions: [
    {
      id: "G-LIM-01", course: "calculus", chapter: "limit", kind: "midterm", paper: ["midterm"], type: "计算题", difficulty: 2, time: 6,
      title: "Taylor 展开求 0/0 型极限", source: "高数期中仿真 · 原创", tags: ["泰勒公式", "等价无穷小", "0/0型"],
      stem: "求极限 <span class=\"math\">lim<sub>x→0</sub> (sin x − x) / x³</span>。",
      answer: "<span class=\"math\">−1/6</span>。",
      steps: [
        { title: "判断需要展开的阶数", content: "分母为 <span class=\"math\">x³</span>，而 <span class=\"math\">sin x − x</span> 的一阶项会抵消，因此至少展开到三阶：<span class=\"math\">sin x = x − x³/3! + o(x³)</span>。" },
        { title: "代入并约分", content: "分子化为 <span class=\"math\">−x³/6 + o(x³)</span>，所以原式为 <span class=\"math\">lim<sub>x→0</sub>[−1/6 + o(x³)/x³] = −1/6</span>。" }
      ],
      analysis: "核心是“展开到与分母同阶的第一个非零项”。只在加减式中直接使用 <span class=\"math\">sin x～x</span> 会把决定结果的高阶信息全部抹掉。",
      pitfalls: ["把 sin x 直接等价替换成 x，得到 0。", "Taylor 余项阶数写错，导致无法说明舍去部分趋于 0。"]
    },
    {
      id: "G-LIM-02", course: "calculus", chapter: "limit", kind: "sync", paper: ["midterm"], type: "计算题", difficulty: 1, time: 4,
      title: "根式差的有理化", source: "高数同步 · 原创", tags: ["有理化", "无穷大极限", "根式"],
      stem: "求 <span class=\"math\">lim<sub>x→+∞</sub>(√(x²+x) − x)</span>。",
      answer: "<span class=\"math\">1/2</span>。",
      steps: [
        { title: "有理化", content: "乘以共轭式：<span class=\"math\">√(x²+x) − x = x / (√(x²+x)+x)</span>。" },
        { title: "提取主导项", content: "当 <span class=\"math\">x&gt;0</span> 时，<span class=\"math\">√(x²+x)=x√(1+1/x)</span>。故原式等于 <span class=\"math\">1/[√(1+1/x)+1]→1/2</span>。" }
      ],
      analysis: "“∞−∞”不能分别代入。有理化把相减造成的抵消转化为可直接观察的比值。",
      pitfalls: ["忽略 x→+∞ 所提供的 x&gt;0，随意把 √(x²) 写成 x。", "未处理 ∞−∞ 型而直接写极限不存在。"]
    },
    {
      id: "G-LIM-03", course: "calculus", chapter: "limit", kind: "final", paper: ["final"], type: "计算题", difficulty: 3, time: 8,
      title: "幂指函数与对数化", source: "高数期末仿真 · 原创", tags: ["幂指函数", "对数化", "洛必达法则"],
      stem: "求 <span class=\"math\">lim<sub>x→0+</sub>(1+2x)<sup>1/sin x</sup></span>。",
      answer: "<span class=\"math\">e²</span>。",
      steps: [
        { title: "取对数", content: "设原式为 <span class=\"math\">L</span>，则 <span class=\"math\">ln L = lim<sub>x→0+</sub> ln(1+2x)/sin x</span>。" },
        { title: "求指数的极限", content: "利用 <span class=\"math\">ln(1+2x)～2x</span>，<span class=\"math\">sin x～x</span>，得到 <span class=\"math\">ln L=2</span>。" },
        { title: "还原", content: "指数函数连续，因此 <span class=\"math\">L=e²</span>。" }
      ],
      analysis: "对 <span class=\"math\">1^∞</span> 型，先取对数转成乘积极限。等价替换发生在整个乘积因子中，因此此处使用合法。",
      pitfalls: ["最后忘记取指数，误答 2。", "只写 (1+2x)^(1/x) 的标准极限而忽略 sin x 与 x 的等价关系。"]
    },
    {
      id: "G-LIM-04", course: "calculus", chapter: "limit", kind: "midterm", paper: ["midterm"], type: "计算题", difficulty: 2, time: 5,
      title: "确定分段函数中的参数", source: "高数期中仿真 · 原创", tags: ["连续性", "分段函数", "参数"],
      stem: "设 <span class=\"math\">f(x)=(e^x−1)/x</span>（<span class=\"math\">x≠0</span>），<span class=\"math\">f(0)=a</span>。求使 <span class=\"math\">f</span> 在 <span class=\"math\">x=0</span> 连续的 <span class=\"math\">a</span>。",
      answer: "<span class=\"math\">a=1</span>。",
      steps: [
        { title: "写出连续条件", content: "需要 <span class=\"math\">lim<sub>x→0</sub>f(x)=f(0)=a</span>，函数值本身不影响极限。" },
        { title: "计算极限", content: "由基本极限或等价无穷小 <span class=\"math\">e^x−1～x</span>，得 <span class=\"math\">lim<sub>x→0</sub>(e^x−1)/x=1</span>，所以 <span class=\"math\">a=1</span>。" }
      ],
      analysis: "分段点连续性要同时核对左极限、右极限和函数值。本题左右表达式相同，只需计算一个双侧极限。",
      pitfalls: ["把 x=0 直接代入 (e^x−1)/x。", "求出极限为 1 后没有令函数值 a 等于它。"]
    },
    {
      id: "G-LIM-05", course: "calculus", chapter: "limit", kind: "sync", paper: ["midterm"], type: "填空题", difficulty: 1, time: 3,
      title: "等价无穷小的乘积替换", source: "高数同步 · 原创", tags: ["等价无穷小", "基本极限"],
      stem: "求 <span class=\"math\">lim<sub>x→0</sub>(1−cos x)/(x sin x)</span>。",
      answer: "<span class=\"math\">1/2</span>。",
      steps: [
        { title: "分别替换乘积因子", content: "当 <span class=\"math\">x→0</span> 时，<span class=\"math\">1−cos x～x²/2</span>，<span class=\"math\">sin x～x</span>。" },
        { title: "化简", content: "原式等价于 <span class=\"math\">(x²/2)/(x·x)=1/2</span>。" }
      ],
      analysis: "等价无穷小可在乘除因子中替换。这里整个分子和分母的 sin x 都是乘除结构，因此可以直接使用。",
      pitfalls: ["把 1−cos x 错记为 x²。", "把等价替换无条件用于加减式。"]
    },
    {
      id: "G-DER-01", course: "calculus", chapter: "derivative", kind: "sync", paper: ["midterm"], type: "计算题", difficulty: 1, time: 4,
      title: "幂指函数求导", source: "高数同步 · 原创", tags: ["对数求导法", "链式法则"],
      stem: "设 <span class=\"math\">y=x^x</span>（<span class=\"math\">x&gt;0</span>），求 <span class=\"math\">y′</span>。",
      answer: "<span class=\"math\">y′=x^x(ln x+1)</span>。",
      steps: [
        { title: "取对数", content: "由 <span class=\"math\">ln y=x ln x</span>，两边对 <span class=\"math\">x</span> 求导，注意左边使用链式法则。" },
        { title: "解出导数", content: "<span class=\"math\">y′/y=ln x+1</span>，故 <span class=\"math\">y′=y(ln x+1)=x^x(ln x+1)</span>。" }
      ],
      analysis: "底数和指数都含变量时，幂函数与指数函数求导公式都不能单独使用，对数求导法是统一入口。",
      pitfalls: ["误写成 x·x^(x−1)。", "求出 y′/y 后漏乘 y。"]
    },
    {
      id: "G-DER-02", course: "calculus", chapter: "derivative", kind: "midterm", paper: ["midterm"], type: "计算题", difficulty: 2, time: 6,
      title: "隐函数在指定点的导数", source: "高数期中仿真 · 原创", tags: ["隐函数", "乘积法则", "指定点求导"],
      stem: "由方程 <span class=\"math\">x+y=e<sup>xy</sup></span> 确定 <span class=\"math\">y=y(x)</span>，求曲线在点 <span class=\"math\">(0,1)</span> 处的 <span class=\"math\">dy/dx</span>。",
      answer: "<span class=\"math\">y′(0)=0</span>。",
      steps: [
        { title: "对方程两边求导", content: "<span class=\"math\">1+y′=e<sup>xy</sup>(y+xy′)</span>。右边是复合函数与乘积的组合。" },
        { title: "代入指定点", content: "在 <span class=\"math\">(0,1)</span> 处，<span class=\"math\">e<sup>xy</sup>=1</span>，方程化为 <span class=\"math\">1+y′=1</span>，故 <span class=\"math\">y′=0</span>。" }
      ],
      analysis: "只要求某一点的导数时，先求导再代入通常比整理一般表达式更简洁。代入前必须确认该点满足原方程。",
      pitfalls: ["把 e^(xy) 的导数漏写为只乘 y 或只乘 xy′。", "把 y 当作常数，导致左边导数写成 1。"]
    },
    {
      id: "G-DER-03", course: "calculus", chapter: "derivative", kind: "final", paper: ["final"], type: "计算题", difficulty: 3, time: 8,
      title: "摆线的二阶导数", source: "高数期末仿真 · 原创", tags: ["参数方程", "二阶导数", "摆线"],
      stem: "设 <span class=\"math\">x=t−sin t，y=1−cos t</span>。求 <span class=\"math\">d²y/dx²</span> 在 <span class=\"math\">t=π</span> 处的值。",
      answer: "<span class=\"math\">−1/4</span>。",
      steps: [
        { title: "求一阶导数", content: "<span class=\"math\">dx/dt=1−cos t，dy/dt=sin t</span>，所以 <span class=\"math\">dy/dx=sin t/(1−cos t)=cot(t/2)</span>（在非奇点处）。" },
        { title: "对 x 再求导", content: "<span class=\"math\">d²y/dx² = [d(dy/dx)/dt]/(dx/dt)</span>。计算得 <span class=\"math\">−1/(4sin⁴(t/2))</span>。" },
        { title: "代入", content: "当 <span class=\"math\">t=π</span> 时，<span class=\"math\">sin(π/2)=1</span>，所以二阶导数为 <span class=\"math\">−1/4</span>。" }
      ],
      analysis: "参数方程的二阶导数不是 <span class=\"math\">y″(t)/x″(t)</span>，而是对一阶导数关于 t 求导后再除以 <span class=\"math\">dx/dt</span>。",
      pitfalls: ["直接把 y″(t)/x″(t) 当作 d²y/dx²。", "化简 cot(t/2) 时忽略定义域中的奇点。"]
    },
    {
      id: "G-DER-04", course: "calculus", chapter: "derivative", kind: "sync", paper: ["midterm"], type: "证明题", difficulty: 2, time: 5,
      title: "可导性与左右导数", source: "高数同步 · 原创", tags: ["左右导数", "可导性", "绝对值"],
      stem: "讨论 <span class=\"math\">f(x)=x|x|</span> 在 <span class=\"math\">x=0</span> 处的可导性，并求导数（若存在）。",
      answer: "可导，且 <span class=\"math\">f′(0)=0</span>。",
      steps: [
        { title: "按定义列式", content: "<span class=\"math\">f(0)=0</span>，故 <span class=\"math\">[f(h)−f(0)]/h = h|h|/h=|h|</span>（<span class=\"math\">h≠0</span>）。" },
        { title: "求双侧极限", content: "<span class=\"math\">lim<sub>h→0</sub>|h|=0</span>，因此左右导数都为 0，<span class=\"math\">f′(0)=0</span>。" }
      ],
      analysis: "虽然 <span class=\"math\">|x|</span> 在 0 处不可导，但额外的因子 x 改变了差商。判断具体函数必须回到定义，不能只凭组成函数下结论。",
      pitfalls: ["认为含 |x| 就一定在 0 处不可导。", "把差商错写成 h，漏掉绝对值。"]
    },
    {
      id: "G-APP-01", course: "calculus", chapter: "applications", kind: "midterm", paper: ["midterm"], type: "解答题", difficulty: 2, time: 8,
      title: "单调区间与极值", source: "高数期中仿真 · 原创", tags: ["单调性", "极值", "导数符号表"],
      stem: "求函数 <span class=\"math\">f(x)=x³−3x</span> 的单调区间和极值。",
      answer: "在 <span class=\"math\">(−∞,−1)</span>、<span class=\"math\">(1,+∞)</span> 上递增，在 <span class=\"math\">(−1,1)</span> 上递减；极大值 <span class=\"math\">f(−1)=2</span>，极小值 <span class=\"math\">f(1)=−2</span>。",
      steps: [
        { title: "找临界点", content: "<span class=\"math\">f′(x)=3x²−3=3(x−1)(x+1)</span>，零点为 <span class=\"math\">x=−1,1</span>。" },
        { title: "判断符号", content: "当 <span class=\"math\">x&lt;−1</span> 或 <span class=\"math\">x&gt;1</span> 时 <span class=\"math\">f′&gt;0</span>；当 <span class=\"math\">−1&lt;x&lt;1</span> 时 <span class=\"math\">f′&lt;0</span>。" },
        { title: "由符号变化定极值", content: "在 −1 处由增转减，为极大值；在 1 处由减转增，为极小值。代回函数得到 2 与 −2。" }
      ],
      analysis: "临界点只是候选点，必须结合导数符号变化确认极值。答题时用符号表能同时呈现单调性与极值依据。",
      pitfalls: ["把极大值与极小值的横坐标写反。", "只求 f′=0 的点，不判断两侧符号。"]
    },
    {
      id: "G-APP-02", course: "calculus", chapter: "applications", kind: "final", paper: ["final"], type: "证明题", difficulty: 2, time: 7,
      title: "构造辅助函数证明对数不等式", source: "高数期末仿真 · 原创", tags: ["函数不等式", "最值", "构造辅助函数"],
      stem: "证明：对任意 <span class=\"math\">x&gt;0</span>，有 <span class=\"math\">ln x≤x−1</span>，并指出等号成立条件。",
      answer: "令 <span class=\"math\">F(x)=x−1−ln x</span>，其最小值为 <span class=\"math\">F(1)=0</span>；等号当且仅当 <span class=\"math\">x=1</span>。",
      steps: [
        { title: "把不等式转成非负性", content: "设 <span class=\"math\">F(x)=x−1−ln x</span>，定义域为 <span class=\"math\">x&gt;0</span>。目标是证明 <span class=\"math\">F(x)≥0</span>。" },
        { title: "求最小值", content: "<span class=\"math\">F′(x)=1−1/x=(x−1)/x</span>。所以 F 在 (0,1) 递减、在 (1,+∞) 递增，在 x=1 取最小值 0。" },
        { title: "说明等号", content: "最小值 0 只在 x=1 处取得，故原不等式成立且等号仅在 x=1 成立。" }
      ],
      analysis: "证明函数不等式的常用路线是移项构造辅助函数，再用单调性或最值把“逐点不等式”转成一次全局判断。",
      pitfalls: ["忽略 x&gt;0 的定义域。", "由 F′(1)=0 就直接断言最小值，没有分析单调性。"]
    },
    {
      id: "G-APP-03", course: "calculus", chapter: "applications", kind: "sync", paper: ["midterm", "final"], type: "解答题", difficulty: 2, time: 6,
      title: "曲线的渐近线", source: "高数同步 · 原创", tags: ["垂直渐近线", "斜渐近线", "极限"],
      stem: "求曲线 <span class=\"math\">y=(x²+1)/(x−1)</span> 的所有渐近线。",
      answer: "垂直渐近线 <span class=\"math\">x=1</span>，斜渐近线 <span class=\"math\">y=x+1</span>；无水平渐近线。",
      steps: [
        { title: "检查间断点", content: "在 <span class=\"math\">x→1</span> 时，分子趋于 2、分母趋于 0，函数绝对值趋于 ∞，所以 <span class=\"math\">x=1</span> 是垂直渐近线。" },
        { title: "检查无穷远处", content: "多项式除法得 <span class=\"math\">(x²+1)/(x−1)=x+1+2/(x−1)</span>。当 <span class=\"math\">x→∞</span> 时余项趋于 0，所以斜渐近线为 <span class=\"math\">y=x+1</span>。" }
      ],
      analysis: "有理函数若分子次数恰比分母高一次，通常用多项式除法直接读出斜渐近线；同一方向不会同时有水平和斜渐近线。",
      pitfalls: ["漏掉垂直渐近线。", "把斜渐近线误写为 y=x，漏掉常数项 1。"]
    },
    {
      id: "G-APP-04", course: "calculus", chapter: "applications", kind: "final", paper: ["final"], type: "应用题", difficulty: 3, time: 10,
      title: "封闭圆柱罐的材料最省问题", source: "高数期末仿真 · 原创", tags: ["最优化", "圆柱", "实际定义域"],
      stem: "体积固定为 <span class=\"math\">V</span> 的封闭圆柱罐，半径 <span class=\"math\">r</span> 和高 <span class=\"math\">h</span> 满足什么关系时表面积最小？",
      answer: "当 <span class=\"math\">h=2r</span> 时表面积最小，即高等于底面直径。",
      steps: [
        { title: "建立目标与约束", content: "表面积 <span class=\"math\">S=2πr²+2πrh</span>，体积约束 <span class=\"math\">πr²h=V</span>，故 <span class=\"math\">h=V/(πr²)</span>。" },
        { title: "化为单变量", content: "<span class=\"math\">S(r)=2πr²+2V/r</span>，其中 <span class=\"math\">r&gt;0</span>。求导得 <span class=\"math\">S′(r)=4πr−2V/r²</span>。" },
        { title: "验证最小值", content: "令 <span class=\"math\">S′=0</span> 得 <span class=\"math\">2πr³=V</span>。此时 <span class=\"math\">V=πr²h</span>，所以 <span class=\"math\">h=2r</span>。又 <span class=\"math\">S″=4π+4V/r³&gt;0</span>，且边界处 S→∞，故为全局最小。" }
      ],
      analysis: "最优化题需要同时写清目标函数、约束和实际定义域。驻点只是候选，二阶导数与边界趋势共同保证全局最小。",
      pitfalls: ["把封闭圆柱表面积漏掉一个或两个底面。", "找到驻点后不验证最小性。"]
    },
    {
      id: "G-INT-01", course: "calculus", chapter: "indefinite", kind: "sync", paper: ["midterm"], type: "计算题", difficulty: 2, time: 6,
      title: "分部积分：幂函数乘反三角函数", source: "高数同步 · 原创", tags: ["分部积分", "反正切", "降次"],
      stem: "计算 <span class=\"math\">∫x arctan x dx</span>。",
      answer: "<span class=\"math\">(x²/2)arctan x − x/2 + (1/2)arctan x + C</span>，即 <span class=\"math\">((x²+1)arctan x−x)/2+C</span>。",
      steps: [
        { title: "选择 u 与 dv", content: "取 <span class=\"math\">u=arctan x，dv=x dx</span>，则 <span class=\"math\">du=dx/(1+x²)，v=x²/2</span>。" },
        { title: "使用分部积分", content: "原式 <span class=\"math\">=(x²/2)arctan x−(1/2)∫x²/(1+x²)dx</span>。" },
        { title: "处理余项", content: "由 <span class=\"math\">x²/(1+x²)=1−1/(1+x²)</span>，积分后整理即得答案。" }
      ],
      analysis: "反三角函数求导后变成代数函数，通常选作 u；幂函数选作 dv，可以把原积分转化为有理函数积分。",
      pitfalls: ["u、dv 选择相反，使式子更复杂。", "分部积分公式中的减号漏写。"]
    },
    {
      id: "G-INT-02", course: "calculus", chapter: "indefinite", kind: "midterm", paper: ["midterm"], type: "计算题", difficulty: 2, time: 6,
      title: "循环型分部积分", source: "高数期中仿真 · 原创", tags: ["分部积分", "循环积分", "指数三角函数"],
      stem: "计算 <span class=\"math\">I=∫e^x sin x dx</span>。",
      answer: "<span class=\"math\">I=e^x(sin x−cos x)/2+C</span>。",
      steps: [
        { title: "连续两次分部积分", content: "先取 <span class=\"math\">u=sin x，dv=e^x dx</span>，得 <span class=\"math\">I=e^x sin x−∫e^x cos x dx</span>。" },
        { title: "让原积分重新出现", content: "对剩余积分再分部积分：<span class=\"math\">∫e^x cos x dx=e^x cos x+I</span>（不定积分等式按同族原函数理解）。" },
        { title: "解方程", content: "因此 <span class=\"math\">I=e^x sin x−e^x cos x−I</span>，整理得 <span class=\"math\">2I=e^x(sin x−cos x)</span>。" }
      ],
      analysis: "指数函数与正余弦在求导或积分中会循环。两次分部积分后把原积分当作未知量解出，比盲目继续更有效。",
      pitfalls: ["第二次分部积分选错方向，回到原式但没有获得新方程。", "解出 I 后漏写积分常数 C。"]
    },
    {
      id: "G-INT-03", course: "calculus", chapter: "indefinite", kind: "sync", paper: ["midterm", "final"], type: "计算题", difficulty: 2, time: 5,
      title: "有理函数的部分分式", source: "高数同步 · 原创", tags: ["部分分式", "有理函数", "对数积分"],
      stem: "计算 <span class=\"math\">∫(2x+3)/(x²+3x+2) dx</span>。",
      answer: "<span class=\"math\">ln|x+1|+ln|x+2|+C</span>。",
      steps: [
        { title: "分解分母", content: "<span class=\"math\">x²+3x+2=(x+1)(x+2)</span>，设被积函数为 <span class=\"math\">A/(x+1)+B/(x+2)</span>。" },
        { title: "比较分子", content: "<span class=\"math\">A(x+2)+B(x+1)=2x+3</span>。比较系数得 <span class=\"math\">A+B=2，2A+B=3</span>，所以 <span class=\"math\">A=B=1</span>。" },
        { title: "逐项积分", content: "<span class=\"math\">∫[1/(x+1)+1/(x+2)]dx=ln|x+1|+ln|x+2|+C</span>。" }
      ],
      analysis: "也可注意到分子恰好是分母的导数，直接用 <span class=\"math\">∫u′/u dx=ln|u|+C</span>。两种方法互相检验。",
      pitfalls: ["对数中漏写绝对值。", "部分分式比较系数时把 A、B 方程列错。"]
    },
    {
      id: "G-INT-04", course: "calculus", chapter: "indefinite", kind: "final", paper: ["final"], type: "计算题", difficulty: 3, time: 8,
      title: "三角代换与定义域", source: "高数期末仿真 · 原创", tags: ["三角代换", "根式积分", "定义域"],
      stem: "对 <span class=\"math\">x&gt;1</span>，计算 <span class=\"math\">∫dx/[x√(x²−1)]</span>。",
      answer: "<span class=\"math\">arctan√(x²−1)+C</span>（在 x&gt;1 上也等于 arcsec x+C）。",
      steps: [
        { title: "作代换", content: "令 <span class=\"math\">x=sec t</span>，取 <span class=\"math\">0&lt;t&lt;π/2</span>，则 <span class=\"math\">dx=sec t tan t dt</span>，且 <span class=\"math\">√(x²−1)=tan t</span>。" },
        { title: "化简积分", content: "被积式化为 <span class=\"math\">[sec t tan t/(sec t tan t)]dt=dt</span>，所以积分为 <span class=\"math\">t+C</span>。" },
        { title: "回代", content: "由 <span class=\"math\">tan t=√(x²−1)</span>，得 <span class=\"math\">t=arctan√(x²−1)</span>。" }
      ],
      analysis: "根式 <span class=\"math\">√(x²−a²)</span> 常对应 sec 代换。指定 x&gt;1 使 tan t 的符号明确，避免绝对值和分支混乱。",
      pitfalls: ["不说明 t 的范围而直接写 √(tan²t)=tan t。", "求导检验时忽略复合函数的链式因子。"]
    },
    {
      id: "G-DEF-01", course: "calculus", chapter: "definite", kind: "midterm", paper: ["midterm"], type: "计算题", difficulty: 2, time: 5,
      title: "定积分中的分部积分", source: "高数期中仿真 · 原创", tags: ["定积分", "分部积分", "边界项"],
      stem: "计算 <span class=\"math\">∫<sub>0</sub><sup>π</sup>x sin x dx</span>。",
      answer: "<span class=\"math\">π</span>。",
      steps: [
        { title: "分部积分", content: "取 <span class=\"math\">u=x，dv=sin x dx</span>，则 <span class=\"math\">v=−cos x</span>。原式 <span class=\"math\">=[−x cos x]<sub>0</sub><sup>π</sup>+∫<sub>0</sub><sup>π</sup>cos x dx</span>。" },
        { title: "代入上下限", content: "边界项为 <span class=\"math\">−π cosπ+0=π</span>；剩余积分为 <span class=\"math\">[sin x]<sub>0</sub><sup>π</sup>=0</span>。故结果为 π。" }
      ],
      analysis: "定积分的分部积分要保留上下限，并优先计算边界项。将不定积分原函数算出再代入也同样可行。",
      pitfalls: ["选择 v=cos x 而漏掉负号。", "边界项只代上限，漏代下限。"]
    },
    {
      id: "G-DEF-02", course: "calculus", chapter: "definite", kind: "sync", paper: ["midterm", "final"], type: "应用题", difficulty: 2, time: 7,
      title: "两条抛物线围成的面积", source: "高数同步 · 原创", tags: ["平面面积", "交点", "上下函数"],
      stem: "求由 <span class=\"math\">y=x²</span> 与 <span class=\"math\">y=2−x²</span> 围成的平面图形面积。",
      answer: "<span class=\"math\">8/3</span>。",
      steps: [
        { title: "求交点", content: "令 <span class=\"math\">x²=2−x²</span>，得 <span class=\"math\">x=±1</span>，交点为 <span class=\"math\">(−1,1)</span> 与 <span class=\"math\">(1,1)</span>。" },
        { title: "确定上下函数", content: "在 <span class=\"math\">[−1,1]</span> 内，<span class=\"math\">2−x²≥x²</span>。面积 <span class=\"math\">A=∫<sub>−1</sub><sup>1</sup>(2−2x²)dx</span>。" },
        { title: "计算", content: "<span class=\"math\">A=[2x−(2/3)x³]<sub>−1</sub><sup>1</sup>=8/3</span>。" }
      ],
      analysis: "面积积分的关键不是马上求原函数，而是先画草图或用符号判断确定积分区间和“上减下”。",
      pitfalls: ["交点只求出 x=1。", "把被积函数写成两函数之和而不是上函数减下函数。"]
    },
    {
      id: "G-DEF-03", course: "calculus", chapter: "definite", kind: "final", paper: ["final"], type: "应用题", difficulty: 2, time: 6,
      title: "旋转体体积", source: "高数期末仿真 · 原创", tags: ["旋转体", "圆盘法", "体积"],
      stem: "曲线 <span class=\"math\">y=√x</span>、直线 <span class=\"math\">x=1</span> 与 <span class=\"math\">x</span> 轴围成的区域绕 <span class=\"math\">x</span> 轴旋转，求所得旋转体体积。",
      answer: "<span class=\"math\">π/2</span>。",
      steps: [
        { title: "确定区域和截面", content: "区域为 <span class=\"math\">0≤x≤1，0≤y≤√x</span>。垂直于 x 轴的截面是半径 <span class=\"math\">√x</span> 的圆盘。" },
        { title: "列圆盘法积分", content: "截面面积为 <span class=\"math\">π(√x)²=πx</span>，所以 <span class=\"math\">V=π∫<sub>0</sub><sup>1</sup>x dx</span>。" },
        { title: "计算", content: "<span class=\"math\">V=π[x²/2]<sub>0</sub><sup>1</sup>=π/2</span>。" }
      ],
      analysis: "绕 x 轴旋转且沿 x 切片时，圆盘半径是函数值 y，截面面积含半径平方。",
      pitfalls: ["把体积被积函数写成 π√x 而非 πx。", "积分上限误取为 y=1 而变量仍是 x 却未统一。"]
    },
    {
      id: "G-DEF-04", course: "calculus", chapter: "definite", kind: "final", paper: ["final"], type: "解答题", difficulty: 3, time: 8,
      title: "反常积分的收敛与求值", source: "高数期末仿真 · 原创", tags: ["反常积分", "收敛性", "极限"],
      stem: "判断并计算 <span class=\"math\">∫<sub>0</sub><sup>+∞</sup>dx/(1+x²)</span>。",
      answer: "收敛，且积分值为 <span class=\"math\">π/2</span>。",
      steps: [
        { title: "按定义截断无穷区间", content: "对 <span class=\"math\">R&gt;0</span>，有 <span class=\"math\">∫<sub>0</sub><sup>R</sup>dx/(1+x²)=arctan R</span>。" },
        { title: "取极限", content: "<span class=\"math\">∫<sub>0</sub><sup>+∞</sup>dx/(1+x²)=lim<sub>R→+∞</sub>arctan R=π/2</span>。极限为有限数，故收敛。" }
      ],
      analysis: "反常积分本质上是常义积分的极限。先写截断积分再取极限，既完成求值也完成收敛性论证。",
      pitfalls: ["把 +∞ 直接代入 arctan 而不写极限。", "只给数值，不说明该反常积分收敛。"]
    },
    {
      id: "G-ODE-01", course: "calculus", chapter: "ode", kind: "midterm", paper: ["midterm"], type: "计算题", difficulty: 2, time: 6,
      title: "一阶线性微分方程初值问题", source: "高数期中仿真 · 原创", tags: ["一阶线性方程", "积分因子", "初值"],
      stem: "解初值问题 <span class=\"math\">y′+y=e<sup>−x</sup>，y(0)=1</span>。",
      answer: "<span class=\"math\">y=(x+1)e<sup>−x</sup></span>。",
      steps: [
        { title: "找积分因子", content: "标准形中 <span class=\"math\">P(x)=1</span>，积分因子 <span class=\"math\">μ=e^{∫1dx}=e^x</span>。" },
        { title: "凑成乘积导数", content: "两边乘 <span class=\"math\">e^x</span>，得 <span class=\"math\">(e^x y)′=1</span>。积分得 <span class=\"math\">e^x y=x+C</span>。" },
        { title: "代入初值", content: "由 <span class=\"math\">y(0)=1</span> 得 <span class=\"math\">C=1</span>，所以 <span class=\"math\">y=(x+1)e<sup>−x</sup></span>。" }
      ],
      analysis: "积分因子的作用是把左端识别为乘积的导数。右边 e^(−x) 与齐次解发生共振，因此特解出现 xe^(−x)。",
      pitfalls: ["积分因子误取为 e^(−x)。", "积分后忘记常数，导致无法使用初值。"]
    },
    {
      id: "G-ODE-02", course: "calculus", chapter: "ode", kind: "sync", paper: ["midterm", "final"], type: "计算题", difficulty: 1, time: 4,
      title: "二阶常系数齐次方程", source: "高数同步 · 原创", tags: ["特征方程", "二阶微分方程", "齐次方程"],
      stem: "求微分方程 <span class=\"math\">y″−3y′+2y=0</span> 的通解。",
      answer: "<span class=\"math\">y=C<sub>1</sub>e^x+C<sub>2</sub>e<sup>2x</sup></span>。",
      steps: [
        { title: "写特征方程", content: "设 <span class=\"math\">y=e^{rx}</span>，得到 <span class=\"math\">r²−3r+2=0</span>。" },
        { title: "按根的类型写通解", content: "特征根为两个不同实根 <span class=\"math\">r=1,2</span>，故两个线性无关解为 <span class=\"math\">e^x,e^{2x}</span>，其线性组合给出通解。" }
      ],
      analysis: "二阶常系数齐次方程的关键是把微分方程转成代数特征方程，再依据实根、重根或复根选择通解模板。",
      pitfalls: ["把两个不同实根情形误写成 (C1+C2x)e^x。", "通解只写一个任意常数。"]
    },
    {
      id: "G-ODE-03", course: "calculus", chapter: "ode", kind: "final", paper: ["final"], type: "计算题", difficulty: 2, time: 6,
      title: "简谐振动方程与两个初值", source: "高数期末仿真 · 原创", tags: ["复特征根", "简谐振动", "初值"],
      stem: "解初值问题 <span class=\"math\">y″+y=0，y(0)=0，y′(0)=2</span>。",
      answer: "<span class=\"math\">y=2sin x</span>。",
      steps: [
        { title: "由特征根写通解", content: "特征方程 <span class=\"math\">r²+1=0</span>，根为 <span class=\"math\">±i</span>，所以 <span class=\"math\">y=C<sub>1</sub>cos x+C<sub>2</sub>sin x</span>。" },
        { title: "使用函数初值", content: "<span class=\"math\">y(0)=C<sub>1</sub>=0</span>，故 <span class=\"math\">y=C<sub>2</sub>sin x</span>。" },
        { title: "使用导数初值", content: "<span class=\"math\">y′=C<sub>2</sub>cos x</span>，由 <span class=\"math\">y′(0)=C<sub>2</sub>=2</span>，得 <span class=\"math\">y=2sin x</span>。" }
      ],
      analysis: "二阶方程需要两个独立条件确定两个常数。cos 与 sin 的初值分工明确，代入时应分别检查函数值和导数值。",
      pitfalls: ["把通解写成 C1e^x+C2e^(−x)。", "求导后把 sin x 的系数漏掉。"]
    },
    {
      id: "G-GEO-01", course: "calculus", chapter: "geometry", kind: "sync", paper: ["midterm"], type: "计算题", difficulty: 1, time: 4,
      title: "由点法式建立平面方程", source: "高数同步 · 原创", tags: ["平面方程", "法向量", "点法式"],
      stem: "求过点 <span class=\"math\">P(1,−2,3)</span> 且以 <span class=\"math\">n=(2,−1,2)</span> 为法向量的平面方程。",
      answer: "<span class=\"math\">2x−y+2z−10=0</span>。",
      steps: [
        { title: "使用点法式", content: "平面内任一点 <span class=\"math\">(x,y,z)</span> 满足 <span class=\"math\">2(x−1)−(y+2)+2(z−3)=0</span>。" },
        { title: "整理", content: "展开得 <span class=\"math\">2x−y+2z−10=0</span>。代回 P 可检验等式成立。" }
      ],
      analysis: "点法式表达的是“平面内方向向量与法向量垂直”，即数量积为零。",
      pitfalls: ["把 y−(−2) 错写成 y−2。", "把法向量误当作平面的方向向量。"]
    },
    {
      id: "G-GEO-02", course: "calculus", chapter: "geometry", kind: "midterm", paper: ["midterm"], type: "计算题", difficulty: 2, time: 5,
      title: "点到平面的距离", source: "高数期中仿真 · 原创", tags: ["点面距离", "法向量", "绝对值"],
      stem: "求点 <span class=\"math\">P(1,2,−1)</span> 到平面 <span class=\"math\">2x−y+2z−4=0</span> 的距离。",
      answer: "<span class=\"math\">2</span>。",
      steps: [
        { title: "代入距离公式", content: "距离 <span class=\"math\">d=|2·1−2+2·(−1)−4|/√(2²+(−1)²+2²)</span>。" },
        { title: "计算", content: "分子为 <span class=\"math\">|2−2−2−4|=6</span>，分母为 3，所以 <span class=\"math\">d=2</span>。" }
      ],
      analysis: "公式分子是平面表达式在该点的值取绝对值，分母是法向量长度。常数项 −4 必须一起代入。",
      pitfalls: ["漏代平面方程的常数项。", "分母误写成系数平方和 9，而没有开平方。"]
    },
    {
      id: "G-GEO-03", course: "calculus", chapter: "geometry", kind: "final", paper: ["final"], type: "解答题", difficulty: 3, time: 8,
      title: "两平面的交线方向与夹角", source: "高数期末仿真 · 原创", tags: ["向量积", "平面交线", "二面角"],
      stem: "设平面 <span class=\"math\">Π₁:x+y+z=1</span>，<span class=\"math\">Π₂:x−y+z=3</span>。求交线的一个方向向量，并求两平面锐夹角的余弦。",
      answer: "方向向量可取 <span class=\"math\">(1,0,−1)</span>；锐夹角余弦为 <span class=\"math\">1/3</span>。",
      steps: [
        { title: "叉积求交线方向", content: "两法向量为 <span class=\"math\">n₁=(1,1,1)，n₂=(1,−1,1)</span>。交线同时垂直于两法向量，故方向向量为 <span class=\"math\">n₁×n₂=(2,0,−2)</span>，可约成 <span class=\"math\">(1,0,−1)</span>。" },
        { title: "法向量求夹角", content: "<span class=\"math\">cosθ=|n₁·n₂|/(|n₁||n₂|)=|1−1+1|/(√3·√3)=1/3</span>。" }
      ],
      analysis: "交线方向用法向量叉积；平面夹角转化为法向量夹角。题目要求锐角，所以点积要取绝对值。",
      pitfalls: ["把交线方向写成两法向量的点积。", "漏取绝对值，在点积为负时得到钝角而非锐角。"]
    },
    {
      id: "G-MUL-01", course: "calculus", chapter: "multivar", kind: "midterm", paper: ["midterm"], type: "证明题", difficulty: 2, time: 6,
      title: "用有界量乘无穷小判断重极限", source: "高数期中仿真 · 原创", tags: ["二重极限", "夹逼", "有界量"],
      stem: "求 <span class=\"math\">lim<sub>(x,y)→(0,0)</sub>x²y/(x²+y²)</span>。",
      answer: "极限为 <span class=\"math\">0</span>。",
      steps: [
        { title: "分离有界因子", content: "写成 <span class=\"math\">x²y/(x²+y²)=y·x²/(x²+y²)</span>。当 <span class=\"math\">(x,y)≠(0,0)</span> 时，<span class=\"math\">0≤x²/(x²+y²)≤1</span>。" },
        { title: "使用夹逼", content: "因此 <span class=\"math\">|x²y/(x²+y²)|≤|y|→0</span>，由夹逼定理知原极限为 0。" }
      ],
      analysis: "与 <span class=\"math\">xy/(x²+y²)</span> 不同，这里多出的 x 提供了趋于 0 的因子。把分式拆成“无穷小×有界量”比盲目沿路径代入更有说服力。",
      pitfalls: ["只检验 y=0 和 x=0 两条路径就宣布极限存在。", "把 x²/(x²+y²) 错判为趋于某个固定非零数。"]
    },
    {
      id: "G-MUL-02", course: "calculus", chapter: "multivar", kind: "sync", paper: ["midterm", "final"], type: "证明题", difficulty: 2, time: 6,
      title: "沿不同路径证明重极限不存在", source: "高数同步 · 原创", tags: ["二重极限", "路径法", "极限不存在"],
      stem: "证明 <span class=\"math\">lim<sub>(x,y)→(0,0)</sub>xy/(x²+y²)</span> 不存在。",
      answer: "沿 <span class=\"math\">y=0</span> 时极限为 0；沿 <span class=\"math\">y=x</span> 时极限为 <span class=\"math\">1/2</span>，因此重极限不存在。",
      steps: [
        { title: "选择第一条路径", content: "沿 <span class=\"math\">y=0，x→0</span>，函数值恒为 0，所以路径极限为 0。" },
        { title: "选择第二条路径", content: "沿 <span class=\"math\">y=x，x→0</span>，函数化为 <span class=\"math\">x²/(2x²)=1/2</span>（x≠0），路径极限为 1/2。" },
        { title: "比较", content: "两条趋于原点的路径给出不同结果，与重极限存在的唯一性矛盾。" }
      ],
      analysis: "路径法适合证明“不存在”：找到两条结果不同的路径即可；但有限条路径结果相同，不能反向证明极限存在。",
      pitfalls: ["用很多条直线极限相同来断言重极限存在。", "沿 y=x 代入时把 x=0 也直接代入造成 0/0，没有先化简。"]
    },
    {
      id: "G-MUL-03", course: "calculus", chapter: "multivar", kind: "final", paper: ["final"], type: "解答题", difficulty: 2, time: 8,
      title: "二元函数的无条件极值", source: "高数期末仿真 · 原创", tags: ["多元极值", "驻点", "配方"],
      stem: "求函数 <span class=\"math\">f(x,y)=x²+y²−2x−4y</span> 的极值。",
      answer: "在 <span class=\"math\">(1,2)</span> 处取得极小值 <span class=\"math\">−5</span>，无极大值。",
      steps: [
        { title: "求驻点", content: "令 <span class=\"math\">f_x=2x−2=0，f_y=2y−4=0</span>，得到唯一驻点 <span class=\"math\">(1,2)</span>。" },
        { title: "配方判定", content: "<span class=\"math\">f=(x−1)²+(y−2)²−5≥−5</span>，等号仅在 <span class=\"math\">(1,2)</span> 成立。因此该点为全局最小点，函数无最大值。" }
      ],
      analysis: "二次函数用配方比 Hessian 判别更直接，并且能一次性说明全局性。若使用二阶导数，Hessian 正定也能判定严格极小。",
      pitfalls: ["求出驻点后直接称极值，不作判定。", "把极小值写成点 (1,2)，而不是函数值 −5。"]
    },
    {
      id: "G-MUL-04", course: "calculus", chapter: "multivar", kind: "final", paper: ["final"], type: "应用题", difficulty: 4, time: 10,
      title: "Lagrange 乘数法求条件极值", source: "高数期末仿真 · 原创", tags: ["拉格朗日乘数", "条件极值", "对称性"],
      stem: "设 <span class=\"math\">x,y,z&gt;0</span> 且 <span class=\"math\">x+y+z=3</span>，求 <span class=\"math\">xyz</span> 的最大值。",
      answer: "最大值为 <span class=\"math\">1</span>，在 <span class=\"math\">x=y=z=1</span> 处取得。",
      steps: [
        { title: "建立 Lagrange 方程", content: "令 <span class=\"math\">L=xyz−λ(x+y+z−3)</span>。内部驻点满足 <span class=\"math\">yz=λ，xz=λ，xy=λ</span>。" },
        { title: "利用正数条件", content: "由 <span class=\"math\">yz=xz=xy</span> 且变量均正，得到 <span class=\"math\">x=y=z</span>。结合和为 3，得 <span class=\"math\">x=y=z=1</span>。" },
        { title: "处理边界并比较", content: "在紧集 <span class=\"math\">x,y,z≥0，x+y+z=3</span> 上连续函数必有最大值；边界上至少一个变量为 0，乘积为 0。内部候选值 1 大于边界值，故为最大值。" }
      ],
      analysis: "Lagrange 乘数法只列内部候选点。要把“候选”升级为“最大”，还需借助紧性、边界比较或 AM–GM 不等式。",
      pitfalls: ["只解出 x=y=z=1，不检查边界和最大值存在性。", "在正数条件未说明时直接约去变量，可能漏掉零值情形。"]
    },
    {
      id: "G-MINT-01", course: "calculus", chapter: "multiple", kind: "midterm", paper: ["midterm"], type: "计算题", difficulty: 2, time: 7,
      title: "三角形区域上的二重积分", source: "高数期中仿真 · 原创", tags: ["二重积分", "积分区域", "累次积分"],
      stem: "设 <span class=\"math\">D={x≥0,y≥0,x+y≤1}</span>，计算 <span class=\"math\">∬<sub>D</sub>(x+y)dσ</span>。",
      answer: "<span class=\"math\">1/3</span>。",
      steps: [
        { title: "写累次积分", content: "固定 <span class=\"math\">0≤x≤1</span> 时，<span class=\"math\">0≤y≤1−x</span>。原积分为 <span class=\"math\">∫<sub>0</sub><sup>1</sup>dx∫<sub>0</sub><sup>1−x</sup>(x+y)dy</span>。" },
        { title: "先对 y 积分", content: "内层结果为 <span class=\"math\">x(1−x)+(1−x)²/2=(1−x²)/2</span>。" },
        { title: "再对 x 积分", content: "<span class=\"math\">(1/2)∫<sub>0</sub><sup>1</sup>(1−x²)dx=(1/2)(1−1/3)=1/3</span>。" }
      ],
      analysis: "重积分计算先把区域翻译为变量范围。也可由对称性把原积分写成 2∬x dσ，减少代数运算。",
      pitfalls: ["把 y 的上限写成 1 而不是 1−x。", "内层积分时把 x 也当作变量 y 处理。"]
    },
    {
      id: "G-MINT-02", course: "calculus", chapter: "multiple", kind: "sync", paper: ["midterm", "final"], type: "计算题", difficulty: 2, time: 6,
      title: "极坐标计算圆域积分", source: "高数同步 · 原创", tags: ["极坐标", "Jacobian", "圆域"],
      stem: "设 <span class=\"math\">D_R:x²+y²≤R²</span>，计算 <span class=\"math\">∬<sub>D_R</sub>e<sup>−(x²+y²)</sup>dσ</span>。",
      answer: "<span class=\"math\">π(1−e<sup>−R²</sup>)</span>。",
      steps: [
        { title: "极坐标变换", content: "令 <span class=\"math\">x=r cosθ，y=r sinθ</span>，区域变为 <span class=\"math\">0≤r≤R，0≤θ≤2π</span>，且 <span class=\"math\">dσ=r dr dθ</span>。" },
        { title: "分离变量", content: "原积分为 <span class=\"math\">∫<sub>0</sub><sup>2π</sup>dθ∫<sub>0</sub><sup>R</sup>e<sup>−r²</sup>r dr</span>。" },
        { title: "计算径向积分", content: "因 <span class=\"math\">∫e<sup>−r²</sup>r dr=−e<sup>−r²</sup>/2</span>，最终得 <span class=\"math\">2π·(1−e<sup>−R²</sup>)/2</span>。" }
      ],
      analysis: "被积函数和区域都依赖 <span class=\"math\">x²+y²</span>，极坐标能同时简化二者。面积元中的 Jacobian r 不可遗漏。",
      pitfalls: ["把 dσ 直接写成 drdθ，漏掉 r。", "θ 的范围只取 0 到 π，导致结果减半。"]
    },
    {
      id: "G-MINT-03", course: "calculus", chapter: "multiple", kind: "final", paper: ["final"], type: "计算题", difficulty: 3, time: 8,
      title: "交换积分次序", source: "高数期末仿真 · 原创", tags: ["交换积分次序", "二重积分", "区域重述"],
      stem: "计算 <span class=\"math\">I=∫<sub>0</sub><sup>1</sup>dx∫<sub>x</sub><sup>1</sup>e<sup>y²</sup>dy</span>。",
      answer: "<span class=\"math\">(e−1)/2</span>。",
      steps: [
        { title: "识别区域", content: "积分区域为 <span class=\"math\">0≤x≤1，x≤y≤1</span>，即三角形 <span class=\"math\">0≤x≤y≤1</span>。" },
        { title: "交换次序", content: "固定 y 时，<span class=\"math\">0≤y≤1，0≤x≤y</span>，所以 <span class=\"math\">I=∫<sub>0</sub><sup>1</sup>e<sup>y²</sup>(∫<sub>0</sub><sup>y</sup>dx)dy=∫<sub>0</sub><sup>1</sup>y e<sup>y²</sup>dy</span>。" },
        { title: "求积", content: "<span class=\"math\">I=[e<sup>y²</sup>/2]<sub>0</sub><sup>1</sup>=(e−1)/2</span>。" }
      ],
      analysis: "原来的内层 <span class=\"math\">∫e^{y²}dy</span> 没有初等原函数；交换次序后多出因子 y，恰好可凑微分。",
      pitfalls: ["交换后仍保留 x≤y 的变量混写，未得到明确的新上下限。", "把 ∫₀^y dx 错算成 1。"]
    },
    {
      id: "G-MINT-04", course: "calculus", chapter: "multiple", kind: "final", paper: ["final"], type: "计算题", difficulty: 3, time: 8,
      title: "球坐标求半球体重心高度", source: "高数期末仿真 · 原创", tags: ["三重积分", "球坐标", "重心"],
      stem: "均匀上半球体 <span class=\"math\">x²+y²+z²≤R²，z≥0</span> 的重心高度 <span class=\"math\">z̄</span> 是多少？",
      answer: "<span class=\"math\">z̄=3R/8</span>。",
      steps: [
        { title: "写出重心公式", content: "密度均匀，<span class=\"math\">z̄=(1/V)∭<sub>Ω</sub>z dV</span>，其中半球体积 <span class=\"math\">V=2πR³/3</span>。" },
        { title: "球坐标计算分子", content: "取 <span class=\"math\">z=ρcosφ，dV=ρ²sinφ dρdφdθ</span>，范围为 <span class=\"math\">0≤ρ≤R，0≤φ≤π/2，0≤θ≤2π</span>。分子为 <span class=\"math\">2π·R⁴/4·∫<sub>0</sub><sup>π/2</sup>cosφ sinφ dφ=πR⁴/4</span>。" },
        { title: "相除", content: "<span class=\"math\">z̄=(πR⁴/4)/(2πR³/3)=3R/8</span>。" }
      ],
      analysis: "重心是加权平均，不是简单取最高高度的一半。球坐标中的两个角范围和体积元 <span class=\"math\">ρ²sinφ</span> 是计算关键。",
      pitfalls: ["把上半球 φ 范围写成 0 到 π。", "体积元漏掉 sinφ 或 ρ²。"]
    },
    {
      id: "G-LINE-01", course: "calculus", chapter: "line", kind: "sync", paper: ["midterm", "final"], type: "计算题", difficulty: 2, time: 6,
      title: "全微分与路径无关", source: "高数同步 · 原创", tags: ["曲线积分", "路径无关", "势函数"],
      stem: "计算 <span class=\"math\">∫<sub>C</sub>y dx+x dy</span>，其中 C 是从 <span class=\"math\">(0,0)</span> 到 <span class=\"math\">(1,1)</span> 的任意分段光滑曲线。",
      answer: "积分值为 <span class=\"math\">1</span>，与路径无关。",
      steps: [
        { title: "寻找势函数", content: "注意到 <span class=\"math\">y dx+x dy=d(xy)</span>，所以势函数为 <span class=\"math\">F(x,y)=xy</span>。" },
        { title: "用端点求值", content: "积分等于 <span class=\"math\">F(1,1)−F(0,0)=1−0=1</span>。" }
      ],
      analysis: "若微分形式是某函数的全微分，曲线积分只由端点决定。也可验证 <span class=\"math\">∂y/∂y=1=∂x/∂x</span> 并结合单连通区域说明路径无关。",
      pitfalls: ["在不知道路径无关时仍只取端点代入。", "把势函数误写成 x+y。"]
    },
    {
      id: "G-LINE-02", course: "calculus", chapter: "line", kind: "midterm", paper: ["midterm"], type: "计算题", difficulty: 3, time: 7,
      title: "Green 公式计算闭曲线积分", source: "高数期中仿真 · 原创", tags: ["Green公式", "正向边界", "面积"],
      stem: "设 C 为单位圆周的逆时针方向，计算 <span class=\"math\">∮<sub>C</sub>(−y dx+x dy)</span>。",
      answer: "<span class=\"math\">2π</span>。",
      steps: [
        { title: "匹配 Green 公式", content: "取 <span class=\"math\">P=−y，Q=x</span>，则 <span class=\"math\">Q_x−P_y=1−(−1)=2</span>。" },
        { title: "化为二重积分", content: "逆时针是单位圆域 D 的正向边界，故原积分为 <span class=\"math\">∬<sub>D</sub>2dσ=2·Area(D)=2π</span>。" }
      ],
      analysis: "该积分也是闭曲线围成面积的两倍。使用 Green 公式必须检查曲线闭合、方向为正以及 P、Q 在区域内光滑。",
      pitfalls: ["把 Q_x−P_y 的顺序写反。", "顺时针曲线仍直接使用正号，未调整方向。"]
    },
    {
      id: "G-LINE-03", course: "calculus", chapter: "line", kind: "final", paper: ["final"], type: "计算题", difficulty: 3, time: 8,
      title: "Gauss 公式计算向外通量", source: "高数期末仿真 · 原创", tags: ["Gauss公式", "散度", "通量"],
      stem: "设 Σ 为球面 <span class=\"math\">x²+y²+z²=R²</span> 的外侧，向量场 <span class=\"math\">F=(x,y,z)</span>。求 <span class=\"math\">∯<sub>Σ</sub>F·n dS</span>。",
      answer: "<span class=\"math\">4πR³</span>。",
      steps: [
        { title: "计算散度", content: "<span class=\"math\">div F=∂x/∂x+∂y/∂y+∂z/∂z=3</span>。" },
        { title: "应用 Gauss 公式", content: "外侧闭曲面满足正向要求，通量等于 <span class=\"math\">∭<sub>Ω</sub>3dV=3·(4πR³/3)=4πR³</span>。" }
      ],
      analysis: "也可直接观察球面外法向 <span class=\"math\">n=(x,y,z)/R</span>，故 <span class=\"math\">F·n=R</span>，乘球面积 <span class=\"math\">4πR²</span> 得同值。",
      pitfalls: ["把散度写成 x+y+z。", "最后乘错球体积或球面积，导致 R 的次数错误。"]
    },
    {
      id: "G-SER-01", course: "calculus", chapter: "series", kind: "midterm", paper: ["midterm"], type: "解答题", difficulty: 2, time: 6,
      title: "p 级数的敛散性", source: "高数期中仿真 · 原创", tags: ["p级数", "正项级数", "积分判别"],
      stem: "讨论级数 <span class=\"math\">∑<sub>n=1</sub><sup>∞</sup>1/n^p</span> 的收敛性，其中 p 为实数。",
      answer: "当且仅当 <span class=\"math\">p&gt;1</span> 时收敛；<span class=\"math\">p≤1</span> 时发散。",
      steps: [
        { title: "先看 p≤0", content: "此时 <span class=\"math\">1/n^p=n^{−p}</span> 不趋于 0（p=0 时恒为 1），由通项不趋于 0 知级数发散。" },
        { title: "再看 p>0", content: "函数 <span class=\"math\">x^{−p}</span> 在 [1,+∞) 正且递减，可用积分判别。<span class=\"math\">∫₁^∞x^{−p}dx</span> 当 p&gt;1 收敛，当 0&lt;p≤1 发散。" }
      ],
      analysis: "p=1 是临界情形，调和级数虽然通项趋于 0，但仍发散。通项趋于 0 只是收敛的必要条件。",
      pitfalls: ["认为只要通项趋于 0 级数就收敛。", "使用积分判别前不检查正性、单调性。"]
    },
    {
      id: "G-SER-02", course: "calculus", chapter: "series", kind: "sync", paper: ["midterm", "final"], type: "解答题", difficulty: 2, time: 6,
      title: "绝对收敛与条件收敛", source: "高数同步 · 原创", tags: ["交错级数", "Leibniz判别", "条件收敛"],
      stem: "判断 <span class=\"math\">∑<sub>n=1</sub><sup>∞</sup>(−1)<sup>n−1</sup>/n</span> 的敛散性；若收敛，说明是绝对收敛还是条件收敛。",
      answer: "级数收敛，但不绝对收敛，因此为条件收敛。",
      steps: [
        { title: "判断原级数", content: "这是交错级数，<span class=\"math\">a_n=1/n</span> 单调递减且趋于 0。由 Leibniz 判别法，原级数收敛。" },
        { title: "判断绝对值级数", content: "取绝对值后为调和级数 <span class=\"math\">∑1/n</span>，它发散。因此原级数不是绝对收敛，而是条件收敛。" }
      ],
      analysis: "“收敛”和“绝对收敛”是两个判断，缺一不可。绝对收敛必推出收敛，反之不成立。",
      pitfalls: ["只证明 Leibniz 条件，就误写为绝对收敛。", "未检查单调性，只凭 1/n→0 使用交错级数判别。"]
    },
    {
      id: "G-SER-03", course: "calculus", chapter: "series", kind: "final", paper: ["final"], type: "解答题", difficulty: 3, time: 9,
      title: "幂级数的收敛域", source: "高数期末仿真 · 原创", tags: ["幂级数", "收敛半径", "端点"],
      stem: "求幂级数 <span class=\"math\">∑<sub>n=1</sub><sup>∞</sup>x^n/n</span> 的收敛半径与收敛域。",
      answer: "收敛半径 <span class=\"math\">R=1</span>，收敛域为 <span class=\"math\">[−1,1)</span>。",
      steps: [
        { title: "求收敛半径", content: "由比值法，<span class=\"math\">|a_{n+1}x^{n+1}|/|a_nx^n|=|x|n/(n+1)→|x|</span>。所以 |x|&lt;1 时绝对收敛，|x|&gt;1 时发散，R=1。" },
        { title: "检查右端点", content: "x=1 时为调和级数 <span class=\"math\">∑1/n</span>，发散。" },
        { title: "检查左端点", content: "x=−1 时为 <span class=\"math\">∑(−1)^n/n</span>，由 Leibniz 判别收敛。因此收敛域为 [−1,1)。" }
      ],
      analysis: "比值或根值法只能确定开区间内的绝对收敛，端点必须逐一代回原级数重新判断。",
      pitfalls: ["由 R=1 直接写收敛域 (−1,1)，漏查端点。", "把 x=−1 的交错级数误判为发散。"]
    },
    {
      id: "G-SER-04", course: "calculus", chapter: "series", kind: "final", paper: ["final"], type: "计算题", difficulty: 4, time: 10,
      title: "Fourier 正弦级数与数项求和", source: "高数期末仿真 · 原创", tags: ["Fourier级数", "奇函数", "数项级数"],
      stem: "将 <span class=\"math\">f(x)=x</span>（<span class=\"math\">−π&lt;x&lt;π</span>）展开为 Fourier 级数，并利用 <span class=\"math\">x=π/2</span> 求 <span class=\"math\">1−1/3+1/5−1/7+⋯</span>。",
      answer: "<span class=\"math\">x=2∑<sub>n=1</sub><sup>∞</sup>(−1)<sup>n+1</sup>sin(nx)/n</span>（在 −π&lt;x&lt;π 内）；交错奇数倒数和为 <span class=\"math\">π/4</span>。",
      steps: [
        { title: "利用奇偶性", content: "f(x)=x 是奇函数，所以余弦系数和常数项均为 0，只剩正弦项。" },
        { title: "计算正弦系数", content: "<span class=\"math\">b_n=(1/π)∫<sub>−π</sub><sup>π</sup>x sin(nx)dx=(2/π)∫<sub>0</sub><sup>π</sup>x sin(nx)dx=2(−1)^{n+1}/n</span>。" },
        { title: "代入特殊点", content: "在 <span class=\"math\">x=π/2</span>，有 <span class=\"math\">π/2=2[1−1/3+1/5−⋯]</span>，所以所求和为 π/4。" }
      ],
      analysis: "先用奇偶性减半计算量，再用分部积分求系数。代入特殊点时，应确认该点位于函数连续且展开有效的区间内部。",
      pitfalls: ["Fourier 系数公式前的 2/π 因子漏写。", "sin(nπ/2) 的符号规律写错，导致和为负或系数错位。"]
    },
    {
      id: "A-SEQ-01", course: "analysis", chapter: "analysis-seq", kind: "analysis", paper: ["final"], type: "证明题", difficulty: 3, time: 10,
      title: "单调有界原理与递推数列", source: "数学分析衔接 · 原创", tags: ["单调有界", "递推数列", "极限方程"],
      stem: "设 <span class=\"math\">a₁=1，a<sub>n+1</sub>=√(2+aₙ)</span>。证明数列收敛并求极限。",
      answer: "数列递增且有上界 2，故收敛；极限为 <span class=\"math\">2</span>。",
      steps: [
        { title: "归纳证明有界", content: "<span class=\"math\">a₁=1&lt;2</span>。若 <span class=\"math\">aₙ&lt;2</span>，则 <span class=\"math\">a<sub>n+1</sub>=√(2+aₙ)&lt;√4=2</span>，故所有项均小于 2。" },
        { title: "归纳证明单调", content: "<span class=\"math\">a₂=√3&gt;1=a₁</span>。函数 <span class=\"math\">φ(t)=√(2+t)</span> 在正数范围递增，因此若 <span class=\"math\">aₙ&gt;a<sub>n−1</sub></span>，就有 <span class=\"math\">a<sub>n+1</sub>=φ(aₙ)&gt;φ(a<sub>n−1</sub>)=aₙ</span>。" },
        { title: "极限存在后代入", content: "由单调有界原理，设极限为 L。递推式两边取极限得 <span class=\"math\">L=√(2+L)</span>，且 L≥1，故 <span class=\"math\">L²=L+2</span> 给出 L=2（舍去 −1）。" }
      ],
      analysis: "必须先证明极限存在，再对递推式取极限。单调性和有界性是两个独立归纳，不可只写一句“显然”。",
      pitfalls: ["未证明收敛便解 L=√(2+L)，逻辑不完整。", "解二次方程后没有根据数列范围舍去负根。"]
    },
    {
      id: "A-SEQ-02", course: "analysis", chapter: "analysis-seq", kind: "analysis", paper: ["midterm", "final"], type: "证明题", difficulty: 3, time: 8,
      title: "Stolz–Cesàro 定理求平均极限", source: "数学分析衔接 · 原创", tags: ["Stolz定理", "数列平均", "离散差分"],
      stem: "用 Stolz–Cesàro 定理求 <span class=\"math\">lim<sub>n→∞</sub>(1+2+⋯+n)/n²</span>。",
      answer: "<span class=\"math\">1/2</span>。",
      steps: [
        { title: "核对定理条件", content: "令 <span class=\"math\">xₙ=1+2+⋯+n，yₙ=n²</span>。其中 <span class=\"math\">yₙ</span> 严格递增且趋于 +∞，符合 */∞ 型 Stolz 定理条件。" },
        { title: "计算差商", content: "<span class=\"math\">(xₙ−x<sub>n−1</sub>)/(yₙ−y<sub>n−1</sub>)=n/[n²−(n−1)²]=n/(2n−1)→1/2</span>。" },
        { title: "应用定理", content: "因此原数列极限等于差商极限 <span class=\"math\">1/2</span>。" }
      ],
      analysis: "Stolz 定理是离散版本的洛必达法则，但必须核对分母数列严格递增且趋于无穷等条件。本题也可直接用求和公式验证。",
      pitfalls: ["把差商写成 xₙ/yₙ 的导数，混淆连续与离散。", "把 yₙ−yₙ₋₁ 错算为 2n+1。"]
    },
    {
      id: "A-CONT-01", course: "analysis", chapter: "analysis-cont", kind: "analysis", paper: ["final"], type: "证明题", difficulty: 4, time: 10,
      title: "证明 x² 在 R 上不一致连续", source: "数学分析衔接 · 原创", tags: ["一致连续", "反例构造", "epsilon-delta"],
      stem: "证明 <span class=\"math\">f(x)=x²</span> 在 <span class=\"math\">R</span> 上连续，但不一致连续。",
      answer: "逐点连续由多项式连续性可得；取点列 <span class=\"math\">xₙ=n+1/n，yₙ=n</span>，可否定一致连续。",
      steps: [
        { title: "写出要否定的命题", content: "一致连续要求：对 ε&gt;0，存在只依赖 ε 的 δ&gt;0，使任意 <span class=\"math\">|x−y|&lt;δ</span> 都有 <span class=\"math\">|x²−y²|&lt;ε</span>。要否定它，取 <span class=\"math\">ε₀=1</span>。" },
        { title: "构造距离趋于 0 的点对", content: "取 <span class=\"math\">xₙ=n+1/n，yₙ=n</span>（n≥2），则 <span class=\"math\">|xₙ−yₙ|=1/n→0</span>。" },
        { title: "比较函数值距离", content: "<span class=\"math\">|xₙ²−yₙ²|=(xₙ−yₙ)(xₙ+yₙ)=2+1/n²&gt;2</span>。任意 δ&gt;0 都可取足够大的 n 使 1/n&lt;δ，但函数值差仍大于 1，故不一致连续。" }
      ],
      analysis: "连续允许 δ 同时依赖 ε 和所考察的点；一致连续要求同一个 δ 对整个区域有效。x² 越往远处局部斜率越大，统一 δ 无法存在。",
      pitfalls: ["把“连续”与“一致连续”当作同一概念。", "只取 x=n,y=n+1，此时距离恒为 1，不能用于否定任意 δ。"]
    },
    {
      id: "A-CONT-02", course: "analysis", chapter: "analysis-cont", kind: "analysis", paper: ["final"], type: "证明题", difficulty: 4, time: 12,
      title: "确界原理证明零点存在定理", source: "数学分析衔接 · 原创", tags: ["零点定理", "确界原理", "实数完备性"],
      stem: "设 <span class=\"math\">f</span> 在 <span class=\"math\">[a,b]</span> 连续，且 <span class=\"math\">f(a)&lt;0&lt;f(b)</span>。用确界思想证明存在 <span class=\"math\">c∈(a,b)</span> 使 <span class=\"math\">f(c)=0</span>。",
      answer: "取 <span class=\"math\">c=sup{x∈[a,b]:f在[a,x]上保持负值}</span> 的适当形式，并利用连续性排除 f(c)&lt;0 与 f(c)&gt;0。",
      steps: [
        { title: "构造集合并取确界", content: "令 <span class=\"math\">E={x∈[a,b]:f(x)&lt;0}</span>，取 <span class=\"math\">c=sup(E∩[a,t])</span> 的构造容易受集合不连通影响。更稳妥地定义 <span class=\"math\">c=sup{x∈[a,b]:f(t)&lt;0 对所有 t∈[a,x] 成立}</span>。由 a 附近的连续性，该集合非空且有上界 b。" },
        { title: "排除 f(c)<0", content: "若 <span class=\"math\">f(c)&lt;0</span> 且 c&lt;b，连续性给出 c 右侧一小段仍小于 0，与 c 是“保持负值区间”的上确界矛盾。" },
        { title: "排除 f(c)>0", content: "若 <span class=\"math\">f(c)&gt;0</span>，则 c 左侧某邻域内均为正；由确界定义，c 左侧任意近处应有可延伸至 c 附近的负值区间，这与正邻域矛盾。因此只能 <span class=\"math\">f(c)=0</span>。端点符号又保证 c∈(a,b)。" }
      ],
      analysis: "证明的要点是：连续性把 f(c) 的严格符号扩展成一个邻域，而确界 c 又要求该邻域附近出现边界性质，两者冲突。集合应定义为“从 a 起一直保持负值”的右端点，避免负值集合分段造成歧义。",
      pitfalls: ["直接对任意负值集合 E 取 sup，却没有处理负值区间不连通的问题。", "只说由连续性显然 f(c)=0，没有分别排除两种严格符号。"]
    },
    {
      id: "A-DIFF-01", course: "analysis", chapter: "analysis-diff", kind: "analysis", paper: ["midterm", "final"], type: "证明题", difficulty: 3, time: 8,
      title: "Rolle 定理的完整条件与结论", source: "数学分析衔接 · 原创", tags: ["Rolle定理", "最值定理", "Fermat引理"],
      stem: "叙述并证明 Rolle 定理。",
      answer: "若 <span class=\"math\">f∈C[a,b]</span>、在 <span class=\"math\">(a,b)</span> 可导且 <span class=\"math\">f(a)=f(b)</span>，则存在 <span class=\"math\">ξ∈(a,b)</span> 使 <span class=\"math\">f′(ξ)=0</span>。",
      steps: [
        { title: "处理常函数", content: "若 f 在 [a,b] 上恒为常数，则任意内部点的导数均为 0，结论成立。" },
        { title: "利用闭区间最值", content: "若 f 非常数，由连续函数最值定理，它在 [a,b] 上取得最大值和最小值。因端点函数值相同，至少有一个不同于端点值的最值在内部某点 ξ 取得。" },
        { title: "使用 Fermat 引理", content: "f 在内部点 ξ 可导且取得局部极值，因此 <span class=\"math\">f′(ξ)=0</span>。" }
      ],
      analysis: "证明链条是“闭区间连续 → 最值存在；内部可导极值点 → 导数为零”。端点等值用于保证至少一个全局最值落在内部。",
      pitfalls: ["遗漏 f 在闭区间连续，只在开区间可导并不足够。", "认为所有最值都必须在内部，没有处理常函数情形。"]
    },
    {
      id: "A-DIFF-02", course: "analysis", chapter: "analysis-diff", kind: "analysis", paper: ["final"], type: "证明题", difficulty: 4, time: 10,
      title: "导函数的 Darboux 介值性质", source: "数学分析衔接 · 原创", tags: ["Darboux性质", "导函数", "辅助函数"],
      stem: "设 <span class=\"math\">f</span> 在 <span class=\"math\">[a,b]</span> 可导，且 <span class=\"math\">f′(a)&lt;0&lt;f′(b)</span>（端点导数指单侧导数）。证明存在 <span class=\"math\">ξ∈(a,b)</span> 使 <span class=\"math\">f′(ξ)=0</span>。",
      answer: "连续函数 f 在 [a,b] 上有最小值；由端点导数符号可知最小值不在 a、b，故在内部极小点 ξ 处有 <span class=\"math\">f′(ξ)=0</span>。",
      steps: [
        { title: "先取得全局最小值", content: "可导推出连续，因此 f 在紧区间 [a,b] 上必取得最小值。" },
        { title: "排除左端点", content: "由 <span class=\"math\">f′(a)=lim<sub>x→a+</sub>[f(x)−f(a)]/(x−a)&lt;0</span>，a 右侧充分近处有 <span class=\"math\">f(x)&lt;f(a)</span>，所以 a 不是最小点。" },
        { title: "排除右端点并求导", content: "由 <span class=\"math\">f′(b)&gt;0</span>，b 左侧充分近处的差商为正，而 x−b&lt;0，故 <span class=\"math\">f(x)&lt;f(b)</span>，所以 b 也不是最小点。于是最小点 ξ 在内部，Fermat 引理给出 <span class=\"math\">f′(ξ)=0</span>。" }
      ],
      analysis: "这里不要求 f′ 连续，却能推出导数值跨过 0。关键是把导数符号转成端点附近函数值比较，再用内部极值，而不是对 f′ 使用连续函数介值定理。",
      pitfalls: ["错误地声称 f′ 连续，再直接使用零点定理。", "在右端点分析差商时忘记 x−b 为负，函数值比较方向写反。"]
    },
    {
      id: "A-INT-01", course: "analysis", chapter: "analysis-int", kind: "analysis", paper: ["final"], type: "证明题", difficulty: 4, time: 12,
      title: "连续函数的 Riemann 可积性", source: "数学分析衔接 · 原创", tags: ["Riemann可积", "一致连续", "Darboux和"],
      stem: "证明闭区间 <span class=\"math\">[a,b]</span> 上的连续函数必 Riemann 可积。",
      answer: "利用闭区间连续推出一致连续，再取足够细的分割使每个小区间振幅一致很小，从而上下和之差任意小。",
      steps: [
        { title: "调用一致连续", content: "f 在紧区间 [a,b] 上连续，故一致连续。对任意 ε&gt;0，取 δ&gt;0，使 <span class=\"math\">|x−y|&lt;δ</span> 时 <span class=\"math\">|f(x)−f(y)|&lt;ε/(b−a)</span>（a=b 时结论显然）。" },
        { title: "控制每个子区间振幅", content: "取网格长度小于 δ 的分割 P。每个子区间上最大值与最小值之差 <span class=\"math\">Mᵢ−mᵢ≤ε/(b−a)</span>。" },
        { title: "估计 Darboux 上下和", content: "<span class=\"math\">U(f,P)−L(f,P)=∑(Mᵢ−mᵢ)Δxᵢ≤[ε/(b−a)]∑Δxᵢ=ε</span>。由 Riemann 可积的 Darboux 判别，f 可积。" }
      ],
      analysis: "一致连续把局部振幅控制变成整个区间统一控制；再乘所有子区间长度之和，就把“函数值差很小”转成“上下和差很小”。",
      pitfalls: ["只使用逐点连续，无法得到适用于整个分割的统一 δ。", "把子区间长度之和误算成区间个数或网格长度。"]
    },
    {
      id: "A-INT-02", course: "analysis", chapter: "analysis-int", kind: "analysis", paper: ["midterm", "final"], type: "证明题", difficulty: 3, time: 8,
      title: "积分第一中值定理", source: "数学分析衔接 · 原创", tags: ["积分中值定理", "连续函数", "平均值"],
      stem: "设 <span class=\"math\">f</span> 在 <span class=\"math\">[a,b]</span> 连续。证明存在 <span class=\"math\">ξ∈[a,b]</span>，使 <span class=\"math\">∫<sub>a</sub><sup>b</sup>f(x)dx=f(ξ)(b−a)</span>。",
      answer: "平均值 <span class=\"math\">A=(1/(b−a))∫<sub>a</sub><sup>b</sup>f(x)dx</span> 位于 f 的最小值 m 与最大值 M 之间，由介值定理可得 ξ。",
      steps: [
        { title: "取得最值并积分不等式", content: "设 <span class=\"math\">m≤f(x)≤M</span>。在 [a,b] 上积分得 <span class=\"math\">m(b−a)≤∫<sub>a</sub><sup>b</sup>f(x)dx≤M(b−a)</span>，所以 <span class=\"math\">m≤A≤M</span>。" },
        { title: "使用连续函数介值性", content: "连续函数在闭区间上能取得 m 与 M 之间的一切值，因此存在 ξ∈[a,b] 使 <span class=\"math\">f(ξ)=A</span>。" },
        { title: "改写结论", content: "两边乘 <span class=\"math\">b−a</span> 即得所需等式；a=b 时任取 ξ=a 即可。" }
      ],
      analysis: "积分平均值是函数在区间上的加权平均。连续性不仅保证可积，也保证平均值一定被函数实际取得。",
      pitfalls: ["只写平均值介于 m、M，却没有说明为何存在 ξ。", "把结论中的 ξ 必然写成开区间内部点；一般情况下只能保证 ξ∈[a,b]。"]
    },
    {
      id: "A-SER-01", course: "analysis", chapter: "analysis-series", kind: "analysis", paper: ["final"], type: "证明题", difficulty: 3, time: 9,
      title: "几何函数项级数的一致收敛范围", source: "数学分析衔接 · 原创", tags: ["一致收敛", "Weierstrass判别", "几何级数"],
      stem: "证明 <span class=\"math\">∑<sub>n=0</sub><sup>∞</sup>x^n</span> 在任意 <span class=\"math\">[−r,r]</span>（<span class=\"math\">0&lt;r&lt;1</span>）上一致收敛，但在 <span class=\"math\">(−1,1)</span> 上不一致收敛。",
      answer: "在 [−r,r] 上用 <span class=\"math\">∑r^n</span> 作优级数；在 (−1,1) 上余项 <span class=\"math\">x^{N+1}/(1−x)</span> 的上确界不趋于 0。",
      steps: [
        { title: "内闭区间上的优级数", content: "当 <span class=\"math\">|x|≤r</span> 时，<span class=\"math\">|x^n|≤r^n</span>，而数项级数 <span class=\"math\">∑r^n</span> 收敛。由 Weierstrass 优级数判别，原级数在 [−r,r] 上一致收敛。" },
        { title: "写出整个区间上的余项", content: "对每个 <span class=\"math\">x∈(−1,1)</span>，和为 <span class=\"math\">1/(1−x)</span>，部分和为 <span class=\"math\">(1−x^{N+1})/(1−x)</span>，故余项绝对值为 <span class=\"math\">|x|^{N+1}/(1−x)</span>。" },
        { title: "否定一致收敛", content: "固定 N，令 <span class=\"math\">x→1−</span>，余项表达式趋于 +∞，因此在 (−1,1) 上的上确界不可能趋于 0，故不一致收敛。" }
      ],
      analysis: "“每个点都收敛”不等于“收敛速度在全区间统一”。靠近 x=1 时，几何级数需要越来越多的项才能达到同一误差。",
      pitfalls: ["由逐点收敛直接推出一致收敛。", "只证明 |x|≤r 的情形，没有解释为什么不能把 r 直接取为 1。"]
    },
    {
      id: "A-SER-02", course: "analysis", chapter: "analysis-series", kind: "analysis", paper: ["final"], type: "证明题", difficulty: 4, time: 12,
      title: "一致收敛与逐项积分", source: "数学分析衔接 · 原创", tags: ["逐项积分", "一致收敛", "部分和"],
      stem: "设 <span class=\"math\">fₙ→f</span> 在 <span class=\"math\">[a,b]</span> 上一致收敛，且每个 <span class=\"math\">fₙ</span> 可积。证明 <span class=\"math\">∫<sub>a</sub><sup>b</sup>fₙ(x)dx→∫<sub>a</sub><sup>b</sup>f(x)dx</span>（可使用“可积函数的一致极限可积”这一标准结论）。",
      answer: "由标准结论知 f 可积；再用 <span class=\"math\">|∫fₙ−∫f|≤∫|fₙ−f|≤(b−a)||fₙ−f||∞→0</span>。",
      steps: [
        { title: "确认极限函数可积", content: "可积函数列的一致极限仍可积，因此右边的 <span class=\"math\">∫f</span> 有意义。若不允许引用该定理，可用 Riemann 和与一致逼近另行证明。" },
        { title: "把积分差转成函数差", content: "利用积分线性与绝对值估计：<span class=\"math\">|∫<sub>a</sub><sup>b</sup>fₙ−∫<sub>a</sub><sup>b</sup>f|≤∫<sub>a</sub><sup>b</sup>|fₙ−f|dx</span>。" },
        { title: "使用一致收敛", content: "对任意 ε&gt;0，当 n 足够大时，对所有 x 都有 <span class=\"math\">|fₙ(x)−f(x)|&lt;ε/(b−a)</span>，故积分差小于 ε，结论成立。" }
      ],
      analysis: "一致收敛提供了与 x 无关的统一误差，因而能把误差从积分号内提到整个区间长度上。仅有逐点收敛时，这一估计通常失效。",
      pitfalls: ["没有先确认极限函数可积，就直接写 ∫f。", "把逐点收敛当成一致收敛，误差界仍依赖 x。"]
    }
  ]
};
