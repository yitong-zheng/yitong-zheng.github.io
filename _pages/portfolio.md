---
layout: portfolio
title: "作品集"
research_heading: 科研经历
permalink: /
author_profile: true
alternate_url: /en/
redirect_from:
  - /portfolio/
  - /zh/
---

## 技术栈

<details open="open" markdown="1">
<summary markdown="0"><h3>灵巧操作</h3></summary>

#### EA-BiDex 双臂灵巧抓取

{% include demo-gallery.html demos=site.data.ea_bidex_demos directory="/assets/videos/ea-bidex/single-take/" gallery_class="ea-bidex-videos" %}

{% assign chess = site.portfolio | where: "url", "/portfolio/vlm-tic-tac-toe/" | first %}
#### {{ chess.title }}
{: #vlm-tic-tac-toe}

{{ chess.content }}

</details>

<details open="open" markdown="1">
<summary markdown="0"><h3>全身控制</h3></summary>

#### Model-Based Control

- 在 Python 和 MuJoCo 中建立并联五连杆轮足模型，用 MATLAB 求解并拟合 LQR 增益。在真机上结合 LQR、PID 和虚拟模型控制（VMC），调节腿长与机身姿态时保持平衡。[轮足仿真代码](https://github.com/yitong-zheng/Wheel_Bipedal_Robot)
- 真机虚拟腿长可在 **0.09–0.24 m** 间稳定调节，Roll可调 ±0.18 rad，Pitch可调 ±0.24 rad，并支持离地和打滑检测。

{% include demo-gallery.html demos=site.data.lqr_demos directory="/assets/videos/lqr/" gallery_class="lqr-videos" %}

#### Learning-Based Control

- 独立完成轮足机械臂抓取演示。训练同一策略控制底盘和机械臂，通过课程式优势混合学习两者的协同动作。训练时对齐特权信息编码器与本体历史编码器，部署时仅用本体状态和动作历史估计环境特征。[DWBC 参考实现](https://github.com/MarkFzp/Deep-Whole-Body-Control)
- 将站立和坐下策略导出为 ONNX，在板载 SoC 上推理，**真机完成地面物体抓取**。在轮足底盘上，通过 DDS 连接 RK3588 的 **40 Hz 策略推理**与 MCU 的 **500 Hz 实时控制**，实现 LQR 与强化学习控制的稳定切换。

{% include loco-manip-gallery.html %}

</details>

<details open="open" markdown="1">
<summary markdown="0"><h3>机器人底层控制</h3></summary>

<div class="robocon-intro" markdown="1">
<div markdown="1">

#### ROBOCON 舵轮机器人与运动控制
{: #robocon-motion-control}

全国大学生机器人大赛 · 电控组长 · 2023.04–2024.07

- 独立开发队内首台舵轮机器人控制系统和机械臂解析正、逆运动学。负责麦克纳姆轮、全向轮、三舵轮和四舵轮底盘的控制代码，四类底盘的控制频率均达 **1 kHz**。

</div>
{% include robocon-debug-video.html %}
</div>

#### 电机控制（FOC）

- 在 ROBOCON 机器人上自制低成本有感 FOC 驱动，实现电流、速度、位置三闭环和 MIT 控制模式。
- 针对磁编码器偏心进行补偿，为电流环开发增益自整定，为速度环加入 IIR 滤波，并在位置环实现梯形加减速。

#### 惯性测量单元（IMU）

- 用扩展卡尔曼滤波器（EKF）估计姿态，以卡方检验筛选观测。用实测数据拟合传感器零偏随温度的变化，**30 分钟内三轴欧拉角漂移均小于 0.5°**。
- 将 IMU 与双全向轮编码器、激光测距融合，定位精度可达 **1 mm**。

#### 成果

- 团队获**全国一等奖两项、全国二等奖一项**。开源舵轮运动学与归位时的转向圆弧选择实现。[舵轮仿真代码](https://github.com/yitong-zheng/Independent_steering_wheel_robot)

{% include demo-gallery.html demos=site.data.low_level_control_demos directory="/assets/videos/low-level-control/" gallery_class="hardware-videos" %}

</details>
