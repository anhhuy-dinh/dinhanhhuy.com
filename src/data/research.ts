import type { ResearchTopic } from "@/types";

// ─── EDIT HERE: Selected research ────────────────────────────────────────────
// Unpublished work: broad topic only. No methods, devices, results or pictures.
// image (optional): only for published work, e.g. "/images/echovision.jpg"
const research: ResearchTopic[] = [
  {
    title: "Assistive navigation",
    summary: "Vision models that run in real time on small devices.",
    status: "Published, EIFCom 2026",
    href: "https://doi.org/10.1145/3812836.3814756",
  },
  { title: "Lung health at home", summary: "Sensing systems for home-based pulmonary monitoring.", status: "Ongoing" },
  { title: "Taste perception", summary: "Neural decoding of how people perceive taste.", status: "Ongoing" },
  { title: "Remote interaction", summary: "Physical interaction at a distance, with robotics and 3D telepresence.", status: "Ongoing" },
];

export default research;
