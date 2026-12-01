"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { storyCover } from "@/lib/story-covers";
import type { getPublishedStories } from "@/lib/stories";
import styles from "./discovery.module.css";
import FavouriteButton from "@/components/favourite-button";

type CatalogueGridProps = {
  stories: Awaited<ReturnType<typeof getPublishedStories>>;
  favouriteIds: string[];
  activeListenerId: string | null;
};

export default function CatalogueGrid({
  stories,
  favouriteIds,
  activeListenerId,
}: CatalogueGridProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "favourites">("all");
  const showFavourites =
    activeListenerId !== null && activeTab === "favourites";

  const matches = stories.filter(story =>
    (!showFavourites || favouriteIds.includes(story.id)) &&
    (!category || story.category === category) &&
    `${story.title} ${story.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );
  return <>
  {activeListenerId && (
  <div className={styles.catalogueTabs}>
    <button
      type="button"
      aria-pressed={activeTab === "all"}
      onClick={() => setActiveTab("all")}
    >
      All stories
    </button>

    <button
      type="button"
      aria-pressed={activeTab === "favourites"}
      onClick={() => setActiveTab("favourites")}
    >
      My favourites ({favouriteIds.length})
    </button>
  </div>
)}
    <div className={styles.filters}>
      <label>Search stories<input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Try whale or music" /></label>
      <label>Category<select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {[...new Set(stories.map(story => story.category))].map(name => <option key={name}>{name}</option>)}
      </select></label>
    </div>
    <p role="status">{matches.length} {matches.length === 1 ? "story" : "stories"}</p>
    {!matches.length && (
      <p>
        {showFavourites && favouriteIds.length === 0
          ? "No favourites yet. Tap a heart to save a story."
          : "No stories match. Try another search or category."}
      </p>
    )}
    <div className={styles.grid}>
      {matches.map(story => <article className={styles.card} key={story.slug}>
        <Link className={styles.cover} href={`/stories/${story.slug}`} aria-label={story.title}>
          <Image src={storyCover(story.slug)} alt="" fill sizes="(max-width: 480px) 100vw, (max-width: 820px) 50vw, 33vw" />
          <span className={styles.badge}>{story.premium && <LockKeyhole size={13} aria-hidden="true" />}{story.premium ? "Plus" : "Free"}</span>
        </Link>
        <div className={styles.cardText}>
          <h2><Link href={`/stories/${story.slug}`}>{story.title}</Link></h2>
          {activeListenerId && (
          <FavouriteButton
            key={`${activeListenerId}-${story.id}`}
            storyId={story.id}
            isFavourite={favouriteIds.includes(story.id)}
          />
        )}
          <p>{story.description}</p>
          <small>{story.category} · Ages {story.ages} · {story.previewPath ? "Preview available" : "Plus only"}</small>
        </div>
      </article>)}
    </div>
  </>;
}
