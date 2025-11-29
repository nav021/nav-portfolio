"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/graphic-design", label: "Graphic Design" },
  { href: "/web-development", label: "Web Development" },
  { href: "/game-development", label: "Game Development" },
  { href: "/3d-projects", label: "3D Projects" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-4 z-30 mb-5 mx-6">
      <div className="liquid-panel">
        <div className="liquid-panel-inner px-4 py-3 sm:px-5 sm:py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6">
          {/* Logo / Name */}
          <Link
            href="/"
            className="font-semibold text-sm sm:text-base leading-tight"
          >
            Nav Portfolio
          </Link>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center sm:justify-end gap-2">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "px-3 py-1 rounded-full text-xs sm:text-sm transition-colors",
                    active
                      ? "bg-white/85 text-slate-900"
                      : "bg-white/10 text-slate-100/85 hover:bg-white/20 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}