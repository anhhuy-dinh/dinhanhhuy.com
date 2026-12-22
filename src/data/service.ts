import type { ServiceGroup } from "@/types";

// ─── EDIT HERE: Reviewing and volunteering ───────────────────────────────────
const service: ServiceGroup[] = [
  {
    group: "Journal sub-reviewer",
    items: [
      { name: "Nature Communications", year: "2026" },
      { name: "ACM Transactions on Computing for Healthcare (HEALTH)", year: "2026" },
      { name: "Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies (IMWUT)", year: "2024, 2026" },
      { name: "IEEE Transactions on Mobile Computing (TMC)", year: "2025" },
      { name: "Scientific Reports", year: "2025" },
      { name: "The Journal of Supercomputing", year: "2025" },
      { name: "Cognitive Neurodynamics", year: "2025" },
    ],
  },
  {
    group: "Conference and workshop sub-reviewer",
    items: [
      { name: "ACM MobiSys, Posters and Rising Stars Forum", year: "2026" },
      { name: "ACM SIGCOMM, Posters", year: "2026" },
      { name: "ACM Workshop on Mobile Systems with Efficient Foundation Models (EIFCom)", year: "2026" },
      { name: "ACM MobiSys", year: "2025" },
      { name: "International Joint Conference on Neural Networks (IJCNN)", year: "2025" },
      { name: "ACM Workshop on Micro Aerial Vehicle Networks, Systems, and Applications (DroNet)", year: "2025" },
      { name: "ACM Workshop on Smart Wearable Systems and Applications (SmartWear)", year: "2025" },
      { name: "ACM Workshop on Mobile Computing with Efficient and Interactive Foundation Models", year: "2024" },
    ],
  },
  {
    group: "Conference volunteer",
    items: [
      { name: "Inaugural CEDC AI Summit, University of Colorado Denver", year: "2026" },
      { name: "ACM SIGCOMM", year: "2026" },
      { name: "IEEE International Conference on Prognostics and Health Management (ICPHM)", year: "2025" },
    ],
  },
];

export default service;
