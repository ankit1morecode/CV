import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Mail, Phone, Github, Linkedin, Code2, Trophy, GraduationCap,
  Briefcase, Sparkles, ExternalLink, MapPin, Download, Award, Zap,
  BookOpen, CalendarDays, Building2, TrendingUp,
} from "lucide-react";
import avatar from "@/assets/avatar.jpg";
import coverStaybnb from "@/assets/cover-staybnb.jpg";
import coverSimon from "@/assets/cover-simon.jpg";
import coverConstruction from "@/assets/cover-construction.jpg";
import { SkillsRing } from "@/components/SkillsRing";
import { ProjectDetailDialog, type ProjectDetail } from "@/components/ProjectDetailDialog";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";

const SITE_URL = "https://my-online-story-72.lovable.app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ankit Kumar — Software Developer & Backend Engineer" },
      { name: "description", content: "Portfolio of Ankit Kumar — software developer skilled in MERN stack, Node.js backend, and competitive programming. 500+ LeetCode problems solved." },
      { name: "keywords", content: "Ankit Kumar, software developer, backend engineer, MERN stack, Node.js, React, MongoDB, LeetCode, Codeforces, portfolio, resume, CV" },
      { name: "author", content: "Ankit Kumar" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Ankit Kumar — Software Developer" },
      { property: "og:description", content: "Backend developer & competitive programmer. MERN stack, Node.js, DSA. 500+ LeetCode solved." },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: SITE_URL + "/" },
      { property: "og:site_name", content: "Ankit Kumar — Portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Ankit Kumar — Software Developer" },
      { name: "twitter:description", content: "Backend developer & competitive programmer. MERN stack, Node.js, DSA." },
    ],
    links: [
      { rel: "canonical", href: SITE_URL + "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Ankit Kumar",
          url: SITE_URL,
          jobTitle: "Software Developer",
          description: "Software developer skilled in MERN stack, Node.js backend, and competitive programming.",
          sameAs: [
            "https://github.com/ankit1morecode",
            "https://leetcode.com/u/Ankit1morecode/",
            "https://codeforces.com/profile/ankit1morecode",
          ],
          knowsAbout: ["JavaScript", "TypeScript", "React", "Node.js", "Express", "MongoDB", "Data Structures", "Algorithms", "System Design"],
        }),
      },
    ],
  }),
  component: CV,
});


