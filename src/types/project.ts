export default interface Project {
  id: string;
  // only featured projects are shown on the site; the rest stay here so they're easy to bring back
  featured: boolean;
  title: string;
  year: number;
  description: string;
  stack: string[];
  // optional: projects without a picture show their text full width
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    // diagrams should be shown whole instead of cropped
    fit?: "cover" | "contain";
  };
  links: { label: string; href: string }[];
  // shown when there's nothing to link to, e.g. why the code isn't public
  note?: string;
}
