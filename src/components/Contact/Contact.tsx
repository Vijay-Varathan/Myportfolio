import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { useInView } from '../../hooks/useInView';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'vijay.v2215@gmail.com',
    href: 'mailto:vijay.v2215@gmail.com',
    desc: 'The best way to reach me for professional inquiries.'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9629897297',
    href: 'tel:+919629897297',
    desc: 'Available for a quick chat or call.'
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Kanchipuram, India',
    href: 'https://maps.google.com/?q=Kanchipuram,India',
    desc: 'Open to remote work and relocation opportunities.'
  },
];

export default function Contact() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section id="contact" className="py-24 md:py-40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="section-label mb-4">Contact</p>
          <h2 className="section-heading mb-6">
            Let's <span className="text-gradient">Work Together</span>
          </h2>
          <p className="mt-4 font-body text-main/40 max-w-xl mx-auto text-lg">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div
          ref={ref}
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
        >
          {contactInfo.map(({ icon: Icon, label, value, href, desc }, i) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group card-glass p-8 flex flex-col items-center text-center hover:border-accent/40 hover:-translate-y-2 hover:glow transition-all duration-500"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="p-5 rounded-2xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500 mb-6 relative">
                <Icon size={28} />
                <div className="absolute -top-1 -right-1 p-1 bg-surface rounded-full border border-surface-border opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <ExternalLink size={10} />
                </div>
              </div>

              <p className="font-display text-xs font-bold text-accent uppercase tracking-[0.2em] mb-2">
                {label}
              </p>
              <h3 className="font-display font-bold text-xl text-main mb-3">
                {value}
              </h3>
              <p className="font-body text-sm text-main/40 leading-relaxed max-w-[200px]">
                {desc}
              </p>

              <div className="mt-8 flex items-center gap-2 text-xs font-display font-bold text-main/20 group-hover:text-accent transition-colors duration-500 uppercase tracking-widest">
                <span>Connect</span>
                <div className="w-8 h-[1px] bg-main/10 group-hover:bg-accent/40 transition-colors duration-500" />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-24 text-center">
          <div className="inline-flex items-center gap-6 p-2 px-6 rounded-full border border-surface-border bg-surface-secondary/50 backdrop-blur-sm">
            <p className="font-body text-sm text-main/50">
              Direct email: <span className="text-main font-semibold">vijay.v2215@gmail.com</span>
            </p>
            <div className="w-[1px] h-4 bg-surface-border" />
            <a
              href="mailto:vijay.v2215@gmail.com"
              className="text-accent text-sm font-display font-bold hover:underline"
            >
              Send Mail
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

