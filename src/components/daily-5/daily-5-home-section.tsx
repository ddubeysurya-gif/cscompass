"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { DAILY5_EXAMS, getDaily5Exam } from "@/lib/daily-5/config";
function indiaDate() { return new Intl.DateTimeFormat("en-CA", { timeZone:"Asia/Kolkata", year:"numeric", month:"2-digit", day:"2-digit" }).format(new Date()); }
export function Daily5HomeSection() {
 const [exam,setExam] = useState(DAILY5_EXAMS[0]); const [date,setDate] = useState("");
 useEffect(() => { const update=()=>{setExam(getDaily5Exam(new Date()));setDate(indiaDate());}; update(); const id=window.setInterval(update,60000); return ()=>window.clearInterval(id); },[]);
 return <section aria-labelledby="daily5-home-heading" className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
  <div className="rounded-3xl border border-sky-200 bg-slate-950 p-6 text-white sm:p-9">
   <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div className="max-w-2xl">
    <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-300">Daily practice</p><h2 id="daily5-home-heading" className="mt-2 text-3xl font-extrabold">Daily 5</h2>
    <p className="mt-2 text-base text-slate-200">Five questions. One exam every day.</p><p className="mt-4 text-lg font-bold">{exam.name}</p><p className="mt-1 text-sm text-slate-300">{date ? `Today's challenge · ${date} · IST` : "Today's scheduled challenge"}</p>
   </div><Link href="/daily-5" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-500 px-6 py-3 text-sm font-bold text-white hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-300">Open Daily 5 →</Link></div>
  </div>
 </section>;
}
