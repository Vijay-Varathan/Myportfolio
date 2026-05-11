import { SKILLS, AI_TOOLS, OTHER_TOOLS, SPOKEN_LANGUAGES } from '../../data';
import { useInView } from '../../hooks/useInView';
import { Cpu, Wrench, Languages } from 'lucide-react';

const categoryColors: Record<string, string> = {
  frontend: 'bg-blue-500/10 text-blue-600 dark:text-blue-300 border-blue-500/20',
  backend: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/20',
  database: 'bg-purple-500/10 text-purple-600 dark:text-purple-300 border-purple-500/20',
};

const categoryLabel: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Database',
};

export default function Skills() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section id="skills" className="py-24 md:py-32 bg-surface-card/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Skills</p>
          <h2 className="section-heading">
            Technologies I <span className="text-gradient">Work With</span>
          </h2>
          <p className="mt-4 font-body text-main/40 max-w-xl mx-auto">
            My current toolkit — always expanding as I explore new technologies.
          </p>
        </div>

        {/* Tech Skills Grid */}
        <div
          ref={ref}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-20"
        >
          {SKILLS.map((skill, i) => (
            <div
              key={skill.name}
              className={`card-glass p-5 flex flex-col items-center gap-3 hover:border-accent/40 hover:-translate-y-1 hover:glow transition-all duration-300 cursor-default ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: inView ? `${i * 60}ms` : '0ms',
                transitionProperty: 'opacity, transform, border-color, box-shadow',
              }}
            >
              <span className="text-3xl" role="img" aria-label={skill.name}>
                {skill.icon}
              </span>
              <p className="font-display font-semibold text-main text-sm text-center">
                {skill.name}
              </p>
              <span
                className={`text-[10px] font-body font-medium px-2 py-0.5 rounded-full border ${
                  categoryColors[skill.category]
                }`}
              >
                {categoryLabel[skill.category]}
              </span>
            </div>
          ))}
        </div>

        {/* Tools & Languages Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* AI Tools */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                <Cpu size={18} />
              </div>
              <h3 className="font-display font-bold text-main">AI Tools</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {AI_TOOLS.map((tool) => (
                <span key={tool} className="px-3 py-1.5 rounded-lg border border-surface-border text-main/60 font-body text-sm hover:border-orange-500/30 hover:bg-orange-500/5 transition-all">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Other Tools */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-pink-500/10 text-pink-500">
                <Wrench size={18} />
              </div>
              <h3 className="font-display font-bold text-main">Other Tools</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {OTHER_TOOLS.map((tool) => (
                <span key={tool} className="px-3 py-1.5 rounded-lg border border-surface-border text-main/60 font-body text-sm hover:border-pink-500/30 hover:bg-pink-500/5 transition-all">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10 text-accent">
                <Languages size={18} />
              </div>
              <h3 className="font-display font-bold text-main">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {SPOKEN_LANGUAGES.map((lang) => (
                <span key={lang} className="px-3 py-1.5 rounded-lg border border-accent/20 bg-accent/5 text-accent font-body text-sm">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
