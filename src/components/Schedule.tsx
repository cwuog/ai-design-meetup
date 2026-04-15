import { Clock, Coffee, Mic2, Users, Wrench, Trophy, Music } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface ScheduleItem {
  time: string;
  title: string;
  speaker?: string;
  description: string;
  type: 'talk' | 'workshop' | 'break' | 'social' | 'ceremony';
  icon: React.ElementType;
}

const schedule: ScheduleItem[] = [
  {
    time: '08:30',
    title: 'Doors Open & Breakfast',
    description: 'Registration, coffee, pastries, and early networking. Pick up your badge and welcome kit.',
    type: 'break',
    icon: Coffee,
  },
  {
    time: '09:15',
    title: 'Opening Keynote: The AI-Native Design Era',
    speaker: 'Sarah Chen',
    description: 'How AI is fundamentally reshaping the product design process — from ideation to pixel-perfect prototypes.',
    type: 'talk',
    icon: Mic2,
  },
  {
    time: '10:00',
    title: 'Designing Trust in AI Products',
    speaker: 'Marcus Rivera',
    description: 'A deep-dive into building user trust through transparent AI interactions, explainability, and ethical design patterns.',
    type: 'talk',
    icon: Mic2,
  },
  {
    time: '10:45',
    title: 'Coffee Break & Showcase Gallery',
    description: 'Browse the community showcase gallery. Vote for your favorite AI projects and meet the creators.',
    type: 'break',
    icon: Coffee,
  },
  {
    time: '11:15',
    title: 'Workshop: Prototyping with AI Tools',
    speaker: 'Elena Kowalski',
    description: 'Hands-on session — build a working AI prototype in 90 minutes using the latest design and coding tools.',
    type: 'workshop',
    icon: Wrench,
  },
  {
    time: '12:45',
    title: 'Lunch & Networking',
    description: 'Enjoy a curated Nordic lunch. Facilitated networking tables organized by interest and expertise.',
    type: 'break',
    icon: Coffee,
  },
  {
    time: '14:00',
    title: 'Panel: PMs × Designers × Engineers',
    speaker: 'Panel Discussion',
    description: 'How cross-functional teams are shipping AI products. Real stories of collaboration, conflict, and breakthroughs.',
    type: 'talk',
    icon: Users,
  },
  {
    time: '15:00',
    title: 'Workshop: Design Systems for AI',
    speaker: 'Akira Tanaka',
    description: 'Build adaptive component libraries that gracefully handle AI-generated content, loading states, and uncertainty.',
    type: 'workshop',
    icon: Wrench,
  },
  {
    time: '16:30',
    title: 'Lightning Talks & AI Demo Arena',
    description: 'Five rapid-fire talks followed by live product demos. The audience picks the most innovative AI solution.',
    type: 'ceremony',
    icon: Trophy,
  },
  {
    time: '17:30',
    title: 'Closing Keynote & Community Awards',
    speaker: 'Dr. Lena Björk',
    description: 'Reflections on the day, community awards for outstanding projects, and a vision for AI product design\'s future.',
    type: 'ceremony',
    icon: Trophy,
  },
  {
    time: '18:15',
    title: 'Afterparty & Live Music',
    description: 'Unwind at our rooftop afterparty with craft cocktails, live DJ, and panoramic views of Copenhagen.',
    type: 'social',
    icon: Music,
  },
];

const typeStyles: Record<string, { dot: string; badge: string; badgeText: string }> = {
  talk: { dot: 'bg-violet-500', badge: 'bg-violet-500/10 text-violet-400', badgeText: 'Talk' },
  workshop: { dot: 'bg-cyan-500', badge: 'bg-cyan-500/10 text-cyan-400', badgeText: 'Workshop' },
  break: { dot: 'bg-amber-500', badge: 'bg-amber-500/10 text-amber-400', badgeText: 'Break' },
  social: { dot: 'bg-rose-500', badge: 'bg-rose-500/10 text-rose-400', badgeText: 'Social' },
  ceremony: { dot: 'bg-emerald-500', badge: 'bg-emerald-500/10 text-emerald-400', badgeText: 'Special' },
};

export default function Schedule() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="schedule" className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[500px] h-[500px] bg-cyan-600/8 rounded-full blur-[120px]" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-cyan-400 mb-4">
            The Day's Journey
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Full Day <span className="gradient-text">Agenda</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg">
            June 14, 2026 — A carefully curated day packed with inspiration, learning, and connections.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[1.35rem] sm:left-[1.6rem] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-violet-500/30 to-transparent" />

          <div className="space-y-2">
            {schedule.map((item, index) => {
              const style = typeStyles[item.type];
              return (
                <div
                  key={index}
                  className={`relative flex gap-5 sm:gap-6 pl-2 transition-all duration-700 ${
                    isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  {/* Timeline dot */}
                  <div className="relative flex-shrink-0 mt-6">
                    <div className={`w-3 h-3 rounded-full ${style.dot} ring-4 ring-[hsl(222,47%,4%)] shadow-lg`} />
                  </div>

                  {/* Card */}
                  <div className="flex-1 glass-card rounded-xl p-5 sm:p-6 mb-2 group hover:-translate-y-0.5 transition-all duration-300">
                    <div className="flex flex-wrap items-center gap-3 mb-2.5">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-white/30" />
                        <span className="text-sm font-mono font-semibold text-white/70">{item.time}</span>
                      </div>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${style.badge}`}>
                        <item.icon className="w-3 h-3" />
                        {style.badgeText}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-white mb-1">{item.title}</h3>
                    {item.speaker && (
                      <p className="text-sm text-violet-400 mb-1.5">{item.speaker}</p>
                    )}
                    <p className="text-sm text-white/35 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
