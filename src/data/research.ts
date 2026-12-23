import type { FeaturedResearch, ResearchTopic } from "@/types";

// ─── EDIT HERE: Selected research ────────────────────────────────────────────
// Opens to a large card with video and abstract: published work only
export const featured: FeaturedResearch = {
  title: "EchoVision",
  subtitle: "Hybrid NPU-CPU Assistive Navigation",
  abstract:
    "Real-time assistive navigation on mobile edge devices is challenging because transformer-based vision models are difficult to deploy on INT8 NPUs. We present EchoVision, an edge-only auditory navigation system that combines NPU-accelerated YOLOv8n object detection with a hybrid NPU-CPU implementation of EfficientViT-SAM on a Raspberry Pi 5 and Hailo-8 accelerator. The system partitions EfficientViT-SAM by running CNN stages on the NPU while executing attention and mask decoding on the CPU.",
  status: "Published, EIFCom 2026",
  href: "https://doi.org/10.1145/3812836.3814756",
  videoId: "6R0Zaqve3Oc", // the part after "v=" in the YouTube address
  cover: "/images/echovision-video.jpg",
};

// The summary shows when the card is opened. Unpublished work: broad topic only. No methods, devices, results or pictures.
const research: ResearchTopic[] = [
  { title: "Lung health at home", summary: "Sensing systems for home-based pulmonary monitoring.", status: "Ongoing" },
  { title: "Taste perception", summary: "Neural decoding of how people perceive taste.", status: "Ongoing" },
  { title: "Remote interaction", summary: "Physical interaction at a distance, with robotics and 3D telepresence.", status: "Ongoing" },
];

export default research;
