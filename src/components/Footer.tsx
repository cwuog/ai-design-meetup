import { Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      {/* Top CTA Strip */}
      <div className="bg-gradient-to-r from-violet-600/10 via-cyan-600/10 to-violet-600/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-center">
          <h3
            className="text-2xl sm:text-3xl font-bold text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Ready to shape the future of AI design?
          </h3>
          <p className="text-white/40 mb-6 max-w-lg mx-auto">
            200 seats. One incredible day. Don't miss Copenhagen's most inspiring AI product design gathering.
          </p>
          <a
            href="#register"
            className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl hover:from-violet-500 hover:to-cyan-500 transition-all duration-300 shadow-2xl shadow-violet-500/20 hover:shadow-violet-500/40 hover:-translate-y-0.5"
          >
            Register Now — It's Free
          </a>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-sm tracking-tight text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              AI×Design Meetup CPH
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors">Code of Conduct</a>
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Contact</a>
          </div>

          {/* Credit */}
          <p className="text-xs text-white/20 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-rose-400/60" /> in Copenhagen
          </p>
        </div>
      </div>
    </footer>
  );
}
