import {
  FaBook,
  FaCar,
  FaClock,
  FaFilePdf,
  FaHeadset,
  FaMagnifyingGlass,
  FaMoneyBill1Wave,
  FaMountainSun,
  FaUserGraduate,
} from 'react-icons/fa6'
import carSellingShot from '../assets/projects/car-selling-platform.webp'
import currencyNoteCover from '../assets/projects/currency-note-recognition.webp'
import libraryShot from '../assets/projects/library-management-system.webp'
import neoCover from '../assets/projects/neo-pdf-toolkit.webp'
import quickQuotaShot from '../assets/projects/quick-quota.webp'
import researchAgentCover from '../assets/projects/research-agent.webp'
import resolveAiShot from '../assets/projects/resolveai-support-platform.webp'
import studentManagementShot from '../assets/projects/student-management-system.webp'
import yalaSafariShot from '../assets/projects/yala-safari.webp'
import type { Project, ProjectCategory } from '../types'

const GH = 'https://github.com/NipunSachintha-NS'

export const categoryLabels: Record<ProjectCategory, string> = {
  ai: 'AI & Agents',
  fullstack: 'Full-Stack',
  frontend: 'Frontend',
  research: 'Research',
}

/**
 * Projects, strongest first. `featured` projects are listed before the rest.
 *
 * Every field except title / tagline / description / categories / tech / icon / links is optional
 * and only rendered when present — add `role`, `challenge`, `image` or `links.demo` as you have them.
 * Screenshots go in src/assets/projects/ (16:10 works best) and are imported like the ones below.
 * `imagePosition` picks which part of the image the wide case-study banner shows (default: top).
 * Photos that need attribution (e.g. Creative Commons) take an `imageCredit`.
 */
