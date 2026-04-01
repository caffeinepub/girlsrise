import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Eye, Heart, Pencil, Play, Upload, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../../hooks/useActor";
import { addPoints } from "../../utils/points";

interface VideoCard {
  id: number;
  title: string;
  description: string;
  category: string;
  views: number;
  thumbnail: string;
  videoUrl?: string;
  duration: string;
  poster: string;
  likes: number;
}

const SAMPLE_VIDEOS: VideoCard[] = [
  {
    id: 1,
    title: "How I Learned to Code at 14 💻",
    description: "My journey from zero to building my first app!",
    category: "Skill Up",
    views: 1243,
    thumbnail: "",
    duration: "4:32",
    poster: "bg-gr-teal",
    likes: 48,
  },
  {
    id: 2,
    title: "Morning Confidence Routine ✨",
    description: "5 mins that changed my whole day energy.",
    category: "Wellbeing",
    views: 892,
    thumbnail: "",
    duration: "5:12",
    poster: "bg-gr-coral",
    likes: 31,
  },
  {
    id: 3,
    title: "DIY Friendship Bracelet Tutorial 💜",
    description: "Step by step — so easy and so cute!",
    category: "Creative",
    views: 2104,
    thumbnail: "",
    duration: "7:45",
    poster: "bg-gr-yellow",
    likes: 97,
  },
  {
    id: 4,
    title: "Dear Future Me 💌",
    description: "Writing a letter to my 25-year-old self.",
    category: "Be Yourself",
    views: 671,
    thumbnail: "",
    duration: "3:18",
    poster: "bg-gr-orange",
    likes: 22,
  },
  {
    id: 5,
    title: "Eco Art Project 🌿",
    description: "Turning trash into treasure — bottle cap mosaic!",
    category: "Creative",
    views: 445,
    thumbnail: "",
    duration: "6:20",
    poster: "bg-gr-blue",
    likes: 15,
  },
  {
    id: 6,
    title: "Girls Can Lead! 💼",
    description: "3 leadership tips I learned the hard way.",
    category: "Skill Up",
    views: 1567,
    thumbnail: "",
    duration: "8:01",
    poster: "bg-gr-teal",
    likes: 63,
  },
];

type FilterName =
  | "Normal"
  | "Vintage"
  | "Vivid"
  | "B&W"
  | "Warm"
  | "Cool"
  | "Dreamy";

const FILTERS: Record<FilterName, string> = {
  Normal: "none",
  Vintage: "sepia(0.6) contrast(1.1) brightness(0.9)",
  Vivid: "saturate(1.8) contrast(1.2)",
  "B&W": "grayscale(1) contrast(1.1)",
  Warm: "sepia(0.3) brightness(1.05) saturate(1.3)",
  Cool: "hue-rotate(30deg) saturate(1.2) brightness(1.05)",
  Dreamy: "blur(0.5px) brightness(1.1) saturate(1.4) contrast(0.9)",
};

