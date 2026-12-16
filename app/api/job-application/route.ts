import { NextResponse } from "next/server";
import { adminClient } from "@/lib/data";
import { rateLimit } from "@/lib/rate-limit";
import { CV_PATH } from "@/lib/private-files";

export async function POST(req: Request) {
  const limited = rateLimit(req, "job", 5, 10 * 60e3);
  if (limited) return limited;
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });

  const { fullname, address, phone, description, cvPath } = body as {
    fullname?: string;
    address?: string;
    phone?: string;
    description?: string;
    cvPath?: string;
  };

  if (!fullname || !phone) {
    return NextResponse.json({ error: "Zorunlu alanlar eksik." }, { status: 400 });
  }
  // Yalnız gizli kovaya bizim verdiğimiz yol kabul edilir; dışarıdan adres yazılamaz.
  if (cvPath && !CV_PATH.test(cvPath)) {
    return NextResponse.json({ error: "Geçersiz dosya." }, { status: 400 });
  }

  const { error } = await adminClient().from("job_applications").insert({
    fullname,
    address: address || null,
    phone,
    description: description || null,
    cv_url: cvPath || null,
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}
