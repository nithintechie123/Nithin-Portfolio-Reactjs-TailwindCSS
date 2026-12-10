import React, { useEffect, useRef, useState } from "react";
import { GraduationCap, Briefcase, Calendar, Code2, BookOpen } from "lucide-react";

// Intersection Observer Scroll Fade-In Component
const FadeInSection = ({ children, delay = 0 }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    let observer;
    const currentElement = domRef.current;

    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisible(true);
              if (observer && currentElement) {
                observer.unobserve(currentElement);
              }
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -60px 0px",
        }
      );

      if (currentElement) {
        observer.observe(currentElement);
      }
    }, 150);

    return () => {
      clearTimeout(timer);
      if (observer && currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const educationData = [
  {
    id: 1,
    role: "Master of Computer Applications (MCA)",
    institution: "Jawaharlal Nehru Technological University (JNTUH)",
    duration: "2025 - 2027",
    description:
      "Pursuing MCA with an SGPA of 9.1, focusing on Data Structures, Algorithms, Database Management Systems, OOPS, and SDLC. Secured State 27th rank in the TG-ICET-2025 Entrance Test.",
    tags: ["SGPA: 9.1", "TG-ICET Rank #27", "DSA & DBMS"],
    icon: GraduationCap,
  },
  {
    id: 2,
    role: "Bachelor of Science (MSCS)",
    institution: "Dr B R Ambedkar Open University",
    duration: "2021 - 2024",
    description:
      "Completed Bachelor of Science in Mathematics, Statistics, and Computer Science (MSCS) with a CGPA of 7.95, building strong analytical and programming fundamentals.",
    tags: ["CGPA: 7.95", "MSCS", "CS Fundamentals"],
    icon: BookOpen,
  },
];

const experienceData = [
  {
    id: 1,
    role: "Java Full Stack Developer Intern",
    institution: "Infosys Springboard Virtual Internship 7.0",
    duration: "June 2026 - September 2026",
    description: (
      <>
        Developed a centralized Admin Dashboard using <strong>Spring Boot, React.js, and Spring Security</strong> with RBAC for 100+ products and 20+ vendor accounts. Integrated <strong>Razorpay</strong> with cryptographic signature verification (99.8% reliability) and engineered a Warehouse Management module reducing turnaround time by 35%.
      </>
    ),
    tags: ["Spring Boot", "React.js", "PostgreSQL", "Spring Security", "JWT", "Razorpay"],
    icon: Briefcase,
  },
  {
    id: 2,
    role: "Web Development Intern",
    institution: "Cyber Solutions and Information Board",
    duration: "Mar 2026 - Apr 2026",
    description: (
      <>
        Implemented a responsive service booking platform using <strong>PHP, MySQL, and JavaScript</strong> with dual role-based dashboards supporting 50+ daily requests for 30+ customers and 20+ service workers across 6+ normalized MySQL tables.
      </>
    ),
    tags: ["PHP", "HTML/CSS", "MySQL", "JavaScript", "JWT"],
    icon: Code2,
  },
];

const TimelineTrack = ({ data }) => {
  return (
    <div className="relative pl-12 sm:pl-14 space-y-6">
      {/* Vertical Timeline Spine */}
      <div
        className="absolute left-5 sm:left-5.5 top-5 bottom-5 w-[2px] bg-gradient-to-b from-primary via-primary/45 to-border/20"
        aria-hidden="true"
      />

      {data.map((item, index) => {
        const Icon = item.icon;
        const isCurrent = item.duration.toLowerCase().includes("present") || item.duration.includes("2027");

        return (
          <FadeInSection key={item.id} delay={index * 100}>
            <div className="relative group text-left">
              {/* Timeline Milestone Node on the Spine */}
              <span
                className="absolute -left-12 sm:-left-14 top-5 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-card border-2 border-primary/50 text-primary shadow-md shadow-primary/10 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300 z-10"
              >
                <Icon size={17} />
                {isCurrent && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-card" />
                  </span>
                )}
              </span>

              {/* Horizontal Connector Line from Node to Card */}
              <span
                className="absolute -left-2.5 sm:-left-3 top-10 w-2.5 sm:w-3 h-[2px] bg-primary/35 group-hover:bg-primary transition-colors duration-300"
                aria-hidden="true"
              />

              {/* Timeline Bento Card */}
              <div className="bento-card p-5 sm:p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary/60 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 mb-3">
                  <div className="space-y-0.5">
                    <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.role}
                    </h3>
                    <h4 className="text-xs font-semibold text-muted-foreground font-mono">
                      {item.institution}
                    </h4>
                  </div>

                  <div className="flex items-center gap-1.5 self-start text-[11px] font-mono font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full shrink-0">
                    <Calendar size={11} />
                    <span>{item.duration}</span>
                    {isCurrent && (
                      <span className="relative flex h-2 w-2 ml-0.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-3">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/50">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-secondary/70 text-foreground/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeInSection>
        );
      })}
    </div>
  );
};

const TimelineSection = () => {
  return (
    <section id="timeline" className="py-8 sm:py-10 px-4 relative">
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 text-left">
          <div>
            <div className="section-eyebrow mb-3">
              <Briefcase size={12} /> Engineering Journey
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Experience &amp; <span className="text-primary">Academic Track</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-md">
            Software engineering internships, production full-stack sprints, and Computer Science coursework.
          </p>
        </div>

        {/* Two-Column Timeline Track */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-5">
            <div className="bento-card px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-primary/10 text-primary border border-primary/20 rounded-xl">
                  <Briefcase size={16} />
                </div>
                <h3 className="text-sm font-display uppercase tracking-wider text-foreground font-bold">
                  Internships &amp; Experience
                </h3>
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                {experienceData.length} Roles
              </span>
            </div>
            <TimelineTrack data={experienceData} />
          </div>

          <div className="space-y-5">
            <div className="bento-card px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-primary/10 text-primary border border-primary/20 rounded-xl">
                  <GraduationCap size={16} />
                </div>
                <h3 className="text-sm font-display uppercase tracking-wider text-foreground font-bold">
                  Education &amp; Degrees
                </h3>
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                {educationData.length} Degrees
              </span>
            </div>
            <TimelineTrack data={educationData} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
