---
title: "ROBOCON 舵轮机器人与运动控制"
excerpt: "作为电控组长，我独立开发了队内首台舵轮机器人的控制系统，并将四类底盘的控制频率做到 1 kHz。参赛期间，团队获得两项全国一等奖和一项全国二等奖。"
locale: zh-CN
permalink: /portfolio/robocon-motion-control/
alternate_url: /en/portfolio/robocon-motion-control/
section: 项目与竞赛
resume_order: 6
---

全国大学生机器人大赛 · 电控组长 · 2023.04–2024.07

- 独立开发队内首台舵轮机器人控制系统和机械臂解析正、逆运动学。负责麦克纳姆轮、全向轮、三舵轮和四舵轮底盘的代码迭代，控制频率均达 **1 kHz**。
- 自制有感 FOC 驱动，支持电流、速度、位置三闭环和 MIT 控制，实现编码器偏心补偿、电流环增益自整定、速度环 IIR 滤波与位置环梯形加减速。
- 用 EKF、卡方检验与温漂拟合估计姿态，实测 30 分钟内三轴欧拉角漂移均小于 **0.5°**。融合双全向轮编码器、IMU 与激光测距，定位精度可达 **1 mm**。
- 团队获**全国一等奖两项、全国二等奖一项**。开源舵轮运动学和归位转向圆弧选择实现。[舵轮仿真代码](https://github.com/yitong-zheng/Independent_steering_wheel_robot)