export default function VideoFeed() {
  const { actor } = useActor();
  const [videos, setVideos] = useState<VideoCard[]>(SAMPLE_VIDEOS);
  const [myVideoIds, setMyVideoIds] = useState<Set<number>>(new Set());
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());

  // Upload dialog
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDesc, setUploadDesc] = useState("");
  const [uploadCat, setUploadCat] = useState("Creative");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // Player modal
  const [playerVideo, setPlayerVideo] = useState<VideoCard | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterName>("Normal");

  // Edit dialog
  const [editVideo, setEditVideo] = useState<VideoCard | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");

  // Bounce animation tracking
  const [justLiked, setJustLiked] = useState<number | null>(null);

  const openPlayer = async (vid: VideoCard) => {
    setPlayerVideo(vid);
    setActiveFilter("Normal");
    try {
      await (actor as any)?.incrementVideoView?.(BigInt(vid.id));
    } catch {
      /* silent */
    }
    setVideos((vs) =>
      vs.map((v) => (v.id === vid.id ? { ...v, views: v.views + 1 } : v)),
    );
  };

  const handleLike = (id: number) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setVideos((vs) =>
          vs.map((v) => (v.id === id ? { ...v, likes: v.likes - 1 } : v)),
        );
      } else {
        next.add(id);
        setVideos((vs) =>
          vs.map((v) => (v.id === id ? { ...v, likes: v.likes + 1 } : v)),
        );
        setJustLiked(id);
        setTimeout(() => setJustLiked(null), 400);
      }
      return next;
    });
  };

  const handleUpload = async () => {
    if (!uploadTitle.trim()) return;
    setUploading(true);
    let videoUrl: string | undefined;
    if (uploadFile) videoUrl = URL.createObjectURL(uploadFile);
    const posters = [
      "bg-gr-teal",
      "bg-gr-coral",
      "bg-gr-yellow",
      "bg-gr-blue",
      "bg-gr-orange",
    ];
    const newId = Date.now();
    const newVideo: VideoCard = {
      id: newId,
      title: uploadTitle,
      description: uploadDesc,
      category: uploadCat,
      views: 0,
      thumbnail: "",
      videoUrl,
      duration: "?",
      poster: posters[Math.floor(Math.random() * posters.length)],
      likes: 0,
    };
    setVideos((v) => [newVideo, ...v]);
    setMyVideoIds((prev) => new Set([...prev, newId]));
    setUploadOpen(false);
    setUploadTitle("");
    setUploadDesc("");
    setUploadFile(null);
    addPoints("Post a video", 50);
    toast.success("+50 XP! Your video is live! 🎥");
    try {
      await (actor as any)?.addVideo?.(
        uploadTitle,
        uploadDesc,
        videoUrl ?? "",
        "",
        uploadCat,
      );
    } catch {
      /* silent */
    }
    setUploading(false);
  };

  const openEdit = (vid: VideoCard) => {
    setEditVideo(vid);
    setEditTitle(vid.title);
    setEditDesc(vid.description);
  };

  const saveEdit = () => {
    if (!editVideo) return;
    setVideos((vs) =>
      vs.map((v) =>
        v.id === editVideo.id
          ? { ...v, title: editTitle, description: editDesc }
          : v,
      ),
    );
    if (playerVideo?.id === editVideo.id) {
      setPlayerVideo((p) =>
        p ? { ...p, title: editTitle, description: editDesc } : p,
      );
    }
    setEditVideo(null);
    toast.success("Video updated! ✏️");
  };

  const deleteVideo = () => {
    if (!editVideo) return;
    setVideos((vs) => vs.filter((v) => v.id !== editVideo.id));
    setMyVideoIds((prev) => {
      const next = new Set(prev);
      next.delete(editVideo.id);
      return next;
    });
    if (playerVideo?.id === editVideo.id) setPlayerVideo(null);
    setEditVideo(null);
    toast.success("Video removed.");
  };

  const watchNextVideos = playerVideo
    ? videos
        .filter((v) => v.id !== playerVideo.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 2)
    : [];

  const myVideos = videos.filter((v) => myVideoIds.has(v.id));

  const VideoGrid = ({
    list,
    isMine,
  }: { list: VideoCard[]; isMine?: boolean }) => (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
      <AnimatePresence>
        {list.map((vid, i) => (
          <motion.div
            key={vid.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ delay: i * 0.05 }}
            data-ocid={`videos.item.${i + 1}`}
          >
            <Card className="rounded-2xl overflow-hidden shadow-card hover:shadow-lg transition-shadow">
              <div className="relative aspect-video">
                <button
                  type="button"
                  className={`${vid.poster} w-full h-full flex flex-col items-center justify-center cursor-pointer border-0 p-0`}
                  onClick={() => openPlayer(vid)}
                >
                  <div className="w-14 h-14 rounded-full bg-white/30 flex items-center justify-center hover:bg-white/50 transition-colors">
                    <Play className="w-7 h-7 text-white fill-white ml-1" />
                  </div>
                  <p className="text-white/80 text-xs mt-2 px-4 text-center">
                    {vid.title}
                  </p>
                </button>
                <Badge className="absolute top-2 right-2 bg-black/60 text-white text-xs">
                  {vid.duration}
                </Badge>
                <Badge className="absolute top-2 left-2 bg-white/80 text-foreground text-xs">
                  {vid.category}
                </Badge>
                {isMine && (
                  <button
                    type="button"
                    className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow hover:bg-white transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      openEdit(vid);
                    }}
                    data-ocid={`videos.edit_button.${i + 1}`}
                  >
                    <Pencil className="w-3.5 h-3.5 text-foreground" />
                  </button>
                )}
              </div>
              <CardContent className="p-3">
                <p className="font-semibold text-sm line-clamp-1">
                  {vid.title}
                </p>
                <p className="text-xs text-foreground/60 line-clamp-1 mt-0.5">
                  {vid.description}
                </p>
                <div className="flex items-center justify-between mt-1.5">
                  <div className="flex items-center gap-1 text-xs text-foreground/50">
                    <Eye className="w-3 h-3" /> {vid.views.toLocaleString()}{" "}
                    views
                  </div>
                  <button
                    type="button"
                    className="flex items-center gap-1 text-xs"
                    onClick={() => handleLike(vid.id)}
                    data-ocid={`videos.toggle.${i + 1}`}
                  >
                    <motion.span
                      animate={
                        justLiked === vid.id
                          ? { scale: [1, 1.5, 1] }
                          : { scale: 1 }
                      }
                      transition={{ duration: 0.3 }}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-colors ${
                          likedIds.has(vid.id)
                            ? "fill-gr-coral text-gr-coral"
                            : "text-foreground/40"
                        }`}
                      />
                    </motion.span>
                    <span
                      className={
                        likedIds.has(vid.id)
                          ? "text-gr-coral"
                          : "text-foreground/50"
                      }
                    >
                      {vid.likes}
                    </span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
      {list.length === 0 && (
        <div
          className="col-span-full text-center py-12 text-foreground/40"
          data-ocid="videos.empty_state"
        >
          <p className="text-4xl mb-3">🎬</p>
          <p className="text-sm">No videos here yet. Be the first to share!</p>
        </div>
      )}
    </div>
  );

  return (
    <section id="videos" className="py-16 px-4 bg-coral-light">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <Badge className="bg-gr-coral text-white mb-3 pill">
            Girls on the Go
          </Badge>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
            Video Feed 🎥
          </h2>
          <p className="text-foreground/60 mt-2">
            Be yourself! Share what inspires you. Watch what others create.
          </p>
        </motion.div>

        {/* Upload button */}
        <div className="flex justify-center mb-8">
          <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
            <DialogTrigger asChild>
              <Button
                className="pill bg-gr-coral text-white hover:bg-gr-coral/90 gap-2"
                data-ocid="videos.upload_button"
              >
                <Upload className="w-4 h-4" /> Post Your Video +50 XP
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-2xl">
              <DialogHeader>
                <DialogTitle className="font-display">
                  🎥 Share Your Video
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Video title"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  className="rounded-xl"
                  data-ocid="videos.title.input"
                />
                <Textarea
                  placeholder="What's your video about?"
                  value={uploadDesc}
                  onChange={(e) => setUploadDesc(e.target.value)}
                  className="rounded-xl"
                  rows={2}
                  data-ocid="videos.desc.textarea"
                />
                <Select value={uploadCat} onValueChange={setUploadCat}>
                  <SelectTrigger
                    className="rounded-xl"
                    data-ocid="videos.category.select"
                  >
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      "Creative",
                      "Skill Up",
                      "Wellbeing",
                      "Be Yourself",
                      "Just Fun",
                    ].map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <label className="block border-2 border-dashed border-gr-coral rounded-xl p-4 text-center cursor-pointer hover:bg-coral-light transition-colors">
                  <Upload className="w-6 h-6 mx-auto mb-2 text-coral" />
                  <span className="text-sm text-foreground/70">
                    {uploadFile
                      ? uploadFile.name
                      : "Click to select video file"}
                  </span>
                  <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={(e) => setUploadFile(e.target.files?.[0] ?? null)}
                  />
                </label>
                <Button
                  onClick={handleUpload}
                  disabled={!uploadTitle.trim() || uploading}
                  className="w-full pill bg-gr-coral text-white"
                  data-ocid="videos.submit_button"
                >
                  {uploading ? "Uploading..." : "Post Video 🚀"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" data-ocid="videos.tab">
          <TabsList className="mb-6 rounded-xl">
            <TabsTrigger
              value="all"
              className="rounded-lg"
              data-ocid="videos.all.tab"
            >
              All Videos
            </TabsTrigger>
            <TabsTrigger
              value="mine"
              className="rounded-lg"
              data-ocid="videos.mine.tab"
            >
              My Videos{" "}
              {myVideoIds.size > 0 && (
                <span className="ml-1.5 bg-gr-coral text-white text-xs rounded-full px-1.5 py-0.5">
                  {myVideoIds.size}
                </span>
              )}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <VideoGrid list={videos} />
          </TabsContent>
          <TabsContent value="mine">
            <VideoGrid list={myVideos} isMine />
          </TabsContent>
        </Tabs>
      </div>

      {/* Full-screen player modal */}
      <Dialog
        open={!!playerVideo}
        onOpenChange={(open) => {
          if (!open) setPlayerVideo(null);
        }}
      >
        <DialogContent
          className="max-w-3xl rounded-2xl p-0 overflow-hidden"
          data-ocid="videos.dialog"
        >
          <div className="flex flex-col">
            {/* Header */}
            <div className="flex items-start justify-between p-4 pb-2">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <Badge className="bg-gr-coral text-white text-xs">
                    {playerVideo?.category}
                  </Badge>
                  <span className="text-xs text-foreground/50 flex items-center gap-1">
                    <Eye className="w-3 h-3" />{" "}
                    {playerVideo?.views.toLocaleString()} views
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg leading-tight">
                  {playerVideo?.title}
                </h3>
                <p className="text-sm text-foreground/60 mt-0.5">
                  {playerVideo?.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlayerVideo(null)}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors shrink-0"
                data-ocid="videos.close_button"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video / placeholder */}
            <div className="relative bg-black">
              {playerVideo?.videoUrl ? (
                <video
                  src={playerVideo.videoUrl}
                  controls
                  autoPlay
                  className="w-full max-h-[380px] object-contain"
                  style={{ filter: FILTERS[activeFilter] }}
                >
                  <track kind="captions" default label="Captions" />
                </video>
              ) : (
                <div
                  className={`${playerVideo?.poster ?? "bg-gr-teal"} w-full h-56 flex flex-col items-center justify-center`}
                >
                  <span className="text-5xl mb-3">🎬</span>
                  <p className="text-white font-semibold text-sm">
                    This video is community content 🎬
                  </p>
                  <p className="text-white/70 text-xs mt-1">
                    Real videos coming soon!
                  </p>
                </div>
              )}
            </div>

            {/* Filters */}
            {playerVideo?.videoUrl && (
              <div className="px-4 py-3 border-b border-border">
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">
                  Filters
                </p>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(FILTERS) as FilterName[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setActiveFilter(f)}
                      className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                        activeFilter === f
                          ? "bg-gr-coral text-white border-gr-coral"
                          : "border-border text-foreground/60 hover:border-gr-coral hover:text-gr-coral"
                      }`}
                      data-ocid={"videos.toggle"}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Watch next */}
            {watchNextVideos.length > 0 && (
              <div className="px-4 py-3">
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">
                  Watch Next
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {watchNextVideos.map((vid) => (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => openPlayer(vid)}
                      className="flex items-center gap-2 rounded-xl p-2 hover:bg-muted transition-colors text-left w-full"
                      data-ocid="videos.secondary_button"
                    >
                      <div
                        className={`${vid.poster} w-14 h-10 rounded-lg flex items-center justify-center shrink-0`}
                      >
                        <Play className="w-4 h-4 text-white fill-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium line-clamp-2 leading-tight">
                          {vid.title}
                        </p>
                        <p className="text-xs text-foreground/50 mt-0.5">
                          {vid.category}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit dialog */}
      <Dialog
        open={!!editVideo}
        onOpenChange={(open) => {
          if (!open) setEditVideo(null);
        }}
      >
        <DialogContent
          className="rounded-2xl max-w-sm"
          data-ocid="videos.modal"
        >
          <DialogHeader>
            <DialogTitle className="font-display">✏️ Edit Video</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="rounded-xl"
              placeholder="Title"
              data-ocid="videos.input"
            />
            <Textarea
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              className="rounded-xl"
              rows={2}
              placeholder="Description"
              data-ocid="videos.textarea"
            />
            <Button
              onClick={saveEdit}
              disabled={!editTitle.trim()}
              className="w-full pill bg-gr-coral text-white"
              data-ocid="videos.save_button"
            >
              Save Changes
            </Button>
            <Button
              onClick={deleteVideo}
              variant="outline"
              className="w-full pill text-red-500 border-red-300 hover:bg-red-50"
              data-ocid="videos.delete_button"
            >
              Delete Video
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
