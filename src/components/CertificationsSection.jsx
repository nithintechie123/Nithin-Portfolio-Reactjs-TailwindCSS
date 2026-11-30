import React from "react";
import { Award, ExternalLink, CheckCircle2, ShieldCheck, FileCheck } from "lucide-react";

const certifications = [
  {
    id: 1,
    title: "Full Stack Web Development",
    issuer: "Infosys Springboard",
    date: "2026",
    description:
      "Comprehensive training covering Full Stack Development, React.js, Node.js, Express.js, MySQL, REST APIs, and modern web application architecture.",
    skills: ["React.js", "Node.js", "Express.js", "MySQL", "REST APIs", "JWT"],
    icon: ShieldCheck,
    link: "https://infyspringboard.onwingspan.com/",
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    issuer: "Cyber Solutions & Information Board (CSIB)",
    date: "2026",
    description:
      "Hands-on internship credential in relational database design, backend services, user authentication, and responsive interfaces.",
    skills: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "Backend Integration"],
    icon: Award,
    link: "#timeline",
  },
  {
    id: 3,
    title: "Master of Computer Applications (MCA)",
    issuer: "Jawaharlal Nehru Technological University (JNTU), Hyderabad",
    date: "2025 - Present",
    description:
      "Advanced coursework in Advanced Data Structures, Algorithms, Distributed Database Systems, and Object-Oriented Software Engineering.",
    skills: ["Algorithms", "DBMS", "Software Engineering", "OOPs"],
    icon: FileCheck,
    link: "#timeline",
  },
];

const CertificationsSection = () => {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 px-4 relative"
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 text-left">
          <div>
            <div className="section-eyebrow mb-3">
              <Award size={12} /> Credentials
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Certifications &amp; <span className="text-primary">Achievements</span>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Verified credentials, industry training, and academic milestones backing my engineering foundation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {certifications.map((cert) => {
            const Icon = cert.icon;
            return (
              <div
                key={cert.id}
                className="group bento-card p-6 flex flex-col justify-between text-left relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-2.5 rounded-2xl bg-primary/10 border border-primary/20 text-primary">
                      <Icon size={19} />
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-secondary/70 text-foreground/80 border border-border">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-primary/90 mb-3 font-mono">
                    {cert.issuer}
                  </p>

                  <p className="text-muted-foreground text-xs leading-relaxed mb-5">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cert.skills.map((s) => (
                      <span
                        key={s}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-secondary/75 text-foreground/75 border border-border/70"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {cert.link && (
                    <a
                      href={cert.link}
                      target={cert.link.startsWith("http") ? "_blank" : "_self"}
                      rel="noreferrer"
                      className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1.5"
                    >
                      <CheckCircle2 size={13} className="text-emerald-500" />
                      View Verification
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
