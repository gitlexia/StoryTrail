"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Headphones,
} from "lucide-react";
import type { getFamilyFavourites } from "@/lib/listener-favourites";
import styles from "./account.module.css";

type ListenerFavouriteListProps = {
  favourites: Awaited<ReturnType<typeof getFamilyFavourites>>;
};

export default function ListenerFavouriteList({
  favourites,
}: ListenerFavouriteListProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={styles.listenerFavourites}>
      <button
        type="button"
        className={styles.favouritesToggle}
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <Heart size={16} aria-hidden="true" />

        <span>View favourites ({favourites.length})</span>

        {expanded ? (
          <ChevronUp size={16} />
        ) : (
          <ChevronDown size={16} />
        )}
      </button>

      {expanded && (
        <div className={styles.favouriteList}>
          {favourites.length === 0 && (
            <p>No favourite stories yet.</p>
          )}

          {favourites.map((favourite) => {
            const story = Array.isArray(favourite.stories)
              ? favourite.stories[0]
              : favourite.stories;

            if (!story) return null;

            return (
              <Link
                key={favourite.story_id}
                href={`/stories/${story.slug}`}
                className={styles.favouriteStory}
              >
                <Headphones size={16} aria-hidden="true" />
                <span>{story.title}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}