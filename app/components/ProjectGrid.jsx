import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }) {
  if (!projects?.length) return <p className="text-white/70">No projects yet.</p>;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => <ProjectCard key={p._id} project={p} />)}
    </div>
  );
}
