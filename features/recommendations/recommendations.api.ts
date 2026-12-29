import "server-only";
import type {
  LinkedInRecommendationElement,
  LinkedInRecommendationSnapshot,
  LinkedInRecommendationsResponse,
  Recommendation,
} from "./recommendations.types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isRecommendationSnapshot(value: unknown): value is LinkedInRecommendationSnapshot {
  return isRecord(value)
    && typeof value.Status === "string"
    && typeof value["Creation Date"] === "string"
    && typeof value.Company === "string"
    && typeof value["First Name"] === "string"
    && typeof value.Text === "string"
    && typeof value["Job Title"] === "string"
    && typeof value["Last Name"] === "string";
}

function isRecommendationElement(value: unknown): value is LinkedInRecommendationElement {
  return isRecord(value)
    && value.snapshotDomain === "RECOMMENDATIONS"
    && Array.isArray(value.snapshotData)
    && value.snapshotData.every(isRecommendationSnapshot);
}

function isLinkedInRecommendationsResponse(value: unknown): value is LinkedInRecommendationsResponse {
  if (!isRecord(value) || !isRecord(value.paging) || !Array.isArray(value.elements)) {
    return false;
  }

  return typeof value.paging.start === "number"
    && typeof value.paging.count === "number"
    && Array.isArray(value.paging.links)
    && typeof value.paging.total === "number"
    && value.elements.every(isRecommendationElement);
}

async function getRecommendation(): Promise<LinkedInRecommendationsResponse | null> {
  const accessToken = process.env.LINKEDIN_ACCESS_TOKEN;

  if (!accessToken) {
    console.error("Missing LINKEDIN_ACCESS_TOKEN in environment variables");
    return null;
  }

  const response = await fetch(
    "https://api.linkedin.com/rest/memberSnapshotData?q=criteria&domain=RECOMMENDATIONS",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Linkedin-Version": "202312",
      },
    }
  );

  if (!response.ok) {
    throw new Error(`LinkedIn API error: ${response.status}`);
  }

  const payload: unknown = await response.json();

  if (!isLinkedInRecommendationsResponse(payload)) {
    throw new Error("Invalid LinkedIn recommendations response");
  }

  return payload;
}

function parseCreationDate(value: string): { date: string; dateLabel: string } | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{2}),/.exec(value);
  if (!match) return null;

  const month = Number(match[1]);
  const day = Number(match[2]);
  const year = 2000 + Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() !== month - 1 || parsed.getUTCDate() !== day) {
    return null;
  }

  return {
    date: parsed.toISOString().slice(0, 10),
    dateLabel: new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" }).format(parsed),
  };
}

function toRecommendation(snapshot: LinkedInRecommendationSnapshot): Recommendation | null {
  if (snapshot.Status !== "VISIBLE") return null;

  const creationDate = parseCreationDate(snapshot["Creation Date"]);
  if (!creationDate) return null;

  const name = `${snapshot["First Name"].trim()} ${snapshot["Last Name"].trim()}`.trim();
  const text = snapshot.Text.trim().replace(/\s{2,}/g, "\n\n");
  const oneLineText = text.replace(/\s+/g, " ");
  const firstSentence = oneLineText.match(/^.*?[.!?](?=\s|$)/)?.[0];
  const excerpt = firstSentence && firstSentence.length <= 180
    ? firstSentence
    : oneLineText.length <= 180
      ? oneLineText
      : `${oneLineText.slice(0, 177).trimEnd().replace(/\s+\S*$/, "")}…`;
  const slug = `${name}-${snapshot.Company}-${creationDate.date}`
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    id: slug,
    name,
    role: snapshot["Job Title"].trim(),
    company: snapshot.Company.trim(),
    ...creationDate,
    excerpt,
    text,
  };
}

export async function getRecommendations(): Promise<Recommendation[]> {
  try {
    const response = await getRecommendation();
    if (!response) return [];

    return response.elements.flatMap((element) => element.snapshotData)
      .map(toRecommendation)
      .filter((recommendation): recommendation is Recommendation => recommendation !== null);
  } catch (error) {
    console.error("Could not load LinkedIn recommendations:", error instanceof Error ? error.message : "Unknown error");
    return [];
  }
}
