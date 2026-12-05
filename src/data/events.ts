export type EventTrack =
  | "Talks & Summits"
  | "Sprints & Bootcamps"
  | "Workshops & AI";

export interface EcellEvent {
  slug: string;
  name: string;
  category: string;
  track: EventTrack;
  tagline: string;
  highlights: string[];
  instagramUrl: string;
  linkedinUrl: string;
  videoUrl: string;
  localPhotos?: string[];
}

export type EventVideoSource =
  | {
      kind: "embed";
      provider: "youtube" | "drive";
      embedUrl: string;
      externalUrl: string;
    }
  | {
      kind: "folder";
      provider: "drive";
      externalUrl: string;
    };

/**
 * Resolves a YouTube link, Google Drive file link, or Google Drive folder link
 * into either an inline embed source or an external folder action.
 */
export function getEventVideoSource(videoUrl: string): EventVideoSource {
  const ytMatch = videoUrl.match(
    /(?:youtube\.com\/(?:live\/|watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch?.[1]) {
    return {
      kind: "embed",
      provider: "youtube",
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0`,
      externalUrl: videoUrl,
    };
  }

  const driveFileMatch = videoUrl.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  if (driveFileMatch?.[1]) {
    return {
      kind: "embed",
      provider: "drive",
      embedUrl: `https://drive.google.com/file/d/${driveFileMatch[1]}/preview`,
      externalUrl: videoUrl,
    };
  }

  return {
    kind: "folder",
    provider: "drive",
    externalUrl: videoUrl,
  };
}

export const EVENT_TRACKS: EventTrack[] = [
  "Talks & Summits",
  "Sprints & Bootcamps",
  "Workshops & AI",
];

export const EVENTS_DATA: EcellEvent[] = [
  {
    slug: "tedx",
    name: "TEDxGLAU",
    category: "Speaker Series",
    track: "Talks & Summits",
    tagline:
      "Campus-wide independent speaker stage bringing founders, technologists, and storytellers to Mathura.",
    highlights: [
      "Curated live talks across technology, venture building, and creative leadership.",
      "Student-led stage production, speaker curation, and audience engagement.",
      "Post-talk founder conversations and campus community networking.",
    ],
    instagramUrl:
      "https://www.instagram.com/p/DRHC2tyDzQB/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    linkedinUrl: "https://www.linkedin.com/company/tedxglau/posts/?feedView=all",
    videoUrl: "https://www.youtube.com/live/VOHKqiqsYQA?si=Mz0xEFmAUW62iYOU",
  },
  {
    slug: "idea-hatch",
    name: "Idea Hatch",
    category: "Ideation",
    track: "Sprints & Bootcamps",
    tagline:
      "Early-stage problem discovery and startup concept lab for first-time campus builders.",
    highlights: [
      "Structured brainstorming from raw campus observations to problem statements.",
      "Mentor feedback on target users, value propositions, and feasibility.",
      "Rapid concept validation pitches to prepare teams for campus sprints.",
    ],
    instagramUrl:
      "https://www.instagram.com/p/DQmtVXyk8dm/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    linkedinUrl:
      "https://www.linkedin.com/posts/sparklgla_ideahatch-startupworkshop-glauniversity-activity-7391557407568584704-Lg0Q?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAF8r0nQByzMM_BWVtLqVbQlYmPDWCxKJLbk&utm_campaign=copy_link",
    videoUrl:
      "https://drive.google.com/file/d/1WomzZhbG9o1UJxmdo-rAOWJO_EB3JV39/view?usp=drive_link",
  },
  {
    slug: "venturethon",
    name: "Venturethon",
    category: "Startup Sprint",
    track: "Sprints & Bootcamps",
    tagline:
      "Two-day venture building marathon taking student teams from business model canvas to jury pitch.",
    highlights: [
      "Guided go-to-market planning, revenue modeling, and prototype scoping.",
      "Iterative mentor checkpoints with SPARKL TBI and faculty advisors.",
      "Final pitch showcase testing team clarity, traction readiness, and execution.",
    ],
    instagramUrl:
      "https://www.instagram.com/p/DRiEVM_k7MS/?igsh=MXNxdm9rcGF4NGpveg==",
    linkedinUrl:
      "https://www.linkedin.com/posts/sparklgla_venturethon-fundmyventure-glauniversity-activity-7399840719051599872-9WFx?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFQ4VekBNNdsEic8Xnkay-u-vHSwQH_xqqk",
    videoUrl:
      "https://drive.google.com/file/d/1goypmracfSEwlr5q2pm5ubt8CJlYlhu6/view?usp=drive_link",
  },
  {
    slug: "techstars",
    name: "Techstars Startup Weekend",
    category: "Flagship Bootcamp",
    track: "Sprints & Bootcamps",
    tagline:
      "54-hour global entrepreneurship sprint uniting developers, designers, and business minds on campus.",
    highlights: [
      "Friday pitch formation, cross-disciplinary teaming, and customer validation.",
      "Intensive weekend mentoring focused on rapid MVP execution.",
      "Sunday jury presentations following the international Startup Weekend format.",
    ],
    instagramUrl:
      "https://www.instagram.com/p/DRiEVM_k7MS/?igsh=MXNxdm9rcGF4NGpveg==",
    linkedinUrl:
      "https://www.linkedin.com/posts/ecellglau_techstars-startupweekend-glauniversity-activity-7369738607508508674-yr_2?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAF8r0nQByzMM_BWVtLqVbQlYmPDWCxKJLbk&utm_campaign=copy_link",
    videoUrl: "https://youtu.be/gMh64yzjjWQ?si=UrI8mcEz5G1eAlvN",
  },
  {
    slug: "scriptum",
    name: "Scriptum",
    category: "Tech Workshop",
    track: "Workshops & AI",
    tagline:
      "Hands-on engineering workshop covering modern developer tooling, GitHub workflows, and shipping habits.",
    highlights: [
      "Practical version control, branching, and collaborative repository workflows.",
      "Building clean project documentation for open-source and startup teams.",
      "Live guided exercises helping student builders ship code collaboratively.",
    ],
    instagramUrl:
      "https://www.instagram.com/p/DTpJF1mEvtf/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    linkedinUrl:
      "https://www.linkedin.com/posts/iicglau_ecell-scriptum-githubworkshop-activity-7419226498412294144-iYO5?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAF8r0nQByzMM_BWVtLqVbQlYmPDWCxKJLbk&utm_campaign=copy_link",
    videoUrl:
      "https://drive.google.com/file/d/1eAvJDFNF9irFgpgg-tiWHfcMtjeFvtN9/view?usp=drive_link",
  },
  {
    slug: "securing-startup",
    name: "Securing Startup",
    category: "Founder Readiness",
    track: "Talks & Summits",
    tagline:
      "Focused session on intellectual property, incorporation fundamentals, and early venture protection.",
    highlights: [
      "Practical walkthrough of trademarks, patents, and founder equity basics.",
      "Co-hosted with IIC and SPARKL TBI to support emerging campus ventures.",
      "Interactive Q&A addressing compliance steps before commercial launch.",
    ],
    instagramUrl:
      "https://www.instagram.com/p/DUNaa44EiL9/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    linkedinUrl:
      "https://www.linkedin.com/posts/iicglau_institutioninnovationcouncil-sparkltbi-entrepreneurshipcell-activity-7423648387587067904-vAiN?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAF8r0nQByzMM_BWVtLqVbQlYmPDWCxKJLbk&utm_campaign=copy_link",
    videoUrl:
      "https://drive.google.com/file/d/16Rr9eDPuG10eRB-bRdKBrSjtv6f21Ir5/view?usp=drive_link",
  },
  {
    slug: "ideas-to-mvp-agentic-ai",
    name: "Ideas to MVP through Agentic AI",
    category: "AI Build Lab",
    track: "Workshops & AI",
    tagline:
      "National Startup Day build session turning product concepts into working prototypes with agentic AI.",
    highlights: [
      "Step-by-step architecture from user workflow mapping to tool-using AI flows.",
      "Live prototyping demos showing how small student teams compress build cycles.",
      "Practical discussion on reliability, guardrails, and fast product iteration.",
    ],
    instagramUrl:
      "https://www.instagram.com/p/DTZuiOdkni6/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    linkedinUrl:
      "https://www.linkedin.com/posts/iicglau_nationalstartupday-ecellglau-agenticai-activity-7419045606364459009-I1Y6?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAF8r0nQByzMM_BWVtLqVbQlYmPDWCxKJLbk&utm_campaign=copy_link",
    videoUrl:
      "https://drive.google.com/file/d/1BbRdseUqTDzTwaJy56j0wUfQbiz8J8sU/view?usp=drive_link",
  },
  {
    slug: "innovatex-ai",
    name: "InnovateX AI",
    category: "AI Showcase",
    track: "Workshops & AI",
    tagline:
      "Campus artificial intelligence challenge showcasing applied student prototypes and stage demos.",
    highlights: [
      "Live demonstrations of AI-powered student projects solving real workflows.",
      "Review sessions highlighting UX clarity, model integration, and impact.",
      "Collaborative showcase connecting student builders across cohorts.",
    ],
    instagramUrl:
      "https://www.instagram.com/p/DT7PPr3EhC7/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    linkedinUrl: "https://www.linkedin.com/company/tedxglau/posts/?feedView=all",
    videoUrl:
      "https://drive.google.com/file/d/1JSLIpavmZVQfRxRnKL7B078RAcZHDg3W/view?usp=drive_link",
  },
];
