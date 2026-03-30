import { Check, Sparkles, Upload as UploadIcon } from "lucide-react";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { VideoTemplate } from "../backend";
import Layout from "../components/Layout";
import { useActor } from "../hooks/useActor";

const templates = [
  {
    value: VideoTemplate.youtube,
    icon: "▶️",
    name: "YouTube Long Form",
    desc: "10-60 min content",
  },
  {
    value: VideoTemplate.shorts,
    icon: "📱",
    name: "Shorts / TikTok",
    desc: "Under 60 seconds",
  },
  {
    value: VideoTemplate.reels,
    icon: "🎬",
    name: "Instagram Reels",
    desc: "Trending format",
  },
  {
    value: VideoTemplate.vlog,
    icon: "🎒",
    name: "Vlog Style",
    desc: "Travel & lifestyle",
  },
  {
    value: VideoTemplate.podcast,
    icon: "🎙️",
    name: "Podcast Clip",
    desc: "Audiogram + captions",
  },
  {
    value: VideoTemplate.gaming,
    icon: "🎮",
    name: "Gaming Highlight",
    desc: "Epic moments",
  },
];

const aiFeaturesList = [
  {
    key: "subtitles",
    icon: "📝",
    name: "Auto Subtitles",
    desc: "Hindi + English animated captions",
  },
  {
    key: "voiceGen",
    icon: "🎙️",
    name: "AI Voice Generation",
    desc: "Professional voiceover",
  },
  {
    key: "music",
    icon: "🎵",
    name: "Background Music",
    desc: "Beat-synced trending music",
  },
  {
    key: "effects",
    icon: "🎨",
    name: "Visual Effects",
    desc: "Color grade + cinematic filters",
  },
  {
    key: "viralOpt",
    icon: "🚀",
    name: "Viral Optimization",
    desc: "Hooks, titles, hashtags",
  },
];

export default function Upload() {
  const navigate = useNavigate();
  const { actor } = useActor();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [blobId, setBlobId] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<VideoTemplate>(
    VideoTemplate.youtube,
  );
  const [title, setTitle] = useState("");
  const [features, setFeatures] = useState({
    subtitles: true,
    voiceGen: true,
    music: true,
    effects: true,
    viralOpt: true,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleFile = (f: File) => {
    setFile(f);
    setTitle(f.name.replace(/\.[^.]+$/, ""));
    simulateUpload();
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setIsUploading(false);
        setBlobId(`mock-blob-${Date.now()}`);
      }
      setUploadProgress(Math.min(p, 100));
    }, 200);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleSubmit = async () => {
    if (!title || !blobId) return;
    setSubmitting(true);
    try {
      if (actor) {
        const id = await actor.createProject(title, blobId, selectedTemplate);
        navigate(`/project/${id}`);
      } else {
        navigate("/project/demo-new");
      }
    } catch (e) {
      console.error(e);
      navigate("/project/demo-new");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="p-6 sm:p-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">New Video Project</h1>
          <p className="text-gray-400 text-sm mt-1">
            Upload your footage and let AI do the rest
          </p>
        </div>

        {/* Step indicators */}
        <div className="flex items-center gap-3 mb-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step > s
                    ? "bg-green-500 text-white"
                    : step === s
                      ? "bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white shadow-[0_0_20px_rgba(124,58,237,0.5)]"
                      : "bg-white/10 text-gray-400"
                }`}
              >
                {step > s ? <Check className="w-4 h-4" /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`h-px flex-1 w-12 ${step > s ? "bg-purple-500" : "bg-white/10"}`}
                />
              )}
            </div>
          ))}
          <div className="ml-4 text-sm text-gray-400">
            {step === 1
              ? "Upload Video"
              : step === 2
                ? "Choose Template"
                : "AI Features"}
          </div>
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div>
            <div
              onDrop={handleDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) =>
                e.key === "Enter" && fileInputRef.current?.click()
              }
              // biome-ignore lint/a11y/useSemanticElements: drag-drop zone requires div
              role="button"
              tabIndex={0}
              aria-label="Upload video file"
              className={`rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer transition-all ${
                isDragging
                  ? "border-purple-500/60 bg-purple-500/10"
                  : file
                    ? "border-green-500/40 bg-green-500/5"
                    : "border-white/10 hover:border-purple-500/30 hover:bg-purple-500/5"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                }}
              />
              {file ? (
                <>
                  <div className="text-4xl mb-4">🎬</div>
                  <p className="font-semibold text-white mb-1">{file.name}</p>
                  <p className="text-gray-400 text-sm">
                    {(file.size / 1024 / 1024).toFixed(1)} MB
                  </p>
                </>
              ) : (
                <>
                  <UploadIcon className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="font-semibold text-white mb-2">
                    Drop your video here
                  </p>
                  <p className="text-gray-500 text-sm">
                    MP4, MOV, AVI up to 2GB
                  </p>
                  <p className="text-gray-600 text-xs mt-2">
                    or click to browse
                  </p>
                </>
              )}
            </div>

            {isUploading && (
              <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>Uploading...</span>
                  <span>{Math.round(uploadProgress)}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] rounded-full transition-all"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              disabled={!blobId}
              onClick={() => setStep(2)}
              className="mt-6 w-full py-4 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] font-semibold disabled:opacity-40 hover:opacity-90 transition-opacity"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {templates.map((t) => (
                <button
                  type="button"
                  key={t.value}
                  onClick={() => setSelectedTemplate(t.value)}
                  className={`rounded-xl p-4 text-left border transition-all ${
                    selectedTemplate === t.value
                      ? "border-purple-500/60 bg-purple-500/15 shadow-[0_0_20px_rgba(124,58,237,0.2)]"
                      : "border-white/10 bg-white/5 hover:border-white/20"
                  }`}
                >
                  <div className="text-2xl mb-2">{t.icon}</div>
                  <div className="font-semibold text-sm text-white">
                    {t.name}
                  </div>
                  <div className="text-gray-500 text-xs mt-1">{t.desc}</div>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] font-semibold hover:opacity-90 transition-opacity"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div>
            <div className="mb-6">
              <label
                htmlFor="project-title"
                className="text-sm text-gray-400 mb-2 block"
              >
                Project Title
              </label>
              <input
                id="project-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="My awesome video"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50"
              />
            </div>

            <div className="space-y-3 mb-8">
              {aiFeaturesList.map((f) => (
                <div
                  key={f.key}
                  className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{f.icon}</span>
                    <div>
                      <div className="font-medium text-sm text-white">
                        {f.name}
                      </div>
                      <div className="text-gray-500 text-xs">{f.desc}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setFeatures((prev) => ({
                        ...prev,
                        [f.key]: !prev[f.key as keyof typeof prev],
                      }))
                    }
                    className={`w-12 h-6 rounded-full transition-all flex items-center ${
                      features[f.key as keyof typeof features]
                        ? "bg-purple-500 justify-end"
                        : "bg-white/10 justify-start"
                    }`}
                  >
                    <div className="w-5 h-5 rounded-full bg-white mx-0.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="py-4 px-6 rounded-xl border border-white/10 hover:bg-white/5 transition-colors"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting || !title}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] font-semibold disabled:opacity-40 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />{" "}
                    Processing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" /> Start AI Editing
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
