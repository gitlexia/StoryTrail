import { createClient } from "@/lib/supabase/server";

const categoryLabels: Record<string, string> = {
  adventure: "Adventures",
  bedtime: "Bedtime",
  learning: "Learn & wonder",
  music: "Music",
};

export async function getPublishedStories() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("stories")
    .select(
      "id, slug, title, description, category, age_min, age_max, access_level, preview_path"
    )
    .eq("is_published", true)
    .order("created_at", { ascending: true })
    .order("title", { ascending: true });

  if (error) {
    throw new Error("Unable to retrieve stories.");
  }

  return data.map((story) => ({
    id: story.id,
    slug: story.slug,
    title: story.title,
    description: story.description,
    category: categoryLabels[story.category] ?? story.category,
    ages: `${story.age_min}–${story.age_max}`,
    premium: story.access_level === "premium",
    previewPath: story.preview_path,
  }));
}