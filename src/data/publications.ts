import type { Publication } from "@/types";

// ─── EDIT HERE: Publications (newest first) ──────────────────────
// href: link to the paper. The title links to it; leave it out for a plain title.
// video (optional): adds a "Watch video" link.
// venue: full name with the short name in brackets; only the short name if it doesn't fit on one line.
// authors: one initial (given name) + family name. "H. Dinh" is shown in bold.
const publications: Publication[] = [
  {
    title: "EchoVision: Hybrid NPU-CPU Deployment of EfficientViT-SAM and YOLO for Real-Time Assistive Navigation",
    authors: "S. Lim, A. Shaw, H. Dinh, N. Bui",
    venue: "EIFCom, co-located with ACM MobiSys",
    year: "2026",
    href: "https://doi.org/10.1145/3812836.3814756",
    video: "https://www.youtube.com/watch?v=6R0Zaqve3Oc",
  },
  {
    title: "OOKPIK: A Collection of Out-of-Context Image-Caption Pairs",
    authors: "L. Pham, K. Nguyen, H. Dinh, T. Le, T. Nguyen, D. Tran, T. Tran, T. Dang",
    venue: "International Conference on Multimedia Modeling (MMM)",
    year: "2024",
    href: "https://doi.org/10.1007/978-3-031-53302-0_10",
  },
  {
    title: "Drone Detection Using Deep Neural Networks",
    authors: "H. Pham, H. Dinh, P. Thai, T. Nguyen, B. Nguyen",
    venue: "SoMeT",
    year: "2022",
    href: "https://doi.org/10.3233/FAIA220280",
  },
];

export default publications;
