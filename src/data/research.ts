export interface ResearchProject { title: string; summary: string; photo: string; href?: string }

// ─── EDIT HERE: Research highlights (first one is shown large) ───────────────
// photo: MOCK ONLY, describes the picture that belongs here
const research: ResearchProject[] = [
  {
    title: "Levitating volumetric display",
    summary: "A glasses-free 3D display built from a levitated, rapidly rotating LED matrix.",
    photo: "Photo or short video of the display running",
  },
  {
    title: "Taste perception from EEG",
    summary: "Classifying taste perception with EEG signal processing and current stimulation.",
    photo: "Photo of the EEG setup",
  },
  {
    title: "EchoVision",
    summary: "Real-time vision models for assistive navigation, split between NPU and CPU.",
    photo: "Photo of the device, or a figure from the paper",
    href: "https://doi.org/10.1145/3812836.3814756",
  },
];

export default research;
