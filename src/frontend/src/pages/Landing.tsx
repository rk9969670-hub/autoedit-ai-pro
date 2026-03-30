import {
  Check,
  ChevronRight,
  Menu,
  Mic,
  Music,
  Palette,
  Play,
  Scissors,
  Sparkles,
  Star,
  TrendingUp,
  Upload,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const features = [
  {
    icon: <Scissors className="w-6 h-6" />,
    title: "Smart Cut",
    desc: "AI detects and removes silences, mistakes, and low-quality moments automatically.",
  },
  {
    icon: <span className="text-xl">📝</span>,
    title: "Auto Subtitles",
    desc: "Speech-to-text in Hindi & English with animated captions like TikTok/Reels.",
  },
  {
    icon: <Mic className="w-6 h-6" />,
    title: "AI Voice",
    desc: "Generate professional voiceovers in male/female voices for your videos.",
  },
  {
    icon: <Music className="w-6 h-6" />,
    title: "Music Sync",
    desc: "Auto-match trending background music synced perfectly to your video cuts.",
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "Color Grade",
    desc: "Cinematic LUT filters, auto color correction, and lighting enhancement.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Viral Boost",
    desc: "AI-generated hooks, titles, hashtags, and optimal posting time suggestions.",
  },
];

const templates = [
  {
    icon: "▶️",
    name: "YouTube Long Form",
    desc: "Optimized for 10-60 min content",
  },
  {
    icon: "📱",
    name: "Shorts / TikTok",
    desc: "Vertical 9:16 under 60 seconds",
  },
  { icon: "🎬", name: "Instagram Reels", desc: "Trending reel format" },
  { icon: "🎒", name: "Vlog Style", desc: "Travel & lifestyle editing" },
  { icon: "🎙️", name: "Podcast Clip", desc: "Audiogram with captions" },
  { icon: "🎮", name: "Gaming Highlight", desc: "Epic moments & montage" },
];

const pricing = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    credits: 5,
    features: [
      "5 credits/month",
      "720p export",
      "Watermark",
      "Basic templates",
      "Auto subtitles",
    ],
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    credits: 100,
    popular: true,
    features: [
      "100 credits/month",
      "1080p export",
      "No watermark",
      "All templates",
      "Priority processing",
      "AI voice generation",
      "Music sync",
    ],
  },
  {
    name: "Business",
    price: "$49",
    period: "/month",
    credits: 500,
    features: [
      "500 credits/month",
      "4K export",
      "No watermark",
      "All features",
      "API access",
      "Custom branding",
      "Priority support",
    ],
  },
];

const testimonials = [
  {
    name: "Riya Sharma",
    handle: "@riya_creates",
    text: "AutoEdit AI Pro turned my 2-hour raw vlog into a viral Reel in minutes. I gained 50k followers in a week!",
    avatar: "RS",
  },
  {
    name: "Arjun Mehta",
    handle: "@arjuntech",
    text: "The AI subtitles in Hindi are perfect. My watch time doubled because of the captions feature alone.",
    avatar: "AM",
  },
  {
    name: "Sarah Johnson",
    handle: "@sarah_vlogs",
    text: "I used to spend 8 hours editing. Now it's done in 10 minutes and looks WAY more professional.",
    avatar: "SJ",
  },
];

