import { useState } from 'react';
import { Send, CheckCircle2, Sparkles, Users, Palette, Code } from 'lucide-react';
import { useInView } from '../hooks/useInView';

type Role = 'designer' | 'pm' | 'developer' | 'other';

interface FormData {
  name: string;
  email: string;
  role: Role | '';
  company: string;
  interests: string[];
}

const roles: { value: Role; label: string; icon: React.ElementType }[] = [
  { value: 'designer', label: '设计师', icon: Palette },
  { value: 'pm', label: '产品经理', icon: Users },
  { value: 'developer', label: '开发者', icon: Code },
  { value: 'other', label: '其他', icon: Sparkles },
];

const interestOptions = [
  'AI 原型制作',
  '设计系统',
  '用户研究',
  'AI 伦理',
  '提示词工程',
  '跨职能协作',
];

export default function Register() {
  const { ref, isInView } = useInView();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    role: '',
    company: '',
    interests: [],
  });

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/.netlify/functions/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || '提交失败');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : '网络错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="register" className="relative py-28 sm:py-36 overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-lg mx-auto px-4 text-center">
          <div className="glass-card rounded-3xl p-10 sm:p-12">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-2xl shadow-emerald-500/25">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              报名成功！🎉
            </h3>
            <p className="text-white/40 mb-2">
              我们已为你预留了席位，<span className="text-white font-medium">{formData.name}</span>。
            </p>
            <p className="text-sm text-white/30">
              请查看 <span className="text-cyan-400">{formData.email}</span> 的收件箱，获取确认详情和你的专属日程。
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/8 rounded-full blur-[120px]" />

      <div ref={ref} className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-emerald-400 mb-4">
            锁定你的席位
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            加入 <span className="gradient-text">Meetup</span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto text-lg">
            免费参加，仅限 200 个席位。立即报名，成为哥本哈根最盛大 AI 设计活动的一员。
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className={`glass-card rounded-3xl p-6 sm:p-10 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="space-y-6">
            {/* Name + Email row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">姓名 *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="请输入你的姓名"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">邮箱 *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-colors text-sm"
                />
              </div>
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">公司 / 组织</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="你所在的公司或组织"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-colors text-sm"
              />
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-3">你的角色 *</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {roles.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: r.value })}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-200 ${
                      formData.role === r.value
                        ? 'bg-violet-500/15 border-violet-500/40 text-violet-300'
                        : 'bg-white/[0.02] border-white/10 text-white/40 hover:bg-white/5 hover:text-white/60'
                    }`}
                  >
                    <r.icon className="w-5 h-5" />
                    <span className="text-xs font-medium">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Interest Tags */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-3">感兴趣的话题</label>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
                      formData.interests.includes(interest)
                        ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                        : 'bg-white/[0.02] border-white/10 text-white/40 hover:bg-white/5'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="text-sm text-red-400 text-center bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={!formData.name || !formData.email || !formData.role || loading}
              className="w-full flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl hover:from-violet-500 hover:to-cyan-500 transition-all duration-300 shadow-2xl shadow-violet-500/20 hover:shadow-violet-500/40 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-violet-500/20 disabled:hover:from-violet-600 disabled:hover:to-cyan-600"
            >
              <Send className={`w-5 h-5 ${loading ? 'animate-pulse' : ''}`} />
              {loading ? '提交中...' : '免费报名'}
            </button>

            <p className="text-center text-xs text-white/20">
              报名即表示你同意我们的行为准则。我们尊重你的隐私——绝不发送垃圾邮件。
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
