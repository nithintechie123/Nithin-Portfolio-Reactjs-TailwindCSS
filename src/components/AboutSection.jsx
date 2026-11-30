import { Briefcase, Code, MapPin, Sparkles, ArrowUpRight } from "lucide-react";
import React from "react";

const focusAreas = ["Clean Architecture", "RESTful APIs", "Responsive UI", "Relational DBs"];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 sm:py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 text-left">
          <div>
            <div className="section-eyebrow mb-3">
              <Sparkles size={12} /> About Me
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Fundamentals-First <span className="text-primary">Engineering</span>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Building maintainable interfaces and reliable backend systems by understanding how every layer fits together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Primary Story Bento Tile */}
          <div className="lg:col-span-7 bento-card p-6 sm:p-8 text-left flex flex-col justify-between gap-6 relative overflow-hidden">
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                Passionate Web Developer &amp; Tech Creator
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                With hands-on practice, I specialize in creating responsive, accessible, and performant web applications using modern technologies.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                I am an aspiring technology professional who focuses on understanding concepts deeply before applying them in real-world scenarios. Instead of rushing into tools, I prioritize learning fundamentals, exploring how systems work, and gradually building confidence through practice — aiming to grow into a well-rounded developer by continuously learning and improving my technical and analytical skills.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/60 relative z-10">
              <a href="#contact" className="cosmic-button text-xs inline-flex items-center gap-1.5">
                Get in Touch
              </a>
              <a
                href="https://drive.google.com/file/d/1WWkE7GCxTfqfa23S2_mzfkiNl9fZd6w0/view?usp=drive_link"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-full border border-primary/40 text-primary hover:bg-primary/10 transition-colors duration-300 text-xs font-display uppercase tracking-wider font-semibold inline-flex items-center gap-1.5"
              >
                Download CV <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Right Bento Column */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-5">
            {/* Web Development Tile */}
            <div className="bento-card p-6 text-left group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary shrink-0 group-hover:scale-105 transition-transform">
                  <Code className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-foreground mb-1">
                    Web Development
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Creating responsive websites and interactive React applications with clean component architecture and accessible UI.
                  </p>
                </div>
              </div>
            </div>

            {/* Full-Stack Solutioning Tile */}
            <div className="bento-card p-6 text-left group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary shrink-0 group-hover:scale-105 transition-transform">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-foreground mb-1">
                    Full-Stack Solutioning
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Developing robust client-side interfaces and integrating them seamlessly with Node.js, Express, and MySQL APIs.
                  </p>
                </div>
              </div>
            </div>

            {/* Location & Core Focus Pill Tile */}
            <div className="bento-card p-5 text-left flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <MapPin size={14} className="text-primary" />
                  <span>Hyderabad, India • On-site / Hybrid / Remote</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-secondary/70 text-foreground/80 border border-border/70"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
