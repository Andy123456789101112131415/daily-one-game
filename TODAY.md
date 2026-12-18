# 今日游戏: ColorMatch 色彩速配

> 做一个有趣的网页小游戏

类型名: `ga6d7b8a5`
审查: 1) 补全被截断的 CSS（.cm-opt.cm-wrong、.cm-over、.cm-btn、.cm-foot、响应式媒体查询），修复选项/结算层样式缺失与移动端 4 列溢出问题；2) 补全被截断的 JS：nextRound 未闭合的 forEach、answer/endGame/startGame/键盘监听全部实现；3) 修复连击显示：原 updateHud 用 state.round 显示连击，改为正确累加并在答错时归零，得分按连击额外加分；4) 修复计时器泄漏：新增 clearTimer，重开/结束时清理 interval，避免多个计时器叠加导致时间加速；5) 修复重来按钮不彻底：startGame 重置 score/round/timeLeft/locked 并隐藏结算层；6) 修复结算层无法再次开始：endGame 内生成“再来一局”按钮并绑定 startGame；7) 修复答题期间重复点击/键盘连点：locked 与按钮 disabled 双重保护；8) 修复进度条宽度可能越界：加 Math.min(100,...)；9) 修复键盘 1-4 在无选项/已禁用时触发空引用：加存在性与 disabled 判断；10) 修复答错时正确答案高亮依赖 wordColor 可能为 null 的边界情况。

打开 platform.html 即可游玩！
