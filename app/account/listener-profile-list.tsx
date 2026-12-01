"use client";

import { useOptimistic, useActionState } from "react";
import {
  setActiveListenerProfile,
  type ProfileActionState,
} from "./actions";
import ProfileControls from "./profile-controls";
import ProfileSelector from "./profile-selector";
import styles from "./account.module.css";
import { avatarSymbols } from "@/lib/listener-avatars";
import type { getFamilyFavourites } from "@/lib/listener-favourites";
import ListenerFavouriteList from "./listener-favourite-list";

type ListenerProfile = {
  id: string;
  name: string;
  age_band: string;
  avatar: string;
  interests: string[];
};

type ListenerProfileListProps = {
  profiles: ListenerProfile[];
  activeListenerId: string | null;
  familyFavourites: Awaited<ReturnType<typeof getFamilyFavourites>>;
};

export default function ListenerProfileList({
  profiles,
  activeListenerId,
  familyFavourites,
}: ListenerProfileListProps) {
  const [optimisticId, setOptimisticId] =
    useOptimistic(activeListenerId);

  const [state, formAction, isPending] = useActionState(
    async (
      previousState: ProfileActionState,
      formData: FormData
    ) => {
      const profileId = String(formData.get("profileId") ?? "");

      setOptimisticId(profileId);

      try {
        return await setActiveListenerProfile(
          previousState,
          formData
        );
      } catch {
        return {
          success: false,
          error: "Unable to select listener. Please try again.",
        };
      }
    },
    { success: false, error: null }
  );

  return (
    <div className={styles.profileList}>
      {profiles.map((profile) => (
        <div
        key={profile.id}
        className={`${styles.listenerProfile} ${
            profile.id === optimisticId
            ? styles.listenerProfileActive
            : ""
        }`}
        >
        <div className={styles.listenerHeader}>
            <span
            className={styles.listenerAvatar}
            aria-hidden="true"
            >
            {avatarSymbols[profile.avatar] ?? "✦"}
            </span>

            <div>
            <strong>{profile.name}</strong>
            <p>Ages {profile.age_band}</p>
            </div>

            {profile.id === optimisticId && (
            <span className={styles.activeListenerBadge}>
                ✓ Active
            </span>
            )}
        </div>

        <ProfileSelector
            profileId={profile.id}
            isActive={profile.id === optimisticId}
            isPending={isPending}
            formAction={formAction}
        />

        <ProfileControls profile={profile} />
        <ListenerFavouriteList
            favourites={familyFavourites.filter(
                (favourite) =>
                favourite.listener_profile_id === profile.id
            )}
        />
        </div>
      ))}

      {state.error && (
        <p role="alert">{state.error}</p>
      )}
    </div>
  );
}