import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

const cookieName = "storytrail-active-listener";

export async function getActiveListenerId() {
  const cookieStore = await cookies();

  return cookieStore.get(cookieName)?.value ?? null;
}

export async function writeActiveListenerId(id: string) {
  const cookieStore = await cookies();

  cookieStore.set(cookieName, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearActiveListener() {
  const cookieStore = await cookies();

  cookieStore.delete(cookieName);
}

export async function getActiveListenerProfile() {
  const profileId = await getActiveListenerId();

  if (!profileId) {
    return null;
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("listener_profiles")
    .select("*")
    .eq("id", profileId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return data;
}