import { useState, useEffect } from 'react';
import { ArrowDown, MapPin, Github, Linkedin } from 'lucide-react';

const roles = [
  { text: 'Full Stack Developer', color: 'text-accent' },
  { text: 'MERN Stack Developer', color: 'text-blue-500' },
  { text: 'AI-Integrated Development', color: 'text-emerald-500' },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setFade(true);
      }, 300); // Wait for fade out
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            'radial-gradient(rgb(var(--text-primary)) 0.5px, transparent 0.5px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-float pointer-events-none"
        style={{ animationDelay: '3s' }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-32 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm font-body text-accent font-medium">
            Available for full-time roles
          </span>
        </div>

        {/* Heading */}
        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4 animate-fade-up"
          style={{ animationDelay: '100ms', opacity: 0, animationFillMode: 'forwards' }}
        >
          Hi, I'm{' '}
          <span className="text-gradient">Vijay Kumar</span>
        </h1>

        {/* Dynamic Role */}
        <div className="h-[48px] sm:h-[56px] md:h-[64px] mb-4 flex items-center justify-center">
          <p
            className={`font-display text-2xl sm:text-3xl md:text-4xl font-semibold transition-all duration-300 ${
              roles[roleIndex].color
            } ${
              fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            {roles[roleIndex].text}
          </p>
        </div>

        {/* Location */}
        <div
          className="flex items-center justify-center gap-1.5 text-main/40 text-sm font-body mb-8 animate-fade-up"
          style={{ animationDelay: '300ms', opacity: 0, animationFillMode: 'forwards' }}
        >
          <MapPin size={14} />
          <span>Kanchipuram, India</span>
        </div>

        {/* Summary */}
        <p
          className="max-w-2xl mx-auto font-body text-main/50 text-lg leading-relaxed mb-12 animate-fade-up"
          style={{ animationDelay: '400ms', opacity: 0, animationFillMode: 'forwards' }}
        >
          Specializing in the MERN stack and AI-integrated development. 
          I build high-performance, responsive web applications that bridge 
          the gap between modern design and intelligent functionality.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 mb-16 animate-fade-up"
          style={{ animationDelay: '500ms', opacity: 0, animationFillMode: 'forwards' }}
        >
          <button
            onClick={() => handleScroll('#projects')}
            className="btn-primary"
          >
            View Projects
          </button>
          <button
            onClick={() => handleScroll('#contact')}
            className="btn-outline"
          >
            Contact Me
          </button>
        </div>

        {/* Social links */}
        <div
          className="flex items-center justify-center gap-4 mb-16 animate-fade-up"
          style={{ animationDelay: '600ms', opacity: 0, animationFillMode: 'forwards' }}
        >
          <a
            href="https://github.com/Vijay-Varathan"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-surface-border text-main/50 hover:text-accent hover:border-accent hover:bg-accent/10 transition-all duration-300"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/vijay-v497b512a2"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-surface-border text-main/50 hover:text-accent hover:border-accent hover:bg-accent/10 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => handleScroll('#about')}
          className="flex flex-col items-center gap-2 text-main/30 hover:text-accent transition-colors group"
          aria-label="Scroll down"
        >
          <span className="text-xs font-body tracking-widest uppercase">Scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}

