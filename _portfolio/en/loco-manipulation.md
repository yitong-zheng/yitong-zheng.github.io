---
title: "Whole-Body Grasping with a Wheeled Biped and Arm"
excerpt: "I trained a single policy to coordinate a wheeled base and a robot arm, then deployed it on the onboard SoC. The physical robot picked up a designated object from the floor."
locale: en-US
permalink: /en/portfolio/loco-manipulation/
alternate_url: /portfolio/loco-manipulation/
section: Internships
resume_order: 3
---

深庭纪智能科技 · Motion control intern · May–Sep 2026

- Independently built the grasping demo, exported the full robot URDF, and connected the onboard SoC to the base and arm actuators for commands and feedback.
- Trained a single policy for the base and arm using curriculum-based advantage mixing and interpolated end-effector targets. Aligned privileged and proprioceptive encoders so the deployed policy required only state and action history. [DWBC reference implementation](https://github.com/MarkFzp/Deep-Whole-Body-Control)
- Trained standing and sitting policies and ran ONNX inference on the onboard SoC. **The physical robot picked up a designated object from the floor.**
