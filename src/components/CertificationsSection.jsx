import React from "react";
import { Award, ExternalLink, CheckCircle2, Cloud, Trophy, Users } from "lucide-react";

const certifications = [
  {
    id: 1,
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Certified",
    description:
      "Foundational cloud credential covering AWS core infrastructure, cloud security, IAM, compute, storage, and billing concepts.",
    skills: ["AWS Cloud", "Cloud Security", "IAM", "Core Services"],
    icon: Cloud,
    link: "https://drive.google.com/file/d/1YcZ4S91AyWKveP7-PUR8qL1Sv2P8HWO4/view?usp=drive_link",
  },
  {
    id: 2,
    title: "How Software Teams Actually Work",
    issuer: "Frontlines Edutech (FLM)",
    date: "May 2026",
    description:
      "Industry program covering real-world software engineering collaboration, SDLC workflows, code reviews, and team delivery practices.",
    skills: ["SDLC", "Team Workflows", "Git Collaboration", "Agile"],
    icon: Users,
    link: "https://drive.google.com/file/d/1eZvRsoxebIOVWTRzKu67lo8fT4VKsqHb/view?usp=drive_link",
  },
  {
    id: 3,
    title: "State 27th Rank — TG-ICET 2025",
    issuer: "TG-ICET-2025 Entrance Test",
    date: "Achievement • 2025",
    description:
      "Secured State 27th rank across Telangana in the TG-ICET-2025 state entrance examination for Master of Computer Applications (MCA).",
    skills: ["State Rank #27", "TG-ICET 2025", "MCA Admission"],
    icon: Trophy,
  },
];

const CertificationsSection = () => {
  return (
    <section
      id="certifications"
      className="py-8 sm:py-10 px-4 relative"
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 text-left">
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

                  {cert.link ? (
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
                  ) : (
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
                      <CheckCircle2 size={13} /> Verified Credential
                    </span>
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
