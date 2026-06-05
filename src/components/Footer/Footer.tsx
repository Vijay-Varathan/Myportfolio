import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const year = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-surface-border bg-surface-card/50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); scrollToTop(); }}
              className="font-display font-bold text-2xl"
            >
              <span className="text-gradient">VK</span>
              <span className="text-main/30">.</span>
            </a>
            <p className="font-body text-sm text-main/30 mt-1">
              Full Stack Developer · Kanchipuram, India
            </p>
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Vijay-Varathan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-xl border border-surface-border text-main/40 hover:text-main hover:border-accent hover:bg-accent/10 transition-all duration-300"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/vijaykumar-v-497b512a2/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-xl border border-surface-border text-main/40 hover:text-main hover:border-accent hover:bg-accent/10 transition-all duration-300"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:vijay.v2215@gmail.com"
              aria-label="Email"
              className="p-3 rounded-xl border border-surface-border text-main/40 hover:text-main hover:border-accent hover:bg-accent/10 transition-all duration-300"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl border border-surface-border text-main/40 hover:text-main hover:border-accent hover:bg-accent/10 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>

        <div className="mt-10 pt-6 border-t border-surface-border text-center">
          <p className="font-body text-xs text-main/20">
            © {year} Vijay Kumar. Built with React, TypeScript & Tailwind CSS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
