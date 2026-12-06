// Public data access. Reads Supabase when configured, otherwise the starter content.
import { hasSupabase } from "./supabase/env";
import { createPublicClient } from "./supabase/server";
import * as seed from "./seed-data";
import { modeFrom } from "./mode";
import { cache } from "react";
import type { Pics } from "./images";
import type { Album, Background, Banner, Doc, EventItem, Notice, Popup, Settings, Video } from "./types";

type Order = { column: string; ascending: boolean }[];

async function list<T>(table: string, fallback: T[], order: Order, limit?: number): Promise<T[]> {
  if (!hasSupabase) return limit ? fallback.slice(0, limit) : fallback;
  try {
    let q = createPublicClient().from(table).select("*").eq("published", true);
    for (const o of order) q = q.order(o.column, { ascending: o.ascending });
    if (limit) q = q.limit(limit);
    const { data, error } = await q;
    if (error) throw error;
    return (data ?? []) as T[];
  } catch (e) {
    console.error(`[data] ${table}:`, e);
    return [];
  }
}

const byDate: Order = [{ column: "date", ascending: false }];
const bySort: Order = [{ column: "sort", ascending: true }, { column: "created_at", ascending: false }];

export const getNotices = (limit?: number) => list<Notice>("notices", seed.seedNotices, byDate, limit);
export const getEvents = (limit?: number) => list<EventItem>("events", seed.seedEvents, byDate, limit);
export const getVideos = () => list<Video>("videos", seed.seedVideos, byDate);
export const getResources = () => list<Doc>("resources", seed.seedResources, bySort);
export const getAlbums = (limit?: number) => list<Album>("albums", seed.seedAlbums, byDate, limit);
export const getBanners = () => list<Banner>("banners", seed.seedBanners, bySort);
export const getPopups = () => list<Popup>("popups", seed.seedPopups, bySort);
export const getDisclosures = () => list<Doc>("disclosures", seed.seedDisclosures, bySort);


/** Section backgrounds, keyed by slot. Admin rows override the starter defaults. */
export async function getBackgrounds(): Promise<Record<string, Background>> {
  const rows = hasSupabase ? await list<Background>("backgrounds", [], [{ column: "slot", ascending: true }]) : [];
  const map: Record<string, Background> = {};
  for (const b of [...seed.seedBackgrounds, ...rows]) map[b.slot] = b;
  return map;
}
export async function getEvent(slug: string) {
  return (await getEvents()).find((e) => e.slug === slug) ?? null;
}

export async function getAlbum(slug: string) {
  return (await getAlbums()).find((a) => a.slug === slug) ?? null;
}

export async function getSettings(): Promise<Settings> {
  if (!hasSupabase) return seed.seedSettings;
  try {
    const { data } = await createPublicClient().from("settings").select("*").eq("id", 1).maybeSingle();
    const set = Object.fromEntries(Object.entries(data ?? {}).filter(([, v]) => v !== null && v !== ""));
    return { ...seed.seedSettings, ...set } as Settings;
  } catch {
    return seed.seedSettings;
  }
}

/** Admin replacements for page pictures (key → url); empty when none or before the table exists. */
export const getPics = cache(async (): Promise<Pics> => {
  if (!hasSupabase) return {};
  try {
    const { data, error } = await createPublicClient().from("site_images").select("key,url").eq("published", true);
    if (error) throw error;
    return Object.fromEntries((data ?? []).filter((r) => r.url).map((r) => [r.key, r.url]));
  } catch {
    return {};
  }
});

/** Website mode (admissions open for a year, or school in session), from settings. */
export async function getMode() {
  return modeFrom(await getSettings());
}

export { fmtDate, youtubeId } from "./format";
