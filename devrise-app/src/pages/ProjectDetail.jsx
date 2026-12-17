import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { m as motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, ChevronLeft, ChevronRight, CheckCircle2, Code2, Database, Globe, Layers, GitBranch } from 'lucide-react';
import { projects } from '../data/projects';
import { PageHero, StatStrip, Button, Tag } from '../components/ui/kit';
import { whatsappUrl } from '../lib/leads';
import { PageMeta } from '../components/PageMeta';
import { projectMeta } from '../data/seo';
import { RelatedLinks } from '../components/RelatedLinks';
import { solutionsForProject, toolLinks } from '../data/relatedLinks';
import { Breadcrumbs } from '../components/Breadcrumbs';

// Lightbox modal for gallery images
const Lightbox = ({ images, activeIndex, onClose, onPrev, onNext }) => (
  <AnimatePresence>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button className="absolute top-6 right-6 text-white/60 hover:text-white" onClick={onClose}>
        <X size={32} />
      </button>
      <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white bg-white/10 rounded-full p-3" onClick={(e) => { e.stopPropagation(); onPrev(); }}>
        <ChevronLeft size={28} />
      </button>
      <motion.img
        key={activeIndex}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        src={images[activeIndex]}
        alt={`Screenshot ${activeIndex + 1}`}
        className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white bg-white/10 rounded-full p-3" onClick={(e) => { e.stopPropagation(); onNext(); }}>
        <ChevronRight size={28} />
      </button>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-400 text-sm">
        {activeIndex + 1} / {images.length}
      </div>
    </motion.div>
  </AnimatePresence>
);

