<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=2,11,30&height=170&section=header&text=E-Learning+Platform+📚&fontSize=38&fontColor=fff&animation=twinkling&fontAlignY=35&desc=Full-Stack+Learning+Management+System+%7C+React+%C2%B7+TypeScript+%C2%B7+Vite+%C2%B7+shadcn%2Fui&descAlignY=62&descSize=15" width="100%"/>

<div align="center">

[![TypeScript](https://img.shields.io/badge/TypeScript-97.9%25-3178C6?style=for-the-badge&logo=typescript&logoColor=white)]()
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)]()
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)]()
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)]()
[![Repo](https://img.shields.io/badge/GitHub-Shanthini006-181717?style=for-the-badge&logo=github)](https://github.com/Shanthini006/E-Learning-Platform)

</div>

---

## 📖 About This Project

A **full-featured E-Learning Platform** built with React + TypeScript — complete with user authentication, course browsing, an interactive quiz engine, a learner dashboard, and a separate admin panel. Designed to simulate a production-ready Learning Management System (LMS) with role-based views for students and administrators.

> Built as a full-stack frontend project using the React + Vite + shadcn/ui stack, demonstrating real-world app architecture with auth flows, role-based routing, and modular component design.

---

## ✨ Key Features

| Feature | Component | Description |
|:--------|:----------|:------------|
| 🔐 **Authentication** | `Login.tsx` · `Register.tsx` · `auth.ts` | User login, registration, and session management |
| 🏠 **Home Page** | `Home.tsx` | Landing page with course highlights and CTAs |
| 📊 **Learner Dashboard** | `Dashboard.tsx` | Enrolled courses, progress tracking, activity summary |
| 🃏 **Course Cards** | `CourseCard.tsx` | Browsable course listings with title, duration, and level |
| 🎓 **Course Viewer** | `CourseView.tsx` | Full course content page — lessons, materials, progress |
| 🧠 **Quiz Engine** | `Quiz.tsx` | Interactive quizzes with scoring and result feedback |
| 🛡️ **Admin Panel** | `Admin.tsx` | Course management and user oversight for administrators |
| 📦 **Mock Data Layer** | `mockData.ts` | Seeded courses, users, and quiz data for realistic UI |

---

## 🔧 Tech Stack

| Layer | Technology |
|:------|:-----------|
| **Framework** | React 18 + TypeScript |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS |
| **UI Components** | shadcn/ui (Radix UI primitives) |
| **Auth Logic** | Custom `auth.ts` — session & role management |
| **Routing** | React Router (`NavLink.tsx`, `NotFound.tsx`) |
| **Notifications** | Sonner toast (`sonner.tsx`) |
| **Data** | Mock data layer (`mockData.ts`) |

---

## 🗂️ Key Files

```
E-Learning-Platform/
│
├── App.tsx               # Root component — routing & layout
├── main.tsx              # App entry point
├── Home.tsx              # Landing / home page
│
├── Login.tsx             # User login page
├── Register.tsx          # New user registration
├── auth.ts               # Auth logic — login state, roles, session
│
├── Dashboard.tsx         # Student dashboard — enrolled courses & progress
├── CourseCard.tsx        # Reusable course listing card component
├── CourseView.tsx        # Individual course content viewer
├── Quiz.tsx              # Interactive quiz with scoring
├── Admin.tsx             # Admin panel — course & user management
│
├── mockData.ts           # Seeded mock courses, users & quiz data
├── Header.tsx            # Global navigation header
├── NavLink.tsx           # Navigation link component
├── NotFound.tsx          # 404 page
│
├── index.css             # Global base styles
├── tailwind.config.ts    # Tailwind configuration
├── vite.config.ts        # Vite build config
└── package.json          # Dependencies & scripts
```

---

## 🏗️ App Architecture

```
Auth Layer              Role-Based Routing          Feature Pages
──────────────          ──────────────────          ─────────────────────────
Login.tsx        →      Student View    →           Dashboard.tsx
Register.tsx     →        └── CourseCard.tsx         CourseView.tsx
auth.ts                   └── CourseView.tsx         Quiz.tsx
 (session mgmt)           └── Quiz.tsx
                         Admin View     →           Admin.tsx
                           └── Admin.tsx              (course & user mgmt)
                                │
                           mockData.ts
                         (seeds all data)
```

---

## 👤 User Roles

| Role | Access |
|:-----|:-------|
| **Student** | Home · Browse courses · Enroll · View course content · Take quizzes · Dashboard |
| **Admin** | All student views + Admin panel — manage courses, view all users |

---

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Shanthini006/E-Learning-Platform.git

# 2. Navigate into the project
cd E-Learning-Platform

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

---

## 📦 Scripts

| Command | Description |
|:--------|:------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## 📋 Pages Overview

| Route | Page | Who Can Access |
|:------|:-----|:---------------|
| `/` | `Home.tsx` | Everyone |
| `/login` | `Login.tsx` | Unauthenticated |
| `/register` | `Register.tsx` | Unauthenticated |
| `/dashboard` | `Dashboard.tsx` | Students |
| `/courses` | `CourseCard.tsx` | Students |
| `/courses/:id` | `CourseView.tsx` | Enrolled students |
| `/quiz/:id` | `Quiz.tsx` | Enrolled students |
| `/admin` | `Admin.tsx` | Admins only |

---

## 👩‍💻 Author

<div align="center">

**Shanthini S**
B.Tech – Information Technology · CGPA 8.0
DMI College of Engineering, Chennai

[![LinkedIn](https://img.shields.io/badge/LinkedIn-shanthini06-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/shanthini06)
[![Email](https://img.shields.io/badge/Email-shanthiniuma2005@gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:shanthiniuma2005@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-Shanthini006-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Shanthini006)

</div>

---

## 📄 License

This project is open source under the [MIT License](LICENSE).

---

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=2,11,30&height=100&section=footer&animation=twinkling" width="100%"/>

