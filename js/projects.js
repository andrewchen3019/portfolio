/*
 * All portfolio content lives here. Edit this file to change what the site
 * shows. After adding, removing or renaming a project or portfolio, run:
 *
 *   node tools/build-pages.js
 *
 * Every field marked (optional) can be left out; sections only render when
 * they have content.
 *
 * Project cards (home and portfolio pages) show only the picture, title and
 * `summary`. Everything else (metrics, sections, deep dive, links) appears on
 * the project's own page.
 */

window.PROFILE = {
  name: "Andrew S. Chen",
  school: "Duke University",
  major: "ECE + Computer Science",
  year: "2029",
  tagline:
    "Electrical & computer engineering and computer science student building embedded hardware, edge AI and full-stack software.",
  email: "andrew.chen@duke.edu",
  github: "https://github.com/andrewchen3019",
  linkedin: "https://www.linkedin.com/in/andrew-chen-97978a380",
  heroImage: "assets/img/sampling-board-3d.jpg",
  heroImageAlt: "3D render of the Duke AERO Sampling Board v1.0, a custom PCB designed in KiCad",
};

window.EDUCATION = {
  school: "Duke University",
  location: "Durham, NC",
  degree: "Electrical and Computer Engineering & Computer Science",
  dates: "Aug. 2025 – May 2029",
  coursework: [
    "Data Structures and Algorithms",
    "Computer Architecture",
    "Signals and Systems",
    "Operating Systems",
    "Differential Equations",
    "Statistics",
  ],
};

/* Research and work experience. `project` links the entry to a project page. (optional) */
window.EXPERIENCE = [
  {
    org: "Duke Systems Group",
    role: "Undergraduate Research Assistant – Prof. Matthew Lentz",
    place: "Durham, NC",
    dates: "Sep. 2026 – Present",
    text: "Research on improving GPU utilization for workloads on the Duke Compute Cluster.",
    project: "gpu-profiling",
  },
  {
    org: "National Tsing Hua University, Electrical Engineering",
    role: "Summer Researcher – Prof. Chih-Tsun Huang and Prof. Jing-Jia Liou",
    place: "Hsinchu, Taiwan",
    dates: "2026",
    text: "Optimized Qwen3-VL-4B inference for low-latency edge deployment on an NVIDIA Jetson Orin Nano.",
    project: "nthu-inference",
  },
  {
    org: "Science Internship Program, UC Santa Cruz",
    role: "Research Intern – Question Answering with Large Language Models",
    place: "Santa Cruz, CA",
    dates: "2024",
    text: "Validated LLM-based automatic grading and built a multi-agent question-answering framework.",
    project: "ucsc-llm-qa",
  },
  {
    org: "Driving Safety Research Institute, University of Iowa",
    role: "Computer Science Intern",
    place: "Iowa City, IA",
    dates: "2024",
    text: "Developed 3D pedestrian agents in Unreal Engine for transportation-safety driving simulations.",
    project: "dsri-pedestrians",
  },
];

window.AWARDS = [
  { name: "National Merit $2,500 Scholarship Winner", year: "2025" },
  { name: "Iowa Governor’s Scholar", year: "2025" },
];

window.ACTIVITIES = [
  { name: "Duke AERO – Liquid Propulsion", dates: "2025 – Present" },
  { name: "Duke Hyperloop", dates: "2026 – Present" },
  { name: "Duke Taiwanese American Students Association (TASA)", dates: "2025 – Present" },
];

window.SKILLS = [
  { group: "Languages", items: ["Python", "C", "C++", "Java", "JavaScript"] },
  {
    group: "ML / AI",
    items: ["PyTorch", "YOLO", "Qwen3-VL", "Moondream V2", "ONNX", "OpenCV", "GGUF", "llama.cpp", "llama-server"],
  },
  {
    group: "Software / Web",
    items: ["React", "Next.js", "Node.js", "Express", "FastAPI", "Flask", "Socket.IO", "WebSockets", "MongoDB", "Mongoose", "PocketBase", "HTML/CSS"],
  },
  {
    group: "Systems / Embedded",
    items: ["CUDA", "Jetson Orin Nano", "Raspberry Pi", "ESP32", "STM32", "CAN bus", "LoRa", "Docker", "KiCad"],
  },
  { group: "Tools", items: ["Git", "Linux", "Unreal Engine"] },
];

