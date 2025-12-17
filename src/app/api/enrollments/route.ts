
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { z } from "zod";

const EnrollSchema = z.object({
  studentId: z.number().int().positive(),
  courseId: z.number().int().positive(),
});

export async function GET() {
  const data = await prisma.enrollment.findMany({
    orderBy: { id: "asc" },
    include: { student: true, course: true },
  });
  return NextResponse.json(data);
}

// Transaction ensures both checks and create happen atomically
export async function POST(req: NextRequest) {
  const json = await req.json();
  const parse = EnrollSchema.safeParse(json);
  if (!parse.success)
    return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });

  try {
    const result = await prisma.$transaction(async (tx) => {
      const s = await tx.student.findUnique({ where: { id: parse.data.studentId } });
      const c = await tx.course.findUnique({ where: { id: parse.data.courseId } });

      if (!s || !c) throw new Error("Student or Course not found");

      const enrollment = await tx.enrollment.create({ data: parse.data });
      return enrollment;
    });

    return NextResponse.json(result, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
