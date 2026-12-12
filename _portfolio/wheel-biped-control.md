---
title: "双轮足机器人平衡控制与真机部署"
excerpt: "我在五连杆轮足机器人上实现了 LQR 与强化学习控制的稳定切换。真机可在 0.09–0.24 m 范围内稳定调节虚拟腿长。"
locale: zh-CN
permalink: /portfolio/wheel-biped-control/
alternate_url: /en/portfolio/wheel-biped-control/
section: 实习经历
resume_order: 4
---

深庭纪智能科技 · 运动控制实习生 · 2026.05–2026.09

- 用 Python 和 MuJoCo 建立并联五连杆轮足模型，用 MATLAB 求解并拟合 LQR 增益。真机结合 LQR、PID 和 VMC 控制，解决了关节编码器跳圈与 IMU 漂移问题。[轮足仿真代码](https://github.com/yitong-zheng/Wheel_Bipedal_Robot)
- 编写电机零点与方向自动标定脚本。通过 DDS 对接 RK3588 的 **40 Hz 策略推理**和 MCU 的 **500 Hz 实时控制**，实现 LQR 与强化学习控制的稳定切换。导出的 ONNX 模型支持在两端推理。
- 真机虚拟腿长可在 **0.09–0.24 m** 间稳定调节，横滚角可调 ±0.18 rad，俯仰角可调 ±0.24 rad，并支持离地和打滑检测。
