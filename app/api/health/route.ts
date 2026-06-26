export async function GET() {
  return Response.json({
    ok: true,
    app: "LocalLoop",
    message: "Backend-ready API route is available."
  });
}
