// 公开真题题干与公开参考解答；保留原始链接以便核查。PDF 数学公式以原页为准。
window.EXAM_QUESTIONS = [
  {
    "id": "PKU-B1-2020-MID-Q01",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2020-MID",
    "paperTitle": "2020 高数B1 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 20,
    "title": "第 1 题 · 求极限： 1. x + x 2 + x + 1 -…",
    "source": "2020 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2020%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2020-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2020期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "极限"
    ],
    "stem": "（20 分） 求极限：<br><br>（1）<span class=\"math\">\\[\\lim_{x \\to +\\infty} \\left( \\sqrt{x^2 + x + 1} - x \\right)\\]</span><br>（2）<span class=\"math\">\\[\\lim_{n \\to +\\infty} \\sum_{k=1}^{n} \\frac{n}{n^2 + k^2}\\]</span><br>（3）<span class=\"math\">\\[\\lim_{n \\to \\infty} n(\\sqrt[n^2]{n}-1)\\]</span><br>（4）<span class=\"math\">\\[\\lim_{x \\to 0} (1+2x)^{\\frac{(x+1)^2}x}\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "求极限。<br><br>（1）<span class=\"math\">\\[\\begin{aligned}\n       \\lim_{x \\to +\\infty} \\left( \\sqrt{x^2 + x + 1} - x \\right) &amp; = \\lim_{x \\to +\\infty} \\frac{(\\sqrt{x^2 + x + 1} - x)(\\sqrt{x^2 + x + 1} + x)}{\\sqrt{x^2 + x + 1} + x} \\\\\n       &amp; = \\lim_{x \\to +\\infty} \\frac{x^2 + x + 1 - x^2}{\\sqrt{x^2 + x + 1} + x} \\\\\n       &amp; = \\lim_{x \\to +\\infty} \\frac{x + 1}{\\sqrt{x^2 + x + 1} + x} \\\\\n       &amp; = \\lim_{x \\to +\\infty} \\frac{1 + \\frac{1}{x}}{\\sqrt{1 + \\frac{1}{x} + \\frac{1}{x^2}} + 1} \\\\\n       &amp; = \\frac{1+0}{\\sqrt{1+0+0} + 1} \\\\\n       &amp; = \\frac{1}{2}\n       \\end{aligned}\\]</span><br>（2）此为黎曼和求极限，可转化为定积分求解。<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\lim_{n \\to +\\infty} \\sum_{k=1}^{n} \\frac{n}{n^2 + k^2} &amp; = \\lim_{n \\to +\\infty} \\sum_{k=1}^{n} \\frac{n}{n^2(1 + \\frac{k^2}{n^2})} \\\\\n        &amp; = \\lim_{n \\to +\\infty} \\sum_{k=1}^{n} \\frac{1}{n} \\frac{1}{1 + (\\frac{k}{n})^2} \\\\\n        &amp; = \\int_0^1 \\frac{1}{1+x^2} \\, \\mathrm{d}x \\\\\n        &amp; = \\left. \\arctan x \\right|_0^1 \\\\\n        &amp; = \\arctan 1 - \\arctan 0 \\\\\n        &amp; = \\frac{\\pi}{4}\n        \\end{aligned}\\]</span><br>（3）利用等价无穷小 <span class=\"math\">\\(e^u - 1 \\sim u \\ (u \\to 0)\\)</span> 来求解。<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\lim_{n \\to \\infty} n(\\sqrt[n^2]{n}-1) &amp; = \\lim_{n \\to \\infty} n(n^{\\frac{1}{n^2}}-1) \\\\\n        &amp; = \\lim_{n \\to \\infty} n(e^{\\frac{1}{n^2}\\ln n}-1) \\\\\n        \\end{aligned}\\]</span><br><br>        令 <span class=\"math\">\\(u = \\frac{\\ln n}{n^2}\\)</span>，当 <span class=\"math\">\\(n \\to \\infty\\)</span> 时，<span class=\"math\">\\(u \\to 0\\)</span>。因此，我们可以使用等价无穷小替换：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        &amp; = \\lim_{n \\to \\infty} n \\cdot \\frac{\\ln n}{n^2} \\\\\n        &amp; = \\lim_{n \\to \\infty} \\frac{\\ln n}{n} \\\\\n        &amp; = 0\n        \\end{aligned}\\]</span><br>（4）利用重要极限 <span class=\"math\">\\(\\lim_{u \\to \\infty} (1 + \\frac{1}{u})^u = e\\)</span> 进行求解。<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\lim_{x \\to 0} (1+2x)^{\\frac{(x+1)^2}x} &amp; = \\lim_{x \\to 0} \\left[ (1+2x)^{\\frac{1}{2x}} \\right]^{2x \\cdot \\frac{(x+1)^2}{x}} \\\\\n        &amp; = \\lim_{x \\to 0} e^{2(x+1)^2} \\\\\n        &amp; = e^{2(0+1)^2} \\\\\n        &amp; = e^2\n        \\end{aligned}\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2020-MID-Q02",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2020-MID",
    "paperTitle": "2020 高数B1 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 20,
    "title": "第 2 题 · 求积分： 1. 0 1 x + x 2 + 1 \\…",
    "source": "2020 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2020%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2020-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2020期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "积分计算"
    ],
    "stem": "（20 分） 求积分：<br><br>（1）<span class=\"math\">\\[\\int_0^1 \\ln(x + \\sqrt{x^2 + 1}) \\, \\mathrm{d}x\\]</span><br>（2）<span class=\"math\">\\[\\int_0^1 \\frac{4x^3 + 2x^2 + 3x + 1}{x(x + 1)(x^2 + 1)} \\, \\mathrm{d}x\\]</span><br>（3）<span class=\"math\">\\[\\int_0^1 x^4 \\sqrt{1 - x^2} \\, \\mathrm{d}x\\]</span><br>（4）<span class=\"math\">\\[\\int_{-1}^1 (x^4 + 2x^2 + 1) \\sin^3 x \\, \\mathrm{d}x\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "1.  使用分部积分法，令 <span class=\"math\">\\(u = \\ln(x + \\sqrt{x^2 + 1})\\)</span>，则 <span class=\"math\">\\(\\mathrm{d}u = \\frac{1}{\\sqrt{x^2+1}} \\mathrm{d}x\\)</span><br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\int_0^1 \\ln(x + \\sqrt{x^2 + 1}) \\, \\mathrm{d}x &amp;= \\left[ x \\ln(x + \\sqrt{x^2 + 1}) \\right]_0^1 - \\int_0^1 \\frac{x}{\\sqrt{x^2+1}} \\, \\mathrm{d}x \\\\\n        &amp;= \\ln(1+\\sqrt{2}) - \\left[ \\sqrt{x^2+1} \\right]_0^1 \\\\\n        &amp;= \\ln(1+\\sqrt{2}) - (\\sqrt{2} - 1) \\\\\n        &amp;= \\ln(1+\\sqrt{2}) - \\sqrt{2} + 1\n        \\end{aligned}\\]</span><br><br>        （或者也可以直接用双曲三角函数换元立得）<br><br>（1）将被积函数进行部分分式分解，设<br><br>        <span class=\"math\">\\[\\frac{4x^3 + 2x^2 + 3x + 1}{x(x + 1)(x^2 + 1)} = \\frac{A}{x} + \\frac{B}{x+1} + \\frac{Cx+D}{x^2+1}\\]</span><br><br>        通分后比较分子系数可得方程组：<br><br>        <span class=\"math\">\\[\\begin{cases} A+B+C = 4 \\\\ A+C+D = 2 \\\\ A+B+D=3 \\\\ A=1 \\end{cases}\\]</span><br><br>        解得：<br><br>        <span class=\"math\">\\[A=1, \\quad B=2, \\quad C=1, \\quad D=0\\]</span><br><br>        因此原积分为：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\int_0^1 \\left(\\frac{1}{x} + \\frac{2}{x+1} + \\frac{x}{x^2+1}\\right) \\, \\mathrm{d}x\n        \\end{aligned}\\]</span><br><br>        由于 <span class=\"math\">\\(\\ln|x|\\)</span> 在 <span class=\"math\">\\(x=0\\)</span> 处是瑕点（下册广义积分内容），我们取极限：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        &amp;= \\lim_{a \\to 0^+} \\left[ \\ln x + 2\\ln(x+1) + \\frac{1}{2}\\ln(x^2+1) \\right]_a^1 \\\\\n        &amp;= \\left( \\ln 1 + 2\\ln 2 + \\frac{1}{2}\\ln 2 \\right) - \\lim_{a \\to 0^+} \\left( \\ln a + 2\\ln(a+1) + \\frac{1}{2}\\ln(a^2+1) \\right) \\\\\n        &amp;= \\left( \\frac{5}{2}\\ln 2 \\right) - (-\\infty) \\\\\n        &amp;= \\infty\n        \\end{aligned}\\]</span><br><br>        故原式积分不存在（积分发散）。<br><br>（1）令 <span class=\"math\">\\(x = \\sin\\theta\\)</span>，则 <span class=\"math\">\\(\\mathrm{d}x = \\cos\\theta \\, \\mathrm{d}\\theta\\)</span>。<br><br>        当 <span class=\"math\">\\(x=0\\)</span> 时，<span class=\"math\">\\(\\theta=0\\)</span>；当 <span class=\"math\">\\(x=1\\)</span> 时，<span class=\"math\">\\(\\theta = \\frac{\\pi}{2}\\)</span>。<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\int_0^1 x^4 \\sqrt{1 - x^2} \\, \\mathrm{d}x &amp;= \\int_0^{\\pi/2} \\sin^4\\theta \\sqrt{1-\\sin^2\\theta} \\cos\\theta \\, \\mathrm{d}\\theta \\\\\n        &amp;= \\int_0^{\\pi/2} \\sin^4\\theta \\cos^2\\theta \\, \\mathrm{d}\\theta \\\\\n        \\end{aligned}\\]</span><br><br>        利用 Wallis 公式，即对于正整数 <span class=\"math\">\\(n\\)</span>：<br><br>        <span class=\"math\">\\[\\int_0^{\\pi/2} \\sin^n x \\, \\mathrm{d}x = \\int_0^{\\pi/2} \\cos^n x \\, \\mathrm{d}x =\n        \\begin{cases}\n        \\frac{(n-1)!!}{n!!} \\cdot \\frac{\\pi}{2} &amp; \\text{当 } n \\text{ 为正偶数} \\\\\n        \\frac{(n-1)!!}{n!!} &amp; \\text{当 } n \\text{ 为正奇数}\n        \\end{cases}\\]</span><br><br>        所以：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\int_0^{\\pi/2} \\sin^4\\theta \\cos^2\\theta \\, \\mathrm{d}\\theta &amp;= \\int_0^{\\pi/2} \\sin^4\\theta (1 - \\sin^2\\theta) \\, \\mathrm{d}\\theta \\\\\n        &amp;= \\int_0^{\\pi/2} \\sin^4\\theta \\, \\mathrm{d}\\theta - \\int_0^{\\pi/2} \\sin^6\\theta \\, \\mathrm{d}\\theta \\\\\n        &amp;= \\left( \\frac{3!!}{4!!} \\cdot \\frac{\\pi}{2} \\right) - \\left( \\frac{5!!}{6!!} \\cdot \\frac{\\pi}{2} \\right) \\\\\n        &amp;= \\left( \\frac{3}{8} \\cdot \\frac{\\pi}{2} \\right) - \\left( \\frac{15}{48} \\cdot \\frac{\\pi}{2} \\right) \\\\\n        &amp;= \\frac{\\pi}{32}\n        \\end{aligned}\\]</span><br>（1）考察被积函数的奇偶性。<br><br>        令 <span class=\"math\">\\(g(x) = x^4 + 2x^2 + 1 = (x^2+1)^2\\)</span>。这是一个偶函数，因为<br><br>        <span class=\"math\">\\[g(-x) = ((-x)^2+1)^2 = (x^2+1)^2 = g(x)\\]</span><br><br>        令 <span class=\"math\">\\(h(x) = \\sin^3 x\\)</span>。这是一个奇函数，因为<br><br>        <span class=\"math\">\\[h(-x) = (\\sin(-x))^3 = (-\\sin x)^3 = -\\sin^3 x = -h(x)\\]</span><br><br>        被积函数 <span class=\"math\">\\(f(x) = g(x)h(x)\\)</span> 是一个偶函数与一个奇函数的乘积，因此是奇函数。<br><br>        对于定义在对称区间 <span class=\"math\">\\([-a, a]\\)</span> 上的任何奇函数 <span class=\"math\">\\(f(x)\\)</span>，其定积分为零。<br><br>        所以：<br><br>        <span class=\"math\">\\[\\int_{-1}^1 (x^4 + 2x^2 + 1) \\sin^3 x \\, \\mathrm{d}x = 0\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2020-MID-Q03",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2020-MID",
    "paperTitle": "2020 高数B1 期中",
    "questionNumber": 3,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 3 题 · 给定一个有区间 a, b , 已知函数 f x :…",
    "source": "2020 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2020%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2020-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2020期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "极限"
    ],
    "stem": "（10 分）给定一个有区间 <span class=\"math\">\\([a, b]\\)</span>, 已知函数 <span class=\"math\">\\(f(x) : [a, b] \\to [a, b]\\)</span> 满足对于任意 <span class=\"math\">\\(x, y \\in [a, b]\\)</span> 都有<br><br>    <span class=\"math\">\\[|f(x) - f(y)| \\leq |x - y|.\\]</span><br><br>    证明由任意选取的初值 <span class=\"math\">\\(x_1 \\in [a, b]\\)</span> 及推导公式 <br><br>    <span class=\"math\">\\[x_{n+1} = \\frac{1}{2} (x_n + f(x_n))\\]</span><br><br>    所定义的序列 <span class=\"math\">\\(\\{x_n\\}\\)</span> 存在极限。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "我们需要证明由 <span class=\"math\">\\(x_{n+1} = \\frac{1}{2} (x_n + f(x_n))\\)</span> 定义的序列 <span class=\"math\">\\(\\{x_n\\}\\)</span> 收敛。我们将使用“单调有界数列必收敛”这一定理（这一定理的证明是高等数学 A / 数学分析的内容，不需要掌握）。<br><br>（1）有界性证明<br><br>        我们用数学归纳法证明对任意 <span class=\"math\">\\(n \\in \\mathbb{N}^+\\)</span>, <span class=\"math\">\\(x_n \\in [a, b]\\)</span>。<br><br>        基础步骤：根据题意，<span class=\"math\">\\(x_1 \\in [a, b]\\)</span>。<br><br>        归纳步骤：假设 <span class=\"math\">\\(x_n \\in [a, b]\\)</span>。因为函数 <span class=\"math\">\\(f\\)</span> 的值域是 <span class=\"math\">\\([a, b]\\)</span>，所以 <span class=\"math\">\\(f(x_n) \\in [a, b]\\)</span>。故显然 <span class=\"math\">\\(x_{n+1} = \\frac{1}{2} (x_n + f(x_n))\\)</span> 也必然在该区间内。即 <span class=\"math\">\\(a \\le x_{n+1} \\le b\\)</span>。<br><br>        因此，序列 <span class=\"math\">\\(\\{x_n\\}\\)</span> 有界。<br><br>（2）单调性分析<br><br>        考察序列相邻两项的差：<br><br>        <span class=\"math\">\\[x_{n+1} - x_n = \\frac{1}{2} (x_n + f(x_n)) - x_n = \\frac{1}{2} (f(x_n) - x_n)\\]</span><br><br>        序列的单调性取决于 <span class=\"math\">\\(f(x_n) - x_n\\)</span> 的符号。<br><br>        我们分情况讨论：<br><br>（1）如果存在某一项 <span class=\"math\">\\(x_k\\)</span> 使得 <span class=\"math\">\\(f(x_k) = x_k\\)</span>（即 <span class=\"math\">\\(x_k\\)</span> 是 <span class=\"math\">\\(f\\)</span> 的不动点），则 <span class=\"math\">\\(x_{k+1} = \\frac{1}{2}(x_k + f(x_k)) = x_k\\)</span>。依此类推，<span class=\"math\">\\(x_{n} = x_k\\)</span> 对所有 <span class=\"math\">\\(n \\ge k\\)</span> 成立。此时序列为常数列，显然收敛于 <span class=\"math\">\\(x_k\\)</span>。<br><br>（2）假设对任意 <span class=\"math\">\\(n\\)</span>, <span class=\"math\">\\(f(x_n) \\neq x_n\\)</span>。<br><br>            不妨设 <span class=\"math\">\\(f(x_1) &gt; x_1\\)</span>，对于 <span class=\"math\">\\(f(x_1) &lt; x_1\\)</span> 的情况，类似可证。<br><br>            在这种情况下，<span class=\"math\">\\(x_2 - x_1 = \\frac{1}{2}(f(x_1) - x_1) &gt; 0\\)</span>，所以 <span class=\"math\">\\(x_2 &gt; x_1\\)</span>。<br><br>            我们将证明整个序列是非递减的，即对于所有 <span class=\"math\">\\(n \\geq 1\\)</span>，都有 <span class=\"math\">\\(x_{n+1} \\geq x_n\\)</span>。<br><br>            我们使用数学归纳法：<br><br>（1）基础情况：<span class=\"math\">\\(n=1\\)</span> 时，<span class=\"math\">\\(x_2 &gt; x_1\\)</span> 已知。<br><br>（2）归纳假设：假设对于某个 <span class=\"math\">\\(k \\geq 1\\)</span>，<span class=\"math\">\\(x_{k+1} \\geq x_k\\)</span> 成立。<br><br>（3）归纳步骤：我们需要证明 <span class=\"math\">\\(x_{k+2} \\geq x_{k+1}\\)</span>。<br><br>                这等价于证明 <span class=\"math\">\\(f(x_{k+1}) - x_{k+1} \\geq 0\\)</span>。<br><br>                我们利用函数的非扩张性条件 <span class=\"math\">\\(|f(x) - f(y)| \\leq |x - y|\\)</span>。令 <span class=\"math\">\\(x=x_{k+1}, y=x_k\\)</span>。<br><br>                因为 <span class=\"math\">\\(x_{k+1} \\geq x_k\\)</span>，所以 <span class=\"math\">\\(|x_{k+1} - x_k| = x_{k+1} - x_k\\)</span>。<br><br>                于是我们有：<br><br>                <span class=\"math\">\\[|f(x_{k+1}) - f(x_k)| \\leq x_{k+1} - x_k\\]</span><br><br>                这可以写成：<br><br>                <span class=\"math\">\\[-(x_{k+1} - x_k) \\leq f(x_{k+1}) - f(x_k) \\leq x_{k+1} - x_k\\]</span><br><br>                我们关注左边的不等式：<br><br>                <span class=\"math\">\\[f(x_{k+1}) \\geq f(x_k) - (x_{k+1} - x_k)\\]</span><br><br>                现在我们来考察 <span class=\"math\">\\(f(x_{k+1}) - x_{k+1}\\)</span>：<br><br>                <span class=\"math\">\\[\\begin{aligned}\n                f(x_{k+1}) - x_{k+1} &amp; \\geq [f(x_k) - (x_{k+1} - x_k)] - x_{k+1} \\\\\n                &amp; = f(x_k) + x_k - 2x_{k+1}\n                \\end{aligned}\\]</span><br><br>                将递推公式 <span class=\"math\">\\(x_{k+1} = \\frac{1}{2}(x_k + f(x_k))\\)</span> 代入上式，我们得到：<br><br>                <span class=\"math\">\\[\\begin{aligned}\n                f(x_{k+1}) - x_{k+1} &amp; \\geq f(x_k) + x_k - 2 \\left( \\frac{1}{2}(x_k + f(x_k)) \\right) \\\\\n                &amp; = f(x_k) + x_k - (x_k + f(x_k)) \\\\\n                &amp; = 0\n                \\end{aligned}\\]</span><br><br>                这就证明了 <span class=\"math\">\\(f(x_{k+1}) - x_{k+1} \\geq 0\\)</span>。因此，<span class=\"math\">\\(x_{k+2} - x_{k+1} = \\frac{1}{2}(f(x_{k+1}) - x_{k+1}) \\geq 0\\)</span>，即 <span class=\"math\">\\(x_{k+2} \\geq x_{k+1}\\)</span>。<br><br>                所以，如果 <span class=\"math\">\\(f(x_1) &gt; x_1\\)</span>，序列 <span class=\"math\">\\(\\{x_n\\}\\)</span> 是一个非递减序列。<br><br>            综上所述，如果对于任意 <span class=\"math\">\\(n\\)</span>, <span class=\"math\">\\(f(x_n) \\neq x_n\\)</span>，那么序列 <span class=\"math\">\\(\\{x_n\\}\\)</span> 总是单调的。<br><br>    我们在第一步证明了序列 <span class=\"math\">\\(\\{x_n\\}\\)</span> 是有界的（总是在 <span class=\"math\">\\([a, b]\\)</span> 区间内）。<br><br>    我们在第二步证明了序列 <span class=\"math\">\\(\\{x_n\\}\\)</span> 是单调的（非递增、非递减或常数）。<br><br>    根据单调有界数列必收敛定理，我们得出结论：序列 <span class=\"math\">\\(\\{x_n\\}\\)</span> 存在极限。<br><br>    证明完毕。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2020-MID-Q04",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2020-MID",
    "paperTitle": "2020 高数B1 期中",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 4 题 · 求导数： 1. 设 y = x 2，求 y n 0…",
    "source": "2020 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2020%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2020-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2020期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "积分计算"
    ],
    "stem": "（10 分）求导数：<br><br>（1）设 <span class=\"math\">\\(y = (\\arcsin x)^2\\)</span>，求 <span class=\"math\">\\(y^{(n)}(0)\\)</span>；<br><br>（2）<span class=\"math\">\\[\\frac{\\mathrm{d}}{\\mathrm{d}x} \\int_{x^3 + 1}^{2^x} \\frac{\\sin t}{t^4 + 2} \\, \\mathrm{d}t.\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "1. 这是一个通过建立微分方程和使用莱布尼茨公式求解高阶导数的问题。<br><br>        首先求一阶、二阶导数：<br><br>        <span class=\"math\">\\[y&#x27; = 2(\\arcsin x) \\cdot \\frac{1}{\\sqrt{1-x^2}} \\\\\n        y&#x27;&#x27; = 2 \\left( \\frac{1}{\\sqrt{1-x^2}} \\cdot \\frac{1}{\\sqrt{1-x^2}} + \\arcsin x \\cdot \\frac{x}{(1-x^2)^{3/2}} \\right) = \\frac{2}{1-x^2} + \\frac{x}{1-x^2} y&#x27;\\]</span><br><br>        整理得：<br><br>        <span class=\"math\">\\[(1-x^2)y&#x27;&#x27; = 2 + xy&#x27;\\]</span><br><br>        即<br><br>        <span class=\"math\">\\[(1-x^2)y&#x27;&#x27; - xy&#x27; - 2 = 0\\]</span><br><br>        在 <span class=\"math\">\\(x=0\\)</span> 处，我们有：<br><br>        <span class=\"math\">\\[\\begin{cases}\n        y(0) = (\\arcsin 0)^2 = 0 \\\\\n        y&#x27;(0) = 2(\\arcsin 0) \\cdot 1 = 0 \\\\\n        \\end{cases}\\]</span><br><br>        将 <span class=\"math\">\\(x=0\\)</span> 代入微分方程：<br><br>        <span class=\"math\">\\[(1-0)y&#x27;&#x27;(0) - 0 \\cdot y&#x27;(0) - 2 = 0 \\implies y&#x27;&#x27;(0) = 2\\]</span><br><br>        对微分方程 <span class=\"math\">\\((1-x^2)y&#x27;&#x27; - xy&#x27; - 2 = 0\\)</span> 两边求 <span class=\"math\">\\(n\\)</span> 阶导数（<span class=\"math\">\\(n \\ge 1\\)</span>），使用莱布尼茨公式：<br><br>        <span class=\"math\">\\[\\frac{\\mathrm{d}^n}{\\mathrm{d}x^n}[(1-x^2)y&#x27;&#x27;] - \\frac{\\mathrm{d}^n}{\\mathrm{d}x^n}[xy&#x27;] - \\frac{\\mathrm{d}^n}{\\mathrm{d}x^n}[2] = 0\\]</span><br><br>        <span class=\"math\">\\[[(1-x^2)y^{(n+2)} + C_n^1(-2x)y^{(n+1)} + C_n^2(-2)y^{(n)}] - [xy^{(n+1)} + C_n^1(1)y^{(n)}] - 0 = 0\\]</span><br><br>        <span class=\"math\">\\[(1-x^2)y^{(n+2)} - 2nxy^{(n+1)} - n(n-1)y^{(n)} - xy^{(n+1)} - ny^{(n)} = 0\\]</span><br><br>        整理得：<br><br>        <span class=\"math\">\\[(1-x^2)y^{(n+2)} - (2n+1)xy^{(n+1)} - (n^2)y^{(n)} = 0\\]</span><br><br>        将 <span class=\"math\">\\(x=0\\)</span> 代入上式，得到关于 <span class=\"math\">\\(y^{(n)}(0)\\)</span> 的递推关系：<br><br>        <span class=\"math\">\\[y^{(n+2)}(0) - n^2 y^{(n)}(0) = 0 \\implies y^{(n+2)}(0) = n^2 y^{(n)}(0)\\]</span><br><br>        利用此递推关系：<br><br>（1）当 <span class=\"math\">\\(n\\)</span> 为奇数时：<span class=\"math\">\\(y^{(3)}(0) = 1^2 y^{(1)}(0) = 1^2 \\cdot 0 = 0\\)</span>。由此可知，所有奇数阶导数在 <span class=\"math\">\\(x=0\\)</span> 处均为 0。<br><br>            <span class=\"math\">\\[y^{(2k+1)}(0) = 0\\]</span><br>（2）当 <span class=\"math\">\\(n\\)</span> 为偶数时（令 <span class=\"math\">\\(n=2k\\)</span>）：<br><br>            <span class=\"math\">\\[\\begin{aligned}\n            y^{(2)}(0) &amp;= 2 \\\\\n            y^{(4)}(0) &amp;= 2^2 y^{(2)}(0) = 2^2 \\cdot 2 \\\\\n            y^{(6)}(0) &amp;= 4^2 y^{(4)}(0) = 4^2 \\cdot 2^2 \\cdot 2 \\\\\n            &amp;... \\\\\n            y^{(2k)}(0) &amp;= (2k-2)^2 y^{(2k-2)}(0) = (2k-2)^2 (2k-4)^2 \\cdots 4^2 \\cdot 2^2 \\cdot y^{(2)}(0) \\\\\n            y^{(2k)}(0) &amp;= [(2k-2)!!]^2 \\cdot 2\n            \\end{aligned}\\]</span><br><br>        综上，<br><br>        <span class=\"math\">\\[y^{(n)}(0) =\n        \\begin{cases}\n        0 &amp; n \\text{为奇数} \\\\\n        2 \\cdot ((n-2)!!)^2 &amp; n \\text{为偶数且 } n \\ge 2\n        \\end{cases}\\]</span><br>（1）根据变限积分求导法则（牛顿-莱布尼茨公式的推广）：<br><br>        如果 <span class=\"math\">\\(F(x) = \\int_{a(x)}^{b(x)} f(t) \\, \\mathrm{d}t\\)</span>，则 <span class=\"math\">\\(F&#x27;(x) = f(b(x))b&#x27;(x) - f(a(x))a&#x27;(x)\\)</span>。<br><br>        令 <span class=\"math\">\\(f(t) = \\frac{\\sin t}{t^4 + 2}\\)</span>，积分上限 <span class=\"math\">\\(b(x) = 2^x\\)</span>，积分下限 <span class=\"math\">\\(a(x) = x^3+1\\)</span>。<br><br>        我们有 <span class=\"math\">\\(b&#x27;(x) = 2^x \\ln 2\\)</span> 和 <span class=\"math\">\\(a&#x27;(x) = 3x^2\\)</span>。<br><br>        因此，<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\frac{\\mathrm{d}}{\\mathrm{d}x} \\int_{x^3 + 1}^{2^x} \\frac{\\sin t}{t^4 + 2} \\, \\mathrm{d}t &amp;= f(2^x) \\cdot (2^x)&#x27; - f(x^3+1) \\cdot (x^3+1)&#x27; \\\\\n        &amp;= \\frac{\\sin(2^x)}{(2^x)^4 + 2} \\cdot (2^x \\ln 2) - \\frac{\\sin(x^3+1)}{(x^3+1)^4+2} \\cdot (3x^2) \\\\\n        &amp;= \\frac{2^x \\ln 2 \\sin(2^x)}{2^{4x} + 2} - \\frac{3x^2 \\sin(x^3+1)}{(x^3+1)^4+2}\n        \\end{aligned}\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2020-MID-Q05",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2020-MID",
    "paperTitle": "2020 高数B1 期中",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 5 题 · 函数 f x 在 0,1 上连续，并且 f 0 =…",
    "source": "2020 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2020%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2020-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2020期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "综合证明"
    ],
    "stem": "（10 分）函数 <span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\([0,1]\\)</span> 上连续，并且 <span class=\"math\">\\(f(0) = f(1)\\)</span>。证明：存在 <span class=\"math\">\\(c \\in [0,1]\\)</span>，使得 <span class=\"math\">\\(f(c) = f(c + \\frac{1}{3})\\)</span>。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "构造一个辅助函数 <span class=\"math\">\\(g(x)\\)</span>，定义为：<br><br>    <span class=\"math\">\\[g(x) = f(x) - f\\left(x + \\frac{1}{3}\\right)\\]</span><br><br>    我们的目标是证明存在一点 <span class=\"math\">\\(c\\)</span>，使得 <span class=\"math\">\\(g(c)=0\\)</span>。要使 <span class=\"math\">\\(g(x)\\)</span> 有定义，其变量 <span class=\"math\">\\(x\\)</span> 和 <span class=\"math\">\\(x + \\frac{1}{3}\\)</span> 都必须在 <span class=\"math\">\\(f(x)\\)</span> 的定义域 <span class=\"math\">\\([0,1]\\)</span> 内。由此可得 <span class=\"math\">\\(x\\)</span> 的取值范围为 <span class=\"math\">\\([0, \\frac{2}{3}]\\)</span>。因为 <span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\([0,1]\\)</span> 上是连续的，所以 <span class=\"math\">\\(g(x)\\)</span> 作为两个连续函数的差，在其定义域 <span class=\"math\">\\([0, \\frac{2}{3}]\\)</span> 上也必然是连续的。<br><br>    接下来，我们考察 <span class=\"math\">\\(g(x)\\)</span> 在几个特殊点的值。我们选取点 <span class=\"math\">\\(0, \\frac{1}{3}, \\frac{2}{3}\\)</span> 进行计算，并加和他们的结果<br><br>    <span class=\"math\">\\[\\begin{aligned}\n    g(0) + g\\left(\\frac{1}{3}\\right) + g\\left(\\frac{2}{3}\\right) &amp;= \\left(f(0) - f\\left(\\frac{1}{3}\\right)\\right) + \\left(f\\left(\\frac{1}{3}\\right) - f\\left(\\frac{2}{3}\\right)\\right) + \\left(f\\left(\\frac{2}{3}\\right) - f(1)\\right) \\\\\n    &amp;= f(0) - f(1)\n    \\end{aligned}\\]</span><br><br>    根据题目给出的条件 <span class=\"math\">\\(f(0) = f(1)\\)</span>，上述和为零。<br><br>    <span class=\"math\">\\[g(0) + g\\left(\\frac{1}{3}\\right) + g\\left(\\frac{2}{3}\\right) = 0\\]</span><br><br>    如果 <span class=\"math\">\\(g(0), g(\\frac{1}{3}), g(\\frac{2}{3})\\)</span> 这三个值中有一个恰好为零，例如 <span class=\"math\">\\(g(0)=0\\)</span>，那么取 <span class=\"math\">\\(c=0\\)</span> 即可满足 <span class=\"math\">\\(g(c)=0\\)</span>，命题得证。<br><br>    如果这三个值都不为零，那么因为它们的和为零，所以它们不可能全部为正数，也不可能全部为负数。这意味着，其中必然至少存在一个正值和一个负值。不妨设存在 <span class=\"math\">\\(a, b \\in \\{0, \\frac{1}{3}, \\frac{2}{3}\\}\\)</span>，使得 <span class=\"math\">\\(g(a) &gt; 0\\)</span> 且 <span class=\"math\">\\(g(b) &lt; 0\\)</span>。由于 <span class=\"math\">\\(g(x)\\)</span> 在区间 <span class=\"math\">\\([0, \\frac{2}{3}]\\)</span> 上是连续的，它在包含 <span class=\"math\">\\(a\\)</span> 和 <span class=\"math\">\\(b\\)</span> 的子区间上自然也连续。根据介值定理，在 <span class=\"math\">\\(a\\)</span> 和 <span class=\"math\">\\(b\\)</span> 之间必定存在一点 <span class=\"math\">\\(c\\)</span>，使得 <span class=\"math\">\\(g(c)=0\\)</span>。<br><br>    综上所述，无论哪种情况，我们都能断定存在一点 <span class=\"math\">\\(c \\in [0, \\frac{2}{3}]\\)</span> 使得 <span class=\"math\">\\(g(c)=0\\)</span>。将 <span class=\"math\">\\(g(c)\\)</span> 的定义代回，即 <span class=\"math\">\\(f(c) - f(c + \\frac{1}{3}) = 0\\)</span>，也就是 <span class=\"math\">\\(f(c) = f(c + \\frac{1}{3})\\)</span>。由于 <span class=\"math\">\\([0, \\frac{2}{3}]\\)</span> 是 <span class=\"math\">\\([0,1]\\)</span> 的子集，这个 <span class=\"math\">\\(c\\)</span> 也位于 <span class=\"math\">\\([0,1]\\)</span> 内。<br><br>    证明完毕。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2020-MID-Q06",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2020-MID",
    "paperTitle": "2020 高数B1 期中",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 6 题 · 函数 f x 在 0,1 上有连续的导函数。证明：…",
    "source": "2020 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2020%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2020-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2020期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "不等式"
    ],
    "stem": "（10 分）函数 <span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\([0,1]\\)</span> 上有连续的导函数。证明：对于任意 <span class=\"math\">\\(x \\in [0,1]\\)</span>，有<br><br>    <span class=\"math\">\\[|f(x)| \\leq \\int_{0}^{1} |f(t)| \\mathrm{d}t + \\int_{0}^{1} |f&#x27;(t)| \\mathrm{d}t。\\]</span><br><br>    给出所有可能的 <span class=\"math\">\\(f(x)\\)</span>，使得上述不等式中等号对于所有 <span class=\"math\">\\(x \\in [0,1]\\)</span> 均成立。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "对于定义在 <span class=\"math\">\\([0,1]\\)</span> 上有连续导函数的 <span class=\"math\">\\(f(x)\\)</span>，对任意的 <span class=\"math\">\\(x, y \\in [0,1]\\)</span>，我们有：<br><br>    <span class=\"math\">\\[f(x) - f(y) = \\int_{y}^{x} f&#x27;(t) \\, \\mathrm{d}t\\]</span><br><br>    对上式两边取绝对值，并利用积分不等式 <span class=\"math\">\\(|\\int g| \\le \\int |g|\\)</span>，可得：<br><br>    <span class=\"math\">\\[|f(x) - f(y)| = \\left| \\int_{y}^{x} f&#x27;(t) \\, \\mathrm{d}t \\right| \\le \\left| \\int_{y}^{x} |f&#x27;(t)| \\, \\mathrm{d}t \\right|\\]</span><br><br>    由于 <span class=\"math\">\\(|f&#x27;(t)|\\)</span> 是一个非负函数，上式右端的积分值不会超过它在整个区间 <span class=\"math\">\\([0,1]\\)</span> 上的积分。因此，我们可以将积分区间放大到 <span class=\"math\">\\([0,1]\\)</span>，得到一个更强的界：<br><br>    <span class=\"math\">\\[|f(x) - f(y)| \\le \\int_{0}^{1} |f&#x27;(t)| \\, \\mathrm{d}t\\]</span><br><br>    接下来，利用三角不等式 <span class=\"math\">\\(|a| - |b| \\le |a-b|\\)</span>，我们有 <span class=\"math\">\\(|f(x)| - |f(y)| \\le |f(x) - f(y)|\\)</span>。结合上式，可得：<br><br>    <span class=\"math\">\\[|f(x)| \\le |f(y)| + \\int_{0}^{1} |f&#x27;(t)| \\, \\mathrm{d}t\\]</span><br><br>    这个不等式对任意的 <span class=\"math\">\\(y \\in [0,1]\\)</span> 都成立。<br><br>    由于 <span class=\"math\">\\(f(x)\\)</span> 在闭区间 <span class=\"math\">\\([0,1]\\)</span> 上连续，其绝对值 <span class=\"math\">\\(|f(x)|\\)</span> 也是连续的。根据极值定理， <span class=\"math\">\\(|f(x)|\\)</span> 在 <span class=\"math\">\\([0,1]\\)</span> 上必然存在一个最小值。我们设这个最小值为 <span class=\"math\">\\(|f(y_0)|\\)</span>，其中 <span class=\"math\">\\(y_0 \\in [0,1]\\)</span>。这意味着对任意 <span class=\"math\">\\(t \\in [0,1]\\)</span>，都有 <span class=\"math\">\\(|f(y_0)| \\le |f(t)|\\)</span>。<br><br>    将这个不等式在 <span class=\"math\">\\([0,1]\\)</span> 上积分，我们得到：<br><br>    <span class=\"math\">\\[\\int_{0}^{1} |f(y_0)| \\, \\mathrm{d}t \\le \\int_{0}^{1} |f(t)| \\, \\mathrm{d}t\\]</span><br><br>    由于 <span class=\"math\">\\(|f(y_0)|\\)</span> 是一个常数，上式左边等于 <span class=\"math\">\\(|f(y_0)|(1-0) = |f(y_0)|\\)</span>。所以，<span class=\"math\">\\(|f(y_0)| \\le \\int_{0}^{1} |f(t)| \\, \\mathrm{d}t\\)</span>。<br><br>    现在，我们将 <span class=\"math\">\\(y\\)</span> 替换为这个特定的 <span class=\"math\">\\(y_0\\)</span>，并把上述结果代入我们之前推导出的不等式中，便可完成证明：<br><br>    <span class=\"math\">\\[|f(x)| \\le |f(y_0)| + \\int_{0}^{1} |f&#x27;(t)| \\, \\mathrm{d}t \\le \\int_{0}^{1} |f(t)| \\, \\mathrm{d}t + \\int_{0}^{1} |f&#x27;(t)| \\, \\mathrm{d}t\\]</span><br><br>    不等式得证。<br><br>    现在我们来探讨使得等号对所有 <span class=\"math\">\\(x \\in [0,1]\\)</span> 均成立的函数 <span class=\"math\">\\(f(x)\\)</span>。<br><br>    等式为：<br><br>    <span class=\"math\">\\[|f(x)| = \\int_{0}^{1} |f(t)| \\, \\mathrm{d}t + \\int_{0}^{1} |f&#x27;(t)| \\, \\mathrm{d}t\\]</span><br><br>    观察此式，右侧是一个不依赖于 <span class=\"math\">\\(x\\)</span> 的常数。因此，要使等号对所有 <span class=\"math\">\\(x \\in [0,1]\\)</span> 成立，左侧的 <span class=\"math\">\\(|f(x)|\\)</span> 也必须是一个常数。我们设 <span class=\"math\">\\(|f(x)| = M\\)</span>，其中 <span class=\"math\">\\(M \\ge 0\\)</span> 是一个常数。<br><br>    将 <span class=\"math\">\\(|f(x)| = M\\)</span> 代入等式中，我们得到：<br><br>    <span class=\"math\">\\[M = \\int_{0}^{1} M \\, \\mathrm{d}t + \\int_{0}^{1} |f&#x27;(t)| \\, \\mathrm{d}t\\]</span><br><br>    计算右侧的第一个积分，<span class=\"math\">\\(\\int_{0}^{1} M \\, \\mathrm{d}t = M\\)</span>。于是等式变为：<br><br>    <span class=\"math\">\\[M = M + \\int_{0}^{1} |f&#x27;(t)| \\, \\mathrm{d}t\\]</span><br><br>    这立即导出：<br><br>    <span class=\"math\">\\[\\int_{0}^{1} |f&#x27;(t)| \\, \\mathrm{d}t = 0\\]</span><br><br>    由于 <span class=\"math\">\\(f&#x27;(t)\\)</span> 是连续函数，那么 <span class=\"math\">\\(|f&#x27;(t)|\\)</span> 是一个非负的连续函数。对于一个非负连续函数，其在某个区间上的积分为零的充分必要条件是该函数在此区间上恒为零。<br><br>    因此，我们必须有 <span class=\"math\">\\(|f&#x27;(t)| = 0\\)</span> 对所有 <span class=\"math\">\\(t \\in [0,1]\\)</span> 成立，这等价于 <span class=\"math\">\\(f&#x27;(t) = 0\\)</span> 对所有 <span class=\"math\">\\(t \\in [0,1]\\)</span> 成立。<br><br>    一个函数在整个区间上的导数恒为零，意味着这个函数在该区间上必然是一个常函数。所以，<span class=\"math\">\\(f(x) = C\\)</span>，其中 <span class=\"math\">\\(C\\)</span> 为任意实常数。<br><br>    我们可以验证，当 <span class=\"math\">\\(f(x)=C\\)</span> 时，<span class=\"math\">\\(f&#x27;(x)=0\\)</span>。代入原不等式：<br><br>    <span class=\"math\">\\[|C| \\le \\int_{0}^{1} |C| \\, \\mathrm{d}t + \\int_{0}^{1} |0| \\, \\mathrm{d}t\\]</span><br><br>    <span class=\"math\">\\[|C| \\le |C| \\cdot (1-0) + 0 \\implies |C| \\le |C|\\]</span><br><br>    这显然是一个等式。因此，等号确实对所有 <span class=\"math\">\\(x \\in [0,1]\\)</span> 恒成立。<br><br>    综上所述，使得等号对所有 <span class=\"math\">\\(x \\in [0,1]\\)</span> 均成立的函数是所有常函数 <span class=\"math\">\\(f(x) = C\\)</span>，其中 <span class=\"math\">\\(C\\)</span> 为任意实数。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2020-MID-Q07",
    "course": "calculus",
    "chapter": "derivative",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2020-MID",
    "paperTitle": "2020 高数B1 期中",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 2,
    "time": 20,
    "title": "第 7 题 · 考虑函数 f x = cases x m 1 x …",
    "source": "2020 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2020%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2020-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2020期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "导数计算"
    ],
    "stem": "（20 分）考虑函数<br><br>     <span class=\"math\">\\[f(x) = \n     \\begin{cases} \n     x^m \\sin \\frac{1}{x} &amp; x \\neq 0, \\\\\n     0 &amp; x = 0.\n     \\end{cases}\\]</span><br><br>     其中 <span class=\"math\">\\(m\\)</span> 为正整数。在 <span class=\"math\">\\(x \\neq 0\\)</span> 处，求 <span class=\"math\">\\(f&#x27;(x)\\)</span> 和 <span class=\"math\">\\(f&#x27;&#x27;(x)\\)</span>。求 <span class=\"math\">\\(m\\)</span> 满足的条件，使得 <span class=\"math\">\\(f(x)\\)</span> 有连续的二阶导函数。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "我们首先求函数在 <span class=\"math\">\\(x \\neq 0\\)</span> 处的导数。<br><br>    <span class=\"math\">\\[\\begin{aligned}\n    f&#x27;(x) &amp;= \\frac{\\mathrm{d}}{\\mathrm{d}x} \\left(x^m \\sin \\frac{1}{x}\\right) \\\\\n    &amp;= m x^{m-1} \\sin \\frac{1}{x} - x^{m-2} \\cos \\frac{1}{x}\n    \\end{aligned}\\]</span><br><br>    再次求导：<br><br>    <span class=\"math\">\\[\\begin{aligned}\n    f&#x27;&#x27;(x) &amp;= \\frac{\\mathrm{d}}{\\mathrm{d}x} \\left(m x^{m-1} \\sin \\frac{1}{x} - x^{m-2} \\cos \\frac{1}{x}\\right) \\\\\n    &amp;= \\left( m(m-1)x^{m-2} - x^{m-4} \\right) \\sin\\frac{1}{x} - (2m-2)x^{m-3}\\cos\\frac{1}{x}\n    \\end{aligned}\\]</span><br><br>    要使 <span class=\"math\">\\(f(x)\\)</span> 具有连续的二阶导函数，我们需要分析 <span class=\"math\">\\(f(x), f&#x27;(x), f&#x27;&#x27;(x)\\)</span> 在 <span class=\"math\">\\(x=0\\)</span> 点的行为。核心在于处理形如 <span class=\"math\">\\(x^k g(1/x)\\)</span> 的项在 <span class=\"math\">\\(x \\to 0\\)</span> 时的极限，其中 <span class=\"math\">\\(g\\)</span> 是有界函数（如 <span class=\"math\">\\(\\sin\\)</span> 或 <span class=\"math\">\\(\\cos\\)</span>）。该极限为 <span class=\"math\">\\(0\\)</span> 的充要条件是 <span class=\"math\">\\(k &gt; 0\\)</span>。<br><br>    首先，为了使 <span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\(x=0\\)</span> 处可导，我们需要 <span class=\"math\">\\(f&#x27;(0)\\)</span> 存在。根据导数定义：<br><br>    <span class=\"math\">\\[f&#x27;(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{h^m \\sin \\frac{1}{h}}{h} = \\lim_{h \\to 0} h^{m-1} \\sin \\frac{1}{h}\\]</span><br><br>    该极限存在的条件是 <span class=\"math\">\\(m-1 &gt; 0\\)</span>，即 <span class=\"math\">\\(m &gt; 1\\)</span>。由于 <span class=\"math\">\\(m\\)</span> 是整数，这要求 <span class=\"math\">\\(m \\ge 2\\)</span>。此时，<span class=\"math\">\\(f&#x27;(0) = 0\\)</span>。<br><br>    接下来，为了使 <span class=\"math\">\\(f&#x27;(x)\\)</span> 在 <span class=\"math\">\\(x=0\\)</span> 处连续，必须满足 <span class=\"math\">\\(\\lim_{x \\to 0} f&#x27;(x) = f&#x27;(0) = 0\\)</span>。考察 <span class=\"math\">\\(f&#x27;(x)\\)</span> 的表达式：<br><br>    <span class=\"math\">\\[\\lim_{x \\to 0} \\left( m x^{m-1} \\sin \\frac{1}{x} - x^{m-2} \\cos \\frac{1}{x} \\right)\\]</span><br><br>    为使极限为零，两项的极限都必须为零。这要求 <span class=\"math\">\\(x\\)</span> 的指数均为正，即 <span class=\"math\">\\(m-1 &gt; 0\\)</span> 和 <span class=\"math\">\\(m-2 &gt; 0\\)</span>。更严格的条件是 <span class=\"math\">\\(m &gt; 2\\)</span>，即 <span class=\"math\">\\(m \\ge 3\\)</span>。<br><br>    然后，为了使 <span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\(x=0\\)</span> 处二阶可导，我们需要 <span class=\"math\">\\(f&#x27;&#x27;(0)\\)</span> 存在。根据定义：<br><br>    <span class=\"math\">\\[f&#x27;&#x27;(0) = \\lim_{h \\to 0} \\frac{f&#x27;(h) - f&#x27;(0)}{h} = \\lim_{h \\to 0} \\frac{m h^{m-1} \\sin \\frac{1}{h} - h^{m-2} \\cos \\frac{1}{h}}{h}\\]</span><br><br>    <span class=\"math\">\\[f&#x27;&#x27;(0) = \\lim_{h \\to 0} \\left( m h^{m-2} \\sin \\frac{1}{h} - h^{m-3} \\cos \\frac{1}{h} \\right)\\]</span><br><br>    该极限存在的条件是 <span class=\"math\">\\(m-2 &gt; 0\\)</span> 和 <span class=\"math\">\\(m-3 &gt; 0\\)</span>。更严格的条件是 <span class=\"math\">\\(m &gt; 3\\)</span>，即 <span class=\"math\">\\(m \\ge 4\\)</span>。此时，<span class=\"math\">\\(f&#x27;&#x27;(0) = 0\\)</span>。<br><br>    最后，为了使 <span class=\"math\">\\(f&#x27;&#x27;(x)\\)</span> 在 <span class=\"math\">\\(x=0\\)</span> 处连续，必须满足 <span class=\"math\">\\(\\lim_{x \\to 0} f&#x27;&#x27;(x) = f&#x27;&#x27;(0) = 0\\)</span>。考察 <span class=\"math\">\\(f&#x27;&#x27;(x)\\)</span> 的表达式：<br><br>    <span class=\"math\">\\[\\lim_{x \\to 0} \\left[ \\left( m(m-1)x^{m-2} - x^{m-4} \\right) \\sin\\frac{1}{x} - (2m-2)x^{m-3}\\cos\\frac{1}{x} \\right]\\]</span><br><br>    为使整个极限为零，所有项的极限都必须为零。这意味着所有 <span class=\"math\">\\(x\\)</span> 的指数都必须为正：<br>    <span class=\"math\">\\(m-2 &gt; 0\\)</span>, <span class=\"math\">\\(m-4 &gt; 0\\)</span>，以及 <span class=\"math\">\\(m-3 &gt; 0\\)</span>。<br>    其中最严格的条件是 <span class=\"math\">\\(m-4 &gt; 0\\)</span>，即 <span class=\"math\">\\(m &gt; 4\\)</span>。<br><br>    综上所述，为了保证 <span class=\"math\">\\(f(x)\\)</span> 具有连续的二阶导函数，必须满足所有推导出的条件。最严格的条件是 <span class=\"math\">\\(m &gt; 4\\)</span>。因为 <span class=\"math\">\\(m\\)</span> 是正整数，所以 <span class=\"math\">\\(m\\)</span> 必须满足 <span class=\"math\">\\(m \\ge 5\\)</span>。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-MID-Q01",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2023-MID",
    "paperTitle": "2023 高数B1 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 1 题 · 求序列极限 n 1 + 1 ne n.",
    "source": "2023 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2023期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "极限"
    ],
    "stem": "求序列极限<br>    <span class=\"math\">\\[\\lim_{n \\to \\infty} \\left(1 + \\frac{1}{ne}\\right)^n.\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "<span class=\"math\">\\[\\lim_{n\\to\\infty}(1+\\frac1{ne})^n\\overset{t=ne}{\\operatorname*{=}}\\lim_{t\\to+\\infty}(1+\\frac1t)^{t\\cdot\\frac1{e}}=\\mathrm{e}^{\\frac1{e}}.\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-MID-Q02",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2023-MID",
    "paperTitle": "2023 高数B1 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 2 题 · 设 x 是不超过 x 的最大整数, 求函数极限 x…",
    "source": "2023 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2023期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "极限"
    ],
    "stem": "设 <span class=\"math\">\\(\\lfloor x \\rfloor\\)</span> 是不超过 <span class=\"math\">\\(x\\)</span> 的最大整数, 求函数极限<br>    <span class=\"math\">\\[\\lim_{x \\to +\\infty} x \\sin \\frac{1}{\\lfloor x \\rfloor}.\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "对于任意 <span class=\"math\">\\(x &gt; 0\\)</span>，存在 <span class=\"math\">\\(n \\in \\mathbb{N}_+\\)</span>，使得 <span class=\"math\">\\(n \\leq x &lt; n+1\\)</span>，此时有 <span class=\"math\">\\([x] = n\\)</span>。<br><br>    因此，有：<br><br>    <span class=\"math\">\\[n \\sin \\frac{1}{[x]} \\leq x \\sin \\frac{1}{[x]} &lt; (n+1) \\sin \\frac{1}{n}.\\]</span><br><br>    从而：<br><br>    <span class=\"math\">\\[\\lim_{n \\to \\infty} n \\sin t \\leq \\lim_{x \\to +\\infty} x \\sin \\frac{1}{[x]} \\leq \\lim_{n \\to \\infty} (n+1) \\sin \\frac{1}{n}.\\]</span><br><br>    令 <span class=\"math\">\\(\\frac{1}{n} = t\\)</span>，则有：<br><br>    <span class=\"math\">\\[\\lim_{t \\to 0^+} \\frac{\\sin t}{t} \\leq \\lim_{x \\to +\\infty} x \\sin \\frac{1}{[x]} \\leq \\lim_{t \\to 0^+} (t+1) \\cdot \\frac{\\sin t}{t}.\\]</span><br><br>    即，<br><br>    <span class=\"math\">\\[1 \\leq \\lim_{x \\to +\\infty} x \\sin \\frac{1}{[x]} \\leq 1.\\]</span><br><br>    由夹逼定理可得：<br><br>    <span class=\"math\">\\[\\lim_{x \\to +\\infty} x \\sin \\frac{1}{[x]} = 1.\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-MID-Q03",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2023-MID",
    "paperTitle": "2023 高数B1 期中",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 3 题 · 设 x 0, 求函数 f x = 0 x 1 + …",
    "source": "2023 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2023期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "积分计算"
    ],
    "stem": "设 <span class=\"math\">\\(x &gt; 0\\)</span>, 求函数<br>    <span class=\"math\">\\[f(x) = \\int_{0}^{\\ln x} \\sqrt{1 + e^t} \\, \\mathrm{d}t\\]</span><br>    的导函数.",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "由变上限积分函数的性质和链式法则得<br><br>    <span class=\"math\">\\[f&#x27;(x) = \\sqrt{1 + e^{\\ln x}}(\\ln x)&#x27; = \\frac{\\sqrt{1 + x}}{x}.\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-MID-Q04",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2023-MID",
    "paperTitle": "2023 高数B1 期中",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 4 题 · 求不定积分 4x 2 + 4x - 11 2x -…",
    "source": "2023 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2023期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "定积分",
      "不定积分"
    ],
    "stem": "求不定积分<br>    <span class=\"math\">\\[\\int \\frac{4x^2 + 4x - 11}{(2x - 1)(2x + 3)(2x - 5)} \\, \\mathrm{d}x.\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "有理式分拆得<br><br>    <span class=\"math\">\\[P = \\frac{4x^2 + 4x - 11}{(2x - 1)(2x + 3)(2x - 5)} = \\frac{a}{2x - 1} + \\frac{b}{2x + 3} + \\frac{c}{2x - 5},\\]</span><br><br>    将右侧通分，则分子满足<br><br>    <span class=\"math\">\\[4x^2 + 4x - 11 = a(2x + 3)(2x - 5) + b(2x - 1)(2x - 5) + c(2x - 1)(2x + 3).\\]</span><br><br>    令<br><br>    <span class=\"math\">\\[x = \\frac{1}{2}, 得 a = \\frac{1}{2}; 令 x = -\\frac{3}{2}, 得 b = -\\frac{1}{4}; 令 x = \\frac{1}{2}, 得 c = \\frac{3}{4}.\\]</span><br><br>    于是，<br><br>    <span class=\"math\">\\[P = \\frac{1}{2} \\cdot \\frac{1}{2x - 1} - \\frac{1}{4} \\cdot \\frac{1}{2x + 3} + \\frac{3}{4} \\cdot \\frac{1}{2x - 5}.\\]</span><br><br>    从而，<br><br>    <span class=\"math\">\\[\\begin{aligned}\n    &amp;\\int \\frac{4x^2 + 4x - 11}{(2x - 1)(2x + 3)(x - 5)} \\, \\mathrm{d}x \\\\\n\n    &amp;= \\frac{1}{2} \\int \\frac{\\mathrm{d}x}{2x - 1} - 4 \\int \\frac{\\mathrm{d}x}{2x + 3} + \\frac{3}{4} \\int \\frac{\\mathrm{d}x}{2x - 5}\\\\\n\n    &amp;= \\frac{1}{8} \\ln \\left| \\frac{(2x - 1)^2 (2x - 5)^3}{2x + 3} \\right| + C.\n    \\end{aligned}\\]</span><br><br>    方法二：待定系数法<br><br>    <span class=\"math\">\\[\\begin{aligned}\n    &amp;4x^2 + 4x - 11\\\\\n\n    &amp;= (4a + 4b + 4c)x^2 - (4a + 12b - 4c)x + (-15a + 5b - 3c).\n    \\end{aligned}\\]</span><br><br>    由待定系数法，<br><br>    <span class=\"math\">\\[\\begin{cases}\n    4a + 4b + 4c = 4 \\\\\n    -4a - 12b + 4c = 4 \\\\\n    -15a + 5b - 3c = -11\n    \\end{cases}\\]</span><br><br>    解得<br><br>    <span class=\"math\">\\[\\begin{cases}\n    a = \\frac{1}{2} \\\\\n    b = -\\frac{1}{4} \\\\\n    c = \\frac{3}{4}\n    \\end{cases}\\]</span><br><br>    余下同上."
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-MID-Q05",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2023-MID",
    "paperTitle": "2023 高数B1 期中",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 5 题 · 求欧氏平面直角坐标系中曲线 y = 1 2 x x…",
    "source": "2023 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2023期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "积分计算"
    ],
    "stem": "求欧氏平面直角坐标系中曲线<br>    <span class=\"math\">\\[y = \\frac{1}{2} x \\sqrt{x^2 - 1} - \\frac{1}{2} \\ln \\left( x + \\sqrt{x^2 - 1} \\right)\\]</span><br>    在 <span class=\"math\">\\(x = 1\\)</span> 到 <span class=\"math\">\\(x = 2\\)</span> 之间的弧长.",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "<span class=\"math\">\\[y&#x27;=\\frac12(\\sqrt{x^2-1}+\\frac{x^2}{\\sqrt{x^2-1}}-\\frac{1+\\frac x{\\sqrt{x^2-1}}}{x+\\sqrt{x^2-1}})=\\sqrt{x^2-1}\\:,\\]</span><br><br>    所求弧长<br><br>    <span class=\"math\">\\[L = \\int_{1}^{2} \\sqrt{1+y&#x27;^2} \\, \\mathrm{d}x = \\int_{1}^{2} x \\, \\mathrm{d}x = \\left. \\frac{1}{2} x^2 \\right|_{1}^{2} = \\frac{3}{2}.\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-MID-Q06",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2023-MID",
    "paperTitle": "2023 高数B1 期中",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 6 题 · 设欧氏空间中 V 是由曲线 y = x 2 1 x…",
    "source": "2023 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2023期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "积分计算"
    ],
    "stem": "设欧氏空间中 <span class=\"math\">\\(V\\)</span> 是由曲线<br>    <span class=\"math\">\\[y = \\frac{\\ln x}{\\sqrt{2 \\pi}} \\quad (1 \\leq x \\leq 2)\\]</span><br>    及直线 <span class=\"math\">\\(x = 2\\)</span>, <span class=\"math\">\\(y = 0\\)</span> 所围成的曲边三角形绕 <span class=\"math\">\\(x\\)</span> 轴旋转一周而成的旋转体, 求 <span class=\"math\">\\(V\\)</span> 的体积.",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "<span class=\"math\">\\[y = \\frac{\\ln x}{\\sqrt{2\\pi}} \\quad (1 \\leq x \\leq 2)\\]</span><br><br>    &lt;img src=&quot;2023期中答案.assets/p6.png&quot; alt=&quot;p6&quot; style=&quot;zoom: 25%;&quot; /&gt;<br><br>    <span class=\"math\">\\[\\begin{aligned}\n    V =&amp; \\pi \\int_{1}^{2} y^2 \\, \\mathrm{d}x = \\frac{1}{2} \\int_{1}^{2} \\ln^2 x \\, \\mathrm{d}x = \\left. \\frac{1}{2} x \\ln^2 x \\right|_{1}^{2} - \\frac{1}{2} \\int_{1}^{2} x \\, \\mathrm{d}(\\ln^2 x)\\\\\n\n    =&amp; (\\ln 2)^2 - \\int_{1}^{2} \\ln x \\, \\mathrm{d}x = (\\ln 2)^2 -\\left. x \\ln x \\right|_{1}^{2} + \\int_{1}^{2} x \\, \\mathrm{d}(\\ln x)\\\\\n\n    =&amp; (\\ln 2)^2 - 2 \\ln 2 + 1 = (\\ln 2 - 1)^2.\n    \\end{aligned}\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-MID-Q07",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2023-MID",
    "paperTitle": "2023 高数B1 期中",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 7 题 · 给定正实数 a 1 0, b 1 0. 设 a 1…",
    "source": "2023 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2023期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "综合证明"
    ],
    "stem": "给定正实数 <span class=\"math\">\\(a_1 &gt; 0, b_1 &gt; 0\\)</span>. 设 <span class=\"math\">\\(a_1 &gt; b_1\\)</span>, 对于每个正整数 <span class=\"math\">\\(n\\)</span>, 有递归公式<br>    <span class=\"math\">\\[a_{n+1} = \\frac{a_n + b_n}{2}, \\quad b_{n+1} = \\sqrt{a_n b_n},\\]</span><br>    证明 <span class=\"math\">\\(\\lim_{n \\to \\infty} a_n\\)</span> 存在且有限.",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "一方面，<span class=\"math\">\\(a_1 &gt; b_1 &gt; 0\\)</span>，故<br><br>    <span class=\"math\">\\[a_2 = \\frac{a_1 + b_1}{2} &gt; \\sqrt{a_1 b_1} = b_2 &gt; 0\\]</span><br><br>    于是归纳地，<span class=\"math\">\\(a_n &gt; b_n &gt; 0\\)</span>.<br><br>    另一方面，<br><br>    <span class=\"math\">\\[a_{n+1} = \\frac{a_n + b_n}{2} &lt; \\frac{a_n + a_n}{2} = a_n\\]</span><br><br>    故 <span class=\"math\">\\(\\{a_n\\}\\)</span> 单调递减.<br><br>    综上，序列 <span class=\"math\">\\(\\{a_n\\}\\)</span> 单调有界，故<br><br>    <span class=\"math\">\\[\\lim_{n \\to \\infty} a_n\\]</span><br><br>    存在有限."
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-MID-Q08",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2023-MID",
    "paperTitle": "2023 高数B1 期中",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 8 题 · 本题中每个小题都要求写出证明和计算过程. 1. 证…",
    "source": "2023 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2023期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "积分计算"
    ],
    "stem": "本题中每个小题都要求写出证明和计算过程.<br><br>（1）证明: 当 <span class=\"math\">\\(x \\in \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right)\\)</span> 时, 有 <span class=\"math\">\\(-1 &lt; \\frac{4 \\sin x}{3 + \\sin^2 x} &lt; 1\\)</span>;<br><br>（2）当 <span class=\"math\">\\(x \\in \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right)\\)</span> 时, 求函数 <span class=\"math\">\\(f(x) = \\arcsin \\left( \\frac{4 \\sin x}{3 + \\sin^2 x} \\right)\\)</span> 的导函数 <span class=\"math\">\\(f&#x27;(x)\\)</span>;<br><br>（3）证明<br>        <span class=\"math\">\\[\\int_0^{\\frac{\\pi}{2}} \\frac{\\mathrm{d}x}{\\sqrt{4 \\cos^2 x + \\sin^2 x}} = \\int_0^{\\frac{\\pi}{2}} \\frac{\\mathrm{d}x}{\\sqrt{\\frac{9}{4} \\cos^2 x + 2 \\sin^2 x}}.\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "1. 证明：<br><br>        令 <span class=\"math\">\\(g(x) = \\frac{4 \\sin x}{3 + \\sin^2 x}, x \\in \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right)\\)</span>,<br><br>        则 <span class=\"math\">\\(g&#x27;(x) = \\frac{4 \\cos x \\left( 3 - \\sin^2 x \\right)}{\\left( 3 + \\sin^2 x \\right)^2} &gt; 0\\)</span>, 故 <span class=\"math\">\\(g(x)\\)</span> 在 <span class=\"math\">\\(\\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right)\\)</span> 上单调递增, 从而 <span class=\"math\">\\(g \\left( -\\frac{\\pi}{2} \\right) &lt; g(x) &lt; g \\left( \\frac{\\pi}{2} \\right)\\)</span>, 即 <span class=\"math\">\\(-1 &lt; \\frac{4 \\sin x}{3 + \\sin^2 x} &lt; 1\\)</span>;<br><br>（2）<span class=\"math\">\\[\\begin{aligned}\n       f&#x27;(x) =&amp; \\frac{1}{\\sqrt{1 - g^2(x)}} \\cdot g&#x27;(x)\\\\\n       =&amp; \\frac{1}{\\sqrt{1 - \\left( \\frac{4 \\sin x}{3 + \\sin^2 x} \\right)^2}} \\cdot \\frac{4 \\cos x \\left( 3 - \\sin^2 x \\right)}{\\left( 3 + \\sin^2 x \\right)^2}\\\\\n       =&amp; \\frac{4 \\cos x \\left( 3 - \\sin^2 x \\right)}{\\left( 3 + \\sin^2 x \\right) \\sqrt{9 - 10 \\sin^2 x + \\sin^4 x}}\\\\\n       =&amp; \\frac{4 \\cos x \\left( 3 - \\sin^2 x \\right)}{\\sqrt{1 - \\sin^2 x} \\sqrt{ 9 - \\sin^2 x} \\left( 3 + \\sin^2 x \\right)}\\\\\n       =&amp; \\frac{4 \\left( 3 - \\sin^2 x \\right)}{\\sqrt{9 - \\sin^2 x} \\left( 3 + \\sin^2 x \\right)}\n       \\end{aligned}\\]</span><br>（3）证明：<br><br>        当 <span class=\"math\">\\(x \\in [0, \\frac{\\pi}{2}]\\)</span>, 令 <span class=\"math\">\\(f(x) = \\theta\\)</span>, <span class=\"math\">\\([0, \\frac{\\pi}{2}]\\)</span>, 则 <span class=\"math\">\\(\\sin \\theta = \\frac{4 \\sin x}{3 + \\sin^2 x}\\)</span>,<br><br>        <span class=\"math\">\\[\\mathrm{d} \\theta = f&#x27;(x) \\mathrm{d} x = \\frac{4(3 - \\sin x)}{\\sqrt{9 - \\sin^2 x} (3 + \\sin^2 x)} \\mathrm{d} x,\\]</span><br><br>        <span class=\"math\">\\[\\sin^2 \\theta = \\frac{16 \\sin^2 x}{(3 + \\sin^2 x)^2}, \\cos^2 \\theta = \\frac{9 - 10 \\sin^2 x + \\sin^4 x}{(3 + \\sin^2 x)^2},\\]</span><br><br>        故<br><br>        <span class=\"math\">\\[\\sqrt{4 \\cos^2 \\theta + \\sin^2 \\theta} = \\sqrt{\\frac{4(3 - \\sin^2 x)^2}{(3 + \\sin^2 x)^2}} = \\frac{2(3 - \\sin^2 x)}{3 + \\sin^2 x},\\]</span><br><br>        从而<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        &amp;\\int_{0}^{\\frac{\\pi}{2}} \\frac{\\mathrm{d} \\theta}{\\sqrt{4 \\cos^2 \\theta + \\sin^2 \\theta}}\\\\\n        &amp;= \\int_{0}^{\\frac{\\pi}{2}} \\frac{4 (3 - \\sin^2 x)}{\\sqrt{9 - \\sin^2 x} (3 + \\sin^2 x)} \\frac{3 + \\sin^2 x}{2 (3 - \\sin^2 x)} \\mathrm{d} x\\\\\n        &amp;= \\int_{0}^{\\frac{\\pi}{2}} \\frac{2 \\mathrm{d} x}{\\sqrt{9 - \\sin^2 x}} = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\mathrm{d} x}{\\sqrt{\\frac{9}{4} \\cos^2 x + 2 \\sin^2 x}},\n        \\end{aligned}\\]</span><br><br>        于是，<br><br>        <span class=\"math\">\\[\\int_{0}^{\\frac{\\pi}{2}} \\frac{\\mathrm{d} x}{\\sqrt{4 \\cos^2 x + \\sin^2 x}} = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\mathrm{d} x}{\\sqrt{\\frac{9}{4} \\cos^2 x + 2 \\sin^2 x}}.\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-MID-Q09",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2023-MID",
    "paperTitle": "2023 高数B1 期中",
    "questionNumber": 9,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 9 题 · 设 f x 和 g x 是 0, 1 上连续的实值…",
    "source": "2023 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2023期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "综合证明"
    ],
    "stem": "设 <span class=\"math\">\\(f(x)\\)</span> 和 <span class=\"math\">\\(g(x)\\)</span> 是 <span class=\"math\">\\([0, 1]\\)</span> 上连续的实值函数, 满足<br>    <span class=\"math\">\\[f(0) = g(0), \\quad \\sin f(1) = \\sin g(1), \\quad \\cos f(1) = \\cos g(1),\\]</span><br>    对于每个 <span class=\"math\">\\(x \\in [0, 1]\\)</span> 有<br>    <span class=\"math\">\\[[\\cos f(x) + \\cos g(x)]^2 + [\\sin f(x) + \\sin g(x)]^2 \\neq 0.\\]</span><br>    证明 <span class=\"math\">\\(f(1) = g(1)\\)</span>.",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "设 <span class=\"math\">\\(h(x) = f(x) - g(x), x \\in [0,1]\\)</span>，依题意 <span class=\"math\">\\(h(x)\\)</span> 在 <span class=\"math\">\\([0,1]\\)</span> 上连续。<br><br>    因为 <span class=\"math\">\\(\\cos f(1) = \\cos g(1)\\)</span>，<span class=\"math\">\\(\\sin f(1) = \\sin g(1)\\)</span>，所以 <span class=\"math\">\\(\\sin(h(1)) = 0\\)</span>，从而 <span class=\"math\">\\(h(1) = 2m\\pi, m \\in \\mathbb{Z}\\)</span> ①。<br><br>    又<br><br>    <span class=\"math\">\\[\\forall x \\in [0,1], [\\cos f(x) + \\cos g(x)]^2 + [\\sin f(x) + \\sin g(x)]^2 = 2[1 + \\cos h(x)] \\neq 0,\\]</span><br><br>    所以 <span class=\"math\">\\(\\forall x \\in [0,1], h(x) \\neq (2n+1)\\pi, n \\in \\mathbb{Z}\\)</span> ②。<br><br>    在 ① 中，假设 <span class=\"math\">\\(m &gt; 0\\)</span>，则 <span class=\"math\">\\(h(0) = 0, h(1) = 2m\\pi\\)</span>，由介值定理知：<br><br>    <span class=\"math\">\\[\\exists \\xi_1 \\in [0,1], h(\\xi_1) = (2m-1)\\pi,\\]</span><br><br>    这与 ② 矛盾（此时 <span class=\"math\">\\(n = m-1\\)</span>）。<br><br>    假设 <span class=\"math\">\\(m &lt; 0\\)</span>，同理 <span class=\"math\">\\(\\exists \\xi_2 \\in [0,1], h(\\xi_2) = (2m+1)\\pi\\)</span> 与 ② 矛盾（此时 <span class=\"math\">\\(n = m\\)</span>），所以 <span class=\"math\">\\(m = 0\\)</span>。即 <span class=\"math\">\\(f(1) = g(1)\\)</span>。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2024-MID-Q01",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2024-MID",
    "paperTitle": "2024 高数B1 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 1 题 · 求序列极限 n n 2024 + e n",
    "source": "2024 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "极限"
    ],
    "stem": "(10 分) 求序列极限<br><br>    <span class=\"math\">\\[\\lim_{n \\to \\infty} \\sqrt[n]{2024 + \\sin \\left( e^n \\right)}\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-MID-Q02",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2024-MID",
    "paperTitle": "2024 高数B1 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 2 题 · 求函数极限 x 0 1 + 2 2 x 2x 2 …",
    "source": "2024 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "极限"
    ],
    "stem": "(10 分) 求函数极限<br><br>    <span class=\"math\">\\[\\lim_{x \\to 0} \\left( \\frac{1 + 2 \\sin^2 x}{\\cos (2x)} \\right)^{\\csc^2 x}\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-MID-Q03",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2024-MID",
    "paperTitle": "2024 高数B1 期中",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 3 题 · 设 -1, 1 上的函数 f x = 0 x d …",
    "source": "2024 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(10 分) 设 <span class=\"math\">\\((-1, 1)\\)</span> 上的函数<br><br>    <span class=\"math\">\\[f(x) = \\int_{0}^{\\arcsin x} \\frac{\\mathrm{d}t}{\\sqrt{1 + (\\sin t)^2}}\\]</span><br><br>    求 <span class=\"math\">\\(f(x)\\)</span> 的 2 阶导函数 <span class=\"math\">\\(f&#x27;&#x27;(x)\\)</span>。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-MID-Q04",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2024-MID",
    "paperTitle": "2024 高数B1 期中",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 4 题 · 求序列极限 n 1 n k = 1 n k n -…",
    "source": "2024 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "极限"
    ],
    "stem": "(10 分) 求序列极限<br><br>    <span class=\"math\">\\[\\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{k = 1}^{n} \\cos \\left( \\frac{k}{n} - \\frac{1}{n^k k} \\right)\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-MID-Q05",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2024-MID",
    "paperTitle": "2024 高数B1 期中",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 15,
    "title": "第 5 题 · 求不定积分 4x 2 + 4x - 11 2x -…",
    "source": "2024 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "定积分",
      "不定积分"
    ],
    "stem": "(15 分) 求不定积分<br><br>    <span class=\"math\">\\[\\int \\frac{4x^2 + 4x - 11}{(2x - 1)(2x + 3)(2x - 5)} \\, \\mathrm{d}x\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-MID-Q06",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2024-MID",
    "paperTitle": "2024 高数B1 期中",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 2,
    "time": 15,
    "title": "第 6 题 · 设 T 是由曲线弧 y = x , 1 x 2 与…",
    "source": "2024 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(15 分) 设 <span class=\"math\">\\(T\\)</span> 是由曲线弧<br><br>    <span class=\"math\">\\[y = \\frac{\\ln x}{\\sqrt{\\pi}}, \\quad (1 \\leq x \\leq 2)\\]</span><br><br>    与直线 <span class=\"math\">\\(x = 2\\)</span>，直线 <span class=\"math\">\\(y = 0\\)</span> 所围成的曲边三角形，<span class=\"math\">\\(A\\)</span> 是 <span class=\"math\">\\(T\\)</span> 绕 <span class=\"math\">\\(x\\)</span> 轴旋转一周而形成的旋转体。求 <span class=\"math\">\\(A\\)</span> 的体积。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-MID-Q07",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2024-MID",
    "paperTitle": "2024 高数B1 期中",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 3,
    "time": 15,
    "title": "第 7 题 · 证明方程 x 18 + x 12 - x = 0 …",
    "source": "2024 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "综合证明"
    ],
    "stem": "(15 分) 证明方程<br><br>    <span class=\"math\">\\[x^{18} + x^{12} - \\cos x = 0\\]</span><br><br>    在实数集合中解的个数是 2。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-MID-Q08",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2024-MID",
    "paperTitle": "2024 高数B1 期中",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 15,
    "title": "第 8 题 · 设 R 是实数集合，D = 0, 1 ，A : D…",
    "source": "2024 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(15 分) 设 <span class=\"math\">\\(\\mathbb{R}\\)</span> 是实数集合，<span class=\"math\">\\(D = [0, 1]\\)</span>，<span class=\"math\">\\(A : D \\to \\mathbb{R}\\)</span> 连续，<span class=\"math\">\\(B : D \\to \\mathbb{R}\\)</span> 连续，对于每个 <span class=\"math\">\\(x \\in D\\)</span> 有<br><br>    <span class=\"math\">\\[0 \\leq A(x) \\leq 1\\]</span><br><br>    对于每个连续函数 <span class=\"math\">\\(f : D \\to \\mathbb{R}\\)</span>，定义连续函数 <span class=\"math\">\\(Tf : D \\to \\mathbb{R}\\)</span> 为<br><br>    <span class=\"math\">\\[(Tf)(x) = B(x) + \\int_{0}^{x} A(t) f(t) \\, \\mathrm{d}t\\]</span><br><br>    证明 <span class=\"math\">\\(Tf = f\\)</span> 至多有一个连续函数解，即：如果 <span class=\"math\">\\(f, g : D \\to \\mathbb{R}\\)</span> 连续，<span class=\"math\">\\(Tf = f\\)</span>，<span class=\"math\">\\(Tg = g\\)</span>，则 <span class=\"math\">\\(f = g : D \\to \\mathbb{R}\\)</span>。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2025-MID-Q01",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2025-MID",
    "paperTitle": "2025 高数B1 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 1 题 · 求序列极限。 1. n n 3 2n + 4 n …",
    "source": "2025 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2025期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "极限"
    ],
    "stem": "(10 分) 求序列极限。<br><br>（1）<span class=\"math\">\\[\\lim_{n \\to \\infty} \\sqrt[n]{3^{2n} + 4^n}\\]</span><br>（2）<span class=\"math\">\\[\\lim_{n \\to \\infty} \\sum_{k=1}^{n} \\frac{(n+k)^2}{n^3}\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "(10 分) 求序列极限。<br><br>（1）<span class=\"math\">\\[\\lim_{n \\to \\infty} \\sqrt[n]{3^{2n} + 4^n}\\]</span><br><br>        利用夹逼定理，有不等式：<br><br>        <span class=\"math\">\\[\\sqrt[n]{9^n} &lt; \\sqrt[n]{9^n + 4^n} &lt; \\sqrt[n]{2 \\cdot 9^n}\\]</span><br><br>        即：<br><br>        <span class=\"math\">\\[9 &lt; \\sqrt[n]{9^n + 4^n} &lt; 9 \\cdot \\sqrt[n]{2}\\]</span><br><br>        当 <span class=\"math\">\\(n \\to \\infty\\)</span> 时，<span class=\"math\">\\(\\lim_{n \\to \\infty} 9 = 9\\)</span>，且 <span class=\"math\">\\(\\lim_{n \\to \\infty} 9 \\cdot \\sqrt[n]{2} = 9 \\cdot 1 = 9\\)</span>。根据夹逼定理，原序列的极限为 <span class=\"math\">\\(9\\)</span>。<br><br>（2）<span class=\"math\">\\[\\lim_{n \\to \\infty} \\sum_{k=1}^{n} \\frac{(n+k)^2}{n^3}\\]</span><br>        将和式进行变形，使其符合黎曼和的形式：<br>        <span class=\"math\">\\[\\begin{aligned}\n        \\lim_{n \\to \\infty} \\sum_{k=1}^{n} \\frac{(n+k)^2}{n^3} &amp;= \\lim_{n \\to \\infty} \\sum_{k=1}^{n} \\frac{n^2(1 + k/n)^2}{n^3} \\\\\n        &amp;= \\lim_{n \\to \\infty} \\sum_{k=1}^{n} \\left(1 + \\frac{k}{n}\\right)^2 \\frac{1}{n}\n        \\end{aligned}\\]</span><br>        这个表达式可以看作函数 <span class=\"math\">\\(f(x) = (1+x)^2\\)</span> 在区间 <span class=\"math\">\\([0, 1]\\)</span> 上的黎曼和，其中分割点为 <span class=\"math\">\\(x_k = k/n\\)</span>，小区间宽度为 <span class=\"math\">\\(\\Delta x = 1/n\\)</span>。因此，该极限等于对应的定积分：<br>        <span class=\"math\">\\[\\begin{aligned}\n        \\lim_{n \\to \\infty} \\sum_{k=1}^{n} \\left(1 + \\frac{k}{n}\\right)^2 \\frac{1}{n} &amp;= \\int_0^1 (1+x)^2 \\, \\mathrm{d}x \\\\\n        &amp;= \\left[ \\frac{(1+x)^3}{3} \\right]_0^1 \\\\\n        &amp;= \\frac{(1+1)^3}{3} - \\frac{(1+0)^3}{3} \\\\\n        &amp;= \\frac{8}{3} - \\frac{1}{3} = \\frac{7}{3}\n        \\end{aligned}\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2025-MID-Q02",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2025-MID",
    "paperTitle": "2025 高数B1 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 2 题 · 求函数极限。 1. x 4 2x+1 - 3 x-…",
    "source": "2025 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2025期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "极限"
    ],
    "stem": "(10 分) 求函数极限。<br><br>（1）<span class=\"math\">\\[\\lim_{x \\to 4} \\frac{\\sqrt{2x+1} - 3}{\\sqrt{x-2} - \\sqrt{2}}\\]</span><br>（2）<span class=\"math\">\\[\\lim_{x \\to +\\infty} (\\sin \\sqrt{x+1} - \\sin \\sqrt{x})\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "(10 分) 求函数极限。<br><br>（1）<span class=\"math\">\\[\\lim_{x \\to 4} \\frac{\\sqrt{2x+1} - 3}{\\sqrt{x-2} - \\sqrt{2}}\\]</span><br><br>        当 <span class=\"math\">\\(x \\to 4\\)</span> 时，分子和分母都趋于 <span class=\"math\">\\(0\\)</span>，这是一个 <span class=\"math\">\\(\\frac{0}{0}\\)</span> 型未定式。通过分子和分母分别乘以其共轭表达式来消除不定性：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\lim_{x \\to 4} \\frac{\\sqrt{2x+1} - 3}{\\sqrt{x-2} - \\sqrt{2}} &amp;= \\lim_{x \\to 4} \\frac{(\\sqrt{2x+1} - 3)(\\sqrt{2x+1} + 3)}{(\\sqrt{x-2} - \\sqrt{2})(\\sqrt{x-2} + \\sqrt{2})} \\cdot \\frac{\\sqrt{x-2} + \\sqrt{2}}{\\sqrt{2x+1} + 3} \\\\\n        &amp;= \\lim_{x \\to 4} \\frac{(2x+1) - 9}{(x-2) - 2} \\cdot \\frac{\\sqrt{x-2} + \\sqrt{2}}{\\sqrt{2x+1} + 3} \\\\\n        &amp;= \\lim_{x \\to 4} \\frac{2x-8}{x-4} \\cdot \\frac{\\sqrt{x-2} + \\sqrt{2}}{\\sqrt{2x+1} + 3} \\\\\n        &amp;= \\lim_{x \\to 4} 2 \\cdot \\frac{\\sqrt{x-2} + \\sqrt{2}}{\\sqrt{2x+1} + 3} \\\\\n        &amp;= 2 \\cdot \\frac{\\sqrt{2} + \\sqrt{2}}{\\sqrt{9} + 3} = 2 \\cdot \\frac{2\\sqrt{2}}{6} = \\frac{2\\sqrt{2}}{3}\n        \\end{aligned}\\]</span><br>（2）<span class=\"math\">\\[\\lim_{x \\to +\\infty} (\\sin \\sqrt{x+1} - \\sin \\sqrt{x})\\]</span><br><br>        运用三角函数的和差化积公式：<br><br>        <span class=\"math\">\\[\\sin A - \\sin B = 2\\cos\\frac{A+B}{2}\\sin\\frac{A-B}{2}\\]</span><br><br>        令 <span class=\"math\">\\(A = \\sqrt{x+1}\\)</span>，<span class=\"math\">\\(B = \\sqrt{x}\\)</span>，则有：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\lim_{x \\to +\\infty} (\\sin \\sqrt{x+1} - \\sin \\sqrt{x}) &amp;= \\lim_{x \\to +\\infty} 2 \\cos\\left(\\frac{\\sqrt{x+1}+\\sqrt{x}}{2}\\right) \\sin\\left(\\frac{\\sqrt{x+1}-\\sqrt{x}}{2}\\right)\n        \\end{aligned}\\]</span><br><br>        现在分析 <span class=\"math\">\\(\\sin\\)</span> 函数内部的自变量。通过乘以共轭表达式，得到：<br><br>        <span class=\"math\">\\[\\frac{\\sqrt{x+1}-\\sqrt{x}}{2} = \\frac{(\\sqrt{x+1}-\\sqrt{x})(\\sqrt{x+1}+\\sqrt{x})}{2(\\sqrt{x+1}+\\sqrt{x})} = \\frac{(x+1)-x}{2(\\sqrt{x+1}+\\sqrt{x})} = \\frac{1}{2(\\sqrt{x+1}+\\sqrt{x})}\\]</span><br><br>        当 <span class=\"math\">\\(x \\to +\\infty\\)</span> 时，<span class=\"math\">\\(\\frac{1}{2(\\sqrt{x+1}+\\sqrt{x})} \\to 0\\)</span>。因此，<span class=\"math\">\\(\\lim_{x \\to +\\infty} \\sin\\left(\\frac{\\sqrt{x+1}-\\sqrt{x}}{2}\\right) = \\sin(0) = 0\\)</span>。<br><br>        同时，<span class=\"math\">\\(\\cos\\left(\\frac{\\sqrt{x+1}+\\sqrt{x}}{2}\\right)\\)</span> 是一个有界函数，其取值范围在 <span class=\"math\">\\([-1, 1]\\)</span> 之间。<br><br>        根据有界函数与无穷小量的乘积仍为无穷小量的性质，原极限为 <span class=\"math\">\\(0\\)</span>。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2025-MID-Q03",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2025-MID",
    "paperTitle": "2025 高数B1 期中",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 3 题 · 求导数。 1. 求 x x a '，x 0，其中 …",
    "source": "2025 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2025期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(10 分) 求导数。<br><br>（1）求 <span class=\"math\">\\((x^{x^a})&#x27;\\)</span>，<span class=\"math\">\\(x &gt; 0\\)</span>，其中 <span class=\"math\">\\(a &gt; 0\\)</span> 是常数。<br><br>（2）求<br><br>    <span class=\"math\">\\[\\frac{\\mathrm{d}}{\\mathrm{d}x} \\int_{\\sin x}^{\\tan x} \\sqrt{1+t^2} \\, \\mathrm{d}t\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "(10 分) 求导数。<br><br>（1）求 <span class=\"math\">\\((x^{x^a})&#x27;\\)</span>，<span class=\"math\">\\(x &gt; 0\\)</span>，其中 <span class=\"math\">\\(a &gt; 0\\)</span> 是常数。<br><br>        设 <span class=\"math\">\\(y = x^{x^a}\\)</span>，对两边取自然对数，得到：<br><br>        <span class=\"math\">\\[\\ln y = \\ln(x^{x^a}) = x^a \\ln x\\]</span><br><br>        对等式两边关于 <span class=\"math\">\\(x\\)</span> 求导：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\frac{1}{y} \\frac{\\mathrm{d}y}{\\mathrm{d}x} &amp;= \\frac{\\mathrm{d}}{\\mathrm{d}x}(x^a \\ln x) \\\\\n        &amp;= (ax^{a-1}) \\ln x + x^a \\cdot \\frac{1}{x} \\\\\n        &amp;= ax^{a-1} \\ln x + x^{a-1} \\\\\n        &amp;= x^{a-1}(a \\ln x + 1)\n        \\end{aligned}\\]</span><br><br>        将 <span class=\"math\">\\(y\\)</span> 乘回右侧，并代入 <span class=\"math\">\\(y=x^{x^a}\\)</span>：<br><br>        <span class=\"math\">\\[\\frac{\\mathrm{d}y}{\\mathrm{d}x} = y \\cdot x^{a-1}(a \\ln x + 1) = x^{x^a} x^{a-1}(a \\ln x + 1)\\]</span><br>（2）求<br><br>        <span class=\"math\">\\[\\frac{\\mathrm{d}}{\\mathrm{d}x} \\int_{\\sin x}^{\\tan x} \\sqrt{1+t^2} \\, \\mathrm{d}t\\]</span><br><br>        根据莱布尼茨公式，如果 <span class=\"math\">\\(F(x) = \\int_{a(x)}^{b(x)} f(t) \\, \\mathrm{d}t\\)</span>，那么 <span class=\"math\">\\(F&#x27;(x) = f(b(x))b&#x27;(x) - f(a(x))a&#x27;(x)\\)</span>。<br><br>        在本题中，<span class=\"math\">\\(f(t) = \\sqrt{1+t^2}\\)</span>，<span class=\"math\">\\(b(x) = \\tan x\\)</span>，其导数 <span class=\"math\">\\(b&#x27;(x) = \\sec^2 x\\)</span>；<span class=\"math\">\\(a(x) = \\sin x\\)</span>，其导数 <span class=\"math\">\\(a&#x27;(x) = \\cos x\\)</span>。<br><br>        直接代入公式可得：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\frac{\\mathrm{d}}{\\mathrm{d}x} \\int_{\\sin x}^{\\tan x} \\sqrt{1+t^2} \\, \\mathrm{d}t &amp;= \\sqrt{1+\\tan^2 x} \\cdot (\\tan x)&#x27; - \\sqrt{1+\\sin^2 x} \\cdot (\\sin x)&#x27; \\\\\n        &amp;= \\sqrt{\\sec^2 x} \\cdot \\sec^2 x - \\sqrt{1+\\sin^2 x} \\cdot \\cos x\n        \\end{aligned}\\]</span><br><br>        考虑到 <span class=\"math\">\\(\\sqrt{1+\\tan^2 x} = \\sqrt{\\sec^2 x}\\)</span>。在通常情况下，假设 <span class=\"math\">\\(x\\)</span> 在使得 <span class=\"math\">\\(\\tan x\\)</span> 有意义且 <span class=\"math\">\\(\\sec x &gt; 0\\)</span> 的区间内（例如 <span class=\"math\">\\(x \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})\\)</span>），此时 <span class=\"math\">\\(\\sqrt{\\sec^2 x} = \\sec x\\)</span>。<br><br>        因此，最终结果为：<br><br>        <span class=\"math\">\\[\\frac{\\mathrm{d}}{\\mathrm{d}x} \\int_{\\sin x}^{\\tan x} \\sqrt{1+t^2} \\, \\mathrm{d}t = \\sec x \\cdot \\sec^2 x - \\cos x \\sqrt{1+\\sin^2 x} = \\sec^3 x - \\cos x \\sqrt{1+\\sin^2 x}\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2025-MID-Q04",
    "course": "calculus",
    "chapter": "derivative",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2025-MID",
    "paperTitle": "2025 高数B1 期中",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 4 题 · 求多阶导数。 1. 设函数 y = y x 由参数…",
    "source": "2025 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2025期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "参数方程"
    ],
    "stem": "(10 分) 求多阶导数。<br><br>（1）设函数 <span class=\"math\">\\(y = y(x)\\)</span> 由参数方程<br>        <span class=\"math\">\\[\\begin{cases}\n        x = R(t - \\sin t) \\\\\n        y = R(1 - \\cos t)\n        \\end{cases}, \\quad t \\in (0, 2\\pi)\\]</span><br>        确定，其中 <span class=\"math\">\\(R &gt; 0\\)</span> 是常数。求 <span class=\"math\">\\(y&#x27;(x)\\)</span>，<span class=\"math\">\\(y&#x27;&#x27;(x)\\)</span>。<br><br>（2）设 <span class=\"math\">\\(f(x) = x^2 e^{-x^2}\\)</span>。求 <span class=\"math\">\\(f^{(n)}(x)\\)</span>，<span class=\"math\">\\(n = 1, 2, 3\\)</span>。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "(10 分) 求多阶导数。<br><br>（1）设函数 <span class=\"math\">\\(y = y(x)\\)</span> 由参数方程<br><br>        <span class=\"math\">\\[\\begin{cases}\n        x = R(t - \\sin t) \\\\\n        y = R(1 - \\cos t)\n        \\end{cases}, \\quad t \\in (0, 2\\pi)\\]</span><br><br>        确定，其中 <span class=\"math\">\\(R &gt; 0\\)</span> 是常数。求 <span class=\"math\">\\(y&#x27;(x)\\)</span>，<span class=\"math\">\\(y&#x27;&#x27;(x)\\)</span>。<br><br>        对于由参数方程确定的函数，其一阶导数 <span class=\"math\">\\(y&#x27;(x)\\)</span> 可通过链式法则求得，即 <span class=\"math\">\\(y&#x27;(x) = \\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{\\mathrm{d}y/\\mathrm{d}t}{\\mathrm{d}x/\\mathrm{d}t}\\)</span>。首先计算 <span class=\"math\">\\(x\\)</span> 和 <span class=\"math\">\\(y\\)</span> 对参数 <span class=\"math\">\\(t\\)</span> 的导数：<br><br>        <span class=\"math\">\\[\\frac{\\mathrm{d}x}{\\mathrm{d}t} = R(1 - \\cos t), \\quad \\frac{\\mathrm{d}y}{\\mathrm{d}t} = R \\sin t\\]</span><br><br>        因此，一阶导数为：<br><br>        <span class=\"math\">\\[y&#x27;(x) = \\frac{R \\sin t}{R(1 - \\cos t)} = \\frac{\\sin t}{1 - \\cos t}\\]</span><br><br>        利用三角函数的半角公式 <span class=\"math\">\\(\\sin t = 2\\sin(t/2)\\cos(t/2)\\)</span> 和 <span class=\"math\">\\(1-\\cos t = 2\\sin^2(t/2)\\)</span>，上式可以化简为：<br><br>        <span class=\"math\">\\[y&#x27;(x) = \\frac{2\\sin(t/2)\\cos(t/2)}{2\\sin^2(t/2)} = \\cot\\left(\\frac{t}{2}\\right)\\]</span><br><br>        二阶导数 <span class=\"math\">\\(y&#x27;&#x27;(x)\\)</span> 是对 <span class=\"math\">\\(y&#x27;(x)\\)</span> 关于 <span class=\"math\">\\(x\\)</span> 求导，仍需使用链式法则：<span class=\"math\">\\(y&#x27;&#x27;(x) = \\frac{\\mathrm{d}}{\\mathrm{d}x}(y&#x27;(x)) = \\frac{\\mathrm{d}(y&#x27;(x))/\\mathrm{d}t}{\\mathrm{d}x/\\mathrm{d}t}\\)</span>。<br><br>        <span class=\"math\">\\[\\frac{\\mathrm{d}}{\\mathrm{d}t}(y&#x27;(x)) = \\frac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\cot\\left(\\frac{t}{2}\\right)\\right) = -\\csc^2\\left(\\frac{t}{2}\\right) \\cdot \\frac{1}{2}\\]</span><br><br>        所以，二阶导数为：<br><br>        <span class=\"math\">\\[y&#x27;&#x27;(x) = \\frac{-\\frac{1}{2}\\csc^2(t/2)}{R(1 - \\cos t)} = \\frac{-\\frac{1}{2}\\csc^2(t/2)}{R(2\\sin^2(t/2))} = \\frac{-1}{4R\\sin^4(t/2)}\\]</span><br>（2）设 <span class=\"math\">\\(f(x) = x^2 e^{-x^2}\\)</span>。求 <span class=\"math\">\\(f^{(n)}(x)\\)</span>，<span class=\"math\">\\(n = 1, 2, 3\\)</span>。<br><br>        对于 <span class=\"math\">\\(f&#x27;(x)\\)</span>：<br><br>        <span class=\"math\">\\[f&#x27;(x) = (x^2)&#x27; e^{-x^2} + x^2 (e^{-x^2})&#x27; = 2xe^{-x^2} + x^2 e^{-x^2}(-2x) = (2x - 2x^3)e^{-x^2}\\]</span><br><br>        在 <span class=\"math\">\\(f&#x27;(x)\\)</span> 的基础上求 <span class=\"math\">\\(f&#x27;&#x27;(x)\\)</span>：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        f&#x27;&#x27;(x) &amp;= (2x - 2x^3)&#x27; e^{-x^2} + (2x - 2x^3)(e^{-x^2})&#x27; \\\\\n        &amp;= (2 - 6x^2)e^{-x^2} + (2x - 2x^3)e^{-x^2}(-2x) \\\\\n        &amp;= (2 - 6x^2 - 4x^2 + 4x^4)e^{-x^2} \\\\\n        &amp;= (4x^4 - 10x^2 + 2)e^{-x^2}\n        \\end{aligned}\\]</span><br><br>        在 <span class=\"math\">\\(f&#x27;&#x27;(x)\\)</span> 的基础上求 <span class=\"math\">\\(f&#x27;&#x27;&#x27;(x)\\)</span>：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        f&#x27;&#x27;&#x27;(x) &amp;= (4x^4 - 10x^2 + 2)&#x27; e^{-x^2} + (4x^4 - 10x^2 + 2)(e^{-x^2})&#x27; \\\\\n        &amp;= (16x^3 - 20x)e^{-x^2} + (4x^4 - 10x^2 + 2)e^{-x^2}(-2x) \\\\\n        &amp;= (16x^3 - 20x - 8x^5 + 20x^3 - 4x)e^{-x^2} \\\\\n        &amp;= (-8x^5 + 36x^3 - 24x)e^{-x^2}\n        \\end{aligned}\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2025-MID-Q05",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2025-MID",
    "paperTitle": "2025 高数B1 期中",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 18,
    "title": "第 5 题 · 求不定积分。 1. x 1+x 2 \\, d x …",
    "source": "2025 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2025-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2025期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "定积分",
      "不定积分"
    ],
    "stem": "(18 分) 求不定积分。<br><br>（1）<span class=\"math\">\\[\\int x \\ln \\sqrt{1+x^2} \\, \\mathrm{d}x\\]</span><br>（2）<span class=\"math\">\\[\\int \\frac{x^2+2x+3}{(x+2)^2(x+3)^2} \\, \\mathrm{d}x\\]</span><br>（3）<span class=\"math\">\\[\\int x^2 \\sqrt{1-x^2} \\, \\mathrm{d}x\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "(18 分) 求不定积分。<br><br>（1）<span class=\"math\">\\[\\int x \\ln \\sqrt{1+x^2} \\, \\mathrm{d}x\\]</span><br><br>        先利用对数性质简化被积函数，<span class=\"math\">\\(\\ln \\sqrt{1+x^2} = \\frac{1}{2}\\ln(1+x^2)\\)</span>。<br><br>        <span class=\"math\">\\[\\int x \\ln \\sqrt{1+x^2} \\, \\mathrm{d}x = \\frac{1}{2} \\int x \\ln(1+x^2) \\, \\mathrm{d}x\\]</span><br><br>        利用换元法，令 <span class=\"math\">\\(u = 1+x^2\\)</span>，则 <span class=\"math\">\\(\\mathrm{d}u = 2x \\, \\mathrm{d}x\\)</span>，即 <span class=\"math\">\\(x \\, \\mathrm{d}x = \\frac{1}{2}\\mathrm{d}u\\)</span>。<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\frac{1}{2} \\int \\ln(u) \\cdot \\frac{1}{2} \\mathrm{d}u &amp;= \\frac{1}{4} \\int \\ln u \\, \\mathrm{d}u \\\\\n        &amp;= \\frac{1}{4}(u \\ln u - u) + C\n        \\end{aligned}\\]</span><br><br>        将 <span class=\"math\">\\(u = 1+x^2\\)</span> 代回，得到最终结果：<br><br>        <span class=\"math\">\\[\\frac{1}{4}((1+x^2)\\ln(1+x^2) - (1+x^2)) + C\\]</span><br>（2）<span class=\"math\">\\[\\int \\frac{x^2+2x+3}{(x+2)^2(x+3)^2} \\, \\mathrm{d}x\\]</span><br>        被积函数是真分式，采用部分分式分解法。设：<br>        <span class=\"math\">\\[\\frac{x^2+2x+3}{(x+2)^2(x+3)^2} = \\frac{A}{x+2} + \\frac{B}{(x+2)^2} + \\frac{C}{x+3} + \\frac{D}{(x+3)^2}\\]</span><br>        通分后，分子应恒等于 <span class=\"math\">\\(x^2+2x+3\\)</span>。通过比较系数或代入特殊值，解得<br>        <span class=\"math\">\\[A = -8, B = 3, C = 8, D = 6\\]</span><br>        因此，原积分可拆分为：<br>        <span class=\"math\">\\[\\begin{aligned}\n        \\int \\left( \\frac{-8}{x+2} + \\frac{3}{(x+2)^2} + \\frac{8}{x+3} + \\frac{6}{(x+3)^2} \\right) \\, \\mathrm{d}x &amp;= -8\\ln|x+2| - \\frac{3}{x+2} + 8\\ln|x+3| - \\frac{6}{x+3} + C \\\\\n        &amp;= 8\\ln\\left|\\frac{x+3}{x+2}\\right| - \\frac{3}{x+2} - \\frac{6}{x+3} + C\n        \\end{aligned}\\]</span><br>（3）<span class=\"math\">\\[\\int x^2 \\sqrt{1-x^2} \\, \\mathrm{d}x\\]</span><br><br>        令 <span class=\"math\">\\(x = \\sin\\theta\\)</span>，其中 <span class=\"math\">\\(\\theta \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]\\)</span>。则 <span class=\"math\">\\(\\mathrm{d}x = \\cos\\theta \\, \\mathrm{d}\\theta\\)</span>，<span class=\"math\">\\(\\sqrt{1-x^2} = \\cos\\theta\\)</span>。<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        \\int x^2 \\sqrt{1-x^2} \\, \\mathrm{d}x &amp;= \\int \\sin^2\\theta \\cos\\theta \\cdot \\cos\\theta \\, \\mathrm{d}\\theta = \\int \\sin^2\\theta \\cos^2\\theta \\, \\mathrm{d}\\theta \\\\\n        &amp;= \\int \\left(\\frac{1}{2}\\sin(2\\theta)\\right)^2 \\mathrm{d}\\theta = \\frac{1}{4} \\int \\sin^2(2\\theta) \\, \\mathrm{d}\\theta \\\\\n        &amp;= \\frac{1}{4} \\int \\frac{1-\\cos(4\\theta)}{2} \\, \\mathrm{d}\\theta = \\frac{1}{8} \\left(\\theta - \\frac{1}{4}\\sin(4\\theta)\\right) + C\n        \\end{aligned}\\]</span><br><br>        现在需要将结果换回 <span class=\"math\">\\(x\\)</span>，由 <span class=\"math\">\\(x = \\sin\\theta\\)</span> 得 <span class=\"math\">\\(\\theta = \\arcsin x\\)</span>。<br><br>        又因为：<br><br>        <span class=\"math\">\\[\\sin(4\\theta) = 2\\sin(2\\theta)\\cos(2\\theta) = 4\\sin\\theta\\cos\\theta(1-2\\sin^2\\theta) = 4x\\sqrt{1-x^2}(1-2x^2)\\]</span><br><br>        代入可得：<br><br>        <span class=\"math\">\\[\\frac{1}{8}\\arcsin x - \\frac{1}{32} \\cdot 4x(1-2x^2)\\sqrt{1-x^2} + C = \\frac{1}{8}\\arcsin x - \\frac{1}{8}x(1-2x^2)\\sqrt{1-x^2} + C\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2025-MID-Q06",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2025-MID",
    "paperTitle": "2025 高数B1 期中",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 2,
    "time": 12,
    "title": "第 6 题 · 求定积分。 1. 1 2 1 x 1-x \\, d…",
    "source": "2025 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2025期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "定积分"
    ],
    "stem": "(12 分) 求定积分。<br><br>（1）<span class=\"math\">\\[\\int_{\\frac{1}{2}}^1 \\sqrt{x(1-x)} \\, \\mathrm{d}x\\]</span><br>（2）<span class=\"math\">\\[\\int_0^{\\frac{\\pi}{2}} \\frac{\\sin^2 x}{\\sin x + \\cos x} \\, \\mathrm{d}x\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "(12 分) 求定积分。<br><br>（1）<span class=\"math\">\\[\\int_{\\frac{1}{2}}^1 \\sqrt{x(1-x)} \\, \\mathrm{d}x\\]</span><br><br>        法 1（几何法）：<br><br>        令 <span class=\"math\">\\(y = \\sqrt{x(1-x)}\\)</span>，则 <span class=\"math\">\\(y^2 = x-x^2\\)</span>，配方得 <span class=\"math\">\\((x-\\frac{1}{2})^2 + y^2 = (\\frac{1}{2})^2\\)</span>。<br><br>        这是一个以 <span class=\"math\">\\((\\frac{1}{2}, 0)\\)</span> 为圆心，半径为 <span class=\"math\">\\(\\frac{1}{2}\\)</span> 的圆。积分区间 <span class=\"math\">\\([\\frac{1}{2}, 1]\\)</span> 对应于该圆在 <span class=\"math\">\\(x\\)</span> 轴上方的右半部分，即四分之一圆。<br><br>        因此，该定积分的值就是此四分之一圆的面积：<br>        <br>        <span class=\"math\">\\[\\text{面积} = \\frac{1}{4} \\pi r^2 = \\frac{1}{4} \\pi \\left(\\frac{1}{2}\\right)^2 = \\frac{\\pi}{16}\\]</span><br><br>        法 2（正常积分）：<br><br>        对根号内的二次三项式进行配方：<br>        <br>        <span class=\"math\">\\[x(1-x) = x - x^2 = -(x^2 - x) = -\\left(x^2 - x + \\frac{1}{4} - \\frac{1}{4}\\right) = \\frac{1}{4} - \\left(x-\\frac{1}{2}\\right)^2\\]</span><br><br>        于是，原积分变为：<br>        <br>        <span class=\"math\">\\[\\int_{\\frac{1}{2}}^1 \\sqrt{\\frac{1}{4} - \\left(x-\\frac{1}{2}\\right)^2} \\, \\mathrm{d}x\\]</span><br><br>        令 <span class=\"math\">\\(x - \\frac{1}{2} = \\frac{1}{2}\\sin\\theta\\)</span>，则 <span class=\"math\">\\(\\mathrm{d}x = \\frac{1}{2}\\cos\\theta \\, \\mathrm{d}\\theta\\)</span>。<br><br>        同时需要更新积分上下限：<br><br>        当 <span class=\"math\">\\(x = \\frac{1}{2}\\)</span> 时，<span class=\"math\">\\(\\frac{1}{2}\\sin\\theta = 0\\)</span>，所以 <span class=\"math\">\\(\\theta = 0\\)</span>。<br><br>        当 <span class=\"math\">\\(x = 1\\)</span> 时，<span class=\"math\">\\(\\frac{1}{2}\\sin\\theta = 1 - \\frac{1}{2} = \\frac{1}{2}\\)</span>，所以 <span class=\"math\">\\(\\sin\\theta = 1\\)</span>，<span class=\"math\">\\(\\theta = \\frac{\\pi}{2}\\)</span>。<br><br>        将换元结果代入积分式：<br>        <br>        <span class=\"math\">\\[\\begin{aligned}\n        \\int_0^{\\frac{\\pi}{2}} \\sqrt{\\frac{1}{4} - \\left(\\frac{1}{2}\\sin\\theta\\right)^2} \\cdot \\frac{1}{2}\\cos\\theta \\, \\mathrm{d}\\theta &amp;= \\int_0^{\\frac{\\pi}{2}} \\sqrt{\\frac{1}{4}(1-\\sin^2\\theta)} \\cdot \\frac{1}{2}\\cos\\theta \\, \\mathrm{d}\\theta \\\\\n        &amp;= \\int_0^{\\frac{\\pi}{2}} \\frac{1}{2}\\cos\\theta \\cdot \\frac{1}{2}\\cos\\theta \\, \\mathrm{d}\\theta \\\\\n        &amp;= \\frac{1}{4} \\int_0^{\\frac{\\pi}{2}} \\cos^2\\theta \\, \\mathrm{d}\\theta \\\\\n        &amp;= \\frac{1}{4} \\int_0^{\\frac{\\pi}{2}} \\frac{1+\\cos(2\\theta)}{2} \\mathrm{d}\\theta \\\\\n        &amp;= \\frac{1}{8} \\left[ \\theta + \\frac{1}{2}\\sin(2\\theta) \\right]_0^{\\frac{\\pi}{2}} \\\\\n        &amp;= \\frac{1}{8} \\left( \\left(\\frac{\\pi}{2} + \\frac{1}{2}\\sin\\pi\\right) - \\left(0 + \\frac{1}{2}\\sin 0\\right) \\right) \\\\\n        &amp;= \\frac{1}{8} \\left( \\frac{\\pi}{2} + 0 - 0 \\right) = \\frac{\\pi}{16}\n        \\end{aligned}\\]</span><br>（2）<span class=\"math\">\\[\\int_0^{\\frac{\\pi}{2}} \\frac{\\sin^2 x}{\\sin x + \\cos x} \\, \\mathrm{d}x\\]</span><br><br>        利用定积分对称性。令 <span class=\"math\">\\(I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\sin^2 x}{\\sin x + \\cos x} \\, \\mathrm{d}x\\)</span>。<br><br>        根据性质 <span class=\"math\">\\(\\int_0^a f(x) \\, \\mathrm{d}x = \\int_0^a f(a-x) \\, \\mathrm{d}x\\)</span>，令 <span class=\"math\">\\(x = \\frac{\\pi}{2}-t\\)</span>，则：<br><br>        <span class=\"math\">\\[I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\sin^2(\\frac{\\pi}{2}-t)}{\\sin(\\frac{\\pi}{2}-t) + \\cos(\\frac{\\pi}{2}-t)} \\, \\mathrm{d}t = \\int_0^{\\frac{\\pi}{2}} \\frac{\\cos^2 t}{\\cos t + \\sin t} \\, \\mathrm{d}t\\]</span><br><br>        将两个 <span class=\"math\">\\(I\\)</span> 的表达式相加：<br><br>        <span class=\"math\">\\[2I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\sin^2 x + \\cos^2 x}{\\sin x + \\cos x} \\, \\mathrm{d}x = \\int_0^{\\frac{\\pi}{2}} \\frac{1}{\\sin x + \\cos x} \\, \\mathrm{d}x\\]</span><br><br>        利用辅助角公式 <span class=\"math\">\\(\\sin x + \\cos x = \\sqrt{2}\\sin(x+\\frac{\\pi}{4})\\)</span>：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        2I &amp;= \\int_0^{\\frac{\\pi}{2}} \\frac{1}{\\sqrt{2}\\sin(x+\\frac{\\pi}{4})} \\, \\mathrm{d}x = \\frac{1}{\\sqrt{2}} \\int_0^{\\frac{\\pi}{2}} \\csc(x+\\frac{\\pi}{4}) \\, \\mathrm{d}x \\\\\n        &amp;= \\frac{1}{\\sqrt{2}} \\left[ \\ln\\left|\\csc\\left(x+\\frac{\\pi}{4}\\right) - \\cot\\left(x+\\frac{\\pi}{4}\\right)\\right| \\right]_0^{\\frac{\\pi}{2}} \\\\\n        &amp;= \\frac{1}{\\sqrt{2}} \\left( \\ln|\\csc(\\frac{3\\pi}{4}) - \\cot(\\frac{3\\pi}{4})| - \\ln|\\csc(\\frac{\\pi}{4}) - \\cot(\\frac{\\pi}{4})| \\right) \\\\\n        &amp;= \\frac{1}{\\sqrt{2}} (\\ln|\\sqrt{2} - (-1)| - \\ln|\\sqrt{2} - 1|) = \\frac{1}{\\sqrt{2}} \\ln\\left(\\frac{\\sqrt{2}+1}{\\sqrt{2}-1}\\right) \\\\\n        &amp;= \\frac{1}{\\sqrt{2}} \\ln\\left((\\sqrt{2}+1)^2\\right) = \\frac{2}{\\sqrt{2}}\\ln(\\sqrt{2}+1) = \\sqrt{2}\\ln(\\sqrt{2}+1)\n        \\end{aligned}\\]</span><br><br>        因此，<span class=\"math\">\\(I = \\frac{\\sqrt{2}}{2}\\ln(\\sqrt{2}+1)\\)</span>。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2025-MID-Q07",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2025-MID",
    "paperTitle": "2025 高数B1 期中",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 2,
    "time": 20,
    "title": "第 7 题 · 设 D 是由抛物线 y = 2x 2 与直线 y …",
    "source": "2025 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2025期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(20 分) 设 <span class=\"math\">\\(D\\)</span> 是由抛物线 <span class=\"math\">\\(y = 2x^2\\)</span> 与直线 <span class=\"math\">\\(y = 8\\)</span> 所围成的有界区域，<span class=\"math\">\\(B\\)</span> 是由区域 <span class=\"math\">\\(D\\)</span> 绕 <span class=\"math\">\\(y\\)</span> 轴旋转一周所形成的旋转体。<br><br>（1）求区域 <span class=\"math\">\\(D\\)</span> 的面积 <span class=\"math\">\\(A\\)</span>。<br><br>（2）求旋转体 <span class=\"math\">\\(B\\)</span> 的体积 <span class=\"math\">\\(V\\)</span>。<br><br>（3）求 <span class=\"math\">\\(B\\)</span> 的表面积 <span class=\"math\">\\(S\\)</span>。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "(20 分) 设 <span class=\"math\">\\(D\\)</span> 是由抛物线 <span class=\"math\">\\(y = 2x^2\\)</span> 与直线 <span class=\"math\">\\(y = 8\\)</span> 所围成的有界区域，<span class=\"math\">\\(B\\)</span> 是由区域 <span class=\"math\">\\(D\\)</span> 绕 <span class=\"math\">\\(y\\)</span> 轴旋转一周所形成的旋转体。<br><br>    首先，需要确定区域 <span class=\"math\">\\(D\\)</span> 的边界。通过联立方程 <span class=\"math\">\\(y = 2x^2\\)</span> 和 <span class=\"math\">\\(y=8\\)</span>，得到交点的横坐标：<span class=\"math\">\\(x = \\pm 2\\)</span>。因此，区域 <span class=\"math\">\\(D\\)</span> 由 <span class=\"math\">\\(y=2x^2\\)</span> (下界) 和 <span class=\"math\">\\(y=8\\)</span> (上界) 在 <span class=\"math\">\\(x \\in [-2, 2]\\)</span> 的范围内围成。<br><br>（1）求区域 <span class=\"math\">\\(D\\)</span> 的面积 <span class=\"math\">\\(A\\)</span>。<br><br>        区域的面积可以通过对上下边界函数之差进行定积分来求得。<br><br>        <span class=\"math\">\\[A = \\int_{-2}^{2} (8 - 2x^2) \\, \\mathrm{d}x\\]</span><br><br>        由于被积函数 <span class=\"math\">\\(8 - 2x^2\\)</span> 是一个偶函数，积分区间关于原点对称，可以简化计算：<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        A &amp;= 2 \\int_{0}^{2} (8 - 2x^2) \\, \\mathrm{d}x \\\\\n        &amp;= 2 \\left[ 8x - \\frac{2}{3}x^3 \\right]_0^2 \\\\\n        &amp;= 2 \\left( (16 - \\frac{2}{3} \\cdot 8) - 0 \\right) \\\\\n        &amp;= 2 \\left( 16 - \\frac{16}{3} \\right) = 2 \\cdot \\frac{32}{3} = \\frac{64}{3}\n        \\end{aligned}\\]</span><br>（2）求旋转体 <span class=\"math\">\\(B\\)</span> 的体积 <span class=\"math\">\\(V\\)</span>。<br><br>        由于是绕 <span class=\"math\">\\(y\\)</span> 轴旋转，将 <span class=\"math\">\\(x\\)</span> 表示为 <span class=\"math\">\\(y\\)</span> 的函数：<span class=\"math\">\\(x^2 = y/2\\)</span>。旋转体的 <span class=\"math\">\\(y\\)</span> 值范围是从抛物线顶点 <span class=\"math\">\\(y=0\\)</span> 到上界 <span class=\"math\">\\(y=8\\)</span>。在任意高度 <span class=\"math\">\\(y\\)</span> 处，旋转得到的圆盘半径为 <span class=\"math\">\\(x = \\sqrt{y/2}\\)</span>。<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        V &amp;= \\int_{0}^{8} \\pi x^2 \\, \\mathrm{d}y \\\\\n        &amp;= \\pi \\int_{0}^{8} \\frac{y}{2} \\, \\mathrm{d}y \\\\\n        &amp;= \\frac{\\pi}{2} \\left[ \\frac{y^2}{2} \\right]_0^8 \\\\\n        &amp;= \\frac{\\pi}{4} (8^2 - 0^2) = \\frac{64\\pi}{4} = 16\\pi\n        \\end{aligned}\\]</span><br>（3）求 <span class=\"math\">\\(B\\)</span> 的表面积 <span class=\"math\">\\(S\\)</span>。<br><br>        旋转体 <span class=\"math\">\\(B\\)</span> 的表面由两部分构成：顶部的圆面和侧面的曲面。<br><br>        顶面是在 <span class=\"math\">\\(y=8\\)</span> 处的一个圆，其半径为 <span class=\"math\">\\(x=2\\)</span>。面积为 <span class=\"math\">\\(S_{\\text{顶}} = \\pi (2^2) = 4\\pi\\)</span>。<br><br>        侧面是由抛物线 <span class=\"math\">\\(y=2x^2\\)</span> 绕 <span class=\"math\">\\(y\\)</span> 轴旋转形成的曲面。其面积可由公式 <span class=\"math\">\\(S_{\\text{侧}} = \\int 2\\pi x \\, \\mathrm{d}s\\)</span> 计算，其中 <span class=\"math\">\\(\\mathrm{d}s = \\sqrt{1+(y&#x27;)^2} \\, \\mathrm{d}x\\)</span> 是弧长微元。<br><br>        我们有 <span class=\"math\">\\(y&#x27; = \\frac{\\mathrm{d}y}{\\mathrm{d}x} = 4x\\)</span>。由于对称性，我们计算右半边（<span class=\"math\">\\(x \\in [0, 2]\\)</span>）旋转形成的曲面面积即可。<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        S_{\\text{侧}} &amp;= \\int_{0}^{2} 2\\pi x \\sqrt{1 + (4x)^2} \\, \\mathrm{d}x \\\\\n        &amp;= 2\\pi \\int_{0}^{2} x \\sqrt{1 + 16x^2} \\, \\mathrm{d}x\n        \\end{aligned}\\]</span><br><br>        令 <span class=\"math\">\\(u = 1+16x^2\\)</span>，则 <span class=\"math\">\\(\\mathrm{d}u = 32x \\, \\mathrm{d}x\\)</span>，所以 <span class=\"math\">\\(x \\, \\mathrm{d}x = \\frac{1}{32}\\mathrm{d}u\\)</span>。积分限从 <span class=\"math\">\\(x=0 \\to u=1\\)</span> 变为 <span class=\"math\">\\(x=2 \\to u=65\\)</span>。<br><br>        <span class=\"math\">\\[\\begin{aligned}\n        S_{\\text{侧}} &amp;= 2\\pi \\int_{1}^{65} \\sqrt{u} \\cdot \\frac{1}{32} \\mathrm{d}u \\\\\n        &amp;= \\frac{\\pi}{16} \\left[ \\frac{2}{3}u^{3/2} \\right]_1^{65} \\\\\n        &amp;= \\frac{\\pi}{24} (65^{3/2} - 1^{3/2}) = \\frac{\\pi}{24} (65\\sqrt{65} - 1)\n        \\end{aligned}\\]</span><br><br>        旋转体的总表面积是两部分之和：<br><br>        <span class=\"math\">\\[S = S_{\\text{顶}} + S_{\\text{侧}} = 4\\pi + \\frac{\\pi}{24} (65\\sqrt{65} - 1)\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2025-MID-Q08",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2025-MID",
    "paperTitle": "2025 高数B1 期中",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 8 题 · 设函数 f x = x 8 - x 4 - x，x…",
    "source": "2025 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2025-期中.pdf",
    "page": 2,
    "solutionSource": "sources\\pku-exams\\上学期期中\\2025期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "综合证明"
    ],
    "stem": "(10 分) 设函数 <span class=\"math\">\\(f(x) = x^8 - x^4 - \\cos x\\)</span>，<span class=\"math\">\\(x \\in \\mathbb{R}\\)</span>。判断 <span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\(\\mathbb{R}\\)</span> 上有多少个零点，给出证明。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "(10 分) 设函数 <span class=\"math\">\\(f(x) = x^8 - x^4 - \\cos x\\)</span>，<span class=\"math\">\\(x \\in \\mathbb{R}\\)</span>。判断 <span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\(\\mathbb{R}\\)</span> 上有多少个零点，给出证明。<br><br>    首先，考察函数的奇偶性。<br><br>    <span class=\"math\">\\[f(-x) = (-x)^8 - (-x)^4 - \\cos(-x) = x^8 - x^4 - \\cos x = f(x)\\]</span><br>    <br>    函数 <span class=\"math\">\\(f(x)\\)</span> 是一个偶函数，其图像关于 <span class=\"math\">\\(y\\)</span> 轴对称。因此，我们只需研究 <span class=\"math\">\\(x \\ge 0\\)</span> 的情况，正半轴的零点个数将与负半轴的相同。<br><br>    其次，考察几个特殊点的函数值。<br><br>    当 <span class=\"math\">\\(x=0\\)</span> 时，<span class=\"math\">\\(f(0) = 0 - 0 - \\cos(0) = -1\\)</span>。<br><br>    当 <span class=\"math\">\\(x \\to +\\infty\\)</span> 时，<span class=\"math\">\\(x^8\\)</span> 项占主导地位，所以 <span class=\"math\">\\(\\lim_{x \\to +\\infty} f(x) = +\\infty\\)</span>。<br><br>    接着，我们分析函数在 <span class=\"math\">\\(x \\in [0, 1]\\)</span> 区间内的符号。<br><br>    对于任意 <span class=\"math\">\\(x \\in (0, 1]\\)</span>，有 <span class=\"math\">\\(x^8 &lt; x^4\\)</span>，所以 <span class=\"math\">\\(x^8 - x^4 &lt; 0\\)</span>。<br><br>    同时，对于 <span class=\"math\">\\(x \\in [0, 1]\\)</span>，有 <span class=\"math\">\\(x \\in [0, 1] \\subset [0, \\pi/2]\\)</span>，所以 <span class=\"math\">\\(\\cos x &gt; 0\\)</span>，即 <span class=\"math\">\\(-\\cos x &lt; 0\\)</span>。<br><br>    因此，对于所有 <span class=\"math\">\\(x \\in (0, 1]\\)</span>，我们有：<br><br>    <span class=\"math\">\\[f(x) = (x^8 - x^4) - \\cos x &lt; 0\\]</span><br>    <br>    结合 <span class=\"math\">\\(f(0)=-1\\)</span>，可知函数 <span class=\"math\">\\(f(x)\\)</span> 在区间 <span class=\"math\">\\([0, 1]\\)</span> 上没有零点。<br><br>    然后，我们分析函数在 <span class=\"math\">\\(x \\in (1, +\\infty)\\)</span> 区间上的单调性。其导数为：<br><br>    <span class=\"math\">\\[f&#x27;(x) = 8x^7 - 4x^3 + \\sin x\\]</span><br>    <br>    当 <span class=\"math\">\\(x &gt; 1\\)</span> 时，我们可以对 <span class=\"math\">\\(f&#x27;(x)\\)</span> 进行放缩：<br><br>    <span class=\"math\">\\[f&#x27;(x) = 4x^3(2x^4 - 1) + \\sin x\\]</span><br>    <br>    因为 <span class=\"math\">\\(x &gt; 1\\)</span>，所以 <span class=\"math\">\\(x^3 &gt; 1\\)</span> 且 <span class=\"math\">\\(2x^4 - 1 &gt; 2(1)^4-1 = 1\\)</span>。同时，<span class=\"math\">\\(\\sin x \\ge -1\\)</span>。<br><br>    所以，<span class=\"math\">\\(f&#x27;(x) &gt; 4(1)(1) + (-1) = 3 &gt; 0\\)</span>。<br><br>    这意味着函数 <span class=\"math\">\\(f(x)\\)</span> 在区间 <span class=\"math\">\\((1, +\\infty)\\)</span> 上是严格单调递增的。<br><br>    最后，综合以上分析：<br><br>（1）在区间 <span class=\"math\">\\([0, 1]\\)</span> 上，<span class=\"math\">\\(f(x) \\le -\\cos(1) &lt; 0\\)</span>，没有零点。<br><br>（2）在区间 <span class=\"math\">\\((1, +\\infty)\\)</span> 上，<span class=\"math\">\\(f(x)\\)</span> 严格单调递增。又因为 <span class=\"math\">\\(f(1) = 1-1-\\cos(1) = -\\cos(1) &lt; 0\\)</span> 且 <span class=\"math\">\\(\\lim_{x \\to +\\infty} f(x) = +\\infty\\)</span>，根据介值定理，函数 <span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\((1, +\\infty)\\)</span> 上必有且仅有一个零点。<br>    <br>    综上所述，函数 <span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\(x \\ge 0\\)</span> 的范围内有唯一一个零点。由于 <span class=\"math\">\\(f(x)\\)</span> 是偶函数，它在 <span class=\"math\">\\(x &lt; 0\\)</span> 的范围内也相应地有唯一一个零点。<br><br>    因此，<span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\(\\mathbb{R}\\)</span> 上总共有 2 个零点。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-FIN-Q01",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2023-FIN",
    "paperTitle": "2023 高数B1 期末",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 1 题 · 求极限 x 0 x - 0 x 1+t 2 d t…",
    "source": "2023 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2023%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2023-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\2023期末答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "极限"
    ],
    "stem": "(10 分) 求极限<br><br>    <span class=\"math\">\\[\\lim_{x \\to 0} \\frac{\\sin(x - \\int_0^x \\sqrt{1+t^2} \\mathrm{d}t)}{x^3}\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "求极限<br>    <span class=\"math\">\\[\\begin{aligned}\n    &amp; \\quad \\lim_{x \\to 0} \\frac{\\sin(x - \\int_0^x \\sqrt{1+t^2} \\, \\mathrm{d}t)}{x^3} \\\\\n    &amp; = \\lim_{x \\to 0} \\frac{x - \\int_0^x \\sqrt{1+t^2} \\, \\mathrm{d}t}{x^3} &amp;&amp; (\\text{当 } u \\to 0 \\text{ 时, } \\sin u \\sim u) \\\\\n    &amp; = \\lim_{x \\to 0} \\frac{\\frac{\\mathrm{d}}{\\mathrm{d}x} (x - \\int_0^x \\sqrt{1+t^2} \\, \\mathrm{d}t)}{\\frac{\\mathrm{d}}{\\mathrm{d}x} (x^3)} &amp;&amp; (\\text{洛必达法则, } \\frac{0}{0} \\text{ 型}) \\\\\n    &amp; = \\lim_{x \\to 0} \\frac{1 - \\sqrt{1+x^2}}{3x^2} &amp;&amp; (\\text{应用牛顿-莱布尼茨公式}) \\\\\n    &amp; = \\lim_{x \\to 0} \\frac{(1 - \\sqrt{1+x^2})(1 + \\sqrt{1+x^2})}{3x^2(1 + \\sqrt{1+x^2})} &amp;&amp; (\\text{分子有理化}) \\\\\n    &amp; = \\lim_{x \\to 0} \\frac{1 - (1+x^2)}{3x^2(1 + \\sqrt{1+x^2})} \\\\\n    &amp; = \\lim_{x \\to 0} \\frac{-x^2}{3x^2(1 + \\sqrt{1+x^2})} \\\\\n    &amp; = \\lim_{x \\to 0} \\frac{-1}{3(1 + \\sqrt{1+x^2})} &amp;&amp; (\\text{消去公因子 } x^2) \\\\\n    &amp; = \\frac{-1}{3(1 + \\sqrt{1+0^2})} \\\\\n    &amp; = -\\frac{1}{6}\n    \\end{aligned}\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-FIN-Q02",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2023-FIN",
    "paperTitle": "2023 高数B1 期末",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 2 题 · 设函数 f: 0,7 R 为 f x = x 3 …",
    "source": "2023 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2023%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2023-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\2023期末答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "综合证明"
    ],
    "stem": "(10 分) 设函数 <span class=\"math\">\\(f:[0,7] \\to \\mathbb{R}\\)</span> 为 <span class=\"math\">\\(f(x) = x^3 - 6x^2 + 9x - 1\\)</span>。区间 <span class=\"math\">\\([a,b]\\)</span> 是 <span class=\"math\">\\(f(x)\\)</span> 的严格单调区间，指的是 <span class=\"math\">\\(0 \\leq a &lt; b \\leq 7\\)</span> 并且 <span class=\"math\">\\(f\\)</span> 限制在 <span class=\"math\">\\([a,b]\\)</span> 上是严格单调的。求出 <span class=\"math\">\\(f(x)\\)</span> 的长度为最大的严格单调区间。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "求函数的最长严格单调区间<br><br>    对于函数 <span class=\"math\">\\(f(x) = x^3 - 6x^2 + 9x - 1\\)</span>，<span class=\"math\">\\(x \\in [0, 7]\\)</span>。<br><br>    其导数为：<br>    <span class=\"math\">\\[f&#x27;(x) = 3x^2 - 12x + 9 = 3(x-1)(x-3)\\]</span><br>    令 <span class=\"math\">\\(f&#x27;(x)=0\\)</span> 得驻点 <span class=\"math\">\\(x=1, x=3\\)</span>。<br><br>    在定义域 <span class=\"math\">\\([0, 7]\\)</span> 内的严格单调区间为：<br><br>• <span class=\"math\">\\([0, 1]\\)</span>：<span class=\"math\">\\(f&#x27;(x) &gt; 0\\)</span>，递增，长度为 <span class=\"math\">\\(1\\)</span>。<br><br>• <span class=\"math\">\\([1, 3]\\)</span>：<span class=\"math\">\\(f&#x27;(x) &lt; 0\\)</span>，递减，长度为 <span class=\"math\">\\(2\\)</span>。<br><br>• <span class=\"math\">\\([3, 7]\\)</span>：<span class=\"math\">\\(f&#x27;(x) &gt; 0\\)</span>，递增，长度为 <span class=\"math\">\\(4\\)</span>。<br><br>    因此，长度为最大的严格单调区间是 <span class=\"math\">\\([3, 7]\\)</span>。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-FIN-Q03",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2023-FIN",
    "paperTitle": "2023 高数B1 期末",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 3 题 · 设欧氏空间 R 3 中平面 T 的方程是 2x -…",
    "source": "2023 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2023%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2023-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\2023期末答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(10 分) 设欧氏空间 <span class=\"math\">\\(\\mathbb{R}^3\\)</span> 中平面 <span class=\"math\">\\(T\\)</span> 的方程是 <span class=\"math\">\\(2x - y + 3z = 6\\)</span>。平面 <span class=\"math\">\\(T\\)</span> 与 <span class=\"math\">\\(x\\)</span> 轴、<span class=\"math\">\\(y\\)</span> 轴、<span class=\"math\">\\(z\\)</span> 轴的交点依次记为 <span class=\"math\">\\(A\\)</span>, <span class=\"math\">\\(B\\)</span>, <span class=\"math\">\\(C\\)</span>。以原点 <span class=\"math\">\\((0,0,0)\\)</span> 为中心，与平面 <span class=\"math\">\\(T\\)</span> 相切的球面记为 <span class=\"math\">\\(S\\)</span>。<br><br>（1）(5 分) 求三角形 <span class=\"math\">\\(\\triangle ABC\\)</span> 的面积。<br><br>（2）(5 分) 求平面 <span class=\"math\">\\(T\\)</span> 与球面 <span class=\"math\">\\(S\\)</span> 相切点的坐标。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "解析几何<br><br>（1）求三角形 <span class=\"math\">\\(\\triangle ABC\\)</span> 的面积<br><br>        首先，求平面 <span class=\"math\">\\(2x - y + 3z = 6\\)</span> 与坐标轴的交点：<br><br>（1）<span class=\"math\">\\(x\\)</span> 轴（<span class=\"math\">\\(y=0, z=0\\)</span>）：<span class=\"math\">\\(2x=6 \\implies x=3\\)</span>。交点 <span class=\"math\">\\(A(3,0,0)\\)</span>。<br><br>（2）<span class=\"math\">\\(y\\)</span> 轴（<span class=\"math\">\\(x=0, z=0\\)</span>）：<span class=\"math\">\\(-y=6 \\implies y=-6\\)</span>。交点 <span class=\"math\">\\(B(0,-6,0)\\)</span>。<br><br>（3）<span class=\"math\">\\(z\\)</span> 轴（<span class=\"math\">\\(x=0, y=0\\)</span>）：<span class=\"math\">\\(3z=6 \\implies z=2\\)</span>。交点 <span class=\"math\">\\(C(0,0,2)\\)</span>。<br><br>        构造向量 <span class=\"math\">\\(\\vec{AB}\\)</span> 和 <span class=\"math\">\\(\\vec{AC}\\)</span>：<br>        <span class=\"math\">\\[\\vec{AB} = B - A = (-3, -6, 0) \\\\\n        \\vec{AC} = C - A = (-3, 0, 2)\\]</span><br>        三角形面积 <span class=\"math\">\\(S_{\\triangle ABC}\\)</span> 是由这两个向量构成的平行四边形面积的一半（叉乘自带一个 <span class=\"math\">\\(\\sin\\)</span>）：<br>        <span class=\"math\">\\[\\begin{aligned}\n        S_{\\triangle ABC} &amp; = \\frac{1}{2} |\\vec{AB} \\times \\vec{AC}| \\\\\n        &amp; = \\frac{1}{2} |(-3, -6, 0) \\times (-3, 0, 2)| \\\\\n        &amp; = \\frac{1}{2} |(-12, 6, -18)| \\\\\n        &amp; = \\frac{1}{2} \\sqrt{(-12)^2 + 6^2 + (-18)^2} \\\\\n        &amp; = \\frac{1}{2} \\sqrt{504} = \\frac{1}{2} \\sqrt{36 \\times 14} = 3\\sqrt{14}\n        \\end{aligned}\\]</span><br>（2）求切点坐标<br><br>        以原点为中心的球面与平面 <span class=\"math\">\\(T\\)</span> 相切，切点 <span class=\"math\">\\(P(x_0, y_0, z_0)\\)</span> 到原点的连线 <span class=\"math\">\\(\\vec{OP}\\)</span> 必垂直于平面 <span class=\"math\">\\(T\\)</span>。<br><br>        因此，向量 <span class=\"math\">\\(\\vec{OP}\\)</span> 与平面 <span class=\"math\">\\(T\\)</span> 的法向量 <span class=\"math\">\\(\\vec{n}=(2, -1, 3)\\)</span> 共线。<br><br>        设 <span class=\"math\">\\(\\vec{OP} = t\\vec{n}\\)</span>，即 <span class=\"math\">\\((x_0, y_0, z_0) = (2t, -t, 3t)\\)</span>。<br><br>        因为切点 <span class=\"math\">\\(P\\)</span> 在平面 <span class=\"math\">\\(T\\)</span> 上，所以其坐标满足平面方程：<br>        <span class=\"math\">\\[2(2t) - (-t) + 3(3t) = 6 \\\\\n        14t = 6 \\implies t = \\frac{3}{7}\\]</span><br>        将 <span class=\"math\">\\(t\\)</span> 代回，得到切点坐标：<br>        <span class=\"math\">\\[P\\left(\\frac{6}{7}, -\\frac{3}{7}, \\frac{9}{7}\\right)\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-FIN-Q04",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2023-FIN",
    "paperTitle": "2023 高数B1 期末",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 4 题 · 设二元函数 z = z x,y 是由方程 F x,…",
    "source": "2023 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2023%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2023-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\2023期末答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "隐函数"
    ],
    "stem": "(10 分) 设二元函数 <span class=\"math\">\\(z = z(x,y)\\)</span> 是由方程 <span class=\"math\">\\(F(x,y,z) = z^3 + ze^x + y = 0\\)</span> 所确定的隐函数。求 <span class=\"math\">\\(z = z(x,y)\\)</span> 的函数值在点 <span class=\"math\">\\((0,2)\\)</span> 处下降最快的方向上的单位向量。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "多元函数微分<br><br>    函数 <span class=\"math\">\\(z(x,y)\\)</span> 在某点下降最快的方向是其负梯度方向 <span class=\"math\">\\(-\\nabla z\\)</span>。<br><br>    首先，确定在点 <span class=\"math\">\\((x,y)=(0,2)\\)</span> 处的 <span class=\"math\">\\(z\\)</span> 值。将 <span class=\"math\">\\(x=0, y=2\\)</span> 代入方程 <span class=\"math\">\\(z^3 + ze^x + y = 0\\)</span>：<br>    <span class=\"math\">\\[z^3 + ze^0 + 2 = 0 \\implies z^3 + z + 2 = 0 \\implies (z + 1)(z^2 - z + 2) = 0\\]</span><br>    由此可知 <span class=\"math\">\\(z=-1\\)</span> 是唯一一个实根。<br><br>    接下来，对隐函数方程两边分别关于 <span class=\"math\">\\(x\\)</span> 和 <span class=\"math\">\\(y\\)</span> 求偏导：<br><br>    对 <span class=\"math\">\\(x\\)</span> 求导：<br>    <span class=\"math\">\\[3z^2 \\frac{\\partial z}{\\partial x} + \\frac{\\partial z}{\\partial x}e^x + ze^x = 0 \\implies \\frac{\\partial z}{\\partial x} = -\\frac{ze^x}{3z^2+e^x}\\]</span><br>    对 <span class=\"math\">\\(y\\)</span> 求导：<br>    <span class=\"math\">\\[3z^2 \\frac{\\partial z}{\\partial y} + \\frac{\\partial z}{\\partial y}e^x + 1 = 0 \\implies \\frac{\\partial z}{\\partial y} = -\\frac{1}{3z^2+e^x}\\]</span><br>    将点 <span class=\"math\">\\((x,y,z)=(0,2,-1)\\)</span> 的值代入，计算偏导数：<br>    <span class=\"math\">\\[\\frac{\\partial z}{\\partial x}\\bigg|_{(0,2)} = -\\frac{(-1)e^0}{3(-1)^2+e^0} = \\frac{1}{4} \\\\\n    \\frac{\\partial z}{\\partial y}\\bigg|_{(0,2)} = -\\frac{1}{3(-1)^2+e^0} = -\\frac{1}{4}\\]</span><br>    在点 <span class=\"math\">\\((0,2)\\)</span> 处的梯度为 <span class=\"math\">\\(\\nabla z(0,2) = \\left(\\frac{1}{4}, -\\frac{1}{4}\\right)\\)</span>。<br><br>    下降最快的方向为负梯度方向：<br>    <span class=\"math\">\\[\\vec{v} = -\\nabla z(0,2) = \\left(-\\frac{1}{4}, \\frac{1}{4}\\right)\\]</span><br>    该方向上的单位向量为：<br>    <span class=\"math\">\\[\\vec{u} = \\frac{\\vec{v}}{|\\vec{v}|} = \\frac{\\left(-\\frac{1}{4}, \\frac{1}{4}\\right)}{\\sqrt{(-\\frac{1}{4})^2 + (\\frac{1}{4})^2}} = \\frac{\\left(-\\frac{1}{4}, \\frac{1}{4}\\right)}{\\frac{\\sqrt{2}}{4}} = \\left(-\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-FIN-Q05",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2023-FIN",
    "paperTitle": "2023 高数B1 期末",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 5 题 · 求二元函数 f x,y = x y 在点 1,1 …",
    "source": "2023 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2023%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2023-期末.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\上学期期末\\2023期末答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "多元微分"
    ],
    "stem": "(10 分) 求二元函数 <span class=\"math\">\\(f(x,y) = x^y\\)</span> 在点 <span class=\"math\">\\((1,1)\\)</span> 的二阶泰勒多项式。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "求二元函数 <span class=\"math\">\\(f(x,y) = x^y\\)</span> 在点 <span class=\"math\">\\((1,1)\\)</span> 的二阶泰勒多项式。<br><br>    计算函数至二阶的各偏导数：<br>    <span class=\"math\">\\[\\begin{alignedat}{2}\n    f_x &amp;= yx^{y-1} &amp; f_y &amp;= x^y \\ln x \\\\\n    f_{xx} &amp;= y(y-1)x^{y-2} \\quad &amp; f_{yy} &amp;= x^y (\\ln x)^2 \\\\\n    f_{xy} &amp;= x^{y-1} + yx^{y-1} \\ln x &amp; &amp;\n    \\end{alignedat}\\]</span><br>    计算这些导数在点 <span class=\"math\">\\((1,1)\\)</span> 的值：<br>    <span class=\"math\">\\[\\begin{aligned}\n    f(1,1) &amp;= 1 &amp; \\\\\n    f_x(1,1) &amp;= 1 &amp; f_y(1,1) &amp;= 0 \\\\\n    f_{xx}(1,1) &amp;= 0 &amp; f_{yy}(1,1) &amp;= 0 \\\\\n    f_{xy}(1,1) &amp;= 1 &amp; &amp;\n    \\end{aligned}\\]</span><br>    二阶泰勒多项式 <span class=\"math\">\\(P_2(x,y)\\)</span> 的公式为：<br>    <span class=\"math\">\\[\\begin{aligned}\n    P_2(x,y) =&amp; f(1,1) + f_x(1,1)(x-1) + f_y(1,1)(y-1) \\\\&amp;+ \\frac{1}{2!}\\left[f_{xx}(1,1)(x-1)^2 + 2f_{xy}(1,1)(x-1)(y-1) + f_{yy}(1,1)(y-1)^2\\right]\n    \\end{aligned}\\]</span><br>    代入计算出的值：<br>    <span class=\"math\">\\[\\begin{aligned}\n    P_2(x,y) &amp;= 1 + 1(x-1) + 0(y-1) + \\frac{1}{2}\\left[0 \\cdot (x-1)^2 + 2 \\cdot 1 \\cdot (x-1)(y-1) + 0 \\cdot (y-1)^2\\right] \\\\\n    &amp;= 1 + (x-1) + (x-1)(y-1) \\\\\n    &amp;= 1 + x - 1 + xy - x - y + 1 \\\\\n    &amp;= xy - y + 1\n    \\end{aligned}\\]</span><br>    所以，所求的二阶泰勒多项式为 <span class=\"math\">\\(P_2(x,y) = xy - y + 1\\)</span>。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-FIN-Q06",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2023-FIN",
    "paperTitle": "2023 高数B1 期末",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 6 题 · 设 D 是由直线 x + y = 2 、x 轴和 …",
    "source": "2023 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2023%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2023-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\2023期末答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "多元微分"
    ],
    "stem": "(10 分) 设 <span class=\"math\">\\(D\\)</span> 是由直线 <span class=\"math\">\\(x + y = 2 \\pi\\)</span>、<span class=\"math\">\\(x\\)</span> 轴和 <span class=\"math\">\\(y\\)</span> 轴所围成的有界闭区域。求 <span class=\"math\">\\(D\\)</span> 上的二元函数 <span class=\"math\">\\(f(x, y) = \\sin x + \\sin y - \\sin (x + y)\\)</span> 达到最大值的 <span class=\"math\">\\(D\\)</span> 中所有点。",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "设 <span class=\"math\">\\(D\\)</span> 是由直线 <span class=\"math\">\\(x + y = 2 \\pi\\)</span>、<span class=\"math\">\\(x\\)</span> 轴和 <span class=\"math\">\\(y\\)</span> 轴所围成的有界闭区域。求 <span class=\"math\">\\(D\\)</span> 上的二元函数 <span class=\"math\">\\(f(x, y) = \\sin x + \\sin y - \\sin (x + y)\\)</span> 达到最大值的 <span class=\"math\">\\(D\\)</span> 中所有点。<br><br>    区域 <span class=\"math\">\\(D\\)</span> 形如：<br><br>    &lt;img src=&quot;./2023期末答案.assets/D.png&quot; alt=&quot;D&quot; style=&quot;width: 300px;&quot; /&gt;<br><br>    首先，我们分析函数在区域 <span class=\"math\">\\(D\\)</span> 的边界上的值。<br><br>• 当 <span class=\"math\">\\(x=0\\)</span> 时，<span class=\"math\">\\(f(0,y) = \\sin 0 + \\sin y - \\sin y = 0\\)</span>。<br><br>• 当 <span class=\"math\">\\(y=0\\)</span> 时，<span class=\"math\">\\(f(x,0) = \\sin x + \\sin 0 - \\sin x = 0\\)</span>。<br><br>• 当 <span class=\"math\">\\(x+y=2\\pi\\)</span> 时，<span class=\"math\">\\(f(x, 2\\pi-x) = \\sin x + \\sin(2\\pi-x) - \\sin(2\\pi) = \\sin x - \\sin x - 0 = 0\\)</span>。<br><br>    所以，函数在整个边界上恒为 <span class=\"math\">\\(0\\)</span>。<br><br>    接着，我们寻找 <span class=\"math\">\\(D\\)</span> 内部可能的极值点，即驻点。为此，我们需要计算 <span class=\"math\">\\(f(x, y)\\)</span> 的偏导数，并令它们等于零。<br><br>    <span class=\"math\">\\[\\frac{\\partial f}{\\partial x} = \\cos x - \\cos(x+y)\\]</span><br><br>    <span class=\"math\">\\[\\frac{\\partial f}{\\partial y} = \\cos y - \\cos(x+y)\\]</span><br><br>    令偏导数等于零，我们得到方程组：<br>    <span class=\"math\">\\[\\begin{cases}\n    \\cos x - \\cos(x+y) = 0 \\\\\n    \\cos y - \\cos(x+y) = 0\n    \\end{cases}\\]</span><br>    从这个方程组，我们可以立即得出 <span class=\"math\">\\(\\cos x = \\cos y = \\cos(x+y)\\)</span>。<br><br>    我们先来解 <span class=\"math\">\\(\\cos x = \\cos y\\)</span>。在区域 <span class=\"math\">\\(D\\)</span> 的内部，我们有 <span class=\"math\">\\(x &gt; 0, y &gt; 0, x+y &lt; 2\\pi\\)</span>。<br>    在区间 <span class=\"math\">\\((0, 2\\pi)\\)</span> 内，<span class=\"math\">\\(\\cos x = \\cos y\\)</span> 意味着 <span class=\"math\">\\(x = y\\)</span> 或者 <span class=\"math\">\\(x = 2\\pi - y\\)</span>。<br><br>（1）<span class=\"math\">\\(x = y\\)</span><br><br>       将 <span class=\"math\">\\(x=y\\)</span> 代入方程 <span class=\"math\">\\(\\cos x = \\cos(x+y)\\)</span> 中，得到：<br>       <span class=\"math\">\\[\\cos x = \\cos(2x) \\\\\n       \\cos x = 2\\cos^2 x - 1 \\\\\n       2\\cos^2 x - \\cos x - 1 = 0 \\\\\n       (2\\cos x + 1)(\\cos x - 1) = 0\\]</span><br>       这给出了两种可能：<br><br>（1）<span class=\"math\">\\(\\cos x = 1\\)</span>。在 <span class=\"math\">\\((0, 2\\pi)\\)</span> 区间内，没有解。如果考虑 <span class=\"math\">\\(x=0\\)</span>，则 <span class=\"math\">\\(y=0\\)</span>，这是边界点 <span class=\"math\">\\((0,0)\\)</span>，不属于内部。<br><br>（2）<span class=\"math\">\\(\\cos x = -\\frac{1}{2}\\)</span>。在 <span class=\"math\">\\((0, 2\\pi)\\)</span> 区间内，解为 <span class=\"math\">\\(x = \\frac{2\\pi}{3}\\)</span> 或 <span class=\"math\">\\(x = \\frac{4\\pi}{3}\\)</span>。<br><br>（1）如果 <span class=\"math\">\\(x = \\frac{2\\pi}{3}\\)</span>，因为 <span class=\"math\">\\(x=y\\)</span>，所以 <span class=\"math\">\\(y = \\frac{2\\pi}{3}\\)</span>。我们检查这个点 <span class=\"math\">\\((\\frac{2\\pi}{3}, \\frac{2\\pi}{3})\\)</span> 是否在 <span class=\"math\">\\(D\\)</span> 的内部。显然 <span class=\"math\">\\(x&gt;0, y&gt;0\\)</span>，并且 <span class=\"math\">\\(x+y = \\frac{2\\pi}{3} + \\frac{2\\pi}{3} = \\frac{4\\pi}{3} &lt; 2\\pi\\)</span>。所以，<span class=\"math\">\\((\\frac{2\\pi}{3}, \\frac{2\\pi}{3})\\)</span> 是一个内部驻点。<br><br>（2）如果 <span class=\"math\">\\(x = \\frac{4\\pi}{3}\\)</span>，则 <span class=\"math\">\\(y = \\frac{4\\pi}{3}\\)</span>。此时 <span class=\"math\">\\(x+y = \\frac{8\\pi}{3} &gt; 2\\pi\\)</span>，这个点不在区域 <span class=\"math\">\\(D\\)</span> 内。<br><br>       因此，我们在 <span class=\"math\">\\(D\\)</span> 的内部找到了唯一一个驻点：<span class=\"math\">\\((\\frac{2\\pi}{3}, \\frac{2\\pi}{3})\\)</span>。<br><br>（2）<span class=\"math\">\\(x = 2\\pi - y\\)</span><br><br>       这种情况即 <span class=\"math\">\\(x+y=2\\pi\\)</span>，这正好是区域 <span class=\"math\">\\(D\\)</span> 的一条边界，前文已经讨论。<br><br>    现在，我们计算内部驻点处的函数值：<br>    <span class=\"math\">\\[\\begin{aligned}\n    f\\left(\\frac{2\\pi}{3}, \\frac{2\\pi}{3}\\right) &amp;= \\sin\\left(\\frac{2\\pi}{3}\\right) + \\sin\\left(\\frac{2\\pi}{3}\\right) - \\sin\\left(\\frac{2\\pi}{3} + \\frac{2\\pi}{3}\\right) \\\\\n    &amp;= \\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{3}}{2} - \\sin\\left(\\frac{4\\pi}{3}\\right) \\\\\n    &amp;= \\sqrt{3} - \\left(-\\frac{\\sqrt{3}}{2}\\right) \\\\\n    &amp;= \\frac{3\\sqrt{3}}{2}\n    \\end{aligned}\\]</span><br><br>    由于 <span class=\"math\">\\(\\frac{3\\sqrt{3}}{2} &gt; 0\\)</span>，且边界值均为 <span class=\"math\">\\(0\\)</span>，所以该点为最大值点。<br><br>    综上，函数 <span class=\"math\">\\(f(x, y) = \\sin x + \\sin y - \\sin(x+y)\\)</span> 在区域 <span class=\"math\">\\(D\\)</span> 上的最大值为 <span class=\"math\">\\(\\frac{3\\sqrt{3}}{2}\\)</span>，并且这个最大值仅在一点达到。<br><br>    达到最大值的点是：<br>    <span class=\"math\">\\[\\left(\\frac{2\\pi}{3}, \\frac{2\\pi}{3}\\right)\\]</span>"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-FIN-Q07",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2023-FIN",
    "paperTitle": "2023 高数B1 期末",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 7 题 · 1. 2 分 举例说明：当 z 是 x, y 的函…",
    "source": "2023 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2023%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2023-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\2023期末答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "综合证明"
    ],
    "stem": "(10 分)<br><br>（1）(2 分) 举例说明：当 <span class=\"math\">\\(z\\)</span> 是 <span class=\"math\">\\((x, y)\\)</span> 的函数，也是 <span class=\"math\">\\((t, u)\\)</span> 的函数时，<span class=\"math\">\\(x\\)</span> 恒等于 <span class=\"math\">\\(t\\)</span> 推不出 <span class=\"math\">\\(\\frac{\\partial z}{\\partial x}\\)</span> 恒等于 <span class=\"math\">\\(\\frac{\\partial z}{\\partial t}\\)</span>。<br><br>（2）(8 分) 给定方程<br><br>        <span class=\"math\">\\[x^2 \\frac{\\partial z}{\\partial x} + y^2 \\frac{\\partial z}{\\partial y} = z^2,\\]</span><br><br>        作变量代换<br><br>        <span class=\"math\">\\[x = t, \\quad y = \\frac{t}{1 + t u}, \\quad z = \\frac{t}{1 + t W}\\]</span><br><br>        证明：<br><br>        <span class=\"math\">\\[\\frac{\\partial W}{\\partial t} = 0\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "1. 偏导数的记号 <span class=\"math\">\\(\\frac{\\partial z}{\\partial x}\\)</span> 不仅表示对第一个变量求导，还隐含了“保持其他变量不变”这一条件。当自变量集合改变时，即使新旧第一个变量相同（如 <span class=\"math\">\\(x=t\\)</span>），但需要“保持不变”的“其他变量”却不同了（<span class=\"math\">\\(y\\)</span> vs. <span class=\"math\">\\(u\\)</span>），因此求导结果通常也不同。<br><br>       设 <span class=\"math\">\\(z(x, y) = x + \\frac{x}{y}\\)</span>。<br><br>       作变量代换 <span class=\"math\">\\(t = x, u = \\frac{x}{y}\\)</span>，则 <span class=\"math\">\\(z\\)</span> 也可表示为 <span class=\"math\">\\(z(t, u) = t + u\\)</span>。<br><br>       在 <span class=\"math\">\\((x, y)\\)</span> 坐标系下，保持 <span class=\"math\">\\(y\\)</span> 不变对 <span class=\"math\">\\(x\\)</span> 求导：<br>       <span class=\"math\">\\[\\frac{\\partial z}{\\partial x} = \\frac{\\partial}{\\partial x} \\left(x + \\frac{x}{y}\\right) = 1 + \\frac{1}{y}\\]</span><br>       在 <span class=\"math\">\\((t, u)\\)</span> 坐标系下，保持 <span class=\"math\">\\(u\\)</span> 不变对 <span class=\"math\">\\(t\\)</span> 求导：<br>       <span class=\"math\">\\[\\frac{\\partial z}{\\partial t} = \\frac{\\partial}{\\partial t} (t+u) = 1\\]</span><br>       显然，<span class=\"math\">\\(1 + \\frac{1}{y} \\ne 1\\)</span> (除非 <span class=\"math\">\\(y \\to \\infty\\)</span>)，故 <span class=\"math\">\\(\\frac{\\partial z}{\\partial x} \\ne \\frac{\\partial z}{\\partial t}\\)</span>。<br><br>（2）我们的目标是证明 <span class=\"math\">\\(\\frac{\\partial W}{\\partial t} = 0\\)</span>。<br><br>       首先，由 <span class=\"math\">\\(z = \\frac{t}{1 + tW}\\)</span>，可反解出 <span class=\"math\">\\(W\\)</span>：<br>       <span class=\"math\">\\[1 + tW = \\frac{t}{z} \\implies W = \\frac{1}{z} - \\frac{1}{t}\\]</span><br>       将 <span class=\"math\">\\(W\\)</span> 对 <span class=\"math\">\\(t\\)</span> 求偏导：<br>       <span class=\"math\">\\[\\frac{\\partial W}{\\partial t} = \\frac{\\partial}{\\partial t} \\left(\\frac{1}{z} - \\frac{1}{t}\\right) = -\\frac{1}{z^2}\\frac{\\partial z}{\\partial t} + \\frac{1}{t^2} = \\frac{t^2 - z^2 \\frac{\\partial z}{\\partial t}}{t^2 z^2}\\]</span><br>       接下来，我们利用链式法则计算 <span class=\"math\">\\(\\frac{\\partial z}{\\partial t}\\)</span>。<br>       <span class=\"math\">\\[\\frac{\\partial z}{\\partial t} = \\frac{\\partial z}{\\partial x} \\frac{\\partial x}{\\partial t} + \\frac{\\partial z}{\\partial y} \\frac{\\partial y}{\\partial t}\\]</span><br>       根据变量代换关系 <span class=\"math\">\\(x=t\\)</span> 和 <span class=\"math\">\\(y = \\frac{t}{1+tu}\\)</span>，我们有：<br>       <span class=\"math\">\\[\\frac{\\partial x}{\\partial t} = 1, \\quad \\frac{\\partial y}{\\partial t} = \\frac{(1+tu) - t(u)}{(1+tu)^2} = \\frac{1}{(1+tu)^2}\\]</span><br>       代入链式法则表达式：<br>       <span class=\"math\">\\[\\frac{\\partial z}{\\partial t} = \\frac{\\partial z}{\\partial x} + \\frac{1}{(1+tu)^2}\\frac{\\partial z}{\\partial y}\\]</span><br>       现在，将原方程 <span class=\"math\">\\(x^2 \\frac{\\partial z}{\\partial x} + y^2 \\frac{\\partial z}{\\partial y} = z^2\\)</span> 用新变量 <span class=\"math\">\\(t, u\\)</span> 表示：<br>       <span class=\"math\">\\[t^2 \\frac{\\partial z}{\\partial x} + \\left(\\frac{t}{1+tu}\\right)^2 \\frac{\\partial z}{\\partial y} = z^2\\]</span><br><br>       <span class=\"math\">\\[t^2 \\frac{\\partial z}{\\partial x} + \\frac{t^2}{(1+tu)^2} \\frac{\\partial z}{\\partial y} = z^2\\]</span><br><br>       提取公因式 <span class=\"math\">\\(t^2\\)</span>：<br>       <span class=\"math\">\\[t^2 \\left( \\frac{\\partial z}{\\partial x} + \\frac{1}{(1+tu)^2}\\frac{\\partial z}{\\partial y} \\right) = z^2\\]</span><br>       注意到括号内的表达式正是我们求出的 <span class=\"math\">\\(\\frac{\\partial z}{\\partial t}\\)</span>，所以：<br>       <span class=\"math\">\\[t^2 \\frac{\\partial z}{\\partial t} = z^2\\]</span><br>       最后，将此结果代入我们最初得到的 <span class=\"math\">\\(\\frac{\\partial W}{\\partial t}\\)</span> 的表达式中：<br>       <span class=\"math\">\\[\\frac{\\partial W}{\\partial t} = -\\frac{1}{z^2}\\left(\\frac{z^2}{t^2}\\right) + \\frac{1}{t^2} = -\\frac{1}{t^2} + \\frac{1}{t^2} = 0\\]</span><br>       证明完毕。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-FIN-Q08",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2023-FIN",
    "paperTitle": "2023 高数B1 期末",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 15,
    "title": "第 8 题 · 1. 3 分 证明：任取 x - 1 2 , 1 …",
    "source": "2023 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2023%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2023-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\2023期末答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(15 分)<br><br>（1）(3 分) 证明：任取 <span class=\"math\">\\(x \\in \\left( -\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}} \\right)\\)</span>，有<br><br>        <span class=\"math\">\\[2 \\int_{0}^{x} \\frac{\\mathrm{d}t}{\\sqrt{1 - t^2}} = \\int_{0}^{2x \\sqrt{1 - x^2}} \\frac{\\mathrm{d}t}{\\sqrt{1 - t^2}}\\]</span><br>（2）(12 分) 证明：任取 <span class=\"math\">\\(x \\in \\left( -\\frac{1}{\\sqrt[4]{6}}, \\frac{1}{\\sqrt[4]{6}} \\right)\\)</span>，有<br><br>        <span class=\"math\">\\[2 \\int_{0}^{x} \\frac{\\mathrm{d}t}{\\sqrt{1 - t^4}} = \\int_{0}^{\\frac{2x \\sqrt{1 - x^4}}{1 + x^4}} \\frac{\\mathrm{d}t}{\\sqrt{1 - t^4}}\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "1. 因为<br><br>        <span class=\"math\">\\[\\int \\frac{\\mathrm{d}t}{\\sqrt{1 - t^2}} = \\arcsin t + C\\]</span><br><br>        所以，原式等价于证明：<br>        <span class=\"math\">\\[2 \\arcsin x = \\arcsin(2x \\sqrt{1 - x^2})\\]</span><br>        令 <span class=\"math\">\\(\\theta = \\arcsin x\\)</span>，则 <span class=\"math\">\\(x = \\sin \\theta\\)</span>。由于 <span class=\"math\">\\(x \\in \\left( -\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}} \\right)\\)</span>，我们有 <span class=\"math\">\\(\\theta \\in \\left( -\\frac{\\pi}{4}, \\frac{\\pi}{4} \\right)\\)</span>。<br>        代入上式右边：<br>        <span class=\"math\">\\[\\arcsin(2 \\sin \\theta \\sqrt{1 - \\sin^2 \\theta}) = \\arcsin(2 \\sin \\theta \\cos \\theta) = \\arcsin(\\sin(2\\theta))\\]</span><br>        因为 <span class=\"math\">\\(\\theta \\in \\left( -\\frac{\\pi}{4}, \\frac{\\pi}{4} \\right)\\)</span>，所以 <span class=\"math\">\\(2\\theta \\in \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right)\\)</span>。在此区间内，<span class=\"math\">\\(\\arcsin(\\sin(2\\theta)) = 2\\theta\\)</span>。<br>        而 <span class=\"math\">\\(2\\theta = 2 \\arcsin x\\)</span>，所以等式成立。<br><br>（2）注意到等式两边都是关于 <span class=\"math\">\\(x\\)</span> 的奇函数，由对称性，只需证明 <span class=\"math\">\\(x \\in [0, \\frac{1}{\\sqrt[4]{6}})\\)</span> 时等式成立。<br><br>        对右侧积分进行变量代换。令<br>        <span class=\"math\">\\[t = \\frac{2u \\sqrt{1 - u^4}}{1 + u^4}\\]</span><br>        当 <span class=\"math\">\\(u=0\\)</span> 时，<span class=\"math\">\\(t=0\\)</span>。当 <span class=\"math\">\\(u=x\\)</span> 时，<span class=\"math\">\\(t = \\frac{2x \\sqrt{1 - x^4}}{1 + x^4}\\)</span>。<br><br>        对 <span class=\"math\">\\(t\\)</span> 求微分（此步计算较为繁琐）：<br>        <span class=\"math\">\\[\\frac{\\mathrm{d}t}{\\mathrm{d}u} = \\frac{2(1-6u^4+u^8)}{(1+u^4)^2\\sqrt{1-u^4}}\\]</span><br>        处理被积函数中的根式：<br>        <span class=\"math\">\\[\\begin{aligned}\n        \\sqrt{1-t^4} &amp; = \\sqrt{1 - \\left(\\frac{2u\\sqrt{1-u^4}}{1+u^4}\\right)^4} = \\sqrt{\\frac{(1+u^4)^4 - 16u^4(1-u^4)^2}{(1+u^4)^4}} \\\\\n        &amp; = \\frac{\\sqrt{(1+4u^4+6u^8+4u^{12}+u^{16}) - 16u^4(1-2u^4+u^8)}}{(1+u^4)^2} \\\\\n        &amp; = \\frac{\\sqrt{1-12u^4+38u^8-12u^{12}+u^{16}}}{(1+u^4)^2} \\\\\n        &amp; = \\frac{\\sqrt{(1-6u^4+u^8)^2}}{(1+u^4)^2}\n        \\end{aligned}\\]</span><br>        因为 <span class=\"math\">\\(u \\in [0, x)\\)</span> 且 <span class=\"math\">\\(x &lt; \\frac{1}{\\sqrt[4]{6}}\\)</span>，所以 <span class=\"math\">\\(u^4 &lt; \\frac{1}{6}\\)</span>。<br><br>        令 <span class=\"math\">\\(y=u^4\\)</span>，则 <span class=\"math\">\\(y^2-6y+1\\)</span> 在 <span class=\"math\">\\(y &lt; 3-2\\sqrt{2}\\)</span> 时为正，而 <span class=\"math\">\\(\\frac{1}{6} &lt; 3-2\\sqrt{2}\\)</span>，故 <span class=\"math\">\\(1-6u^4+u^8 &gt; 0\\)</span>。<br><br>        因此，<span class=\"math\">\\(\\sqrt{1-t^4} = \\frac{1-6u^4+u^8}{(1+u^4)^2}\\)</span>。<br><br>        将结果代入右侧积分：<br>        <span class=\"math\">\\[\\begin{aligned}\n        \\int_{0}^{\\frac{2x \\sqrt{1 - x^4}}{1 + x^4}} \\frac{\\mathrm{d}t}{\\sqrt{1 - t^4}} &amp; = \\int_{0}^{x} \\frac{(1+u^4)^2}{1-6u^4+u^8} \\cdot \\frac{2(1-6u^4+u^8)}{(1+u^4)^2\\sqrt{1-u^4}} \\, \\mathrm{d}u \\\\\n        &amp; = \\int_{0}^{x} \\frac{2}{\\sqrt{1-u^4}} \\, \\mathrm{d}u \\\\\n        &amp; = 2 \\int_{0}^{x} \\frac{\\mathrm{d}u}{\\sqrt{1-u^4}}\n        \\end{aligned}\\]</span><br>        将右式中 <span class=\"math\">\\(u\\)</span> 换成 <span class=\"math\">\\(t\\)</span>，即原式左侧，得证。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2023-FIN-Q09",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2023-FIN",
    "paperTitle": "2023 高数B1 期末",
    "questionNumber": 9,
    "type": "证明题",
    "difficulty": 3,
    "time": 15,
    "title": "第 9 题 · 设函数 P x 在闭区间 0, 1 上连续，P 0…",
    "source": "2023 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2023%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2023-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\2023期末答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "tags": [
      "综合证明"
    ],
    "stem": "(15 分) 设函数 <span class=\"math\">\\(P(x)\\)</span> 在闭区间 <span class=\"math\">\\([0, 1]\\)</span> 上连续，<span class=\"math\">\\(P(0) = 0\\)</span>，<span class=\"math\">\\(P(1) = 1\\)</span>，<span class=\"math\">\\(P(x)\\)</span> 在开区间 <span class=\"math\">\\((0, 1)\\)</span> 内可导，并且在每点处导数 <span class=\"math\">\\(P&#x27;(x)\\)</span> 都为正数。任意取定正实数 <span class=\"math\">\\(A\\)</span>，正实数 <span class=\"math\">\\(B\\)</span>，正整数 <span class=\"math\">\\(n\\)</span>。<br><br>    证明：在开区间 <span class=\"math\">\\((0, 1)\\)</span> 内存在严格递增的 <span class=\"math\">\\(n + 1\\)</span> 个实数 <span class=\"math\">\\(\\theta_0, \\theta_1, \\ldots, \\theta_n\\)</span> 使得<br><br>    <span class=\"math\">\\[(A + B)^n = \\sum_{k=0}^{n} \\frac{1}{P&#x27;(\\theta_k)} \\frac{n!}{k! (n - k)!} A^{n - k} B^k\\]</span><br><br>    并且<br><br>    <span class=\"math\">\\[0 &lt; \\theta_0 &lt; \\theta_1 &lt; \\cdots &lt; \\theta_n &lt; 1\\]</span>",
    "answer": "见下方完整参考解答。",
    "steps": [
      {
        "title": "公开资料参考解答",
        "content": "首先，我们将待证明的等式两边同时除以 <span class=\"math\">\\((A+B)^n\\)</span>。由于 <span class=\"math\">\\(A, B\\)</span> 均为正数，<span class=\"math\">\\((A+B)^n \\neq 0\\)</span>。原等式等价于：<br>    <span class=\"math\">\\[1 = \\sum_{k=0}^{n} \\frac{1}{P&#x27;(\\theta_k)} \\frac{n!}{k! (n - k)!} \\frac{A^{n - k} B^k}{(A+B)^n}\\]</span><br>    我们定义一组权重 <span class=\"math\">\\(W_k\\)</span>：<br>    <span class=\"math\">\\[W_k = \\binom{n}{k} \\left(\\frac{A}{A+B}\\right)^{n-k} \\left(\\frac{B}{A+B}\\right)^k, \\quad k = 0, 1, \\ldots, n\\]</span><br>    根据二项式定理，这组权重的和为：<br>    <span class=\"math\">\\[\\sum_{k=0}^{n} W_k = \\sum_{k=0}^{n} \\binom{n}{k} \\left(\\frac{A}{A+B}\\right)^{n-k} \\left(\\frac{B}{A+B}\\right)^k = \\left(\\frac{A}{A+B} + \\frac{B}{A+B}\\right)^n = 1^n = 1\\]</span><br>    由于 <span class=\"math\">\\(A, B &gt; 0\\)</span>，显然每个 <span class=\"math\">\\(W_k &gt; 0\\)</span>。<br><br>    现在，问题转化为证明存在 <span class=\"math\">\\(0 &lt; \\theta_0 &lt; \\theta_1 &lt; \\cdots &lt; \\theta_n &lt; 1\\)</span>，使得：<br>    <span class=\"math\">\\[1 = \\sum_{k=0}^{n} \\frac{1}{P&#x27;(\\theta_k)} W_k\\]</span><br>    这里的关键一步是构造一个辅助点列。我们定义 <span class=\"math\">\\(n+2\\)</span> 个值：<br>    <span class=\"math\">\\[y_0 = 0, \\quad y_j = \\sum_{k=0}^{j-1} W_k \\quad (j = 1, 2, \\ldots, n+1)\\]</span><br>    这样我们得到 <span class=\"math\">\\(y_0 = 0\\)</span>，<span class=\"math\">\\(y_1 = W_0\\)</span>，<span class=\"math\">\\(y_2 = W_0 + W_1\\)</span>，...，<span class=\"math\">\\(y_{n+1} = \\sum_{k=0}^{n} W_k = 1\\)</span>。<br><br>    由于每个 <span class=\"math\">\\(W_k\\)</span> 都为正，我们有严格递增的序列：<br>    <span class=\"math\">\\[0 = y_0 &lt; y_1 &lt; y_2 &lt; \\cdots &lt; y_{n+1} = 1\\]</span><br>    根据题设，<span class=\"math\">\\(P(x)\\)</span> 在 <span class=\"math\">\\([0, 1]\\)</span> 上连续且 <span class=\"math\">\\(P&#x27;(x) &gt; 0\\)</span>，这意味着 <span class=\"math\">\\(P(x)\\)</span> 是从 <span class=\"math\">\\(P(0)=0\\)</span>到 <span class=\"math\">\\(P(1)=1\\)</span> 的严格递增函数。根据连续函数介值定理，对于上述序列中的每一个 <span class=\"math\">\\(y_j \\in [0, 1]\\)</span>，都存在唯一一个 <span class=\"math\">\\(x_j \\in [0, 1]\\)</span> 使得 <span class=\"math\">\\(P(x_j) = y_j\\)</span>。<br><br>    由于 <span class=\"math\">\\(y_j\\)</span> 序列严格递增且 <span class=\"math\">\\(P(x)\\)</span> 函数严格递增，对应的 <span class=\"math\">\\(x_j\\)</span> 序列也必然严格递增：<br>    <span class=\"math\">\\[0 = x_0 &lt; x_1 &lt; x_2 &lt; \\cdots &lt; x_{n+1} = 1\\]</span><br>    现在，我们考虑一个恒等式：<br>    <span class=\"math\">\\[1 = x_{n+1} - x_0 = \\sum_{k=0}^{n} (x_{k+1} - x_k)\\]</span><br>    我们将每一项进行改写：<br>    <span class=\"math\">\\[1 = \\sum_{k=0}^{n} \\frac{x_{k+1} - x_k}{P(x_{k+1}) - P(x_k)} \\cdot (P(x_{k+1}) - P(x_k))\\]</span><br>    根据我们的构造，<span class=\"math\">\\(P(x_{k+1}) - P(x_k) = y_{k+1} - y_k = W_k\\)</span>。代入上式得：<br>    <span class=\"math\">\\[1 = \\sum_{k=0}^{n} \\frac{x_{k+1} - x_k}{P(x_{k+1}) - P(x_k)} \\cdot W_k\\]</span><br>    对于上式中的每一项 <span class=\"math\">\\(\\frac{x_{k+1} - x_k}{P(x_{k+1}) - P(x_k)}\\)</span>，我们可以在区间 <span class=\"math\">\\([x_k, x_{k+1}]\\)</span> 上应用拉格朗日中值定理。因为 <span class=\"math\">\\(P(x)\\)</span> 在 <span class=\"math\">\\((0, 1)\\)</span> 内可导，所以它在每个子区间 <span class=\"math\">\\([x_k, x_{k+1}]\\)</span> 上连续，在 <span class=\"math\">\\((x_k, x_{k+1})\\)</span> 内可导。<br><br>    因此，存在一点 <span class=\"math\">\\(\\theta_k \\in (x_k, x_{k+1})\\)</span> 使得：<br>    <span class=\"math\">\\[P&#x27;(\\theta_k) = \\frac{P(x_{k+1}) - P(x_k)}{x_{k+1} - x_k}\\]</span><br>    取其倒数，我们得到：<br>    <span class=\"math\">\\[\\frac{1}{P&#x27;(\\theta_k)} = \\frac{x_{k+1} - x_k}{P(x_{k+1}) - P(x_k)}\\]</span><br>    将此结果代入求和式中，即得：<br>    <span class=\"math\">\\[1 = \\sum_{k=0}^{n} \\frac{1}{P&#x27;(\\theta_k)} W_k\\]</span><br>    这就证明了原等式。<br><br>    最后，我们验证 <span class=\"math\">\\(\\theta_k\\)</span> 的位置关系。由于 <span class=\"math\">\\(\\theta_k \\in (x_k, x_{k+1})\\)</span> 且 <span class=\"math\">\\(x_0 &lt; x_1 &lt; \\cdots &lt; x_{n+1}\\)</span>，我们有：<br>    <span class=\"math\">\\[0 = x_0 &lt; \\theta_0 &lt; x_1 &lt; \\theta_1 &lt; x_2 &lt; \\cdots &lt; x_n &lt; \\theta_n &lt; x_{n+1} = 1\\]</span><br>    这直接导出了 <span class=\"math\">\\(0 &lt; \\theta_0 &lt; \\theta_1 &lt; \\cdots &lt; \\theta_n &lt; 1\\)</span>。<br><br>    证明完毕。"
      }
    ],
    "analysis": "解析按公开仓库中的 Markdown 解答整理；计算时请先独立作答，再核对关键步骤。",
    "pitfalls": [],
    "needsReview": ""
  },
  {
    "id": "PKU-B1-2024-FIN-Q01",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2024-FIN",
    "paperTitle": "2024 高数B1 期末",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 1 题 · 求函数极限 x 0 2 |x| -2+|x| x …",
    "source": "2024 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2024-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限"
    ],
    "stem": "（10 分）求函数极限<br><br>    <span class=\"math\">\\[\\lim _{x\\to 0}\\frac{2\\cos \\sqrt{|x|}-2+|x|}{x^2}\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-FIN-Q02",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2024-FIN",
    "paperTitle": "2024 高数B1 期末",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 2 题 · 设 R 3 中平面 P 的方程是 2x+y-3z=…",
    "source": "2024 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2024-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "（10 分）设 <span class=\"math\">\\(\\mathbb{R}^3\\)</span> 中平面 <span class=\"math\">\\(P\\)</span> 的方程是 <span class=\"math\">\\(2x+y-3z=0\\)</span>，平面 <span class=\"math\">\\(Q\\)</span> 的方程是 <span class=\"math\">\\(x+2y-z-2=0\\)</span>，直线 <span class=\"math\">\\(L=P\\cap Q\\)</span> 是 <span class=\"math\">\\(P\\)</span> 与 <span class=\"math\">\\(Q\\)</span> 的交线。求与 <span class=\"math\">\\(L\\)</span> 相切的、以远点 <span class=\"math\">\\((0,0,0)\\)</span> 为中心的球面方程。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-FIN-Q03",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2024-FIN",
    "paperTitle": "2024 高数B1 期末",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 6,
    "title": "第 3 题 · 下面二元函数的极限存在吗？如果存在，求出极限值。如…",
    "source": "2024 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2024-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限"
    ],
    "stem": "下面二元函数的极限存在吗？如果存在，求出极限值。如果不存在，写出理由。<br><br>（1）（5 分）<br><br>        <span class=\"math\">\\[\\lim_{(x,y)\\to (0,0)}\\frac{xy}{x^2+(\\tan y)^2}\\]</span><br>（2）（5 分）<br><br>        <span class=\"math\">\\[\\lim _{(x,y)\\to (0,0)}(\\frac{xy}{e^x-1}+\\sin y)\\sin\\frac{1}{x^2+y^2}\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-FIN-Q04",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2024-FIN",
    "paperTitle": "2024 高数B1 期末",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 4 题 · 设二元函数 z=z x,y 是由方程 F x,y,…",
    "source": "2024 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2024-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "隐函数"
    ],
    "stem": "（10 分）设二元函数 <span class=\"math\">\\(z=z(x,y)\\)</span> 是由方程<br><br>    <span class=\"math\">\\[F(x,y,z)=z^3+x^2z-2y^3=0\\]</span><br><br>    所确定的隐函数。求函数 <span class=\"math\">\\(z(x,y)\\)</span> 在点 <span class=\"math\">\\((1,1)\\)</span> 处最大的方向导数。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-FIN-Q05",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2024-FIN",
    "paperTitle": "2024 高数B1 期末",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 15,
    "title": "第 5 题 · 求二元函数 f x,y =x y 在点 1,1 处…",
    "source": "2024 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2024-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "泰勒公式"
    ],
    "stem": "（15 分）求二元函数<br><br>    <span class=\"math\">\\[f(x,y)=x^{\\sqrt{y}}\\]</span><br><br>    在点 <span class=\"math\">\\((1,1)\\)</span> 处的二阶泰勒多项式及带 Peano 余项的泰勒公式。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-FIN-Q06",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2024-FIN",
    "paperTitle": "2024 高数B1 期末",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 3,
    "time": 15,
    "title": "第 6 题 · 设 f: R 2 R 定义为 f x,y =x 2…",
    "source": "2024 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2024-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "综合证明"
    ],
    "stem": "（15 分）设 <span class=\"math\">\\(f:\\mathbb{R}^2 \\to\\mathbb{R}\\)</span> 定义为<br><br>    <span class=\"math\">\\[f(x,y)=x^2+2xy\\sin(x+y)-y^2\\]</span><br><br>    证明：存在 <span class=\"math\">\\(\\mathbb{R}^2\\)</span> 中点 <span class=\"math\">\\((0,0)\\)</span> 的开邻域 <span class=\"math\">\\(D\\)</span> 和 <span class=\"math\">\\(D\\)</span> 上连续可微的可逆变换 <span class=\"math\">\\(x=x(u,v)\\)</span>，<span class=\"math\">\\(y=y(u,v)\\)</span>，<span class=\"math\">\\((u,v)\\in D\\)</span> 使得 <span class=\"math\">\\(x(0,0)=0\\)</span>，<span class=\"math\">\\(y(0,0)=0\\)</span>，并且对于任意 <span class=\"math\">\\((u,v)\\in D\\)</span> 有<br><br>    <span class=\"math\">\\[f(x(u,v),y(u,v))=u^2-v^2\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-FIN-Q07",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2024-FIN",
    "paperTitle": "2024 高数B1 期末",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 2,
    "time": 15,
    "title": "第 7 题 · 求在欧氏空间 R 3 中从原点到曲面 x-y 2-…",
    "source": "2024 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2024-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "（15 分）求在欧氏空间 <span class=\"math\">\\(\\mathbb{R}^3\\)</span> 中从原点到曲面<br><br>    <span class=\"math\">\\[(x-y)^2-z^2=4\\]</span><br><br>    上的点的最短距离。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2024-FIN-Q08",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2024-FIN",
    "paperTitle": "2024 高数B1 期末",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 15,
    "title": "第 8 题 · 设 f x 是 -1,1 上的黎曼可积函数，A 是…",
    "source": "2024 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2024-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限"
    ],
    "stem": "（15 分）设 <span class=\"math\">\\(f(x)\\)</span> 是 <span class=\"math\">\\([-1,1]\\)</span> 上的黎曼可积函数，<span class=\"math\">\\(A\\)</span> 是实数，<span class=\"math\">\\(\\lim_{x \\to 0}f(x)=A\\)</span>。证明序列极限<br><br>    <span class=\"math\">\\[\\lim_{n\\to \\infty}\\int_{-1}^{1}\\frac{nf(x)}{1+n^2x^2}dx=\\pi A\\]</span><br><br>    （注：在本题的条件中没有假设 <span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\([-1,1]\\)</span> 上连续。）",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2025-FIN-Q01",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2025-FIN",
    "paperTitle": "2025 高数B1 期末",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 1 题 · 试求如下极限： 1. x 0 1-x 2-e -x…",
    "source": "2025 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "极限"
    ],
    "stem": "试求如下极限：<br><br>（1）<span class=\"math\">\\[\\lim _{x\\to 0}\\frac{1-x^2-e^{-x^2}}{x^2\\sin^2 x}\\]</span><br>（2）<span class=\"math\">\\[\\lim _{(x,y)\\to (0,0)}\\frac{xy(x+y)}{x^2+y^2}\\]</span>",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2025-FIN-Q02",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2025-FIN",
    "paperTitle": "2025 高数B1 期末",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 2 题 · 设： f x = d 3 d x 3 x 2-1 …",
    "source": "2025 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "综合证明"
    ],
    "stem": "设：<br><br>    <span class=\"math\">\\[f(x) = \\frac{\\mathrm{d}^3}{\\mathrm{d}x^3}(x^2-1)^3\\]</span><br>（1）求 <span class=\"math\">\\(f(x)\\)</span> 的显式表达式<br><br>（2）求 <span class=\"math\">\\(f(x)\\)</span> 的单调区间<br><br>（3）求 <span class=\"math\">\\(f(x)\\)</span> 的极值点<br><br>（4）求 <span class=\"math\">\\(f(x)\\)</span> 的凹凸区间",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2025-FIN-Q03",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2025-FIN",
    "paperTitle": "2025 高数B1 期末",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 3 题 · 已知直线 L 1, L 2 分别为： L 1: x…",
    "source": "2025 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "极限与连续"
    ],
    "stem": "已知直线 <span class=\"math\">\\(L_1, L_2\\)</span> 分别为：<br><br>    <span class=\"math\">\\[L_1: x = \\frac{y}{2} = \\frac{z}{3}, \\quad L_2: x = -y = z-1\\]</span><br><br>    若 <span class=\"math\">\\(L_1 \\subset \\pi\\)</span>，<span class=\"math\">\\(L_2 \\parallel \\pi\\)</span>，求平面 <span class=\"math\">\\(\\pi\\)</span> 的方程。",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2025-FIN-Q04",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2025-FIN",
    "paperTitle": "2025 高数B1 期末",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 4 题 · 设函数 f x,y = cases 1, & x …",
    "source": "2025 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "偏导数"
    ],
    "stem": "设函数<br><br>    <span class=\"math\">\\[f(x,y)=\n    \\begin{cases}\n    1, &amp; x^2+y^2\\leqslant 1\\\\\n    x^2+y^2, &amp; x^2+y^2&gt;1\n    \\end{cases}\n    \\qquad \\alpha\\in(0,\\frac{\\pi}{2})\\]</span><br><br>    证明：在点 <span class=\"math\">\\((\\cos\\alpha,\\sin\\alpha)\\)</span> 处，偏导数 <span class=\"math\">\\(f_x(\\cos\\alpha,\\sin\\alpha)\\)</span> 与 <span class=\"math\">\\(f_y(\\cos\\alpha,\\sin\\alpha)\\)</span> 均不存在。",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2025-FIN-Q05",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2025-FIN",
    "paperTitle": "2025 高数B1 期末",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 5 题 · 隐函数存在条件与偏导数",
    "source": "2025 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "隐函数"
    ],
    "stem": "考虑方程<br><br>    <span class=\"math\">\\[F(x,y,z)=xy+yz+e^{2xz}-4=0\\]</span><br>（1）求一点 <span class=\"math\">\\(M_0(x_0,y_0,z_0)\\)</span>，使得在 <span class=\"math\">\\(M_0\\)</span> 的某邻域内该方程可唯一确定隐函数 <span class=\"math\">\\(z=z(x,y)\\)</span>，并验证隐函数存在定理的条件<br><br>（2）设在某解点邻域内由方程确定 <span class=\"math\">\\(z=z(x,y)\\)</span>，求 <span class=\"math\">\\(\\frac{\\partial z}{\\partial x}\\)</span>、<span class=\"math\">\\(\\frac{\\partial z}{\\partial y}\\)</span>",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2025-FIN-Q06",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2025-FIN",
    "paperTitle": "2025 高数B1 期末",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 6 题 · 设 z=f u x,y ,v x,y ，其中 u …",
    "source": "2025 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "极限与连续"
    ],
    "stem": "设 <span class=\"math\">\\(z=f(u(x,y),v(x,y))\\)</span>，其中 <span class=\"math\">\\(u(x,y)=e^x\\cos y\\)</span>，<span class=\"math\">\\(v(x,y)=e^x\\sin y\\)</span>。求 <span class=\"math\">\\(\\frac{\\partial^2 z}{\\partial y^2}\\)</span>",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2025-FIN-Q07",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2025-FIN",
    "paperTitle": "2025 高数B1 期末",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 7 题 · 设 F x,y =f x 2+y 2 ，写出 F …",
    "source": "2025 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "综合证明"
    ],
    "stem": "设 <span class=\"math\">\\(F(x,y)=f(x^2+y^2)\\)</span>，写出 <span class=\"math\">\\(F(x,y)\\)</span> 在 <span class=\"math\">\\((x_0,y_0)\\)</span> 附近的二阶 Taylor 展开式，并用佩亚诺余项表示",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2025-FIN-Q08",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2025-FIN",
    "paperTitle": "2025 高数B1 期末",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 8 题 · 设 f x,y,z =x 2-xy+y 2+z 2…",
    "source": "2025 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "综合证明"
    ],
    "stem": "设 <span class=\"math\">\\(f(x,y,z)=x^2-xy+y^2+z^2\\)</span>，约束条件为平面 <span class=\"math\">\\(x+y+z=1\\)</span>。求 <span class=\"math\">\\(f\\)</span> 在该平面上的最小值及其取值点，并证明所得结论",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2019-MID-Q01",
    "course": "calculus",
    "chapter": "multiple",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2019-MID",
    "paperTitle": "2019 高数B2 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 13,
    "title": "第 1 题 · 计算重积分 I = 1 + xy + yz + z…",
    "source": "2019 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2019%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2019-期中.pdf",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "重积分"
    ],
    "stem": "(13 分) 计算重积分<br><br>    <span class=\"math\">\\[I = \\iiint_{\\Omega} (1 + xy + yz + zx) \\, \\mathrm{d}x\\mathrm{d}y\\mathrm{d}z,\\]</span><br><br>    其中 <span class=\"math\">\\(\\Omega\\)</span> 为 <span class=\"math\">\\(z^2 = x^2 + y^2 (z \\ge 0)\\)</span> 与 <span class=\"math\">\\(x^2 + y^2 + z^2 = 3\\)</span> 所围区域。",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2019-MID-Q02",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2019-MID",
    "paperTitle": "2019 高数B2 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 13,
    "title": "第 2 题 · 计算曲线积分 I = l 1 + y 2 \\, d…",
    "source": "2019 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2019%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2019-期中.pdf",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "曲线积分"
    ],
    "stem": "(13 分) 计算曲线积分<br><br>    <span class=\"math\">\\[I = \\int_l (1 + y^2) \\, \\mathrm{d}s\\]</span><br><br>    其中 <span class=\"math\">\\(l\\)</span> 为摆线段：<span class=\"math\">\\(x = a(t - \\sin t)\\)</span>，<span class=\"math\">\\(y = a(1 - \\cos t)\\)</span>，<span class=\"math\">\\(0 \\le t \\le 2\\pi\\)</span>。",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2019-MID-Q03",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2019-MID",
    "paperTitle": "2019 高数B2 期中",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 13,
    "title": "第 3 题 · 计算曲面积分 I = S, n xyz \\, d …",
    "source": "2019 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2019%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2019-期中.pdf",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "曲面积分"
    ],
    "stem": "(13 分) 计算曲面积分<br><br>    <span class=\"math\">\\[I = \\iint_{(S, \\hat{n})} xyz \\, \\mathrm{d}x\\mathrm{d}y,\\]</span><br><br>    <span class=\"math\">\\(S\\)</span> 为曲面 <span class=\"math\">\\(\\{ (x, y, z) | x^2 + y^2 + z^2 = 1, x \\ge 0, y \\ge 0 \\}\\)</span>，法向量 <span class=\"math\">\\(\\hat{n}\\)</span> 为其内侧方向。",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2019-MID-Q04",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2019-MID",
    "paperTitle": "2019 高数B2 期中",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 13,
    "title": "第 4 题 · 计算曲面积分 I = S x + y 2 \\, d…",
    "source": "2019 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2019%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2019-期中.pdf",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "曲面积分"
    ],
    "stem": "(13 分) 计算曲面积分<br><br>    <span class=\"math\">\\[I = \\iint_S (x + y)^2 \\, \\mathrm{d}\\sigma_{xy}\\]</span><br><br>    其中 <span class=\"math\">\\(S\\)</span> 代表曲面 <span class=\"math\">\\(z = \\sqrt{x^2 + y^2}\\)</span> 与平面 <span class=\"math\">\\(z = 1\\)</span> 所围区域表面。",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2019-MID-Q05",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2019-MID",
    "paperTitle": "2019 高数B2 期中",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 3,
    "time": 13,
    "title": "第 5 题 · 计算曲面积分 I = S, n y 5 - z 5…",
    "source": "2019 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2019%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2019-期中.pdf",
    "page": 0,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "曲面积分"
    ],
    "stem": "(13 分) 计算曲面积分<br><br>    <span class=\"math\">\\[I = \\iint_{(S, \\hat{n})} (y^5 - z^5) \\, \\mathrm{d}y\\mathrm{d}z + (z^5 - x^5) \\, \\mathrm{d}z\\mathrm{d}x + (x^5 - y^5) \\, \\mathrm{d}x\\mathrm{d}y\\]</span><br><br>    <span class=\"math\">\\(S\\)</span> 为半球面 <span class=\"math\">\\(\\{ (x, y, z) | x^2 + y^2 + z^2 = 1, z \\ge 0 \\}\\)</span>，法向量 <span class=\"math\">\\(\\hat{n}\\)</span> 为其内侧方向，并证明你的结论。",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2019-MID-Q06",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2019-MID",
    "paperTitle": "2019 高数B2 期中",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 2,
    "time": 13,
    "title": "第 6 题 · 设 0,1 , l 是 xy 平面上的一条 C 1…",
    "source": "2019 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2019%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2019-期中.pdf",
    "page": 2,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "曲线积分"
    ],
    "stem": "(13 分) 设 <span class=\"math\">\\(([0,1], l)\\)</span> 是 <span class=\"math\">\\(xy\\)</span> 平面上的一条 <span class=\"math\">\\(C^1\\)</span> 简单闭曲线，不经过 <span class=\"math\">\\(xy\\)</span> 平面上的某一给定的点 <span class=\"math\">\\(P\\)</span>。令 <span class=\"math\">\\(\\hat{n}\\)</span> 为此曲线的满足条件 <span class=\"math\">\\(\\hat{n} \\times \\hat{t} = \\hat{k}\\)</span> 的单位法向量场，这里 <span class=\"math\">\\(\\hat{t}\\)</span> 表示此曲线的切向量场。考虑曲线积分：<br><br>    <span class=\"math\">\\[I = \\oint_l \\frac{\\cos \\alpha}{|PM|} \\, \\mathrm{d}s\\]</span><br><br>    其中，<span class=\"math\">\\(|PM|\\)</span> 表示从 <span class=\"math\">\\(P\\)</span> 点到曲线 <span class=\"math\">\\(([0,1], l)\\)</span> 上一点 <span class=\"math\">\\(M\\)</span> 的距离，而 <span class=\"math\">\\(\\alpha\\)</span> 表示向量 <span class=\"math\">\\(\\vec{PM}\\)</span> 和 <span class=\"math\">\\(\\hat{n}\\)</span> 的夹角。<br><br>（1）求曲线 <span class=\"math\">\\(([0,1], l)\\)</span> 上一个向量场 <span class=\"math\">\\(\\vec{f}\\)</span>，使得<br>        <span class=\"math\">\\[I = \\oint_l \\vec{f} \\cdot \\mathrm{d}\\vec{s}\\]</span><br>（2）设 <span class=\"math\">\\(P = (1, 0)\\)</span>，而 <span class=\"math\">\\(l(t) = (2 \\cos 2\\pi t, \\sin 2\\pi t) (t \\in [0, 1])\\)</span>，求 <span class=\"math\">\\(I\\)</span> 的值。",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2019-MID-Q07",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2019-MID",
    "paperTitle": "2019 高数B2 期中",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 7 题 · 设 D = 0, 1 0, 1 ，对 C 0, 1…",
    "source": "2019 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2019%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2019-期中.pdf",
    "page": 2,
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "综合证明"
    ],
    "stem": "(10 分) 设 <span class=\"math\">\\(D = [0, 1] \\times [0, 1]\\)</span>，对 <span class=\"math\">\\(C[0, 1]\\)</span> 中任一函数定义：<br><br>    <span class=\"math\">\\[I(f) = \\iint_D 2^{f(x) - f(y)} \\, \\mathrm{d}x\\mathrm{d}y\\]</span><br><br>    请证明 <span class=\"math\">\\(\\exists g \\text{ s.t. } I(g) \\le I(f), \\forall f \\in C[0, 1]\\)</span>，并求出一个函数 <span class=\"math\">\\(g\\)</span>。",
    "answer": "",
    "steps": [],
    "analysis": "本题暂未有可逐题对应的文字解答，可打开原卷核对。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2023-MID-Q01",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2023-MID",
    "paperTitle": "2023 高数B2 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 1 题 · 求方程 x y-x 3 y 3 d x+ 1+x …",
    "source": "2023 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "求方程 <span class=\"math\">\\(\\left(x y-x^3 y^3\\right) \\mathrm{d} x+\\left(1+x^2\\right) \\mathrm{d} y=0\\)</span> 满足条件 <span class=\"math\">\\(y(0)=1\\)</span> 的解.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2023-MID-Q02",
    "course": "calculus",
    "chapter": "derivative",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2023-MID",
    "paperTitle": "2023 高数B2 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 2 题 · 求方程 x 2 y -3 x y +4 y=0 x…",
    "source": "2023 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "导数计算"
    ],
    "stem": "求方程 <span class=\"math\">\\(x^2 y^{\\prime \\prime}-3 x y^{\\prime}+4 y=0 \\quad(x&gt;0)\\)</span> 的满足条件 <span class=\"math\">\\(y(1)=1,\\ y^{\\prime}(1)=1\\)</span> 的解, 其中 <span class=\"math\">\\(y^{\\prime}=\\frac{\\mathrm{d} y}{\\mathrm{~d} x}, y^{\\prime \\prime}=\\frac{\\mathrm{d}^2 y}{\\mathrm{~d} x^2}\\)</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2023-MID-Q03",
    "course": "calculus",
    "chapter": "derivative",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2023-MID",
    "paperTitle": "2023 高数B2 期中",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 3 题 · 求方程 y +y -2 y=x+e x+ x 的满…",
    "source": "2023 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "导数计算"
    ],
    "stem": "求方程 <span class=\"math\">\\(y^{\\prime \\prime}+y^{\\prime}-2 y=x+e^x+\\sin x\\)</span> 的满足条件 <span class=\"math\">\\(y(0)=-\\frac{7}{20},\\ y^{\\prime}(0)=\\frac{38}{15}\\)</span> 的解, 其中 <span class=\"math\">\\(y^{\\prime}=\\frac{\\mathrm{d} y}{\\mathrm{~d} x}, y^{\\prime \\prime}=\\frac{\\mathrm{d}^2 y}{\\mathrm{~d} x^2}\\)</span>.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2023-MID-Q04",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2023-MID",
    "paperTitle": "2023 高数B2 期中",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 4 题 · 设 I R = x 2+y 2=R 2 x ~d …",
    "source": "2023 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "综合证明"
    ],
    "stem": "设 <span class=\"math\">\\(I(R)=\\oint_{x^2+y^2=R^2} \\frac{x \\mathrm{~d} y-y \\mathrm{~d} x}{\\left(x^2+x y+y^2\\right)^2}\\)</span>，证明 <span class=\"math\">\\(\\lim _{R \\rightarrow+\\infty} I(R)=0\\)</span>. 其中积分方向为逆时针方向.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2023-MID-Q05",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2023-MID",
    "paperTitle": "2023 高数B2 期中",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 5 题 · 设 L 为空间曲线 \\ array l x 2+y…",
    "source": "2023 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "积分计算"
    ],
    "stem": "设 <span class=\"math\">\\(L\\)</span> 为空间曲线 <span class=\"math\">\\(\\left\\{\\begin{array}{l}x^2+y^2=1 \\\\ x+z=1\\end{array}\\right.\\)</span>, 其正向为自 <span class=\"math\">\\(z\\)</span> 轴正向看下来的逆时针方向. 计算积分 <span class=\"math\">\\(I=\\int_L\\left(y-z+\\sin ^2 x\\right) \\mathrm{d} x+\\left(z-x+\\sin ^2 y\\right) \\mathrm{d} y+\\left(x-y+\\sin ^2 z\\right) \\mathrm{d} z\\)</span>.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2023-MID-Q06",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2023-MID",
    "paperTitle": "2023 高数B2 期中",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 6 题 · 计算积分 I= D x+y+x y 2 ~d , …",
    "source": "2023 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "计算积分 <span class=\"math\">\\(I=\\iint_D(x+y+x y)^2 \\mathrm{~d} \\sigma\\)</span>, 其中 <span class=\"math\">\\(D=\\left\\{(x, y) \\in \\mathbb{R}^2 \\mid x^2+y^2 \\leqslant 1\\right\\}\\)</span>.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2023-MID-Q07",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2023-MID",
    "paperTitle": "2023 高数B2 期中",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 7 题 · 计算积分 I= D 3 x 2 y y +2 e …",
    "source": "2023 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "计算积分 <span class=\"math\">\\(I=\\iint_D\\left(\\frac{3 x^2 \\sin y}{y}+2 e^{x^2}\\right) \\mathrm{d} \\sigma\\)</span>, 其中 <span class=\"math\">\\(D\\)</span> 由 <span class=\"math\">\\(y=x, y=x^3\\)</span> 围成.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2023-MID-Q08",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2023-MID",
    "paperTitle": "2023 高数B2 期中",
    "questionNumber": 8,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 8 题 · 计算积分 I= x+y+z 2 1+x 2+y 2…",
    "source": "2023 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "计算积分 <span class=\"math\">\\(I=\\iiint_{\\Omega} \\frac{(x+y+z)^2 \\sqrt{1+x^2+y^2}}{\\left(x^2+y^2+z^2\\right)\\left(1+x^2+y^2+z^2\\right)} \\mathrm{dv}\\)</span>, 其中 <span class=\"math\">\\(\\mathrm{dv}\\)</span> 即 <span class=\"math\">\\(\\mathrm{d} x \\mathrm{~d} y \\mathrm{~d} z, \\Omega\\)</span> 是由曲面 <span class=\"math\">\\(z=\\sqrt{1+x^2+y^2}, z=\\sqrt{3\\left(1+x^2+y^2\\right)}, x^2+y^2=1\\)</span> 所围成的区域.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2023-MID-Q09",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2023-MID",
    "paperTitle": "2023 高数B2 期中",
    "questionNumber": 9,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 9 题 · 计算积分 I= y 2+y+4 x 2 4 x 2…",
    "source": "2023 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "计算积分 <span class=\"math\">\\(I=\\oint_{\\Gamma}\\left(\\frac{y^2+y+4 x^2}{4 x^2+y^2}+\\sin x^2\\right) \\mathrm{d} x+\\left(\\frac{4 x^2-x+y^2}{4 x^2+y^2}+\\sin y^2\\right) \\mathrm{d} y\\)</span>, 其中 <span class=\"math\">\\(\\Gamma\\)</span> 是 <span class=\"math\">\\(x^2+y^2=9(y \\geqslant 0), \\frac{x^2}{9}+\\frac{y^2}{16}=1(y \\leqslant 0)\\)</span> 所组成的闭曲线的逆时针方向.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2023-MID-Q10",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2023-MID",
    "paperTitle": "2023 高数B2 期中",
    "questionNumber": 10,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 10 题 · 设曲面 S 是柱体 = \\ x, y, z x 2…",
    "source": "2023 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "设曲面 <span class=\"math\">\\(S\\)</span> 是柱体 <span class=\"math\">\\(\\Omega=\\left\\{(x, y, z) \\mid x^2+y^2 \\leqslant 1,0 \\leqslant z \\leqslant 1\\right\\}\\)</span> 的表面的外侧（同时包含上表面、下表面、侧面）. 计算下列积分：<br><br>（1）<span class=\"math\">\\(I_1=\\iint_S(y-z)|x| \\mathrm{d} y \\mathrm{~d} z+(z-x)|y| \\mathrm{d} z \\mathrm{~d} x+(x-y) z \\mathrm{~d} x \\mathrm{~d} y\\)</span><br>（2）<span class=\"math\">\\(I_2=\\iint_S (y-z) x^2 \\mathrm{~d} y \\mathrm{~d} z+(z-x) y^2 \\mathrm{~d} z \\mathrm{~d} x+(x-y) z^2 \\mathrm{~d} x \\mathrm{~d} y\\)</span><br>（3）<span class=\"math\">\\(I_3=\\iint_S(y-z) x^3 \\mathrm{~d} y \\mathrm{~d} z+(z-x) y^3 \\mathrm{~d} z \\mathrm{~d} x+(x-y) z^3 \\mathrm{~d} x \\mathrm{~d} y\\)</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-MID-Q01",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2024-MID",
    "paperTitle": "2024 高数B2 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 1 题 · 设 L 是 \\ x,y R 2 | x 2+y 2…",
    "source": "2024 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中-个人解答-by-不太开心的咖啵猫.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "曲线积分"
    ],
    "stem": "(10 分) 设 <span class=\"math\">\\(L\\)</span> 是 <span class=\"math\">\\(\\{(x,y)\\in\\mathbb{R}^2 | x^2+y^2=1, y\\geq0\\}\\)</span>。求第一型曲线积分<br><br>    <span class=\"math\">\\[\\int_L (3+x)ds\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-MID-Q02",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2024-MID",
    "paperTitle": "2024 高数B2 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 2 题 · 设 E 是 \\ x, y R 2 | x 2 + …",
    "source": "2024 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中-个人解答-by-不太开心的咖啵猫.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "曲线积分"
    ],
    "stem": "(10 分) 设 <span class=\"math\">\\(E\\)</span> 是<br><br>    <span class=\"math\">\\[\\{(x, y)\\in\\mathbb{R}^{2} | x^{2} + \\frac{y^{2}}{4} = 1\\}\\]</span><br><br>    取逆时针方向。求第二型曲线积分<br><br>    <span class=\"math\">\\[\\int_E \\frac{-y dx + x dy}{x^2 + y^2}\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-MID-Q03",
    "course": "calculus",
    "chapter": "multiple",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2024-MID",
    "paperTitle": "2024 高数B2 期中",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 3 题 · 设 D 是由直线 y=0, y=2, y=x, y…",
    "source": "2024 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中-个人解答-by-不太开心的咖啵猫.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "重积分"
    ],
    "stem": "(10 分) 设 <span class=\"math\">\\(D\\)</span> 是由直线 <span class=\"math\">\\(y=0, y=2, y=x, y=x+2\\)</span> 所围成的 <span class=\"math\">\\(\\mathbb{R}^2\\)</span> 中有界闭区域。求二重积分<br><br>    <span class=\"math\">\\[\\iint_{D} \\left(\\frac{1}{2} x - y\\right) dxdy\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-MID-Q04",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2024-MID",
    "paperTitle": "2024 高数B2 期中",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 4 题 · 设 R 3 中曲面 M = \\ x,y,z R 3…",
    "source": "2024 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中-个人解答-by-不太开心的咖啵猫.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "曲面积分"
    ],
    "stem": "(10 分) 设 <span class=\"math\">\\(\\mathbb{R}^3\\)</span> 中曲面<br><br>    <span class=\"math\">\\[M = \\{(x,y,z)\\in\\mathbb{R}^3 | x^2+z^2=1, x^2+y^2\\leq1, x\\geq0, y\\geq0, z\\geq0\\}\\]</span><br><br>    求第一型曲面积分<br><br>    <span class=\"math\">\\[\\iint_M x dS\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-MID-Q05",
    "course": "calculus",
    "chapter": "ode",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2024-MID",
    "paperTitle": "2024 高数B2 期中",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 5 题 · 求出一阶常微分方程初值问题 y'=x+y 2, y…",
    "source": "2024 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中-个人解答-by-不太开心的咖啵猫.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "微分方程"
    ],
    "stem": "(10 分) 求出一阶常微分方程初值问题 <span class=\"math\">\\(y&#x27;=x+y^2, y(0)=0\\)</span> 的皮卡序列的前两项 <span class=\"math\">\\(y_1, y_2\\)</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-MID-Q06",
    "course": "calculus",
    "chapter": "ode",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2024-MID",
    "paperTitle": "2024 高数B2 期中",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 6 题 · 求出二阶常微分方程 y''-2y'+y'=e x …",
    "source": "2024 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中-个人解答-by-不太开心的咖啵猫.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "微分方程"
    ],
    "stem": "(10 分) 求出二阶常微分方程 <span class=\"math\">\\(y&#x27;&#x27;-2y&#x27;+y&#x27;=e^x\\)</span> 的通解",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-MID-Q07",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2024-MID",
    "paperTitle": "2024 高数B2 期中",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 7 题 · 设 R 3 中有界闭区域 V=\\ x,y,z R …",
    "source": "2024 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中-个人解答-by-不太开心的咖啵猫.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "曲面积分"
    ],
    "stem": "(10 分) 设 <span class=\"math\">\\(\\mathbb{R}^{3}\\)</span> 中有界闭区域<br><br>    <span class=\"math\">\\[V=\\{(x,y,z)\\in\\mathbb{R}^3 | x^2+2y^2\\leq z\\leq 3-2x^2-y^2\\}\\]</span><br><br>    <span class=\"math\">\\(S^{-}\\)</span> 是 <span class=\"math\">\\(V\\)</span> 的边界曲面的内侧。求第二型曲面积分<br><br>    <span class=\"math\">\\[\\iint_{S^-} (x^2+y\\sin z)dydz - (2y+z\\cos x)dzdx + (-2xz+x\\sin y)dxdy\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-MID-Q08",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2024-MID",
    "paperTitle": "2024 高数B2 期中",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 15,
    "title": "第 8 题 · 设 r 是正实数，f: -r,r R 连续，f 0…",
    "source": "2024 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中-个人解答-by-不太开心的咖啵猫.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "综合证明"
    ],
    "stem": "(15 分) 设 <span class=\"math\">\\(r\\)</span> 是正实数，<span class=\"math\">\\(f:(-r,r)\\to\\mathbb{R}\\)</span> 连续，<span class=\"math\">\\(f(0)=0, f\\)</span> 在 0 点可导，对于每个 <span class=\"math\">\\(t&gt;0\\)</span>，定义<br><br>    <span class=\"math\">\\[V(t) = \\{(x, y, z)\\in\\mathbb{R}^{3} | x^{2} + 16 y^{2} + \\frac{z^{2}}{25} \\leq t^{2}\\}\\]</span><br><br>    证明<br><br>    <span class=\"math\">\\[\\lim_{t\\to0} \\frac{1}{t^{5}} \\iint_{V(t)} f\\left( x^{2} + 16 y^{2} + \\frac{z^{2}}{25} \\right) dxdydz = \\pi f&#x27;(0)\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-MID-Q09",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2024-MID",
    "paperTitle": "2024 高数B2 期中",
    "questionNumber": 9,
    "type": "解答题",
    "difficulty": 2,
    "time": 15,
    "title": "第 9 题 · 求出所有的可导函数 f: R R 满足 f' x …",
    "source": "2024 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中-个人解答-by-不太开心的咖啵猫.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(15 分) 求出所有的可导函数 <span class=\"math\">\\(f:\\mathbb{R}\\to\\mathbb{R}\\)</span> 满足<br><br>    <span class=\"math\">\\[f&#x27;(x) = x f(x) + x \\int_{0}^{1} t f(t) dt\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-MID-Q01",
    "course": "calculus",
    "chapter": "multiple",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2025-MID",
    "paperTitle": "2025 高数B2 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 12,
    "title": "第 1 题 · 计算二重积分 D |x|+y 2 d x d y …",
    "source": "2025 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "重积分"
    ],
    "stem": "(12 分) 计算二重积分<br><br>    <span class=\"math\">\\[\\iint_D (|x|+y)^2 \\mathrm{d}x\\mathrm{d}y\\]</span><br><br>    其中 <span class=\"math\">\\(D\\)</span> 是闭圆域 <span class=\"math\">\\(x^2+y^2 \\leq a^2 (a&gt;0)\\)</span>。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-MID-Q02",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2025-MID",
    "paperTitle": "2025 高数B2 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 12,
    "title": "第 2 题 · 求由三个圆柱面 x 2+y 2=R 2, y 2+…",
    "source": "2025 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(12 分) 求由三个圆柱面 <span class=\"math\">\\(x^2+y^2=R^2, y^2+z^2=R^2, z^2+x^2=R^2\\)</span> 所围立体的表面积 (<span class=\"math\">\\(R&gt;0\\)</span>)。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-MID-Q03",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2025-MID",
    "paperTitle": "2025 高数B2 期中",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 12,
    "title": "第 3 题 · 计算第一型曲线积分 C x+y+1 d s 其中 …",
    "source": "2025 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "曲线积分"
    ],
    "stem": "(12 分) 计算第一型曲线积分<br><br>    <span class=\"math\">\\[\\int_C (x+y+1)\\mathrm{d}s\\]</span><br><br>    其中 <span class=\"math\">\\(C\\)</span> 是以 <span class=\"math\">\\(O(0,0), A(1,0), B(0,1)\\)</span> 为顶点的三角形的边界。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-MID-Q04",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2025-MID",
    "paperTitle": "2025 高数B2 期中",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 14,
    "title": "第 4 题 · 计算第二型曲线积分 I = C y d x + z…",
    "source": "2025 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "曲线积分"
    ],
    "stem": "(14 分) 计算第二型曲线积分 <span class=\"math\">\\(I = \\oint_C{y \\mathrm{d}x + z \\mathrm{d}y + x \\mathrm{d}z}\\)</span>, 其中 <span class=\"math\">\\(C\\)</span> 为圆周: <span class=\"math\">\\(x^2 + y^2 + z^2 = a^2 (a &gt; 0), x + y + z = 0\\)</span>, 从 <span class=\"math\">\\(x\\)</span> 轴正向看去, <span class=\"math\">\\(C^+\\)</span> 为逆时针方向.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-MID-Q05",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2025-MID",
    "paperTitle": "2025 高数B2 期中",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 14,
    "title": "第 5 题 · 求第二型曲面积分 I = S + x 2 + x …",
    "source": "2025 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "曲面积分"
    ],
    "stem": "(14 分) 求第二型曲面积分<br>   <span class=\"math\">\\[I = \\iint_{S^+}{(x^2 + x) \\mathrm{d}y \\mathrm{d}z + (y^2 + y) \\mathrm{d}z \\mathrm{d}x + (z^2 + z) \\mathrm{d}x \\mathrm{d}y},\\]</span><br><br>    <span class=\"math\">\\(S^+\\)</span> 为球面 <span class=\"math\">\\(x^2+y^2+z^2 = R^2 (R&gt;0)\\)</span> 的外侧。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-MID-Q06",
    "course": "calculus",
    "chapter": "derivative",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2025-MID",
    "paperTitle": "2025 高数B2 期中",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 2,
    "time": 15,
    "title": "第 6 题 · 求解方程 xy' - y = x+y x+y x",
    "source": "2025 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "导数计算"
    ],
    "stem": "(15 分) 求解方程<br><br>    <span class=\"math\">\\[xy&#x27; - y = (x+y)\\ln\\frac{x+y}{x}\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-MID-Q07",
    "course": "calculus",
    "chapter": "ode",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2025-MID",
    "paperTitle": "2025 高数B2 期中",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 2,
    "time": 15,
    "title": "第 7 题 · 求微分方程 y''+3y'+2y = 1 2+e …",
    "source": "2025 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "微分方程"
    ],
    "stem": "(15 分) 求微分方程<br><br>    <span class=\"math\">\\[y&#x27;&#x27;+3y&#x27;+2y = \\frac{1}{2+e^x}\\]</span><br><br>    的通解。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-MID-Q08",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2025-MID",
    "paperTitle": "2025 高数B2 期中",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 6,
    "title": "第 8 题 · 设 P x,y , Q x,y 在全平面 R 2 …",
    "source": "2025 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "偏导数"
    ],
    "stem": "(6 分) 设 <span class=\"math\">\\(P(x,y), Q(x,y)\\)</span> 在全平面 <span class=\"math\">\\(\\mathbb{R}^2\\)</span> 上有一阶连续偏导数，且对以任意点 <span class=\"math\">\\((x_0, y_0)\\)</span> 为中心，以任意 <span class=\"math\">\\(R&gt;0\\)</span> 为半径的上半圆 <span class=\"math\">\\(L: y = y_0 + \\sqrt{R^2 - (x-x_0)^2}\\)</span> 恒有<br>    <span class=\"math\">\\[\\int_L P(x,y)\\mathrm{d}x + Q(x,y)\\mathrm{d}y = 0\\]</span><br>    （对曲线的两个方向都成立）。证明：<span class=\"math\">\\(P(x,y) \\equiv 0, \\frac{\\partial Q(x,y)}{\\partial x} \\equiv 0\\)</span>，对任意 <span class=\"math\">\\((x,y) \\in \\mathbb{R}^2\\)</span>。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-FIN-Q01",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2024-FIN",
    "paperTitle": "2024 高数B2 期末",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 1 题 · 求幂级数 n=1 x n 3 10 n 的收敛域",
    "source": "2024 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "幂级数"
    ],
    "stem": "(10 分) 求幂级数<br><br>    <span class=\"math\">\\[\\sum_{n=1}^{\\infty} \\frac{x^{n^3}}{10^n}\\]</span><br><br>    的收敛域",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-FIN-Q02",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2024-FIN",
    "paperTitle": "2024 高数B2 期末",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 2 题 · 在 -1, 1 上展开函数 arctan x + …",
    "source": "2024 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "幂级数"
    ],
    "stem": "(10 分) 在 <span class=\"math\">\\((-1, 1)\\)</span> 上展开函数<br><br>    <span class=\"math\">\\[\\operatorname{arctan} x + \\frac{1}{2} \\ln \\frac{1+x}{1-x}\\]</span><br><br>    为幂级数",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-FIN-Q03",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2024-FIN",
    "paperTitle": "2024 高数B2 期末",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 3 题 · 求瑕积分 0 1 x 5 1-x \\, dx 的值…",
    "source": "2024 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(10 分) 求瑕积分<br><br>    <span class=\"math\">\\[\\int_0^1 \\sqrt{\\frac{x^5}{1-x}} \\, dx\\]</span><br><br>    的值。（本题可用 <span class=\"math\">\\(B\\)</span> 函数和 <span class=\"math\">\\(\\Gamma\\)</span> 函数。）",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-FIN-Q04",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2024-FIN",
    "paperTitle": "2024 高数B2 期末",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 4 题 · 判别级数 n=1 2n n + 1 n 1 + 1…",
    "source": "2024 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "敛散性"
    ],
    "stem": "(10 分) 判别级数<br><br>    <span class=\"math\">\\[\\sum_{n=1}^{\\infty} \\frac{\\sin(2n)}{n + \\frac{1}{n}} \\left(1 + \\frac{1}{n} \\right)^n\\]</span><br><br>    的敛散性。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-FIN-Q05",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2024-FIN",
    "paperTitle": "2024 高数B2 期末",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 10,
    "title": "第 5 题 · 设 E 为实数。 1. 5 分 求出所有的实数 E…",
    "source": "2024 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末.pdf",
    "page": 1,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(10 分) 设 <span class=\"math\">\\(E\\)</span> 为实数。<br><br>（1）(5 分) 求出所有的实数 <span class=\"math\">\\(E\\)</span> 使得<br><br>        <span class=\"math\">\\[\\int_0^{+\\infty} \\sum_{n=0}^{\\infty} \\left( \\frac{(E x)^n}{n!} e^{-x} \\right) \\, dx\\]</span><br><br>        收敛。<br><br>（2）(5 分) 求出所有的实数 <span class=\"math\">\\(E\\)</span> 使得<br><br>        <span class=\"math\">\\[\\sum_{n=0}^{\\infty} \\int_0^{+\\infty} \\left( \\frac{(E x)^n}{n!} e^{-x} \\right) \\, dx\\]</span><br><br>        收敛。（本小题可用 <span class=\"math\">\\(\\Gamma\\)</span> 函数。）",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-FIN-Q06",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2024-FIN",
    "paperTitle": "2024 高数B2 期末",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 6 题 · 对于每个 x 0,1 ，n=1,2, ，定义 f …",
    "source": "2024 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "一致收敛"
    ],
    "stem": "(10 分) 对于每个 <span class=\"math\">\\(x \\in [0,1]\\)</span>，<span class=\"math\">\\(n=1,2,\\cdots\\)</span>，定义<br><br>    <span class=\"math\">\\[f_1(x) = \\int_0^x \\sqrt{1+t^4} \\, dt, \\quad f_{n+1}(x) = \\int_0^x f_n(t) \\, dt\\]</span><br><br>    证明<br><br>    <span class=\"math\">\\[\\sum_{n=1}^{\\infty} f_n(x)\\]</span><br><br>    在 <span class=\"math\">\\([0,1]\\)</span> 上一致收敛。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-FIN-Q07",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2024-FIN",
    "paperTitle": "2024 高数B2 期末",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 3,
    "time": 15,
    "title": "第 7 题 · 设 b 是实数。 1. 5 分 证明含参变量 b …",
    "source": "2024 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "一致收敛"
    ],
    "stem": "(15 分) 设 <span class=\"math\">\\(b\\)</span> 是实数。<br><br>（1）(5 分) 证明含参变量 <span class=\"math\">\\(b\\)</span> 的无穷积分<br><br>        <span class=\"math\">\\[\\int_0^{+\\infty} e^{-x^2} x \\cos(2bx) \\, dx\\]</span><br><br>        在 <span class=\"math\">\\((-\\infty, +\\infty)\\)</span>上一致收敛。<br><br>（2）(10 分) 证明<br><br>        <span class=\"math\">\\[\\int_0^{+\\infty} e^{-x^2} \\sin(2bx) \\, dx = e^{-b^2} \\int_0^b e^{t^2} \\, dt\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-FIN-Q08",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2024-FIN",
    "paperTitle": "2024 高数B2 期末",
    "questionNumber": 8,
    "type": "解答题",
    "difficulty": 2,
    "time": 15,
    "title": "第 8 题 · 1. 10 分 设 f: R R 是周期为 2 的…",
    "source": "2024 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "傅里叶级数"
    ],
    "stem": "(15 分)<br><br>（1）(10 分) 设 <span class=\"math\">\\(f: \\mathbb{R} \\to \\mathbb{R}\\)</span> 是周期为 <span class=\"math\">\\(2\\pi\\)</span> 的函数，<span class=\"math\">\\(f(x)\\)</span> 在 <span class=\"math\">\\((-\\pi, \\pi]\\)</span> 上等于 <span class=\"math\">\\(e^x\\)</span>。<br><br>        求出 <span class=\"math\">\\(f(x)\\)</span> 的傅里叶级数，并且求出 <span class=\"math\">\\(f(x)\\)</span> 的傅里叶级数在 <span class=\"math\">\\(x = \\pi\\)</span> 处的和。<br><br>（2）(5 分) 求出级数<br><br>        <span class=\"math\">\\[\\sum_{n=1}^{\\infty} \\frac{1}{1+n^2}\\]</span><br><br>        的和。",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2024-FIN-Q09",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2024-FIN",
    "paperTitle": "2024 高数B2 期末",
    "questionNumber": 9,
    "type": "证明题",
    "difficulty": 3,
    "time": 10,
    "title": "第 9 题 · 设级数 n=0 a n 收敛，每项 a n 0，T…",
    "source": "2024 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "(10 分) 设级数 <span class=\"math\">\\(\\sum_{n=0}^{\\infty} a_n\\)</span> 收敛，每项 <span class=\"math\">\\(a_n &gt; 0\\)</span>，<span class=\"math\">\\(T\\)</span> 是序列 <span class=\"math\">\\(\\{a_n\\}\\)</span> 中最大项。对于每个实数 <span class=\"math\">\\(x &gt; 0\\)</span>，定义 <span class=\"math\">\\(L(x)\\)</span> 是序列 <span class=\"math\">\\(\\{a_n\\}\\)</span> 中大于 <span class=\"math\">\\(x\\)</span> 的项的个数。<br><br>（1）(2 分) 证明 0 是 <span class=\"math\">\\(L(x)\\)</span> 的暇点。<br><br>（2）(8 分) 证明：瑕积分 <span class=\"math\">\\(\\int_0^T L(x)dx\\)</span> 收敛，并且<br><br>        <span class=\"math\">\\[\\int_0^T L(x)dx = \\sum_{n=0}^{\\infty} a_n\\]</span>",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-FIN-Q01",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2025-FIN",
    "paperTitle": "2025 高数B2 期末",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 2,
    "time": 14,
    "title": "第 1 题 · 讨论下列级数的敛散性: 1 n=1 2 n n-1…",
    "source": "2025 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "敛散性"
    ],
    "stem": "(14分) 讨论下列级数的敛散性:<br><br>    (1) <span class=\"math\">\\(\\sum_{n=1}^\\infty{2^n \\left(\\frac{n-1}{n}\\right)^{n^2}}\\)</span>; <br><br>    (2) <span class=\"math\">\\(\\sum_{n=2}^\\infty{\\frac{1}{n \\sqrt{\\ln{n}}}}\\)</span>.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-FIN-Q02",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2025-FIN",
    "paperTitle": "2025 高数B2 期末",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 2,
    "time": 14,
    "title": "第 2 题 · 判断下列级数是否收敛? 如果级数收敛, 是条件收敛…",
    "source": "2025 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "(14分) 判断下列级数是否收敛? 如果级数收敛, 是条件收敛还是绝对收敛?<br><br>   (1) <span class=\"math\">\\(\\sum_{n=2}^\\infty{\\frac{(-1)^n}{\\sqrt{n} + (-1)^n}}\\)</span>;<br><br>   (2) <span class=\"math\">\\(\\sum_{n=1}^\\infty{\\frac{(-1)^{n-1}}{n^{1 + \\frac{1}{n}}}}\\)</span>.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-FIN-Q03",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2025-FIN",
    "paperTitle": "2025 高数B2 期末",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 2,
    "time": 16,
    "title": "第 3 题 · 求 n=1 -1 n-1 2n-1 2n+1 x …",
    "source": "2025 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "(16分) 求 <span class=\"math\">\\(\\sum_{n=1}^\\infty{\\frac{(-1)^{n-1}}{(2n-1)(2n+1)} x^{2n+1}}\\)</span> 的收敛半径、收敛区间、收敛域及和函数.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-FIN-Q04",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2025-FIN",
    "paperTitle": "2025 高数B2 期末",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 2,
    "time": 12,
    "title": "第 4 题 · 求积分 I a = 0 2 a 2 2 x + 2…",
    "source": "2025 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "积分计算"
    ],
    "stem": "(12分) 求积分 <span class=\"math\">\\(I(a) = \\int_0^{\\frac{\\pi}{2}}{\\ln(a^2 \\sin^2{x} + \\cos^2{x}) \\mathrm{d}x}\\)</span>, <span class=\"math\">\\(a \\ne 0\\)</span>.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-FIN-Q05",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2025-FIN",
    "paperTitle": "2025 高数B2 期末",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 2,
    "time": 12,
    "title": "第 5 题 · 判断广义积分 0 + d x 1 + x 2 2 …",
    "source": "2025 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "敛散性"
    ],
    "stem": "(12分) 判断广义积分 <span class=\"math\">\\(\\int_0^{+\\infty}{\\frac{\\mathrm{d}x}{(1 + x^2)(\\sin^2{x})^\\alpha}}\\)</span> (<span class=\"math\">\\(0 &lt; \\alpha &lt; \\frac{1}{2}\\)</span>) 的敛散性.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-FIN-Q06",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2025-FIN",
    "paperTitle": "2025 高数B2 期末",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 2,
    "time": 12,
    "title": "第 6 题 · 讨论积分 1 + t e -tx x x d x …",
    "source": "2025 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "一致收敛"
    ],
    "stem": "(12分) 讨论积分 <span class=\"math\">\\(\\int_1^{+\\infty}{t \\mathrm{e}^{-tx} \\frac{\\cos{x}}{x} \\mathrm{d}x}\\)</span> 在区间 <span class=\"math\">\\(0 \\le t &lt; +\\infty\\)</span> 上的一致收敛性.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B2-2025-FIN-Q07",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2025-FIN",
    "paperTitle": "2025 高数B2 期末",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 2,
    "time": 20,
    "title": "第 7 题 · 设 f x 是以 2 为周期的函数, 且 f x …",
    "source": "2025 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末.pdf",
    "page": 0,
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "(20分) 设 <span class=\"math\">\\(f(x)\\)</span> 是以 <span class=\"math\">\\(2\\pi\\)</span> 为周期的函数, 且 <span class=\"math\">\\(f(x) = |x|\\)</span>, <span class=\"math\">\\(x \\in [-\\pi, \\pi]\\)</span>. 求出 <span class=\"math\">\\(f(x)\\)</span> 的傅氏级数及其和函数, 并求级数 <span class=\"math\">\\(\\sum_{n=1}^\\infty{\\frac{1}{n^4}}\\)</span> 的和.",
    "answer": "已关联公开解答 PDF，请打开核对；尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "当前有配套解答 PDF，但未把 PDF 内容伪装成网页详解。",
    "pitfalls": [],
    "needsReview": "公开解答 PDF 或原卷已关联；逐小题网页解析仍待校对。"
  },
  {
    "id": "PKU-B1-2021-XYT-MID-Q01",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-XYT-MID",
    "paperTitle": "2022 秋季 高数B1 期中 · 谢彦桐模拟",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 4,
    "time": 12,
    "title": "第 1 题 · 积分计算",
    "source": "2022 秋季 高数B1 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD-xyt%E5%8A%A9%E6%95%99%E6%A8%A1%E6%8B%9F%E9%A2%98.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-xyt助教模拟题.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 中 模 拟 考 试 （ 更 正 版 ） 命 题 人 ： DARKO 2022 · 10 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 点 ， 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 川 分 ） 多 选 题 ， 少 选 错 选 均 不 得 分 ， 不 需 要 给 出 解 答 过 程 1. 下 列 各 式 中 总 是 正 确 的 有 哪 些 A. 2 C. 2 SIII X dx < 2 SIII X 2 B. 2 D · SIII dx > 1 1 SIII dx > 一 2 SIII 2 · 设 上 定 义 在 [ 1 ， + ） 上 的 非 负 单 调 下 降 连 续 函 数 ， 定 义 = 乥 起 0 （ 左 ） ， 那 么 下 列 各 式 中 总 是 正 确 的 有 哪 些 72 ， A.sn f(x)dx 1 + 1 C.sn > 1 B.sn 1 ） + 1 + 1 f(x)dx 1 自 变 量 为 的 极 限 视 为 函 数 极 题 2 · （ 分 ） 求 极 限 ， 自 变 量 为 “ 的 极 限 视 为 序 列 极 限 ， 限 。 使 用 洛 必 达 法 则 不 得 分 。 12021 + 22021 + ． “ + 2 021 2022 2022 1 2.limx—++oo SIII ． + COS 2 0 2 2 1011 sin(3x)—3 sin 3.li111T+0 3 题 3 · 02 分 ） 计 算 积 分 0 COS arctan(e l+sin 2 2 2 + 2x + 13 0 一 2 ） （ 1 + ） 2 题 4 · 分 ） 求 所 有 可 能 的 的 参 数 a ， b 使 得 ） 在 一 1 处 可 导 ， 其 中 axex + bxx 1 x > 1 ， x < 1.",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-XYT-MID-Q02",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-XYT-MID",
    "paperTitle": "2022 秋季 高数B1 期中 · 谢彦桐模拟",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 4,
    "time": 12,
    "title": "第 2 题 · 极限与连续",
    "source": "2022 秋季 高数B1 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD-xyt%E5%8A%A9%E6%95%99%E6%A8%A1%E6%8B%9F%E9%A2%98.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-xyt助教模拟题.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "极限与连续"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 中 模 拟 考 试 （ 更 正 版 ） 命 题 人 ： DARKO 2022 · 10 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 点 ， 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 川 分 ） 多 选 题 ， 少 选 错 选 均 不 得 分 ， 不 需 要 给 出 解 答 过 程 1. 下 列 各 式 中 总 是 正 确 的 有 哪 些 A. 2 C. 2 SIII X dx < 2 SIII X 2 B. 2 D · SIII dx > 1 1 SIII dx > 一 2 SIII 2 · 设 上 定 义 在 [ 1 ， + ） 上 的 非 负 单 调 下 降 连 续 函 数 ， 定 义 = 乥 起 0 （ 左 ） ， 那 么 下 列 各 式 中 总 是 正 确 的 有 哪 些 72 ， A.sn f(x)dx 1 + 1 C.sn > 1 B.sn 1 ） + 1 + 1 f(x)dx 1 自 变 量 为 的 极 限 视 为 函 数 极 题 2 · （ 分 ） 求 极 限 ， 自 变 量 为 “ 的 极 限 视 为 序 列 极 限 ， 限 。 使 用 洛 必 达 法 则 不 得 分 。 12021 + 22021 + ． “ + 2 021 2022 2022 1 2.limx—++oo SIII ． + COS 2 0 2 2 1011 sin(3x)—3 sin 3.li111T+0 3 题 3 · 02 分 ） 计 算 积 分 0 COS arctan(e l+sin 2 2 2 + 2x + 13 0 一 2 ） （ 1 + ） 2 题 4 · 分 ） 求 所 有 可 能 的 的 参 数 a ， b 使 得 ） 在 一 1 处 可 导 ， 其 中 axex + bxx 1 x > 1 ， x < 1.",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-XYT-MID-Q03",
    "course": "calculus",
    "chapter": "indefinite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-XYT-MID",
    "paperTitle": "2022 秋季 高数B1 期中 · 谢彦桐模拟",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 4,
    "time": 12,
    "title": "第 3 题 · 积分计算",
    "source": "2022 秋季 高数B1 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD-xyt%E5%8A%A9%E6%95%99%E6%A8%A1%E6%8B%9F%E9%A2%98.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-xyt助教模拟题.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 3 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 中 模 拟 考 试 （ 更 正 版 ） 命 题 人 ： DARKO 2022 · 10 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 点 ， 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 川 分 ） 多 选 题 ， 少 选 错 选 均 不 得 分 ， 不 需 要 给 出 解 答 过 程 1. 下 列 各 式 中 总 是 正 确 的 有 哪 些 A. 2 C. 2 SIII X dx < 2 SIII X 2 B. 2 D · SIII dx > 1 1 SIII dx > 一 2 SIII 2 · 设 上 定 义 在 [ 1 ， + ） 上 的 非 负 单 调 下 降 连 续 函 数 ， 定 义 = 乥 起 0 （ 左 ） ， 那 么 下 列 各 式 中 总 是 正 确 的 有 哪 些 72 ， A.sn f(x)dx 1 + 1 C.sn > 1 B.sn 1 ） + 1 + 1 f(x)dx 1 自 变 量 为 的 极 限 视 为 函 数 极 题 2 · （ 分 ） 求 极 限 ， 自 变 量 为 “ 的 极 限 视 为 序 列 极 限 ， 限 。 使 用 洛 必 达 法 则 不 得 分 。 12021 + 22021 + ． “ + 2 021 2022 2022 1 2.limx—++oo SIII ． + COS 2 0 2 2 1011 sin(3x)—3 sin 3.li111T+0 3 题 3 · 02 分 ） 计 算 积 分 0 COS arctan(e l+sin 2 2 2 + 2x + 13 0 一 2 ） （ 1 + ） 2 题 4 · 分 ） 求 所 有 可 能 的 的 参 数 a ， b 使 得 ） 在 一 1 处 可 导 ， 其 中 axex + bxx 1 x > 1 ， x < 1.",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-XYT-MID-Q04",
    "course": "calculus",
    "chapter": "derivative",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-XYT-MID",
    "paperTitle": "2022 秋季 高数B1 期中 · 谢彦桐模拟",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 4,
    "time": 12,
    "title": "第 4 题 · 导数计算",
    "source": "2022 秋季 高数B1 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD-xyt%E5%8A%A9%E6%95%99%E6%A8%A1%E6%8B%9F%E9%A2%98.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-xyt助教模拟题.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "导数计算"
    ],
    "stem": "原卷第 4 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 中 模 拟 考 试 （ 更 正 版 ） 命 题 人 ： DARKO 2022 · 10 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 点 ， 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 川 分 ） 多 选 题 ， 少 选 错 选 均 不 得 分 ， 不 需 要 给 出 解 答 过 程 1. 下 列 各 式 中 总 是 正 确 的 有 哪 些 A. 2 C. 2 SIII X dx < 2 SIII X 2 B. 2 D · SIII dx > 1 1 SIII dx > 一 2 SIII 2 · 设 上 定 义 在 [ 1 ， + ） 上 的 非 负 单 调 下 降 连 续 函 数 ， 定 义 = 乥 起 0 （ 左 ） ， 那 么 下 列 各 式 中 总 是 正 确 的 有 哪 些 72 ， A.sn f(x)dx 1 + 1 C.sn > 1 B.sn 1 ） + 1 + 1 f(x)dx 1 自 变 量 为 的 极 限 视 为 函 数 极 题 2 · （ 分 ） 求 极 限 ， 自 变 量 为 “ 的 极 限 视 为 序 列 极 限 ， 限 。 使 用 洛 必 达 法 则 不 得 分 。 12021 + 22021 + ． “ + 2 021 2022 2022 1 2.limx—++oo SIII ． + COS 2 0 2 2 1011 sin(3x)—3 sin 3.li111T+0 3 题 3 · 02 分 ） 计 算 积 分 0 COS arctan(e l+sin 2 2 2 + 2x + 13 0 一 2 ） （ 1 + ） 2 题 4 · 分 ） 求 所 有 可 能 的 的 参 数 a ， b 使 得 ） 在 一 1 处 可 导 ， 其 中 axex + bxx 1 x > 1 ， x < 1.",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-XYT-MID-Q05",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-XYT-MID",
    "paperTitle": "2022 秋季 高数B1 期中 · 谢彦桐模拟",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 5 题 · 积分计算",
    "source": "2022 秋季 高数B1 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD-xyt%E5%8A%A9%E6%95%99%E6%A8%A1%E6%8B%9F%E9%A2%98.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-xyt助教模拟题.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-xyt-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 5 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "题 5 · 02 分 ） 设 刁 是 上 以 丿 为 周 期 的 连 续 函 数 ， 求 证 ： 题 6 · 分 ） 计 算 曲 线 一 不 sin 在 e [ 0 ， 丌 ] 部 分 的 弧 长 。 题 7 · 02 分 ） 考 虑 方 程 一 tanx 的 正 实 根 ： I. 证 明 ： 方 程 一 tanx 的 正 实 根 有 无 穷 多 个 。 存 在 c e 得 丆@ 2 · 如 果 将 方 程 = 的 正 实 根 从 小 到 大 排 成 一 列 { } ， 证 明 lirnn+00 （ + 1 _ 题 8 · 02 分 ） 设 “ e N* ， 定 义 序 列 一 立 ‰ ， 回 答 下 列 问 题 1. 使 用 e 一 N 语 言 证 明 lirnn+00 觞 2 · 求 所 有 正 实 数 a 使 得 lirnr - 一 1 严 收 敛 。 题 9 · 分 ） 给 定 正 整 数 a > 0 ， 定 义 函 数 国 数 使 得 ‰ ） （ \" ） （ 0 ） = 0 。 2 x2 + 1 求 所 有 的 自 然",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-XYT-MID-Q06",
    "course": "calculus",
    "chapter": "geometry",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-XYT-MID",
    "paperTitle": "2022 秋季 高数B1 期中 · 谢彦桐模拟",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 6 题 · 空间几何",
    "source": "2022 秋季 高数B1 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD-xyt%E5%8A%A9%E6%95%99%E6%A8%A1%E6%8B%9F%E9%A2%98.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-xyt助教模拟题.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-xyt-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "空间几何"
    ],
    "stem": "原卷第 6 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "题 5 · 02 分 ） 设 刁 是 上 以 丿 为 周 期 的 连 续 函 数 ， 求 证 ： 题 6 · 分 ） 计 算 曲 线 一 不 sin 在 e [ 0 ， 丌 ] 部 分 的 弧 长 。 题 7 · 02 分 ） 考 虑 方 程 一 tanx 的 正 实 根 ： I. 证 明 ： 方 程 一 tanx 的 正 实 根 有 无 穷 多 个 。 存 在 c e 得 丆@ 2 · 如 果 将 方 程 = 的 正 实 根 从 小 到 大 排 成 一 列 { } ， 证 明 lirnn+00 （ + 1 _ 题 8 · 02 分 ） 设 “ e N* ， 定 义 序 列 一 立 ‰ ， 回 答 下 列 问 题 1. 使 用 e 一 N 语 言 证 明 lirnn+00 觞 2 · 求 所 有 正 实 数 a 使 得 lirnr - 一 1 严 收 敛 。 题 9 · 分 ） 给 定 正 整 数 a > 0 ， 定 义 函 数 国 数 使 得 ‰ ） （ \" ） （ 0 ） = 0 。 2 x2 + 1 求 所 有 的 自 然",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-XYT-MID-Q07",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-XYT-MID",
    "paperTitle": "2022 秋季 高数B1 期中 · 谢彦桐模拟",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 7 题 · 综合证明",
    "source": "2022 秋季 高数B1 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD-xyt%E5%8A%A9%E6%95%99%E6%A8%A1%E6%8B%9F%E9%A2%98.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-xyt助教模拟题.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-xyt-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "综合证明"
    ],
    "stem": "原卷第 7 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "题 5 · 02 分 ） 设 刁 是 上 以 丿 为 周 期 的 连 续 函 数 ， 求 证 ： 题 6 · 分 ） 计 算 曲 线 一 不 sin 在 e [ 0 ， 丌 ] 部 分 的 弧 长 。 题 7 · 02 分 ） 考 虑 方 程 一 tanx 的 正 实 根 ： I. 证 明 ： 方 程 一 tanx 的 正 实 根 有 无 穷 多 个 。 存 在 c e 得 丆@ 2 · 如 果 将 方 程 = 的 正 实 根 从 小 到 大 排 成 一 列 { } ， 证 明 lirnn+00 （ + 1 _ 题 8 · 02 分 ） 设 “ e N* ， 定 义 序 列 一 立 ‰ ， 回 答 下 列 问 题 1. 使 用 e 一 N 语 言 证 明 lirnn+00 觞 2 · 求 所 有 正 实 数 a 使 得 lirnr - 一 1 严 收 敛 。 题 9 · 分 ） 给 定 正 整 数 a > 0 ， 定 义 函 数 国 数 使 得 ‰ ） （ \" ） （ 0 ） = 0 。 2 x2 + 1 求 所 有 的 自 然",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-XYT-MID-Q08",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-XYT-MID",
    "paperTitle": "2022 秋季 高数B1 期中 · 谢彦桐模拟",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 8 题 · 极限与连续",
    "source": "2022 秋季 高数B1 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD-xyt%E5%8A%A9%E6%95%99%E6%A8%A1%E6%8B%9F%E9%A2%98.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-xyt助教模拟题.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-xyt-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "极限与连续"
    ],
    "stem": "原卷第 8 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "题 5 · 02 分 ） 设 刁 是 上 以 丿 为 周 期 的 连 续 函 数 ， 求 证 ： 题 6 · 分 ） 计 算 曲 线 一 不 sin 在 e [ 0 ， 丌 ] 部 分 的 弧 长 。 题 7 · 02 分 ） 考 虑 方 程 一 tanx 的 正 实 根 ： I. 证 明 ： 方 程 一 tanx 的 正 实 根 有 无 穷 多 个 。 存 在 c e 得 丆@ 2 · 如 果 将 方 程 = 的 正 实 根 从 小 到 大 排 成 一 列 { } ， 证 明 lirnn+00 （ + 1 _ 题 8 · 02 分 ） 设 “ e N* ， 定 义 序 列 一 立 ‰ ， 回 答 下 列 问 题 1. 使 用 e 一 N 语 言 证 明 lirnn+00 觞 2 · 求 所 有 正 实 数 a 使 得 lirnr - 一 1 严 收 敛 。 题 9 · 分 ） 给 定 正 整 数 a > 0 ， 定 义 函 数 国 数 使 得 ‰ ） （ \" ） （ 0 ） = 0 。 2 x2 + 1 求 所 有 的 自 然",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-XYT-MID-Q09",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-XYT-MID",
    "paperTitle": "2022 秋季 高数B1 期中 · 谢彦桐模拟",
    "questionNumber": 9,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 9 题 · 极限与连续",
    "source": "2022 秋季 高数B1 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD-xyt%E5%8A%A9%E6%95%99%E6%A8%A1%E6%8B%9F%E9%A2%98.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-xyt助教模拟题.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-xyt-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "极限与连续"
    ],
    "stem": "原卷第 9 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "题 5 · 02 分 ） 设 刁 是 上 以 丿 为 周 期 的 连 续 函 数 ， 求 证 ： 题 6 · 分 ） 计 算 曲 线 一 不 sin 在 e [ 0 ， 丌 ] 部 分 的 弧 长 。 题 7 · 02 分 ） 考 虑 方 程 一 tanx 的 正 实 根 ： I. 证 明 ： 方 程 一 tanx 的 正 实 根 有 无 穷 多 个 。 存 在 c e 得 丆@ 2 · 如 果 将 方 程 = 的 正 实 根 从 小 到 大 排 成 一 列 { } ， 证 明 lirnn+00 （ + 1 _ 题 8 · 02 分 ） 设 “ e N* ， 定 义 序 列 一 立 ‰ ， 回 答 下 列 问 题 1. 使 用 e 一 N 语 言 证 明 lirnn+00 觞 2 · 求 所 有 正 实 数 a 使 得 lirnr - 一 1 严 收 敛 。 题 9 · 分 ） 给 定 正 整 数 a > 0 ， 定 义 函 数 国 数 使 得 ‰ ） （ \" ） （ 0 ） = 0 。 2 x2 + 1 求 所 有 的 自 然",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-MID-Q01",
    "course": "calculus",
    "chapter": "derivative",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-MID",
    "paperTitle": "2021 高数B1 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 1 题 · 导数计算",
    "source": "2021 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "导数计算"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 完 期 中 考 讠 式 参 考 答 案 2021 一 2022 学 年 第 1 学 期 考 试 科 目 高 等 数 学 BI 本 试 题 共 6 道 大 题 ， 满 分 100 分 请 特 别 注 意 ： 在 解 答 下 面 所 有 试 题 过 程 中 ， 不 可 直 接 引 用 由 主 讲 老 师 划 定 的 教 材 中 本 次 考 试 范 围 之 外 的 高 等 数 学 定 理 和 公 式 。 如 果 有 争 议 ， 以 主 讲 老 师 判 定 为 准 。 1 · （ 15 分 ） 导 数 类 基 本 计 算 题 。 （ 1 ） （ 5 分 ） 。 求 函 数 0 ） = （ 0 < < 1 ） 的 导 函 数 尸 0 ） arCSIIl .T （ 2 ） （ 5 分 ） 。 求 函 数 0 ） = 了 （ > 1 ） 的 导 函 数 尸 0 ） e 1 + ln t （ 3 ） （ 5 分 ） 。 求 函 数 0 ） = arctan 在 一 0 点 的 3 阶 导 数 严 （ 0 ） 2 · （ 15 分 ） 积 分 类 基 本 计 算 题 。 （ 1 ） （ 5 分 ） 。 求 定 积 分 2 SIII COS X dx 0 1 + sin 圭 上 从 点 （ 0 ， 0 ） 到 点 （ 1 与 的 弧 长 。 （ 2 ） （ 5 分 ） · 求 直 角 坐 标 0 给 出 的 抛 物 线 （ 3 ） （ 5 分 ） · 设 奇 数 “ 3 · 求 极 坐 标 （ 7 、 ， 给 出 的 “ 叶 玫 瑰 线 7 、 = （ 7 司 ） ， 0 < 0 < 2 丌 所 围 的 有 界 图 形 的 面 积",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-MID-Q02",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-MID",
    "paperTitle": "2021 高数B1 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 2 题 · 积分计算",
    "source": "2021 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 完 期 中 考 讠 式 参 考 答 案 2021 一 2022 学 年 第 1 学 期 考 试 科 目 高 等 数 学 BI 本 试 题 共 6 道 大 题 ， 满 分 100 分 请 特 别 注 意 ： 在 解 答 下 面 所 有 试 题 过 程 中 ， 不 可 直 接 引 用 由 主 讲 老 师 划 定 的 教 材 中 本 次 考 试 范 围 之 外 的 高 等 数 学 定 理 和 公 式 。 如 果 有 争 议 ， 以 主 讲 老 师 判 定 为 准 。 1 · （ 15 分 ） 导 数 类 基 本 计 算 题 。 （ 1 ） （ 5 分 ） 。 求 函 数 0 ） = （ 0 < < 1 ） 的 导 函 数 尸 0 ） arCSIIl .T （ 2 ） （ 5 分 ） 。 求 函 数 0 ） = 了 （ > 1 ） 的 导 函 数 尸 0 ） e 1 + ln t （ 3 ） （ 5 分 ） 。 求 函 数 0 ） = arctan 在 一 0 点 的 3 阶 导 数 严 （ 0 ） 2 · （ 15 分 ） 积 分 类 基 本 计 算 题 。 （ 1 ） （ 5 分 ） 。 求 定 积 分 2 SIII COS X dx 0 1 + sin 圭 上 从 点 （ 0 ， 0 ） 到 点 （ 1 与 的 弧 长 。 （ 2 ） （ 5 分 ） · 求 直 角 坐 标 0 给 出 的 抛 物 线 （ 3 ） （ 5 分 ） · 设 奇 数 “ 3 · 求 极 坐 标 （ 7 、 ， 给 出 的 “ 叶 玫 瑰 线 7 、 = （ 7 司 ） ， 0 < 0 < 2 丌 所 围 的 有 界 图 形 的 面 积",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-MID-Q03",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-MID",
    "paperTitle": "2021 高数B1 期中",
    "questionNumber": 3,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 3 题 · 极限与连续",
    "source": "2021 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "原卷第 3 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 15 分 ） 假 设 0 > 0 ， 对 于 每 个 正 整 数 “ 有 + 1 存 在 ， 证 明 lim 一 今 亻 义 》 并 求 出 此 极 限 的 值 。 4 · （ 20 分 ） 设 > 0 ， 定 义 证 明 方 程 刀 0 + 1 ） = 刀 0 ） SIII X + 2021 有 无 穷 个 互 不 相 等 的 正 实 数 解 。",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-MID-Q04",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-MID",
    "paperTitle": "2021 高数B1 期中",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 4 题 · 积分计算",
    "source": "2021 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 4 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 15 分 ） 假 设 0 > 0 ， 对 于 每 个 正 整 数 “ 有 + 1 存 在 ， 证 明 lim 一 今 亻 义 》 并 求 出 此 极 限 的 值 。 4 · （ 20 分 ） 设 > 0 ， 定 义 证 明 方 程 刀 0 + 1 ） = 刀 0 ） SIII X + 2021 有 无 穷 个 互 不 相 等 的 正 实 数 解 。",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-MID-Q05",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-MID",
    "paperTitle": "2021 高数B1 期中",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 5 题 · 综合证明",
    "source": "2021 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-mid/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "综合证明"
    ],
    "stem": "原卷第 5 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "5 · （ 15 分 ） 证 明 ： 对 于 [ 0 ， 1 ] 上 的 任 何 连 续 函 数 0 ） ， 等 式 lim ） sin （ “ ） 都 成 立 。 （ 要 求 写 出 证 明 的 每 步 过 程 和 理 由 。 注 ： 本 题 中 没 有 假 定 0 ） 的 导 数 尸 0 ） 存 在 。 因 此 ， 如 果 本 题 解 答 中 用 到 了 导 数 尸 0 ） 的 存 在 性 ， 则 不 能 得 分 。 ）",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-MID-Q06",
    "course": "calculus",
    "chapter": "derivative",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2021-MID",
    "paperTitle": "2021 高数B1 期中",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 6 题 · 导数计算",
    "source": "2021 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中.pdf",
    "page": 4,
    "pageEnd": 5,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-mid/page-0004.jpg",
        "page": 4
      },
      {
        "src": "assets/exams/pku-b1-2021-mid/page-0005.jpg",
        "page": 5
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "导数计算"
    ],
    "stem": "原卷第 6 大题（PDF 第 4–5 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "6 · （ 20 分 ） （ 基 础 概 念 的 深 入 理 解 · ） 设 = ） = Ax 一 g(l + 0 · 1 ） 一 g(l) At = 0 · 1 = 0 · 21 （ 1 ） （ 7 分 ） 当 把 作 为 自 变 量 时 ， 函 数 = ，砌@） ） 的 二 阶 微 分 记 为 = g(t) 的 一 阶 微 分 记 为 dtx dt!J 函 数\n计 算 出 ： 当 = 1 ， 一 0 · 1 时 ， 函 数 一 f(g(t)) 的 二 阶 微 分 弗 ： 1 ， = 0 · 1 数 = g(t) 的 一 阶 微 分 玮 一 1 = 0 ． 1 （ 2 ） （ 7 分 ） 当 把 作 为 自 变 量 时 ， 函 数 一 国 的 二 阶 微 分 记 为 ， 的 函 数 ） 的 一 阶 微 分 记 为 （ 看 作 的 函 数 ） 的 一 陨 微 分 d ， 叫 一 1 = 0 ． 21 = 1 和 函 （ 看 作 （ 3 ） （ 6 分 ） @“ ） 2 t 计 算 出 ： 当 = 1 ， Ax = 0 · 21 时 ， 函 数 = 0 ） 的 二 阶 微 分 一 1 ， = 0 ． 21 与 (dxx)2 x=l, Ax A = 0 · 1 和 相 等 吗 ？ = 0 · 21",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-MID-Q01",
    "course": "calculus",
    "chapter": "limit",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2022-MID",
    "paperTitle": "2022 高数B1 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 1 题 · 极限与连续",
    "source": "2022 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 完 期 中 讠 式 题 参 考 答 案 2022 一 2023 学 年 第 1 学 期 考 试 科 目 高 等 数 学 BI 本 试 题 共 6 道 大 题 ， 满 分 100 分 1 · （ 20 分 ） （ 1 ） （ 6 分 ） ． 求 出 序 列 极 限 （ 2 ） （ 7 分 ） ． 求 出 序 列 极 限 lim （ 3 ） （ 7 分 ） · 求 出 函 数 极 限 lim 一 斗 1 义 冫 2 + 左 COS 1 2 0 lim （ 1 + tan x)sin x ． 分 0 （ 注 ： 在 解 本 小 题 中 ， 不 可 直 接 引 用 期 中 考 试 范 围 之 外 的 洛 必 达 法 则 和 高 阶 泰 勒 公 式 。 ）",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-MID-Q02",
    "course": "calculus",
    "chapter": "derivative",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2022-MID",
    "paperTitle": "2022 高数B1 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 2 题 · 导数计算",
    "source": "2022 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "导数计算"
    ],
    "stem": "原卷第 2 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2 · （ 20 分 ） （ 1 ） （ 6 分 ） · 设 > 0 · 求 出 函 数 的 导 函 数 尸@） （ 2 ） （ 7 分 ） 。 设 < 0 求 出 函 数 的 导 函 数 g'@） · （ 3 ） （ 7 分 ） · 设 1 · 求 出 函 数 4 阶 导 函 数 五@）@） · 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-MID-Q04",
    "course": "calculus",
    "chapter": "definite",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2022-MID",
    "paperTitle": "2022 高数B1 期中",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 4 题 · 积分计算",
    "source": "2022 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-mid/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 4 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "4 · （ 15 分 ） 设 K 是 由 曲 线 弧 一 产 （ 0 1 ） 及 直 线 转 一 周 而 成 的 旋 转 体 。 求 出 K 的 侧 面 积 。 5 · （ 10 分 ） 设 a 为 正 实 数 ， b 为 正 实 数 ， c 为 正 实 数 ， 丆 0 ） 是 （ 一 ～ 一 0 所 围 成 的 曲 边 梯 形 绕 轴 旋 ） 上 的 连 续 函 数 ， lim 丆 0 ） b a; 一 今 一 1 义 冫 证 明 丆 0 ） 在 （ 一 ～ ， + ） 上 至 少 有 两 个 不 同 的 实 数 根 7 、 1 ， lim 0 ） 7 、 1 关 V'2",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-MID-Q05",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2022-MID",
    "paperTitle": "2022 高数B1 期中",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 5 题 · 综合证明",
    "source": "2022 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-mid/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "综合证明"
    ],
    "stem": "原卷第 5 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "4 · （ 15 分 ） 设 K 是 由 曲 线 弧 一 产 （ 0 1 ） 及 直 线 转 一 周 而 成 的 旋 转 体 。 求 出 K 的 侧 面 积 。 5 · （ 10 分 ） 设 a 为 正 实 数 ， b 为 正 实 数 ， c 为 正 实 数 ， 丆 0 ） 是 （ 一 ～ 一 0 所 围 成 的 曲 边 梯 形 绕 轴 旋 ） 上 的 连 续 函 数 ， lim 丆 0 ） b a; 一 今 一 1 义 冫 证 明 丆 0 ） 在 （ 一 ～ ， + ） 上 至 少 有 两 个 不 同 的 实 数 根 7 、 1 ， lim 0 ） 7 、 1 关 V'2",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-MID-Q06",
    "course": "calculus",
    "chapter": "applications",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B1-2022-MID",
    "paperTitle": "2022 高数B1 期中",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 6 题 · 综合证明",
    "source": "2022 高数B1 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中.pdf",
    "page": 4,
    "pageEnd": 4,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-mid/page-0004.jpg",
        "page": 4
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "综合证明"
    ],
    "stem": "原卷第 6 大题（PDF 第 4 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "6 · （ 20 分 ） 设 ln （ 1 2 厂 cos + 7 、 2 ） dx “ 4 （ 7 、 2 ） （ 1 ） （ 12 分 ） · 证 明 ： 对 于 7 、 e （ 一 1 ， 1 ） ， 有 2 “ 4 （ r ） （ 4 分 ） · 证 明 ： 7 、 ） 在 （ 一 1 ， 与 上 为 有 界 函 数 · （ 4 分 ） · 对 于 任 意 7 、 e （ 一 1 ， 1 ） ， （ 注 ： 本 题 要 求 写 出 详 细 过 程 。 ） （ 2 ） （ 3 ） 从 上 面 （ 1 ） 和 （ 2 ） 出 发 推 算 出 7 、 ） 的 值 。",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2020-FIN-Q01",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2020-FIN",
    "paperTitle": "2020 高数B1 期末",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 1 题 · 极限与连续",
    "source": "2020 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2020-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2020-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末-官方解答（二元泰勒系数有误）.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 事 完 期 末 考 讠 式 参 考 答 案 2020 _ 2021 学 年 第 1 学 期 考 试 科 目 高 等 数 学 BI 考 试 时 间 2021 年 1 月 14 日 上 午 本 试 题 共 6 道 大 题 ， 满 分 100 分 （ 极 限 题 ） 下 面 的 极 限 存 在 吗 ？ 如 果 存 在 ， 求 出 极 限 值 。 1 · （ 15 分 ） （ 1 ） （ 2 ） （ 3 ） 2 · （ 15 分 ） （ 5 分 ） （ 5 分 ） （ 5 分 ） 2 cos 一 2 + 2 lim 4 二 元 函 数 的 极 限 lim x8 + 8 0 （ 0 ， 0 ） 二 元 函 数 的 极 限 lim 0 + sin cos 0 + （ 0 ， 0 ） （ 极 值 题 ） 求 出 闭 区 间 [ 一 1 ， 1 ] 上 的 一 元 函 数 0 ） = 1 2 X 3 如 果 不 存 在 ， 写 出 理 由 。 达 到 最 小 值 的 所 有 [ 一 1 ， 1 ] 上 的 占",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2020-FIN-Q02",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2020-FIN",
    "paperTitle": "2020 高数B1 期末",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 2 题 · 极限与连续",
    "source": "2020 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2020-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2020-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末-官方解答（二元泰勒系数有误）.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "极限与连续"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 事 完 期 末 考 讠 式 参 考 答 案 2020 _ 2021 学 年 第 1 学 期 考 试 科 目 高 等 数 学 BI 考 试 时 间 2021 年 1 月 14 日 上 午 本 试 题 共 6 道 大 题 ， 满 分 100 分 （ 极 限 题 ） 下 面 的 极 限 存 在 吗 ？ 如 果 存 在 ， 求 出 极 限 值 。 1 · （ 15 分 ） （ 1 ） （ 2 ） （ 3 ） 2 · （ 15 分 ） （ 5 分 ） （ 5 分 ） （ 5 分 ） 2 cos 一 2 + 2 lim 4 二 元 函 数 的 极 限 lim x8 + 8 0 （ 0 ， 0 ） 二 元 函 数 的 极 限 lim 0 + sin cos 0 + （ 0 ， 0 ） （ 极 值 题 ） 求 出 闭 区 间 [ 一 1 ， 1 ] 上 的 一 元 函 数 0 ） = 1 2 X 3 如 果 不 存 在 ， 写 出 理 由 。 达 到 最 小 值 的 所 有 [ 一 1 ， 1 ] 上 的 占",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2020-FIN-Q03",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2020-FIN",
    "paperTitle": "2020 高数B1 期末",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 3 题 · 综合证明",
    "source": "2020 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2020-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2020-fin/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末-官方解答（二元泰勒系数有误）.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "综合证明"
    ],
    "stem": "原卷第 3 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 20 分 ） （ 泰 勒 多 项 式 题 ） （ 15 分 ） 设 b 是 实 数 ， b 旁 0 · 求 出 二 元 函 数 0 ， 一 arctan 一 在 点 (), b) 处 （ 1 ） 的 二 阶 泰 勒 多 项 式 。 （ 2 ） （ 5 分 ） 设 a < b, 77 为 正 整 数 ， 函 数 0 (), b) 在 (), b) 中 每 点 都 有 + 1 ） 阶 导 数 ， 定 义 二 元 函 数 0 @ b) × b) + 为 求 出 丆 0 ， 对 的 一 阶 偏 导 函 数 匹@塑 严 ） 劬",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2020-FIN-Q04",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2020-FIN",
    "paperTitle": "2020 高数B1 期末",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 4 题 · 多元微分",
    "source": "2020 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2020-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2020-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末-官方解答（二元泰勒系数有误）.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "多元微分"
    ],
    "stem": "原卷第 4 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "4 · （ 10 分 ） （ 隐 函 数 题 ） 证 明 ： 对 任 意 给 定 的 实 数 伊 存 在 点 1 的 开 邻 域 0 ， 存 在 点 1 的 开 邻 域 ， 存 在 唯 一 的 函 数 一 国 ， x e 0 ） e W 满 足 方 程 + 矿 一 2x 一 0 5 · （ 15 分 ） （ 应 用 题 ） 设 在 空 间 中 0 平 面 之 外 的 点 0 泓 2 ） 处 的 电 势 = 出 在 点 （ 1 ， 是 1 ） 处 ， 电 势 下 降 最 快 的 方 向 上 的 单 位 向 量 。 6 · （ 25 分 ） （ 空 间 解 析 几 何 与 多 元 函 数 综 合 题 ） 设 空 间 中 的 平 面 K ： + + 骁 一 6 与 轴 ， 轴 ， 2 轴 分 别 交 于 三 点 0 0 · 中 一 个 动 点 H 与 平 面 K 保 持 恒 定 的 距 离 H 在 平 面 K 上 的 垂 直 投 影 记 为 M · 假 设 M 是 在 以 且 ， 0 0 为 顶 点 的 三 角 形 AABC 之 中 ， （ 1 ） （ 2 ） （ 3 ） （ 4 ） （ 5 分 ） （ 5 分 ） （ 5 分 ） （ 10 分 ） M 到 三 条 边 0 CA ， 的 距 离 分 别 记 为 佑 7 、 求 出 三 角 形 A 且 月 0 的 面 积 。 用 q, 7 、 表 示 以 ， 0 0 H 为 四 个 顶 点 的 四 面 体 的 表 面 积 S(), q, 7 、 ） 写 出 变 量 q, 7 、 必 须 满 足 的 约 束 条 件 。 求 出 以 q, 7 、 为 变 量 的 函 数 S(), q, r) 的 条 件 极 值 的 稳 定 占",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2020-FIN-Q05",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2020-FIN",
    "paperTitle": "2020 高数B1 期末",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 5 题 · 多元微分",
    "source": "2020 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2020-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2020-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末-官方解答（二元泰勒系数有误）.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "多元微分"
    ],
    "stem": "原卷第 5 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "4 · （ 10 分 ） （ 隐 函 数 题 ） 证 明 ： 对 任 意 给 定 的 实 数 伊 存 在 点 1 的 开 邻 域 0 ， 存 在 点 1 的 开 邻 域 ， 存 在 唯 一 的 函 数 一 国 ， x e 0 ） e W 满 足 方 程 + 矿 一 2x 一 0 5 · （ 15 分 ） （ 应 用 题 ） 设 在 空 间 中 0 平 面 之 外 的 点 0 泓 2 ） 处 的 电 势 = 出 在 点 （ 1 ， 是 1 ） 处 ， 电 势 下 降 最 快 的 方 向 上 的 单 位 向 量 。 6 · （ 25 分 ） （ 空 间 解 析 几 何 与 多 元 函 数 综 合 题 ） 设 空 间 中 的 平 面 K ： + + 骁 一 6 与 轴 ， 轴 ， 2 轴 分 别 交 于 三 点 0 0 · 中 一 个 动 点 H 与 平 面 K 保 持 恒 定 的 距 离 H 在 平 面 K 上 的 垂 直 投 影 记 为 M · 假 设 M 是 在 以 且 ， 0 0 为 顶 点 的 三 角 形 AABC 之 中 ， （ 1 ） （ 2 ） （ 3 ） （ 4 ） （ 5 分 ） （ 5 分 ） （ 5 分 ） （ 10 分 ） M 到 三 条 边 0 CA ， 的 距 离 分 别 记 为 佑 7 、 求 出 三 角 形 A 且 月 0 的 面 积 。 用 q, 7 、 表 示 以 ， 0 0 H 为 四 个 顶 点 的 四 面 体 的 表 面 积 S(), q, 7 、 ） 写 出 变 量 q, 7 、 必 须 满 足 的 约 束 条 件 。 求 出 以 q, 7 、 为 变 量 的 函 数 S(), q, r) 的 条 件 极 值 的 稳 定 占",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2020-FIN-Q06",
    "course": "calculus",
    "chapter": "geometry",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2020-FIN",
    "paperTitle": "2020 高数B1 期末",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 6 题 · 空间几何",
    "source": "2020 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2020-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2020-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末-官方解答（二元泰勒系数有误）.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "空间几何"
    ],
    "stem": "原卷第 6 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "4 · （ 10 分 ） （ 隐 函 数 题 ） 证 明 ： 对 任 意 给 定 的 实 数 伊 存 在 点 1 的 开 邻 域 0 ， 存 在 点 1 的 开 邻 域 ， 存 在 唯 一 的 函 数 一 国 ， x e 0 ） e W 满 足 方 程 + 矿 一 2x 一 0 5 · （ 15 分 ） （ 应 用 题 ） 设 在 空 间 中 0 平 面 之 外 的 点 0 泓 2 ） 处 的 电 势 = 出 在 点 （ 1 ， 是 1 ） 处 ， 电 势 下 降 最 快 的 方 向 上 的 单 位 向 量 。 6 · （ 25 分 ） （ 空 间 解 析 几 何 与 多 元 函 数 综 合 题 ） 设 空 间 中 的 平 面 K ： + + 骁 一 6 与 轴 ， 轴 ， 2 轴 分 别 交 于 三 点 0 0 · 中 一 个 动 点 H 与 平 面 K 保 持 恒 定 的 距 离 H 在 平 面 K 上 的 垂 直 投 影 记 为 M · 假 设 M 是 在 以 且 ， 0 0 为 顶 点 的 三 角 形 AABC 之 中 ， （ 1 ） （ 2 ） （ 3 ） （ 4 ） （ 5 分 ） （ 5 分 ） （ 5 分 ） （ 10 分 ） M 到 三 条 边 0 CA ， 的 距 离 分 别 记 为 佑 7 、 求 出 三 角 形 A 且 月 0 的 面 积 。 用 q, 7 、 表 示 以 ， 0 0 H 为 四 个 顶 点 的 四 面 体 的 表 面 积 S(), q, 7 、 ） 写 出 变 量 q, 7 、 必 须 满 足 的 约 束 条 件 。 求 出 以 q, 7 、 为 变 量 的 函 数 S(), q, r) 的 条 件 极 值 的 稳 定 占",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-FIN-Q01",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2021-FIN",
    "paperTitle": "2021 高数B1 期末",
    "questionNumber": 1,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 1 题 · 综合证明",
    "source": "2021 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2021-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "综合证明"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 数 学 科 学 学 院 2021 一 22 （ 1 ） “ 高 等 数 学 BI ” 期 末 试 题 答 案 姓 名 子 万 共 7 道 大 题 在 下 面 试 题 中 ， 记 实 数 域 ， 记 标 准 的 “ 维 欧 氏 空 间 。 1 · （ 10 分 ） 证 明 ： 任 给 e ， 存 在 0(x) e （ 0 ， 1 ） 使 得 arctan X 2 · （ 20 分 ） 未 定 式 的 极 限 。 （ 1 ） · （ 10 分 ） 求 出 lim 1 + ） 2 2 t an X X SIYI 1 COS X 2 （ 2 ） · （ 10 分 ） 设 “ 是 任 给 的 正 整 数 ， 对 于 每 个 1 孓 “ 是 任 给 的 正 实 数 。 1 lim 宅 0 求 出",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-FIN-Q02",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2021-FIN",
    "paperTitle": "2021 高数B1 期末",
    "questionNumber": 2,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 2 题 · 极限与连续",
    "source": "2021 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2021-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "极限与连续"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 数 学 科 学 学 院 2021 一 22 （ 1 ） “ 高 等 数 学 BI ” 期 末 试 题 答 案 姓 名 子 万 共 7 道 大 题 在 下 面 试 题 中 ， 记 实 数 域 ， 记 标 准 的 “ 维 欧 氏 空 间 。 1 · （ 10 分 ） 证 明 ： 任 给 e ， 存 在 0(x) e （ 0 ， 1 ） 使 得 arctan X 2 · （ 20 分 ） 未 定 式 的 极 限 。 （ 1 ） · （ 10 分 ） 求 出 lim 1 + ） 2 2 t an X X SIYI 1 COS X 2 （ 2 ） · （ 10 分 ） 设 “ 是 任 给 的 正 整 数 ， 对 于 每 个 1 孓 “ 是 任 给 的 正 实 数 。 1 lim 宅 0 求 出",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-FIN-Q03",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2021-FIN",
    "paperTitle": "2021 高数B1 期末",
    "questionNumber": 3,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 3 题 · 极限与连续",
    "source": "2021 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2021-期末.pdf",
    "page": 2,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-fin/page-0002.jpg",
        "page": 2
      },
      {
        "src": "assets/exams/pku-b1-2021-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "极限与连续"
    ],
    "stem": "原卷第 3 大题（PDF 第 2–3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 15 分 ） 设 正 整 数 ” 2 · 求 出 1 在 ： 0 点 的 （ 2 “ + 1 ） 阶 局 部 泰 勒 公 式 。 2 2x + 5x\n（ 注 ： 本 题 中 的 正 负 号 需 要 细 心 对 上 正 确 位 置 。 学 生 有 可 能 不 小 心 而 出 错 。 如 果 最 后 的 表 达 式 不 完 全 对 ， 只 要 思 路 正 确 ， 可 以 给 部 分 分 数 。 改 卷 的 助 教 们 要 协 调 好 各 自 给 分 标 准 的 前 后 一 致 。 ） 4 · （ 10 分 ） 定 义 三 元 函 数 0 为 （ 1 ） · （ 6 分 ） 计 算 出 在 点 （ 0 ， 0 ， 0 ） 处 三 个 偏 导 数 （ 2 ） · （ 4 分 ） 三 元 函 数 在 点 @， 0 ， 0 ） 处 可 微 吗 ？ 当 = （ 0 ， 0 ， 0 ） 0 ， 0 ， 0 ） ， 撮 0 ， 0 ， 0 ） ， 00 ， 0 ， 0 ） 证 明 你 的 结 论 。 5 · （ 15 分 ） 设 和 g ： 都 有 连 续 的 二 阶 导 函 数 。 任 给 e ， 当 关 0 时 ， 计 算 出 h “ 0 ） + 2 xy / 2 ， 尹 0 ， + 方 0 ） 定 义",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-FIN-Q04",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2021-FIN",
    "paperTitle": "2021 高数B1 期末",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 4 题 · 多元微分",
    "source": "2021 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2021-期末.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "多元微分"
    ],
    "stem": "原卷第 4 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "（ 注 ： 本 题 中 的 正 负 号 需 要 细 心 对 上 正 确 位 置 。 学 生 有 可 能 不 小 心 而 出 错 。 如 果 最 后 的 表 达 式 不 完 全 对 ， 只 要 思 路 正 确 ， 可 以 给 部 分 分 数 。 改 卷 的 助 教 们 要 协 调 好 各 自 给 分 标 准 的 前 后 一 致 。 ） 4 · （ 10 分 ） 定 义 三 元 函 数 0 为 （ 1 ） · （ 6 分 ） 计 算 出 在 点 （ 0 ， 0 ， 0 ） 处 三 个 偏 导 数 （ 2 ） · （ 4 分 ） 三 元 函 数 在 点 @， 0 ， 0 ） 处 可 微 吗 ？ 当 = （ 0 ， 0 ， 0 ） 0 ， 0 ， 0 ） ， 撮 0 ， 0 ， 0 ） ， 00 ， 0 ， 0 ） 证 明 你 的 结 论 。 5 · （ 15 分 ） 设 和 g ： 都 有 连 续 的 二 阶 导 函 数 。 任 给 e ， 当 关 0 时 ， 计 算 出 h “ 0 ） + 2 xy / 2 ， 尹 0 ， + 方 0 ） 定 义",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-FIN-Q05",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2021-FIN",
    "paperTitle": "2021 高数B1 期末",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 5 题 · 综合证明",
    "source": "2021 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2021-期末.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "综合证明"
    ],
    "stem": "原卷第 5 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "（ 注 ： 本 题 中 的 正 负 号 需 要 细 心 对 上 正 确 位 置 。 学 生 有 可 能 不 小 心 而 出 错 。 如 果 最 后 的 表 达 式 不 完 全 对 ， 只 要 思 路 正 确 ， 可 以 给 部 分 分 数 。 改 卷 的 助 教 们 要 协 调 好 各 自 给 分 标 准 的 前 后 一 致 。 ） 4 · （ 10 分 ） 定 义 三 元 函 数 0 为 （ 1 ） · （ 6 分 ） 计 算 出 在 点 （ 0 ， 0 ， 0 ） 处 三 个 偏 导 数 （ 2 ） · （ 4 分 ） 三 元 函 数 在 点 @， 0 ， 0 ） 处 可 微 吗 ？ 当 = （ 0 ， 0 ， 0 ） 0 ， 0 ， 0 ） ， 撮 0 ， 0 ， 0 ） ， 00 ， 0 ， 0 ） 证 明 你 的 结 论 。 5 · （ 15 分 ） 设 和 g ： 都 有 连 续 的 二 阶 导 函 数 。 任 给 e ， 当 关 0 时 ， 计 算 出 h “ 0 ） + 2 xy / 2 ， 尹 0 ， + 方 0 ） 定 义",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-FIN-Q06",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2021-FIN",
    "paperTitle": "2021 高数B1 期末",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 6 题 · 多元微分",
    "source": "2021 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2021-期末.pdf",
    "page": 4,
    "pageEnd": 4,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-fin/page-0004.jpg",
        "page": 4
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "多元微分"
    ],
    "stem": "原卷第 6 大题（PDF 第 4 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "6 · （ 20 分 ） 设 3 丆 0 ， 2 ） 2 3 （ 1 ） · （ 5 分 ） 证 明 ： 存 在 中 点 （ 1 ， 1 ） 的 一 个 邻 域 刀 以 及 刀 上 唯 一 的 隐 函 数 2 一 之 0 ） 满 足 丆 （ 20 ） 2 （ 1 ， 1 ） 0 1 （ 2 ） · （ 5 分 ） 求 出 在 点 （ 1 ， 1 ） 处 函 数 z(x ， 的 值 减 少 最 快 的 方 向 上 的 单 位 向 量 E · （ 3 ） · （ 10 分 ） 设 中 平 面 + 一 2z 一 1 的 z 分 量 为 正 的 法 向 量 记 为 N 。 向 量 (), 0 ） 是 中 向 量 。 求 出 N 和 （ 0 0 ） 的 夹 角 余 弦 。",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2021-FIN-Q07",
    "course": "calculus",
    "chapter": "geometry",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2021-FIN",
    "paperTitle": "2021 高数B1 期末",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 7 题 · 空间几何",
    "source": "2021 高数B1 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2021-期末.pdf",
    "page": 5,
    "pageEnd": 5,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2021-fin/page-0005.jpg",
        "page": 5
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "空间几何"
    ],
    "stem": "原卷第 7 大题（PDF 第 5 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "7 · （ 10 分 ） 给 定 正 整 数 “ > 3 。 求 出 半 径 为 1 的 圆 的 内 接 “ 边 形 所 能 达 到 的 最 大 面 积 。 （ 注 ： 要 求 写 出 解 答 的 详 细 过 程 。 如 果 用 到 教 材 中 没 有 明 确 写 成 定 理 的 某 个 不 等 式 ， 则 要 求 写 出 从 教 材 中 定 义 和 定 理 出 发 推 出 此 不 等 式 的 详 细 过 程 。 ）",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-XYT-FIN-Q01",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2022-XYT-FIN",
    "paperTitle": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）",
    "questionNumber": 1,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 1 题 · 多元微分",
    "source": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E6%9C%AB%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2022-xyt助教期末模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-xyt-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "多元微分"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 末 模 拟 考 试 命 题 人 ： DARKO 2022 · 12 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 占 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 分 ） 证 明 方 程 一 2x + 一 + 沪 + z + sin 一 0 在 （ 0 ， 0 ， 0 ） 附 近 确 定 隐 函 数 2 一 ， ， 并 写 出 z 一 ， 在 （ 0 ， 0 ） 处 的 泰 勒 公 式 （ 展 开 到 一 次 ） 。 题 2 · （ 分 ） 求 函 数 极 限 2 .limx+0 2 S1n 宅 COS 宅 ． 一 e 1 + J et2 dt 2.limx+0 ex—l 1 SIII 题 3 · （ 分 ） 回 答 下 列 问 题 1. 设 平 面 + + z ： 3 和 平 面 一 一 z + 2 ： 0 的 交 线 为 力 ， 求 过 点 （ 1 ， 2 ， 3 ） 且 与 直 线 力 垂 直 的 平 面 的 一 般 式 方 程 。 2 · 设 向 量 0 和 0 夹 角 为 鸶 ， 满 足 0 = 1 和 0 叫 = 2 ， 定 义 0 = （ 1 一 ） 0 和 庄 求 e [ 0 ， 1 ] 使 得 》 0 最 小 值 。 ' ， 旁 0 ， 讨 论 丆 0 ， 在 原 点 的 两 个 偏 导 题 4 · （ 川 分 ） 设 二 元 函 数 0 ， = 数 以 及 全 微 分 的 存 在 性 ， 如 存 在 求 出 其 值 ， 如 不 存 在 说 明 理 由 。 题 5 · 02 分 ） 求 0 ） = 2 一 2 一 6 一 一 1 ） 在 所 有 极 值 占 设 参 数 a > e ， 且 正 实 数 0 < < < 证 明 ： 一 > ln a(cos 一 题 6 · （ 川 分 ） 题 7 · 02 分 ） 求 0 ） = 02 一 2 刁 在 = 1 的 局 部 泰 勒 公 式 ， 并 计 算 尸 \" ） （ 1 ） ， 其 中 ” e N* 。 题 8 · （ 川 分 ） 设 歹 0 ） 是 在 闭 区 间 Q ] 定 义 的 函 数 ， 且 在 开 区 间 （ P ， Q ） 二 阶 可 导 ， 满 足 尸 0 ） 1 对 一 切 e @ Q ） 成 立 。 求 证 ： 存 在 图 像 = 0 ） 上 的 三 个 点 月@使 得 三 大 于 (Q-P)3 角 形 BC 面 积 16 1",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-XYT-FIN-Q02",
    "course": "calculus",
    "chapter": "limit",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2022-XYT-FIN",
    "paperTitle": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）",
    "questionNumber": 2,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 2 题 · 极限与连续",
    "source": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E6%9C%AB%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2022-xyt助教期末模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-xyt-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "极限与连续"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 末 模 拟 考 试 命 题 人 ： DARKO 2022 · 12 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 占 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 分 ） 证 明 方 程 一 2x + 一 + 沪 + z + sin 一 0 在 （ 0 ， 0 ， 0 ） 附 近 确 定 隐 函 数 2 一 ， ， 并 写 出 z 一 ， 在 （ 0 ， 0 ） 处 的 泰 勒 公 式 （ 展 开 到 一 次 ） 。 题 2 · （ 分 ） 求 函 数 极 限 2 .limx+0 2 S1n 宅 COS 宅 ． 一 e 1 + J et2 dt 2.limx+0 ex—l 1 SIII 题 3 · （ 分 ） 回 答 下 列 问 题 1. 设 平 面 + + z ： 3 和 平 面 一 一 z + 2 ： 0 的 交 线 为 力 ， 求 过 点 （ 1 ， 2 ， 3 ） 且 与 直 线 力 垂 直 的 平 面 的 一 般 式 方 程 。 2 · 设 向 量 0 和 0 夹 角 为 鸶 ， 满 足 0 = 1 和 0 叫 = 2 ， 定 义 0 = （ 1 一 ） 0 和 庄 求 e [ 0 ， 1 ] 使 得 》 0 最 小 值 。 ' ， 旁 0 ， 讨 论 丆 0 ， 在 原 点 的 两 个 偏 导 题 4 · （ 川 分 ） 设 二 元 函 数 0 ， = 数 以 及 全 微 分 的 存 在 性 ， 如 存 在 求 出 其 值 ， 如 不 存 在 说 明 理 由 。 题 5 · 02 分 ） 求 0 ） = 2 一 2 一 6 一 一 1 ） 在 所 有 极 值 占 设 参 数 a > e ， 且 正 实 数 0 < < < 证 明 ： 一 > ln a(cos 一 题 6 · （ 川 分 ） 题 7 · 02 分 ） 求 0 ） = 02 一 2 刁 在 = 1 的 局 部 泰 勒 公 式 ， 并 计 算 尸 \" ） （ 1 ） ， 其 中 ” e N* 。 题 8 · （ 川 分 ） 设 歹 0 ） 是 在 闭 区 间 Q ] 定 义 的 函 数 ， 且 在 开 区 间 （ P ， Q ） 二 阶 可 导 ， 满 足 尸 0 ） 1 对 一 切 e @ Q ） 成 立 。 求 证 ： 存 在 图 像 = 0 ） 上 的 三 个 点 月@使 得 三 大 于 (Q-P)3 角 形 BC 面 积 16 1",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-XYT-FIN-Q03",
    "course": "calculus",
    "chapter": "geometry",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2022-XYT-FIN",
    "paperTitle": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）",
    "questionNumber": 3,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 3 题 · 空间几何",
    "source": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E6%9C%AB%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2022-xyt助教期末模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-xyt-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "空间几何"
    ],
    "stem": "原卷第 3 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 末 模 拟 考 试 命 题 人 ： DARKO 2022 · 12 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 占 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 分 ） 证 明 方 程 一 2x + 一 + 沪 + z + sin 一 0 在 （ 0 ， 0 ， 0 ） 附 近 确 定 隐 函 数 2 一 ， ， 并 写 出 z 一 ， 在 （ 0 ， 0 ） 处 的 泰 勒 公 式 （ 展 开 到 一 次 ） 。 题 2 · （ 分 ） 求 函 数 极 限 2 .limx+0 2 S1n 宅 COS 宅 ． 一 e 1 + J et2 dt 2.limx+0 ex—l 1 SIII 题 3 · （ 分 ） 回 答 下 列 问 题 1. 设 平 面 + + z ： 3 和 平 面 一 一 z + 2 ： 0 的 交 线 为 力 ， 求 过 点 （ 1 ， 2 ， 3 ） 且 与 直 线 力 垂 直 的 平 面 的 一 般 式 方 程 。 2 · 设 向 量 0 和 0 夹 角 为 鸶 ， 满 足 0 = 1 和 0 叫 = 2 ， 定 义 0 = （ 1 一 ） 0 和 庄 求 e [ 0 ， 1 ] 使 得 》 0 最 小 值 。 ' ， 旁 0 ， 讨 论 丆 0 ， 在 原 点 的 两 个 偏 导 题 4 · （ 川 分 ） 设 二 元 函 数 0 ， = 数 以 及 全 微 分 的 存 在 性 ， 如 存 在 求 出 其 值 ， 如 不 存 在 说 明 理 由 。 题 5 · 02 分 ） 求 0 ） = 2 一 2 一 6 一 一 1 ） 在 所 有 极 值 占 设 参 数 a > e ， 且 正 实 数 0 < < < 证 明 ： 一 > ln a(cos 一 题 6 · （ 川 分 ） 题 7 · 02 分 ） 求 0 ） = 02 一 2 刁 在 = 1 的 局 部 泰 勒 公 式 ， 并 计 算 尸 \" ） （ 1 ） ， 其 中 ” e N* 。 题 8 · （ 川 分 ） 设 歹 0 ） 是 在 闭 区 间 Q ] 定 义 的 函 数 ， 且 在 开 区 间 （ P ， Q ） 二 阶 可 导 ， 满 足 尸 0 ） 1 对 一 切 e @ Q ） 成 立 。 求 证 ： 存 在 图 像 = 0 ） 上 的 三 个 点 月@使 得 三 大 于 (Q-P)3 角 形 BC 面 积 16 1",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-XYT-FIN-Q04",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2022-XYT-FIN",
    "paperTitle": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 4 题 · 多元微分",
    "source": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E6%9C%AB%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2022-xyt助教期末模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-xyt-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "多元微分"
    ],
    "stem": "原卷第 4 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 末 模 拟 考 试 命 题 人 ： DARKO 2022 · 12 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 占 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 分 ） 证 明 方 程 一 2x + 一 + 沪 + z + sin 一 0 在 （ 0 ， 0 ， 0 ） 附 近 确 定 隐 函 数 2 一 ， ， 并 写 出 z 一 ， 在 （ 0 ， 0 ） 处 的 泰 勒 公 式 （ 展 开 到 一 次 ） 。 题 2 · （ 分 ） 求 函 数 极 限 2 .limx+0 2 S1n 宅 COS 宅 ． 一 e 1 + J et2 dt 2.limx+0 ex—l 1 SIII 题 3 · （ 分 ） 回 答 下 列 问 题 1. 设 平 面 + + z ： 3 和 平 面 一 一 z + 2 ： 0 的 交 线 为 力 ， 求 过 点 （ 1 ， 2 ， 3 ） 且 与 直 线 力 垂 直 的 平 面 的 一 般 式 方 程 。 2 · 设 向 量 0 和 0 夹 角 为 鸶 ， 满 足 0 = 1 和 0 叫 = 2 ， 定 义 0 = （ 1 一 ） 0 和 庄 求 e [ 0 ， 1 ] 使 得 》 0 最 小 值 。 ' ， 旁 0 ， 讨 论 丆 0 ， 在 原 点 的 两 个 偏 导 题 4 · （ 川 分 ） 设 二 元 函 数 0 ， = 数 以 及 全 微 分 的 存 在 性 ， 如 存 在 求 出 其 值 ， 如 不 存 在 说 明 理 由 。 题 5 · 02 分 ） 求 0 ） = 2 一 2 一 6 一 一 1 ） 在 所 有 极 值 占 设 参 数 a > e ， 且 正 实 数 0 < < < 证 明 ： 一 > ln a(cos 一 题 6 · （ 川 分 ） 题 7 · 02 分 ） 求 0 ） = 02 一 2 刁 在 = 1 的 局 部 泰 勒 公 式 ， 并 计 算 尸 \" ） （ 1 ） ， 其 中 ” e N* 。 题 8 · （ 川 分 ） 设 歹 0 ） 是 在 闭 区 间 Q ] 定 义 的 函 数 ， 且 在 开 区 间 （ P ， Q ） 二 阶 可 导 ， 满 足 尸 0 ） 1 对 一 切 e @ Q ） 成 立 。 求 证 ： 存 在 图 像 = 0 ） 上 的 三 个 点 月@使 得 三 大 于 (Q-P)3 角 形 BC 面 积 16 1",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-XYT-FIN-Q05",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2022-XYT-FIN",
    "paperTitle": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 5 题 · 多元微分",
    "source": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E6%9C%AB%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2022-xyt助教期末模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-xyt-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "多元微分"
    ],
    "stem": "原卷第 5 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 末 模 拟 考 试 命 题 人 ： DARKO 2022 · 12 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 占 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 分 ） 证 明 方 程 一 2x + 一 + 沪 + z + sin 一 0 在 （ 0 ， 0 ， 0 ） 附 近 确 定 隐 函 数 2 一 ， ， 并 写 出 z 一 ， 在 （ 0 ， 0 ） 处 的 泰 勒 公 式 （ 展 开 到 一 次 ） 。 题 2 · （ 分 ） 求 函 数 极 限 2 .limx+0 2 S1n 宅 COS 宅 ． 一 e 1 + J et2 dt 2.limx+0 ex—l 1 SIII 题 3 · （ 分 ） 回 答 下 列 问 题 1. 设 平 面 + + z ： 3 和 平 面 一 一 z + 2 ： 0 的 交 线 为 力 ， 求 过 点 （ 1 ， 2 ， 3 ） 且 与 直 线 力 垂 直 的 平 面 的 一 般 式 方 程 。 2 · 设 向 量 0 和 0 夹 角 为 鸶 ， 满 足 0 = 1 和 0 叫 = 2 ， 定 义 0 = （ 1 一 ） 0 和 庄 求 e [ 0 ， 1 ] 使 得 》 0 最 小 值 。 ' ， 旁 0 ， 讨 论 丆 0 ， 在 原 点 的 两 个 偏 导 题 4 · （ 川 分 ） 设 二 元 函 数 0 ， = 数 以 及 全 微 分 的 存 在 性 ， 如 存 在 求 出 其 值 ， 如 不 存 在 说 明 理 由 。 题 5 · 02 分 ） 求 0 ） = 2 一 2 一 6 一 一 1 ） 在 所 有 极 值 占 设 参 数 a > e ， 且 正 实 数 0 < < < 证 明 ： 一 > ln a(cos 一 题 6 · （ 川 分 ） 题 7 · 02 分 ） 求 0 ） = 02 一 2 刁 在 = 1 的 局 部 泰 勒 公 式 ， 并 计 算 尸 \" ） （ 1 ） ， 其 中 ” e N* 。 题 8 · （ 川 分 ） 设 歹 0 ） 是 在 闭 区 间 Q ] 定 义 的 函 数 ， 且 在 开 区 间 （ P ， Q ） 二 阶 可 导 ， 满 足 尸 0 ） 1 对 一 切 e @ Q ） 成 立 。 求 证 ： 存 在 图 像 = 0 ） 上 的 三 个 点 月@使 得 三 大 于 (Q-P)3 角 形 BC 面 积 16 1",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-XYT-FIN-Q06",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2022-XYT-FIN",
    "paperTitle": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 6 题 · 综合证明",
    "source": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E6%9C%AB%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2022-xyt助教期末模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-xyt-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "综合证明"
    ],
    "stem": "原卷第 6 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 末 模 拟 考 试 命 题 人 ： DARKO 2022 · 12 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 占 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 分 ） 证 明 方 程 一 2x + 一 + 沪 + z + sin 一 0 在 （ 0 ， 0 ， 0 ） 附 近 确 定 隐 函 数 2 一 ， ， 并 写 出 z 一 ， 在 （ 0 ， 0 ） 处 的 泰 勒 公 式 （ 展 开 到 一 次 ） 。 题 2 · （ 分 ） 求 函 数 极 限 2 .limx+0 2 S1n 宅 COS 宅 ． 一 e 1 + J et2 dt 2.limx+0 ex—l 1 SIII 题 3 · （ 分 ） 回 答 下 列 问 题 1. 设 平 面 + + z ： 3 和 平 面 一 一 z + 2 ： 0 的 交 线 为 力 ， 求 过 点 （ 1 ， 2 ， 3 ） 且 与 直 线 力 垂 直 的 平 面 的 一 般 式 方 程 。 2 · 设 向 量 0 和 0 夹 角 为 鸶 ， 满 足 0 = 1 和 0 叫 = 2 ， 定 义 0 = （ 1 一 ） 0 和 庄 求 e [ 0 ， 1 ] 使 得 》 0 最 小 值 。 ' ， 旁 0 ， 讨 论 丆 0 ， 在 原 点 的 两 个 偏 导 题 4 · （ 川 分 ） 设 二 元 函 数 0 ， = 数 以 及 全 微 分 的 存 在 性 ， 如 存 在 求 出 其 值 ， 如 不 存 在 说 明 理 由 。 题 5 · 02 分 ） 求 0 ） = 2 一 2 一 6 一 一 1 ） 在 所 有 极 值 占 设 参 数 a > e ， 且 正 实 数 0 < < < 证 明 ： 一 > ln a(cos 一 题 6 · （ 川 分 ） 题 7 · 02 分 ） 求 0 ） = 02 一 2 刁 在 = 1 的 局 部 泰 勒 公 式 ， 并 计 算 尸 \" ） （ 1 ） ， 其 中 ” e N* 。 题 8 · （ 川 分 ） 设 歹 0 ） 是 在 闭 区 间 Q ] 定 义 的 函 数 ， 且 在 开 区 间 （ P ， Q ） 二 阶 可 导 ， 满 足 尸 0 ） 1 对 一 切 e @ Q ） 成 立 。 求 证 ： 存 在 图 像 = 0 ） 上 的 三 个 点 月@使 得 三 大 于 (Q-P)3 角 形 BC 面 积 16 1",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-XYT-FIN-Q07",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2022-XYT-FIN",
    "paperTitle": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 7 题 · 综合证明",
    "source": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E6%9C%AB%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2022-xyt助教期末模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-xyt-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "综合证明"
    ],
    "stem": "原卷第 7 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 末 模 拟 考 试 命 题 人 ： DARKO 2022 · 12 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 占 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 分 ） 证 明 方 程 一 2x + 一 + 沪 + z + sin 一 0 在 （ 0 ， 0 ， 0 ） 附 近 确 定 隐 函 数 2 一 ， ， 并 写 出 z 一 ， 在 （ 0 ， 0 ） 处 的 泰 勒 公 式 （ 展 开 到 一 次 ） 。 题 2 · （ 分 ） 求 函 数 极 限 2 .limx+0 2 S1n 宅 COS 宅 ． 一 e 1 + J et2 dt 2.limx+0 ex—l 1 SIII 题 3 · （ 分 ） 回 答 下 列 问 题 1. 设 平 面 + + z ： 3 和 平 面 一 一 z + 2 ： 0 的 交 线 为 力 ， 求 过 点 （ 1 ， 2 ， 3 ） 且 与 直 线 力 垂 直 的 平 面 的 一 般 式 方 程 。 2 · 设 向 量 0 和 0 夹 角 为 鸶 ， 满 足 0 = 1 和 0 叫 = 2 ， 定 义 0 = （ 1 一 ） 0 和 庄 求 e [ 0 ， 1 ] 使 得 》 0 最 小 值 。 ' ， 旁 0 ， 讨 论 丆 0 ， 在 原 点 的 两 个 偏 导 题 4 · （ 川 分 ） 设 二 元 函 数 0 ， = 数 以 及 全 微 分 的 存 在 性 ， 如 存 在 求 出 其 值 ， 如 不 存 在 说 明 理 由 。 题 5 · 02 分 ） 求 0 ） = 2 一 2 一 6 一 一 1 ） 在 所 有 极 值 占 设 参 数 a > e ， 且 正 实 数 0 < < < 证 明 ： 一 > ln a(cos 一 题 6 · （ 川 分 ） 题 7 · 02 分 ） 求 0 ） = 02 一 2 刁 在 = 1 的 局 部 泰 勒 公 式 ， 并 计 算 尸 \" ） （ 1 ） ， 其 中 ” e N* 。 题 8 · （ 川 分 ） 设 歹 0 ） 是 在 闭 区 间 Q ] 定 义 的 函 数 ， 且 在 开 区 间 （ P ， Q ） 二 阶 可 导 ， 满 足 尸 0 ） 1 对 一 切 e @ Q ） 成 立 。 求 证 ： 存 在 图 像 = 0 ） 上 的 三 个 点 月@使 得 三 大 于 (Q-P)3 角 形 BC 面 积 16 1",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B1-2022-XYT-FIN-Q08",
    "course": "calculus",
    "chapter": "applications",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B1-2022-XYT-FIN",
    "paperTitle": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 8 题 · 综合证明",
    "source": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E6%9C%AB%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2022-xyt助教期末模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b1-2022-xyt-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "",
    "solutionKind": "",
    "tags": [
      "综合证明"
    ],
    "stem": "原卷第 8 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "2022 秋 季 高 等 数 学 B 期 末 模 拟 考 试 命 题 人 ： DARKO 2022 · 12 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 占 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 分 ） 证 明 方 程 一 2x + 一 + 沪 + z + sin 一 0 在 （ 0 ， 0 ， 0 ） 附 近 确 定 隐 函 数 2 一 ， ， 并 写 出 z 一 ， 在 （ 0 ， 0 ） 处 的 泰 勒 公 式 （ 展 开 到 一 次 ） 。 题 2 · （ 分 ） 求 函 数 极 限 2 .limx+0 2 S1n 宅 COS 宅 ． 一 e 1 + J et2 dt 2.limx+0 ex—l 1 SIII 题 3 · （ 分 ） 回 答 下 列 问 题 1. 设 平 面 + + z ： 3 和 平 面 一 一 z + 2 ： 0 的 交 线 为 力 ， 求 过 点 （ 1 ， 2 ， 3 ） 且 与 直 线 力 垂 直 的 平 面 的 一 般 式 方 程 。 2 · 设 向 量 0 和 0 夹 角 为 鸶 ， 满 足 0 = 1 和 0 叫 = 2 ， 定 义 0 = （ 1 一 ） 0 和 庄 求 e [ 0 ， 1 ] 使 得 》 0 最 小 值 。 ' ， 旁 0 ， 讨 论 丆 0 ， 在 原 点 的 两 个 偏 导 题 4 · （ 川 分 ） 设 二 元 函 数 0 ， = 数 以 及 全 微 分 的 存 在 性 ， 如 存 在 求 出 其 值 ， 如 不 存 在 说 明 理 由 。 题 5 · 02 分 ） 求 0 ） = 2 一 2 一 6 一 一 1 ） 在 所 有 极 值 占 设 参 数 a > e ， 且 正 实 数 0 < < < 证 明 ： 一 > ln a(cos 一 题 6 · （ 川 分 ） 题 7 · 02 分 ） 求 0 ） = 02 一 2 刁 在 = 1 的 局 部 泰 勒 公 式 ， 并 计 算 尸 \" ） （ 1 ） ， 其 中 ” e N* 。 题 8 · （ 川 分 ） 设 歹 0 ） 是 在 闭 区 间 Q ] 定 义 的 函 数 ， 且 在 开 区 间 （ P ， Q ） 二 阶 可 导 ， 满 足 尸 0 ） 1 对 一 切 e @ Q ） 成 立 。 求 证 ： 存 在 图 像 = 0 ） 上 的 三 个 点 月@使 得 三 大 于 (Q-P)3 角 形 BC 面 积 16 1",
    "answer": "暂未找到可逐题对应的公开文字解答。",
    "steps": [],
    "analysis": "本题先提供可检索的原卷大题入口；独立作答后可对照原卷及后续校对解析。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-MID-Q01",
    "course": "calculus",
    "chapter": "multiple",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2021-MID",
    "paperTitle": "2021 高数B2 期中",
    "questionNumber": 1,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 1 题 · 重积分",
    "source": "2021 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "重积分"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 20 / 21 学 年 第 二 学 期 高 等 数 学 (B) 期 中 试 题 1 · （ 1 0 分 ） 计 算 二 重 积 分 ： 2 · （ 10 分 ） 计 算 三 重 积 分 ： 《 n （ 1 + + )dxdy, 酽 + 2 ） dV, Q ： 0 孓 之 孓 x2 + 孓 1 · 3 · （ 1 0 分 ） 设 曲 线 0 为 椭 圆 / 16 + / 9 一 1 沿 逆 时 针 方 向 。 计 算 曲 线 积 分 ： 2 2 4 · （ 1 0 分 ） 计 算 曲 面 积 分 ： 其 中 s 为 圆 锥 面 之 = + 被 柱 面 + = 1 截 下 部 分 。 5 · （ 15 分 ） 计 算 曲 面 积 分 ： d 之 + ydzdx + zdxdy, 其 中 S 为 抛 物 面 之 一 + 俨 被 平 面 之 = 4 所 截 部 分 的 外 侧 · 6 · （ 10 分 ） 求 下 面 常 微 分 方 程 的 所 有 解 ： 7 · （ 15 分 ） 求 下 面 常 微 分 方 程 的 通 解 ： ／ 8 · （ 1 0 分 ） 设 平 面 有 界 闭 区 域 刀 为 = XY + 3x + 2 + 6 · 一 4 + 3 一 4 产 2 2 刀 = 0 ） lR2 + 孓 1 2 a, b > 0 ， 设 曲 线 为 刀 的 边 界 ， 函 数 尸 0 ， 亦 Q(x 在 刀 上 有 连 续 的 一 阶 偏 导 数 。 记 F = @ Q) ， n 为 曲 线 力 的 单 位 外 法 向 量 。 证 明 ： F ， n ds L+ 9 · （ 1 0 分 ） 设 丆 0 ） 为 上 的 连 续 函 数 。 证 明 ： 其 中 s 为 单 位 球 面 + + 霹 DP 2 丌 DQ dxdy. 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-MID-Q02",
    "course": "calculus",
    "chapter": "multiple",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2021-MID",
    "paperTitle": "2021 高数B2 期中",
    "questionNumber": 2,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 2 题 · 重积分",
    "source": "2021 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "重积分"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 20 / 21 学 年 第 二 学 期 高 等 数 学 (B) 期 中 试 题 1 · （ 1 0 分 ） 计 算 二 重 积 分 ： 2 · （ 10 分 ） 计 算 三 重 积 分 ： 《 n （ 1 + + )dxdy, 酽 + 2 ） dV, Q ： 0 孓 之 孓 x2 + 孓 1 · 3 · （ 1 0 分 ） 设 曲 线 0 为 椭 圆 / 16 + / 9 一 1 沿 逆 时 针 方 向 。 计 算 曲 线 积 分 ： 2 2 4 · （ 1 0 分 ） 计 算 曲 面 积 分 ： 其 中 s 为 圆 锥 面 之 = + 被 柱 面 + = 1 截 下 部 分 。 5 · （ 15 分 ） 计 算 曲 面 积 分 ： d 之 + ydzdx + zdxdy, 其 中 S 为 抛 物 面 之 一 + 俨 被 平 面 之 = 4 所 截 部 分 的 外 侧 · 6 · （ 10 分 ） 求 下 面 常 微 分 方 程 的 所 有 解 ： 7 · （ 15 分 ） 求 下 面 常 微 分 方 程 的 通 解 ： ／ 8 · （ 1 0 分 ） 设 平 面 有 界 闭 区 域 刀 为 = XY + 3x + 2 + 6 · 一 4 + 3 一 4 产 2 2 刀 = 0 ） lR2 + 孓 1 2 a, b > 0 ， 设 曲 线 为 刀 的 边 界 ， 函 数 尸 0 ， 亦 Q(x 在 刀 上 有 连 续 的 一 阶 偏 导 数 。 记 F = @ Q) ， n 为 曲 线 力 的 单 位 外 法 向 量 。 证 明 ： F ， n ds L+ 9 · （ 1 0 分 ） 设 丆 0 ） 为 上 的 连 续 函 数 。 证 明 ： 其 中 s 为 单 位 球 面 + + 霹 DP 2 丌 DQ dxdy. 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-MID-Q03",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2021-MID",
    "paperTitle": "2021 高数B2 期中",
    "questionNumber": 3,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 3 题 · 线面积分",
    "source": "2021 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 3 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 20 / 21 学 年 第 二 学 期 高 等 数 学 (B) 期 中 试 题 1 · （ 1 0 分 ） 计 算 二 重 积 分 ： 2 · （ 10 分 ） 计 算 三 重 积 分 ： 《 n （ 1 + + )dxdy, 酽 + 2 ） dV, Q ： 0 孓 之 孓 x2 + 孓 1 · 3 · （ 1 0 分 ） 设 曲 线 0 为 椭 圆 / 16 + / 9 一 1 沿 逆 时 针 方 向 。 计 算 曲 线 积 分 ： 2 2 4 · （ 1 0 分 ） 计 算 曲 面 积 分 ： 其 中 s 为 圆 锥 面 之 = + 被 柱 面 + = 1 截 下 部 分 。 5 · （ 15 分 ） 计 算 曲 面 积 分 ： d 之 + ydzdx + zdxdy, 其 中 S 为 抛 物 面 之 一 + 俨 被 平 面 之 = 4 所 截 部 分 的 外 侧 · 6 · （ 10 分 ） 求 下 面 常 微 分 方 程 的 所 有 解 ： 7 · （ 15 分 ） 求 下 面 常 微 分 方 程 的 通 解 ： ／ 8 · （ 1 0 分 ） 设 平 面 有 界 闭 区 域 刀 为 = XY + 3x + 2 + 6 · 一 4 + 3 一 4 产 2 2 刀 = 0 ） lR2 + 孓 1 2 a, b > 0 ， 设 曲 线 为 刀 的 边 界 ， 函 数 尸 0 ， 亦 Q(x 在 刀 上 有 连 续 的 一 阶 偏 导 数 。 记 F = @ Q) ， n 为 曲 线 力 的 单 位 外 法 向 量 。 证 明 ： F ， n ds L+ 9 · （ 1 0 分 ） 设 丆 0 ） 为 上 的 连 续 函 数 。 证 明 ： 其 中 s 为 单 位 球 面 + + 霹 DP 2 丌 DQ dxdy. 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-MID-Q04",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2021-MID",
    "paperTitle": "2021 高数B2 期中",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 4 题 · 线面积分",
    "source": "2021 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 4 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 20 / 21 学 年 第 二 学 期 高 等 数 学 (B) 期 中 试 题 1 · （ 1 0 分 ） 计 算 二 重 积 分 ： 2 · （ 10 分 ） 计 算 三 重 积 分 ： 《 n （ 1 + + )dxdy, 酽 + 2 ） dV, Q ： 0 孓 之 孓 x2 + 孓 1 · 3 · （ 1 0 分 ） 设 曲 线 0 为 椭 圆 / 16 + / 9 一 1 沿 逆 时 针 方 向 。 计 算 曲 线 积 分 ： 2 2 4 · （ 1 0 分 ） 计 算 曲 面 积 分 ： 其 中 s 为 圆 锥 面 之 = + 被 柱 面 + = 1 截 下 部 分 。 5 · （ 15 分 ） 计 算 曲 面 积 分 ： d 之 + ydzdx + zdxdy, 其 中 S 为 抛 物 面 之 一 + 俨 被 平 面 之 = 4 所 截 部 分 的 外 侧 · 6 · （ 10 分 ） 求 下 面 常 微 分 方 程 的 所 有 解 ： 7 · （ 15 分 ） 求 下 面 常 微 分 方 程 的 通 解 ： ／ 8 · （ 1 0 分 ） 设 平 面 有 界 闭 区 域 刀 为 = XY + 3x + 2 + 6 · 一 4 + 3 一 4 产 2 2 刀 = 0 ） lR2 + 孓 1 2 a, b > 0 ， 设 曲 线 为 刀 的 边 界 ， 函 数 尸 0 ， 亦 Q(x 在 刀 上 有 连 续 的 一 阶 偏 导 数 。 记 F = @ Q) ， n 为 曲 线 力 的 单 位 外 法 向 量 。 证 明 ： F ， n ds L+ 9 · （ 1 0 分 ） 设 丆 0 ） 为 上 的 连 续 函 数 。 证 明 ： 其 中 s 为 单 位 球 面 + + 霹 DP 2 丌 DQ dxdy. 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-MID-Q05",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2021-MID",
    "paperTitle": "2021 高数B2 期中",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 5 题 · 线面积分",
    "source": "2021 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 5 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 20 / 21 学 年 第 二 学 期 高 等 数 学 (B) 期 中 试 题 1 · （ 1 0 分 ） 计 算 二 重 积 分 ： 2 · （ 10 分 ） 计 算 三 重 积 分 ： 《 n （ 1 + + )dxdy, 酽 + 2 ） dV, Q ： 0 孓 之 孓 x2 + 孓 1 · 3 · （ 1 0 分 ） 设 曲 线 0 为 椭 圆 / 16 + / 9 一 1 沿 逆 时 针 方 向 。 计 算 曲 线 积 分 ： 2 2 4 · （ 1 0 分 ） 计 算 曲 面 积 分 ： 其 中 s 为 圆 锥 面 之 = + 被 柱 面 + = 1 截 下 部 分 。 5 · （ 15 分 ） 计 算 曲 面 积 分 ： d 之 + ydzdx + zdxdy, 其 中 S 为 抛 物 面 之 一 + 俨 被 平 面 之 = 4 所 截 部 分 的 外 侧 · 6 · （ 10 分 ） 求 下 面 常 微 分 方 程 的 所 有 解 ： 7 · （ 15 分 ） 求 下 面 常 微 分 方 程 的 通 解 ： ／ 8 · （ 1 0 分 ） 设 平 面 有 界 闭 区 域 刀 为 = XY + 3x + 2 + 6 · 一 4 + 3 一 4 产 2 2 刀 = 0 ） lR2 + 孓 1 2 a, b > 0 ， 设 曲 线 为 刀 的 边 界 ， 函 数 尸 0 ， 亦 Q(x 在 刀 上 有 连 续 的 一 阶 偏 导 数 。 记 F = @ Q) ， n 为 曲 线 力 的 单 位 外 法 向 量 。 证 明 ： F ， n ds L+ 9 · （ 1 0 分 ） 设 丆 0 ） 为 上 的 连 续 函 数 。 证 明 ： 其 中 s 为 单 位 球 面 + + 霹 DP 2 丌 DQ dxdy. 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-MID-Q06",
    "course": "calculus",
    "chapter": "ode",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2021-MID",
    "paperTitle": "2021 高数B2 期中",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 6 题 · 微分方程",
    "source": "2021 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "微分方程"
    ],
    "stem": "原卷第 6 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 20 / 21 学 年 第 二 学 期 高 等 数 学 (B) 期 中 试 题 1 · （ 1 0 分 ） 计 算 二 重 积 分 ： 2 · （ 10 分 ） 计 算 三 重 积 分 ： 《 n （ 1 + + )dxdy, 酽 + 2 ） dV, Q ： 0 孓 之 孓 x2 + 孓 1 · 3 · （ 1 0 分 ） 设 曲 线 0 为 椭 圆 / 16 + / 9 一 1 沿 逆 时 针 方 向 。 计 算 曲 线 积 分 ： 2 2 4 · （ 1 0 分 ） 计 算 曲 面 积 分 ： 其 中 s 为 圆 锥 面 之 = + 被 柱 面 + = 1 截 下 部 分 。 5 · （ 15 分 ） 计 算 曲 面 积 分 ： d 之 + ydzdx + zdxdy, 其 中 S 为 抛 物 面 之 一 + 俨 被 平 面 之 = 4 所 截 部 分 的 外 侧 · 6 · （ 10 分 ） 求 下 面 常 微 分 方 程 的 所 有 解 ： 7 · （ 15 分 ） 求 下 面 常 微 分 方 程 的 通 解 ： ／ 8 · （ 1 0 分 ） 设 平 面 有 界 闭 区 域 刀 为 = XY + 3x + 2 + 6 · 一 4 + 3 一 4 产 2 2 刀 = 0 ） lR2 + 孓 1 2 a, b > 0 ， 设 曲 线 为 刀 的 边 界 ， 函 数 尸 0 ， 亦 Q(x 在 刀 上 有 连 续 的 一 阶 偏 导 数 。 记 F = @ Q) ， n 为 曲 线 力 的 单 位 外 法 向 量 。 证 明 ： F ， n ds L+ 9 · （ 1 0 分 ） 设 丆 0 ） 为 上 的 连 续 函 数 。 证 明 ： 其 中 s 为 单 位 球 面 + + 霹 DP 2 丌 DQ dxdy. 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-MID-Q07",
    "course": "calculus",
    "chapter": "ode",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2021-MID",
    "paperTitle": "2021 高数B2 期中",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 7 题 · 微分方程",
    "source": "2021 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "微分方程"
    ],
    "stem": "原卷第 7 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 20 / 21 学 年 第 二 学 期 高 等 数 学 (B) 期 中 试 题 1 · （ 1 0 分 ） 计 算 二 重 积 分 ： 2 · （ 10 分 ） 计 算 三 重 积 分 ： 《 n （ 1 + + )dxdy, 酽 + 2 ） dV, Q ： 0 孓 之 孓 x2 + 孓 1 · 3 · （ 1 0 分 ） 设 曲 线 0 为 椭 圆 / 16 + / 9 一 1 沿 逆 时 针 方 向 。 计 算 曲 线 积 分 ： 2 2 4 · （ 1 0 分 ） 计 算 曲 面 积 分 ： 其 中 s 为 圆 锥 面 之 = + 被 柱 面 + = 1 截 下 部 分 。 5 · （ 15 分 ） 计 算 曲 面 积 分 ： d 之 + ydzdx + zdxdy, 其 中 S 为 抛 物 面 之 一 + 俨 被 平 面 之 = 4 所 截 部 分 的 外 侧 · 6 · （ 10 分 ） 求 下 面 常 微 分 方 程 的 所 有 解 ： 7 · （ 15 分 ） 求 下 面 常 微 分 方 程 的 通 解 ： ／ 8 · （ 1 0 分 ） 设 平 面 有 界 闭 区 域 刀 为 = XY + 3x + 2 + 6 · 一 4 + 3 一 4 产 2 2 刀 = 0 ） lR2 + 孓 1 2 a, b > 0 ， 设 曲 线 为 刀 的 边 界 ， 函 数 尸 0 ， 亦 Q(x 在 刀 上 有 连 续 的 一 阶 偏 导 数 。 记 F = @ Q) ， n 为 曲 线 力 的 单 位 外 法 向 量 。 证 明 ： F ， n ds L+ 9 · （ 1 0 分 ） 设 丆 0 ） 为 上 的 连 续 函 数 。 证 明 ： 其 中 s 为 单 位 球 面 + + 霹 DP 2 丌 DQ dxdy. 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-MID-Q08",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2021-MID",
    "paperTitle": "2021 高数B2 期中",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 8 题 · 线面积分",
    "source": "2021 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 8 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 20 / 21 学 年 第 二 学 期 高 等 数 学 (B) 期 中 试 题 1 · （ 1 0 分 ） 计 算 二 重 积 分 ： 2 · （ 10 分 ） 计 算 三 重 积 分 ： 《 n （ 1 + + )dxdy, 酽 + 2 ） dV, Q ： 0 孓 之 孓 x2 + 孓 1 · 3 · （ 1 0 分 ） 设 曲 线 0 为 椭 圆 / 16 + / 9 一 1 沿 逆 时 针 方 向 。 计 算 曲 线 积 分 ： 2 2 4 · （ 1 0 分 ） 计 算 曲 面 积 分 ： 其 中 s 为 圆 锥 面 之 = + 被 柱 面 + = 1 截 下 部 分 。 5 · （ 15 分 ） 计 算 曲 面 积 分 ： d 之 + ydzdx + zdxdy, 其 中 S 为 抛 物 面 之 一 + 俨 被 平 面 之 = 4 所 截 部 分 的 外 侧 · 6 · （ 10 分 ） 求 下 面 常 微 分 方 程 的 所 有 解 ： 7 · （ 15 分 ） 求 下 面 常 微 分 方 程 的 通 解 ： ／ 8 · （ 1 0 分 ） 设 平 面 有 界 闭 区 域 刀 为 = XY + 3x + 2 + 6 · 一 4 + 3 一 4 产 2 2 刀 = 0 ） lR2 + 孓 1 2 a, b > 0 ， 设 曲 线 为 刀 的 边 界 ， 函 数 尸 0 ， 亦 Q(x 在 刀 上 有 连 续 的 一 阶 偏 导 数 。 记 F = @ Q) ， n 为 曲 线 力 的 单 位 外 法 向 量 。 证 明 ： F ， n ds L+ 9 · （ 1 0 分 ） 设 丆 0 ） 为 上 的 连 续 函 数 。 证 明 ： 其 中 s 为 单 位 球 面 + + 霹 DP 2 丌 DQ dxdy. 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-MID-Q09",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2021-MID",
    "paperTitle": "2021 高数B2 期中",
    "questionNumber": 9,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 9 题 · 线面积分",
    "source": "2021 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 9 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 20 / 21 学 年 第 二 学 期 高 等 数 学 (B) 期 中 试 题 1 · （ 1 0 分 ） 计 算 二 重 积 分 ： 2 · （ 10 分 ） 计 算 三 重 积 分 ： 《 n （ 1 + + )dxdy, 酽 + 2 ） dV, Q ： 0 孓 之 孓 x2 + 孓 1 · 3 · （ 1 0 分 ） 设 曲 线 0 为 椭 圆 / 16 + / 9 一 1 沿 逆 时 针 方 向 。 计 算 曲 线 积 分 ： 2 2 4 · （ 1 0 分 ） 计 算 曲 面 积 分 ： 其 中 s 为 圆 锥 面 之 = + 被 柱 面 + = 1 截 下 部 分 。 5 · （ 15 分 ） 计 算 曲 面 积 分 ： d 之 + ydzdx + zdxdy, 其 中 S 为 抛 物 面 之 一 + 俨 被 平 面 之 = 4 所 截 部 分 的 外 侧 · 6 · （ 10 分 ） 求 下 面 常 微 分 方 程 的 所 有 解 ： 7 · （ 15 分 ） 求 下 面 常 微 分 方 程 的 通 解 ： ／ 8 · （ 1 0 分 ） 设 平 面 有 界 闭 区 域 刀 为 = XY + 3x + 2 + 6 · 一 4 + 3 一 4 产 2 2 刀 = 0 ） lR2 + 孓 1 2 a, b > 0 ， 设 曲 线 为 刀 的 边 界 ， 函 数 尸 0 ， 亦 Q(x 在 刀 上 有 连 续 的 一 阶 偏 导 数 。 记 F = @ Q) ， n 为 曲 线 力 的 单 位 外 法 向 量 。 证 明 ： F ， n ds L+ 9 · （ 1 0 分 ） 设 丆 0 ） 为 上 的 连 续 函 数 。 证 明 ： 其 中 s 为 单 位 球 面 + + 霹 DP 2 丌 DQ dxdy. 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-XYT-MID-Q01",
    "course": "calculus",
    "chapter": "multiple",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-XYT-MID",
    "paperTitle": "2022 高数B2 期中 · 谢彦桐模拟",
    "questionNumber": 1,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 1 题 · 重积分",
    "source": "2022 高数B2 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E4%B8%AD%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "重积分"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 高 等 数 学 B 第 一 次 模 拟 考 试 命 题 人 ： 谢 彦 桐 北 京 大 学 数 学 科 学 学 院 April 1 ， 2022 说 明 ： 题 目 1 一 3 和 5 一 8 各 10 分 ， 题 4 题 9 各 15 分 题 1 · 计 算 二 重 积 分 = f 气 在 + d 司 佑 其 中 刀 是 由 直 线 = 1 = = 2x 围 成 区 1 dxdydz, 其 中 Q 是 球 x2 + 沪 + 2xo 题 2 · 计 算 三 重 积 分 ： fff Q 宅 2 + 2 + 22 dy-dx 其 中 力 是 圆 周 + 一 一 0 在 0 的 部 分 2 题 3 · 计 算 第 二 型 曲 线 积 分 丆 沿 逆 时 针 方 向 。 = ffs 0 一 z)dydz + x2dzdx + 2 + (z)dxdy, 其 中 S 是 题 4 · 计 算 第 二 型 曲 面 积 分 丆 球 面 + + 霹 = 5 在 z 1 的 部 分 ， 取 外 侧 。 题 5 · 求 解 常 微 分 方 程 / + 2 = 满 足 （ 丌 ） = ± 的 特 解 。 题 6 · 求 解 常 微 分 方 程 通 解 + 2 = 3 + 4 sin 2x 。 2 = a2 和 2 + 2 = a2 相 交 得 到 的 区 域 为 Q ， Q 在 题 7 · 参 数 a > 0 ， 设 空 间 中 的 圆 柱 + z 第 一 卦 限 的 部 分 如 图 所 示 （ Q 在 八 个 卦 限 的 部 分 都 需 要 考 虑 ） ， 求 Q 的 体 积 。 题 8 · 设 是 闭 矩 形 刀 = @， b] × [ c 刘 上 的 连 续 函 数 ， 在 刀 上 存 在 连 续 的 二 阶 偏 导 数 ， 并 且 0 ， 一 0 对 0 ， 成 立 ， 证 明 ： 一 0 da 一 0 da 题 9 · 在 如 下 的 常 微 分 方 程 我 们 想 求 解 定 义 在 闭 区 间 [ 0 ， 羽 的 函 数 ： 国 + № 国 = 0 ， （ 2 ） 乛 “ 气 0 ） + cou(()) = b1d(L) + b2U(L) = 0 ， 其 中 参 数 ， ， bl ， b2 ， 力 都 是 给 定 的 函 数 。 对 于 大 多 数 /\\ 上 述 常 微 分 方 程 并 没 有 解 。 如 果 对 某 些 入 上 述 常 微 分 方 程 存 在 不 恒 等 于 0 的 解 ， 我 们 称 /\\ 为 一 个 本 征 值 ， 对 应 的 非 零 解 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-XYT-MID-Q02",
    "course": "calculus",
    "chapter": "multiple",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-XYT-MID",
    "paperTitle": "2022 高数B2 期中 · 谢彦桐模拟",
    "questionNumber": 2,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 2 题 · 重积分",
    "source": "2022 高数B2 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E4%B8%AD%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "重积分"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 高 等 数 学 B 第 一 次 模 拟 考 试 命 题 人 ： 谢 彦 桐 北 京 大 学 数 学 科 学 学 院 April 1 ， 2022 说 明 ： 题 目 1 一 3 和 5 一 8 各 10 分 ， 题 4 题 9 各 15 分 题 1 · 计 算 二 重 积 分 = f 气 在 + d 司 佑 其 中 刀 是 由 直 线 = 1 = = 2x 围 成 区 1 dxdydz, 其 中 Q 是 球 x2 + 沪 + 2xo 题 2 · 计 算 三 重 积 分 ： fff Q 宅 2 + 2 + 22 dy-dx 其 中 力 是 圆 周 + 一 一 0 在 0 的 部 分 2 题 3 · 计 算 第 二 型 曲 线 积 分 丆 沿 逆 时 针 方 向 。 = ffs 0 一 z)dydz + x2dzdx + 2 + (z)dxdy, 其 中 S 是 题 4 · 计 算 第 二 型 曲 面 积 分 丆 球 面 + + 霹 = 5 在 z 1 的 部 分 ， 取 外 侧 。 题 5 · 求 解 常 微 分 方 程 / + 2 = 满 足 （ 丌 ） = ± 的 特 解 。 题 6 · 求 解 常 微 分 方 程 通 解 + 2 = 3 + 4 sin 2x 。 2 = a2 和 2 + 2 = a2 相 交 得 到 的 区 域 为 Q ， Q 在 题 7 · 参 数 a > 0 ， 设 空 间 中 的 圆 柱 + z 第 一 卦 限 的 部 分 如 图 所 示 （ Q 在 八 个 卦 限 的 部 分 都 需 要 考 虑 ） ， 求 Q 的 体 积 。 题 8 · 设 是 闭 矩 形 刀 = @， b] × [ c 刘 上 的 连 续 函 数 ， 在 刀 上 存 在 连 续 的 二 阶 偏 导 数 ， 并 且 0 ， 一 0 对 0 ， 成 立 ， 证 明 ： 一 0 da 一 0 da 题 9 · 在 如 下 的 常 微 分 方 程 我 们 想 求 解 定 义 在 闭 区 间 [ 0 ， 羽 的 函 数 ： 国 + № 国 = 0 ， （ 2 ） 乛 “ 气 0 ） + cou(()) = b1d(L) + b2U(L) = 0 ， 其 中 参 数 ， ， bl ， b2 ， 力 都 是 给 定 的 函 数 。 对 于 大 多 数 /\\ 上 述 常 微 分 方 程 并 没 有 解 。 如 果 对 某 些 入 上 述 常 微 分 方 程 存 在 不 恒 等 于 0 的 解 ， 我 们 称 /\\ 为 一 个 本 征 值 ， 对 应 的 非 零 解 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-XYT-MID-Q03",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-XYT-MID",
    "paperTitle": "2022 高数B2 期中 · 谢彦桐模拟",
    "questionNumber": 3,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 3 题 · 线面积分",
    "source": "2022 高数B2 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E4%B8%AD%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 3 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 高 等 数 学 B 第 一 次 模 拟 考 试 命 题 人 ： 谢 彦 桐 北 京 大 学 数 学 科 学 学 院 April 1 ， 2022 说 明 ： 题 目 1 一 3 和 5 一 8 各 10 分 ， 题 4 题 9 各 15 分 题 1 · 计 算 二 重 积 分 = f 气 在 + d 司 佑 其 中 刀 是 由 直 线 = 1 = = 2x 围 成 区 1 dxdydz, 其 中 Q 是 球 x2 + 沪 + 2xo 题 2 · 计 算 三 重 积 分 ： fff Q 宅 2 + 2 + 22 dy-dx 其 中 力 是 圆 周 + 一 一 0 在 0 的 部 分 2 题 3 · 计 算 第 二 型 曲 线 积 分 丆 沿 逆 时 针 方 向 。 = ffs 0 一 z)dydz + x2dzdx + 2 + (z)dxdy, 其 中 S 是 题 4 · 计 算 第 二 型 曲 面 积 分 丆 球 面 + + 霹 = 5 在 z 1 的 部 分 ， 取 外 侧 。 题 5 · 求 解 常 微 分 方 程 / + 2 = 满 足 （ 丌 ） = ± 的 特 解 。 题 6 · 求 解 常 微 分 方 程 通 解 + 2 = 3 + 4 sin 2x 。 2 = a2 和 2 + 2 = a2 相 交 得 到 的 区 域 为 Q ， Q 在 题 7 · 参 数 a > 0 ， 设 空 间 中 的 圆 柱 + z 第 一 卦 限 的 部 分 如 图 所 示 （ Q 在 八 个 卦 限 的 部 分 都 需 要 考 虑 ） ， 求 Q 的 体 积 。 题 8 · 设 是 闭 矩 形 刀 = @， b] × [ c 刘 上 的 连 续 函 数 ， 在 刀 上 存 在 连 续 的 二 阶 偏 导 数 ， 并 且 0 ， 一 0 对 0 ， 成 立 ， 证 明 ： 一 0 da 一 0 da 题 9 · 在 如 下 的 常 微 分 方 程 我 们 想 求 解 定 义 在 闭 区 间 [ 0 ， 羽 的 函 数 ： 国 + № 国 = 0 ， （ 2 ） 乛 “ 气 0 ） + cou(()) = b1d(L) + b2U(L) = 0 ， 其 中 参 数 ， ， bl ， b2 ， 力 都 是 给 定 的 函 数 。 对 于 大 多 数 /\\ 上 述 常 微 分 方 程 并 没 有 解 。 如 果 对 某 些 入 上 述 常 微 分 方 程 存 在 不 恒 等 于 0 的 解 ， 我 们 称 /\\ 为 一 个 本 征 值 ， 对 应 的 非 零 解 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-XYT-MID-Q04",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-XYT-MID",
    "paperTitle": "2022 高数B2 期中 · 谢彦桐模拟",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 4 题 · 线面积分",
    "source": "2022 高数B2 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E4%B8%AD%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 4 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 高 等 数 学 B 第 一 次 模 拟 考 试 命 题 人 ： 谢 彦 桐 北 京 大 学 数 学 科 学 学 院 April 1 ， 2022 说 明 ： 题 目 1 一 3 和 5 一 8 各 10 分 ， 题 4 题 9 各 15 分 题 1 · 计 算 二 重 积 分 = f 气 在 + d 司 佑 其 中 刀 是 由 直 线 = 1 = = 2x 围 成 区 1 dxdydz, 其 中 Q 是 球 x2 + 沪 + 2xo 题 2 · 计 算 三 重 积 分 ： fff Q 宅 2 + 2 + 22 dy-dx 其 中 力 是 圆 周 + 一 一 0 在 0 的 部 分 2 题 3 · 计 算 第 二 型 曲 线 积 分 丆 沿 逆 时 针 方 向 。 = ffs 0 一 z)dydz + x2dzdx + 2 + (z)dxdy, 其 中 S 是 题 4 · 计 算 第 二 型 曲 面 积 分 丆 球 面 + + 霹 = 5 在 z 1 的 部 分 ， 取 外 侧 。 题 5 · 求 解 常 微 分 方 程 / + 2 = 满 足 （ 丌 ） = ± 的 特 解 。 题 6 · 求 解 常 微 分 方 程 通 解 + 2 = 3 + 4 sin 2x 。 2 = a2 和 2 + 2 = a2 相 交 得 到 的 区 域 为 Q ， Q 在 题 7 · 参 数 a > 0 ， 设 空 间 中 的 圆 柱 + z 第 一 卦 限 的 部 分 如 图 所 示 （ Q 在 八 个 卦 限 的 部 分 都 需 要 考 虑 ） ， 求 Q 的 体 积 。 题 8 · 设 是 闭 矩 形 刀 = @， b] × [ c 刘 上 的 连 续 函 数 ， 在 刀 上 存 在 连 续 的 二 阶 偏 导 数 ， 并 且 0 ， 一 0 对 0 ， 成 立 ， 证 明 ： 一 0 da 一 0 da 题 9 · 在 如 下 的 常 微 分 方 程 我 们 想 求 解 定 义 在 闭 区 间 [ 0 ， 羽 的 函 数 ： 国 + № 国 = 0 ， （ 2 ） 乛 “ 气 0 ） + cou(()) = b1d(L) + b2U(L) = 0 ， 其 中 参 数 ， ， bl ， b2 ， 力 都 是 给 定 的 函 数 。 对 于 大 多 数 /\\ 上 述 常 微 分 方 程 并 没 有 解 。 如 果 对 某 些 入 上 述 常 微 分 方 程 存 在 不 恒 等 于 0 的 解 ， 我 们 称 /\\ 为 一 个 本 征 值 ， 对 应 的 非 零 解 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-XYT-MID-Q05",
    "course": "calculus",
    "chapter": "ode",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-XYT-MID",
    "paperTitle": "2022 高数B2 期中 · 谢彦桐模拟",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 5 题 · 微分方程",
    "source": "2022 高数B2 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E4%B8%AD%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "微分方程"
    ],
    "stem": "原卷第 5 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 高 等 数 学 B 第 一 次 模 拟 考 试 命 题 人 ： 谢 彦 桐 北 京 大 学 数 学 科 学 学 院 April 1 ， 2022 说 明 ： 题 目 1 一 3 和 5 一 8 各 10 分 ， 题 4 题 9 各 15 分 题 1 · 计 算 二 重 积 分 = f 气 在 + d 司 佑 其 中 刀 是 由 直 线 = 1 = = 2x 围 成 区 1 dxdydz, 其 中 Q 是 球 x2 + 沪 + 2xo 题 2 · 计 算 三 重 积 分 ： fff Q 宅 2 + 2 + 22 dy-dx 其 中 力 是 圆 周 + 一 一 0 在 0 的 部 分 2 题 3 · 计 算 第 二 型 曲 线 积 分 丆 沿 逆 时 针 方 向 。 = ffs 0 一 z)dydz + x2dzdx + 2 + (z)dxdy, 其 中 S 是 题 4 · 计 算 第 二 型 曲 面 积 分 丆 球 面 + + 霹 = 5 在 z 1 的 部 分 ， 取 外 侧 。 题 5 · 求 解 常 微 分 方 程 / + 2 = 满 足 （ 丌 ） = ± 的 特 解 。 题 6 · 求 解 常 微 分 方 程 通 解 + 2 = 3 + 4 sin 2x 。 2 = a2 和 2 + 2 = a2 相 交 得 到 的 区 域 为 Q ， Q 在 题 7 · 参 数 a > 0 ， 设 空 间 中 的 圆 柱 + z 第 一 卦 限 的 部 分 如 图 所 示 （ Q 在 八 个 卦 限 的 部 分 都 需 要 考 虑 ） ， 求 Q 的 体 积 。 题 8 · 设 是 闭 矩 形 刀 = @， b] × [ c 刘 上 的 连 续 函 数 ， 在 刀 上 存 在 连 续 的 二 阶 偏 导 数 ， 并 且 0 ， 一 0 对 0 ， 成 立 ， 证 明 ： 一 0 da 一 0 da 题 9 · 在 如 下 的 常 微 分 方 程 我 们 想 求 解 定 义 在 闭 区 间 [ 0 ， 羽 的 函 数 ： 国 + № 国 = 0 ， （ 2 ） 乛 “ 气 0 ） + cou(()) = b1d(L) + b2U(L) = 0 ， 其 中 参 数 ， ， bl ， b2 ， 力 都 是 给 定 的 函 数 。 对 于 大 多 数 /\\ 上 述 常 微 分 方 程 并 没 有 解 。 如 果 对 某 些 入 上 述 常 微 分 方 程 存 在 不 恒 等 于 0 的 解 ， 我 们 称 /\\ 为 一 个 本 征 值 ， 对 应 的 非 零 解 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-XYT-MID-Q06",
    "course": "calculus",
    "chapter": "ode",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-XYT-MID",
    "paperTitle": "2022 高数B2 期中 · 谢彦桐模拟",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 6 题 · 微分方程",
    "source": "2022 高数B2 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E4%B8%AD%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "微分方程"
    ],
    "stem": "原卷第 6 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 高 等 数 学 B 第 一 次 模 拟 考 试 命 题 人 ： 谢 彦 桐 北 京 大 学 数 学 科 学 学 院 April 1 ， 2022 说 明 ： 题 目 1 一 3 和 5 一 8 各 10 分 ， 题 4 题 9 各 15 分 题 1 · 计 算 二 重 积 分 = f 气 在 + d 司 佑 其 中 刀 是 由 直 线 = 1 = = 2x 围 成 区 1 dxdydz, 其 中 Q 是 球 x2 + 沪 + 2xo 题 2 · 计 算 三 重 积 分 ： fff Q 宅 2 + 2 + 22 dy-dx 其 中 力 是 圆 周 + 一 一 0 在 0 的 部 分 2 题 3 · 计 算 第 二 型 曲 线 积 分 丆 沿 逆 时 针 方 向 。 = ffs 0 一 z)dydz + x2dzdx + 2 + (z)dxdy, 其 中 S 是 题 4 · 计 算 第 二 型 曲 面 积 分 丆 球 面 + + 霹 = 5 在 z 1 的 部 分 ， 取 外 侧 。 题 5 · 求 解 常 微 分 方 程 / + 2 = 满 足 （ 丌 ） = ± 的 特 解 。 题 6 · 求 解 常 微 分 方 程 通 解 + 2 = 3 + 4 sin 2x 。 2 = a2 和 2 + 2 = a2 相 交 得 到 的 区 域 为 Q ， Q 在 题 7 · 参 数 a > 0 ， 设 空 间 中 的 圆 柱 + z 第 一 卦 限 的 部 分 如 图 所 示 （ Q 在 八 个 卦 限 的 部 分 都 需 要 考 虑 ） ， 求 Q 的 体 积 。 题 8 · 设 是 闭 矩 形 刀 = @， b] × [ c 刘 上 的 连 续 函 数 ， 在 刀 上 存 在 连 续 的 二 阶 偏 导 数 ， 并 且 0 ， 一 0 对 0 ， 成 立 ， 证 明 ： 一 0 da 一 0 da 题 9 · 在 如 下 的 常 微 分 方 程 我 们 想 求 解 定 义 在 闭 区 间 [ 0 ， 羽 的 函 数 ： 国 + № 国 = 0 ， （ 2 ） 乛 “ 气 0 ） + cou(()) = b1d(L) + b2U(L) = 0 ， 其 中 参 数 ， ， bl ， b2 ， 力 都 是 给 定 的 函 数 。 对 于 大 多 数 /\\ 上 述 常 微 分 方 程 并 没 有 解 。 如 果 对 某 些 入 上 述 常 微 分 方 程 存 在 不 恒 等 于 0 的 解 ， 我 们 称 /\\ 为 一 个 本 征 值 ， 对 应 的 非 零 解 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-XYT-MID-Q07",
    "course": "calculus",
    "chapter": "multiple",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-XYT-MID",
    "paperTitle": "2022 高数B2 期中 · 谢彦桐模拟",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 7 题 · 重积分",
    "source": "2022 高数B2 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E4%B8%AD%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷.pdf",
    "page": 1,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0001.jpg",
        "page": 1
      },
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "重积分"
    ],
    "stem": "原卷第 7 大题（PDF 第 1–2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 高 等 数 学 B 第 一 次 模 拟 考 试 命 题 人 ： 谢 彦 桐 北 京 大 学 数 学 科 学 学 院 April 1 ， 2022 说 明 ： 题 目 1 一 3 和 5 一 8 各 10 分 ， 题 4 题 9 各 15 分 题 1 · 计 算 二 重 积 分 = f 气 在 + d 司 佑 其 中 刀 是 由 直 线 = 1 = = 2x 围 成 区 1 dxdydz, 其 中 Q 是 球 x2 + 沪 + 2xo 题 2 · 计 算 三 重 积 分 ： fff Q 宅 2 + 2 + 22 dy-dx 其 中 力 是 圆 周 + 一 一 0 在 0 的 部 分 2 题 3 · 计 算 第 二 型 曲 线 积 分 丆 沿 逆 时 针 方 向 。 = ffs 0 一 z)dydz + x2dzdx + 2 + (z)dxdy, 其 中 S 是 题 4 · 计 算 第 二 型 曲 面 积 分 丆 球 面 + + 霹 = 5 在 z 1 的 部 分 ， 取 外 侧 。 题 5 · 求 解 常 微 分 方 程 / + 2 = 满 足 （ 丌 ） = ± 的 特 解 。 题 6 · 求 解 常 微 分 方 程 通 解 + 2 = 3 + 4 sin 2x 。 2 = a2 和 2 + 2 = a2 相 交 得 到 的 区 域 为 Q ， Q 在 题 7 · 参 数 a > 0 ， 设 空 间 中 的 圆 柱 + z 第 一 卦 限 的 部 分 如 图 所 示 （ Q 在 八 个 卦 限 的 部 分 都 需 要 考 虑 ） ， 求 Q 的 体 积 。 题 8 · 设 是 闭 矩 形 刀 = @， b] × [ c 刘 上 的 连 续 函 数 ， 在 刀 上 存 在 连 续 的 二 阶 偏 导 数 ， 并 且 0 ， 一 0 对 0 ， 成 立 ， 证 明 ： 一 0 da 一 0 da 题 9 · 在 如 下 的 常 微 分 方 程 我 们 想 求 解 定 义 在 闭 区 间 [ 0 ， 羽 的 函 数 ： 国 + № 国 = 0 ， （ 2 ） 乛 “ 气 0 ） + cou(()) = b1d(L) + b2U(L) = 0 ， 其 中 参 数 ， ， bl ， b2 ， 力 都 是 给 定 的 函 数 。 对 于 大 多 数 /\\ 上 述 常 微 分 方 程 并 没 有 解 。 如 果 对 某 些 入 上 述 常 微 分 方 程 存 在 不 恒 等 于 0 的 解 ， 我 们 称 /\\ 为 一 个 本 征 值 ， 对 应 的 非 零 解 1\n图 1 ： 题 7 的 几 何 体 Q 示 意 图 。 解 0 ） 称 为 本 征 函 数 。 回 答 下 列 问 题 1. 对 鱈 一 1 ， bl = 1 且 a2 一 b2 一 0 的 情 形 ， 证 明 ： 0 是 本 征 值 。 2 · 对 鱈 一 1 ， bl = 1 且 a2 = b2 一 0 ， 以 及 al 一 bl = 0 且 a2 = b2 = 1 的 情 形 ， 冫 、 征 值 和 及 每 个 本 征 值 对 应 的 所 有 本 征 函 数 。 3 · 如 果 al ， ， bl ， b2 都 是 正 数 ， 请 不 通 过 求 解 方 程 证 明 ： 所 有 本 征 值 都 是 正 数 。 解 所 有 本 奏 如 果 鱈 ， a2 ， bl ， b2 都 是 正 数 ， 设 和 是 两 个 不 同 的 本 征 值 ， 对 应 本 征 函 数 为 和 证 明 ： 国 ） = 0 。 2",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-XYT-MID-Q08",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-XYT-MID",
    "paperTitle": "2022 高数B2 期中 · 谢彦桐模拟",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 8 题 · 多元微分",
    "source": "2022 高数B2 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E4%B8%AD%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "多元微分"
    ],
    "stem": "原卷第 8 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 高 等 数 学 B 第 一 次 模 拟 考 试 命 题 人 ： 谢 彦 桐 北 京 大 学 数 学 科 学 学 院 April 1 ， 2022 说 明 ： 题 目 1 一 3 和 5 一 8 各 10 分 ， 题 4 题 9 各 15 分 题 1 · 计 算 二 重 积 分 = f 气 在 + d 司 佑 其 中 刀 是 由 直 线 = 1 = = 2x 围 成 区 1 dxdydz, 其 中 Q 是 球 x2 + 沪 + 2xo 题 2 · 计 算 三 重 积 分 ： fff Q 宅 2 + 2 + 22 dy-dx 其 中 力 是 圆 周 + 一 一 0 在 0 的 部 分 2 题 3 · 计 算 第 二 型 曲 线 积 分 丆 沿 逆 时 针 方 向 。 = ffs 0 一 z)dydz + x2dzdx + 2 + (z)dxdy, 其 中 S 是 题 4 · 计 算 第 二 型 曲 面 积 分 丆 球 面 + + 霹 = 5 在 z 1 的 部 分 ， 取 外 侧 。 题 5 · 求 解 常 微 分 方 程 / + 2 = 满 足 （ 丌 ） = ± 的 特 解 。 题 6 · 求 解 常 微 分 方 程 通 解 + 2 = 3 + 4 sin 2x 。 2 = a2 和 2 + 2 = a2 相 交 得 到 的 区 域 为 Q ， Q 在 题 7 · 参 数 a > 0 ， 设 空 间 中 的 圆 柱 + z 第 一 卦 限 的 部 分 如 图 所 示 （ Q 在 八 个 卦 限 的 部 分 都 需 要 考 虑 ） ， 求 Q 的 体 积 。 题 8 · 设 是 闭 矩 形 刀 = @， b] × [ c 刘 上 的 连 续 函 数 ， 在 刀 上 存 在 连 续 的 二 阶 偏 导 数 ， 并 且 0 ， 一 0 对 0 ， 成 立 ， 证 明 ： 一 0 da 一 0 da 题 9 · 在 如 下 的 常 微 分 方 程 我 们 想 求 解 定 义 在 闭 区 间 [ 0 ， 羽 的 函 数 ： 国 + № 国 = 0 ， （ 2 ） 乛 “ 气 0 ） + cou(()) = b1d(L) + b2U(L) = 0 ， 其 中 参 数 ， ， bl ， b2 ， 力 都 是 给 定 的 函 数 。 对 于 大 多 数 /\\ 上 述 常 微 分 方 程 并 没 有 解 。 如 果 对 某 些 入 上 述 常 微 分 方 程 存 在 不 恒 等 于 0 的 解 ， 我 们 称 /\\ 为 一 个 本 征 值 ， 对 应 的 非 零 解 1",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-XYT-MID-Q09",
    "course": "calculus",
    "chapter": "ode",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-XYT-MID",
    "paperTitle": "2022 高数B2 期中 · 谢彦桐模拟",
    "questionNumber": 9,
    "type": "证明题",
    "difficulty": 4,
    "time": 12,
    "title": "第 9 题 · 微分方程",
    "source": "2022 高数B2 期中 · 谢彦桐模拟（公开模拟卷）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E4%B8%AD%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷.pdf",
    "page": 1,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0001.jpg",
        "page": 1
      },
      {
        "src": "assets/exams/pku-b2-2022-xyt-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "微分方程"
    ],
    "stem": "原卷第 9 大题（PDF 第 1–2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 高 等 数 学 B 第 一 次 模 拟 考 试 命 题 人 ： 谢 彦 桐 北 京 大 学 数 学 科 学 学 院 April 1 ， 2022 说 明 ： 题 目 1 一 3 和 5 一 8 各 10 分 ， 题 4 题 9 各 15 分 题 1 · 计 算 二 重 积 分 = f 气 在 + d 司 佑 其 中 刀 是 由 直 线 = 1 = = 2x 围 成 区 1 dxdydz, 其 中 Q 是 球 x2 + 沪 + 2xo 题 2 · 计 算 三 重 积 分 ： fff Q 宅 2 + 2 + 22 dy-dx 其 中 力 是 圆 周 + 一 一 0 在 0 的 部 分 2 题 3 · 计 算 第 二 型 曲 线 积 分 丆 沿 逆 时 针 方 向 。 = ffs 0 一 z)dydz + x2dzdx + 2 + (z)dxdy, 其 中 S 是 题 4 · 计 算 第 二 型 曲 面 积 分 丆 球 面 + + 霹 = 5 在 z 1 的 部 分 ， 取 外 侧 。 题 5 · 求 解 常 微 分 方 程 / + 2 = 满 足 （ 丌 ） = ± 的 特 解 。 题 6 · 求 解 常 微 分 方 程 通 解 + 2 = 3 + 4 sin 2x 。 2 = a2 和 2 + 2 = a2 相 交 得 到 的 区 域 为 Q ， Q 在 题 7 · 参 数 a > 0 ， 设 空 间 中 的 圆 柱 + z 第 一 卦 限 的 部 分 如 图 所 示 （ Q 在 八 个 卦 限 的 部 分 都 需 要 考 虑 ） ， 求 Q 的 体 积 。 题 8 · 设 是 闭 矩 形 刀 = @， b] × [ c 刘 上 的 连 续 函 数 ， 在 刀 上 存 在 连 续 的 二 阶 偏 导 数 ， 并 且 0 ， 一 0 对 0 ， 成 立 ， 证 明 ： 一 0 da 一 0 da 题 9 · 在 如 下 的 常 微 分 方 程 我 们 想 求 解 定 义 在 闭 区 间 [ 0 ， 羽 的 函 数 ： 国 + № 国 = 0 ， （ 2 ） 乛 “ 气 0 ） + cou(()) = b1d(L) + b2U(L) = 0 ， 其 中 参 数 ， ， bl ， b2 ， 力 都 是 给 定 的 函 数 。 对 于 大 多 数 /\\ 上 述 常 微 分 方 程 并 没 有 解 。 如 果 对 某 些 入 上 述 常 微 分 方 程 存 在 不 恒 等 于 0 的 解 ， 我 们 称 /\\ 为 一 个 本 征 值 ， 对 应 的 非 零 解 1\n图 1 ： 题 7 的 几 何 体 Q 示 意 图 。 解 0 ） 称 为 本 征 函 数 。 回 答 下 列 问 题 1. 对 鱈 一 1 ， bl = 1 且 a2 一 b2 一 0 的 情 形 ， 证 明 ： 0 是 本 征 值 。 2 · 对 鱈 一 1 ， bl = 1 且 a2 = b2 一 0 ， 以 及 al 一 bl = 0 且 a2 = b2 = 1 的 情 形 ， 冫 、 征 值 和 及 每 个 本 征 值 对 应 的 所 有 本 征 函 数 。 3 · 如 果 al ， ， bl ， b2 都 是 正 数 ， 请 不 通 过 求 解 方 程 证 明 ： 所 有 本 征 值 都 是 正 数 。 解 所 有 本 奏 如 果 鱈 ， a2 ， bl ， b2 都 是 正 数 ， 设 和 是 两 个 不 同 的 本 征 值 ， 对 应 本 征 函 数 为 和 证 明 ： 国 ） = 0 。 2",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-MID-Q01",
    "course": "calculus",
    "chapter": "multiple",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-MID",
    "paperTitle": "2022 高数B2 期中",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 1 题 · 重积分",
    "source": "2022 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "重积分"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 完 期 中 讠 式 题 参 考 答 案 2021 一 2022 学 年 第 2 学 期 考 试 科 目 高 等 数 学 B2 本 试 题 共 9 道 大 题 ， 满 分 100 分 在 下 面 试 题 中 ， 记 实 数 域 ， 1 · （ 10 分 ） 设 刀 是 由 直 线 2 · （ 10 分 ） 设 是 由 平 面 lRn 记 标 准 的 “ 维 欧 氏 空 间 。 = 1 ， = ： + 1 所 围 成 的 有 界 闭 区 域 。 求 二 重 积 分 月 、 （ = 1 所 围 成 的 四 面 体 。 求 三 重 积 分 J 、 一 (x) dx dy · 1 dxdydz 3 · （ 10 分 ） 设 E 是 椭 圆 { 0 ， e @2 + 4 求 第 一 型 曲 线 积 分 0",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-MID-Q02",
    "course": "calculus",
    "chapter": "multiple",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-MID",
    "paperTitle": "2022 高数B2 期中",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 2 题 · 重积分",
    "source": "2022 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "重积分"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 完 期 中 讠 式 题 参 考 答 案 2021 一 2022 学 年 第 2 学 期 考 试 科 目 高 等 数 学 B2 本 试 题 共 9 道 大 题 ， 满 分 100 分 在 下 面 试 题 中 ， 记 实 数 域 ， 1 · （ 10 分 ） 设 刀 是 由 直 线 2 · （ 10 分 ） 设 是 由 平 面 lRn 记 标 准 的 “ 维 欧 氏 空 间 。 = 1 ， = ： + 1 所 围 成 的 有 界 闭 区 域 。 求 二 重 积 分 月 、 （ = 1 所 围 成 的 四 面 体 。 求 三 重 积 分 J 、 一 (x) dx dy · 1 dxdydz 3 · （ 10 分 ） 设 E 是 椭 圆 { 0 ， e @2 + 4 求 第 一 型 曲 线 积 分 0",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-MID-Q03",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-MID",
    "paperTitle": "2022 高数B2 期中",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 3 题 · 线面积分",
    "source": "2022 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-mid/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 3 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 完 期 中 讠 式 题 参 考 答 案 2021 一 2022 学 年 第 2 学 期 考 试 科 目 高 等 数 学 B2 本 试 题 共 9 道 大 题 ， 满 分 100 分 在 下 面 试 题 中 ， 记 实 数 域 ， 1 · （ 10 分 ） 设 刀 是 由 直 线 2 · （ 10 分 ） 设 是 由 平 面 lRn 记 标 准 的 “ 维 欧 氏 空 间 。 = 1 ， = ： + 1 所 围 成 的 有 界 闭 区 域 。 求 二 重 积 分 月 、 （ = 1 所 围 成 的 四 面 体 。 求 三 重 积 分 J 、 一 (x) dx dy · 1 dxdydz 3 · （ 10 分 ） 设 E 是 椭 圆 { 0 ， e @2 + 4 求 第 一 型 曲 线 积 分 0",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-MID-Q04",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-MID",
    "paperTitle": "2022 高数B2 期中",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 4 题 · 线面积分",
    "source": "2022 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-mid/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 4 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "4 · （ 15 分 ） 设 “ 是 正 整 数 ， 从 点 （ 0 ， 0 ） 到 点 （ 70 0 ） 的 有 向 曲 线 力 出 下 面 第 二 型 曲 线 积 分 在 “ ～ 下 的 极 限 ： cos(2xy) dx + | 0 孓 “ 丌 sin(2xy) dy 计 算",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-MID-Q05",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-MID",
    "paperTitle": "2022 高数B2 期中",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 5 题 · 线面积分",
    "source": "2022 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-mid/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 5 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "5 · （ 10 分 ） 设 S 是 曲 面 { ， 2 ） e 02 + 2 2 6 · （ 10 分 ） 求 第 二 型 曲 面 积 分 dydz + dz dx + z dy + 俨 + z2 = 1 外 侧 7 · （ 15 分 ） 假 设 平 面 直 角 坐 标 系 第 一 像 限 中 有 一 条 曲 线 力 求 第 一 型 曲 面 积 分 ff ． 其 中 扒 0 ） y(x) 是 严 格 递 减 的 、 正 的 、 可 导 函 数 。 任 取 力 上 一 点 M ， 力 在 M 点 的 切 线 交 轴 于 点 · 假 定 从 M 到 “ 4 的 直 线 段 的 长 度 恒 为 1 · 求 出 一 (@) 所 满 足 的 一 阶 常 微 分 方 程 ， 并 且 解 出 这 个 方 程 的 初 值 问 题 扒 0 ）",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-MID-Q06",
    "course": "calculus",
    "chapter": "line",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-MID",
    "paperTitle": "2022 高数B2 期中",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 6 题 · 线面积分",
    "source": "2022 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-mid/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "线面积分"
    ],
    "stem": "原卷第 6 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "5 · （ 10 分 ） 设 S 是 曲 面 { ， 2 ） e 02 + 2 2 6 · （ 10 分 ） 求 第 二 型 曲 面 积 分 dydz + dz dx + z dy + 俨 + z2 = 1 外 侧 7 · （ 15 分 ） 假 设 平 面 直 角 坐 标 系 第 一 像 限 中 有 一 条 曲 线 力 求 第 一 型 曲 面 积 分 ff ． 其 中 扒 0 ） y(x) 是 严 格 递 减 的 、 正 的 、 可 导 函 数 。 任 取 力 上 一 点 M ， 力 在 M 点 的 切 线 交 轴 于 点 · 假 定 从 M 到 “ 4 的 直 线 段 的 长 度 恒 为 1 · 求 出 一 (@) 所 满 足 的 一 阶 常 微 分 方 程 ， 并 且 解 出 这 个 方 程 的 初 值 问 题 扒 0 ）",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-MID-Q07",
    "course": "calculus",
    "chapter": "ode",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-MID",
    "paperTitle": "2022 高数B2 期中",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 7 题 · 微分方程",
    "source": "2022 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-mid/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "微分方程"
    ],
    "stem": "原卷第 7 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "5 · （ 10 分 ） 设 S 是 曲 面 { ， 2 ） e 02 + 2 2 6 · （ 10 分 ） 求 第 二 型 曲 面 积 分 dydz + dz dx + z dy + 俨 + z2 = 1 外 侧 7 · （ 15 分 ） 假 设 平 面 直 角 坐 标 系 第 一 像 限 中 有 一 条 曲 线 力 求 第 一 型 曲 面 积 分 ff ． 其 中 扒 0 ） y(x) 是 严 格 递 减 的 、 正 的 、 可 导 函 数 。 任 取 力 上 一 点 M ， 力 在 M 点 的 切 线 交 轴 于 点 · 假 定 从 M 到 “ 4 的 直 线 段 的 长 度 恒 为 1 · 求 出 一 (@) 所 满 足 的 一 阶 常 微 分 方 程 ， 并 且 解 出 这 个 方 程 的 初 值 问 题 扒 0 ）",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-MID-Q08",
    "course": "calculus",
    "chapter": "multivar",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-MID",
    "paperTitle": "2022 高数B2 期中",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 8 题 · 多元微分",
    "source": "2022 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中.pdf",
    "page": 4,
    "pageEnd": 4,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-mid/page-0004.jpg",
        "page": 4
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "多元微分"
    ],
    "stem": "原卷第 8 大题（PDF 第 4 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "8 · （ 10 分 ） 9 · （ 10 分 ） 两 小 题 。 证 明 不 存 在 函 数 0 ： Q -+ IR 满 足 0 在 Q 中 每 点 可 微 ， 并 且 求 二 阶 常 微 分 方 程 （ 1 ） （ 2 ） 设 刀 设 Q + 4 DT · （ 5 分 ） · （ 5 分 ） lR2 一 { 0 } sin 3x 的 通 解 。 写 出 一 个 函 数 丆 ： 刀 -+ 满 足 丆 在 刀 中 每 点 可 微 ， 并 DT DU",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-MID-Q09",
    "course": "calculus",
    "chapter": "ode",
    "kind": "midterm",
    "paper": [
      "midterm"
    ],
    "paperId": "PKU-B2-2022-MID",
    "paperTitle": "2022 高数B2 期中",
    "questionNumber": 9,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 9 题 · 微分方程",
    "source": "2022 高数B2 期中（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中.pdf",
    "page": 4,
    "pageEnd": 4,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-mid/page-0004.jpg",
        "page": 4
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "微分方程"
    ],
    "stem": "原卷第 9 大题（PDF 第 4 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "8 · （ 10 分 ） 9 · （ 10 分 ） 两 小 题 。 证 明 不 存 在 函 数 0 ： Q -+ IR 满 足 0 在 Q 中 每 点 可 微 ， 并 且 求 二 阶 常 微 分 方 程 （ 1 ） （ 2 ） 设 刀 设 Q + 4 DT · （ 5 分 ） · （ 5 分 ） lR2 一 { 0 } sin 3x 的 通 解 。 写 出 一 个 函 数 丆 ： 刀 -+ 满 足 丆 在 刀 中 每 点 可 微 ， 并 DT DU",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-FIN-Q01",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2021-FIN",
    "paperTitle": "2021 高数B2 期末",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 1 题 · 无穷级数",
    "source": "2021 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 事 完 期 末 考 讠 式 参 考 答 案 2020 _ 2021 学 年 第 2 学 期 考 试 科 目 高 等 数 学 B2 本 试 题 共 7 道 大 题 ， 满 分 100 分 说 明 ： 在 下 面 所 有 题 目 中 ， 代 表 实 数 域 。 1 · （ 15 分 ） 求 出 函 数 在 一 0 处 的 泰 勒 展 开 式 。 2 · （ 15 分 ） 两 小 题 。 （ 2 ） · （ 7 分 ） 求 出 瑕 积 分 （ 1 ） · （ 8 分 ） 求 出 无 穷 积 分 、 0 的 值 。 的 值 。 （ 1 一 ）",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-FIN-Q02",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2021-FIN",
    "paperTitle": "2021 高数B2 期末",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 2 题 · 积分计算",
    "source": "2021 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 事 完 期 末 考 讠 式 参 考 答 案 2020 _ 2021 学 年 第 2 学 期 考 试 科 目 高 等 数 学 B2 本 试 题 共 7 道 大 题 ， 满 分 100 分 说 明 ： 在 下 面 所 有 题 目 中 ， 代 表 实 数 域 。 1 · （ 15 分 ） 求 出 函 数 在 一 0 处 的 泰 勒 展 开 式 。 2 · （ 15 分 ） 两 小 题 。 （ 2 ） · （ 7 分 ） 求 出 瑕 积 分 （ 1 ） · （ 8 分 ） 求 出 无 穷 积 分 、 0 的 值 。 的 值 。 （ 1 一 ）",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-FIN-Q03",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2021-FIN",
    "paperTitle": "2021 高数B2 期末",
    "questionNumber": 3,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 3 题 · 无穷级数",
    "source": "2021 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-fin/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 3 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 15 分 ） 求 出 幂 级 数 1 + 1 ） 4 · （ 15 分 ） 任 意 取 定 7 、 > 0 · 是 一 致 收 敛 的 。 5 · （ 10 分 ） 求 出 函 数 项 级 数 的 收 敛 区 间 ， 及 其 和 函 数 。 证 明 含 参 变 量 的 无 穷 积 分 了 、 乛 cos x dx 对 于 e [ 0 + ～ ） 的 收 敛 域 。 7 产 + “",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-FIN-Q04",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2021-FIN",
    "paperTitle": "2021 高数B2 期末",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 4 题 · 无穷级数",
    "source": "2021 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-fin/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 4 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 15 分 ） 求 出 幂 级 数 1 + 1 ） 4 · （ 15 分 ） 任 意 取 定 7 、 > 0 · 是 一 致 收 敛 的 。 5 · （ 10 分 ） 求 出 函 数 项 级 数 的 收 敛 区 间 ， 及 其 和 函 数 。 证 明 含 参 变 量 的 无 穷 积 分 了 、 乛 cos x dx 对 于 e [ 0 + ～ ） 的 收 敛 域 。 7 产 + “",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-FIN-Q05",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2021-FIN",
    "paperTitle": "2021 高数B2 期末",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 5 题 · 无穷级数",
    "source": "2021 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-fin/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 5 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 15 分 ） 求 出 幂 级 数 1 + 1 ） 4 · （ 15 分 ） 任 意 取 定 7 、 > 0 · 是 一 致 收 敛 的 。 5 · （ 10 分 ） 求 出 函 数 项 级 数 的 收 敛 区 间 ， 及 其 和 函 数 。 证 明 含 参 变 量 的 无 穷 积 分 了 、 乛 cos x dx 对 于 e [ 0 + ～ ） 的 收 敛 域 。 7 产 + “",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-FIN-Q06",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2021-FIN",
    "paperTitle": "2021 高数B2 期末",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 6 题 · 无穷级数",
    "source": "2021 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 6 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "6 · （ 20 分 ） 贯 通 三 小 题 。 （ 1 ） · （ 10 分 ） 丌 ， 丌 ） 等 于 （ 2 ） · （ 3 分 ） 导 过 程 ： 当 设 是 非 整 数 的 实 数 ， （ 一 ， + ） 上 的 函 数 0 ） 以 2 丌 为 周 期 ， 它 在 cos 到 · 求 出 的 傅 里 叶 级 数 ， 及 其 和 函 数 。 明 确 写 出 从 上 面 （ 1 ） 中 的 傅 里 叶 展 开 式 推 出 下 面 等 式 的 详 细 推 t e R, 1 Sin t 不 是 整 数 时 ， 有 1 （ 3 ） · （ 7 分 ） 明 确 写 出 从 上 面 （ 2 ） 中 0 1 1 + 丌 一 丌 1 的 展 开 式 推 出 下 面 等 式 的 详 细 推 导 过 程 ： Sin sin 2",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2021-FIN-Q07",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2021-FIN",
    "paperTitle": "2021 高数B2 期末",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 7 题 · 积分计算",
    "source": "2021 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末.pdf",
    "page": 7,
    "pageEnd": 7,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2021-fin/page-0007.jpg",
        "page": 7
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 7 大题（PDF 第 7 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "7 · （ 10 分 ） 设 0 （ 0 ， + ～ ） + 是 单 调 下 降 的 连 续 函 数 （ 没 有 假 定 （ 0 ， + ～ ） 上 导 函 数 尸 0 ） 的 存 在 ） ， C 和 都 是 实 数 ， lim 0 ） 求 出 广 义 积 分 0 的 值 。 C ， lim 0 ） = 刀 ， 0 < a < b. dx",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-FIN-Q01",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2022-FIN",
    "paperTitle": "2022 高数B2 期末",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 1 题 · 无穷级数",
    "source": "2022 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "说 明 ： 在 下 面 所 有 题 目 中 ， 代 表 实 数 域 。 1 · （ 10 分 ） 求 函 数 2 在 一 0 处 的 幂 级 数 展 开 式 ， 并 指 出 此 幂 级 数 的 收 敛 域 。 2 · （ 15 分 ） 设 是 周 期 为 2 丌 的 函 数 ， 傅 里 叶 级 数 在 = 丌 处 的 收 敛 值 。 」 匕 京 大 学 喽 攵 学 牙 + 学 学 事 完 期 末 讠 式 题 参 考 答 案 2021 _ 2022 学 年 第 2 学 期 考 试 科 目 高 等 数 学 B2 本 试 题 共 8 道 大 题 ， 满 分 100 分 0 ） 在 （ 一 丌 ， 丌 ] 上 等 于 产 1 求 ） 的 傅 里 叶 级 数 ， 以 及 此",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-FIN-Q02",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2022-FIN",
    "paperTitle": "2022 高数B2 期末",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 2 题 · 无穷级数",
    "source": "2022 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "说 明 ： 在 下 面 所 有 题 目 中 ， 代 表 实 数 域 。 1 · （ 10 分 ） 求 函 数 2 在 一 0 处 的 幂 级 数 展 开 式 ， 并 指 出 此 幂 级 数 的 收 敛 域 。 2 · （ 15 分 ） 设 是 周 期 为 2 丌 的 函 数 ， 傅 里 叶 级 数 在 = 丌 处 的 收 敛 值 。 」 匕 京 大 学 喽 攵 学 牙 + 学 学 事 完 期 末 讠 式 题 参 考 答 案 2021 _ 2022 学 年 第 2 学 期 考 试 科 目 高 等 数 学 B2 本 试 题 共 8 道 大 题 ， 满 分 100 分 0 ） 在 （ 一 丌 ， 丌 ] 上 等 于 产 1 求 ） 的 傅 里 叶 级 数 ， 以 及 此",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-FIN-Q03",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2022-FIN",
    "paperTitle": "2022 高数B2 期末",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 3 题 · 积分计算",
    "source": "2022 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-fin/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 3 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 10 分 ） 求 无 穷 积 分 了 、 产 的 值 ， 和 瑕 积 分 的 值 。 4 · （ 10 分 ） 求 幂 级 数 E + 1 ） + 2 ） “ = 0 的 收 敛 区 间 ， 以 及 此 幂 级 数 的 和 函 数 。",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-FIN-Q04",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2022-FIN",
    "paperTitle": "2022 高数B2 期末",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 4 题 · 无穷级数",
    "source": "2022 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-fin/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 4 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 10 分 ） 求 无 穷 积 分 了 、 产 的 值 ， 和 瑕 积 分 的 值 。 4 · （ 10 分 ） 求 幂 级 数 E + 1 ） + 2 ） “ = 0 的 收 敛 区 间 ， 以 及 此 幂 级 数 的 和 函 数 。",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-FIN-Q05",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2022-FIN",
    "paperTitle": "2022 高数B2 期末",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 5 题 · 无穷级数",
    "source": "2022 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 5 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "5 · （ 10 分 ） 任 意 给 定 常 数 7 、 > 0 · 6 · （ 15 分 ） 求 函 数 项 级 数 证 明 函 数 项 级 数 2 e¯ 1 7 严 + 2 在 [ 0 + ～ ） 上 一 致 收 敛 。 的 收 敛 域 ， 绝 对 收 敛 点 的 全 体 ， 条 件 收 敛 点 的 全 体 。",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-FIN-Q06",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2022-FIN",
    "paperTitle": "2022 高数B2 期末",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 6 题 · 无穷级数",
    "source": "2022 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 6 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "5 · （ 10 分 ） 任 意 给 定 常 数 7 、 > 0 · 6 · （ 15 分 ） 求 函 数 项 级 数 证 明 函 数 项 级 数 2 e¯ 1 7 严 + 2 在 [ 0 + ～ ） 上 一 致 收 敛 。 的 收 敛 域 ， 绝 对 收 敛 点 的 全 体 ， 条 件 收 敛 点 的 全 体 。",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-FIN-Q07",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2022-FIN",
    "paperTitle": "2022 高数B2 期末",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 7 题 · 积分计算",
    "source": "2022 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末.pdf",
    "page": 4,
    "pageEnd": 4,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-fin/page-0004.jpg",
        "page": 4
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 7 大题（PDF 第 4 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "7 · （ 15 分 ） 定 义 函 数 先 [ 0 ， + ） + [ 0 ， + ～ ） 为 证 明 无 穷 积 分 收 敛 。 （ 注 ： 本 题 要 求 写 出 详 细 过 程 和 根 据 。 ） cos @国 ）",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2022-FIN-Q08",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2022-FIN",
    "paperTitle": "2022 高数B2 期末",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 8 题 · 积分计算",
    "source": "2022 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末.pdf",
    "page": 5,
    "pageEnd": 5,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2022-fin/page-0005.jpg",
        "page": 5
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 8 大题（PDF 第 5 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "8 · （ 15 分 ） 设 “ 是 正 整 数 。 （ 1 ） · （ 5 分 ） 任 给 常 数 > 0 ． 证 明 含 参 变 量 t 的 无 穷 积 分 1 （ 2 ） · （ 10 分 ） 对 于 每 个 （ 0 ， + ） ， 求 出 1 的 值 。 （ 注 ： 本 大 题 要 求 写 出 详 细 过 程 和 根 据 。 ）",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2023-FIN-Q01",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2023-FIN",
    "paperTitle": "2023 高数B2 期末",
    "questionNumber": 1,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 1 题 · 无穷级数",
    "source": "2023 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2023-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2023-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 数 学 科 学 学 院 期 末 试 题 2022 - 2023 学 年 第 2 学 期 1. （ 15 分 一 5 × 3 ） 判 断 下 列 级 数 敛 散 性 ： 2 ln 2 72 ， 3 5 77 + 1 1 1 + 2 2 · （ 10 分 ） 讨 论 函 数 序 列 荪 国 = 1 72 ， 72 ， = 1 ， 2 ， · · 在 e （ 0 ， + 幻 的 一 致 收 敛",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2023-FIN-Q02",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2023-FIN",
    "paperTitle": "2023 高数B2 期末",
    "questionNumber": 2,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 2 题 · 无穷级数",
    "source": "2023 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2023-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2023-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "北 京 大 学 数 学 科 学 学 院 期 末 试 题 2022 - 2023 学 年 第 2 学 期 1. （ 15 分 一 5 × 3 ） 判 断 下 列 级 数 敛 散 性 ： 2 ln 2 72 ， 3 5 77 + 1 1 1 + 2 2 · （ 10 分 ） 讨 论 函 数 序 列 荪 国 = 1 72 ， 72 ， = 1 ， 2 ， · · 在 e （ 0 ， + 幻 的 一 致 收 敛",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2023-FIN-Q03",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2023-FIN",
    "paperTitle": "2023 高数B2 期末",
    "questionNumber": 3,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 3 题 · 无穷级数",
    "source": "2023 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2023-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2023-fin/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 3 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 15 分 ） 求 幂 级 数 77 4 · （ 10 分 ） 求 函 数 0 ） = 严 的 收 敛 半 径 、 收 敛 域 、 和 函 数 · 1 x2 一 2 一 3 于 = 1 处 的 泰 勒 展 开 式 ， 并 计 算 严 022 ） （ 1 ） ， 严 023 ） （ 1 ） 的",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2023-FIN-Q04",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2023-FIN",
    "paperTitle": "2023 高数B2 期末",
    "questionNumber": 4,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 4 题 · 无穷级数",
    "source": "2023 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2023-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末.pdf",
    "page": 2,
    "pageEnd": 2,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2023-fin/page-0002.jpg",
        "page": 2
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 4 大题（PDF 第 2 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "3 · （ 15 分 ） 求 幂 级 数 77 4 · （ 10 分 ） 求 函 数 0 ） = 严 的 收 敛 半 径 、 收 敛 域 、 和 函 数 · 1 x2 一 2 一 3 于 = 1 处 的 泰 勒 展 开 式 ， 并 计 算 严 022 ） （ 1 ） ， 严 023 ） （ 1 ） 的",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2023-FIN-Q05",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2023-FIN",
    "paperTitle": "2023 高数B2 期末",
    "questionNumber": 5,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 5 题 · 积分计算",
    "source": "2023 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2023-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2023-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 5 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "+OO SIII 5 · （ 10 分 ） 讨 论 无 穷 积 分 1 SIII 6 · （ 10 分 ） 讨 论 级 数 + Sin2n ' 1 arctan 的 敛 散 性 · e （ 一 + 幻 的 绝 对 收 敛 性 和 条 件 收 敛 性 ·",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2023-FIN-Q06",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2023-FIN",
    "paperTitle": "2023 高数B2 期末",
    "questionNumber": 6,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 6 题 · 无穷级数",
    "source": "2023 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2023-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末.pdf",
    "page": 3,
    "pageEnd": 3,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2023-fin/page-0003.jpg",
        "page": 3
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 6 大题（PDF 第 3 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "+OO SIII 5 · （ 10 分 ） 讨 论 无 穷 积 分 1 SIII 6 · （ 10 分 ） 讨 论 级 数 + Sin2n ' 1 arctan 的 敛 散 性 · e （ 一 + 幻 的 绝 对 收 敛 性 和 条 件 收 敛 性 ·",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2023-FIN-Q07",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2023-FIN",
    "paperTitle": "2023 高数B2 期末",
    "questionNumber": 7,
    "type": "解答题",
    "difficulty": 3,
    "time": 12,
    "title": "第 7 题 · 无穷级数",
    "source": "2023 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2023-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末.pdf",
    "page": 4,
    "pageEnd": 4,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2023-fin/page-0004.jpg",
        "page": 4
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 7 大题（PDF 第 4 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "7 · （ 20 分 ） 设 2 丌 周 期 函 数 0 ） 在 [ 一 丌 ， 丌 ] 上 的 表 达 式 为 0 ） = 求 国 所 对 应 的 Fourier 级 数 及 其 和 函 数 ， 并 给 出 级 数 0 的 值 ·",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-2023-FIN-Q08",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-2023-FIN",
    "paperTitle": "2023 高数B2 期末",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 8 题 · 积分计算",
    "source": "2023 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2023-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末.pdf",
    "page": 5,
    "pageEnd": 5,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-2023-fin/page-0005.jpg",
        "page": 5
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 8 大题（PDF 第 5 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "8 · （ 10 分 ） 证 明 和 计 算 下 列 各 题 ： +00 SIII 一 呓 （ 1 ） 证 明 蜘 ） = 0 +OO dx 关 于 t e [ 0 ， + 幻 一 致 收 敛 ； SIII —xt 在 （ 0 ， + 幻 的 任 何 闭 子 区 间 上 可 导 ， 即 在 （ 0 ， + 幻 可 导 ； （ 2 ） 证 明 蜘 ） 一 0 （ 3 ） 求 出 函 数 ） ， （ 0 ， + · +00 （ 4 ） 计 算 0 SIII 的 值 ；",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开仓库标注的官方解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-UNKNOWN-YEAR-FIN-Q01",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-UNKNOWN-YEAR-FIN",
    "paperTitle": "年份未知 高数B2 期末",
    "questionNumber": 1,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 1 题 · 无穷级数",
    "source": "年份未知 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-%E6%9C%AA%E7%9F%A5%E5%B9%B4%E4%BB%BD-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-unknown-year-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-个人解答.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 1 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "高 等 数 学 B （ 下 ） ： 期 末 考 试 说 明 ： 答 题 一 律 写 在 答 题 纸 上 ， 写 在 此 页 上 无 效 。 1 一 仂 = 1 ， 2 ， · · · ） ， 判 断 级 数 〗 （ 一 1 ） \" 一 的 收 敛 性 。 （ 10 分 ） 设 况 2 / 7 一 1 = 1. 2 · （ 10 分 ） 求 积 分 S1n / 无 d 无 ， 0 其 中 > 0 ， 乃 > 0 ， m 0 · ln （ 10 分 ） 设 〗 为 正 项 级 数 ， 并 且 有 lim 3 · 1m7 （ 1) 证 明 ： 当 b > 1 时 ， 级 数 〗 收 敛 · （ 2 ） b 取 何 值 时 ， 级 数 一 定 发 散 ？ 4 · 5 · 6 · 7 · 8 · （ 10 分 ） 求 函 数 项 级 数 的 收 敛 区 间 和 收 敛 域 ” · · 1m7 （ 0 < < 丌 ） 的 敛 散 性 · （ 10 分 ） 讨 论 级 数 〗 ， ， ） S1n / 7 （ 10 分 ） 判 断 下 列 广 义 积 分 的 收 敛 性 ： +00 1n0 + x. 2 ） 了 ln 无 0 诉 （ 1 一 丫 ） 2 + 0 （ 10 分 ） 计 算 / 0 ） ： £ e- COS 2 ／ d ／ · （ 巧 分 ） 设 丆 0 ） 为 以 2 丌 为 周 期 ， 且 在 [ 一 丌 ， 丌 ] 上 可 积 的 函 数 · ， 标 是 丆 0 ） 的 Fourier 系 数 。 1) 试 求 延 迟 函 数 丆 0 + 0 的 Fourier 系 数 ； 2 ） 若 丆 连 续 ， [ 一 丌 ， 丌 ] 上 分 段 光 滑 ， 试 求 卷 积 函 数 1 0 丆 0 + 0 的 Fourier 展 式 ， 并 由 此 推 出 Pars eval 等 式 · 9 · （ 巧 分 ） (1) 把 丆 ） = 无 2 在 （ 一 丌 ， 丌] 上 展 开 为 Fourier 级 数 2 （ 2 ） 利 用 （ 1) 的 结 论 证 明 〗 1 1 2 / 7 = 1 （ 2 一 1 ） 2 8 （ 3 ） 利 用 parseval 等 式 计 算 ： 〗 “ 1 = 1 / 74",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开资料个人解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-UNKNOWN-YEAR-FIN-Q02",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-UNKNOWN-YEAR-FIN",
    "paperTitle": "年份未知 高数B2 期末",
    "questionNumber": 2,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 2 题 · 积分计算",
    "source": "年份未知 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-%E6%9C%AA%E7%9F%A5%E5%B9%B4%E4%BB%BD-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-unknown-year-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-个人解答.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 2 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "高 等 数 学 B （ 下 ） ： 期 末 考 试 说 明 ： 答 题 一 律 写 在 答 题 纸 上 ， 写 在 此 页 上 无 效 。 1 一 仂 = 1 ， 2 ， · · · ） ， 判 断 级 数 〗 （ 一 1 ） \" 一 的 收 敛 性 。 （ 10 分 ） 设 况 2 / 7 一 1 = 1. 2 · （ 10 分 ） 求 积 分 S1n / 无 d 无 ， 0 其 中 > 0 ， 乃 > 0 ， m 0 · ln （ 10 分 ） 设 〗 为 正 项 级 数 ， 并 且 有 lim 3 · 1m7 （ 1) 证 明 ： 当 b > 1 时 ， 级 数 〗 收 敛 · （ 2 ） b 取 何 值 时 ， 级 数 一 定 发 散 ？ 4 · 5 · 6 · 7 · 8 · （ 10 分 ） 求 函 数 项 级 数 的 收 敛 区 间 和 收 敛 域 ” · · 1m7 （ 0 < < 丌 ） 的 敛 散 性 · （ 10 分 ） 讨 论 级 数 〗 ， ， ） S1n / 7 （ 10 分 ） 判 断 下 列 广 义 积 分 的 收 敛 性 ： +00 1n0 + x. 2 ） 了 ln 无 0 诉 （ 1 一 丫 ） 2 + 0 （ 10 分 ） 计 算 / 0 ） ： £ e- COS 2 ／ d ／ · （ 巧 分 ） 设 丆 0 ） 为 以 2 丌 为 周 期 ， 且 在 [ 一 丌 ， 丌 ] 上 可 积 的 函 数 · ， 标 是 丆 0 ） 的 Fourier 系 数 。 1) 试 求 延 迟 函 数 丆 0 + 0 的 Fourier 系 数 ； 2 ） 若 丆 连 续 ， [ 一 丌 ， 丌 ] 上 分 段 光 滑 ， 试 求 卷 积 函 数 1 0 丆 0 + 0 的 Fourier 展 式 ， 并 由 此 推 出 Pars eval 等 式 · 9 · （ 巧 分 ） (1) 把 丆 ） = 无 2 在 （ 一 丌 ， 丌] 上 展 开 为 Fourier 级 数 2 （ 2 ） 利 用 （ 1) 的 结 论 证 明 〗 1 1 2 / 7 = 1 （ 2 一 1 ） 2 8 （ 3 ） 利 用 parseval 等 式 计 算 ： 〗 “ 1 = 1 / 74",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开资料个人解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-UNKNOWN-YEAR-FIN-Q03",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-UNKNOWN-YEAR-FIN",
    "paperTitle": "年份未知 高数B2 期末",
    "questionNumber": 3,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 3 题 · 无穷级数",
    "source": "年份未知 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-%E6%9C%AA%E7%9F%A5%E5%B9%B4%E4%BB%BD-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-unknown-year-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-个人解答.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 3 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "高 等 数 学 B （ 下 ） ： 期 末 考 试 说 明 ： 答 题 一 律 写 在 答 题 纸 上 ， 写 在 此 页 上 无 效 。 1 一 仂 = 1 ， 2 ， · · · ） ， 判 断 级 数 〗 （ 一 1 ） \" 一 的 收 敛 性 。 （ 10 分 ） 设 况 2 / 7 一 1 = 1. 2 · （ 10 分 ） 求 积 分 S1n / 无 d 无 ， 0 其 中 > 0 ， 乃 > 0 ， m 0 · ln （ 10 分 ） 设 〗 为 正 项 级 数 ， 并 且 有 lim 3 · 1m7 （ 1) 证 明 ： 当 b > 1 时 ， 级 数 〗 收 敛 · （ 2 ） b 取 何 值 时 ， 级 数 一 定 发 散 ？ 4 · 5 · 6 · 7 · 8 · （ 10 分 ） 求 函 数 项 级 数 的 收 敛 区 间 和 收 敛 域 ” · · 1m7 （ 0 < < 丌 ） 的 敛 散 性 · （ 10 分 ） 讨 论 级 数 〗 ， ， ） S1n / 7 （ 10 分 ） 判 断 下 列 广 义 积 分 的 收 敛 性 ： +00 1n0 + x. 2 ） 了 ln 无 0 诉 （ 1 一 丫 ） 2 + 0 （ 10 分 ） 计 算 / 0 ） ： £ e- COS 2 ／ d ／ · （ 巧 分 ） 设 丆 0 ） 为 以 2 丌 为 周 期 ， 且 在 [ 一 丌 ， 丌 ] 上 可 积 的 函 数 · ， 标 是 丆 0 ） 的 Fourier 系 数 。 1) 试 求 延 迟 函 数 丆 0 + 0 的 Fourier 系 数 ； 2 ） 若 丆 连 续 ， [ 一 丌 ， 丌 ] 上 分 段 光 滑 ， 试 求 卷 积 函 数 1 0 丆 0 + 0 的 Fourier 展 式 ， 并 由 此 推 出 Pars eval 等 式 · 9 · （ 巧 分 ） (1) 把 丆 ） = 无 2 在 （ 一 丌 ， 丌] 上 展 开 为 Fourier 级 数 2 （ 2 ） 利 用 （ 1) 的 结 论 证 明 〗 1 1 2 / 7 = 1 （ 2 一 1 ） 2 8 （ 3 ） 利 用 parseval 等 式 计 算 ： 〗 “ 1 = 1 / 74",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开资料个人解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-UNKNOWN-YEAR-FIN-Q04",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-UNKNOWN-YEAR-FIN",
    "paperTitle": "年份未知 高数B2 期末",
    "questionNumber": 4,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 4 题 · 无穷级数",
    "source": "年份未知 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-%E6%9C%AA%E7%9F%A5%E5%B9%B4%E4%BB%BD-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-unknown-year-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-个人解答.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 4 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "高 等 数 学 B （ 下 ） ： 期 末 考 试 说 明 ： 答 题 一 律 写 在 答 题 纸 上 ， 写 在 此 页 上 无 效 。 1 一 仂 = 1 ， 2 ， · · · ） ， 判 断 级 数 〗 （ 一 1 ） \" 一 的 收 敛 性 。 （ 10 分 ） 设 况 2 / 7 一 1 = 1. 2 · （ 10 分 ） 求 积 分 S1n / 无 d 无 ， 0 其 中 > 0 ， 乃 > 0 ， m 0 · ln （ 10 分 ） 设 〗 为 正 项 级 数 ， 并 且 有 lim 3 · 1m7 （ 1) 证 明 ： 当 b > 1 时 ， 级 数 〗 收 敛 · （ 2 ） b 取 何 值 时 ， 级 数 一 定 发 散 ？ 4 · 5 · 6 · 7 · 8 · （ 10 分 ） 求 函 数 项 级 数 的 收 敛 区 间 和 收 敛 域 ” · · 1m7 （ 0 < < 丌 ） 的 敛 散 性 · （ 10 分 ） 讨 论 级 数 〗 ， ， ） S1n / 7 （ 10 分 ） 判 断 下 列 广 义 积 分 的 收 敛 性 ： +00 1n0 + x. 2 ） 了 ln 无 0 诉 （ 1 一 丫 ） 2 + 0 （ 10 分 ） 计 算 / 0 ） ： £ e- COS 2 ／ d ／ · （ 巧 分 ） 设 丆 0 ） 为 以 2 丌 为 周 期 ， 且 在 [ 一 丌 ， 丌 ] 上 可 积 的 函 数 · ， 标 是 丆 0 ） 的 Fourier 系 数 。 1) 试 求 延 迟 函 数 丆 0 + 0 的 Fourier 系 数 ； 2 ） 若 丆 连 续 ， [ 一 丌 ， 丌 ] 上 分 段 光 滑 ， 试 求 卷 积 函 数 1 0 丆 0 + 0 的 Fourier 展 式 ， 并 由 此 推 出 Pars eval 等 式 · 9 · （ 巧 分 ） (1) 把 丆 ） = 无 2 在 （ 一 丌 ， 丌] 上 展 开 为 Fourier 级 数 2 （ 2 ） 利 用 （ 1) 的 结 论 证 明 〗 1 1 2 / 7 = 1 （ 2 一 1 ） 2 8 （ 3 ） 利 用 parseval 等 式 计 算 ： 〗 “ 1 = 1 / 74",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开资料个人解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-UNKNOWN-YEAR-FIN-Q05",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-UNKNOWN-YEAR-FIN",
    "paperTitle": "年份未知 高数B2 期末",
    "questionNumber": 5,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 5 题 · 无穷级数",
    "source": "年份未知 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-%E6%9C%AA%E7%9F%A5%E5%B9%B4%E4%BB%BD-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-unknown-year-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-个人解答.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 5 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "高 等 数 学 B （ 下 ） ： 期 末 考 试 说 明 ： 答 题 一 律 写 在 答 题 纸 上 ， 写 在 此 页 上 无 效 。 1 一 仂 = 1 ， 2 ， · · · ） ， 判 断 级 数 〗 （ 一 1 ） \" 一 的 收 敛 性 。 （ 10 分 ） 设 况 2 / 7 一 1 = 1. 2 · （ 10 分 ） 求 积 分 S1n / 无 d 无 ， 0 其 中 > 0 ， 乃 > 0 ， m 0 · ln （ 10 分 ） 设 〗 为 正 项 级 数 ， 并 且 有 lim 3 · 1m7 （ 1) 证 明 ： 当 b > 1 时 ， 级 数 〗 收 敛 · （ 2 ） b 取 何 值 时 ， 级 数 一 定 发 散 ？ 4 · 5 · 6 · 7 · 8 · （ 10 分 ） 求 函 数 项 级 数 的 收 敛 区 间 和 收 敛 域 ” · · 1m7 （ 0 < < 丌 ） 的 敛 散 性 · （ 10 分 ） 讨 论 级 数 〗 ， ， ） S1n / 7 （ 10 分 ） 判 断 下 列 广 义 积 分 的 收 敛 性 ： +00 1n0 + x. 2 ） 了 ln 无 0 诉 （ 1 一 丫 ） 2 + 0 （ 10 分 ） 计 算 / 0 ） ： £ e- COS 2 ／ d ／ · （ 巧 分 ） 设 丆 0 ） 为 以 2 丌 为 周 期 ， 且 在 [ 一 丌 ， 丌 ] 上 可 积 的 函 数 · ， 标 是 丆 0 ） 的 Fourier 系 数 。 1) 试 求 延 迟 函 数 丆 0 + 0 的 Fourier 系 数 ； 2 ） 若 丆 连 续 ， [ 一 丌 ， 丌 ] 上 分 段 光 滑 ， 试 求 卷 积 函 数 1 0 丆 0 + 0 的 Fourier 展 式 ， 并 由 此 推 出 Pars eval 等 式 · 9 · （ 巧 分 ） (1) 把 丆 ） = 无 2 在 （ 一 丌 ， 丌] 上 展 开 为 Fourier 级 数 2 （ 2 ） 利 用 （ 1) 的 结 论 证 明 〗 1 1 2 / 7 = 1 （ 2 一 1 ） 2 8 （ 3 ） 利 用 parseval 等 式 计 算 ： 〗 “ 1 = 1 / 74",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开资料个人解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-UNKNOWN-YEAR-FIN-Q06",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-UNKNOWN-YEAR-FIN",
    "paperTitle": "年份未知 高数B2 期末",
    "questionNumber": 6,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 6 题 · 积分计算",
    "source": "年份未知 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-%E6%9C%AA%E7%9F%A5%E5%B9%B4%E4%BB%BD-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-unknown-year-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-个人解答.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 6 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "高 等 数 学 B （ 下 ） ： 期 末 考 试 说 明 ： 答 题 一 律 写 在 答 题 纸 上 ， 写 在 此 页 上 无 效 。 1 一 仂 = 1 ， 2 ， · · · ） ， 判 断 级 数 〗 （ 一 1 ） \" 一 的 收 敛 性 。 （ 10 分 ） 设 况 2 / 7 一 1 = 1. 2 · （ 10 分 ） 求 积 分 S1n / 无 d 无 ， 0 其 中 > 0 ， 乃 > 0 ， m 0 · ln （ 10 分 ） 设 〗 为 正 项 级 数 ， 并 且 有 lim 3 · 1m7 （ 1) 证 明 ： 当 b > 1 时 ， 级 数 〗 收 敛 · （ 2 ） b 取 何 值 时 ， 级 数 一 定 发 散 ？ 4 · 5 · 6 · 7 · 8 · （ 10 分 ） 求 函 数 项 级 数 的 收 敛 区 间 和 收 敛 域 ” · · 1m7 （ 0 < < 丌 ） 的 敛 散 性 · （ 10 分 ） 讨 论 级 数 〗 ， ， ） S1n / 7 （ 10 分 ） 判 断 下 列 广 义 积 分 的 收 敛 性 ： +00 1n0 + x. 2 ） 了 ln 无 0 诉 （ 1 一 丫 ） 2 + 0 （ 10 分 ） 计 算 / 0 ） ： £ e- COS 2 ／ d ／ · （ 巧 分 ） 设 丆 0 ） 为 以 2 丌 为 周 期 ， 且 在 [ 一 丌 ， 丌 ] 上 可 积 的 函 数 · ， 标 是 丆 0 ） 的 Fourier 系 数 。 1) 试 求 延 迟 函 数 丆 0 + 0 的 Fourier 系 数 ； 2 ） 若 丆 连 续 ， [ 一 丌 ， 丌 ] 上 分 段 光 滑 ， 试 求 卷 积 函 数 1 0 丆 0 + 0 的 Fourier 展 式 ， 并 由 此 推 出 Pars eval 等 式 · 9 · （ 巧 分 ） (1) 把 丆 ） = 无 2 在 （ 一 丌 ， 丌] 上 展 开 为 Fourier 级 数 2 （ 2 ） 利 用 （ 1) 的 结 论 证 明 〗 1 1 2 / 7 = 1 （ 2 一 1 ） 2 8 （ 3 ） 利 用 parseval 等 式 计 算 ： 〗 “ 1 = 1 / 74",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开资料个人解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-UNKNOWN-YEAR-FIN-Q07",
    "course": "calculus",
    "chapter": "definite",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-UNKNOWN-YEAR-FIN",
    "paperTitle": "年份未知 高数B2 期末",
    "questionNumber": 7,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 7 题 · 积分计算",
    "source": "年份未知 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-%E6%9C%AA%E7%9F%A5%E5%B9%B4%E4%BB%BD-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-unknown-year-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-个人解答.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "积分计算"
    ],
    "stem": "原卷第 7 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "高 等 数 学 B （ 下 ） ： 期 末 考 试 说 明 ： 答 题 一 律 写 在 答 题 纸 上 ， 写 在 此 页 上 无 效 。 1 一 仂 = 1 ， 2 ， · · · ） ， 判 断 级 数 〗 （ 一 1 ） \" 一 的 收 敛 性 。 （ 10 分 ） 设 况 2 / 7 一 1 = 1. 2 · （ 10 分 ） 求 积 分 S1n / 无 d 无 ， 0 其 中 > 0 ， 乃 > 0 ， m 0 · ln （ 10 分 ） 设 〗 为 正 项 级 数 ， 并 且 有 lim 3 · 1m7 （ 1) 证 明 ： 当 b > 1 时 ， 级 数 〗 收 敛 · （ 2 ） b 取 何 值 时 ， 级 数 一 定 发 散 ？ 4 · 5 · 6 · 7 · 8 · （ 10 分 ） 求 函 数 项 级 数 的 收 敛 区 间 和 收 敛 域 ” · · 1m7 （ 0 < < 丌 ） 的 敛 散 性 · （ 10 分 ） 讨 论 级 数 〗 ， ， ） S1n / 7 （ 10 分 ） 判 断 下 列 广 义 积 分 的 收 敛 性 ： +00 1n0 + x. 2 ） 了 ln 无 0 诉 （ 1 一 丫 ） 2 + 0 （ 10 分 ） 计 算 / 0 ） ： £ e- COS 2 ／ d ／ · （ 巧 分 ） 设 丆 0 ） 为 以 2 丌 为 周 期 ， 且 在 [ 一 丌 ， 丌 ] 上 可 积 的 函 数 · ， 标 是 丆 0 ） 的 Fourier 系 数 。 1) 试 求 延 迟 函 数 丆 0 + 0 的 Fourier 系 数 ； 2 ） 若 丆 连 续 ， [ 一 丌 ， 丌 ] 上 分 段 光 滑 ， 试 求 卷 积 函 数 1 0 丆 0 + 0 的 Fourier 展 式 ， 并 由 此 推 出 Pars eval 等 式 · 9 · （ 巧 分 ） (1) 把 丆 ） = 无 2 在 （ 一 丌 ， 丌] 上 展 开 为 Fourier 级 数 2 （ 2 ） 利 用 （ 1) 的 结 论 证 明 〗 1 1 2 / 7 = 1 （ 2 一 1 ） 2 8 （ 3 ） 利 用 parseval 等 式 计 算 ： 〗 “ 1 = 1 / 74",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开资料个人解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-UNKNOWN-YEAR-FIN-Q08",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-UNKNOWN-YEAR-FIN",
    "paperTitle": "年份未知 高数B2 期末",
    "questionNumber": 8,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 8 题 · 无穷级数",
    "source": "年份未知 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-%E6%9C%AA%E7%9F%A5%E5%B9%B4%E4%BB%BD-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-unknown-year-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-个人解答.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 8 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "高 等 数 学 B （ 下 ） ： 期 末 考 试 说 明 ： 答 题 一 律 写 在 答 题 纸 上 ， 写 在 此 页 上 无 效 。 1 一 仂 = 1 ， 2 ， · · · ） ， 判 断 级 数 〗 （ 一 1 ） \" 一 的 收 敛 性 。 （ 10 分 ） 设 况 2 / 7 一 1 = 1. 2 · （ 10 分 ） 求 积 分 S1n / 无 d 无 ， 0 其 中 > 0 ， 乃 > 0 ， m 0 · ln （ 10 分 ） 设 〗 为 正 项 级 数 ， 并 且 有 lim 3 · 1m7 （ 1) 证 明 ： 当 b > 1 时 ， 级 数 〗 收 敛 · （ 2 ） b 取 何 值 时 ， 级 数 一 定 发 散 ？ 4 · 5 · 6 · 7 · 8 · （ 10 分 ） 求 函 数 项 级 数 的 收 敛 区 间 和 收 敛 域 ” · · 1m7 （ 0 < < 丌 ） 的 敛 散 性 · （ 10 分 ） 讨 论 级 数 〗 ， ， ） S1n / 7 （ 10 分 ） 判 断 下 列 广 义 积 分 的 收 敛 性 ： +00 1n0 + x. 2 ） 了 ln 无 0 诉 （ 1 一 丫 ） 2 + 0 （ 10 分 ） 计 算 / 0 ） ： £ e- COS 2 ／ d ／ · （ 巧 分 ） 设 丆 0 ） 为 以 2 丌 为 周 期 ， 且 在 [ 一 丌 ， 丌 ] 上 可 积 的 函 数 · ， 标 是 丆 0 ） 的 Fourier 系 数 。 1) 试 求 延 迟 函 数 丆 0 + 0 的 Fourier 系 数 ； 2 ） 若 丆 连 续 ， [ 一 丌 ， 丌 ] 上 分 段 光 滑 ， 试 求 卷 积 函 数 1 0 丆 0 + 0 的 Fourier 展 式 ， 并 由 此 推 出 Pars eval 等 式 · 9 · （ 巧 分 ） (1) 把 丆 ） = 无 2 在 （ 一 丌 ， 丌] 上 展 开 为 Fourier 级 数 2 （ 2 ） 利 用 （ 1) 的 结 论 证 明 〗 1 1 2 / 7 = 1 （ 2 一 1 ） 2 8 （ 3 ） 利 用 parseval 等 式 计 算 ： 〗 “ 1 = 1 / 74",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开资料个人解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  },
  {
    "id": "PKU-B2-UNKNOWN-YEAR-FIN-Q09",
    "course": "calculus",
    "chapter": "series",
    "kind": "final",
    "paper": [
      "final"
    ],
    "paperId": "PKU-B2-UNKNOWN-YEAR-FIN",
    "paperTitle": "年份未知 高数B2 期末",
    "questionNumber": 9,
    "type": "证明题",
    "difficulty": 3,
    "time": 12,
    "title": "第 9 题 · 无穷级数",
    "source": "年份未知 高数B2 期末（公开真题）",
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-%E6%9C%AA%E7%9F%A5%E5%B9%B4%E4%BB%BD-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-期末.pdf",
    "page": 1,
    "pageEnd": 1,
    "pageImages": [
      {
        "src": "assets/exams/pku-b2-unknown-year-fin/page-0001.jpg",
        "page": 1
      }
    ],
    "solutionSource": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-个人解答.pdf",
    "solutionKind": "公开资料个人解答",
    "tags": [
      "无穷级数"
    ],
    "stem": "原卷第 9 大题（PDF 第 1 页）。数学公式和图形请以下方原页图为准。",
    "searchText": "高 等 数 学 B （ 下 ） ： 期 末 考 试 说 明 ： 答 题 一 律 写 在 答 题 纸 上 ， 写 在 此 页 上 无 效 。 1 一 仂 = 1 ， 2 ， · · · ） ， 判 断 级 数 〗 （ 一 1 ） \" 一 的 收 敛 性 。 （ 10 分 ） 设 况 2 / 7 一 1 = 1. 2 · （ 10 分 ） 求 积 分 S1n / 无 d 无 ， 0 其 中 > 0 ， 乃 > 0 ， m 0 · ln （ 10 分 ） 设 〗 为 正 项 级 数 ， 并 且 有 lim 3 · 1m7 （ 1) 证 明 ： 当 b > 1 时 ， 级 数 〗 收 敛 · （ 2 ） b 取 何 值 时 ， 级 数 一 定 发 散 ？ 4 · 5 · 6 · 7 · 8 · （ 10 分 ） 求 函 数 项 级 数 的 收 敛 区 间 和 收 敛 域 ” · · 1m7 （ 0 < < 丌 ） 的 敛 散 性 · （ 10 分 ） 讨 论 级 数 〗 ， ， ） S1n / 7 （ 10 分 ） 判 断 下 列 广 义 积 分 的 收 敛 性 ： +00 1n0 + x. 2 ） 了 ln 无 0 诉 （ 1 一 丫 ） 2 + 0 （ 10 分 ） 计 算 / 0 ） ： £ e- COS 2 ／ d ／ · （ 巧 分 ） 设 丆 0 ） 为 以 2 丌 为 周 期 ， 且 在 [ 一 丌 ， 丌 ] 上 可 积 的 函 数 · ， 标 是 丆 0 ） 的 Fourier 系 数 。 1) 试 求 延 迟 函 数 丆 0 + 0 的 Fourier 系 数 ； 2 ） 若 丆 连 续 ， [ 一 丌 ， 丌 ] 上 分 段 光 滑 ， 试 求 卷 积 函 数 1 0 丆 0 + 0 的 Fourier 展 式 ， 并 由 此 推 出 Pars eval 等 式 · 9 · （ 巧 分 ） (1) 把 丆 ） = 无 2 在 （ 一 丌 ， 丌] 上 展 开 为 Fourier 级 数 2 （ 2 ） 利 用 （ 1) 的 结 论 证 明 〗 1 1 2 / 7 = 1 （ 2 一 1 ） 2 8 （ 3 ） 利 用 parseval 等 式 计 算 ： 〗 “ 1 = 1 / 74",
    "answer": "已关联公开解答资料，请打开核对；PDF 解答尚未转写为网页逐步解析。",
    "steps": [],
    "analysis": "公开资料个人解答已关联；其内容不作为北大官方网页详解。",
    "pitfalls": [],
    "needsReview": "OCR 仅用于定位与搜索，可能存在公式乱码；逐小题文字与网页详解尚待校对。"
  }
];
window.EXAM_PAPERS = [
  {
    "id": "PKU-B1-2020-MID",
    "title": "2020 高数B1 期中",
    "year": "2020",
    "volume": "B1",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B1-2020-MID-Q01",
      "PKU-B1-2020-MID-Q02",
      "PKU-B1-2020-MID-Q03",
      "PKU-B1-2020-MID-Q04",
      "PKU-B1-2020-MID-Q05",
      "PKU-B1-2020-MID-Q06",
      "PKU-B1-2020-MID-Q07"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2020%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2020-期中.pdf",
    "localSolution": "sources\\pku-exams\\上学期期中\\2020期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "textStatus": "Markdown 题干与详解"
  },
  {
    "id": "PKU-B1-2023-MID",
    "title": "2023 高数B1 期中",
    "year": "2023",
    "volume": "B1",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B1-2023-MID-Q01",
      "PKU-B1-2023-MID-Q02",
      "PKU-B1-2023-MID-Q03",
      "PKU-B1-2023-MID-Q04",
      "PKU-B1-2023-MID-Q05",
      "PKU-B1-2023-MID-Q06",
      "PKU-B1-2023-MID-Q07",
      "PKU-B1-2023-MID-Q08",
      "PKU-B1-2023-MID-Q09"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中.pdf",
    "localSolution": "sources\\pku-exams\\上学期期中\\高等数学B1-2023-期中-个人解答-by-数竞之捷.pdf",
    "solutionKind": "公开资料个人解答",
    "textStatus": "Markdown 题干与详解"
  },
  {
    "id": "PKU-B1-2024-MID",
    "title": "2024 高数B1 期中",
    "year": "2024",
    "volume": "B1",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B1-2024-MID-Q01",
      "PKU-B1-2024-MID-Q02",
      "PKU-B1-2024-MID-Q03",
      "PKU-B1-2024-MID-Q04",
      "PKU-B1-2024-MID-Q05",
      "PKU-B1-2024-MID-Q06",
      "PKU-B1-2024-MID-Q07",
      "PKU-B1-2024-MID-Q08"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中.pdf",
    "localSolution": "sources\\pku-exams\\上学期期中\\高等数学B1-2024-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "textStatus": "Markdown 题干"
  },
  {
    "id": "PKU-B1-2025-MID",
    "title": "2025 高数B1 期中",
    "year": "2025",
    "volume": "B1",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B1-2025-MID-Q01",
      "PKU-B1-2025-MID-Q02",
      "PKU-B1-2025-MID-Q03",
      "PKU-B1-2025-MID-Q04",
      "PKU-B1-2025-MID-Q05",
      "PKU-B1-2025-MID-Q06",
      "PKU-B1-2025-MID-Q07",
      "PKU-B1-2025-MID-Q08"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2025-期中.pdf",
    "localSolution": "sources\\pku-exams\\上学期期中\\2025期中答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "textStatus": "Markdown 题干与详解"
  },
  {
    "id": "PKU-B1-2023-FIN",
    "title": "2023 高数B1 期末",
    "year": "2023",
    "volume": "B1",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B1-2023-FIN-Q01",
      "PKU-B1-2023-FIN-Q02",
      "PKU-B1-2023-FIN-Q03",
      "PKU-B1-2023-FIN-Q04",
      "PKU-B1-2023-FIN-Q05",
      "PKU-B1-2023-FIN-Q06",
      "PKU-B1-2023-FIN-Q07",
      "PKU-B1-2023-FIN-Q08",
      "PKU-B1-2023-FIN-Q09"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2023%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2023-期末.pdf",
    "localSolution": "sources\\pku-exams\\上学期期末\\2023期末答案.md",
    "solutionKind": "公开仓库 Markdown 参考解答",
    "textStatus": "Markdown 题干与详解"
  },
  {
    "id": "PKU-B1-2024-FIN",
    "title": "2024 高数B1 期末",
    "year": "2024",
    "volume": "B1",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B1-2024-FIN-Q01",
      "PKU-B1-2024-FIN-Q02",
      "PKU-B1-2024-FIN-Q03",
      "PKU-B1-2024-FIN-Q04",
      "PKU-B1-2024-FIN-Q05",
      "PKU-B1-2024-FIN-Q06",
      "PKU-B1-2024-FIN-Q07",
      "PKU-B1-2024-FIN-Q08"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "localSolution": "sources\\pku-exams\\上学期期末\\高等数学B1-2024-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "textStatus": "Markdown 题干"
  },
  {
    "id": "PKU-B1-2025-FIN",
    "title": "2025 高数B1 期末",
    "year": "2025",
    "volume": "B1",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B1-2025-FIN-Q01",
      "PKU-B1-2025-FIN-Q02",
      "PKU-B1-2025-FIN-Q03",
      "PKU-B1-2025-FIN-Q04",
      "PKU-B1-2025-FIN-Q05",
      "PKU-B1-2025-FIN-Q06",
      "PKU-B1-2025-FIN-Q07",
      "PKU-B1-2025-FIN-Q08"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "",
    "localSolution": "",
    "solutionKind": "",
    "textStatus": "Markdown 题干"
  },
  {
    "id": "PKU-B2-2019-MID",
    "title": "2019 高数B2 期中",
    "year": "2019",
    "volume": "B2",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B2-2019-MID-Q01",
      "PKU-B2-2019-MID-Q02",
      "PKU-B2-2019-MID-Q03",
      "PKU-B2-2019-MID-Q04",
      "PKU-B2-2019-MID-Q05",
      "PKU-B2-2019-MID-Q06",
      "PKU-B2-2019-MID-Q07"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2019%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2019-期中.pdf",
    "localSolution": "",
    "solutionKind": "",
    "textStatus": "Markdown 题干"
  },
  {
    "id": "PKU-B2-2023-MID",
    "title": "2023 高数B2 期中",
    "year": "2023",
    "volume": "B2",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B2-2023-MID-Q01",
      "PKU-B2-2023-MID-Q02",
      "PKU-B2-2023-MID-Q03",
      "PKU-B2-2023-MID-Q04",
      "PKU-B2-2023-MID-Q05",
      "PKU-B2-2023-MID-Q06",
      "PKU-B2-2023-MID-Q07",
      "PKU-B2-2023-MID-Q08",
      "PKU-B2-2023-MID-Q09",
      "PKU-B2-2023-MID-Q10"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2023%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中.pdf",
    "localSolution": "sources\\pku-exams\\下学期期中\\高等数学B2-2023-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "textStatus": "Markdown 题干"
  },
  {
    "id": "PKU-B2-2024-MID",
    "title": "2024 高数B2 期中",
    "year": "2024",
    "volume": "B2",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B2-2024-MID-Q01",
      "PKU-B2-2024-MID-Q02",
      "PKU-B2-2024-MID-Q03",
      "PKU-B2-2024-MID-Q04",
      "PKU-B2-2024-MID-Q05",
      "PKU-B2-2024-MID-Q06",
      "PKU-B2-2024-MID-Q07",
      "PKU-B2-2024-MID-Q08",
      "PKU-B2-2024-MID-Q09"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2024%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中.pdf",
    "localSolution": "sources\\pku-exams\\下学期期中\\高等数学B2-2024-期中-个人解答-by-不太开心的咖啵猫.pdf",
    "solutionKind": "公开资料个人解答",
    "textStatus": "Markdown 题干"
  },
  {
    "id": "PKU-B2-2025-MID",
    "title": "2025 高数B2 期中",
    "year": "2025",
    "volume": "B2",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B2-2025-MID-Q01",
      "PKU-B2-2025-MID-Q02",
      "PKU-B2-2025-MID-Q03",
      "PKU-B2-2025-MID-Q04",
      "PKU-B2-2025-MID-Q05",
      "PKU-B2-2025-MID-Q06",
      "PKU-B2-2025-MID-Q07",
      "PKU-B2-2025-MID-Q08"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/2025%E6%9C%9F%E4%B8%AD.md",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中.pdf",
    "localSolution": "sources\\pku-exams\\下学期期中\\高等数学B2-2025-期中-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "textStatus": "Markdown 题干"
  },
  {
    "id": "PKU-B2-2024-FIN",
    "title": "2024 高数B2 期末",
    "year": "2024",
    "volume": "B2",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B2-2024-FIN-Q01",
      "PKU-B2-2024-FIN-Q02",
      "PKU-B2-2024-FIN-Q03",
      "PKU-B2-2024-FIN-Q04",
      "PKU-B2-2024-FIN-Q05",
      "PKU-B2-2024-FIN-Q06",
      "PKU-B2-2024-FIN-Q07",
      "PKU-B2-2024-FIN-Q08",
      "PKU-B2-2024-FIN-Q09"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2024%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末.pdf",
    "localSolution": "sources\\pku-exams\\下学期期末\\高等数学B2-2024-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "textStatus": "Markdown 题干"
  },
  {
    "id": "PKU-B2-2025-FIN",
    "title": "2025 高数B2 期末",
    "year": "2025",
    "volume": "B2",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B2-2025-FIN-Q01",
      "PKU-B2-2025-FIN-Q02",
      "PKU-B2-2025-FIN-Q03",
      "PKU-B2-2025-FIN-Q04",
      "PKU-B2-2025-FIN-Q05",
      "PKU-B2-2025-FIN-Q06",
      "PKU-B2-2025-FIN-Q07"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/2025%E6%9C%9F%E6%9C%AB.md",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末.pdf",
    "localSolution": "sources\\pku-exams\\下学期期末\\高等数学B2-2025-期末-个人解答-by-ccfrog.pdf",
    "solutionKind": "公开资料个人解答",
    "textStatus": "Markdown 题干"
  },
  {
    "id": "PKU-B1-2021-XYT-MID",
    "title": "2022 秋季 高数B1 期中 · 谢彦桐模拟",
    "year": "2022",
    "volume": "B1",
    "kind": "midterm",
    "term": "期中",
    "mock": true,
    "questionIds": [
      "PKU-B1-2021-XYT-MID-Q01",
      "PKU-B1-2021-XYT-MID-Q02",
      "PKU-B1-2021-XYT-MID-Q03",
      "PKU-B1-2021-XYT-MID-Q04",
      "PKU-B1-2021-XYT-MID-Q05",
      "PKU-B1-2021-XYT-MID-Q06",
      "PKU-B1-2021-XYT-MID-Q07",
      "PKU-B1-2021-XYT-MID-Q08",
      "PKU-B1-2021-XYT-MID-Q09"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD-xyt%E5%8A%A9%E6%95%99%E6%A8%A1%E6%8B%9F%E9%A2%98.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-xyt助教模拟题.pdf",
    "localSolution": "",
    "solutionKind": "",
    "pageCount": 2,
    "sourceNote": "仓库文件名含 2021，原卷封面明确标注 2022 秋季、2022.10；按卷面年份展示，并保留原始文件路径。",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "2022 秋 季 高 等 数 学 B 期 中 模 拟 考 试 （ 更 正 版 ） 命 题 人 ： DARKO 2022 · 10 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 点 ， 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 川 分 ） 多 选 题 ， 少 选 错 选 均 不 得 分 ， 不 需 要 给 出 解 答 过 程 1. 下 列 各 式 中 总 是 正 确 的 有 哪 些 A. 2 C. 2 SIII X dx < 2 SIII X 2 B. 2 D · SIII dx > 1 1 SIII dx > 一 2 SIII 2 · 设 上 定 义 在 [ 1 ， + ） 上 的 非 负 单 调 下 降 连 续 函 数 ， 定 义 = 乥 起 0 （ 左 ） ， 那 么 下 列 各 式 中 总 是 正 确 的 有 哪 些 72 ， A.sn f(x)dx 1 + 1 C.sn > 1 B.sn 1 ） + 1 + 1 f(x)dx 1 自 变 量 为 的 极 限 视 为 函 数 极 题 2 · （ 分 ） 求 极 限 ， 自 变 量 为 “ 的 极 限 视 为 序 列 极 限 ， 限 。 使 用 洛 必 达 法 则 不 得 分 。 12021 + 22021 + ． “ + 2 021 2022 2022 1 2.limx—++oo SIII ． + COS 2 0 2 2 1011 sin(3x)—3 sin 3.li111T+0 3 题 3 · 02 分 ） 计 算 积 分 0 COS arctan(e l+sin 2 2 2 + 2x + 13 0 一 2 ） （ 1 + ） 2 题 4 · 分 ） 求 所 有 可 能 的 的 参 数 a ， b 使 得 ） 在 一 1 处 可 导 ， 其 中 axex + bxx 1 x > 1 ， x < 1.\n题 5 · 02 分 ） 设 刁 是 上 以 丿 为 周 期 的 连 续 函 数 ， 求 证 ： 题 6 · 分 ） 计 算 曲 线 一 不 sin 在 e [ 0 ， 丌 ] 部 分 的 弧 长 。 题 7 · 02 分 ） 考 虑 方 程 一 tanx 的 正 实 根 ： I. 证 明 ： 方 程 一 tanx 的 正 实 根 有 无 穷 多 个 。 存 在 c e 得 丆@ 2 · 如 果 将 方 程 = 的 正 实 根 从 小 到 大 排 成 一 列 { } ， 证 明 lirnn+00 （ + 1 _ 题 8 · 02 分 ） 设 “ e N* ， 定 义 序 列 一 立 ‰ ， 回 答 下 列 问 题 1. 使 用 e 一 N 语 言 证 明 lirnn+00 觞 2 · 求 所 有 正 实 数 a 使 得 lirnr - 一 1 严 收 敛 。 题 9 · 分 ） 给 定 正 整 数 a > 0 ， 定 义 函 数 国 数 使 得 ‰ ） （ \" ） （ 0 ） = 0 。 2 x2 + 1 求 所 有 的 自 然"
  },
  {
    "id": "PKU-B1-2021-MID",
    "title": "2021 高数B1 期中",
    "year": "2021",
    "volume": "B1",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B1-2021-MID-Q01",
      "PKU-B1-2021-MID-Q02",
      "PKU-B1-2021-MID-Q03",
      "PKU-B1-2021-MID-Q04",
      "PKU-B1-2021-MID-Q05",
      "PKU-B1-2021-MID-Q06"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中.pdf",
    "localSolution": "sources\\pku-exams\\上学期期中\\高等数学B1-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "pageCount": 5,
    "sourceNote": "",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 完 期 中 考 讠 式 参 考 答 案 2021 一 2022 学 年 第 1 学 期 考 试 科 目 高 等 数 学 BI 本 试 题 共 6 道 大 题 ， 满 分 100 分 请 特 别 注 意 ： 在 解 答 下 面 所 有 试 题 过 程 中 ， 不 可 直 接 引 用 由 主 讲 老 师 划 定 的 教 材 中 本 次 考 试 范 围 之 外 的 高 等 数 学 定 理 和 公 式 。 如 果 有 争 议 ， 以 主 讲 老 师 判 定 为 准 。 1 · （ 15 分 ） 导 数 类 基 本 计 算 题 。 （ 1 ） （ 5 分 ） 。 求 函 数 0 ） = （ 0 < < 1 ） 的 导 函 数 尸 0 ） arCSIIl .T （ 2 ） （ 5 分 ） 。 求 函 数 0 ） = 了 （ > 1 ） 的 导 函 数 尸 0 ） e 1 + ln t （ 3 ） （ 5 分 ） 。 求 函 数 0 ） = arctan 在 一 0 点 的 3 阶 导 数 严 （ 0 ） 2 · （ 15 分 ） 积 分 类 基 本 计 算 题 。 （ 1 ） （ 5 分 ） 。 求 定 积 分 2 SIII COS X dx 0 1 + sin 圭 上 从 点 （ 0 ， 0 ） 到 点 （ 1 与 的 弧 长 。 （ 2 ） （ 5 分 ） · 求 直 角 坐 标 0 给 出 的 抛 物 线 （ 3 ） （ 5 分 ） · 设 奇 数 “ 3 · 求 极 坐 标 （ 7 、 ， 给 出 的 “ 叶 玫 瑰 线 7 、 = （ 7 司 ） ， 0 < 0 < 2 丌 所 围 的 有 界 图 形 的 面 积\n3 · （ 15 分 ） 假 设 0 > 0 ， 对 于 每 个 正 整 数 “ 有 + 1 存 在 ， 证 明 lim 一 今 亻 义 》 并 求 出 此 极 限 的 值 。 4 · （ 20 分 ） 设 > 0 ， 定 义 证 明 方 程 刀 0 + 1 ） = 刀 0 ） SIII X + 2021 有 无 穷 个 互 不 相 等 的 正 实 数 解 。\n5 · （ 15 分 ） 证 明 ： 对 于 [ 0 ， 1 ] 上 的 任 何 连 续 函 数 0 ） ， 等 式 lim ） sin （ “ ） 都 成 立 。 （ 要 求 写 出 证 明 的 每 步 过 程 和 理 由 。 注 ： 本 题 中 没 有 假 定 0 ） 的 导 数 尸 0 ） 存 在 。 因 此 ， 如 果 本 题 解 答 中 用 到 了 导 数 尸 0 ） 的 存 在 性 ， 则 不 能 得 分 。 ）\n6 · （ 20 分 ） （ 基 础 概 念 的 深 入 理 解 · ） 设 = ） = Ax 一 g(l + 0 · 1 ） 一 g(l) At = 0 · 1 = 0 · 21 （ 1 ） （ 7 分 ） 当 把 作 为 自 变 量 时 ， 函 数 = ，砌@） ） 的 二 阶 微 分 记 为 = g(t) 的 一 阶 微 分 记 为 dtx dt!J 函 数\n计 算 出 ： 当 = 1 ， 一 0 · 1 时 ， 函 数 一 f(g(t)) 的 二 阶 微 分 弗 ： 1 ， = 0 · 1 数 = g(t) 的 一 阶 微 分 玮 一 1 = 0 ． 1 （ 2 ） （ 7 分 ） 当 把 作 为 自 变 量 时 ， 函 数 一 国 的 二 阶 微 分 记 为 ， 的 函 数 ） 的 一 阶 微 分 记 为 （ 看 作 的 函 数 ） 的 一 陨 微 分 d ， 叫 一 1 = 0 ． 21 = 1 和 函 （ 看 作 （ 3 ） （ 6 分 ） @“ ） 2 t 计 算 出 ： 当 = 1 ， Ax = 0 · 21 时 ， 函 数 = 0 ） 的 二 阶 微 分 一 1 ， = 0 ． 21 与 (dxx)2 x=l, Ax A = 0 · 1 和 相 等 吗 ？ = 0 · 21"
  },
  {
    "id": "PKU-B1-2022-MID",
    "title": "2022 高数B1 期中",
    "year": "2022",
    "volume": "B1",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B1-2022-MID-Q01",
      "PKU-B1-2022-MID-Q02",
      "PKU-B1-2022-MID-Q04",
      "PKU-B1-2022-MID-Q05",
      "PKU-B1-2022-MID-Q06"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中.pdf",
    "localSolution": "sources\\pku-exams\\上学期期中\\高等数学B1-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "pageCount": 4,
    "sourceNote": "公开 PDF 共 4 页，页面从第 2 题直接跳至第 4 题；本站未虚构或补写缺失的第 3 题。",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 完 期 中 讠 式 题 参 考 答 案 2022 一 2023 学 年 第 1 学 期 考 试 科 目 高 等 数 学 BI 本 试 题 共 6 道 大 题 ， 满 分 100 分 1 · （ 20 分 ） （ 1 ） （ 6 分 ） ． 求 出 序 列 极 限 （ 2 ） （ 7 分 ） ． 求 出 序 列 极 限 lim （ 3 ） （ 7 分 ） · 求 出 函 数 极 限 lim 一 斗 1 义 冫 2 + 左 COS 1 2 0 lim （ 1 + tan x)sin x ． 分 0 （ 注 ： 在 解 本 小 题 中 ， 不 可 直 接 引 用 期 中 考 试 范 围 之 外 的 洛 必 达 法 则 和 高 阶 泰 勒 公 式 。 ）\n2 · （ 20 分 ） （ 1 ） （ 6 分 ） · 设 > 0 · 求 出 函 数 的 导 函 数 尸@） （ 2 ） （ 7 分 ） 。 设 < 0 求 出 函 数 的 导 函 数 g'@） · （ 3 ） （ 7 分 ） · 设 1 · 求 出 函 数 4 阶 导 函 数 五@）@） · 1\n4 · （ 15 分 ） 设 K 是 由 曲 线 弧 一 产 （ 0 1 ） 及 直 线 转 一 周 而 成 的 旋 转 体 。 求 出 K 的 侧 面 积 。 5 · （ 10 分 ） 设 a 为 正 实 数 ， b 为 正 实 数 ， c 为 正 实 数 ， 丆 0 ） 是 （ 一 ～ 一 0 所 围 成 的 曲 边 梯 形 绕 轴 旋 ） 上 的 连 续 函 数 ， lim 丆 0 ） b a; 一 今 一 1 义 冫 证 明 丆 0 ） 在 （ 一 ～ ， + ） 上 至 少 有 两 个 不 同 的 实 数 根 7 、 1 ， lim 0 ） 7 、 1 关 V'2\n6 · （ 20 分 ） 设 ln （ 1 2 厂 cos + 7 、 2 ） dx “ 4 （ 7 、 2 ） （ 1 ） （ 12 分 ） · 证 明 ： 对 于 7 、 e （ 一 1 ， 1 ） ， 有 2 “ 4 （ r ） （ 4 分 ） · 证 明 ： 7 、 ） 在 （ 一 1 ， 与 上 为 有 界 函 数 · （ 4 分 ） · 对 于 任 意 7 、 e （ 一 1 ， 1 ） ， （ 注 ： 本 题 要 求 写 出 详 细 过 程 。 ） （ 2 ） （ 3 ） 从 上 面 （ 1 ） 和 （ 2 ） 出 发 推 算 出 7 、 ） 的 值 。"
  },
  {
    "id": "PKU-B1-2020-FIN",
    "title": "2020 高数B1 期末",
    "year": "2020",
    "volume": "B1",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B1-2020-FIN-Q01",
      "PKU-B1-2020-FIN-Q02",
      "PKU-B1-2020-FIN-Q03",
      "PKU-B1-2020-FIN-Q04",
      "PKU-B1-2020-FIN-Q05",
      "PKU-B1-2020-FIN-Q06"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2020-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末.pdf",
    "localSolution": "sources\\pku-exams\\上学期期末\\高等数学B1-2020-期末-官方解答（二元泰勒系数有误）.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "pageCount": 5,
    "sourceNote": "",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 事 完 期 末 考 讠 式 参 考 答 案 2020 _ 2021 学 年 第 1 学 期 考 试 科 目 高 等 数 学 BI 考 试 时 间 2021 年 1 月 14 日 上 午 本 试 题 共 6 道 大 题 ， 满 分 100 分 （ 极 限 题 ） 下 面 的 极 限 存 在 吗 ？ 如 果 存 在 ， 求 出 极 限 值 。 1 · （ 15 分 ） （ 1 ） （ 2 ） （ 3 ） 2 · （ 15 分 ） （ 5 分 ） （ 5 分 ） （ 5 分 ） 2 cos 一 2 + 2 lim 4 二 元 函 数 的 极 限 lim x8 + 8 0 （ 0 ， 0 ） 二 元 函 数 的 极 限 lim 0 + sin cos 0 + （ 0 ， 0 ） （ 极 值 题 ） 求 出 闭 区 间 [ 一 1 ， 1 ] 上 的 一 元 函 数 0 ） = 1 2 X 3 如 果 不 存 在 ， 写 出 理 由 。 达 到 最 小 值 的 所 有 [ 一 1 ， 1 ] 上 的 占\n3 · （ 20 分 ） （ 泰 勒 多 项 式 题 ） （ 15 分 ） 设 b 是 实 数 ， b 旁 0 · 求 出 二 元 函 数 0 ， 一 arctan 一 在 点 (), b) 处 （ 1 ） 的 二 阶 泰 勒 多 项 式 。 （ 2 ） （ 5 分 ） 设 a < b, 77 为 正 整 数 ， 函 数 0 (), b) 在 (), b) 中 每 点 都 有 + 1 ） 阶 导 数 ， 定 义 二 元 函 数 0 @ b) × b) + 为 求 出 丆 0 ， 对 的 一 阶 偏 导 函 数 匹@塑 严 ） 劬\n4 · （ 10 分 ） （ 隐 函 数 题 ） 证 明 ： 对 任 意 给 定 的 实 数 伊 存 在 点 1 的 开 邻 域 0 ， 存 在 点 1 的 开 邻 域 ， 存 在 唯 一 的 函 数 一 国 ， x e 0 ） e W 满 足 方 程 + 矿 一 2x 一 0 5 · （ 15 分 ） （ 应 用 题 ） 设 在 空 间 中 0 平 面 之 外 的 点 0 泓 2 ） 处 的 电 势 = 出 在 点 （ 1 ， 是 1 ） 处 ， 电 势 下 降 最 快 的 方 向 上 的 单 位 向 量 。 6 · （ 25 分 ） （ 空 间 解 析 几 何 与 多 元 函 数 综 合 题 ） 设 空 间 中 的 平 面 K ： + + 骁 一 6 与 轴 ， 轴 ， 2 轴 分 别 交 于 三 点 0 0 · 中 一 个 动 点 H 与 平 面 K 保 持 恒 定 的 距 离 H 在 平 面 K 上 的 垂 直 投 影 记 为 M · 假 设 M 是 在 以 且 ， 0 0 为 顶 点 的 三 角 形 AABC 之 中 ， （ 1 ） （ 2 ） （ 3 ） （ 4 ） （ 5 分 ） （ 5 分 ） （ 5 分 ） （ 10 分 ） M 到 三 条 边 0 CA ， 的 距 离 分 别 记 为 佑 7 、 求 出 三 角 形 A 且 月 0 的 面 积 。 用 q, 7 、 表 示 以 ， 0 0 H 为 四 个 顶 点 的 四 面 体 的 表 面 积 S(), q, 7 、 ） 写 出 变 量 q, 7 、 必 须 满 足 的 约 束 条 件 。 求 出 以 q, 7 、 为 变 量 的 函 数 S(), q, r) 的 条 件 极 值 的 稳 定 占\n\n"
  },
  {
    "id": "PKU-B1-2021-FIN",
    "title": "2021 高数B1 期末",
    "year": "2021",
    "volume": "B1",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B1-2021-FIN-Q01",
      "PKU-B1-2021-FIN-Q02",
      "PKU-B1-2021-FIN-Q03",
      "PKU-B1-2021-FIN-Q04",
      "PKU-B1-2021-FIN-Q05",
      "PKU-B1-2021-FIN-Q06",
      "PKU-B1-2021-FIN-Q07"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2021-期末.pdf",
    "localSolution": "",
    "solutionKind": "",
    "pageCount": 7,
    "sourceNote": "",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "北 京 大 学 数 学 科 学 学 院 2021 一 22 （ 1 ） “ 高 等 数 学 BI ” 期 末 试 题 答 案 姓 名 子 万 共 7 道 大 题 在 下 面 试 题 中 ， 记 实 数 域 ， 记 标 准 的 “ 维 欧 氏 空 间 。 1 · （ 10 分 ） 证 明 ： 任 给 e ， 存 在 0(x) e （ 0 ， 1 ） 使 得 arctan X 2 · （ 20 分 ） 未 定 式 的 极 限 。 （ 1 ） · （ 10 分 ） 求 出 lim 1 + ） 2 2 t an X X SIYI 1 COS X 2 （ 2 ） · （ 10 分 ） 设 “ 是 任 给 的 正 整 数 ， 对 于 每 个 1 孓 “ 是 任 给 的 正 实 数 。 1 lim 宅 0 求 出\n3 · （ 15 分 ） 设 正 整 数 ” 2 · 求 出 1 在 ： 0 点 的 （ 2 “ + 1 ） 阶 局 部 泰 勒 公 式 。 2 2x + 5x\n（ 注 ： 本 题 中 的 正 负 号 需 要 细 心 对 上 正 确 位 置 。 学 生 有 可 能 不 小 心 而 出 错 。 如 果 最 后 的 表 达 式 不 完 全 对 ， 只 要 思 路 正 确 ， 可 以 给 部 分 分 数 。 改 卷 的 助 教 们 要 协 调 好 各 自 给 分 标 准 的 前 后 一 致 。 ） 4 · （ 10 分 ） 定 义 三 元 函 数 0 为 （ 1 ） · （ 6 分 ） 计 算 出 在 点 （ 0 ， 0 ， 0 ） 处 三 个 偏 导 数 （ 2 ） · （ 4 分 ） 三 元 函 数 在 点 @， 0 ， 0 ） 处 可 微 吗 ？ 当 = （ 0 ， 0 ， 0 ） 0 ， 0 ， 0 ） ， 撮 0 ， 0 ， 0 ） ， 00 ， 0 ， 0 ） 证 明 你 的 结 论 。 5 · （ 15 分 ） 设 和 g ： 都 有 连 续 的 二 阶 导 函 数 。 任 给 e ， 当 关 0 时 ， 计 算 出 h “ 0 ） + 2 xy / 2 ， 尹 0 ， + 方 0 ） 定 义\n6 · （ 20 分 ） 设 3 丆 0 ， 2 ） 2 3 （ 1 ） · （ 5 分 ） 证 明 ： 存 在 中 点 （ 1 ， 1 ） 的 一 个 邻 域 刀 以 及 刀 上 唯 一 的 隐 函 数 2 一 之 0 ） 满 足 丆 （ 20 ） 2 （ 1 ， 1 ） 0 1 （ 2 ） · （ 5 分 ） 求 出 在 点 （ 1 ， 1 ） 处 函 数 z(x ， 的 值 减 少 最 快 的 方 向 上 的 单 位 向 量 E · （ 3 ） · （ 10 分 ） 设 中 平 面 + 一 2z 一 1 的 z 分 量 为 正 的 法 向 量 记 为 N 。 向 量 (), 0 ） 是 中 向 量 。 求 出 N 和 （ 0 0 ） 的 夹 角 余 弦 。\n7 · （ 10 分 ） 给 定 正 整 数 “ > 3 。 求 出 半 径 为 1 的 圆 的 内 接 “ 边 形 所 能 达 到 的 最 大 面 积 。 （ 注 ： 要 求 写 出 解 答 的 详 细 过 程 。 如 果 用 到 教 材 中 没 有 明 确 写 成 定 理 的 某 个 不 等 式 ， 则 要 求 写 出 从 教 材 中 定 义 和 定 理 出 发 推 出 此 不 等 式 的 详 细 过 程 。 ）\n\n"
  },
  {
    "id": "PKU-B1-2022-XYT-FIN",
    "title": "2022 高数B1 期末 · 公开模拟（卷面命题 DARKO）",
    "year": "2022",
    "volume": "B1",
    "kind": "final",
    "term": "期末",
    "mock": true,
    "questionIds": [
      "PKU-B1-2022-XYT-FIN-Q01",
      "PKU-B1-2022-XYT-FIN-Q02",
      "PKU-B1-2022-XYT-FIN-Q03",
      "PKU-B1-2022-XYT-FIN-Q04",
      "PKU-B1-2022-XYT-FIN-Q05",
      "PKU-B1-2022-XYT-FIN-Q06",
      "PKU-B1-2022-XYT-FIN-Q07",
      "PKU-B1-2022-XYT-FIN-Q08"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8A%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B1-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E6%9C%AB%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\上学期期末\\高等数学B1-2022-xyt助教期末模拟卷.pdf",
    "localSolution": "",
    "solutionKind": "",
    "pageCount": 1,
    "sourceNote": "仓库文件名含“xyt助教”，但原卷卷面明确标注命题人 DARKO；本站按卷面标注为公开模拟，不归为谢彦桐资料。",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "2022 秋 季 高 等 数 学 B 期 末 模 拟 考 试 命 题 人 ： DARKO 2022 · 12 说 明 ： 本 卷 不 押 题 ， 仅 用 于 高 等 数 学 B 选 课 同 学 复 习 或 模 拟 考 试 使 用 。 如 正 式 考 试 与 本 卷 风 格 迥 异 ， 实 属 正 常 现 象 。 本 卷 不 涉 及 的 知 识 点 也 可 能 是 重 占 请 同 学 们 全 面 复 习 各 个 考 占 题 1 · （ 分 ） 证 明 方 程 一 2x + 一 + 沪 + z + sin 一 0 在 （ 0 ， 0 ， 0 ） 附 近 确 定 隐 函 数 2 一 ， ， 并 写 出 z 一 ， 在 （ 0 ， 0 ） 处 的 泰 勒 公 式 （ 展 开 到 一 次 ） 。 题 2 · （ 分 ） 求 函 数 极 限 2 .limx+0 2 S1n 宅 COS 宅 ． 一 e 1 + J et2 dt 2.limx+0 ex—l 1 SIII 题 3 · （ 分 ） 回 答 下 列 问 题 1. 设 平 面 + + z ： 3 和 平 面 一 一 z + 2 ： 0 的 交 线 为 力 ， 求 过 点 （ 1 ， 2 ， 3 ） 且 与 直 线 力 垂 直 的 平 面 的 一 般 式 方 程 。 2 · 设 向 量 0 和 0 夹 角 为 鸶 ， 满 足 0 = 1 和 0 叫 = 2 ， 定 义 0 = （ 1 一 ） 0 和 庄 求 e [ 0 ， 1 ] 使 得 》 0 最 小 值 。 ' ， 旁 0 ， 讨 论 丆 0 ， 在 原 点 的 两 个 偏 导 题 4 · （ 川 分 ） 设 二 元 函 数 0 ， = 数 以 及 全 微 分 的 存 在 性 ， 如 存 在 求 出 其 值 ， 如 不 存 在 说 明 理 由 。 题 5 · 02 分 ） 求 0 ） = 2 一 2 一 6 一 一 1 ） 在 所 有 极 值 占 设 参 数 a > e ， 且 正 实 数 0 < < < 证 明 ： 一 > ln a(cos 一 题 6 · （ 川 分 ） 题 7 · 02 分 ） 求 0 ） = 02 一 2 刁 在 = 1 的 局 部 泰 勒 公 式 ， 并 计 算 尸 \" ） （ 1 ） ， 其 中 ” e N* 。 题 8 · （ 川 分 ） 设 歹 0 ） 是 在 闭 区 间 Q ] 定 义 的 函 数 ， 且 在 开 区 间 （ P ， Q ） 二 阶 可 导 ， 满 足 尸 0 ） 1 对 一 切 e @ Q ） 成 立 。 求 证 ： 存 在 图 像 = 0 ） 上 的 三 个 点 月@使 得 三 大 于 (Q-P)3 角 形 BC 面 积 16 1"
  },
  {
    "id": "PKU-B2-2021-MID",
    "title": "2021 高数B2 期中",
    "year": "2021",
    "volume": "B2",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B2-2021-MID-Q01",
      "PKU-B2-2021-MID-Q02",
      "PKU-B2-2021-MID-Q03",
      "PKU-B2-2021-MID-Q04",
      "PKU-B2-2021-MID-Q05",
      "PKU-B2-2021-MID-Q06",
      "PKU-B2-2021-MID-Q07",
      "PKU-B2-2021-MID-Q08",
      "PKU-B2-2021-MID-Q09"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中.pdf",
    "localSolution": "sources\\pku-exams\\下学期期中\\高等数学B2-2021-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "pageCount": 1,
    "sourceNote": "",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "北 京 大 学 20 / 21 学 年 第 二 学 期 高 等 数 学 (B) 期 中 试 题 1 · （ 1 0 分 ） 计 算 二 重 积 分 ： 2 · （ 10 分 ） 计 算 三 重 积 分 ： 《 n （ 1 + + )dxdy, 酽 + 2 ） dV, Q ： 0 孓 之 孓 x2 + 孓 1 · 3 · （ 1 0 分 ） 设 曲 线 0 为 椭 圆 / 16 + / 9 一 1 沿 逆 时 针 方 向 。 计 算 曲 线 积 分 ： 2 2 4 · （ 1 0 分 ） 计 算 曲 面 积 分 ： 其 中 s 为 圆 锥 面 之 = + 被 柱 面 + = 1 截 下 部 分 。 5 · （ 15 分 ） 计 算 曲 面 积 分 ： d 之 + ydzdx + zdxdy, 其 中 S 为 抛 物 面 之 一 + 俨 被 平 面 之 = 4 所 截 部 分 的 外 侧 · 6 · （ 10 分 ） 求 下 面 常 微 分 方 程 的 所 有 解 ： 7 · （ 15 分 ） 求 下 面 常 微 分 方 程 的 通 解 ： ／ 8 · （ 1 0 分 ） 设 平 面 有 界 闭 区 域 刀 为 = XY + 3x + 2 + 6 · 一 4 + 3 一 4 产 2 2 刀 = 0 ） lR2 + 孓 1 2 a, b > 0 ， 设 曲 线 为 刀 的 边 界 ， 函 数 尸 0 ， 亦 Q(x 在 刀 上 有 连 续 的 一 阶 偏 导 数 。 记 F = @ Q) ， n 为 曲 线 力 的 单 位 外 法 向 量 。 证 明 ： F ， n ds L+ 9 · （ 1 0 分 ） 设 丆 0 ） 为 上 的 连 续 函 数 。 证 明 ： 其 中 s 为 单 位 球 面 + + 霹 DP 2 丌 DQ dxdy. 1"
  },
  {
    "id": "PKU-B2-2022-XYT-MID",
    "title": "2022 高数B2 期中 · 谢彦桐模拟",
    "year": "2022",
    "volume": "B2",
    "kind": "midterm",
    "term": "期中",
    "mock": true,
    "questionIds": [
      "PKU-B2-2022-XYT-MID-Q01",
      "PKU-B2-2022-XYT-MID-Q02",
      "PKU-B2-2022-XYT-MID-Q03",
      "PKU-B2-2022-XYT-MID-Q04",
      "PKU-B2-2022-XYT-MID-Q05",
      "PKU-B2-2022-XYT-MID-Q06",
      "PKU-B2-2022-XYT-MID-Q07",
      "PKU-B2-2022-XYT-MID-Q08",
      "PKU-B2-2022-XYT-MID-Q09"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-xyt%E5%8A%A9%E6%95%99%E6%9C%9F%E4%B8%AD%E6%A8%A1%E6%8B%9F%E5%8D%B7.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷.pdf",
    "localSolution": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-xyt助教期中模拟卷-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "pageCount": 2,
    "sourceNote": "第 7 题的几何体示意图位于 PDF 第 2 页；第 9 题内部子问跨第 1–2 页，均随父题保留。",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "北 京 大 学 高 等 数 学 B 第 一 次 模 拟 考 试 命 题 人 ： 谢 彦 桐 北 京 大 学 数 学 科 学 学 院 April 1 ， 2022 说 明 ： 题 目 1 一 3 和 5 一 8 各 10 分 ， 题 4 题 9 各 15 分 题 1 · 计 算 二 重 积 分 = f 气 在 + d 司 佑 其 中 刀 是 由 直 线 = 1 = = 2x 围 成 区 1 dxdydz, 其 中 Q 是 球 x2 + 沪 + 2xo 题 2 · 计 算 三 重 积 分 ： fff Q 宅 2 + 2 + 22 dy-dx 其 中 力 是 圆 周 + 一 一 0 在 0 的 部 分 2 题 3 · 计 算 第 二 型 曲 线 积 分 丆 沿 逆 时 针 方 向 。 = ffs 0 一 z)dydz + x2dzdx + 2 + (z)dxdy, 其 中 S 是 题 4 · 计 算 第 二 型 曲 面 积 分 丆 球 面 + + 霹 = 5 在 z 1 的 部 分 ， 取 外 侧 。 题 5 · 求 解 常 微 分 方 程 / + 2 = 满 足 （ 丌 ） = ± 的 特 解 。 题 6 · 求 解 常 微 分 方 程 通 解 + 2 = 3 + 4 sin 2x 。 2 = a2 和 2 + 2 = a2 相 交 得 到 的 区 域 为 Q ， Q 在 题 7 · 参 数 a > 0 ， 设 空 间 中 的 圆 柱 + z 第 一 卦 限 的 部 分 如 图 所 示 （ Q 在 八 个 卦 限 的 部 分 都 需 要 考 虑 ） ， 求 Q 的 体 积 。 题 8 · 设 是 闭 矩 形 刀 = @， b] × [ c 刘 上 的 连 续 函 数 ， 在 刀 上 存 在 连 续 的 二 阶 偏 导 数 ， 并 且 0 ， 一 0 对 0 ， 成 立 ， 证 明 ： 一 0 da 一 0 da 题 9 · 在 如 下 的 常 微 分 方 程 我 们 想 求 解 定 义 在 闭 区 间 [ 0 ， 羽 的 函 数 ： 国 + № 国 = 0 ， （ 2 ） 乛 “ 气 0 ） + cou(()) = b1d(L) + b2U(L) = 0 ， 其 中 参 数 ， ， bl ， b2 ， 力 都 是 给 定 的 函 数 。 对 于 大 多 数 /\\ 上 述 常 微 分 方 程 并 没 有 解 。 如 果 对 某 些 入 上 述 常 微 分 方 程 存 在 不 恒 等 于 0 的 解 ， 我 们 称 /\\ 为 一 个 本 征 值 ， 对 应 的 非 零 解 1\n图 1 ： 题 7 的 几 何 体 Q 示 意 图 。 解 0 ） 称 为 本 征 函 数 。 回 答 下 列 问 题 1. 对 鱈 一 1 ， bl = 1 且 a2 一 b2 一 0 的 情 形 ， 证 明 ： 0 是 本 征 值 。 2 · 对 鱈 一 1 ， bl = 1 且 a2 = b2 一 0 ， 以 及 al 一 bl = 0 且 a2 = b2 = 1 的 情 形 ， 冫 、 征 值 和 及 每 个 本 征 值 对 应 的 所 有 本 征 函 数 。 3 · 如 果 al ， ， bl ， b2 都 是 正 数 ， 请 不 通 过 求 解 方 程 证 明 ： 所 有 本 征 值 都 是 正 数 。 解 所 有 本 奏 如 果 鱈 ， a2 ， bl ， b2 都 是 正 数 ， 设 和 是 两 个 不 同 的 本 征 值 ， 对 应 本 征 函 数 为 和 证 明 ： 国 ） = 0 。 2"
  },
  {
    "id": "PKU-B2-2022-MID",
    "title": "2022 高数B2 期中",
    "year": "2022",
    "volume": "B2",
    "kind": "midterm",
    "term": "期中",
    "mock": false,
    "questionIds": [
      "PKU-B2-2022-MID-Q01",
      "PKU-B2-2022-MID-Q02",
      "PKU-B2-2022-MID-Q03",
      "PKU-B2-2022-MID-Q04",
      "PKU-B2-2022-MID-Q05",
      "PKU-B2-2022-MID-Q06",
      "PKU-B2-2022-MID-Q07",
      "PKU-B2-2022-MID-Q08",
      "PKU-B2-2022-MID-Q09"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E4%B8%AD/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E4%B8%AD.pdf",
    "localPaper": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中.pdf",
    "localSolution": "sources\\pku-exams\\下学期期中\\高等数学B2-2022-期中-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "pageCount": 4,
    "sourceNote": "",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 完 期 中 讠 式 题 参 考 答 案 2021 一 2022 学 年 第 2 学 期 考 试 科 目 高 等 数 学 B2 本 试 题 共 9 道 大 题 ， 满 分 100 分 在 下 面 试 题 中 ， 记 实 数 域 ， 1 · （ 10 分 ） 设 刀 是 由 直 线 2 · （ 10 分 ） 设 是 由 平 面 lRn 记 标 准 的 “ 维 欧 氏 空 间 。 = 1 ， = ： + 1 所 围 成 的 有 界 闭 区 域 。 求 二 重 积 分 月 、 （ = 1 所 围 成 的 四 面 体 。 求 三 重 积 分 J 、 一 (x) dx dy · 1 dxdydz 3 · （ 10 分 ） 设 E 是 椭 圆 { 0 ， e @2 + 4 求 第 一 型 曲 线 积 分 0\n4 · （ 15 分 ） 设 “ 是 正 整 数 ， 从 点 （ 0 ， 0 ） 到 点 （ 70 0 ） 的 有 向 曲 线 力 出 下 面 第 二 型 曲 线 积 分 在 “ ～ 下 的 极 限 ： cos(2xy) dx + | 0 孓 “ 丌 sin(2xy) dy 计 算\n5 · （ 10 分 ） 设 S 是 曲 面 { ， 2 ） e 02 + 2 2 6 · （ 10 分 ） 求 第 二 型 曲 面 积 分 dydz + dz dx + z dy + 俨 + z2 = 1 外 侧 7 · （ 15 分 ） 假 设 平 面 直 角 坐 标 系 第 一 像 限 中 有 一 条 曲 线 力 求 第 一 型 曲 面 积 分 ff ． 其 中 扒 0 ） y(x) 是 严 格 递 减 的 、 正 的 、 可 导 函 数 。 任 取 力 上 一 点 M ， 力 在 M 点 的 切 线 交 轴 于 点 · 假 定 从 M 到 “ 4 的 直 线 段 的 长 度 恒 为 1 · 求 出 一 (@) 所 满 足 的 一 阶 常 微 分 方 程 ， 并 且 解 出 这 个 方 程 的 初 值 问 题 扒 0 ）\n8 · （ 10 分 ） 9 · （ 10 分 ） 两 小 题 。 证 明 不 存 在 函 数 0 ： Q -+ IR 满 足 0 在 Q 中 每 点 可 微 ， 并 且 求 二 阶 常 微 分 方 程 （ 1 ） （ 2 ） 设 刀 设 Q + 4 DT · （ 5 分 ） · （ 5 分 ） lR2 一 { 0 } sin 3x 的 通 解 。 写 出 一 个 函 数 丆 ： 刀 -+ 满 足 丆 在 刀 中 每 点 可 微 ， 并 DT DU"
  },
  {
    "id": "PKU-B2-2021-FIN",
    "title": "2021 高数B2 期末",
    "year": "2021",
    "volume": "B2",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B2-2021-FIN-Q01",
      "PKU-B2-2021-FIN-Q02",
      "PKU-B2-2021-FIN-Q03",
      "PKU-B2-2021-FIN-Q04",
      "PKU-B2-2021-FIN-Q05",
      "PKU-B2-2021-FIN-Q06",
      "PKU-B2-2021-FIN-Q07"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2021-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末.pdf",
    "localSolution": "sources\\pku-exams\\下学期期末\\高等数学B2-2021-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "pageCount": 8,
    "sourceNote": "原 PDF 第 4–6、8 页经原页视觉核对为空白；第 6 题完整内容在第 3 页，第 7 题在第 7 页。",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "」 匕 京 大 学 喽 攵 学 牙 + 学 学 事 完 期 末 考 讠 式 参 考 答 案 2020 _ 2021 学 年 第 2 学 期 考 试 科 目 高 等 数 学 B2 本 试 题 共 7 道 大 题 ， 满 分 100 分 说 明 ： 在 下 面 所 有 题 目 中 ， 代 表 实 数 域 。 1 · （ 15 分 ） 求 出 函 数 在 一 0 处 的 泰 勒 展 开 式 。 2 · （ 15 分 ） 两 小 题 。 （ 2 ） · （ 7 分 ） 求 出 瑕 积 分 （ 1 ） · （ 8 分 ） 求 出 无 穷 积 分 、 0 的 值 。 的 值 。 （ 1 一 ）\n3 · （ 15 分 ） 求 出 幂 级 数 1 + 1 ） 4 · （ 15 分 ） 任 意 取 定 7 、 > 0 · 是 一 致 收 敛 的 。 5 · （ 10 分 ） 求 出 函 数 项 级 数 的 收 敛 区 间 ， 及 其 和 函 数 。 证 明 含 参 变 量 的 无 穷 积 分 了 、 乛 cos x dx 对 于 e [ 0 + ～ ） 的 收 敛 域 。 7 产 + “\n6 · （ 20 分 ） 贯 通 三 小 题 。 （ 1 ） · （ 10 分 ） 丌 ， 丌 ） 等 于 （ 2 ） · （ 3 分 ） 导 过 程 ： 当 设 是 非 整 数 的 实 数 ， （ 一 ， + ） 上 的 函 数 0 ） 以 2 丌 为 周 期 ， 它 在 cos 到 · 求 出 的 傅 里 叶 级 数 ， 及 其 和 函 数 。 明 确 写 出 从 上 面 （ 1 ） 中 的 傅 里 叶 展 开 式 推 出 下 面 等 式 的 详 细 推 t e R, 1 Sin t 不 是 整 数 时 ， 有 1 （ 3 ） · （ 7 分 ） 明 确 写 出 从 上 面 （ 2 ） 中 0 1 1 + 丌 一 丌 1 的 展 开 式 推 出 下 面 等 式 的 详 细 推 导 过 程 ： Sin sin 2\n\n\n\n7 · （ 10 分 ） 设 0 （ 0 ， + ～ ） + 是 单 调 下 降 的 连 续 函 数 （ 没 有 假 定 （ 0 ， + ～ ） 上 导 函 数 尸 0 ） 的 存 在 ） ， C 和 都 是 实 数 ， lim 0 ） 求 出 广 义 积 分 0 的 值 。 C ， lim 0 ） = 刀 ， 0 < a < b. dx\n"
  },
  {
    "id": "PKU-B2-2022-FIN",
    "title": "2022 高数B2 期末",
    "year": "2022",
    "volume": "B2",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B2-2022-FIN-Q01",
      "PKU-B2-2022-FIN-Q02",
      "PKU-B2-2022-FIN-Q03",
      "PKU-B2-2022-FIN-Q04",
      "PKU-B2-2022-FIN-Q05",
      "PKU-B2-2022-FIN-Q06",
      "PKU-B2-2022-FIN-Q07",
      "PKU-B2-2022-FIN-Q08"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2022-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末.pdf",
    "localSolution": "sources\\pku-exams\\下学期期末\\高等数学B2-2022-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "pageCount": 7,
    "sourceNote": "原 PDF 第 6–7 页经原页视觉核对为空白；第 8 题完整内容在第 5 页。",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "说 明 ： 在 下 面 所 有 题 目 中 ， 代 表 实 数 域 。 1 · （ 10 分 ） 求 函 数 2 在 一 0 处 的 幂 级 数 展 开 式 ， 并 指 出 此 幂 级 数 的 收 敛 域 。 2 · （ 15 分 ） 设 是 周 期 为 2 丌 的 函 数 ， 傅 里 叶 级 数 在 = 丌 处 的 收 敛 值 。 」 匕 京 大 学 喽 攵 学 牙 + 学 学 事 完 期 末 讠 式 题 参 考 答 案 2021 _ 2022 学 年 第 2 学 期 考 试 科 目 高 等 数 学 B2 本 试 题 共 8 道 大 题 ， 满 分 100 分 0 ） 在 （ 一 丌 ， 丌 ] 上 等 于 产 1 求 ） 的 傅 里 叶 级 数 ， 以 及 此\n3 · （ 10 分 ） 求 无 穷 积 分 了 、 产 的 值 ， 和 瑕 积 分 的 值 。 4 · （ 10 分 ） 求 幂 级 数 E + 1 ） + 2 ） “ = 0 的 收 敛 区 间 ， 以 及 此 幂 级 数 的 和 函 数 。\n5 · （ 10 分 ） 任 意 给 定 常 数 7 、 > 0 · 6 · （ 15 分 ） 求 函 数 项 级 数 证 明 函 数 项 级 数 2 e¯ 1 7 严 + 2 在 [ 0 + ～ ） 上 一 致 收 敛 。 的 收 敛 域 ， 绝 对 收 敛 点 的 全 体 ， 条 件 收 敛 点 的 全 体 。\n7 · （ 15 分 ） 定 义 函 数 先 [ 0 ， + ） + [ 0 ， + ～ ） 为 证 明 无 穷 积 分 收 敛 。 （ 注 ： 本 题 要 求 写 出 详 细 过 程 和 根 据 。 ） cos @国 ）\n8 · （ 15 分 ） 设 “ 是 正 整 数 。 （ 1 ） · （ 5 分 ） 任 给 常 数 > 0 ． 证 明 含 参 变 量 t 的 无 穷 积 分 1 （ 2 ） · （ 10 分 ） 对 于 每 个 （ 0 ， + ） ， 求 出 1 的 值 。 （ 注 ： 本 大 题 要 求 写 出 详 细 过 程 和 根 据 。 ）\n\n"
  },
  {
    "id": "PKU-B2-2023-FIN",
    "title": "2023 高数B2 期末",
    "year": "2023",
    "volume": "B2",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B2-2023-FIN-Q01",
      "PKU-B2-2023-FIN-Q02",
      "PKU-B2-2023-FIN-Q03",
      "PKU-B2-2023-FIN-Q04",
      "PKU-B2-2023-FIN-Q05",
      "PKU-B2-2023-FIN-Q06",
      "PKU-B2-2023-FIN-Q07",
      "PKU-B2-2023-FIN-Q08"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-2023-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末.pdf",
    "localSolution": "sources\\pku-exams\\下学期期末\\高等数学B2-2023-期末-官方解答.pdf",
    "solutionKind": "公开仓库标注的官方解答",
    "pageCount": 5,
    "sourceNote": "",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "北 京 大 学 数 学 科 学 学 院 期 末 试 题 2022 - 2023 学 年 第 2 学 期 1. （ 15 分 一 5 × 3 ） 判 断 下 列 级 数 敛 散 性 ： 2 ln 2 72 ， 3 5 77 + 1 1 1 + 2 2 · （ 10 分 ） 讨 论 函 数 序 列 荪 国 = 1 72 ， 72 ， = 1 ， 2 ， · · 在 e （ 0 ， + 幻 的 一 致 收 敛\n3 · （ 15 分 ） 求 幂 级 数 77 4 · （ 10 分 ） 求 函 数 0 ） = 严 的 收 敛 半 径 、 收 敛 域 、 和 函 数 · 1 x2 一 2 一 3 于 = 1 处 的 泰 勒 展 开 式 ， 并 计 算 严 022 ） （ 1 ） ， 严 023 ） （ 1 ） 的\n+OO SIII 5 · （ 10 分 ） 讨 论 无 穷 积 分 1 SIII 6 · （ 10 分 ） 讨 论 级 数 + Sin2n ' 1 arctan 的 敛 散 性 · e （ 一 + 幻 的 绝 对 收 敛 性 和 条 件 收 敛 性 ·\n7 · （ 20 分 ） 设 2 丌 周 期 函 数 0 ） 在 [ 一 丌 ， 丌 ] 上 的 表 达 式 为 0 ） = 求 国 所 对 应 的 Fourier 级 数 及 其 和 函 数 ， 并 给 出 级 数 0 的 值 ·\n8 · （ 10 分 ） 证 明 和 计 算 下 列 各 题 ： +00 SIII 一 呓 （ 1 ） 证 明 蜘 ） = 0 +OO dx 关 于 t e [ 0 ， + 幻 一 致 收 敛 ； SIII —xt 在 （ 0 ， + 幻 的 任 何 闭 子 区 间 上 可 导 ， 即 在 （ 0 ， + 幻 可 导 ； （ 2 ） 证 明 蜘 ） 一 0 （ 3 ） 求 出 函 数 ） ， （ 0 ， + · +00 （ 4 ） 计 算 0 SIII 的 值 ；"
  },
  {
    "id": "PKU-B2-UNKNOWN-YEAR-FIN",
    "title": "年份未知 高数B2 期末",
    "year": "年份未知",
    "volume": "B2",
    "kind": "final",
    "term": "期末",
    "mock": false,
    "questionIds": [
      "PKU-B2-UNKNOWN-YEAR-FIN-Q01",
      "PKU-B2-UNKNOWN-YEAR-FIN-Q02",
      "PKU-B2-UNKNOWN-YEAR-FIN-Q03",
      "PKU-B2-UNKNOWN-YEAR-FIN-Q04",
      "PKU-B2-UNKNOWN-YEAR-FIN-Q05",
      "PKU-B2-UNKNOWN-YEAR-FIN-Q06",
      "PKU-B2-UNKNOWN-YEAR-FIN-Q07",
      "PKU-B2-UNKNOWN-YEAR-FIN-Q08",
      "PKU-B2-UNKNOWN-YEAR-FIN-Q09"
    ],
    "sourceUrl": "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/%E4%B8%8B%E5%AD%A6%E6%9C%9F%E6%9C%9F%E6%9C%AB/%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6B2-%E6%9C%AA%E7%9F%A5%E5%B9%B4%E4%BB%BD-%E6%9C%9F%E6%9C%AB.pdf",
    "localPaper": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-期末.pdf",
    "localSolution": "sources\\pku-exams\\下学期期末\\高等数学B2-未知年份-个人解答.pdf",
    "solutionKind": "公开资料个人解答",
    "pageCount": 1,
    "sourceNote": "原始文件名与卷面均未提供可确认的年份，本站保留“年份未知”，不作推测。",
    "textStatus": "人工页序登记 + 原页图",
    "searchText": "高 等 数 学 B （ 下 ） ： 期 末 考 试 说 明 ： 答 题 一 律 写 在 答 题 纸 上 ， 写 在 此 页 上 无 效 。 1 一 仂 = 1 ， 2 ， · · · ） ， 判 断 级 数 〗 （ 一 1 ） \" 一 的 收 敛 性 。 （ 10 分 ） 设 况 2 / 7 一 1 = 1. 2 · （ 10 分 ） 求 积 分 S1n / 无 d 无 ， 0 其 中 > 0 ， 乃 > 0 ， m 0 · ln （ 10 分 ） 设 〗 为 正 项 级 数 ， 并 且 有 lim 3 · 1m7 （ 1) 证 明 ： 当 b > 1 时 ， 级 数 〗 收 敛 · （ 2 ） b 取 何 值 时 ， 级 数 一 定 发 散 ？ 4 · 5 · 6 · 7 · 8 · （ 10 分 ） 求 函 数 项 级 数 的 收 敛 区 间 和 收 敛 域 ” · · 1m7 （ 0 < < 丌 ） 的 敛 散 性 · （ 10 分 ） 讨 论 级 数 〗 ， ， ） S1n / 7 （ 10 分 ） 判 断 下 列 广 义 积 分 的 收 敛 性 ： +00 1n0 + x. 2 ） 了 ln 无 0 诉 （ 1 一 丫 ） 2 + 0 （ 10 分 ） 计 算 / 0 ） ： £ e- COS 2 ／ d ／ · （ 巧 分 ） 设 丆 0 ） 为 以 2 丌 为 周 期 ， 且 在 [ 一 丌 ， 丌 ] 上 可 积 的 函 数 · ， 标 是 丆 0 ） 的 Fourier 系 数 。 1) 试 求 延 迟 函 数 丆 0 + 0 的 Fourier 系 数 ； 2 ） 若 丆 连 续 ， [ 一 丌 ， 丌 ] 上 分 段 光 滑 ， 试 求 卷 积 函 数 1 0 丆 0 + 0 的 Fourier 展 式 ， 并 由 此 推 出 Pars eval 等 式 · 9 · （ 巧 分 ） (1) 把 丆 ） = 无 2 在 （ 一 丌 ， 丌] 上 展 开 为 Fourier 级 数 2 （ 2 ） 利 用 （ 1) 的 结 论 证 明 〗 1 1 2 / 7 = 1 （ 2 一 1 ） 2 8 （ 3 ） 利 用 parseval 等 式 计 算 ： 〗 “ 1 = 1 / 74"
  }
];
