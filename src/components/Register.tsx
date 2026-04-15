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
  { value: 'designer', label: 'Designer', icon: Palette },
  { value: 'pm', label: 'Product Manager', icon: Users },
  { value: 'developer', label: 'Developer', icon: Code },
  { value: 'other', label: 'Other', icon: Sparkles },
];

const interestOptions = [
  'AI Prototyping',
  'Design Systems',
  'User Research',
  'Ethics in AI',
  'Prompt Engineering',
  'Cross-functional Collaboration',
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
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
              You're In! 🎉
            </h3>
            <p className="text-white/40 mb-2">
              We've saved a spot for you, <span className="text-white font-medium">{formData.name}</span>.
            </p>
            <p className="text-sm text-white/30">
              Check your inbox at <span className="text-cyan-400">{formData.email}</span> for confirmation details and your personalized agenda.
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
            Secure Your Spot
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Join the <span className="gradient-text">Meetup</span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto text-lg">
            Free admission. Limited to 200 seats. Register now and be part of Copenhagen's biggest AI design event.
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
                <label className="block text-sm font-medium text-white/60 mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Email *</label>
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
              <label className="block text-sm font-medium text-white/60 mb-2">Company / Organization</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Where do you work?"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-colors text-sm"
              />
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-3">Your Role *</label>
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
              <label className="block text-sm font-medium text-white/60 mb-3">Topics of Interest</label>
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

            {/* Submit */}
            <button
              type="submit"
              disabled={!formData.name || !formData.email || !formData.role}
              className="w-full flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl hover:from-violet-500 hover:to-cyan-500 transition-all duration-300 shadow-2xl shadow-violet-500/20 hover:shadow-violet-500/40 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-violet-500/20 disabled:hover:from-violet-600 disabled:hover:to-cyan-600"
            >
              <Send className="w-5 h-5" />
              Register for Free
            </button>

            <p className="text-center text-xs text-white/20">
              By registering you agree to our code of conduct. We respect your privacy — no spam, ever.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
