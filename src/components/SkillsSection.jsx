import React, { useState } from "react";
import cn from "../lib/utils";
import {
  Layout,
  Server,
  Wrench,
  Layers,
  Cpu,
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
    name: "MySQL & Relational DBs",
    category: "backend",
    level: "Proficient",
    iconColor: "#4169E1",
    description: "Relational Modeling, Indexing, Complex Joins, Transactions, Queries",
    tags: ["Database", "SQL"],
  },

  // Languages & Core
  {
    name: "Data Structures & Algos",
    category: "core",
    level: "Proficient",
    iconColor: "#A855F7",
    description: "Arrays, Linked Lists, Trees, Sorting, Searching, Complexity Analysis",
    tags: ["Computer Science"],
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
    name: "Postman API Tooling",
    category: "tools",
    level: "Advanced",
    iconColor: "#FF6C37",
    description: "API testing, Environment configs, Endpoint validation, Mocking",
    tags: ["API Testing"],
  },
  {
    name: "VS Code & Modern IDEs",
    category: "tools",
    level: "Advanced",
    iconColor: "#007ACC",
    description: "Extensions, Debugging, Linting, Productivity Workflows",
    tags: ["Productivity"],
  },
  {
    name: "Payment Gateways (Razorpay)",
    category: "tools",
    level: "Working Knowledge",
    iconColor: "#0C2340",
    description: "Webhook processing, Checkout integration, Transaction flows",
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

  const filteredSkills = skillsData.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 px-4 relative"
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 text-left">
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

        {/* Category Pill Filters */}
        <div className="bento-card p-2.5 flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-2xl transition-all duration-300 font-display uppercase tracking-wider text-[11px] flex items-center gap-2 cursor-pointer",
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

        {/* Skills Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group bento-card p-5 sm:p-6 text-left flex flex-col justify-between relative overflow-hidden"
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
    </section>
  );
};

export default SkillsSection;
