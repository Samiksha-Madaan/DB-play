"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Building2, Users, Briefcase, FileText, Database, LayoutDashboard, Plus, TrendingUp,
  Award, Mail, Phone, MapPin, GraduationCap, Code, DollarSign, Filter, CheckCircle2,
  XCircle, Clock, UserCheck, Loader2,
} from "lucide-react";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

type Company = { id: number; name: string; email: string; phone?: string | null; tier?: string | null; domain?: string | null; createdAt: string; updatedAt: string };
type Student = { id: number; name: string; rollNo: string; email?: string | null; branch?: string | null; cgpa?: number | null; skills?: string | null };
type Job = { id: number; companyId: number; title: string; ctcLpa: number; location?: string | null; minCgpa?: number | null; branches?: string | null; skills?: string | null; company?: Company };
type Application = { id: number; studentId: number; jobId: number; stage: "APPLIED" | "SHORTLISTED" | "INTERVIEW" | "OFFER" | "REJECTED"; student?: Student; job?: Job & { company?: Company } };

const getTierColor = (tier: string | null | undefined) => {
  if (!tier) return "bg-gray-100 text-gray-700";
  const t = tier.toLowerCase();
  if (t.includes("1")) return "bg-purple-100 text-purple-700";
  if (t.includes("2")) return "bg-blue-100 text-blue-700";
  if (t.includes("3")) return "bg-green-100 text-green-700";
  return "bg-gray-100 text-gray-700";
};

const getStageColor = (stage: string) => {
  const colors: Record<string, string> = {
    APPLIED: "bg-blue-100 text-blue-700",
    SHORTLISTED: "bg-yellow-100 text-yellow-700",
    INTERVIEW: "bg-purple-100 text-purple-700",
    OFFER: "bg-green-100 text-green-700",
    REJECTED: "bg-red-100 text-red-700",
  };
  return colors[stage] || "bg-gray-100 text-gray-700";
};

const getStageIcon = (stage: string) => {
  const icons: Record<string, React.ComponentType<{ className?: string }>> = {
    APPLIED: Clock,
    SHORTLISTED: Filter,
    INTERVIEW: Users,
    OFFER: CheckCircle2,
    REJECTED: XCircle,
  };
  const Icon = icons[stage] || Clock;
  return <Icon className="w-3 h-3" />;
};

function GradientHeader() {
  return (
    <div className="mb-8 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white p-8 rounded-2xl shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-5"></div>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <GraduationCap className="w-10 h-10" />
          <h1 className="text-4xl font-bold">Campus Placement Hub</h1>
        </div>
        <p className="text-blue-100 text-lg">Track Companies • Manage Jobs • Monitor Applications • Student Success</p>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-24 bg-gray-200 rounded-xl"></div>
      <div className="h-24 bg-gray-200 rounded-xl"></div>
      <div className="h-24 bg-gray-200 rounded-xl"></div>
    </div>
  );
}

