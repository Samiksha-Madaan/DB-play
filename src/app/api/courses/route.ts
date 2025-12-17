import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { z } from "zod";

const CreateCourse = z.object({
  code: z.string().min(2),
  title: z.string().min(2),
  credits: z.number().int().min(1).max(10).optional(),
});

export async function GET() {
  const data = await prisma.course.findMany({
    orderBy: { id: "asc" },
    include: { enrollments: { include: { student: true } } },
  });
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parse = CreateCourse.safeParse(json);
  if (!parse.success)
    return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });

  const c = await prisma.course.create({ data: parse.data });
  return NextResponse.json(c, { status: 201 });
}
