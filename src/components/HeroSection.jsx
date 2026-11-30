import React, { useState, useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, FileText, Command, Zap, MapPin, Github, Linkedin } from "lucide-react";

const roles = [
  "Full Stack Web Developer",
  "React.js & Node.js Developer",
  "Scalable Web & RESTful APIs",
  "MCA Graduate & System Architect",
];

const HeroSection = ({ onOpenCommandPalette }) => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [fadeState, setFadeState] = useState(true);

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const photoZoomRef = useRef(null);
  const scrimRef = useRef(null);
  const introTextRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState(false);
      setTimeout(() => {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setFadeState(true);
      }, 300);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = null;

    const updateZoomAnimation = () => {
      rafId = null;
      const stageEl = stageRef.current;
      const photoEl = photoZoomRef.current;
      const scrimEl = scrimRef.current;
      const introEl = introTextRef.current;

      if (!stageEl || !photoEl || !scrimEl || !introEl) return;

      const vh = window.innerHeight || 800;
      const vw = window.innerWidth || 1280;

      // Sticky travel distance is stage height (155vh) minus sticky viewport height (100vh)
      const stageHeight = stageEl.offsetHeight || vh * 1.55;
      const scrollDistance = Math.max(stageHeight - vh, 1);
      const rect = stageEl.getBoundingClientRect();
      const scrolledInStage = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolledInStage / scrollDistance);

      // Size the container square at max(vw, vh) so the 1254x1254 portrait starts as a compact
      // uncropped card at the top and zooms smoothly to ~1:1 native resolution in the background.
      const baseSize = Math.max(vw, vh) * 1.02;
      const cardSize =
        vh < 700
          ? Math.min(vw - 48, 185)
          : vw < 640
          ? Math.min(vw - 48, 200)
          : vw < 1024
          ? 220
          : 240;
      const initialScale = cardSize / baseSize;
      const startY = Math.max(155, (vh - cardSize - 180) / 2 + 48);
      const endY = -Math.max(0, baseSize - vh) * 0.1;

      photoEl.style.width = `${baseSize}px`;
      photoEl.style.height = `${baseSize}px`;

      if (prefersReducedMotion) {
        photoEl.style.transform = `translate3d(-50%, ${startY.toFixed(1)}px, 0) scale(${initialScale.toFixed(4)})`;
        photoEl.style.borderRadius = `${Math.round(24 / initialScale)}px`;
        photoEl.style.opacity = String(1 - progress * 0.8);
        scrimEl.style.opacity = String(progress * 0.78);
        introEl.style.opacity = String(Math.max(0, 1 - progress * 2));
        return;
      }

      // Smooth easeOutCubic curve for scroll-driven zoom
      const eased = 1 - Math.pow(1 - progress, 3);

      const scale = initialScale + eased * (1 - initialScale);
      const translateY = startY + eased * (endY - startY);
      const visualRadius = 24 * (1 - eased);
      const rawRadius = visualRadius / Math.max(scale, 0.1);

      photoEl.style.transform = `translate3d(-50%, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      photoEl.style.borderRadius = `${Math.round(rawRadius)}px`;
      photoEl.style.opacity = String(1 - eased * 0.35);
      photoEl.style.boxShadow =
        eased > 0.75 ? "none" : `0 25px 60px -15px rgba(59, 130, 246, ${(0.28 * (1 - eased)).toFixed(3)})`;

      // Blend into the page background so foreground hero text stays legible
      scrimEl.style.opacity = (eased * 0.76).toFixed(3);

      // Fade out intro label and scroll cue early in the scroll
      const textProgress = Math.min(1, progress / 0.65);
      introEl.style.opacity = (1 - textProgress).toFixed(3);
      introEl.style.transform = `translate3d(0, ${(-28 * textProgress).toFixed(1)}px, 0)`;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateZoomAnimation);
      }
    };

    updateZoomAnimation();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative">
      {/* Compact Sticky Zoom Stage: Unsticks and Scrolls Up Naturally After Zooming */}
      <div ref={stageRef} className="relative h-[155vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none z-0">
          <div
            ref={photoZoomRef}
            className="absolute top-0 left-1/2 overflow-hidden will-change-transform origin-top"
          >
            <img
              src="/projects/Linkedin profile com.png"
              alt="Nithin Gorintala Background"
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600";
              }}
            />
          </div>

          <div
            ref={scrimRef}
            className="absolute inset-0 bg-background/95 opacity-0 transition-none"
          />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-background" />
        </div>

        {/* Opening Intro Overlay (Fades Out as Photo Zooms Into Background) */}
        <div
          ref={introTextRef}
          className="-mt-[100vh] relative z-10 h-screen flex flex-col items-center justify-between pt-24 pb-8 sm:pb-12 px-4 pointer-events-none will-change-transform"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card/75 backdrop-blur-md border border-primary/30 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-primary shadow-sm">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span>Portfolio • Nithin Gorintala</span>
          </div>

          <div className="flex flex-col items-center text-center gap-2.5">
            <h2 className="text-xl sm:text-3xl md:text-4xl font-display uppercase tracking-widest text-foreground drop-shadow-sm">
              Nithin <span className="text-primary">Gorintala</span>
            </h2>
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-muted-foreground">
              Full Stack Web Developer
            </p>
            <div className="mt-1 flex flex-col items-center gap-1 animate-bounce text-primary">
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                Scroll to Explore
              </span>
              <ArrowDown className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Hero Bento Showcase (Glides In Smoothly as Zoom Stage Scrolls Away) */}
      <div className="-mt-[45vh] relative z-10 min-h-screen flex flex-col items-center justify-center px-3 sm:px-4 pt-28 pb-20">
        <div className="container max-w-6xl mx-auto z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {/* Primary Hero Intro Bento Tile */}
            <div className="lg:col-span-8 bento-card p-6 sm:p-8 lg:p-10 text-left flex flex-col justify-between gap-6 relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-5 relative z-10">
                {/* Live Status & Command Pill Row */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-400 text-[10px] sm:text-xs font-mono font-semibold">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    <span className="uppercase tracking-wider">
                      Full Stack Developer • Available for Roles
                    </span>
                  </div>

                  {onOpenCommandPalette && (
                    <button
                      onClick={onOpenCommandPalette}
                      className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/70 hover:bg-secondary border border-border text-[11px] font-mono text-muted-foreground hover:text-foreground transition-all cursor-pointer hover:border-primary/40"
                    >
                      <Command size={12} className="text-primary" />
                      <span>Ctrl + K</span>
                    </button>
                  )}
                </div>

                {/* Main Headline */}
                <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-foreground">
                  <span className="opacity-0 animate-fade-in block sm:inline">Engineering </span>
                  <span className="text-primary opacity-0 animate-fade-in-delay-1 block sm:inline">
                    Full Stack
                  </span>
                  <span className="text-gradient opacity-0 animate-fade-in-delay-2 block">
                    Applications.
                  </span>
                </h1>

                {/* Dynamic Terminal Typer */}
                <div className="p-3 sm:p-3.5 rounded-2xl bg-secondary/50 border border-border/80 max-w-xl font-mono text-xs sm:text-sm flex items-center gap-2">
                  <span className="text-primary font-bold">&gt;</span>
                  <span className="text-muted-foreground text-[10px] sm:text-xs uppercase font-semibold tracking-wider shrink-0">
                    STATUS:
                  </span>
                  <span
                    className={`transition-all duration-300 truncate ${
                      fadeState
                        ? "opacity-100 translate-y-0 text-foreground font-semibold"
                        : "opacity-0 -translate-y-1 text-primary"
                    }`}
                  >
                    {roles[currentRoleIndex]}
                  </span>
                  <span className="animate-pulse text-primary font-bold shrink-0">_</span>
                </div>

                <p className="text-sm sm:text-base text-muted-foreground max-w-2xl opacity-0 animate-fade-in-delay-3 leading-relaxed">
                  Hi, I'm <strong className="text-foreground">Nithin Gorintala</strong> — an MCA graduate and Full Stack Developer. I build modern web apps, responsive React interfaces, and robust RESTful backends using <strong className="text-foreground">React.js</strong>, <strong className="text-foreground">Node.js</strong>, <strong className="text-foreground">Express.js</strong>, and <strong className="text-foreground">MySQL</strong>.
                </p>
              </div>

              {/* Primary Action Buttons */}
              <div className="pt-2 opacity-0 animate-fade-in-delay-4 flex flex-wrap gap-3 items-center relative z-10">
                <a href="#projects" className="cosmic-button flex items-center gap-2 shadow-lg shadow-primary/20 text-xs">
                  <Zap size={14} /> View Projects
                </a>
                <a
                  href="#contact"
                  className="px-5 py-2.5 rounded-full border border-border hover:border-primary/60 bg-secondary/50 hover:bg-secondary text-foreground text-xs font-display uppercase tracking-wider font-semibold transition-all duration-300"
                >
                  Get in Touch
                </a>
                <a
                  href="https://drive.google.com/file/d/1WWkE7GCxTfqfa23S2_mzfkiNl9fZd6w0/view?usp=drive_link"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-full border border-primary/35 hover:border-primary text-primary hover:bg-primary/10 text-xs font-display uppercase tracking-wider font-semibold flex items-center gap-1.5 transition-all duration-300"
                >
                  <FileText size={13} /> Resume <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Right Profile Bento Tile */}
            <div className="lg:col-span-4 bento-card p-5 sm:p-6 flex flex-col justify-between gap-4 group relative overflow-hidden">
              <div className="relative w-full aspect-square max-h-72 mx-auto rounded-2xl overflow-hidden bg-muted border border-border/70">
                <img
                  src="/projects/Linkedin profile com.png"
                  alt="Nithin Gorintala"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={(e) => {
                    e.target.src =
                      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />

                <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-md border border-cyan-500/30 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold text-foreground shadow-sm">
                  💡 Ideas ➔ Code
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <div className="bg-card/90 backdrop-blur-md border border-border/80 px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-mono font-semibold text-foreground">
                      Full Stack Dev
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/60 text-left">
                <div className="flex items-center gap-2 text-xs text-muted-foreground min-w-0">
                  <MapPin size={14} className="text-primary shrink-0" />
                  <span className="truncate font-medium">Hyderabad, India</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href="https://github.com/nithintechie123"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="p-2 rounded-xl bg-secondary/70 hover:bg-primary/15 text-foreground/80 hover:text-primary border border-border/70 transition-colors"
                  >
                    <Github size={14} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/nithin-gorintala"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 rounded-xl bg-secondary/70 hover:bg-primary/15 text-foreground/80 hover:text-primary border border-border/70 transition-colors"
                  >
                    <Linkedin size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bento Metric Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4 sm:mt-5">
            <div className="bento-card p-4 sm:p-5 text-left">
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Education
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-primary">MCA</div>
              <div className="text-xs text-muted-foreground mt-0.5">JNTU Hyderabad • 2025–Present</div>
            </div>

            <div className="bento-card p-4 sm:p-5 text-left">
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Shipping
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-blue-500 dark:text-blue-400">10+</div>
              <div className="text-xs text-muted-foreground mt-0.5">Full Stack & UI Projects</div>
            </div>

            <div className="bento-card p-4 sm:p-5 text-left">
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Experience
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-cyan-600 dark:text-cyan-400">2 Internships</div>
              <div className="text-xs text-muted-foreground mt-0.5">Infosys Springboard & CSIB</div>
            </div>

            <div className="bento-card p-4 sm:p-5 text-left">
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Core Stack
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">Full-Stack</div>
              <div className="text-xs text-muted-foreground mt-0.5">React • Node • Express • MySQL</div>
            </div>
          </div>
        </div>

        <div className="hidden sm:flex mt-10 flex-col items-center animate-bounce">
          <span className="text-[10px] text-muted-foreground mb-1 font-mono uppercase tracking-wider">
            Explore Tracks
          </span>
          <ArrowDown className="h-4 w-4 text-primary" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
