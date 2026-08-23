import { NextResponse } from "next/server";
import { fieldsFromUnknown, validateBooking } from "@/lib/validate-booking";

const TIMEOUT_MS = 10_000;

function redirectTo(request: Request, query: string) {
  const url = new URL("/", request.url);
  url.search = query;
  url.hash = "booking";
  return NextResponse.redirect(url, 303);
}

export async function POST(request: Request) {
  const destination = process.env.BOOKING_DESTINATION_URL;
  const isJson = request.headers.get("content-type")?.includes("application/json");

  let raw: Record<string, unknown>;
  if (isJson) {
    raw = (await request.json()) as Record<string, unknown>;
  } else {
    const form = await request.formData();
    raw = Object.fromEntries(form.entries());
  }

  const fields = fieldsFromUnknown(raw);
  const errors = validateBooking(fields);

  if (Object.keys(errors).length > 0) {
    if (isJson) {
      return NextResponse.json({ errors }, { status: 400 });
    }
    return redirectTo(request, "booking=error");
  }

  if (!destination) {
    if (isJson) {
      return NextResponse.json(
        { error: "Booking destination is not configured." },
        { status: 503 },
      );
    }
    return redirectTo(request, "booking=error");
  }

  try {
    const response = await fetch(destination, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!response.ok) {
      throw new Error(`Destination responded ${response.status}`);
    }
  } catch {
    if (isJson) {
      return NextResponse.json(
        { error: "The request could not be delivered." },
        { status: 502 },
      );
    }
    return redirectTo(request, "booking=error");
  }

  if (isJson) {
    return NextResponse.json({ ok: true });
  }

  return redirectTo(request, "booking=sent");
}
