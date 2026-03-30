import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { AdminStats, VideoProject } from "../backend";
import Layout from "../components/Layout";
import { useActor } from "../hooks/useActor";

const MOCK_STATS: AdminStats = {
  totalUsers: BigInt(1247),
  activeSubscriptions: BigInt(342),
  totalRevenue: BigInt(8920),
  processingJobs: BigInt(15),
  completedVideos: BigInt(5832),
};

export default function Admin() {
  const navigate = useNavigate();
  const { actor } = useActor();
  const [stats, setStats] = useState<AdminStats>(MOCK_STATS);
  const [queue, setQueue] = useState<VideoProject[]>([]);
  const [toggles, setToggles] = useState({
    subtitles: true,
    voice: true,
    music: true,
    viralOpt: true,
    autoUpload: false,
  });

  useEffect(() => {
    if (!actor) return;
    actor
      .isCallerAdmin()
      .then((isAdmin) => {
        if (!isAdmin) navigate("/dashboard");
      })
      .catch(() => {});
    actor
      .getAdminStats()
      .then(setStats)
      .catch(() => {});
    actor
      .getProcessingQueue()
      .then(setQueue)
      .catch(() => {});
  }, [actor, navigate]);

  const statCards = [
    {
      label: "Total Users",
      value: Number(stats.totalUsers).toLocaleString(),
      icon: "👥",
      color: "text-blue-400",
    },
    {
      label: "Active Subscriptions",
      value: Number(stats.activeSubscriptions).toLocaleString(),
      icon: "💳",
      color: "text-purple-400",
    },
    {
      label: "Total Revenue",
      value: `$${Number(stats.totalRevenue).toLocaleString()}`,
      icon: "💰",
      color: "text-green-400",
    },
    {
      label: "Processing Jobs",
      value: Number(stats.processingJobs).toLocaleString(),
      icon: "⚙️",
      color: "text-yellow-400",
    },
    {
      label: "Completed Videos",
      value: Number(stats.completedVideos).toLocaleString(),
      icon: "✅",
      color: "text-emerald-400",
    },
  ];

  return (
    <Layout>
      <div className="p-6 sm:p-8 max-w-7xl">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 text-xs font-medium">
              Admin
            </span>
          </div>
          <p className="text-gray-400 text-sm">
            Platform overview and controls
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
          {statCards.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white/5 border border-white/10 p-5"
            >
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-gray-500 text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Processing Queue */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 mb-6">
          <h2 className="font-semibold text-white mb-4">
            Processing Queue{" "}
            {queue.length > 0 && (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs">
                {queue.length}
              </span>
            )}
          </h2>
          {queue.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No videos currently processing
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-500 text-left border-b border-white/5">
                    <th className="pb-3 pr-4">Title</th>
                    <th className="pb-3 pr-4">Stage</th>
                    <th className="pb-3 pr-4">Progress</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {queue.map((p) => (
                    <tr key={p.id} className="border-b border-white/5">
                      <td className="py-3 pr-4 text-white">{p.title}</td>
                      <td className="py-3 pr-4 text-gray-400">
                        {p.processingStage}
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-white/10 rounded-full">
                            <div
                              className="h-full bg-purple-500 rounded-full"
                              style={{ width: `${Number(p.progressPercent)}%` }}
                            />
                          </div>
                          <span className="text-gray-500 text-xs">
                            {Number(p.progressPercent)}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className="px-2 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs">
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Feature Toggles */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
          <h2 className="font-semibold text-white mb-6">Feature Toggles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                key: "subtitles",
                label: "AI Subtitles",
                desc: "Auto caption generation",
              },
              {
                key: "voice",
                label: "AI Voice",
                desc: "Text-to-speech generation",
              },
              {
                key: "music",
                label: "Background Music",
                desc: "Beat-sync music",
              },
              {
                key: "viralOpt",
                label: "Viral Optimization",
                desc: "Hooks and hashtags",
              },
              {
                key: "autoUpload",
                label: "Auto Upload",
                desc: "YouTube/Instagram upload",
              },
            ].map((f) => (
              <div
                key={f.key}
                className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3"
              >
                <div>
                  <div className="font-medium text-sm text-white">
                    {f.label}
                  </div>
                  <div className="text-gray-500 text-xs">{f.desc}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setToggles((prev) => ({
                      ...prev,
                      [f.key]: !prev[f.key as keyof typeof prev],
                    }))
                  }
                  className={`w-12 h-6 rounded-full transition-all flex items-center ${
                    toggles[f.key as keyof typeof toggles]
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
