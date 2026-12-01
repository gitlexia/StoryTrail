"use client";

import { useOptimistic, useTransition, useState } from "react";
import { Heart } from "lucide-react";
import { setStoryFavourite } from "@/app/stories/actions";
import styles from "./favourite-button.module.css";

type FavouriteButtonProps = {
  storyId: string;
  isFavourite: boolean;
};

export default function FavouriteButton({
  storyId,
  isFavourite,
}: FavouriteButtonProps) {
  const [optimisticFavourite, setOptimisticFavourite] =
    useOptimistic(isFavourite);

  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleClick() {
    const nextFavourite = !optimisticFavourite;

    setError(null);

    startTransition(async () => {
      setOptimisticFavourite(nextFavourite);

      try {
        const result = await setStoryFavourite(
          storyId,
          nextFavourite
        );

        if (!result.success) {
          setError(result.error);
        }
      } catch {
        setError("Unable to update favourites.");
      }
    });
  }

  return (
    <div>
      <button
        type="button"
        className={styles.favouriteButton}
        onClick={handleClick}
        disabled={isPending}
        aria-pressed={optimisticFavourite}
        aria-label={
          optimisticFavourite
            ? "Remove from favourites"
            : "Add to favourites"
        }
      >
        <Heart
          size={19}
          fill={optimisticFavourite ? "currentColor" : "none"}
        />
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}