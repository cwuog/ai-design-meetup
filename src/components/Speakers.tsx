import { Twitter, Linkedin, Globe } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface Speaker {
  name: string;
  role: string;
  company: string;
  topic: string;
  bio: string;
  avatar: string;
  social: { type: 'twitter' | 'linkedin' | 'web'; url: string }[];
}

const speakers: Speaker[] = [
  {
    name: 'Sarah Chen',
    role: 'VP of Design',
    company: 'Anthropic',
    topic: 'The AI-Native Design Era',
    bio: 'Leading design for conversational AI. Previously at Google Brain and IDEO. Passionate about human-centered AI.',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=sarah&backgroundColor=c084fc',
    social: [
      { type: 'twitter', url: '#' },
      { type: 'linkedin', url: '#' },
    ],
  },
  {
    name: 'Marcus Rivera',
    role: 'Design Ethics Lead',
    company: 'DeepMind',
    topic: 'Designing Trust in AI',
    bio: 'Researching responsible AI design patterns. Advocate for transparent and explainable AI interactions.',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=marcus&backgroundColor=67e8f9',
    social: [
      { type: 'twitter', url: '#' },
      { type: 'web', url: '#' },
    ],
  },
  {
    name: 'Elena Kowalski',
    role: 'Staff Designer',
    company: 'Figma',
    topic: 'Prototyping with AI Tools',
    bio: 'Building the future of design tooling. Expert in rapid prototyping workflows and AI-assisted design.',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=elena&backgroundColor=86efac',
    social: [
      { type: 'linkedin', url: '#' },
      { type: 'web', url: '#' },
    ],
  },
  {
    name: 'Akira Tanaka',
    role: 'Design Systems Lead',
    company: 'Vercel',
    topic: 'Design Systems for AI',
    bio: 'Architecting scalable design systems that adapt to AI-generated content. Open-source contributor.',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=akira&backgroundColor=fca5a5',
    social: [
      { type: 'twitter', url: '#' },
      { type: 'linkedin', url: '#' },
    ],
  },
  {
    name: 'Dr. Lena Björk',
    role: 'Professor of HCI',
    company: 'IT University Copenhagen',
    topic: 'The Future of AI Design',
    bio: 'Researching human-AI collaboration at the intersection of design, cognition, and machine intelligence.',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=lena&backgroundColor=fde68a',
    social: [
      { type: 'linkedin', url: '#' },
      { type: 'web', url: '#' },
    ],
  },
  {
    name: 'James O\'Brien',
    role: 'CPO',
    company: 'Linear',
    topic: 'Panel: Cross-Functional AI Teams',
    bio: 'Building products at the intersection of AI and productivity. Expert in cross-functional team dynamics.',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=james&backgroundColor=c4b5fd',
    social: [
      { type: 'twitter', url: '#' },
      { type: 'linkedin', url: '#' },
    ],
  },
];

const socialIcons = {
  twitter: Twitter,
  linkedin: Linkedin,
  web: Globe,
};

export default function Speakers() {
  const { ref, isInView } = useInView();

  return (
    <section id="speakers" className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-violet-600/8 rounded-full blur-[120px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-violet-400 mb-4">
            Learn from the Best
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Featured <span className="gradient-text">Speakers</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg">
            Industry leaders sharing real experiences building AI-powered products.
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {speakers.map((speaker, index) => (
            <div
              key={speaker.name}
              className={`group glass-card rounded-2xl p-6 text-center transition-all duration-500 hover:-translate-y-1 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Avatar */}
              <div className="relative w-24 h-24 mx-auto mb-5">
                <div className="w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-violet-500/20 to-cyan-500/20 p-0.5">
                  <img
                    src={speaker.avatar}
                    alt={speaker.name}
                    className="w-full h-full rounded-[14px] object-cover bg-[hsl(222,47%,8%)]"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg">
                  <span className="text-[10px] text-white font-bold">AI</span>
                </div>
              </div>

              {/* Info */}
              <h3 className="text-lg font-semibold text-white mb-0.5">{speaker.name}</h3>
              <p className="text-sm text-violet-400 mb-1">{speaker.role}</p>
              <p className="text-xs text-white/30 mb-3">{speaker.company}</p>

              {/* Topic Badge */}
              <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/50 mb-4">
                {speaker.topic}
              </div>

              {/* Bio */}
              <p className="text-sm text-white/30 leading-relaxed mb-4">{speaker.bio}</p>

              {/* Social Links */}
              <div className="flex items-center justify-center gap-2">
                {speaker.social.map((s) => {
                  const Icon = socialIcons[s.type];
                  return (
                    <a
                      key={s.type}
                      href={s.url}
                      className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/30 hover:text-white/60 transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
