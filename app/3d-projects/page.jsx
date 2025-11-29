import { client } from "@/lib/sanity.client";
import { projectsByCategoryQuery } from "@/lib/sanity.queries";
import ProjectGrid from "../components/ProjectGrid";

export const revalidate = 60;

export default async function ThreeDProjectsPage() {
  const projects = await client.fetch(projectsByCategoryQuery, {
    category: "THREED", // 👈 matches value in schema
  });

  return (
    <section className="space-y-8 lg:space-y-10">
      {/* Hero panel */}
      <div className="liquid-panel">
        <div className="liquid-panel-inner p-6 sm:p-8 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-200/70">
            Discipline
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold">
            3D Projects
          </h1>
          <p className="text-slate-200/85 max-w-2xl text-sm sm:text-base">
            3D modeling, environment work, props, and any real-time or
            rendered 3D pieces I&apos;ve created.
          </p>
        </div>
      </div>

      {/* Grid of 3D projects */}
      <ProjectGrid projects={projects} />
    </section>
  );
}
