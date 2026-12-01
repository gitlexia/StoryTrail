import { createClient } from "@/lib/supabase/server";

export async function getListenerFavouriteIds(
  listenerId: string
): Promise<string[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("listener_favourites")
    .select("story_id")
    .eq("listener_profile_id", listenerId);

  if (error) {
    throw new Error("Unable to retrieve listener favourites.");
  }

  return data.map((favourite) => favourite.story_id);
}

export async function getFamilyFavourites(
  listenerIds: string[]
) {
  if (listenerIds.length === 0) return [];

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("listener_favourites")
    .select("listener_profile_id, story_id, stories!inner(id, slug, title)")
    .in("listener_profile_id", listenerIds)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Unable to retrieve family favourites.");
  }

  return data;
}