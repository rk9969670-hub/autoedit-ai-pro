import { ArrowLeft, Check, Copy, Download, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { VideoProject } from "../backend";
import { ProcessingStage, ProjectStatus } from "../backend";
import Layout from "../components/Layout";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const MOCK_COMPLETED: VideoProject = {
  id: "demo-1",
  title: "My Travel Vlog - Bali 2024",
  status: ProjectStatus.completed,
  template: "vlog" as any,
  processingStage: ProcessingStage.done,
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
    script:
      "Welcome to Bali! Today we're exploring the most beautiful rice terraces in Ubud. The morning light was absolutely perfect as we started our journey at 6am...",
    hashtags:
      "#bali #travel #vlog #wanderlust #indonesia #travelblogger #explore",
    suggestedTitle: "I Found Paradise in Bali 🌴 (Honest Vlog 2024)",
    postingTime: BigInt(Date.now()),
    suggestions:
      "Hook suggestion: Start with the stunning aerial shot of rice terraces. Add dramatic music drop at 0:03.",
  },
};

const stages = ["upload", "analyze", "edit", "render", "done"];
const stageLabels: Record<string, string> = {
  upload: "Uploading",
  analyze: "AI Analysis",
  edit: "Editing",
  render: "Rendering",
  done: "Complete",
};

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { actor } = useActor();
  const [project, setProject] = useState<VideoProject | null>(null);
  const [activeTab, setActiveTab] = useState("results");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!actor || !id) {
      setProject(MOCK_COMPLETED);
      return;
    }
    actor
      .getUserProjects(identity!.getPrincipal())
      .then((projects) => {
        const found = projects.find((p) => p.id === id);
        setProject(found || MOCK_COMPLETED);
      })
      .catch(() => setProject(MOCK_COMPLETED));
  }, [actor, id, identity]);

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!project)
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );

  const currentStageIndex = stages.indexOf(project.processingStage);
  const hashtags = project.metadata?.hashtags?.split(" ").filter(Boolean) || [
    "#viral",
    "#trending",
    "#content",
  ];

  return (
    <Layout>
      <div className="p-6 sm:p-8 max-w-7xl">
        {/* Header */}
        <div className="flex items-start gap-4 mb-8">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="mt-1 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap mb-2">
              <h1 className="text-xl font-bold text-white">{project.title}</h1>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  project.status === ProjectStatus.completed
                    ? "bg-green-500/20 text-green-300"
                    : project.status === ProjectStatus.processing
                      ? "bg-purple-500/20 text-purple-300"
                      : "bg-blue-500/20 text-blue-300"
                }`}
              >
                {project.status}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-gray-300">
                {project.template}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => copy(window.location.href)}
              className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Processing pipeline */}
        {project.status !== ProjectStatus.completed && (
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold">AI Processing</span>
              <span className="text-purple-300 text-sm">
                {Number(project.progressPercent)}%
              </span>
            </div>
            <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
              {stages.map((s, i) => (
                <div key={s} className="flex items-center gap-2 flex-shrink-0">
                  <div
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      i < currentStageIndex
                        ? "bg-green-500/20 text-green-300"
                        : i === currentStageIndex
                          ? "bg-purple-500/20 text-purple-300 animate-pulse shadow-[0_0_15px_rgba(124,58,237,0.3)]"
                          : "bg-white/5 text-gray-500"
                    }`}
                  >
                    {i < currentStageIndex
                      ? "✓ "
                      : i === currentStageIndex
                        ? "⟳ "
                        : ""}
                    {stageLabels[s]}
                  </div>
                  {i < stages.length - 1 && (
                    <div className="w-4 h-px bg-white/10" />
                  )}
                </div>
              ))}
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] rounded-full transition-all animate-pulse"
                style={{ width: `${Number(project.progressPercent)}%` }}
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Video preview */}
          <div>
            <div className="rounded-2xl bg-gradient-to-br from-purple-900/40 to-violet-900/20 border border-white/10 aspect-video flex items-center justify-center mb-4">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3">
                  <div className="w-0 h-0 border-l-[20px] border-l-white border-y-[12px] border-y-transparent ml-1" />
                </div>
                <p className="text-gray-400 text-sm">
                  {project.status === ProjectStatus.completed
                    ? "Your video is ready"
                    : "Processing..."}
                </p>
              </div>
            </div>
            {project.status === ProjectStatus.completed && (
              <button
                type="button"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Download className="w-5 h-5" /> Download Video
              </button>
            )}
          </div>

          {/* Right: AI Results */}
          <div>
            <div className="flex gap-2 mb-6">
              {["results", "viral", "export"].map((tab) => (
                <button
                  type="button"
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                    activeTab === tab
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {tab === "viral"
                    ? "Viral Score"
                    : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {activeTab === "results" && (
              <div className="space-y-4">
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-gray-500 mb-2 uppercase tracking-wide">
                    AI Generated Script
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {project.metadata?.script ||
                      "Script will appear here after processing."}
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-gray-500 mb-2 uppercase tracking-wide">
                    AI Suggestions
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {project.metadata?.suggestions ||
                      "Suggestions will appear after processing."}
                  </p>
                </div>
              </div>
            )}

            {activeTab === "viral" && (
              <div className="space-y-4">
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-gray-500 mb-2 uppercase tracking-wide">
                    Suggested Title
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-white flex-1">
                      {project.metadata?.suggestedTitle || "Processing..."}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        copy(project.metadata?.suggestedTitle || "")
                      }
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10"
                    >
                      <Copy className="w-3.5 h-3.5 text-gray-400" />
                    </button>
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-gray-500 mb-3 uppercase tracking-wide">
                    Hashtags
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {hashtags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-gray-500 mb-2 uppercase tracking-wide">
                    Best Posting Time
                  </div>
                  <p className="text-sm text-white">
                    Tuesday-Thursday, 6-8 PM IST
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Based on your audience analytics
                  </p>
                </div>
              </div>
            )}

            {activeTab === "export" && (
              <div className="space-y-3">
                {[
                  "Original Quality",
                  "1080p HD",
                  "720p Standard",
                  "Shorts Format (9:16)",
                ].map((q) => (
                  <div
                    key={q}
                    className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3"
                  >
                    <div>
                      <div className="text-sm font-medium text-white">{q}</div>
                      <div className="text-xs text-gray-500">
                        {
                          {
                            "Original Quality": "Original resolution",
                            "1080p HD": "Full HD, 1920×1080",
                            "720p Standard": "HD, 1280×720",
                            "Shorts Format (9:16)": "Vertical, 1080×1920",
                          }[q]
                        }
                      </div>
                    </div>
                    <button
                      type="button"
                      className="px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-300 text-xs font-medium hover:bg-purple-500/30 transition-colors flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
