
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );

          supabaseResponse = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const pathname = request.nextUrl.pathname;
  const isAuthRoute =
    pathname === "/login" || pathname === "/sign-up";

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirect logged-in users away from login/signup.
  if (isAuthRoute && user) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Find or create a note when a logged-in user opens the homepage.
  if (pathname === "/" && !request.nextUrl.searchParams.get("noteId") && user) {
    const baseUrl = request.nextUrl.origin;

    try {
      const newestResponse = await fetch(
        `${baseUrl}/api/fetch-newest-note?userId=${user.id}`,
        { cache: "no-store" },
      );

      if (!newestResponse.ok) {
        console.error("Failed to fetch newest note:", newestResponse.status);
        return supabaseResponse;
      }

      const { newestNoteId } = await newestResponse.json();

      if (newestNoteId) {
        const url = request.nextUrl.clone();
        url.searchParams.set("noteId", newestNoteId);
        return NextResponse.redirect(url);
      }

      const createResponse = await fetch(
        `${baseUrl}/api/create-new-note?userId=${user.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          cache: "no-store",
        },
      );

      if (!createResponse.ok) {
        console.error("Failed to create note:", createResponse.status);
        return supabaseResponse;
      }

      const { noteId } = await createResponse.json();

      if (noteId) {
        const url = request.nextUrl.clone();
        url.searchParams.set("noteId", noteId);
        return NextResponse.redirect(url);
      }
    } catch (error) {
      console.error("Middleware note error:", error);
    }
  }

  return supabaseResponse;
}
