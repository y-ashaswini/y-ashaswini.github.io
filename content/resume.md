---
title: "Resume"
url: "/resume/"
aliases:
  - "/kronos/resume/"
layout: "single"
comments: false
---

# Yashaswini Shivathaya

**Software & Systems Engineer** · Bengaluru, India

**Profiles:** [LinkedIn](https://linkedin.com/in/yashaswini-shivathaya) | [Email](mailto:yashaswinishivathaya@gmail.com) | [Resume PDF](https://tinyurl.com/yashaswini-shivathaya) | [GitHub](https://github.com/y-ashaswini) | [Medium](https://medium.com/@evilgeniusprevails) | [LeetCode](https://leetcode.com/y-ashaswini/) | [Design Portfolio](https://tinyurl.com/yashaswini-design) | [Home](/) | [Writing](/strawberry/blog/)

---

## Bio

Software and systems engineer at Dell Technologies working across production diagnostics, applied AI, GPU computing, and telemetry. I have authored **4 USPTO-authorized patents** and build systems from low-level CUDA kernels through distributed services and customer-facing products.

My work includes CUDA/CUTLASS kernel engineering, heterogeneous multi-GPU execution, telemetry and diagnostics pipelines, agentic AI tooling, and autonomous robotics. I focus on reliable engineering and measurable outcomes, from hardware-level execution to production systems.

---

## Professional Experience

### Dell Technologies | Software Engineer (System Architecture, Telemetry, Diagnostics & Applied AI)

*Feb 2025 – Present | Bengaluru, India*

- **End-to-End Customer-Facing Telemetry Architecture:** Architected and implemented complete telemetry services from architecture through production deployment, covering timed/scheduled data collection, diagnostic analysis, and cloud transmission scoped to specific client and application IDs for reliable field observability.
- **Agentic AI Systems (Ground-Up Architecture):** Worked as 1 of 3 core developers alongside 5 principal architects to build the entire Agentic AI tooling code structure from scratch for the Dell Peripherals & Diagnostics department, directly contributing to an over **30% surge in departmental profitability in FY26**.
- **Proactive Thermal & Battery Diagnostics:** Co-designed and developed proactive, user-facing battery temperature monitoring diagnostics in Dell SupportAssist (1 of 2 developers), increasing early detection of impending battery failures by over **25%**.
- **4 USPTO-Authorized Patents & Industry Panel Recognition:** Authored 4 authorized USPTO patents spanning energy-proportional LLM serving, multifactor battery wearout prediction, and multi-device acoustic coupling/howling mitigation. PoC and patent work was selected for implementation by an external technical panel including researchers from **Volvo, Mercedes, and Tesla**.
- **Technical Panels & Engineering Mentorship:** Served as a panelist and speaker for incoming engineers and full-time hires, providing career growth guidance and continuous 1-on-1 mentorship to **20+ junior engineers**.

### Amazon | Software Engineering Intern

*May 2024 – July 2024 | Chennai, India | Java, Spring, Spring Boot, Git*

- **Pipeline Optimization & Dependency Hardening:** Unblocked customer-facing service pipelines and migrated critical production dependencies to their latest secure versions, improving customer interaction metrics by **40%**.
- **Cross-Team Security Rollouts:** Coordinated tightly across development and security engineering teams to execute critical OS security patch rollouts on schedule with zero service disruption.

### Samsung PRISM | Research Intern (LLM & Embeddings)

*Dec 2023 – Dec 2024 | Remote | Python, LLMs, Vector Embeddings, PEFT*

- **Parameter-Efficient Fine-Tuning & Embeddings Research:** Analyzed text-generation model behaviors and vector embedding representations, consolidating a rigorous comparative analysis between **LoRA** and **Soft Prompts**. ([GitHub Source Code](https://github.com/y-ashaswini/notebooks))

---

## USPTO Authorized Patents (4)

*Another PoC (not listed here) that's still in process has been selected for implementation by a technical panel including researchers from Volvo, Mercedes, and Tesla, among others.*

1. **Battery Monthly Wearout Framework with Weighted Multifactor Stress Model and Adaptive Alert Mitigation and Remediation** — *Authorized Oct 2026*
   Models longitudinal battery degradation using a weighted multifactor stress formulation paired with adaptive remediation and alert mitigation policies.
2. **System and Method for Battery Wearout, Trend Detection and Prediction** — *Authorized Oct 2026*
   Provides predictive trend analysis and early wearout detection across telemetry-monitored battery systems.
3. **Capability-Gated Execution of Serving Energy Proportional Large Language Models** — *Authorized Apr 2026*
   Enables energy-proportional LLM inference execution by dynamically gating serving workloads based on hardware and system capability profiles.
4. **Method for Diagnosing Acoustic Coupling and Howling Sources in Multi-Device Audio Networks** — *Authorized Nov 2025*
   Diagnoses and mitigates acoustic feedback coupling ("howling") across networked multi-device environments (*Networking, Signal Processing, Fault Handling, Master/Client & P2P Architectures, Wireless Communication Algorithms*).

---

## Selected Projects

Selected work spanning GPU computing, distributed execution, machine learning, robotics, and customer-facing products.

### Block-Scaled Attention & Group-Scaled INT4 GEMM (CUDA / CUTLASS) | *C++17, CUDA 12.6, CUTLASS v3.8.0, CMake, Ninja, CTest*

- **Packed INT4 Group-Scaled Weight GEMM (`quantized_gemm_fp16`):** Built an Ada SM89-first C++17/CUDA kernel API computing `A[M,K] * dequant(W[K,N])` with signed two's-complement INT4 weights packed into bytes (`[K, ceil(N/2)]`, low-nibble even columns) and FP32 per-group scales (`[ceil(K/group_size), N]`). Unpacks into caller-managed FP16 scratch space before dispatching CUTLASS v3.8.0 FP16 Tensor Core GEMMs with FP32 accumulation, explicitly handling non-tile-multiple dimensions (odd `N` and `K`/group tails).
- **Causal FP16 & BF16 Online-Softmax Attention (`causal_attention_fp16` / `bf16`):** Implemented single-query streaming causal attention kernels over contiguous `[batch, heads, sequence, head_dim]` tensors (`1 <= head_dim <= 256`) with numerically stable FP32 online softmax state accumulation and strict causal masking (`key_index <= query_index`).
- **Correctness Verification & CUDA-Event Microbenchmarking:** Validated numerical parity against CPU reference implementations via CTest and isolated kernel latency from host-to-device transfers using warmups and CUDA events (recording **0.0411 ms** for INT4 dequant + `512x512x512` CUTLASS GEMM and **1.2290 ms** for `1x8x256x64` causal attention on an RTX 4060). ([GitHub](https://github.com/y-ashaswini))

### Heterogeneous Multi-GPU MLP Execution Engine (CUDA & SYCL) | *C++17, CUDA, cuBLAS, SYCL / IntelLLVM, CMake, Ninja, WSL2*

- **Cross-Vendor Heterogeneous Execution (`PipelineRunner`):** Engineered a CUDA-first heterogeneous row-major FP32 linear-layer execution engine spanning an NVIDIA GPU (cuBLAS SGEMM) and an optional Intel GPU (tiled SYCL matrix multiplication with device USM allocations). Each backend owns independent allocations and runtime queues without assuming peer pointer access, staging disjoint row chunks safely via host memory.
- **Dual-Stream Pipelining & Event Synchronization:** Partitioned CUDA execution across two row chunks with dedicated pinned host/device buffers, separate cuBLAS handles/streams, and CUDA event dependencies for shared weights and bias.
- **Dynamic Calibration & Throughput-Proportional Scheduling:** Built a host-to-host calibration phase measuring per-backend rows/second and concurrent execution; activates the secondary accelerator only when heterogeneous execution beats the CUDA-only baseline by **at least 3%**, reporting per-device row splits, elapsed time, and staging byte counts. ([GitHub](https://github.com/y-ashaswini))

### Image Noise Modeling & Classification | *Python, Computer Vision, Signal & Sensor Noise Analysis*

- Developed image noise modeling and classification pipelines to characterize sensor and visual degradation patterns and improve downstream perception robustness. ([GitHub](https://github.com/y-ashaswini))

### Real-Time Adaptive Recommendation Engine | *Python, Machine Learning, Matrix Factorization, Online SGD, LLM Embeddings*

- Engineered a real-time, zero-dependency recommendation engine using incremental Matrix Factorization and Stochastic Gradient Descent (SGD), enabling **sub-millisecond** user profiling and adaptation via online learning.
- Built a semantic ingestion pipeline leveraging LLM embeddings (Gemini API) to solve the cold-start problem, instantly extrapolating user preferences to newly added items without model retraining. ([Source Code](https://github.com/y-ashaswini/pendulum/blob/main/recommendation_engine.py))

### Custom Autograd Engine & Neural Network / RL Library | *Python, Automatic Differentiation, DQN, Lagrangian Mechanics, Bellman Equations*

- Built a scalar automatic differentiation engine from scratch using a dynamic Computational Graph to perform manual backpropagation and gradient tracking.
- Implemented a Deep Q-Network (DQN) formulated with Lagrangian mechanics to stabilize a nonlinear inverted-pendulum system, applying gradient clipping and semi-gradient methods for convergence in chaotic state spaces.
- Validated the engine across both Multi-Variable Linear Regression (mathematical verification) and Reinforcement Learning (autonomous control). ([Source Code](https://github.com/y-ashaswini/pendulum))

### Autonomous Martian Rover Navigation & Vision Stack | *C++, Python, ROS, Gazebo, RViz, YOLOv8, Ubuntu*

- Engineered an autonomous navigation stack in ROS for obstacle detection, avoidance, and goal-seeking across unstructured, GPS-denied terrain.
- Integrated YOLOv8 for real-time computer vision detection of arrow waypoints in simulated (Gazebo/RViz) and field environments. ([Source Code](https://github.com/y-ashaswini/bot_ws_2))

### Scalable Social Networking Platform (Pettera) | *React.js, Tailwind CSS, Supabase*

- Architected, programmed, and deployed an end-to-end scalable social networking web application during freelance tenure at Pettera. ([Live Link](https://pettera.in))

### Customized Moodle Learning Platform (MysticLabs) | *PHP, DBeaver, Google Firebase, React.js*

- Built a secure user authentication system synchronizing user state between the web frontend and Google Firebase, alongside a customized Moodle deployment backed by PHP and DBeaver.

---

## Technical Skills

- **Languages:** C++ (C++17), Python, C#, Java, Go, JavaScript/TypeScript, SQL, PHP, Bash
- **GPU Compute & Performance:** CUDA, cuBLAS, CUTLASS, SYCL / IntelLLVM, fused kernels, custom SGEMM, quantized GEMM, causal attention, heterogeneous multi-GPU scheduling, Nsight Compute, CMake, Ninja, CTest
- **AI & Machine Learning:** Agentic AI tooling, PyTorch, reinforcement learning (DQN), custom autograd, matrix factorization, online SGD, LoRA, soft prompting, vector embeddings, YOLOv8, predictive battery wearout modeling
- **Systems & Telemetry:** Distributed systems, system design, operating systems, networking, end-to-end telemetry pipelines, diagnostics, multi-device acoustic signal analysis
- **Cloud & Databases:** AWS (Solutions Architect – Associate, Cloud Practitioner), PostgreSQL, MySQL, Firebase, Supabase, Git, Linux / WSL2
- **Robotics & Applications:** ROS / ROS 2, Gazebo, RViz, autonomous navigation, sensor fusion, embedded Linux, .NET, WPF, Spring, React, Next.js, GraphQL, Flask
