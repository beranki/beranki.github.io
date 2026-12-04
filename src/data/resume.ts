// All site content lives here — edit this file to update the page.

export const orgs = {
  google: { name: 'Google Research', href: 'https://research.google', mono: 'G' },
  sky: { name: 'Sky Computing Lab', href: 'https://sky.cs.berkeley.edu', mono: 'SKY' },
  bair: { name: 'BAIR', href: 'https://bair.berkeley.edu', mono: 'BA' },
  databricks: { name: 'Databricks', href: 'https://www.databricks.com', mono: 'DB' },
  doordash: { name: 'DoorDash', href: 'https://www.doordash.com', mono: 'DD' },
  illumio: { name: 'Illumio', href: 'https://www.illumio.com', mono: 'IL' },
  autodesk: { name: 'Autodesk', href: 'https://www.autodesk.com', mono: 'A' },
  jnj: { name: 'Johnson & Johnson', href: 'https://www.jnj.com', mono: 'J&J' },
  berkeley: { name: 'UC Berkeley', href: 'https://www.berkeley.edu', mono: 'UCB' },
  saas: { name: 'SAAS @ Berkeley', href: 'https://saas.studentorg.berkeley.edu/', mono: 'SA' },
} as const;
export type OrgId = keyof typeof orgs;

// Bio paragraphs: strings are plain text, { org } renders the org's logo + linked name.
export type BioPart = string | { org: OrgId; label?: string };

export const profile = {
  name: 'Bhargav Eranki',
  bio: [
    [
      "I'm a student at ",
      { org: 'berkeley' },
      " 🧸 studying Computer Science and Data Science. I'm broadly interested in everything ML and infrastructure - from performance engineering to research in robotics, interpretability, and post-training.",
    ],
    [
      "I am currently a researcher in the ICON Lab at ",
      { org: 'bair' },
      ", working on multi-agent diffusion policies under Professor Mehr. On campus, I'm on course staff for CS 170 (Efficient Algorithms and Intractable Problems) and involved with ",
      { org: 'saas' },
      '.',
    ],
    [
      "When I'm not working, I'm usually listening to music, watching films, playing poker, or out on a hike. Feel free to reach out! ",
    ],
  ] as BioPart[][],
  links: [
    { label: 'email', href: 'mailto:beranki@berkeley.edu' },
    { label: 'github', href: 'https://github.com/beranki' },
    { label: 'linkedin', href: 'https://linkedin.com/in/bhargav-eranki' },
  ],
};

export type Entry = {
  org: OrgId;
  title?: string; // overrides the org's display name
  role: string;
  dates: string;
  incoming?: boolean;
  href?: string;
  points: string[];
};

export const research: Entry[] = [
  {
    org: 'bair',
    title: 'Berkeley AI Research (BAIR)',
    role: 'Researcher, ICON Lab & Speech Group',
    dates: 'Aug 2025 — present',
    points: [
      "Learned scoring and guidance to refine diffusion-generated robot trajectories",
      "Improved LLM multi-agent reasoning by 27% using internal activations",
      "Decoded transformer activations via forward hooks to study emergent behavior",
    ],
  },
  {
    org: 'google',
    role: 'Lead Researcher (Contract)',
    dates: 'Sep 2026 — Dec 2026',
    href: 'https://github.com/google-deepmind/jax_privacy',
    points: [
      "Co-led a 7-person team building DP optimizers (DP², GeoClip) for jax-privacy",
      "Reproduced DP² at ε = 3: 82.0% accuracy vs. 68.6% for DP-SGD (+13.4 pts)",
      "Scaled DP² to LoRA Gemma 4, matching AdamW’s loss in under half the steps",
    ],
  },
  {
    org: 'sky',
    title: 'Sky Computing Lab — rLLM',
    role: 'Researcher',
    dates: 'Dec 2025 — Oct 2026',
    href: 'https://github.com/rllm-org/rllm',
    points: [
      "Built distributed GRPO/SFT post-training pipelines on veRL, Modal, and Tinker",
      "Evolutionary optimization methods that improved SWE-bench by 10%",
      "Coding-agent benchmarks with Turing and ByteDance: rollouts, renderers, evals",
    ],
  },
];

export const industry: Entry[] = [
  {
    org: 'doordash',
    role: 'Machine Learning Engineer Intern',
    dates: 'Summer 2027',
    incoming: true,
    points: [],
  },
  {
    org: 'databricks',
    role: 'Software Engineer Intern',
    dates: 'Spring 2027',
    incoming: true,
    points: [],
  },
  {
    org: 'illumio',
    role: 'Software Engineer Intern',
    dates: 'Jun 2026 — Aug 2026',
    points: [
      "Built a distributed event-driven system on Kubernetes (Azure, ClickHouse, Redis)",
      "Cut LLM report-generation token usage by 43% and inference latency by 57%",
      "Trained a distributed DQN for network policies: 91% successful policies",
    ],
  },
  {
    org: 'autodesk',
    role: 'Machine Learning Engineer (Contract)',
    dates: 'Sep 2025 — May 2026',
    points: [
      "Led a physics-aware simulation pipeline over 100k+ synchronized sensor readings",
      "CV system with Autodesk Research: 92% precision over 10+ hours of video",
      "Fused detections into object trajectories with spatial hashing and union-find",
    ],
  },
  {
    org: 'jnj',
    title: 'Johnson & Johnson — Strategic Robotics R&D',
    role: 'Software Engineer Intern',
    dates: 'Jun 2025 — Aug 2025',
    points: [
      "Implemented a patent-pending compliance control system in ROS (3+ instruments)",
      "Built an automated test stack analyzing motor data across 10k+ cycles",
      "C++ benchmarking framework that cut worst-case logging delay by 80%",
    ],
  },
];
