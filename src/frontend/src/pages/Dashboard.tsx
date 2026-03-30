import {
  AlertCircle,
  CheckCircle,
  Clock,
  Loader2,
  Play,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { VideoProject } from "../backend";
import { ProjectStatus, VideoTemplate } from "../backend";
import Layout from "../components/Layout";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const MOCK_PROJECTS: VideoProject[] = [
  {
    id: "demo-1",
    title: "My Travel Vlog - Bali 2024",
    status: ProjectStatus.completed,
    template: VideoTemplate.vlog,
    processingStage: "done" as any,
    progressPercent: BigInt(100),
    blob: "",
    user: null as any,
    aiFeatures: {
      subtitles: true,
      voiceGen: false,
      music: true,
      effects: true,
      viralOpt: true,
    },
    created: BigInt(Date.now()),
    updated: BigInt(Date.now()),
    duration: BigInt(300),
    metadata: {
      script: "",
      hashtags: "#travel #bali #vlog",
      suggestedTitle: "Bali Vlog 2024 🌴",
      postingTime: BigInt(0),
      suggestions: "",
    },
  },
  {
    id: "demo-2",
    title: "Tech Review - Latest iPhone",
    status: ProjectStatus.processing,
    template: VideoTemplate.youtube,
    processingStage: "edit" as any,
    progressPercent: BigInt(65),
    blob: "",
    user: null as any,
    aiFeatures: {
      subtitles: true,
      voiceGen: true,
      music: false,
      effects: true,
      viralOpt: true,
    },
    created: BigInt(Date.now()),
    updated: BigInt(Date.now()),
    duration: BigInt(600),
  },
  {
    id: "demo-3",
    title: "Morning Routine Reel",
    status: ProjectStatus.uploading,
    template: VideoTemplate.reels,
    processingStage: "upload" as any,
    progressPercent: BigInt(20),
    blob: "",
    user: null as any,
    aiFeatures: {
      subtitles: true,
      voiceGen: false,
      music: true,
      effects: false,
      viralOpt: false,
    },
    created: BigInt(Date.now()),
    updated: BigInt(Date.now()),
    duration: BigInt(30),
  },
];

const templateLabels: Record<string, string> = {
  youtube: "YouTube",
  shorts: "Shorts",
  reels: "Reels",
  vlog: "Vlog",
  podcast: "Podcast",
  gaming: "Gaming",
};

const templateColors: Record<string, string> = {
  youtube: "bg-red-500/20 text-red-300",
  shorts: "bg-pink-500/20 text-pink-300",
  reels: "bg-orange-500/20 text-orange-300",
  vlog: "bg-blue-500/20 text-blue-300",
  podcast: "bg-green-500/20 text-green-300",
  gaming: "bg-yellow-500/20 text-yellow-300",
};

function StatusBadge({ status }: { status: ProjectStatus }) {
  const map: Record<
    ProjectStatus,
    { label: string; className: string; icon: React.ReactNode }
  > = {
    [ProjectStatus.completed]: {
      label: "Completed",
      className: "bg-green-500/20 text-green-300",
      icon: <CheckCircle className="w-3 h-3" />,
    },
    [ProjectStatus.processing]: {
      label: "Processing",
      className: "bg-purple-500/20 text-purple-300",
      icon: <Loader2 className="w-3 h-3 animate-spin" />,
    },
    [ProjectStatus.uploading]: {
      label: "Uploading",
      className: "bg-blue-500/20 text-blue-300",
      icon: <Clock className="w-3 h-3" />,
    },
    [ProjectStatus.failed]: {
      label: "Failed",
      className: "bg-red-500/20 text-red-300",
      icon: <AlertCircle className="w-3 h-3" />,
    },
  };
  const s = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${s.className}`}
    >
      {s.icon}
      {s.label}
    </span>
  );
}

export default function Dashboard() {
  const { identity } = useInternetIdentity();
  const { actor } = useActor();
  const [projects, setProjects] = useState<VideoProject[]>(MOCK_PROJECTS);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!actor || !identity) return;
    setLoading(true);
    actor
      .getUserProjects(identity.getPrincipal())
      .then((p) => {
        if (p.length > 0) setProjects(p);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [actor, identity]);

  const handleDelete = async (id: string) => {
    if (!actor) return;
    await actor.deleteProject(id).catch(console.error);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const stats = [
    { label: "Total Videos", value: projects.length, icon: "🎬" },
    {
      label: "Processing",
      value: projects.filter((p) => p.status === ProjectStatus.processing)
        .length,
      icon: "⚙️",
    },
    {
      label: "Completed",
      value: projects.filter((p) => p.status === ProjectStatus.completed)
        .length,
      icon: "✅",
    },
    { label: "Credits Left", value: "25", icon: "⚡" },
  ];

  return (
    <Layout>
      <div className="p-6 sm:p-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">
            Welcome back! Your AI studio is ready.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white/5 border border-white/10 p-5"
            >
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-gray-400 text-sm">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">My Videos</h2>
          <Link
            to="/upload"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" /> New Video
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/5 border border-white/10 h-48 animate-pulse"
              />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20 rounded-2xl bg-white/5 border border-dashed border-white/10">
            <Upload className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">
              No videos yet
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Upload your first video to get started
            </p>
            <Link
              to="/upload"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-sm font-semibold"
            >
              Upload Video
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-purple-500/30 transition-all group"
              >
                {/* Thumbnail */}
                <div className="h-36 bg-gradient-to-br from-purple-900/40 to-violet-900/20 flex items-center justify-center relative">
                  <Play className="w-10 h-10 text-white/40 group-hover:text-white/60 transition-colors" />
                  <div className="absolute top-3 right-3">
                    <StatusBadge status={p.status} />
                  </div>
                  <div
                    className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${templateColors[p.template] || "bg-white/10 text-gray-300"}`}
                  >
                    {templateLabels[p.template] || p.template}
                  </div>
                </div>
                {/* Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-sm text-white mb-2 truncate">
                    {p.title}
                  </h3>
                  {(p.status === ProjectStatus.processing ||
                    p.status === ProjectStatus.uploading) && (
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>{String(p.processingStage)}</span>
                        <span>{Number(p.progressPercent)}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] rounded-full transition-all"
                          style={{ width: `${Number(p.progressPercent)}%` }}
                        />
                      </div>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/project/${p.id}`)}
                      className="flex-1 py-2 rounded-xl bg-purple-500/20 text-purple-300 text-xs font-medium hover:bg-purple-500/30 transition-colors"
                    >
                      Open
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id)}
                      className="p-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile FAB */}
      <Link
        to="/upload"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#A855F7] flex items-center justify-center shadow-[0_0_30px_rgba(124,58,237,0.5)] lg:hidden"
      >
        <Plus className="w-6 h-6" />
      </Link>
    </Layout>
  );
}
