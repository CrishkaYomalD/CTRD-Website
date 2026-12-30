import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type PublishedNews = Tables<"ntc_news">;
export type PublishedPublication = Tables<"ntc_publications">;
export type ActiveSiteContent = Tables<"ntc_site_content">;

type PublicContentState = {
  news: PublishedNews[];
  publications: PublishedPublication[];
  siteContent: ActiveSiteContent[];
  newsError: string;
  publicationsError: string;
  siteContentError: string;
  loading: boolean;
};

const initialState: PublicContentState = {
  news: [],
  publications: [],
  siteContent: [],
  newsError: "",
  publicationsError: "",
  siteContentError: "",
  loading: true,
};

export function usePublicContent() {
  const [state, setState] = useState(initialState);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [newsResult, publicationsResult, contentResult] = await Promise.all([
          supabase
            .from("ntc_news")
            .select("*")
            .eq("status", "published")
            .order("published_at", { ascending: false }),
          supabase
            .from("ntc_publications")
            .select("*")
            .eq("status", "published")
            .order("published_at", { ascending: false }),
          supabase.from("ntc_site_content").select("*").eq("is_active", true).order("sort_order"),
        ]);
        if (!active) return;
        setState({
          news: newsResult.data ?? [],
          publications: publicationsResult.data ?? [],
          siteContent: contentResult.data ?? [],
          newsError: newsResult.error?.message ?? "",
          publicationsError: publicationsResult.error?.message ?? "",
          siteContentError: contentResult.error?.message ?? "",
          loading: false,
        });
      } catch (error) {
        if (!active) return;
        const message = error instanceof Error ? error.message : "The Supabase request failed.";
        setState({
          ...initialState,
          newsError: message,
          publicationsError: message,
          siteContentError: message,
          loading: false,
        });
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  return state;
}
