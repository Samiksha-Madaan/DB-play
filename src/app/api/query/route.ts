import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const { sql } = await req.json();

    if (!sql || typeof sql !== "string") {
      return NextResponse.json({ error: "SQL missing" }, { status: 400 });
    }

    // SELECT queries
    if (sql.trim().toLowerCase().startsWith("select")) {
      const result = await prisma.$queryRawUnsafe<any[]>(sql);

      // 🔧 BigInt → Number conversion (JSON-safe)
      const safeResult = result.map(row =>
        Object.fromEntries(
          Object.entries(row).map(([key, value]) => [
            key,
            typeof value === "bigint" ? Number(value) : value
          ])
        )
      );

      return NextResponse.json({ result: safeResult });
    }

    // Non-SELECT queries (INSERT / UPDATE / DELETE)
    const result = await prisma.$executeRawUnsafe(sql);
    return NextResponse.json({ result });

  } catch (err: any) {
    return NextResponse.json(
      { error: err.message ?? "Unknown error" },
      { status: 500 }
    );
  }
}
