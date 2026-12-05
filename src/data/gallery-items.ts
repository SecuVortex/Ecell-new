export interface GalleryItem {
  id: number;
  src: string;
  category: "Events" | "Workshops" | "Competitions" | "TEDx" | "Meetings";
  title: string;
  width: number;
  height: number;
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: 8, src: "/images/gallery/tenure-10.0/hero2.webp", category: "Events", title: "E-Cell Summit Session", width: 1440, height: 960 },
  { id: 1, src: "/images/gallery/ai nirman 2026/1R6A3708.webp", category: "Events", title: "AI Nirman 2026", width: 900, height: 600 },
  { id: 2, src: "/images/gallery/ai nirman 2026/1R6A3709.webp", category: "Events", title: "AI Nirman 2026 Keynote", width: 900, height: 600 },
  { id: 3, src: "/images/gallery/ai nirman 2026/DSC_0116.webp", category: "Events", title: "AI Nirman 2026 Stage", width: 900, height: 600 },
  { id: 4, src: "/images/gallery/ai nirman 2026/DSC_0131.webp", category: "Events", title: "AI Nirman 2026 Audience", width: 900, height: 600 },
  { id: 5, src: "/images/gallery/ai nirman 2026/DSC_0177.webp", category: "Events", title: "AI Nirman 2026 Showcase", width: 900, height: 1350 },
  { id: 6, src: "/images/gallery/ai nirman 2026/DSC_0215.webp", category: "Events", title: "AI Nirman 2026 Panel", width: 900, height: 600 },
  { id: 7, src: "/images/gallery/tenure-10.0/hero1.webp", category: "Events", title: "E-Cell Summit Hall", width: 1440, height: 960 },
  { id: 9, src: "/images/gallery/tenure-10.0/hero3.webp", category: "Events", title: "Campus Gathering", width: 900, height: 600 },
  { id: 10, src: "/images/gallery/tenure-10.0/team.webp", category: "Meetings", title: "Council Team Meeting", width: 900, height: 1200 },
  { id: 11, src: "/images/gallery/tenure-10.0/IMG_2819.webp", category: "Events", title: "Event Highlights", width: 900, height: 1200 },
  { id: 12, src: "/images/gallery/tenure-10.0/3161.webp", category: "Events", title: "Tenure 10.0", width: 900, height: 600 },
  { id: 13, src: "/images/gallery/45.webp", category: "Workshops", title: "Workshop Session", width: 900, height: 600 },
  { id: 14, src: "/images/gallery/55.webp", category: "Workshops", title: "Founder Training", width: 900, height: 600 },
  { id: 16, src: "/images/gallery/75.webp", category: "Competitions", title: "Pitch Competition", width: 900, height: 600 },
  { id: 17, src: "/images/gallery/85.webp", category: "Competitions", title: "Campus Hackathon", width: 900, height: 600 },
  { id: 18, src: "/images/gallery/155.webp", category: "TEDx", title: "TEDx Talk", width: 900, height: 600 },
  { id: 19, src: "/images/gallery/165.webp", category: "TEDx", title: "TEDx Speaker", width: 900, height: 1350 },
  { id: 20, src: "/images/gallery/100.webp", category: "Meetings", title: "Council Discussion", width: 900, height: 600 },
  { id: 21, src: "/images/gallery/115.webp", category: "Meetings", title: "Strategy Sync", width: 900, height: 600 },
];

export default GALLERY_ITEMS;
