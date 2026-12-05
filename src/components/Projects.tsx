import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, type AssetSpec, type ProjectItem } from '../data/portfolioData';
import { AssetSlot } from './AssetSlot';
import { EditorialSectionHeader } from './EditorialSectionHeader';
import { ArrowUpRightIcon, LockIcon } from './Icons';
import { ImageLightbox, type LightboxItem } from './ImageLightbox';
import { JarvisArchitecture } from './JarvisArchitecture';

gsap.registerPlugin(ScrollTrigger);

function ProjectActions({ project }: { project: ProjectItem }) {
  if (project.isPrivate) {
    return (
      <div className="project-actions">
        <span
          className="btn btn-awaiting"
          aria-label="Private Windows desktop project — no public web demo or repository"
        >
          <LockIcon />
          <span>Private Project — Local Windows Desktop</span>
        </span>
      </div>
    );
  }

  if (project.isInDevelopment) {
    return (
      <div className="project-actions">
        <span className="project-wip-status" aria-label="Project status: In Progress">
          <span className="project-wip-status__dot" aria-hidden="true" />
          <span>Status: {project.statusLabel}</span>
        </span>
      </div>
    );
  }

  if (!project.demoUrl && !project.repoUrl) {
    return null;
  }

  return (
    <div className="project-actions">
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          <span>Live Demo</span>
          <ArrowUpRightIcon />
        </a>
      )}

      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          <span>Public Repository</span>
          <ArrowUpRightIcon />
        </a>
      )}
    </div>
  );
}

