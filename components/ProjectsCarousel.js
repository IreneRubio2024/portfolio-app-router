import Image from "next/image";
import { Button } from "@/components/ui/button";

const ProjectsCarousel = ({ dark = false, projects = [] }) => {
  const caseStudy = projects.find((project) => project.type === "caseStudy");
  const interactiveProjects = projects.filter(
    (project) => project.type === "project",
  );
  const featuredProjects = interactiveProjects.filter((project) => project.featured);
  const otherProjects = interactiveProjects.filter((project) => !project.featured);

  const renderProject = (project) => (
            <article
              key={project.id}
              className={`group overflow-hidden border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${dark ? "bg-[#2e2e2e] border-white/10 hover:border-white/22" : "bg-white border-black/8 hover:bg-[#f5f5f0] hover:border-black/18"}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={`object-cover grayscale transition-[filter,transform] duration-700 group-hover:grayscale-0 group-hover:scale-[1.02] ${project.imagePosition === "top" ? "object-top" : "object-center"}`}
                />
                <div
                  className={`absolute inset-0 ${dark ? "bg-gradient-to-t from-black/20 to-transparent" : "bg-gradient-to-t from-black/15 to-transparent"}`}
                />
              </div>
              <div
                className={`flex flex-col border-t p-8 ${dark ? "border-white/8" : "border-black/10"}`}
              >
                <h3
                  className={`font-display text-xl font-semibold ${dark ? "text-[#F5F7FC]" : "text-[#171717]"}`}
                >
                  {project.name}
                </h3>
                <p
                  className={`font-body mt-4 flex-1 text-base leading-8 ${dark ? "text-white/70" : "text-[#171717]/70"}`}
                >
                  {project.description}
                </p>
                {project.mobileOnly ? (
                  <div className="mt-6">
                    {project.stack && (
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`font-body border px-2 py-0.5 text-sm uppercase tracking-[0.12em] ${dark ? "border-white/12 text-white/65" : "border-black/10 text-[#171717]/70"}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-5 flex items-center gap-4">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=88x88&data=${encodeURIComponent(project.url)}&bgcolor=ffffff&color=000000&margin=2`}
                        alt={`QR code to open ${project.name} on mobile`}
                        className="h-[88px] w-[88px] flex-shrink-0"
                      />
                      <div>
                        <p className={`font-body text-xs uppercase tracking-[0.16em] ${dark ? "text-white/55" : "text-[#171717]/65"}`}>
                          Scan to view on mobile
                        </p>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${project.name} in a new tab`}
                          className={`font-body mt-2 inline-block text-xs uppercase tracking-[0.12em] underline underline-offset-2 ${dark ? "text-white/55" : "text-[#171717]/65"}`}
                        >
                          Open anyway
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                    {project.stack && (
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`font-body border px-2 py-0.5 text-sm uppercase tracking-[0.12em] ${dark ? "border-white/12 text-white/65" : "border-black/10 text-[#171717]/70"}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {[
                        {
                          href: project.url,
                          label:
                            project.urlLabel ??
                            (project.mobileUrl ? "Web app" : "Open project"),
                          aria: `Open ${project.name} in a new tab`,
                        },
                        ...(project.mobileUrl
                          ? [
                              {
                                href: project.mobileUrl,
                                label: "Mobile app",
                                aria: `Open the ${project.name} mobile app in a new tab`,
                              },
                            ]
                          : []),
                        ...(project.repoUrl
                          ? [
                              {
                                href: project.repoUrl,
                                label: "GitHub",
                                aria: `Open the ${project.name} code on GitHub in a new tab`,
                              },
                            ]
                          : []),
                      ].map((link) => (
                        <Button
                          key={link.href}
                          asChild
                          variant="outline"
                          size="default"
                          className={`font-body bg-transparent gap-2 transition-colors ${dark ? "border-white/25 text-white/80 hover:bg-white hover:text-[#191b1e] hover:border-white" : "border-black/20 text-[#171717]/80 hover:bg-[#171717] hover:text-white hover:border-[#171717]"}`}
                        >
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={link.aria}
                          >
                            {link.label}
                          </a>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
  );


  return (
    <section
      id="projects"
      className={`w-full px-4 py-24 sm:px-6 lg:px-8 ${dark ? "bg-[#262626] text-[#F5F7FC]" : "bg-[#FAFAF8] text-[#171717]"}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <h2
            className={`font-display text-xl font-semibold uppercase tracking-[0.28em] sm:text-2xl ${dark ? "text-white/70" : "text-[#171717]/75"}`}
          >
            Projects
          </h2>
        </div>
        {featuredProjects.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {featuredProjects.map(renderProject)}
          </div>
        )}
        {caseStudy && (
          <article
            className={`my-6 overflow-hidden border shadow-sm ${dark ? "border-white/10 bg-[#2e2e2e]" : "border-black/8 bg-[#fffdfa]"}`}
          >
            <div
              className={`grid gap-8 p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10 ${dark ? "text-[#F5F7FC]" : "text-[#171717]"}`}
            >
              <div>
                <Image
                  src={caseStudy.logo}
                  alt="Arbetsformedlingen"
                  width={668}
                  height={134}
                  className="h-auto w-full max-w-[22rem]"
                />
                <p
                  className={`font-body mt-5 text-xs uppercase tracking-[0.2em] ${dark ? "text-white/55" : "text-[#171717]/65"}`}
                >
                  {caseStudy.label}
                </p>
                <h3 className="font-display mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                  {caseStudy.name}
                </h3>
                <p
                  className={`font-body mt-2 text-sm uppercase tracking-[0.16em] ${dark ? "text-white/55" : "text-[#171717]/65"}`}
                >
                  {caseStudy.tagline}
                </p>
                <p
                  className={`font-body mt-5 max-w-2xl text-lg leading-9 ${dark ? "text-white/72" : "text-[#171717]/72"}`}
                >
                  {caseStudy.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {caseStudy.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`font-body border px-3 py-1 text-xs uppercase tracking-[0.16em] ${dark ? "border-white/12 text-white/65" : "border-black/10 text-[#171717]/68"}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div
                className={`border p-6 ${dark ? "border-white/10 bg-[#242424]" : "border-black/8 bg-white"}`}
              >
                <p
                  className={`font-display text-sm uppercase tracking-[0.18em] ${dark ? "text-white/55" : "text-[#171717]/65"}`}
                >
                  Case study snapshot
                </p>
                <div className="mt-5 space-y-5">
                  {caseStudy.sections.map((item) => (
                    <div key={item.title}>
                      <p
                        className={`font-display text-sm uppercase tracking-[0.14em] ${dark ? "text-white/65" : "text-[#171717]/62"}`}
                      >
                        {item.title}
                      </p>
                      <p
                        className={`font-body mt-2 text-base leading-8 ${dark ? "text-white/72" : "text-[#171717]/72"}`}
                      >
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          {otherProjects.map(renderProject)}
        </div>
      </div>
    </section>
  );
};

export default ProjectsCarousel;
