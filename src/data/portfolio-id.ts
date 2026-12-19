import { PortfolioData } from '../types';
import { portfolioData } from './portfolio';

export const portfolioDataId: PortfolioData = {
    ...portfolioData,
    personal: {
        ...portfolioData.personal,
        title: 'Pengembang Fullstack & Mobile',
        subtitle: 'Fullstack Developer • Mobile App Developer | Membangun Pengalaman Digital Modern',
        bio: 'Siswa SMK Telkom Malang dan Founder Canadev yang berfokus pada pengembangan aplikasi web fullstack dan mobile. Saya membangun aplikasi yang cepat dan mudah digunakan dengan React, Next.js, NestJS, Flutter, serta arsitektur cloud terintegrasi. Pernah meraih beberapa penghargaan kompetisi teknologi dan perangkat lunak tingkat nasional.',
        languages: [
            { name: 'Indonesia', level: 'Penutur Asli' },
            { name: 'Jawa', level: 'Penutur Asli' },
            { name: 'Inggris', level: 'Menengah (Kerja)' },
        ],
    },
    education: portfolioData.education.map((ed) => {
        if (ed.id === 'edu-1') {
            return {
                ...ed,
                degree: 'Siswa SMK',
                major: 'Rekayasa Perangkat Lunak',
                activities: ['Perkiraan lulus 2027'],
            };
        }
        return ed;
    }),
    projects: portfolioData.projects.map((p) => {
        const idOverrides: Record<string, Partial<typeof p>> = {
            'laporkita': {
                description: 'Aplikasi pelaporan infrastruktur kota dan prediksi risiko banjir Kota Malang berbasis AI.',
                team: 'Tim Saya Akan Lawan, SMK Telkom Malang',
            },
            'console-integration-cslp2': {
                description: 'Konsol admin dan operasional StrategArt dengan RBAC dan Gemini AI Copilot.',
                role: 'Full Stack Engineer',
                team: 'Tim Engineering StrategArt',
                customTimeline: 'Nov 2026 - Sekarang',
            },
            'wayang-jawi': {
                description: 'Panggung Wayang Kulit digital interaktif dengan audio gamelan dan cerita AI.',
                role: 'Lead Frontend Developer & Desainer UI/UX',
                team: 'Tim SMK Telkom Malang, Prisma Fest 2026',
            },
            'course-platform-xolvon': {
                description: 'Platform kursus dan ekosistem mentor PT Xolvon Collective.',
                role: 'Fullstack Developer & Desainer UI/UX',
                team: 'Tim PT Xolvon Collective',
            },
            'website-wayang-interaktif': {
                description: 'Website Wayang Jawa interaktif dengan React dan Tailwind CSS.',
            },
            'aplikasi-oksigen24': {
                description: 'Aplikasi POS dan manajemen tabung oksigen medis dengan Flutter dan NestJS.',
            },
            'website-oksigen24': {
                description: 'Website profil Oksigen Medis 24 JAM dengan alur pemesanan WhatsApp.',
            },
            'website-shine2026': {
                description: 'Undangan wisuda digital SMK Telkom Malang Angkatan 32 dengan tiket QR.',
            },
            'website-movite': {
                description: 'Platform undangan digital dengan RSVP, blast WhatsApp, dan check-in QR.',
            },
            'website-moklive': {
                description: 'Platform katalog produk siswa dan sesi live showcase berbasis Supabase.',
            },
            'website-jagoer': {
                description: 'Website profil dan katalog jenis ayam Jagoer Rooster Farm.',
            },
            'website-tokobangunan': {
                description: 'Website toko bahan bangunan dengan React dan Laravel.',
            },
            'portofolio-guru-pendidik': {
                description: 'Platform portofolio guru dengan Next.js dan PostgreSQL.',
            },
            'mendeteksi-masker': {
                description: 'Aplikasi deteksi masker wajah dengan Python, HTML, dan JavaScript.',
            },
            'landing-page-ecoguard-ai': {
                description: 'Landing page EcoGuard AI dengan React dan Tailwind CSS.',
            },
            'aplikasi-ecoguard-ai': {
                description: 'Aplikasi mobile EcoGuard AI dengan Flutter dan SQLite lokal.',
            },
            'website-career': {
                description: 'Website karier dengan Next.js dan Firebase.',
            },
            'website-ujs': {
                description: 'Website UJS Travel Malang Juanda dengan HTML, CSS, dan JavaScript.',
            },
            'website-mokleters': {
                description: 'Website komunitas sekolah interaktif dengan Web Audio API.',
            },
            'platform-suaramoklet': {
                description: 'Platform aspirasi siswa dengan Next.js, NestJS, dan Prisma.',
            },
        };
        return idOverrides[p.slug] ? { ...p, ...idOverrides[p.slug] } : p;
    }),
    experiences: portfolioData.experiences.map((e) => {
        if (e.id === 'prof-6') {
            return {
                ...e,
                description: 'Membangun konsol web admin Console Integration dengan Go (Gin, GORM), PostgreSQL, React 19, TypeScript, pengujian Playwright E2E, dan AI Copilot berbasis Gemini.',
            };
        }
        if (e.id === 'prof-7') {
            return {
                ...e,
                description: 'Memimpin delivery sprint Agile/Scrum untuk Xolvon.com meliputi katalog LMS, dashboard siswa, marketplace, dan admin suite, serta meraih Certificate of Contribution.',
            };
        }
        if (e.id === 'prof-1') {
            return {
                ...e,
                description: 'Membangun website profil responsif dengan Next.js, React, dan TypeScript dengan skor Lighthouse 99+, SEO teknis, dan integrasi pemesanan WhatsApp.',
            };
        }
        if (e.id === 'prof-2') {
            return {
                ...e,
                description: 'Mengembangkan REST API NestJS dan TypeScript dengan JWT/RBAC, Swagger, serta PostgreSQL (Supabase) dan Prisma berbasis Stock Movement Engine.',
            };
        }
        if (e.id === 'prof-3') {
            return {
                ...e,
                description: 'Membangun aplikasi POS dan manajemen tabung oksigen Flutter dengan JWT/RBAC, sinkronisasi WebSocket, scan QR/Barcode, cetak thermal ESC/POS, dan faktur PDF.',
            };
        }
        if (e.id === 'prof-4') {
            return {
                ...e,
                description: 'Membangun website responsif Jagoer Rooster Farm yang menampilkan profil peternakan, jenis ayam, dan detail produk sesuai identitas brand.',
            };
        }
        if (e.id === 'prof-5') {
            return {
                ...e,
                description: 'Membangun dan merawat website UJS Travel Malang untuk menampilkan pilihan armada, paket wisata, dan pemesanan langsung di desktop maupun ponsel.',
            };
        }
        return e;
    }),
    softSkills: [
        { name: 'Pemecahan Masalah', description: 'Debugging kreatif dan optimasi algoritma' },
        { name: 'Berpikir Sistemik', description: 'Merancang arsitektur end-to-end yang terstruktur dan terukur' },
        { name: 'Berpikir Kritis', description: 'Pendekatan analitis dalam menyelesaikan masalah rekayasa' },
        { name: 'Belajar Berkelanjutan', description: 'Mengikuti perkembangan riset AI dan teknologi web terbaru' },
        { name: 'Berpikir Analitis', description: 'Memecah data kompleks menjadi informasi yang bisa ditindaklanjuti' },
        { name: 'Adaptabilitas', description: 'Cepat menguasai framework dan model AI baru' },
        { name: 'Kepemimpinan', description: 'Memimpin tim pengembang dan mengelola proyek lintas fungsi' },
        { name: 'Komunikasi', description: 'Menjelaskan konsep teknis kepada pemangku kepentingan' },
        { name: 'Kerja Sama Tim', description: 'Berkolaborasi dalam tim agile lintas fungsi' },
        { name: 'Keterampilan Riset', description: 'Riset teknis dan validasi masalah berbasis kebutuhan pengguna' },
        { name: 'Agile / Scrum', description: 'Perencanaan sprint, manajemen backlog, dan rilis bertahap' },
        { name: 'Roadmap Produk', description: 'Menyelaraskan target produk, prioritas, dan nilai bagi pengguna' },
        { name: 'Kepemimpinan Lintas Fungsi', description: 'Mengkoordinasikan tim UI/UX, engineering, dan QA' },
    ],
    faqs: [
        {
            question: 'Layanan apa saja yang ditawarkan Nabil Kencana?',
            answer: 'Nabil membangun aplikasi web fullstack dan mobile, meliputi frontend React/Next.js, backend NestJS, Laravel, dan Go, serta aplikasi mobile Flutter.',
        },
        {
            question: 'Teknologi apa yang menjadi fokus utama Nabil?',
            answer: 'Teknologi utama meliputi React, Next.js, Tailwind CSS, Framer Motion, GSAP, dan TypeScript di frontend; NestJS, Laravel, Golang, Java, PHP, dan Node.js di backend; Flutter di mobile; serta PostgreSQL, MySQL, Supabase, dan Firebase untuk basis data.',
        },
        {
            question: 'Apakah Nabil terbuka untuk magang atau kolaborasi?',
            answer: 'Ya, Nabil terbuka untuk kesempatan magang maupun kolaborasi proyek web dan mobile. Hubungi melalui email nabilkencana20@gmail.com atau GitHub dan LinkedIn.',
        },
    ],
};