/* Filter categories. A project can belong to several. */
window.CATEGORIES = {
  hardware: "Hardware / PCB",
  firmware: "Firmware",
  sensing: "Sensing",
  edge: "Edge AI",
  ml: "AI / ML",
  web: "Web / full-stack",
  sim: "Simulation & games",
  systems: "Systems",
};

/*
 * Portfolios. Each gets its own page at portfolios/<id>.html, listing
 * `projects` in that order. A project can appear in several portfolios.
 * `heroImage` is the header picture; without one, the first project
 * picture in the portfolio is used.
 */
window.TRACKS = [
  {
    id: "embedded",
    name: "Embedded systems",
    short: "Embedded",
    intro:
      "Sensor acquisition PCBs, real-time firmware and edge hardware, from rocket engine test stands to long-range vehicle telemetry.",
    focus: "Interested in reliable sensing, real-time firmware, and hardware–software integration.",
    heroImage: "assets/img/sampling-board-3d.jpg",
    heroImageAlt: "3D render of the Duke AERO Sampling Board v1.0, a custom PCB designed in KiCad",
    projects: ["sampling-board", "eno-force", "prometheus-system", "dev-telemetry", "nthu-inference", "lockcube", "gpu-profiling"],
    skills: [
      { group: "Embedded hardware", items: ["STM32", "ESP32", "KiCad", "PCB design", "Jetson Orin Nano", "Raspberry Pi"] },
      { group: "Firmware & systems", items: ["C/C++", "Zephyr RTOS", "Real-time acquisition", "Multithreading", "CUDA"] },
      { group: "Sensing & interfaces", items: ["ADCs", "Pressure sensors", "Thermocouples", "Load cells", "SPI", "UART", "CAN", "LoRa"] },
      { group: "Testing & optimization", items: ["Sensor validation", "Hardware integration", "Benchmarking", "Latency & memory profiling"] },
    ],
  },
  {
    id: "software",
    name: "Software engineering",
    short: "Software",
    intro:
      "Full-stack web apps, real-time services and simulation software: streaming dashboards, multiplayer networking, REST APIs and behavior systems.",
    focus: "Interested in real-time systems, clean APIs and software that talks to the physical world.",
    heroImage: "assets/img/dev-telemetry-team.jpg",
    heroImageAlt: "Duke Electric Vehicles team members with the live telemetry dashboard project",
    projects: ["neuralnest", "lockcube", "dev-telemetry", "multiplayer-platformer", "scheduling-app", "dsri-pedestrians"],
    skills: [
      { group: "Languages", items: ["Python", "JavaScript", "Java", "C", "C++"] },
      { group: "Web & real-time", items: ["React", "Next.js", "Node.js", "Express", "FastAPI", "Flask", "Socket.IO", "WebSockets"] },
      { group: "Data", items: ["MongoDB", "Mongoose", "PocketBase", "REST APIs"] },
      { group: "Tools", items: ["Git", "Linux", "Docker", "Unreal Engine"] },
    ],
  },
  {
    id: "ai",
    name: "AI & machine learning",
    short: "AI / ML",
    intro:
      "Running vision and language models on constrained hardware, and measuring how well LLMs answer and grade questions.",
    focus: "Interested in efficient inference, careful benchmarking and practical AI systems.",
    heroImage: "assets/img/vlm-accuracy-latency.jpg",
    heroImageAlt: "Accuracy versus latency chart comparing five GGUF quantization levels of Qwen3-VL-4B",
    heroImageFit: "contain",
    projects: ["nthu-inference", "lockcube", "neuralnest", "ucsc-llm-qa"],
    skills: [
      { group: "Models", items: ["Qwen3-VL", "Moondream V2", "YOLO", "Gemma", "Llama", "ChatGPT"] },
      { group: "Frameworks", items: ["PyTorch", "ONNX", "OpenCV", "llama.cpp", "llama-server", "GGUF"] },
      { group: "Edge hardware", items: ["Jetson Orin Nano", "Raspberry Pi 5", "CUDA"] },
      { group: "Evaluation", items: ["Benchmark pipelines", "Quantization studies", "LLM-as-grader", "Multi-agent workflows"] },
    ],
  },
  {
    id: "research",
    name: "Research",
    short: "Research",
    intro:
      "Systems, edge AI and LLM research at Duke, National Tsing Hua University, UC Santa Cruz and the University of Iowa.",
    focus: "Interested in systems performance, reproducible measurement and applied machine learning.",
    heroImage: "assets/img/gpu-profiler-architecture.jpg",
    heroImageAlt: "Architecture diagram of the GPU memory profiler's per-job environment",
    heroImageFit: "contain",
    projects: ["gpu-profiling", "nthu-inference", "ucsc-llm-qa", "dsri-pedestrians"],
    skills: [
      { group: "Systems", items: ["C", "CUDA", "GPU memory profiling", "Microbenchmarks"] },
      { group: "Edge AI", items: ["Jetson Orin Nano", "llama.cpp", "Quantization", "Power & thermal measurement"] },
      { group: "Language models", items: ["Gemma", "Llama", "ChatGPT", "SQuAD 2.0"] },
      { group: "Simulation", items: ["Unreal Engine", "Blueprints", "Finite-state machines"] },
    ],
  },
];

