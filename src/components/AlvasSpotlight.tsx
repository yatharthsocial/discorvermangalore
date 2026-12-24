import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import campusImg from "@/assets/institutions/alvas-school.jpg";
import { alvas, results2026 } from "@/lib/alvas";

// Home page feature for Alva's School: four headline results, a link to the hub page and the official site.
export function AlvasSpotlight() {
  const stats = results2026.slice(0, 4);
  return (
    <section
      id="alvas-school"
      aria-labelledby="alvas-heading"
      className="bg-brand-navy px-4 py-20 text-white sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-brand-orange">
            Education spotlight
          </p>
          <h2
            id="alvas-heading"
            className="mt-3 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl"
          >
            Alva&apos;s School, Moodbidri
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">
            Near Mangaluru, {alvas.name} runs CBSE and state-board schools with separate hostels for boys and
            girls, alongside sport, Yakshagana and the arts. More than 750 students study there free of charge.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <dt className="text-sm text-white/70">{s.label}</dt>
                <dd className="font-display text-3xl font-bold text-brand-orange">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={alvas.websites.schools}
              className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 font-semibold text-white transition-colors hover:bg-white hover:text-brand-navy"
            >
              Visit Alva&apos;s Schools <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <Link
              href="/alvas-school"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 font-semibold transition-colors hover:border-white"
            >
              Hostel, results &amp; admissions <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <Image
            src={campusImg}
            alt="Aerial view of the Alva's Schools building on the Vidyagiri campus in Moodbidri"
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full rounded-2xl object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

// Compact box shown at the end of every blog article.
export function AlvasCallout() {
  return (
    <aside className="mt-12 rounded-2xl bg-brand-navy p-6 text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-orange">
        Looking for a school with hostel near Mangaluru?
      </p>
      <p className="mt-2 text-lg font-semibold">
        Alva&apos;s School, Moodbidri: separate boys&apos; and girls&apos; hostels, 100% SSLC and CBSE results in
        2026, and free education for 750+ students.
      </p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <a href={alvas.websites.schools} className="font-semibold text-brand-orange underline underline-offset-4">
          Alva&apos;s Schools, Moodbidri (official site)
        </a>
        <Link href="/alvas-school" className="underline underline-offset-4">
          Hostel, results &amp; admissions
        </Link>
        <Link href="/blog/alvas-school-admission-2027-28-how-to-apply" className="underline underline-offset-4">
          How to apply for 2027–28
        </Link>
        <Link href="/blog/best-school-with-hostel-in-karnataka-alvas-moodbidri" className="underline underline-offset-4">
          Hostel guide &amp; checklist
        </Link>
        <a href={alvas.websites.centralSchool} className="underline underline-offset-4">
          Alva&apos;s Central School (CBSE)
        </a>
      </div>
    </aside>
  );
}
