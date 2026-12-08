import React from "react";
import { Github, GitPullRequest, Star, Code2, Sparkles } from "lucide-react";

const GitHubStats = () => {
  return (
    <section className="py-7 sm:py-8 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Bento CTA Tile */}
          <div className="lg:col-span-5 bento-card p-7 sm:p-8 text-left flex flex-col justify-between gap-6 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-56 h-56 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="space-y-3 relative z-10">
              <div className="section-eyebrow">
                <Github size={12} /> Open Source &amp; Activity
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Continuous Learning &amp; GitHub Highlights
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                I actively build full-stack web applications, write modular clean code, and explore modern frameworks. Check out my repositories and active branches.
              </p>
            </div>

            <div className="pt-2 relative z-10">
              <a
                href="https://github.com/nithintechie123"
                target="_blank"
                rel="noreferrer"
                className="cosmic-button inline-flex items-center gap-2"
              >
                <Github size={15} />
                Explore @nithintechie123
              </a>
            </div>
          </div>

          {/* Right Bento 2x2 Metrics */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5">
            <div className="bento-card p-5 sm:p-6 flex flex-col justify-between text-left">
              <div className="flex items-center justify-between text-primary mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  Public Repos
                </span>
                <Code2 size={18} />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
                  12+
                </div>
                <span className="text-xs text-muted-foreground mt-1 block">
                  Full Stack &amp; Frontend
                </span>
              </div>
            </div>

            <div className="bento-card p-5 sm:p-6 flex flex-col justify-between text-left">
              <div className="flex items-center justify-between text-primary mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  Top Languages
                </span>
                <Sparkles size={18} />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
                  JS / Java
                </div>
                <span className="text-xs text-muted-foreground mt-1 block">
                  React, Node, SQL
                </span>
              </div>
            </div>

            <div className="bento-card p-5 sm:p-6 flex flex-col justify-between text-left">
              <div className="flex items-center justify-between text-primary mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  Internships
                </span>
                <GitPullRequest size={18} />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
                  2 Completed
                </div>
                <span className="text-xs text-muted-foreground mt-1 block">
                  Infosys &amp; CSIB
                </span>
              </div>
            </div>

            <div className="bento-card p-5 sm:p-6 flex flex-col justify-between text-left">
              <div className="flex items-center justify-between text-primary mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  Code Quality
                </span>
                <Star size={18} />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
                  100%
                </div>
                <span className="text-xs text-muted-foreground mt-1 block">
                  Modular &amp; Responsive
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubStats;
