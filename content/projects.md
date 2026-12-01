---
title: "Selected Projects"
url: "/projects/"
layout: "single"
comments: false
description: "Selected work in GPU computing, systems engineering, machine learning, and robotics."
---

## GPU Kernels: INT4 GEMM & Causal Attention

Implemented CUDA/CUTLASS kernels for group-scaled INT4 matrix multiplication and FP16/BF16 causal attention, including numerically stable online-softmax accumulation and support for non-tile-aligned dimensions. Validated results against CPU references and measured **0.0411 ms** for INT4 dequantization plus a 512 × 512 × 512 GEMM on an RTX 4060.

**Stack:** C++17, CUDA 12.6, CUTLASS 3.8, CMake, CTest  
[View source and other GPU work](https://github.com/y-ashaswini)

## Heterogeneous Multi-GPU MLP Execution Engine

Built a linear-layer execution engine that schedules work across NVIDIA CUDA and optional Intel SYCL devices. Added dual-stream CUDA pipelining, safe host staging between independent backends, and dynamic calibration so the second device is used only when measured throughput improves by at least 3%.

**Stack:** C++17, CUDA, cuBLAS, SYCL, CMake  
[View source and other systems work](https://github.com/y-ashaswini)

## Real-Time Adaptive Recommendation Engine

Created an online recommendation engine using matrix factorization and stochastic gradient descent, with sub-millisecond user adaptation. Added embedding-based preference inference to help address cold starts for newly added items.

**Stack:** Python, matrix factorization, online learning, embeddings  
[View source](https://github.com/y-ashaswini/pendulum/blob/main/recommendation_engine.py)

## Autonomous Rover Navigation & Vision

Developed a ROS navigation stack for obstacle avoidance and goal-seeking in unstructured, GPS-denied terrain. Integrated YOLOv8 waypoint detection across simulation and field environments.

**Stack:** C++, Python, ROS, Gazebo, RViz, YOLOv8  
[View source](https://github.com/y-ashaswini/bot_ws_2)

---

For production experience, patents, and additional work, see the [resume](/resume/).
