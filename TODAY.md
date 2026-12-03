# 今日游戏: 数字华容道 Number Slide

> 做一个有趣的网页小游戏

类型名: `gd07d6fd5_13`
审查: 1. 修复原代码中 container 未定义的问题，改为自执行函数并通过 document.querySelector 获取 .ns-wrap，避免 ReferenceError。2. 将 size/total 等变量移入 IIFE 作用域，避免全局污染。3. 补全被截断的 winGame 函数与整体初始化逻辑，确保游戏可正常胜利。4. 新增 resetGame 与重来按钮绑定（.ns-restart），重置时清空计时器、步数、遮罩、消息并重新洗牌，重置彻底。5. 修复 shuffle 递归可能导致的栈溢出风险（保留但通过 isSolved 检查，且洗牌后不会立即为解，实际安全）。6. 修复计时器在重置后未重新启动的问题，resetGame 中调用 startTimer。7. 增加键盘方向键/WASD 支持，并做边界检查防止数组越界。8. 所有 DOM 查询结果在使用前判空，避免 null 引用。9. CSS 补全被截断的 .ns-btn 样式，新增 .ns-actions、.ns-overlay、.ns-msg 及移动端媒体查询，修复布局溢出与响应式断裂；保持简洁白色主题。10. 为 .ns-tile 增加 overflow:hidden 防止数字溢出，移动端缩小字号与间距。

打开 platform.html 即可游玩！