const projects: ProjectDetail[] = [
  {
    name: "StayBnB",
    tag: "MERN Stack · In Development",
    desc: "Full-stack Airbnb-like platform with JWT auth, property listings, and a booking system. RESTful APIs and optimized MongoDB schemas for a scalable, deploy-ready architecture.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    cover: coverStaybnb,
    role: "Solo build",
    duration: "2025 — ongoing",
    links: [
      { label: "GitHub", href: "https://github.com/ankit1morecode", type: "github" },
    ],
    architecture:
      "Three-tier MERN architecture: a React SPA on the client, an Express REST API in the middle, and MongoDB as the data store. The API is organized by domain (auth, listings, bookings, reviews) with controller → service → model layering. JWT-based stateless auth with httpOnly cookies, role-based middleware for host vs. guest actions, and centralized error handling.",
    challenges: [
      "Designing a booking model that prevents double-bookings under concurrent requests using atomic MongoDB operations.",
      "Implementing secure JWT refresh-token rotation without leaking tokens to client storage.",
      "Building a flexible search & filter pipeline (location, dates, price, amenities) without hammering the database.",
      "Handling image uploads efficiently while keeping bundle and bandwidth low.",
    ],
    apis: ["Cloudinary (image upload)", "Mapbox (geocoding)", "Stripe (planned for payments)"],
    database:
      "Collections: users, listings, bookings, reviews.\n• users — credentials, profile, role (guest/host).\n• listings — host ref, geo coordinates (2dsphere index), amenities, price, photos.\n• bookings — listing + user refs, check-in/out dates, compound index on (listing, dates) to enforce non-overlap.\n• reviews — listing + author refs, rating, text; aggregated rating cached on the listing.",
    performance: [
      "MongoDB indexes on geo coordinates, listing IDs, and booking date ranges.",
      "Pagination + projection on list endpoints to keep payloads small.",
      "React Query for client-side caching and request deduplication.",
      "Lazy-loaded route bundles + image lazy loading for fast first paint.",
    ],
  },
  {
    name: "Simon Says Game",
    tag: "JavaScript · DOM",
    desc: "Interactive browser-based memory game built with vanilla JS and DOM manipulation. Dynamic UI updates and logic-driven gameplay for an engaging user experience.",
    tech: ["JavaScript", "HTML", "CSS"],
    cover: coverSimon,
    role: "Solo project",
    duration: "2024",
    links: [
      { label: "GitHub", href: "https://github.com/ankit1morecode", type: "github" },
    ],
    architecture:
      "Single-page vanilla JS app with a clean separation between game state, render layer, and input handling. No frameworks — just event listeners, a sequence array, and CSS transitions for feedback.",
    challenges: [
      "Replaying the growing sequence with precise timing without blocking the UI.",
      "Preventing input during the computer's turn while keeping the UI responsive.",
      "Reset and game-over states that don't leave stale timers around.",
    ],
    performance: [
      "Pure DOM updates — zero virtual DOM overhead.",
      "CSS-driven animations instead of JS-driven for 60fps highlights.",
    ],
  },
  {
    name: "Construction Site Management System",
    tag: "Full Stack · Web App",
    desc: "End-to-end platform to manage construction sites — track workers, materials, daily progress, and expenses with role-based dashboards for admins, site engineers, and supervisors.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind", "JWT"],
    cover: coverConstruction,
    role: "Solo build",
    duration: "2025",
    links: [
      { label: "Live Site", href: "http://ci-90fb1f1ddc0a4a6b9b2561d32d33a983.ecs.ap-northeast-1.on.aws/", type: "live" },
      { label: "GitHub", href: "https://github.com/ankit1morecode", type: "github" },
    ],
    architecture:
      "MERN-based multi-role system. React frontend with protected routes per role (Admin, Engineer, Supervisor, Worker). Express REST API split by domain — sites, workers, attendance, inventory, expenses, reports. MongoDB stores transactional site data with references between sites, users, and daily logs. JWT auth with role-based middleware gates every sensitive endpoint.",
    challenges: [
      "Modeling attendance + daily progress logs so reports aggregate quickly across months without scanning every document.",
      "Designing a permission matrix so engineers see only their assigned sites while admins get a global view.",
      "Inventory reconciliation — handling concurrent material check-in/check-out without negative stock.",
      "Exporting site-wise expense and progress reports in a clean, printable layout.",
    ],
    apis: ["Cloudinary (site photo uploads)", "Chart.js (progress & expense charts)"],
    database:
      "Collections: users, sites, attendance, materials, expenses, dailyLogs.\n• users — role, assigned sites.\n• sites — name, location, client, status, assigned engineer.\n• attendance — worker + site refs, date, hours, indexed on (site, date).\n• materials — site ref, item, qty in/out, running balance.\n• expenses — site ref, category, amount, date.\n• dailyLogs — site ref, progress notes, photos, weather.",
    performance: [
      "Compound indexes on (site, date) for attendance and daily logs to keep report queries fast.",
      "Aggregation pipelines for monthly site summaries instead of client-side rollups.",
      "Lazy-loaded role dashboards and code-split routes for a lighter initial bundle.",
      "Image compression + lazy loading for site progress photos.",
    ],
  },
];

type TimelineItem = {
  icon: typeof GraduationCap;
  date: string;
  title: string;
  org: string;
  note: string;
  stats?: { label: string; value: string; hint?: string }[];
  location?: string;
  coursework?: string[];
};

const timeline: TimelineItem[] = [
  {
    icon: GraduationCap,
    date: "2023 — 2027",
    title: "B.E. Electronics & Communication Engineering",
    org: "Chandigarh University",
    location: "Mohali, Punjab",
    note: "Building a strong CS foundation alongside core ECE — focused on systems, algorithms, and shipping real software.",
    coursework: ["Data Structures & Algorithms", "Operating Systems", "DBMS", "Computer Networks", "OOP"],
    stats: [
      { label: "CGPA", value: "7.82", hint: "Cumulative" },
      { label: "Sem 2", value: "7.96", hint: "SGPA" },
      { label: "Sem 1", value: "7.70", hint: "SGPA" },
    ],
  },
  {
    icon: Trophy,
    date: "2024",
    title: "2nd Runner-Up — Technovation Hackathon",
    org: "Amity University",
    note: "Built a full-stack prototype end-to-end with a small team under a 24-hour window.",
  },
  {
    icon: Sparkles,
    date: "Now",
    title: "Open to Summer 2026 Internship",
    org: "Backend / Full-stack roles",
    note: "Looking to ship real product code alongside a strong team.",
  },
];

