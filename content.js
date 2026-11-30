// Portfolio copy. Edit this file to update text, project details, and media.
// Media paths are relative to index.html. Leave empty to retain a reserved media space.
window.PORTFOLIO = {
  intro: "I work on embedded firmware and study what robots should remember when storage and compute are limited. I build tools to test how different memory choices affect what a robot can infer from past observations.",
  areas: ["Robot memory", "Embodied intelligence", "Embedded systems"],
  researchNote: "I use controlled experiments to study what robots should save, how they should update it, and when those choices change the outcome.",
  portrait: "",
  research: [
    { title: "Update rules under limited memory", status: "Ongoing ablation · Not published", description: "An exploratory comparison of existing state-update, history-retention and compression rules in a simulated three-slot tracking task, across retained-state budgets and event counts.", detail: "Shared supervised visual estimates and a fixed terminal decoder isolate update-rule choices. Visual data are reused; symbolic stress tests are separate. Retained bytes exclude model weights and workspace, and results are not real-robot performance or external peer review." },
    { title: "What object experiences are worth keeping?", status: "Exploratory study", description: "An investigation of object experience under limited memory using EPIC-KITCHENS and HD-EPIC. I examine visibility, reuse, and person-specific experience, including negative results that help identify where a proposed memory representation does not yet add value.", detail: "Focus: evidence-led evaluation, not memory for its own sake." }
  ],
  projects: [
    { title: "DeepDEMs", label: "Joint honors thesis · 2024", description: "Studied terrain estimation and super-resolution from grayscale planetary imagery. Benchmarked existing SRDiNet models using 400 Mars image/elevation pairs, then explored transfer to lunar images.", detail: "The lunar application was exploratory and did not have ground-truth validation. The project developed my approach to model comparison and careful interpretation of results.", tech: "Planetary imagery / Deep learning / Model evaluation", media: "", mediaType: "image", mediaLabel: "Terrain reconstruction figure" },
    { title: "In-home IoT hub", label: "Senior capstone · 2023–2024", description: "Built a voice-enabled smart-home hub that brings device control and external services into a centralized interface. The project connected application logic, APIs, and access control in an integrated system.", tech: "Python / Flask / PostgreSQL / API integration", media: "", mediaType: "video", mediaLabel: "Smart-home demonstration video" },
    { title: "Estate Edge", label: "Hacklytics · 2024", description: "Developed satellite-based analysis of urban development as part of a team hackathon project. The work combined imagery analysis with a web application for exploring results.", detail: "Awarded third place in both the Finance and Intel Developer Cloud challenges.", tech: "Machine learning / Satellite imagery / Web application", media: "", mediaType: "image", mediaLabel: "Project interface or team photo" },
    { title: "Embedded autonomy", label: "Course project", description: "Programmed a small autonomous vehicle in C, using sensor input, PWM motor control, and obstacle avoidance to connect real-time software with physical behavior.", tech: "C / PWM / Sensors / Embedded control", media: "", mediaType: "video", mediaLabel: "Autonomous vehicle demonstration" },
    { title: "SoilMate", label: "HackMerced", description: "Contributed the core algorithm to a team project recognized with the Best AI in Education award.", tech: "Algorithm development / Collaborative prototyping" }
  ],
  experience: [
    {
      category: "industry", years: "2024–Now", date: "August 2024–Present", current: true,
      role: "Firmware Design Engineer", org: "Privoro LLC · Phoenix, AZ",
      bullets: [
        "Develop and verify production firmware for mobile security and secure communications products in C, Zephyr RTOS, and embedded Linux (Yocto), from hardware bring-up through release.",
        "Built a Python hardware-in-the-loop test platform using pytest, Pexpect, and Flask. It schedules tests, manages serial and Ethernet connections, and reconnects automatically when a device drops offline.",
        "Replaced manual serial-console checks with reusable tests for charging, communications, peripherals, and compliance scenarios.",
        "Implemented configuration-driven state machines, Bluetooth Low Energy proximity and telemetry, persistent clock settings, and temperature-based charging protection.",
        "Worked on interprocessor messaging and staged over-the-air firmware updates, including automated verification of transfer integrity.",
        "Developed on-device cryptographic self-tests and validation vectors, and supported security certification testing.",
        "Set up self-hosted GitHub Actions runners and reusable flashing workflows so firmware pull requests can run tests on physical devices.",
        "Built camera-based LED checks with automatic calibration, using brightness thresholds, K-means clustering, and contour detection. Collected separate recordings to evaluate the checks."
      ]
    },
    {
      category: "industry", years: "2023", date: "May–December 2023",
      role: "GNSS Engineer Intern", org: "Hemisphere GNSS · Scottsdale, AZ",
      bullets: [
        "Migrated GNSS receiver firmware from ARM Compiler 5 to ARM Compiler 6 and GCC.",
        "Ported C/C++ and ARM assembly code to keep the firmware compatible with both toolchains.",
        "Added mutex protection around critical sections that shared data across six threads.",
        "Studied GNSS positioning and satellite-based localization while working on production receiver firmware."
      ]
    },
    {
      category: "industry", years: "2023", date: "January–April 2023",
      role: "Full Stack Developer", org: "247ERICPOINTCOM · Remote / Cape Town",
      bullets: [
        "Helped build Mathema Contest, a web-based math quiz platform for high-school students, using PHP, JavaScript, and MySQL.",
        "Implemented timed quizzes and automatic scoring.",
        "Worked on user management, results displays, and progress tracking.",
        "Contributed to the data model for quizzes, results, and a question bank of more than 1,000 math problems.",
        "Collaborated remotely on the front end and database with the development team."
      ]
    },
    {
      category: "campus", years: "2022–2024", date: "June–December 2022; January–May 2024",
      role: "Undergraduate Teaching Assistant", org: "Ira A. Fulton Schools of Engineering · Arizona State University",
      bullets: [
        "Supported courses in programming, computer organization and assembly (CSE 230), and embedded microprocessor systems (CSE 325).",
        "Also supported circuits and Grand Challenges for Engineering coursework.",
        "Helped approximately 150 engineering students per semester with course concepts, debugging, and problem solving."
      ]
    },
    {
      category: "campus", years: "2022–2024", date: "January 2022–May 2024",
      role: "Treasurer · Student leadership", org: "Bridges International · Tempe, AZ",
      bullets: [
        "Managed event finances and prepared funding requests.",
        "Coordinated supplies for club activities."
      ]
    },
    {
      category: "campus", years: "2022–2023", date: "October 2022–May 2023",
      role: "Lead Tutor", org: "University Academic Success Programs · Arizona State University",
      bullets: [
        "Conducted more than 50 review sessions.",
        "Worked with a team of eight tutors to support students working through technical course material."
      ]
    },
    {
      category: "campus", years: "2021–2022", date: "August 2021–October 2022",
      role: "Instructional Aide", org: "College of Liberal Arts and Sciences · Arizona State University",
      bullets: [
        "Provided mathematics guidance to approximately 150 students.",
        "Led a cohort of 30 students through their coursework."
      ]
    },
    {
      category: "campus", years: "2021", date: "August–December 2021",
      role: "Student Leader & Undergraduate Teaching Assistant", org: "Grand Challenges Scholars Program · Arizona State University",
      bullets: [
        "Supported a class of approximately 40 students.",
        "Assisted with outreach, program communications, and events."
      ]
    }
  ],
  education: { institution: "Arizona State University", degree: "BSE, Computer Systems Engineering", date: "May 2024", distinction: "4.00 GPA · Summa cum laude", honors: "Barrett, The Honors College · Grand Challenges Scholar" },
  skills: "C/C++ · Python · Embedded Linux · Zephyr · Machine learning · Experimental evaluation · API integration · Full-stack development",
  hobbies: "Outside of engineering, I enjoy photography, running, and training for HYROX. I have competed in Anaheim Doubles (December 2025), Las Vegas Relay (March 2026), and New York Solo (June 2026); Phoenix is next in February 2027.",
  links: [{ label: "LinkedIn ↗", url: "https://www.linkedin.com/in/anant-rastogi06" }]
};
