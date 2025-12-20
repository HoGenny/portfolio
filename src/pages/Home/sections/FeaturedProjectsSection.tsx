import { Link } from "react-router-dom";
import { getAllProjects } from "../../../features/projects/content";

export default function FeaturedProjectsSection() {
  const projects = getAllProjects().slice(0, 3);

  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-lg font-semibold">Featured Projects</h2>
        <Link to="/projects" className="text-sm text-slate-600 hover:text-slate-900">
          모두 보기 →
        </Link>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {projects.map((p) => (
          <Link
            key={p.slug}
            to={`/projects/${p.slug}`}
            className="rounded-2xl border border-slate-200 p-5 hover:bg-slate-50 transition"
          >
            <div className="font-medium">{p.title}</div>
            <p className="mt-2 text-sm text-slate-600 leading-6">{p.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
