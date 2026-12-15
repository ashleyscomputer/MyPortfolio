import PrivatePreview from "@/components/PrivatePreview";
import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import GithubActivity from "./GithubActivity";
import { BrainCircuit, ExternalLink, FileText, Github, Search } from "lucide-react";
import DriftReveal from "./DriftReveal";
import { projects, type Project } from "@/data/projects";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useNavigate } from "react-router-dom";
import dataAnalyticsImg from "@/assets/data-analytics.png";
import nfcStudentCardImg from "@/assets/nfc-student-card.webp";
import gbvPanicButtonImg from "@/assets/gbv-panic-button.jpg";
import studentPortalImg from "@/assets/student-portal.jpg";
import { revealUp, staggerContainer, viewportOnce } from "@/lib/animations";

const imageMap: Record<string, string> = {
  "data-analytics": dataAnalyticsImg,
  "nfc-student-card": nfcStudentCardImg,
  "gbv-panic-button": gbvPanicButtonImg,
  "student-portal": studentPortalImg,
};

const resolveProjectImage = (image?: string) => {
  if (!image) {
    return undefined;
  }

  return image.startsWith("/") ? image : imageMap[image];
};

type ProjectFilter = "All" | "Web" | "Mobile" | "Data / AI" | "Security";

const filters: ProjectFilter[] = ["All", "Web", "Mobile", "Data / AI", "Security"];

const isRealLink = (href?: string) => Boolean(href && href !== "#");

const ProjectCard = ({ project }: { project: Project }) => {
  const navigate = useNavigate();
  const imageSrc = resolveProjectImage(project.coverImage ?? project.images[0]);
  const realLiveLink = isRealLink(project.links.live) ? project.links.live : undefined;
  const realRepoLink = isRealLink(project.links.repo) ? project.links.repo : undefined;

  return (
    <article tabIndex={-1}
      className="project-card group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      {project.privatePreview ? (
        <a className="block aspect-[864/388] border-b border-white/10" href={`/project/${project.slug}`} aria-label={`View ${project.title}`}><PrivatePreview /></a>
      ) : imageSrc && (
        <a className="block overflow-hidden border-b border-white/10" href={`/project/${project.slug}`} aria-label={`View ${project.title}`}>
          <img width="864" height="388" loading="lazy" src={imageSrc}
            alt={`${project.title} preview`} className={`aspect-[864/388] w-full object-contain bg-black/25 p-2 motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.025]`} />
        </a>
      )}

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg font-semibold leading-tight">{project.title}</h3>
        <p className="line-clamp-2 text-sm leading-5 text-muted-foreground">{project.summary}</p>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Button size="sm" className="rounded-full" onClick={() => navigate(`/project/${project.slug}`)}>
            <FileText className="h-3.5 w-3.5" />
            Details
          </Button>
          {realLiveLink && (
            <Button size="sm" variant="outline" className="rounded-full border-white/15 bg-white/5" asChild>
              <a href={realLiveLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3.5 w-3.5" />
                Live
              </a>
            </Button>
          )}
          {realRepoLink && (
            <Button size="sm" variant="outline" className="rounded-full border-white/15 bg-white/5" asChild>
              <a href={realRepoLink} target="_blank" rel="noopener noreferrer">
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const searchableText = [
        project.title,
        project.summary,
        project.description,
        project.category,
        project.impact ?? "",
        ...project.tech,
        ...(project.tags ?? []),
        ...(project.innovation ?? []),
        ...(project.security ?? []),
        ...(project.proofPoints ?? []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(query);
      const matchesFilter =
        filter === "All" ||
        project.category === filter ||
        (filter === "Data / AI" && project.category === "Data");

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const showDrift = filteredProjects.some(project => project.slug === "drift-car-rental");
  const gallery = filteredProjects.filter(project => project.slug !== "drift-car-rental");
  const browsingAll = !search.trim() && filter === "All";
  const visibleCards = browsingAll && !expanded ? gallery.slice(0, 3) : gallery;

  return (
    <section id="projects" className="relative py-10 sm:py-12">
      <div className="container mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-6"
        >
          <motion.div variants={revealUp} className="mx-auto max-w-3xl text-center">
  
            <h2 className="text-4xl font-black md:text-5xl">Selected projects</h2>
            <GithubActivity />

          </motion.div>

          <motion.div variants={revealUp} className="glass-panel mx-auto max-w-5xl rounded-2xl p-4 md:p-5">
            <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search projects by name, tech, category, or keyword..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-12 rounded-full border-white/10 bg-white/5 pl-10"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {filters.map((item) => (
                  <Button
                    key={item}
                    variant={filter === item ? "default" : "outline"}
                    onClick={() => setFilter(item)}
                    size="sm"
                    className="rounded-full"
                  >
                    {item === "Data / AI" && <BrainCircuit className="h-3.5 w-3.5" />}
                    {item}
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>

          {showDrift && <DriftReveal />}

          <div ref={gridRef} id="project-results" className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleCards.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {browsingAll && gallery.length > 3 && (
            <Button variant="outline" aria-controls="project-results" aria-expanded={expanded} onClick={() => {
              setExpanded(!expanded);
              if (!expanded) requestAnimationFrame(() => {
                const firstNewCard = gridRef.current?.querySelectorAll("article")[3];
                firstNewCard?.focus({ preventScroll: true });
                firstNewCard?.scrollIntoView({ block: "start", behavior: "instant" });
              });
            }}>{expanded ? "Show selected projects" : `Show ${gallery.length - 3} more projects`}</Button>
          )}
          {filteredProjects.length === 0 && (
            <motion.div variants={revealUp} className="py-12 text-center">
              <p className="text-lg text-muted-foreground">
                No projects found. The search query is innocent until proven typo.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;






