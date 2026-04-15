import { MapPin, Train, Plane, Building2, Wifi, Coffee } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const amenities = [
  { icon: Wifi, label: '高速 WiFi' },
  { icon: Coffee, label: '全天茶歇' },
  { icon: Building2, label: '现代化设施' },
];

const transport = [
  {
    icon: Train,
    title: '地铁出行',
    description: 'M3 城市环线到 Nørreport 站，步行 5 分钟即达。从哥本哈根市内任何地方出发都很便捷。',
  },
  {
    icon: Plane,
    title: '从机场出发',
    description: '哥本哈根机场 → M2 地铁到 Nørreport（15 分钟），直达无需换乘。',
  },
  {
    icon: Building2,
    title: '周边酒店',
    description: 'Hotel Sanders（步行 2 分钟）、71 Nyhavn（8 分钟）、Nobis Copenhagen（5 分钟）。使用优惠码 AIDESIGN 享受特价。',
  },
];

export default function Venue() {
  const { ref, isInView } = useInView();

  return (
    <section id="venue" className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[120px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-blue-400 mb-4">
            活动地点
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            相约<span className="gradient-text">哥本哈根</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg">
            一座世界级场馆，坐落于欧洲最具设计灵感的城市中心。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Venue Card */}
          <div
            className={`glass-card rounded-2xl overflow-hidden transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            {/* Map/Image */}
            <div className="relative h-56 sm:h-64 bg-gradient-to-br from-violet-900/40 via-blue-900/30 to-cyan-900/40 overflow-hidden">
              {/* Decorative map-like pattern */}
              <div className="absolute inset-0 grid-bg opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-2xl">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-white font-semibold text-lg">BLOX / DAC</p>
                  <p className="text-white/40 text-sm">丹麦建筑中心</p>
                </div>
              </div>
              {/* Floating dots */}
              <div className="absolute top-6 right-8 w-2 h-2 bg-violet-400/60 rounded-full animate-float" />
              <div className="absolute bottom-10 left-12 w-1.5 h-1.5 bg-cyan-400/60 rounded-full animate-float" style={{ animationDelay: '2s' }} />
              <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-blue-400/60 rounded-full animate-float" style={{ animationDelay: '1s' }} />
            </div>

            {/* Venue Details */}
            <div className="p-6 sm:p-8">
              <div className="flex items-start gap-3 mb-5">
                <MapPin className="w-5 h-5 text-violet-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Bryghuspladsen 10</p>
                  <p className="text-white/40 text-sm">1473 哥本哈根 K，丹麦</p>
                </div>
              </div>

              <p className="text-sm text-white/35 leading-relaxed mb-6">
                BLOX 是哥本哈根首屈一指的创意中心——由 OMA / Rem Koolhaas 设计的地标性海滨建筑。
                建筑、设计与科技在同一屋檐下完美融合。
              </p>

              {/* Amenities */}
              <div className="flex flex-wrap gap-3">
                {amenities.map((a) => (
                  <div key={a.label} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-sm text-white/50">
                    <a.icon className="w-3.5 h-3.5" />
                    {a.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Transport Info */}
          <div
            className={`space-y-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <h3 className="text-xl font-semibold text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              如何到达
            </h3>

            {transport.map((t, index) => (
              <div
                key={t.title}
                className="glass-card rounded-xl p-5 flex gap-4 group hover:-translate-y-0.5 transition-all duration-300"
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-colors">
                  <t.icon className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">{t.title}</h4>
                  <p className="text-sm text-white/35 leading-relaxed">{t.description}</p>
                </div>
              </div>
            ))}

            {/* Fun Fact */}
            <div className="glass-card rounded-xl p-5 border-violet-500/20">
              <p className="text-xs font-semibold text-violet-400 uppercase tracking-wider mb-2">
                🇩🇰 为什么选择哥本哈根？
              </p>
              <p className="text-sm text-white/35 leading-relaxed">
                在世界设计排名中位居第一，哥本哈根是联合国教科文组织认定的"世界建筑之都"。
                蓬勃的科技生态和深厚的设计传统，使其成为重新想象 AI 产品设计的理想舞台。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
