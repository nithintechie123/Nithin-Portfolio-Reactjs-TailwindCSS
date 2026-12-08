import { ArrowRight, ExternalLink, Github, Search, Filter, Layers, Eye } from "lucide-react";
import React, { useState, useMemo } from "react";
import cn from "../lib/utils";
import govoImage from "../assets/govo nobg.webp";

export const projects = [
  {
    id: 1,
    title: "AI Recipe Generator",
    description:
      "A full-stack web application built on the MERN stack. Users upload photos of ingredients, which the app automatically detects, updates the lists, filters by dietary preferences, and outputs AI-structured recipes.",
    longDescription:
      "Powered by Groq SDK and high-performance LLMs, this application turns photos or fridge ingredient lists into delicious step-by-step recipes, calculated nutritional estimates, and custom cook times.",
    image: "/projects/Ai-Recipe-Thumbnail.png",
    tags: ["React", "Node.js", "MongoDB", "Groq SDK"],
    features: [
      "AI Ingredient Recognition via Groq SDK & LLMs",
      "Dietary Restriction & Allergen Filters (Vegan, Keto, GF)",
      "Saved Recipe Bookmarks with MongoDB storage",
      "Interactive Step-by-Step Cooking Timers",
    ],
    challenges:
      "Optimized LLM prompt chaining and JSON structured outputs to guarantee 100% valid schema generation without hallucinations.",
    demoUrl: "https://ai-recipe-generator-eta.vercel.app/",
    githubUrl: "https://github.com/nithintechie123/ai-recipe-generator",
  },
  {
    id: 2,
    title: "Spotify Clone Application",
    description:
      "A beautiful music streaming UI and landing page app built with React and Tailwind CSS featuring a fluid responsive UI, interactive playback layout, and audio player controls.",
    longDescription:
      "A pixel-perfect, highly responsive clone of Spotify's desktop web player interface. Features customized music playlist views, dynamic search bars, responsive grid album art, and sleek dark mode glassmorphism.",
    image: "/projects/spotify landing page.png",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    features: [
      "Custom Player Controls & Dynamic Progress Bar",
      "Responsive Sidebar Navigation & Category Browsing",
      "Curated Playlist & Album Layout Cards",
      "Modern Dark Theme Glassmorphism UI",
    ],
    challenges:
      "Achieved fluid CSS animations and 60fps scrolling on mobile devices without layout thrashing.",
    demoUrl: "https://nithinspotifyclone.netlify.app",
    githubUrl: "https://github.com/nithintechie123/Spotify-Clone",
  },
  {
    id: 3,
    title: "Govo (Go & Explore)",
    status: "Work in progress",
    description:
      "A collaborative group travel planner built with React, Tailwind CSS, Node.js, and MySQL featuring interactive maps, day-wise itineraries, and shared trip workspaces.",
    longDescription:
      "Govo helps groups plan trips together in one place—featuring secure JWT authentication, role-based trip invitations, OpenStreetMap place discovery with Leaflet pins, day-by-day itineraries, and Cloudinary image uploads.",
    image: govoImage,
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MySQL", "Leaflet"],
    features: [
      "JWT Auth with Rotating Refresh Sessions",
      "Role-Based Trips & Email/Link Invitations",
      "Interactive Leaflet Maps & Place Search",
      "Day-Wise Itinerary Builder & Reordering",
    ],
    challenges:
      "Handled rotating refresh-token race conditions on concurrent requests and built rate-limited geocoding caching for OpenStreetMap search.",
    demoUrl: "https://your-govo-demo-url.vercel.app",
    githubUrl: "https://github.com/nithintechie123/Govo",
  },
];

const ProjectsSection = ({ onSelectProject }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  // Extract all unique tags dynamically
  const allTags = useMemo(() => {
    const tags = new Set();
    projects.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return ["All", ...Array.from(tags)];
  }, []);

  // Filter projects by both search query and active category/tag
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesTag =
        selectedTag === "All" || project.tags.includes(selectedTag);

      return matchesSearch && matchesTag;
    });
  }, [searchQuery, selectedTag]);

  return (
    <section id="projects" className="py-8 sm:py-10 px-4 relative">
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 text-left">
          <div>
            <div className="section-eyebrow mb-3">
              <Layers size={12} /> Selected Builds
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Featured <span className="text-primary">Projects</span>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Production-ready and full-stack applications engineered with clean architecture and responsive design.
          </p>
        </div>

        {/* Bento Search & Filter Toolbar */}
        <div className="bento-card p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
                <Search size={17} />
              </span>
              <input
                type="text"
                placeholder="Search by title or tech stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-border bg-secondary/50 focus:outline-hidden focus:ring-2 focus:ring-primary text-sm text-foreground text-left"
              />
            </div>

            <div className="text-xs text-muted-foreground font-mono">
              Showing <span className="text-foreground font-semibold">{filteredProjects.length}</span> of {projects.length} builds
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-start pt-2 border-t border-border/50">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={cn(
                  "px-3 py-1.5 text-xs font-mono font-semibold rounded-xl border transition-all duration-300 cursor-pointer",
                  selectedTag === tag
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-secondary/50 text-foreground/80 border-border hover:border-primary/50 hover:bg-secondary"
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Project Bento Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bento-card overflow-hidden flex flex-col justify-between text-left relative"
              >
                <div>
                  <div
                    className="h-56 sm:h-60 overflow-hidden relative cursor-pointer bg-muted"
                    onClick={() => onSelectProject?.(project)}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        e.target.src =
                          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />

                    {project.status && (
                      <div className="absolute top-4 left-4 bg-amber-500/15 backdrop-blur-md border border-amber-500/40 px-3 py-1 rounded-full text-[11px] font-mono font-semibold flex items-center gap-1.5 text-amber-600 dark:text-amber-300 shadow-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                        {project.status}
                      </div>
                    )}

                    <div className="absolute top-4 right-4 bg-card/85 backdrop-blur-md border border-border/80 px-3 py-1 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 text-foreground shadow-sm">
                      <Eye size={12} className="text-primary" /> Case Study
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 text-[11px] font-mono font-medium rounded-lg bg-primary/10 text-primary border border-primary/15"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3
                      className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors cursor-pointer"
                      onClick={() => onSelectProject?.(project)}
                    >
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 border-t border-border/50 flex flex-wrap items-center justify-between gap-3 bg-secondary/20">
                  <button
                    onClick={() => onSelectProject?.(project)}
                    className="text-xs font-semibold text-primary hover:underline flex items-center gap-1.5 cursor-pointer"
                  >
                    <Layers size={14} /> Architecture &amp; Details
                  </button>

                  <div className="flex items-center gap-4">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-foreground/80 hover:text-primary transition-colors flex items-center gap-1.5 text-xs font-semibold"
                      >
                        <ExternalLink size={14} /> Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-foreground/80 hover:text-primary transition-colors flex items-center gap-1.5 text-xs font-semibold"
                      >
                        <Github size={14} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bento-card text-center py-12 p-6">
            <Filter className="mx-auto h-10 w-10 text-muted-foreground/60 mb-3" />
            <h3 className="text-lg font-semibold text-foreground">
              No projects found
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              Try adjusting your search query or tag selection.
            </p>
          </div>
        )}

        <div className="mt-10 bento-card p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              Want to explore more codebases &amp; experiments?
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Browse all full-stack repositories, branches, and UI components on GitHub.
            </p>
          </div>
          <a
            href="https://github.com/nithintechie123"
            target="_blank"
            rel="noreferrer"
            className="cosmic-button w-fit shrink-0 inline-flex items-center gap-2"
          >
            View GitHub <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
