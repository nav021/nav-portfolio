"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  const {
    title,
    slug,
    short,
    cover,
    category,
    date,
    tags,
    downloadUrl,
    hasVideo,
  } = project;

  const slugStr =
    typeof slug === "string" ? slug : slug?.current ? slug.current : "";

  const isDownloadable = !!downloadUrl;

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="liquid-card h-full">
        <Link
          href={`/projects/${slugStr}`}
          className="liquid-card-inner group block overflow-hidden relative h-full"
        >
          {/* Cover image */}
          {cover?.asset?.url && (
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={cover.asset.url}
                alt={title}
                fill
                className="object-cover transition-transform duration-500 will-change-transform group-hover:scale-[1.06]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/15 via-transparent to-white/12 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          )}

          {/* Text content */}
          <div className="p-4 space-y-2">
            <div className="text-[11px] uppercase tracking-wide text-slate-200/70 flex justify-between">
              <span>{category}</span>
              <span>{date ? new Date(date).getFullYear() : ""}</span>
            </div>

            <h3 className="text-lg font-medium text-slate-50">{title}</h3>

            {short && (
              <p className="text-sm text-slate-200/85 line-clamp-2">
                {short}
              </p>
            )}

            <div className="flex flex-wrap gap-2 pt-1 items-center">
              {Array.isArray(tags) &&
                tags.slice(0, 3).map((t, i) => (
                  <span
                    key={i}
                    className="text-[11px] px-2 py-0.5 rounded-full bg-white/12 text-slate-100/85"
                  >
                    {t}
                  </span>
                ))}

              {isDownloadable && (
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-300/60">
                  Downloadable
                </span>
              )}

              {hasVideo && (
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-sky-400/20 text-sky-200 border border-sky-300/60">
                  Video
                </span>
              )}
            </div>

            <div className="pt-3 text-sm text-slate-100/75 group-hover:text-white flex items-center gap-1">
              View
              <span className="translate-x-0 group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </div>
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