export default function Landing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#070A12] text-white overflow-x-hidden">
      {/* Purple glow blobs */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-1/3 left-0 w-[400px] h-[400px] bg-violet-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#070A12]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/assets/generated/logo-transparent.dim_200x200.png"
              alt="logo"
              className="w-8 h-8 rounded-xl"
            />
            <span className="font-bold text-lg">AutoEdit AI Pro</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Features
            </a>
            <a
              href="#templates"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Templates
            </a>
            <Link
              to="/pricing"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Pricing
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/login"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Login
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-sm font-semibold hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(124,58,237,0.4)]"
            >
              Start Free
            </Link>
          </div>
          <button
            type="button"
            className="md:hidden text-gray-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/5 px-4 py-4 flex flex-col gap-4 bg-[#070A12]">
            <a href="#features" className="text-gray-400 text-sm">
              Features
            </a>
            <a href="#templates" className="text-gray-400 text-sm">
              Templates
            </a>
            <Link to="/pricing" className="text-gray-400 text-sm">
              Pricing
            </Link>
            <Link to="/login" className="text-gray-400 text-sm">
              Login
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-sm font-semibold text-center"
            >
              Start Free
            </Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm mb-6">
          <Sparkles className="w-4 h-4" />
          <span>AI-Powered Video Editing</span>
        </div>
        <h1 className="text-5xl sm:text-7xl font-extrabold leading-tight mb-6">
          <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Effortless AI
          </span>
          <br />
          <span className="bg-gradient-to-r from-[#A855F7] to-[#7C3AED] bg-clip-text text-transparent">
            Video Editing
          </span>
        </h1>
        <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
          Upload raw footage. AI does everything else. Zero editing skills
          needed. Viral-ready in minutes.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] font-semibold text-lg hover:opacity-90 transition-opacity shadow-[0_0_40px_rgba(124,58,237,0.4)]"
          >
            <Sparkles className="w-5 h-5" /> Get Started Free
          </button>
          <button
            type="button"
            className="flex items-center gap-2 px-8 py-4 rounded-full border border-white/10 bg-white/5 font-semibold hover:bg-white/10 transition-colors"
          >
            <Play className="w-5 h-5" /> Watch Demo
          </button>
        </div>
      </section>

      {/* Demo Card */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-8 shadow-[0_0_60px_rgba(124,58,237,0.15)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-white">AI Video Processing</h3>
            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs">
              Upload Video
            </span>
          </div>
          {/* Upload zone */}
          <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center mb-8 hover:border-purple-500/40 transition-colors cursor-pointer">
            <Upload className="w-10 h-10 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">
              Drag & Drop your footage here
            </p>
            <p className="text-gray-600 text-xs mt-1">
              MP4, MOV, AVI up to 2GB
            </p>
          </div>
          {/* Pipeline */}
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
            {[
              "📁 Input",
              "🧠 AI Analysis",
              "💬 Subtitles",
              "🎵 Music Sync",
              "⬇️ Export",
            ].map((stage, i) => (
              <div
                key={stage}
                className="flex items-center gap-2 flex-shrink-0"
              >
                <div
                  className={`px-3 py-2 rounded-xl border text-sm font-medium whitespace-nowrap ${
                    i === 1
                      ? "bg-purple-500/20 border-purple-500/40 text-purple-200"
                      : "bg-white/5 border-white/10 text-gray-400"
                  }`}
                >
                  {stage}
                </div>
                {i < 4 && (
                  <ChevronRight className="w-4 h-4 text-gray-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            AI Video Creation{" "}
            <span className="bg-gradient-to-r from-[#A855F7] to-[#7C3AED] bg-clip-text text-transparent">
              Reimagined
            </span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Everything you need to create viral content, fully automated by AI.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 hover:border-purple-500/30 hover:bg-white/8 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-300 mb-4 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              <div className="mt-4 text-purple-400 text-sm flex items-center gap-1">
                Learn more <ChevronRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">How It Works</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              icon: <Upload className="w-8 h-8" />,
              title: "Upload Your Video",
              desc: "Drop your raw footage. Any format, any length.",
            },
            {
              step: "02",
              icon: <Zap className="w-8 h-8" />,
              title: "AI Processes It",
              desc: "Our AI analyzes, edits, adds subtitles, music, and effects.",
            },
            {
              step: "03",
              icon: <Play className="w-8 h-8" />,
              title: "Download & Post",
              desc: "Get your viral-ready video in minutes. Post everywhere.",
            },
          ].map((s) => (
            <div key={s.title} className="text-center">
              <div className="relative inline-flex w-20 h-20 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] items-center justify-center mb-6 shadow-[0_0_30px_rgba(124,58,237,0.4)]">
                {s.icon}
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#0B1020] border border-white/10 text-xs font-bold flex items-center justify-center text-purple-300">
                  {s.step}
                </span>
              </div>
              <h3 className="font-semibold text-xl mb-2">{s.title}</h3>
              <p className="text-gray-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            Video Templates
          </h2>
          <p className="text-gray-400">
            Choose a style and AI optimizes everything for that platform.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {templates.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl bg-white/5 border border-white/10 p-5 text-center hover:border-purple-500/40 hover:bg-purple-500/10 transition-all cursor-pointer"
            >
              <div className="text-3xl mb-3">{t.icon}</div>
              <div className="font-semibold text-sm mb-1">{t.name}</div>
              <div className="text-gray-500 text-xs">{t.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            Simple Pricing
          </h2>
          <p className="text-gray-400">
            Start free, upgrade when you need more.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricing.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl border p-8 relative ${
                p.popular
                  ? "bg-gradient-to-b from-purple-500/20 to-transparent border-purple-500/50 shadow-[0_0_40px_rgba(124,58,237,0.3)]"
                  : "bg-white/5 border-white/10"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-xs font-semibold">
                  Most Popular
                </div>
              )}
              <div className="text-gray-400 mb-2">{p.name}</div>
              <div className="text-4xl font-bold mb-1">
                {p.price}
                <span className="text-gray-500 text-base font-normal">
                  {p.period}
                </span>
              </div>
              <div className="text-purple-300 text-sm mb-6">
                {p.credits} credits/month
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <Check className="w-4 h-4 text-purple-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/login"
                className={`block w-full py-3 rounded-full text-center font-semibold text-sm transition-all ${
                  p.popular
                    ? "bg-gradient-to-r from-[#7C3AED] to-[#A855F7] hover:opacity-90 shadow-[0_0_20px_rgba(124,58,237,0.4)]"
                    : "border border-white/20 hover:bg-white/10"
                }`}
              >
                {p.popular ? "Get Started" : "Choose Plan"}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            Creators Love It
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl bg-white/5 border border-white/10 p-6"
            >
              <div className="flex items-center gap-1 text-yellow-400 mb-4">
                {[...Array(5)].map((_, j) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: star icons are positional
                  <Star key={j} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#A855F7] flex items-center justify-center text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.handle}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-24 text-center">
        <div className="rounded-3xl bg-gradient-to-br from-purple-900/40 to-violet-900/20 border border-purple-500/20 p-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Ready to Go Viral?
          </h2>
          <p className="text-gray-400 mb-8">
            Join 10,000+ creators already using AutoEdit AI Pro
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] font-semibold text-lg hover:opacity-90 transition-opacity shadow-[0_0_40px_rgba(124,58,237,0.4)]"
          >
            <Sparkles className="w-5 h-5" /> Start for Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <img
              src="/assets/generated/logo-transparent.dim_200x200.png"
              alt="logo"
              className="w-7 h-7 rounded-lg"
            />
            <span className="font-semibold">AutoEdit AI Pro</span>
          </div>
          <div className="flex gap-6 text-gray-500 text-sm">
            <a href="#features" className="hover:text-gray-300">
              Features
            </a>
            <Link to="/pricing" className="hover:text-gray-300">
              Pricing
            </Link>
            <Link to="/privacy" className="hover:text-gray-300">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-gray-300">
              Terms
            </Link>
          </div>
          <div className="text-gray-600 text-sm">© 2026 AutoEdit AI Pro</div>
        </div>
      </footer>
    </div>
  );
}
