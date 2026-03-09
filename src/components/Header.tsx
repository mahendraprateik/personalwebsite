"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "About", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="mx-auto max-w-[640px] px-6 py-8 flex flex-wrap items-center justify-between gap-4">
      <Link
        href="/"
        style={{ fontFamily: "'DM Serif Display', serif", color: "#1a1816" }}
        className="text-lg hover:opacity-70 transition-opacity"
      >
        Prateik Mahendra
      </Link>

      <nav className="flex items-center gap-1">
        {navLinks.map(({ label, href }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="px-3 py-1.5 text-sm rounded-full transition-colors"
              style={{
                fontFamily: "'DM Mono', monospace",
                color: isActive ? "#1a1816" : "#7a7670",
                backgroundColor: isActive ? "#e8e5df" : "transparent",
              }}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