window.PROJECTS = [
  {
    id: "sampling-board",
    org: "Duke AERO",
    title: "Prometheus sensor acquisition PCB",
    subtitle: ["STM32F411", "KiCad", "PCB design"],
    year: "2026",
    status: "Being fabricated",
    categories: ["hardware", "sensing"],
    summary:
      "A custom KiCad PCB for Project Prometheus, built around an STM32F411, that reads five 0–1500 psi pressure transducers and a Type-K thermocouple.",
    image: "assets/img/sampling-board-layout.jpg",
    imageAlt: "KiCad layout view of the Sampling Board v1.0, showing copper traces, mounting holes and header pins.",
    metrics: [
      { value: "5 + 1", label: "Sensor channels" },
      { value: "0–1500", label: "Pressure range (psi)" },
    ],
    sections: [
      {
        label: "My contribution",
        text: "Designed the liquid propulsion sensor acquisition PCB for Project Prometheus, the 2026 successor to ENO.",
      },
      {
        label: "Architecture",
        text: "STM32F411 with a TLA2518 ADC over SPI and an AD8495 thermocouple front end, plus signal conditioning, filtering and custom sensor connectors.",
      },
      { label: "Design status", text: "Currently being fabricated." },
    ],
    components: [
      { part: "STM32F411", role: "Arm Cortex-M4F microcontroller running the acquisition firmware" },
      { part: "TLA2518", role: "8-channel, 12-bit SPI ADC for the conditioned pressure channels" },
      { part: "AD8495", role: "Type-K thermocouple amplifier with built-in cold-junction compensation" },
    ],
    signalChain: [
      { stage: "Pressure transducers ×5", detail: "0–1500 psi" },
      { stage: "Type-K thermocouple", detail: "via AD8495 front end" },
      { stage: "Conditioning", detail: "Filtering" },
      { stage: "TLA2518", detail: "SPI ADC" },
      { stage: "STM32F411", detail: "Firmware + comms" },
    ],
    deepDive: [
      {
        heading: "Board",
        text: "Sampling Board v1.0, designed with Michael Dasley for the Duke AERO Liquid Propulsion Division (LPD). The \"5 + 1\" channel count is five pressure inputs plus one thermocouple input.",
      },
    ],
    links: [],
    gallery: [
      { src: "assets/img/sampling-board-3d.jpg", alt: "3D render of the assembled Sampling Board v1.0", caption: "3D render of the Sampling Board v1.0" },
    ],
  },

  {
    id: "eno-force",
    org: "Duke AERO",
    title: "Four-channel force measurement",
    subtitle: ["Project ENO", "HX711", "Load cells"],
    year: "2026",
    categories: ["hardware", "sensing"],
    summary:
      "A four-channel load cell acquisition subsystem on the ENO engine control PCB, giving high-resolution force measurements on a 2,500 N rocket engine test platform.",
    image: "assets/img/eno-ecu-board.jpg",
    imageAlt: "KiCad layout of the Duke AERO ENO ECU v2.0 Sampling Board, with labeled load cell, pressure sensor and thermocouple connectors.",
    metrics: [
      { value: "4", label: "Channels" },
      { value: "24-bit", label: "ADC resolution" },
      { value: "2,500 N", label: "Engine test scale" },
    ],
    sections: [
      { label: "Engineering challenge", text: "Acquire high-resolution force measurements for a liquid rocket engine test." },
      {
        label: "My contribution",
        text: "Designed the 4-channel load cell subsystem for Duke AERO’s 2025 V2 liquid-propulsion engine control PCB, integrating HX711 24-bit ADCs, bridge excitation, signal filtering and sensor interfaces.",
      },
    ],
    components: [
      { part: "HX711 ×4", role: "24-bit ADC with built-in amplifier, made for bridge sensors like load cells" },
      { part: "Load cells ×4", role: "Strain-gauge bridge sensors measuring force" },
    ],
    signalChain: [
      { stage: "Load cells ×4", detail: "Wheatstone bridges" },
      { stage: "Excitation + filtering", detail: "Bridge supply, noise reduction" },
      { stage: "HX711 ×4", detail: "24-bit conversion" },
      { stage: "Digital readout", detail: "Force data per channel" },
    ],
    deepDive: [
      {
        heading: "Board",
        text: "The load cell channels sit on the ENO ECU v2.0 Sampling Board, alongside connectors for pressure sensors and thermocouples. The board was designed with Michael Dasley and David John for the Duke AERO Liquid Propulsion Division.",
      },
    ],
    links: [],
    gallery: [],
  },

  {
    id: "prometheus-system",
    org: "Duke AERO",
    title: "Liquid propulsion instrumentation",
    subtitle: ["Project Prometheus", "System overview"],
    year: "2026",
    status: "In development",
    categories: ["firmware", "sensing"],
    summary:
      "Sensor acquisition electronics and embedded C firmware that measure propulsion pressures and temperatures and report them to the vehicle controller.",
    image: "assets/img/prometheus-architecture.jpg",
    imageAlt: "Architecture diagram of the Prometheus avionics: a Ground Management System and a Vehicle Management System, each built around a TITAN flight computer, linked to an operator laptop.",
    imageFit: "contain",
    metrics: [],
    sections: [
      { label: "Engineering challenge", text: "Acquire pressure and temperature measurements and communicate them to a vehicle controller." },
      { label: "My contribution", text: "Sensor acquisition electronics and embedded C firmware for the propulsion monitoring subsystem." },
      { label: "System architecture", text: "Pressure sensors and thermocouple → conditioning → ADC → STM32 → vehicle controller." },
    ],
    signalChain: [
      { stage: "Sensors", detail: "Pressure transducers + thermocouple" },
      { stage: "Conditioning", detail: "Filtering and thermocouple amplification" },
      { stage: "ADC", detail: "Digitizes conditioned channels" },
      { stage: "STM32", detail: "Embedded C acquisition firmware" },
      { stage: "Vehicle controller", detail: "Receives measurements" },
    ],
    deepDive: [
      {
        heading: "Where this fits in the vehicle",
        text: "The avionics are split into a Ground Management System (GMS) and a Vehicle Management System (VMS), each centered on a TITAN flight computer powered from a 4S battery. On the vehicle side, the flight computer talks to a rocket actuator board, a rocket sensor board and an electropump VESC; on the ground side it drives two ground actuator boards and the ignition system.",
      },
      {
        heading: "Links between subsystems",
        text: "Boards connect to the flight computers over BDPI (plus a BDPI-HV line to the rocket actuator board) and CAN. The GMS and VMS are linked over BLE, the vehicle sends LoRa telemetry (receive-only) back to the System Interface Board, and an Ethernet link connects the operator laptop to the camera system.",
      },
    ],
    links: [],
    gallery: [],
  },

  {
    id: "dev-telemetry",
    org: "Duke Electric Vehicles",
    title: "Long-range vehicle telemetry",
    subtitle: ["ESP32", "CAN bus", "LoRa", "React"],
    year: "2025",
    status: "Deployed",
    categories: ["firmware", "web"],
    summary:
      "ESP32 firmware that streams vehicle speed and efficiency over 913 MHz LoRa for up to 2 miles, plus a remote propulsion-control circuit and a React dashboard. Used live at the 2026 Shell Eco-marathon.",
    image: "assets/img/dev-telemetry-team.jpg",
    imageAlt: "Duke Electric Vehicles team members.",
    metrics: [
      { value: "2 miles", label: "Telemetry range" },
      { value: "20 / 20", label: "Remote-control trials passed" },
      { value: "4.1 / 5", label: "Dashboard usability" },
    ],
    sections: [
      {
        label: "Firmware",
        text: "Programmed ESP32 firmware integrating CAN bus and 913 MHz LoRa to stream vehicle speed and efficiency telemetry over distances of up to 2 miles.",
      },
      {
        label: "Remote control circuit",
        text: "Designed and built a bidirectional vehicle-control circuit (ESP32, LoRa receiver, relay, CAN wiring, soldered electronics) that switched the propulsion control signal between 0 and 5 V in 20 of 20 test trials.",
      },
      {
        label: "Dashboard",
        text: "Developed a React-based ElectricUI dashboard to visualize live telemetry and send propulsion commands, averaging 4.1/5 for usability in user testing.",
      },
      { label: "Outcome", text: "Deployed for live vehicle monitoring at the 2026 Shell Eco-marathon." },
    ],
    signalChain: [
      { stage: "Vehicle CAN bus", detail: "Speed + efficiency" },
      { stage: "ESP32", detail: "CAN → LoRa bridge" },
      { stage: "913 MHz LoRa", detail: "Up to 2 miles" },
      { stage: "Receiver", detail: "Ground station" },
      { stage: "ElectricUI dashboard", detail: "Live view + commands" },
    ],
    components: [
      { part: "ESP32", role: "Microcontroller with an on-chip CAN (TWAI) controller" },
      { part: "LoRa radio", role: "Long-range, low-power link in the 902–928 MHz US band" },
      { part: "Relay", role: "Switches the propulsion control signal on the remote-control circuit" },
      { part: "ElectricUI (React)", role: "Dashboard for live telemetry and propulsion commands" },
    ],
    deepDive: [],
    links: [
      { label: "Code on GitHub", url: "https://github.com/andrewchen3019/dev-telemetry" },
      { label: "Media (Google Drive)", url: "https://docs.google.com/file/d/1us7Zbuy6C0PsQxpFkfb2pFWMhVUWIYES/preview" },
    ],
    gallery: [],
  },

  {
    id: "nthu-inference",
    org: "NTHU Research",
    title: "Edge VLM inference optimization",
    subtitle: ["Jetson Orin Nano", "Qwen3-VL-4B", "llama.cpp", "CUDA"],
    year: "2026",
    categories: ["edge", "ml", "systems"],
    summary:
      "Optimized Qwen3-VL-4B for low-latency inference on an 8 GB NVIDIA Jetson Orin Nano, and built a reproducible pipeline benchmarking five quantization levels.",
    image: "assets/img/vlm-accuracy-latency.jpg",
    imageAlt: "Scatter plot of accuracy versus average latency per image for quantization levels Q3, Q4, Q5, Q6 and Q8. Marker size shows free RAM.",
    imageFit: "contain",
    metrics: [
      { value: "65.0%", label: "Exact-label accuracy" },
      { value: "77.6%", label: "Gesture-family accuracy" },
      { value: "1.58 s", label: "Per image" },
      { value: "~94%", label: "Avg. GPU utilization" },
    ],
    sections: [
      {
        label: "My contribution",
        text: "Optimized inference with CUDA-enabled llama.cpp, GGUF quantization, GPU-layer offloading and server configuration tuning.",
      },
      {
        label: "Benchmarking",
        text: "Built a reproducible pipeline comparing 5 quantization levels across 380 HaGRID images and 19 gesture classes, measuring accuracy, latency, throughput, GPU/CPU utilization, memory, power, energy and thermals.",
      },
      {
        label: "Outcome",
        text: "Reached up to 65.0% exact-label accuracy, 77.6% gesture-family accuracy and 1.58 s per image while sustaining about 94% average GPU utilization on an 8 GB device, and eliminated progressive memory growth in the evaluator.",
      },
      { label: "Advisors", text: "Prof. Chih-Tsun Huang and Prof. Jing-Jia Liou, NTHU Electrical Engineering." },
    ],
    signalChain: [
      { stage: "Qwen3-VL-4B", detail: "Vision-language model" },
      { stage: "GGUF quantization", detail: "Q3 · Q4 · Q5 · Q6 · Q8" },
      { stage: "llama.cpp server", detail: "CUDA, GPU-layer offload" },
      { stage: "Jetson Orin Nano", detail: "8 GB edge GPU" },
      { stage: "Evaluator", detail: "380 HaGRID images · 19 classes" },
    ],
    deepDive: [
      {
        heading: "Reading the trade-off chart",
        text: "Each point is one quantization level, plotted as exact accuracy (vertical) against average time per image (horizontal); bigger markers mean more free RAM. Q8 and Q5 tied for the best accuracy (~65%), and Q8 was also the fastest (~1.58 s per image), though it left the least free RAM. Q4 had the lowest accuracy (~61.4%), and Q3 and Q6 were the slowest (~1.86–1.87 s).",
      },
    ],
    links: [{ label: "Final report (.docx)", url: "http://andrewschen.com/Andrew_Chen_VLM_Optimization_Final_Report.docx" }],
    gallery: [],
  },

  {
    id: "lockcube",
    org: "LockCube @ HackDuke",
    title: "Real-time doomscrolling detection",
    subtitle: ["Raspberry Pi 5", "YOLO / ONNX", "OpenCV", "Flask"],
    year: "2026",
    categories: ["edge", "ml", "web"],
    summary:
      "A real-time computer-vision pipeline on a Raspberry Pi 5 that runs three YOLO models (phones, faces, hands) and uses bounding-box proximity to detect phone doomscrolling from live video.",
    video: "https://www.youtube-nocookie.com/embed/Us4CmRsBPZc",
    image: "assets/img/lockcube-thumb.jpg",
    imageAlt: "LockCube prototype: a purple enclosure holding a phone, with a camera mounted above it.",
    metrics: [
      { value: "3", label: "Concurrent YOLO models" },
      { value: "6×", label: "Fewer model calls" },
      { value: "15 frames", label: "Voting window" },
    ],
    sections: [
      {
        label: "Detection",
        text: "Integrated three YOLO object-detection models for phones, faces and hands, and used bounding-box proximity analysis to tell when someone is doomscrolling.",
      },
      {
        label: "Optimization",
        text: "Deployed custom models in ONNX, ran the three models concurrently with Python multithreading, and cached detections so inference runs every 6 frames, 6× fewer model calls than per-frame inference.",
      },
      {
        label: "Integration",
        text: "Aggregated predictions over a 15-frame temporal voting window, then triggered LockCube’s AI voice and Unity game workflows through Flask and HTTP webhooks.",
      },
    ],
    signalChain: [
      { stage: "Camera", detail: "Live video (OpenCV)" },
      { stage: "Frame cache", detail: "Inference every 6 frames" },
      { stage: "3 worker threads", detail: "Phone · face · hand (ONNX)" },
      { stage: "Proximity + voting", detail: "15-frame window" },
      { stage: "Flask webhooks", detail: "AI voice + Unity game" },
    ],
    components: [
      { part: "Raspberry Pi 5", role: "Runs the full vision pipeline on-device" },
      { part: "YOLO (ONNX)", role: "Three custom object-detection models" },
      { part: "OpenCV", role: "Camera capture and frame handling" },
      { part: "Flask", role: "HTTP webhooks to downstream workflows" },
    ],
    deepDive: [],
    links: [
      { label: "Code on GitHub", url: "https://github.com/AnthonZh/LockCube" },
      { label: "Demo on YouTube", url: "https://www.youtube.com/watch?v=Us4CmRsBPZc" },
    ],
    gallery: [],
  },

  {
    id: "gpu-profiling",
    org: "Duke Systems Group",
    title: "GPU resource profiling",
    subtitle: ["C", "CUDA", "Undergraduate research"],
    year: "2026 – Present",
    status: "Ongoing",
    categories: ["systems"],
    summary:
      "Co-developing a C-based GPU memory profiler that measures peak allocations and estimates working-set size, as part of research on improving GPU utilization on the Duke Compute Cluster.",
    image: "assets/img/gpu-profiler-architecture.jpg",
    imageAlt: "Profiler architecture: a per-job environment where Interface Capture sits between the job and pluggable profile features, with interface emulation and a pre-profiling manager.",
    imageFit: "contain",
    metrics: [],
    sections: [
      { label: "Research goal", text: "Improve GPU utilization for workloads on the Duke Compute Cluster. Advised by Prof. Matthew Lentz." },
      { label: "My contribution", text: "Co-developing a C-based GPU memory profiler for peak allocations and working-set size estimation." },
      {
        label: "Validation",
        text: "Built C/CUDA microbenchmarks and Python scripts to check memory accounting across allocation patterns and emulated APIs.",
      },
    ],
    signalChain: [
      { stage: "CUDA events", detail: "Allocation API calls" },
      { stage: "Profiler", detail: "Interface capture" },
      { stage: "Memory metrics", detail: "Peak + working set" },
      { stage: "Validation", detail: "Microbenchmarks" },
    ],
    deepDive: [
      {
        heading: "Architecture",
        text: "Each job runs inside a per-job environment. An interface-capture layer registers callbacks for the APIs of interest and forwards them to pluggable profile features; an interface-emulation layer lets the profiler stand in for APIs. A pre-profiling manager creates and manages these environments for jobs waiting in the queue.",
      },
    ],
    links: [],
    gallery: [],
  },

  {
    id: "neuralnest",
    org: "NeuralNest @ YHack",
    title: "Real-time child-safety monitoring",
    subtitle: ["FastAPI", "Next.js / React", "WebSockets", "Moondream V2"],
    year: "2026",
    categories: ["web", "ml"],
    summary:
      "A real-time AI platform that streams live video and sensor telemetry, uses a vision-language model to spot hazards, and pushes alerts to a caregiver dashboard.",
    metrics: [
      { value: "1.86B", label: "VLM parameters" },
      { value: "3", label: "Risk severity levels" },
    ],
    sections: [
      {
        label: "Platform",
        text: "Co-developed the platform with FastAPI, Next.js/React and WebSockets to stream live video and sensor telemetry, run hazard detection, and push alerts and system state to an interactive browser dashboard.",
      },
      {
        label: "AI integration",
        text: "Integrated the Moondream V2 (1.86B) vision-language model to identify contextual hazards and user-defined danger zones, classify risks into 3 severity levels and generate caregiver alerts.",
      },
      {
        label: "Architecture",
        text: "Designed an asynchronous, non-blocking pipeline that keeps compute-heavy VLM processing separate from IoT telemetry, with PocketBase storing sensor readings, safety events, zones, settings and reports.",
      },
      {
        label: "Features",
        text: "Custom danger-zone editing, live event visualization, email/SMS notification hooks and LLM-generated daily summaries.",
      },
    ],
    signalChain: [
      { stage: "Camera + IoT sensors", detail: "Video and telemetry" },
      { stage: "WebSockets", detail: "Live streaming" },
      { stage: "FastAPI (async)", detail: "Non-blocking pipeline" },
      { stage: "Moondream V2", detail: "Hazard detection" },
      { stage: "PocketBase", detail: "Events, zones, reports" },
      { stage: "Next.js dashboard", detail: "Alerts + summaries" },
    ],
    components: [
      { part: "FastAPI", role: "Async backend that runs inference separately from telemetry" },
      { part: "Next.js / React", role: "Interactive caregiver dashboard" },
      { part: "WebSockets", role: "Pushes live video, telemetry, alerts and state" },
      { part: "Moondream V2", role: "1.86B-parameter vision-language model for hazard detection" },
      { part: "PocketBase", role: "Stores sensor readings, events, zones, settings and reports" },
    ],
    deepDive: [],
    links: [],
    gallery: [],
  },

  {
    id: "multiplayer-platformer",
    org: "Personal project",
    title: "Real-time multiplayer platformer",
    subtitle: ["Node.js", "Express", "Socket.IO", "HTML5 Canvas"],
    year: "2025",
    categories: ["web", "sim"],
    summary:
      "A browser multiplayer platformer with a custom HTML5 Canvas game engine, synchronizing movement, combat, collectibles and the shared world across connected players.",
    metrics: [],
    sections: [
      {
        label: "Networking",
        text: "Built the server with Node.js, Express and Socket.IO, synchronizing player movement, combat, collectibles and shared world state across clients.",
      },
      {
        label: "Game engine",
        text: "Wrote a custom HTML5 Canvas engine with gravity, collision detection, projectile physics, procedural world generation and event-driven multiplayer interactions.",
      },
    ],
    signalChain: [
      { stage: "Player input", detail: "Browser client" },
      { stage: "Socket.IO", detail: "Real-time events" },
      { stage: "Node.js server", detail: "Shared world state" },
      { stage: "Broadcast", detail: "To all clients" },
      { stage: "Canvas engine", detail: "Physics + rendering" },
    ],
    components: [
      { part: "Node.js + Express", role: "Game server" },
      { part: "Socket.IO", role: "Real-time, event-driven client/server messaging" },
      { part: "HTML5 Canvas", role: "Custom rendering and physics engine" },
    ],
    deepDive: [],
    links: [],
    gallery: [],
  },

  {
    id: "scheduling-app",
    org: "Personal project",
    title: "Full-stack scheduling app",
    subtitle: ["Node.js", "Express", "MongoDB", "Web Push"],
    year: "2020 – 2021",
    categories: ["web"],
    summary:
      "A student scheduling app with dated events, completion tracking, reminders and weekly schedules, backed by a REST API and MongoDB, with browser push notifications.",
    metrics: [],
    sections: [
      {
        label: "Features",
        text: "Dated events, completion tracking, reminders and persistent weekly schedules.",
      },
      {
        label: "API design",
        text: "Designed REST APIs and Mongoose data models for events and reminders, with asynchronous CRUD, input validation, error handling and structured JSON responses.",
      },
      {
        label: "Notifications",
        text: "Delivered schedule alerts from the backend with the Web Push API and VAPID subscriptions.",
      },
    ],
    signalChain: [
      { stage: "Browser", detail: "Student UI" },
      { stage: "Express REST API", detail: "Validation + errors" },
      { stage: "Mongoose models", detail: "Events, reminders" },
      { stage: "MongoDB", detail: "Persistence" },
      { stage: "Web Push (VAPID)", detail: "Alerts back to browser" },
    ],
    components: [],
    deepDive: [],
    links: [],
    gallery: [],
  },

  {
    id: "ucsc-llm-qa",
    org: "UC Santa Cruz SIP",
    title: "LLM question answering & grading",
    subtitle: ["Gemma", "Llama", "ChatGPT", "SQuAD"],
    year: "2024",
    categories: ["ml"],
    summary:
      "Showed that LLMs can grade question-answering systems in close agreement with human metrics, and built a multi-agent framework where agents improve each other’s answers.",
    metrics: [
      { value: "~0.9", label: "Correlation with human EM/F1" },
      { value: "~1,000", label: "Questions per experiment" },
      { value: "3 rounds", label: "To converge" },
    ],
    sections: [
      {
        label: "Automatic grading",
        text: "Validated LLM-based grading with Gemma, Llama and ChatGPT on outputs from five SQuAD QA systems, reaching about 0.9 correlation with human Exact Match and F1 scores.",
      },
      {
        label: "Multi-agent framework",
        text: "Built a Python framework on commercial LLM APIs where agents iteratively generate, review and revise answers and justifications, converging to comparable answer quality within three rounds.",
      },
      {
        label: "Method",
        text: "Piloted the multi-round interaction with human participants before automating it on the SQuAD 2.0 reading-comprehension dataset.",
      },
    ],
    signalChainLabel: "Multi-agent loop",
    signalChain: [
      { stage: "Question", detail: "SQuAD 2.0" },
      { stage: "Generate", detail: "Answer + justification" },
      { stage: "Review", detail: "Another agent critiques" },
      { stage: "Revise", detail: "Up to 3 rounds" },
      { stage: "Grade", detail: "LLM vs. human EM/F1" },
    ],
    deepDive: [],
    links: [],
    gallery: [],
  },

  {
    id: "dsri-pedestrians",
    org: "Driving Safety Research Institute",
    title: "Pedestrian agents for driving simulation",
    subtitle: ["Unreal Engine", "Blueprints", "Finite-state machine"],
    year: "2024",
    categories: ["sim"],
    summary:
      "3D pedestrian agents in Unreal Engine, driven by a finite-state machine, for the University of Iowa’s transportation-safety driving simulations.",
    metrics: [],
    sections: [
      {
        label: "My contribution",
        text: "Developed 3D pedestrian agents and integrated them into driving simulations, connecting simulation state to pedestrian position, orientation, velocity and animation.",
      },
      {
        label: "Behavior system",
        text: "Designed an object-oriented finite-state machine in Unreal Engine Blueprints to manage spawning, movement, waiting and roadway crossing.",
      },
      { label: "Use", text: "Reproduces configurable traffic scenarios for transportation-safety experiments." },
    ],
    signalChainLabel: "Behavior states",
    signalChain: [
      { stage: "Spawn", detail: "Enter scenario" },
      { stage: "Move", detail: "Walk along path" },
      { stage: "Wait", detail: "At the roadway" },
      { stage: "Cross", detail: "Roadway crossing" },
    ],
    deepDive: [],
    links: [],
    gallery: [],
  },
];
