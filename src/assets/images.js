/* ═══════════════════════════════════════════════════════════════
   SCHOOL PHOTOS — all images used across the website live here.

   These are PLACEHOLDERS. When the client provides real photos:
   1. Copy the photo into  src/assets/  (e.g. campus.jpg)
   2. Import it at the top:   import campus from "./campus.jpg";
   3. Replace the URL below:  campus: campus,
   Nothing else in the site needs to change.
   ═══════════════════════════════════════════════════════════════ */

export const IMAGES = {
  // Welcome section — wide shot of the school / river
  campus: "https://picsum.photos/seed/gvps-campus/900/680",

  // Our Story section — old photo of school / founder / early days
  story: "https://picsum.photos/seed/gvps-story/900/680",

  // Academics section — children studying in a classroom
  classroom: "https://picsum.photos/seed/gvps-class/900/680",

  // Why Us section — children with the campus dogs
  compassion: "https://picsum.photos/seed/gvps-dogs/1400/560",

  // Gallery — six photos of school life
  gallery: [
    { src: "https://picsum.photos/seed/gvps-g1/700/520", caption: "Our Classrooms" },
    { src: "https://picsum.photos/seed/gvps-g2/700/520", caption: "Activity Hall" },
    { src: "https://picsum.photos/seed/gvps-g3/700/520", caption: "Playtime" },
    { src: "https://picsum.photos/seed/gvps-g4/700/520", caption: "Our Campus Dogs" },
    { src: "https://picsum.photos/seed/gvps-g5/700/520", caption: "Learning Together" },
    { src: "https://picsum.photos/seed/gvps-g6/700/520", caption: "On the Banks of the Ganga" },
  ],

  // Teachers — replace with real teacher photos
  teachers: [
    "https://picsum.photos/seed/gvps-t1/400/400",
    "https://picsum.photos/seed/gvps-t2/400/400",
    "https://picsum.photos/seed/gvps-t3/400/400",
  ],

  // Students — replace with real student photos
  students: [
    "https://picsum.photos/seed/gvps-s1/400/500",
    "https://picsum.photos/seed/gvps-s2/400/500",
    "https://picsum.photos/seed/gvps-s3/400/500",
  ],
};
