// Só no modo demonstração (sem core-api): devolve um ficheiro de texto no lugar do
// documento real, para o botão "Descarregar" funcionar de ponta a ponta.
import { getDocuments, getSession, USING_MOCK } from "@/lib/api";
import { date, documentKind } from "@/lib/format";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!USING_MOCK) return new Response("Not found", { status: 404 });
  if (!(await getSession())) return new Response("Sessão terminada", { status: 401 });
  const { id } = await params;
  const doc = (await getDocuments()).find((d) => d.id === id);
  if (!doc) return new Response("Documento não encontrado", { status: 404 });

  const body = [
    `TerraSystem — ${doc.title}`,
    "",
    `Tipo: ${documentKind[doc.kind]}`,
    `Data: ${date(doc.date)}`,
    `Formato original: ${doc.format}`,
    "",
    "Documento de exemplo. Quando a área de cliente estiver ligada ao sistema da TerraSystem,",
    "este botão descarrega o ficheiro original.",
    "",
  ].join("\n");
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${doc.id}.txt"`,
      "Cache-Control": "private, no-store",
    },
  });
}
