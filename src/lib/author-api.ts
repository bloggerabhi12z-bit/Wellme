import { createServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

export const getAuthors = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabase.from("authors").select("*").order("name");
  if (error) throw new Error(error.message);
  return data ?? [];
});

export const getAuthorBySlug = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string() }).parse(d))
  .handler(async ({ data }) => {
    const { data: author, error } = await supabase
      .from("authors")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return author;
  });
