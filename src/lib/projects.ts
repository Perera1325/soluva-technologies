/**
 * Work shown on the home page and /work.
 * To add a screenshot, put it in public/projects/ and set image to "/projects/file.jpg".
 */
export type Project = {
  id: string;
  title: string;
  kind: string;
  summary: string;
  about: string;
  delivered: string;
  market: string;
  highlights: string[];
  highlightsTitle: string;
  link: string;
  image?: string;
};

export const projects: Project[] = [
  {
    id: "octoberone",
    title: "October One",
    kind: "Official website for a music duo",
    summary: "A bilingual home for an independent Italian duo's music, videos, news and fans, in English and Italian.",
    about: "October One is an independent music duo from Italy, Anna and Paolo, who create original music for listeners anywhere. We built their official website in English and Italian, with their releases, videos, gallery, live dates, news and a press kit.",
    delivered: "Official website, in English and Italian",
    market: "Italy",
    highlightsTitle: "What the website offers",
    highlights: [
      "English and Italian versions of every page",
      "Music page with listening links and a countdown to the next release",
      "Videos, photo gallery, live dates and news",
      "Press kit and a contact form for bookings",
      "Fan map and a wall for listener reviews",
    ],
    link: "https://october-one-website.vercel.app/it",
    image: "/projects/octoberone.jpg",
  },
];
