"use client";

import styles from "./account.module.css";

type ProfileSelectorProps = {
  profileId: string;
  isActive: boolean;
  isPending: boolean;
  formAction: (formData: FormData) => void;
};

export default function ProfileSelector({
  profileId,
  isActive,
  isPending,
  formAction,
}: ProfileSelectorProps) {
  return (
    <form action={formAction}>
      <input
        type="hidden"
        name="profileId"
        value={profileId}
      />

      <button
        type="submit"
        disabled={isPending || isActive}
        aria-pressed={isActive}
        className={`${styles.listenerSelectButton} ${
          isActive ? styles.activeListenerButton : ""
        }`}
      >
        {isActive ? "Active listener" : "Select listener"}
      </button>
    </form>
  );
}