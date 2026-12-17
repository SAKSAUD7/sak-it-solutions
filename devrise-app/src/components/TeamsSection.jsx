import { Link } from 'react-router-dom';
import { Code2, TrendingUp, Bot, ArrowUpRight } from 'lucide-react';
import { teams } from '../data/teams';
import { services } from '../data/services';
import { Section, SectionHeader, IconTile, SnapRow } from './ui/kit';
import { cx, snapItem } from './ui/kitStyles';

// Full class strings so Tailwind can see them.
const STYLE = {
  primary: { icon: Code2, text: 'text-primary' },
  secondary: { icon: TrendingUp, text: 'text-secondary' },
  accent: { icon: Bot, text: 'text-accent' },
};

const byId = Object.fromEntries(services.map((s) => [s.id, s]));

// The three head teams. Swipe sideways on phones, three columns on desktop.
// A team photo shows when data/teams.js sets `image`.
export const TeamsSection = ({ className = '', index, tone = 'base' }) => (
  <Section tone={tone} className={className} aria-labelledby="teams-heading">
    <SectionHeader
      id="teams-heading"
      index={index}
      eyebrow="Our teams"
      title="Three dedicated teams"
      intro="360DevRise works as three specialist teams under one roof, led by founder Saud Ali Khan. The team that owns your service handles your project end to end."
    />
    <SnapRow className="sm:grid-cols-2 lg:grid-cols-3">
      {teams.map((team) => {
        const style = STYLE[team.accent] || STYLE.primary;
        return (
          <article key={team.id} className={cx(snapItem, 'flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-card')}>
            {team.image && (
              <img src={team.image} alt={`${team.name} at 360DevRise: ${team.tagline}`} width="1200" height="750" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
            )}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <IconTile icon={style.icon} className={style.text} />
                <div>
                  <h3 className="font-heading text-lg font-semibold leading-tight text-white">{team.name}</h3>
                  <p className="text-xs text-gray-500">{team.tagline}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-400">{team.description}</p>
              <div className="mt-auto pt-5">
              <ul className="space-y-1 border-t border-white/10 pt-4 text-sm">
                {team.services.map((id) => byId[id] && (
                  <li key={id}>
                    <Link to={`/services/${id}`} className="flex items-center justify-between py-1 text-gray-300 transition-colors hover:text-white">
                      {byId[id].title}
                      <ArrowUpRight size={14} className="text-gray-500" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              </div>
            </div>
          </article>
        );
      })}
    </SnapRow>
  </Section>
);
