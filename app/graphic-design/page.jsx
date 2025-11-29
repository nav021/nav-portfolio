import { client } from "@/lib/sanity.client";
import { projectsByCategoryQuery } from "@/lib/sanity.queries";
import ProjectGrid from "../components/ProjectGrid";

export const revalidate = 60;

export default async function GraphicDesignPage() {
  // This must match the value in your schema options
  const projects = await client.fetch(projectsByCategoryQuery, {
    category: "GRAPHIC",
  });

  return (
    <section className="space-y-8 lg:space-y-10">
      <div className="liquid-panel">
        <div className="liquid-panel-inner p-6 sm:p-8 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-200/70">
            Discipline
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold">
            Graphic Design
          </h1>
          <p className="text-slate-200/85 max-w-2xl text-sm sm:text-base">
            Logos, layouts, posters, and visual design work.
          </p>
        </div>
      </div>

      <ProjectGrid projects={projects} />
    </section>
  );
}
