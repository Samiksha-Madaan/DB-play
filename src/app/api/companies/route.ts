import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const companies = await prisma.company.findMany({
      orderBy: { id: "asc" },
    });
    return NextResponse.json(companies);
  } catch (err) {
    console.error("GET /api/companies error:", err);
    return NextResponse.json(
      { error: "Failed to fetch companies" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const created = await prisma.company.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        tier: body.tier,
        domain: body.domain,
      },
    });

    return NextResponse.json(created);
  } catch (err) {
    console.error("POST /api/companies error:", err);
    return NextResponse.json(
      { error: "Failed to create company" },
      { status: 500 }
    );
  }
}