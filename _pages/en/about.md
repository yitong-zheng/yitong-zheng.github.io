---
permalink: /en/about/
title: "About Me"
locale: en-US
author_profile: true
alternate_url: /about/
---

<p class="dreamer-intro" markdown="0">
  <span>The Dreamer</span>
  <img src="{{ '/images/dreamer.jpg' | relative_url }}" alt="Yitong Zheng" width="420" height="280">
</p>

{% include education.html heading="Education" %}

<section class="venture-experience" aria-labelledby="venture-heading" markdown="1">
<h2 id="venture-heading">Entrepreneurial Experience</h2>

<details markdown="1">
<summary markdown="0"><h3>Shenzhen InnoX</h3></summary>

#### SWAYFOIL Water Board

Dec 2024 – Dec 2025

I helped develop the second and third SWAYFOIL prototypes. We used the second prototype to test propulsion and steering, then added a live display and self-centering steering to the third.

- **Propulsion and steering.** We built the second prototype’s main control board, tested the jet pump, and verified that the board could move forward and turn.
- **Live display.** We designed the interface for the third prototype’s serial display and its communications board, then tested the link to the main controller to verify that operating data appeared in real time.
- **Steering feel.** We used an in-house field-oriented control (FOC) drive to return the damped steering lever to center. We ran preliminary motor damping tests, tested trapezoidal acceleration and deceleration profiles, and demonstrated the third prototype in motion.

<div class="venture-photos" markdown="0">
  <figure>
    <img src="{{ '/images/portfolio/swayfoil-prototype.png' | relative_url }}" alt="Third-generation board with its steering lever beside the test pool" loading="lazy">
    <figcaption>Third-generation water board</figcaption>
  </figure>
  <figure>
    <img src="{{ '/images/portfolio/swayfoil-controller.jpg' | relative_url }}" alt="Main control board and wiring inside the open electronics enclosure" loading="lazy">
    <figcaption>Second-generation control board</figcaption>
  </figure>
  <figure>
    <img src="{{ '/images/portfolio/swayfoil-display.jpg' | relative_url }}" alt="Serial display showing live data on the test bench" loading="lazy">
    <figcaption>Third-generation display test</figcaption>
  </figure>
</div>

</details>
</section>
