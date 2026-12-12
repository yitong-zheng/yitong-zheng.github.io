---
title: "Balance Control for a Wheeled Biped"
excerpt: "I implemented stable switching between LQR and reinforcement learning on a five-bar wheeled biped. On hardware, the controller could stably adjust virtual leg length from 0.09 to 0.24 m."
locale: en-US
permalink: /en/portfolio/wheel-biped-control/
alternate_url: /portfolio/wheel-biped-control/
section: Internships
resume_order: 4
---

深庭纪智能科技 · Motion control intern · May–Sep 2026

- Modeled the parallel five-bar legs in Python and MuJoCo and fitted LQR gains in MATLAB. Combined LQR, PID, and virtual model control on hardware and resolved joint encoder wraparound and IMU drift. [Wheeled biped simulation code](https://github.com/yitong-zheng/Wheel_Bipedal_Robot)
- Automated motor zero and direction calibration. Connected **40 Hz policy inference** on the RK3588 to **500 Hz real-time control** on the MCU over DDS, enabling stable switching between LQR and reinforcement learning. The ONNX model could run on either processor.
- On hardware, adjusted virtual leg length stably from **0.09 to 0.24 m**, roll by ±0.18 rad, and pitch by ±0.24 rad. The controller also detected loss of ground contact and wheel slip.
