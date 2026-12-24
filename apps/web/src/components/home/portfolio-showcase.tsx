"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink, Handshake, Filter } from "lucide-react";
import { ContentImage } from "@/components/shared/content-image";
import { Button } from "@/components/ui/button";
import { resolveProjectDemoUrl } from "@/lib/demos";
import { getProjectImage } from "@/lib/images";
import { FALLBACK_PROJECTS } from "@/lib/fallback-projects";

type Project = {
  id: string;
  title: string;
  slug: string;
  overview: string;
  techStack?: string[];
  liveDemoUrl?: string | null;
  coverImage?: string | null;
  category?: string | null;
  relationshipLabel?: string | null;
  clientName?: string | null;
  industry?: { name: string } | null;
};

const CATEGORIES = [
  "All",
  "Web Development",
  "Applications",
  "E-commerce",
  "Partner Companies",
] as const;

type CategoryType = (typeof CATEGORIES)[number];

export function PortfolioShowcase({ projects: propProjects }: { projects?: Project[] }) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>("All");

  // Merge provided projects with fallback list to ensure all 10 projects/partners exist
  const projectsMap = new Map<string, Project>();
  FALLBACK_PROJECTS.forEach((p) => projectsMap.set(p.slug, p as Project));
  (propProjects || []).forEach((p) => {
    const existing = projectsMap.get(p.slug) || {};
    projectsMap.set(p.slug, { ...existing, ...p });
  });
  const projects = Array.from(projectsMap.values());

  const getCategory = (project: Project) => {
    if (
      project.category === "Partner Companies" ||
      project.relationshipLabel === "Partner Company" ||
      project.clientName === "Partner Company"
    ) {
      return "Partner Companies";
    }
    return project.category || project.industry?.name || "Web Development";
  };

  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === "All") return true;
    const cat = getCategory(project);
    return cat === selectedCategory;
  });

  const getCount = (cat: CategoryType) => {
    if (cat === "All") return projects.length;
    return projects.filter((p) => getCategory(p) === cat).length;
  };

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border bg-surface/80 p-2 shadow-soft backdrop-blur-md">
        <div className="mr-2 hidden items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted sm:flex">
          <Filter className="h-3.5 w-3.5 text-accent" /> Filter:
        </div>
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          const count = getCount(cat);
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted hover:bg-background hover:text-foreground"
              }`}
            >
              {cat === "Partner Companies" && (
                <Handshake className={`h-4 w-4 ${isActive ? "text-primary-foreground" : "text-accent"}`} />
              )}
              {cat}
              <span
                className={`ml-1 rounded-full px-2 py-0.5 text-xs font-bold ${
                  isActive
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-background/80 text-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Partner Companies Banner when filtered or in All */}
      {(selectedCategory === "All" || selectedCategory === "Partner Companies") && (
        <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-900/10 via-surface to-background p-6 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Handshake className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-foreground">Our Partners / Partner Companies</h4>
                <p className="text-xs text-muted">
                  Collaborative technology companies and strategic software partners working alongside MBD Solutions.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 sm:self-auto">
              Verified Technology Partners
            </span>
          </div>
        </div>
      )}

      {/* Projects Grid / Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="space-y-8"
        >
          {filteredProjects.length === 0 ? (
            <div className="rounded-3xl border border-border bg-surface p-12 text-center">
              <p className="text-muted">No portfolio projects found in this category.</p>
            </div>
          ) : (
            filteredProjects.map((project, index) => {
              const demoUrl = resolveProjectDemoUrl(project);
              const category = getCategory(project);
              const isPartner = category === "Partner Companies";
              const isReversed = index % 2 === 1;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`group grid items-center gap-8 overflow-hidden rounded-3xl border ${
                    isPartner
                      ? "border-blue-500/40 bg-gradient-to-b from-surface via-surface to-blue-950/10 shadow-card hover:border-blue-500/60"
                      : "border-border bg-surface shadow-card hover:border-primary/40"
                  } transition-all lg:grid-cols-2`}
                >
                  {/* Image Container */}
                  <div className={`relative h-64 overflow-hidden lg:h-full lg:min-h-[340px] ${isReversed ? "lg:order-last" : ""}`}>
                    <ContentImage
                      src={getProjectImage(project.slug, project.coverImage)}
                      alt={project.title}
                      fill
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-40 transition-opacity group-hover:opacity-60" />

                    {/* Badge top-left */}
                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold shadow-soft backdrop-blur-md ${
                        isPartner
                          ? "bg-blue-600 text-white"
                          : "bg-surface/90 text-primary"
                      }`}>
                        {isPartner ? "Partner Company" : category}
                      </span>
                      {isPartner && (
                        <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow-soft backdrop-blur-md">
                          Official Partner
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-6 md:p-8 lg:p-10">
                    <div className="flex items-center gap-2">
                      <p className={`text-xs font-bold uppercase tracking-[0.2em] ${isPartner ? "text-blue-500" : "text-accent"}`}>
                        {isPartner ? "Our Partner / Partner Company" : category}
                      </p>
                    </div>

                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                      {project.title}
                    </h3>

                    {isPartner && (
                      <p className="mt-1 text-xs font-semibold text-muted">
                        Partner Company • Strategic Tech Partner (Not MBD Owned)
                      </p>
                    )}

                    <p className="mt-3 leading-relaxed text-muted">{project.overview}</p>

                    {/* Tech Stack */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {(project.techStack || []).slice(0, 6).map((tech, i) => (
                        <span
                          key={`${project.id}-tech-${i}`}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap gap-3">
                      {demoUrl && (
                        <Button asChild variant={isPartner ? "accent" : "default"}>
                          <a
                            href={demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2"
                          >
                            {isPartner ? "Visit Partner Website" : "Visit Live Website"}{" "}
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      )}

                      <Button asChild variant="outline">
                        <Link href={`/portfolio/${project.slug}`}>
                          {isPartner ? "Partner Details" : "View Details"}{" "}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.article>
              );
            })
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
