/*
 * Portfolio content lives here. Edit this file to change what the site shows;
 * no build step is needed.
 *
 * Every field marked (optional) can be left out. Sections only render when
 * they have content, so you can add detail to one project without touching
 * the others.
 *
 * Detail levels (the "Summary / Detailed / Deep dive" switch on the site):
 *   Summary   -> title, subtitle, summary, metrics, image
 *   Detailed  -> + sections (challenge, contribution, architecture, ...), links
 *   Deep dive -> + signalChain, components, deepDive notes, gallery
 * The "Full write-up" button always shows everything for one project.
 */

window.PROFILE = {
  name: "Andrew S. Chen",
  headline: "Embedded systems",
  school: "Duke University",
  major: "ECE + Computer Science",
  year: "2029",
  tagline:
    "Interested in reliable sensing, real-time firmware, and hardware–software integration.",
  focus:
    "Applying embedded electronics and firmware experience to intelligent surgical instrumentation.",
  email: "andrew.chen@duke.edu",
  github: "https://github.com/andrewchen3019",
  linkedin: "https://www.linkedin.com/in/andrew-chen-97978a380",
  heroImage: "assets/img/sampling-board-3d.jpg",
  heroImageAlt:
    "3D render of the Duke AERO Sampling Board v1.0, a green custom PCB designed in KiCad",
};

window.SKILLS = [
  {
    group: "Embedded hardware",
    items: ["STM32", "ESP32", "KiCad", "PCB design", "Jetson", "Raspberry Pi"],
  },
  {
    group: "Firmware & systems",
    items: ["C/C++", "Zephyr RTOS", "Real-time acquisition", "Multithreading"],
  },
  {
    group: "Sensing & interfaces",
    items: ["ADCs", "Pressure sensors", "Thermocouples", "Load cells", "SPI", "UART", "CAN", "LoRa"],
  },
  {
    group: "Testing & optimization",
    items: ["Sensor validation", "Hardware integration", "Benchmarking", "Latency & memory profiling"],
  },
];

/* Filter categories. A project can belong to several. */
window.CATEGORIES = {
  hardware: "Hardware / PCB",
  firmware: "Firmware",
  sensing: "Sensing",
  edge: "Edge AI",
  systems: "Systems research",
};

