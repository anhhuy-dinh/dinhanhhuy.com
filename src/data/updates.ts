import type { Update } from "@/types";

// ─── EDIT HERE: Latest news / timeline entries ────────────────────────────
// Add newest entry at the TOP.
// desc is an array of segments:
//   "plain text"
//   { text: "bold text", bold: true }
//   { text: "link text", href: "https://..." }
//   { text: "bold link", bold: true, href: "https://..." }
const updates: Update[] = [
  {
    date: "01/2027",
    desc: ["Teaching ", { text: "ELEC 3520: IoT & Cyber-Physical Systems", bold: true }, " as a Graduate Part-Time Instructor at the Electrical Engineering Dept, UCDenver."],
  },
  {
    date: "12/2026",
    desc: ["Submitted a paper to ", { text: "ACM MobiSys 2027", bold: true }, "."],
  },
  {
    date: "11/2026",
    desc: ["Submitted a paper to ", { text: "ACM SenSys 2027", bold: true }, "."],
  },
  {
    date: "09/2026",
    desc: ["Volunteered at the ", { text: "Inaugural CEDC AI Summit", bold: true }, " held by UCDenver."],
  },
  {
    date: "08/2026",
    desc: ["Volunteered at ", { text: "ACM SIGCOMM 2026", bold: true }, " held in Denver, CO, USA."],
  },
  {
    date: "06/2026",
    desc: ["Presented ", { text: "EchoVision", bold: true }, " at EIFCom 2026 (", { text: "watch video", href: "https://www.youtube.com/watch?v=6R0Zaqve3Oc" }, ")."],
  },
  {
    date: "05/2026",
    desc: [{ text: "EchoVision", bold: true }, " is published at EIFCom 2026 (", { text: "read paper", href: "https://doi.org/10.1145/3812836.3814756" }, ")."],
  },
  {
    date: "04/2026",
    desc: [
      "Paper ",
      { text: "EchoVision", bold: true },
      " is accepted at ",
      { text: "EIFCom 2026", href: "https://eifcom26.pages.dev/" },
      ", co-located with ",
      { text: "ACM MobiSys 2026", href: "https://www.sigmobile.org/mobisys/2026/" },
      ".",
    ],
  },
  {
    date: "08/2025",
    desc: [
      "Completed the ",
      { text: "NSF I-Corps Award", bold: true },
      " Fall 2025 Cohort as Technical Lead for an in-ear blood pressure monitoring project.",
    ],
  },
  {
    date: "06/2025",
    desc: [
      "Volunteered at ",
      { text: "IEEE ICPHM 2025", bold: true },
      " held in Denver, CO, USA.",
    ],
  },
  {
    date: "08/2024",
    desc: [
      "Started PhD at University of Colorado Denver. Joined the ",
      { text: "InsCy Lab", href: "https://inscylab.org" },
      " under Asst. Prof. Nam Bui.",
    ],
  },
  {
    date: "01/2024",
    desc: [
      { text: "OOKPIK", bold: true },
      " paper published at ",
      { text: "MMM 2024", href: "https://doi.org/10.1007/978-3-031-53302-0_10" },
      ".",
    ],
  },
  {
    date: "07/2023",
    desc: [
      "Started remote research internship at CU Denver's ",
      { text: "InsCy Lab", href: "https://inscylab.org" },
      ".",
    ],
  },
  {
    date: "09/2022",
    desc: [
      "Paper ",
      { text: "Drone Detection Using Deep Neural Networks", bold: true },
      " published at ",
      { text: "SoMeT 2022", href: "https://doi.org/10.3233/FAIA220280" },
      ".",
    ],
  },
];

export default updates;
