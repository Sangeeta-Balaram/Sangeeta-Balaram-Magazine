const SHEET_URL = "https://script.google.com/macros/s/AKfycbyfQQ8PWAWJO7S4p8emMIw3npdNFHiWIpPXRiiBhCO0eM-CSNEQXwlLrB3Wy4dmgZxI/exec";

export async function GET() {
  try {
    const res = await fetch(`${SHEET_URL}?action=get&t=${Date.now()}`);
    const data = await res.json();
    return Response.json(data, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch {
    return Response.json({ approved: [] });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    await fetch(SHEET_URL, {
      method: "POST",
      body: JSON.stringify(body),
    });
    return Response.json({ status: "ok" });
  } catch {
    return Response.json({ status: "error" }, { status: 500 });
  }
}
