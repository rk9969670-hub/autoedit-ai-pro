import { Shield, Sparkles, Zap } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Login() {
  const { identity, login, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) navigate("/dashboard", { replace: true });
  }, [identity, navigate]);

  return (
    <div className="min-h-screen bg-[#070A12] flex items-center justify-center px-4">
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-violet-600/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img
            src="/assets/generated/logo-transparent.dim_200x200.png"
            alt="logo"
            className="w-16 h-16 rounded-2xl mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-white mb-2">
            Welcome to AutoEdit AI Pro
          </h1>
          <p className="text-gray-400 text-sm">
            Sign in to start creating viral videos with AI
          </p>
        </div>

        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 shadow-[0_0_60px_rgba(124,58,237,0.15)]">
          <button
            type="button"
            onClick={login}
            disabled={isLoggingIn || isInitializing}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] font-semibold text-white hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(124,58,237,0.4)] mb-6"
          >
            {isLoggingIn ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />{" "}
                Connecting...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" /> Continue with Internet Identity
              </>
            )}
          </button>

          <div className="space-y-3">
            {[
              {
                icon: <Shield className="w-4 h-4 text-purple-400" />,
                text: "Decentralized & secure — no passwords",
              },
              {
                icon: <Zap className="w-4 h-4 text-purple-400" />,
                text: "Your data stays private on the blockchain",
              },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-3 text-sm text-gray-400"
              >
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
