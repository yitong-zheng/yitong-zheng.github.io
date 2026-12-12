---
layout: portfolio
title: "Portfolio"
research_heading: Research Experience
permalink: /en/
locale: en-US
author_profile: true
alternate_url: /
redirect_from:
  - /en/portfolio/
---

## Technical Stack

<details open="open" markdown="1">
<summary markdown="0"><h3>Dexterous Manipulation</h3></summary>

#### EA-BiDex for Bimanual Dexterous Grasping

{% include demo-gallery.html demos=site.data.ea_bidex_demos directory="/assets/videos/ea-bidex/single-take/" gallery_class="ea-bidex-videos" %}

{% assign chess = site.portfolio | where: "url", "/en/portfolio/vlm-tic-tac-toe/" | first %}
#### {{ chess.title }}
{: #vlm-tic-tac-toe}

{{ chess.content }}

</details>

<details open="open" markdown="1">
<summary markdown="0"><h3>Whole Body Control</h3></summary>

#### Model-Based Control

- Modeled a wheeled biped with parallel five-bar legs in Python and MuJoCo, then solved for the LQR gains and fitted them in MATLAB. On hardware, I combined LQR, PID, and virtual model control (VMC) to maintain balance as leg length and body attitude changed. [Wheeled biped simulation code](https://github.com/yitong-zheng/Wheel_Bipedal_Robot)
- On the physical robot, virtual leg length was stably adjustable from **0.09 to 0.24 m**, with roll adjustable by ±0.18 rad and pitch by ±0.24 rad. The controller also detected loss of ground contact and wheel slip.

{% include demo-gallery.html demos=site.data.lqr_demos directory="/assets/videos/lqr/" gallery_class="lqr-videos" %}

#### Learning-Based Control

- Independently built a grasping demo for a wheeled biped with an arm. I trained a single policy for the base and arm, mixing task advantages through a curriculum. Aligning a privileged encoder with a proprioceptive history encoder let the deployed policy estimate environmental features from state and action history alone. [DWBC reference implementation](https://github.com/MarkFzp/Deep-Whole-Body-Control)
- Exported standing and sitting policies to ONNX for onboard inference. **The physical robot picked up an object from the floor.** On the wheeled base, I connected **40 Hz policy inference** on the RK3588 to **500 Hz real-time control** on the MCU over DDS and implemented stable switching between LQR and reinforcement learning control.

{% include loco-manip-gallery.html %}

</details>

<details open="open" markdown="1">
<summary markdown="0"><h3>Low-Level Robot Control</h3></summary>

<div class="robocon-intro" markdown="1">
<div markdown="1">

#### Swerve Drive and Motion Control for ROBOCON
{: #robocon-motion-control}

National university robotics competition · Controls lead · Apr 2023–Jul 2024

- Independently built the team’s first swerve-drive control stack and developed analytical forward and inverse kinematics for the arm. Maintained controllers for mecanum, omni-wheel, three-module swerve, and four-module swerve chassis, all running at **1 kHz**.

</div>
{% include robocon-debug-video.html %}
</div>

#### Motor Control (FOC)

- Built a low-cost sensored field-oriented control (FOC) drive for ROBOCON robots, with cascaded current, speed, and position loops and an MIT control mode.
- Compensated for magnetic encoder eccentricity, implemented current-loop gain autotuning, filtered the speed loop with an IIR filter, and used trapezoidal acceleration and deceleration profiles for position commands.

#### Inertial Measurement Unit (IMU)

- Estimated attitude with an extended Kalman filter (EKF), gated observations with a chi-squared test, and fitted temperature-dependent sensor bias from measurements. **Euler-angle drift stayed below 0.5° on all three axes over 30 minutes.**
- Combined IMU readings with two omni-wheel encoders and laser ranging to achieve positioning accuracy as fine as **1 mm**.

#### Results

- The team earned **two national first prizes and one national second prize**. I released the swerve kinematics and steering arc selection used for homing. [Swerve-drive simulation code](https://github.com/yitong-zheng/Independent_steering_wheel_robot)

{% include demo-gallery.html demos=site.data.low_level_control_demos directory="/assets/videos/low-level-control/" gallery_class="hardware-videos" %}

</details>
