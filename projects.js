// Portfolio project catalogue. Keep the source records and public project links here.
window.PROJECTS = [
  {
    "id": "microbuoy",
    "title": "NASA VITAL Micro Buoy",
    "img": "./assets/nasa-prototype.webp",
    "imageFit": "contain",
    "badges": [
      "embedded",
      "design",
      "team",
      "iot",
      "cad",
      "analysis/simulation"
    ],
    "summary": "Scalable environmental data platform for NASA-funded VITAL research, beginning in the Rio Grande. KiCad PCBs, sensor integration, LoRa telemetry and Mission Control.",
    "details": "<p><strong>Purpose:</strong> A compact, repeatable sensing platform designed to support VITAL’s research into coastal and deltaic ecosystems. The vision is distributed monitoring, beginning in the Rio Grande, preserving field measurements for engineers and researchers. ESP Wi-Fi data offload through future access points was considered alongside the demonstrated LoRa link.</p><p><strong>Role:</strong> Hardware engineer on a Texas A&amp;M capstone team. I contributed to PCB design, power and sensor interfaces, integration and bench troubleshooting.</p><div class=\"pcb-gallery\"><figure><img src=\"./assets/nasa-rev-c-shield.webp\" alt=\"Fabricated Rev C shield\"><figcaption>Fabricated Rev C Nucleo shield</figcaption></figure><figure><img src=\"./assets/nasa-sensor-core.webp\" alt=\"Installed sensor core\"><figcaption>Installed sensor electronics</figcaption></figure></div><p><strong>Result:</strong> The team demonstrated basic flotation and short-range telemetry. The Rev 2 integrated motherboard was a preliminary design; endurance and full-load stability require further validation.</p><p><a href=\"/projects/nasa-vital-micro-buoy/\">Read the full case study</a> or <a href=\"https://github.com/ricMejia1/NASA-VITAL-Micro-Buoy\">explore schematics, firmware, CAD exports and evidence on GitHub</a>.</p>",
    "category": "Capstone · Embedded systems",
    "featured": true,
    "customButtons": [
      {
        "label": "Case study",
        "url": "/projects/nasa-vital-micro-buoy/"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/ricMejia1/NASA-VITAL-Micro-Buoy"
      }
    ]
  },
  {
    "id": "cruisecontrolcar",
    "title": "Cruise Control Car",
    "badges": [
      "embedded",
      "robotics",
      "development",
      "analysis/simulation",
      "ros2",
      "team"
    ],
    "summary": "Closed-loop DC motor speed control using encoder feedback, PI control, FreeRTOS, Arduino and system identification in MATLAB/Simulink.",
    "img": "./assets/cruise-control-prototype.webp",
    "imageFit": "cover",
    "customButtons": [
      {
        "label": "GitHub",
        "url": "https://github.com/ricMejia1/Cruise-Control-Car"
      }
    ],
    "details": "<p>Texas A&amp;M ESET 462 team project. The team identified the motor plant, designed and tuned a PI controller, implemented Arduino-based encoder feedback and PWM actuation, and evaluated bench data against simulation.</p><ul><li>Worked with FreeRTOS tasks for sensing, control, actuation and display.</li><li>Compared 20 and 30 rad/s tests with the modeled response.</li><li>The archived 30 rad/s test reported a 2.9 s rise time, 1.55% overshoot and 5.62% steady-state error. Rise time and steady-state error missed the report targets.</li></ul><p><a href=\"https://github.com/ricMejia1/Cruise-Control-Car\">Explore firmware, CAD, models and test records.</a></p>",
    "category": "Controls · Embedded systems",
    "featured": true
  },
  {
    "id": "mxet400-mini-project-2",
    "title": "UR3e Robotic Workcell",
    "badges": [
      "robotics",
      "embedded",
      "development",
      "ros2",
      "manufacturing",
      "team"
    ],
    "summary": "Integrated UR3e arm, conveyor, gripper and sensors with ROS 2 Python motion sequencing, including a 3×3 grid demonstration.",
    "img": "./assets/project-mxet400-mini-project-2.png",
    "imageFit": "cover",
    "customButtons": [
      {
        "label": "Code",
        "url": "https://github.com/ricMejia1/UR3e-Robotic-Workcell-Tic-Tac-Toe"
      },
      {
        "label": "3x3 Demo",
        "url": "https://youtu.be/eBHpF_Ke12I"
      }
    ],
    "details": "\n    <p><strong>Overview:</strong> Built and programmed a semester-long manufacturing automation cell using ROS 2 on Ubuntu, a Universal Robots UR3e arm, conveyor hardware, gripper I/O, color sensing, and repeatable task sequencing.</p>\n    <p><strong>Responsibilities:</strong></p>\n    <ul>\n      <li>Implemented the automated manufacturing cell over the semester as an integrated robot, conveyor, sensing, and operator-workflow system</li>\n      <li>Developed a Python ROS 2 node using rclpy to coordinate robot motion, I/O, conveyor control, color feedback, and task sequencing</li>\n      <li>Commanded UR3e joint trajectories through the FollowJointTrajectory action interface</li>\n      <li>Controlled gripper and conveyor behavior through UR SetIO service calls for tool digital outputs and analog conveyor power</li>\n      <li>Subscribed to a block_color topic to react to sensor readings and route blocks through the correct automated behavior</li>\n      <li>Programmed multiple cell operations, including pallet pickup, color-sensor staging, conveyor transfer, grid placement, and safe return-to-home behavior</li>\n      <li>Demonstrated one operation as a 3x3 grid placement task where the robot selected moves, placed blocks, and detected wins or ties</li>\n      <li>Tested and tuned waypoint sequencing, motion timing, gripper actuation, conveyor power, and fault recovery through lab iteration</li>\n    </ul>\n    <p><strong>Project links:</strong> <a href=\"https://github.com/ricMejia1/UR3e-Robotic-Workcell-Tic-Tac-Toe\" target=\"_blank\" rel=\"noreferrer\">Code repository</a> / <a href=\"https://youtu.be/eBHpF_Ke12I\" target=\"_blank\" rel=\"noreferrer\">3x3 grid demo</a> / <a href=\"https://www.youtube.com/watch?v=vQY4j_ghDbc\" target=\"_blank\" rel=\"noreferrer\">additional cell tasks</a></p>\n    <p><strong>Focus:</strong> ROS 2, Ubuntu Linux, Universal Robots UR3e, Python, manufacturing automation, action clients, service clients, trajectory control, sensor feedback, I/O control, conveyor integration, and workcell commissioning.</p>\n  ",
    "category": "Industrial automation · ROS 2",
    "featured": true
  },
  {
    "id": "SCUTTLEROBOT",
    "title": "Autonomous SCUTTLE Robot",
    "badges": [
      "cad",
      "design",
      "robotics",
      "embedded",
      "development",
      "team"
    ],
    "summary": "Team mobile robot project combining LiDAR navigation, obstacle avoidance, OpenCV sensing and a controlled ball-launcher demonstration.",
    "img": "./assets/project-11.png",
    "imageFit": "cover",
    "links": {
      "code": "https://github.com/ricMejia1/Automated-Ball-Launcher-Robot",
      "live": "https://www.youtube.com/watch?v=yQ1Vi1F0Th8"
    },
    "customButtons": [
      {
        "label": "GitHub",
        "url": "https://github.com/ricMejia1/Automated-Ball-Launcher-Robot"
      },
      {
        "label": "Demo video",
        "url": "https://www.youtube.com/watch?v=yQ1Vi1F0Th8"
      }
    ],
    "details": "<p>Texas A&amp;M SCUTTLE team project focused on mobile robotics, sensor integration, and autonomous navigation in a controlled lab environment.</p><ul><li>Contributed to chassis and sensor-mount design.</li><li>Worked with team members on sensing, obstacle avoidance, navigation and system integration.</li><li>Preserved the shared Python source with team provenance; the lab hardware and dependencies are required for execution.</li></ul><p><a href=\"https://github.com/ricMejia1/Automated-Ball-Launcher-Robot\">GitHub project</a>.</p>",
    "category": "Mobile robotics · Computer vision",
    "featured": true
  },
  {
    "id": "petfeeder",
    "title": "Pet Feeder - Mechanical CAD Design",
    "badges": [
      "cad",
      "design"
    ],
    "summary": "Gravity-fed pet feeder using timed servo actuation with fault-tolerant dispensing behavior.",
    "img": "./assets/project-12.png",
    "imageFit": "contain",
    "customButtons": [],
    "details": "\n    <p><strong>Overview:</strong> Designed a gravity-fed pet feeder that dispenses food using a servo-driven mechanism operating at fixed time intervals. The system relies on passive gravity flow while using controlled actuation to regulate dispensing.</p>\n\n    <p><strong>System Behavior:</strong></p>\n    <ul>\n      <li>Food is stored above the dispensing mechanism and flows downward via gravity</li>\n      <li>A servo motor actuates at a predefined period to allow controlled release</li>\n      <li>If the servo becomes stalled or stops functioning, the feeder halts dispensing</li>\n      <li>Once servo operation resumes, normal feeding automatically continues</li>\n    </ul>\n\n    <p><strong>Design Considerations:</strong></p>\n    <ul>\n      <li>Mechanical geometry optimized for consistent gravity-fed flow</li>\n      <li>Fail-safe behavior to prevent overfeeding during actuator failure</li>\n      <li>Simple, reliable mechanism with minimal moving parts</li>\n      <li>Designed for manufacturability and ease of assembly</li>\n    </ul>\n\n    <p><strong>Focus:</strong> Mechanical reliability, passive feeding principles, and fault-tolerant control behavior.</p>\n  <p>Native design files are not currently published; the project image documents the concept.</p>",
    "category": "Mechanical design"
  },
  {
    "id": "gradecalculator",
    "title": "Grade Calculator",
    "badges": [
      "development",
      "web"
    ],
    "summary": "Interactive web application that calculates final grades based on weighted inputs and dynamically updates results in real time.",
    "img": "./assets/project-10.png",
    "imageFit": "contain",
    "links": {
      "code": "https://github.com/ricMejia1/GradeCalculator-",
      "live": "/GradeCalculator.html"
    },
    "customButtons": [
      {
        "label": "GitHub",
        "url": "https://github.com/ricMejia1/GradeCalculator-"
      },
      {
        "label": "Use calculator",
        "url": "/GradeCalculator.html"
      }
    ],
    "details": "\n    <p><strong>Overview:</strong> Developed a responsive grade calculator to help students compute final course grades based on customizable weighting schemes.</p>\n    <p><strong>Key Features:</strong></p>\n    <ul>\n      <li>User-defined number of grade categories and weight percentages</li>\n      <li>Automatic conversion and validation of percentage inputs</li>\n      <li>Real-time grade calculation and formatted output</li>\n      <li>Clean, intuitive UI designed for fast academic use</li>\n    </ul>\n    <p><strong>Stack:</strong> HTML, CSS, JavaScript</p>\n    <p><strong>Focus:</strong> Front-end logic, user experience, and accurate mathematical handling of weighted averages.</p>\n  ",
    "category": "Software utility"
  },
  {
    "id": "smartglow",
    "title": "SmartGlow IoT Light System",
    "badges": [
      "iot",
      "embedded",
      "development",
      "web"
    ],
    "summary": "STM32 and Raspberry Pi prototype for sensing motion and door movement, operating a light switch with a servo and monitoring it through a Flask dashboard.",
    "img": "./assets/project-4.png",
    "imageFit": "contain",
    "links": {
      "code": "https://github.com/ricMejia1/SmartGlow-w-IoT",
      "live": "/projects/smartglow/"
    },
    "customButtons": [
      {
        "label": "Case study",
        "url": "/projects/smartglow/"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/ricMejia1/SmartGlow-w-IoT"
      }
    ],
    "details": "<p>Texas A&amp;M ESET 349 team project. I contributed to sensing, servo actuation and the dashboard.</p><p>The published archive includes STM32 assembly snapshots, an MKR1000 bridge experiment, two Flask dashboards, demo photos, a hardware schematic and the control flowchart.</p><p>The demonstration worked, but the exact archived dashboard and firmware pairing has not been reverified on hardware.</p><p><a href=\"/projects/smartglow/\">Read the case study</a> · <a href=\"https://github.com/ricMejia1/SmartGlow-w-IoT\">Browse the source</a>.</p>",
    "category": "Embedded systems · IoT",
    "featured": true
  },
  {
    "id": "capacitorcar",
    "title": "Kick-It Car",
    "badges": [
      "development",
      "design",
      "cad",
      "team",
      "analysis/simulation"
    ],
    "summary": "Capacitor-powered vehicle prototype exploring electrical energy recovery, drivetrain dynamics, Simscape modeling and measured capacitor voltage.",
    "img": "./assets/kick-it-car-prototype.webp",
    "imageFit": "cover",
    "customButtons": [
      {
        "label": "GitHub",
        "url": "https://github.com/ricMejia1/Kick-It-Car"
      },
      {
        "label": "Demo video",
        "url": "https://youtu.be/_35I5piISPE?si=t393JVbpvvCSy-3K"
      }
    ],
    "details": "<p>Texas A&amp;M MXET 375 team project exploring how a push could spin a generator, store charge in a capacitor, and return energy to the drivetrain.</p><ul><li>Modeled charging and discharging with Simulink and Simscape.</li><li>Developed CAD part revisions and built a physical prototype.</li><li>Compared modeled voltage behavior with measurements. The prototype did not achieve sustained motor-driven motion in reported tests.</li></ul><p><a href=\"https://github.com/ricMejia1/Kick-It-Car\">Explore models, STEP/STL files and evidence.</a></p>",
    "category": "Electromechanical design · Simulation",
    "featured": true
  },
  {
    "id": "k2639",
    "title": "Liquid Controller Analysis",
    "badges": [
      "embedded",
      "team",
      "analysis/simulation"
    ],
    "summary": "Reverse-engineered a liquid controller to study threshold behavior, response curves, and control decisions from measured system output.",
    "img": "./assets/project-6.png",
    "imageFit": "contain",
    "customButtons": [],
    "details": "<p><strong>Overview:</strong> Studied a liquid controller by capturing response behavior, identifying thresholds, and documenting how the controller reacted to changing input conditions.</p><ul><li>Collected and interpreted response curves from the physical system.</li><li>Mapped observed behavior to control decisions and operating limits.</li><li>Focused on measurement, troubleshooting, and controls interpretation rather than black-box use.</li></ul><p>Public source files are not available; the project image and summary preserve the portfolio evidence.</p>",
    "category": "Controls analysis"
  },
  {
    "id": "OPW",
    "title": "Past Portfolio Website",
    "badges": [
      "development",
      "design",
      "web"
    ],
    "summary": "My earlier personal site static, fast, and minimal.",
    "img": "./assets/project-7.png",
    "imageFit": "contain",
    "links": {
      "code": "https://github.com/ricMejia1/Porfolio_Old",
      "live": "https://ricmejia1.github.io/Porfolio_Old/"
    },
    "customButtons": [
      {
        "label": "Code",
        "url": "https://github.com/ricMejia1/Porfolio_Old"
      },
      {
        "label": "Website",
        "url": "https://ricmejia1.github.io/Porfolio_Old/"
      }
    ],
    "details": "<p><strong>Stack:</strong> HTML, CSS, vanilla JS.</p><ul><li>Simple responsive layout with a static build.</li><li>Deployed on GitHub Pages.</li><li>Served as the foundation for my new portfolio's structure.</li></ul>",
    "category": "Web · Archive"
  },
  {
    "id": "PBE",
    "title": "PBE Website",
    "badges": [
      "development",
      "design",
      "web",
      "team"
    ],
    "summary": "As Webmaster for PBE - Professional Brotherhood of Engineers, I co-developed the organization website.",
    "img": "./assets/project-8.png",
    "imageFit": "contain",
    "links": {
      "code": "https://github.com/DhruvHalderia/PBEWebsite",
      "live": "https://pbetamu.com/"
    },
    "customButtons": [
      {
        "label": "Code",
        "url": "https://github.com/DhruvHalderia/PBEWebsite"
      },
      {
        "label": "Website",
        "url": "https://pbetamu.com/"
      }
    ],
    "details": "<p>As Webmaster for PBE - Professional Brotherhood of Engineers, I co-developed the website and worked on page layout, navigation, and contact information.</p><p><strong>Tools:</strong> HTML, CSS, and JavaScript. Hosted on GitHub Pages with a custom domain.</p>",
    "category": "Web · Team project"
  },
  {
    "id": "SOG",
    "title": "Sack_O_Games",
    "badges": [
      "development",
      "design",
      "web"
    ],
    "summary": "Mini game collection bundled into a clean mix of terminal control and GUI.",
    "img": "./assets/project-9.png",
    "imageFit": "contain",
    "links": {
      "code": "https://github.com/ricMejia1/Sack_O_Games",
      "game": true
    },
    "customButtons": [
      {
        "label": "Code",
        "url": "https://github.com/ricMejia1/Sack_O_Games"
      },
      {
        "label": "Play",
        "action": "game",
        "game": "menu"
      }
    ],
    "details": "<p>I developed a Python game collection with a graphical interface and modular game logic.</p><p>The Play button opens browser demos implemented in HTML, CSS, and JavaScript.</p>",
    "category": "Software · Games"
  },
  {
    "id": "linetracker",
    "title": "Line Tracking Robot",
    "badges": [
      "robotics",
      "embedded",
      "development"
    ],
    "summary": "Sensor-guided FPGA robot using a state machine and separate PWM motor paths, implemented in Intel Quartus.",
    "img": "./assets/project-2.png.JPG",
    "imageFit": "cover",
    "links": {
      "code": "https://github.com/ricMejia1/LineTrackingRobot"
    },
    "customButtons": [
      {
        "label": "Code/Video",
        "url": "https://github.com/ricMejia1/LineTrackingRobot"
      }
    ],
    "details": "<p>Texas A&amp;M digital-design project integrating line sensing, state logic and motor control.</p><ul><li>Preserved the original frequency divider, state and output logic, and separate left and right PWM block diagrams.</li><li>Quartus project configuration and original waveform inputs are available in the repository.</li></ul><p><a href=\"https://github.com/ricMejia1/LineTrackingRobot\">Code and demonstration</a>.</p>",
    "category": "Digital logic · FPGA",
    "featured": true
  },
  {
    "id": "frc4063",
    "title": "Team 4063 FRC Robot",
    "badges": [
      "robotics",
      "embedded",
      "cad",
      "team"
    ],
    "summary": "FRC competition robot work covering drivetrain behavior, wiring, sensor integration, driver practice, and autonomous routines.",
    "img": "./assets/project-1.png.JPG",
    "imageFit": "cover",
    "links": {
      "live": "https://youtu.be/uuoONiXpf4c?si=wNI9PEBVdEZ8wm8m"
    },
    "customButtons": [
      {
        "label": "Video",
        "url": "https://youtu.be/uuoONiXpf4c?si=wNI9PEBVdEZ8wm8m"
      }
    ],
    "details": "<p><strong>Focus:</strong> Drivetrain, controls, wiring, sensor integration, autonomous routines, driver practice, match strategy, and pit operations.</p><ul><li>Helped connect mechanical, electrical, and programming decisions into a working competition robot.</li><li>Worked in a team environment where reliability and fast troubleshooting mattered.</li></ul>",
    "category": "Competition robotics"
  },
  {
    "id": "expandlet",
    "title": "Expandlet",
    "badges": [
      "cad",
      "design",
      "development"
    ],
    "summary": "Concept CAD project for a retractable expandable outlet focused on hinge geometry, packaging, and organized cable access.",
    "img": "./assets/project-3.png.jpg",
    "imageFit": "cover",
    "links": {
      "code": "https://github.com/ricMejia1/expandlet"
    },
    "customButtons": [
      {
        "label": "Video",
        "url": "https://github.com/ricMejia1/expandlet"
      }
    ],
    "details": "<p><strong>Tools:</strong> Onshape CAD.</p><ul><li>Modeled parametric parts and hinge behavior for a retractable outlet concept.</li><li>Focused on packaging, movement clearance, and usability in a wall-mounted form factor.</li></ul>",
    "category": "Product concept"
  }
];
