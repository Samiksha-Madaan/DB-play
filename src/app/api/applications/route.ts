import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET all applications with search support
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q");

    const apps = await prisma.application.findMany({
      where: q
        ? {
            OR: [
              { stage: { contains: q, mode: "insensitive" } },
              { student: { name: { contains: q, mode: "insensitive" } } },
              { student: { rollNo: { contains: q, mode: "insensitive" } } },
              { job: { title: { contains: q, mode: "insensitive" } } },
              { job: { company: { name: { contains: q, mode: "insensitive" } } } },
            ],
          }
        : undefined,
      orderBy: { id: "asc" },
      include: {
        student: true,
        job: { include: { company: true } },
      },
    });

    return NextResponse.json(apps);
  } catch (err) {
    console.error("GET /api/applications error:", err);
    return NextResponse.json(
      { error: "Failed to fetch applications" },
      { status: 500 }
    );
  }
}

// CREATE application
export async function POST(req: Request) {
  try {
    const data = await req.json();

    const app = await prisma.application.create({
      data: {
        studentId: data.studentId,
        jobId: data.jobId,
      },
    });

    return NextResponse.json(app);
  } catch (err) {
    console.error("POST /api/applications error:", err);
    return NextResponse.json(
      { error: "Failed to create application" },
      { status: 500 }
    );
  }
}