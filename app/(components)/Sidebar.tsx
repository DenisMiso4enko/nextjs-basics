"use client";

import { useEffect, useState } from "react";
import { cn } from "../lib/cn";
import Link from "next/link";
import { ChevronLeft, ChevronRight, House, Menu, Rss, SquarePlus, X } from "lucide-react";

export default function Container({ children }: { children: React.ReactNode }) {
  const [isDesktopExpanded, setIsDesktopExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    if (!isMobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileOpen]);

  return (
    <div className="flex w-full">
      {/* Desktop sidebar (md+) */}
      <aside
        className={cn(
          "sticky top-0 hidden h-dvh border-r p-4 md:flex md:flex-col md:gap-4",
          "transition-[width] duration-300 ease-in-out",
          isDesktopExpanded ? "md:w-64" : "md:w-16",
        )}
      >
        <div className="flex justify-between items-center">
          {isDesktopExpanded ? <h1>Sidebar</h1> : <span className="sr-only">Sidebar</span>}
          <button
            onClick={() => setIsDesktopExpanded((v) => !v)}
            aria-label="Toggle sidebar"
          >
            {isDesktopExpanded ? <ChevronLeft /> : <ChevronRight />}
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          <Link className="flex items-center gap-2" href="/">
            {isDesktopExpanded ? <p>Home</p> : <House />}
          </Link>
          <Link className="flex items-center gap-2" href="/blog">
            {isDesktopExpanded ? <p>Blog</p> : <Rss />}
          </Link>
          <Link className="flex items-center gap-2" href="/create">
            {isDesktopExpanded ? <p>Create</p> : <SquarePlus />}
          </Link>
        </nav>
      </aside>

      {/* Mobile header (below md) */}
      <header className="fixed top-0 left-0 right-0 z-30 flex h-14 items-center justify-between border-b border-b-white/80 px-4 backdrop-blur md:hidden">
        <h1 className="font-semibold">My App</h1>
        <button onClick={() => setIsMobileOpen(true)} aria-label="Open menu">
          <Menu />
        </button>
      </header>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-20 bg-black/40 transition-opacity md:hidden",
          isMobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setIsMobileOpen(false)}
      />

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-30 h-dvh w-64 border-r bg-background p-4 transition-transform duration-300 ease-in-out md:hidden",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="mb-4 flex items-center justify-between">
          <h1 className="font-semibold">Menu</h1>
          <button onClick={() => setIsMobileOpen(false)} aria-label="Close menu">
            <X />
          </button>
        </div>
        <nav className="flex flex-col gap-2">
          <Link className="flex items-center gap-2" href="/" onClick={() => setIsMobileOpen(false)}>
            Home <House />
          </Link>
          <Link className="flex items-center gap-2" href="/blog" onClick={() => setIsMobileOpen(false)}>
            Blog <Rss />
          </Link>
          <Link className="flex items-center gap-2" href="/create" onClick={() => setIsMobileOpen(false)}>
            Create <SquarePlus />
          </Link>
        </nav>
      </aside>

      <main className={cn("flex-1", "pt-14 md:pt-0")}>{children}</main>
    </div>
  );
}

