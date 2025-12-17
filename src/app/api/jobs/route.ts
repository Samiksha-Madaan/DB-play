import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const jobs = await prisma.job.findMany({
      orderBy: { id: "asc" },
      include: { 
        company: true
      },
    });

    return NextResponse.json(jobs);
  } catch (err: any) {
    console.error("JOB GET ERROR:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const job = await prisma.job.create({
      data: {
        companyId: Number(data.companyId),
        title: data.title,
        ctcLpa: Number(data.ctcLpa),
        location: data.location,
        minCgpa: data.minCgpa ? Number(data.minCgpa) : null,
        branches: data.branches,
        skills: data.skills,
      },
    });

    return NextResponse.json(job);
  } catch (err: any) {
    console.error("JOB CREATE ERROR:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}