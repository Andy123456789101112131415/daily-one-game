# 今日游戏: 数字合并 2048 Merge

> 做一个有趣的网页小游戏

类型名: `g7836f25a_9`
审查: 1. 修复 addRandom 中 e.leng 拼写错误（应为 e.length），原代码会导致 undefined 索引与 NaN 赋值。2. 补全被截断的 JS：slide/move/canMove/addRandom/reset/事件绑定等完整实现。3. 修复分数不更新：slide 中累加 score 并在 move 后调用 updateScore。4. 修复合并逻辑：slide 正确合并相邻相同值并记录 merged 值，避免重复合并。5. 修复胜利/失败判定：新增 won 标记，达到 2048 显示胜利；canMove 检测无空位且无可合并时结束游戏并显示遮罩。6. 修复重来按钮：btnR 绑定 reset，reset 彻底清空 grid、分数、遮罩并重新生成两个方块。7. 修复事件监听：键盘 keydown 绑定 document 并 preventDefault 防止页面滚动；触摸事件绑定 board 且 passive 优化；resize 时重绘。8. 修复 CSS 截断：补全 .m2048-over 样式，确保结束遮罩居中显示且不溢出。9. 修复 pos 除零/负宽：clientWidth 为 0 时兜底，w 小于 0 时置 0，避免 NaN 布局。10. 修复 renderTiles 中 newIdx 为 -1 时的判断，避免误加动画。11. 保持白色简洁主题，无花哨元素。

打开 platform.html 即可游玩！
