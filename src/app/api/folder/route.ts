import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ParsedFile {
  id: string;
  title: string;
  type: "pdf" | "image" | "word" | "powerpoint" | "folder";
  url: string;
  driveId: string;
}

function guessType(title: string): ParsedFile["type"] {
  const lower = title.toLowerCase();
  if (/\.(jpg|jpeg|png|gif|webp|bmp|heic)$/i.test(lower)) return "image";
  if (lower.endsWith(".pdf")) return "pdf";
  if (/\.(doc|docx)$/i.test(lower)) return "word";
  if (/\.(ppt|pptx)$/i.test(lower)) return "powerpoint";
  return "pdf";
}

function decodeHtml(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

export async function GET(req: NextRequest) {
  const folderId = req.nextUrl.searchParams.get("folderId");
  if (!folderId) {
    return NextResponse.json({ error: "folderId مطلوب" }, { status: 400 });
  }

  try {
    const url = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`;
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; KindergartenPortal/1.0)",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const html = await res.text();
    const files: ParsedFile[] = [];
    const seen = new Set<string>();

    // Extract entries from embeddedfolderview HTML: id="entry-<FILE_ID>" ... <div class="flip-entry-title">TITLE</div>
    const entryRegex = /id="entry-([a-zA-Z0-9_-]+)"[\s\S]*?<div class="flip-entry-title">([\s\S]*?)<\/div>/g;
    let match: RegExpExecArray | null;

    while ((match = entryRegex.exec(html)) !== null) {
      const id = match[1];
      const title = decodeHtml(match[2].replace(/<[^>]+>/g, "").trim());
      if (!id || seen.has(id)) continue;
      seen.add(id);
      files.push({
        id,
        driveId: id,
        title: title || "شاهد",
        type: guessType(title),
        url: `https://drive.google.com/file/d/${id}/preview`,
      });
    }

    return NextResponse.json({ files, count: files.length });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "خطأ غير متوقع";
    return NextResponse.json({ files: [], count: 0, error: message }, { status: 200 });
  }
}
