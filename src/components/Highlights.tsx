import { MessageSquare, Wrench, Image, Lightbulb, Handshake, Rocket } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const highlights = [
  {
    icon: MessageSquare,
    title: 'Community Roundtables',
    description: 'Join intimate group discussions on AI product challenges. Share war stories, exchange insights, and build lasting connections with peers.',
    gradient: 'from-violet-500 to-purple-600',
    shadowColor: 'shadow-violet-500/20',
  },
  {
    icon: Wrench,
    title: 'Hands-on Workshops',
    description: 'Roll up your sleeves in guided workshops. Prototype AI features, explore design tooling, and walk away with real skills you can apply Monday.',
    gradient: 'from-cyan-500 to-blue-600',
    shadowColor: 'shadow-cyan-500/20',
  },
  {
    icon: Image,
    title: 'User Showcase Gallery',
    description: 'Exhibit your AI-powered projects in our curated gallery. Get feedback from industry leaders and inspire the community with your work.',
    gradient: 'from-blue-500 to-indigo-600',
    shadowColor: 'shadow-blue-500/20',
  },
  {
    icon: Lightbulb,
    title: 'Lightning Talks',
    description: 'Fast-paced 5-minute presentations from practitioners. Discover unexpected ideas, new tools, and fresh perspectives on AI product design.',
    gradient: 'from-amber-500 to-orange-600',
    shadowColor: 'shadow-amber-500/20',
  },
  {
    icon: Handshake,
    title: 'Networking Lounge',
    description: 'A curated space for meaningful connections. Our facilitated networking sessions match you with relevant peers based on your interests.',
    gradient: 'from-emerald-500 to-teal-600',
    shadowColor: 'shadow-emerald-500/20',
  },
  {
    icon: Rocket,
    title: 'AI Demo Arena',
    description: 'Watch live demos of cutting-edge AI products. Vote for your favorites and meet the teams behind the most innovative AI design solutions.',
    gradient: 'from-rose-500 to-pink-600',
    shadowColor: 'shadow-rose-500/20',
  },
];

export default function Highlights() {
  const { ref, isInView } = useInView();

  return (
    <section id="highlights" className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/8 rounded-full blur-[120px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-violet-400 mb-4">
            What Awaits You
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            More Than Just <span className="gradient-text">Talks</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg">
            An immersive experience designed for doers. Connect, create, and level up your AI product skills.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className={`group glass-card rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-5 shadow-lg ${item.shadowColor} group-hover:scale-110 transition-transform duration-300`}
              >
                <item.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-white mb-2.5">{item.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
