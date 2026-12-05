import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ARTICLE_CATEGORY_SLUGS } from "@/lib/validation/automation";

type CategorySlug = (typeof ARTICLE_CATEGORY_SLUGS)[number];
type ToneOption = "editorial" | "analytical" | "practical" | "news-brief";

interface WriterState {
  categorySlug: CategorySlug;
  tone: ToneOption;
  aiTopic: string;
  targetKeyword: string;
  title: string;
  excerpt: string;
  tagsInput: string;
  bodySection1Heading: string;
  bodySection1Text: string;
  bodySection2Heading: string;
  bodySection2Text: string;
  publishImmediately: boolean;
  setField: <K extends keyof Omit<WriterState, "setField" | "resetDraft">>(
    key: K,
    value: WriterState[K]
  ) => void;
  resetDraft: () => void;
}

const INITIAL_DRAFT = {
  categorySlug: "share-market" as CategorySlug,
  tone: "editorial" as ToneOption,
  aiTopic: "",
  targetKeyword: "",
  title: "",
  excerpt: "",
  tagsInput: "Markets, Analysis, Long-Term",
  bodySection1Heading: "",
  bodySection1Text: "",
  bodySection2Heading: "",
  bodySection2Text: "",
  publishImmediately: false,
};

export const useWriterStore = create<WriterState>()(
  persist(
    (set) => ({
      ...INITIAL_DRAFT,
      setField: (key, value) => set({ [key]: value }),
      resetDraft: () => set(INITIAL_DRAFT),
    }),
    {
      name: "copenhagen-writer-draft",
    }
  )
);