const achievements = [
  { icon: Award, text: "Internship Offer — Hash Softwares, Mohali (Apr 2026) · Project-based technical internship coordinated via CU's Division of Technical Training" },
  { icon: Trophy, text: "2nd Runner-Up — Technovation Hackathon (Amity University)" },
  { icon: Code2, text: "500+ problems solved on LeetCode · 50+ contests across LeetCode & Codeforces" },
  { icon: Award, text: "Exceptional Performance & Star Coder Badges — Chandigarh University" },
  { icon: Sparkles, text: "Active CP31 Sheet solver (TLE Eliminators)" },
];

function CV() {
  const [activeProject, setActiveProject] = useState<ProjectDetail | null>(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ProjectDetailDialog project={activeProject} open={!!activeProject} onOpenChange={(o) => !o && setActiveProject(null)} />
      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, oklch(0.70 0.16 200 / 0.15), transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.60 0.18 250 / 0.15), transparent 50%)" }} />
        <nav className="relative mx-auto flex max-w-none items-center justify-between gap-4 px-8 sm:px-12 lg:px-20 py-6">
          <span className="font-display text-lg font-bold tracking-tight">AK<span className="text-primary">.</span></span>
          <div className="hidden gap-8 text-sm text-muted-foreground md:flex">
            <a href="#about" className="transition-smooth hover:text-foreground">About</a>
            <a href="#experience" className="transition-smooth hover:text-foreground">Experience</a>
            <a href="#skills" className="transition-smooth hover:text-foreground">Skills</a>
            
            <a href="#projects" className="transition-smooth hover:text-foreground">Projects</a>
            <a href="#contact" className="transition-smooth hover:text-foreground">Contact</a>
          </div>
          <button
            type="button"
            onClick={() => alert("Resume will be available here soon!")}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-[1.03]"
          >
            <Download className="h-4 w-4" /> Download CV
          </button>
        </nav>

        <div className="relative mx-auto grid max-w-none items-center gap-12 px-8 sm:px-12 lg:px-20 pb-24 pt-12 md:grid-cols-[1fr_auto] md:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
              Open to Summer 2026 Internships
            </span>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl">
              Ankit <span>Kumar</span>
            </h1>
            <p className="mt-4 text-xl text-muted-foreground sm:text-2xl">
              Backend-leaning Software Developer · MERN · DSA
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              I build scalable web apps end-to-end and sharpen my craft daily through competitive programming. Currently pursuing B.E. at Chandigarh University.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-[1.03]">
                <Mail className="h-4 w-4" /> Get in Touch
              </a>
              <a href="https://github.com/ankit1morecode" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-smooth hover:bg-card">
                <Github className="h-4 w-4" /> View GitHub
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> India</span>
              <span className="inline-flex items-center gap-1.5"><Phone className="h-4 w-4" /> 9634039828</span>
            </div>
          </div>
          <div className="relative mx-auto">
            <div className="absolute -inset-4 rounded-full bg-gradient-accent opacity-30 blur-2xl" />
            <img src={avatar} alt="Ankit Kumar" className="relative h-56 w-56 rounded-full border-4 border-border object-cover shadow-glow sm:h-64 sm:w-64" />
          </div>
        </div>

        {/* Now strip */}
        <div className="relative border-y border-border bg-card/30 backdrop-blur">
          <div className="mx-auto flex max-w-none flex-wrap items-center gap-x-6 gap-y-2 px-8 py-3 text-xs sm:px-12 lg:px-20">
            <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
              <Zap className="h-3.5 w-3.5" /> Currently
            </span>
            <span className="text-muted-foreground">Building <span className="text-foreground">StayBnB</span></span>
            <span className="text-border">·</span>
            <span className="text-muted-foreground">Grinding <span className="text-foreground">CP31</span> sheet</span>
            <span className="text-border">·</span>
            <span className="text-muted-foreground">Last updated <span className="text-foreground">{new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span></span>
          </div>
        </div>
      </header>

      {/* About */}
      <Section id="about" icon={Briefcase} title="Career Objective">
        <p className="text-lg leading-relaxed text-muted-foreground">
          Aspiring Software Developer skilled in backend development and Data Structures & Algorithms, seeking a <span className="text-foreground font-medium">Summer 2026 internship</span> to build scalable web applications and contribute to real-world product development.
        </p>
      </Section>

      {/* Experience / Education Timeline */}
      <Section id="experience" icon={GraduationCap} title="Experience & Education">
        <ol className="relative ml-2 space-y-6 border-l-2 border-border pl-6">
          {timeline.map((item, idx) => {
            const { icon: Icon, date, title, org, note, stats, location, coursework } = item;
            const isEducation = !!stats;
            return (
              <Reveal as="li" key={title} delay={idx * 80} className="relative">

                <span className="absolute -left-[34px] flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-background text-primary">
                  <Icon className="h-3 w-3" />
                </span>

                {isEducation ? (
                  <div className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-smooth hover:border-primary/40">
                    {/* Accent header */}
                    <div className="relative border-b border-border bg-gradient-accent/10 p-5 sm:p-6">
                      <div className="absolute inset-0 bg-gradient-accent opacity-[0.07]" />
                      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-4">
                          <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl border border-primary/30 bg-background/80 text-primary shadow-glow backdrop-blur">
                            <GraduationCap className="h-6 w-6" />
                          </span>
                          <div>
                            <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-accent">
                              <Sparkles className="h-3 w-3" /> Education
                            </p>
                            <h3 className="mt-1.5 font-display text-lg font-bold leading-snug sm:text-xl">{title}</h3>
                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                              <span className="inline-flex items-center gap-1.5 font-medium text-foreground/90">
                                <Building2 className="h-3.5 w-3.5 text-primary" /> {org}
                              </span>
                              {location && (
                                <span className="inline-flex items-center gap-1.5">
                                  <MapPin className="h-3.5 w-3.5" /> {location}
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1.5">
                                <CalendarDays className="h-3.5 w-3.5" /> {date}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="space-y-5 p-5 sm:p-6">
                      <p className="text-sm leading-relaxed text-foreground/80">{note}</p>

                      {coursework && (
                        <div>
                          <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            <BookOpen className="h-3.5 w-3.5 text-primary" /> Key Coursework
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {coursework.map((c) => (
                              <span key={c} className="rounded-md border border-border bg-background/60 px-2.5 py-1 text-xs text-foreground/85 transition-smooth hover:border-primary/40 hover:text-foreground">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {stats && (
                        <div>
                          <p className="mb-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            <TrendingUp className="h-3.5 w-3.5 text-primary" /> Academic Performance
                          </p>
                          <div className="grid grid-cols-3 gap-2.5">
                            {stats.map((s, i) => (
                              <div
                                key={s.label}
                                className={`relative overflow-hidden rounded-lg border p-3 text-center ${
                                  i === 0
                                    ? "border-primary/40 bg-gradient-accent/10"
                                    : "border-border bg-background/60"
                                }`}
                              >
                                {i === 0 && <div className="absolute inset-0 bg-gradient-accent opacity-10" />}
                                <p className="relative text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                  {s.label}
                                </p>
                                <p className={`relative mt-1 font-display text-2xl font-bold leading-none ${i === 0 ? "text-gradient" : "text-foreground"}`}>
                                  {s.value}
                                  <span className="ml-0.5 text-xs font-medium text-muted-foreground">/10</span>
                                </p>
                                {s.hint && <p className="relative mt-1 text-[10px] text-muted-foreground">{s.hint}</p>}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-border bg-card p-5 shadow-card transition-smooth hover:border-primary/40">
                    <p className="text-xs font-medium uppercase tracking-wider text-accent">{date}</p>
                    <h3 className="mt-1 text-base font-semibold">{title}</h3>
                    <p className="text-sm text-muted-foreground">{org}</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/80">{note}</p>
                  </div>
                )}
              </Reveal>
            );
          })}
        </ol>
      </Section>


      {/* Skills */}
      <Section id="skills" icon={Code2} title="Technical Skills">
        <p className="-mt-4 mb-6 max-w-2xl text-muted-foreground">
          The languages, frameworks, and tools I reach for — flowing across the screen so you can scan at a glance.
        </p>
        <SkillsRing />
      </Section>


      {/* Projects */}
      <Section id="projects" icon={Sparkles} title="Projects">
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, idx) => (
            <Reveal key={p.name} delay={idx * 120}>
            <button
              type="button"
              onClick={() => setActiveProject(p)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-left shadow-card transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >

              {p.cover && (
                <div className="relative aspect-[16/8] w-full overflow-hidden bg-muted">
                  <img
                    src={p.cover}
                    alt={`${p.name} cover`}
                    loading="lazy"
                    width={1280}
                    height={640}
                    className="h-full w-full object-cover transition-smooth group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-smooth group-hover:text-primary" />
                </div>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-accent">{p.tag}</p>
                {(p.role || p.duration) && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {[p.role, p.duration].filter(Boolean).join(" · ")}
                  </p>
                )}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">{t}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-primary opacity-0 transition-smooth group-hover:opacity-100">
                    View details →
                  </span>
                  {p.links && p.links.length > 0 && (
                    <div className="flex gap-2">
                      {p.links.map((l) => (
                        <span
                          key={l.href}
                          onClick={(e) => { e.stopPropagation(); window.open(l.href, "_blank", "noreferrer"); }}
                          className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs text-muted-foreground transition-smooth hover:border-primary/40 hover:text-foreground"
                        >
                          {l.type === "github" ? <Github className="h-3 w-3" /> : <ExternalLink className="h-3 w-3" />}
                          {l.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </button>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Achievements */}
      <Section id="achievements" icon={Trophy} title="Achievements">
        <div className="grid gap-3 sm:grid-cols-2">
          {achievements.map(({ icon: Icon, text }, idx) => (
            <Reveal key={text} delay={idx * 70}>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-card transition-smooth hover:border-primary/40">
                <div className="rounded-lg bg-primary/10 p-2 text-primary"><Icon className="h-5 w-5" /></div>
                <p className="text-sm text-foreground/90">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-none px-8 sm:px-12 lg:px-20 py-20">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-card sm:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-accent opacity-20 blur-3xl" />
          <h2 className="text-3xl font-bold sm:text-4xl">Let's build something <span className="text-gradient">together</span>.</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            I'm actively looking for a Summer 2026 internship. Drop a message below or reach me directly — I read everything.
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
            <ContactForm />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <ContactLink href="mailto:ankitsafeid@gmail.com" icon={Mail} label="Email" value="ankitsafeid@gmail.com" />
              <ContactLink href="https://github.com/ankit1morecode" icon={Github} label="GitHub" value="ankit1morecode" />
              <ContactLink href="https://linkedin.com/in/ankkkiit" icon={Linkedin} label="LinkedIn" value="ankkkiit" />
              <ContactLink href="https://leetcode.com/u/Ankit1morecode" icon={Code2} label="LeetCode" value="Ankit1morecode" />
              <ContactLink href="https://codeforces.com/profile/ankit1morecode" icon={Code2} label="Codeforces" value="ankit1morecode" />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Ankit Kumar · Built from scratch, hosted on the edge.
      </footer>
    </div>
  );
}

function Section({ id, icon: Icon, title, children }: { id: string; icon: React.ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-none px-8 sm:px-12 lg:px-20 py-16">
      <Reveal>
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2 text-primary"><Icon className="h-5 w-5" /></div>
          <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        </div>
      </Reveal>
      <Reveal delay={120}>{children}</Reveal>
    </section>
  );
}

function ContactLink({ href, icon: Icon, label, value }: { href: string; icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-3 rounded-lg border border-border bg-background/50 p-4 transition-smooth hover:border-primary/40 hover:bg-background">
      <div className="rounded-md bg-primary/10 p-2 text-primary transition-smooth group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium text-foreground">{value}</p>
      </div>
    </a>
  );
}
