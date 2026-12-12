---
permalink: /about/
title: "关于我"
author_profile: true
alternate_url: /en/about/
redirect_from:
  - /about.html
  - /zh/about/
---

<p class="dreamer-intro" markdown="0">
  <span>梦想家</span>
  <img src="{{ '/images/dreamer.jpg' | relative_url }}" alt="郑祎童" width="420" height="280">
</p>

{% include education.html heading="教育经历" %}

<section class="venture-experience" aria-labelledby="venture-heading" markdown="1">
<h2 id="venture-heading">创业经历</h2>

<details markdown="1">
<summary markdown="0"><h3>Shenzhen InnoX</h3></summary>

#### SWAYFOIL 水上滑板

深圳科创学院 · 2024.12–2025.12

我参与了 SWAYFOIL 水上滑板第二代和第三代样机的开发。第二代主要测试推进和转向，第三代加入了实时数据显示和转向杆回正控制。

- **推进与转向**：在第二代样机上搭建主控板硬件系统，测试喷泵动力，并验证滑板前进和转向。
- **实时显示**：为第三代样机设计串口屏界面和通信板，实现运行数据的实时显示，并在样机上测试界面与主控板之间的数据通信。
- **转向手感**：用自研 FOC 驱动器控制阻尼转向杆回正，初步测试电机阻尼效果，并验证梯形加减速规划。第三代样机完成了行驶演示。

<div class="venture-photos" markdown="0">
  <figure>
    <img src="{{ '/images/portfolio/swayfoil-prototype.png' | relative_url }}" alt="带转向杆的第三代水上滑板停在测试池边" loading="lazy">
    <figcaption>第三代水上滑板样机</figcaption>
  </figure>
  <figure>
    <img src="{{ '/images/portfolio/swayfoil-controller.jpg' | relative_url }}" alt="打开的电控舱内可见主控板和线束" loading="lazy">
    <figcaption>第二代样机主控板</figcaption>
  </figure>
  <figure>
    <img src="{{ '/images/portfolio/swayfoil-display.jpg' | relative_url }}" alt="测试台上的串口屏正在显示运行数据" loading="lazy">
    <figcaption>第三代串口屏测试</figcaption>
  </figure>
</div>

</details>
</section>
