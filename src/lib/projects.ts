/**
 * Founder projects, shown on the About page once this list has entries.
 * Put screenshots in public/projects/ and set image to "/projects/file.jpg".
 */
export type Project = { title: string; summary: string; image?: string; link?: string; tags?: string[] };

export const projects: Project[] = [];
