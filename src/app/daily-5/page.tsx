import Link from "next/link";
import { DAILY5_EXAMS } from "@/lib/daily-5/config";
export const metadata = { title:"Daily 5 | CS Compass", description:"Five Computer Science practice questions, with one exam focus each day." };
const days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
export default function Daily5Page() {
 const schedule=DAILY5_EXAMS.slice().sort((a,b)=>(a.day===0?7:a.day)-(b.day===0?7:b.day));
 return <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
  <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-700">Daily practice series</p><h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-950">Daily 5</h1><p className="mt-3 text-lg leading-7 text-slate-600">Five questions. One exam every day. The schedule follows Indian Standard Time.</p></div>
  <section className="mt-10" aria-labelledby="daily5-schedule-heading"><h2 id="daily5-schedule-heading" className="text-2xl font-bold text-slate-900">Weekly exam schedule</h2>
   <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">{schedule.map(exam=><div key={exam.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-wide text-sky-700">{days[exam.day]}</p><h3 className="mt-1 font-semibold text-slate-900">{exam.name}</h3></div><p className="max-w-xl text-sm leading-6 text-slate-600">{exam.markingSummary}</p></div>)}</div>
  </section>
  <section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5"><h2 className="font-bold text-amber-950">Question set preparation</h2><p className="mt-2 text-sm leading-6 text-amber-900">Daily challenges will appear here after five reviewed questions have been published for the date. We will not show invented questions or unverified exam scoring.</p></section>
  <p className="mt-8 text-sm text-slate-500"><Link href="/exams" className="font-semibold text-sky-700 hover:text-sky-600">Explore competitive exams</Link></p>
 </main>;
}
