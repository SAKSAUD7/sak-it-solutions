import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { HoverTilt as Tilt } from '../ui/HoverTilt';
import { projects } from '../../data/projects';

// Swiper lives in its own chunk, loaded only when this section scrolls near.
export const ProjectsCarousel = () => {
  return (
    <section id="work" className="relative py-16 md:py-32 overflow-hidden scroll-mt-24" style={{ background: 'linear-gradient(180deg, var(--sec-a) 0%, var(--sec-b) 50%, var(--sec-a) 100%)' }}>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      {/* Big blue orb center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-blue-600/8 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 mb-16 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <div className="mb-4 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-blue-400">
            Our Portfolio
          </div>
          <h2 className="font-heading text-4xl sm:text-6xl font-black">Featured <span className="text-gradient">Work</span></h2>
        </div>
      </div>
      
      <div className="relative z-10 pb-20">
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          coverflowEffect={{
            rotate: 20,
            stretch: 0,
            depth: 300,
            modifier: 1,
            slideShadows: true,
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          modules={[EffectCoverflow, Autoplay, Pagination]}
          className="w-full"
        >
          {projects.map((project, i) => (
            <SwiperSlide key={i} className="max-w-md w-[85vw] sm:w-[500px]">
              <Tilt
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={1000}
                scale={1.02}
                transitionSpeed={1000}
                gyroscope={true}
              >
                <Link to={`/projects/${project.id}`} className="block group rounded-3xl border border-white/10 bg-background overflow-hidden relative shadow-2xl hover:border-blue-500/30 hover:shadow-blue-500/10 transition-all">
                  <div className="h-64 sm:h-80 w-full overflow-hidden relative">
                    {project.image ? (
                      <img loading="lazy" decoding="async" width="800" height="450" src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-8xl bg-gradient-to-br from-card-hi to-card-3">{project.emoji}</div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                      <div className="mb-1 sm:mb-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-blue-400">{project.category}</div>
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-white uppercase leading-tight">{project.title}</h3>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6 bg-card border-t border-white/5">
                    <p className="mb-4 sm:mb-6 text-xs sm:text-sm text-gray-400 leading-relaxed line-clamp-3">{project.short}</p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.tags.slice(0, 3).map((tag, j) => (
                        <span key={j} className="rounded-full bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-xs font-medium text-blue-300 uppercase tracking-widest leading-none flex items-center justify-center">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </Tilt>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
