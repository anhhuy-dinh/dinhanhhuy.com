import { Bot, Camera, Cpu, Radar, Watch } from "lucide-react";
import type { Education, Experience, SkillGroup, TextSegment } from "@/types";

export const EMAIL = "anh-huy.2.dinh@ucdenver.edu";

// ─── EDIT HERE: First screen ──────────────────────────────────────────────────
export const tagline = {
  role: "PhD student in Electrical Engineering",
  summary: "I work on active sensing and embedded AI for remote healthcare and rehabilitation.",
};

// ─── EDIT HERE: About paragraphs ──────────────────────────────────────────────
export const bio: TextSegment[][] = [
  [
    "I'm a Ph.D. student in Electrical Engineering at the University of Colorado Denver, advised by Professor ",
    { text: "Nam Bui", href: "https://inscylab.org/nambui/" },
    " in the ",
    { text: "InsCy Lab", href: "https://inscylab.org" },
    ". My research focuses on active sensing and embedded AI for remote healthcare and rehabilitation. I combine custom hardware design, signal processing, and efficient on-device AI to develop sensing systems for home-based pulmonary monitoring, neural decoding of taste perception, and remote physical interaction.",
  ],
  [
    "Before joining CU Denver, I spent a year as a research intern at the InsCy Lab, working on 3D video conferencing and display systems. I earned my B.S. in Mathematics and Computer Science through the Honors Program at Ho Chi Minh City University of Science, graduating with high distinction and ranking fifth in my department. During my undergraduate studies, I worked at the AISIA Research Lab on computer vision and multimedia forensics.",
  ],
];

// ─── EDIT HERE: Research interests ────────────────────────────────────────────
// Icon: any icon name from https://lucide.dev/icons
export const interests = [
  { topic: "Intelligent Sensing Systems", Icon: Radar },
  { topic: "Embedded & Edge AI", Icon: Cpu },
  { topic: "Wearable & Biomedical Sensing", Icon: Watch },
  { topic: "Human–Robot Interaction", Icon: Bot },
  { topic: "Computer Vision & Multimedia Systems", Icon: Camera },
];

// ─── EDIT HERE: Education ─────────────────────────────────────────────────────
export const education: Education[] = [
  {
    degree: "Ph.D. in Electrical Engineering",
    school: "University of Colorado Denver, USA",
    period: "08/2024 – Present",
    detail: [["Advisor: Assistant Professor ", { text: "Nam Bui", href: "https://inscylab.org/nambui/" }]],
    logo: "/images/ucd-symbol.png",
    logoWidth: 100,
  },
  {
    degree: "B.S. in Mathematics and Computer Science (Honors Program)",
    school: "Ho Chi Minh City University of Science, Vietnam",
    period: "2018 – 2022",
    detail: [
      ["Advisor: Associate Professor ", { text: "Binh Nguyen", href: "https://sites.google.com/site/ntbinhpolytechnique/home" }],
      ["GPA 9.21/10, ranked 5th in department"],
      ["Thesis: Survey Object Detection Methods for Drone Detection Problem"],
    ],
    logo: "/images/hcmus.png",
    logoWidth: 128,
    logoDark: true,
  },
];

// ─── EDIT HERE: Work experience ──────────────────────────────────────────────
// A period ending in "Present" gets the pulsing dot.
export const experience: Experience[] = [
  {
    role: "Graduate Part-Time Instructor",
    company: "Department of Electrical Engineering, University of Colorado Denver, USA",
    period: "From 01/2027", // change to "01/2027 – Present" once it starts
    courses: [{ name: "ELEC 3520: IoT & Cyber-Physical Systems", terms: "Spr'27" }],
  },
  {
    role: "Graduate Research Assistant",
    company: "InsCy Lab, University of Colorado Denver, USA",
    period: "08/2024 – Present",
    detail:
      "Research on embedded AI and sensing for wearable devices and healthcare.",
  },
  {
    role: "Teaching Assistant",
    company: "Department of Electrical Engineering, University of Colorado Denver, USA",
    period: "08/2024 – Present",
    courses: [
      { name: "ELEC 3900: Circuit Design and Fabrication", terms: "Fall'25, Fall'26" },
      { name: "ELEC 3520: IoT & Cyber-Physical Systems", terms: "Spr'25, Spr'26" },
      { name: "ELEC 4727: Machine Vision", terms: "Fall'25" },
      { name: "ELEC 3817: Engineering Probability and Statistics", terms: "Fall'24" },
    ],
  },
  {
    role: "Research Intern (Remote)",
    company: "InsCy Lab, University of Colorado Denver, USA",
    period: "07/2023 – 08/2024",
    detail:
      "Worked on 3D video conferencing and display systems.",
  },
  {
    role: "Undergraduate Research Assistant",
    company: "AISIA Research Lab, Ho Chi Minh City University of Science, Vietnam",
    period: "06/2021 – 11/2022",
    detail:
      "Collected and organized the OOKPIK dataset of out-of-context image-caption triplets for cheapfake detection, and proposed a baseline model for the MMSys'21 grand challenge. Researched object detection models for drone detection in video data.",
  },
];

// ─── EDIT HERE: Tech stack ────────────────────────────────────────────────────
// icon: devicons URL pattern → https://cdn.jsdelivr.net/gh/devicons/devicon/icons/{name}/{name}-original.svg
export const skillsGrouped: SkillGroup[] = [
  {
    group: "Embedded & Hardware",
    items: [
      { name: "Embedded C/C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "Arduino",        icon: "https://cdn.simpleicons.org/arduino" },
      { name: "Jetson Nano",    icon: "https://cdn.simpleicons.org/nvidia" },
      { name: "Raspberry Pi",   icon: "https://cdn.simpleicons.org/raspberrypi" },
      { name: "EEG/EMG/EKG",   icon: "/icons/eeg.svg" },
      { name: "OpenBCI",        icon: "/icons/openbci.jpeg" },
      { name: "Brainwave",      icon: "/icons/brain.svg" },
      { name: "SolidWorks",     icon: "https://cdn.simpleicons.org/dassaultsystemes" },
      { name: "Altium",         icon: "/icons/altium.svg" },
      { name: "PSpice",    icon: "/icons/circuit.svg" },
    ],
  },
  {
    group: "AI & Machine Learning",
    items: [
      { name: "Python",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "PyTorch",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
      { name: "TensorFlow",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
      { name: "scikit-learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },
      { name: "RAG / LLM",    icon: "/icons/llm.svg" },
      { name: "Signal Processing", icon: "/icons/signal.svg" },
    ],
  },
  {
    group: "Web & Full Stack",
    items: [
      { name: "React",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Android", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" },
      { name: "iOS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" },
    ],
  },
  {
    group: "DevOps & Cloud",
    items: [
      { name: "Docker",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Git",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "Linux",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
      { name: "JupyterLab", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
    ],
  },
  {
    group: "Research",
    items: [
      { name: "LaTeX",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/latex/latex-original.svg" },
      { name: "MATLAB",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matlab/matlab-original.svg" },
      { name: "Inkscape", icon: "https://cdn.simpleicons.org/inkscape" },
    ],
  },
];
