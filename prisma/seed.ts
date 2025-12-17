import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // =============================
  // COMPANIES
  // =============================
  const tcs = await prisma.company.create({
    data: {
      name: "TCS",
      email: "tcs@corp.com",
      tier: "Tier-1",
      domain: "Software",
      phone: "9999999999",
    },
  });

  const infy = await prisma.company.create({
    data: {
      name: "Infosys",
      email: "info@corp.com",
      tier: "Tier-1",
      domain: "Software",
      phone: "8888888888",
    },
  });

  const lt = await prisma.company.create({
    data: {
      name: "L&T",
      email: "lt@corp.com",
      tier: "Tier-2",
      domain: "Core",
      phone: "7777777777",
    },
  });

  // =============================
  // JOBS
  // =============================
  const j1 = await prisma.job.create({
    data: {
      companyId: tcs.id,
      title: "SDE 1",
      ctcLpa: 8.0,
      location: "Bengaluru",
      minCgpa: 7.0,
      branches: "CSE,ECE",
      skills: "Java,SQL,DSA",
    },
  });

  const j2 = await prisma.job.create({
    data: {
      companyId: infy.id,
      title: "Systems Engineer",
      ctcLpa: 5.5,
      location: "Pune",
      minCgpa: 6.5,
      branches: "CSE,IT,ECE",
      skills: "Python,SQL",
    },
  });

  const j3 = await prisma.job.create({
    data: {
      companyId: lt.id,
      title: "GET (Mechanical)",
      ctcLpa: 6.0,
      location: "Mumbai",
      minCgpa: 6.0,
      branches: "ME",
      skills: "AutoCAD",
    },
  });

  // =============================
  // STUDENTS
  // =============================
  const s1 = await prisma.student.create({
    data: {
      name: "Aditi",
      rollNo: "CSE-001",
      email: "aditi@uni.edu",
      branch: "CSE",
      cgpa: 8.2,
      skills: "Java,SQL,React",
    },
  });

  const s2 = await prisma.student.create({
    data: {
      name: "Rohit",
      rollNo: "ECE-002",
      email: "rohit@uni.edu",
      branch: "ECE",
      cgpa: 7.1,
      skills: "C,Embedded",
    },
  });

  const s3 = await prisma.student.create({
    data: {
      name: "Meera",
      rollNo: "ME-003",
      email: "meera@uni.edu",
      branch: "ME",
      cgpa: 7.8,
      skills: "AutoCAD",
    },
  });

  // =============================
  // APPLICATIONS
  // =============================
  await prisma.application.create({
    data: {
      studentId: s1.id,
      jobId: j1.id,
      stage: "INTERVIEW",
    },
  });

  await prisma.application.create({
    data: {
      studentId: s2.id,
      jobId: j1.id,
      stage: "SHORTLISTED",
    },
  });

  await prisma.application.create({
    data: {
      studentId: s1.id,
      jobId: j2.id,
      stage: "OFFER",
    },
  });

  await prisma.application.create({
    data: {
      studentId: s3.id,
      jobId: j3.id,
      stage: "APPLIED",
    },
  });

  console.log("✅ Database seeding completed successfully!");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error("❌ Seeding failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
