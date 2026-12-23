import type { Publication } from "@/types";

// ─── EDIT HERE: Publications (newest first) ──────────────────────
// href: link to the paper. The title links to it; leave it out for a plain title.
// authors: initials + family name, so the list fits on one line. "H. Dinh" is shown in bold.
const publications: Publication[] = [
  {
    title: "EchoVision: Hybrid NPU-CPU Deployment of EfficientViT-SAM and YOLO for Real-Time Assistive Navigation",
    authors: "S. H. Lim, A. Shaw, H. Dinh, N. Bui",
    venue: "International Workshop on Mobile Systems with Efficient Foundation Models, co-located with ACM MobiSys",
    venueShort: "EIFCom",
    year: "2026",
    href: "https://doi.org/10.1145/3812836.3814756",
  },
  {
    title: "OOKPIK: A Collection of Out-of-Context Image-Caption Pairs",
    authors: "K. L. Pham, M. K. Nguyen-Nhat, H. Dinh, Q. T. Le, M. T. Nguyen, A. D. Tran, M. T. Tran, D. T. Dang-Nguyen",
    venue: "30th International Conference on Multimedia Modeling",
    venueShort: "MMM",
    year: "2024",
    href: "https://doi.org/10.1007/978-3-031-53302-0_10",
  },
  {
    title: "Drone Detection Using Deep Neural Networks",
    authors: "H. Pham, H. Dinh, P. Thai, T. Nguyen, B. Nguyen",
    venue: "21st International Conference on Intelligent Software Methodologies, Tools, and Techniques",
    venueShort: "SoMeT",
    year: "2022",
    href: "https://doi.org/10.3233/FAIA220280",
  },
];

export default publications;
