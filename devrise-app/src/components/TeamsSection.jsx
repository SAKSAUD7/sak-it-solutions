import { Link } from 'react-router-dom';
import { m as motion } from 'framer-motion';
import { Code2, TrendingUp, Bot, ArrowUpRight } from 'lucide-react';
import { teams } from '../data/teams';
import { services } from '../data/services';

// Full class strings so Tailwind can see them.
const STYLE = {
  primary: { icon: Code2, glow: 'from-primary/45 via-blue-500/20', text: 'text-primary', ring: 'hover:border-primary/50', chip: 'border-primary/30 bg-primary/10' },
  secondary: { icon: TrendingUp, glow: 'from-secondary/45 via-emerald-500/20', text: 'text-secondary', ring: 'hover:border-secondary/50', chip: 'border-secondary/30 bg-secondary/10' },
  accent: { icon: Bot, glow: 'from-accent/45 via-purple-500/20', text: 'text-accent', ring: 'hover:border-accent/50', chip: 'border-accent/30 bg-accent/10' },
};

const byId = Object.fromEntries(services.map((s) => [s.id, s]));

// Card header: the team's image when one is set in data/teams.js, otherwise
// an illustrated header (works in day and night mode, costs no download).
const CardArt = ({ team, style }) => {
  const Icon = style.icon;
  if (team.image) {
    return (
      <img
        src={team.image}
        alt={`${team.name} at 360DevRise: ${team.tagline}`}
        width="1200"
        height="750"
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-card-2" aria-hidden="true">
      <div className={`absolute -left-10 -top-16 h-64 w-64 rounded-full bg-gradient-to-br ${style.glow} to-transparent blur-2xl`} />
      <div className={`absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-gradient-to-tl ${style.glow} to-transparent blur-2xl`} />
      <div className="absolute inset-0 bg-[linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="absolute inset-x-0 top-6 flex justify-center">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/15 bg-white/5 backdrop-blur-md shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-3">
          <Icon size={44} className={style.text} strokeWidth={1.6} />
        </div>
      </div>
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
        {team.services.slice(0, 2).map((id) => (
          <span key={id} className={`rounded-full border ${style.chip} px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-300`}>
            {byId[id]?.title}
          </span>
        ))}
      </div>
    </div>
  );
};

export const TeamsSection = ({ className = '' }) => (
  <section className={`px-6 py-16 md:py-28 relative ${className}`} aria-labelledby="teams-heading">
    <div className="max-w-7xl mx-auto">
      <div className="mb-14 text-center">
        <div className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">Our Teams</div>
        <h2 id="teams-heading" className="font-heading text-4xl sm:text-5xl font-black uppercase">
          Three dedicated <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">teams</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
          360DevRise works as three specialist teams under one roof, led by founder Saud Ali Khan. Each team owns its services end to end, so your project is handled by people who do that work every day.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {teams.map((team, i) => {
          const style = STYLE[team.accent];
          return (
            <motion.article
              key={team.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1 }}
              className={`group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-card shadow-2xl transition-all ${style.ring}`}
            >
              <CardArt team={team} style={style} />
              <div className="flex flex-1 flex-col p-7">
                <p className={`mb-2 text-xs font-bold uppercase tracking-widest ${style.text}`}>{team.tagline}</p>
                <h3 className="mb-3 font-heading text-2xl font-bold text-white">{team.name}</h3>
                <p className="mb-6 leading-relaxed text-gray-400">{team.description}</p>
                <ul className="mt-auto space-y-2 border-t border-white/10 pt-5">
                  {team.services.map((id) => byId[id] && (
                    <li key={id}>
                      <Link to={`/services/${id}`} className="flex items-center justify-between text-sm text-gray-300 transition-colors hover:text-white">
                        {byId[id].title}
                        <ArrowUpRight size={14} className="text-gray-500" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);
