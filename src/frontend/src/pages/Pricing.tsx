import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Free",
    price: { monthly: 0, annual: 0 },
    credits: 5,
    popular: false,
    features: [
      "5 credits/month",
      "720p export",
      "Watermark on videos",
      "Basic templates",
      "Auto subtitles",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: { monthly: 19, annual: 15 },
    credits: 100,
    popular: true,
    features: [
      "100 credits/month",
      "1080p export",
      "No watermark",
      "All 6 templates",
      "Priority processing",
      "AI voice generation",
      "Music sync",
      "Viral optimization",
      "Email support",
    ],
  },
  {
    name: "Business",
    price: { monthly: 49, annual: 39 },
    credits: 500,
    popular: false,
    features: [
      "500 credits/month",
      "4K export",
      "No watermark",
      "All features",
      "API access",
      "Custom branding",
      "Team collaboration",
      "Priority support",
      "Analytics dashboard",
    ],
  },
];

const faqs = [
  {
    q: "What is a credit?",
    a: "One credit = one AI-processed video up to 10 minutes. Longer videos use 2-3 credits.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes, cancel at any time. You'll retain access until the end of your billing period.",
  },
  {
    q: "Do unused credits roll over?",
    a: "Pro and Business credits roll over up to 2 months. Free credits reset monthly.",
  },
  {
    q: "What video formats are supported?",
    a: "We support MP4, MOV, AVI, MKV, and WebM files up to 2GB.",
  },
  {
    q: "Is there a free trial for Pro?",
    a: "Free accounts get 5 credits to try all features. No credit card required.",
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#070A12] text-white">
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#070A12]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/assets/generated/logo-transparent.dim_200x200.png"
              alt="logo"
              className="w-8 h-8 rounded-xl"
            />
            <span className="font-bold">AutoEdit AI Pro</span>
          </Link>
          <div className="flex gap-3">
            <Link
              to="/login"
              className="text-gray-400 hover:text-white text-sm px-4 py-2"
            >
              Login
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-sm font-semibold"
            >
              Start Free
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-14">
          <h1 className="text-4xl sm:text-6xl font-extrabold mb-4">
            Simple,{" "}
            <span className="bg-gradient-to-r from-[#A855F7] to-[#7C3AED] bg-clip-text text-transparent">
              Transparent
            </span>{" "}
            Pricing
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Start free. Upgrade when you need more power.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${!annual ? "bg-purple-500/30 text-white" : "text-gray-400"}`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${annual ? "bg-purple-500/30 text-white" : "text-gray-400"}`}
            >
              Annual{" "}
              <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-300 text-xs">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl border p-8 relative flex flex-col ${
                p.popular
                  ? "bg-gradient-to-b from-purple-500/20 to-transparent border-purple-500/50 shadow-[0_0_50px_rgba(124,58,237,0.25)]"
                  : "bg-white/5 border-white/10"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-xs font-bold">
                  ⭐ Most Popular
                </div>
              )}
              <div>
                <div className="text-gray-400 text-sm mb-1">{p.name}</div>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-5xl font-extrabold">
                    ${annual ? p.price.annual : p.price.monthly}
                  </span>
                  <span className="text-gray-500 mb-2">/mo</span>
                </div>
                {annual && p.price.annual > 0 && (
                  <div className="text-green-400 text-xs mb-4">
                    Save ${(p.price.monthly - p.price.annual) * 12}/year
                  </div>
                )}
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
              </div>
              <Link
                to="/login"
                className={`mt-auto block py-3 rounded-full text-center font-semibold text-sm ${
                  p.popular
                    ? "bg-gradient-to-r from-[#7C3AED] to-[#A855F7] hover:opacity-90"
                    : "border border-white/20 hover:bg-white/10"
                } transition-all`}
              >
                {p.name === "Free" ? "Get Started" : "Upgrade Now"}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div
                key={f.q}
                className="rounded-xl bg-white/5 border border-white/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                  <span className="font-medium text-sm">{f.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-gray-400">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
