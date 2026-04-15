import { ArrowRight, CalendarDays, MapPin, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] animate-pulse-slow" style={{ animationDelay: '4s' }} />

      {/* Floating geometric shapes */}
      <div className="absolute top-20 right-1/4 w-3 h-3 bg-violet-400/40 rounded-full animate-float" />
      <div className="absolute top-1/3 left-[15%] w-2 h-2 bg-cyan-400/50 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-1/3 right-[20%] w-4 h-4 border border-violet-400/30 rotate-45 animate-float" style={{ animationDelay: '3s' }} />
      <div className="absolute top-[60%] left-[10%] w-2.5 h-2.5 border border-cyan-400/30 rounded-full animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-white/70">
            June 14, 2026 · Copenhagen, Denmark
          </span>
        </div>

        {/* Main Title */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-6 animate-fade-in-up"
          style={{ fontFamily: "'Space Grotesk', sans-serif", animationDelay: '0.15s' }}
        >
          <span className="text-white">AI</span>
          <span className="gradient-text"> × </span>
          <span className="text-white">Product</span>
          <br />
          <span className="gradient-text">Design</span>
          <span className="text-white"> Meetup</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
          style={{ animationDelay: '0.3s' }}
        >
          Where creativity meets intelligence. A full day of workshops, talks,
          and community-driven inspiration for designers, PMs, and developers
          shaping the future of AI products.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up"
          style={{ animationDelay: '0.45s' }}
        >
          <a
            href="#register"
            className="group inline-flex items-center gap-2.5 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl hover:from-violet-500 hover:to-cyan-500 transition-all duration-300 shadow-2xl shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-1"
          >
            Grab Your Spot
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#schedule"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300"
          >
            View Schedule
          </a>
        </div>

        {/* Stats Row */}
        <div
          className="grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
            <CalendarDays className="w-5 h-5 text-violet-400" />
            <span className="text-2xl font-bold text-white">1</span>
            <span className="text-xs text-white/40">Full Day</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
            <Users className="w-5 h-5 text-cyan-400" />
            <span className="text-2xl font-bold text-white">200+</span>
            <span className="text-xs text-white/40">Attendees</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
            <MapPin className="w-5 h-5 text-blue-400" />
            <span className="text-2xl font-bold text-white">CPH</span>
            <span className="text-xs text-white/40">Copenhagen</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  );
}