function ProjectMetaColumn({ project }: { project: ProjectItem }) {
  if (project.isInDevelopment) {
    return (
      <div className="project-details">
        <p className="project-summary">{project.summary}</p>
        <p className="project-overview">{project.overview}</p>
        <ProjectActions project={project} />
      </div>
    );
  }

  return (
    <div className="project-details">
      <p className="project-summary">{project.summary}</p>
      <p className="project-overview">{project.overview}</p>

      {project.capabilityGroups && project.capabilityGroups.length > 0 ? (
        <div>
          <h4 className="project-subhead">Verified Capabilities</h4>
          <div className="jarvis-capabilities">
            {project.capabilityGroups.map((group) => (
              <div key={group.category} className="jarvis-capability-card">
                <h5 className="jarvis-capability-card__title">{group.category}</h5>
                <ul className="project-feature-list">
                  {group.items.map((item) => (
                    <li key={item} className="project-feature-item">
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h4 className="project-subhead">
            {project.isPrivate ? 'Verified Capabilities' : 'Implemented Features'}
          </h4>
          {project.verifiedFeatures.length > 0 && (
            <ul className="project-feature-list">
              {project.verifiedFeatures.map((feat) => (
                <li key={feat} className="project-feature-item">
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {project.techStack.length > 0 && (
        <div>
          <h4 className="project-subhead">Technology Stack</h4>
          <div className="project-tech-row">
            {project.techStack.map((tech) => (
              <span key={tech} className="project-tech-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {project.securityNote && (
        <div className="project-security-note" role="note">
          {project.securityNote}
        </div>
      )}

      <ProjectActions project={project} />
    </div>
  );
}

function ProjectGallery({
  project,
  onInspect,
}: {
  project: ProjectItem;
  onInspect: (src: string, asset: AssetSpec) => void;
}) {
  if (project.galleryAssets.length === 0) return null;

  if (project.id === 'tt-academy-manager') {
    return (
      <div className="project-gallery-block">
        <span className="mono-label project-gallery-block__label">
          Interface Captures — Click any view to inspect
        </span>
        <div className="project-gallery-ttam">
          {project.galleryAssets.map((img, idx) => (
            <figure
              key={img.path}
              className={`project-gallery-figure gsap-gallery-item ${
                idx === 0 ? 'project-gallery-figure--wide' : ''
              }`}
            >
              <AssetSlot asset={img} slotLabel={img.caption} onInspect={onInspect} />
              <figcaption className="project-gallery-caption">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'jarvis') {
    const [dashboardImg, voiceImg, panelsImg] = project.galleryAssets;
    return (
      <div className="project-gallery-block">
        <span className="mono-label project-gallery-block__label">
          Local Desktop HUD Captures — Click to inspect
        </span>
        <div className="project-gallery-jarvis">
          <div className="project-gallery-jarvis__stack">
            {dashboardImg && (
              <figure className="project-gallery-figure gsap-gallery-item">
                <AssetSlot
                  asset={dashboardImg}
                  slotLabel={dashboardImg.caption}
                  onInspect={onInspect}
                />
                <figcaption className="project-gallery-caption">{dashboardImg.caption}</figcaption>
              </figure>
            )}
            {voiceImg && (
              <figure className="project-gallery-figure gsap-gallery-item">
                <AssetSlot asset={voiceImg} slotLabel={voiceImg.caption} onInspect={onInspect} />
                <figcaption className="project-gallery-caption">{voiceImg.caption}</figcaption>
              </figure>
            )}
          </div>
          {panelsImg && (
            <figure className="project-gallery-figure gsap-gallery-item">
              <AssetSlot asset={panelsImg} slotLabel={panelsImg.caption} onInspect={onInspect} />
              <figcaption className="project-gallery-caption">{panelsImg.caption}</figcaption>
            </figure>
          )}
        </div>
      </div>
    );
  }

  if (project.id === 'futureme-vault') {
    return (
      <div className="project-gallery-block">
        <span className="mono-label project-gallery-block__label">
          Application Screens — Click to inspect
        </span>
        <div className="project-gallery-futureme">
          {project.galleryAssets.map((img) => (
            <figure key={img.path} className="project-gallery-figure gsap-gallery-item">
              <AssetSlot asset={img} slotLabel={img.caption} onInspect={onInspect} />
              <figcaption className="project-gallery-caption">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="project-gallery-block">
      <span className="mono-label project-gallery-block__label">
        Application Screens — Click to inspect
      </span>
      <div className="project-gallery-checkmate">
        {project.galleryAssets.map((img) => (
          <figure key={img.path} className="project-gallery-figure gsap-gallery-item">
            <AssetSlot asset={img} slotLabel={img.caption} onInspect={onInspect} />
            <figcaption className="project-gallery-caption">{img.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function ProjectSpread({
  project,
  index,
  onInspect,
}: {
  project: ProjectItem;
  index: number;
  onInspect: (src: string, asset: AssetSpec) => void;
}) {
  const isPrimary = index === 0;
  const isJarvis = project.id === 'jarvis';
  const isWip = Boolean(project.isInDevelopment);
  const isReverse = index === 3;

  return (
    <article
      className={`project-spread gsap-project-spread ${
        isPrimary ? 'project-spread--primary' : ''
      } ${isJarvis ? 'project-spread--jarvis' : ''} ${isWip ? 'project-spread--wip' : ''}`}
      aria-labelledby={`project-title-${project.id}`}
    >
      <div className="project-spread__topbar">
        <div className="project-spread__id-group">
          <span className="project-spread__marker" aria-hidden="true" />
          <div>
            <span className="mono-label mono-label--red">{project.classification}</span>
            <h3 id={`project-title-${project.id}`} className="project-spread__title">
              {project.title}
            </h3>
          </div>
        </div>

        <span
          className={`project-spread__badge ${
            project.isPrivate
              ? 'project-spread__badge--private'
              : isPrimary
                ? 'project-spread__badge--primary'
                : isWip
                  ? 'project-spread__badge--wip'
                  : ''
          }`}
        >
          {project.priorityBadge}
        </span>
      </div>

      <div className="project-spread__rule gsap-spread-rule" aria-hidden="true" />

      {isWip ? (
        <div className="project-layout-wip">
          <ProjectMetaColumn project={project} />
          <div className="project-wip-panel" aria-label="Development milestone status">
            <span className="mono-label mono-label--red">Development Tracker</span>
            <p className="project-wip-panel__title">In Active Development</p>
            <p className="project-wip-panel__text">
              This website project is currently being built. Features, verified technologies,
              screenshots, and live links will be published once development reaches a demonstrable
              release.
            </p>
          </div>
        </div>
      ) : isPrimary && project.coverAsset ? (
        <>
          <div className="project-layout-primary">
            <div className="project-cover-reveal gsap-cover-reveal">
              <AssetSlot
                asset={project.coverAsset}
                slotLabel="Primary Cover"
                onInspect={onInspect}
              />
            </div>
            <ProjectMetaColumn project={project} />
          </div>
          <ProjectGallery project={project} onInspect={onInspect} />
        </>
      ) : isJarvis && project.coverAsset ? (
        <>
          <div className="project-layout-jarvis">
            <ProjectMetaColumn project={project} />
            <div className="project-jarvis-media">
              <div className="project-cover-reveal gsap-cover-reveal">
                <AssetSlot
                  asset={project.coverAsset}
                  slotLabel="System Cover"
                  onInspect={onInspect}
                />
              </div>
            </div>
          </div>
          <JarvisArchitecture />
          <ProjectGallery project={project} onInspect={onInspect} />
        </>
      ) : (
        <>
          <div
            className={`project-layout-asymmetric ${
              isReverse ? 'project-layout-asymmetric--reverse' : ''
            }`}
          >
            {isReverse ? (
              <>
                <ProjectMetaColumn project={project} />
                {project.coverAsset && (
                  <div className="project-cover-reveal gsap-cover-reveal">
                    <AssetSlot
                      asset={project.coverAsset}
                      slotLabel="Project Cover"
                      onInspect={onInspect}
                    />
                  </div>
                )}
              </>
            ) : (
              <>
                {project.coverAsset && (
                  <div className="project-cover-reveal gsap-cover-reveal">
                    <AssetSlot
                      asset={project.coverAsset}
                      slotLabel="Project Cover"
                      onInspect={onInspect}
                    />
                  </div>
                )}
                <ProjectMetaColumn project={project} />
              </>
            )}
          </div>
          <ProjectGallery project={project} onInspect={onInspect} />
        </>
      )}
    </article>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const handleInspect = (src: string, asset: AssetSpec) => {
    setLightboxItem({ src, asset });
  };

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const spreads = gsap.utils.toArray<HTMLElement>('.gsap-project-spread', root);

      spreads.forEach((spread) => {
        gsap.from(spread, {
          y: 48,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: spread,
            start: 'top 84%',
            once: true,
          },
        });

        const rule = spread.querySelector('.gsap-spread-rule');
        if (rule) {
          gsap.from(rule, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: spread,
              start: 'top 82%',
              once: true,
            },
          });
        }

        const cover = spread.querySelector('.gsap-cover-reveal');
        if (cover) {
          gsap.from(cover, {
            clipPath: 'inset(12% 0% 12% 0%)',
            scale: 1.03,
            opacity: 0,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cover,
              start: 'top 84%',
              once: true,
            },
          });

          gsap.to(cover, {
            yPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: spread,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          });
        }

        const galleryItems = spread.querySelectorAll('.gsap-gallery-item');
        if (galleryItems.length > 0) {
          gsap.from(galleryItems, {
            y: 26,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: galleryItems[0],
              start: 'top 86%',
              once: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-shell"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <EditorialSectionHeader
          label="SELECTED WORK"
          title="Software & Systems Showcase"
          subtitle="Five verified builds across live full-stack web applications, a private local Windows AI assistant, and ongoing development work."
          headingId="projects-heading"
          metaRight="Verified Builds"
        />

        <div className="projects-stack">
          {PROJECTS.map((project, idx) => (
            <ProjectSpread
              key={project.id}
              project={project}
              index={idx}
              onInspect={handleInspect}
            />
          ))}
        </div>
      </div>

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
}
