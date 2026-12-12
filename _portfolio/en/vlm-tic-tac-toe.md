---
title: "Vision-Language Tic-Tac-Toe Robot"
excerpt: "A vision-language model reads the board as the robot takes turns with a human. After each move, the system checks the target square and can retry or replan if the physical board differs from the expected state."
locale: en-US
permalink: /en/portfolio/vlm-tic-tac-toe/
alternate_url: /portfolio/vlm-tic-tac-toe/
section: Projects and Competitions
resume_order: 5
---

University of Macau × Linker Hand · University–industry project · Dec 2025–Mar 2026

- A vision-language model identifies occupied squares. The system applies the game rules to determine whose turn it is and outputs the coordinates and steps for a legal move.
- After calibration of the camera extrinsics, the arm uses MoveIt to plan its trajectory and the Linker Hand O6 to pick up and place the piece.
- If the target square is occupied or the scene changes, the system retries or replans before the next turn.

{% include tic-tac-toe-video.html %}
