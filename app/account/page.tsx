import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";
import ProfileForm from "./profile-form";
import styles from "./account.module.css";
import { billingCustomer, hasPlus } from "@/lib/plus";
import { openBillingPortal } from "@/app/membership/actions";
import ListenerProfileList from "./listener-profile-list";
import { getActiveListenerId } from "@/lib/listener-profiles";
import { getFamilyFavourites } from "@/lib/listener-favourites";

export default async function AccountPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { data: profiles, error: profilesError } = await supabase
    .from("listener_profiles")
    .select("id, name, age_band, avatar, interests")
    .order("created_at", { ascending: true });

  if (profilesError) {
    console.error("Unable to load listener profiles:", profilesError);
  }
  const activeListenerId = await getActiveListenerId();
  const familyFavourites = await getFamilyFavourites(
    profiles?.map((profile) => profile.id) ?? []
  );

  let customer: string | undefined;
  let membership = "Free listener";
  try {
    customer = await billingCustomer(user.id);
    if (customer && await hasPlus(user.id)) membership = "StoryTrail Plus";
  } catch {
    membership = "Status unavailable";
  }

  const displayName =
    user.user_metadata.full_name ??
    user.user_metadata.name ??
    user.email?.split("@")[0] ??
    "Listener";

  const joinedDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(user.created_at));

  return (
    <main className={styles.page}>
      <nav className={styles.navigation}>
        <Link className={styles.logo} href="/">
          StoryTrail
        </Link>

        <Link className={styles.homeLink} href="/stories">
          Back to stories
        </Link>
      </nav>

      <section className={styles.content}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Parent account</p>
          <h1>Welcome, {displayName}</h1>
          <p>
            Manage your family, listening library and membership from one
            place.
          </p>
        </div>

        <div className={styles.grid}>
          <article className={styles.profileCard}>
            <div className={styles.parentHeader}>
              <div className={styles.avatar} aria-hidden="true">
                {displayName.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className={styles.label}>Signed in as</p>
                <h2>{displayName}</h2>
                <p>{user.email}</p>
              </div>
            </div>

            <div className={styles.parentDetail}>
              <p className={styles.label}>Membership</p>
              <p className={styles.value}>{membership}</p>

              {customer && process.env.STORYTRAIL_BILLING_PORTAL === "true" ? (
                <form action={openBillingPortal}>
                  <button type="submit">Manage subscription</button>
                </form>
              ) : (
                <Link href="/membership">View plans</Link>
              )}
            </div>

            <div className={styles.parentDetail}>
              <p className={styles.label}>Member since</p>
              <p className={styles.value}>{joinedDate}</p>
            </div>

            <div className={styles.parentDetail}>
              <p className={styles.label}>Email status</p>
              <p className={user.email_confirmed_at ? styles.verified : styles.value}>
                {user.email_confirmed_at ? "Verified" : "Not verified"}
              </p>
            </div>
          </article>

          <article className={styles.placeholderCard}>
            <p className={styles.label}>Family profiles</p>
            <h2>
              {profiles?.length
                ? "Your listeners"
                : "Create your first listener profile"}
            </h2>

            {profiles?.length ? (
              <ListenerProfileList
                profiles={profiles}
                activeListenerId={activeListenerId}
                familyFavourites={familyFavourites}
              />
            ) : (
              <p>
                Profiles keep favourites, recommendations and listening
                progress separate for each child.
              </p>
            )}

            <ProfileForm />
          </article>
        </div>

        <form action={signOut}>
          <button className={styles.signOutButton} type="submit">
            Sign out
          </button>
        </form>
      </section>
    </main>
  );
}