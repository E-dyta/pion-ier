/**
 * Content model for the subpages.
 *
 * Subpage copy is stored as plain data (arrays of typed blocks) so the Polish
 * and English versions stay structurally identical and are rendered by one
 * generic renderer (src/components/Blocks.tsx). Inline emphasis is written with
 * **double asterisks** and turned into <strong> by the renderer.
 */

export type Action = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "link";
};

export type Block =
  /** One or more paragraphs, with an optional heading above them. */
  | { type: "prose"; heading?: string; level?: 2 | 3; body: string[] }
  /** A bulleted / numbered / check / tag-pill list, with an optional intro and footnote. */
  | {
      type: "list";
      heading?: string;
      level?: 2 | 3;
      variant?: "bullet" | "check" | "number" | "tag";
      intro?: string;
      items: string[];
      footnote?: string;
    }
  /** A grid of titled cards (tiles, models, team bios, specs…). */
  | {
      type: "cards";
      heading?: string;
      level?: 2 | 3;
      intro?: string;
      columns?: 2 | 3;
      items: { kicker?: string; title: string; text: string; action?: Action }[];
    }
  /** A numbered process (steps). */
  | { type: "steps"; heading?: string; intro?: string; items: { title: string; text: string }[] }
  /** A vertical, connected timeline — phases/stages with an optional marker label. */
  | {
      type: "timeline";
      heading?: string;
      intro?: string;
      items: { marker?: string; title: string; text?: string }[];
    }
  /** A row of stat tiles (numbers / key facts). */
  | { type: "stats"; heading?: string; intro?: string; items: { value: string; label: string }[] }
  /** A CSS-only tabbed toggle (up to 4 panels). */
  | {
      type: "toggle";
      heading?: string;
      intro?: string;
      items: { label: string; title: string; text: string }[];
    }
  /** A two-column "what we look for / what we offer" comparison per item. */
  | {
      type: "split";
      heading?: string;
      intro?: string;
      seekLabel: string;
      offerLabel: string;
      items: { title: string; seek: string; offer: string }[];
    }
  /** A simple data table. */
  | { type: "table"; heading?: string; intro?: string; columns: string[]; rows: string[][]; note?: string }
  /** A FAQ (open <details> accordion list). */
  | { type: "faq"; heading?: string; items: { q: string; a: string }[] }
  /** A highlighted note / honest disclaimer. */
  | { type: "callout"; tone?: "lime" | "cream" | "green"; title?: string; body: string[] }
  /** A closing call-to-action band. */
  | { type: "cta"; heading: string; text?: string; actions: Action[] };

export type SubpageContent = {
  meta: { title: string; description: string };
  /** Back link to the homepage section this subpage was opened from. */
  back: { label: string; section: string };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    actions: Action[];
    /** Optional stat tiles shown as a composed aside next to the hero copy. */
    facts?: { value: string; label: string }[];
  };
  blocks: Block[];
};

/** Every subpage, in the same order for both languages. */
export type SubpagesContent = {
  schools: SubpageContent;
  governments: SubpageContent;
  companies: SubpageContent;
  institutions: SubpageContent;
  offer: SubpageContent;
  cooperation: SubpageContent;
  about: SubpageContent;
  solution: SubpageContent;
};
