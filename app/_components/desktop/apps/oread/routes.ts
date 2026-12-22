import { getApp } from "../../os/apps";

export const FEED_URL = getApp("oread").route;

export const getPostUrl = (slug: string) => `${FEED_URL}/${slug}`;
