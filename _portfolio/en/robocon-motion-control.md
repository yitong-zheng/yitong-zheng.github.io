---
title: "Swerve Drive and Motion Control for ROBOCON"
excerpt: "As controls lead, I built our team’s first swerve-drive control system and brought four chassis designs to a 1 kHz control rate. The team earned two national first prizes and one second prize."
locale: en-US
permalink: /en/portfolio/robocon-motion-control/
alternate_url: /portfolio/robocon-motion-control/
section: Projects and Competitions
resume_order: 6
---

National university robotics competition · Controls lead · Apr 2023–Jul 2024

- Independently built the team’s first swerve-drive control stack and developed analytical arm kinematics. Maintained mecanum, omni-wheel, three-module swerve, and four-module swerve chassis controllers, all running at **1 kHz**.
- Built a sensored FOC drive with cascaded current, speed, and position loops and MIT control mode. Implemented encoder compensation, current-loop autotuning, speed filtering, and trapezoidal position profiles.
- Combined an EKF, chi-squared observation checks, and temperature compensation to keep drift below **0.5° on all three axes over 30 minutes**. Fusing two wheel encoders, an IMU, and laser ranging yielded positioning accuracy as fine as **1 mm**.
- The team earned **two national first prizes and one national second prize**. Released the swerve kinematics and homing implementation. [Swerve-drive simulation code](https://github.com/yitong-zheng/Independent_steering_wheel_robot)
