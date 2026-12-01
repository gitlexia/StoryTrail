"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getActiveListenerProfile } from "@/lib/listener-profiles";

export async function setStoryFavourite(
  storyId: string,
  isFavourite: boolean
) {
  const listener = await getActiveListenerProfile();

  if (!listener) {
    return {
      success: false,
      error: "Please select a listener first.",
    };
  }

  const supabase = await createClient();

  const { error } = isFavourite
    ? await supabase.from("listener_favourites").upsert(
        {
          listener_profile_id: listener.id,
          story_id: storyId,
        },
        {
          onConflict: "listener_profile_id,story_id",
          ignoreDuplicates: true,
        }
      )
    : await supabase
        .from("listener_favourites")
        .delete()
        .eq("listener_profile_id", listener.id)
        .eq("story_id", storyId);

  if (error) {
    return {
      success: false,
      error: "Unable to update favourites.",
    };
  }

    revalidatePath("/");
    revalidatePath("/stories");
    revalidatePath("/account");

  return { success: true, error: null };
}