import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { cookies } from "next/headers";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("next-auth.session-token")?.value;

  if (sessionToken) {
    // Delete session from database
    await prisma.session.deleteMany({
      where: { sessionToken },
    });
  }

  // Clear the cookie
  const response = NextResponse.json({ success: true });
  response.cookies.delete("next-auth.session-token");
  
  return response;
}