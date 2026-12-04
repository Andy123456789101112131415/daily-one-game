# 今日游戏: 数字拼图 2048

> 做一个有趣的网页小游戏

类型名: `gbfdcd24a_6`
审查: 1. 补全被截断的CSS（.pg-cell[data-value='2048'] 规则、overlay、按钮、控制区样式），并给 .pg-cell 增加 overflow:hidden/min-width:0 防止数字溢出。2. 补全被截断的JS：完成 move() 中 moved 检测、best 更新、addRandomTile、失败判定与 render 调用。3. 新增 canMove() 检测无空格且无可合并时正确判定游戏结束（原逻辑缺失导致无法失败）。4. 修复 render() 中 overlay 逻辑：先隐藏再按 gameOver/won 显示，并对 txt 做 null 检查。5. 新增 bindEvents()：键盘方向键/WASD 绑定（带 preventDefault），重来按钮与 overlay 按钮绑定；keydown 监听器先移除旧的避免重复绑定/内存泄漏。6. 新增 resetGame() 彻底重置（分数、状态、棋盘、随机块）。7. 增加 boardEl/scoreEl 等 null 引用保护，避免容器结构缺失时报错。8. 保持简洁白色主题，无花哨元素。

打开 platform.html 即可游玩！
