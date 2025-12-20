import type { ProjectMeta } from "./model";

const metaModules = import.meta.glob("../../content/projects/**/meta.ts", {
  eager: true,
}) as Record<string, any>;

const mdxModules = import.meta.glob("../../content/projects/**/case-study.mdx");

function slugFromPath(path: string) {
  const parts = path.split("/");
  const i = parts.indexOf("projects");
  return i >= 0 ? parts[i + 1] : "";
}

export function getAllProjects(): ProjectMeta[] {
  const list = Object.entries(metaModules).map(([path, mod]) => {
    const slug = slugFromPath(path);
    return (mod.projectMeta ?? mod.default ?? { slug }) as ProjectMeta;
  });
  return list;
}

export async function getProjectDetail(slug: string): Promise<{ meta: ProjectMeta; Content: React.ComponentType }> {
  const metaKey = Object.keys(metaModules).find((p) => p.includes(`/projects/${slug}/meta.ts`));
  if (!metaKey) throw new Error("meta not found: " + slug);
  const meta = (metaModules[metaKey].projectMeta ?? metaModules[metaKey].default) as ProjectMeta;

  const mdxKey = Object.keys(mdxModules).find((p) => p.includes(`/projects/${slug}/case-study.mdx`));
  if (!mdxKey) throw new Error("mdx not found: " + slug);

  const mod: any = await (mdxModules as any)[mdxKey]();
  return { meta, Content: mod.default };
}
