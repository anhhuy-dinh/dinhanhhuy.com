import type { Publication } from "@/types";

// ─── EDIT HERE: Publications and patents (newest first) ──────────────────────
// href: link to the paper. Leave it out and no "Read paper" link is shown.
const publications: Publication[] = [
  {
    title: "Levitation-Enabled Volumetric Display",
    venue: "U.S. patent application",
    venueShort: "Pending",
    year: "Patent",
  },
  {
    title: "EchoVision: Hybrid NPU-CPU Deployment of EfficientViT-SAM and YOLO for Real-Time Assistive Navigation",
    authors: "Su Ho Lim, Artemis Shaw, Huy Dinh, Nam Bui",
    venue: "International Workshop on Mobile Systems with Efficient Foundation Models (EIFCom), co-located with ACM MobiSys",
    venueShort: "EIFCom",
    year: "2026",
    href: "https://doi.org/10.1145/3812836.3814756",
  },
  {
    title: "OOKPIK: A Collection of Out-of-Context Image-Caption Pairs",
    authors: "Kha-Luan Pham, Minh-Khoi Nguyen-Nhat, Huy Dinh, Quang-Tri Le, Manh-Thien Nguyen, Anh-Duy Tran, Minh-Triet Tran, Duc-Tien Dang-Nguyen",
    venue: "30th International Conference on Multimedia Modeling (MMM)",
    venueShort: "MMM",
    year: "2024",
    href: "https://doi.org/10.1007/978-3-031-53302-0_10",
  },
  {
    title: "Drone Detection Using Deep Neural Networks",
    authors: "Hoang Pham, Huy Dinh, Phat Thai, Trung Nguyen, Binh Nguyen",
    venue: "21st International Conference on Intelligent Software Methodologies, Tools, and Techniques (SoMeT)",
    venueShort: "SoMeT",
    year: "2022",
    href: "https://doi.org/10.3233/FAIA220280",
  },
];

export default publications;
