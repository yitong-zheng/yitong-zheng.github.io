---
title: "VLM 驱动的人机井字棋机器人"
excerpt: "机器人用视觉语言模型读棋盘，与人轮流落子。每步结束后它会重新观察目标格，遇到抓取失败、棋子偏移或格子已被占用时重试或重新规划。"
locale: zh-CN
permalink: /portfolio/vlm-tic-tac-toe/
alternate_url: /en/portfolio/vlm-tic-tac-toe/
section: 项目与竞赛
resume_order: 5
---

澳门大学 × 灵心巧手 · 校企合作项目 · 2025.12–2026.03

- VLM识别棋格占用，系统按棋规判断轮次，输出合法落点坐标与操作步骤。
- 完成相机外参标定后，机械臂用 MoveIt 规划轨迹，配合 Linker Hand O6 完成抓放。
- 发现目标格被占用或环境发生变化时，触发重试或重规划，再继续下一回合。

{% include tic-tac-toe-video.html %}
