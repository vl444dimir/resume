export interface Project {
  id: number
  title: string
  subtitle: string
  repo: string
  description: string
  stack: string[]
  features: string[]
  role: string
  image?: string
  images?: string[]
  imageLabel?: string
  pdf?: string
  starred?: boolean
  privateRepo?: boolean
  demoUrl?: string
  award?: string
}

export function getSortedProjects(): Project[] {
  const priority = [1, 2, 8, 5]
  return [...projects].sort((a, b) => {
    const ia = priority.indexOf(a.id)
    const ib = priority.indexOf(b.id)
    if (ia !== -1 && ib !== -1) return ia - ib
    if (ia !== -1) return -1
    if (ib !== -1) return 1
    return a.id - b.id
  })
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'DalaInfo',
    subtitle: 'Agro Monitoring Platform',
    repo: 'vl444dimir/agroproject',
    description: 'Information-analytical system for monitoring the use of fertilizers and pesticides in Kazakhstan\'s agricultural sector. SPA with role-based access, real-time dashboards, and Excel import/export.',
    stack: ['React 18', 'Ant Design', 'Leaflet', 'Java 21', 'Spring Boot 4', 'PostgreSQL 16', 'Docker', 'JWT'],
    features: [
      'JWT auth with role-based routing (user/employee/admin)',
      'Dashboard with KPI cards, Leaflet map, charts, AI recommendations',
      'Subsidies CRUD with Excel export/import wizard',
      'Harvest tracking with district filtering',
      'Fertilizer/pesticide calculator with localStorage history',
      'Audit event logging with PDF/DOCX/XLSX export',
      'Dual API: real Spring Boot backend + mock json-server',
      'Docker Compose with Nginx production config'
    ],
    role: 'Frontend developer',
    images: ['/images/dalainfo-map.jpg', '/images/dalainfo-dashboard.jpg', '/images/dalainfo-docs.jpg'],
    imageLabel: 'SCREENSHOTS',
    starred: true,
    privateRepo: true
  },
  {
    id: 2,
    title: 'SafeMektep (Senim Safe)',
    subtitle: 'School GPS Tracking System',
    repo: 'TimQRB/trackerschool',
    description: 'Real-time GPS tracking system for schoolchildren using HC02 wearable bracelets and Tumar cards. Web dashboard for schools and admin, plus standalone Senim Safe mobile app (Expo 57 / React Native 0.86) for parents.',
    stack: ['React 18', 'TypeScript', 'React Native (Expo 57)', 'Python 3.12', 'FastAPI', 'PostgreSQL 16 + PostGIS', 'Redis', 'Docker', 'JWT'],
    features: [
      'Real-time tracking on Leaflet map with WebSocket via Redis Pub/Sub',
      'TCP Gateway handling binary protocol from HC02 trackers and Tumar cards',
      'Geofencing with PostGIS point-in-polygon detection and child places',
      'SOS alerts with coordinates/address, 112 emergency dialer, heart rate, SpO2, step tracking',
      'AT Command Web Terminal for serial/USB tracker config',
      'Batch device commands (lesson mode, GPS interval, SMS)',
      'Moderated catalog of children\'s organizations with map, search, and reviews',
      'Parent mobile app (Senim Safe v1.0.14) + school admin panel'
    ],
    role: 'Full-stack developer (frontend + gateway + backend)',
    image: '/images/senimsafe.png',
    imageLabel: 'WEB DASHBOARD',
    starred: true,
    privateRepo: true
  },
  {
    id: 3,
    title: 'JailTracker',
    subtitle: 'Electronic Monitoring System',
    repo: 'TimQRB/jailtrecker',
    description: 'Web-based electronic monitoring system for supervised persons using electronic bracelets. Real-time telemetry, geofencing, and incident detection.',
    stack: ['React 18', 'TypeScript', 'MapLibre GL', 'Leaflet', 'Python 3.12', 'FastAPI', 'PostgreSQL 16', 'Docker', 'WebSocket'],
    features: [
      'Real-time bracelet telemetry ingestion (GPS, battery, pulse, WiFi)',
      'Polygon-based geofencing with incident detection engine',
      'Incidents: GEOZONE_EXIT, WIFI_LOST, PULSE_LOST, LOW_BATTERY',
      'WebSocket real-time map and incident updates',
      'Admin panel tabs: inmates, bracelets, geofences, incidents, users',
      'JWT role-based authentication',
      'Device simulator for testing telemetry scenarios',
      'Alembic database migrations'
    ],
    role: 'Full-stack developer (frontend + backend)',
    image: '/images/jailtracker.png',
    imageLabel: 'MONITORING PANEL',
    privateRepo: true
  },
  {
    id: 5,
    title: 'CyberShield',
    subtitle: 'Agri-Antifraud Hackathon',
    repo: 'vl444dimir/hackathon',
    description: 'Antifraud system for detecting anomalous subsidy applications using satellite NDVI data. Built for CyberShield Hackathon 2026.',
    stack: ['Python (pandas, numpy)', 'Sentinel Hub API', 'Leaflet', 'WFS Geodata', 'HTML/CSS'],
    features: [
      'Fetched 15k+ cadastral field boundaries from government WFS server',
      'NDVI vegetation index via Sentinel Hub Statistical API',
      'Risk scoring: (subsidy_per_ha / mean) × max(0, 1 - NDVI)',
      'Self-contained inspection dashboard for tablets',
      'FRAUD / SUSPICIOUS / CLEAN verdict classification',
      'Offline-capable inspection checklist with photo capture'
    ],
    role: 'Developer (data + frontend + analysis)',
    image: '/images/cybersheid.jpg',
    imageLabel: 'HACKATHON VICTORY',
    pdf: '/images/agro67-pitch.pdf',
    starred: true,
    privateRepo: true,
    award: '1st Place · CyberShield Hackathon 2026'
  },
  {
    id: 6,
    title: 'University Partnerships',
    subtitle: 'Landing Page & Admin Panel',
    repo: 'vl444dimir/landingSKU',
    description: 'Multi-language landing page for Kozybayev University international partnerships with admin panel. Built with Yii 3 framework.',
    stack: ['PHP 8.2', 'Yii 3', 'MySQL', 'Docker', 'Nginx', 'Codeception', 'PSalm'],
    features: [
      'Partner organization cards with individual detail pages',
      'Admin panel with authentication and CRUD for partnerships',
      'Logo upload and file serving',
      'Docker Compose infrastructure (PHP + MySQL + Nginx)',
      'Kazakh locale support (i18n)',
      'Codeception testing, Psalm static analysis'
    ],
    role: 'Frontend + backend developer',
    image: '/images/partners.png',
    privateRepo: true
  },
  {
    id: 7,
    title: 'KU-Course',
    subtitle: 'ML Learning Platform',
    repo: 'Tokud0/ku-course',
    description: 'Web platform for taking Machine Learning courses with role-based access, quizzes, progress tracking, and certificates. Built with Yii3 and FrankenPHP.',
    stack: ['PHP 8.4', 'Yii3', 'PostgreSQL 16', 'Docker Compose', 'FrankenPHP', 'Codeception', 'Psalm', 'HTML/CSS/JS'],
    features: [
      'Role-based access: admin, instructor, student',
      'Course structure: Course → Modules → Lessons (lecture/practice/test)',
      'Code and file attachments to lessons',
      'Quizzes with auto-grading (single/multiple choice, text input)',
      'Progress tracking per course (%)',
      'Certificates on course completion',
      'Lesson discussions with nested replies',
      'Session-based authentication'
    ],
    role: 'Frontend developer + backend bug fixes',
    image: '/images/kucourse.png',
    privateRepo: true
  },
  {
    id: 8,
    title: 'Raduga OEE',
    subtitle: 'Manufacturing OEE Analytics',
    award: '1st Place · AI Industry Hackathon by SKO Hub',
    repo: 'MaximushkaBed/raduga-oee',
    privateRepo: false,
    starred: true,
    demoUrl: 'https://raduga.aican.cloud',
    description: 'Web platform for manufacturing OEE analytics (case by PO Raduga / Arida) that won 1st place at AI Industry Hackathon by SKO Hub. Imports machine CSV telemetry, computes A/P/Q/OEE loss balance, detects hidden slowdowns, and classifies downtime causes using local ML.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Python 3.13', 'FastAPI', 'SQLAlchemy 2', 'PostgreSQL', 'Alembic', 'Local ML (k-means, Naive Bayes)', 'Pytest', 'Vitest', 'Playwright', 'GitHub Actions'],
    features: [
      '1st place winner at AI Industry Hackathon by SKO Hub (PO Raduga / Arida case)',
      'Full A/P/Q/OEE loss balance calculation (plan vs. actual, downtime, slow cycles, scrap) with what-if slowdown simulation',
      'Offline-capable local ML: k-means cycle-mode clustering and Naive Bayes downtime cause classifier with evidence trace',
      'Role-based shift workflows for operators, foremen, and managers with versioned cause decisions and interactive tutorials',
      '447 backend tests (Pytest), 1,112 UI tests (Vitest), 58 Playwright E2E browser scenarios, and GitHub Actions CI/CD',
      'Live production demo deployed at raduga.aican.cloud'
    ],
    role: 'Full-stack developer',
    image: '/images/raduga-oee.png',
    imageLabel: 'SHIFT ANALYTICS'
  }
]