export const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const allImages = project ? [project.image, ...(project.gallery || [])].filter(Boolean) : [];

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex(i => (i - 1 + allImages.length) % allImages.length);
  const nextImage = () => setLightboxIndex(i => (i + 1) % allImages.length);

  // keyboard nav
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e) => {
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxIndex]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-4xl font-bold">Project Not Found</h1>
        <Link to="/" className="text-primary hover:underline">Return to Home</Link>
      </div>
    );
  }


  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pb-0"
    >
      <PageMeta {...projectMeta(project)} type="article" />

      {lightboxIndex !== null && (
        <Lightbox
          images={allImages}
          activeIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}

      <PageHero
        align="left"
        top={<Breadcrumbs className="mb-8" items={[{ to: '/', label: 'Home' }, { to: '/work', label: 'Work' }, { label: project.title }]} />}
        kicker={`Case study · ${project.category}`}
        title={project.title}
        intro={project.short}
      >
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 5).map((tag) => <Tag key={tag}>{tag}</Tag>)}
        </div>
        {(project.links?.live || project.links?.github) && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {project.links?.live && (
              <Button size="lg" href={project.links.live} target="_blank" rel="noreferrer">
                <ExternalLink size={16} aria-hidden="true" /> View live project
              </Button>
            )}
            {project.links?.github && (
              <Button size="lg" variant="secondary" href={project.links.github} target="_blank" rel="noreferrer">
                <GitBranch size={16} aria-hidden="true" /> GitHub
              </Button>
            )}
          </div>
        )}
        {project.highlights?.length > 0 && <StatStrip items={project.highlights} className="mt-8 max-w-4xl" />}
      </PageHero>

      {/* ── Main content ─────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pb-14 md:pb-20">
        <div className="grid lg:grid-cols-[1fr_340px] gap-10 lg:gap-16">

          {/* Left column */}
          <div className="space-y-12 md:space-y-16">

            {/* Overview */}
            <section>
              <h2 className="font-heading text-2xl font-semibold text-white mb-4 sm:text-3xl">Project Overview</h2>
              <div className="text-gray-300 leading-relaxed text-lg space-y-4">
                {project.description.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            {/* Walkthrough video (optional). Vertical reels sit in a phone frame. */}
            {project.video?.src && (
              <section>
                <h2 className="font-heading text-2xl font-semibold text-white mb-4 sm:text-3xl">Watch the Walkthrough</h2>
                {project.video.vertical ? (
                  <div className="flex flex-col items-center gap-10 rounded-2xl sm:rounded-3xl border border-white/10 bg-card p-6 sm:p-10 md:flex-row">
                    <div className="theme-dark relative mx-auto w-full max-w-[300px] shrink-0 rounded-2xl sm:rounded-[2.5rem] border-[10px] border-[#0b0b14] bg-black shadow-[0_30px_80px_-20px_rgba(108,99,255,0.45)]">
                      <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#0b0b14]" aria-hidden="true" />
                      <video
                        src={project.video.src}
                        poster={project.video.poster}
                        controls
                        muted
                        loop
                        playsInline
                        preload="none"
                        className="aspect-[9/16] w-full rounded-[1.8rem] object-cover"
                        aria-label={`${project.title} walkthrough video`}
                      />
                    </div>
                    <div className="text-center md:text-left">
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500">{project.video.label || 'Quick tour'}</p>
                      <h3 className="mb-3 font-heading text-2xl font-semibold text-white sm:text-3xl">See {project.title.replace(/ \(.*\)$/, '')} in action</h3>
                      <p className="mb-6 leading-relaxed text-gray-400">{project.short}</p>
                      {project.links?.live && (
                        <a href={project.links.live} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5">
                          <ExternalLink size={14} /> Visit the live site
                        </a>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-black shadow-2xl">
                    <video src={project.video.src} poster={project.video.poster || project.image} controls preload="none" playsInline className="aspect-video w-full" />
                  </div>
                )}
              </section>
            )}

            {/* What we built (optional) */}
            {project.builds?.length > 0 && (
              <section>
                <h2 className="font-heading text-2xl font-semibold text-white mb-5 sm:text-3xl">What we built</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.builds.map((b, i) => (
                    <motion.div
                      key={b.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (i % 2) * 0.08 }}
                      className="rounded-2xl border border-white/10 bg-card p-5"
                    >
                      <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="mt-2 mb-1.5 font-heading text-lg font-semibold text-white">{b.title}</h3>
                      <p className="text-sm leading-relaxed text-gray-400">{b.text}</p>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* Key Features */}
            {project.features?.length > 0 && (
              <section>
                <h2 className="font-heading text-2xl font-semibold text-white mb-5 sm:text-3xl">Key features</h2>
                <div className="grid sm:grid-cols-2 gap-x-6">
                  {project.features.map((f, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 border-b border-white/10 py-3"
                    >
                      <CheckCircle2 className="text-secondary shrink-0 mt-0.5" size={18} />
                      <span className="text-sm text-gray-300 leading-relaxed">{f}</span>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* Screenshot Gallery */}
            {allImages.length > 0 && (
              <section>
                <h2 className="font-heading text-2xl font-semibold text-white mb-5 sm:text-3xl">
                  Screenshots <span className="text-base font-normal text-gray-500">({allImages.length})</span>
                </h2>
                {/* Featured image */}
                <div
                  className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 mb-4 cursor-zoom-in group"
                  onClick={() => openLightbox(0)}
                >
                  <div className="relative">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={allImages[0]}
                      alt={project.title}
                      className="w-full h-56 sm:h-[400px] object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white font-semibold text-sm bg-black/50 backdrop-blur-md px-5 py-2.5 rounded-full">
                        Click to expand
                      </span>
                    </div>
                  </div>
                </div>

                {/* Gallery grid */}
                {allImages.length > 1 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {allImages.slice(1).map((img, i) => (
                      <div
                        key={i}
                        className="rounded-2xl overflow-hidden border border-white/10 cursor-zoom-in group aspect-video"
                        onClick={() => openLightbox(i + 1)}
                      >
                        <img
                          loading="lazy"
                          decoding="async"
                          src={img}
                          alt={`${project.title} screenshot ${i + 2}`}
                          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Right sidebar */}
          <div className="space-y-6 lg:sticky lg:top-28 self-start">

            {/* Tech Stack breakdown */}
            {project.techStack && (
              <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-card p-5 sm:p-8 space-y-6">
                <h3 className="font-heading text-xl font-semibold text-white">Technology stack</h3>

                {project.techStack.frontend && (
                  <div>
                    <div className="flex items-center gap-2 mb-2.5 text-sm font-medium text-gray-500">
                      <Globe size={12} /> Frontend
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.frontend.map(t => (
                        <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-gray-300">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                {project.techStack.backend && (
                  <div>
                    <div className="flex items-center gap-2 mb-2.5 text-sm font-medium text-gray-500">
                      <Code2 size={12} /> Backend
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.backend.map(t => (
                        <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-gray-300">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                {project.techStack.database && (
                  <div>
                    <div className="flex items-center gap-2 mb-2.5 text-sm font-medium text-gray-500">
                      <Database size={12} /> Database
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.database.map(t => (
                        <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-gray-300">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                {project.techStack.other && (
                  <div>
                    <div className="flex items-center gap-2 mb-2.5 text-sm font-medium text-gray-500">
                      <Layers size={12} /> Tools & Infrastructure
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.other.map(t => (
                        <span key={t} className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-medium text-gray-400">{t}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Roles */}
            {project.roles?.length > 0 && (
              <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-card p-5 sm:p-8">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-4">My Roles</h3>
                <div className="space-y-2">
                  {project.roles.map(r => (
                    <div key={r} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="rounded-2xl border border-white/10 bg-card p-5 sm:p-6">
              <h3 className="font-heading text-xl font-semibold text-white">Need something similar?</h3>
              <p className="mt-2 mb-5 text-sm leading-relaxed text-gray-400">Tell us about your project. Free call, written scope and a fixed quote.</p>
              <Button
                href={whatsappUrl(`Hi 360DevRise, I saw the ${project.title} project and need something similar.`)}
                target="_blank"
                rel="noreferrer"
                data-track={`Project: ${project.title}`}
                className="w-full"
              >
                Start your project
              </Button>
            </div>
          </div>
        </div>
      </div>

      <RelatedLinks className="pb-14 md:pb-20" groups={[
        { heading: 'Solutions for projects like this', links: solutionsForProject(project.id) },
        { heading: 'Plan your project', links: toolLinks },
      ]} />

      {/* ── Related projects ─────────────────────────────── */}
      <RelatedProjects currentId={project.id} category={project.category} />
    </motion.div>
  );
};

const RelatedProjects = ({ currentId, category }) => {
  const related = projects.filter(p => p.id !== currentId && p.category === category).slice(0, 3);
  if (related.length === 0) return null;

  return (
    <section className="border-t border-white/10 bg-surface py-14 md:py-20 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-2xl font-semibold text-white mb-6 sm:text-3xl">More {category.toLowerCase()} projects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {related.map(p => (
            <Link
              key={p.id}
              to={`/projects/${p.id}`}
              className="group rounded-2xl border border-white/10 bg-card overflow-hidden hover:border-white/25 transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden relative bg-card-2">
                {p.image ? (
                  <img loading="lazy" decoding="async" width="800" height="450" src={p.image} alt={p.title} className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-card-hi to-card-3">{p.emoji}</div>
                )}
              </div>
              <div className="p-4 sm:p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500 mb-1.5">{p.category}</p>
                <h3 className="font-heading font-semibold text-lg text-white mb-1.5">{p.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2">{p.short}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