export const projects: Project[] = [
  {
    slug: 'resolveai-support-platform',
    title: 'ResolveAI — AI-Powered Customer Support Platform',
    tagline:
      'Multi-tenant support platform where AI answers customers from help articles, then sorts tickets and drafts replies for agents.',
    description:
      'A full-stack customer support platform that many companies can share. Customers ask questions in a help center and get AI answers from the company’s own articles. When a question needs a person it becomes a ticket: AI suggests its category, priority and team and drafts a reply, and a support agent checks it and sends it.',
    categories: ['ai', 'fullstack'],
    featured: true,
    problem:
      'Support teams answer the same questions again and again, while every new ticket has to be read, sorted and answered by hand.',
    solution:
      'A NestJS API and Next.js app where a RAG help assistant answers from published articles, and AI triage and reply drafts speed up agents, with a person reviewing every AI reply before it is sent.',
    features: [
      'AI help assistant that answers from published articles (RAG), shows its sources and streams the answer; if the articles don’t cover a question, it offers a ticket',
      'AI ticket triage: suggested category, priority, team and a one-line summary, without overwriting staff choices',
      'AI reply drafts from the knowledge base and summaries of long conversations, and nothing is sent without an agent',
      'Knowledge base written in Markdown or imported from Markdown, text and PDF files, indexed by a BullMQ pipeline',
      'Hybrid search that merges keyword and vector (pgvector) results with reciprocal rank fusion',
      'Tickets with statuses, priorities, teams, assignment, internal notes and full history; live notifications over WebSockets',
      'Multi-tenant workspaces with Admin, Manager, Agent and Customer roles, an audit log and an analytics dashboard',
      'Short-lived JWTs with rotating refresh tokens, Argon2id passwords and Google sign-in for customers',
      'Docker production stack behind Caddy; GitHub Actions runs lint, type checks, tests and a production smoke test',
    ],
    tech: ['Next.js', 'NestJS', 'TypeScript', 'OpenAI API', 'PostgreSQL + pgvector', 'Prisma', 'Redis + BullMQ', 'Socket.IO', 'Tailwind CSS', 'Docker', 'GitHub Actions'],
    // Laptop photo: Alejandro Escamilla, Unsplash (CC0) via Wikimedia Commons — File:Man_typing_on_laptop_(Unsplash).jpg
    image: resolveAiShot,
    imageAlt: 'ResolveAI landing page on a laptop: "Your docs already know the answer." above an AI-triaged support ticket',
    imagePosition: '50% 12%',
    icon: FaHeadset,
    links: { repo: `${GH}/AI-Powered-Customer-Support-Platform` },
  },
  {
    slug: 'yala-safari',
    title: 'Yala Safari Booking & Operations Platform',
    tagline:
      'Full-stack booking platform and owner ERP for a jeep-safari operator at Yala National Park, with an AI safari assistant.',
    description:
      'Guests can browse safari packages, book a jeep online, look up their reservation and chat with an AI naturalist guide. The owner gets a private ERP dashboard to manage bookings, the jeep fleet, customer inquiries and package pricing.',
    categories: ['fullstack', 'ai'],
    featured: true,
    problem:
      'Guests need a simple way to explore safari packages and reserve a jeep, while the operator needs one place to manage bookings, the fleet, inquiries and pricing.',
    solution:
      'A monorepo of three independently deployable services: a React web app (guest portal and ERP suite), a Laravel REST API secured with Sanctum tokens, and a FastAPI + LangChain AI assistant, with path-filtered CI on GitHub Actions.',
    features: [
      'Safari packages with live pricing',
      'Online jeep booking with a unique reference (e.g. LYS-2026-AB12C) and booking lookup',
      'AI safari assistant that answers wildlife, gate and pricing questions and detects booking intent to pre-fill checkout',
      'Rule-based fallback replies when no OpenAI key is configured',
      'Owner ERP dashboard: confirm bookings, assign jeeps, manage the fleet and edit package prices',
      'Secure staff authentication with Laravel Sanctum',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Laravel', 'Sanctum', 'FastAPI', 'LangChain', 'OpenAI API', 'MySQL / SQLite', 'GitHub Actions'],
    // Laptop photo: Kari Shea, Unsplash (CC0) via Wikimedia Commons — File:Grand_Rapids,_United_States_(Unsplash).jpg
    image: yalaSafariShot,
    imageAlt: 'Yala Safari home page on a laptop: "Witness the Wild Spirit of Yala." with booking buttons over a leopard photo',
    imagePosition: '50% 15%',
    // The home page hero uses this Creative Commons photo, so the screenshot keeps its credit
    imageCredit: {
      label: 'Hero photo',
      author: 'Senthi Aathavan Senthilverl',
      source: 'https://commons.wikimedia.org/wiki/File:Sri_Lankan_leopard_(Panthera_pardus_kotiya).jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      changes: 'cropped and darkened',
    },
    icon: FaMountainSun,
    links: { repo: `${GH}/Yala-Safari` },
  },
  {
    slug: 'car-selling-platform',
    title: 'AutoMart — Car Selling Platform',
    tagline:
      'Full-stack car showroom platform with online card checkout, a staff dashboard and an AI showroom assistant.',
    description:
      'A full-stack web platform for a car showroom in Sri Lanka. Customers browse inspected cars, filter the stock, chat with an AI showroom assistant, book viewings and buy a car online by card. Staff manage cars, photos, customer inquiries and card orders from their own dashboard.',
    categories: ['fullstack', 'ai'],
    featured: true,
    problem:
      'A showroom needs buyers to find and buy cars online, while staff need one place to manage stock, photos, inquiries and card orders.',
    solution:
      'A Next.js frontend backed by a Laravel REST API secured with Sanctum tokens, with PayHere card checkout, Google sign-in and a showroom assistant that answers from the live stock.',
    features: [
      'Inventory search by brand, body type, fuel, transmission and budget',
      'Car pages with photo gallery, full specs, viewing bookings and a WhatsApp enquiry button',
      'AI showroom assistant that answers from live stock, understands Singlish and compares cars (rule-based, no external API)',
      'Customer accounts with email or Google sign-in and password reset',
      'PayHere card checkout: paid orders mark the car Sold, and unpaid orders hold it for 15 minutes',
      'Staff dashboard for cars, photos, inquiries (New → Contacted → Closed) and card orders',
      'Sanctum token auth, staff-only API, rate limiting and PHPUnit feature tests',
    ],
    tech: ['Next.js', 'Laravel', 'TypeScript', 'Tailwind CSS', 'React', 'Laravel Sanctum', 'PayHere', 'SQLite / MySQL', 'PHPUnit'],
    // Laptop photo: Simon Hattinga Verschure, Unsplash (CC0) via Wikimedia Commons — File:Typing_on_a_laptop_(Unsplash).jpg
    image: carSellingShot,
    imageAlt: 'AutoMart home page on a laptop: "Find your car. Buy it online." with car search and body-type shortcuts',
    imagePosition: '50% 10%',
    icon: FaCar,
    links: { repo: `${GH}/Car-Selling-Platform` },
  },
  {
    slug: 'quick-quota',
    title: 'Quick Quota — Screen Time Monitor',
    tagline: 'Application for monitoring and managing digital consumption.',
    description:
      'A Windows application with an intuitive interface for monitoring and managing digital consumption, featuring screen-time tracking, parental controls, time goals and cross-platform integration.',
    categories: ['fullstack'],
    featured: true,
    role: 'Developed the frontend.',
    features: ['Screen-time tracking', 'Parental controls', 'Time goals', 'Cross-platform integration'],
    tech: ['React.js', 'Django', 'MongoDB'],
    image: quickQuotaShot,
    imageAlt: 'Quick Quota home page on an Asus Vivobook laptop',
    imagePosition: '50% 5%',
    // The laptop photo is CC BY-SA, so it is credited on the case study
    imageCredit: {
      label: 'Laptop photo',
      author: 'Gannu03',
      source: 'https://commons.wikimedia.org/wiki/File:Asus_vivobook_S15_i9.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      changes: 'cropped, screenshot added to the screen',
    },
    icon: FaClock,
    links: { repo: `${GH}/Quick-Quota-Web-Application` },
  },
  {
    slug: 'student-management-system',
    title: 'Student Management System',
    tagline: 'Web application for managing students, courses, enrolments and payments.',
    description:
      'A web-based application to efficiently manage student data, with full CRUD operations for students, teachers, courses, batches, enrolments and payments.',
    categories: ['fullstack'],
    features: ['CRUD for students, teachers, courses and batches', 'Enrolment management', 'Payment records'],
    tech: ['React.js', 'Laravel', 'MySQL'],
    // Laptop photo: Pineapple Supply Co., Unsplash (CC0) via Wikimedia Commons — File:Workspace_1_(Unsplash).jpg
    image: studentManagementShot,
    imageAlt: 'Student Management System home dashboard on a laptop, with student, teacher and course totals',
    imagePosition: '50% 37%',
    icon: FaUserGraduate,
    links: { repo: `${GH}/Student-Management-System-Laravel` },
  },
  {
    slug: 'neo-pdf-toolkit',
    title: 'NEO — All-in-One PDF Toolkit',
    tagline:
      'PDF toolkit web app with 23 tools to convert, edit, organize, secure and optimize PDFs right in the browser, behind secure user accounts.',
    description:
      'A full-stack web app that puts 23 PDF tools in one place: converting to and from Office formats and images, merging, splitting and organizing pages, editing, password protection, watermarks, redaction, compression, repair and OCR. Every tool runs in the browser, so documents are never uploaded to a server, while a NestJS API handles sign-up, login and sessions.',
    categories: ['fullstack'],
    problem:
      'Everyday PDF jobs usually mean a different website for each task, and uploading private documents to every one of them.',
    solution:
      'One Next.js app where each tool processes files in the browser with pdf-lib, PDF.js, Tesseract.js and Office-format libraries, backed by a NestJS API for accounts.',
    features: [
      'Word, PowerPoint, Excel and JPG to PDF, and PDF back to Word, PowerPoint, Excel and JPG',
      'Merge PDFs, split them by page ranges, chosen pages or every N pages, and reorder, rotate or delete pages from several PDFs by dragging thumbnails',
      'Edit PDFs (add text, drawings, highlights, white-out and images), rotate and crop pages, and add page numbers',
      'Password protection with AES-256 encryption and print and copy permissions, and unlocking PDFs when you know the password',
      'Text or image watermarks in 9 positions or tiled across the page, with text in any language, including Sinhala',
      'Real redaction: find words or draw boxes, and the page is flattened so the hidden text is removed from the file',
      'Compression in three levels, and repair that rebuilds damaged PDFs or saves each readable page as an image',
      'OCR in 13 languages that makes scanned PDFs searchable, and Scan to PDF from the camera with a document filter',
      'Every tool needs an account: scrypt-hashed passwords, 7-day HTTP-only session cookies and accounts stored in SQLite',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'SQLite', 'pdf-lib', 'PDF.js', 'Tesseract.js', 'Vitest'],
    // Laptop photo: Kari Shea, Unsplash (CC0) via Wikimedia Commons — File:Laptop_and_books_(Unsplash).jpg
    image: neoCover,
    imageAlt: 'NEO home page on a laptop: "All-in-One PDF Toolkit — Fast, Free & Simple" above PDF tool categories',
    imagePosition: '50% 5%',
    icon: FaFilePdf,
    links: { repo: `${GH}/NEO` },
  },
  {
    slug: 'library-management-system',
    title: 'Library Management System',
    tagline: 'Web-based system for managing books and library members.',
    description:
      'A web-based system for managing a library. Users can add, delete and edit books, and create and manage user profiles.',
    categories: ['fullstack'],
    role: 'Developed the frontend interface and implemented backend user authentication and user management.',
    features: ['Book catalogue management (add, edit, delete)', 'User profiles', 'User authentication'],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    // Laptop photo: Norbert Levajsics, Unsplash (CC0) via Wikimedia Commons — File:Laptop_on_a_neat_desk_(Unsplash).jpg
    image: libraryShot,
    imageAlt: 'E-Libro home page on a laptop: "Home to your personal e-library"',
    imagePosition: '50% 12%',
    icon: FaBook,
    links: { repo: `${GH}/E-Libro` },
  },
  {
    slug: 'currency-note-recognition',
    title: 'Sri Lankan Currency Note Recognition',
    tagline: 'Deep-learning research on recognising Sri Lankan currency notes in low-light conditions.',
    description:
      'A research project applying deep learning and computer vision to recognise Sri Lankan currency notes from images captured in low-light conditions.',
    categories: ['research', 'ai'],
    tech: ['Python', 'Deep Learning', 'TensorFlow / Keras', 'OpenCV'],
    image: currencyNoteCover,
    imageAlt: 'Illustration: a currency note photographed in low light is enhanced and recognised by a CNN',
    imagePosition: '50% 45%',
    icon: FaMoneyBill1Wave,
    links: {}, // TODO: add paper, poster or repository link if public
  },
  {
    slug: 'research-agent',
    title: 'Research Agent',
    tagline: 'A ReAct agent that researches a topic on the web and writes a structured report in English or Sinhala.',
    description:
      'A research-analyst agent built with LangGraph’s prebuilt ReAct agent and GPT-4o-mini. It searches the web with DuckDuckGo, analyses multiple sources and produces a well-structured report in English or Sinhala.',
    categories: ['ai'],
    tech: ['Python', 'LangGraph', 'LangChain', 'OpenAI API', 'DuckDuckGo Search'],
    // Photo: Carlos Muza, Unsplash (CC0) via Wikimedia Commons — File:Statistics_on_a_laptop_(Unsplash).jpg
    image: researchAgentCover,
    imageAlt: 'Laptop showing a report dashboard with charts and statistics',
    imagePosition: '50% 10%',
    icon: FaMagnifyingGlass,
    links: { repo: `${GH}/Research-Agent` },
  },
]
