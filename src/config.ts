// EDIT THIS FILE to swap photos, video, music and captions. Files live in /public/assets.
export const photos = [
  {
    src: "./assets/photos/p1.jpg",
    caption: "December 2024",
    date: "Dec 2024",
    alt: "Sravya in a blue patterned dress by a curtain",
    size: "tall",
  },
  {
    src: "./assets/photos/p2.jpg",
    caption: "December 2024, take two",
    date: "Dec 2024",
    alt: "Sravya leaning forward, looking at the camera",
    size: "wide",
  },
  {
    src: "./assets/photos/p3.jpg",
    caption: "February 2025",
    date: "Feb 2025",
    alt: "Sravya in a floral saree on a rooftop",
    size: "tall",
  },
  {
    src: "./assets/photos/p4.jpg",
    caption: "November 2025",
    date: "Nov 2025",
    alt: "Sravya smiling in a pink top and wide jeans",
    size: "wide",
  },
];
export const timeline = [
  { date: "Dec 2024", text: "A night worth remembering" },
  { date: "Feb 2025", text: "Saree and sunset sky" },
  { date: "Nov 2025", text: "Sunshine and that smile" },
  { date: "Today", text: "Her birthday, and this little universe" },
];
// Cake-cutting clips. Poster images are optional (falls back to first frame).
export const cakeVideos = [
  {
    src: "./assets/video/cake-1.mp4",
    poster: "./assets/video/cake-1.jpg",
    label: "Take 1",
  },
  {
    src: "./assets/video/cake-2.mp4",
    poster: "./assets/video/cake-2.jpg",
    label: "Take 2",
  },
];
// Music: drop your own licensed .mp3 files into /public/assets/music and match the names.
export const tracks = [
  { title: "Slow Dance", artist: "V", src: "./assets/music/track1.mp3" },
  { title: "Christmas Tree", artist: "V", src: "./assets/music/track2.mp3" },
  { title: "Singularity", artist: "V", src: "./assets/music/track3.mp3" },
  { title: "Love Me Again", artist: "V", src: "./assets/music/track4.mp3" },
  { title: "Spring Day", artist: "BTS", src: "./assets/music/track5.mp3" },
];
// Blue-dress gallery: put the 6 photos in /public/assets/blue as blue-1.jpg ... blue-6.jpg
export const blueTitle = "December 2024";
export const blueSubtitle = "A few frames worth keeping.";
export const bluePhotos = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `./assets/blue/blue-${n}.jpg`,
  alt: `Sravya in a blue patterned dress, photo ${n}`,
  caption: "",
}));

// Taehyung-inspired gallery used alongside the birthday playlist.
export const vImages = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `./assets/v-gallery/v${n}.jpg`,
  alt: `BTS V photo ${n}`,
}));
