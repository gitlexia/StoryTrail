import type { Metadata } from "next";
import EditorialShell from "@/components/editorial-shell";
import CatalogueGrid from "./catalogue-grid";
import styles from "./discovery.module.css";
import Link from "next/link";
import { getActiveListenerProfile } from "@/lib/listener-profiles";
import { avatarSymbols } from "@/lib/listener-avatars";
import { getPublishedStories } from "@/lib/stories";
import { getListenerFavouriteIds } from "@/lib/listener-favourites";

export const metadata: Metadata = { title: "All stories | StoryTrail", description: "Explore StoryTrail’s illustrated library of audio stories for kids." };

export default async function StoriesPage() {
  const listener = await getActiveListenerProfile();
  const stories = await getPublishedStories();
  const favouriteIds = listener
  ? await getListenerFavouriteIds(listener.id)
  : [];
  return <EditorialShell><section className={styles.wrap}>
    <p className={styles.kicker}>The listening library</p>
    <h1>Find their next adventure.</h1>
    <p className={styles.lead}>Try four previews without signing in. A free account includes two full stories; StoryTrail Plus opens the entire collection.</p>
    {listener && (
      <div className={styles.activeListener}>
        <div className={styles.listenerIdentity}>
          <span
            className={styles.listenerAvatar}
            aria-hidden="true"
          >
            {avatarSymbols[listener.avatar] ?? "✦"}
          </span>

          <div>
            <span>Currently listening as</span>
            <strong>{listener.name}</strong>
          </div>
        </div>

        <Link href="/account">
          Switch listener
        </Link>
      </div>
    )}
    <CatalogueGrid
  stories={stories}
  favouriteIds={favouriteIds}
  activeListenerId={listener?.id ?? null}
/>
  </section></EditorialShell>;
}
