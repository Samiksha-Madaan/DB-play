import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const students = await prisma.student.findMany({
      orderBy: { id: "asc" },
    });
    return NextResponse.json(students);
  } catch (err) {
    console.error("GET /api/students error:", err);
    return NextResponse.json(
      { error: "Failed to fetch students" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const student = await prisma.student.create({
      data: {
        name: data.name,
        rollNo: data.rollNo,
        email: data.email,
        branch: data.branch,
        cgpa: data.cgpa,
        skills: data.skills,
      },
    });

    return NextResponse.json(student);
  } catch (err) {
    console.error("POST /api/students error:", err);
    return NextResponse.json(
      { error: "Failed to create student" },
      { status: 500 }
    );
  }
}