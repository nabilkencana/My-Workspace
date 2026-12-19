import { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  "personal": {
    "name": "Nabil Kencana",
    "title": "Fullstack & Mobile Developer",
    "subtitle": "Fullstack Developer • Mobile App Developer | Building Modern Digital Experiences",
    "bio": "A student at SMK Telkom Malang and Founder of Canadev, actively developing expertise in fullstack web and mobile application development. Focused on engineering modern, performant, and user-friendly digital experiences using React, Next.js, NestJS, Flutter, and integrated cloud architectures. A recognized innovator with multiple awards in national technology and software competitions.",
    "avatar": "/about/nabil.webp",
    "location": "Malang, Indonesia",
    "email": "nabilkencana20@gmail.com",
    "phone": "+6285648898807",
    "resumeUrl": "https://drive.google.com/drive/folders/1d6gSlWeniMcIu62SeIt_rOKV4_TGOVVu?usp=sharing",
    "website": "https://www.canadev.my.id",
    "languages": [
      {
        "name": "Indonesian",
        "level": "Native"
      },
      {
        "name": "Javanese",
        "level": "Native"
      },
      {
        "name": "English",
        "level": "Limited Working"
      }
    ],
    "socialLinks": [
      {
        "platform": "GitHub",
        "url": "https://github.com/nabilkencana",
        "icon": "github",
        "username": "nabilkencana"
      },
      {
        "platform": "LinkedIn",
        "url": "https://linkedin.com/in/nabilkencana",
        "icon": "linkedin",
        "username": "nabilkencana"
      },
      {
        "platform": "Instagram",
        "url": "https://instagram.com/nabill.anwr",
        "icon": "instagram",
        "username": "nabill.anwr"
      },
      {
        "platform": "TikTok",
        "url": "https://www.tiktok.com/@nabilkencana20",
        "icon": "tiktok",
        "username": "nabilkencana20"
      },
      {
        "platform": "Twitter",
        "url": "https://x.com/KencanaNabil",
        "icon": "twitter",
        "username": "Nabil Kencana"
      },
      {
        "platform": "Discord",
        "url": "https://discord.com/users/nabill2315",
        "icon": "discord",
        "username": "NABILL"
      },
      {
        "platform": "Spotify",
        "url": "https://open.spotify.com/user/xbo29lki0bzp6sobavqx5zepz",
        "icon": "spotify",
        "username": "Nabil kencana"
      }
    ]
  },
  "projects": [
    {
      "id": "project-laporkita",
      "slug": "laporkita",
      "title": "LaporKita — City Intelligence Platform Kota Malang",
      "description": "City infrastructure reporting and flood-risk app for Kota Malang using AI.",
      "longDescription": "LaporKita (\"From Report to Resolve\") is a city intelligence platform engineered by Tim Saya Akan Lawan (SMK Telkom Malang) for MAGE 12 ITS 2026, targeting 5 pilot districts in Kota Malang (Klojen, Lowokwaru, Blimbing, Sukun, and Kedungkandang). It integrates a 3-Tap Flutter Citizen Vision mobile app, a NestJS + PostGIS backend, an AI microservice (YOLOv11-cls road and facility damage classification at 99.49% test accuracy and 2.1 ms/image, XGBoost Regressor flood risk scoring with R² = 0.9635, and Google Gemini 2.5 Flash policy simulator), and a unified Command Center for DPUPR, Dishub, and DLH with before-and-after repair evidence and 232+ automated tests across Flutter, NestJS, and Playwright E2E.",
      "techStack": [
        "Flutter",
        "NestJS",
        "PostGIS",
        "YOLOv11",
        "XGBoost",
        "Gemini AI",
        "OSRM",
        "Playwright"
      ],
      "tools": [
        "Figma",
        "Git",
        "Vercel"
      ],
      "status": "completed",
      "demoUrl": "https://laporkita-profile.vercel.app/",
      "repoUrl": "https://github.com/elzidanee/laporkita",
      "startDate": "2026-08-22",
      "customTimeline": "Aug 2026 • MAGE 12 ITS",
      "team": "Tim Saya Akan Lawan — SMK Telkom Malang",
      "highlights": [],
      "category": "AI & Computer Vision",
      "features": [
        {
          "title": "3-Tap Citizen Vision & AI",
          "items": [
            "**Rapid Reporting**: Capture road, drainage, or street-light damage in 3 taps with automatic PostGIS GPS locking.",
            "**YOLOv11-cls Classification**: Validates photos across 5 facility classes (99.49% test accuracy, 2.1 ms/image) with anti-duplication protection."
          ]
        },
        {
          "title": "Risk Mapping & Safe Route TTS",
          "items": [
            "**XGBoost Flood Prediction**: Interactive damage and flood-risk map powered by XGBoost Regressor (R² = 0.9635).",
            "**OSRM Navigation & Voice Alerts**: Safe corridor routing with Indonesian Text-to-Speech hazard warnings within a 50m radius."
          ]
        },
        {
          "title": "Command Center & Gemini AI",
          "items": [
            "**OPD Dispatch Dashboard**: Unified workspace for DPUPR, Dishub, and DLH with before-and-after photo repair validation.",
            "**Policy Simulator**: Google Gemini 2.5 Flash simulation to project drainage and infrastructure budget impact."
          ]
        }
      ],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_laporkita.png",
        "/project/laporkita-shot-2.webp",
        "/project/laporkita-shot-3.webp"
      ]
    },
    {
      "id": "project-cslp2",
      "slug": "console-integration-cslp2",
      "title": "Console Integration — Admin & Operations Console",
      "description": "Admin and operations console for StrategArt with RBAC and a Gemini AI Copilot.",
      "longDescription": "Console Integration is the Brompit admin and operational web console built at StrategArt. The monorepo pairs a Go backend (Gin + GORM on dual-schema PostgreSQL core & feature, migrated from legacy Laravel) with a React 19, TypeScript, Vite, and Tailwind CSS v4 frontend covered by Playwright E2E tests. It manages banners & regional banner groups (CSV 08 import), news & categories, notifications & notification groups, vouchers, point tiers (Tingkat Poin), insurance (Asuransi) & report extractors, tutorials, users, roles/RBAC, and a layered AI Copilot powered by an in-memory Runtime Code Catalog, anti-poisoning chatbot_learnings memory, strict JSON-schema tool gating, per-turn RBAC, and anti-hallucination retry with deterministic fallback. Preview temporarily uses the Console Integration logo while cslp2.web.id tunnel is offline.",
      "techStack": [
        "Go",
        "Gin",
        "GORM",
        "PostgreSQL",
        "React",
        "TypeScript",
        "Vite",
        "TailwindCSS",
        "Gemini AI",
        "Playwright"
      ],
      "tools": [
        "Git",
        "GitHub",
        "VS Code",
        "Playwright"
      ],
      "status": "ongoing",
      "demoUrl": "https://cslp2.web.id/",
      "repoUrl": "",
      "startDate": "2026-11-26",
      "customTimeline": "Nov 2026 - Present",
      "team": "StrategArt Engineering Team",
      "role": "Full Stack Engineer",
      "highlights": [],
      "category": "Web Development",
      "features": [
        {
          "title": "Operational Console & RBAC Suite",
          "items": [
            "**Multi-Module Administration**: Manages banners & regional groups (CSV `08` import), news & categories, notifications & groups, vouchers, point tiers (Tingkat Poin), insurance (Asuransi), tutorials, users, and reports.",
            "**Fine-Grained RBAC**: Split module permissions and grouped role-permission matrices across backend API and frontend navigation."
          ]
        },
        {
          "title": "Schema-Driven AI Copilot",
          "items": [
            "**Dual Lightweight Knowledge Sources**: Combines an in-memory Runtime Code Catalog (`validationrules.Rules()`, `ResourceCatalog`, `ToolRegistry`, `gin.Routes()`) with DB-backed `chatbot_learnings` protected by an anti-poisoning guard.",
            "**Generic CRUD Engine**: Registering validation rules and a single `ResourceSpec` enables query, validation, confirmation drafts, and generic UI cards without hardcoded prompts.",
            "**Layered Guardrails**: Enforces strict JSON-schema tool gating, single-turn RBAC, Console-Only intent checks, and post-generation anti-hallucination verification with 1x self-correction retry and deterministic fallback."
          ]
        },
        {
          "title": "Backend Migration & Frontend Architecture",
          "items": [
            "**Laravel to Go Migration**: Re-architected core backend from legacy Laravel into Go (`Gin` + `GORM`) using dual-schema PostgreSQL (`core` & `feature`).",
            "**Modern Frontend & E2E Testing**: Built with React 19, TypeScript, Vite, Tailwind CSS v4, and automated Playwright E2E test suites."
          ]
        }
      ],
      "installation": [],
      "challengesAndSolutions": [
        {
          "problem": "Supporting AI Copilot CRUD actions across growing operational modules without maintaining brittle static prompts.",
          "solution": "Built a Schema-Driven Generic CRUD Engine where registering module rules in `validationrules.Rules()` and one `ResourceSpec` automatically exposes query, validation, draft confirmation, and UI cards."
        },
        {
          "problem": "Preventing AI hallucinations and unauthorized tool execution in an enterprise RBAC console.",
          "solution": "Added strict JSON-schema tool gating, per-turn RBAC checks, Console-Only intent guards, and post-generation anti-hallucination guardrails with 1x self-correction retry and deterministic fallback."
        }
      ],
      "images": [
        "/project/website_cslp2.png"
      ]
    },
    {
      "id": "project-wayang-jawi",
      "slug": "wayang-jawi",
      "title": "Wayang Jawi — Panggung Wayang Kulit Digital Interaktif & AI",
      "description": "Interactive digital Wayang Kulit stage with gamelan audio and AI storytelling.",
      "longDescription": "Wayang Jawi is an immersive cultural preservation web platform engineered to revitalize traditional Indonesian shadow puppetry (Wayang Kulit) through modern web technologies, interactive virtual puppeteering (kelir simulation), and Artificial Intelligence. Built for the Prisma Fest 2026 Web Development Competition hosted by Universitas Islam Sunan Ampel (UINSA), Wayang Jawi features comprehensive puppet character dossiers, classical lakon narratives, interactive gamelan audio-visual synchronization, and an interactive 'Panduan Mendalang' learning module to make Javanese cultural heritage accessible and engaging for the digital generation.",
      "techStack": [
        "NextJS",
        "ReactJS",
        "TypeScript",
        "TailwindCSS",
        "Framer Motion",
        "Web Audio API",
        "ThreeJS"
      ],
      "tools": [
        "Figma",
        "VS Code",
        "Git",
        "Vercel"
      ],
      "status": "ongoing",
      "demoUrl": "https://wayang-jawi.vercel.app",
      "repoUrl": "https://github.com/nabilkencana/Dalang-Style",
      "startDate": "2026-09-29",
      "customTimeline": "Sep 2026 • Prisma Fest",
      "team": "SMK Telkom Malang Team — Prisma Fest 2026",
      "role": "Lead Frontend Developer & UI/UX Designer",
      "highlights": [],
      "category": "Web Development",
      "features": [
        {
          "title": "Interactive Digital Kelir Stage",
          "items": [
            "**Virtual Puppetry Simulator**: Interactive digital screen (kelir) enabling users to manipulate wayang characters in real-time with responsive physics and shadow effects.",
            "**Authentic Gamelan Soundscape**: Dynamic audio playback synchronized with puppet gestures and scene transitions using Web Audio API.",
            "**AI Cultural Storyteller**: Intelligent narrative engine providing interactive interpretations of moral philosophies in classical lakon."
          ]
        },
        {
          "title": "Cultural Repository & Learning Portal",
          "items": [
            "**Ensiklopedi Tokoh Wayang**: Detailed profiles of iconic characters across Mahabharata & Ramayana with high-definition digital illustrations and character traits (watak).",
            "**Kisah Wayang & Lakon Archive**: Structured episodic storytelling covering classical Javanese epics with interactive chapter progression.",
            "**Panduan Mendalang Interactive**: Step-by-step masterclass covering basic dalang techniques, antawecana (character voices), and sulukan chanting."
          ]
        }
      ],
      "installation": [
        {
          "title": "Clone Repository",
          "code": "git clone https://github.com/nabilkencana/Dalang-Style.git\ncd Dalang-Style",
          "type": "code"
        },
        {
          "title": "Install Dependencies",
          "code": "npm install",
          "type": "code"
        },
        {
          "title": "Start Local Development",
          "code": "npm run dev",
          "type": "code"
        }
      ],
      "challengesAndSolutions": [
        {
          "problem": "Recreating the delicate chiaroscuro lighting and fluid movements of traditional wayang kulit shadows on a responsive web canvas.",
          "solution": "Designed dynamic SVG lighting filters with layered canvas rendering and smooth Framer Motion spring physics to simulate realistic shadow play."
        },
        {
          "problem": "Presenting dense cultural folklore and historical philosophy without overwhelming younger users.",
          "solution": "Implemented a modular Bento UI with interactive character cards, bite-sized narrative summaries, and gamified puppetry mechanics to maximize user engagement."
        }
      ],
      "images": [
        "/project/website_wayang_jawi.png",
        "/project/wayang-jawi-shot-2.webp",
        "/project/wayang-jawi-shot-3.webp"
      ]
    },
    {
      "id": "project-xolvon",
      "slug": "course-platform-xolvon",
      "title": "Course Platform PT Xolvon Collective",
      "description": "Course and mentor-collective platform for PT Xolvon Collective.",
      "longDescription": "Course Platform PT Xolvon Collective is a high-performance digital learning and talent ecosystem designed to bridge modern AI engineering practices with business solutions. Featuring an interactive course catalog, 'Solve On' challenge modules, collective mentor networking, and production-ready tech curricula, the platform enables creators and developers to master Human–AI collaboration and build real-world digital products.",
      "techStack": [
        "NextJS",
        "ReactJS",
        "TypeScript",
        "TailwindCSS",
        "Framer Motion",
        "PostgreSQL"
      ],
      "tools": [
        "Figma",
        "VS Code",
        "Git",
        "Vercel"
      ],
      "status": "ongoing",
      "demoUrl": "https://xolvon.com",
      "repoUrl": "https://github.com/nabilkencana/xolvon-course-platform",
      "startDate": "2026-09-06",
      "customTimeline": "Sep 2026",
      "team": "PT Xolvon Collective Team",
      "role": "Fullstack Developer & UI/UX Designer",
      "highlights": [],
      "category": "Web Development",
      "features": [
        {
          "title": "Ecosystem & Learning Engine",
          "items": [
            "**Human–AI Curriculum**: Structured modules engineered to transition traditional coding into AI-collaborative software engineering.",
            "**Solve On Repository**: Practical business conundrum challenges where learners collaborate on real client deliverables.",
            "**Mentor Collective Network**: Direct mentorship matching and portfolio evaluation from verified digital production leads."
          ]
        },
        {
          "title": "Platform Experience & Architecture",
          "items": [
            "**Next.js High Performance**: Optimized Server-Side Rendering (SSR) and Client Components with near-instantaneous page transitions.",
            "**Modern Responsive UI**: Clean aesthetics with fluid typography, dark/light theme harmony, and micro-interactions powered by Framer Motion.",
            "**Seamless Learning Portal**: Structured syllabus preview, interactive video lessons, and real-time learning progress tracking."
          ]
        }
      ],
      "installation": [
        {
          "title": "Clone Repository",
          "code": "git clone https://github.com/nabilkencana/xolvon-course-platform.git\ncd xolvon-course-platform",
          "type": "code"
        },
        {
          "title": "Install Dependencies",
          "code": "npm install",
          "type": "code"
        },
        {
          "title": "Start Local Development",
          "code": "npm run dev",
          "type": "code"
        }
      ],
      "challengesAndSolutions": [
        {
          "problem": "Delivering high-definition course assets and media-heavy portfolio sections without sacrificing mobile page load speed.",
          "solution": "Leveraged Next.js Image optimization, modern WebP encoding, and dynamic component loading to maintain a 95+ Lighthouse performance score."
        },
        {
          "problem": "Unifying educational course pathways with agency client showcase ('Solve On') under a single cohesive brand architecture.",
          "solution": "Crafted an intuitive information hierarchy with clear navigational bifurcations, ensuring smooth transitions between learning modes and portfolio explorations."
        }
      ],
      "images": [
        "/project/website_xolvon.png",
        "/project/course-platform-xolvon-shot-2.webp",
        "/project/course-platform-xolvon-shot-3.webp"
      ]
    },
    {
      "id": "project-1",
      "slug": "website-wayang-interaktif",
      "title": "Website Wayang Interaktif",
      "description": "Interactive Javanese Wayang website built with React and Tailwind CSS.",
      "longDescription": "An interactive Wayang (Javanese shadow puppet) website built with ReactJS and styled using TailwindCSS.",
      "techStack": [
        "ReactJS",
        "TailwindCSS"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://website-iitc.vercel.app",
      "repoUrl": "https://github.com/Nabilkencana22/Website-IITC",
      "startDate": "2025-09-04",
      "customTimeline": "Sep 2025",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_wayang.webp",
        "/project/website-wayang-interaktif-shot-2.webp"
      ]
    },
    {
      "id": "project-2",
      "slug": "aplikasi-oksigen24",
      "title": "Aplikasi Oksigen 24",
      "description": "Mobile POS and medical oxygen cylinder app built with Flutter and NestJS.",
      "longDescription": "A cross-platform POS and medical oxygen cylinder management application built with Flutter on the frontend and NestJS with Supabase on the backend.",
      "techStack": [
        "Flutter",
        "NestJS",
        "Supabase"
      ],
      "tools": [],
      "status": "ongoing",
      "demoUrl": "https://oksigen24medis.com",
      "repoUrl": "https://github.com/nabilkencana/Oksigen24Medis-Mobile",
      "startDate": "2026-07-09",
      "customTimeline": "Jul 2026",
      "highlights": [],
      "category": "Mobile Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/aplikasi_oksigen24.png"
      ]
    },
    {
      "id": "project-3",
      "slug": "website-oksigen24",
      "title": "Website Oksigen Medis 24 JAM",
      "description": "Company profile website for Oksigen Medis 24 JAM with WhatsApp booking.",
      "longDescription": "A responsive company profile website for Oksigen Medis 24 JAM built with Next.js, React, and Tailwind CSS, featuring WhatsApp conversion flow and 99+ Lighthouse performance.",
      "techStack": [
        "NextJS",
        "ReactJS",
        "TailwindCSS",
        "TypeScript"
      ],
      "tools": [],
      "status": "ongoing",
      "demoUrl": "https://oksigen24medis.com",
      "repoUrl": "https://github.com/nabilkencana/Oksigen24Medis-Backend",
      "startDate": "2026-07-08",
      "customTimeline": "Jul 2026",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_oksigen24.png",
        "/project/website-oksigen24-shot-2.webp",
        "/project/website-oksigen24-shot-3.webp"
      ]
    },
    {
      "id": "project-shine2026",
      "slug": "website-shine2026",
      "title": "Website Undangan Wisuda — SHINE 2026",
      "description": "Digital graduation invitation for SMK Telkom Malang Class 32 with QR tickets.",
      "longDescription": "A premium digital graduation invitation website for SMK Telkom Malang Class 32 with personalized guest links, RSVP, rundown, gallery, music, and printable QR tickets.",
      "techStack": [
        "NextJS",
        "ReactJS",
        "TailwindCSS",
        "TypeScript",
        "Framer Motion"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://movite.smktelkom-mlg.sch.id/undangan-wisuda-32",
      "repoUrl": "https://github.com/nabilkencana/undanganwisuda32",
      "startDate": "2026-06-06",
      "customTimeline": "Jun 2026",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_shine2026.png",
        "/project/website-shine2026-shot-2.webp"
      ]
    },
    {
      "id": "project-movite",
      "slug": "website-movite",
      "title": "Movite — Digital Invitation Platform",
      "description": "Digital invitation manager with RSVP, WhatsApp blast, and QR check-in.",
      "longDescription": "A digital invitation management platform for event organizers with role-based dashboards, guest management, RSVP, WhatsApp blast setup, and QR code check-in.",
      "techStack": [
        "NextJS",
        "ReactJS",
        "TypeScript",
        "Zustand",
        "TailwindCSS"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://movite.smktelkom-mlg.sch.id/",
      "repoUrl": "https://github.com/nabilkencana/dev-frontend-undangan",
      "startDate": "2026-05-31",
      "customTimeline": "May 2026",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_movite.png",
        "/project/website-movite-shot-2.webp"
      ]
    },
    {
      "id": "project-moklive",
      "slug": "website-moklive",
      "title": "MokLive — Student Product & Live Platform",
      "description": "Student product catalog and live-showcase platform on Supabase.",
      "longDescription": "A web platform for managing student products and live streaming showcase sessions with Supabase Auth, PostgreSQL, and role-based student and admin dashboards.",
      "techStack": [
        "NextJS",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "TailwindCSS"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://moklive.vercel.app/",
      "repoUrl": "https://github.com/nabilkencana/moklive",
      "startDate": "2026-06-15",
      "customTimeline": "Jun 2026",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_moklive.png",
        "/project/website-moklive-shot-2.webp",
        "/project/website-moklive-shot-3.webp"
      ]
    },
    {
      "id": "project-jagoer",
      "slug": "website-jagoer",
      "title": "Jagoer Rooster Farm Website",
      "description": "Profile and rooster-breed showcase website for Jagoer Rooster Farm.",
      "longDescription": "A modern showcase website for Jagoer Rooster Farm showcasing rooster breeds, farm profile, and responsive inquiry layouts across devices.",
      "techStack": [
        "NextJS",
        "ReactJS",
        "TailwindCSS",
        "TypeScript"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://jagoer-rooster-farm.vercel.app/",
      "repoUrl": "https://github.com/nabilkencana/Jagoer-Rooster-Farm",
      "startDate": "2026-06-06",
      "customTimeline": "Jun 2026",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_jagoer.png",
        "/project/website-jagoer-shot-2.webp",
        "/project/website-jagoer-shot-3.webp"
      ]
    },
    {
      "id": "project-4",
      "slug": "website-tokobangunan",
      "title": "Website TokoBangunan",
      "description": "Building-supply store website built with React and Laravel.",
      "longDescription": "A building-supply store website built with ReactJS and TailwindCSS on top of a Laravel backend.",
      "techStack": [
        "ReactJS",
        "TailwindCSS",
        "Laravel"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://tokobangunan.vercel.app",
      "repoUrl": "https://github.com/nabilkencana",
      "startDate": "",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_tokobangunan.webp"
      ]
    },
    {
      "id": "project-5",
      "slug": "portofolio-guru-pendidik",
      "title": "Portofolio Guru Pendidik",
      "description": "Teacher portfolio platform built with Next.js and PostgreSQL.",
      "longDescription": "A teacher portfolio platform built with Next.js and TailwindCSS, backed by a PostgreSQL database.",
      "techStack": [
        "NextJS",
        "TailwindCSS",
        "PostgreSQL"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://portfolio-guru.vercel.app",
      "repoUrl": "https://github.com/nabilkencana",
      "startDate": "",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_portofolio2.webp",
        "/project/portofolio-guru-pendidik-shot-2.webp"
      ]
    },
    {
      "id": "project-6",
      "slug": "mendeteksi-masker",
      "title": "Mendeteksi Masker",
      "description": "Face-mask detection app using Python, HTML, and JavaScript.",
      "longDescription": "A face-mask detection application combining HTML, JavaScript, and Python for computer vision detection.",
      "techStack": [
        "HTML",
        "Python",
        "JavaScript"
      ],
      "tools": [],
      "status": "completed",
      "repoUrl": "https://github.com/nabilkencana/facemask-detection",
      "startDate": "",
      "highlights": [],
      "category": "AI & Computer Vision",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/facemask_detection.webp"
      ]
    },
    {
      "id": "project-7",
      "slug": "landing-page-ecoguard-ai",
      "title": "Landing Page EcoGuard AI",
      "description": "Landing page for EcoGuard AI built with React and Tailwind CSS.",
      "longDescription": "A landing page for EcoGuard AI built with ReactJS and TailwindCSS.",
      "techStack": [
        "ReactJS",
        "TailwindCSS"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://ecoguard.canadev.my.id/",
      "repoUrl": "https://github.com/nabilkencana/EcoGuard-AI",
      "startDate": "2026-01-20",
      "customTimeline": "Jan 2026",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_EcoGuardAI.webp"
      ]
    },
    {
      "id": "project-8",
      "slug": "aplikasi-ecoguard-ai",
      "title": "Aplikasi EcoGuard AI",
      "description": "Mobile app for EcoGuard AI with Flutter and local SQLite storage.",
      "longDescription": "A mobile application for EcoGuard AI built with Flutter and local SQLite storage.",
      "techStack": [
        "Flutter",
        "SQLite"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://ecoguard.canadev.my.id/",
      "repoUrl": "https://github.com/nabilkencana/Aplication-EcoGuardAI",
      "startDate": "2026-01-20",
      "customTimeline": "Jan 2026",
      "highlights": [],
      "category": "Mobile Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/aplikasi_ecoguard.webp"
      ]
    },
    {
      "id": "project-9",
      "slug": "website-career",
      "title": "Website Career",
      "description": "Career website built with Next.js and Firebase.",
      "longDescription": "A career website built with Next.js and Firebase.",
      "techStack": [
        "NextJS",
        "Firebase"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://career-website.vercel.app",
      "repoUrl": "https://github.com/nabilkencana",
      "startDate": "",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_career.webp"
      ]
    },
    {
      "id": "project-10",
      "slug": "website-ujs",
      "title": "UJS Travel",
      "description": "Website for UJS Travel Malang Juanda built with HTML, CSS, and JS.",
      "longDescription": "A travel company website for UJS Travel Malang Juanda built with HTML, CSS, and JavaScript.",
      "techStack": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://www.ujstravelmalangjuanda.com/",
      "repoUrl": "https://github.com/Nabilkencana22/ujs-travel",
      "startDate": "2026-01-28",
      "customTimeline": "Jan 2026",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_ujs.webp",
        "/project/website-ujs-shot-2.webp",
        "/project/website-ujs-shot-3.webp"
      ]
    },
    {
      "id": "project-11",
      "slug": "website-mokleters",
      "title": "Website Mokleters",
      "description": "Interactive school community site with Web Audio API support.",
      "longDescription": "An interactive school community website built with ReactJS, TypeScript, and Vite, featuring audio experiences via the Web Audio API.",
      "techStack": [
        "ReactJS",
        "TypeScript",
        "Vite",
        "Web Audio API"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://mokleters.com",
      "repoUrl": "https://github.com/nabilkencana/mokleters",
      "startDate": "2026-07-18",
      "customTimeline": "Jul 2026",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_mokleters.webp",
        "/project/website-mokleters-shot-2.webp",
        "/project/website-mokleters-shot-3.webp"
      ]
    },
    {
      "id": "project-12",
      "slug": "platform-suaramoklet",
      "title": "Platform SuaraMoklet",
      "description": "Student aspiration platform built with Next.js, NestJS, and Prisma.",
      "longDescription": "An aspiration platform built with Next.js and Tailwind CSS on the frontend and NestJS with Prisma and MariaDB on the backend.",
      "techStack": [
        "NextJS",
        "NestJS",
        "Prisma",
        "TailwindCSS"
      ],
      "tools": [],
      "status": "completed",
      "demoUrl": "https://petisi.smktelkom-mlg.sch.id",
      "repoUrl": "https://github.com/nabilkencana/SuaraMoklet-Frontend",
      "startDate": "2026-06-24",
      "customTimeline": "Jun 2026",
      "highlights": [],
      "category": "Web Development",
      "features": [],
      "installation": [],
      "challengesAndSolutions": [],
      "images": [
        "/project/website_suaramoklet.webp",
        "/project/platform-suaramoklet-shot-2.webp",
        "/project/platform-suaramoklet-shot-3.webp"
      ]
    }
  ],
  "experiences": [
    {
      "id": "prof-6",
      "company": "StrategArt",
      "position": "Full Stack Engineer",
      "description": "Built the Console Integration admin web console using Go (Gin, GORM), PostgreSQL, React 19, TypeScript, and Playwright E2E tests, plus a schema-driven Gemini AI Copilot.",
      "responsibilities": [
        "Mengembangkan dan memigrasikan backend operasional dari Laravel ke Go (Gin + GORM) dengan arsitektur PostgreSQL dual-schema (core & feature).",
        "Membangun antarmuka admin React 19 + TypeScript + Vite + Tailwind CSS v4 beserta pengujian Playwright E2E untuk modul banner & region CSV, berita, notifikasi, voucher, tingkat poin, asuransi, tutorial, pengguna, laporan, dan matriks role/RBAC.",
        "Merancang arsitektur AI Copilot dengan Schema-Driven Generic CRUD Engine, Runtime Code Catalog in-memory, memori chatbot_learnings berproteksi anti-poisoning, strict JSON-schema tool gate, RBAC per turn, dan guardrail anti-halusinasi."
      ],
      "skills": [
        "Go",
        "Gin",
        "GORM",
        "PostgreSQL",
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "RBAC",
        "Gemini AI",
        "Playwright"
      ],
      "startDate": "2026-11-01",
      "isOngoing": true,
      "location": "Kota Malang, Jawa Timur, Indonesia",
      "type": "full-time",
      "logo": "/assets/logo-strategart.png",
      "externalLink": "https://cslp2.web.id/"
    },
    {
      "id": "prof-7",
      "company": "Xolvon Collective",
      "position": "Project Manager",
      "description": "Led Agile/Scrum sprint delivery for Xolvon.com across its LMS catalog, student dashboard, marketplace, and admin suite, earning a Certificate of Contribution.",
      "responsibilities": [
        "Mengelola product roadmap, sprint backlog, dan release milestone menggunakan metodologi Agile/Scrum.",
        "Memfasilitasi kolaborasi lintas fungsi antara UI/UX designer, full-stack engineer, dan QA sepanjang siklus SDLC.",
        "Mengawal delivery katalog kursus dengan alur checkout & verifikasi transaksi, student dashboard (learning streak, progress, tugas, sertifikat), admin suite, serta showcase mentor-collective & marketplace digital.",
        "Menjaga standar delivery deployment edge (Next.js & Cloudflare Workers) sehingga milestone staging dan produksi tercapai tepat waktu."
      ],
      "skills": [
        "Agile/Scrum",
        "Product Roadmapping",
        "Cross-Functional Leadership",
        "SDLC",
        "JIRA",
        "Figma",
        "Git",
        "Next.js"
      ],
      "startDate": "2026-08-01",
      "endDate": "2026-12-31",
      "isOngoing": false,
      "location": "Kota Tangerang, Banten, Indonesia",
      "type": "part-time",
      "logo": "/assets/logo-xolvon.png",
      "externalLink": "https://xolvon.com"
    },
    {
      "id": "prof-1",
      "company": "Oksigen Medis 24 JAM",
      "position": "Frontend Developer (Freelance)",
      "description": "Built a responsive Next.js, React, and TypeScript company profile website with 99+ Lighthouse performance, Technical SEO, and WhatsApp order integration.",
      "responsibilities": [
        "Developed the website using Next.js, React, TypeScript, and Tailwind CSS with reusable responsive components.",
        "Optimized performance to a Lighthouse score of 99+ and implemented Technical SEO (metadata, sitemap.xml, robots.txt, Open Graph, Schema.org, Google Search Console).",
        "Integrated a WhatsApp contact flow to improve customer conversion and configured deployment with domain integration."
      ],
      "skills": [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Technical SEO"
      ],
      "startDate": "2026-06-01",
      "isOngoing": true,
      "location": "Tulungagung, Jawa Timur, Indonesia",
      "type": "freelance",
      "logo": "/assets/logo-oksigen24.png",
      "externalLink": "https://oksigen24medis.com"
    },
    {
      "id": "prof-2",
      "company": "Oksigen Medis 24 JAM",
      "position": "Back End Developer (Freelance)",
      "description": "Developed NestJS and TypeScript REST APIs with JWT/RBAC, Swagger docs, and a PostgreSQL (Supabase) plus Prisma backend powered by a Stock Movement Engine.",
      "responsibilities": [
        "Developed RESTful APIs using NestJS and TypeScript with JWT Authentication and Role-Based Access Control (RBAC).",
        "Designed the relational database with PostgreSQL (Supabase) and Prisma ORM covering customers, vendors, products, oxygen cylinders, rentals, sales, and purchases.",
        "Built a centralized Stock Movement Engine ensuring inventory consistency, plus Swagger API documentation."
      ],
      "skills": [
        "NestJS",
        "TypeScript",
        "PostgreSQL",
        "Supabase",
        "Prisma",
        "Swagger"
      ],
      "startDate": "2026-05-01",
      "isOngoing": true,
      "location": "Tulungagung, Jawa Timur, Indonesia",
      "type": "freelance",
      "logo": "/assets/logo-oksigen24.png"
    },
    {
      "id": "lead-1",
      "company": "SMK Telkom Malang",
      "position": "Website Developer — SHINE 2026",
      "description": "Developed SHINE 2026, a premium digital graduation invitation website for SMK Telkom Malang Class 32 with personalized guest links, RSVP, rundown, gallery, maps, messages, music, and printable QR tickets.",
      "responsibilities": [
        "Built the interactive web experience with Next.js App Router, HTML5 Canvas, and REST API integration.",
        "Implemented dynamic routing, guest access control, and a responsive animated UI."
      ],
      "skills": [
        "Next.js App Router",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "REST API"
      ],
      "startDate": "2026-04-01",
      "endDate": "2026-06-30",
      "isOngoing": false,
      "location": "Kota Malang, Jawa Timur, Indonesia",
      "type": "self-employed",
      "logo": "/project/website_shine2026.png",
      "externalLink": "https://movite.smktelkom-mlg.sch.id/undangan-wisuda-32"
    },
    {
      "id": "prof-3",
      "company": "Oksigen Medis 24 JAM",
      "position": "Mobile Application Developer (Freelance)",
      "description": "Built a Flutter POS and oxygen cylinder management app featuring JWT/RBAC, WebSocket live sync, QR/Barcode scanning, Bluetooth ESC/POS printing, and PDF invoices.",
      "responsibilities": [
        "Built secure authentication with JWT auto-refresh token and Role-Based Access Control (RBAC).",
        "Implemented REST API integration and WebSocket for real-time inventory synchronization.",
        "Developed QR/Barcode scanning, Bluetooth thermal printing (ESC/POS), and PDF invoice generation with Feature-First Architecture."
      ],
      "skills": [
        "Flutter",
        "Dart",
        "Provider",
        "WebSocket",
        "REST API"
      ],
      "startDate": "2026-03-01",
      "isOngoing": true,
      "location": "Tulungagung, Jawa Timur, Indonesia",
      "type": "freelance",
      "logo": "/assets/logo-oksigen24.png"
    },
    {
      "id": "cert-6",
      "company": "HMPSIF UIN Sunan Ampel Surabaya",
      "position": "Juara 1 Web Development Nasional — PRISMAFEST 2026",
      "description": "Meraih Juara 1 pada Kompetisi WEB Development PRISMAFEST 2026 dengan tema \"Illuminating Ideas: Business Innovations to Inspire Society\" yang diselenggarakan di UIN Sunan Ampel Surabaya dengan nomor sertifikat 307/2015-1C/HMPSIF/H6/XI/2026.",
      "responsibilities": [
        "Merancang dan membangun inovasi aplikasi web interaktif berbasis budaya dan teknologi modern untuk kompetisi nasional.",
        "Mempresentasikan produk, dampak inovasi bisnis, dan arsitektur teknis di hadapan dewan juri UIN Sunan Ampel Surabaya.",
        "Meraih peringkat Juara 1 kategori Web Development PRISMAFEST 2026."
      ],
      "skills": [
        "Web Development",
        "Next.js",
        "React",
        "TypeScript",
        "UI/UX Design",
        "Business Innovation"
      ],
      "startDate": "2026-11-07",
      "endDate": "2026-11-07",
      "isOngoing": false,
      "location": "Surabaya, Jawa Timur, Indonesia",
      "type": "self-employed",
      "logo": "/certificate/sertif_prismafest_2026_juara1.webp",
      "externalLink": "https://wayang-jawi.vercel.app"
    },
    {
      "id": "cert-7",
      "company": "HIMATEKKOM ITS",
      "position": "Finalis Application Development Competition — MAGE 12",
      "description": "Terpilih sebagai Finalis dalam Application Development Competition pada MAGE 12 (Multimedia and Game Event) yang diselenggarakan oleh HIMATEKKOM & Departemen Teknik Komputer FTEIC-ITS bertema \"Long Life Legacy: Empowering Smart Cities for a Sustainable Urban Future\" (25 Mei – 15 November 2026).",
      "responsibilities": [
        "Mengembangkan solusi aplikasi inovatif bertema Smart Cities dan keberlanjutan perkotaan.",
        "Berpartisipasi sebagai Finalis tingkat nasional dalam rangkaian evaluasi teknis dan presentasi MAGE 12 ITS."
      ],
      "skills": [
        "Application Development",
        "Smart Cities",
        "Product Development",
        "System Architecture",
        "Problem Solving"
      ],
      "startDate": "2026-05-25",
      "endDate": "2026-11-15",
      "isOngoing": false,
      "location": "Surabaya, Jawa Timur, Indonesia",
      "type": "self-employed",
      "logo": "/certificate/sertif_mage12_finalis.webp",
      "externalLink": "https://laporkita-profile.vercel.app/"
    },
    {
      "id": "cert-5",
      "company": "Certiport (Pearson VUE)",
      "position": "Information Technology Specialist: JavaScript Certification",
      "description": "Meraih sertifikasi internasional Information Technology Specialist (ITS) bidang JavaScript dari Certiport (A Pearson VUE Business) & CertNexus dengan credential ID aBTD-s4qR. Memvalidasi kompetensi profesional dalam pemrograman JavaScript, Document Object Model (DOM), asynchronous programming, data structure, dan standar rekayasa web modern.",
      "responsibilities": [
        "Menguasai arsitektur sintaksis JavaScript modern, tipe data, operator logika, fungsi, dan kendali alur.",
        "Mengimplementasikan manipulasi Document Object Model (DOM) dan interaktivitas event secara efisien.",
        "Merancang alur asinkron menggunakan Promises, Async/Await, dan integrasi API eksternal.",
        "Menerapkan praktik terbaik pengujian, debugging, serta pencegahan kerentanan keamanan web."
      ],
      "skills": [
        "JavaScript",
        "DOM Manipulation",
        "Async/Await",
        "Data Structures",
        "Web APIs",
        "Frontend Development"
      ],
      "startDate": "2026-10-23",
      "endDate": "2031-10-23",
      "isOngoing": false,
      "location": "Certiport / Pearson VUE",
      "type": "self-employed",
      "logo": "/certificate/sertif_its_javascript.webp",
      "externalLink": "https://verify.certiport.com"
    },
    {
      "id": "cert-1",
      "company": "SMK Telkom Malang",
      "position": "Sertifikasi Kompetensi Keahlian Full Stack (Predikat Sangat Kompeten)",
      "description": "Meraih Sertifikasi Uji Unit Kompetensi (UUK) Rekayasa Perangkat Lunak dengan predikat Sangat Kompeten melalui rancang bangun arsitektur aplikasi enterprise Next.js dan NestJS.",
      "responsibilities": [
        "Mengembangkan arsitektur aplikasi web fullstack modular terstandar industri dengan Next.js App Router dan backend NestJS.",
        "Menerapkan keamanan database PostgreSQL, schema validation Zod, autentikasi JWT, dan dokumentasi REST API Swagger.",
        "Diuji dan dinilai secara komprehensif oleh tim asesor kompetensi kejuruan dengan hasil Sangat Kompeten."
      ],
      "skills": [
        "Next.js",
        "NestJS",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "REST API"
      ],
      "startDate": "2026-02-15",
      "endDate": "2026-02-28",
      "isOngoing": false,
      "location": "Kota Malang, Jawa Timur, Indonesia",
      "type": "apprenticeship",
      "logo": "/certificate/sertif_uuk_fullstack.webp"
    },
    {
      "id": "cert-2",
      "company": "INOTEK UNISKA Nasional",
      "position": "Juara 2 Nasional Inovasi Teknologi (Website & Mobile Android)",
      "description": "Meraih Juara 2 Tingkat Nasional dalam ajang Inovasi Teknologi (INOTEK) UNISKA 2025 bidang Website / Mobile Apps / Android, serta dianugerahi Golden Ticket. Menampilkan prototipe aplikasi solutif berdampak nyata dengan arsitektur modern.",
      "responsibilities": [
        "Merancang dan membangun arsitektur aplikasi solutif berbasis web dan mobile terintegrasi dengan performa tinggi.",
        "Mempresentasikan demo produk, business model, dan inovasi arsitektur perangkat lunak di hadapan dewan juri nasional.",
        "Dianugerahi Golden Ticket dan trofi Juara 2 Nasional Inovasi Teknologi."
      ],
      "skills": [
        "Mobile Development",
        "Web Development",
        "System Architecture",
        "UI/UX Design",
        "Pitching",
        "Problem Solving"
      ],
      "startDate": "2025-10-15",
      "endDate": "2025-10-16",
      "isOngoing": false,
      "location": "Kediri, Jawa Timur, Indonesia",
      "type": "self-employed",
      "logo": "/certificate/juara2_inotek.webp",
      "externalLink": "https://uniska-kediri.ac.id"
    },
    {
      "id": "cert-3",
      "company": "UNISKA (Universitas Islam Kadiri)",
      "position": "Peraih Golden Ticket — Inovasi Teknologi & Ide Bisnis",
      "description": "Penganugerahan apresiasi bergengsi Golden Ticket dari Kejuaraan Lomba INOTEK UNISKA 2025 atas keunggulan inovasi ide bisnis dan eksekusi solusi digital.",
      "responsibilities": [
        "Dianugerahi Golden Ticket kejuaraan atas gagasan inovasi teknologi dan model implementasi produk.",
        "Diakui atas kapabilitas teknis dan eksekusi solusi perangkat lunak kreatif tingkat nasional."
      ],
      "skills": [
        "Innovation",
        "Ide Bisnis",
        "Product Strategy",
        "Software Prototyping"
      ],
      "startDate": "2025-10-16",
      "endDate": "2025-10-16",
      "isOngoing": false,
      "location": "Kediri, Jawa Timur, Indonesia",
      "type": "self-employed",
      "logo": "/certificate/golden_ticket.webp",
      "externalLink": "https://uniska-kediri.ac.id"
    },
    {
      "id": "lead-4",
      "company": "Canadev",
      "position": "Founder & Lead Software Engineer",
      "description": "Mendirikan studio software Canadev yang berfokus pada rekayasa solusi web dan mobile modern, performant, dan custom untuk berbagai kebutuhan bisnis dan institusi.",
      "responsibilities": [
        "Memimpin perancangan arsitektur teknologi software untuk klien web dan mobile (Next.js, NestJS, Flutter).",
        "Mengembangkan solusi digital custom mulai dari company profile, web portal, hingga sistem inventaris dan POS.",
        "Menjaga standar kualitas kode, performa Core Web Vitals 95+, dan arsitektur modular yang mudah di-maintain."
      ],
      "skills": [
        "Next.js",
        "NestJS",
        "Flutter",
        "TypeScript",
        "Supabase",
        "Leadership"
      ],
      "startDate": "2025-07-01",
      "isOngoing": true,
      "location": "Kota Malang, Jawa Timur, Indonesia",
      "type": "self-employed",
      "logo": "/logo.png",
      "externalLink": "https://www.canadev.my.id"
    },
    {
      "id": "lead-2",
      "company": "SMK Telkom Malang",
      "position": "Frontend Developer — Movite",
      "description": "Developed the frontend of Movite, a digital invitation management platform for event organizers with role-based dashboards for Super Admin, Event Owner, and Event Admin.",
      "responsibilities": [
        "Built guest management, event rundown, WhatsApp Blast setup, QR Code check-in, snack claim, and reports features.",
        "Implemented authentication flow, role-based access control, and real-time REST API integration."
      ],
      "skills": [
        "Next.js",
        "React",
        "TypeScript",
        "Zustand",
        "Zod",
        "React Hook Form",
        "Recharts"
      ],
      "startDate": "2025-08-01",
      "endDate": "2025-11-30",
      "isOngoing": false,
      "location": "Kota Malang, Jawa Timur, Indonesia",
      "type": "self-employed",
      "logo": "/project/website_movite.png",
      "externalLink": "https://movite.smktelkom-mlg.sch.id/"
    },
    {
      "id": "lead-3",
      "company": "SMK Telkom Malang",
      "position": "Web Developer — MokLive",
      "description": "Developed MokLive, a web platform for managing student products and live sessions with public catalog pages and role-based dashboards for students and admins.",
      "responsibilities": [
        "Built product catalogs, product details, and live schedule pages plus student/admin dashboards.",
        "Implemented Supabase Authentication, file upload handling, and middleware-based route protection."
      ],
      "skills": [
        "Next.js App Router",
        "TypeScript",
        "Supabase Auth",
        "PostgreSQL",
        "Supabase Storage"
      ],
      "startDate": "2025-05-01",
      "endDate": "2025-07-31",
      "isOngoing": false,
      "location": "Kota Malang, Jawa Timur, Indonesia",
      "type": "self-employed",
      "logo": "/project/website_moklive.png",
      "externalLink": "https://moklive.vercel.app/"
    },
    {
      "id": "prof-4",
      "company": "Jagoer Rooster Farm",
      "position": "Full Stack Developer (Freelance)",
      "description": "Built a responsive website for Jagoer Rooster Farm presenting the farm profile, rooster breeds, and product details aligned with the farm brand.",
      "responsibilities": [
        "Designed and developed the website interface with responsive layouts across devices.",
        "Structured content and built a modern visual identity matching the farm brand."
      ],
      "skills": [
        "Next.js",
        "React",
        "Tailwind CSS",
        "UI/UX Design"
      ],
      "startDate": "2025-03-01",
      "endDate": "2025-05-15",
      "isOngoing": false,
      "location": "Jawa Timur, Indonesia",
      "type": "freelance",
      "logo": "/assets/logo-jagoer.png",
      "externalLink": "https://jagoer-rooster-farm.vercel.app/"
    },
    {
      "id": "cert-4",
      "company": "IITC Purwokerto",
      "position": "Juara 3 Web Development Nasional — Website Wayang Interaktif",
      "description": "Meraih Juara 3 Web Development Tingkat Nasional di ajang IITC Purwokerto dengan karya Website Wayang Interaktif. Memadukan pelestarian budaya tradisional Wayang Jawa dengan rekayasa antarmuka web interaktif modern ReactJS dan TailwindCSS.",
      "responsibilities": [
        "Merancang dan membangun web interaktif visualisasi ensiklopedia Wayang berbasis ReactJS dan TailwindCSS.",
        "Mengimplementasikan interaktivitas dinamis, filter kategori karakter, dan performa pemuatan yang cepat.",
        "Mempresentasikan demo live karya web dan menjawab uji pertanyaan dewan juri kompetisi nasional.",
        "Meraih gelar Juara 3 Nasional kategori Web Development."
      ],
      "skills": [
        "ReactJS",
        "TailwindCSS",
        "JavaScript",
        "Interactive Web",
        "Cultural Preservation",
        "Performance"
      ],
      "startDate": "2024-10-10",
      "endDate": "2024-10-12",
      "isOngoing": false,
      "location": "Purwokerto, Jawa Tengah, Indonesia",
      "type": "self-employed",
      "logo": "/certificate/juara3_webdev.webp",
      "externalLink": "https://website-iitc.vercel.app"
    },
    {
      "id": "prof-5",
      "company": "UJS Travel Malang",
      "position": "Website Developer (Freelance)",
      "description": "Built and maintained the UJS Travel Malang website showcasing fleet options, tour packages, and direct booking inquiries on mobile and desktop.",
      "responsibilities": [
        "Built and maintained the public travel website with fast loading speed and mobile responsiveness.",
        "Structured catalog layout for travel destinations and vehicle rental services."
      ],
      "skills": [
        "HTML",
        "CSS",
        "JavaScript",
        "Responsive Web Design"
      ],
      "startDate": "2024-09-01",
      "endDate": "2024-11-15",
      "isOngoing": false,
      "location": "Klojen, Kota Malang, Jawa Timur, Indonesia",
      "type": "freelance",
      "logo": "/assets/logo-ujs.png",
      "externalLink": "https://www.ujstravelmalangjuanda.com/"
    },
    {
      "id": "vol-1",
      "company": "Komunitas SMK Telkom Malang",
      "position": "Frontend Contributor — Platform Aspirasi SuaraMoklet",
      "description": "Berkontribusi membangun platform aspirasi digital siswa SuaraMoklet dan inisiatif web komunitas SMK Telkom Malang, memfasilitasi suara dan keterlibatan aktif antarsiswa.",
      "responsibilities": [
        "Membangun antarmuka pengguna responsif menggunakan Next.js dan Tailwind CSS.",
        "Mengintegrasikan endpoint REST API backend NestJS dan Prisma untuk manajemen formulir aspirasi.",
        "Membantu pengujian fitur dan feedback komunitas siswa."
      ],
      "skills": [
        "Next.js",
        "NestJS",
        "Prisma",
        "Tailwind CSS",
        "Open Source",
        "Community Engagement"
      ],
      "startDate": "2024-08-01",
      "endDate": "2024-12-20",
      "isOngoing": false,
      "location": "Kota Malang, Jawa Timur, Indonesia",
      "type": "volunteer",
      "logo": "/project/website_suaramoklet.webp",
      "externalLink": "https://petisi.smktelkom-mlg.sch.id"
    }
  ],
  "education": [
    {
      "id": "edu-1",
      "institution": "SMK Telkom Malang",
      "degree": "Siswa SMK",
      "major": "Software Engineering",
      "startDate": "2024-07-01",
      "isOngoing": true,
      "activities": [
        "Expected graduation 2027"
      ],
      "achievements": [],
      "logo": "/assets/smk-telkom-malang-icon.png",
      "logoDark": "/assets/smk-telkom-malang-icon-dark.png",
      "website": "https://smktelkom-mlg.sch.id"
    }
  ],
  "achievements": [
    {
      "id": "ach-1",
      "title": "Golden Ticket",
      "issuer": "UNISKA",
      "date": "2025-10-16",
      "description": "Sertifikat Dari Kejuaraan Lomba INOTEK UNISKA.",
      "tags": [
        "Aplikasi",
        "Ide Bisnis"
      ],
      "category": "award",
      "image": "/certificate/golden_ticket.webp"
    },
    {
      "id": "ach-2",
      "title": "Juara 2 INOTEK",
      "issuer": "UNISKA",
      "date": "2025-10-15",
      "description": "Juara 2 Kategori INOTEK — Website / Mobile Apps / Android, Tingkat Nasional (UNISKA).",
      "tags": [
        "INOTEK",
        "Website",
        "Mobile Apps",
        "Android"
      ],
      "category": "award",
      "image": "/certificate/juara2_inotek.webp"
    },
    {
      "id": "ach-3",
      "title": "Juara 3 Web Development",
      "issuer": "IITC Purwokerto",
      "date": "2024-10-12",
      "description": "Juara 3 Web Development Tingkat Nasional yang diselenggarakan oleh IITC Purwokerto.",
      "tags": [
        "Programming",
        "Web Development"
      ],
      "category": "award",
      "image": "/certificate/juara3_webdev.webp"
    },
    {
      "id": "ach-4",
      "title": "Sertifikat Kompetensi Full Stack",
      "issuer": "SMK Telkom Malang",
      "date": "2026-02-28",
      "description": "Sertifikat Uji Unit Kompetensi (UUK) Rekayasa Perangkat Lunak proyek Aplikasi Web Next.js & NestJS dengan predikat Sangat Kompeten.",
      "tags": [
        "Next.js",
        "NestJS",
        "Full Stack"
      ],
      "category": "certification",
      "image": "/certificate/sertif_uuk_fullstack.webp"
    },
    {
      "id": "ach-5",
      "title": "Sertifikasi AMD",
      "issuer": "AMD",
      "date": "2025-11-10",
      "description": "Sertifikat sebagai peserta Talkshow AMD.",
      "tags": [
        "AMD",
        "Classroom",
        "Hardware"
      ],
      "category": "certification",
      "image": "/certificate/sertif_amd.webp"
    },
    {
      "id": "ach-6",
      "title": "Sertifikasi Cyber",
      "issuer": "Cyber Security Awareness",
      "date": "2025-08-15",
      "description": "Sertifikasi pelatihan Cyber Security Awareness.",
      "tags": [
        "Cyber Security Fundamental"
      ],
      "category": "certification",
      "image": "/certificate/sertif_cyber.webp"
    },
    {
      "id": "ach-7",
      "title": "Belajar Penggunaan Generative AI",
      "issuer": "Dicoding",
      "date": "2026-04-22",
      "description": "Sertifikat kelulusan kompetensi kelas Belajar Penggunaan Generative AI oleh Dicoding Indonesia.",
      "tags": [
        "Generative AI",
        "Dicoding",
        "AI"
      ],
      "category": "certification",
      "image": "/certificate/sertif_dicoding_gen_ai.webp"
    },
    {
      "id": "ach-8",
      "title": "Introduction to Financial Literacy",
      "issuer": "Dicoding & DBS Foundation",
      "date": "2026-04-15",
      "description": "Coding Camp powered by DBS Foundation 2026 — Introduction to Financial Literacy.",
      "tags": [
        "Financial Literacy",
        "DBS Foundation",
        "Dicoding"
      ],
      "category": "certification",
      "image": "/certificate/sertif_dicoding_financial_literacy.webp"
    },
    {
      "id": "ach-9",
      "title": "AI Praktis untuk Produktivitas",
      "issuer": "Dicoding",
      "date": "2026-04-18",
      "description": "Sertifikat kompetensi kelulusan kelas AI Praktis untuk Produktivitas dari Dicoding Indonesia.",
      "tags": [
        "AI",
        "Productivity",
        "Dicoding"
      ],
      "category": "certification",
      "image": "/certificate/sertif_dicoding_ai_produktivitas.webp"
    },
    {
      "id": "ach-10",
      "title": "Belajar Dasar Pemrograman Web",
      "issuer": "Dicoding",
      "date": "2026-05-15",
      "description": "Sertifikat kelulusan kompetensi kelas Belajar Dasar Pemrograman Web oleh Dicoding Academy.",
      "tags": [
        "Web Development",
        "HTML",
        "CSS",
        "Dicoding"
      ],
      "category": "certification",
      "image": "/certificate/sertif_dicoding_dasar_web.webp"
    },
    {
      "id": "ach-11",
      "title": "Learn to code with AI",
      "issuer": "Scrimba",
      "date": "2026-07-24",
      "description": "Course Certificate: Learn to code with AI, menguasai alur kerja rekayasa AI-assisted dan vibe coding Scrimba.",
      "tags": [
        "AI",
        "Scrimba",
        "Vibe Coding",
        "Frontend"
      ],
      "category": "certification",
      "image": "/certificate/sertif_scrimba_ai.webp"
    },
    {
      "id": "ach-12",
      "title": "JuaraVibeCoding Certificate",
      "issuer": "Google Developer Groups",
      "date": "2026-05-10",
      "description": "Sertifikat apresiasi penyelesaian program Vibe Coding Study Jam — #JuaraVibeCoding oleh Google Developer Groups.",
      "tags": [
        "GDG",
        "Google",
        "Vibe Coding",
        "AI"
      ],
      "category": "certification",
      "image": "/certificate/sertif_gdg_vibe_coding.webp"
    },
    {
      "id": "ach-13",
      "title": "Spesialisasi Vibe Coding",
      "issuer": "Scrimba",
      "date": "2026-07-24",
      "description": "Sertifikasi kompetensi rekayasa antarmuka perangkat lunak modern berbasis AI dan Vibe Coding Scrimba.",
      "tags": [
        "Frontend",
        "Scrimba",
        "AI"
      ],
      "category": "certification",
      "image": "/certificate/sertif_scrimba_ai.webp"
    },
    {
      "id": "ach-14",
      "title": "Google Koding X Cloud Deep Dive Next 26 Extended",
      "issuer": "Google Koding",
      "date": "2026-05-20",
      "description": "Cloud deep-dive program on Next.js 26 extended track diselenggarakan oleh Google Developer Groups & Google Koding.",
      "tags": [
        "Google",
        "Cloud",
        "Next.js"
      ],
      "category": "certification",
      "image": "/certificate/sertif_gdg_vibe_coding.webp"
    },
    {
      "id": "ach-15",
      "title": "Laravel 13 + Inertia React CRUD",
      "issuer": "LagiKoding.com",
      "date": "2026-09-15",
      "description": "Sertifikat penghargaan atas penyelesaian kelas Laravel 13 + Inertia React CRUD di LagiKoding.com (Instruktur: Kurnia Andi Nugroho, S.Kom). Menguasai arsitektur fullstack web modern dengan menggabungkan Laravel backend yang tangguh dan React frontend via Inertia.js untuk pengalaman Single Page Application (SPA) yang interaktif, cepat, dan terstruktur tanpa kompleksitas pengelolaan REST API manual.",
      "credentialId": "ngmI2xpPbu85",
      "credentialUrl": "https://lagikoding.com/certificate/ngmI2xpPbu85",
      "type": "Course Certificate",
      "tags": [
        "Laravel 13",
        "Inertia.js",
        "React",
        "CRUD",
        "Full Stack",
        "PHP",
        "LagiKoding"
      ],
      "category": "certification",
      "image": "/certificate/sertif_lagikoding_laravel.webp"
    },
    {
      "id": "ach-16",
      "title": "Secure Coding in Laravel",
      "issuer": "Coursera & Infosec",
      "date": "2026-09-23",
      "description": "Specialization Certificate (3 Courses) dari Coursera & Infosec yang diajarkan oleh Aaron Saray, Infosec Instructor. Menguasai security best practices dalam Laravel: konfigurasi aplikasi untuk mencegah kebocoran secrets & credentials, validasi input dan autentikasi, user access control via gates & policies, pencegahan SQL injection, pengamanan sesi dengan rate limiting, serta static analysis, tripwires, dan honeypots.",
      "credentialId": "VK2704J3WUX8",
      "credentialUrl": "https://coursera.org/verify/specialization/VK2704J3WUX8",
      "type": "Specialization Certificate",
      "tags": [
        "Laravel",
        "Cyber Security",
        "PHP",
        "Coursera",
        "Infosec",
        "SQL Injection",
        "Authentication"
      ],
      "category": "certification",
      "image": "/certificate/sertif_coursera_secure_coding_laravel.webp"
    },
    {
      "id": "ach-17",
      "title": "Vibe Coding Essentials - Build Apps with AI",
      "issuer": "Coursera & Scrimba",
      "date": "2026-07-24",
      "description": "Specialization Certificate (5 Courses) dari Coursera & Scrimba yang ditandatangani oleh Per Harald Borgen, CEO Scrimba. Meliputi: Vibe Coding with Cursor AI, Vibe Coding with GitHub Copilot, Vibe Coding with Claude Code, Intro to Model Context Protocol (MCP), dan Learn to Code with AI. Spesialisasi ini dirancang untuk membangun aplikasi software menggunakan AI bagi siapa saja, mulai dari marketer, desainer, akuntan, hingga project manager.",
      "credentialId": "QL9K3Z1QXMDK",
      "credentialUrl": "https://coursera.org/verify/specialization/QL9K3Z1QXMDK",
      "type": "Specialization Certificate",
      "tags": [
        "Vibe Coding",
        "AI",
        "Cursor AI",
        "GitHub Copilot",
        "Claude Code",
        "MCP",
        "Scrimba",
        "Coursera"
      ],
      "category": "certification",
      "image": "/certificate/sertif_coursera_vibe_coding_ai.webp"
    },
    {
      "id": "ach-18",
      "title": "Information Technology Specialist: JavaScript",
      "issuer": "Certiport (Pearson VUE)",
      "date": "2026-10-23",
      "description": "Sertifikasi internasional bergengsi Information Technology Specialist (ITS) bidang JavaScript yang diterbitkan oleh Certiport (A Pearson VUE Business) bekerja sama dengan CertNexus. Memvalidasi kemahiran tingkat profesional dalam pemrograman JavaScript, mencakup sintaksis bahasa, manipulasi DOM, pemrograman asinkron & Promise, struktur data & algoritma, serta keamanan dan optimasi kode.",
      "credentialId": "aBTD-s4qR",
      "credentialUrl": "https://verify.certiport.com",
      "type": "International Certification",
      "tags": [
        "JavaScript",
        "Certiport",
        "Pearson VUE",
        "IT Specialist",
        "Frontend",
        "Web Development"
      ],
      "category": "certification",
      "image": "/certificate/sertif_its_javascript.webp"
    },
    {
      "id": "ach-19",
      "title": "Juara 1 Web Development — PRISMAFEST 2026",
      "issuer": "HMPSIF UIN Sunan Ampel Surabaya",
      "date": "2026-11-07",
      "description": "Meraih Juara 1 pada Kompetisi WEB Development PRISMAFEST 2026 dengan tema \"Illuminating Ideas: Business Innovations to Inspire Society\" yang diselenggarakan oleh Himpunan Mahasiswa Program Studi Sistem Informasi (HMPSIF) di UIN Sunan Ampel Surabaya.",
      "credentialId": "307/2015-1C/HMPSIF/H6/XI/2026",
      "type": "National Award",
      "tags": [
        "Juara 1",
        "Web Development",
        "PRISMAFEST 2026",
        "UINSA",
        "HMPSIF",
        "Business Innovation"
      ],
      "category": "award",
      "image": "/certificate/sertif_prismafest_2026_juara1.webp"
    },
    {
      "id": "ach-20",
      "title": "Finalis Application Development — MAGE 12",
      "issuer": "HIMATEKKOM ITS",
      "date": "2026-11-15",
      "description": "Sertifikat partisipasi sebagai Finalis dalam Application Development Competition pada ajang MAGE 12 (Multimedia and Game Event) bertema \"Long Life Legacy: Empowering Smart Cities for a Sustainable Urban Future\" yang diselenggarakan oleh HIMATEKKOM & Departemen Teknik Komputer FTEIC-ITS pada 25 Mei – 15 November 2026.",
      "credentialId": "185/MAGE12/HIMATEKKOM/XI/2026",
      "type": "National Finalist",
      "tags": [
        "MAGE 12",
        "Finalist",
        "Application Development",
        "ITS",
        "HIMATEKKOM",
        "Smart Cities"
      ],
      "category": "award",
      "image": "/certificate/sertif_mage12_finalis.webp"
    },
    {
      "id": "ach-21",
      "title": "Certificate of Contribution — Project Manager (Xolvon.com)",
      "issuer": "PT Xolvon Kehidupan Cerdas Abadi",
      "date": "2026-12-04",
      "description": "Sertifikat kontribusi resmi yang diterbitkan oleh ProjectXolvon (PT Xolvon Kehidupan Cerdas Abadi) atas peran sebagai Project Manager dalam mengoordinasikan perencanaan, pengembangan, dan delivery platform Xolvon.com.",
      "credentialId": "XOL-DEV-2026-001",
      "credentialUrl": "https://xolvon.com/verify",
      "type": "Certificate of Contribution",
      "tags": [
        "Project Management",
        "Xolvon",
        "Product Delivery",
        "Leadership",
        "Agile"
      ],
      "category": "certification",
      "image": "/certificate/sertif_xolvon_pm_contribution.webp"
    },
    {
      "id": "ach-22",
      "title": "Xolvon Project Incubator Program",
      "issuer": "PT Xolvon Kehidupan Cerdas Abadi",
      "date": "2026-12-04",
      "description": "Sertifikat partisipasi dari ProjectXolvon (PT Xolvon Kehidupan Cerdas Abadi) atas keikutsertaan dalam Xolvon Project Incubator Program (Juli – Desember 2026), meliputi kegiatan Bootcamp dan Knowledge-Sharing Sessions untuk menumbuhkan inovasi, pemikiran kewirausahaan, dan keterampilan praktis pengembangan digital.",
      "credentialId": "XOL-PIP-2026-005",
      "type": "Certificate of Participation",
      "tags": [
        "Incubator",
        "Bootcamp",
        "Xolvon",
        "Innovation",
        "Digital Development"
      ],
      "category": "certification",
      "image": "/certificate/sertif_xolvon_incubator_participation.webp"
    }
  ],
  "techStack": [
    {
      "name": "Laravel",
      "icon": "https://cdn.simpleicons.org/laravel",
      "category": "framework"
    },
    {
      "name": "PHP",
      "icon": "https://cdn.simpleicons.org/php",
      "category": "language"
    },
    {
      "name": "Next.js",
      "icon": "https://cdn.simpleicons.org/nextdotjs/000000",
      "iconDark": "https://cdn.simpleicons.org/nextdotjs/ffffff",
      "category": "framework"
    },
    {
      "name": "React",
      "icon": "https://cdn.simpleicons.org/react",
      "category": "framework"
    },
    {
      "name": "TypeScript",
      "icon": "https://cdn.simpleicons.org/typescript",
      "category": "language"
    },
    {
      "name": "JavaScript",
      "icon": "https://cdn.simpleicons.org/javascript",
      "category": "language"
    },
    {
      "name": "Golang",
      "icon": "https://cdn.simpleicons.org/go",
      "category": "language"
    },
    {
      "name": "Java",
      "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      "category": "language"
    },
    {
      "name": "NestJS",
      "icon": "https://cdn.simpleicons.org/nestjs",
      "category": "framework"
    },
    {
      "name": "Node.js",
      "icon": "https://cdn.simpleicons.org/nodedotjs",
      "category": "framework"
    },
    {
      "name": "Flutter",
      "icon": "https://cdn.simpleicons.org/flutter",
      "category": "framework"
    },
    {
      "name": "Tailwind CSS",
      "icon": "https://cdn.simpleicons.org/tailwindcss",
      "category": "framework"
    },
    {
      "name": "Three.js",
      "icon": "https://cdn.simpleicons.org/threedotjs/000000",
      "iconDark": "https://cdn.simpleicons.org/threedotjs/ffffff",
      "category": "library"
    },
    {
      "name": "Framer Motion",
      "icon": "https://cdn.simpleicons.org/framer/000000",
      "iconDark": "https://cdn.simpleicons.org/framer/ffffff",
      "category": "library"
    },
    {
      "name": "GSAP",
      "icon": "https://cdn.simpleicons.org/greensock",
      "category": "library"
    },
    {
      "name": "HTML",
      "icon": "https://cdn.simpleicons.org/html5",
      "category": "language"
    },
    {
      "name": "CSS",
      "icon": "https://cdn.simpleicons.org/css",
      "category": "language"
    },
    {
      "name": "PostgreSQL",
      "icon": "https://cdn.simpleicons.org/postgresql",
      "category": "database"
    },
    {
      "name": "MySQL",
      "icon": "https://cdn.simpleicons.org/mysql",
      "category": "database"
    },
    {
      "name": "Firebase",
      "icon": "https://cdn.simpleicons.org/firebase",
      "category": "database"
    },
    {
      "name": "Supabase",
      "icon": "https://cdn.simpleicons.org/supabase",
      "category": "database"
    },
    {
      "name": "Prisma",
      "icon": "https://cdn.simpleicons.org/prisma/000000",
      "iconDark": "https://cdn.simpleicons.org/prisma/ffffff",
      "category": "database"
    },
    {
      "name": "Python",
      "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      "category": "language"
    }
  ],
  "hardSkills": [
    {
      "name": "Antigravity & AGY",
      "level": "",
      "category": "ai",
      "description": "Agentic AI IDE & CLI Autonomous Workflows"
    },
    {
      "name": "Claude Code",
      "level": "",
      "category": "ai",
      "description": "Autonomous Agentic Terminal Coding"
    },
    {
      "name": "Hermes Agent",
      "level": "",
      "category": "ai",
      "description": "Self-Improving Agent Architecture & MCP Tooling"
    },
    {
      "name": "OpenCode",
      "level": "",
      "category": "ai",
      "description": "Model-Agnostic Terminal AI Coding Assistant"
    },
    {
      "name": "Google Colab",
      "level": "",
      "category": "ai",
      "description": "Cloud GPU Machine Learning & Model Notebooks"
    },
    {
      "name": "Jupyter",
      "level": "",
      "category": "ai",
      "description": "Interactive Data Science & Exploration Notebooks"
    },
    {
      "name": "Laravel",
      "level": "",
      "category": "software",
      "description": "PHP MVC Framework, Eloquent ORM & APIs"
    },
    {
      "name": "NestJS",
      "level": "",
      "category": "software",
      "description": "Scalable Enterprise Node.js Architecture"
    },
    {
      "name": "Golang",
      "level": "",
      "category": "software",
      "description": "High-Concurrency Backend Microservices"
    },
    {
      "name": "Java",
      "level": "",
      "category": "software",
      "description": "Object-Oriented Enterprise Software Engineering"
    },
    {
      "name": "PHP",
      "level": "",
      "category": "software",
      "description": "Server-Side Web & API Programming"
    },
    {
      "name": "Node.js",
      "level": "",
      "category": "software",
      "description": "Asynchronous Event-Driven Runtime"
    },
    {
      "name": "React",
      "level": "",
      "category": "software",
      "description": "Component-Driven Frontend Architecture"
    },
    {
      "name": "Next.js",
      "level": "",
      "category": "software",
      "description": "Server Components, SSR & Fullstack React"
    },
    {
      "name": "Three.js",
      "level": "",
      "category": "software",
      "description": "Interactive 3D Web Experiences, WebGL & Canvas"
    },
    {
      "name": "Flutter",
      "level": "",
      "category": "software",
      "description": "Cross-Platform Mobile Application Development"
    },
    {
      "name": "TypeScript",
      "level": "",
      "category": "software",
      "description": "Type-Safe Large-Scale Web Architecture"
    },
    {
      "name": "JavaScript",
      "level": "",
      "category": "software",
      "description": "Modern ES6+ Asynchronous Web Scripting"
    },
    {
      "name": "Tailwind CSS",
      "level": "",
      "category": "software",
      "description": "Utility-First Responsive UI Styling"
    },
    {
      "name": "Framer Motion",
      "level": "",
      "category": "software",
      "description": "Physics-Based UI Interactions & Motion"
    },
    {
      "name": "GSAP",
      "level": "",
      "category": "software",
      "description": "High-Performance Timeline-Based Animation"
    },
    {
      "name": "HTML & CSS",
      "level": "",
      "category": "software",
      "description": "Semantic Markup & Modern Responsive Layouts"
    },
    {
      "name": "Docker",
      "level": "",
      "category": "devops",
      "description": "Containerization & Multi-Service Compose"
    },
    {
      "name": "OrbStack",
      "level": "",
      "category": "devops",
      "description": "High-Speed Docker & Linux Virtualization for macOS"
    },
    {
      "name": "Postman",
      "level": "",
      "category": "other",
      "description": "API Testing, Automated Collections & Mocking"
    },
    {
      "name": "PostgreSQL",
      "level": "",
      "category": "data",
      "description": "Relational Database Design & Complex Queries"
    },
    {
      "name": "MySQL",
      "level": "",
      "category": "data",
      "description": "Relational Database Management System"
    },
    {
      "name": "Firebase",
      "level": "",
      "category": "data",
      "description": "Cloud Realtime Database & Authentication"
    },
    {
      "name": "Git",
      "level": "",
      "category": "other",
      "description": "Distributed Version Control & Branching"
    },
    {
      "name": "GitHub",
      "level": "",
      "category": "other",
      "description": "Code Hosting, CI/CD Actions & Collaboration"
    },
    {
      "name": "Vite",
      "level": "",
      "category": "other",
      "description": "Next-Generation Frontend Build Tool & HMR"
    },
    {
      "name": "Composer",
      "level": "",
      "category": "other",
      "description": "PHP Package & Dependency Manager"
    },
    {
      "name": "Figma",
      "level": "",
      "category": "other",
      "description": "UI/UX Prototyping & Design Systems"
    },
    {
      "name": "Dribbble",
      "level": "",
      "category": "other",
      "description": "UI/UX Visual Exploration & Creative Design"
    },
    {
      "name": "Smart Cities",
      "level": "",
      "category": "other",
      "description": "Civic Intelligence & Urban Infrastructure Solutions"
    },
    {
      "name": "Product Development",
      "level": "",
      "category": "software",
      "description": "End-to-End Roadmapping, Prototyping & Delivery"
    },
    {
      "name": "Business Innovation",
      "level": "",
      "category": "other",
      "description": "Digital Business Strategy & Value Creation"
    },
    {
      "name": "Zustand",
      "level": "",
      "category": "software",
      "description": "Lightweight React State Management"
    },
    {
      "name": "React Hook Form",
      "level": "",
      "category": "software",
      "description": "Performant Schema-Validated Form Handling"
    },
    {
      "name": "Zod",
      "level": "",
      "category": "software",
      "description": "TypeScript-First Schema Validation"
    },
    {
      "name": "Axios",
      "level": "",
      "category": "software",
      "description": "Promise-Based HTTP Client & Interceptors"
    },
    {
      "name": "Recharts",
      "level": "",
      "category": "software",
      "description": "Composable Data Visualization Charts for React"
    },
    {
      "name": "Technical SEO",
      "level": "",
      "category": "software",
      "description": "Metadata, Sitemap, Open Graph, Schema.org & Core Web Vitals"
    },
    {
      "name": "REST API",
      "level": "",
      "category": "software",
      "description": "RESTful API Design, Integration & Versioning"
    },
    {
      "name": "WebSocket",
      "level": "",
      "category": "software",
      "description": "Bidirectional Real-Time Data Synchronization"
    },
    {
      "name": "JWT & RBAC",
      "level": "",
      "category": "software",
      "description": "Token Authentication & Role-Based Access Control"
    },
    {
      "name": "Swagger",
      "level": "",
      "category": "software",
      "description": "OpenAPI Specification & Interactive API Docs"
    },
    {
      "name": "Provider",
      "level": "",
      "category": "software",
      "description": "Flutter Feature-First State Management"
    },
    {
      "name": "SQLite",
      "level": "",
      "category": "data",
      "description": "Embedded Local Database for Mobile & Offline Storage"
    },
    {
      "name": "Playwright",
      "level": "",
      "category": "devops",
      "description": "Automated End-to-End Browser Testing"
    },
    {
      "name": "SDLC",
      "level": "",
      "category": "software",
      "description": "Software Development Life Cycle & Release Execution"
    }
  ],
  "softSkills": [
    {
      "name": "Problem Solving",
      "description": "Innovative debugging and algorithmic optimization"
    },
    {
      "name": "Systemic Thinking",
      "description": "Designing robust, scalable end-to-end architectures"
    },
    {
      "name": "Critical Thinking",
      "description": "Analytical approach to solving complex engineering challenges"
    },
    {
      "name": "Continuous Learning",
      "description": "Staying updated with state-of-the-art AI research"
    },
    {
      "name": "Analytical Thinking",
      "description": "Breaking down complex data into actionable insights"
    },
    {
      "name": "Adaptability",
      "description": "Quickly mastering new frameworks and AI models"
    },
    {
      "name": "Leadership",
      "description": "Leading engineering teams and managing complex projects"
    },
    {
      "name": "Communication",
      "description": "Translating complex AI concepts for stakeholders"
    },
    {
      "name": "Teamwork",
      "description": "Collaborative development in cross-functional agile teams"
    },
    {
      "name": "Research Skills",
      "description": "In-depth literature review and academic contribution"
    },
    {
      "name": "Agile / Scrum",
      "description": "Sprint planning, backlog management, and iterative delivery"
    },
    {
      "name": "Product Roadmapping",
      "description": "Aligning product milestones, priorities, and user value"
    },
    {
      "name": "Cross-Functional Leadership",
      "description": "Coordinating UI/UX, engineering, and QA across teams"
    }
  ],
  "tools": [
    {
      "name": "VS Code",
      "icon": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg",
      "category": "ide"
    },
    {
      "name": "Antigravity",
      "icon": "/tools/antigravity.png",
      "category": "ide"
    },
    {
      "name": "Claude Code",
      "icon": "https://cdn.simpleicons.org/claude",
      "category": "productivity"
    },
    {
      "name": "Hermes Agent",
      "icon": "/tools/hermes-light.png",
      "iconDark": "/tools/hermes-dark.png",
      "category": "productivity"
    },
    {
      "name": "OpenCode",
      "icon": "/tools/opencode-light.svg",
      "iconDark": "/tools/opencode-dark.svg",
      "category": "ide"
    },
    {
      "name": "Postman",
      "icon": "https://cdn.simpleicons.org/postman",
      "category": "productivity"
    },
    {
      "name": "Docker",
      "icon": "https://cdn.simpleicons.org/docker",
      "category": "devops"
    },
    {
      "name": "OrbStack",
      "icon": "/tools/orbstack.png",
      "category": "devops"
    },
    {
      "name": "Google Colab",
      "icon": "https://cdn.simpleicons.org/googlecolab",
      "category": "productivity"
    },
    {
      "name": "Jupyter",
      "icon": "https://cdn.simpleicons.org/jupyter",
      "category": "ide"
    },
    {
      "name": "Figma",
      "icon": "https://cdn.simpleicons.org/figma",
      "category": "design"
    },
    {
      "name": "Dribbble",
      "icon": "https://cdn.simpleicons.org/dribbble",
      "category": "design"
    },
    {
      "name": "Vercel",
      "icon": "https://cdn.simpleicons.org/vercel/000000",
      "iconDark": "https://cdn.simpleicons.org/vercel/ffffff",
      "category": "devops"
    },
    {
      "name": "Composer",
      "icon": "https://upload.wikimedia.org/wikipedia/commons/2/26/Logo-composer-transparent.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
      "category": "other"
    },
    {
      "name": "Vite",
      "icon": "https://cdn.simpleicons.org/vite",
      "category": "other"
    },
    {
      "name": "Git",
      "icon": "https://cdn.simpleicons.org/git",
      "category": "other"
    },
    {
      "name": "GitHub",
      "icon": "https://cdn.simpleicons.org/github/000000",
      "iconDark": "https://cdn.simpleicons.org/github/ffffff",
      "category": "other"
    },
    {
      "name": "Jira",
      "icon": "https://cdn.simpleicons.org/jira",
      "category": "productivity"
    },
    {
      "name": "Playwright",
      "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg",
      "category": "other"
    },
    {
      "name": "Swagger",
      "icon": "https://cdn.simpleicons.org/swagger",
      "category": "other"
    },
    {
      "name": "Google Search Console",
      "icon": "https://cdn.simpleicons.org/googlesearchconsole",
      "category": "productivity"
    }
  ],
  "faqs": [
    {
      "question": "What services does Nabil Kencana offer?",
      "answer": "Nabil builds fullstack web and mobile applications, covering React/Next.js frontends, NestJS and Laravel backends, and Flutter mobile apps."
    },
    {
      "question": "What technologies does Nabil focus on?",
      "answer": "His core stack includes React, Next.js, Tailwind CSS, Framer Motion, GSAP, and TypeScript on the frontend; NestJS, Laravel, Golang, Java, PHP, and Node.js on the backend; Flutter for mobile; and PostgreSQL, MySQL, and Firebase for databases. He also leverages modern agentic AI & dev tools such as Antigravity, Claude Code, Hermes Agent, OpenCode, Docker, OrbStack, Postman, Google Colab, Jupyter, Git, GitHub, Vercel, Figma, and Dribbble."
    },
    {
      "question": "Is Nabil available for internships or collaboration?",
      "answer": "Yes, Nabil is open to internship opportunities and collaboration on web and mobile projects. Reach out via email at nabilkencana20@gmail.com or through GitHub and LinkedIn."
    }
  ],
  "blogs": [
    {
      "id": "blog-1",
      "slug": "arsitektur-pos-flutter-nestjs-supabase",
      "title": "Architecting Cross-Platform POS with Flutter, NestJS & Supabase",
      "excerpt": "Deep dive arsitektur aplikasi mobile POS Oksigen 24: sinkronisasi data real-time, manajemen state Flutter, dan backend modular NestJS.",
      "content": "Membangun sistem point-of-sale cross-platform yang andal untuk manajemen tabung medis...",
      "image": "/project/aplikasi_oksigen24.png",
      "date": "2026-03-20",
      "category": "software-development",
      "tags": [
        "Flutter",
        "NestJS",
        "Supabase",
        "Mobile POS"
      ],
      "author": {
        "name": "Nabil Kencana",
        "avatar": "/about/nabil.webp"
      },
      "readTime": "6"
    },
    {
      "id": "blog-2",
      "slug": "mastering-nextjs-performance",
      "title": "Mastering Next.js Performance: Optimizing Core Web Vitals to 99+",
      "excerpt": "Case study dan teknik optimasi performa Next.js, caching, dynamic imports, dan image optimization yang diterapkan pada Website Oksigen Medis 24 JAM.",
      "content": "Studi kasus optimasi performa web skala riil menuju skor 99+ di Google Lighthouse...",
      "image": "https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=2000&auto=format&fit=crop&fm=webp",
      "date": "2026-03-15",
      "category": "software-development",
      "tags": [
        "Next.js",
        "React",
        "Performance",
        "Web Vitals"
      ],
      "author": {
        "name": "Nabil Kencana",
        "avatar": "/about/nabil.webp"
      },
      "readTime": "5"
    },
    {
      "id": "blog-3",
      "slug": "website-wayang-interaktif-iitc",
      "title": "Building Website Wayang Interaktif: Preserving Culture with Modern React",
      "excerpt": "Kisah di balik pengembangan Website Wayang Interaktif hingga meraih Juara 3 Web Development Nasional pada ajang IITC.",
      "content": "Menghubungkan warisan budaya tradisional Wayang dengan rekayasa antarmuka web modern...",
      "image": "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop&fm=webp",
      "date": "2026-03-10",
      "category": "software-development",
      "tags": [
        "React",
        "TailwindCSS",
        "IITC",
        "Achievement"
      ],
      "author": {
        "name": "Nabil Kencana",
        "avatar": "/about/nabil.webp"
      },
      "readTime": "5"
    },
    {
      "id": "blog-4",
      "slug": "modern-state-management",
      "title": "Modern State Management in React: Zustand vs Context for Real-World Apps",
      "excerpt": "Memilih pola state management yang tepat untuk skalabilitas aplikasi React modern tanpa overhead dan boilerplate berlebih.",
      "content": "Perbandingan arsitektural Zustand, Context API, dan state management modern...",
      "image": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2000&auto=format&fit=crop&fm=webp",
      "date": "2026-02-28",
      "category": "software-development",
      "tags": [
        "React",
        "Zustand",
        "Architecture",
        "TypeScript"
      ],
      "author": {
        "name": "Nabil Kencana",
        "avatar": "/about/nabil.webp"
      },
      "readTime": "4"
    },
    {
      "id": "blog-5",
      "slug": "computer-vision-mask-detection-python",
      "title": "Real-Time Face Mask Detection using Python and OpenCV",
      "excerpt": "Membangun pipeline computer vision real-time untuk mendeteksi masker wajah menggunakan Python, OpenCV, dan integrasi web application.",
      "content": "Implementasi pipeline deteksi masker wajah berbasis computer vision real-time...",
      "image": "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=2000&auto=format&fit=crop&fm=webp",
      "date": "2026-02-20",
      "category": "applied-ai",
      "tags": [
        "Python",
        "Computer Vision",
        "OpenCV",
        "AI"
      ],
      "author": {
        "name": "Nabil Kencana",
        "avatar": "/about/nabil.webp"
      },
      "readTime": "6"
    },
    {
      "id": "blog-6",
      "slug": "future-of-ai-agents",
      "title": "Leveraging AI Coding Agents & Modern Dev Tooling for Rapid Development",
      "excerpt": "Bagaimana memanfaatkan autonomous AI agents dan modern agentic tooling untuk mempercepat siklus pembuatan produk dari konsep hingga produksi.",
      "content": "Evolusi AI coding assistants dan agen otonom dalam siklus pengembangan software modern...",
      "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop&fm=webp",
      "date": "2026-02-12",
      "category": "applied-ai",
      "tags": [
        "AI Agents",
        "DevTools",
        "Automation",
        "Productivity"
      ],
      "author": {
        "name": "Nabil Kencana",
        "avatar": "/about/nabil.webp"
      },
      "readTime": "5"
    },
    {
      "id": "blog-7",
      "slug": "llm-fine-tuning",
      "title": "Fine-Tuning & Running LLMs Locally with Ollama and LoRA",
      "excerpt": "Panduan praktis menguji, menjalankan, dan melakukan fine-tuning model bahasa terbuka secara lokal menggunakan Ollama dan teknik LoRA.",
      "content": "Eksplorasi local LLM, privasi data, dan teknik komputasi hemat resource...",
      "image": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop&fm=webp",
      "date": "2026-01-30",
      "category": "applied-ai",
      "tags": [
        "LLM",
        "Python",
        "Ollama",
        "LoRA"
      ],
      "author": {
        "name": "Nabil Kencana",
        "avatar": "/about/nabil.webp"
      },
      "readTime": "7"
    },
    {
      "id": "blog-8",
      "slug": "the-architects-manifesto",
      "title": "Digital Garden: Journey from SMK Telkom Malang to Founding Canadev",
      "excerpt": "Refleksi perjalanan, komitmen belajar mandiri, dan filosofi rekayasa perangkat lunak dalam mendirikan Canadev serta berkarya di SMK Telkom Malang.",
      "content": "Catatan reflektif tentang filosofi Digital Garden dan standar craft dalam rekayasa software...",
      "image": "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2000&auto=format&fit=crop&fm=webp",
      "date": "2026-01-20",
      "category": "about-me",
      "tags": [
        "Philosophy",
        "Canadev",
        "SMK Telkom",
        "About Me"
      ],
      "author": {
        "name": "Nabil Kencana",
        "avatar": "/about/nabil.webp"
      },
      "readTime": "5"
    },
    {
      "id": "blog-9",
      "slug": "threejs-web-3d-interaktif",
      "title": "Creating Immersive 3D Web Experiences with Three.js & Framer Motion",
      "excerpt": "Eksplorasi teknik rendering 3D, particle systems, dan optimasi canvas pada web modern agar interaktif dan tetap ringan di perangkat mobile.",
      "content": "Membangun antarmuka web 3D interaktif yang performant...",
      "image": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop&fm=webp",
      "date": "2026-01-12",
      "category": "more",
      "tags": [
        "Three.js",
        "3D Web",
        "WebGL",
        "Framer Motion"
      ],
      "author": {
        "name": "Nabil Kencana",
        "avatar": "/about/nabil.webp"
      },
      "readTime": "6"
    },
    {
      "id": "blog-10",
      "slug": "inovasi-teknologi-inotek-nasional",
      "title": "Meraih Juara 2 INOTEK Nasional: Mengubah Ide Menjadi Solusi Nyata",
      "excerpt": "Pengalaman dan pelajaran berharga dalam merancang solusi teknologi yang berdampak nyata hingga meraih Juara 2 di ajang INOTEK Nasional 2025.",
      "content": "Proses riset, validasi masalah, dan implementasi teknologi inovatif yang berdampak nyata...",
      "image": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop&fm=webp",
      "date": "2026-01-05",
      "category": "more",
      "tags": [
        "INOTEK",
        "Innovation",
        "National Award",
        "Technology"
      ],
      "author": {
        "name": "Nabil Kencana",
        "avatar": "/about/nabil.webp"
      },
      "readTime": "5"
    }
  ],
  "gallery": [
    {
      "id": "gal-1",
      "title": "Terrace & Mountain View",
      "description": "Kebersamaan bersama teman di rooftop dengan pemandangan gunung.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/moklet-terrace-view.jpg",
      "category": "Moment"
    },
    {
      "id": "gal-15",
      "title": "Tangga Melingkar Moklet",
      "description": "Foto bersama sahabat di tangga spiral SMK Telkom Malang.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/moklet-spiral-stairs.jpg",
      "category": "School"
    },
    {
      "id": "gal-16",
      "title": "Sesi Foto Angkatan",
      "description": "Dokumentasi sesi pemotretan angkatan di depan gerbang sekolah.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/moklet-photo-session.jpg",
      "category": "School"
    },
    {
      "id": "gal-17",
      "title": "Medali Emas Nasional",
      "description": "Momen kebanggaan bersama rekan berprestasi di SMK Telkom Malang.",
      "date": "2025",
      "type": "image",
      "url": "/gallery/moklet-medali-emas.jpg",
      "category": "Achievement"
    },
    {
      "id": "gal-18",
      "title": "Moklet Creative Event",
      "description": "Dokumentasi kegiatan kreatif bersama pengajar dan rekan di studio.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/moklet-creative-event.jpg",
      "category": "Event"
    },
    {
      "id": "gal-19",
      "title": "Workshop Coding & Web Design",
      "description": "Dokumentasi pemateri workshop coding dan web design bersama siswa.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/workshop-coding-web-design.jpg",
      "category": "Workshop"
    },
    {
      "id": "gal-20",
      "title": "Workshop SMPN 6 Tulungagung",
      "description": "Sesi workshop dan edukasi teknologi web di lapangan SMPN 6 Tulungagung.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/workshop-smpn6-tulungagung.jpg",
      "category": "Workshop"
    },
    {
      "id": "gal-21",
      "title": "Kunjungan & Almamater Moklet",
      "description": "Kunjungan resmi berseragam almamater merah SMK Telkom Malang bersama guru pembimbing.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/kunjungan-industri-moklet.jpg",
      "category": "School"
    },
    {
      "id": "gal-22",
      "title": "Prestasi & Apresiasi Sekolah",
      "description": "Foto bersama jajaran pimpinan sekolah di depan lemari piala penghargaan.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/prestasi-trophy-moklet.jpg",
      "category": "Achievement"
    },
    {
      "id": "gal-23",
      "title": "LKS Dikmen Jatim 2025",
      "description": "Kontingen SMK Telkom Malang pada ajang Lomba Kompetensi Siswa (LKS) Dikmen Tingkat Provinsi Jawa Timur 2025.",
      "date": "2025",
      "type": "image",
      "url": "/gallery/lks-dikmen-jatim-2025.jpg",
      "category": "Achievement"
    },
    {
      "id": "gal-24",
      "title": "Factory Tour with Serenity",
      "description": "Dokumentasi kunjungan industri Factory Tour With Serenity bersama angkatan.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/factory-tour-serenity.jpg",
      "category": "School"
    },
    {
      "id": "gal-25",
      "title": "Moklet Serve Kedungwaru",
      "description": "Kegiatan kokurikuler \"Moklet Serve: Empowering Society through Digital Skills\" di SMPN 1 Kedungwaru.",
      "date": "2025",
      "type": "image",
      "url": "/gallery/moklet-serve-kedungwaru.jpg",
      "category": "Workshop"
    },
    {
      "id": "gal-26",
      "title": "Moklet Serve Lab Session",
      "description": "Sesi mentoring teknologi dan praktik komputer bersama siswa di laboratorium SMPN 1 Kedungwaru.",
      "date": "2025",
      "type": "image",
      "url": "/gallery/moklet-serve-lab-session.jpg",
      "category": "Workshop"
    },
    {
      "id": "gal-27",
      "title": "Juara 3 Web Development IITC",
      "description": "Penyerahan trofi dan penghargaan Juara 3 Nasional Web Development di Amikom Purwokerto University.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/juara3-webdev-iitc-amikom.jpg",
      "category": "Achievement"
    },
    {
      "id": "gal-28",
      "title": "Podium Award Amikom Purwokerto",
      "description": "Momen penyerahan piagam juara lomba web development nasional di panggung seminar Amikom Purwokerto.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/penghargaan-amikom-purwokerto.jpg",
      "category": "Achievement"
    },
    {
      "id": "gal-29",
      "title": "Apresiasi Juara 3 IITC di Sekolah",
      "description": "Penyerahan trofi, sertifikat, dan mock-check Juara 3 Web Development Nasional bersama guru pembimbing di SMK Telkom Malang.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/prestasi-webdev-iitc-smk.jpg",
      "category": "Achievement"
    },
    {
      "id": "gal-30",
      "title": "Presentasi & Coding Demo Flutter",
      "description": "Presentasi dan live demonstration source code aplikasi mobile Flutter di hadapan guru penguji di studio.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/presentasi-flutter-coding.jpg",
      "category": "Code"
    },
    {
      "id": "gal-31",
      "title": "Kebersamaan Rekan & Studio Kreatif",
      "description": "Dokumentasi kunjungan dan kebersamaan bersama rekan sejawat di depan studio kreatif.",
      "date": "2024",
      "type": "image",
      "url": "/gallery/kunjungan-studio-rekan.jpg",
      "category": "Moment"
    }
  ]
};
