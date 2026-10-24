import { readFile } from "node:fs/promises";
import { decryptBuffer, verifySignedPath } from "@/lib/crypto";
import { audit, dataDir } from "@/lib/db";

export const dynamic = "force-dynamic";

const TYPES: Record<string, string> = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

/** Admin-only CV download via short-lived HMAC-signed URL. Generic 404 on any failure. */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const url = new URL(request.url);
  const notFound = new Response("Not found", { status: 404 });
  if (!/^[0-9a-f-]{36}\.(pdf|docx)$/.test(id)) return notFound;
  if (
    !verifySignedPath(
      `/api/admin/file/${id}`,
      url.searchParams.get("exp"),
      url.searchParams.get("sig"),
    )
  )
    return notFound;
  try {
    const body = decryptBuffer(await readFile(dataDir("uploads", `${id}.enc`), "utf8"));
    audit("admin.file_download", id);
    return new Response(new Uint8Array(body), {
      headers: {
        "Content-Type": TYPES[id.split(".").pop() as string] ?? "application/octet-stream",
        "Content-Disposition": `attachment; filename="application.${id.split(".").pop()}"`,
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return notFound;
  }
}
