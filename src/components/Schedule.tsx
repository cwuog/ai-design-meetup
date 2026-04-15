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
    title: '开门签到 & 早餐',
    description: '签到领取参会证和欢迎礼包，享用咖啡和丹麦酥，开始早场社交。',
    type: 'break',
    icon: Coffee,
  },
  {
    time: '09:15',
    title: '开场主题演讲：AI 原生设计时代',
    speaker: 'Sarah Chen',
    description: 'AI 如何从根本上重塑产品设计流程——从创意构思到像素级精确的原型设计。',
    type: 'talk',
    icon: Mic2,
  },
  {
    time: '10:00',
    title: '构建 AI 产品中的用户信任',
    speaker: 'Marcus Rivera',
    description: '深入探讨如何通过透明的 AI 交互、可解释性和伦理设计模式来建立用户信任。',
    type: 'talk',
    icon: Mic2,
  },
  {
    time: '10:45',
    title: '茶歇 & 作品展览',
    description: '浏览社区作品展览，为你最喜欢的 AI 项目投票，与创作者面对面交流。',
    type: 'break',
    icon: Coffee,
  },
  {
    time: '11:15',
    title: '工作坊：AI 工具快速原型制作',
    speaker: 'Elena Kowalski',
    description: '实操环节——在 90 分钟内使用最新的设计和编码工具，构建一个可运行的 AI 原型。',
    type: 'workshop',
    icon: Wrench,
  },
  {
    time: '12:45',
    title: '午餐 & 社交',
    description: '享用精选北欧午餐。按兴趣和专长分组的引导式社交桌，让对话更有深度。',
    type: 'break',
    icon: Coffee,
  },
  {
    time: '14:00',
    title: '圆桌讨论：产品经理 × 设计师 × 工程师',
    speaker: '嘉宾座谈',
    description: '跨职能团队如何高效交付 AI 产品。真实的协作故事、冲突和突破。',
    type: 'talk',
    icon: Users,
  },
  {
    time: '15:00',
    title: '工作坊：面向 AI 的设计系统',
    speaker: 'Akira Tanaka',
    description: '构建自适应组件库，优雅地处理 AI 生成内容、加载状态和不确定性。',
    type: 'workshop',
    icon: Wrench,
  },
  {
    time: '16:30',
    title: '闪电演讲 & AI Demo 竞技场',
    description: '五场快节奏演讲，紧接现场产品演示。观众票选最具创新力的 AI 解决方案。',
    type: 'ceremony',
    icon: Trophy,
  },
  {
    time: '17:30',
    title: '闭幕演讲 & 社区颁奖',
    speaker: 'Dr. Lena Björk',
    description: '回顾精彩的一天，为杰出项目颁奖，展望 AI 产品设计的未来方向。',
    type: 'ceremony',
    icon: Trophy,
  },
  {
    time: '18:15',
    title: 'Afterparty & 现场音乐',
    description: '在天台派对放松身心，享受精酿鸡尾酒、现场 DJ 和哥本哈根全景。',
    type: 'social',
    icon: Music,
  },
];

const typeStyles: Record<string, { dot: string; badge: string; badgeText: string }> = {
  talk: { dot: 'bg-violet-500', badge: 'bg-violet-500/10 text-violet-400', badgeText: '演讲' },
  workshop: { dot: 'bg-cyan-500', badge: 'bg-cyan-500/10 text-cyan-400', badgeText: '工作坊' },
  break: { dot: 'bg-amber-500', badge: 'bg-amber-500/10 text-amber-400', badgeText: '休息' },
  social: { dot: 'bg-rose-500', badge: 'bg-rose-500/10 text-rose-400', badgeText: '社交' },
  ceremony: { dot: 'bg-emerald-500', badge: 'bg-emerald-500/10 text-emerald-400', badgeText: '特别环节' },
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
            一天的旅程
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            全天<span className="gradient-text">日程</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg">
            2026 年 6 月 14 日——精心策划的一天，充满灵感、学习和连接。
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
