import "server-only";
import { randomUUID } from "node:crypto";
import { writeFile } from "node:fs/promises";
import net from "node:net";
import { encrypt } from "./crypto";
import { dataDir } from "./db";
import { env } from "./env";
import { log } from "./log";

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const PDF = [0x25, 0x50, 0x44, 0x46, 0x2d]; // %PDF-
const ZIP = [0x50, 0x4b, 0x03, 0x04]; // DOCX is a ZIP container

const starts = (buf: Buffer, sig: number[]) => sig.every((b, i) => buf[i] === b);

/** Checks declared type, extension and magic bytes agree. Returns the canonical extension or null. */
export function sniffDocument(
  buf: Buffer,
  declaredType: string,
  name: string,
): "pdf" | "docx" | null {
  const ext = name.toLowerCase().split(".").pop();
  if (ext === "pdf" && declaredType === "application/pdf" && starts(buf, PDF)) return "pdf";
  if (
    ext === "docx" &&
    declaredType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" &&
    starts(buf, ZIP) &&
    buf.includes("word/")
  )
    return "docx";
  return null;
}

/** ClamAV INSTREAM scan. Returns "clean" | "infected" | "skipped" (no scanner configured or unreachable). */
export async function scan(buf: Buffer): Promise<"clean" | "infected" | "skipped"> {
  const addr = env().CLAMAV_ADDRESS;
  if (!addr) return "skipped";
  const [host, port] = addr.split(":");
  return new Promise((resolve) => {
    const sock = net.connect(Number(port ?? 3310), host ?? "127.0.0.1");
    let reply = "";
    sock.setTimeout(10_000, () => {
      sock.destroy();
      resolve("skipped");
    });
    sock.on("error", () => resolve("skipped"));
    sock.on("data", (d) => (reply += d.toString()));
    sock.on("end", () =>
      resolve(reply.includes("OK") && !reply.includes("FOUND") ? "clean" : "infected"),
    );
    sock.on("connect", () => {
      sock.write("zINSTREAM\0");
      const len = Buffer.alloc(4);
      len.writeUInt32BE(buf.length);
      sock.write(len);
      sock.write(buf);
      sock.write(Buffer.alloc(4));
    });
  });
}

/** Stores the file encrypted, under a random name, outside public/. Returns the opaque file id. */
export async function storeEncrypted(buf: Buffer, ext: string): Promise<string> {
  const id = `${randomUUID()}.${ext}`;
  await writeFile(dataDir("uploads", `${id}.enc`), encrypt(buf), { mode: 0o600 });
  log("info", "upload.stored", { bytes: buf.length, ext });
  return id;
}
