import { MessageSquare, Wrench, Image, Lightbulb, Handshake, Rocket } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const highlights = [
  {
    icon: MessageSquare,
    title: '社区圆桌讨论',
    description: '参与小组深度对话，探讨 AI 产品设计中的真实挑战。分享实战经验，交流洞察，与同行建立深厚联系。',
    gradient: 'from-violet-500 to-purple-600',
    shadowColor: 'shadow-violet-500/20',
  },
  {
    icon: Wrench,
    title: '动手工作坊',
    description: '在导师指导下亲手实践。快速原型制作 AI 功能，探索设计工具链，带走周一就能用的真实技能。',
    gradient: 'from-cyan-500 to-blue-600',
    shadowColor: 'shadow-cyan-500/20',
  },
  {
    icon: Image,
    title: '用户作品展示',
    description: '在策划画廊中展示你的 AI 项目。获得行业领袖的反馈，用你的作品激发社区灵感。',
    gradient: 'from-blue-500 to-indigo-600',
    shadowColor: 'shadow-blue-500/20',
  },
  {
    icon: Lightbulb,
    title: '闪电演讲',
    description: '来自一线实践者的 5 分钟快节奏分享。发现意想不到的创意、新工具和关于 AI 产品设计的全新视角。',
    gradient: 'from-amber-500 to-orange-600',
    shadowColor: 'shadow-amber-500/20',
  },
  {
    icon: Handshake,
    title: '社交沙龙',
    description: '专为有效社交设计的空间。基于你的兴趣和专长，智能匹配相关领域的同行，促成有意义的连接。',
    gradient: 'from-emerald-500 to-teal-600',
    shadowColor: 'shadow-emerald-500/20',
  },
  {
    icon: Rocket,
    title: 'AI Demo 竞技场',
    description: '观看前沿 AI 产品的现场演示，为你最喜欢的作品投票，与最具创新力的 AI 设计团队面对面交流。',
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
            精彩等你来
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            不只是<span className="gradient-text">演讲</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg">
            为实干者打造的沉浸式体验。在这里连接、创造，全面提升你的 AI 产品设计能力。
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
