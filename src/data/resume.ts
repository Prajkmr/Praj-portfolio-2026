export const resumeData = {
  personal: {
    name: "Prajwal Kumar KV",
    title: "Dual Masters Graduate",
    rotatingTitles: [
      "MSc Microelectronics & Microsystems",
      "MBA in Technology Management",
      "Embedded Systems Engineer",
      "UWB Radar & RF Applications Specialist",
      "Machine Learning & Signal Processing",
      "Industrial IoT Specialist"
    ],
    contact: {
      email: "kortagareprajwal@gmail.com",
      phone: "+49 15781933296",
      phoneIndia: "+91 7829747130",
      linkedin: "linkedin.com/in/prajwalkortagare",
      location: "Hamburg, Germany",
      relocation: "Open to relocation"
    },
    summary: "A dedicated and an innovative engineer with a strong foundation in Microelectronics, IoT, and Technology Management. Currently pursuing a dual degree, MSc in Microelectronics & Microsystems at TU Hamburg and an MBA in Technology Management at NIT Hamburg. I am passionate about merging technical expertise with strategic insights to drive impactful solutions.\n\nMy professional journey spans roles as an IoT Specialist, System Engineer, and now a Thesis Student at NXP Semiconductors. These experiences have honed my ability to navigate complex technical challenges, lead teams, and contribute to cutting-edge projects. As a former President of ISATUHH and a DAAD Young Ambassador, I have demonstrated leadership in diverse settings, thriving in environments where continuous learning and collaboration are key.\n\nDriven by a thirst for knowledge and a commitment to innovation, I aim to leave a lasting impact on the global stage. My philosophy: \"Do something new today that you never did before,\" reflects my approach to both work and life.",
    philosophy: "Do something new today that you never did before"
  },
  education: [
    {
      institution: "Northern Institute of Technology Management",
      degree: "MBA in Technology Management",
      dates: "October 2023 - Present",
      score: "1,4 | 4.0 | 95%",
      logo: "/NIT_ohneUnterzeile_Quadrat.png"
    },
    {
      institution: "Technische Universität Hamburg",
      degree: "M.Sc. in Microelectronics & Microsystems",
      dates: "October 2022 - December 2025",
      score: "1,8 | 3.7 | 92%",
      logo: "/tuhh (1).png"
    },
    {
      institution: "Alliance University",
      degree: "B.Tech in Electronics & Communication",
      dates: "June 2016 - June 2020",
      score: "1,8 | 3.7 | 87%",
      logo: "/Alliance_University_Icon.png"
    }
  ],
  experience: [
    {
      company: "NXP Semiconductors",
      location: "Hamburg, Germany",
      logo: "/nxp logo.jpg",
      roles: [
        {
          title: "M.Sc. Thesis",
          dates: "April 2025 - Present",
          description: "Transfer Learning for Breathing Rate Detection: Retraining a Machine Learning Model Trained on Continuous Wave (CW) Radar Data Using Ultra-Wideband (UWB) Radar Data",
          bullets: [
            "Defining clear requirement, setting timelines, and coordinating resources(radar hardware, antennas, sdk, lab, GPU for machine learning).",
            "Designed and implemented a multi sensor data acquisition setup for collecting UWB radar data from 35 subjects.",
            "Experience with programming & debugging the NXP Ranger5 UWB radar.",
            "Implemented radar signal processing (interpolation, sliding window segmentation, circle fitting, etc) on time series CW & UWB radar data (in python).",
            "Model selection, Hyperparameter tuning, ML model training and fine tuning (tensorflow) on a remote GPU.",
            "Built performance evaluation pipelines for different ML models.",
            "Framework for retraining a ConvBiGRU model for transfer learning, achieving a 58% improvement in error rate."
          ]
        },
        {
          title: "MBA Thesis",
          dates: "October 2024 - March 2025",
          description: "The Impact of Export Controls and De-Globalization on Innovation in the Semiconductor Industry",
          bullets: [
            "Conducted stakeholder interviews and qualitative research to gather insights on export control trends, supply chain vulnerabilities, and cross border R&D challenges.",
            "Analyzed risk frameworks and evaluating how deglobalization affects technology roadmaps, talent distribution, and long term innovation strategies.",
            "Delivered data driven recommendations for adapting organizational structures, such as regionalized R&D, supply chain resilience planning, and talent sourcing to maintain competitiveness."
          ]
        },
        {
          title: "Working Student",
          dates: "October 2023 - September 2024",
          description: "Project Management",
          bullets: [
            "Developed and tested prototypes to validate proof of concepts in the domain of IoT & healthcare.",
            "Identified and resolved issues across hardware, sensing, and embedded system applications.",
            "Project coordination for demo planning (design, setup, milestone tracking & delivery) for international trade shows.",
            "Prepared documentation like user guides and technical presentations to assist stakeholder communication, and internal knowledge sharing."
          ]
        }
      ]
    },
    {
      company: "Skyfri Technologies",
      location: "Oslo,Norway (Remote)",
      logo: "/skyfri-logo-name-white-B1g7qFGC.png",
      roles: [
        {
          title: "Industrial IoT Consultant",
          dates: "October 2022 - September 2023",
          description: "Pre-Sales, Support and Applications Team",
          bullets: [
            "Collaborated with cross functional teams (sales, R&D, production, installation)",
            "Aligning with project requirements, field constraints, and customer expectations.",
            "Represented the technical team in pre sales meetings with customers.",
            "system design for creating a dashboard for live insights on IoT data loggers.",
            "Automated a hardware-software testbed for testing workflows & performance of edge devices.",
            "Provided technical training and support on IoT SCADA systems to field engineers."
          ]
        }
      ]
    },
    {
      company: "EnerMAN Technologies",
      location: "Bengaluru, India",
      logo: "/enerman logo.png",
      roles: [
        {
          title: "Senior Systems Engineer",
          dates: "February 2020 - September 2022",
          description: "Systems & Firmware Team",
          bullets: [
            "End to end deployment of edge devices for Solar SCADA monitoring systems.",
            "Developed a pipeline for user acceptance testing to ensure operational expectations.",
            "Troubleshooting and offering L2 support for custom hardware.",
            "Performed RCA on faulty/ failed edge devices with field engineers.",
            "Part of stakeholder facing activities at industry fairs and exhibitions.",
            "Defining work packages for interns based on internal goals."
          ]
        }
      ]
    }
  ],
  awards: [
    {
      title: "2025 DAAD Award",
      issuer: "German Academic Exchange Service",
      date: "2025",
      description: "In recognition of exceptional academic and social commitment",
      logo: "/daad logo.png"
    },
    {
      title: "NXP Industrial Scholarship",
      issuer: "NXP Semiconductors",
      date: "2022",
      description: "Merit based scholarship granting full tuition of €26,750 for MBA studies",
      logo: "/nxp logo.jpg"
    }
  ],
  skills: {
    systems: ["Linux", "Windows", "Jira", "Confluence", "Git", "Docker", "Jupyter", "VS Code", "cadence", "latex","overleaf", "zoho", "Power BI", "Microsoft Office (excel, powerpoint, word)"],
    domain: ["Application Engineering", "Machine Learning", "UWB Radars", "Radar Signal Processing", "Feature Extraction", "Sensor Integration", "Embedded & Industrial IoT Systems", "Technical writing"],
    management: ["Agile", "Scrum", "Stakeholder Management", "User Acceptance Testing", "Market Analysis", "Benchmarking", "Reporting & Documentation"],
    programming: ["Python", "NumPy", "Pandas", "SciPy", "Scikit-learn", "TensorFlow", "C++", "MATLAB", "Bash"]
  },
  languages: ["English (C2)", "German (A2)", "Hindi", "Kannada", "Telugu"],
  extracurricular: [
    {
      role: "Representative of Internationals",
      organization: "TUHH Student Council",
      dates: "April 2025 - Present",
      logo: "/Asta logo.png",
      bullets: [
        "Designed integration programs for students from 25+ countries.",
        "Advocating and introducing policies for student concerns on campus (ex. semester fee loan).",
        "Assisting students facing visa challenges from conflict regions."
      ]
    },
    {
      role: "Young Ambassador",
      organization: "DAAD",
      dates: "April 2024 - March 2025",
      logo: "/daad logo.png",
      bullets: [
        "Represented the German Academic Exchange Service at official events to deliver presentations & webinars on exchange opportunities.",
        "Supporting outreach to boost Germany as a destination for international students."
      ]
    },
    {
      role: "President",
      organization: "TUHH Indian Students Association",
      dates: "April 2023 - March 2024",
      logo: "/isa logo1.png",
      bullets: [
        "Led an organization of over 600 students, enhancing Indo-German cultural exchange through strong leadership.",
        "Organized large scale events and successfully drove sponsorship efforts.",
        "Represented the association in public forums."
      ]
    }
  ],
  posts: [
    {
      title: "Kicker Robot Demo at HSV Stadium",
      date: "March 2026",
      image: "/kicker robot.jpeg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7435009564087009280/?originTrackingId=0OtdpapLJg2hSBC9CJrBMQ%3D%3D",
      summary: "Showcased our lab-developed kicker robot at the HSV Stadium in Hamburg. A fantastic opportunity to demonstrate complex technology to a broader audience through hands-on interaction."
    },
    {
      title: "Erasmus+ Youth Exchange – “Currency of Time”",
      date: "January 2026",
      image: "/erasmus-pic.jpeg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7397401555425189888/?originTrackingId=%2BHWZQB10UZFcxU33yC9rBQ%3D%3D",
      summary: "Served as the German group leader for the Erasmus+ youth exchange program. Explored financial awareness and time management while building intercultural leadership skills with participants across Europe."
    },
    {
      title: "Presenting an Edge AI Satellite Communication Project at TUHH",
      date: "December 2025",
      image: "/edge AI TUHH.jpeg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7389390399066349569/?originTrackingId=L8HGTW%2B3elR8kLp8CRQtmQ%3D%3D",
      summary: "Represented NXP Semiconductors at TUHH's 'Fishing for Experience' event. Presented an exciting project on Generative AI at the edge for emergency satellite communication, engaging with prospective student talents."
    },
    {
      title: "MSc Thesis on Radar-Based Breathing Rate Detection",
      date: "December 2025",
      image: "/MSC theis.jpg",
      url: "https://www.linkedin.com/in/prajwalkortagare/",
      summary: "Completed my MSc thesis at TUHH in collaboration with NXP Semiconductors, focusing on vital sign monitoring via Ultra-Wideband (UWB) radar. Architected a multi-sensor data acquisition system, engineered robust DSP pipelines, and applied transfer learning to deep neural networks, achieving a 58% reduction in breathing rate detection error."
    },
    {
      title: "Welcoming Incoming Master’s Students at TUHH",
      date: "October 2025",
      image: "/Orientation TUHH.jpeg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7385977429305085952/?originTrackingId=I7vso8cNQpNFBkFrINPWPQ%3D%3D",
      summary: "Welcomed incoming Master's students at TUHH as the elected representative of international students (AStA). Shared vital support services and community resources during the ceremonial reception."
    },
    {
      title: "Recipient of the DAAD Prize 2025",
      date: "October 2025",
      image: "/DAAD Award.jpeg",
      url: "https://www.linkedin.com/posts/prajwalkortagare_daadaward2025-activity-7383914179419865088-V6lx?utm_source=share&utm_medium=member_desktop&rcm=ACoAADI4PtMBtFJRjzkmRchppHKjGkccrtxDphU",
      summary: "Awarded the DAAD Prize 2025 for outstanding academic performance and social engagement as an international student at Hamburg University of Technology. The recognition highlighted contributions to student leadership, international collaboration, and academic excellence across dual-degree studies."
    },
    {
      title: "MBA Thesis on Deglobalization and Semiconductor Innovation",
      date: "March 2025",
      image: "/MBA Thesis.png",
      url: "https://www.linkedin.com/posts/prajwalkortagare_mba-thesiscomplete-semiconductors-activity-7308108965500846080-yG-N?utm_source=share&utm_medium=member_desktop&rcm=ACoAADI4PtMBtFJRjzkmRchppHKjGkccrtxDphU",
      summary: "Completed my MBA thesis at NIT on 'The Impact of Export Controls and De-Globalization on Innovation in the Semiconductor Industry.' Analyzed how shifting geopolitical landscapes and regulatory frameworks drive strategic pivots in global supply chain resilience, R&D collaboration, and technological compliance across the semiconductor ecosystem."
    },
    {
      title: "DAAD Young Ambassador Talk in Bangalore",
      date: "March 2024",
      image: "/india info event.jpeg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7265166202308546560/?originTrackingId=6COt4d8phBBFSOTKA0OKqQ%3D%3D",
      summary: "Spoke at the DAAD Info Point in Bangalore as a Young Ambassador. Shared my journey of studying and living in Germany, guiding prospective students on navigating higher education abroad."
    },
    {
      title: "Smart Home Integration Using the Matter Protocol",
      date: "February 2024",
      image: "/gap analysis.jpeg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7259909294718902272/?originTrackingId=%2FUPxGOieMcCgZBW6icHwQQ%3D%3D",
      summary: "Completed a comprehensive gap analysis on integrating personal health devices into smart home networks using the Matter protocol. Explored key improvements in interoperability, security, and UX."
    },
    {
      title: "Guest Speaker at Alliance University Orientation",
      date: "March 2023",
      image: "/guest speaker.jpeg",
      url: "https://www.linkedin.com/posts/prajwalkortagare_alliance-university-guestspeaker-activity-6976066351987613696-f0zW?utm_source=share&utm_medium=member_desktop&rcm=ACoAADI4PtMBtFJRjzkmRchppHKjGkccrtxDphU",
      summary: "Returned to Alliance University as a guest speaker for the orientation program of the 2022–26 engineering cohort. Shared experiences and insights with incoming students, reflecting on the journey from being a student there to speaking at the same event."
    }
  ]
};
