import type { ComponentType } from "react";
import type { ProjectMeta } from "./model";

type MetaModule = { default?: ProjectMeta; projectMeta?: ProjectMeta };
type MdxModule = { default: ComponentType };

const metaModules = import.meta.glob<MetaModule>("../../content/projects/**/meta.ts", { eager: true });
const mdxModules = import.meta.glob<MdxModule>("../../content/projects/**/case-study.mdx");

function slugFromPath(path: string) {
  const parts = path.split("/");
  const i = parts.indexOf("projects");
  return i >= 0 ? parts[i + 1] : "";
}

function metaOf(path: string): ProjectMeta | undefined {
  const mod = metaModules[path];
  return mod?.projectMeta ?? mod?.default;
}

export function getAllProjects(): ProjectMeta[] {
  return Object.keys(metaModules)
    .map((path) => metaOf(path) ?? ({ slug: slugFromPath(path) } as ProjectMeta))
    .filter((p) => !p.hidden)
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER));
}

export async function getProjectDetail(slug: string): Promise<{ meta: ProjectMeta; Content: ComponentType }> {
  const metaKey = Object.keys(metaModules).find((p) => p.includes(`/projects/${slug}/meta.ts`));
  const meta = metaKey ? metaOf(metaKey) : undefined;
  if (!meta) throw new Error("meta not found: " + slug);

  const mdxKey = Object.keys(mdxModules).find((p) => p.includes(`/projects/${slug}/case-study.mdx`));
  if (!mdxKey) throw new Error("mdx not found: " + slug);

  const mod = await mdxModules[mdxKey]();
  return { meta, Content: mod.default };
}
