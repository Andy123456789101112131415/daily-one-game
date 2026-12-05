# 今日游戏: 数字连连看 Number Connect

> 做一个有趣的网页小游戏

类型名: `ga896ad33`
审查: 1) 修复 ncCanConnect 被截断且逻辑不完整的问题，补全同行/同列/单拐点/双拐点连通判定，并加入 null 与越界保护。2) 修复 ncRender 中空单元格同时被加 nc-empty 和 nc-matched 的冲突，统一为空单元格只加 nc-empty，并在 CSS 中给 nc-empty 加 pointer-events:none。3) 增加 ncLocked 锁与 ncWrongTimer，防止错误配对动画期间继续点击导致状态错乱，并在重开时清理定时器，避免内存泄漏/竞态。4) 修复 ncHandleClick 中 ncSelected.length===2 时仍可点击的边界问题，改为 >=2 拦截。5) 补全被截断的 CSS（nc-shake 的 transform 与 nc-pop 关键帧），并给 header/cell 加 box-sizing 防止溢出。6) 确保重来按钮绑定 ncInit，重置分数、步数、选中、锁定、消息与定时器，重置彻底。7) 保持简洁白色主题，无花哨元素。

打开 platform.html 即可游玩！
