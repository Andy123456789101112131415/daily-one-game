# 今日游戏: 数字连点 Number TAP

> 做一个有趣的网页小游戏

类型名: `gcd875789`
审查: 1. 修复原JS被截断导致的语法错误与未定义引用（setTime、endGame、startGame、resetGame等），补全完整逻辑。2. 修复handleClick中错误点击无扣分/无反馈的问题，增加扣分与抖动动画移除。3. 修复计时器未清理导致的内存泄漏与重复计时，新增clearTimer并在结束/重置时调用。4. 修复重来按钮不彻底的问题：重置分数、进度、时间、棋盘、遮罩与计时器。5. 修复胜利/失败无法触发的问题，新增endGame并支持再玩一次。6. 修复layoutNumbers中坐标可能为负/越界的问题，使用maxX/maxY并处理board尺寸为0的情况。7. 修复generateNumbers在board尺寸为0时count异常的问题，增加兜底尺寸。8. 补全被截断的CSS（.nt-btn.nt-secondary、.nt-timebar、.nt-footer、.nt-progress、.nt-reset等），并增加响应式媒体查询避免小屏溢出。9. 为按钮添加type="button"，避免表单默认行为。10. 保持白色简洁主题，无花哨元素。

打开 platform.html 即可游玩！
