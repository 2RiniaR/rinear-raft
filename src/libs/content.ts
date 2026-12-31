import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";
import sharp from "sharp";
import { parse } from "yaml";

export const sections = ["letters", "materials"] as const;
type Section = (typeof sections)[number];

type Metadata = {
  title: string;
  description: string;
  createdAt: string;
  publishedAt: string;
  revisedAt: string;
  releasedAt?: string;
  important?: boolean;
  thumbnail?: string;
};

export async function getIds(section: Section) {
  const entries = await readdir(path.join("public", section), { withFileTypes: true });
  return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
}

async function readArticle(section: Section, id: string) {
  const url = `/${section}/${id}/`;
  const file = await readFile(path.join("public", url, "main.md"), "utf8");
  const [, header, markdown] = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(file)!;
  const { thumbnail, ...metadata }: Metadata = parse(header);
  const src = thumbnail ? path.posix.join(url, thumbnail) : "/general/thumbnail-default.webp";
  const { width, height } = await sharp(path.join("public", src)).metadata();
  const summary = { ...metadata, id, section, thumbnail: { src, width, height } };
  return { summary, markdown };
}

export type Summary = Awaited<ReturnType<typeof readArticle>>["summary"];

export async function getSummaries(section: Section) {
  const ids = await getIds(section);
  const articles = await Promise.all(ids.map((id) => readArticle(section, id)));
  return articles.map(({ summary }) => summary).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export async function getArticle(section: Section, id: string) {
  const { summary, markdown } = await readArticle(section, id);
  const body = await marked(markdown, {
    walkTokens(token) {
      if (token.type === "image" && token.href.startsWith("./")) {
        token.href = path.posix.join("/", section, id, token.href);
      }
    }
  });
  return { ...summary, body };
}
