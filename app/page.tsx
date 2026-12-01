import HomeClient from "./home-client";
import { getActiveListenerProfile } from "@/lib/listener-profiles";
import { getListenerFavouriteIds } from "@/lib/listener-favourites";
import { getPublishedStories } from "@/lib/stories";

export default async function HomePage() {
  const listener = await getActiveListenerProfile();
  const stories = await getPublishedStories();

  const favouriteIds = listener
    ? await getListenerFavouriteIds(listener.id)
    : [];

  return (
    <HomeClient
      stories={stories}
      favouriteIds={favouriteIds}
      activeListenerId={listener?.id ?? null}
    />
  );
}