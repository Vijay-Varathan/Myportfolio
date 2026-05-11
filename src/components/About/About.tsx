import { Target, Clock, Lightbulb } from 'lucide-react';
import { useInView } from '../../hooks/useInView';

const highlights = [
  { icon: Target, label: 'Problem Solver', desc: 'Analytical thinker who breaks down complex challenges' },
  { icon: Clock, label: 'Time Management', desc: 'Delivers on schedule with clear priorities' },
  { icon: Lightbulb, label: 'Quick Learner', desc: 'Adapts fast to new technologies and team environments' },
];

export default function About() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-16 items-center transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Left — text */}
          <div>
            <p className="section-label mb-4">About Me</p>
            <h2 className="section-heading mb-6">
              Building the web,{' '}
              <span className="text-gradient">one line at a time</span>
            </h2>

            <div className="card-glass p-6 mb-8 border-l-4 border-l-accent">
              <p className="font-body text-main/60 text-base leading-relaxed italic">
                "Motivated Full Stack Developer seeking a full-time role that presents professional challenges
                and leverages my problem-solving expertise, interpersonal skills, and effective time management. 
                Currently gaining hands-on experience at Macapp Studio working with MERN Stack and AI-integrated development. 
                Experienced in building dynamic web applications using the MERN stack and modern frontend technologies, 
                with a strong interest in using AI tools to accelerate development workflows."
              </p>
              <p className="mt-3 text-xs text-main/30 font-body uppercase tracking-widest">
                — Career Objective
              </p>
            </div>

            <p className="font-body text-main/50 leading-relaxed mb-4">
              I'm a dedicated Full Stack Developer from Kanchipuram, India, with a deep focus on the MERN stack 
              and AI-integrated development. My technical foundation spans across modern web technologies, 
              and I am constantly exploring how AI can enhance the software development lifecycle.
            </p>
            <p className="font-body text-main/50 leading-relaxed">
              Currently, I am honing my skills as an intern at Macapp Studio, where I contribute to real-world 
              projects and collaborate with cross-functional teams to deliver high-quality digital solutions.
            </p>
          </div>

          {/* Right — highlights */}
          <div className="flex flex-col gap-4">
            {highlights.map(({ icon: Icon, label, desc }, i) => (
              <div
                key={label}
                className="card-glass p-5 flex items-start gap-4 hover:border-accent/40 transition-all duration-300 group"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300 shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="font-display font-semibold text-main mb-1">{label}</p>
                  <p className="font-body text-sm text-main/50">{desc}</p>
                </div>
              </div>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-2">
              {[
                { value: '3+', label: 'Projects Built' },
                { value: '2+', label: 'Certifications' },
              ].map(({ value, label }) => (
                <div key={label} className="card-glass p-5 text-center">
                  <p className="font-display text-3xl font-extrabold text-gradient mb-1">{value}</p>
                  <p className="font-body text-sm text-main/40">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