window.PROJECTS = [
  {
    id: "prometheus-system",
    org: "Duke AERO",
    title: "Liquid propulsion instrumentation",
    subtitle: ["Project Prometheus", "System overview"],
    status: "In development",
    categories: ["firmware", "sensing"],
    summary:
      "Sensor acquisition electronics and embedded C firmware that measure propulsion pressures and temperatures and report them to the vehicle controller.",
    image: "assets/img/prometheus-architecture.jpg",
    imageAlt:
      "Architecture diagram of the Prometheus avionics: a Ground Management System and a Vehicle Management System, each built around a TITAN flight computer, linked to an operator laptop.",
    imageFit: "contain",
    metrics: [],
    sections: [
      {
        label: "Engineering challenge",
        text: "Acquire pressure and temperature measurements and communicate them to a vehicle controller.",
      },
      {
        label: "My contribution",
        text: "Sensor acquisition electronics and embedded C firmware for the propulsion monitoring subsystem.",
      },
      {
        label: "System architecture",
        text: "Pressure sensors and thermocouple → conditioning → ADC → STM32 → vehicle controller.",
      },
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
    id: "sampling-board",
    org: "Duke AERO",
    title: "Custom sensor acquisition PCB",
    subtitle: ["STM32F411", "KiCad", "Prototype design"],
    status: "Being fabricated",
    categories: ["hardware", "sensing"],
    summary:
      "A custom KiCad PCB that brings sensor interfaces, ADC circuitry, filtering and communication together around an STM32F411.",
    image: "assets/img/sampling-board-layout.jpg",
    imageAlt:
      "KiCad layout view of the Sampling Board v1.0, showing copper traces, mounting holes and header pins.",
    metrics: [
      { value: "5 + 1", label: "Sensor channels" },
      { value: "0–1500", label: "Pressure range (psi)" },
    ],
    sections: [
      {
        label: "My contribution",
        text: "Custom PCB design integrating sensor interfaces, ADC circuitry, filtering and communication.",
      },
      {
        label: "Architecture",
        text: "STM32F411, TLA2518 ADC and AD8495 thermocouple front end.",
      },
      { label: "Design status", text: "Currently being fabricated." },
    ],
    components: [
      { part: "STM32F411", role: "Arm Cortex-M4F microcontroller running the acquisition firmware" },
      { part: "TLA2518", role: "8-channel, 12-bit SPI ADC for the conditioned pressure channels" },
      { part: "AD8495", role: "Thermocouple amplifier with built-in cold-junction compensation" },
    ],
    signalChain: [
      { stage: "Pressure sensors ×5", detail: "0–1500 psi" },
      { stage: "Thermocouple ×1", detail: "via AD8495 front end" },
      { stage: "Filtering", detail: "Analog conditioning" },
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
      {
        src: "assets/img/sampling-board-3d.jpg",
        alt: "3D render of the assembled Sampling Board v1.0",
        caption: "3D render of the Sampling Board v1.0",
      },
    ],
  },

  {
    id: "eno-force",
    org: "Duke AERO",
    title: "Four-channel force measurement",
    subtitle: ["Project ENO", "Load cell instrumentation"],
    categories: ["hardware", "sensing"],
    summary:
      "A four-channel load cell measurement subsystem that acquires force data for a liquid rocket engine test.",
    image: "assets/img/eno-ecu-board.jpg",
    imageAlt:
      "KiCad layout of the Duke AERO ENO ECU v2.0 Sampling Board, with labeled load cell, pressure sensor and thermocouple connectors.",
    metrics: [
      { value: "4", label: "Channels" },
      { value: "24-bit", label: "ADC resolution" },
      { value: "2,500 N", label: "Engine test scale" },
    ],
    sections: [
      {
        label: "Engineering challenge",
        text: "Acquire force measurements for a liquid rocket engine test.",
      },
      {
        label: "My contribution",
        text: "Four-channel load cell measurement subsystem using HX711 ADCs, bridge excitation and filtering.",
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
    id: "dev-telemetry",
    org: "Duke Electric Vehicles",
    title: "Long-range vehicle telemetry",
    subtitle: ["ESP32", "CAN bus", "LoRa"],
    status: "Deployed",
    categories: ["firmware"],
    summary:
      "ESP32 firmware that bridges the vehicle's CAN bus to 913 MHz LoRa, feeding a live monitoring dashboard at the 2026 Shell Eco-marathon.",
    image: "assets/img/dev-telemetry-team.jpg",
    imageAlt: "Duke Electric Vehicles team members.",
    metrics: [
      { value: "2 miles", label: "Reported range" },
      { value: "913 MHz", label: "LoRa frequency" },
    ],
    sections: [
      {
        label: "My contribution",
        text: "Programmed ESP32 firmware integrating CAN bus with 913 MHz LoRa for wireless vehicle telemetry.",
      },
      {
        label: "System integration",
        text: "Connected vehicle data to a live monitoring dashboard.",
      },
      {
        label: "Outcome",
        text: "Deployed for live monitoring at the 2026 Shell Eco-marathon.",
      },
    ],
    signalChain: [
      { stage: "Vehicle CAN bus", detail: "Onboard data" },
      { stage: "ESP32", detail: "CAN → LoRa bridge firmware" },
      { stage: "913 MHz LoRa", detail: "~2 mile link" },
      { stage: "Receiver", detail: "Ground station" },
      { stage: "Dashboard", detail: "Live monitoring" },
    ],
    components: [
      { part: "ESP32", role: "Microcontroller with an on-chip CAN (TWAI) controller" },
      { part: "LoRa radio", role: "Long-range, low-power link in the 902–928 MHz US band" },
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
    title: "Embedded inference optimization",
    subtitle: ["Jetson Orin Nano", "Qwen3-VL-4B", "llama.cpp"],
    categories: ["edge"],
    summary:
      "Tuned a 4B-parameter vision-language model to run on a Jetson Orin Nano, benchmarking five quantization levels for accuracy, latency and memory.",
    image: "assets/img/vlm-accuracy-latency.jpg",
    imageAlt:
      "Scatter plot of accuracy versus average latency per image for quantization levels Q3, Q4, Q5, Q6 and Q8. Marker size shows free RAM.",
    imageFit: "contain",
    metrics: [
      { value: "65%", label: "Accuracy" },
      { value: "1.58 s", label: "Per image" },
      { value: "~94%", label: "GPU utilization" },
    ],
    sections: [
      {
        label: "My contribution",
        text: "Optimized inference using GGUF quantization, GPU-layer offloading and server tuning.",
      },
      {
        label: "Benchmarking",
        text: "Compared five quantization levels on 380 images across 19 classes.",
      },
      {
        label: "Outcome",
        text: "Eliminated progressive memory growth in the evaluator while characterizing performance.",
      },
    ],
    signalChain: [
      { stage: "Qwen3-VL-4B", detail: "Vision-language model" },
      { stage: "GGUF quantization", detail: "Q3 · Q4 · Q5 · Q6 · Q8" },
      { stage: "llama.cpp server", detail: "GPU-layer offload + tuning" },
      { stage: "Jetson Orin Nano", detail: "Edge GPU" },
      { stage: "Evaluator", detail: "380 images · 19 classes" },
    ],
    deepDive: [
      {
        heading: "Reading the trade-off chart",
        text: "Each point is one quantization level, plotted as exact accuracy (vertical) against average time per image (horizontal); bigger markers mean more free RAM. Q8 and Q5 tied for the best accuracy (~65%), and Q8 was also the fastest (~1.58 s per image), though it left the least free RAM. Q4 had the lowest accuracy (~61.4%), and Q3 and Q6 were the slowest (~1.86–1.87 s).",
      },
    ],
    links: [
      {
        label: "Final report (.docx)",
        url: "http://andrewschen.com/Andrew_Chen_VLM_Optimization_Final_Report.docx",
      },
    ],
    gallery: [],
  },

  {
    id: "lockcube",
    org: "LockCube",
    title: "Real-time detection pipeline",
    subtitle: ["HackDuke", "Raspberry Pi", "YOLO / ONNX"],
    categories: ["edge", "firmware"],
    summary:
      "A Raspberry Pi vision pipeline running three detection models (phones, faces, hands) in parallel, with frame caching and temporal voting to keep detections stable.",
    video: "https://www.youtube-nocookie.com/embed/Us4CmRsBPZc",
    image: "assets/img/lockcube-thumb.jpg",
    imageAlt: "LockCube prototype: a purple enclosure holding a phone, with a camera mounted above it.",
    metrics: [
      { value: "6×", label: "Fewer model calls" },
      { value: "15 frames", label: "Voting window" },
    ],
    sections: [
      {
        label: "My contribution",
        text: "Integrated three detection models for phones, faces and hands, and spread inference across three worker threads.",
      },
      {
        label: "Optimization",
        text: "Frame caching cut redundant model calls; temporal voting stabilized detections.",
      },
      {
        label: "Integration",
        text: "Connected the vision service to downstream workflows through Flask webhooks.",
      },
    ],
    signalChain: [
      { stage: "Camera", detail: "Raspberry Pi capture" },
      { stage: "Frame cache", detail: "Skips redundant inference" },
      { stage: "3 worker threads", detail: "Phone · face · hand models" },
      { stage: "Temporal voting", detail: "15-frame window" },
      { stage: "Flask webhooks", detail: "Downstream actions" },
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
    status: "Ongoing",
    categories: ["systems"],
    summary:
      "Co-developing a C-based GPU memory profiler that measures peak allocations and estimates working-set size.",
    image: "assets/img/gpu-profiler-architecture.jpg",
    imageAlt:
      "Profiler architecture: a per-job environment where Interface Capture sits between the job and pluggable profile features, with interface emulation and a pre-profiling manager.",
    imageFit: "contain",
    metrics: [],
    sections: [
      {
        label: "My contribution",
        text: "Co-developing a C-based GPU memory profiler for peak allocations and working-set size estimation.",
      },
      {
        label: "Validation",
        text: "Built C/CUDA microbenchmarks and Python scripts to check memory accounting across allocation patterns and emulated APIs.",
      },
      {
        label: "Relevance",
        text: "Low-level resource characterization and systematic software testing.",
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
];
