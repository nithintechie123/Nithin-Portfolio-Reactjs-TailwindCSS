import React, { useEffect, useRef, useState } from "react";
import cn from "../lib/utils";
import {
  Layout,
  Server,
  Wrench,
  Layers,
  Cpu,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

const skillsData = [
  // Frontend
  {
    name: "React.js",
    category: "frontend",
    level: "Advanced",
    iconColor: "#61DAFB",
    description: "Hooks, Context API, React Router, Vite, Component Architecture",
    tags: ["Frontend", "UI"],
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    level: "Advanced",
    iconColor: "#F7DF1E",
    description: "Async/Await, Closures, DOM Manipulation, Modules, Event Loop",
    tags: ["Core", "Language"],
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    level: "Advanced",
    iconColor: "#38BDF8",
    description: "Responsive layouts, Dark Mode, Custom Themes, Animation Utilities",
    tags: ["CSS", "Design"],
  },
  {
    name: "HTML5 & CSS3",
    category: "frontend",
    level: "Advanced",
    iconColor: "#E34F26",
    description: "Semantic Markup, Flexbox, Grid, CSS Variables, Animations",
    tags: ["Frontend"],
  },

  // Backend & Databases
  {
    name: "Node.js & Express.js",
    category: "backend",
    level: "Advanced",
    iconColor: "#339933",
    description: "RESTful APIs, Middleware, Server Routing, JWT Authentication, Error Handling",
    tags: ["Backend", "Runtime"],
  },
  {
    name: "REST API Architecture",
    category: "backend",
    level: "Advanced",
    iconColor: "#6DB33F",
    description: "Endpoint Design, JSON Payloads, HTTP Status Codes, Security & Validation",
    tags: ["Backend", "Architecture"],
  },
  {
    name: "Spring Boot & Security",
    category: "backend",
    level: "Proficient",
    iconColor: "#6DB33F",
    description: "RBAC Admin Dashboards, Spring Security, JWT Authentication, PostgreSQL Integration",
    tags: ["Java", "RBAC"],
  },
  {
    name: "MySQL & MongoDB",
    category: "backend",
    level: "Proficient",
    iconColor: "#4169E1",
    description: "Relational Modeling, Indexing, Joins, Mongoose Schemas & CRUD Queries",
    tags: ["SQL", "NoSQL"],
  },

  // Languages & Core
  {
    name: "Python",
    category: "core",
    level: "Proficient",
    iconColor: "#3776AB",
    description: "Problem Solving, Scripting, Data Structures, Object-Oriented Programming",
    tags: ["Language", "Core"],
  },
  {
    name: "OOPS, DSA & SDLC",
    category: "core",
    level: "Proficient",
    iconColor: "#A855F7",
    description: "Object-Oriented Design, Software Development Lifecycle, Arrays, Trees & Complexity",
    tags: ["Fundamentals", "CS"],
  },

  // Tools & DevOps
  {
    name: "Git & GitHub",
    category: "tools",
    level: "Advanced",
    iconColor: "#F05032",
    description: "Version control, Branching workflows, Pull Requests, Code Reviews",
    tags: ["Version Control"],
  },
  {
    name: "Postman, Axios & bcrypt",
    category: "tools",
    level: "Advanced",
    iconColor: "#FF6C37",
    description: "API Testing, HTTP Clients, Environment Configs (dotenv), Password Hashing",
    tags: ["API Tooling", "Security"],
  },
  {
    name: "Vercel, Render & VS Code",
    category: "tools",
    level: "Advanced",
    iconColor: "#007ACC",
    description: "Cloud Deployments, npm Package Workflows, Debugging & Linting",
    tags: ["Deployment", "IDE"],
  },
  {
    name: "Payment Gateways (Razorpay)",
    category: "tools",
    level: "Proficient",
    iconColor: "#0C2340",
    description: "Cryptographic Signature Verification, Checkout Integration & Order Webhooks",
    tags: ["Fintech", "Integration"],
  },
];

const categories = [
  { id: "all", label: "All Skills", icon: Layers },
  { id: "frontend", label: "Frontend", icon: Layout },
  { id: "backend", label: "Backend & DB", icon: Server },
  { id: "core", label: "Languages & CS", icon: Cpu },
  { id: "tools", label: "Tools & APIs", icon: Wrench },
];

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(() => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  });
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(null);

  const filteredSkills = skillsData.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  const maxIndex = Math.max(0, filteredSkills.length - itemsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) setItemsPerView(1);
      else if (window.innerWidth < 1024) setItemsPerView(2);
      else setItemsPerView(3);
    };

    window.addEventListener("resize", updateItemsPerView, { passive: true });
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || maxIndex === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3600);

    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, maxIndex]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setCurrentIndex(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || maxIndex === 0) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (deltaX > 45) handlePrev();
    else if (deltaX < -45) handleNext();
  };

  return (
    <section
      id="skills"
      className="py-8 sm:py-10 px-4 relative"
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 text-left">
          <div>
            <div className="section-eyebrow mb-3">
              <Cpu size={12} /> Tech Stack
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Technical <span className="text-primary">Expertise</span>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            A balanced tech stack honed through full-stack projects, real-world internships, and Computer Science coursework.
          </p>
        </div>

        {/* Continuous Tech Stack Marquee Ribbon */}
        <div className="bento-card py-3 px-2 mb-6 overflow-hidden group">
          <div className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] overflow-hidden">
            <div className="flex w-max gap-3 animate-marquee group-hover:[animation-play-state:paused]">
              {[...skillsData, ...skillsData].map((skill, idx) => (
                <button
                  key={`${skill.name}-${idx}`}
                  type="button"
                  onClick={() => {
                    const targetIndex = skillsData.findIndex((s) => s.name === skill.name);
                    setActiveCategory("all");
                    if (targetIndex >= 0) {
                      setCurrentIndex(Math.min(targetIndex, Math.max(0, skillsData.length - itemsPerView)));
                    }
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/70 hover:bg-primary/15 border border-border/70 hover:border-primary/40 text-xs font-mono text-foreground/90 whitespace-nowrap transition-colors cursor-pointer"
                >
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: skill.iconColor }}
                  />
                  <span>{skill.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter & Carousel Controls Toolbar */}
        <div className="bento-card p-2.5 flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={cn(
                    "px-3.5 py-2 rounded-2xl transition-all duration-300 font-display uppercase tracking-wider text-[11px] flex items-center gap-2 cursor-pointer",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-foreground/75 hover:text-foreground hover:bg-secondary/60"
                  )}
                >
                  <Icon size={14} />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {maxIndex > 0 && (
            <div className="flex items-center gap-1.5 ml-auto pr-1">
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="p-2 rounded-xl bg-secondary/60 hover:bg-secondary border border-border/70 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label={isAutoPlaying ? "Pause carousel" : "Play carousel"}
                title={isAutoPlaying ? "Pause auto-slide" : "Play auto-slide"}
              >
                {isAutoPlaying ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                className="p-2 rounded-xl bg-secondary/60 hover:bg-primary hover:text-primary-foreground border border-border/70 transition-colors cursor-pointer"
                aria-label="Previous skill"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="p-2 rounded-xl bg-secondary/60 hover:bg-primary hover:text-primary-foreground border border-border/70 transition-colors cursor-pointer"
                aria-label="Next skill"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Skills Carousel Viewport */}
        <div
          className="overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex gap-5 transition-transform duration-500 ease-out will-change-transform"
            style={{
              transform: `translateX(calc(-${safeIndex} * (100% + 20px) / ${itemsPerView}))`,
            }}
          >
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                style={{
                  width: `calc((100% - ${(itemsPerView - 1) * 20}px) / ${itemsPerView})`,
                }}
                className="group shrink-0 bento-card p-5 sm:p-6 text-left flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/15 transition-colors pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0 ring-4 ring-secondary"
                        style={{ backgroundColor: skill.iconColor }}
                      />
                      <h3 className="font-bold text-base text-foreground group-hover:text-primary transition-colors truncate">
                        {skill.name}
                      </h3>
                    </div>

                    <span
                      className={cn(
                        "text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border shrink-0",
                        skill.level === "Advanced"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                          : "bg-primary/10 text-primary border-primary/20"
                      )}
                    >
                      {skill.level}
                    </span>
                  </div>

                  <p className="text-muted-foreground text-xs leading-relaxed mb-4">
                    {skill.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/50">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-secondary/70 text-muted-foreground"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Dot Indicators */}
        {maxIndex > 0 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 cursor-pointer",
                  safeIndex === idx
                    ? "w-7 bg-primary"
                    : "w-2 bg-border hover:bg-primary/50"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
