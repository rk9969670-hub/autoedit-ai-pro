import { Check, Copy, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Settings() {
  const { identity } = useInternetIdentity();
  const { actor } = useActor();
  const [referralCode, setReferralCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    processing: true,
    marketing: false,
  });

  const principalId = identity?.getPrincipal().toString() || "";
  const shortPrincipal = principalId
    ? `${principalId.slice(0, 12)}...${principalId.slice(-6)}`
    : "";

  const generateCode = async () => {
    const fallback = `AUTOEDIT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    if (!actor) {
      setReferralCode(fallback);
      return;
    }
    const code = await actor.generateReferralCode().catch(() => fallback);
    setReferralCode(code);
  };

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Layout>
      <div className="p-6 sm:p-8 max-w-2xl space-y-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-gray-400 text-sm mt-1">
            Manage your account and preferences
          </p>
        </div>

        {/* Profile */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
          <h2 className="font-semibold text-white mb-4">Profile</h2>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#A855F7] flex items-center justify-center text-xl font-bold">
              {principalId.slice(0, 2).toUpperCase() || "AI"}
            </div>
            <div>
              <div className="font-semibold text-white">Your Account</div>
              <div className="text-gray-500 text-xs mt-1 font-mono">
                {shortPrincipal || "Connect to view"}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => copy(principalId)}
            className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-green-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            Copy Principal ID
          </button>
        </div>

        {/* Subscription */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
          <h2 className="font-semibold text-white mb-4">Subscription</h2>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-medium text-white">Free Plan</div>
              <div className="text-gray-500 text-sm">5 credits/month</div>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/10 text-gray-300 text-xs">
              Active
            </span>
          </div>
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Credits used</span>
              <span>3 / 5</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] rounded-full"
                style={{ width: "60%" }}
              />
            </div>
          </div>
          <Link
            to="/pricing"
            className="block w-full py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-center font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Upgrade to Pro
          </Link>
        </div>

        {/* Referral */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
          <h2 className="font-semibold text-white mb-2">Referral Program</h2>
          <p className="text-gray-400 text-sm mb-4">
            Invite friends and earn 10 bonus credits per referral.
          </p>
          {referralCode ? (
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-mono text-sm text-purple-300">
                {referralCode}
              </div>
              <button
                type="button"
                onClick={() => copy(referralCode)}
                className="p-3 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 hover:bg-purple-500/30 transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={generateCode}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 text-sm font-medium hover:bg-purple-500/30 transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Generate Referral Code
            </button>
          )}
        </div>

        {/* Notifications */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
          <h2 className="font-semibold text-white mb-4">Notifications</h2>
          <div className="space-y-3">
            {[
              {
                key: "processing",
                label: "Processing Complete",
                desc: "When your video is ready",
              },
              {
                key: "email",
                label: "Email Notifications",
                desc: "Weekly tips and updates",
              },
              {
                key: "marketing",
                label: "Marketing Emails",
                desc: "Promotions and offers",
              },
            ].map((n) => (
              <div key={n.key} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-white">
                    {n.label}
                  </div>
                  <div className="text-gray-500 text-xs">{n.desc}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setNotifications((prev) => ({
                      ...prev,
                      [n.key]: !prev[n.key as keyof typeof prev],
                    }))
                  }
                  className={`w-12 h-6 rounded-full transition-all flex items-center ${
                    notifications[n.key as keyof typeof notifications]
                      ? "bg-purple-500 justify-end"
                      : "bg-white/10 justify-start"
                  }`}
                >
                  <div className="w-5 h-5 rounded-full bg-white mx-0.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
