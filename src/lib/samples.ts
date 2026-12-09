import data from "@/content/samples.json";

/** One question as Evalezy marked it, with why each mark was cut. */
export type SampleQuestion = {
  label: string;
  awarded: number;
  max: number;
  feedback: string;
  cuts: { lost: number; reason: string }[];
};

export type Sample = {
  slug: string;
  title: string;
  category: string;
  subject: string;
  language: string;
  awarded: number;
  total: number;
  /** Page images exist for 1..n in both layouts: /samples/<slug>/inside-n.webp */
  pages: number;
  /** A long copy shows only some of its pages: how many it has, and which page each image is. */
  totalPages?: number;
  pageNumbers?: number[];
  /** Question paper pages: /samples/<slug>/paper-n.webp */
  paperPages: number;
  paperPageNumbers?: number[];
  /** Shown where a source's licence asks for it. */
  credit?: string;
  questions: SampleQuestion[];
};

export const SAMPLES = data as Sample[];
export const samplePath = (slug: string) => `/samples/${slug}/`;
export const findSample = (slug: string) => SAMPLES.find((s) => s.slug === slug);
export const pageImage = (slug: string, layout: "inside" | "outside" | "paper", n: number, small = false) =>
  `/samples/${slug}/${layout}-${n}${small ? "-sm" : ""}.webp`;