function EmptyState({ icon: Icon, title, description }: { icon: React.ComponentType<{ className?: string }>; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-700 mb-2">{title}</h3>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
}

export default function Page() {
  const [tab, setTab] = useState("dashboard");
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        <GradientHeader />
        <Tabs value={tab} onValueChange={setTab} className="space-y-6">
          <TabsList className="grid grid-cols-6 w-full h-auto p-1 bg-white shadow-lg rounded-xl">
            <TabsTrigger value="dashboard" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
              <LayoutDashboard className="w-4 h-4" /><span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="companies" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
              <Building2 className="w-4 h-4" /><span className="hidden sm:inline">Companies</span>
            </TabsTrigger>
            <TabsTrigger value="students" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
              <Users className="w-4 h-4" /><span className="hidden sm:inline">Students</span>
            </TabsTrigger>
            <TabsTrigger value="jobs" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
              <Briefcase className="w-4 h-4" /><span className="hidden sm:inline">Jobs</span>
            </TabsTrigger>
            <TabsTrigger value="applications" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
              <FileText className="w-4 h-4" /><span className="hidden sm:inline">Applications</span>
            </TabsTrigger>
            <TabsTrigger value="query" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
              <Database className="w-4 h-4" /><span className="hidden sm:inline">SQL Lab</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="dashboard"><DashboardTab /></TabsContent>
          <TabsContent value="companies"><CompaniesTab /></TabsContent>
          <TabsContent value="students"><StudentsTab /></TabsContent>
          <TabsContent value="jobs"><JobsTab /></TabsContent>
          <TabsContent value="applications"><ApplicationsTab /></TabsContent>
          <TabsContent value="query"><QueryTab /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function DashboardTab() {
  const [stats, setStats] = useState<{ companies: number; jobs: number; students: number; offers: number } | null>(null);
  
  useEffect(() => {
    (async () => {
      try {
        const [companies, jobs, students, applications] = await Promise.all([
          fetch("/api/companies").then((r) => r.json()),
          fetch("/api/jobs").then((r) => r.json()),
          fetch("/api/students").then((r) => r.json()),
          fetch("/api/applications").then((r) => r.json()),
        ]);
        const offers = Array.isArray(applications) ? applications.filter((a: Application) => a.stage === "OFFER").length : 0;
        setStats({
          companies: Array.isArray(companies) ? companies.length : 0,
          jobs: Array.isArray(jobs) ? jobs.length : 0,
          students: Array.isArray(students) ? students.length : 0,
          offers,
        });
      } catch {
        setStats({ companies: 0, jobs: 0, students: 0, offers: 0 });
      }
    })();
  }, []);

  if (!stats) return <LoadingSkeleton />;

  const cards = [
    { label: "Companies", value: stats.companies, icon: Building2, color: "from-blue-500 to-blue-600", bgColor: "bg-blue-50" },
    { label: "Active Jobs", value: stats.jobs, icon: Briefcase, color: "from-purple-500 to-purple-600", bgColor: "bg-purple-50" },
    { label: "Students", value: stats.students, icon: Users, color: "from-pink-500 to-pink-600", bgColor: "bg-pink-50" },
    { label: "Offers", value: stats.offers, icon: Award, color: "from-green-500 to-green-600", bgColor: "bg-green-50" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.label} className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
              <div className={`${card.bgColor} p-6`}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm font-medium text-gray-600 mb-1">{card.label}</p>
                <p className="text-4xl font-bold text-gray-800">{card.value}</p>
              </div>
            </Card>
          );
        })}
      </div>
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardTitle className="flex items-center gap-2"><TrendingUp className="w-5 h-5" />System Overview</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />Quick Stats
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• {stats.companies} companies registered</p>
                <p>• {stats.jobs} job openings available</p>
                <p>• {stats.students} students in the system</p>
                <p>• {stats.offers} successful placements</p>
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                <Award className="w-4 h-4 text-yellow-500" />Success Rate
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Placement Rate</span>
                  <span className="font-semibold text-green-600">
                    {stats.students > 0 ? Math.round((stats.offers / stats.students) * 100) : 0}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${stats.students > 0 ? (stats.offers / stats.students) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function CompaniesTab() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", phone: "", tier: "", domain: "" });

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const r = await fetch("/api/companies");
      const d = await r.json();
      setCompanies(Array.isArray(d) ? d : []);
      setLoading(false);
    } catch {
      setCompanies([]);
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function create() {
    if (!form.name || !form.email) return alert("Name and email required");
    try {
      const res = await fetch("/api/companies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone || null,
          tier: form.tier || null,
          domain: form.domain || null,
        }),
      });
      if (!res.ok) throw new Error();
      setForm({ name: "", email: "", phone: "", tier: "", domain: "" });
      load();
    } catch {
      alert("Failed to add company");
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardTitle className="flex items-center gap-2"><Plus className="w-5 h-5" />Add New Company</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Input placeholder="Company Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-2" />
            <Input placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-2" />
            <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border-2" />
            <Input placeholder="Tier" value={form.tier} onChange={(e) => setForm({ ...form, tier: e.target.value })} className="border-2" />
            <Input placeholder="Domain" value={form.domain} onChange={(e) => setForm({ ...form, domain: e.target.value })} className="border-2" />
          </div>
          <Button onClick={create} className="mt-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
            <Plus className="w-4 h-4 mr-2" />Add Company
          </Button>
        </CardContent>
      </Card>
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardTitle className="flex items-center gap-2"><Building2 className="w-5 h-5" />Companies ({companies.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6"><LoadingSkeleton /></div>
          ) : companies.length === 0 ? (
            <EmptyState icon={Building2} title="No companies yet" description="Add your first company to get started" />
          ) : (
            <ScrollArea className="h-[400px]">
              <div className="p-6 space-y-4">
                {companies.map((c) => (
                  <div key={c.id} className="border-2 border-gray-100 rounded-xl p-4 hover:border-blue-200 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                          {c.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-gray-800">{c.name}</h3>
                          {c.tier && <Badge className={`${getTierColor(c.tier)} text-xs`}>{c.tier}</Badge>}
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">ID: {c.id}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600"><Mail className="w-4 h-4" />{c.email}</div>
                      {c.phone && <div className="flex items-center gap-2 text-gray-600"><Phone className="w-4 h-4" />{c.phone}</div>}
                      {c.domain && <div className="flex items-center gap-2 text-gray-600"><Briefcase className="w-4 h-4" />{c.domain}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StudentsTab() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", rollNo: "", email: "", branch: "", cgpa: "", skills: "" });

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const r = await fetch("/api/students");
      const d = await r.json();
      setStudents(Array.isArray(d) ? d : []);
      setLoading(false);
    } catch {
      setStudents([]);
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function create() {
    if (!form.name || !form.rollNo) return alert("Name and Roll No required");
    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          rollNo: form.rollNo,
          email: form.email || null,
          branch: form.branch || null,
          cgpa: form.cgpa ? Number(form.cgpa) : null,
          skills: form.skills || null,
        }),
      });
      if (!res.ok) throw new Error();
      setForm({ name: "", rollNo: "", email: "", branch: "", cgpa: "", skills: "" });
      load();
    } catch {
      alert("Failed to add student");
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50">
          <CardTitle className="flex items-center gap-2"><Plus className="w-5 h-5" />Add New Student</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Input placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-2" />
            <Input placeholder="Roll Number *" value={form.rollNo} onChange={(e) => setForm({ ...form, rollNo: e.target.value })} className="border-2" />
            <Input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-2" />
            <Input placeholder="Branch" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} className="border-2" />
            <Input placeholder="CGPA" type="number" step="0.01" value={form.cgpa} onChange={(e) => setForm({ ...form, cgpa: e.target.value })} className="border-2" />
            <Input placeholder="Skills" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} className="border-2" />
          </div>
          <Button onClick={create} className="mt-6 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600">
            <Plus className="w-4 h-4 mr-2" />Add Student
          </Button>
        </CardContent>
      </Card>
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50">
          <CardTitle className="flex items-center gap-2"><Users className="w-5 h-5" />Students ({students.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6"><LoadingSkeleton /></div>
          ) : students.length === 0 ? (
            <EmptyState icon={Users} title="No students yet" description="Add your first student to get started" />
          ) : (
            <ScrollArea className="h-[400px]">
              <div className="p-6 space-y-4">
                {students.map((s) => (
                  <div key={s.id} className="border-2 border-gray-100 rounded-xl p-4 hover:border-pink-200 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl flex items-center justify-center text-white">
                          <GraduationCap className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-gray-800">{s.name}</h3>
                          <p className="text-sm text-gray-500">{s.rollNo}</p>
                        </div>
                      </div>
                      {s.cgpa && <Badge className="bg-yellow-100 text-yellow-700">{s.cgpa} CGPA</Badge>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      {s.email && <div className="flex items-center gap-2 text-gray-600"><Mail className="w-4 h-4" />{s.email}</div>}
                      {s.branch && <div className="flex items-center gap-2 text-gray-600"><GraduationCap className="w-4 h-4" />{s.branch}</div>}
                      {s.skills && <div className="flex items-center gap-2 text-gray-600 col-span-2"><Code className="w-4 h-4" /><span className="truncate">{s.skills}</span></div>}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
function JobsTab() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ companyId: "", title: "", ctcLpa: "", location: "", minCgpa: "", branches: "", skills: "" });

  useEffect(() => {
    fetch("/api/companies").then((r) => r.json()).then((d) => setCompanies(Array.isArray(d) ? d : [])).catch(() => setCompanies([]));
  }, []);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const r = await fetch("/api/jobs");
      const d = await r.json();
      setJobs(Array.isArray(d) ? d : []);
      setLoading(false);
    } catch {
      setJobs([]);
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function create() {
    if (!form.companyId) return alert("Select a company");
    if (!form.title || !form.ctcLpa) return alert("Title and CTC required");
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId: Number(form.companyId),
          title: form.title,
          ctcLpa: Number(form.ctcLpa),
          location: form.location || null,
          minCgpa: form.minCgpa ? Number(form.minCgpa) : null,
          branches: form.branches || null,
          skills: form.skills || null,
        }),
      });
      if (!res.ok) throw new Error();
      setForm({ companyId: "", title: "", ctcLpa: "", location: "", minCgpa: "", branches: "", skills: "" });
      load();
    } catch {
      alert("Failed to post job");
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50">
          <CardTitle className="flex items-center gap-2"><Plus className="w-5 h-5" />Post New Job</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Select onValueChange={(v) => setForm({ ...form, companyId: v })}>
              <SelectTrigger className="border-2">
                <SelectValue placeholder="Select Company *" />
              </SelectTrigger>
              <SelectContent>
                {companies.map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input placeholder="Job Title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="border-2" />
            <Input placeholder="CTC (LPA) *" type="number" step="0.1" value={form.ctcLpa} onChange={(e) => setForm({ ...form, ctcLpa: e.target.value })} className="border-2" />
            <Input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="border-2" />
            <Input placeholder="Min CGPA" type="number" step="0.01" value={form.minCgpa} onChange={(e) => setForm({ ...form, minCgpa: e.target.value })} className="border-2" />
            <Input placeholder="Eligible Branches" value={form.branches} onChange={(e) => setForm({ ...form, branches: e.target.value })} className="border-2" />
            <Input placeholder="Required Skills" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} className="border-2" />
          </div>
          <Button className="mt-6 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600" onClick={create}>
            <Plus className="w-4 h-4 mr-2" />Post Job
          </Button>
        </CardContent>
      </Card>
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50">
          <CardTitle className="flex items-center gap-2"><Briefcase className="w-5 h-5" />Job Listings ({jobs.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6"><LoadingSkeleton /></div>
          ) : jobs.length === 0 ? (
            <EmptyState icon={Briefcase} title="No jobs yet" description="Post your first job opening" />
          ) : (
            <ScrollArea className="h-[400px]">
              <div className="p-6 space-y-4">
                {jobs.map((j) => (
                  <div key={j.id} className="border-2 border-gray-100 rounded-xl p-5 hover:border-purple-200 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800 mb-1">{j.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Building2 className="w-4 h-4" />{j.company?.name}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-green-600 font-bold text-xl mb-1">
                          <DollarSign className="w-5 h-5" />{j.ctcLpa} LPA
                        </div>
                        <span className="text-xs text-gray-400">ID: {j.id}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                      {j.location && <div className="flex items-center gap-2 text-gray-600"><MapPin className="w-4 h-4" />{j.location}</div>}
                      {j.minCgpa && <div className="flex items-center gap-2 text-gray-600"><Award className="w-4 h-4" />Min CGPA: {j.minCgpa}</div>}
                      {j.branches && <div className="flex items-center gap-2 text-gray-600"><GraduationCap className="w-4 h-4" />{j.branches}</div>}
                      {j.skills && <div className="flex items-center gap-2 text-gray-600 col-span-full"><Code className="w-4 h-4" /><span className="truncate">{j.skills}</span></div>}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ApplicationsTab() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ studentId: "", jobId: "" });

  useEffect(() => {
    Promise.all([
      fetch("/api/students").then((r) => r.json()),
      fetch("/api/jobs").then((r) => r.json()),
    ]).then(([studs, jbs]) => {
      setStudents(Array.isArray(studs) ? studs : []);
      setJobs(Array.isArray(jbs) ? jbs : []);
    }).catch(() => {
      setStudents([]);
      setJobs([]);
    });
  }, []);

  const loadApplications = useCallback(async () => {
    try {
      setLoading(true);
      const r = await fetch("/api/applications");
      const d = await r.json();
      setApplications(Array.isArray(d) ? d : []);
      setLoading(false);
    } catch {
      setApplications([]);
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadApplications(); }, [loadApplications]);

  async function create() {
    if (!form.studentId || !form.jobId) return alert("Select both student and job");
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: Number(form.studentId),
          jobId: Number(form.jobId),
        }),
      });
      if (!res.ok) throw new Error();
      setForm({ studentId: "", jobId: "" });
      loadApplications();
    } catch {
      alert("Failed to create application");
    }
  }

  async function updateStage(id: number, stage: string) {
    try {
      await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage }),
      });
      loadApplications();
    } catch {
      alert("Failed to update stage");
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
          <CardTitle className="flex items-center gap-2"><Plus className="w-5 h-5" />Create Application</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Select Student</label>
              <Select onValueChange={(v) => setForm({ ...form, studentId: v })}>
                <SelectTrigger className="border-2">
                  <SelectValue placeholder="Choose student" />
                </SelectTrigger>
                <SelectContent>
                  {students.map((s) => (
                    <SelectItem key={s.id} value={String(s.id)}>{s.rollNo} — {s.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Select Job</label>
              <Select onValueChange={(v) => setForm({ ...form, jobId: v })}>
                <SelectTrigger className="border-2">
                  <SelectValue placeholder="Choose job" />
                </SelectTrigger>
                <SelectContent>
                  {jobs.map((j) => (
                    <SelectItem key={j.id} value={String(j.id)}>{j.title} — {j.company?.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={create} className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600">
              <Plus className="w-4 h-4 mr-2" />Submit Application
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
          <CardTitle className="flex items-center gap-2"><FileText className="w-5 h-5" />Applications ({applications.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6"><LoadingSkeleton /></div>
          ) : applications.length === 0 ? (
            <EmptyState icon={FileText} title="No applications yet" description="Create your first application" />
          ) : (
            <ScrollArea className="h-[400px]">
              <div className="p-6 space-y-4">
                {applications.map((a) => (
                  <div key={a.id} className="border-2 border-gray-100 rounded-xl p-5 hover:border-green-200 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
                            <UserCheck className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-800">{a.student?.name}</h3>
                            <p className="text-sm text-gray-500">{a.student?.rollNo}</p>
                          </div>
                        </div>
                        <div className="ml-13 space-y-2">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Briefcase className="w-4 h-4" />
                            <span className="font-medium">{a.job?.title}</span>
                            <span className="text-gray-400">at</span>
                            <span>{a.job?.company?.name}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right space-y-3">
                        <Badge className={`${getStageColor(a.stage)} flex items-center gap-1 px-3 py-1`}>
                          {getStageIcon(a.stage)}{a.stage}
                        </Badge>
                        <Select onValueChange={(v) => updateStage(a.id, v)} defaultValue={a.stage}>
                          <SelectTrigger className="w-[160px] h-9 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="APPLIED">
                              <div className="flex items-center gap-2"><Clock className="w-3 h-3" />Applied</div>
                            </SelectItem>
                            <SelectItem value="SHORTLISTED">
                              <div className="flex items-center gap-2"><Filter className="w-3 h-3" />Shortlisted</div>
                            </SelectItem>
                            <SelectItem value="INTERVIEW">
                              <div className="flex items-center gap-2"><Users className="w-3 h-3" />Interview</div>
                            </SelectItem>
                            <SelectItem value="OFFER">
                              <div className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3" />Offer</div>
                            </SelectItem>
                            <SelectItem value="REJECTED">
                              <div className="flex items-center gap-2"><XCircle className="w-3 h-3" />Rejected</div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
function QueryTab() {
  const [sql, setSql] = useState("");
  const [result, setResult] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function runQuery() {
    if (!sql.trim()) return alert("Please enter a query");
    setError(null);
    setResult([]);
    setLoading(true);
    try {
      const res = await fetch("/api/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sql }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(Array.isArray(data.result) ? data.result : []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Query failed");
    } finally {
      setLoading(false);
    }
  }

  const sampleQueries = [
    "SELECT * FROM Company LIMIT 10;",
    "SELECT * FROM Student WHERE cgpa > 8.0;",
    "SELECT Company.name, COUNT(Job.id) as job_count FROM Company LEFT JOIN Job ON Company.id = Job.companyId GROUP BY Company.id;",
    "SELECT Student.name, Job.title, Company.name, Application.stage FROM Application JOIN Student ON Application.studentId = Student.id JOIN Job ON Application.jobId = Job.id JOIN Company ON Job.companyId = Company.id WHERE Application.stage = 'OFFER';",
  ];

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
          <CardTitle className="flex items-center gap-2"><Database className="w-5 h-5" />SQL Query Editor</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <Textarea
            className="h-48 font-mono text-sm border-2 focus:border-indigo-500 transition-colors"
            value={sql}
            onChange={(e) => setSql(e.target.value)}
            placeholder="-- Write your SQL query here&#10;-- Example: SELECT * FROM Company WHERE tier = 'Tier1';"
          />
          <div className="flex items-center gap-3 mt-4">
            <Button
              className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
              onClick={runQuery}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Running...
                </>
              ) : (
                <>
                  <Database className="w-4 h-4 mr-2" />
                  Run Query
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSql("");
                setResult([]);
                setError(null);
              }}
            >
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card className="border-0 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
          <CardTitle className="flex items-center gap-2 text-base">
            <Code className="w-4 h-4" />
            Sample Queries
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 gap-3">
            {sampleQueries.map((query, idx) => (
              <button
                key={idx}
                onClick={() => setSql(query)}
                className="text-left p-3 bg-gray-50 hover:bg-indigo-50 rounded-lg border-2 border-gray-100 hover:border-indigo-200 transition-all text-sm font-mono text-gray-700"
              >
                {query}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
      {result.length > 0 && (
        <Card className="border-0 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              Query Results ({result.length} rows)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[400px]">
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        {Object.keys(result[0]).map((c) => (
                          <th
                            key={c}
                            className="border-2 border-gray-200 px-4 py-3 text-left font-semibold text-gray-700"
                          >
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {result.map((row, i) => (
                        <tr key={i} className="hover:bg-gray-50">
                          {Object.values(row).map((v, j) => (
                            <td
                              key={j}
                              className="border border-gray-200 px-4 py-3 text-gray-600"
                            >
                              {String(v)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
      {error && (
        <Card className="border-2 border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-red-800 mb-1">Query Error</h4>
                <p className="text-sm text-red-600 font-mono">{error}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}