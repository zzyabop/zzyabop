// 原创专项：上册 100 题（全部生成后）与下册微分方程补充 20 题。
window.ORIGINAL_UPPER_QUESTIONS = [
{
    id: 'ORG-LIM-001', course: 'calculus', chapter: 'limit', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 2, time: 5,
    title: '项数增长的数列和与夹逼准则', source: '高数上册原创专项', tags: ['数列极限', '夹逼准则', '有限和缩放'],
    stem: '求数列极限 <span class="math">lim<sub>n→∞</sub>a<sub>n</sub></span>，其中 <span class="math">a<sub>n</sub>=n/(n²+1)+n/(n²+2)+⋯+n/(n²+n)</span>。',
    answer: '<span class="math">1</span>。',
    steps: [
      { title: '对 n 个加项统一缩放', content: '当 <span class="math">1≤k≤n</span> 时，<span class="math">n/(n²+n)≤n/(n²+k)≤n/(n²+1)</span>。共有 n 项，因此 <span class="math">n²/(n²+n)≤a<sub>n</sub>≤n²/(n²+1)</span>。' },
      { title: '计算两侧数列的极限', content: '<span class="math">lim<sub>n→∞</sub>n²/(n²+n)=lim<sub>n→∞</sub>1/(1+1/n)=1</span>，且 <span class="math">lim<sub>n→∞</sub>n²/(n²+1)=lim<sub>n→∞</sub>1/(1+1/n²)=1</span>。由夹逼准则，原极限为 <span class="math">1</span>。' }
    ],
    analysis: '每个加项都趋于 0，但加项个数随 n 增长，不能逐项取极限后直接相加。利用共同的分母界把有限和夹在两个易求极限的数列之间，可以同时处理“项小”和“项数多”两种作用。',
    pitfalls: ['由每一项趋于 0 直接断言整个和趋于 0，忽略加项共有 n 个。', '缩放时把分母大小关系写反，导致上下界方向错误。', '把末项中的 n²+n 误当成固定分母，而没有随求和指标缩放。']
  },
  {
    id: 'ORG-LIM-002', course: 'calculus', chapter: 'limit', kind: 'sync', paper: [], type: '计算题', difficulty: 1, time: 3,
    title: '根式差商的共轭有理化', source: '高数上册原创专项', tags: ['函数极限', '0/0型', '有理化'],
    stem: '求极限 <span class="math">lim<sub>x→1</sub>[√(x+3)−2]/(x−1)</span>。',
    answer: '<span class="math">1/4</span>。',
    steps: [
      { title: '乘以共轭式消去根式差', content: '对 <span class="math">x≠1</span>，有 <span class="math">[√(x+3)−2]/(x−1)=(x+3−4)/[(x−1)(√(x+3)+2)]=1/(√(x+3)+2)</span>。' },
      { title: '利用初等函数连续性代入', content: '分母在 <span class="math">x=1</span> 处连续且不为 0，所以 <span class="math">lim<sub>x→1</sub>1/(√(x+3)+2)=1/(2+2)=1/4</span>。' }
    ],
    analysis: '分子与分母同时趋于 0，直接代入无法得到信息。分子是根式差，乘以共轭式后恰好产生因子 x−1，可与分母约去，再把问题化为连续函数求值。',
    pitfalls: ['共轭式误写成 √(x+3)−2，导致分子不能平方差化简。', '约去 x−1 后仍把 x=1 代回原分式，而没有使用化简后的表达式。', '平方差计算误得 x+3+4，正确结果应为 x−1。']
  },
  {
    id: 'ORG-LIM-003', course: 'calculus', chapter: 'limit', kind: 'sync', paper: ['midterm'], type: '填空题', difficulty: 2, time: 4,
    title: '根式与反正切的等价无穷小', source: '高数上册原创专项', tags: ['等价无穷小', '根式', '反正切'],
    stem: '求极限 <span class="math">lim<sub>x→0</sub>[√(1+x²)−1]/[x arctan(3x)]</span>。',
    answer: '<span class="math">1/6</span>。',
    steps: [
      { title: '分别确定分子和分母的阶', content: '由 <span class="math">√(1+u)−1～u/2</span>（<span class="math">u→0</span>），取 <span class="math">u=x²</span>，得 <span class="math">√(1+x²)−1～x²/2</span>。又由 <span class="math">arctan(3x)～3x</span>，得 <span class="math">x arctan(3x)～3x²</span>。' },
      { title: '替换整个乘除因子', content: '因此原式 <span class="math">=lim<sub>x→0</sub>(x²/2)/(3x²)=1/6</span>。' }
    ],
    analysis: '分子和分母都是整体的乘除因子，适合直接使用等价无穷小。先判断两者均为二阶无穷小，再保留各自系数，可以避免不必要的高阶展开。',
    pitfalls: ['漏掉 arctan(3x) 中的系数 3，误答 1/2。', '把 √(1+x²)−1 错写为等价于 x²，漏掉系数 1/2。', '把 x² 当成一阶量而只保留 arctan(3x) 的一阶项，阶数比较混乱。']
  },
  {
    id: 'ORG-LIM-004', course: 'calculus', chapter: 'limit', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 2, time: 5,
    title: '指数函数余项的 Taylor 展开', source: '高数上册原创专项', tags: ['Taylor公式', '指数函数', '三阶无穷小'],
    stem: '求极限 <span class="math">lim<sub>x→0</sub>[e<sup>x</sup>−1−x−x²/2]/(x² sin x)</span>。',
    answer: '<span class="math">1/6</span>。',
    steps: [
      { title: '将指数函数展开到三阶', content: '分子已经减去指数函数的前三项，故需写到 <span class="math">x³</span> 项：<span class="math">e<sup>x</sup>=1+x+x²/2+x³/6+o(x³)</span>，从而 <span class="math">e<sup>x</sup>−1−x−x²/2=x³/6+o(x³)</span>。' },
      { title: '比较分母阶数并求极限', content: '由 <span class="math">sin x=x+o(x)</span>，得 <span class="math">x² sin x=x³+o(x³)</span>。所以原式 <span class="math">=lim<sub>x→0</sub>[x³/6+o(x³)]/[x³+o(x³)]=1/6</span>。' }
    ],
    analysis: '分子刻意消去了零阶、一阶和二阶项，首个非零项出现在三阶。展开到与分母主部相同的阶数，既足以确定极限，又能明确余项相除后趋于 0。',
    pitfalls: ['指数函数只展开到二阶，误把分子的主部当成 0。', '把分母 x² sin x 误当成二阶量，忽略 sin x 还提供一阶因子 x。', '将 e^x 的三阶项系数写成 1/3，正确系数为 1/3!=1/6。']
  },
  {
    id: 'ORG-LIM-005', course: 'calculus', chapter: 'limit', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 3, time: 6,
    title: '余弦幂指函数的 1 的无穷次方型极限', source: '高数上册原创专项', tags: ['幂指函数', '对数化', '等价无穷小'],
    stem: '求极限 <span class="math">lim<sub>x→0</sub>(cos 2x)<sup>1/x²</sup></span>。',
    answer: '<span class="math">e<sup>−2</sup></span>。',
    steps: [
      { title: '取对数转化幂指结构', content: '在 0 的充分小邻域内 <span class="math">cos 2x&gt;0</span>。设所求极限为 L，则 <span class="math">ln L=lim<sub>x→0</sub>ln(cos 2x)/x²</span>。' },
      { title: '用等价无穷小求对数极限', content: '令 <span class="math">u=cos 2x−1→0</span>，则 <span class="math">ln(cos 2x)=ln(1+u)～u=cos 2x−1</span>。又 <span class="math">cos 2x−1～−(2x)²/2=−2x²</span>，所以 <span class="math">ln L=−2</span>。' },
      { title: '还原原极限', content: '由指数函数连续性，<span class="math">L=e<sup>−2</sup></span>。' }
    ],
    analysis: '底数趋于 1、指数趋于无穷，属于 1 的无穷次方型。取对数可将其转为 0/0 型；这里所求的是指数部分的极限，最后必须通过指数运算还原。',
    pitfalls: ['求出对数极限 −2 后忘记取指数，误答 −2。', '把 cos 2x−1 错写为等价于 −x²/2，漏掉复合角 2x 的系数。', '没有说明 0 附近底数为正，就直接书写 ln(cos 2x)。']
  },
  {
    id: 'ORG-LIM-006', course: 'calculus', chapter: 'limit', kind: 'sync', paper: ['midterm'], type: '解答题', difficulty: 2, time: 6,
    title: '两个分段点上的连续性参数', source: '高数上册原创专项', tags: ['连续性', '分段函数', '左右极限', '参数确定'],
    stem: '设 <span class="math">f(x)=sin(2x)/x，x&lt;0</span><br><span class="math">f(x)=ax+b，0≤x≤1</span><br><span class="math">f(x)=x²+3x，x&gt;1</span>。求使 <span class="math">f</span> 在 <span class="math">x=0</span> 和 <span class="math">x=1</span> 处均连续的常数 <span class="math">a,b</span>。',
    answer: '<span class="math">a=2，b=2</span>。',
    steps: [
      { title: '在 x=0 处建立连续条件', content: '<span class="math">lim<sub>x→0−</sub>f(x)=lim<sub>x→0−</sub>sin(2x)/x=2</span>，而 <span class="math">f(0)=b</span>，且右侧表达式在 0 处的极限也是 b。因此 <span class="math">b=2</span>。' },
      { title: '在 x=1 处建立第二个方程', content: '<span class="math">f(1)=a+b</span>，左极限也为 <span class="math">a+b</span>；右极限为 <span class="math">lim<sub>x→1+</sub>(x²+3x)=4</span>。故 <span class="math">a+b=4</span>，结合 <span class="math">b=2</span> 得 <span class="math">a=2</span>。' }
    ],
    analysis: '两个分段点分别给出一个独立条件，应按“左极限、右极限、函数值三者相等”逐点列式。中间一段是一次函数，所以每个分段点的同侧极限都可直接代入计算。',
    pitfalls: ['只令左右极限相等而忘记核对分段点处的函数值。', '把 sin(2x)/x 的极限误算为 1，漏掉系数 2。', '在 x=1 处误用 x=0 的条件，或把右极限误算为 1。']
  },
  {
    id: 'ORG-LIM-007', course: 'calculus', chapter: 'limit', kind: 'sync', paper: [], type: '计算题', difficulty: 2, time: 4,
    title: '无穷大乘零型对数极限', source: '高数上册原创专项', tags: ['函数极限', '对数函数', '无穷大乘零型'],
    stem: '求极限 <span class="math">lim<sub>x→+∞</sub>x[ln(x+2)−ln x]</span>。',
    answer: '<span class="math">2</span>。',
    steps: [
      { title: '合并对数并识别等价量', content: '原式可写为 <span class="math">x ln(1+2/x)</span>。当 <span class="math">x→+∞</span> 时，<span class="math">2/x→0</span>，所以 <span class="math">ln(1+2/x)～2/x</span>。' },
      { title: '对整个乘积因子作替换', content: '因此 <span class="math">x ln(1+2/x)～x·(2/x)=2</span>，更严格地写为 <span class="math">lim<sub>x→+∞</sub>2·[ln(1+2/x)]/(2/x)=2</span>。' }
    ],
    analysis: '对数差单独趋于 0，外面的 x 趋于无穷，必须保留二者的乘积关系。先合并对数，就能把内部的 2/x 作为整体使用标准等价无穷小。',
    pitfalls: ['把 ln(x+2)−ln x 错化为 ln 2，而没有先写成 ln(1+2/x)。', '只看到对数差趋于 0 就断言乘积极限为 0。', '等价替换后漏乘外面的 x，误把极限写成 0。']
  },
  {
    id: 'ORG-LIM-008', course: 'calculus', chapter: 'limit', kind: 'sync', paper: [], type: '解答题', difficulty: 2, time: 5,
    title: '含绝对值效应的单侧极限', source: '高数上册原创专项', tags: ['单侧极限', '绝对值', '三角恒等式'],
    stem: '讨论极限 <span class="math">lim<sub>x→0</sub>√(1−cos x)/x</span> 是否存在；若不存在，求两个单侧极限。',
    answer: '双侧极限不存在；<span class="math">lim<sub>x→0−</sub>√(1−cos x)/x=−1/√2</span>，<span class="math">lim<sub>x→0+</sub>√(1−cos x)/x=1/√2</span>。',
    steps: [
      { title: '用半角公式保留绝对值', content: '<span class="math">√(1−cos x)=√[2sin²(x/2)]=√2·|sin(x/2)|</span>。当 <span class="math">x→0</span> 时，<span class="math">|sin(x/2)|～|x|/2</span>，故 <span class="math">√(1−cos x)～|x|/√2</span>。' },
      { title: '分别计算左右极限', content: '当 <span class="math">x&gt;0</span> 时，<span class="math">|x|/x=1</span>；当 <span class="math">x&lt;0</span> 时，<span class="math">|x|/x=−1</span>。所以右极限为 <span class="math">1/√2</span>，左极限为 <span class="math">−1/√2</span>，二者不相等。' }
    ],
    analysis: '根式开方后得到的是非负量，半角公式自然引出绝对值。由于分母 x 在左右两侧符号不同，必须分别讨论，这也解释了为什么只写“等价于 x/√2”会丢失左侧信息。',
    pitfalls: ['把 √[sin²(x/2)] 直接写成 sin(x/2)，漏掉绝对值。', '只计算右极限 1/√2，就把它当成双侧极限。', '认为两个单侧极限都有限就足以保证双侧极限存在，忽略二者必须相等。']
  },
  {
    id: 'ORG-LIM-009', course: 'calculus', chapter: 'limit', kind: 'sync', paper: ['midterm'], type: '解答题', difficulty: 3, time: 6,
    title: '由极限存在反求 Taylor 展开参数', source: '高数上册原创专项', tags: ['Taylor公式', '参数确定', '极限存在条件'],
    stem: '确定常数 <span class="math">a</span>，使极限 <span class="math">lim<sub>x→0</sub>[ln(1+x)−ax]/x²</span> 存在且有限，并求该极限。',
    answer: '<span class="math">a=1</span>，此时极限为 <span class="math">−1/2</span>。',
    steps: [
      { title: '展开并分离可能发散的一阶项', content: '<span class="math">ln(1+x)=x−x²/2+x³/3+o(x³)</span>，所以 <span class="math">[ln(1+x)−ax]/x²=(1−a)/x−1/2+O(x)</span>。' },
      { title: '由有限性确定参数并取极限', content: '若 <span class="math">a≠1</span>，项 <span class="math">(1−a)/x</span> 在左右两侧异号且无界，双侧有限极限不存在。因此必须有 <span class="math">a=1</span>；此时原式 <span class="math">=−1/2+O(x)→−1/2</span>。' }
    ],
    analysis: '参数不仅影响极限值，还决定是否抵消比分母更低阶的项。先用 Taylor 展开暴露一阶项，再由“存在且有限”强制其系数为 0，比盲目试算或连续使用洛必达法则更直接。',
    pitfalls: ['直接令 a=1 算出 −1/2，却没有排除 a≠1 时极限不有限的情形。', '把 ln(1+x) 的二阶项写成正的 x²/2，导致符号错误。', '把“存在且有限”误解为允许正无穷或负无穷。']
  },
  {
    id: 'ORG-LIM-010', course: 'calculus', chapter: 'limit', kind: 'sync', paper: [], type: '填空题', difficulty: 2, time: 4,
    title: '指数数列的无穷大乘零型极限', source: '高数上册原创专项', tags: ['数列极限', '指数函数', '等价无穷小'],
    stem: '求数列极限 <span class="math">lim<sub>n→∞</sub>n(2<sup>1/n</sup>−1)</span>。',
    answer: '<span class="math">ln 2</span>。',
    steps: [
      { title: '把幂改写为指数形式', content: '<span class="math">2<sup>1/n</sup>=e<sup>ln 2/n</sup></span>。令 <span class="math">u<sub>n</sub>=ln 2/n</span>，则 <span class="math">u<sub>n</sub>→0</span>，原式化为 <span class="math">n(e<sup>u<sub>n</sub></sup>−1)</span>。' },
      { title: '使用指数等价无穷小', content: '由 <span class="math">e<sup>u<sub>n</sub></sup>−1～u<sub>n</sub></span>，得 <span class="math">n(e<sup>u<sub>n</sub></sup>−1)～n·ln 2/n=ln 2</span>，故原极限为 <span class="math">ln 2</span>。' }
    ],
    analysis: '虽然 2 的 1/n 次方趋于 1，但括号外还有趋于无穷的因子 n。改写成自然指数后，无穷小量明确为 ln 2/n，标准等价关系即可给出非零结果。',
    pitfalls: ['只看到 2 的 1/n 次方趋于 1，就把整个极限误判为 0。', '使用 e^u−1～u 时漏掉 u=ln 2/n 中的 ln 2。', '把最终结果误写为 2，混淆底数与其自然对数。']
  },
  {
    id: 'ORG-DER-001', course: 'calculus', chapter: 'derivative', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 2, time: 5,
    title: '对数与根式复合函数求导', source: '高数上册原创专项', tags: ['复合函数', '链式法则', '代数化简'],
    stem: '设 <span class="math">y=ln[x+√(x²+1)]</span>，求 <span class="math">dy/dx</span>。',
    answer: '<span class="math">dy/dx=1/√(x²+1)</span>。',
    steps: [
      { title: '按链式法则求内层导数', content: '令 <span class="math">u=x+√(x²+1)</span>，则 <span class="math">u′=1+x/√(x²+1)=[√(x²+1)+x]/√(x²+1)</span>，且 <span class="math">y′=u′/u</span>。' },
      { title: '约去共同因子', content: '因为 <span class="math">u=x+√(x²+1)</span>，所以 <span class="math">y′={[√(x²+1)+x]/√(x²+1)}/[x+√(x²+1)]=1/√(x²+1)</span>。' }
    ],
    analysis: '直接按“对数导数乘内层导数”计算后，分子与分母含有同一个根式和，及时通分并约分才能得到简洁结果。这里对任意实数 x 都有 x+√(x²+1)>0，无需额外限制定义域。',
    pitfalls: ['只写 1/[x+√(x²+1)]，漏乘内层函数 u 的导数。', '把 √(x²+1) 的导数写成 1/(2√(x²+1))，漏掉内层 x²+1 的导数 2x。', '通分后没有识别并约去 x+√(x²+1)，留下未化简的答案。']
  },
  {
    id: 'ORG-DER-002', course: 'calculus', chapter: 'derivative', kind: 'sync', paper: [], type: '填空题', difficulty: 2, time: 5,
    title: '二次多项式乘指数函数的五阶导数', source: '高数上册原创专项', tags: ['高阶导数', 'Leibniz公式', '指数函数'],
    stem: '设 <span class="math">y=x²e<sup>x</sup></span>，求 <span class="math">y<sup>(5)</sup></span>。',
    answer: '<span class="math">y<sup>(5)</sup>=e<sup>x</sup>(x²+10x+20)</span>。',
    steps: [
      { title: '用 Leibniz 公式筛出非零项', content: '由于 <span class="math">x²</span> 的三阶及更高阶导数均为 0，五阶导数只剩三项：<span class="math">y<sup>(5)</sup>=x²(e<sup>x</sup>)<sup>(5)</sup>+5(2x)(e<sup>x</sup>)<sup>(4)</sup>+10·2(e<sup>x</sup>)<sup>(3)</sup></span>。' },
      { title: '代入指数函数导数并合并', content: '指数函数的各阶导数均为 <span class="math">e<sup>x</sup></span>，故 <span class="math">y<sup>(5)</sup>=e<sup>x</sup>[x²+5·2x+10·2]=e<sup>x</sup>(x²+10x+20)</span>。' }
    ],
    analysis: '多项式因子次数很低，Leibniz 公式会在有限项后自动截断，比连续求导五次更能减少重复运算。组合数 1、5、10 分别对应 x² 的零阶、一阶、二阶导数项。',
    pitfalls: ['把组合数 5 和 10 漏掉，误得 e^x(x²+2x+2)。', '误以为五阶导数必须保留 x² 的三阶以上导数项。', '将 x² 的二阶导数误写为 2x，正确值应为 2。']
  },
  {
    id: 'ORG-DER-003', course: 'calculus', chapter: 'derivative', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 2, time: 5,
    title: '二次隐函数在指定点的导数', source: '高数上册原创专项', tags: ['隐函数', '乘积法则', '指定点求导'],
    stem: '由方程 <span class="math">x²+xy+y²=3</span> 确定 <span class="math">y=y(x)</span>，求曲线在点 <span class="math">(1,1)</span> 处的 <span class="math">dy/dx</span>。',
    answer: '<span class="math">y′(1)=−1</span>。',
    steps: [
      { title: '对方程两边关于 x 求导', content: '注意 y 是 x 的函数，得到 <span class="math">2x+(y+xy′)+2yy′=0</span>，即 <span class="math">2x+y+(x+2y)y′=0</span>。' },
      { title: '解出导数并代入指定点', content: '一般地，<span class="math">y′=−(2x+y)/(x+2y)</span>。点 <span class="math">(1,1)</span> 满足原方程，代入得 <span class="math">y′(1)=−(2+1)/(1+2)=−1</span>。' }
    ],
    analysis: '隐函数求导无需先解出 y。对 xy 使用乘积法则、对 y² 使用链式法则后，所得方程关于 y′ 是一次的，可以直接解出并代入指定点。',
    pitfalls: ['把 xy 的导数误写为 y′ 或 y+y′，正确结果为 y+xy′。', '把 y² 的导数写成 2y，漏掉 y′。', '代入前未检查点 (1,1) 是否满足原方程。']
  },
  {
    id: 'ORG-DER-004', course: 'calculus', chapter: 'derivative', kind: 'sync', paper: ['midterm'], type: '解答题', difficulty: 3, time: 7,
    title: '含指数项隐函数的二阶导数', source: '高数上册原创专项', tags: ['隐函数', '二阶导数', '链式法则'],
    stem: '由方程 <span class="math">x+y+e<sup>y</sup>=1</span> 确定 <span class="math">y=y(x)</span>，求 <span class="math">y″(0)</span>，已知曲线上对应点为 <span class="math">(0,0)</span>。',
    answer: '<span class="math">y″(0)=−1/8</span>。',
    steps: [
      { title: '先求指定点的一阶导数', content: '原方程求导得 <span class="math">1+y′+e<sup>y</sup>y′=0</span>，即 <span class="math">(1+e<sup>y</sup>)y′=−1</span>。在 <span class="math">(0,0)</span> 处，<span class="math">2y′(0)=−1</span>，所以 <span class="math">y′(0)=−1/2</span>。' },
      { title: '再次求导并保留乘积项', content: '对 <span class="math">1+y′+e<sup>y</sup>y′=0</span> 再求导，得 <span class="math">y″+e<sup>y</sup>(y′)²+e<sup>y</sup>y″=0</span>，即 <span class="math">(1+e<sup>y</sup>)y″+e<sup>y</sup>(y′)²=0</span>。' },
      { title: '代入点值求二阶导数', content: '代入 <span class="math">y(0)=0，y′(0)=−1/2</span>，得到 <span class="math">2y″(0)+1/4=0</span>，故 <span class="math">y″(0)=−1/8</span>。' }
    ],
    analysis: '只求指定点的二阶导数时，可以保留关于 y、y′、y″ 的方程，最后统一点值代入，避免整理繁琐的一般表达式。关键是把 e^y·y′ 看作乘积，再求导会同时产生平方项与二阶项。',
    pitfalls: ['第二次求导时漏掉 e^y(y′)²，只保留 e^y y″。', '没有先求 y′(0)，导致最后无法代入。', '把 (y′)² 在 (0,0) 处的值误算为 −1/4，平方后应为 1/4。']
  },
  {
    id: 'ORG-DER-005', course: 'calculus', chapter: 'derivative', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 3, time: 7,
    title: '对数参数方程的一阶与二阶导数', source: '高数上册原创专项', tags: ['参数方程', '一阶导数', '二阶导数'],
    stem: '设 <span class="math">x=ln(1+t²)，y=t−arctan t</span>（<span class="math">t&gt;0</span>），求 <span class="math">dy/dx</span> 与 <span class="math">d²y/dx²</span>。',
    answer: '<span class="math">dy/dx=t/2</span>，<span class="math">d²y/dx²=(1+t²)/(4t)</span>。',
    steps: [
      { title: '分别对参数 t 求导', content: '<span class="math">dx/dt=2t/(1+t²)</span>，<span class="math">dy/dt=1−1/(1+t²)=t²/(1+t²)</span>。因 <span class="math">t&gt;0</span>，有 <span class="math">dx/dt≠0</span>。' },
      { title: '相除得到一阶导数', content: '<span class="math">dy/dx=(dy/dt)/(dx/dt)=[t²/(1+t²)]/[2t/(1+t²)]=t/2</span>。' },
      { title: '对一阶导数关于 x 再求导', content: '<span class="math">d²y/dx²=[d(t/2)/dt]/(dx/dt)=(1/2)/[2t/(1+t²)]=(1+t²)/(4t)</span>。' }
    ],
    analysis: '参数方程的一阶导数由两个参数导数相除得到；二阶导数则要把一阶导数作为 t 的函数再求导，并再次除以 dx/dt。先化简 dy/dx=t/2，能显著降低二阶计算量。',
    pitfalls: ['把 d²y/dx² 误算为 (d²y/dt²)/(d²x/dt²)。', '求出 d(t/2)/dt=1/2 后直接把它当作二阶导数，忘记除以 dx/dt。', '把 arctan t 的导数误写为 1/(1+t)，正确结果为 1/(1+t²)。']
  },
  {
    id: 'ORG-DER-006', course: 'calculus', chapter: 'derivative', kind: 'sync', paper: ['midterm'], type: '解答题', difficulty: 4, time: 8,
    title: '分段函数可导时双参数的确定', source: '高数上册原创专项', tags: ['分段函数', '可导性', '导数定义', '参数确定'],
    stem: '设 <span class="math">f(x)=(e<sup>3x</sup>−1)/x，x&lt;0</span><br><span class="math">f(x)=ax+b，x≥0</span>。求常数 <span class="math">a,b</span>，使 <span class="math">f</span> 在 <span class="math">x=0</span> 处可导。',
    answer: '<span class="math">a=9/2，b=3</span>。',
    steps: [
      { title: '先由可导必连续确定 b', content: '<span class="math">lim<sub>x→0−</sub>(e<sup>3x</sup>−1)/x=3</span>，右侧在 0 处的极限及函数值均为 <span class="math">f(0)=b</span>。因此连续要求 <span class="math">b=3</span>。' },
      { title: '按定义计算左导数', content: '取 <span class="math">f(0)=3</span>，则 <span class="math">f′−(0)=lim<sub>h→0−</sub>{[(e<sup>3h</sup>−1)/h]−3}/h=lim<sub>h→0−</sub>(e<sup>3h</sup>−1−3h)/h²</span>。由 <span class="math">e<sup>3h</sup>=1+3h+9h²/2+o(h²)</span>，得 <span class="math">f′−(0)=9/2</span>。' },
      { title: '令左右导数相等确定 a', content: '右侧为一次函数，所以 <span class="math">f′+(0)=a</span>。可导要求左右导数相等，故 <span class="math">a=9/2</span>，并结合第一步得到 <span class="math">b=3</span>。' }
    ],
    analysis: '可导包含连续与左右导数相等两层条件，先用连续性确定 b，才能在左导数差商中使用正确的 f(0)。左支在 0 处原本没有定义，因此必须回到导数定义，而不能直接把 x=0 代入左支的普通求导公式。',
    pitfalls: ['只利用连续性得到 b=3，漏掉左右导数相等这一条件。', '计算左导数时把 f(0) 当成 0，正确函数值应为 b=3。', '把 <span class="math">e<sup>3h</sup>−1−3h</span> 的主部误写为 <span class="math">3h²</span>，正确主部为 <span class="math">9h²/2</span>。']
  },
  {
    id: 'ORG-DER-007', course: 'calculus', chapter: 'derivative', kind: 'sync', paper: [], type: '计算题', difficulty: 2, time: 5,
    title: '振荡因子函数的导数定义', source: '高数上册原创专项', tags: ['导数定义', '夹逼准则', '有界振荡'],
    stem: '设 <span class="math">f(x)=x²sin(1/x)，x≠0</span>，且 <span class="math">f(0)=0</span>。求 <span class="math">f′(0)</span>。',
    answer: '<span class="math">f′(0)=0</span>。',
    steps: [
      { title: '写出 x=0 处的差商', content: '对 <span class="math">h≠0</span>，有 <span class="math">[f(h)−f(0)]/h=[h²sin(1/h)]/h=h sin(1/h)</span>。' },
      { title: '用有界性夹逼求极限', content: '因为 <span class="math">|sin(1/h)|≤1</span>，所以 <span class="math">0≤|h sin(1/h)|≤|h|→0</span>。故差商极限为 0，即 <span class="math">f′(0)=0</span>。' }
    ],
    analysis: '分段点处的导数应由定义判断。虽然 sin(1/x) 在 0 附近剧烈振荡，但它始终有界，外面的因子 x² 足以使差商趋于 0；关键是估计整个差商，而不是单独讨论振荡因子是否有极限。',
    pitfalls: ['因为 sin(1/x) 的极限不存在，就直接断言 f 在 0 处不可导。', '差商化简时少除以 h，误写成 h²sin(1/h)。', '把 x≠0 时的普通导数公式直接代入 x=0，而没有使用导数定义。']
  },
  {
    id: 'ORG-DER-008', course: 'calculus', chapter: 'derivative', kind: 'sync', paper: [], type: '填空题', difficulty: 1, time: 3,
    title: '乘积函数在指定点的微分', source: '高数上册原创专项', tags: ['微分', '乘积法则', '反正切'],
    stem: '设 <span class="math">y=x arctan x</span>，求函数在 <span class="math">x=1</span> 处的微分 <span class="math">dy</span>。',
    answer: '<span class="math">dy=(π/4+1/2)dx</span>。',
    steps: [
      { title: '用乘积法则求导数', content: '<span class="math">y′=arctan x+x/(1+x²)</span>，所以 <span class="math">y′(1)=arctan 1+1/2=π/4+1/2</span>。' },
      { title: '由微分定义写出答案', content: '微分满足 <span class="math">dy=y′dx</span>，故在 <span class="math">x=1</span> 处 <span class="math">dy=(π/4+1/2)dx</span>。' }
    ],
    analysis: '题目求的是微分而不是单纯的导数值。先用乘积法则得到指定点的导数，再乘自变量微分 dx，即可区分两个概念并保持答案形式完整。',
    pitfalls: ['最终只写 π/4+1/2，漏掉微分答案中的 dx。', '把 arctan 1 误写为 π/2，正确值为 π/4。', '对 x arctan x 求导时漏掉第一项 arctan x。']
  },
  {
    id: 'ORG-DER-009', course: 'calculus', chapter: 'derivative', kind: 'sync', paper: [], type: '计算题', difficulty: 2, time: 4,
    title: '指数函数反函数的指定点导数', source: '高数上册原创专项', tags: ['反函数求导', '倒数关系', '对应点'],
    stem: '函数 <span class="math">y=x+e<sup>x</sup></span> 的反函数记为 <span class="math">x=φ(y)</span>，求 <span class="math">φ′(1)</span>。',
    answer: '<span class="math">φ′(1)=1/2</span>。',
    steps: [
      { title: '找出 y=1 对应的原函数自变量', content: '当 <span class="math">x=0</span> 时，<span class="math">y=0+e⁰=1</span>。又 <span class="math">dy/dx=1+e<sup>x</sup>&gt;0</span>，原函数严格递增，故该对应点唯一。' },
      { title: '使用反函数导数的倒数关系', content: '在对应点处有 <span class="math">φ′(y)=1/(dy/dx)</span>。因此 <span class="math">φ′(1)=1/[1+e⁰]=1/2</span>。' }
    ],
    analysis: '无需也不易求出反函数的显式表达式。反函数求导的核心是先确定 y=1 对应 x=0，再在同一条曲线的对应点上取导数倒数，而不是把 y=1 错当成原函数的 x=1。',
    pitfalls: ['把 x=1 代入 1+e^x，误答 1/(1+e)。', '误将反函数导数写成原函数导数本身，得到 2。', '试图先求 x+e^x 的显式反函数，使简单问题复杂化。']
  },
  {
    id: 'ORG-DER-010', course: 'calculus', chapter: 'derivative', kind: 'sync', paper: [], type: '计算题', difficulty: 2, time: 4,
    title: '指数三角复合函数的二阶导数', source: '高数上册原创专项', tags: ['复合函数', '二阶导数', '乘积法则'],
    stem: '设 <span class="math">y=e<sup>sin x</sup></span>，求 <span class="math">y″</span>。',
    answer: '<span class="math">y″=e<sup>sin x</sup>(cos²x−sin x)</span>。',
    steps: [
      { title: '第一次使用链式法则', content: '外层指数函数求导不变，内层 <span class="math">sin x</span> 的导数为 <span class="math">cos x</span>，所以 <span class="math">y′=e<sup>sin x</sup>cos x</span>。' },
      { title: '对乘积再次求导', content: '<span class="math">y″=(e<sup>sin x</sup>)′cos x+e<sup>sin x</sup>(cos x)′=e<sup>sin x</sup>cos²x−e<sup>sin x</sup>sin x=e<sup>sin x</sup>(cos²x−sin x)</span>。' }
    ],
    analysis: '一阶导数同时含指数复合函数与 cos x，第二次求导必须结合乘积法则和链式法则。先保留乘积结构再逐项求导，可以避免只重复第一次链式法则而漏项。',
    pitfalls: ['把二阶导数误写为 <span class="math">e<sup>sin x</sup>cos²x</span>，漏掉 <span class="math">cos x</span> 求导产生的 <span class="math">−e<sup>sin x</sup>sin x</span>。', '把 <span class="math">cos x</span> 的导数写成正的 <span class="math">sin x</span>，导致第二项符号错误。', '第二次求导时把 <span class="math">e<sup>sin x</sup></span> 当常数，漏掉 <span class="math">e<sup>sin x</sup>cos²x</span>。']
  },
{
    id: 'ORG-APP-001', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['midterm'], type: '解答题', difficulty: 2, time: 10,
    title: '双极小值函数的单调性与最值', source: '高数上册原创专项', tags: ['单调性', '极值', '最值', '导数符号表'],
    stem: '求函数 <span class="math">f(x)=x<sup>4</sup>−4x³+4x²+1</span> 的单调区间与极值，并判断它是否有最大值和最小值。',
    answer: '函数在 <span class="math">(−∞,0)</span>、<span class="math">(1,2)</span> 上递减，在 <span class="math">(0,1)</span>、<span class="math">(2,+∞)</span> 上递增；极小值 <span class="math">f(0)=f(2)=1</span>，极大值 <span class="math">f(1)=2</span>。最小值为 1，无最大值。',
    steps: [
      { title: '求临界点', content: '<span class="math">f′(x)=4x³−12x²+8x=4x(x−1)(x−2)</span>，临界点依次为 <span class="math">0,1,2</span>。' },
      { title: '判定导数符号', content: '由三个一次因式的符号可知，<span class="math">f′&lt;0</span> 在 <span class="math">(−∞,0)</span>、<span class="math">(1,2)</span> 上成立，<span class="math">f′&gt;0</span> 在 <span class="math">(0,1)</span>、<span class="math">(2,+∞)</span> 上成立。' },
      { title: '计算极值并判断最值', content: '导数在 <span class="math">x=0</span>、<span class="math">x=2</span> 处均由负变正，在 <span class="math">x=1</span> 处由正变负，且 <span class="math">f(0)=1，f(1)=2，f(2)=1</span>。又 <span class="math">f(x)→+∞（x→±∞）</span>，结合完整符号变化可知 1 为全局最小值，而函数无最大值。' }
    ],
    analysis: '三个临界点把定义域分成四段，必须逐段判断导数符号。由于两端都趋于正无穷，比较所有下降段终点即可确定全局最小值；极大值不一定是最大值。',
    pitfalls: ['把 <span class="math">f′=0</span> 的三个点全部误认作极值点，而不判断符号变化。', '把极大值 2 误写成最大值，忽略 <span class="math">x→±∞</span> 时函数趋于正无穷。', '因式分解时漏掉系数 4 虽不影响零点，但容易导致后续导数值计算混乱。']
  },
  {
    id: 'ORG-APP-002', course: 'calculus', chapter: 'applications', kind: 'sync', paper: [], type: '解答题', difficulty: 2, time: 9,
    title: '含参数三次函数的单调性条件', source: '高数上册原创专项', tags: ['含参数函数', '单调性', '判别式'],
    stem: '求所有实数 <span class="math">a</span>，使函数 <span class="math">f(x)=x³−3ax²+3x+2</span> 在 <span class="math">R</span> 上单调递增。',
    answer: '<span class="math">−1≤a≤1</span>，即 <span class="math">a∈[−1,1]</span>。',
    steps: [
      { title: '把单调性转成导数符号条件', content: '<span class="math">f′(x)=3x²−6ax+3=3(x²−2ax+1)</span>。若二次三项式在 <span class="math">R</span> 上非负，则其判别式应满足 <span class="math">Δ=4(a²−1)≤0</span>，即 <span class="math">|a|≤1</span>。' },
      { title: '验证充分性', content: '当 <span class="math">|a|≤1</span> 时，<span class="math">f′(x)≥0</span>；等号至多在一个点成立，不在任何区间上恒为零，所以 <span class="math">f</span> 在 <span class="math">R</span> 上严格递增。端点情形分别为 <span class="math">f′(x)=3(x∓1)²</span>，同样符合。' },
      { title: '验证必要性', content: '若 <span class="math">|a|&gt;1</span>，则 <span class="math">f′</span> 有两个不同零点，并在两零点之间取负值，函数在该区间上递减。因此范围之外的参数均不符合要求。' }
    ],
    analysis: '开口向上的二次导数要在全实数轴保持非负，判别式条件最直接。这里还分别检查充分性与必要性，并说明端点参数虽出现孤立零导数点，却不破坏严格递增。',
    pitfalls: ['只写 <span class="math">Δ≤0</span>，不说明它与 <span class="math">f′≥0</span> 的关系。', '误删 <span class="math">a=±1</span>，认为导数有零点就不可能单调递增。', '把判别式算成 <span class="math">4a²−4</span> 后解成 <span class="math">a≥1</span> 或 <span class="math">a≤−1</span>，不等号方向出错。']
  },
  {
    id: 'ORG-APP-003', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 1, time: 7,
    title: '根式函数在闭区间上的最值', source: '高数上册原创专项', tags: ['闭区间最值', '根式函数', '端点比较'],
    stem: '求函数 <span class="math">f(x)=x+√(4−x²)</span> 在闭区间 <span class="math">[−2,2]</span> 上的最大值和最小值。',
    answer: '最大值 <span class="math">2√2</span>，在 <span class="math">x=√2</span> 处取得；最小值 <span class="math">−2</span>，在 <span class="math">x=−2</span> 处取得。',
    steps: [
      { title: '求内部驻点', content: '在 <span class="math">(−2,2)</span> 内，<span class="math">f′(x)=1−x/√(4−x²)</span>。令 <span class="math">f′=0</span>，需 <span class="math">x=√(4−x²)</span>，所以 <span class="math">x&gt;0</span> 且 <span class="math">x²=4−x²</span>，得唯一驻点 <span class="math">x=√2</span>。' },
      { title: '判断驻点性质', content: '<span class="math">f′</span> 的符号由 <span class="math">√(4−x²)−x</span> 决定：在 <span class="math">(−2,√2)</span> 上为正，在 <span class="math">(√2,2)</span> 上为负，故 <span class="math">√2</span> 是极大值点。' },
      { title: '比较候选函数值', content: '端点处 <span class="math">f(−2)=−2，f(2)=2</span>，驻点处 <span class="math">f(√2)=2√2</span>。比较即得最大值 <span class="math">2√2</span>、最小值 <span class="math">−2</span>。' }
    ],
    analysis: '闭区间最值的标准流程是内部驻点与端点一起比较。根式方程两边平方会扩大解集，因此保留平方前的符号条件能避免伪根。',
    pitfalls: ['解根式方程时把 <span class="math">−√2</span> 也当作驻点，忽略原方程要求右边非负。', '只计算驻点函数值，漏掉端点 <span class="math">−2</span>，从而找不到最小值。', '在端点处导数公式无意义，就误以为端点不能参与最值比较。']
  },
  {
    id: 'ORG-APP-004', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['midterm'], type: '证明题', difficulty: 2, time: 8,
    title: '连续使用 Rolle 定理证明二阶导数有零点', source: '高数上册原创专项', tags: ['Rolle定理', '二阶导数', '零点存在性'],
    stem: '设 <span class="math">f</span> 在 <span class="math">[0,2]</span> 上连续，在 <span class="math">(0,2)</span> 内二阶可导，且 <span class="math">f(0)=f(1)=f(2)=0</span>。证明：至少存在一点 <span class="math">ξ∈(0,2)</span>，使 <span class="math">f″(ξ)=0</span>。',
    answer: '分别在 <span class="math">[0,1]</span>、<span class="math">[1,2]</span> 上对 <span class="math">f</span> 用 Rolle 定理，再在所得两个一阶导数零点之间对 <span class="math">f′</span> 用一次 Rolle 定理，即可得证。',
    steps: [
      { title: '第一次使用 Rolle 定理', content: '由 <span class="math">f(0)=f(1)</span>，存在 <span class="math">c₁∈(0,1)</span> 使 <span class="math">f′(c₁)=0</span>；由 <span class="math">f(1)=f(2)</span>，存在 <span class="math">c₂∈(1,2)</span> 使 <span class="math">f′(c₂)=0</span>。' },
      { title: '确认对导函数可用定理', content: '因为 <span class="math">f</span> 在 <span class="math">(0,2)</span> 内二阶可导，所以 <span class="math">f′</span> 在 <span class="math">[c₁,c₂]</span> 上连续、在 <span class="math">(c₁,c₂)</span> 内可导，并且 <span class="math">f′(c₁)=f′(c₂)=0</span>。' },
      { title: '第二次使用 Rolle 定理', content: '对 <span class="math">f′</span> 在 <span class="math">[c₁,c₂]</span> 上使用 Rolle 定理，存在 <span class="math">ξ∈(c₁,c₂)⊂(0,2)</span>，使 <span class="math">f″(ξ)=0</span>，结论成立。' }
    ],
    analysis: '三个等高的函数值提供两个一阶导数零点，两个一阶导数零点又能产生一个二阶导数零点。关键是第二次把 Rolle 定理作用于 <span class="math">f′</span>，而不是仍作用于 <span class="math">f</span>。',
    pitfalls: ['只对 <span class="math">[0,2]</span> 用一次 Rolle 定理，只能得到 <span class="math">f′</span> 的零点。', '没有说明 <span class="math">c₁&lt;c₂</span>，导致第二次使用定理的区间不清楚。', '忽略二阶可导所保证的 <span class="math">f′</span> 连续、可导条件。']
  },
  {
    id: 'ORG-APP-005', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['final'], type: '证明题', difficulty: 2, time: 8,
    title: '用 Lagrange 中值定理夹估计对数差', source: '高数上册原创专项', tags: ['Lagrange中值定理', '对数不等式', '双边估计'],
    stem: '设 <span class="math">0&lt;a&lt;b</span>，证明：<span class="math">(b−a)/b&lt;ln(b/a)&lt;(b−a)/a</span>。',
    answer: '对 <span class="math">ln x</span> 在 <span class="math">[a,b]</span> 上使用 Lagrange 中值定理，利用中值点 <span class="math">ξ∈(a,b)</span> 所满足的 <span class="math">1/b&lt;1/ξ&lt;1/a</span>，即可得到双边严格不等式。',
    steps: [
      { title: '写出中值定理等式', content: '函数 <span class="math">ln x</span> 在 <span class="math">[a,b]</span> 上连续、在 <span class="math">(a,b)</span> 内可导，故存在 <span class="math">ξ∈(a,b)</span>，使 <span class="math">ln b−ln a=(b−a)/ξ</span>。' },
      { title: '利用中值点的位置缩放', content: '由 <span class="math">a&lt;ξ&lt;b</span> 得 <span class="math">1/b&lt;1/ξ&lt;1/a</span>。因 <span class="math">b−a&gt;0</span>，同乘后不等号方向不变，得到 <span class="math">(b−a)/b&lt;(b−a)/ξ&lt;(b−a)/a</span>。' },
      { title: '整理对数差', content: '利用 <span class="math">ln b−ln a=ln(b/a)</span>，代入中间项即得所证不等式，且两侧均为严格不等号。' }
    ],
    analysis: '对数差恰好对应割线斜率，而导数 <span class="math">1/x</span> 单调递减，中值点的位置自然转化为双边夹估计。相比构造函数分别证明两侧，这里一次中值定理即可完成。',
    pitfalls: ['把 <span class="math">ln b−ln a</span> 错写成 <span class="math">ln(b−a)</span>。', '由 <span class="math">a&lt;ξ&lt;b</span> 取倒数时不等号方向没有反转。', '只写 <span class="math">ξ</span> 存在而未利用 <span class="math">ξ∈(a,b)</span>，无法完成估计。']
  },
  {
    id: 'ORG-APP-006', course: 'calculus', chapter: 'applications', kind: 'sync', paper: [], type: '计算题', difficulty: 1, time: 5,
    title: '求 Lagrange 中值定理中的中值点', source: '高数上册原创专项', tags: ['Lagrange中值定理', '中值点', '割线斜率'],
    stem: '函数 <span class="math">f(x)=√x</span> 在区间 <span class="math">[1,4]</span> 上满足 Lagrange 中值定理。求所有满足结论的中值点 <span class="math">ξ</span>。',
    answer: '唯一中值点为 <span class="math">ξ=9/4</span>。',
    steps: [
      { title: '计算割线斜率', content: '<span class="math">[f(4)−f(1)]/(4−1)=(2−1)/3=1/3</span>。中值定理要求 <span class="math">f′(ξ)=1/3</span>。' },
      { title: '解中值点方程', content: '因 <span class="math">f′(x)=1/(2√x)</span>，故 <span class="math">1/(2√ξ)=1/3</span>，从而 <span class="math">√ξ=3/2</span>，所以 <span class="math">ξ=9/4</span>。' },
      { title: '核对位置与唯一性', content: '<span class="math">9/4∈(1,4)</span>；又 <span class="math">f′(x)</span> 在 <span class="math">(1,4)</span> 上严格递减，所以该中值点唯一。' }
    ],
    analysis: '求具体中值点不能停在定理的“存在性”，要把割线斜率与切线斜率列成方程。最后代回区间检验，并借助导数单调性回答“所有”。',
    pitfalls: ['把割线斜率分母误写成 4 或 1，而不是 <span class="math">4−1</span>。', '由 <span class="math">√ξ=3/2</span> 忘记平方，误答 <span class="math">ξ=3/2</span>。', '求出一个点后不检验它是否位于开区间 <span class="math">(1,4)</span>。']
  },
  {
    id: 'ORG-APP-007', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['midterm'], type: '解答题', difficulty: 1, time: 7,
    title: '四次曲线的凹凸区间与拐点', source: '高数上册原创专项', tags: ['二阶导数', '凹凸性', '拐点'],
    stem: '求曲线 <span class="math">y=x<sup>4</sup>−2x³</span> 的凹凸区间和拐点。这里二阶导数大于零称为凹（下凸），小于零称为凸（上凸）。',
    answer: '凹（下凸）区间为 <span class="math">(−∞,0)</span>、<span class="math">(1,+∞)</span>，凸（上凸）区间为 <span class="math">(0,1)</span>；拐点为 <span class="math">(0,0)</span> 和 <span class="math">(1,−1)</span>。',
    steps: [
      { title: '计算二阶导数', content: '<span class="math">y′=4x³−6x²</span>，所以 <span class="math">y″=12x²−12x=12x(x−1)</span>。二阶导数的可能变号点为 <span class="math">0,1</span>。' },
      { title: '判断凹凸性', content: '当 <span class="math">x&lt;0</span> 或 <span class="math">x&gt;1</span> 时 <span class="math">y″&gt;0</span>，曲线下凸；当 <span class="math">0&lt;x&lt;1</span> 时 <span class="math">y″&lt;0</span>，曲线上凸。' },
      { title: '确认并计算拐点', content: '<span class="math">y″</span> 在 <span class="math">x=0</span> 与 <span class="math">x=1</span> 两侧都变号，且函数在两点连续，故均为拐点。代入 <span class="math">y(0)=0，y(1)=−1</span>，得到两个拐点坐标。' }
    ],
    analysis: '凹凸性由二阶导数符号控制，拐点则要求曲线在该点连续且两侧凹凸性改变。本题两个二阶导数零点都变号，不能只凭求零点就省略验证。',
    pitfalls: ['把 <span class="math">y″=0</span> 直接当作拐点的充分条件。', '拐点只写横坐标，漏写对应的纵坐标。', '因式分解后把 <span class="math">(0,1)</span> 上的符号判反，导致凹凸区间互换。']
  },
  {
    id: 'ORG-APP-008', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 2, time: 8,
    title: '由指定拐点反定三次曲线参数', source: '高数上册原创专项', tags: ['拐点', '参数确定', '二阶导数变号'],
    stem: '已知点 <span class="math">(1,2)</span> 是曲线 <span class="math">y=x³+ax²+bx+1</span> 的拐点，求常数 <span class="math">a,b</span>。',
    answer: '<span class="math">a=−3，b=3</span>。',
    steps: [
      { title: '使用点在曲线上这一条件', content: '代入 <span class="math">x=1，y=2</span>，得 <span class="math">2=1+a+b+1</span>，所以 <span class="math">a+b=0</span>。' },
      { title: '使用拐点的必要条件', content: '<span class="math">y″=6x+2a</span>。在可二阶导的曲线中，拐点处必有 <span class="math">y″(1)=0</span>，故 <span class="math">6+2a=0</span>，得到 <span class="math">a=−3</span>，继而 <span class="math">b=3</span>。' },
      { title: '验证确实为拐点', content: '此时 <span class="math">y=x³−3x²+3x+1=(x−1)³+2</span>，且 <span class="math">y″=6(x−1)</span> 在 <span class="math">x=1</span> 两侧变号，曲线在该点连续，所以 <span class="math">(1,2)</span> 确为拐点。' }
    ],
    analysis: '“给定点是拐点”同时包含点在曲线上与二阶导数变号两层信息。前两步求出唯一候选参数，第三步验证充分性，避免把必要条件误当充分条件。',
    pitfalls: ['只使用 <span class="math">y″(1)=0</span>，忘记代入点坐标，导致少一个方程。', '求出参数后不验证二阶导数变号。', '计算 <span class="math">f(1)</span> 时漏加常数项 1，得到错误的参数关系。']
  },
  {
    id: 'ORG-APP-009', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 2, time: 10,
    title: '根式曲线在两个无穷方向的斜渐近线', source: '高数上册原创专项', tags: ['斜渐近线', '无穷远极限', '有理化'],
    stem: '求曲线 <span class="math">y=√(x²+4x)</span> 的所有渐近线。',
    answer: '共有两条斜渐近线：<span class="math">x→+∞</span> 时为 <span class="math">y=x+2</span>，<span class="math">x→−∞</span> 时为 <span class="math">y=−x−2</span>；无水平或垂直渐近线。',
    steps: [
      { title: '确定定义域与无穷方向', content: '由 <span class="math">x²+4x=x(x+4)≥0</span>，定义域为 <span class="math">(−∞,−4]∪[0,+∞)</span>。函数在有限端点 <span class="math">−4,0</span> 处均趋于 0，且没有其他有限间断点，故无垂直渐近线；当 <span class="math">x→±∞</span> 时 <span class="math">y→+∞</span>，故无水平渐近线。' },
      { title: '处理正无穷方向', content: '猜测斜渐近线为 <span class="math">y=x+2</span>，并有 <span class="math">√(x²+4x)−(x+2)=−4/[√(x²+4x)+x+2]→0（x→+∞）</span>，所以该猜测成立。' },
      { title: '处理负无穷方向', content: '在负无穷方向取候选直线 <span class="math">y=−x−2</span>。有理化得 <span class="math">√(x²+4x)−(−x−2)=√(x²+4x)+x+2=−4/[√(x²+4x)−x−2]→0（x→−∞）</span>，故第二条斜渐近线为 <span class="math">y=−x−2</span>。' }
    ],
    analysis: '根式含二次项时，两个无穷方向的线性主项与 <span class="math">√x²=|x|</span> 有关，不能默认都等于 <span class="math">x</span>。用函数与候选直线之差的极限定义验证，比只背斜率公式更稳妥。',
    pitfalls: ['把 <span class="math">√x²</span> 在负无穷方向也写成 <span class="math">x</span>，从而两条渐近线写成同一条。', '只验证斜率 <span class="math">k</span>，不验证截距对应的差值极限。', '漏看定义域的两个分支，只讨论 <span class="math">x→+∞</span>。']
  },
  {
    id: 'ORG-APP-010', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 2, time: 8,
    title: '两个 Maclaurin 展开式相乘', source: '高数上册原创专项', tags: ['Taylor公式', 'Maclaurin展开', 'Peano余项'],
    stem: '写出函数 <span class="math">f(x)=eˣcos x</span> 在 <span class="math">x=0</span> 处带 Peano 余项的四阶 Maclaurin 公式。',
    answer: '<span class="math">eˣcos x=1+x−x³/3−x<sup>4</sup>/6+o(x<sup>4</sup>)（x→0）</span>。',
    steps: [
      { title: '分别展开到四阶', content: '<span class="math">eˣ=1+x+x²/2+x³/6+x<sup>4</sup>/24+o(x<sup>4</sup>)</span>，<span class="math">cos x=1−x²/2+x<sup>4</sup>/24+o(x<sup>4</sup>)</span>。' },
      { title: '相乘并保留不超过四阶的项', content: '常数项和一次项分别为 <span class="math">1，x</span>；二次项为 <span class="math">x²/2−x²/2=0</span>；三次项为 <span class="math">x³/6−x³/2=−x³/3</span>。' },
      { title: '合并四次项并写余项', content: '四次项为 <span class="math">x<sup>4</sup>/24−x<sup>4</sup>/4+x<sup>4</sup>/24=−x<sup>4</sup>/6</span>。所有高于四阶的乘积项均并入 <span class="math">o(x<sup>4</sup>)</span>，整理即得答案。' }
    ],
    analysis: '乘积展开时，两个因子都要先展开到目标阶数，因为低阶项相乘可能产生四阶项。逐项按总次数归类，比直接求四阶导数更简洁，也能清楚看到二阶项抵消。',
    pitfalls: ['把 <span class="math">cos x</span> 只展开到二阶，漏掉它对乘积四次项的贡献。', '三次项只写 <span class="math">x³/6</span>，漏掉 <span class="math">x·(−x²/2)</span>。', '把 Peano 余项误写成 <span class="math">O(x<sup>4</sup>)</span>，改变余项阶数含义。']
  },
  {
    id: 'ORG-APP-011', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['final'], type: '计算题', difficulty: 2, time: 7,
    title: 'Taylor 展开处理双抵消型极限', source: '高数上册原创专项', tags: ['Taylor公式', '函数极限', '主部'],
    stem: '求极限 <span class="math">lim<sub>x→0</sub>[ln(1+x)−x+x²/2]/[x(eˣ−1−x)]</span>。',
    answer: '<span class="math">2/3</span>。',
    steps: [
      { title: '展开分子的第一个非零项', content: '由 <span class="math">ln(1+x)=x−x²/2+x³/3+o(x³)</span>，得 <span class="math">ln(1+x)−x+x²/2=x³/3+o(x³)</span>。' },
      { title: '展开分母并保留主部', content: '由 <span class="math">eˣ=1+x+x²/2+x³/6+o(x³)</span>，得 <span class="math">eˣ−1−x=x²/2+O(x³)</span>，所以分母 <span class="math">x(eˣ−1−x)=x³/2+O(x<sup>4</sup>)</span>。' },
      { title: '提取同阶因子求极限', content: '原式化为 <span class="math">lim<sub>x→0</sub>(x³/3+o(x³))/(x³/2+O(x<sup>4</sup>))=lim<sub>x→0</sub>(1/3+o(1))/(1/2+O(x))=2/3</span>。' }
    ],
    analysis: '分子特意写成使一次、二次项抵消的形式，必须展开到三阶；分母先提出 <span class="math">x</span> 后也只需求出首个非零主部。抓住同阶主部即可避免多次洛必达带来的繁琐。',
    pitfalls: ['分子只展开到二阶，得到分子为 <span class="math">o(x²)</span>，无法确定三阶主部。', '把分母 <span class="math">eˣ−1</span> 整体等价成 <span class="math">x</span>，使 <span class="math">eˣ−1−x</span> 错写成 0。', '约去 <span class="math">x³</span> 后把 <span class="math">(1/3)/(1/2)</span> 误算为 <span class="math">3/2</span>。']
  },
  {
    id: 'ORG-APP-012', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['final'], type: '计算题', difficulty: 3, time: 10,
    title: 'Taylor 近似值与 Lagrange 余项估计', source: '高数上册原创专项', tags: ['Taylor公式', '近似计算', 'Lagrange余项', '误差估计'],
    stem: '利用 <span class="math">eˣ</span> 的三阶 Maclaurin 多项式计算 <span class="math">e<sup>0.1</sup></span> 的近似值，并用 Lagrange 余项给出误差上界。',
    answer: '近似值为 <span class="math">P₃(0.1)=6631/6000≈1.105166667</span>；误差 <span class="math">R₃=e<sup>ξ</sup>/240000</span>（某 <span class="math">0&lt;ξ&lt;0.1</span>），故 <span class="math">0&lt;R₃&lt;e<sup>0.1</sup>/240000</span>。',
    steps: [
      { title: '写出三阶多项式并代入', content: '<span class="math">P₃(x)=1+x+x²/2!+x³/3!</span>，所以 <span class="math">P₃(0.1)=1+0.1+0.01/2+0.001/6=6631/6000≈1.105166667</span>。' },
      { title: '写出 Lagrange 余项', content: '四阶导数为 <span class="math">eˣ</span>，故存在 <span class="math">ξ∈(0,0.1)</span>，使 <span class="math">R₃=e<sup>0.1</sup>−P₃(0.1)=e<sup>ξ</sup>(0.1)<sup>4</sup>/4!</span>。' },
      { title: '放大得到误差上界', content: '因为 <span class="math">e<sup>ξ</sup>&lt;e<sup>0.1</sup></span>，且 <span class="math">(0.1)<sup>4</sup>/4!=1/240000</span>，所以 <span class="math">0&lt;R₃&lt;e<sup>0.1</sup>/240000</span>。这也说明近似值小于真值。' }
    ],
    analysis: '近似多项式与误差估计要分清：三阶多项式的余项由四阶导数控制。由于此处增量为正且指数函数递增，可直接对中值点处的 <span class="math">e<sup>ξ</sup></span> 作严格上界估计。',
    pitfalls: ['把“三阶多项式”误写成只含到二次项，或用三阶导数估计余项。', '把 <span class="math">0.1³/6</span> 算错，导致近似值的小数位不准确。', '将 <span class="math">(0.1)<sup>4</sup>/24</span> 误算为 <span class="math">1/2400</span>，实际是 <span class="math">1/240000</span>。']
  },
  {
    id: 'ORG-APP-013', course: 'calculus', chapter: 'applications', kind: 'sync', paper: [], type: '证明题', difficulty: 2, time: 8,
    title: '逐次求导证明指数不等式', source: '高数上册原创专项', tags: ['函数不等式', '单调性', '辅助函数'],
    stem: '证明：对任意 <span class="math">x≥0</span>，有 <span class="math">eˣ≥1+x+x²/2</span>，并确定等号成立条件。',
    answer: '不等式对一切 <span class="math">x≥0</span> 成立，等号当且仅当 <span class="math">x=0</span>。',
    steps: [
      { title: '构造辅助函数并记录初值', content: '令 <span class="math">F(x)=eˣ−1−x−x²/2</span>，则 <span class="math">F(0)=0</span>，且 <span class="math">F′(x)=eˣ−1−x</span>，所以 <span class="math">F′(0)=0</span>。' },
      { title: '由二阶导数推出一阶导数为正', content: '<span class="math">F″(x)=eˣ−1</span>。当 <span class="math">x&gt;0</span> 时 <span class="math">F″(x)&gt;0</span>，故 <span class="math">F′</span> 在 <span class="math">[0,+∞)</span> 上严格递增；结合 <span class="math">F′(0)=0</span>，得 <span class="math">F′(x)&gt;0（x&gt;0）</span>。' },
      { title: '再回到原函数并判断等号', content: '由 <span class="math">F′&gt;0（x&gt;0）</span>，<span class="math">F</span> 在 <span class="math">[0,+∞)</span> 上严格递增，所以 <span class="math">F(x)&gt;F(0)=0（x&gt;0）</span>。因此原不等式成立，且只在 <span class="math">x=0</span> 取等号。' }
    ],
    analysis: '辅助函数及其一阶导数在 0 处都为零，继续求一次导数后符号立即可见，于是采用“二阶导数控制一阶导数，再控制原函数”的链式论证。它给出全局结论，不依赖只适用于近零范围的等价无穷小。',
    pitfalls: ['只由 <span class="math">F″≥0</span> 就直接断言 <span class="math">F≥0</span>，缺少经过 <span class="math">F′</span> 的中间推理。', '漏用 <span class="math">F′(0)=0</span> 或 <span class="math">F(0)=0</span>，无法确定单调函数的位置。', '把结论误写成对一切实数 <span class="math">x</span> 成立，忽略题设 <span class="math">x≥0</span>。']
  },
  {
    id: 'ORG-APP-014', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['final'], type: '证明题', difficulty: 3, time: 11,
    title: '正弦函数的全局双边不等式', source: '高数上册原创专项', tags: ['函数不等式', '逐次求导', '严格单调性'],
    stem: '证明：对任意 <span class="math">x&gt;0</span>，有 <span class="math">x−x³/6&lt;sin x&lt;x</span>。',
    answer: '先由 <span class="math">x−sin x</span> 的单调性证明右侧，再把该结论作为辅助函数的二阶导数符号，逐次积分思想（通过单调性）推出左侧；两个不等式对一切 <span class="math">x&gt;0</span> 均为严格不等式。',
    steps: [
      { title: '证明右侧严格不等式', content: '令 <span class="math">g(x)=x−sin x</span>，则 <span class="math">g(0)=0，g′(x)=1−cos x≥0</span>，且 <span class="math">g′</span> 的零点仅为孤立点，不在任何区间恒为零，所以 <span class="math">g</span> 在 <span class="math">[0,+∞)</span> 上严格递增，故 <span class="math">g(x)&gt;0</span>，即 <span class="math">sin x&lt;x（x&gt;0）</span>。' },
      { title: '建立左侧辅助函数的二阶导数符号', content: '令 <span class="math">F(x)=sin x−x+x³/6</span>，则 <span class="math">F(0)=0</span>，<span class="math">F′(x)=cos x−1+x²/2</span>，<span class="math">F′(0)=0</span>，并且 <span class="math">F″(x)=x−sin x=g(x)&gt;0（x&gt;0）</span>。' },
      { title: '逐次推出严格不等式', content: '由 <span class="math">F″&gt;0（x&gt;0）</span> 和 <span class="math">F′(0)=0</span>，得 <span class="math">F′(x)&gt;0（x&gt;0）</span>；再由 <span class="math">F(0)=0</span>，得 <span class="math">F(x)&gt;0</span>，即 <span class="math">x−x³/6&lt;sin x</span>。结合第一步即得完整结论。' }
    ],
    analysis: '右侧不等式正是左侧辅助函数的二阶导数符号，因此先证简单的一侧，再利用两个零初值逐层回推，逻辑最短。这里不能只凭 Taylor 展开就宣称对所有正数成立，因为截断展开本身不自动提供全局误差方向。',
    pitfalls: ['只证明 <span class="math">0&lt;x&lt;π/2</span> 内的情形，却声称已覆盖所有 <span class="math">x&gt;0</span>。', '由 <span class="math">g′≥0</span> 只推出非严格不等式，未说明导数零点孤立便直接写严格递增。', '把 <span class="math">F″</span> 错算为 <span class="math">sin x−x</span>，使后续符号全部反向。']
  },
  {
    id: 'ORG-APP-015', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 3, time: 12,
    title: '含参数三次方程的实根个数分类', source: '高数上册原创专项', tags: ['方程根的个数', '极值', '零点定理', '参数讨论'],
    stem: '讨论方程 <span class="math">x³−3x+a=0</span> 的不同实根个数与实数参数 <span class="math">a</span> 的关系。',
    answer: '当 <span class="math">|a|&lt;2</span> 时有 3 个不同实根；当 <span class="math">|a|=2</span> 时有 2 个不同实根；当 <span class="math">|a|&gt;2</span> 时有 1 个实根。',
    steps: [
      { title: '确定函数形态与极值', content: '设 <span class="math">F(x)=x³−3x+a</span>，则 <span class="math">F′=3(x−1)(x+1)</span>。函数在 <span class="math">(−∞,−1)</span>、<span class="math">(1,+∞)</span> 上递增，在 <span class="math">(−1,1)</span> 上递减；极大值 <span class="math">F(−1)=a+2</span>，极小值 <span class="math">F(1)=a−2</span>，且 <span class="math">F(−∞)=−∞，F(+∞)=+∞</span>。' },
      { title: '讨论极大值与极小值异号的情形', content: '当 <span class="math">−2&lt;a&lt;2</span> 时，<span class="math">a+2&gt;0，a−2&lt;0</span>。沿三个严格单调区间分别发生一次符号变化，由零点定理和严格单调性，各恰有一个根，共 3 个不同实根。' },
      { title: '讨论同号与零值情形', content: '当 <span class="math">a&gt;2</span> 时两个极值均为正，仅在 <span class="math">(−∞,−1)</span> 有 1 根；当 <span class="math">a&lt;−2</span> 时两个极值均为负，仅在 <span class="math">(1,+∞)</span> 有 1 根。当 <span class="math">a=2</span> 时 <span class="math">F=(x−1)²(x+2)</span>，当 <span class="math">a=−2</span> 时 <span class="math">F=(x+1)²(x−2)</span>，均有 2 个不同实根。' }
    ],
    analysis: '把参数放在常数项中，只会使曲线上下平移，因此两个极值随参数平移而单调性结构不变。实根个数由两极值相对 x 轴的位置决定；端界参数出现二重根，需单独区分“根的重数”和“不同实根个数”。',
    pitfalls: ['把 <span class="math">F(−1)</span> 与 <span class="math">F(1)</span> 的极大、极小身份写反。', '只给三个实根条件 <span class="math">(a+2)(a−2)&lt;0</span>，漏掉单根和二重根的分类。', '在 <span class="math">|a|=2</span> 时按重数答 3 个不同实根，实际上只有 2 个不同实根。']
  },
  {
    id: 'ORG-APP-016', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['midterm'], type: '证明题', difficulty: 1, time: 6,
    title: '超越方程根的存在唯一性与定位', source: '高数上册原创专项', tags: ['零点定理', '严格单调性', '方程根'],
    stem: '证明方程 <span class="math">ln x+x=2</span> 在 <span class="math">(0,+∞)</span> 内恰有一个实根，并指出该根所在的相邻整数区间。',
    answer: '方程恰有一个实根，且该根位于 <span class="math">(1,2)</span>。',
    steps: [
      { title: '用端点函数值证明存在性', content: '令 <span class="math">F(x)=ln x+x−2</span>，它在 <span class="math">(0,+∞)</span> 内连续。因为 <span class="math">F(1)=−1&lt;0</span>，<span class="math">F(2)=ln2&gt;0</span>，由零点定理，至少有一个根位于 <span class="math">(1,2)</span>。' },
      { title: '用导数证明全局唯一性', content: '<span class="math">F′(x)=1/x+1&gt;0</span> 对一切 <span class="math">x&gt;0</span> 成立，所以 <span class="math">F</span> 在 <span class="math">(0,+∞)</span> 上严格递增，整个定义域内至多有一个零点。' },
      { title: '合并结论', content: '存在性排除“无根”，严格单调性排除“多根”，故根唯一；第一步已把它定位在相邻整数 1 与 2 之间。' }
    ],
    analysis: '方程根的存在性与唯一性是两个不同问题：连续函数的符号变化负责存在，严格单调性负责唯一。选择 1 和 2 作测试点，可同时完成根的定位，无需求出不能用初等函数表示的根。',
    pitfalls: ['只写 <span class="math">F(1)F(2)&lt;0</span>，只能证明有根，不能证明唯一。', '只用 <span class="math">F′&gt;0</span> 就断言有根，严格单调本身不提供存在性。', '把定义域误写成全体实数，忽略 <span class="math">ln x</span> 要求 <span class="math">x&gt;0</span>。']
  },
  {
    id: 'ORG-APP-017', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 3, time: 12,
    title: '无盖纸盒的最大容积', source: '高数上册原创专项', tags: ['实际优化', '体积', '定义域', '导数最值'],
    stem: '一块长 18 cm、宽 12 cm 的长方形纸板，四角各剪去一个边长为 <span class="math">x</span> cm 的全等正方形后折成无盖纸盒。求使纸盒容积最大的 <span class="math">x</span>，并求最大容积。',
    answer: '剪去正方形的边长应为 <span class="math">x=5−√7 cm</span>，最大容积为 <span class="math">80+56√7 cm³</span>。',
    steps: [
      { title: '建立容积函数与实际定义域', content: '折成纸盒后，高为 <span class="math">x</span>，长和宽分别为 <span class="math">18−2x，12−2x</span>，故 <span class="math">V(x)=x(18−2x)(12−2x)=4x³−60x²+216x</span>，实际定义域为 <span class="math">0&lt;x&lt;6</span>。' },
      { title: '求并筛选驻点', content: '<span class="math">V′(x)=12x²−120x+216=12(x²−10x+18)</span>，零点为 <span class="math">5±√7</span>。其中只有 <span class="math">x₀=5−√7</span> 属于 <span class="math">(0,6)</span>。又 <span class="math">V″(x)=24x−120</span>，所以 <span class="math">V″(x₀)&lt;0</span>。' },
      { title: '确认全局最大并计算', content: '在 <span class="math">(0,x₀)</span> 上 <span class="math">V′&gt;0</span>，在 <span class="math">(x₀,6)</span> 上 <span class="math">V′&lt;0</span>，且边界处容积趋于 0，故 <span class="math">x₀</span> 给出全局最大。此时 <span class="math">6−x₀=1+√7，9−x₀=4+√7</span>，所以 <span class="math">V<sub>max</sub>=4(5−√7)(1+√7)(4+√7)=80+56√7</span>。' }
    ],
    analysis: '先把几何约束转为 <span class="math">0&lt;x&lt;6</span>，再筛选驻点，可避免接受位于实际定义域外的 <span class="math">5+√7</span>。开口方向结合端点零体积可保证全局最大，代回因式形式比直接代入三次展开式更不易算错。',
    pitfalls: ['把纸盒的长、宽误写成 <span class="math">18−x，12−x</span>，忘记两端都要剪去。', '保留驻点 <span class="math">5+√7</span>，没有检查它大于 6。', '只求出最佳边长而漏答最大容积，或把最大容积的单位写成 cm²。']
  },
  {
    id: 'ORG-APP-018', course: 'calculus', chapter: 'applications', kind: 'sync', paper: [], type: '解答题', difficulty: 2, time: 10,
    title: '固定印刷面积的海报用纸优化', source: '高数上册原创专项', tags: ['实际优化', '面积', '均值结构', '全局最值'],
    stem: '设计一张海报，印刷区域面积为 <span class="math">96 cm²</span>。纸张左右各留 <span class="math">1 cm</span> 空白，上下各留 <span class="math">2 cm</span> 空白。求使整张纸面积最小的纸张宽和高，并求最小面积。',
    answer: '纸张宽 <span class="math">2+4√3 cm</span>，高 <span class="math">4+8√3 cm</span>，最小面积为 <span class="math">104+32√3 cm²</span>。',
    steps: [
      { title: '设变量并计入四周空白', content: '设印刷区域宽为 <span class="math">x&gt;0</span>，则其高为 <span class="math">96/x</span>。纸张宽为 <span class="math">x+2</span>，高为 <span class="math">96/x+4</span>，所以总面积 <span class="math">S(x)=(x+2)(96/x+4)=104+4x+192/x</span>。' },
      { title: '求驻点并验证最小性', content: '<span class="math">S′(x)=4−192/x²</span>，唯一正驻点满足 <span class="math">x²=48</span>，即 <span class="math">x=4√3</span>。又 <span class="math">S″(x)=384/x³&gt;0</span>，且 <span class="math">x→0+</span> 或 <span class="math">x→+∞</span> 时 <span class="math">S→+∞</span>，故此处取得全局最小值。' },
      { title: '还原纸张尺寸与最小面积', content: '印刷区域高为 <span class="math">96/(4√3)=8√3</span>，故纸张宽为 <span class="math">2+4√3</span>，高为 <span class="math">4+8√3</span>。代回得 <span class="math">S<sub>min</sub>=104+16√3+48/√3=104+32√3</span>。' }
    ],
    analysis: '关键是区分“印刷区域尺寸”和“整张纸尺寸”，左右空白合计 2 cm、上下空白合计 4 cm。消元后目标函数只有一项正比于 <span class="math">x</span>、一项反比于 <span class="math">x</span>，驻点和边界趋势都容易处理。',
    pitfalls: ['左右各留 1 cm 却只给总宽加 1，或上下各留 2 cm 却只给总高加 2。', '把固定面积 96 错当成整张纸面积，而不是印刷区域面积。', '求出印刷区域宽 <span class="math">4√3</span> 后直接当作纸张宽，忘记加空白。']
  },
  {
    id: 'ORG-APP-019', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 3, time: 15,
    title: '分式曲线的完整导数作图信息', source: '高数上册原创专项', tags: ['综合作图', '单调性', '极值', '凹凸性', '渐近线'],
    stem: '研究曲线 <span class="math">y=(x²−2x+2)/(x−1)</span> 的单调区间、极值、凹凸区间、拐点和所有渐近线。',
    answer: '在 <span class="math">(−∞,0)</span>、<span class="math">(2,+∞)</span> 上递增，在 <span class="math">(0,1)</span>、<span class="math">(1,2)</span> 上递减；极大值 <span class="math">−2</span>（<span class="math">x=0</span>），极小值 2（<span class="math">x=2</span>）。在 <span class="math">(−∞,1)</span> 上凸（上凸），在 <span class="math">(1,+∞)</span> 上凹（下凸）；无拐点。垂直渐近线为 <span class="math">x=1</span>，斜渐近线为 <span class="math">y=x−1</span>。',
    steps: [
      { title: '改写函数并研究单调性', content: '定义域为 <span class="math">x≠1</span>，且 <span class="math">y=x−1+1/(x−1)</span>。于是 <span class="math">y′=1−1/(x−1)²=x(x−2)/(x−1)²</span>，临界点为 <span class="math">0,2</span>。分段判号得到递增区间 <span class="math">(−∞,0)</span>、<span class="math">(2,+∞)</span>，递减区间 <span class="math">(0,1)</span>、<span class="math">(1,2)</span>。' },
      { title: '求极值并研究凹凸性', content: '导数在 <span class="math">x=0</span> 处由正变负，在 <span class="math">x=2</span> 处由负变正，所以极大值 <span class="math">y(0)=−2</span>，极小值 <span class="math">y(2)=2</span>。又 <span class="math">y″=2/(x−1)³</span>，故 <span class="math">x&lt;1</span> 时上凸，<span class="math">x&gt;1</span> 时下凸。虽然二阶导数在 1 两侧异号，但 1 不在定义域内，故无拐点。' },
      { title: '检查全部渐近线', content: '当 <span class="math">x→1</span> 时分子趋于 1、分母趋于 0，函数绝对值趋于无穷，所以 <span class="math">x=1</span> 是垂直渐近线。由 <span class="math">y−(x−1)=1/(x−1)→0（x→±∞）</span>，知 <span class="math">y=x−1</span> 是两个方向共有的斜渐近线，因而无水平渐近线。' }
    ],
    analysis: '先用多项式除法把函数写成“线性主部加简单余项”，可同时简化求导和渐近线判断。定义域断点 1 必须用于划分单调、凹凸区间；它不是曲线上的点，因此即使二阶导数变号也不能算拐点。',
    pitfalls: ['把递减区间合并写成 <span class="math">(0,2)</span>，越过定义域断点 1。', '将 <span class="math">x=1</span> 误认作拐点，忽略该点没有函数值。', '把极大值误算为 0，实际 <span class="math">y(0)=−2</span>；或因极大值小于极小值而怀疑结论，未注意它们位于不同分支。']
  },
  {
    id: 'ORG-APP-020', course: 'calculus', chapter: 'applications', kind: 'sync', paper: ['final'], type: '证明题', difficulty: 4, time: 14,
    title: '由最小值反推二阶导数的下界点', source: '高数上册原创专项', tags: ['Taylor公式', 'Lagrange余项', '最小值', '存在性证明'],
    stem: '设 <span class="math">f</span> 在 <span class="math">[0,1]</span> 上具有一阶连续导数，在 <span class="math">(0,1)</span> 内二阶可导，<span class="math">f(0)=f(1)=0</span>，且 <span class="math">min<sub>[0,1]</sub>f=−1</span>。证明：存在 <span class="math">ξ∈(0,1)</span>，使 <span class="math">f″(ξ)≥8</span>。',
    answer: '取内部最小值点 <span class="math">c</span>，则 <span class="math">f(c)=−1，f′(c)=0</span>。分别在 <span class="math">c</span> 与两个端点之间使用二阶 Taylor 公式，可得某两点的二阶导数分别为 <span class="math">2/c²</span> 与 <span class="math">2/(1−c)²</span>；由 <span class="math">c</span> 与 <span class="math">1−c</span> 至少一个不超过 <span class="math">1/2</span>，即得结论。',
    steps: [
      { title: '选取内部最小值点', content: '连续函数 <span class="math">f</span> 在 <span class="math">[0,1]</span> 上取得最小值 −1。因端点值均为 0，最小值点可取为某 <span class="math">c∈(0,1)</span>，并且 <span class="math">f(c)=−1</span>。内部可导函数在极小值点满足 <span class="math">f′(c)=0</span>。' },
      { title: '向两个端点分别作 Taylor 展开', content: '由带 Lagrange 余项的二阶 Taylor 公式，存在 <span class="math">ξ₁∈(0,c)</span>、<span class="math">ξ₂∈(c,1)</span>，使 <span class="math">0=f(0)=−1+f″(ξ₁)c²/2</span>，<span class="math">0=f(1)=−1+f″(ξ₂)(1−c)²/2</span>。因此 <span class="math">f″(ξ₁)=2/c²，f″(ξ₂)=2/(1−c)²</span>。' },
      { title: '按最小值点的位置分类', content: '若 <span class="math">0&lt;c≤1/2</span>，则 <span class="math">f″(ξ₁)=2/c²≥8</span>；若 <span class="math">1/2&lt;c&lt;1</span>，则 <span class="math">0&lt;1−c&lt;1/2</span>，从而 <span class="math">f″(ξ₂)=2/(1−c)²&gt;8</span>。两种情形均给出所求的中值点，证明完成。' }
    ],
    analysis: '最小值提供函数值和一阶导数值，恰好补足在 <span class="math">c</span> 处作二阶 Taylor 展开所需的信息。分别从左右端点展开后，较短区间对应的二阶导数系数更大；按 <span class="math">c</span> 是否位于左半区间分类，就把几何位置转成所需下界 8。',
    pitfalls: ['没有说明最小值点为何可在开区间内取得，直接写 <span class="math">f′(c)=0</span>。', '把二阶 Taylor 余项写成 <span class="math">f″(ξ)</span> 而不除以 2，导致下界误成 4。', '只在 <span class="math">c=1/2</span> 验证，或只向一个端点展开而没有对 <span class="math">c</span> 的位置分类。']
  },
{
    id: 'ORG-IND-001',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '填空题',
    difficulty: 1,
    time: 3,
    title: '分母导数型凑微分',
    source: '高数上册原创专项',
    tags: ['第一换元法', '凑微分', '对数积分'],
    stem: '计算 <span class="math">∫ (2x + 3)/(x² + 3x + 5) dx</span>。',
    answer: '<span class="math">ln(x² + 3x + 5) + C</span>',
    steps: [
      {
        title: '识别分母的导数',
        content: '令 <span class="math">u = x² + 3x + 5</span>，则 <span class="math">du = (2x + 3) dx</span>，分子恰好给出完整的微分。'
      },
      {
        title: '积分并回代',
        content: '原式化为 <span class="math">∫ du/u = ln|u| + C</span>。由于 <span class="math">x² + 3x + 5 = (x + 3/2)² + 11/4 &gt; 0</span>，故答案为 <span class="math">ln(x² + 3x + 5) + C</span>。'
      }
    ],
    analysis: '分子是分母的导数，应优先采用第一换元法，把二次式整体视为新变量，而不是进行部分分式分解。分母恒正，因此回代后可以去掉绝对值。',
    pitfalls: [
      '没有先核对 <span class="math">du</span>，贸然添加不必要的系数。',
      '遗漏积分常数 <span class="math">C</span>，或把分母恒正误当作分母可能为零。'
    ]
  },
  {
    id: 'ORG-IND-002',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '填空题',
    difficulty: 1,
    time: 3,
    title: '复合指数函数换元',
    source: '高数上册原创专项',
    tags: ['第一换元法', '指数函数', '复合函数'],
    stem: '计算 <span class="math">∫ x³e^(x⁴ + 1) dx</span>。',
    answer: '<span class="math">(1/4)e^(x⁴ + 1) + C</span>',
    steps: [
      {
        title: '选取指数部分',
        content: '令 <span class="math">u = x⁴ + 1</span>，则 <span class="math">du = 4x³ dx</span>，所以 <span class="math">x³ dx = du/4</span>。'
      },
      {
        title: '完成指数积分',
        content: '<span class="math">∫ x³e^(x⁴ + 1) dx = (1/4)∫e^u du = (1/4)e^u + C = (1/4)e^(x⁴ + 1) + C</span>。'
      }
    ],
    analysis: '指数中的 <span class="math">x⁴ + 1</span> 求导后产生 <span class="math">x³</span>，与积分变量前的因子匹配，故直接作第一换元，无需分部积分。',
    pitfalls: [
      '漏掉由 <span class="math">du = 4x³ dx</span> 产生的系数 <span class="math">1/4</span>。',
      '把 <span class="math">e^(x⁴ + 1)</span> 错积成 <span class="math">e^(x⁴ + 1)/(x⁴ + 1)</span>，混淆幂函数与指数函数积分。'
    ]
  },
  {
    id: 'ORG-IND-003',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 2,
    time: 4,
    title: '三角分式的整体换元',
    source: '高数上册原创专项',
    tags: ['第一换元法', '三角函数', '幂函数积分'],
    stem: '在被积函数连续的区间上，计算 <span class="math">∫ cos x/(1 + sin x)² dx</span>。',
    answer: '<span class="math">−1/(1 + sin x) + C</span>',
    steps: [
      {
        title: '换掉整个分母底数',
        content: '令 <span class="math">u = 1 + sin x</span>，则 <span class="math">du = cos x dx</span>，原积分化为 <span class="math">∫u⁻² du</span>。'
      },
      {
        title: '使用幂函数公式',
        content: '<span class="math">∫u⁻² du = −u⁻¹ + C</span>，回代得到 <span class="math">−1/(1 + sin x) + C</span>。'
      }
    ],
    analysis: '不要只把 <span class="math">sin x</span> 换成新变量而遗留常数项；将 <span class="math">1 + sin x</span> 整体换元最简洁，因为分子的 <span class="math">cos x dx</span> 正好构成 <span class="math">du</span>。',
    pitfalls: [
      '把 <span class="math">∫u⁻² du</span> 错写为 <span class="math">ln|u|</span>。',
      '积分后漏掉负号，或回代时把 <span class="math">1 + sin x</span> 写成 <span class="math">sin x</span>。'
    ]
  },
  {
    id: 'ORG-IND-004',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: [],
    type: '计算题',
    difficulty: 2,
    time: 5,
    title: '对数与反正切结构的凑微分',
    source: '高数上册原创专项',
    tags: ['第一换元法', '对数函数', '复合结构'],
    stem: '设 <span class="math">x &gt; 0</span>，计算 <span class="math">∫ ln x/[x(1 + ln²x)] dx</span>。',
    answer: '<span class="math">(1/2)ln(1 + ln²x) + C</span>',
    steps: [
      {
        title: '先换对数变量',
        content: '令 <span class="math">u = ln x</span>，则 <span class="math">du = dx/x</span>，原式变为 <span class="math">∫ u/(1 + u²) du</span>。'
      },
      {
        title: '再次凑分母微分',
        content: '由于 <span class="math">d(1 + u²) = 2u du</span>，所以 <span class="math">∫u/(1 + u²) du = (1/2)ln(1 + u²) + C</span>，回代即得 <span class="math">(1/2)ln(1 + ln²x) + C</span>。'
      }
    ],
    analysis: '被积函数同时含有 <span class="math">ln x</span> 与其导数因子 <span class="math">1/x</span>，第一换元应选 <span class="math">u = ln x</span>；换元后再次出现“分母导数型”，继续凑微分即可。',
    pitfalls: [
      '漏写系数 <span class="math">1/2</span>，得到 <span class="math">ln(1 + ln²x)</span>。',
      '误用 <span class="math">arctan</span> 公式；只有分子不含 <span class="math">u</span> 时才直接得到反正切。'
    ]
  },
  {
    id: 'ORG-IND-005',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 1,
    time: 5,
    title: '幂函数乘对数的分部积分',
    source: '高数上册原创专项',
    tags: ['分部积分', '对数函数', '降次'],
    stem: '设 <span class="math">x &gt; 0</span>，计算 <span class="math">∫ x²ln x dx</span>。',
    answer: '<span class="math">(x³/3)ln x − x³/9 + C</span>',
    steps: [
      {
        title: '确定分部积分对象',
        content: '取 <span class="math">u = ln x</span>，<span class="math">dv = x² dx</span>，则 <span class="math">du = dx/x</span>，<span class="math">v = x³/3</span>。'
      },
      {
        title: '化简剩余积分',
        content: '<span class="math">∫x²ln x dx = (x³/3)ln x − (1/3)∫x² dx = (x³/3)ln x − x³/9 + C</span>。'
      }
    ],
    analysis: '对数函数求导后会变成较简单的 <span class="math">1/x</span>，因此分部时让 <span class="math">ln x</span> 求导、让幂函数积分，可以消去对数。',
    pitfalls: [
      '把 <span class="math">u</span> 与 <span class="math">dv</span> 选反，使剩余积分仍含对数且幂次升高。',
      '漏掉分部公式中的减号，或把 <span class="math">(1/3)∫x² dx</span> 算成 <span class="math">x³/3</span>。'
    ]
  },
  {
    id: 'ORG-IND-006',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['final'],
    type: '计算题',
    difficulty: 3,
    time: 8,
    title: '指数乘三角函数的循环分部',
    source: '高数上册原创专项',
    tags: ['分部积分', '循环积分', '指数与三角'],
    stem: '计算 <span class="math">∫ e^x sin 2x dx</span>。',
    answer: '<span class="math">e^x(sin 2x − 2cos 2x)/5 + C</span>',
    steps: [
      {
        title: '第一次分部',
        content: '记 <span class="math">I = ∫e^x sin 2x dx</span>。取 <span class="math">u = sin 2x</span>，<span class="math">dv = e^x dx</span>，得到 <span class="math">I = e^x sin 2x − 2∫e^x cos 2x dx</span>。'
      },
      {
        title: '第二次分部形成循环',
        content: '对余弦积分同理有 <span class="math">∫e^x cos 2x dx = e^x cos 2x + 2I</span>，代回得到 <span class="math">I = e^x sin 2x − 2e^x cos 2x − 4I</span>。'
      },
      {
        title: '解出所求积分',
        content: '由 <span class="math">5I = e^x(sin 2x − 2cos 2x)</span>，得 <span class="math">I = e^x(sin 2x − 2cos 2x)/5 + C</span>。'
      }
    ],
    analysis: '指数与正弦在求导、积分之间循环，连续两次保持同一分部方向即可重新出现 <span class="math">I</span>；此时应解代数方程，而不是无限继续分部。',
    pitfalls: [
      '第二次分部时改变选择，导致又回到原式而没有得到可用的循环关系。',
      '余弦求导产生 <span class="math">−2sin 2x</span>，符号处理错误会使分母由 <span class="math">5</span> 错成 <span class="math">−3</span>。',
      '解出 <span class="math">I</span> 后忘记积分常数 <span class="math">C</span>。'
    ]
  },
  {
    id: 'ORG-IND-007',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 2,
    time: 6,
    title: '幂函数乘反正切',
    source: '高数上册原创专项',
    tags: ['分部积分', '反三角函数', '有理函数'],
    stem: '计算 <span class="math">∫ x arctan x dx</span>。',
    answer: '<span class="math">(x² + 1)arctan x/2 − x/2 + C</span>',
    steps: [
      {
        title: '对反正切求导',
        content: '取 <span class="math">u = arctan x</span>，<span class="math">dv = x dx</span>，则 <span class="math">du = dx/(1 + x²)</span>，<span class="math">v = x²/2</span>，故 <span class="math">I = (x²/2)arctan x − (1/2)∫x²/(1 + x²) dx</span>。'
      },
      {
        title: '拆分并整理',
        content: '利用 <span class="math">x²/(1 + x²) = 1 − 1/(1 + x²)</span>，得到 <span class="math">I = (x²/2)arctan x − x/2 + (1/2)arctan x + C = (x² + 1)arctan x/2 − x/2 + C</span>。'
      }
    ],
    analysis: '反正切直接积分不方便，但导数是有理函数，所以分部时对它求导；剩下的假分式用“加一减一”拆分，而非再作复杂换元。',
    pitfalls: [
      '将 <span class="math">(arctan x)′</span> 错写为 <span class="math">1/√(1 − x²)</span>。',
      '只保留 <span class="math">(x²/2)arctan x − x/2</span>，漏掉由 <span class="math">1/(1 + x²)</span> 产生的反正切项。'
    ]
  },
  {
    id: 'ORG-IND-008',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 3,
    time: 8,
    title: '含平方差根式的三角换元',
    source: '高数上册原创专项',
    tags: ['第二换元法', '三角换元', '根式积分'],
    stem: '设 <span class="math">|x| &lt; 1</span>，计算 <span class="math">∫ x²/√(1 − x²) dx</span>。',
    answer: '<span class="math">(1/2)arcsin x − (x/2)√(1 − x²) + C</span>',
    steps: [
      {
        title: '用正弦换元去根号',
        content: '令 <span class="math">x = sin t</span>，其中 <span class="math">−π/2 &lt; t &lt; π/2</span>，则 <span class="math">dx = cos t dt</span>，且 <span class="math">√(1 − x²) = cos t</span>。原式化为 <span class="math">∫sin²t dt</span>。'
      },
      {
        title: '降幂积分',
        content: '由 <span class="math">sin²t = (1 − cos 2t)/2</span>，得 <span class="math">∫sin²t dt = t/2 − (sin 2t)/4 + C = t/2 − (sin t cos t)/2 + C</span>。'
      },
      {
        title: '回代为原变量',
        content: '利用 <span class="math">t = arcsin x</span>，<span class="math">sin t = x</span>，<span class="math">cos t = √(1 − x²)</span>，得到 <span class="math">(1/2)arcsin x − (x/2)√(1 − x²) + C</span>。'
      }
    ],
    analysis: '根式属于 <span class="math">√(a² − x²)</span> 型，选 <span class="math">x = sin t</span> 能同时消去根号并化简 <span class="math">dx</span>；限定区间保证 <span class="math">cos t &gt; 0</span>，避免去根号时的符号歧义。',
    pitfalls: [
      '换元后漏乘 <span class="math">dx = cos t dt</span>。',
      '把 <span class="math">√(1 − sin²t)</span> 无条件写成 <span class="math">cos t</span>，却不限定 <span class="math">t</span> 的范围。',
      '回代时漏掉 <span class="math">sin 2t = 2sin t cos t</span> 中的系数 <span class="math">2</span>。'
    ]
  },
  {
    id: 'ORG-IND-009',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['final'],
    type: '计算题',
    difficulty: 3,
    time: 8,
    title: '含平方和根式的正切换元',
    source: '高数上册原创专项',
    tags: ['第二换元法', '三角换元', '根式积分'],
    stem: '设 <span class="math">x ≠ 0</span>，计算 <span class="math">∫ dx/[x²√(x² + 4)]</span>。',
    answer: '<span class="math">−√(x² + 4)/(4x) + C</span>',
    steps: [
      {
        title: '正切换元消去根式',
        content: '令 <span class="math">x = 2tan t</span>，<span class="math">−π/2 &lt; t &lt; π/2</span>，则 <span class="math">dx = 2sec²t dt</span>，<span class="math">√(x² + 4) = 2sec t</span>。'
      },
      {
        title: '化成简单三角积分',
        content: '代入得 <span class="math">∫dx/[x²√(x² + 4)] = (1/4)∫cos t/sin²t dt = (1/4)∫(sin t)⁻² d(sin t) = −1/(4sin t) + C</span>。'
      },
      {
        title: '利用直角三角形回代',
        content: '由 <span class="math">sin t = x/√(x² + 4)</span>，得到 <span class="math">−1/(4sin t) + C = −√(x² + 4)/(4x) + C</span>。'
      }
    ],
    analysis: '出现 <span class="math">√(x² + a²)</span> 时，正切换元可利用 <span class="math">1 + tan²t = sec²t</span>。换元后分母的幂次会转化为正弦的负幂，再用一次凑微分即可。',
    pitfalls: [
      '把 <span class="math">√(x² + 4)</span> 错写成 <span class="math">2tan t</span>，混淆正切与正割。',
      '积分 <span class="math">∫(sin t)⁻² d(sin t)</span> 时漏掉负号。',
      '回代时使用 <span class="math">sin t = √(x² + 4)/x</span>，把正弦与余割混淆。'
    ]
  },
  {
    id: 'ORG-IND-010',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 2,
    time: 6,
    title: '一次式根式的根式换元',
    source: '高数上册原创专项',
    tags: ['第二换元法', '根式代换', '有理函数'],
    stem: '在 <span class="math">x &gt; −1</span> 且 <span class="math">x ≠ 0</span> 的区间上，计算 <span class="math">∫ dx/[x√(1 + x)]</span>。',
    answer: '<span class="math">ln|(√(1 + x) − 1)/(√(1 + x) + 1)| + C</span>',
    steps: [
      {
        title: '令整个根式为新变量',
        content: '令 <span class="math">t = √(1 + x)</span>，则 <span class="math">x = t² − 1</span>，<span class="math">dx = 2t dt</span>，原式化为 <span class="math">∫2t dt/[(t² − 1)t] = ∫2/(t² − 1) dt</span>。'
      },
      {
        title: '分解有理式',
        content: '利用 <span class="math">2/(t² − 1) = 1/(t − 1) − 1/(t + 1)</span>，积分得到 <span class="math">ln|t − 1| − ln|t + 1| + C</span>。'
      },
      {
        title: '回代并合并对数',
        content: '将 <span class="math">t = √(1 + x)</span> 代回，答案为 <span class="math">ln|(√(1 + x) − 1)/(√(1 + x) + 1)| + C</span>。'
      }
    ],
    analysis: '根号内是一次式时，直接令整个根式为 <span class="math">t</span> 比三角换元更有效，能把原积分完全有理化；随后采用部分分式。',
    pitfalls: [
      '由 <span class="math">x = t² − 1</span> 求微分时漏掉 <span class="math">2t</span>。',
      '约去 <span class="math">t</span> 后把 <span class="math">2/(t² − 1)</span> 错拆成同号两项。',
      '回代后漏掉对数的绝对值，使在 <span class="math">−1 &lt; x &lt; 0</span> 上失去定义。'
    ]
  },
  {
    id: 'ORG-IND-011',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 2,
    time: 6,
    title: '两个一次因式的部分分式',
    source: '高数上册原创专项',
    tags: ['有理函数积分', '部分分式', '对数积分'],
    stem: '计算 <span class="math">∫ (3x + 5)/(x² − x − 2) dx</span>。',
    answer: '<span class="math">(11/3)ln|x − 2| − (2/3)ln|x + 1| + C</span>',
    steps: [
      {
        title: '分解分母并设待定系数',
        content: '因 <span class="math">x² − x − 2 = (x − 2)(x + 1)</span>，设 <span class="math">(3x + 5)/(x² − x − 2) = A/(x − 2) + B/(x + 1)</span>。'
      },
      {
        title: '确定系数',
        content: '由 <span class="math">3x + 5 = A(x + 1) + B(x − 2)</span>，比较系数得 <span class="math">A + B = 3</span>，<span class="math">A − 2B = 5</span>，解得 <span class="math">A = 11/3</span>，<span class="math">B = −2/3</span>。'
      },
      {
        title: '逐项积分',
        content: '<span class="math">∫[A/(x − 2) + B/(x + 1)] dx = (11/3)ln|x − 2| − (2/3)ln|x + 1| + C</span>。'
      }
    ],
    analysis: '这是真分式且分母可分解为两个互异一次因式，无需换元，直接部分分式后逐项使用对数积分公式。待定系数法同时利用一次项与常数项，计算较稳定。',
    pitfalls: [
      '把 <span class="math">x² − x − 2</span> 错分为 <span class="math">(x − 1)(x + 2)</span>。',
      '只代入特殊值求出一个系数，另一个系数符号算错。',
      '两个对数项遗漏绝对值，或漏掉负系数 <span class="math">−2/3</span>。'
    ]
  },
  {
    id: 'ORG-IND-012',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 2,
    time: 7,
    title: '假分式先除后积',
    source: '高数上册原创专项',
    tags: ['有理函数积分', '多项式除法', '配凑微分'],
    stem: '计算 <span class="math">∫ (x³ + 2x² − x + 3)/(x² + 1) dx</span>。',
    answer: '<span class="math">x²/2 + 2x − ln(x² + 1) + arctan x + C</span>',
    steps: [
      {
        title: '多项式除法',
        content: '由 <span class="math">x³ + 2x² − x + 3 = (x + 2)(x² + 1) − 2x + 1</span>，得 <span class="math">(x³ + 2x² − x + 3)/(x² + 1) = x + 2 − 2x/(x² + 1) + 1/(x² + 1)</span>。'
      },
      {
        title: '分别识别基本积分',
        content: '多项式部分直接积分；对 <span class="math">−2x/(x² + 1)</span> 令 <span class="math">u = x² + 1</span>，其积分为 <span class="math">−ln(x² + 1)</span>；最后一项积分为 <span class="math">arctan x</span>。'
      },
      {
        title: '合并结果',
        content: '得到 <span class="math">x²/2 + 2x − ln(x² + 1) + arctan x + C</span>。'
      }
    ],
    analysis: '分子次数高于分母，必须先作多项式除法。余式再按“分子是否为分母导数”拆分，分别选择第一换元与反正切公式，避免盲目设部分分式。',
    pitfalls: [
      '未先除法，直接对假分式设部分分式。',
      '除法余式符号错误；原分子减去商与分母的乘积应为 <span class="math">−2x + 1</span>。',
      '把 <span class="math">−2x/(x² + 1)</span> 的积分误写为 <span class="math">−2arctan x</span>。'
    ]
  },
  {
    id: 'ORG-IND-013',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['final'],
    type: '计算题',
    difficulty: 3,
    time: 8,
    title: '重一次因式的有理积分',
    source: '高数上册原创专项',
    tags: ['有理函数积分', '部分分式', '重因式'],
    stem: '计算 <span class="math">∫ dx/[x(x + 1)²]</span>。',
    answer: '<span class="math">ln|x| − ln|x + 1| + 1/(x + 1) + C</span>',
    steps: [
      {
        title: '按重因式完整设项',
        content: '设 <span class="math">1/[x(x + 1)²] = A/x + B/(x + 1) + D/(x + 1)²</span>，其中 <span class="math">(x + 1)</span> 的一次、二次项都不能遗漏。'
      },
      {
        title: '求出待定系数',
        content: '通分得到 <span class="math">1 = A(x + 1)² + Bx(x + 1) + Dx</span>。比较系数可得 <span class="math">A = 1</span>，<span class="math">B = −1</span>，<span class="math">D = −1</span>。'
      },
      {
        title: '逐项积分',
        content: '<span class="math">∫[1/x − 1/(x + 1) − 1/(x + 1)²] dx = ln|x| − ln|x + 1| + 1/(x + 1) + C</span>，最后负项积分产生正号。'
      }
    ],
    analysis: '分母含二重一次因式，部分分式必须同时设置 <span class="math">B/(x + 1)</span> 与 <span class="math">D/(x + 1)²</span>。积分时前者给对数，后者按幂函数处理。',
    pitfalls: [
      '只设 <span class="math">A/x + D/(x + 1)²</span>，遗漏重因式对应的一次分母项。',
      '把 <span class="math">∫−(x + 1)⁻² dx</span> 错写为 <span class="math">−1/(x + 1)</span>，实际上应为正号。',
      '求系数时把最后的 <span class="math">Dx</span> 错写成 <span class="math">D(x + 1)</span>。'
    ]
  },
  {
    id: 'ORG-IND-014',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 2,
    time: 7,
    title: '半角换元处理三角有理式',
    source: '高数上册原创专项',
    tags: ['三角有理式', '万能代换', '半角公式'],
    stem: '在 <span class="math">tan(x/2)</span> 有定义且 <span class="math">1 + sin x ≠ 0</span> 的区间上，计算 <span class="math">∫ dx/(1 + sin x)</span>。',
    answer: '<span class="math">−2/[1 + tan(x/2)] + C</span>',
    steps: [
      {
        title: '使用万能代换',
        content: '令 <span class="math">t = tan(x/2)</span>，则 <span class="math">sin x = 2t/(1 + t²)</span>，<span class="math">dx = 2dt/(1 + t²)</span>。'
      },
      {
        title: '化为有理函数积分',
        content: '由于 <span class="math">1 + sin x = (1 + t)²/(1 + t²)</span>，原积分化为 <span class="math">∫2/(1 + t)² dt = −2/(1 + t) + C</span>。'
      },
      {
        title: '回代半角变量',
        content: '将 <span class="math">t = tan(x/2)</span> 代回，得到 <span class="math">−2/[1 + tan(x/2)] + C</span>。'
      }
    ],
    analysis: '被积函数是 <span class="math">sin x</span> 的有理式，且没有更短的奇偶幂结构可利用，采用 <span class="math">t = tan(x/2)</span> 能统一有理化。该答案是在代换有效的区间上的局部原函数。',
    pitfalls: [
      '使用半角代换时漏写 <span class="math">dx = 2dt/(1 + t²)</span>。',
      '把 <span class="math">1 + sin x</span> 错化为 <span class="math">(1 + t)/(1 + t²)</span>，没有正确通分平方。',
      '忽略 <span class="math">tan(x/2)</span> 的定义域，把局部原函数当作跨间断点的单一公式。'
    ]
  },
  {
    id: 'ORG-IND-015',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['final'],
    type: '计算题',
    difficulty: 3,
    time: 8,
    title: '余弦有理式的反正切答案',
    source: '高数上册原创专项',
    tags: ['三角有理式', '万能代换', '反正切积分'],
    stem: '在不含 <span class="math">x = (2k + 1)π</span>（<span class="math">k ∈ Z</span>）的区间上，计算 <span class="math">∫ dx/(2 + cos x)</span>。',
    answer: '<span class="math">(2/√3)arctan[tan(x/2)/√3] + C</span>',
    steps: [
      {
        title: '半角代换有理化',
        content: '令 <span class="math">t = tan(x/2)</span>，则 <span class="math">cos x = (1 − t²)/(1 + t²)</span>，<span class="math">dx = 2dt/(1 + t²)</span>。'
      },
      {
        title: '整理为标准二次分母',
        content: '因为 <span class="math">2 + cos x = (3 + t²)/(1 + t²)</span>，所以原积分化为 <span class="math">∫2/(t² + 3) dt</span>。'
      },
      {
        title: '套用反正切公式并回代',
        content: '<span class="math">∫2/(t² + 3) dt = (2/√3)arctan(t/√3) + C</span>，故答案为 <span class="math">(2/√3)arctan[tan(x/2)/√3] + C</span>。'
      }
    ],
    analysis: '分母是 <span class="math">cos x</span> 的一次式，万能代换后直接得到 <span class="math">1/(t² + a²)</span> 型。由于半角正切在奇数个 <span class="math">π</span> 处间断，答案按题目限定在连续区间上使用。',
    pitfalls: [
      '积分 <span class="math">2/(t² + 3)</span> 时漏掉前置系数 <span class="math">2/√3</span>。',
      '把 <span class="math">arctan(t/√3)</span> 错写成 <span class="math">arctan(√3t)</span>。',
      '不注明区间，直接把含 <span class="math">tan(x/2)</span> 的式子当作整个实轴上的连续原函数。'
    ]
  },
  {
    id: 'ORG-IND-016',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['midterm'],
    type: '填空题',
    difficulty: 2,
    time: 4,
    title: '奇次正弦因子的拆出',
    source: '高数上册原创专项',
    tags: ['三角函数积分', '第一换元法', '奇次幂'],
    stem: '计算 <span class="math">∫ sin³x cos²x dx</span>。',
    answer: '<span class="math">cos⁵x/5 − cos³x/3 + C</span>',
    steps: [
      {
        title: '拆出一个正弦因子',
        content: '写成 <span class="math">sin³x cos²x dx = sin²x cos²x · sin x dx = (1 − cos²x)cos²x · sin x dx</span>。'
      },
      {
        title: '对余弦换元',
        content: '令 <span class="math">u = cos x</span>，则 <span class="math">du = −sin x dx</span>，原式化为 <span class="math">−∫(u² − u⁴) du = −u³/3 + u⁵/5 + C</span>，回代即得答案。'
      }
    ],
    analysis: '正弦幂次为奇数，应拆出一个 <span class="math">sin x dx</span> 作为余弦换元的微分，再把剩余 <span class="math">sin²x</span> 化为 <span class="math">1 − cos²x</span>，无需使用万能代换。',
    pitfalls: [
      '换元 <span class="math">u = cos x</span> 后漏掉 <span class="math">du</span> 中的负号。',
      '把 <span class="math">sin²x</span> 错化为 <span class="math">1 − cos x</span>。',
      '积分后两项符号写反，正确结果中五次项为正、三次项为负。'
    ]
  },
  {
    id: 'ORG-IND-017',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['final'],
    type: '计算题',
    difficulty: 3,
    time: 9,
    title: '嵌套根式的整体代换',
    source: '高数上册原创专项',
    tags: ['第二换元法', '嵌套根式', '有理化'],
    stem: '设 <span class="math">x ≥ 0</span>，计算 <span class="math">∫ √(1 + √x) dx</span>。',
    answer: '<span class="math">(4/5)(1 + √x)^(5/2) − (4/3)(1 + √x)^(3/2) + C</span>',
    steps: [
      {
        title: '令外层根式整体为新变量',
        content: '令 <span class="math">t = √(1 + √x)</span>，则 <span class="math">√x = t² − 1</span>，<span class="math">x = (t² − 1)²</span>，从而 <span class="math">dx = 4t(t² − 1) dt</span>。'
      },
      {
        title: '化为多项式积分',
        content: '原积分变为 <span class="math">∫t · 4t(t² − 1) dt = 4∫(t⁴ − t²) dt = (4/5)t⁵ − (4/3)t³ + C</span>。'
      },
      {
        title: '回代根式',
        content: '利用 <span class="math">t = (1 + √x)^(1/2)</span>，得到 <span class="math">(4/5)(1 + √x)^(5/2) − (4/3)(1 + √x)^(3/2) + C</span>。'
      }
    ],
    analysis: '同时出现 <span class="math">√x</span> 与 <span class="math">√(1 + √x)</span>，令最外层根式为 <span class="math">t</span> 能把 <span class="math">x</span> 表示成 <span class="math">t</span> 的多项式，从而彻底有理化；仅令 <span class="math">u = √x</span> 仍会留下根式。',
    pitfalls: [
      '由 <span class="math">x = (t² − 1)²</span> 求导时漏掉内层因子，错写 <span class="math">dx</span>。',
      '把 <span class="math">t · dx</span> 中的两个 <span class="math">t</span> 因子漏乘一个。',
      '回代时把 <span class="math">t⁵</span> 错写成 <span class="math">(1 + √x)^5</span>，忽略 <span class="math">t</span> 本身带二分之一次幂。'
    ]
  },
  {
    id: 'ORG-IND-018',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['final'],
    type: '计算题',
    difficulty: 3,
    time: 8,
    title: '幂乘指数的降阶递推',
    source: '高数上册原创专项',
    tags: ['递推公式', '分部积分', '指数函数'],
    stem: '设 <span class="math">Iₙ = ∫xⁿe^x dx</span>（<span class="math">n ≥ 1</span>）。建立 <span class="math">Iₙ</span> 与 <span class="math">Iₙ₋₁</span> 的递推关系，并计算 <span class="math">I₃</span>。',
    answer: '<span class="math">Iₙ = xⁿe^x − nIₙ₋₁</span>；<span class="math">I₃ = e^x(x³ − 3x² + 6x − 6) + C</span>',
    steps: [
      {
        title: '分部降低幂次',
        content: '取 <span class="math">u = xⁿ</span>，<span class="math">dv = e^x dx</span>，则 <span class="math">Iₙ = xⁿe^x − n∫xⁿ⁻¹e^x dx = xⁿe^x − nIₙ₋₁</span>。'
      },
      {
        title: '逐项迭代到零阶',
        content: '<span class="math">I₃ = x³e^x − 3I₂ = x³e^x − 3x²e^x + 6I₁ = x³e^x − 3x²e^x + 6xe^x − 6I₀</span>。'
      },
      {
        title: '代入基本积分',
        content: '由 <span class="math">I₀ = ∫e^x dx = e^x</span>（常数最后统一写出），得 <span class="math">I₃ = e^x(x³ − 3x² + 6x − 6) + C</span>。'
      }
    ],
    analysis: '幂函数每求导一次就降一阶，而 <span class="math">e^x</span> 积分不变，因此分部方向应选 <span class="math">u = xⁿ</span>。递推把高阶问题化为同族低阶问题，比重复从头分部更简洁。',
    pitfalls: [
      '递推式漏掉系数 <span class="math">n</span>，或把 <span class="math">Iₙ₋₁</span> 错写成 <span class="math">Iₙ</span>。',
      '迭代时正负号没有逐项交替，导致中间项符号错误。',
      '把 <span class="math">I₀</span> 错当成零，或最后漏写积分常数 <span class="math">C</span>。'
    ]
  },
  {
    id: 'ORG-IND-019',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['final'],
    type: '计算题',
    difficulty: 4,
    time: 12,
    title: '二次分母高次幂的递推',
    source: '高数上册原创专项',
    tags: ['递推公式', '分部积分', '有理函数'],
    stem: '设 <span class="math">Jₙ = ∫dx/(x² + 1)ⁿ</span>（<span class="math">n ≥ 1</span>）。推导 <span class="math">Jₙ₊₁</span> 的递推公式，并据此计算 <span class="math">J₃</span>。',
    answer: '<span class="math">Jₙ₊₁ = x/[2n(x² + 1)ⁿ] + (2n − 1)Jₙ/(2n)</span>；<span class="math">J₃ = x/[4(x² + 1)²] + 3x/[8(x² + 1)] + (3/8)arctan x + C</span>',
    steps: [
      {
        title: '对原积分分部',
        content: '在 <span class="math">Jₙ</span> 中取 <span class="math">u = (x² + 1)⁻ⁿ</span>，<span class="math">dv = dx</span>，得到 <span class="math">Jₙ = x/(x² + 1)ⁿ + 2n∫x²/(x² + 1)ⁿ⁺¹ dx</span>。'
      },
      {
        title: '重组并解出高一阶积分',
        content: '利用 <span class="math">x² = (x² + 1) − 1</span>，有 <span class="math">∫x²/(x² + 1)ⁿ⁺¹ dx = Jₙ − Jₙ₊₁</span>。代入并整理得 <span class="math">2nJₙ₊₁ = x/(x² + 1)ⁿ + (2n − 1)Jₙ</span>。'
      },
      {
        title: '从一阶迭代到三阶',
        content: '由 <span class="math">J₁ = arctan x</span> 得 <span class="math">J₂ = x/[2(x² + 1)] + (1/2)arctan x</span>；再取 <span class="math">n = 2</span>，得到 <span class="math">J₃ = x/[4(x² + 1)²] + 3x/[8(x² + 1)] + (3/8)arctan x + C</span>。'
      }
    ],
    analysis: '直接处理高分母幂较繁琐。对 <span class="math">Jₙ</span> 分部会自然产生 <span class="math">x²/(x² + 1)ⁿ⁺¹</span>，再用 <span class="math">x² = (x² + 1) − 1</span> 就能把相邻两阶联系起来，这是选择分部法的关键。',
    pitfalls: [
      '分部时把 <span class="math">[(x² + 1)⁻ⁿ]′</span> 的系数 <span class="math">−2n</span> 算错。',
      '整理递推式时把 <span class="math">(2n − 1)</span> 错写成 <span class="math">(2n + 1)</span>。',
      '从 <span class="math">J₂</span> 推到 <span class="math">J₃</span> 时仍使用 <span class="math">n = 1</span>，导致第二项系数错误。',
      '只写递推公式而漏算 <span class="math">J₃</span>，或最终结果漏掉 <span class="math">C</span>。'
    ]
  },
  {
    id: 'ORG-IND-020',
    course: 'calculus',
    chapter: 'indefinite',
    kind: 'sync',
    paper: ['final'],
    type: '计算题',
    difficulty: 4,
    time: 10,
    title: '正弦幂的降二阶递推',
    source: '高数上册原创专项',
    tags: ['递推公式', '分部积分', '三角函数'],
    stem: '设 <span class="math">Kₙ = ∫sinⁿx dx</span>（<span class="math">n ≥ 2</span>）。建立降二阶递推公式，并计算 <span class="math">K₄</span>。',
    answer: '<span class="math">Kₙ = −sinⁿ⁻¹x cos x/n + (n − 1)Kₙ₋₂/n</span>；<span class="math">K₄ = 3x/8 − (sin³x cos x)/4 − (3sin x cos x)/8 + C</span>',
    steps: [
      {
        title: '拆出一次正弦并分部',
        content: '写成 <span class="math">Kₙ = ∫sinⁿ⁻¹x · sin x dx</span>，取 <span class="math">u = sinⁿ⁻¹x</span>，<span class="math">dv = sin x dx</span>，得到 <span class="math">Kₙ = −sinⁿ⁻¹x cos x + (n − 1)∫sinⁿ⁻²x cos²x dx</span>。'
      },
      {
        title: '利用恒等式形成递推',
        content: '代入 <span class="math">cos²x = 1 − sin²x</span>，得 <span class="math">Kₙ = −sinⁿ⁻¹x cos x + (n − 1)(Kₙ₋₂ − Kₙ)</span>，整理即得 <span class="math">Kₙ = −sinⁿ⁻¹x cos x/n + (n − 1)Kₙ₋₂/n</span>。'
      },
      {
        title: '迭代计算四阶积分',
        content: '先有 <span class="math">K₂ = x/2 − (sin x cos x)/2</span>。于是 <span class="math">K₄ = −(sin³x cos x)/4 + (3/4)K₂ = 3x/8 − (sin³x cos x)/4 − (3sin x cos x)/8 + C</span>。'
      }
    ],
    analysis: '正弦幂积分通过拆出 <span class="math">sin x dx</span> 进行分部，剩余 <span class="math">cos²x</span> 再转回正弦，可同时出现 <span class="math">Kₙ</span> 与 <span class="math">Kₙ₋₂</span>。移项后得到降二阶递推，偶次幂最终归到 <span class="math">K₀ = x</span> 或经由 <span class="math">K₂</span> 计算。',
    pitfalls: [
      '分部时 <span class="math">v = −cos x</span> 的负号遗漏。',
      '整理 <span class="math">Kₙ = ··· + (n − 1)(Kₙ₋₂ − Kₙ)</span> 时忘记把左侧系数变为 <span class="math">n</span>。',
      '把降二阶递推误当成降一阶，或代入 <span class="math">K₂</span> 时漏乘 <span class="math">3/4</span>。',
      '最终结果漏写 <span class="math">C</span>。'
    ]
  },
{
    id: "ORG-DEF-001",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["midterm"],
    type: "计算题",
    difficulty: 1,
    time: 4,
    title: "Newton–Leibniz 公式直接求值",
    source: "高数上册原创专项",
    tags: ["Newton–Leibniz公式", "多项式积分", "原函数"],
    stem: "计算定积分 <span class=\"math\">∫<sub>0</sub><sup>2</sup>(2x³−3x²+4x−1)dx</span>。",
    answer: "<span class=\"math\">6</span>。",
    steps: [
      {
        title: "求被积函数的一个原函数",
        content: "逐项积分，可取 <span class=\"math\">F(x)=x⁴/2−x³+2x²−x</span>，直接求导可验证 <span class=\"math\">F′(x)=2x³−3x²+4x−1</span>。"
      },
      {
        title: "代入上下限",
        content: "由 Newton–Leibniz 公式，原式 <span class=\"math\">=F(2)−F(0)=(8−8+8−2)−0=6</span>。"
      }
    ],
    analysis: "被积函数是连续多项式，不需要换元或分部积分。先求原函数，再用上下限函数值之差，是 Newton–Leibniz 公式最直接的使用场景。",
    pitfalls: [
      "逐项积分时漏掉幂次与分母同步增加，例如把 <span class=\"math\">2x³</span> 的原函数误写为 <span class=\"math\">x⁴</span>。",
      "只代入上限而忘记减去 <span class=\"math\">F(0)</span>；本题虽恰有 <span class=\"math\">F(0)=0</span>，仍应完整写出公式。"
    ]
  },
  {
    id: "ORG-DEF-002",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["midterm"],
    type: "计算题",
    difficulty: 2,
    time: 7,
    title: "含绝对值定积分的分段计算",
    source: "高数上册原创专项",
    tags: ["Newton–Leibniz公式", "绝对值", "分段积分"],
    stem: "计算 <span class=\"math\">∫<sub>0</sub><sup>3</sup>|x²−1|dx</span>。",
    answer: "<span class=\"math\">22/3</span>。",
    steps: [
      {
        title: "按绝对值内的符号拆分区间",
        content: "在 <span class=\"math\">[0,1]</span> 上有 <span class=\"math\">x²−1≤0</span>，在 <span class=\"math\">[1,3]</span> 上有 <span class=\"math\">x²−1≥0</span>。因此原式 <span class=\"math\">=∫<sub>0</sub><sup>1</sup>(1−x²)dx+∫<sub>1</sub><sup>3</sup>(x²−1)dx</span>。"
      },
      {
        title: "分别使用 Newton–Leibniz 公式",
        content: "第一段为 <span class=\"math\">[x−x³/3]<sub>0</sub><sup>1</sup>=2/3</span>，第二段为 <span class=\"math\">[x³/3−x]<sub>1</sub><sup>3</sup>=20/3</span>，故原积分等于 <span class=\"math\">2/3+20/3=22/3</span>。"
      }
    ],
    analysis: "绝对值使被积函数的表达式在 <span class=\"math\">x=1</span> 两侧不同。先找变号点再分段，就能在每段内去掉绝对值并直接使用基本积分公式。",
    pitfalls: [
      "不讨论符号，直接把 <span class=\"math\">|x²−1|</span> 当成 <span class=\"math\">x²−1</span> 在整个区间上积分。",
      "在 <span class=\"math\">[0,1]</span> 上去绝对值时漏掉整体负号，误写为 <span class=\"math\">x²−1</span>。"
    ]
  },
  {
    id: "ORG-DEF-003",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["midterm"],
    type: "计算题",
    difficulty: 2,
    time: 7,
    title: "代数换元并同步改写上下限",
    source: "高数上册原创专项",
    tags: ["第一类换元法", "根式积分", "换元换限"],
    stem: "计算 <span class=\"math\">∫<sub>0</sub><sup>1</sup>x³/√(1+x²)dx</span>。",
    answer: "<span class=\"math\">(2−√2)/3</span>。",
    steps: [
      {
        title: "选择换元并变换积分限",
        content: "令 <span class=\"math\">t=1+x²</span>，则 <span class=\"math\">dt=2x dx</span>，且 <span class=\"math\">x²=t−1</span>。当 <span class=\"math\">x=0</span> 时 <span class=\"math\">t=1</span>，当 <span class=\"math\">x=1</span> 时 <span class=\"math\">t=2</span>，所以新上下限依次为 <span class=\"math\">1,2</span>。"
      },
      {
        title: "化为幂函数积分并求值",
        content: "利用 <span class=\"math\">x³dx=x²·x dx=(t−1)dt/2</span>，原式 <span class=\"math\">=(1/2)∫<sub>1</sub><sup>2</sup>(t<sup>1/2</sup>−t<sup>−1/2</sup>)dt=[t<sup>3/2</sup>/3−t<sup>1/2</sup>]<sub>1</sub><sup>2</sup>=(2−√2)/3</span>。"
      }
    ],
    analysis: "根式中的 <span class=\"math\">1+x²</span> 与外部的 <span class=\"math\">x dx</span> 构成导数配对，故选 <span class=\"math\">t=1+x²</span>。换成关于 <span class=\"math\">t</span> 的定积分后必须同步换限，不能再沿用 <span class=\"math\">0,1</span>。",
    pitfalls: [
      "换元后仍把上下限写成 <span class=\"math\">0,1</span>，混用了原变量与新变量的积分限。",
      "把 <span class=\"math\">x³dx</span> 直接换成 <span class=\"math\">dt/2</span>，漏掉剩余的 <span class=\"math\">x²=t−1</span>。"
    ]
  },
  {
    id: "ORG-DEF-004",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["midterm"],
    type: "计算题",
    difficulty: 2,
    time: 6,
    title: "三角换元中的反向上下限",
    source: "高数上册原创专项",
    tags: ["换元积分法", "三角函数", "上下限方向"],
    stem: "计算 <span class=\"math\">∫<sub>0</sub><sup>π/2</sup>sin³x cos²x dx</span>。",
    answer: "<span class=\"math\">2/15</span>。",
    steps: [
      {
        title: "留出一个正弦因子凑微分",
        content: "令 <span class=\"math\">u=cos x</span>，则 <span class=\"math\">du=−sin x dx</span>，且 <span class=\"math\">sin²x=1−u²</span>。当 <span class=\"math\">x=0</span> 时 <span class=\"math\">u=1</span>，当 <span class=\"math\">x=π/2</span> 时 <span class=\"math\">u=0</span>，因此换元后的积分限是从 <span class=\"math\">1</span> 到 <span class=\"math\">0</span>。"
      },
      {
        title: "处理反向积分限并计算",
        content: "原式 <span class=\"math\">=−∫<sub>1</sub><sup>0</sup>(u²−u⁴)du=∫<sub>0</sub><sup>1</sup>(u²−u⁴)du=[u³/3−u⁵/5]<sub>0</sub><sup>1</sup>=1/3−1/5=2/15</span>。"
      }
    ],
    analysis: "正弦因子的次数为奇数，留出一个 <span class=\"math\">sin x dx</span> 凑成 <span class=\"math\">−du</span>，其余因子都能由 <span class=\"math\">cos x</span> 表示。保留反向上下限再调整符号，可清楚检查换元过程。",
    pitfalls: [
      "把新上下限机械写成 <span class=\"math\">0,π/2</span>，没有代入 <span class=\"math\">u=cos x</span>。",
      "既保留从 <span class=\"math\">1</span> 到 <span class=\"math\">0</span> 的积分限，又在交换上下限时漏改负号，造成最终符号错误。"
    ]
  },
  {
    id: "ORG-DEF-005",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: [],
    type: "计算题",
    difficulty: 2,
    time: 6,
    title: "奇偶性化简对称区间积分",
    source: "高数上册原创专项",
    tags: ["对称区间", "奇偶性", "单位圆面积"],
    stem: "计算 <span class=\"math\">∫<sub>−1</sub><sup>1</sup>[x³/(2+x²)+√(1−x²)]dx</span>。",
    answer: "<span class=\"math\">π/2</span>。",
    steps: [
      {
        title: "拆分并识别奇函数",
        content: "函数 <span class=\"math\">x³/(2+x²)</span> 是奇函数，故它在对称区间 <span class=\"math\">[−1,1]</span> 上的积分为 <span class=\"math\">0</span>；而 <span class=\"math\">√(1−x²)</span> 是偶函数。原式化为 <span class=\"math\">2∫<sub>0</sub><sup>1</sup>√(1−x²)dx</span>。"
      },
      {
        title: "利用几何意义求剩余积分",
        content: "<span class=\"math\">y=√(1−x²)</span> 是单位圆的上半部分，所以 <span class=\"math\">∫<sub>−1</sub><sup>1</sup>√(1−x²)dx</span> 等于上半圆面积 <span class=\"math\">π/2</span>，即原积分值为 <span class=\"math\">π/2</span>。"
      }
    ],
    analysis: "区间关于原点对称，应先检查各项奇偶性。这样可以直接消去不易求原函数的第一项，再把剩余根式积分识别为半圆面积，避免不必要的三角换元。",
    pitfalls: [
      "只看到根式项是偶函数，就把整个被积函数误判为偶函数。",
      "把上半圆面积误记为整圆面积 <span class=\"math\">π</span>，使结果扩大为原来的两倍。"
    ]
  },
  {
    id: "ORG-DEF-006",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["final"],
    type: "计算题",
    difficulty: 3,
    time: 8,
    title: "配对换元利用被积函数互补性",
    source: "高数上册原创专项",
    tags: ["对称性", "倒代换", "配对求和"],
    stem: "设 <span class=\"math\">I=∫<sub>−1</sub><sup>1</sup>x²/(1+e<sup>x</sup>)dx</span>，求 <span class=\"math\">I</span>。",
    answer: "<span class=\"math\">I=1/3</span>。",
    steps: [
      {
        title: "作相反数代换得到另一表达式",
        content: "令 <span class=\"math\">u=−x</span>，换元后积分限由 <span class=\"math\">1,−1</span> 经负号恢复为 <span class=\"math\">−1,1</span>，并将积分变量仍记为 <span class=\"math\">x</span>，得 <span class=\"math\">I=∫<sub>−1</sub><sup>1</sup>x²/(1+e<sup>−x</sup>)dx</span>。"
      },
      {
        title: "两式相加消去指数分母",
        content: "因为 <span class=\"math\">1/(1+e<sup>x</sup>)+1/(1+e<sup>−x</sup>)=1</span>，所以 <span class=\"math\">2I=∫<sub>−1</sub><sup>1</sup>x²dx=[x³/3]<sub>−1</sub><sup>1</sup>=2/3</span>，从而 <span class=\"math\">I=1/3</span>。"
      }
    ],
    analysis: "直接寻找该被积函数的初等原函数并不合适。相反数代换保持区间和因子 <span class=\"math\">x²</span> 不变，同时使两个指数分母形成和为 <span class=\"math\">1</span> 的配对，因此采用对称求和。",
    pitfalls: [
      "把 <span class=\"math\">x²/(1+e<sup>x</sup>)</span> 误判为偶函数，直接写成半区间积分的两倍。",
      "将两个表达式相加后忘记左边是 <span class=\"math\">2I</span>，因而把答案误写为 <span class=\"math\">2/3</span>。"
    ]
  },
  {
    id: "ORG-DEF-007",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["midterm"],
    type: "计算题",
    difficulty: 2,
    time: 7,
    title: "幂函数与指数函数的分部积分",
    source: "高数上册原创专项",
    tags: ["分部积分", "指数函数", "降次"],
    stem: "计算 <span class=\"math\">I=∫<sub>0</sub><sup>1</sup>x²e<sup>x</sup>dx</span>。",
    answer: "<span class=\"math\">I=e−2</span>。",
    steps: [
      {
        title: "第一次分部积分降低幂次",
        content: "取 <span class=\"math\">u=x²，dv=e<sup>x</sup>dx</span>，则 <span class=\"math\">I=[x²e<sup>x</sup>]<sub>0</sub><sup>1</sup>−2∫<sub>0</sub><sup>1</sup>xe<sup>x</sup>dx=e−2J</span>，其中 <span class=\"math\">J=∫<sub>0</sub><sup>1</sup>xe<sup>x</sup>dx</span>。"
      },
      {
        title: "再次分部积分并回代",
        content: "<span class=\"math\">J=[xe<sup>x</sup>]<sub>0</sub><sup>1</sup>−∫<sub>0</sub><sup>1</sup>e<sup>x</sup>dx=e−(e−1)=1</span>。因此 <span class=\"math\">I=e−2J=e−2</span>。"
      }
    ],
    analysis: "幂函数求导会降次，而指数函数积分后形式不变，所以连续选择幂函数为 <span class=\"math\">u</span>，两次分部积分后即可化为基本积分。",
    pitfalls: [
      "第二次分部积分时漏掉公式中的减号，导致 <span class=\"math\">J</span> 计算错误。",
      "若使用原函数 <span class=\"math\">e<sup>x</sup>(x²−2x+2)</span>，在下限 <span class=\"math\">0</span> 处的值是 <span class=\"math\">2</span>，不能当作 <span class=\"math\">0</span>。"
    ]
  },
  {
    id: "ORG-DEF-008",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: [],
    type: "计算题",
    difficulty: 2,
    time: 6,
    title: "对数因子的一次分部积分",
    source: "高数上册原创专项",
    tags: ["分部积分", "对数函数", "边界项"],
    stem: "计算 <span class=\"math\">∫<sub>1</sub><sup>e</sup>x ln x dx</span>。",
    answer: "<span class=\"math\">(e²+1)/4</span>。",
    steps: [
      {
        title: "对对数因子求导",
        content: "取 <span class=\"math\">u=ln x，dv=x dx</span>，则 <span class=\"math\">du=dx/x，v=x²/2</span>。原式 <span class=\"math\">=[(x²/2)ln x]<sub>1</sub><sup>e</sup>−(1/2)∫<sub>1</sub><sup>e</sup>x dx</span>。"
      },
      {
        title: "计算边界项和剩余积分",
        content: "边界项为 <span class=\"math\">e²/2</span>，剩余部分为 <span class=\"math\">−(1/2)·[x²/2]<sub>1</sub><sup>e</sup>=−(e²−1)/4</span>，相加得 <span class=\"math\">e²/2−(e²−1)/4=(e²+1)/4</span>。"
      }
    ],
    analysis: "对数函数求导后会变成幂函数，故把 <span class=\"math\">ln x</span> 选为 <span class=\"math\">u</span>，可将含对数的积分转化为普通多项式积分，只需一次分部积分。",
    pitfalls: [
      "误记 <span class=\"math\">(ln x)′=1/x</span>，使剩余积分无法化简。",
      "边界项在下限虽为 <span class=\"math\">0</span>，但剩余积分在下限并不为 <span class=\"math\">0</span>；漏代会误得 <span class=\"math\">e²/4</span>。"
    ]
  },
  {
    id: "ORG-DEF-009",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["final"],
    type: "计算题",
    difficulty: 3,
    time: 8,
    title: "循环型分部积分求定积分",
    source: "高数上册原创专项",
    tags: ["分部积分", "循环积分", "指数与三角函数"],
    stem: "计算 <span class=\"math\">I=∫<sub>0</sub><sup>π/2</sup>e<sup>x</sup>sin x dx</span>。",
    answer: "<span class=\"math\">I=(e<sup>π/2</sup>+1)/2</span>。",
    steps: [
      {
        title: "连续两次分部积分",
        content: "记 <span class=\"math\">a=π/2，J=∫<sub>0</sub><sup>a</sup>e<sup>x</sup>cos x dx</span>。第一次分部积分得 <span class=\"math\">I=[e<sup>x</sup>sin x]<sub>0</sub><sup>a</sup>−J=e<sup>a</sup>−J</span>；对 <span class=\"math\">J</span> 再分部积分，得 <span class=\"math\">J=[e<sup>x</sup>cos x]<sub>0</sub><sup>a</sup>+I=−1+I</span>。"
      },
      {
        title: "解关于原积分的方程",
        content: "代入可得 <span class=\"math\">I=e<sup>a</sup>−(I−1)=e<sup>a</sup>+1−I</span>，故 <span class=\"math\">2I=e<sup>a</sup>+1</span>，即 <span class=\"math\">I=(e<sup>π/2</sup>+1)/2</span>。"
      }
    ],
    analysis: "指数函数与三角函数在求导、积分时都保持同类型，两次分部积分后原积分会重新出现。此时应把它作为未知量解方程，而不是继续无限分部积分。",
    pitfalls: [
      "第二次分部积分符号写错，把 <span class=\"math\">J=I−1</span> 误写成 <span class=\"math\">J=−I−1</span>。",
      "看到原积分重新出现就以为计算陷入循环，未通过移项求解 <span class=\"math\">I</span>。"
    ]
  },
  {
    id: "ORG-DEF-010",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["midterm"],
    type: "计算题",
    difficulty: 2,
    time: 5,
    title: "变上限与变下限同时求导",
    source: "高数上册原创专项",
    tags: ["变上限函数", "微积分基本定理", "链式法则"],
    stem: "设 <span class=\"math\">F(x)=∫<sub>x</sub><sup>x²</sup>ln(1+t²)dt</span>（<span class=\"math\">x&gt;0</span>），求 <span class=\"math\">F′(x)</span> 与 <span class=\"math\">F′(1)</span>。",
    answer: "<span class=\"math\">F′(x)=2x ln(1+x⁴)−ln(1+x²)</span>，<span class=\"math\">F′(1)=ln 2</span>。",
    steps: [
      {
        title: "使用上下限均可微的求导公式",
        content: "若 <span class=\"math\">F(x)=∫<sub>α(x)</sub><sup>β(x)</sup>f(t)dt</span>，则 <span class=\"math\">F′(x)=f(β(x))β′(x)−f(α(x))α′(x)</span>。本题 <span class=\"math\">β(x)=x²，α(x)=x</span>。"
      },
      {
        title: "代入并计算指定点的导数",
        content: "因此 <span class=\"math\">F′(x)=ln(1+x⁴)·2x−ln(1+x²)</span>。令 <span class=\"math\">x=1</span>，得 <span class=\"math\">F′(1)=2ln 2−ln 2=ln 2</span>。"
      }
    ],
    analysis: "被积函数连续，且上下限都是可微函数，直接套用变限积分求导公式即可。先求原函数既无必要，也会增加计算难度。",
    pitfalls: [
      "上限代入后漏乘 <span class=\"math\">(x²)′=2x</span>。",
      "把上限处的 <span class=\"math\">t²</span> 误写为 <span class=\"math\">x²</span> 而非 <span class=\"math\">x⁴</span>，或忘记下限项前的减号。"
    ]
  },
  {
    id: "ORG-DEF-011",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["midterm"],
    type: "解答题",
    difficulty: 2,
    time: 6,
    title: "由积分等式还原连续函数",
    source: "高数上册原创专项",
    tags: ["变上限函数", "微积分基本定理", "积分等式"],
    stem: "已知 <span class=\"math\">f</span> 在 <span class=\"math\">R</span> 上连续，且对任意 <span class=\"math\">x</span> 都有 <span class=\"math\">∫<sub>0</sub><sup>x</sup>f(t)dt=x³−x+sin x</span>。求 <span class=\"math\">f(x)</span>、<span class=\"math\">f(0)</span>，并计算 <span class=\"math\">∫<sub>0</sub><sup>π</sup>f(x)dx</span>。",
    answer: "<span class=\"math\">f(x)=3x²−1+cos x</span>，<span class=\"math\">f(0)=0</span>，<span class=\"math\">∫<sub>0</sub><sup>π</sup>f(x)dx=π³−π</span>。",
    steps: [
      {
        title: "对积分等式两边求导",
        content: "由 <span class=\"math\">f</span> 连续及微积分基本定理，对 <span class=\"math\">x</span> 求导得 <span class=\"math\">f(x)=(x³−x+sin x)′=3x²−1+cos x</span>，所以 <span class=\"math\">f(0)=−1+1=0</span>。"
      },
      {
        title: "直接利用原等式求指定积分",
        content: "在原等式中令 <span class=\"math\">x=π</span>，无需重新逐项积分，即得 <span class=\"math\">∫<sub>0</sub><sup>π</sup>f(t)dt=π³−π+sinπ=π³−π</span>。积分变量改名不影响结果。"
      }
    ],
    analysis: "左边正是以 <span class=\"math\">f</span> 为被积函数的变上限积分，求导可直接还原 <span class=\"math\">f</span>。最后一问又恰是原等式左边的特值，回代比对已求函数再积分更简洁。",
    pitfalls: [
      "求导时把 <span class=\"math\">cos x</span> 误写为 <span class=\"math\">−cos x</span>，或把 <span class=\"math\">sin x</span> 的导数符号写错。",
      "计算 <span class=\"math\">f(0)</span> 时漏掉 <span class=\"math\">cos 0=1</span>，误得 <span class=\"math\">−1</span>。"
    ]
  },
  {
    id: "ORG-DEF-012",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["final"],
    type: "解答题",
    difficulty: 3,
    time: 10,
    title: "变上限函数的单调性与最值",
    source: "高数上册原创专项",
    tags: ["变上限函数", "单调性", "极值与最值"],
    stem: "设 <span class=\"math\">F(x)=∫<sub>0</sub><sup>x</sup>(t−1)(t−2)dt</span>（<span class=\"math\">0≤x≤3</span>）。求 <span class=\"math\">F</span> 的单调区间与极值，并求它在 <span class=\"math\">[0,3]</span> 上的最大值和最小值。",
    answer: "<span class=\"math\">F</span> 在 <span class=\"math\">[0,1]</span>、<span class=\"math\">[2,3]</span> 上单调增加，在 <span class=\"math\">[1,2]</span> 上单调减少；在 <span class=\"math\">x=1</span> 处取极大值 <span class=\"math\">5/6</span>，在 <span class=\"math\">x=2</span> 处取极小值 <span class=\"math\">2/3</span>。闭区间上的最大值为 <span class=\"math\">F(3)=3/2</span>，最小值为 <span class=\"math\">F(0)=0</span>。",
    steps: [
      {
        title: "由导数符号判断单调性和极值",
        content: "由微积分基本定理，<span class=\"math\">F′(x)=(x−1)(x−2)</span>。故 <span class=\"math\">F′&gt;0</span> 在 <span class=\"math\">(0,1)∪(2,3)</span> 上成立，<span class=\"math\">F′&lt;0</span> 在 <span class=\"math\">(1,2)</span> 上成立，从而得到所述单调区间；导数在 <span class=\"math\">x=1</span> 处由正变负，在 <span class=\"math\">x=2</span> 处由负变正。"
      },
      {
        title: "求出函数表达式",
        content: "积分得 <span class=\"math\">F(x)=∫<sub>0</sub><sup>x</sup>(t²−3t+2)dt=x³/3−3x²/2+2x</span>，所以 <span class=\"math\">F(1)=5/6</span>，<span class=\"math\">F(2)=2/3</span>，分别对应极大值和极小值。"
      },
      {
        title: "比较驻点与区间端点",
        content: "还需计算 <span class=\"math\">F(0)=0，F(3)=9−27/2+6=3/2</span>。比较 <span class=\"math\">0,5/6,2/3,3/2</span>，得闭区间最大值为 <span class=\"math\">3/2</span>，最小值为 <span class=\"math\">0</span>。"
      }
    ],
    analysis: "单调性只需变限积分求导，不必先算 <span class=\"math\">F(x)</span>；求函数值时再积分更直接。闭区间最值可能出现在端点，因此必须把端点与内部驻点一起比较。",
    pitfalls: [
      "把被积函数的零点当成 <span class=\"math\">F</span> 的零点，而不是 <span class=\"math\">F′</span> 的零点。",
      "只比较两个极值，遗漏端点 <span class=\"math\">x=0,3</span>，从而把全局最值误报为 <span class=\"math\">5/6</span> 与 <span class=\"math\">2/3</span>。"
    ]
  },
  {
    id: "ORG-DEF-013",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["midterm"],
    type: "解答题",
    difficulty: 2,
    time: 7,
    title: "两条抛物线围成区域的面积",
    source: "高数上册原创专项",
    tags: ["平面面积", "交点", "上减下"],
    stem: "求由曲线 <span class=\"math\">y=x²−2x</span> 与 <span class=\"math\">y=2x−x²</span> 围成的平面区域面积。",
    answer: "<span class=\"math\">A=8/3</span>。",
    steps: [
      {
        title: "确定交点和上下函数",
        content: "联立 <span class=\"math\">x²−2x=2x−x²</span>，得 <span class=\"math\">2x(x−2)=0</span>，所以交点横坐标为 <span class=\"math\">0,2</span>。在 <span class=\"math\">[0,2]</span> 上，两函数之差 <span class=\"math\">(2x−x²)−(x²−2x)=2x(2−x)≥0</span>，故前者为上边界。"
      },
      {
        title: "列面积积分并计算",
        content: "<span class=\"math\">A=∫<sub>0</sub><sup>2</sup>(4x−2x²)dx=[2x²−(2/3)x³]<sub>0</sub><sup>2</sup>=8−16/3=8/3</span>。"
      }
    ],
    analysis: "面积问题应先确定封闭区间的两个端点，再判断谁在上、谁在下。把差式因式分解可同时验证符号，避免只凭开口方向猜测。",
    pitfalls: [
      "解交点方程时只取 <span class=\"math\">x=2</span>，遗漏 <span class=\"math\">x=0</span>，无法确定完整积分区间。",
      "把被积函数写成“下减上”，得到负面积 <span class=\"math\">−8/3</span> 后未检查几何意义。"
    ]
  },
  {
    id: "ORG-DEF-014",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["final"],
    type: "解答题",
    difficulty: 2,
    time: 8,
    title: "跨象限曲线与直线围成的面积",
    source: "高数上册原创专项",
    tags: ["平面面积", "抛物线与直线", "定积分应用"],
    stem: "求由抛物线 <span class=\"math\">y=x²</span> 与直线 <span class=\"math\">y=2x+3</span> 所围区域的面积。",
    answer: "<span class=\"math\">A=32/3</span>。",
    steps: [
      {
        title: "求交点并判断直线在上方",
        content: "由 <span class=\"math\">x²=2x+3</span> 得 <span class=\"math\">(x−3)(x+1)=0</span>，交点横坐标为 <span class=\"math\">−1,3</span>。在 <span class=\"math\">[−1,3]</span> 上，<span class=\"math\">2x+3−x²=−(x−3)(x+1)≥0</span>，所以直线为上边界。"
      },
      {
        title: "计算上减下的定积分",
        content: "<span class=\"math\">A=∫<sub>−1</sub><sup>3</sup>(2x+3−x²)dx=[x²+3x−x³/3]<sub>−1</sub><sup>3</sup>=9−(−5/3)=32/3</span>。"
      }
    ],
    analysis: "先用交点确定积分区间，再用差式的因式形式判断上下关系。面积始终由非负的“上函数减下函数”积分得到，与区域是否跨越不同象限无关。",
    pitfalls: [
      "凭图形只取第一象限部分，把积分区间误写为 <span class=\"math\">[0,3]</span>，漏掉 <span class=\"math\">[−1,0]</span> 上的区域。",
      "代入下限 <span class=\"math\">−1</span> 时漏掉括号，误算 <span class=\"math\">x³/3</span> 或整个下限函数值的符号。"
    ]
  },
  {
    id: "ORG-DEF-015",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["final"],
    type: "解答题",
    difficulty: 2,
    time: 7,
    title: "两曲线之间区域绕横轴旋转",
    source: "高数上册原创专项",
    tags: ["旋转体体积", "垫圈法", "圆环截面"],
    stem: "由 <span class=\"math\">y=x</span> 与 <span class=\"math\">y=x²</span> 围成的区域绕 <span class=\"math\">x</span> 轴旋转一周，求所得旋转体体积。",
    answer: "<span class=\"math\">V=2π/15</span>。",
    steps: [
      {
        title: "确定截面外半径与内半径",
        content: "两曲线交于 <span class=\"math\">x=0,1</span>，且在 <span class=\"math\">[0,1]</span> 上 <span class=\"math\">x≥x²≥0</span>。垂直于 <span class=\"math\">x</span> 轴的截面为圆环，外半径 <span class=\"math\">R=x</span>，内半径 <span class=\"math\">r=x²</span>。"
      },
      {
        title: "使用垫圈法求体积",
        content: "圆环面积为 <span class=\"math\">π(R²−r²)=π(x²−x⁴)</span>，故 <span class=\"math\">V=π∫<sub>0</sub><sup>1</sup>(x²−x⁴)dx=π(1/3−1/5)=2π/15</span>。"
      }
    ],
    analysis: "区域不直接贴着旋转轴，旋转后截面有孔，应采用垫圈法。关键是分别平方外、内半径后相减，而不是先相减再平方。",
    pitfalls: [
      "把圆环面积误写为 <span class=\"math\">π(x−x²)²</span>，混淆“半径平方之差”与“半径之差的平方”。",
      "未判断 <span class=\"math\">x≥x²</span>，把内外半径颠倒，导致截面面积写成负数。"
    ]
  },
  {
    id: "ORG-DEF-016",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["final"],
    type: "解答题",
    difficulty: 3,
    time: 8,
    title: "绕纵轴旋转的垫圈法",
    source: "高数上册原创专项",
    tags: ["旋转体体积", "绕y轴", "垫圈法"],
    stem: "第一象限内由 <span class=\"math\">y=x²</span>、<span class=\"math\">x=1</span> 与 <span class=\"math\">y=0</span> 围成的区域绕 <span class=\"math\">y</span> 轴旋转，求旋转体体积。",
    answer: "<span class=\"math\">V=π/2</span>。",
    steps: [
      {
        title: "改用水平切片并确定半径",
        content: "区域可写为 <span class=\"math\">0≤y≤1，√y≤x≤1</span>。垂直于 <span class=\"math\">y</span> 轴的截面是圆环，其外半径为 <span class=\"math\">1</span>，内半径为曲线到 <span class=\"math\">y</span> 轴的距离 <span class=\"math\">√y</span>。"
      },
      {
        title: "对 y 积分求体积",
        content: "截面面积为 <span class=\"math\">π[1²−(√y)²]=π(1−y)</span>，所以 <span class=\"math\">V=π∫<sub>0</sub><sup>1</sup>(1−y)dy=π[y−y²/2]<sub>0</sub><sup>1</sup>=π/2</span>。"
      }
    ],
    analysis: "旋转轴是 <span class=\"math\">y</span> 轴，采用水平切片能让截面直接成为圆环。此时半径必须由水平距离 <span class=\"math\">x</span> 表示，积分变量也相应改为 <span class=\"math\">y</span>。",
    pitfalls: [
      "仍沿用绕 <span class=\"math\">x</span> 轴的公式 <span class=\"math\">π∫y²dx</span>，没有根据旋转轴改变截面。",
      "把曲线 <span class=\"math\">y=x²</span> 反解错，误将内半径写成 <span class=\"math\">y²</span> 而不是 <span class=\"math\">√y</span>。"
    ]
  },
  {
    id: "ORG-DEF-017",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["final"],
    type: "计算题",
    difficulty: 4,
    time: 10,
    title: "含对数曲线的弧长计算",
    source: "高数上册原创专项",
    tags: ["弧长", "完全平方", "定积分应用"],
    stem: "求曲线 <span class=\"math\">y=x²/2−(1/4)ln x</span> 在 <span class=\"math\">1≤x≤e</span> 上的一段弧长。",
    answer: "<span class=\"math\">L=(2e²−1)/4</span>。",
    steps: [
      {
        title: "求导并把弧长根式化为完全平方",
        content: "<span class=\"math\">y′=x−1/(4x)</span>，所以 <span class=\"math\">1+(y′)²=1+x²−1/2+1/(16x²)=x²+1/2+1/(16x²)=[x+1/(4x)]²</span>。"
      },
      {
        title: "代入弧长公式并积分",
        content: "在 <span class=\"math\">[1,e]</span> 上有 <span class=\"math\">x+1/(4x)&gt;0</span>，故 <span class=\"math\">L=∫<sub>1</sub><sup>e</sup>√[1+(y′)²]dx=∫<sub>1</sub><sup>e</sup>[x+1/(4x)]dx=[x²/2+(1/4)ln x]<sub>1</sub><sup>e</sup>=e²/2−1/4=(2e²−1)/4</span>。"
      }
    ],
    analysis: "弧长公式的难点通常在根式。这里导数平方后与 <span class=\"math\">1</span> 合并恰成完全平方，因此先整理 <span class=\"math\">1+(y′)²</span>，比对根式直接换元更有效。",
    pitfalls: [
      "把弧长公式误写为 <span class=\"math\">∫√(1+y′)dx</span> 或 <span class=\"math\">∫(1+y′²)dx</span>，漏掉正确的平方与根号结构。",
      "开平方时不检查符号；一般应写绝对值，本题须利用 <span class=\"math\">x&gt;0</span> 才能直接去掉。"
    ]
  },
  {
    id: "ORG-DEF-018",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["final"],
    type: "解答题",
    difficulty: 3,
    time: 7,
    title: "无穷区间上的指数衰减积分",
    source: "高数上册原创专项",
    tags: ["反常积分", "无穷区间", "收敛性", "分部积分"],
    stem: "判断反常积分 <span class=\"math\">∫<sub>0</sub><sup>+∞</sup>xe<sup>−x</sup>dx</span> 的敛散性；若收敛，求其值。",
    answer: "该积分收敛，且 <span class=\"math\">∫<sub>0</sub><sup>+∞</sup>xe<sup>−x</sup>dx=1</span>。",
    steps: [
      {
        title: "先计算有限区间上的截断积分",
        content: "对任意 <span class=\"math\">R&gt;0</span>，由分部积分得 <span class=\"math\">∫xe<sup>−x</sup>dx=−(x+1)e<sup>−x</sup>+C</span>，因而 <span class=\"math\">I(R)=∫<sub>0</sub><sup>R</sup>xe<sup>−x</sup>dx=[−(x+1)e<sup>−x</sup>]<sub>0</sub><sup>R</sup>=1−(R+1)e<sup>−R</sup></span>。"
      },
      {
        title: "取截断上限的极限",
        content: "因为 <span class=\"math\">lim<sub>R→+∞</sub>(R+1)e<sup>−R</sup>=0</span>，所以 <span class=\"math\">lim<sub>R→+∞</sub>I(R)=1</span>。该极限为有限数，故原反常积分收敛且值为 <span class=\"math\">1</span>。"
      }
    ],
    analysis: "无穷区间积分必须转化为有限区间积分的极限。被积函数含幂函数与指数函数，截断后使用一次分部积分即可求值，同时由极限存在完成收敛性证明。",
    pitfalls: [
      "直接把 <span class=\"math\">+∞</span> 当作普通上限代入，不写截断积分与极限过程。",
      "原函数符号写错，或在边界项中漏掉下限贡献 <span class=\"math\">1</span>，导致结果变成负数。"
    ]
  },
  {
    id: "ORG-DEF-019",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["final"],
    type: "解答题",
    difficulty: 3,
    time: 8,
    title: "端点无界但可积的对数积分",
    source: "高数上册原创专项",
    tags: ["反常积分", "瑕积分", "端点极限", "收敛性"],
    stem: "判断反常积分 <span class=\"math\">∫<sub>0</sub><sup>1</sup>ln x dx</span> 的敛散性；若收敛，求其值。",
    answer: "该积分收敛，且积分值为 <span class=\"math\">−1</span>。",
    steps: [
      {
        title: "避开下端点并计算截断积分",
        content: "被积函数在 <span class=\"math\">x=0</span> 处无界。对 <span class=\"math\">0&lt;ε&lt;1</span>，有 <span class=\"math\">∫ln x dx=x ln x−x+C</span>，故 <span class=\"math\">I(ε)=∫<sub>ε</sub><sup>1</sup>ln x dx=[x ln x−x]<sub>ε</sub><sup>1</sup>=−1−εln ε+ε</span>。"
      },
      {
        title: "验证瑕点极限为有限数",
        content: "利用 <span class=\"math\">lim<sub>ε→0+</sub>εln ε=0</span>，得 <span class=\"math\">lim<sub>ε→0+</sub>I(ε)=−1</span>。极限有限，所以原瑕积分收敛，其值为 <span class=\"math\">−1</span>。"
      }
    ],
    analysis: "虽然 <span class=\"math\">ln x→−∞</span>，但函数无界并不自动意味着积分发散。按瑕积分定义截去下端点，再利用对数函数的原函数和 <span class=\"math\">εln ε</span> 的极限，可同时判定敛散性并求值。",
    pitfalls: [
      "仅因被积函数在 <span class=\"math\">0</span> 附近无界，就直接断言积分发散。",
      "把 <span class=\"math\">ln 0</span> 当作有限数代入，或未证明就丢掉关键项 <span class=\"math\">εln ε</span>。"
    ]
  },
  {
    id: "ORG-DEF-020",
    course: "calculus",
    chapter: "definite",
    kind: "sync",
    paper: ["final"],
    type: "证明题",
    difficulty: 4,
    time: 8,
    title: "内部瑕点导致对称积分发散",
    source: "高数上册原创专项",
    tags: ["反常积分", "内部瑕点", "发散", "Cauchy主值"],
    stem: "判断反常积分 <span class=\"math\">∫<sub>−1</sub><sup>1</sup>dx/x</span> 是否收敛，并说明理由。",
    answer: "该反常积分发散，没有通常意义下的积分值；虽然对称截断所得的 Cauchy 主值为 <span class=\"math\">0</span>，但它不等于原反常积分收敛。",
    steps: [
      {
        title: "在内部瑕点处拆分积分",
        content: "<span class=\"math\">x=0</span> 是积分区间内部的瑕点。按定义，原积分收敛要求 <span class=\"math\">∫<sub>−1</sub><sup>0</sup>dx/x</span> 与 <span class=\"math\">∫<sub>0</sub><sup>1</sup>dx/x</span> 两部分分别收敛。"
      },
      {
        title: "证明右侧部分已经发散",
        content: "对 <span class=\"math\">0&lt;ε&lt;1</span>，有 <span class=\"math\">∫<sub>ε</sub><sup>1</sup>dx/x=−ln ε→+∞</span>（<span class=\"math\">ε→0+</span>），故 <span class=\"math\">∫<sub>0</sub><sup>1</sup>dx/x</span> 发散，原反常积分也随之发散。"
      },
      {
        title: "辨析对称抵消与主值",
        content: "若强行采用相同的对称截断，则 <span class=\"math\">∫<sub>−1</sub><sup>−ε</sup>dx/x+∫<sub>ε</sub><sup>1</sup>dx/x=ln ε−ln ε=0</span>，这只是 Cauchy 主值。通常定义不允许用两侧不同趋势的无穷大量相互抵消。"
      }
    ],
    analysis: "内部瑕点必须把积分拆开，并分别检查左右极限。被积函数为奇函数只能用于常义积分或已经确认收敛的情形，不能在发散积分上利用对称性作抵消。",
    pitfalls: [
      "直接把原函数 <span class=\"math\">ln|x|</span> 在 <span class=\"math\">−1,1</span> 两端代入，以 <span class=\"math\">0−0=0</span> 误判积分收敛。",
      "把 Cauchy 主值 <span class=\"math\">0</span> 当成通常反常积分的值，忽略两侧积分必须独立收敛的要求。"
    ]
  },
{
    id: 'ORG-GEO-001', course: 'calculus', chapter: 'geometry', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 1, time: 6,
    title: '向量点积、叉积与混合积的联合计算', source: '高数上册原创专项', tags: ['向量点积', '向量叉积', '混合积', '平行六面体体积'],
    stem: '给定向量 <span class="math">a=(1,2,−1)，b=(2,0,1)，c=(1,1,2)</span>。求 <span class="math">a·b</span>、<span class="math">a×b</span>、<span class="math">(a×b)·c</span>，并求以 <span class="math">a,b,c</span> 为相邻棱的平行六面体体积及 <span class="math">a,b</span> 夹角的余弦。',
    answer: '<span class="math">a·b=1，a×b=(2,−3,−4)，(a×b)·c=−9</span>；平行六面体体积为 <span class="math">9</span>，夹角余弦为 <span class="math">1/√30</span>。',
    steps: [
      { title: '计算点积与夹角余弦', content: '<span class="math">a·b=1·2+2·0+(−1)·1=1</span>。又 <span class="math">|a|=√6，|b|=√5</span>，故 <span class="math">cosθ=(a·b)/(|a||b|)=1/√30</span>。' },
      { title: '按分量计算叉积', content: '由行列式展开，<span class="math">a×b=(2·1−(−1)·0，(−1)·2−1·1，1·0−2·2)=(2,−3,−4)</span>。' },
      { title: '计算混合积并取体积', content: '<span class="math">(a×b)·c=2·1+(−3)·1+(−4)·2=−9</span>。混合积是有向体积，而平行六面体的实际体积为其绝对值 <span class="math">|−9|=9</span>。' }
    ],
    analysis: '点积给出投影与夹角信息，叉积给出同时垂直于两个向量的有向面积向量，再与第三个向量作点积便得到有向体积。叉积的第二分量带有一次行列式展开的负号，是符号复核的重点。',
    pitfalls: ['把叉积第二分量误算为 <span class="math">3</span>，漏掉展开式中的负号。', '把混合积 <span class="math">−9</span> 直接作为几何体积，忘记取绝对值。', '夹角公式分母只写 <span class="math">|a||b|</span> 的平方和而不再开方，正确乘积为 <span class="math">√6·√5=√30</span>。']
  },
  {
    id: 'ORG-GEO-002', course: 'calculus', chapter: 'geometry', kind: 'sync', paper: ['midterm'], type: '解答题', difficulty: 2, time: 7,
    title: '由混合积判定三向量共面', source: '高数上册原创专项', tags: ['混合积', '向量共面', '线性表示'],
    stem: '设 <span class="math">a<sub>λ</sub>=(1,λ,0)，b=(2,−1,1)，c=(0,1,3)</span>。求使三向量共面的实数 <span class="math">λ</span>，并在此时把 <span class="math">a<sub>λ</sub></span> 表示为 <span class="math">b,c</span> 的线性组合。',
    answer: '<span class="math">λ=−2/3</span>，且 <span class="math">a<sub>−2/3</sub>=b/2−c/6</span>。',
    steps: [
      { title: '把共面条件化为混合积为零', content: '先算 <span class="math">b×c=(−4,−6,2)</span>，于是 <span class="math">a<sub>λ</sub>·(b×c)=(1,λ,0)·(−4,−6,2)=−4−6λ</span>。三向量共面当且仅当该混合积为零，故 <span class="math">λ=−2/3</span>。' },
      { title: '求线性组合系数', content: '设 <span class="math">a<sub>λ</sub>=αb+βc</span>。比较第一、第三分量得 <span class="math">2α=1，α+3β=0</span>，所以 <span class="math">α=1/2，β=−1/6</span>。' },
      { title: '核对第二分量', content: '代入后有 <span class="math">b/2−c/6=(1,−1/2,1/2)+(0,−1/6,−1/2)=(1,−2/3,0)</span>，恰为所求向量，表示无误。' }
    ],
    analysis: '混合积为零等价于三向量线性相关，也就是它们落在同一张过原点的平面内。由于 <span class="math">b,c</span> 不共线，共面后所求线性表示唯一；用两个分量求系数、再用剩余分量复核最稳妥。',
    pitfalls: ['把混合积为零误写成点积 <span class="math">a<sub>λ</sub>·b=0</span>，后者只表示两个向量垂直。', '将 <span class="math">−4−6λ=0</span> 解成 <span class="math">λ=2/3</span>，发生移项符号错误。', '求出组合系数后不核对第二分量，无法发现分量抄写或计算错误。']
  },
  {
    id: 'ORG-GEO-003', course: 'calculus', chapter: 'geometry', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 1, time: 6,
    title: '三点确定平面及点到平面的距离', source: '高数上册原创专项', tags: ['平面方程', '叉积', '点面距离'],
    stem: '已知 <span class="math">A(1,0,1)，B(2,1,0)，C(0,1,2)</span>。求过这三点的平面 <span class="math">Π</span> 的方程，并求点 <span class="math">D(3,−1,0)</span> 到 <span class="math">Π</span> 的距离。',
    answer: '平面方程为 <span class="math">x+z−2=0</span>，所求距离为 <span class="math">√2/2</span>。',
    steps: [
      { title: '用两个面内向量求法向量', content: '<span class="math">AB=(1,1,−1)，AC=(−1,1,1)</span>，所以 <span class="math">AB×AC=(2,0,2)</span>。它非零，三点不共线，可取法向量 <span class="math">n=(1,0,1)</span>。' },
      { title: '写出点法式并核对三点', content: '以 <span class="math">A</span> 为定点，得 <span class="math">(x−1)+(z−1)=0</span>，即 <span class="math">x+z−2=0</span>。代入 <span class="math">B,C</span> 分别有 <span class="math">2+0−2=0</span> 与 <span class="math">0+2−2=0</span>。' },
      { title: '代入点面距离公式', content: '<span class="math">d=|3+0−2|/√(1²+1²)=1/√2=√2/2</span>。' }
    ],
    analysis: '三点定平面的核心是先确认两个方向向量不共线，再用叉积构造公共法向量。平面方程化简后应逐一验点；距离公式中的常数项必须保留。',
    pitfalls: ['把 <span class="math">AB,AC</span> 的终点起点顺序混用，导致向量分量符号不一致。', '将法向量 <span class="math">(2,0,2)</span> 误当作平面的方向向量。', '计算距离时漏写法向量模长的平方根，误得分母 <span class="math">2</span>。']
  },
  {
    id: 'ORG-GEO-004', course: 'calculus', chapter: 'geometry', kind: 'sync', paper: ['midterm'], type: '解答题', difficulty: 2, time: 8,
    title: '空间直线与平面的交点和夹角', source: '高数上册原创专项', tags: ['空间直线', '线面交点', '线面角'],
    stem: '直线 <span class="math">L</span> 过点 <span class="math">A(1,−1,2)</span>，方向向量为 <span class="math">s=(2,1,−2)</span>。写出 <span class="math">L</span> 的参数方程与对称式方程，并求它与平面 <span class="math">Π:x+y+z=4</span> 的交点及所成锐角 <span class="math">φ</span>。',
    answer: '参数方程为 <span class="math">(x,y,z)=(1,−1,2)+t(2,1,−2)</span>，对称式为 <span class="math">(x−1)/2=y+1=(2−z)/2</span>；交点为 <span class="math">P(5,1,−2)</span>，且 <span class="math">sinφ=√3/9</span>，即 <span class="math">φ=arcsin(√3/9)</span>。',
    steps: [
      { title: '建立直线方程', content: '由点向式得 <span class="math">x=1+2t，y=−1+t，z=2−2t</span>。分别解出参数并令其相等，得 <span class="math">(x−1)/2=y+1=(2−z)/2</span>。' },
      { title: '代入平面求交点', content: '把参数方程代入平面，得 <span class="math">(1+2t)+(−1+t)+(2−2t)=2+t=4</span>，故 <span class="math">t=2</span>。代回得 <span class="math">P(5,1,−2)</span>，并且 <span class="math">5+1−2=4</span>。' },
      { title: '由法向量计算线面角', content: '平面法向量为 <span class="math">n=(1,1,1)</span>。线面角满足 <span class="math">sinφ=|s·n|/(|s||n|)=|2+1−2|/(3√3)=1/(3√3)=√3/9</span>。' }
    ],
    analysis: '参数方程最适合代入另一个方程求交点，对称式则便于观察方向分量。线面角是直线与其在平面内投影的夹角，与“方向向量和法向量的夹角”互余，因此公式中使用正弦。',
    pitfalls: ['把第三个对称式分母写成 <span class="math">2</span> 而分子仍写 <span class="math">z−2</span>，造成方向分量符号错误。', '将线面角公式误写成 <span class="math">cosφ=|s·n|/(|s||n|)</span>，混淆线面角与线法角。', '求出 <span class="math">t=2</span> 后只写参数值，没有代回给出交点坐标。']
  },
  {
    id: 'ORG-GEO-005', course: 'calculus', chapter: 'geometry', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 3, time: 10,
    title: '异面直线的判定、公垂线方向与距离', source: '高数上册原创专项', tags: ['异面直线', '混合积', '公垂线', '线线距离'],
    stem: '设 <span class="math">L<sub>1</sub>:(x,y,z)=(1,0,2)+t(1,1,1)</span>，<span class="math">L<sub>2</sub>:(x,y,z)=(0,1,0)+u(2,1,−1)</span>。判断两直线的位置关系，求其公垂线的一个方向向量及两直线间的距离。',
    answer: '两直线为异面直线；公垂线方向向量可取 <span class="math">(−2,3,−1)</span>，距离为 <span class="math">7/√14=√14/2</span>。',
    steps: [
      { title: '排除平行并计算公共垂直方向', content: '方向向量 <span class="math">s<sub>1</sub>=(1,1,1)</span> 与 <span class="math">s<sub>2</sub>=(2,1,−1)</span> 不成比例，故两直线不平行。叉积 <span class="math">s<sub>1</sub>×s<sub>2</sub>=(−2,3,−1)</span> 同时垂直于两条直线，可作为公垂线方向。' },
      { title: '用混合积判断是否共面', content: '取两已知点 <span class="math">P<sub>1</sub>(1,0,2)，P<sub>2</sub>(0,1,0)</span>，则 <span class="math">P<sub>1</sub>P<sub>2</sub>=(−1,1,−2)</span>。有 <span class="math">(s<sub>1</sub>×s<sub>2</sub>)·P<sub>1</sub>P<sub>2</sub>=2+3+2=7≠0</span>，所以两直线不共面，从而是异面直线。' },
      { title: '向公垂线方向投影求距离', content: '异面直线距离等于点间向量在公垂线单位方向上的投影长度，即 <span class="math">d=|7|/|s<sub>1</sub>×s<sub>2</sub>|=7/√(4+9+1)=7/√14=√14/2</span>。' }
    ],
    analysis: '两方向向量不平行只排除了平行，不能单独区分相交与异面。把两条方向向量和点间向量放进同一个混合积，可以同时检验共面性；其非零时，绝对值除以叉积模长正好给出距离。',
    pitfalls: ['只因两方向向量不成比例就断言两直线相交，遗漏共面检验。', '把点间向量写成某一点坐标而没有作差，导致混合积错误。', '距离公式漏取混合积绝对值，或忘记除以公垂线方向向量的模长。']
  },
  {
    id: 'ORG-GEO-006', course: 'calculus', chapter: 'geometry', kind: 'sync', paper: ['midterm'], type: '解答题', difficulty: 2, time: 8,
    title: '点到空间直线的距离与垂足', source: '高数上册原创专项', tags: ['点线距离', '向量投影', '垂足'],
    stem: '求点 <span class="math">P(2,0,3)</span> 到直线 <span class="math">L:(x,y,z)=(1,−1,1)+t(1,2,2)</span> 的距离及垂足 <span class="math">H</span> 的坐标。',
    answer: '距离为 <span class="math">√5/3</span>，垂足为 <span class="math">H(16/9,5/9,23/9)</span>。',
    steps: [
      { title: '用叉积计算距离', content: '取直线上一点 <span class="math">A(1,−1,1)</span>，则 <span class="math">AP=(1,1,2)</span>，方向向量 <span class="math">s=(1,2,2)</span>。计算得 <span class="math">AP×s=(−2,0,1)</span>，所以 <span class="math">d=|AP×s|/|s|=√5/3</span>。' },
      { title: '用投影系数确定垂足', content: '垂足对应参数 <span class="math">t=(AP·s)/(s·s)=(1+2+4)/9=7/9</span>。因此 <span class="math">H=A+(7/9)s=(16/9,5/9,23/9)</span>。' },
      { title: '核验垂直与距离', content: '<span class="math">HP=P−H=(2/9,−5/9,4/9)</span>，有 <span class="math">HP·s=(2−10+8)/9=0</span>，且 <span class="math">|HP|=√45/9=√5/3</span>，与第一步一致。' }
    ],
    analysis: '叉积法把距离解释为以 <span class="math">AP,s</span> 为边的平行四边形面积除以底边长；投影法则直接定位垂足。两种方法的结果相互核验，可同时检查向量符号和分数运算。',
    pitfalls: ['把 <span class="math">AP</span> 错写成 <span class="math">A−P</span> 后又与其他向量混用，造成投影系数符号混乱。', '投影分母误用 <span class="math">|s|</span> 而不是 <span class="math">s·s=|s|²</span>。', '求出参数 <span class="math">t=7/9</span> 后忘记加上基点 <span class="math">A</span>，把 <span class="math">(7/9,14/9,14/9)</span> 误作垂足。']
  },
  {
    id: 'ORG-GEO-007', course: 'calculus', chapter: 'geometry', kind: 'sync', paper: [], type: '计算题', difficulty: 1, time: 5,
    title: '平行平面的距离与等距中面', source: '高数上册原创专项', tags: ['平行平面', '平面间距离', '方程归一化'],
    stem: '设 <span class="math">Π<sub>1</sub>:x−2y+2z=1</span>，<span class="math">Π<sub>2</sub>:2x−4y+4z+6=0</span>。证明两平面平行，求它们之间的距离，并求与两平面等距的平行平面方程。',
    answer: '两平面平行，距离为 <span class="math">4/3</span>；等距中面为 <span class="math">x−2y+2z=−1</span>。',
    steps: [
      { title: '统一法向量系数', content: '把 <span class="math">Π<sub>2</sub></span> 两边除以 2，得 <span class="math">x−2y+2z=−3</span>。两平面的法向量均为 <span class="math">(1,−2,2)</span>，而常数项不同，所以它们平行且不重合。' },
      { title: '计算平行平面距离', content: '系数统一后，<span class="math">d=|1−(−3)|/√(1²+(−2)²+2²)=4/3</span>。' },
      { title: '取常数项的平均值', content: '等距平行平面 <span class="math">x−2y+2z=C</span> 满足 <span class="math">|C−1|=|C+3|</span>，故 <span class="math">C=(1−3)/2=−1</span>，得到所求中面。' }
    ],
    analysis: '比较平行平面间的常数项前，必须先把法向量化为完全相同，而不是仅相差倍数。距离和等距中面分别对应常数项之差的绝对值与平均值。',
    pitfalls: ['未化简第二个方程就直接用常数项 <span class="math">1</span> 与 <span class="math">6</span> 计算距离。', '把 <span class="math">Π<sub>2</sub></span> 移项后的右侧误写为 <span class="math">3</span>，正确归一化结果是 <span class="math">−3</span>。', '把等距中面的常数项写成两常数之差，而不是平均值。']
  },
  {
    id: 'ORG-GEO-008', course: 'calculus', chapter: 'geometry', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 2, time: 9,
    title: '常见二次曲面的识别与水平截线', source: '高数上册原创专项', tags: ['椭球面', '单叶双曲面', '旋转抛物面', '截线法'],
    stem: '识别曲面 <span class="math">S<sub>1</sub>:x²/4+y²/9+z²=1</span>、<span class="math">S<sub>2</sub>:x²+y²−z²=1</span>、<span class="math">S<sub>3</sub>:z=x²+y²</span> 的类型与对称轴，并分别讨论用平面 <span class="math">z=h</span> 截得的图形。',
    answer: '<span class="math">S<sub>1</sub></span> 为中心在原点的椭球面，三个半轴长为 <span class="math">2,3,1</span>，三条坐标轴均为其对称轴；<span class="math">S<sub>2</sub></span> 为绕 <span class="math">z</span> 轴的旋转单叶双曲面；<span class="math">S<sub>3</sub></span> 为绕 <span class="math">z</span> 轴的旋转抛物面。截线依次为：对 <span class="math">S<sub>1</sub></span>，<span class="math">|h|&lt;1</span> 时为椭圆，<span class="math">|h|=1</span> 时为一点，<span class="math">|h|&gt;1</span> 时为空；对 <span class="math">S<sub>2</sub></span>，任意实数 <span class="math">h</span> 均给出半径 <span class="math">√(1+h²)</span> 的圆；对 <span class="math">S<sub>3</sub></span>，<span class="math">h&gt;0</span> 时给出半径 <span class="math">√h</span> 的圆，<span class="math">h=0</span> 时为原点，<span class="math">h&lt;0</span> 时为空。',
    steps: [
      { title: '由标准形式识别曲面', content: '<span class="math">S<sub>1</sub></span> 的三个平方项均为正且等于 1，是椭球面，半轴长分别为 <span class="math">2,3,1</span>。<span class="math">S<sub>2</sub></span> 仅有一个负平方项且右侧为正，是单叶双曲面；<span class="math">x,y</span> 系数相同表明它绕 <span class="math">z</span> 轴旋转。<span class="math">S<sub>3</sub></span> 表示到 <span class="math">z</span> 轴的距离平方与高度成正比，是旋转抛物面。' },
      { title: '计算前两个曲面的水平截线', content: '对 <span class="math">S<sub>1</sub></span>，截线满足 <span class="math">x²/4+y²/9=1−h²</span>，据右侧正、零、负得到椭圆、一点或空集。对 <span class="math">S<sub>2</sub></span>，截线满足 <span class="math">x²+y²=1+h²</span>，右侧恒正，故每个水平截面都是圆。' },
      { title: '计算旋转抛物面的水平截线', content: '对 <span class="math">S<sub>3</sub></span>，截线满足 <span class="math">x²+y²=h</span>。因此 <span class="math">h&gt;0</span> 时是半径 <span class="math">√h</span> 的圆，<span class="math">h=0</span> 时退化为顶点，<span class="math">h&lt;0</span> 时无实点。' }
    ],
    analysis: '二次曲面的名称由平方项符号与一次项结构决定，截线法进一步揭示几何形态。水平截线中的右侧必须非负才有实点；把它等于零的退化情形单独列出，才能完整描述截面。',
    pitfalls: ['看到 <span class="math">S<sub>2</sub></span> 含负号就误判为双叶双曲面；右侧为正且只有一个负平方项时是单叶。', '把椭球面的半轴长写成 <span class="math">4,9,1</span>，忘记分母是半轴长的平方。', '讨论截线时漏掉 <span class="math">h=0</span> 或 <span class="math">|h|=1</span> 的退化情形。']
  },
  {
    id: 'ORG-GEO-009', course: 'calculus', chapter: 'geometry', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 2, time: 7,
    title: '绕坐标轴旋转生成圆锥面与圆柱面', source: '高数上册原创专项', tags: ['旋转曲面', '圆锥面', '圆柱面'],
    stem: '在 <span class="math">yOz</span> 平面内，曲线 <span class="math">Γ<sub>1</sub>:y=z−1，x=0</span> 与 <span class="math">Γ<sub>2</sub>:y=2，x=0</span> 分别绕 <span class="math">z</span> 轴旋转一周。求所得曲面的方程，并指出曲面类型和圆锥面的顶点。',
    answer: '<span class="math">Γ<sub>1</sub></span> 生成 <span class="math">x²+y²=(z−1)²</span>，是轴为 <span class="math">z</span> 轴、顶点为 <span class="math">(0,0,1)</span> 的圆锥面；<span class="math">Γ<sub>2</sub></span> 生成 <span class="math">x²+y²=4</span>，是半径为 2、轴为 <span class="math">z</span> 轴的圆柱面。',
    steps: [
      { title: '写出旋转时保持不变的量', content: '绕 <span class="math">z</span> 轴旋转时，高度 <span class="math">z</span> 不变，到轴的距离由母线上的 <span class="math">|y|</span> 变为空间中的 <span class="math">√(x²+y²)</span>，所以旋转后满足 <span class="math">x²+y²=y<sub>母线</sub>²</span>。' },
      { title: '处理斜直母线', content: '在 <span class="math">Γ<sub>1</sub></span> 上有 <span class="math">y<sub>母线</sub>=z−1</span>，故 <span class="math">x²+y²=(z−1)²</span>。这是到轴距离与 <span class="math">|z−1|</span> 成正比的圆锥面，距离为零时 <span class="math">z=1</span>，顶点为 <span class="math">(0,0,1)</span>。' },
      { title: '处理平行于轴的直母线', content: '在 <span class="math">Γ<sub>2</sub></span> 上，到 <span class="math">z</span> 轴的距离恒为 2，因此旋转面满足 <span class="math">√(x²+y²)=2</span>，即 <span class="math">x²+y²=4</span>，且 <span class="math">z</span> 可任取，故为圆柱面。' }
    ],
    analysis: '旋转曲面方程的关键不是机械替换坐标，而是使用“到旋转轴的距离不变”。对 <span class="math">z</span> 轴而言，这个距离平方就是 <span class="math">x²+y²</span>；母线是否到轴等距，决定生成圆锥面还是圆柱面。',
    pitfalls: ['把距离替换误写成 <span class="math">y=x²+y²</span>，正确关系是 <span class="math">y²=x²+y²</span> 的左右两边分别取母线与旋转后的对应量。', '将圆锥顶点写成原点，忽略母线方程中的 <span class="math">z−1</span>。', '在圆柱面方程中额外限制 <span class="math">z</span>，实际上旋转不改变高度，<span class="math">z</span> 仍为任意实数。']
  },
  {
    id: 'ORG-GEO-010', course: 'calculus', chapter: 'geometry', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 3, time: 11,
    title: '球面与平面相交所得圆的中心和半径', source: '高数上册原创专项', tags: ['球面', '点面距离', '向量投影', '空间圆'],
    stem: '设球面 <span class="math">S:x²+y²+z²−2x+4y−6z=11</span>，平面 <span class="math">Π:2x−y+2z−5=0</span>。求球心和球半径，判断 <span class="math">Π</span> 与 <span class="math">S</span> 的位置关系；若相交成圆，求该圆的圆心和半径。',
    answer: '球心为 <span class="math">C(1,−2,3)</span>，球半径为 <span class="math">5</span>。球心到平面的距离为 <span class="math">5/3&lt;5</span>，故平面与球面相交成圆；圆心为 <span class="math">H(−1/9,−13/9,17/9)</span>，圆半径为 <span class="math">10√2/3</span>。',
    steps: [
      { title: '配方确定球心与球半径', content: '原方程化为 <span class="math">(x−1)²+(y+2)²+(z−3)²=11+1+4+9=25</span>，所以 <span class="math">C(1,−2,3)，R=5</span>。' },
      { title: '计算球心到平面的距离并投影', content: '取法向量 <span class="math">n=(2,−1,2)</span>，则 <span class="math">d=|2·1−(−2)+2·3−5|/3=5/3&lt;R</span>，故截线是圆。圆心是球心在平面上的垂足：<span class="math">H=C−(5/9)n=(−1/9,−13/9,17/9)</span>，代入平面可验证等式成立。' },
      { title: '用直角三角形求截圆半径', content: '球半径、球心到平面的距离和截圆半径构成直角三角形，因此 <span class="math">r=√(R²−d²)=√(25−25/9)=√(200/9)=10√2/3</span>。' }
    ],
    analysis: '平面截球的问题可完全化为球心的投影：距离决定相交、相切或相离，垂足给出截圆圆心，勾股关系给出截圆半径。投影公式中 <span class="math">5/9</span> 来自平面表达式在球心处的值 5 除以法向量模长平方 9。',
    pitfalls: ['配方时把 <span class="math">4y</span> 对应的球心坐标写成 <span class="math">2</span>，正确应为 <span class="math">−2</span>。', '投影时误用 <span class="math">C+(5/9)n</span>，使垂足落到平面的错误一侧。', '把截圆半径误写成 <span class="math">R−d</span>，正确关系是 <span class="math">r²=R²−d²</span>。']
  },
  {
    id: 'ORG-MUL-001', course: 'calculus', chapter: 'multivar', kind: 'sync', paper: ['midterm'], type: '解答题', difficulty: 1, time: 5,
    title: '有界量乘无穷小与二元函数连续性', source: '高数上册原创专项', tags: ['二元极限', '夹逼定理', '连续性'],
    stem: '设当 <span class="math">(x,y)≠(0,0)</span> 时，<span class="math">f(x,y)=(x²+y²)sin[1/(x²+y²)]</span>，而 <span class="math">f(0,0)=a</span>。求 <span class="math">lim<sub>(x,y)→(0,0)</sub>f(x,y)</span>，并确定使 <span class="math">f</span> 在原点连续的 <span class="math">a</span>。',
    answer: '二重极限为 <span class="math">0</span>；当且仅当 <span class="math">a=0</span> 时函数在原点连续。',
    steps: [
      { title: '用有界因子估计绝对值', content: '对任意 <span class="math">(x,y)≠(0,0)</span>，由 <span class="math">|sin[1/(x²+y²)]|≤1</span>，得 <span class="math">0≤|f(x,y)|≤x²+y²→0</span>。夹逼定理给出 <span class="math">lim<sub>(x,y)→(0,0)</sub>f(x,y)=0</span>。' },
      { title: '核对连续的函数值条件', content: '在原点连续要求极限值等于函数值，即 <span class="math">a=f(0,0)=lim<sub>(x,y)→(0,0)</sub>f(x,y)=0</span>。当 <span class="math">a=0</span> 时上述估计也直接保证连续。' }
    ],
    analysis: '正弦因子本身在原点附近振荡且没有极限，但它始终有界；前面的 <span class="math">x²+y²</span> 是一致趋于零的因子。有界量乘无穷小比逐条路径代入更能直接控制所有趋近方式。',
    pitfalls: ['因为 <span class="math">sin[1/(x²+y²)]</span> 无极限就断言整个乘积无极限，忽略零因子。', '只求出极限为 0 而未令函数值 <span class="math">a</span> 等于该极限。', '把估计写成 <span class="math">|f|≤1</span>，虽然有界却不足以证明极限为 0。']
  },
  {
    id: 'ORG-MUL-002', course: 'calculus', chapter: 'multivar', kind: 'sync', paper: ['midterm'], type: '证明题', difficulty: 2, time: 6,
    title: '用抛物线路径族否定二重极限', source: '高数上册原创专项', tags: ['二重极限', '路径法', '极限不存在'],
    stem: '证明二重极限 <span class="math">lim<sub>(x,y)→(0,0)</sub>xy²/(x²+y<sup>4</sup>)</span> 不存在。',
    answer: '沿 <span class="math">y=0</span> 时路径极限为 <span class="math">0</span>，沿 <span class="math">x=y²</span> 时路径极限为 <span class="math">1/2</span>，两者不同，所以二重极限不存在。',
    steps: [
      { title: '选择坐标轴路径', content: '沿 <span class="math">y=0，x→0</span>，在 <span class="math">x≠0</span> 时函数值恒为 <span class="math">0/x²=0</span>，故该路径极限为 <span class="math">0</span>。' },
      { title: '选择曲线路径并比较', content: '沿 <span class="math">x=y²，y→0</span>，在 <span class="math">y≠0</span> 时有 <span class="math">xy²/(x²+y<sup>4</sup>)=y<sup>4</sup>/(y<sup>4</sup>+y<sup>4</sup>)=1/2</span>，路径极限为 <span class="math">1/2</span>。更一般地，沿 <span class="math">x=ky²</span> 得极限 <span class="math">k/(k²+1)</span>，它随 <span class="math">k</span> 改变，进一步确认原极限不存在。' }
    ],
    analysis: '分母中 <span class="math">x²</span> 与 <span class="math">y<sup>4</sup></span> 同阶的趋近方式是 <span class="math">x=ky²</span>，而不是一般的直线。路径法用于否定极限时，只需找到两个不同结果；有限条路径结果相同并不能证明二重极限存在。',
    pitfalls: ['只检验 <span class="math">x=0，y=0</span> 或若干直线，看到结果均为 0 就断言二重极限存在。', '沿 <span class="math">x=y²</span> 代入后仍保留 <span class="math">y=0</span> 处的分式，形成不必要的 <span class="math">0/0</span>，应先对 <span class="math">y≠0</span> 约分。', '把路径极限随参数变化误解为函数在某条固定路径上不连续，而它直接否定的是原点的整体二重极限。']
  },
  {
    id: 'ORG-MUL-003', course: 'calculus', chapter: 'multivar', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 2, time: 7,
    title: '偏导数、全微分与线性近似', source: '高数上册原创专项', tags: ['偏导数', '全微分', '线性近似'],
    stem: '设 <span class="math">f(x,y)=x²y+ln(1+xy)</span>。求 <span class="math">f<sub>x</sub>(1,2)，f<sub>y</sub>(1,2)</span> 及该点的全微分，并用线性近似估计 <span class="math">f(1.01,1.98)</span>。',
    answer: '<span class="math">f<sub>x</sub>(1,2)=14/3，f<sub>y</sub>(1,2)=4/3</span>，所以 <span class="math">df|<sub>(1,2)</sub>=(14/3)dx+(4/3)dy</span>；近似值为 <span class="math">2.02+ln3≈3.118612289</span>。',
    steps: [
      { title: '分别计算两个偏导数', content: '<span class="math">f<sub>x</sub>=2xy+y/(1+xy)，f<sub>y</sub>=x²+x/(1+xy)</span>。代入 <span class="math">(1,2)</span> 得 <span class="math">f<sub>x</sub>=4+2/3=14/3，f<sub>y</sub>=1+1/3=4/3</span>。' },
      { title: '写出全微分与线性主部', content: '在 <span class="math">(1,2)</span> 附近 <span class="math">1+xy&gt;0</span>，函数可微，且 <span class="math">f(1,2)=2+ln3</span>。故 <span class="math">Δf≈df=(14/3)Δx+(4/3)Δy</span>。' },
      { title: '代入增量求近似值', content: '此处 <span class="math">Δx=0.01，Δy=−0.02</span>，所以 <span class="math">Δf≈(14/3)(0.01)+(4/3)(−0.02)=0.02</span>。于是 <span class="math">f(1.01,1.98)≈2+ln3+0.02=2.02+ln3≈3.118612289</span>。' }
    ],
    analysis: '求偏导时另一个变量暂时视为常数，对数项仍要使用链式法则。全微分给出函数增量的线性主部，线性近似还必须加上基点函数值 <span class="math">f(1,2)</span>，不能只保留增量。',
    pitfalls: ['对 <span class="math">ln(1+xy)</span> 关于 <span class="math">y</span> 求导时把分子写成 <span class="math">y</span>，正确链式因子是 <span class="math">x</span>。', '计算第二个增量时漏掉负号，把 <span class="math">1.98−2</span> 错当成 <span class="math">0.02</span>。', '近似时只答 <span class="math">0.02</span>，忘记加上 <span class="math">2+ln3</span>。']
  },
  {
    id: 'ORG-MUL-004', course: 'calculus', chapter: 'multivar', kind: 'sync', paper: ['midterm'], type: '证明题', difficulty: 3, time: 8,
    title: '连续且偏导存在但不可微的判定', source: '高数上册原创专项', tags: ['连续性', '偏导数', '可微性', '可微定义'],
    stem: '设 <span class="math">f(x,y)=xy/√(x²+y²)</span>（<span class="math">(x,y)≠(0,0)</span>），且 <span class="math">f(0,0)=0</span>。证明 <span class="math">f</span> 在原点连续、两个一阶偏导数均存在，但 <span class="math">f</span> 在原点不可微。',
    answer: '函数在原点连续，且 <span class="math">f<sub>x</sub>(0,0)=f<sub>y</sub>(0,0)=0</span>；但沿 <span class="math">h=k</span> 有 <span class="math">f(h,k)/√(h²+k²)=1/2</span>，不满足可微定义中的 <span class="math">o(√(h²+k²))</span> 条件，故不可微。',
    steps: [
      { title: '用基本不等式证明连续', content: '记 <span class="math">ρ=√(x²+y²)</span>。由 <span class="math">|xy|≤(x²+y²)/2</span>，得 <span class="math">|f(x,y)|≤ρ/2→0</span>，故极限等于 <span class="math">f(0,0)=0</span>，函数在原点连续。' },
      { title: '按定义计算原点偏导', content: '因为 <span class="math">f(h,0)=f(0,k)=0</span>，所以 <span class="math">f<sub>x</sub>(0,0)=lim<sub>h→0</sub>[f(h,0)−f(0,0)]/h=0</span>，同理 <span class="math">f<sub>y</sub>(0,0)=0</span>。' },
      { title: '检验可微定义中的余项', content: '若在原点可微，由两个偏导均为 0，应有 <span class="math">f(h,k)=o(ρ)</span>，即 <span class="math">f(h,k)/ρ=hk/(h²+k²)→0</span>。但沿 <span class="math">h=k=t&gt;0</span>，该比值为 <span class="math">1/2</span>，不趋于 0，矛盾，故不可微。' }
    ],
    analysis: '连续性和偏导数存在都不足以推出可微。可微性检验必须减去线性主部后再除以到基点的距离 <span class="math">ρ</span>；本题线性主部为零，沿对角线保留下来的非零比值直接给出反例。',
    pitfalls: ['由两个偏导数存在直接断言可微，混淆必要条件与充分条件。', '检验可微时只验证 <span class="math">f(h,k)→0</span>，那只是连续性，还必须验证 <span class="math">f(h,k)/ρ→0</span>。', '把距离 <span class="math">ρ</span> 再平方，误检验 <span class="math">f(h,k)/(h²+k²)</span>，改变了可微定义。']
  },
  {
    id: 'ORG-MUL-005', course: 'calculus', chapter: 'multivar', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 3, time: 11,
    title: '复合函数链式法则与隐函数偏导', source: '高数上册原创专项', tags: ['复合函数求导', '链式法则', '隐函数偏导'],
    stem: '本题有两问。<br>（1）设 <span class="math">z=u²v+sin v，u=x+y，v=xy</span>，求 <span class="math">z<sub>x</sub>(1,2)，z<sub>y</sub>(1,2)</span>。<br>（2）方程 <span class="math">x²+2y²+z²+xyz−5=0</span> 在点 <span class="math">(1,1,1)</span> 附近确定可微函数 <span class="math">z=z(x,y)</span>，求 <span class="math">z<sub>x</sub>(1,1)，z<sub>y</sub>(1,1)</span>。',
    answer: '（1）<span class="math">z<sub>x</sub>(1,2)=30+2cos2，z<sub>y</sub>(1,2)=21+cos2</span>；（2）<span class="math">z<sub>x</sub>(1,1)=−1，z<sub>y</sub>(1,1)=−5/3</span>。',
    steps: [
      { title: '对复合函数使用链式法则', content: '在 <span class="math">(x,y)=(1,2)</span> 处，<span class="math">u=3，v=2</span>，且 <span class="math">z<sub>u</sub>=2uv=12，z<sub>v</sub>=u²+cos v=9+cos2</span>。由 <span class="math">u<sub>x</sub>=u<sub>y</sub>=1，v<sub>x</sub>=y，v<sub>y</sub>=x</span>，得 <span class="math">z<sub>x</sub>=12+2(9+cos2)=30+2cos2</span>，<span class="math">z<sub>y</sub>=12+(9+cos2)=21+cos2</span>。' },
      { title: '核对隐函数求导条件', content: '令 <span class="math">F=x²+2y²+z²+xyz−5</span>。在 <span class="math">(1,1,1)</span> 处有 <span class="math">F=0</span>，且 <span class="math">F<sub>z</sub>=2z+xy=3≠0</span>，符合在该点附近把 <span class="math">z</span> 视为 <span class="math">x,y</span> 的可微函数的条件。' },
      { title: '使用隐函数偏导公式', content: '同一点处 <span class="math">F<sub>x</sub>=2x+yz=3，F<sub>y</sub>=4y+xz=5</span>。因此 <span class="math">z<sub>x</sub>=−F<sub>x</sub>/F<sub>z</sub>=−1，z<sub>y</sub>=−F<sub>y</sub>/F<sub>z</sub>=−5/3</span>。' }
    ],
    analysis: '复合求导要把每一条依赖路径的贡献相加，隐函数求导则来自对等式两边同时求偏导。后者的分母必须是对因变量 <span class="math">z</span> 的偏导 <span class="math">F<sub>z</sub></span>，公式前的负号来自移项。',
    pitfalls: ['第一问把 <span class="math">v<sub>x</sub></span> 与 <span class="math">v<sub>y</sub></span> 都写成 1，漏掉 <span class="math">v=xy</span> 的乘积结构。', '对 <span class="math">sin v</span> 求导时漏写 <span class="math">cos v</span>，或把 <span class="math">cos2</span> 错当成角度为 2° 的数值。', '第二问漏掉负号，或把 <span class="math">F<sub>y</sub></span> 误算为 <span class="math">2y+xz</span>，正确导数是 <span class="math">4y+xz</span>。']
  },
  {
    id: 'ORG-MUL-006', course: 'calculus', chapter: 'multivar', kind: 'sync', paper: ['midterm'], type: '计算题', difficulty: 2, time: 7,
    title: '方向导数的单位化与梯度最大增长率', source: '高数上册原创专项', tags: ['方向导数', '梯度', '单位方向向量'],
    stem: '设 <span class="math">f(x,y)=x²y+ln(x+y)</span>，<span class="math">P(1,1)</span>。求 <span class="math">f</span> 在 <span class="math">P</span> 沿向量 <span class="math">v=(3,4)</span> 所指方向的方向导数，并求该点方向导数的最大值及取得最大值的方向。',
    answer: '<span class="math">∇f(P)=(5/2,3/2)</span>，沿 <span class="math">v</span> 的方向导数为 <span class="math">27/10</span>；最大方向导数为 <span class="math">|∇f(P)|=√34/2</span>，在梯度方向 <span class="math">(5,3)/√34</span> 取得。',
    steps: [
      { title: '计算梯度', content: '<span class="math">f<sub>x</sub>=2xy+1/(x+y)，f<sub>y</sub>=x²+1/(x+y)</span>，故 <span class="math">∇f(1,1)=(2+1/2，1+1/2)=(5/2,3/2)</span>。' },
      { title: '先把给定方向单位化', content: '<span class="math">|v|=5</span>，对应单位向量为 <span class="math">e=v/|v|=(3/5,4/5)</span>。因此 <span class="math">D<sub>e</sub>f(P)=∇f(P)·e=(5/2)(3/5)+(3/2)(4/5)=27/10</span>。' },
      { title: '利用梯度的极值性质', content: '对任意单位向量 <span class="math">e</span>，<span class="math">D<sub>e</sub>f=|∇f|cosθ≤|∇f|</span>。当 <span class="math">e</span> 与梯度同向时等号成立，故最大值为 <span class="math">√[(5/2)²+(3/2)²]=√34/2</span>，单位方向为 <span class="math">(5/2,3/2)/(√34/2)=(5,3)/√34</span>。' }
    ],
    analysis: '方向导数是梯度与单位方向向量的点积，而梯度本身给出最快增长方向。给定的 <span class="math">(3,4)</span> 只负责指示方向，不能直接代入点积，否则会把结果放大为其模长 5 倍。',
    pitfalls: ['未将 <span class="math">(3,4)</span> 单位化，直接算得 <span class="math">27/2</span>，正确结果应再除以 5。', '把最大方向导数答成梯度向量 <span class="math">(5/2,3/2)</span>，最大值应是它的模长。', '将梯度模长误算为 <span class="math">34/4</span>，忘记对平方和开平方。']
  },
  {
    id: 'ORG-MUL-007', course: 'calculus', chapter: 'multivar', kind: 'sync', paper: ['midterm', 'final'], type: '解答题', difficulty: 2, time: 7,
    title: '显式曲面的切平面与法线', source: '高数上册原创专项', tags: ['切平面', '法线', '曲面法向量'],
    stem: '求曲面 <span class="math">S:z=x²+xy+y²</span> 在点 <span class="math">P(1,2,7)</span> 处的切平面方程和法线方程。',
    answer: '切平面为 <span class="math">4x+5y−z−7=0</span>；法线可写为 <span class="math">(x,y,z)=(1,2,7)+t(4,5,−1)</span>。',
    steps: [
      { title: '核对点并求图形偏导', content: '因为 <span class="math">1²+1·2+2²=7</span>，点 <span class="math">P</span> 确在曲面上。由 <span class="math">z<sub>x</sub>=2x+y，z<sub>y</sub>=x+2y</span>，得 <span class="math">z<sub>x</sub>(1,2)=4，z<sub>y</sub>(1,2)=5</span>。' },
      { title: '写切平面并整理', content: '显式曲面的切平面为 <span class="math">z−7=4(x−1)+5(y−2)</span>，展开即 <span class="math">4x+5y−z−7=0</span>。' },
      { title: '由隐式梯度确定法线', content: '把曲面写为 <span class="math">F=x²+xy+y²−z=0</span>，则 <span class="math">∇F(P)=(4,5,−1)</span>，它就是法线方向向量，故法线参数方程为 <span class="math">(x,y,z)=(1,2,7)+t(4,5,−1)</span>。' }
    ],
    analysis: '显式图形 <span class="math">z=f(x,y)</span> 可看成隐式曲面 <span class="math">f(x,y)−z=0</span>，其法向量为 <span class="math">(f<sub>x</sub>,f<sub>y</sub>,−1)</span>。切平面以该向量为法向量，法线则以该向量为方向向量，两者不能混用。',
    pitfalls: ['代入前未核对 <span class="math">P</span> 在曲面上，导致基点坐标使用错误。', '把三维法向量写成 <span class="math">(4,5,1)</span>，忽略 <span class="math">F=f−z</span> 对 <span class="math">z</span> 的偏导为 <span class="math">−1</span>。', '将法线方向误写成切平面的两个切向偏导数，而未给出完整的三个分量。']
  },
  {
    id: 'ORG-MUL-008', course: 'calculus', chapter: 'multivar', kind: 'sync', paper: ['final'], type: '计算题', difficulty: 3, time: 8,
    title: '二元函数的二阶 Taylor 展开', source: '高数上册原创专项', tags: ['多元Taylor公式', '二阶偏导', 'Peano余项'],
    stem: '写出 <span class="math">f(x,y)=e<sup>x</sup>ln(1+y)</span> 在 <span class="math">(0,0)</span> 处带 Peano 余项的二阶 Taylor 公式，余项用 <span class="math">o(ρ²)</span> 表示，其中 <span class="math">ρ=√(x²+y²)</span>。',
    answer: '<span class="math">e<sup>x</sup>ln(1+y)=y+xy−y²/2+o(ρ²)</span>（<span class="math">ρ→0</span>）。',
    steps: [
      { title: '计算零阶、一阶展开系数', content: '在原点，<span class="math">f=0</span>。又 <span class="math">f<sub>x</sub>=e<sup>x</sup>ln(1+y)，f<sub>y</sub>=e<sup>x</sup>/(1+y)</span>，所以 <span class="math">f<sub>x</sub>(0,0)=0，f<sub>y</sub>(0,0)=1</span>，一阶部分只有 <span class="math">y</span>。' },
      { title: '计算二阶导数并套用公式', content: '<span class="math">f<sub>xx</sub>=e<sup>x</sup>ln(1+y)，f<sub>xy</sub>=e<sup>x</sup>/(1+y)，f<sub>yy</sub>=−e<sup>x</sup>/(1+y)²</span>，在原点依次为 <span class="math">0,1,−1</span>。二阶项为 <span class="math">[f<sub>xx</sub>x²+2f<sub>xy</sub>xy+f<sub>yy</sub>y²]/2=xy−y²/2</span>。' },
      { title: '用一元展开式乘积复核', content: '<span class="math">e<sup>x</sup>=1+x+x²/2+o(x²)</span>，<span class="math">ln(1+y)=y−y²/2+O(y³)</span>。相乘后，总次数不超过 2 的项恰为 <span class="math">y+xy−y²/2</span>，其余各项均为 <span class="math">o(ρ²)</span>，与求导结果一致。' }
    ],
    analysis: '二元二阶 Taylor 公式中混合偏导项出现两次，因此除以 <span class="math">2!</span> 后 <span class="math">xy</span> 的系数仍为 <span class="math">f<sub>xy</sub></span>；而 <span class="math">y²</span> 的系数为 <span class="math">f<sub>yy</sub>/2</span>。乘积展开提供了独立复核。',
    pitfalls: ['把二阶项整体除以 2 后又漏掉混合项中的因子 2，误得 <span class="math">xy/2</span>。', '因 <span class="math">e<sup>x</sup></span> 含 <span class="math">x²/2</span> 就在答案中保留单独的 <span class="math">x²/2</span>，忽略它还要乘以首项为 <span class="math">y</span> 的对数因子。', '把余项写成 <span class="math">O(ρ²)</span>，不能保证它除以 <span class="math">ρ²</span> 后趋于 0。']
  },
  {
    id: 'ORG-MUL-009', course: 'calculus', chapter: 'multivar', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 3, time: 10,
    title: '多驻点函数的 Hessian 判别与全局性', source: '高数上册原创专项', tags: ['多元极值', 'Hessian判别', '鞍点', '全局最值'],
    stem: '求函数 <span class="math">f(x,y)=x³+y³−3x−12y</span> 的所有驻点并判定其类型，进一步说明函数是否有全局最大值或最小值。',
    answer: '驻点为 <span class="math">(1,2)，(1,−2)，(−1,2)，(−1,−2)</span>。其中 <span class="math">(1,2)</span> 是严格极小点，极小值 <span class="math">−18</span>；<span class="math">(−1,−2)</span> 是严格极大点，极大值 <span class="math">18</span>；<span class="math">(1,−2)</span> 与 <span class="math">(−1,2)</span> 都是鞍点。函数无全局最大值和全局最小值。',
    steps: [
      { title: '求出全部驻点', content: '<span class="math">f<sub>x</sub>=3x²−3，f<sub>y</sub>=3y²−12</span>。联立得 <span class="math">x=±1，y=±2</span>，四种组合均为驻点。对应函数值依次为 <span class="math">f(1,2)=−18，f(1,−2)=14，f(−1,2)=−14，f(−1,−2)=18</span>。' },
      { title: '使用 Hessian 充分条件分类', content: '<span class="math">f<sub>xx</sub>=6x，f<sub>yy</sub>=6y，f<sub>xy</sub>=0</span>，判别式 <span class="math">D=f<sub>xx</sub>f<sub>yy</sub>−f<sub>xy</sub>²=36xy</span>。在 <span class="math">(1,2)</span> 与 <span class="math">(−1,−2)</span> 处 <span class="math">D=72&gt;0</span>，前者 <span class="math">f<sub>xx</sub>=6&gt;0</span> 故为极小，后者 <span class="math">f<sub>xx</sub>=−6&lt;0</span> 故为极大；另外两个驻点 <span class="math">D=−72&lt;0</span>，均为鞍点。' },
      { title: '排除全局最值', content: '固定 <span class="math">y=0</span>，有 <span class="math">f(x,0)=x³−3x</span>。当 <span class="math">x→+∞</span> 时它趋于 <span class="math">+∞</span>，当 <span class="math">x→−∞</span> 时它趋于 <span class="math">−∞</span>，所以原函数在全平面上既无全局最大值也无全局最小值。' }
    ],
    analysis: '先由一阶偏导同时为零列出全部候选，再用 Hessian 的正定、负定或不定性质分类。<span class="math">D&gt;0</span> 时还必须看 <span class="math">f<sub>xx</sub></span> 的符号；局部极值也不自动是全局最值，需另查无穷远趋势。',
    pitfalls: ['只取 <span class="math">x=1，y=2</span>，漏掉平方方程产生的其余三个驻点。', '看到 <span class="math">D&gt;0</span> 就一律判为极小，忽略 <span class="math">f<sub>xx</sub>&lt;0</span> 对应极大。', '把局部极小值 <span class="math">−18</span> 与局部极大值 <span class="math">18</span> 分别误称为全局最小值和最大值。']
  },
  {
    id: 'ORG-MUL-010', course: 'calculus', chapter: 'multivar', kind: 'sync', paper: ['final'], type: '解答题', difficulty: 4, time: 12,
    title: '椭圆约束上的 Lagrange 候选点全分类', source: '高数上册原创专项', tags: ['条件极值', 'Lagrange乘数法', '候选点', '全局最值'],
    stem: '求函数 <span class="math">f(x,y)=xy</span> 在约束 <span class="math">x²+xy+y²=3</span> 下的最大值和最小值，并给出所有取到这些值的点。',
    answer: '最大值为 <span class="math">1</span>，在 <span class="math">(1,1)</span> 与 <span class="math">(−1,−1)</span> 取得；最小值为 <span class="math">−3</span>，在 <span class="math">(√3,−√3)</span> 与 <span class="math">(−√3,√3)</span> 取得。',
    steps: [
      { title: '建立并化简 Lagrange 方程', content: '令 <span class="math">L=xy−λ(x²+xy+y²−3)</span>，则 <span class="math">y=λ(2x+y)，x=λ(x+2y)</span>。两式相减得 <span class="math">y−x=λ(x−y)</span>，即 <span class="math">(1+λ)(y−x)=0</span>，故只需分为 <span class="math">y=x</span> 或 <span class="math">λ=−1</span> 两类。' },
      { title: '解出全部候选点', content: '若 <span class="math">y=x</span>，约束化为 <span class="math">3x²=3</span>，得 <span class="math">(1,1)，(−1,−1)</span>，对应 <span class="math">λ=1/3，f=1</span>。若 <span class="math">λ=−1</span>，第一式给出 <span class="math">y=−(2x+y)</span>，故 <span class="math">y=−x</span>；约束化为 <span class="math">x²=3</span>，得 <span class="math">(√3,−√3)，(−√3,√3)</span>，对应 <span class="math">f=−3</span>。' },
      { title: '由紧性和候选值确认全局最值', content: '因为 <span class="math">x²+xy+y²=[(x+y)²+x²+y²]/2</span> 是正定二次型，约束集是有界闭椭圆，连续函数 <span class="math">f</span> 必能取得最大值和最小值。约束梯度 <span class="math">(2x+y,x+2y)</span> 在约束集上不为零，所有最值都在上述 Lagrange 候选点中；比较 <span class="math">1</span> 与 <span class="math">−3</span> 即得结论。' }
    ],
    analysis: 'Lagrange 方程相减后产生两个互斥分支，分别对应对称点与反对称点。保留两个分支才能找全候选；最后利用约束集的紧性保证最值存在，再通过比较候选函数值把驻点结论升级为全局最值结论。',
    pitfalls: ['直接假设约束最值一定满足 <span class="math">x=y</span>，漏掉 <span class="math">λ=−1</span> 给出的两个最小值点。', '解方程时随意除以 <span class="math">x,y</span> 或 <span class="math">x+y</span>，可能遗漏分支；本题用相减分解无需这种除法。', '只列出候选点而不说明最大值、最小值存在，或不比较候选函数值就下结论。']
  }
];
window.ORIGINAL_LOWER_QUESTIONS = [
{
    id: 'ORG-ODE-001',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 1,
    time: 6,
    title: '正切型可分离方程',
    source: '高数下册原创专项 · 补充',
    tags: ['可分离变量', '通解', '三角函数'],
    stem: '求微分方程 <span class="math">y′=2x(1+y<sup>2</sup>)</span> 的通解，并说明解的表达形式在何种区间上理解。',
    answer: '<span class="math">arctan y=x<sup>2</sup>+C</span>（局部等价地），即 <span class="math">y=tan(x<sup>2</sup>+C)</span>，其中 <span class="math">C</span> 为任意常数；显式解应在 <span class="math">cos(x<sup>2</sup>+C)≠0</span> 的各连续区间上理解。',
    steps: [
      {
        title: '分离变量',
        content: '右端是自变量因子与未知函数因子的乘积，写成 <span class="math">dy/(1+y<sup>2</sup>)=2x dx</span>。这里不需要额外排除平衡解，因为 <span class="math">1+y<sup>2</sup>&gt;0</span>。'
      },
      {
        title: '两边积分',
        content: '由 <span class="math">∫dy/(1+y<sup>2</sup>)=∫2x dx</span>，得到 <span class="math">arctan y=x<sup>2</sup>+C</span>。积分常数只写一次即可。'
      },
      {
        title: '化为显式并检查区间',
        content: '对等式两边取正切，得 <span class="math">y=tan(x<sup>2</sup>+C)</span>。由于正切函数有间断点，不能把该式不加说明地当作在整个实轴上有定义的单一解。求导可得 <span class="math">y′=2x sec<sup>2</sup>(x<sup>2</sup>+C)=2x(1+y<sup>2</sup>)</span>，验证无误。'
      }
    ],
    analysis: '本题右端直接呈现乘积结构，优先采用可分离变量法最简。隐式结果取正切即可得到显式解，但必须同时注意正切函数的局部定义区间，这是把“积分正确”落实为“答案完整”的最后一步。',
    pitfalls: [
      '把 <span class="math">1/(1+y<sup>2</sup>)</span> 错积成关于 <span class="math">x</span> 的反正切，混淆积分变量。',
      '漏写积分常数，或把 <span class="math">x<sup>2</sup>+C</span> 误写成 <span class="math">2x<sup>2</sup>+C</span>。',
      '给出正切显式解后忽略其间断点，误称在整个实轴上均有定义。'
    ]
  },
  {
    id: 'ORG-ODE-002',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 2,
    time: 8,
    title: '带初值的有理式分离方程',
    source: '高数下册原创专项 · 补充',
    tags: ['可分离变量', '初值问题', '定义域'],
    stem: '求解初值问题 <span class="math">dy/dx=(1+x)y<sup>2</sup></span>，<span class="math">y(0)=-1</span>，并指出所得解是否在实轴上均有定义。',
    answer: '<span class="math">y=-2/(x<sup>2</sup>+2x+2)</span>。由于 <span class="math">x<sup>2</sup>+2x+2=(x+1)<sup>2</sup>+1&gt;0</span>，该解在 <span class="math">R</span> 上均有定义。',
    steps: [
      {
        title: '分离并积分',
        content: '初值非零，在初值附近可除以 <span class="math">y<sup>2</sup></span>，得到 <span class="math">dy/y<sup>2</sup>=(1+x)dx</span>。积分后为 <span class="math">-1/y=x+x<sup>2</sup>/2+C</span>。'
      },
      {
        title: '代入初值',
        content: '在 <span class="math">x=0</span> 处有 <span class="math">y=-1</span>，故 <span class="math">-1/y(0)=1=C</span>。于是 <span class="math">-1/y=1+x+x<sup>2</sup>/2</span>。'
      },
      {
        title: '解出函数并检查分母',
        content: '整理得 <span class="math">y=-1/(1+x+x<sup>2</sup>/2)=-2/(x<sup>2</sup>+2x+2)</span>。分母配方为 <span class="math">(x+1)<sup>2</sup>+1</span>，恒大于零，所以沿初值所在区间延拓时不会遇到奇点；同时 <span class="math">y(0)=-2/2=-1</span>。'
      }
    ],
    analysis: '方程右端仍可拆成自变量因子与未知函数因子，因而分离变量比套线性方程公式更直接。初值应在积分后立即使用，最后再检查分母符号，才能同时确定积分常数和解的最大存在区间。',
    pitfalls: [
      '把 <span class="math">∫dy/y<sup>2</sup></span> 错写成 <span class="math">ln|y|</span>，正确结果是 <span class="math">-1/y</span>。',
      '代入 <span class="math">y(0)=-1</span> 时漏掉负号，导致积分常数算错。',
      '只给出代数式而不检查分母；本题分母恒正，但其他类似初值问题可能出现有限奇点。'
    ]
  },
  {
    id: 'ORG-ODE-003',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '解答题',
    difficulty: 3,
    time: 12,
    title: '含根式的齐次一阶初值问题',
    source: '高数下册原创专项 · 补充',
    tags: ['齐次一阶', '变量代换', '初值问题'],
    stem: '在 <span class="math">x&gt;0</span> 上求解 <span class="math">xy′=y+√(x<sup>2</sup>+y<sup>2</sup>)</span>，并满足 <span class="math">y(1)=0</span>。',
    answer: '<span class="math">y=(x<sup>2</sup>-1)/2</span>，<span class="math">x&gt;0</span>。它满足 <span class="math">y(1)=0</span>，且 <span class="math">y′=x</span>。',
    steps: [
      {
        title: '用齐次代换降化',
        content: '令 <span class="math">u=y/x</span>，则 <span class="math">y=ux</span>，<span class="math">y′=u+xu′</span>。因 <span class="math">x&gt;0</span>，有 <span class="math">√(x<sup>2</sup>+y<sup>2</sup>)=x√(1+u<sup>2</sup>)</span>。代入并约去相同项，得到 <span class="math">xu′=√(1+u<sup>2</sup>)</span>。'
      },
      {
        title: '积分并用初值定常数',
        content: '分离变量得 <span class="math">du/√(1+u<sup>2</sup>)=dx/x</span>，所以 <span class="math">ln(u+√(1+u<sup>2</sup>))=ln x+C</span>。初值给出 <span class="math">x=1，u=y/x=0</span>，代入得 <span class="math">C=0</span>。'
      },
      {
        title: '回代并验证根式',
        content: '由 <span class="math">u+√(1+u<sup>2</sup>)=x</span>，移项平方并化简得 <span class="math">u=(x<sup>2</sup>-1)/(2x)</span>，故 <span class="math">y=xu=(x<sup>2</sup>-1)/2</span>。此时 <span class="math">√(x<sup>2</sup>+y<sup>2</sup>)=(x<sup>2</sup>+1)/2</span>，于是 <span class="math">y+√(x<sup>2</sup>+y<sup>2</sup>)=x<sup>2</sup>=xy′</span>，原方程与初值均成立。'
      }
    ],
    analysis: '方程两边同除以自变量后，各项只依赖于未知函数与自变量的比值，属于齐次一阶方程。采用比值代换可消去原方程中的耦合项；题设的自变量正号条件还保证了根式化简不带绝对值歧义。',
    pitfalls: [
      '使用 <span class="math">y=ux</span> 后误写 <span class="math">y′=u′x</span>，漏掉乘积求导产生的 <span class="math">u</span>。',
      '把 <span class="math">√(x<sup>2</sup>)</span> 无条件写成 <span class="math">x</span>；本题正因有 <span class="math">x&gt;0</span> 才能这样化简。',
      '初值应转换为 <span class="math">u(1)=0</span>，不能在尚未回代时直接把 <span class="math">u</span> 当成 <span class="math">y</span>。'
    ]
  },
  {
    id: 'ORG-ODE-004',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '解答题',
    difficulty: 2,
    time: 9,
    title: '比值平方型齐次方程与零解',
    source: '高数下册原创专项 · 补充',
    tags: ['齐次一阶', '通解', '零解'],
    stem: '求方程 <span class="math">y′=y/x+(y/x)<sup>2</sup></span> 在不含 <span class="math">x=0</span> 的区间上的全部解。',
    answer: '非零解族为 <span class="math">y=-x/(ln|x|+C)</span>，在分母非零且 <span class="math">x≠0</span> 的各区间上成立；此外还有零解 <span class="math">y=0</span>。',
    steps: [
      {
        title: '化为关于比值的方程',
        content: '令 <span class="math">u=y/x</span>，则 <span class="math">y′=u+xu′</span>。原方程化为 <span class="math">u+xu′=u+u<sup>2</sup></span>，即 <span class="math">xu′=u<sup>2</sup></span>。'
      },
      {
        title: '分别讨论零与非零情形',
        content: '若 <span class="math">u=0</span>，则 <span class="math">y=0</span>，直接代入可知它是解。若 <span class="math">u≠0</span>，可分离为 <span class="math">du/u<sup>2</sup>=dx/x</span>，积分得 <span class="math">-1/u=ln|x|+C</span>。'
      },
      {
        title: '还原未知函数',
        content: '由 <span class="math">u=-1/(ln|x|+C)</span> 及 <span class="math">y=xu</span>，得到 <span class="math">y=-x/(ln|x|+C)</span>。零解不能由有限的 <span class="math">C</span> 从该解族取得，所以必须在答案中单独保留。'
      }
    ],
    analysis: '右端仅含未知函数与自变量的比值，齐次代换能把方程进一步化为可分离形式。题目问“全部解”，因此除以比值平方之前必须单独检查零情形，不能只写非零解族。',
    pitfalls: [
      '直接除以 <span class="math">u<sup>2</sup></span> 而漏掉 <span class="math">u=0</span> 对应的零解。',
      '把 <span class="math">∫dx/x</span> 写成 <span class="math">ln x</span>，在 <span class="math">x&lt;0</span> 的区间上遗漏绝对值。',
      '积分后忘记使用 <span class="math">y=xu</span> 回代，误把关于 <span class="math">u</span> 的结果当作最终答案。'
    ]
  },
  {
    id: 'ORG-ODE-005',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 1,
    time: 6,
    title: '幂函数积分因子的一阶线性方程',
    source: '高数下册原创专项 · 补充',
    tags: ['一阶线性', '积分因子', '通解'],
    stem: '求一阶线性方程 <span class="math">y′+(2/x)y=x</span> 在 <span class="math">x&gt;0</span> 上的通解。',
    answer: '<span class="math">y=x<sup>2</sup>/4+Cx<sup>-2</sup></span>，其中 <span class="math">C</span> 为任意常数。',
    steps: [
      {
        title: '求积分因子',
        content: '标准形中 <span class="math">P(x)=2/x</span>，故可取 <span class="math">μ=exp(∫2/x dx)=x<sup>2</sup></span>。在 <span class="math">x&gt;0</span> 上该积分因子恒正。'
      },
      {
        title: '凑成乘积导数并积分',
        content: '方程两边乘以 <span class="math">x<sup>2</sup></span>，得 <span class="math">(x<sup>2</sup>y)′=x<sup>3</sup></span>。积分得到 <span class="math">x<sup>2</sup>y=x<sup>4</sup>/4+C</span>。'
      },
      {
        title: '整理并检验',
        content: '两边除以 <span class="math">x<sup>2</sup></span>，得 <span class="math">y=x<sup>2</sup>/4+Cx<sup>-2</sup></span>。求导后计算 <span class="math">y′+(2/x)y=(x/2-2Cx<sup>-3</sup>)+(x/2+2Cx<sup>-3</sup>)=x</span>，符合原方程。'
      }
    ],
    analysis: '方程已经具有一阶线性的标准形，直接求积分因子比尝试分离变量更可靠。积分因子的作用是把左端合成一个乘积的导数，之后只需一次普通积分。',
    pitfalls: [
      '把积分因子误取为 <span class="math">2x</span> 或 <span class="math">x</span>，没有计算 <span class="math">exp(∫P(x)dx)</span>。',
      '积分后只把特解部分除以 <span class="math">x<sup>2</sup></span>，却把任意常数项留在分子结构之外。',
      '忽略题设的 <span class="math">x&gt;0</span>，让解区间跨过原方程的奇点 <span class="math">x=0</span>。'
    ]
  },
  {
    id: 'ORG-ODE-006',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 1,
    time: 6,
    title: '指数右端的一阶线性初值问题',
    source: '高数下册原创专项 · 补充',
    tags: ['一阶线性', '初值问题', '指数函数'],
    stem: '求解初值问题 <span class="math">y′-y=e<sup>x</sup></span>，<span class="math">y(0)=2</span>。',
    answer: '<span class="math">y=(x+2)e<sup>x</sup></span>，在 <span class="math">R</span> 上成立。',
    steps: [
      {
        title: '选取积分因子',
        content: '方程为标准一阶线性形式，<span class="math">P(x)=-1</span>，所以取 <span class="math">μ=e<sup>-x</sup></span>。两边同乘后得到 <span class="math">(e<sup>-x</sup>y)′=e<sup>-x</sup>e<sup>x</sup>=1</span>。'
      },
      {
        title: '积分得到通解',
        content: '由 <span class="math">(e<sup>-x</sup>y)′=1</span>，积分得 <span class="math">e<sup>-x</sup>y=x+C</span>，即 <span class="math">y=(x+C)e<sup>x</sup></span>。'
      },
      {
        title: '代入初值并复核',
        content: '由 <span class="math">y(0)=C=2</span>，得 <span class="math">y=(x+2)e<sup>x</sup></span>。求导有 <span class="math">y′=(x+3)e<sup>x</sup></span>，故 <span class="math">y′-y=e<sup>x</sup></span>，且初值成立。'
      }
    ],
    analysis: '左端已经是未知函数及其一阶导数的线性组合，积分因子法能一步处理非齐次项。这里指数右端与积分因子相乘后恰好变成常数，因而无需使用二阶方程的待定系数法。',
    pitfalls: [
      '积分因子符号写反，取成 <span class="math">e<sup>x</sup></span>，导致左端不能合成乘积导数。',
      '把 <span class="math">∫1 dx</span> 错写成常数，漏掉关键的一次项 <span class="math">x</span>。',
      '先用齐次通解 <span class="math">Ce<sup>x</sup></span> 代初值，再补特解，造成初值使用次序混乱。'
    ]
  },
  {
    id: 'ORG-ODE-007',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 2,
    time: 8,
    title: '三角系数线性方程的初值解',
    source: '高数下册原创专项 · 补充',
    tags: ['一阶线性', '积分因子', '三角函数'],
    stem: '在区间 <span class="math">-π/2&lt;x&lt;π/2</span> 上求解 <span class="math">y′+y tan x=cos x</span>，<span class="math">y(0)=1</span>。',
    answer: '<span class="math">y=(x+1)cos x</span>，定义区间为 <span class="math">(-π/2,π/2)</span>。',
    steps: [
      {
        title: '计算三角积分因子',
        content: '在所给区间内 <span class="math">cos x&gt;0</span>，且 <span class="math">∫tan x dx=-ln cos x</span>，故取 <span class="math">μ=sec x</span>。方程两边乘以 <span class="math">sec x</span> 后化为 <span class="math">(y sec x)′=1</span>。'
      },
      {
        title: '积分并确定常数',
        content: '积分得到 <span class="math">y sec x=x+C</span>。代入 <span class="math">x=0，y=1</span>，注意 <span class="math">sec 0=1</span>，得到 <span class="math">C=1</span>。'
      },
      {
        title: '化为显式并检验',
        content: '两边乘以 <span class="math">cos x</span>，得 <span class="math">y=(x+1)cos x</span>。其导数为 <span class="math">y′=cos x-(x+1)sin x</span>，所以 <span class="math">y′+y tan x=cos x</span>，并且 <span class="math">y(0)=1</span>。'
      }
    ],
    analysis: '系数虽然含三角函数，但方程仍是一阶线性方程。所给区间保证正弦、余弦相关化简没有符号歧义，积分因子与右端又能相互约简，因此积分因子法最直接。',
    pitfalls: [
      '把 <span class="math">∫tan x dx</span> 的符号写错，误取积分因子为 <span class="math">cos x</span>。',
      '将 <span class="math">y sec x=x+C</span> 错整理为 <span class="math">y=x cos x+C</span>，常数也必须乘以 <span class="math">cos x</span>。',
      '忽视 <span class="math">tan x</span> 与 <span class="math">sec x</span> 在区间端点的奇性，任意扩大解的定义区间。'
    ]
  },
  {
    id: 'ORG-ODE-008',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '解答题',
    difficulty: 3,
    time: 12,
    title: '三次 Bernoulli 方程的完整解族',
    source: '高数下册原创专项 · 补充',
    tags: ['Bernoulli', '一阶线性', '零解'],
    stem: '求 Bernoulli 方程 <span class="math">y′+y=xy<sup>3</sup></span> 的全部解，并注明非零解的定义条件。',
    answer: '零解为 <span class="math">y=0</span>。非零解为 <span class="math">y=±1/√(C e<sup>2x</sup>+x+1/2)</span>，其中 <span class="math">C</span> 为任意常数，并须在根号内表达式为正的各区间上取值。',
    steps: [
      {
        title: '作倒数平方代换',
        content: '先单独保留 <span class="math">y=0</span>。对 <span class="math">y≠0</span>，令 <span class="math">z=y<sup>-2</sup></span>，则 <span class="math">z′=-2y<sup>-3</sup>y′</span>。原方程除以 <span class="math">y<sup>3</sup></span> 并整理，得到线性方程 <span class="math">z′-2z=-2x</span>。'
      },
      {
        title: '求解关于新变量的线性方程',
        content: '积分因子为 <span class="math">e<sup>-2x</sup></span>，于是 <span class="math">(e<sup>-2x</sup>z)′=-2x e<sup>-2x</sup></span>。利用 <span class="math">∫-2x e<sup>-2x</sup>dx=(x+1/2)e<sup>-2x</sup>+C</span>，得到 <span class="math">z=C e<sup>2x</sup>+x+1/2</span>。'
      },
      {
        title: '回代并保留符号与定义域',
        content: '因为 <span class="math">z=1/y<sup>2</sup></span>，所以 <span class="math">y<sup>2</sup>=1/(C e<sup>2x</sup>+x+1/2)</span>。开方时必须保留正负两支，并要求分母为正；再与最初的零解合并，才构成全部解。'
      }
    ],
    analysis: '未知函数在右端以三次幂出现，符合 Bernoulli 方程结构。使用倒数平方代换可同时消去非线性幂次并化成一阶线性方程。由于求解过程中除以了未知函数的幂，零解以及回代后的正负号都必须单独检查。',
    pitfalls: [
      '除以 <span class="math">y<sup>3</sup></span> 后忘记补回 <span class="math">y=0</span>。',
      '由 <span class="math">z=y<sup>-2</sup></span> 求导时漏掉系数 <span class="math">-2</span>，使线性方程整体符号出错。',
      '由 <span class="math">y<sup>2</sup></span> 回代时只写正支，或不检查根号内表达式必须为正。'
    ]
  },
  {
    id: 'ORG-ODE-009',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['final'],
    type: '解答题',
    difficulty: 3,
    time: 11,
    title: 'Bernoulli 初值问题与最大区间',
    source: '高数下册原创专项 · 补充',
    tags: ['Bernoulli', '初值问题', '最大存在区间'],
    stem: '在 <span class="math">x&gt;0</span> 上求解 <span class="math">y′-y/x=xy<sup>2</sup></span>，<span class="math">y(1)=1</span>，并写出包含初值点的最大解区间。',
    answer: '<span class="math">y=3x/(4-x<sup>3</sup>)</span>，包含 <span class="math">x=1</span> 的最大解区间为 <span class="math">(0,∛4)</span>。',
    steps: [
      {
        title: '化为倒数变量的线性方程',
        content: '初值处 <span class="math">y≠0</span>，令 <span class="math">z=1/y</span>，则 <span class="math">z′=-y′/y<sup>2</sup></span>。原方程除以 <span class="math">y<sup>2</sup></span> 后整理为 <span class="math">z′+z/x=-x</span>。'
      },
      {
        title: '积分并使用初值',
        content: '在 <span class="math">x&gt;0</span> 上积分因子为 <span class="math">x</span>，所以 <span class="math">(xz)′=-x<sup>2</sup></span>，积分得 <span class="math">xz=C-x<sup>3</sup>/3</span>。初值给出 <span class="math">z(1)=1/y(1)=1</span>，故 <span class="math">C=4/3</span>。'
      },
      {
        title: '回代并确定区间端点',
        content: '由 <span class="math">z=(4-x<sup>3</sup>)/(3x)</span>，得 <span class="math">y=3x/(4-x<sup>3</sup>)</span>。在 <span class="math">x&gt;0</span> 且包含 <span class="math">1</span> 的区间内，分母要求 <span class="math">4-x<sup>3</sup>&gt;0</span>，所以最大区间是 <span class="math">0&lt;x&lt;∛4</span>；同时 <span class="math">y(1)=1</span>。'
      }
    ],
    analysis: '这是二次 Bernoulli 方程，取倒数即可把非线性项化为常数右端的一阶线性方程。初值问题和通解问题不同，除了求出公式，还应从原方程奇点与所得分式奇点中确定包含初值点的最大区间。',
    pitfalls: [
      '令 <span class="math">z=1/y</span> 后把符号整理错，正确方程是 <span class="math">z′+z/x=-x</span>。',
      '把 <span class="math">(xz)′=-x<sup>2</sup></span> 积分成 <span class="math">xz=C-x<sup>2</sup>/2</span>，积分变量混淆。',
      '只验算 <span class="math">y(1)=1</span> 而忽略 <span class="math">x=∛4</span> 处的垂直渐近奇点。'
    ]
  },
  {
    id: 'ORG-ODE-010',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 1,
    time: 6,
    title: '缺未知函数型的可降阶方程',
    source: '高数下册原创专项 · 补充',
    tags: ['可降阶', '缺y型', '通解'],
    stem: '求二阶方程 <span class="math">xy″=y′</span> 在 <span class="math">x&gt;0</span> 上的通解。',
    answer: '<span class="math">y=Ax<sup>2</sup>+B</span>，其中 <span class="math">A，B</span> 为任意常数。',
    steps: [
      {
        title: '降低阶数',
        content: '方程不显含 <span class="math">y</span>，令 <span class="math">p=y′</span>，则 <span class="math">y″=p′</span>，原方程化为 <span class="math">xp′=p</span>。'
      },
      {
        title: '求一阶导函数',
        content: '当 <span class="math">p≠0</span> 时，<span class="math">dp/p=dx/x</span>，积分得 <span class="math">p=C<sub>1</sub>x</span>；当 <span class="math">p=0</span> 时也对应常数解，并可并入 <span class="math">C<sub>1</sub>=0</span> 的情形。'
      },
      {
        title: '再次积分',
        content: '由 <span class="math">y′=C<sub>1</sub>x</span>，积分得 <span class="math">y=C<sub>1</sub>x<sup>2</sup>/2+C<sub>2</sub></span>。把 <span class="math">C<sub>1</sub>/2</span> 改记为 <span class="math">A</span>、把 <span class="math">C<sub>2</sub></span> 改记为 <span class="math">B</span>，即得答案；代回有 <span class="math">xy″=2Ax=y′</span>。'
      }
    ],
    analysis: '方程只出现未知函数的导数而不显含未知函数本身，使用一阶导数作为新变量可把二阶方程降为一阶方程。变量系数并不意味着要套用常系数特征方程。',
    pitfalls: [
      '误把变系数方程当成常系数方程，直接写特征根。',
      '由 <span class="math">y′=C<sub>1</sub>x</span> 再积分时漏掉因子 <span class="math">1/2</span>。',
      '只保留第一次积分的常数，忘记二阶方程通解应含两个独立任意常数。'
    ]
  },
  {
    id: 'ORG-ODE-011',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['final'],
    type: '解答题',
    difficulty: 2,
    time: 10,
    title: '可降阶方程的双初值计算',
    source: '高数下册原创专项 · 补充',
    tags: ['可降阶', '一阶线性', '初值问题'],
    stem: '求解初值问题 <span class="math">y″=y′/x+x</span>，<span class="math">x&gt;0</span>，<span class="math">y(1)=0</span>，<span class="math">y′(1)=0</span>。',
    answer: '<span class="math">y=(2x<sup>3</sup>-3x<sup>2</sup>+1)/6</span>，<span class="math">x&gt;0</span>。',
    steps: [
      {
        title: '对新变量使用积分因子',
        content: '令 <span class="math">p=y′</span>，得到 <span class="math">p′-p/x=x</span>。其积分因子为 <span class="math">1/x</span>，故 <span class="math">(p/x)′=1</span>，积分得 <span class="math">p/x=x+C<sub>1</sub></span>。'
      },
      {
        title: '先使用导数初值',
        content: '由 <span class="math">p(1)=y′(1)=0</span>，得到 <span class="math">0=1+C<sub>1</sub></span>，所以 <span class="math">C<sub>1</sub>=-1</span>，从而 <span class="math">y′=p=x<sup>2</sup>-x</span>。'
      },
      {
        title: '再积分并使用函数初值',
        content: '积分得 <span class="math">y=x<sup>3</sup>/3-x<sup>2</sup>/2+C<sub>2</sub></span>。由 <span class="math">y(1)=0</span>，得 <span class="math">1/3-1/2+C<sub>2</sub>=0</span>，所以 <span class="math">C<sub>2</sub>=1/6</span>。整理即得答案，并且 <span class="math">y′(1)=1-1=0</span>、<span class="math">y(1)=0</span>。'
      }
    ],
    analysis: '原方程不显含未知函数本身，先对一阶导数降阶。降阶后的方程是一阶线性方程，应先用导数初值确定第一常数，再积分并使用函数初值确定第二常数，顺序清晰可避免混用条件。',
    pitfalls: [
      '把 <span class="math">(p/x)′=1</span> 错积为 <span class="math">p/x=x<sup>2</sup>/2+C</span>。',
      '同时使用两个初值求同一个常数，或把 <span class="math">y′(1)=0</span> 误当成 <span class="math">y(1)=0</span>。',
      '第二次积分后漏写 <span class="math">C<sub>2</sub></span>，导致无法满足函数值初值。'
    ]
  },
  {
    id: 'ORG-ODE-012',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['final'],
    type: '解答题',
    difficulty: 4,
    time: 15,
    title: '自治可降阶方程的分支判定',
    source: '高数下册原创专项 · 补充',
    tags: ['可降阶', '自治方程', '初值问题', '分支选择'],
    stem: '求解初值问题 <span class="math">y″=2y<sup>3</sup></span>，<span class="math">y(0)=1</span>，<span class="math">y′(0)=-1</span>，并给出包含初值点的最大解区间。',
    answer: '<span class="math">y=1/(x+1)</span>，包含 <span class="math">x=0</span> 的最大解区间为 <span class="math">(-1,+∞)</span>。',
    steps: [
      {
        title: '以未知函数为中间变量降阶',
        content: '令 <span class="math">p=y′</span>，则 <span class="math">y″=p dp/dy</span>。原方程化为 <span class="math">p dp/dy=2y<sup>3</sup></span>，积分得到 <span class="math">p<sup>2</sup>=y<sup>4</sup>+C<sub>1</sub></span>。初值给出 <span class="math">p=-1，y=1</span>，所以 <span class="math">C<sub>1</sub>=0</span>。'
      },
      {
        title: '依据初值选择符号分支',
        content: '现有 <span class="math">p<sup>2</sup>=y<sup>4</sup></span>。在初值附近 <span class="math">y&gt;0</span> 且 <span class="math">p=y′&lt;0</span>，因此应选 <span class="math">p=-y<sup>2</sup></span>，而不是正号分支。于是 <span class="math">dy/dx=-y<sup>2</sup></span>。'
      },
      {
        title: '求解并检验奇点',
        content: '分离变量得 <span class="math">dy/y<sup>2</sup>=-dx</span>，积分并使用 <span class="math">y(0)=1</span>，得到 <span class="math">-1/y=-x-1</span>，即 <span class="math">y=1/(x+1)</span>。此时 <span class="math">y′=-1/(x+1)<sup>2</sup></span>、<span class="math">y″=2/(x+1)<sup>3</sup>=2y<sup>3</sup></span>，两个初值均成立；向左延拓在 <span class="math">x=-1</span> 处失效。'
      }
    ],
    analysis: '方程不显含自变量，适合把一阶导数看作未知函数的函数，通过链式法则降阶。得到一阶导数平方后不能直接取正根，必须用初值中的导数符号选支；最后的奇点决定最大存在区间。',
    pitfalls: [
      '把 <span class="math">y″</span> 直接写成 <span class="math">dp/dy</span>，漏掉链式法则中的因子 <span class="math">p</span>。',
      '由 <span class="math">p<sup>2</sup>=y<sup>4</sup></span> 机械地取 <span class="math">p=y<sup>2</sup></span>，与 <span class="math">y′(0)=-1</span> 矛盾。',
      '得到分式后忽略 <span class="math">x=-1</span> 的奇点，或误选区间 <span class="math">(-∞,-1)</span>，后者不包含初值点。'
    ]
  },
  {
    id: 'ORG-ODE-013',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 1,
    time: 5,
    title: '两个相异实根的常系数齐次方程',
    source: '高数下册原创专项 · 补充',
    tags: ['二阶常系数', '齐次', '相异实根'],
    stem: '求二阶常系数齐次方程 <span class="math">y″-3y′+2y=0</span> 的通解。',
    answer: '<span class="math">y=C<sub>1</sub>e<sup>x</sup>+C<sub>2</sub>e<sup>2x</sup></span>，其中 <span class="math">C<sub>1</sub>，C<sub>2</sub></span> 为任意常数。',
    steps: [
      {
        title: '建立并求特征方程',
        content: '令指数解的指数系数为 <span class="math">r</span>，得到 <span class="math">r<sup>2</sup>-3r+2=0</span>，即 <span class="math">(r-1)(r-2)=0</span>，故 <span class="math">r=1，2</span>。'
      },
      {
        title: '叠加两个独立解',
        content: '两个相异实根分别给出 <span class="math">e<sup>x</sup></span> 与 <span class="math">e<sup>2x</sup></span>。它们线性无关，因此通解为 <span class="math">C<sub>1</sub>e<sup>x</sup>+C<sub>2</sub>e<sup>2x</sup></span>；代回后两项分别满足原方程。'
      }
    ],
    analysis: '未知函数及其导数的系数均为常数且右端为零，特征方程法是最短路径。两个相异实根对应两个独立指数解，线性组合即为二阶齐次方程的通解。',
    pitfalls: [
      '把特征方程误写为 <span class="math">r<sup>2</sup>-3r-2=0</span>，常数项符号抄错。',
      '由根 <span class="math">1，2</span> 写出 <span class="math">e<sup>-x</sup></span> 或 <span class="math">e<sup>-2x</sup></span>，混淆根与指数符号。',
      '只写其中一个指数解，遗漏二阶方程应有的两个独立任意常数。'
    ]
  },
  {
    id: 'ORG-ODE-014',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '计算题',
    difficulty: 2,
    time: 8,
    title: '重根齐次方程的初值问题',
    source: '高数下册原创专项 · 补充',
    tags: ['二阶常系数', '齐次', '重根', '初值问题'],
    stem: '求解 <span class="math">y″+4y′+4y=0</span>，<span class="math">y(0)=1</span>，<span class="math">y′(0)=0</span>。',
    answer: '<span class="math">y=(1+2x)e<sup>-2x</sup></span>。',
    steps: [
      {
        title: '识别二重特征根',
        content: '特征方程为 <span class="math">r<sup>2</sup>+4r+4=(r+2)<sup>2</sup>=0</span>，所以 <span class="math">r=-2</span> 是二重根。通解应写为 <span class="math">y=(C<sub>1</sub>+C<sub>2</sub>x)e<sup>-2x</sup></span>。'
      },
      {
        title: '用函数值初值',
        content: '代入 <span class="math">x=0</span>，由 <span class="math">y(0)=1</span> 得 <span class="math">C<sub>1</sub>=1</span>。'
      },
      {
        title: '用导数初值并验证',
        content: '求导得 <span class="math">y′=[C<sub>2</sub>-2C<sub>1</sub>-2C<sub>2</sub>x]e<sup>-2x</sup></span>，故 <span class="math">y′(0)=C<sub>2</sub>-2C<sub>1</sub>=0</span>。结合 <span class="math">C<sub>1</sub>=1</span>，得到 <span class="math">C<sub>2</sub>=2</span>。最终 <span class="math">y(0)=1</span> 且 <span class="math">y′(0)=2-2=0</span>。'
      }
    ],
    analysis: '特征多项式为完全平方，属于重根情形。第二个独立解必须带自变量因子；初值计算则先定通解中的常数，再对完整通解求导，才能正确利用两个条件。',
    pitfalls: [
      '重根时仍写成两个相同指数项之和，没有引入 <span class="math">xe<sup>-2x</sup></span>。',
      '对乘积 <span class="math">(C<sub>1</sub>+C<sub>2</sub>x)e<sup>-2x</sup></span> 求导时漏掉指数因子产生的 <span class="math">-2</span> 倍。',
      '由 <span class="math">y′(0)=0</span> 直接误判 <span class="math">C<sub>2</sub>=0</span>，忽略 <span class="math">C<sub>2</sub>-2C<sub>1</sub></span> 的整体关系。'
    ]
  },
  {
    id: 'ORG-ODE-015',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '解答题',
    difficulty: 2,
    time: 9,
    title: '共轭复根齐次方程的初值问题',
    source: '高数下册原创专项 · 补充',
    tags: ['二阶常系数', '齐次', '共轭复根', '初值问题'],
    stem: '求解 <span class="math">y″-2y′+5y=0</span>，<span class="math">y(0)=2</span>，<span class="math">y′(0)=0</span>。',
    answer: '<span class="math">y=e<sup>x</sup>(2cos 2x-sin 2x)</span>。',
    steps: [
      {
        title: '求共轭复根并写实通解',
        content: '特征方程 <span class="math">r<sup>2</sup>-2r+5=0</span> 可写为 <span class="math">(r-1)<sup>2</sup>+4=0</span>，故 <span class="math">r=1±2i</span>。实通解为 <span class="math">y=e<sup>x</sup>(C<sub>1</sub>cos 2x+C<sub>2</sub>sin 2x)</span>。'
      },
      {
        title: '确定两个常数',
        content: '由 <span class="math">y(0)=C<sub>1</sub>=2</span>。再对完整通解求导，在零点有 <span class="math">y′(0)=C<sub>1</sub>+2C<sub>2</sub></span>，所以 <span class="math">2+2C<sub>2</sub>=0</span>，即 <span class="math">C<sub>2</sub>=-1</span>。'
      },
      {
        title: '写出特解并检查初值',
        content: '得到 <span class="math">y=e<sup>x</sup>(2cos 2x-sin 2x)</span>。直接代入有 <span class="math">y(0)=2</span>；其导数在零点为 <span class="math">2+2(-1)=0</span>，符合第二个初值。'
      }
    ],
    analysis: '特征根为共轭复根，使用实指数乘以正弦、余弦的实基本解组即可，不必保留复数形式。求导数初值时，指数衰减或增长因子与三角因子都要参与乘积求导。',
    pitfalls: [
      '把 <span class="math">r=1±2i</span> 错译为 <span class="math">e<sup>2x</sup>(C<sub>1</sub>cos x+C<sub>2</sub>sin x)</span>，交换实部与虚部的作用。',
      '三角函数中的角频率漏掉系数 <span class="math">2</span>。',
      '只对括号内部分求导，得到错误的 <span class="math">y′(0)=2C<sub>2</sub></span>，漏掉指数因子的贡献。'
    ]
  },
  {
    id: 'ORG-ODE-016',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['final'],
    type: '计算题',
    difficulty: 2,
    time: 8,
    title: '多项式非齐次项的待定系数法',
    source: '高数下册原创专项 · 补充',
    tags: ['二阶常系数', '非齐次', '待定系数法'],
    stem: '求非齐次方程 <span class="math">y″-y′-2y=2x+1</span> 的通解。',
    answer: '<span class="math">y=C<sub>1</sub>e<sup>2x</sup>+C<sub>2</sub>e<sup>-x</sup>-x</span>，其中 <span class="math">C<sub>1</sub>，C<sub>2</sub></span> 为任意常数。',
    steps: [
      {
        title: '先求对应齐次通解',
        content: '特征方程为 <span class="math">r<sup>2</sup>-r-2=(r-2)(r+1)=0</span>，根为 <span class="math">2，-1</span>。故齐次通解为 <span class="math">Y=C<sub>1</sub>e<sup>2x</sup>+C<sub>2</sub>e<sup>-x</sup></span>。'
      },
      {
        title: '设多项式特解并比较系数',
        content: '右端为一次多项式，且 <span class="math">r=0</span> 不是特征根，设 <span class="math">y<sub>p</sub>=ax+b</span>。代入左端得 <span class="math">-a-2ax-2b</span>，与 <span class="math">2x+1</span> 比较，得到 <span class="math">-2a=2</span> 和 <span class="math">-a-2b=1</span>。'
      },
      {
        title: '合成通解并检验特解',
        content: '解得 <span class="math">a=-1，b=0</span>，所以 <span class="math">y<sub>p</sub>=-x</span>。对 <span class="math">y<sub>p</sub>=-x</span> 有 <span class="math">y<sub>p</sub>″-y<sub>p</sub>′-2y<sub>p</sub>=0-(-1)+2x=2x+1</span>，再加上齐次通解即得答案。'
      }
    ],
    analysis: '右端是多项式且系数均为常数，待定系数法比常数变易法更简。由于零不是特征根，一次多项式特解不需要额外乘以自变量；最后必须把特解与齐次通解相加。',
    pitfalls: [
      '特解只设为 <span class="math">ax</span>，虽然本题常数项最终为零，但这种设法一般可能遗漏必要参数。',
      '看到多项式右端就机械地乘以 <span class="math">x</span>；只有发生相应共振时才需要升次。',
      '求得 <span class="math">y<sub>p</sub>=-x</span> 后把它当作完整通解，漏掉两个齐次指数项。'
    ]
  },
  {
    id: 'ORG-ODE-017',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['final'],
    type: '解答题',
    difficulty: 4,
    time: 13,
    title: '单重指数共振的非齐次初值问题',
    source: '高数下册原创专项 · 补充',
    tags: ['二阶常系数', '非齐次', '共振', '初值问题'],
    stem: '求解 <span class="math">y″-3y′+2y=e<sup>x</sup></span>，<span class="math">y(0)=0</span>，<span class="math">y′(0)=0</span>。',
    answer: '<span class="math">y=e<sup>2x</sup>-(x+1)e<sup>x</sup></span>。',
    steps: [
      {
        title: '识别指数右端的单重共振',
        content: '特征方程 <span class="math">r<sup>2</sup>-3r+2=0</span> 的根为 <span class="math">1，2</span>，所以齐次通解为 <span class="math">Y=C<sub>1</sub>e<sup>x</sup>+C<sub>2</sub>e<sup>2x</sup></span>。右端指数系数 <span class="math">1</span> 是单重特征根，特解应设为 <span class="math">y<sub>p</sub>=Axe<sup>x</sup></span>。'
      },
      {
        title: '确定特解系数',
        content: '对 <span class="math">y<sub>p</sub>=Axe<sup>x</sup></span>，有 <span class="math">y<sub>p</sub>′=A(x+1)e<sup>x</sup></span>、<span class="math">y<sub>p</sub>″=A(x+2)e<sup>x</sup></span>。代入并化简得 <span class="math">y<sub>p</sub>″-3y<sub>p</sub>′+2y<sub>p</sub>=-Ae<sup>x</sup></span>，故 <span class="math">A=-1</span>。'
      },
      {
        title: '写出完整通解',
        content: '因此 <span class="math">y=C<sub>1</sub>e<sup>x</sup>+C<sub>2</sub>e<sup>2x</sup>-xe<sup>x</sup></span>。这里 <span class="math">-xe<sup>x</sup></span> 是特解，不能把它并入只含常数倍的 <span class="math">e<sup>x</sup></span> 项。'
      },
      {
        title: '使用两个初值',
        content: '由 <span class="math">y(0)=C<sub>1</sub>+C<sub>2</sub>=0</span>。又 <span class="math">y′=C<sub>1</sub>e<sup>x</sup>+2C<sub>2</sub>e<sup>2x</sup>-(x+1)e<sup>x</sup></span>，故 <span class="math">y′(0)=C<sub>1</sub>+2C<sub>2</sub>-1=0</span>。联立得 <span class="math">C<sub>1</sub>=-1，C<sub>2</sub>=1</span>，整理即得答案。'
      }
    ],
    analysis: '右端指数与齐次解发生单重共振，若仍设纯指数特解，代入左端只会得到零，无法匹配右端。因此特解必须先乘一次自变量。初值只能在完整通解上使用，不能只用于齐次部分。',
    pitfalls: [
      '把特解设为 <span class="math">Ae<sup>x</sup></span>，没有识别 <span class="math">e<sup>x</sup></span> 已属于齐次解。',
      '由 <span class="math">-Ae<sup>x</sup>=e<sup>x</sup></span> 解系数时符号出错，正确为 <span class="math">A=-1</span>。',
      '在加入特解之前就用初值确定 <span class="math">C<sub>1</sub>，C<sub>2</sub></span>，导致最终初值不成立。',
      '把单重根对应的特解误升为 <span class="math">Ax<sup>2</sup>e<sup>x</sup></span>，无需使用二次乘子。'
    ]
  },
  {
    id: 'ORG-ODE-018',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['final'],
    type: '解答题',
    difficulty: 3,
    time: 11,
    title: '正弦右端共振的特解形式',
    source: '高数下册原创专项 · 补充',
    tags: ['二阶常系数', '非齐次', '三角共振', '待定系数法'],
    stem: '求方程 <span class="math">y″+y=sin x</span> 的通解，并说明特解为何需要乘 <span class="math">x</span>。',
    answer: '<span class="math">y=C<sub>1</sub>cos x+C<sub>2</sub>sin x-(x/2)cos x</span>，其中 <span class="math">C<sub>1</sub>，C<sub>2</sub></span> 为任意常数。',
    steps: [
      {
        title: '判断三角右端与齐次解共振',
        content: '特征方程 <span class="math">r<sup>2</sup>+1=0</span> 给出 <span class="math">r=±i</span>，齐次通解为 <span class="math">Y=C<sub>1</sub>cos x+C<sub>2</sub>sin x</span>。右端 <span class="math">sin x</span> 对应的 <span class="math">i</span> 是单重特征根，因此设 <span class="math">y<sub>p</sub>=x(Acos x+Bsin x)</span>。'
      },
      {
        title: '求出特解参数',
        content: '代入计算得 <span class="math">y<sub>p</sub>″+y<sub>p</sub>=-2A sin x+2B cos x</span>。与 <span class="math">sin x</span> 比较，得到 <span class="math">-2A=1</span>、<span class="math">2B=0</span>，故 <span class="math">A=-1/2，B=0</span>，即 <span class="math">y<sub>p</sub>=-(x/2)cos x</span>。'
      },
      {
        title: '合成并直接验证',
        content: '齐次通解与特解相加得到答案。对 <span class="math">y<sub>p</sub>=-(x/2)cos x</span>，有 <span class="math">y<sub>p</sub>′=-(1/2)cos x+(x/2)sin x</span>，再求导可得 <span class="math">y<sub>p</sub>″+y<sub>p</sub>=sin x</span>，特解形式正确。'
      }
    ],
    analysis: '右端正弦函数本身就是齐次基本解的一部分，普通正弦、余弦线性组合代入后只会得到零。由于对应复根为单重根，只需在完整三角试解外乘一次自变量，再根据两类三角函数分别比较系数。',
    pitfalls: [
      '仍设 <span class="math">y<sub>p</sub>=Acos x+Bsin x</span>，忽略共振而得到矛盾等式。',
      '只设 <span class="math">Axcos x</span> 而不从完整形式出发，虽本题可碰巧得到结果，但不利于检查另一三角项系数。',
      '计算后把 <span class="math">A=-1/2</span> 写成正值；直接求导验证可发现符号错误。',
      '把 <span class="math">-(x/2)cos x</span> 错当成可并入 <span class="math">C<sub>1</sub>cos x</span> 的项，漏掉其中的自变量因子。'
    ]
  },
  {
    id: 'ORG-ODE-019',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['midterm'],
    type: '解答题',
    difficulty: 2,
    time: 10,
    title: '恒温环境中的冷却模型',
    source: '高数下册原创专项 · 补充',
    tags: ['简单应用', '牛顿冷却', '一阶线性', '初值问题'],
    stem: '某物体置于温度恒为 <span class="math">20℃</span> 的环境中，其温度 <span class="math">T(t)</span>（单位：℃）满足 <span class="math">dT/dt=-k(T-20)</span>，其中 <span class="math">t</span> 以分钟计，<span class="math">k&gt;0</span>。已知 <span class="math">T(0)=80</span>，<span class="math">T(10)=50</span>。求冷却规律 <span class="math">T(t)</span>，并求物体温度降至 <span class="math">30℃</span> 所需的时间。',
    answer: '<span class="math">k=ln2/10</span>，冷却规律为 <span class="math">T(t)=20+60·2<sup>-t/10</sup></span>。降至 <span class="math">30℃</span> 时，<span class="math">t=10ln6/ln2=10log<sub>2</sub>6≈25.85</span> 分钟。',
    steps: [
      {
        title: '求含冷却系数的温度表达式',
        content: '令 <span class="math">U=T-20</span>，则 <span class="math">U′=-kU</span>，所以 <span class="math">U=Ce<sup>-kt</sup></span>。由 <span class="math">T(0)=80</span> 得 <span class="math">U(0)=60</span>，故 <span class="math">T(t)=20+60e<sup>-kt</sup></span>。'
      },
      {
        title: '利用第二个温度数据定参数',
        content: '由 <span class="math">T(10)=50</span>，得 <span class="math">50=20+60e<sup>-10k</sup></span>，即 <span class="math">e<sup>-10k</sup>=1/2</span>。因此 <span class="math">k=ln2/10</span>，并可写为 <span class="math">e<sup>-kt</sup>=2<sup>-t/10</sup></span>，得到答案中的冷却规律。'
      },
      {
        title: '求目标温度对应的时间',
        content: '令 <span class="math">T(t)=30</span>，则 <span class="math">30=20+60·2<sup>-t/10</sup></span>，所以 <span class="math">2<sup>-t/10</sup>=1/6</span>。两边取对数，得 <span class="math">t=10ln6/ln2≈25.85</span> 分钟；该时刻晚于已知的第 <span class="math">10</span> 分钟，符合持续冷却的趋势。'
      }
    ],
    analysis: '模型中的温差满足最简指数衰减方程，先作温度平移可避免把环境温度误并入比例系数。第一个条件确定初值常数，第二个条件确定未知冷却系数，二者作用不同；求目标时刻只需再解一个指数方程。',
    pitfalls: [
      '把模型错写为温度本身指数衰减，使用 <span class="math">T=80e<sup>-kt</sup></span>，从而不能趋向环境温度 <span class="math">20℃</span>。',
      '由 <span class="math">T(10)=50</span> 得到 <span class="math">e<sup>-10k</sup>=1/2</span> 时漏减环境温度，误用 <span class="math">50/80</span>。',
      '求目标时间时把 <span class="math">1/6</span> 的对数符号弄反，或忘记时间单位为分钟。'
    ]
  },
  {
    id: 'ORG-ODE-020',
    course: 'calculus',
    chapter: 'ode',
    kind: 'sync',
    paper: ['final'],
    type: '解答题',
    difficulty: 3,
    time: 12,
    title: '无阻尼振动的位移与首次正向极值',
    source: '高数下册原创专项 · 补充',
    tags: ['简单应用', '简谐振动', '二阶常系数', '初值问题'],
    stem: '一质点作无阻尼直线振动，其位移 <span class="math">x(t)</span>（单位：m）满足 <span class="math">x″+4x=0</span>，其中时间 <span class="math">t</span> 以秒计。已知 <span class="math">x(0)=3</span>，<span class="math">x′(0)=4</span>。求位移规律、振幅，以及质点第一次到达正向最大位移的时刻。',
    answer: '<span class="math">x(t)=3cos 2t+2sin 2t</span>（m），振幅为 <span class="math">√13</span>（m），第一次到达正向最大位移的时刻为 <span class="math">t=(1/2)arctan(2/3)</span>（s）。',
    steps: [
      {
        title: '由初值确定振动规律',
        content: '特征方程 <span class="math">r<sup>2</sup>+4=0</span> 的根为 <span class="math">±2i</span>，故 <span class="math">x=C<sub>1</sub>cos 2t+C<sub>2</sub>sin 2t</span>。由 <span class="math">x(0)=3</span> 得 <span class="math">C<sub>1</sub>=3</span>；又 <span class="math">x′(0)=2C<sub>2</sub>=4</span>，得 <span class="math">C<sub>2</sub>=2</span>。'
      },
      {
        title: '用相幅形式求振幅',
        content: '把 <span class="math">3cos 2t+2sin 2t</span> 写成 <span class="math">√13 cos(2t-φ)</span>，其中 <span class="math">cosφ=3/√13</span>、<span class="math">sinφ=2/√13</span>，并取 <span class="math">φ=arctan(2/3)∈(0,π/2)</span>。因此振幅为 <span class="math">√13</span>。'
      },
      {
        title: '确定第一次正向最大值',
        content: '正向最大值在 <span class="math">2t-φ=0</span> 时首次达到，所以 <span class="math">t=φ/2=(1/2)arctan(2/3)</span>。也可由 <span class="math">x′=-6sin 2t+4cos 2t=0</span> 得 <span class="math">tan 2t=2/3</span>；因 <span class="math">x′(0)=4&gt;0</span>，首个该驻点为正向最大值，且此处 <span class="math">x″=-4x=-4√13&lt;0</span>。'
      }
    ],
    analysis: '位移模型是二阶常系数齐次方程，共轭虚根直接给出简谐振动。初值用于确定正弦、余弦系数；求振幅和首次最大值时，合成单一余弦并配合导数符号判断，比单纯解驻点方程更能排除最小值。',
    pitfalls: [
      '由 <span class="math">r=±2i</span> 写出 <span class="math">cos t，sin t</span>，漏掉角频率 <span class="math">2</span>。',
      '由 <span class="math">x′(0)=4</span> 错得 <span class="math">C<sub>2</sub>=4</span>，正确关系是 <span class="math">2C<sub>2</sub>=4</span>。',
      '把振幅误算为 <span class="math">3+2=5</span>，正弦、余弦系数的合成应使用平方和开方。',
      '只解 <span class="math">x′=0</span> 而不判断首个驻点性质，可能把后续负向最小值混入答案。'
    ]
  }
];
