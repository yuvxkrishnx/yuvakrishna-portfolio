// Future-ready portfolio data — add new projects, roles, certifications, coursework, and images here.
window.PORTFOLIO_DATA = {
  profile: {
    name: "Yuvakrishna M",
    monogram: "YM",
    avatar: "assets/profile.jpg",
    role: "AI/ML Engineer · Full-Stack Developer · 3D & Security Builder",
    institution: "Peri Institute of Technology, Chennai",
    degree: "B.E. Computer Science and Engineering",
    standing: "3rd Year (III CSE C) · CGPA 7.8",
    location: "Chennai, India",
    phone: "+91 8015379114",
    github: "https://github.com/yuvxkrishnx",
    githubHandle: "yuvxkrishnx",
    linkedin: "https://www.linkedin.com/in/m-yuvakrishna-148952326",
    linkedinHandle: "m-yuvakrishna-148952326",
    summary:
      "Computer Science and Engineering undergraduate combining practical AI/ML pipelines, full-stack web engineering, cybersecurity tooling, hardware/IoT systems, and real-time 3D visualization."
  },

  setups: [
    {
      title: "Obsidian Workstation & Hardware Lab",
      tag: "SYSTEMS · HARDWARE",
      image: "assets/setup-workstation.jpg",
      caption: "Custom PC architecture, Linux/Unix administration, and floating 3D polyhedron workspace design."
    },
    {
      title: "AI Vision & Spatial Reconstruction",
      tag: "COMPUTER VISION · 3D",
      image: "assets/setup-ai-vision.jpg",
      caption: "MediaPipe landmark streaming, Open3D mesh pipelines, and COLMAP photogrammetry visualization."
    },
    {
      title: "SmartShield Cyber Defense Core",
      tag: "CYBERSECURITY · TELEMETRY",
      image: "assets/setup-security.jpg",
      caption: "Automated port scanning, TLS/SSL inspection, vulnerability auditing, and ML threat detection."
    },
    {
      title: "3D Campus Mapping & Architecture",
      tag: "3D MODELLING · IEEE",
      image: "assets/setup-3d-campus.jpg",
      caption: "Isometric campus modeling, spatial waypoint tracking, and Three.js interactive environments."
    }
  ],

  projects: [
    {
      id: "handvision",
      title: "HandVision",
      category: "ai",
      badge: "Computer Vision · Real-Time",
      year: "2026",
      image: "assets/setup-ai-vision.jpg",
      summary:
        "Real-time hand tracking web application streaming MediaPipe landmark detection over Flask and WebSockets.",
      architecture:
        "Low-latency Python backend capturing frames via MediaPipe Hands, serializing 21-point 3D hand landmarks, and broadcasting live state over WebSocket channels to a responsive web client.",
      impact: "Showcased on LinkedIn with real-time browser visualization and low-latency streaming.",
      stack: ["Python", "MediaPipe", "Flask", "WebSockets"]
    },
    {
      id: "smartshield",
      title: "SmartShield",
      category: "security",
      badge: "AI · Cybersecurity Suite",
      year: "2026",
      image: "assets/setup-security.jpg",
      summary:
        "AI cybersecurity dashboard integrating port scanning, SSL certificate inspection, password strength auditing, and a live threat feed.",
      architecture:
        "Modular Flask service layer orchestrating concurrent socket port probes, TLS/SSL chain verification, entropy-based credential scoring, and real-time threat intelligence widgets.",
      impact: "Unified defensive diagnostics into a single executive web dashboard.",
      stack: ["Python", "Flask", "Port Scanning", "SSL/TLS", "Threat Feed"]
    },
    {
      id: "campus-3d-mapping",
      title: "3D Campus Mapping & Tracking",
      category: "3d",
      badge: "Team Lead · IEEE Mini Project",
      year: "2026",
      image: "assets/setup-3d-campus.jpg",
      summary:
        "3D modelling of a college campus mapping and tracking application delivered with an IEEE two-column paper, review PPT, and 15-page report.",
      architecture:
        "Led a 3-member team (with Velmani T & Sharvin P) to model multi-building campus geometry, navigation waypoints, and tracking workflows to IEEE review standards.",
      impact: "Delivered complete IEEE two-column research paper, review deck, and 15-page project report.",
      stack: ["3D Modelling", "Spatial Mapping", "IEEE Paper", "Team Lead"]
    },
    {
      id: "campusconnect",
      title: "CampusConnect",
      category: "fullstack",
      badge: "Full-Stack Platform",
      year: "2026",
      image: "assets/setup-workstation.jpg",
      summary:
        "Student utility platform featuring JWT-secured authentication, a Lost & Found board, and collaborative class notes sharing.",
      architecture:
        "RESTful Node.js and Express API backed by MongoDB schemas for users, notes, and campus listings, secured via stateless JSON Web Tokens.",
      impact: "Centralizes peer resource sharing and campus recovery workflows.",
      stack: ["Node.js", "Express", "MongoDB", "JWT"]
    },
    {
      id: "ai-3d-reconstruction",
      title: "AI-Based 3D Reconstruction System",
      category: "ai",
      badge: "Photogrammetry & GIS",
      year: "2026",
      summary:
        "Converts real-world photographs and GPS metadata into interactive GLB/OBJ 3D scenes rendered over a Leaflet map viewer.",
      architecture:
        "FastAPI orchestration pipeline integrating COLMAP structure-from-motion, Open3D mesh processing, AI object detection, and a Three.js + Leaflet web viewport.",
      impact: "Bridges photogrammetry pipelines with browser-native 3D spatial exploration.",
      stack: ["COLMAP", "Open3D", "FastAPI", "Three.js", "Leaflet"]
    },
    {
      id: "predictx",
      title: "PredictX — Failure Prediction",
      category: "ai",
      badge: "Predictive Maintenance",
      year: "2026",
      summary:
        "Desktop ML analytics suite for industrial machine failure prediction, anomaly detection, and historical sensor reporting.",
      architecture:
        "Python ML engine powered by XGBoost and Scikit-learn, persisted with SQLite and surfaced through a native PySide6 desktop interface.",
      impact: "Backed by an IEEE-formatted research article on predictive maintenance.",
      stack: ["Python", "XGBoost", "Scikit-learn", "Pandas", "PySide6", "SQLite"]
    },
    {
      id: "battle-royale-3d",
      title: "Browser 3D Battle Royale",
      category: "3d",
      badge: "WebGL Game Dev",
      year: "2026",
      summary:
        "Browser-based 3D battle royale prototype built with real-time WebGL rendering and interactive game loop mechanics.",
      architecture:
        "Custom Three.js scene graph, camera controller, entity state loop, and spatial collision handling running directly in the browser.",
      impact: "Demonstrates real-time 3D rendering optimization without native installs.",
      stack: ["Three.js", "JavaScript", "WebGL", "Game Dev"]
    },
    {
      id: "python-vuln-scanner",
      title: "CyberSecurity Vulnerability Scanner",
      category: "security",
      badge: "Security Automation",
      year: "2026",
      summary:
        "Automated Python vulnerability scanner auditing exposed network surfaces, service banners, and common misconfigurations.",
      architecture:
        "Lightweight Python CLI/engine executing structured host checks and generating actionable security posture summaries.",
      impact: "Streamlines repeatable security assessments for local and web targets.",
      stack: ["Python", "Cybersecurity", "Networking"]
    },
    {
      id: "intelligent-doc-processing",
      title: "Intelligent Document Processing",
      category: "ai",
      badge: "OCR & AI Extraction",
      year: "2026",
      summary:
        "Python-based IDP pipeline converting document images into structured, searchable text using OCR and AI extraction.",
      architecture:
        "Preprocessing image pipeline paired with optical text extraction and structured field parsing for automated document understanding.",
      impact: "Reduces manual data entry across academic and administrative documents.",
      stack: ["Python", "OCR", "Image-to-Text", "AI Parsing"]
    },
    {
      id: "appointment-booking",
      title: "Appointment Booking Platform",
      category: "fullstack",
      badge: "Modular Frontend",
      year: "2026",
      summary:
        "Clean, modular scheduling web application engineered with separated HTML5, CSS3, and vanilla JavaScript state management.",
      architecture:
        "Componentized slot picker, validation workflow, and responsive booking confirmation architecture ready for API integration.",
      impact: "Portable frontend architecture deployable across static hosts and CodePen.",
      stack: ["HTML5", "CSS3", "JavaScript", "UI/UX"]
    },
    {
      id: "watercolor-react",
      title: "Impressionist Watercolor Canvas",
      category: "3d",
      badge: "Generative UI",
      year: "2026",
      summary:
        "Generative React canvas component simulating organic impressionist watercolor pigments and layered brush dynamics.",
      architecture:
        "Encapsulated React component driving procedural HTML5 2D canvas diffusion and translucent pigment blending.",
      impact: "Combines generative programming with reusable frontend UI engineering.",
      stack: ["React", "HTML5 Canvas", "Generative Art"]
    },
    {
      id: "tinyml-agri",
      title: "TinyML, Speech AI & Rescue Drone",
      category: "iot",
      badge: "Edge AI & Deep Learning",
      year: "2026",
      summary:
        "Edge AI leaf disease detection (TensorFlow / RISC-V), CNN-LSTM Speech Emotion Recognition, ESP32-C3 PULSE IoT, and AI Drone GPS rescue concepts.",
      architecture:
        "Quantized edge inference models paired with ESP32-C3 sensor telemetry, GPS/Maps rescue routing, and deep spectral audio classification.",
      impact: "Spans resource-constrained microcontrollers to deep neural sequence models.",
      stack: ["TensorFlow", "TinyML", "RISC-V", "ESP32-C3", "CNN-LSTM"]
    }
  ],

  skills: [
    {
      title: "Languages & Core",
      items: ["Python (Advanced)", "JavaScript", "Java", "HTML5", "CSS3", "SQL"]
    },
    {
      title: "Web & Backend Systems",
      items: ["Node.js", "Express.js", "React", "Flask", "FastAPI", "MongoDB", "SQLite", "JWT", "WebSockets"]
    },
    {
      title: "AI, ML & Computer Vision",
      items: ["MediaPipe", "Scikit-learn", "XGBoost", "TensorFlow", "Pandas", "Open3D", "COLMAP", "TinyML", "CNN-LSTM"]
    },
    {
      title: "3D, Game Dev & Design",
      items: ["Three.js", "Unity", "Flutter", "3D Modelling", "Figma", "Canva", "UI/UX Design", "Leaflet"]
    },
    {
      title: "Cybersecurity & Networking",
      items: ["Vulnerability Scanning", "Port & SSL Analysis", "Cryptography", "Data Link & DNS", "ML Threat Detection"]
    },
    {
      title: "Hardware, IoT & Platforms",
      items: ["ESP32-C3 / IoT (1+ Yr)", "RISC-V / Edge AI", "PySide6", "PC System Building", "Supercomputing", "Linux & Unix Admin"]
    }
  ],

  coursework: [
    { code: "AIML", title: "Artificial Intelligence & Machine Learning", detail: "A*, BFS, DFS, First-Order Logic, Chaining & Evaluation" },
    { code: "24CS514", title: "Cryptography & Network Security", detail: "Symmetric/Asymmetric Ciphers, TLS, Network Defense" },
    { code: "24AD506", title: "Database Management Systems", detail: "ER Modeling, Relational Algebra, SQL, Warehousing" },
    { code: "24EC512", title: "Microcontrollers & Embedded Systems", detail: "Hardware Interfacing, Edge Nodes & Embedded Logic" },
    { code: "DAA / OS", title: "Algorithms, OS & Computer Networks", detail: "Graph Algorithms, Deadlocks, Memory, Data Link & DNS" }
  ],

  hardwareLab: [
    {
      title: "System Building & Servicing",
      detail: "Component compatibility (Ryzen / RTX architectures, DDR5, NVMe/SATA storage, motherboard & display calibration) and hardware repair."
    },
    {
      title: "Embedded IoT & Edge AI",
      detail: "1+ year hands-on IoT prototyping with ESP32-C3, sensor circuits, RISC-V edge nodes, and TinyML workflows."
    },
    {
      title: "Linux, Unix & Supercomputing",
      detail: "Unix system administration, user/process management, and exposure to high-performance computing environments."
    }
  ],

  research: [
    {
      title: "3D Modelling of College Campus Mapping & Tracking Application",
      meta: "Team Lead (with Velmani T & Sharvin P) · IEEE Two-Column Paper, PPT & 15-Page Report"
    },
    {
      title: "Cyber Threat Detection using Machine Learning",
      meta: "40-Page Technical Research Report (co-authored with Rajith Kumar K & Sharvin P)"
    },
    {
      title: "Student Class Notes Arrangement System",
      meta: "15-Page IEEE-Formatted Research Paper"
    },
    {
      title: "PredictX — Machine Failure Prediction System",
      meta: "IEEE-Style Predictive Maintenance Research Article"
    },
    {
      title: "Snake Game Engineering Documentation",
      meta: "30-Page Structured Software Design & Implementation Report"
    }
  ],

  leadership: [
    {
      title: "Script Soldiers Club — Peri Institute of Technology",
      meta: "Club Leadership & Technical Coordination (CSE, AIML & Cybersecurity)"
    },
    {
      title: "Python & Java Programming Challenge — 2026",
      meta: "Weekly Engineering Challenge · Source Code, Documentation & Working Proof"
    },
    {
      title: "Glitchyugam 2026 & Technical Seminars",
      meta: "Event Coordination, Posters & Conference Visuals, Student Selection Forms"
    },
    {
      title: "Design & Creative Media",
      meta: "UI/UX Prototyping in Figma & Canva, LinkedIn Branding, Posters & Event Identity"
    }
  ]
};
