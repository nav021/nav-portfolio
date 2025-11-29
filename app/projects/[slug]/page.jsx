import Image from "next/image";
import { client } from "@/lib/sanity.client";
import { projectBySlugQuery, allProjectsQuery } from "@/lib/sanity.queries";
import { PortableText } from "@portabletext/react";
import ProjectImagesLightbox from "@/app/components/ProjectImagesLightbox";

export const revalidate = 60;

// Custom PortableText styling
const portableComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-slate-100/90 leading-relaxed mb-3">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="text-xl font-semibold mt-4 mb-2">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-lg font-semibold mt-3 mb-2">{children}</h3>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-5 space-y-1 text-slate-100/90 mb-3">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-5 space-y-1 text-slate-100/90 mb-3">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-slate-50">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-slate-100/90">{children}</em>
    ),
  },
};

export async function generateStaticParams() {
  const all = await client.fetch(allProjectsQuery);

  return all
    .map((p) => p?.slug)
    .filter(Boolean)
    .map((slug) => ({ slug }));
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = await client.fetch(projectBySlugQuery(slug));

  if (!project) return <div>Not found</div>;

  const hasVideoFile = !!project.videoFileUrl;
  const hasVideoUrl = !!project.videoUrl;

  return (
    <article className="space-y-8">
      {/* HEADER */}
      <header className="space-y-2">
        <span className="text-[11px] uppercase tracking-wide text-white/60">
          {project.category}
        </span>
        <h1 className="text-3xl sm:text-4xl font-semibold">
          {project.title}
        </h1>
      </header>

      {/* IMAGES (cover + gallery + lightbox) */}
      <ProjectImagesLightbox
        title={project.title}
        cover={project.cover}
        gallery={project.gallery}
      />

      {/* VIDEO (optional) */}
      {(hasVideoFile || hasVideoUrl) && (
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">Gameplay / Preview</h2>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/60 aspect-video">
            {hasVideoFile ? (
              <video
                src={project.videoFileUrl}
                controls
                className="w-full h-full rounded-2xl"
              />
            ) : (
              <iframe
                src={project.videoUrl}
                className="w-full h-full rounded-2xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                title={`${project.title} video`}
              />
            )}
          </div>
        </section>
      )}

      {/* SHORT DESCRIPTION */}
      {project.short && (
        <p className="text-white/85 leading-relaxed">{project.short}</p>
      )}

      {/* LONG BODY */}
      {project.content && (
        <section className="mt-2">
          <PortableText
            value={project.content}
            components={portableComponents}
          />
        </section>
      )}

      {/* LINKS */}
      {project.links?.length > 0 && (
        <div className="pt-4 space-y-1">
          <h3 className="font-medium mb-1">Links</h3>
          <ul className="list-disc list-inside text-white/85">
            {project.links.map((l, i) => (
              <li key={i}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  {l.label || l.url}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* DOWNLOAD */}
      {project.downloadUrl && (
        <div className="pt-4">
          <a
            href={project.downloadUrl}
            download
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium bg-emerald-400/90 text-slate-900 hover:bg-emerald-300 transition-colors shadow-md"
          >
            ⬇ Download Game
          </a>
        </div>
      )}
    </article>
  );
}
