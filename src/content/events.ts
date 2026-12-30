import type { Photo } from "./gallery";

export interface ChapterEvent {
  slug: string;
  title: string;
  description: string;
  category: string;
  start: string; // YYYY-MM-DD or YYYY-MM-DDTHH:mm, Indian local time
  end?: string; // defaults to the end of the starting day
  venue?: string;
  poster?: Photo;
  registration?: string;
  report?: string;
  album?: string;
}

export const events: ChapterEvent[] = [];
