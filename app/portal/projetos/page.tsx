import Link from "next/link";
import { MilestoneBar, ProjectPill } from "@/components/portal";
import { getProjects } from "@/lib/api";
import { date } from "@/lib/format";

export const metadata = { title: "Projetos" };

export default async function Projetos() {
  const projects = await getProjects();
  return (
    <div>
      <h1 className="font-display text-4xl font-semibold">Projetos</h1>
      {projects.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-line p-10 text-center text-ink-soft">
          Ainda não há projetos nesta conta. Quando uma proposta for adjudicada, aparece aqui.
        </p>
      ) : (
        <ul className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
          {projects.map((p) => (
            <li key={p.id}>
              <Link href={`/portal/projetos/${p.id}`} className="grid gap-4 p-6 hover:bg-paper/60 md:grid-cols-[1fr_14rem_9rem] md:items-center">
                <div className="min-w-0">
                  <p className="text-sm text-ink-mute">{p.code}</p>
                  <p className="font-display text-xl font-semibold">{p.name}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{p.summary}</p>
                </div>
                <MilestoneBar milestones={p.milestones} />
                <div className="flex flex-col items-start gap-1.5 md:items-end">
                  <ProjectPill status={p.status} />
                  <span className="text-sm text-ink-mute">
                    {p.deliveredAt ? `Entregue a ${date(p.deliveredAt)}` : p.dueAt ? `Prazo ${date(p.dueAt)}` : `Desde ${date(p.startedAt)}`}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
