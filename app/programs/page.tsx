export default function ProgramsPage() {
   return (
      <main className="mx-auto max-w-3xl px-6 py-14 text-neutral-800">
         <h1 className="text-4xl font-semibold tracking-tight text-neutral-950">Programs</h1>
         <p className="mt-4 max-w-2xl leading-7 text-neutral-700">
            Body • Spirit • Mind is the approach. Trusting Konnections uses it in its intensive outpatient program.
         </p>

         <section className="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-7">
            <p className="text-sm font-semibold text-teal-900">Accepting referrals · Starts Monday, January 11, 2027</p>
            <h2 className="mt-2 text-2xl font-semibold text-neutral-950">Intensive Outpatient Program (IOP)</h2>
            <p className="mt-3 leading-7 text-neutral-700">
               A structured group program for adults that brings together psychotherapy, mindful movement, and meditation.
            </p>
            <p className="mt-3 leading-7 text-neutral-700">
               Ask Trusting Konnections about eligibility, the cohort schedule, format, and insurance or self-pay options.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
               <a href="/contact" className="rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900">Ask about the IOP</a>
               <a href="/testimonials-brochure" className="font-semibold text-teal-900 underline underline-offset-4">Read the IOP brochure</a>
            </div>
         </section>

         <section className="mt-9">
            <h2 className="text-xl font-semibold text-neutral-950">Other program inquiries</h2>
            <p className="mt-2 leading-7 text-neutral-700">
               Looking ahead to options for working professionals or longer-term support? <a href="/contact" className="font-medium text-teal-800 underline">Contact us</a> to ask about availability.
            </p>
         </section>
      </main>
   );
}
