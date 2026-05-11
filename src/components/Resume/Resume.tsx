import { GraduationCap, Award, Star, Briefcase, Heart } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS, EXPERIENCE } from '../../data';
import { useInView } from '../../hooks/useInView';

export default function Resume() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section id="resume" className="py-24 md:py-32 bg-surface-card/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Resume</p>
          <h2 className="section-heading">
            My <span className="text-gradient">Professional Path</span>
          </h2>
        </div>

        <div
          ref={ref}
          className={`space-y-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Experience Section */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                <Briefcase size={20} />
              </div>
              <h3 className="font-display font-bold text-xl text-main">Experience</h3>
            </div>

            <div className="space-y-6">
              {EXPERIENCE.map((exp, i) => (
                <div key={i} className="card-glass p-6 hover:border-accent/30 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h4 className="font-display font-bold text-main text-lg">{exp.role}</h4>
                      <p className="font-body text-accent font-medium">{exp.company}</p>
                    </div>
                    <span className="text-xs font-body text-accent bg-accent/10 px-3 py-1 rounded-full shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-main/60 font-body leading-relaxed">
                        <span className="text-accent mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                  <GraduationCap size={20} />
                </div>
                <h3 className="font-display font-bold text-xl text-main">Education</h3>
              </div>

              <div className="relative pl-6 border-l border-surface-border space-y-8">
                {EDUCATION.map((item, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full bg-accent border-2 border-surface" />
                    <div className="card-glass p-4 hover:border-accent/30 transition-all duration-300">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-display font-semibold text-main text-sm">{item.degree}</h4>
                        <span className="text-[10px] font-body text-accent bg-accent/10 px-2 py-0.5 rounded-full shrink-0">
                          {item.year}
                        </span>
                      </div>
                      <p className="font-body text-xs text-main/50 mb-1">{item.institution}</p>
                      {item.grade && <p className="text-[10px] font-body text-accent/80 font-medium">{item.grade}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Skills */}
            <div className="space-y-12">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                    <Award size={20} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-main">Certifications</h3>
                </div>
                <div className="space-y-4">
                  {CERTIFICATIONS.map((cert, i) => (
                    <div key={i} className="card-glass p-4 flex items-start gap-4 hover:border-accent/30 transition-all duration-300">
                      <div className="p-2 rounded-lg bg-accent/10 text-accent shrink-0">
                        <Award size={16} />
                      </div>
                      <div>
                        <p className="font-display font-semibold text-main text-sm">{cert.title}</p>
                        <p className="font-body text-xs text-main/40 mt-0.5">{cert.issuer}</p>
                        <span className="inline-block mt-2 text-[10px] font-body text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                          {cert.year}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal Skills */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                    <Star size={20} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-main">Personal Skills</h3>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { label: 'Problem Analyzing', desc: 'Ability to break down complex technical issues and identify root causes efficiently.' },
                    { label: 'Good Explainer', desc: 'Skilled at communicating technical concepts clearly to both technical and non-technical audiences.' }
                  ].map((skill, i) => (
                    <div key={i} className="card-glass p-4 hover:border-accent/30 transition-all duration-300">
                      <p className="font-display font-semibold text-main text-sm mb-1">{skill.label}</p>
                      <p className="font-body text-xs text-main/50">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hobbies */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                    <Heart size={20} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-main">Hobbies</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {['Playing Chess', 'Open Source Projects', 'Continuous Learning'].map((hobby, i) => (
                    <div key={i} className="card-glass px-4 py-2 text-center hover:border-accent/30 transition-all duration-300">
                      <p className="font-body text-xs text-main/60">{hobby}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
