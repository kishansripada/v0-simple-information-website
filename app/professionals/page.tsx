export default function ProfessionalsPage() {
   return (
      <main className="mx-auto max-w-3xl px-6 py-14 text-neutral-800">
         <h1 className="text-4xl font-semibold tracking-tight text-neutral-950">For Professionals</h1>
         <p className="mt-4 max-w-2xl leading-7 text-neutral-700">
            Learn how to connect an adult client with Trusting Konnections, or explore a collaboration with Body • Spirit • Mind.
         </p>

         <section className="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-7">
            <h2 className="text-2xl font-semibold text-neutral-950">Refer to the IOP</h2>
            <p className="mt-3 leading-7 text-neutral-700">
               We’re accepting referrals for the cohort starting Monday, January 11, 2027. Contact us for eligibility and instructions for sending a referral securely.
               Please don’t include a client’s name, diagnosis, or records in your first email.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
               <a href="/contact" className="rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900">Get referral instructions</a>
               <a href="/testimonials-brochure" className="font-semibold text-teal-900 underline underline-offset-4">Read the IOP brochure</a>
            </div>
         </section>

         <section className="mt-9 space-y-3">
            <h2 className="text-xl font-semibold text-neutral-950">Training &amp; partnerships</h2>
            <p className="leading-7 text-neutral-700">
               We welcome inquiries from clinicians, yoga and meditation teachers, recovery programs, and other
               organizations interested in training, consultation, or collaborating on trauma-informed programming.
            </p>
            <a href="/contact" className="inline-block font-semibold text-teal-800 underline underline-offset-4">Ask about working together</a>
         </section>

         <section className="mt-9 border-t border-neutral-200 pt-6">
            <h2 className="text-xl font-semibold text-neutral-950">For prospective partners</h2>
            <a className="mt-3 inline-block font-medium text-teal-800 underline underline-offset-4"
               href="/_Body%20Spirit%20Mind%20Pitch%20Deck%2017%20slide%20format.pptx.pdf" download>
               Download the Body • Spirit • Mind pitch deck
            </a>
         </section>
      </main>
   );
}
