import type { PodcastEpisode } from "@/types/podcast";

const RSS_FEED_URL = "https://anchor.fm/s/deed5538/podcast/rss";

function decodeXmlEntities(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function extractTagValue(block: string, tag: string): string {
  const cdataMatch = block.match(
    new RegExp(`<${tag}><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`, "i"),
  );
  if (cdataMatch) return decodeXmlEntities(cdataMatch[1].trim());

  const plainMatch = block.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return plainMatch ? decodeXmlEntities(plainMatch[1].trim()) : "";
}

function extractEnclosureUrl(block: string): string {
  const match = block.match(/<enclosure\s+[^>]*url="([^"]+)"/i);
  return match ? decodeXmlEntities(match[1]) : "";
}

function extractItunesImage(block: string): string {
  const match = block.match(/<itunes:image\s+href="([^"]+)"/i);
  return match ? decodeXmlEntities(match[1]) : "";
}

function formatDuration(raw: string): string {
  if (!raw) return "";

  const parts = raw.split(":").map(Number);
  if (parts.some(Number.isNaN)) return raw;

  if (parts.length === 3) {
    const [hours, minutes] = parts;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes} min`;
  }

  if (parts.length === 2) {
    const [minutes, seconds] = parts;
    if (minutes > 0) return `${minutes} min`;
    return `${seconds} sec`;
  }

  return raw;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function parseRssItems(xml: string): PodcastEpisode[] {
  const channelImageMatch = xml.match(/<itunes:image\s+href="([^"]+)"/i);
  const fallbackImage = channelImageMatch?.[1] ?? "";

  const items = xml.split("<item>").slice(1);

  return items
    .map((itemBlock) => {
      const block = itemBlock.split("</item>")[0] ?? itemBlock;
      const guid = extractTagValue(block, "guid") || extractTagValue(block, "link");
      const pubDate = extractTagValue(block, "pubDate");
      const audioUrl = extractEnclosureUrl(block);

      if (!guid || !audioUrl) return null;

      const title = extractTagValue(block, "title");
      const description = stripHtml(extractTagValue(block, "description"));
      const duration = formatDuration(extractTagValue(block, "itunes:duration"));
      const imageUrl = extractItunesImage(block) || fallbackImage;

      return {
        id: guid,
        title,
        description,
        audioUrl,
        duration,
        publishedAt: pubDate ? new Date(pubDate).toISOString() : "",
        imageUrl,
        link: extractTagValue(block, "link"),
      } satisfies PodcastEpisode;
    })
    .filter((episode): episode is PodcastEpisode => episode !== null);
}

export async function getPodcastEpisodes(): Promise<PodcastEpisode[]> {
  const response = await fetch(RSS_FEED_URL, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch podcast feed: ${response.status}`);
  }

  const xml = await response.text();
  return parseRssItems(xml);
}

export function formatEpisodeDate(isoDate: string): string {
  if (!isoDate) return "";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(isoDate));
}
