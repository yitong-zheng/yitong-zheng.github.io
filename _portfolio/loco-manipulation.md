---
title: "轮足机械臂全身协调抓取"
excerpt: "我训练了同时控制轮足底盘和机械臂的策略，并部署到机器人板载 SoC。真机能协调底盘与手臂，从地面抓取指定物体。"
locale: zh-CN
permalink: /portfolio/loco-manipulation/
alternate_url: /en/portfolio/loco-manipulation/
section: 实习经历
resume_order: 3
---

深庭纪智能科技 · 运动控制实习生 · 2026.05–2026.09

- 独立完成轮足机械臂抓取演示。导出整机 URDF 模型，打通 SoC 与底盘、机械臂执行器之间的指令和状态反馈。
- 参考 DWBC，训练同时控制底盘和机械臂的全身策略，用课程式优势混合与末端轨迹插值学习协同跟踪。对齐特权信息与本体历史编码器，使部署时仅需本体状态和动作历史。[DWBC 参考实现](https://github.com/MarkFzp/Deep-Whole-Body-Control)
- 完成站立与坐下两种策略的训练，在板载 SoC 上运行 ONNX，**真机从地面抓取了指定物体**。
