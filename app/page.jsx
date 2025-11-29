import { client } from "@/lib/sanity.client";
import { allProjectsQuery } from "@/lib/sanity.queries";
import ProjectGrid from "./components/ProjectGrid";
import Link from "next/link";

export const revalidate = 60;

const pillLinks = [
  { href: "/graphic-design", label: "Graphic Design" },
  { href: "/web-development", label: "Web Development" },
  { href: "/game-development", label: "Game Development" },
];

// Tweak text/details how you like
const timeline = [
  {
    group: "Education",
    items: [
      {
        title: "Camosun College",
        role: "Diploma in Interactive Media Developer",
        period: "Camosun College • Victoria, BC",
        year: "Graduated YEAR", // ← change YEAR
        description:
          "Focused on game development, web development, UI/UX, and interactive media.",
      },
      {
        title: "FEU Institute of Technology",
        role: "BSc in Information Technology",
        period: "Specialization in Animation and Game Development",
        year: "Graduated April 2020",
        description:
          "Built foundations in programming, 3D, and game development workflows.",
      },
    ],
  },
  {
    group: "Experience",
    items: [
      {
        title: "Mediacast Digital Group",
        role: "Internship – Graphic & Layout Designer",
        period: "1040 hours of industry experience",
        year: "Internship",
        description:
          "Created social media banners, e-commerce assets, and marketing mockups with real-world measurements.",
      },
      {
        title: "Dream PC Build and IT Solutions",
        role: "Manager / Graphics Designer / 3D Layout Designer",
        period: "Custom PC company for creators and gamers",
        year: "Work Experience",
        description:
          "Handled client-focused PC builds, branding materials, and 3D layout designs for marketing.",
      },
    ],
  },
];

function TimelineSection() {
  return (
    <section className="space-y-4">
      <div className="liquid-panel">
        <div className="liquid-panel-inner p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-2">
            Education & Experience
          </h2>
          <p className="text-sm text-slate-200/80 max-w-2xl">
            A quick overview of where I studied and the roles that shaped how I
            design, build, and develop games and web experiences.
          </p>

          <div className="mt-6 space-y-8">
            {timeline.map((section) => (
              <div key={section.group}>
                <h3 className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-200/70 mb-3">
                  {section.group}
                </h3>
                <div className="relative pl-4 sm:pl-6">
                  {/* vertical line */}
                  <div className="absolute left-1 sm:left-2 top-0 bottom-0 w-px bg-slate-500/40" />
                  <div className="space-y-6">
                    {section.items.map((item, index) => (
                      <div key={index} className="relative pl-4">
                        {/* dot */}
                        <div className="absolute left-[-0.44rem] sm:left-[-0.25rem] top-1.5 h-3 w-3 rounded-full border border-cyan-300/80 bg-slate-900" />
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <p className="font-semibold text-slate-50">
                              {item.title}
                            </p>
                            <span className="text-[11px] uppercase tracking-wide text-slate-300/70">
                              {item.year}
                            </span>
                          </div>
                          <p className="text-sm text-slate-100/90">
                            {item.role}
                          </p>
                          <p className="text-xs text-slate-300/80">
                            {item.period}
                          </p>
                          {item.description && (
                            <p className="text-sm text-slate-200/80 mt-1">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function HomePage() {
  const projects = await client.fetch(allProjectsQuery);

  return (
    <section className="space-y-10">
      {/* Hero in liquid panel */}
      <div className="liquid-panel">
        <div className="liquid-panel-inner p-6 sm:p-8 space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-200/70">
            Portfolio
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
            Hello, I’m Nav.
          </h1>
          <p className="text-slate-200/85 max-w-2xl">
            I design graphics, build websites, and develop games. Explore my
            work below or jump into a specific discipline.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {pillLinks.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="text-xs sm:text-sm px-3 py-1.5 rounded-full bg-white/10 text-slate-50/90 hover:bg-white/20 transition-colors"
              >
                {p.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline panel */}
      <TimelineSection />

      {/* Projects grid (cards already liquid) */}
      <ProjectGrid projects={projects} />

      
    </section>
  );
}
